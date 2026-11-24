import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type {
  AnswerRecord,
  ExamFilters,
  ExamQuestionWithDetails,
  ExamRow,
  QuestionExamAppearance,
  QuestionFilters,
  QuestionRow,
  QuestionWithContext,
} from "@/types/database";

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  isApproximateTotal?: boolean;
  error?: string;
}

export async function fetchQuestionsPage(
  filters: QuestionFilters,
  page: number,
  pageSize: number,
  answersMap: Record<string, AnswerRecord>
): Promise<PaginatedResult<QuestionWithContext>> {
  if (!isSupabaseConfigured()) {
    return {
      items: [],
      total: 0,
      error:
        "Configure sua NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY para carregar as questões.",
    };
  }

  const supabase = getSupabaseBrowserClient();

  // Filtro por status do aluno usando o mapa híbrido (LocalStorage / Cloud)
  const answeredEntries = Object.values(answersMap);
  if (filters.status === "answered" && answeredEntries.length === 0) {
    return { items: [], total: 0 };
  }
  const correctHashes = answeredEntries
    .filter((a) => a.is_correct)
    .map((a) => a.question_hash);
  if (filters.status === "correct" && correctHashes.length === 0) {
    return { items: [], total: 0 };
  }
  const wrongHashes = answeredEntries
    .filter((a) => !a.is_correct)
    .map((a) => a.question_hash);
  if (filters.status === "wrong" && wrongHashes.length === 0) {
    return { items: [], total: 0 };
  }

  const hasExamFilter = Boolean(
    filters.year || filters.uf || filters.level || filters.cargoQuery.trim()
  );

  // =========================================================================
  // CAMINHO A: Com filtro de Prova (Ano, UF, Escolaridade ou Cargo)
  // Pivota a partir de exam_questions -> exams!inner + questions!inner com
  // count: 'planned' (~600ms em vez de >8s de lateral join em questions).
  // =========================================================================
  if (hasExamFilter) {
    let eqQuery = supabase
      .from("exam_questions")
      .select(
        "exam_id, question_number, question_hash, discipline, module, answer, annulled, exams!inner(concurso_title, cargo_title, year, uf, level), questions!inner(*)",
        { count: "planned" }
      );

    if (filters.banca) {
      eqQuery = eqQuery.eq("exams.banca", filters.banca);
    }
    if (filters.year) {
      eqQuery = eqQuery.eq("exams.year", Number(filters.year));
    }
    if (filters.uf) {
      eqQuery = eqQuery.eq("exams.uf", filters.uf);
    }
    if (filters.level) {
      eqQuery = eqQuery.eq("exams.level", filters.level);
    }
    if (filters.cargoQuery.trim()) {
      const cargoEscaped = filters.cargoQuery.trim().replace(/[%_]/g, "");
      if (cargoEscaped) {
        eqQuery = eqQuery.ilike("exams.cargo_title", `%${cargoEscaped}%`);
      }
    }

    if (filters.discipline) {
      eqQuery = eqQuery.eq("discipline", filters.discipline);
    }
    if (filters.module) {
      eqQuery = eqQuery.eq("module", filters.module);
    }
    if (filters.hideAnnulled) {
      eqQuery = eqQuery.eq("annulled", false);
    }
    if (filters.questionType) {
      eqQuery = eqQuery.eq("questions.question_type", filters.questionType);
    }
    if (filters.onlyWithImage) {
      eqQuery = eqQuery.eq("questions.has_image", true);
    }
    if (filters.keyword.trim()) {
      const escaped = filters.keyword.trim().replace(/[%_]/g, "");
      if (escaped) {
        eqQuery = eqQuery.ilike("questions.statement", `%${escaped}%`);
      }
    }

    if (filters.status === "answered") {
      eqQuery = eqQuery.in(
        "question_hash",
        answeredEntries.slice(0, 300).map((a) => a.question_hash)
      );
    } else if (filters.status === "correct") {
      eqQuery = eqQuery.in("question_hash", correctHashes.slice(0, 300));
    } else if (filters.status === "wrong") {
      eqQuery = eqQuery.in("question_hash", wrongHashes.slice(0, 300));
    } else if (filters.status === "unanswered" && answeredEntries.length > 0) {
      const hashes = answeredEntries.slice(0, 250).map((a) => a.question_hash);
      eqQuery = eqQuery.not("question_hash", "in", `(${hashes.join(",")})`);
    }

    // Busca leve sobre-amostragem p/ deduplicar aparições compartilhadas na mesma página
    const fetchMultiplier = 2;
    const from = (page - 1) * pageSize * fetchMultiplier;
    const to = from + pageSize * fetchMultiplier - 1;

    const { data, count, error } = await eqQuery.range(from, to);
    if (error) {
      return { items: [], total: 0, error: error.message };
    }

    const rawRows =
      (data as unknown as Array<{
        exam_id: string;
        question_number: number;
        question_hash: string;
        exams:
          | QuestionExamAppearance["exams"]
          | QuestionExamAppearance["exams"][];
        questions: QuestionRow | QuestionRow[];
      }>) ?? [];

    const seenHashes = new Set<string>();
    const deduped: QuestionWithContext[] = [];

    for (const row of rawRows) {
      const qObj = Array.isArray(row.questions)
        ? row.questions[0]
        : row.questions;
      if (!qObj) continue;
      const hash = qObj.question_hash.trim();
      if (seenHashes.has(hash)) continue;
      seenHashes.add(hash);

      const exObj = Array.isArray(row.exams) ? row.exams[0] ?? null : row.exams;
      deduped.push({
        ...qObj,
        question_hash: hash,
        exam_questions: [
          {
            exam_id: row.exam_id,
            question_number: row.question_number,
            exams: exObj,
          },
        ],
      });
      if (deduped.length >= pageSize) break;
    }

    const rawHasMore = rawRows.length >= pageSize;
    const minTotal = rawHasMore
      ? page * pageSize + pageSize
      : (page - 1) * pageSize + deduped.length;
    const estimatedUnique = Math.round((count ?? 0) * 0.58);

    return {
      items: deduped,
      total: Math.max(estimatedUnique, minTotal),
      isApproximateTotal: true,
    };
  }

  // =========================================================================
  // CAMINHO B: Sem filtro de Prova (Consulta direta ultrarrápida em questions
  // sem JOIN pesado + enriquecimento de proveniência apenas dos 10 hashes da página)
  // =========================================================================
  let query = supabase.from("questions").select("*", { count: "planned" });

  if (filters.banca) {
    query = query.eq("banca", filters.banca);
  }
  if (filters.discipline) {
    query = query.eq("discipline", filters.discipline);
  }
  if (filters.module) {
    query = query.eq("module", filters.module);
  }
  if (filters.questionType) {
    query = query.eq("question_type", filters.questionType);
  }
  if (filters.hideAnnulled) {
    query = query.eq("annulled", false);
  }
  if (filters.onlyWithImage) {
    query = query.eq("has_image", true);
  }
  if (filters.keyword.trim()) {
    const escaped = filters.keyword.trim().replace(/[%_]/g, "");
    if (escaped) {
      query = query.ilike("statement", `%${escaped}%`);
    }
  }

  if (filters.status === "answered") {
    query = query.in(
      "question_hash",
      answeredEntries.slice(0, 350).map((a) => a.question_hash)
    );
  } else if (filters.status === "correct") {
    query = query.in("question_hash", correctHashes.slice(0, 350));
  } else if (filters.status === "wrong") {
    query = query.in("question_hash", wrongHashes.slice(0, 350));
  } else if (filters.status === "unanswered" && answeredEntries.length > 0) {
    const hashes = answeredEntries.slice(0, 250).map((a) => a.question_hash);
    query = query.not("question_hash", "in", `(${hashes.join(",")})`);
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, count, error } = await query.range(from, to);

  if (error) {
    return { items: [], total: 0, error: error.message };
  }

  const baseQuestions = ((data as QuestionRow[]) ?? []).map((q) => ({
    ...q,
    question_hash: q.question_hash.trim(),
  }));

  // Enriquecimento rápido (~300ms) apenas dos 10 hashes visíveis na página usando idx_exam_questions_hash
  const provenanceMap = new Map<string, QuestionExamAppearance>();
  if (baseQuestions.length > 0) {
    const pageHashes = baseQuestions.map((q) => q.question_hash);
    const { data: eqData } = await supabase
      .from("exam_questions")
      .select(
        "question_hash, exam_id, question_number, exams(concurso_title, cargo_title, year, uf, level)"
      )
      .in("question_hash", pageHashes)
      .limit(pageHashes.length * 3);

    if (eqData) {
      for (const row of eqData as unknown as Array<{
        question_hash: string;
        exam_id: string;
        question_number: number;
        exams:
          | QuestionExamAppearance["exams"]
          | QuestionExamAppearance["exams"][];
      }>) {
        const h = row.question_hash.trim();
        if (!provenanceMap.has(h)) {
          provenanceMap.set(h, {
            exam_id: row.exam_id,
            question_number: row.question_number,
            exams: Array.isArray(row.exams) ? row.exams[0] ?? null : row.exams,
          });
        }
      }
    }
  }

  const enriched: QuestionWithContext[] = baseQuestions.map((q) => {
    const prov = provenanceMap.get(q.question_hash);
    return {
      ...q,
      exam_questions: prov ? [prov] : undefined,
    };
  });

  const minTotal =
    enriched.length === pageSize
      ? page * pageSize + pageSize
      : (page - 1) * pageSize + enriched.length;

  return {
    items: enriched,
    total: Math.max(count ?? 0, minTotal),
  };
}

