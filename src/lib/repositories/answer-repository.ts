import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { AnswerRecord, SubmitAnswerInput, UserAnswerRow } from "@/types/database";

const STORAGE_KEY = "gabarito_livre_answers_v1";

type AnswerMap = Record<string, AnswerRecord>;

function readLocalAnswers(): AnswerMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as AnswerMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeLocalAnswers(map: AnswerMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export class AnswerRepository {
  static getLocalMap(): AnswerMap {
    return readLocalAnswers();
  }

  static getPendingSyncCount(): number {
    const map = readLocalAnswers();
    return Object.values(map).filter((r) => !r.synced).length;
  }

  /**
   * Registra uma tentativa de questão:
   * - Visitante (userId = null): persiste em LocalStorage com lógica idêntica de UPSERT
   * - Autenticado (userId presente): invoca a RPC public.submit_answer no Supabase
   */
  static async submitAnswer(
    input: SubmitAnswerInput,
    userId: string | null
  ): Promise<AnswerRecord> {
    const localMap = readLocalAnswers();
    const prev = localMap[input.question_hash];
    const nowIso = new Date().toISOString();

    const optimisticRecord: AnswerRecord = {
      question_hash: input.question_hash,
      exam_id: input.exam_id ?? prev?.exam_id ?? null,
      selected_option: input.selected_option,
      is_correct: input.is_correct,
      attempts: (prev?.attempts ?? 0) + 1,
      correct_count: (prev?.correct_count ?? 0) + (input.is_correct ? 1 : 0),
      answered_at: nowIso,
      discipline: input.discipline ?? prev?.discipline,
      module: input.module ?? prev?.module,
      synced: false,
    };

    if (!userId || !isSupabaseConfigured()) {
      localMap[input.question_hash] = optimisticRecord;
      writeLocalAnswers(localMap);
      return optimisticRecord;
    }

    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase.rpc("submit_answer", {
      p_question_hash: input.question_hash,
      p_selected_option: input.selected_option,
      p_is_correct: input.is_correct,
      p_exam_id: input.exam_id ?? null,
    });

    if (error || !data) {
      // Fallback resiliente: mantém salvo localmente como pendente caso esteja offline
      localMap[input.question_hash] = optimisticRecord;
      writeLocalAnswers(localMap);
      return optimisticRecord;
    }

    const row = data as UserAnswerRow;
    const syncedRecord: AnswerRecord = {
      question_hash: row.question_hash.trim(),
      exam_id: row.exam_id,
      selected_option: row.selected_option,
      is_correct: row.is_correct,
      attempts: row.attempts,
      correct_count: row.correct_count,
      answered_at: row.answered_at,
      discipline: input.discipline ?? prev?.discipline,
      module: input.module ?? prev?.module,
      synced: true,
    };

    localMap[syncedRecord.question_hash] = syncedRecord;
    writeLocalAnswers(localMap);
    return syncedRecord;
  }

  /**
   * Sincroniza automaticamente respostas locais pendentes (Modo Visitante -> Conta Logada)
   * via RPC public.submit_answer e mescla com todo o histórico salvo na nuvem.
   */
  static async syncAndFetchCloudAnswers(): Promise<{
    map: AnswerMap;
    syncedCount: number;
  }> {
    const localMap = readLocalAnswers();
    if (!isSupabaseConfigured()) {
      return { map: localMap, syncedCount: 0 };
    }

    const supabase = getSupabaseBrowserClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { map: localMap, syncedCount: 0 };
    }

    const pending = Object.values(localMap).filter((item) => !item.synced);
    let syncedCount = 0;

    // Envia respostas pendentes em lotes paralelos controlados via RPC public.submit_answer
    const BATCH_SIZE = 8;
    for (let i = 0; i < pending.length; i += BATCH_SIZE) {
      const slice = pending.slice(i, i + BATCH_SIZE);
      await Promise.all(
        slice.map(async (item) => {
          const { error } = await supabase.rpc("submit_answer", {
            p_question_hash: item.question_hash,
            p_selected_option: item.selected_option,
            p_is_correct: item.is_correct,
            p_exam_id: item.exam_id ?? null,
          });
          if (!error) {
            localMap[item.question_hash] = { ...item, synced: true };
            syncedCount += 1;
          }
        })
      );
    }

    // Carrega histórico consolidado da nuvem com JOIN em questions(discipline, module)
    const { data: cloudRows, error: fetchErr } = await supabase
      .from("user_answers")
      .select(
        "question_hash, exam_id, selected_option, is_correct, attempts, correct_count, answered_at, questions(discipline, module)"
      )
      .order("answered_at", { ascending: false });

    if (!fetchErr && cloudRows) {
      for (const rawRow of cloudRows as Array<
        UserAnswerRow & {
          questions?:
            | { discipline: string; module: string }
            | { discipline: string; module: string }[]
            | null;
        }
      >) {
        const qMeta = Array.isArray(rawRow.questions)
          ? rawRow.questions[0]
          : rawRow.questions;
        const hash = rawRow.question_hash.trim();
        const existing = localMap[hash];
        localMap[hash] = {
          question_hash: hash,
          exam_id: rawRow.exam_id,
          selected_option: rawRow.selected_option,
          is_correct: rawRow.is_correct,
          attempts: rawRow.attempts,
          correct_count: rawRow.correct_count,
          answered_at: rawRow.answered_at,
          discipline: qMeta?.discipline ?? existing?.discipline,
          module: qMeta?.module ?? existing?.module,
          synced: true,
        };
      }
    }

    writeLocalAnswers(localMap);
    return { map: localMap, syncedCount };
  }

  static clearLocalOnly(): void {
    writeLocalAnswers({});
  }
}
