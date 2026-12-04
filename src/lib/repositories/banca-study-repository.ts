import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type {
  BancaFlashcard,
  BancaSlug,
  BancaUserProgressState,
  SrsCardProgress,
  SrsRating,
} from "@/types/banca";

const STORAGE_PREFIX = "gabarito_livre_banca_study_v1_";

function createDefaultState(banca: BancaSlug): BancaUserProgressState {
  return {
    version: 1,
    banca,
    updatedAt: new Date().toISOString(),
    synced: true,
    srsMap: {},
    customFlashcards: [],
    completedFlowchartIds: [],
    masteredTipIds: [],
    sprintCompletedCount: 0,
    lastSprintAt: null,
    duelBestStreak: 0,
    duelTotalCorrect: 0,
    duelTotalPlayed: 0,
  };
}

function readLocalState(banca: BancaSlug): BancaUserProgressState {
  if (typeof window === "undefined") return createDefaultState(banca);
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${banca}`);
    if (!raw) return createDefaultState(banca);
    const parsed = JSON.parse(raw) as Partial<BancaUserProgressState>;
    return {
      ...createDefaultState(banca),
      ...parsed,
      banca,
      version: 1,
      srsMap: parsed.srsMap && typeof parsed.srsMap === "object" ? parsed.srsMap : {},
      customFlashcards: Array.isArray(parsed.customFlashcards)
        ? parsed.customFlashcards
        : [],
      completedFlowchartIds: Array.isArray(parsed.completedFlowchartIds)
        ? parsed.completedFlowchartIds
        : [],
      masteredTipIds: Array.isArray(parsed.masteredTipIds)
        ? parsed.masteredTipIds
        : [],
    };
  } catch {
    return createDefaultState(banca);
  }
}

function writeLocalState(state: BancaUserProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      `${STORAGE_PREFIX}${state.banca}`,
      JSON.stringify(state)
    );
  } catch {
    // Ignora estouro de quota sem quebrar UI
  }
}

/**
 * Motor SM-2 / Anki simplificado e previsível para Concursos:
 * - again: revisa em 10 minutos (mesma sessão / mesmo dia), reduz facilidade
 * - hard: 1 dia (ou 1.2x do intervalo atual)
 * - good: 3 dias na 1ª vez, depois interval * ease
 * - easy: 7 dias na 1ª vez, depois interval * ease * 1.35
 */
export function computeNextSrsReview(
  cardId: string,
  prev: SrsCardProgress | undefined,
  rating: SrsRating,
  now = new Date()
): SrsCardProgress {
  const prevEase = prev?.ease ?? 2.5;
  const prevInterval = prev?.intervalDays ?? 0;
  const prevReps = prev?.repetitions ?? 0;
  const prevLapses = prev?.lapses ?? 0;

  let ease = prevEase;
  let intervalDays = 0;
  let repetitions = prevReps;
  let lapses = prevLapses;
  let dueMs = now.getTime();

  if (rating === "again") {
    ease = Math.max(1.3, prevEase - 0.2);
    intervalDays = 0;
    repetitions = 0;
    lapses = prevLapses + 1;
    // Vence em 10 minutos para reforço imediato
    dueMs = now.getTime() + 10 * 60 * 1000;
  } else if (rating === "hard") {
    ease = Math.max(1.3, prevEase - 0.12);
    intervalDays = prevInterval <= 0 ? 1 : Math.max(1, Math.round(prevInterval * 1.2));
    repetitions = prevReps + 1;
    dueMs = now.getTime() + intervalDays * 24 * 60 * 60 * 1000;
  } else if (rating === "good") {
    intervalDays =
      prevReps === 0
        ? 3
        : prevReps === 1
          ? 6
          : Math.max(4, Math.round(prevInterval * ease));
    repetitions = prevReps + 1;
    dueMs = now.getTime() + intervalDays * 24 * 60 * 60 * 1000;
  } else {
    // easy
    ease = Math.min(3.2, prevEase + 0.15);
    intervalDays =
      prevReps === 0
        ? 7
        : Math.max(8, Math.round(Math.max(prevInterval, 3) * ease * 1.35));
    repetitions = prevReps + 1;
    dueMs = now.getTime() + intervalDays * 24 * 60 * 60 * 1000;
  }

  return {
    cardId,
    ease: Number(ease.toFixed(2)),
    intervalDays,
    repetitions,
    lapses,
    lastRating: rating,
    reviewedAt: now.toISOString(),
    dueAt: new Date(dueMs).toISOString(),
  };
}

export function isCardDue(
  progress: SrsCardProgress | undefined,
  now = new Date()
): boolean {
  if (!progress) return true;
  return new Date(progress.dueAt).getTime() <= now.getTime();
}

/**
 * Mescla de forma determinística e sem perda de dados o estado local e o da nuvem.
 */
function mergeStates(
  local: BancaUserProgressState,
  cloud: Partial<BancaUserProgressState> | null
): BancaUserProgressState {
  if (!cloud) return local;

  const mergedSrs: Record<string, SrsCardProgress> = {
    ...(cloud.srsMap ?? {}),
  };
  for (const [cardId, localEntry] of Object.entries(local.srsMap)) {
    const cloudEntry = mergedSrs[cardId];
    if (
      !cloudEntry ||
      new Date(localEntry.reviewedAt).getTime() >=
        new Date(cloudEntry.reviewedAt).getTime()
    ) {
      mergedSrs[cardId] = localEntry;
    }
  }

  const customMap = new Map<string, BancaFlashcard>();
  for (const c of cloud.customFlashcards ?? []) {
    if (c?.id) customMap.set(c.id, c);
  }
  for (const c of local.customFlashcards) {
    if (c?.id) customMap.set(c.id, c);
  }

  const flowIds = Array.from(
    new Set([
      ...(cloud.completedFlowchartIds ?? []),
      ...local.completedFlowchartIds,
    ])
  );
  const tipIds = Array.from(
    new Set([...(cloud.masteredTipIds ?? []), ...local.masteredTipIds])
  );

  const lastSprintAt =
    local.lastSprintAt && cloud.lastSprintAt
      ? new Date(local.lastSprintAt) > new Date(cloud.lastSprintAt)
        ? local.lastSprintAt
        : cloud.lastSprintAt
      : local.lastSprintAt ?? cloud.lastSprintAt ?? null;

  return {
    version: 1,
    banca: local.banca,
    updatedAt: new Date().toISOString(),
    synced: true,
    srsMap: mergedSrs,
    customFlashcards: Array.from(customMap.values()),
    completedFlowchartIds: flowIds,
    masteredTipIds: tipIds,
    sprintCompletedCount: Math.max(
      local.sprintCompletedCount,
      cloud.sprintCompletedCount ?? 0
    ),
    lastSprintAt,
    duelBestStreak: Math.max(local.duelBestStreak, cloud.duelBestStreak ?? 0),
    duelTotalCorrect: Math.max(
      local.duelTotalCorrect,
      cloud.duelTotalCorrect ?? 0
    ),
    duelTotalPlayed: Math.max(
      local.duelTotalPlayed,
      cloud.duelTotalPlayed ?? 0
    ),
  };
}

export class BancaStudyRepository {
  static getLocal(banca: BancaSlug = "fgv"): BancaUserProgressState {
    return readLocalState(banca);
  }

  private static async pushCloudIfPossible(
    state: BancaUserProgressState
  ): Promise<BancaUserProgressState> {
    if (!isSupabaseConfigured()) return state;
    try {
      const supabase = getSupabaseBrowserClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return state;

      // Tabela opcional user_banca_study (migration inclusa em supabase/migrations).
      // Se ainda não existir no projeto Supabase, falha silenciosamente mantendo LocalStorage intacto.
      const clientAny = supabase as unknown as {
        from: (table: string) => {
          upsert: (
            values: Record<string, unknown>,
            opts?: { onConflict?: string }
          ) => Promise<{ error: { message: string } | null }>;
        };
      };

      const { error } = await clientAny.from("user_banca_study").upsert(
        {
          user_id: user.id,
          banca_slug: state.banca,
          payload: state,
          updated_at: state.updatedAt,
        },
        { onConflict: "user_id,banca_slug" }
      );

      if (!error) {
        const syncedState: BancaUserProgressState = { ...state, synced: true };
        writeLocalState(syncedState);
        return syncedState;
      }
    } catch {
      // Fallback transparente p/ LocalStorage
    }
    return state;
  }

  static async syncWithCloud(
    banca: BancaSlug = "fgv"
  ): Promise<BancaUserProgressState> {
    const local = readLocalState(banca);
    if (!isSupabaseConfigured()) return local;

    try {
      const supabase = getSupabaseBrowserClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return local;

      const clientAny = supabase as unknown as {
        from: (table: string) => {
          select: (cols: string) => {
            eq: (col: string, val: string) => {
              eq: (col2: string, val2: string) => {
                maybeSingle: () => Promise<{
                  data: { payload?: Partial<BancaUserProgressState> } | null;
                  error: { message: string } | null;
                }>;
              };
            };
          };
        };
      };

      const { data, error } = await clientAny
        .from("user_banca_study")
        .select("payload")
        .eq("user_id", user.id)
        .eq("banca_slug", banca)
        .maybeSingle();

      if (error) {
        // Tabela ainda não criada -> opera 100% firme em LocalStorage
        return local;
      }

      const merged = mergeStates(local, data?.payload ?? null);
      writeLocalState(merged);
      return await this.pushCloudIfPossible(merged);
    } catch {
      return local;
    }
  }

  static async reviewFlashcard(
    banca: BancaSlug,
    cardId: string,
    rating: SrsRating
  ): Promise<BancaUserProgressState> {
    const current = readLocalState(banca);
    const nextProgress = computeNextSrsReview(
      cardId,
      current.srsMap[cardId],
      rating
    );
    const updated: BancaUserProgressState = {
      ...current,
      updatedAt: new Date().toISOString(),
      synced: false,
      srsMap: {
        ...current.srsMap,
        [cardId]: nextProgress,
      },
    };
    writeLocalState(updated);
    return this.pushCloudIfPossible(updated);
  }

  static async addCustomFlashcard(
    banca: BancaSlug,
    input: Omit<BancaFlashcard, "id" | "banca" | "kind" | "createdAt">
  ): Promise<{ state: BancaUserProgressState; created: BancaFlashcard }> {
    const current = readLocalState(banca);
    const created: BancaFlashcard = {
      ...input,
      id: `custom_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      banca,
      kind: "erro_pessoal",
      createdAt: new Date().toISOString(),
    };

    const updated: BancaUserProgressState = {
      ...current,
      updatedAt: new Date().toISOString(),
      synced: false,
      customFlashcards: [created, ...current.customFlashcards],
    };
    writeLocalState(updated);
    const syncedState = await this.pushCloudIfPossible(updated);
    return { state: syncedState, created };
  }

  static async deleteCustomFlashcard(
    banca: BancaSlug,
    cardId: string
  ): Promise<BancaUserProgressState> {
    const current = readLocalState(banca);
    const nextSrs = { ...current.srsMap };
    delete nextSrs[cardId];

    const updated: BancaUserProgressState = {
      ...current,
      updatedAt: new Date().toISOString(),
      synced: false,
      customFlashcards: current.customFlashcards.filter((c) => c.id !== cardId),
      srsMap: nextSrs,
    };
    writeLocalState(updated);
    return this.pushCloudIfPossible(updated);
  }

  static async toggleFlowchartCompleted(
    banca: BancaSlug,
    flowchartId: string
  ): Promise<BancaUserProgressState> {
    const current = readLocalState(banca);
    const exists = current.completedFlowchartIds.includes(flowchartId);
    const completedFlowchartIds = exists
      ? current.completedFlowchartIds.filter((id) => id !== flowchartId)
      : [...current.completedFlowchartIds, flowchartId];

    const updated: BancaUserProgressState = {
      ...current,
      updatedAt: new Date().toISOString(),
      synced: false,
      completedFlowchartIds,
    };
    writeLocalState(updated);
    return this.pushCloudIfPossible(updated);
  }

  static async toggleTipMastered(
    banca: BancaSlug,
    tipId: string
  ): Promise<BancaUserProgressState> {
    const current = readLocalState(banca);
    const exists = current.masteredTipIds.includes(tipId);
    const masteredTipIds = exists
      ? current.masteredTipIds.filter((id) => id !== tipId)
      : [...current.masteredTipIds, tipId];

    const updated: BancaUserProgressState = {
      ...current,
      updatedAt: new Date().toISOString(),
      synced: false,
      masteredTipIds,
    };
    writeLocalState(updated);
    return this.pushCloudIfPossible(updated);
  }

  static async recordSprintCompleted(
    banca: BancaSlug
  ): Promise<BancaUserProgressState> {
    const current = readLocalState(banca);
    const updated: BancaUserProgressState = {
      ...current,
      updatedAt: new Date().toISOString(),
      synced: false,
      sprintCompletedCount: current.sprintCompletedCount + 1,
      lastSprintAt: new Date().toISOString(),
    };
    writeLocalState(updated);
    return this.pushCloudIfPossible(updated);
  }

  static async recordDuelResult(
    banca: BancaSlug,
    isCorrect: boolean,
    currentStreak: number
  ): Promise<BancaUserProgressState> {
    const current = readLocalState(banca);
    const updated: BancaUserProgressState = {
      ...current,
      updatedAt: new Date().toISOString(),
      synced: false,
      duelTotalPlayed: current.duelTotalPlayed + 1,
      duelTotalCorrect: current.duelTotalCorrect + (isCorrect ? 1 : 0),
      duelBestStreak: Math.max(current.duelBestStreak, currentStreak),
    };
    writeLocalState(updated);
    return this.pushCloudIfPossible(updated);
  }

  static exportBackupJson(banca: BancaSlug = "fgv"): string {
    const state = readLocalState(banca);
    return JSON.stringify(state, null, 2);
  }

  static async importBackupJson(
    banca: BancaSlug,
    rawJson: string
  ): Promise<BancaUserProgressState> {
    const parsed = JSON.parse(rawJson) as Partial<BancaUserProgressState>;
    const current = readLocalState(banca);
    const merged = mergeStates(current, parsed);
    writeLocalState(merged);
    return this.pushCloudIfPossible(merged);
  }
}