export async function fetchExamsPage(
  filters: ExamFilters,
  page: number,
  pageSize: number
): Promise<PaginatedResult<ExamRow>> {
  if (!isSupabaseConfigured()) {
    return {
      items: [],
      total: 0,
      error:
        "Configure sua NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY para carregar o catálogo de provas.",
    };
  }

  const supabase = getSupabaseBrowserClient();
  let query = supabase.from("exams").select("*", { count: "exact" });

  if (filters.banca) {
    query = query.eq("banca", filters.banca);
  }
  if (filters.year) {
    query = query.eq("year", Number(filters.year));
  }
  if (filters.uf) {
    query = query.eq("uf", filters.uf);
  }
  if (filters.level) {
    query = query.eq("level", filters.level);
  }
  if (filters.questionType) {
    query = query.eq("question_type", filters.questionType);
  }
  if (filters.search.trim()) {
    const term = filters.search.trim().replace(/[%_,()]/g, "");
    if (term) {
      query = query.or(
        `cargo_title.ilike.%${term}%,concurso_title.ilike.%${term}%`
      );
    }
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, count, error } = await query
    .order("year", { ascending: false })
    .order("concurso_title", { ascending: true })
    .range(from, to);

  if (error) {
    return { items: [], total: 0, error: error.message };
  }

  return {
    items: (data as ExamRow[]) ?? [],
    total: count ?? 0,
  };
}

