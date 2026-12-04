import { ALL_STUDY_PACKAGES, getStudyPackageBySlug } from "@/content/materiais";
import { resolveBancaContent } from "@/content/bancas/multi-banca-content";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { BancaSlug } from "@/types/banca";
import type {
  BancaReferenceItem,
  DisciplineStudyPackage,
  HighlightedLawArticle,
  MaterialUserProgressState,
} from "@/types/materials";

const MATERIAL_PROGRESS_KEY = "gabarito_livre_material_progress_v1";

function createDefaultProgress(): MaterialUserProgressState {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    synced: true,
    studiedDisciplineSlugs: [],
    bookmarkedLawIds: [],
    completedTopicKeys: [],
    downloadedPdfSlugs: [],
  };
}

function readLocalProgress(): MaterialUserProgressState {
  if (typeof window === "undefined") return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(MATERIAL_PROGRESS_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<MaterialUserProgressState>;
    return {
      version: 1,
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      synced: parsed.synced ?? true,
      studiedDisciplineSlugs: Array.isArray(parsed.studiedDisciplineSlugs)
        ? parsed.studiedDisciplineSlugs
        : [],
      bookmarkedLawIds: Array.isArray(parsed.bookmarkedLawIds)
        ? parsed.bookmarkedLawIds
        : [],
      completedTopicKeys: Array.isArray(parsed.completedTopicKeys)
        ? parsed.completedTopicKeys
        : [],
      downloadedPdfSlugs: Array.isArray(parsed.downloadedPdfSlugs)
        ? parsed.downloadedPdfSlugs
        : [],
    };
  } catch {
    return createDefaultProgress();
  }
}

function writeLocalProgress(state: MaterialUserProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MATERIAL_PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // Ignora quota cheia
  }
}

function mergeProgress(
  local: MaterialUserProgressState,
  cloud: Partial<MaterialUserProgressState> | null
): MaterialUserProgressState {
  if (!cloud) return local;
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    synced: true,
    studiedDisciplineSlugs: Array.from(
      new Set([
        ...(cloud.studiedDisciplineSlugs ?? []),
        ...local.studiedDisciplineSlugs,
      ])
    ),
    bookmarkedLawIds: Array.from(
      new Set([...(cloud.bookmarkedLawIds ?? []), ...local.bookmarkedLawIds])
    ),
    completedTopicKeys: Array.from(
      new Set([
        ...(cloud.completedTopicKeys ?? []),
        ...local.completedTopicKeys,
      ])
    ),
    downloadedPdfSlugs: Array.from(
      new Set([
        ...(cloud.downloadedPdfSlugs ?? []),
        ...local.downloadedPdfSlugs,
      ])
    ),
  };
}

export class MaterialsRepository {
  static getLocalProgress(): MaterialUserProgressState {
    return readLocalProgress();
  }

  private static async pushCloudProgress(
    state: MaterialUserProgressState
  ): Promise<MaterialUserProgressState> {
    if (!isSupabaseConfigured()) return state;
    try {
      const supabase = getSupabaseBrowserClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return state;

      const clientAny = supabase as unknown as {
        from: (table: string) => {
          upsert: (
            values: Record<string, unknown>,
            opts?: { onConflict?: string }
          ) => Promise<{ error: { message: string } | null }>;
        };
      };

      const { error } = await clientAny.from("user_material_progress").upsert(
        {
          user_id: user.id,
          payload: state,
          updated_at: state.updatedAt,
        },
        { onConflict: "user_id" }
      );

      if (!error) {
        const synced = { ...state, synced: true };
        writeLocalProgress(synced);
        return synced;
      }
    } catch {
      // Fallback transparente p/ LocalStorage caso a migration ainda não tenha rodado
    }
    return state;
  }

