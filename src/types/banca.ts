export type BancaSlug =
  | "fgv"
  | "cebraspe"
  | "fcc"
  | "vunesp"
  | "cesgranrio"
  | "ibfc"
  | "aocp"
  | "idecan";

export type CareerTrack =
  | "geral"
  | "policial"
  | "tribunais"
  | "fiscal_controle"
  | "administrativa"
  | "bancaria"
  | "saude_educacao";

export interface CareerTrackMeta {
  id: CareerTrack;
  label: string;
  shortLabel: string;
  description: string;
}

export type SrsRating = "again" | "hard" | "good" | "easy";

export type FlashcardKind =
  | "pegadinha_fgv"
  | "par_confuso"
  | "caso_concreto"
  | "letra_lei_juris"
  | "erro_pessoal";

export interface BancaProfile {
  slug: BancaSlug;
  name: string;
  shortName: string;
  /**
   * - full_questions_db: banco de questões completo integrado + arsenal tático
   * - preconfigured_hub: espaço da banca ativo com perfil, dicas gerais/carreira, matriz e materiais vinculados
   */
  status: "full_questions_db" | "preconfigured_hub";
  tagline: string;
  /** Resumo geral do DNA da banca independente de carreira */
  generalSummary: string;
  /** Resumo específico por carreira dentro desta banca */
  careerSummaries: Partial<Record<CareerTrack, string>>;
  /** Carreiras em que a banca tem forte atuação histórica */
  supportedCareers: CareerTrack[];
  examStyleBadges: string[];
  stats: {
    uniqueQuestions: number;
    examsCount: number;
    mappedDisciplinesCount: number;
    typicalFormat: string;
    penaltyModel: string;
  };
}

export interface BancaDisciplinePriority {
  /** Nome exato em CANONICAL_DISCIPLINES */
  discipline: string;
  shortLabel: string;
  module: "Conhecimentos Básicos" | "Conhecimentos Específicos";
  /** Carreiras às quais este peso/alerta se aplica ("geral" = tronco comum da banca) */
  careerTracks: CareerTrack[];
  weightPercent: number;
  trapLevel: "Crítico" | "Alto" | "Moderado";
  hotTopics: string[];
  recommendedKeywords: string[];
  targetCargos: string[];
  bancaTrapSummary: string;
}

/** Alias de compatibilidade */
export type PoliceDisciplinePriority = BancaDisciplinePriority;

export interface BancaFlashcard {
  id: string;
  banca: BancaSlug;
  discipline: string;
  subtopic: string;
  kind: FlashcardKind;
  careerTags: CareerTrack[];
  front: string;
  back: string;
  /** Dica curta do padrão de cobrança da banca */
  fgvAlert?: string;
  /** Palavra-chave p/ abrir questões reais em /questoes */
  practiceKeyword?: string;
  /** Hash opcional caso criado a partir de questão real pelo aluno */
  sourceQuestionHash?: string;
  createdAt?: string;
}

export interface SrsCardProgress {
  cardId: string;
  ease: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  lastRating: SrsRating;
  reviewedAt: string;
  dueAt: string;
}

export interface FlowchartOption {
  label: string;
  nextNodeId: string;
  badge?: string;
}

export interface FlowchartNode {
  id: string;
  type: "question" | "result";
  title: string;
  description: string;
  options?: FlowchartOption[];
  /** Apenas quando type === "result" */
  verdictTitle?: string;
  fgvTrapNote?: string;
  practiceKeyword?: string;
  tone?: "blue" | "emerald" | "amber" | "rose";
}

export interface BancaFlowchart {
  id: string;
  banca: BancaSlug;
  title: string;
  subtitle: string;
  discipline: string;
  careerTags: CareerTrack[];
  estimatedMinutes: number;
  rootNodeId: string;
  nodes: Record<string, FlowchartNode>;
}

export type TipCategory =
  | "estilo_geral_banca"
  | "dicionario_fgves"
  | "dica_carreira"
  | "armadilha_policial"
  | "desempate_alternativas"
  | "checklist_prova";

export interface BancaTip {
  id: string;
  banca: BancaSlug;
  category: TipCategory;
  discipline: string;
  careerTags: CareerTrack[];
  title: string;
  /** Frase ou comando clássico que aparece na prova */
  triggerPhrase?: string;
  /** O que realmente significa na cabeça do examinador */
  decodedMeaning: string;
  practicalExample: string;
  goldenRule: string;
  practiceKeyword?: string;
}

export interface ConfusingPairDuelItem {
  id: string;
  banca: BancaSlug;
  discipline: string;
  careerTags?: CareerTrack[];
  pairTitle: string;
  scenario: string;
  optionA: string;
  optionB: string;
  correctOption: "A" | "B";
  explanation: string;
  practiceKeyword?: string;
}

export interface BancaUserProgressState {
  version: 1;
  banca: BancaSlug;
  updatedAt: string;
  synced: boolean;
  srsMap: Record<string, SrsCardProgress>;
  customFlashcards: BancaFlashcard[];
  completedFlowchartIds: string[];
  masteredTipIds: string[];
  sprintCompletedCount: number;
  lastSprintAt: string | null;
  duelBestStreak: number;
  duelTotalCorrect: number;
  duelTotalPlayed: number;
}
