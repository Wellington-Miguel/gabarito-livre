export type BancaSlug = "fgv" | "cebraspe" | "fcc" | "vunesp" | "cesgranrio";

export type CareerTrack = "policial" | "geral";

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
  status: "active" | "coming_soon";
  tagline: string;
  policeFocusSummary: string;
  examStyleBadges: string[];
  stats: {
    uniqueQuestions: number;
    examsCount: number;
    policeDisciplinesCount: number;
    typicalFormat: string;
  };
}

export interface PoliceDisciplinePriority {
  /** Nome exato em CANONICAL_DISCIPLINES para filtro 100% compatível em /questoes */
  discipline: string;
  shortLabel: string;
  module: "Conhecimentos Básicos" | "Conhecimentos Específicos";
  /** Peso típico (%) nas provas policiais da FGV (PC, PM, Polícia Penal, Perícia) */
  policeWeightPercent: number;
  /** Nível de periculosidade / índice de pegadinhas na FGV */
  trapLevel: "Crítico" | "Alto" | "Moderado";
  hotTopics: string[];
  recommendedKeywords: string[];
  targetCargos: string[];
  fgvTrapSummary: string;
}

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
  | "dicionario_fgves"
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
  /** O que realmente significa na cabeça do examinador FGV */
  decodedMeaning: string;
  practicalExample: string;
  goldenRule: string;
  practiceKeyword?: string;
}

export interface ConfusingPairDuelItem {
  id: string;
  banca: BancaSlug;
  discipline: string;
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