  static async syncProgressWithCloud(): Promise<MaterialUserProgressState> {
    const local = readLocalProgress();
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
              maybeSingle: () => Promise<{
                data: { payload?: Partial<MaterialUserProgressState> } | null;
                error: { message: string } | null;
              }>;
            };
          };
        };
      };

      const { data, error } = await clientAny
        .from("user_material_progress")
        .select("payload")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error) return local;

      const merged = mergeProgress(local, data?.payload ?? null);
      writeLocalProgress(merged);
      return await this.pushCloudProgress(merged);
    } catch {
      return local;
    }
  }

  static async toggleStudiedDiscipline(
    slug: string
  ): Promise<MaterialUserProgressState> {
    const cur = readLocalProgress();
    const exists = cur.studiedDisciplineSlugs.includes(slug);
    const next: MaterialUserProgressState = {
      ...cur,
      updatedAt: new Date().toISOString(),
      synced: false,
      studiedDisciplineSlugs: exists
        ? cur.studiedDisciplineSlugs.filter((s) => s !== slug)
        : [...cur.studiedDisciplineSlugs, slug],
    };
    writeLocalProgress(next);
    return this.pushCloudProgress(next);
  }

  static async toggleBookmarkedLaw(
    lawId: string
  ): Promise<MaterialUserProgressState> {
    const cur = readLocalProgress();
    const exists = cur.bookmarkedLawIds.includes(lawId);
    const next: MaterialUserProgressState = {
      ...cur,
      updatedAt: new Date().toISOString(),
      synced: false,
      bookmarkedLawIds: exists
        ? cur.bookmarkedLawIds.filter((id) => id !== lawId)
        : [...cur.bookmarkedLawIds, lawId],
    };
    writeLocalProgress(next);
    return this.pushCloudProgress(next);
  }

  static async toggleTopicCompleted(
    topicKey: string
  ): Promise<MaterialUserProgressState> {
    const cur = readLocalProgress();
    const exists = cur.completedTopicKeys.includes(topicKey);
    const next: MaterialUserProgressState = {
      ...cur,
      updatedAt: new Date().toISOString(),
      synced: false,
      completedTopicKeys: exists
        ? cur.completedTopicKeys.filter((k) => k !== topicKey)
        : [...cur.completedTopicKeys, topicKey],
    };
    writeLocalProgress(next);
    return this.pushCloudProgress(next);
  }

  static async recordPdfExported(
    slug: string
  ): Promise<MaterialUserProgressState> {
    const cur = readLocalProgress();
    if (cur.downloadedPdfSlugs.includes(slug)) return cur;
    const next: MaterialUserProgressState = {
      ...cur,
      updatedAt: new Date().toISOString(),
      synced: false,
      downloadedPdfSlugs: [...cur.downloadedPdfSlugs, slug],
    };
    writeLocalProgress(next);
    return this.pushCloudProgress(next);
  }

  /**
   * Busca um pacote de disciplina mesclando catálogo local + registros extras ingeridos
   * nas tabelas public.study_materials e public.law_articles do Supabase.
   */
  static async fetchDisciplinePackage(
    slug: string
  ): Promise<DisciplineStudyPackage | null> {
    const localPkg = getStudyPackageBySlug(slug) ?? null;
    if (!isSupabaseConfigured()) return localPkg;

    try {
      const supabase = getSupabaseBrowserClient() as unknown as {
        from: (table: string) => {
          select: (cols: string) => {
            eq: (col: string, val: string) => {
              maybeSingle: () => Promise<{
                data: Record<string, unknown> | null;
                error: { message: string } | null;
              }>;
              order: (
                col2: string,
                opts: { ascending: boolean }
              ) => Promise<{
                data: Array<Record<string, unknown>> | null;
                error: { message: string } | null;
              }>;
            };
          };
        };
      };

      const targetDisc = localPkg?.discipline ?? "";
      const [matRes, lawsRes] = await Promise.all([
        supabase
          .from("study_materials")
          .select("*")
          .eq("slug", slug)
          .maybeSingle(),
        targetDisc
          ? supabase
              .from("law_articles")
              .select("*")
              .eq("discipline", targetDisc)
              .order("incidence_count", { ascending: false })
          : Promise.resolve({ data: null, error: null }),
      ]);

      let merged = localPkg ? { ...localPkg } : null;

      if (!matRes.error && matRes.data) {
        const d = matRes.data;
        merged = {
          slug: String(d.slug ?? slug),
          discipline: String(d.discipline ?? localPkg?.discipline ?? ""),
          module: (d.module as DisciplineStudyPackage["module"]) ?? localPkg?.module ?? "Conhecimentos Específicos",
          cluster: (d.cluster as DisciplineStudyPackage["cluster"]) ?? localPkg?.cluster ?? "regional_geral",
          questionsCount: Number(d.questions_count ?? localPkg?.questionsCount ?? 0),
          tier: (d.tier as DisciplineStudyPackage["tier"]) ?? localPkg?.tier ?? "estruturado_completo",
          overview: String(d.overview ?? localPkg?.overview ?? ""),
          applicableBancas: localPkg?.applicableBancas ?? ["fgv", "cebraspe", "fcc", "vunesp"],
          applicableCareers: localPkg?.applicableCareers ?? ["geral"],
          bancaAngles: localPkg?.bancaAngles ?? {},
          fgvAngle: String(d.fgv_angle ?? localPkg?.fgvAngle ?? ""),
          subtopics: localPkg?.subtopics ?? [],
          essentialTopics: Array.isArray(d.essential_topics) && d.essential_topics.length > 0
            ? (d.essential_topics as DisciplineStudyPackage["essentialTopics"])
            : (localPkg?.essentialTopics ?? []),
          summarySections: Array.isArray(d.summary_sections) && d.summary_sections.length > 0
            ? (d.summary_sections as DisciplineStudyPackage["summarySections"])
            : (localPkg?.summarySections ?? []),
          mindMap:
            d.mind_map && typeof d.mind_map === "object" && "label" in d.mind_map
              ? (d.mind_map as DisciplineStudyPackage["mindMap"])
              : (localPkg?.mindMap as DisciplineStudyPackage["mindMap"]),
          highlightedLaws: localPkg?.highlightedLaws ?? [],
          openSources: Array.isArray(d.open_sources) && d.open_sources.length > 0
            ? (d.open_sources as DisciplineStudyPackage["openSources"])
            : (localPkg?.openSources ?? []),
          pdfChecklist: Array.isArray(d.pdf_checklist) && d.pdf_checklist.length > 0
            ? (d.pdf_checklist as string[])
            : (localPkg?.pdfChecklist ?? []),
        };
      }

      if (merged && !lawsRes.error && Array.isArray(lawsRes.data) && lawsRes.data.length > 0) {
        const lawMap = new Map<string, HighlightedLawArticle>();
        for (const l of merged.highlightedLaws) {
          lawMap.set(l.id, l);
        }
        for (const row of lawsRes.data) {
          const item: HighlightedLawArticle = {
            id: String(row.id),
            discipline: String(row.discipline),
            diploma: String(row.diploma),
            articleRef: String(row.article_ref),
            title: String(row.title),
            rawText: String(row.raw_text),
            examTrapNote: String(row.exam_trap_note ?? ""),
            incidenceCount: Number(row.incidence_count ?? 0),
            officialUrl: String(row.official_url ?? ""),
            practiceKeyword: String(row.practice_keyword ?? ""),
          };
          lawMap.set(item.id, item);
        }
        merged.highlightedLaws = Array.from(lawMap.values()).sort(
          (a, b) => b.incidenceCount - a.incidenceCount
        );
      }

      return merged;
    } catch {
      return localPkg;
    }
  }

  /**
   * Busca Dossiê & Referências da Banca (mesclando acervo curado + public.banca_references).
   */
  static async fetchBancaReferences(
    banca: BancaSlug = "fgv"
  ): Promise<BancaReferenceItem[]> {
    const base = resolveBancaContent(banca, "geral").references;
    if (!isSupabaseConfigured()) return base;

    try {
      const supabase = getSupabaseBrowserClient() as unknown as {
        from: (table: string) => {
          select: (cols: string) => {
            eq: (
              col: string,
              val: string
            ) => Promise<{
              data: Array<Record<string, unknown>> | null;
              error: { message: string } | null;
            }>;
          };
        };
      };

      const { data, error } = await supabase
        .from("banca_references")
        .select("*")
        .eq("banca_slug", banca);

      if (error || !Array.isArray(data) || data.length === 0) {
        return base;
      }

      const map = new Map<string, BancaReferenceItem>();
      for (const item of base) map.set(item.id, item);
      for (const row of data) {
        map.set(String(row.id), {
          id: String(row.id),
          banca: String(row.banca_slug) as BancaSlug,
          category: row.category as BancaReferenceItem["category"],
          discipline: String(row.discipline),
          title: String(row.title),
          authorsOrSource: String(row.authors_or_source),
          whyItMatters: String(row.why_it_matters),
          keyTakeaways: Array.isArray(row.key_takeaways)
            ? (row.key_takeaways as string[])
            : [],
          externalUrl: row.external_url ? String(row.external_url) : undefined,
          practiceKeyword: row.practice_keyword
            ? String(row.practice_keyword)
            : undefined,
        });
      }
      return Array.from(map.values());
    } catch {
      return base;
    }
  }

  /**
   * Sondagem rápida em tempo real na tabela `questions` do Supabase
   * para revelar exatamente quantas questões reais da banca citam uma lei/termo.
   */
  static async countLiveQuestionsForTerm(
    discipline: string,
    keyword: string
  ): Promise<number | null> {
    if (!isSupabaseConfigured() || !keyword.trim()) return null;
    try {
      const supabase = getSupabaseBrowserClient();
      const escaped = keyword.trim().replace(/[%_]/g, "");
      if (!escaped) return null;

      let q = supabase
        .from("questions")
        .select("question_hash", { count: "planned", head: true })
        .eq("annulled", false)
        .ilike("statement", `%${escaped}%`);

      if (discipline) {
        q = q.eq("discipline", discipline);
      }

      const { count, error } = await q;
      if (error) return null;
      return count ?? 0;
    } catch {
      return null;
    }
  }

  static getAllLocalPackages(): DisciplineStudyPackage[] {
    return ALL_STUDY_PACKAGES;
  }
}