export async function fetchExamSimulado(examId: string): Promise<{
  exam: ExamRow | null;
  items: ExamQuestionWithDetails[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return {
      exam: null,
      items: [],
      error:
        "Configure sua NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY para carregar este caderno de prova.",
    };
  }

  const supabase = getSupabaseBrowserClient();

  const [examRes, questionsRes] = await Promise.all([
    supabase.from("exams").select("*").eq("exam_id", examId).maybeSingle(),
    supabase
      .from("exam_questions")
      .select(
        "exam_id, question_number, question_hash, discipline, module, answer, annulled, page_number, questions(*)"
      )
      .eq("exam_id", examId)
      .order("question_number", { ascending: true }),
  ]);

  if (examRes.error) {
    return { exam: null, items: [], error: examRes.error.message };
  }
  if (questionsRes.error) {
    return {
      exam: (examRes.data as ExamRow) ?? null,
      items: [],
      error: questionsRes.error.message,
    };
  }

  const items = (
    (questionsRes.data as unknown as Array<
      Omit<ExamQuestionWithDetails, "questions"> & {
        questions:
          | ExamQuestionWithDetails["questions"]
          | ExamQuestionWithDetails["questions"][];
      }
    >) ?? []
  ).map((row) => {
    const qObj = Array.isArray(row.questions)
      ? row.questions[0] ?? null
      : row.questions;
    return {
      ...row,
      question_hash: row.question_hash.trim(),
      questions: qObj
        ? { ...qObj, question_hash: qObj.question_hash.trim() }
        : null,
    };
  });

  return {
    exam: (examRes.data as ExamRow) ?? null,
    items,
  };
}
