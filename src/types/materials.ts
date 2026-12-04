import type { BancaSlug } from "./banca";
import type { DisciplineModule } from "./database";

export type DisciplineCluster =
  | "juridico_policial"
  | "linguagens_humanas"
  | "gestao_contabeis"
  | "exatas_ti"
  | "saude_biologicas"
  | "engenharia_ciencias"
  | "regional_geral";

export type MindMapTone = "blue" | "emerald" | "amber" | "rose" | "purple";

export interface MindMapNode {
  id: string;
  label: string;
  summary?: string;
  badge?: string;
  tone?: MindMapTone;
  practiceKeyword?: string;
  children?: MindMapNode[];
}

export interface HighlightedLawArticle {
  id: string;
  discipline: string;
  diploma: string;
  articleRef: string;
  title: string;
  /**
   * Texto do artigo/súmula/norma usando marcações ==trecho grifado==
   * para renderizar destaques de prova estilo Vade Mecum Tático.
   */
  rawText: string;
  examTrapNote: string;
  incidenceCount: number;
  officialUrl: string;
  practiceKeyword: string;
}

export type OpenSourceKind =
  | "lei_oficial"
  | "apostila_aberta"
  | "jurisprudencia"
  | "manual_tecnico"
  | "curso_gratuito";

export interface OpenSourceResource {
  id: string;
  title: string;
  provider: string;
  kind: OpenSourceKind;
  license: string;
  url: string;
  description: string;
}

export interface SummarySection {
  heading: string;
  bullets: string[];
  highlightBox?: {
    title: string;
    content: string;
    tone?: "blue" | "amber" | "emerald" | "rose";
  };
}

export interface EssentialTopicItem {
  title: string;
  weightLabel: string;
  summary: string;
  keyword: string;
}

export interface DisciplineStudyPackage {
  slug: string;
  /** Nome exato em CANONICAL_DISCIPLINES */
  discipline: string;
  module: DisciplineModule;
  cluster: DisciplineCluster;
  questionsCount: number;
  tier: "lote_1_aprofundado" | "estruturado_completo";
  overview: string;
  fgvAngle: string;
  essentialTopics: EssentialTopicItem[];
  summarySections: SummarySection[];
  mindMap: MindMapNode;
  highlightedLaws: HighlightedLawArticle[];
  openSources: OpenSourceResource[];
  pdfChecklist: string[];
}

export type BancaReferenceCategory =
  | "bibliografia_referencia"
  | "jurisprudencia_favorita"
  | "padrao_elaboracao"
  | "fontes_abertas_banca";

export interface BancaReferenceItem {
  id: string;
  banca: BancaSlug;
  category: BancaReferenceCategory;
  discipline: string;
  title: string;
  authorsOrSource: string;
  whyItMatters: string;
  keyTakeaways: string[];
  externalUrl?: string;
  practiceKeyword?: string;
}

export interface MaterialUserProgressState {
  version: 1;
  updatedAt: string;
  synced: boolean;
  studiedDisciplineSlugs: string[];
  bookmarkedLawIds: string[];
  completedTopicKeys: string[];
  downloadedPdfSlugs: string[];
}
