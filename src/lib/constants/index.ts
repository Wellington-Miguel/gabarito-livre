export interface DisciplineMeta {
  name: string;
  module: "Conhecimentos Básicos" | "Conhecimentos Específicos";
  count: number;
}

export const PLATFORM_STATS = {
  totalExams: 1499,
  totalConcursos: 231,
  totalQuestionsAppearances: 101769,
  uniqueQuestions: 58336,
  totalDisciplines: 61,
  totalImages: 5511,
  coveragePercent: "100%",
} as const;

export const BANCAS = ["FGV"] as const;

export const MODULES = [
  "Conhecimentos Básicos",
  "Conhecimentos Específicos",
] as const;

export const LEVELS = ["Superior", "Médio", "Fundamental"] as const;

export const QUESTION_TYPES = [
  { value: "multiple_choice_5", label: "Múltipla Escolha (A–E)" },
  { value: "multiple_choice_4", label: "Múltipla Escolha (A–D)" },
  { value: "certo_errado", label: "Certo / Errado" },
] as const;

export const YEARS = [
  2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014,
  2013, 2012,
] as const;

export const UFS: { code: string; name: string }[] = [
  { code: "BR", name: "Nacional (BR)" },
  { code: "AC", name: "Acre (AC)" },
  { code: "AL", name: "Alagoas (AL)" },
  { code: "AM", name: "Amazonas (AM)" },
  { code: "AP", name: "Amapá (AP)" },
  { code: "BA", name: "Bahia (BA)" },
  { code: "CE", name: "Ceará (CE)" },
  { code: "DF", name: "Distrito Federal (DF)" },
  { code: "ES", name: "Espírito Santo (ES)" },
  { code: "GO", name: "Goiás (GO)" },
  { code: "MA", name: "Maranhão (MA)" },
  { code: "MG", name: "Minas Gerais (MG)" },
  { code: "MS", name: "Mato Grosso do Sul (MS)" },
  { code: "MT", name: "Mato Grosso (MT)" },
  { code: "PA", name: "Pará (PA)" },
  { code: "PB", name: "Paraíba (PB)" },
  { code: "PE", name: "Pernambuco (PE)" },
  { code: "PI", name: "Piauí (PI)" },
  { code: "PR", name: "Paraná (PR)" },
  { code: "RJ", name: "Rio de Janeiro (RJ)" },
  { code: "RN", name: "Rio Grande do Norte (RN)" },
  { code: "RO", name: "Rondônia (RO)" },
  { code: "RR", name: "Roraima (RR)" },
  { code: "RS", name: "Rio Grande do Sul (RS)" },
  { code: "SC", name: "Santa Catarina (SC)" },
  { code: "SE", name: "Sergipe (SE)" },
  { code: "SP", name: "São Paulo (SP)" },
  { code: "TO", name: "Tocantins (TO)" },
];

/**
 * 61 Disciplinas Canônicas Oficiais da Base Consolidada FGV
 */
export const CANONICAL_DISCIPLINES: DisciplineMeta[] = [
  { name: "Língua Portuguesa", module: "Conhecimentos Básicos", count: 28552 },
  { name: "Legislação Específica e Institucional", module: "Conhecimentos Específicos", count: 7009 },
  { name: "Medicina", module: "Conhecimentos Específicos", count: 5140 },
  { name: "Raciocínio Lógico-Matemático", module: "Conhecimentos Básicos", count: 4867 },
  { name: "Atualidades", module: "Conhecimentos Básicos", count: 4152 },
  { name: "Engenharia e Arquitetura", module: "Conhecimentos Específicos", count: 3864 },
  { name: "Conhecimentos Básicos / Gerais", module: "Conhecimentos Básicos", count: 3732 },
  { name: "Legislação do SUS e Saúde Pública", module: "Conhecimentos Específicos", count: 3473 },
  { name: "Noções de Direito", module: "Conhecimentos Específicos", count: 3446 },
  { name: "Informática", module: "Conhecimentos Básicos", count: 3049 },
  { name: "Conhecimentos Específicos", module: "Conhecimentos Específicos", count: 2701 },
  { name: "Tecnologia da Informação", module: "Conhecimentos Específicos", count: 2488 },
  { name: "Pedagogia e Legislação Educacional", module: "Conhecimentos Específicos", count: 2299 },
  { name: "Língua Inglesa", module: "Conhecimentos Básicos", count: 2110 },
  { name: "Direito Constitucional", module: "Conhecimentos Específicos", count: 2026 },
  { name: "História e Geografia de Mato Grosso", module: "Conhecimentos Básicos", count: 1916 },
  { name: "Administração Geral e Pública", module: "Conhecimentos Específicos", count: 1508 },
  { name: "História e Geografia de Rondônia", module: "Conhecimentos Básicos", count: 1490 },
  { name: "Contabilidade Geral", module: "Conhecimentos Específicos", count: 1269 },
  { name: "Direito Administrativo", module: "Conhecimentos Específicos", count: 1222 },
  { name: "Direito da Criança e do Adolescente", module: "Conhecimentos Específicos", count: 879 },
  { name: "Economia e Finanças", module: "Conhecimentos Específicos", count: 833 },
  { name: "Direito Civil", module: "Conhecimentos Específicos", count: 739 },
  { name: "Administração Financeira e Orçamentária (AFO)", module: "Conhecimentos Específicos", count: 713 },
  { name: "Direito Eleitoral", module: "Conhecimentos Específicos", count: 612 },
  { name: "Direito Processual Civil", module: "Conhecimentos Específicos", count: 609 },
  { name: "Direitos Humanos, Ética e Cidadania", module: "Conhecimentos Básicos", count: 602 },
  { name: "Direito Penal e Criminologia", module: "Conhecimentos Específicos", count: 582 },
  { name: "Direito Processual Penal", module: "Conhecimentos Específicos", count: 565 },
  { name: "Direito Tributário", module: "Conhecimentos Específicos", count: 548 },
  { name: "Ciências da Saúde", module: "Conhecimentos Específicos", count: 541 },
  { name: "Direito Notarial e Registral", module: "Conhecimentos Específicos", count: 530 },
  { name: "Estatística", module: "Conhecimentos Específicos", count: 522 },
  { name: "Matemática", module: "Conhecimentos Básicos", count: 517 },
  { name: "História e Geografia do Tocantins", module: "Conhecimentos Básicos", count: 492 },
  { name: "Biologia e Ciências", module: "Conhecimentos Específicos", count: 475 },
  { name: "Comunicação Social e Jornalismo", module: "Conhecimentos Específicos", count: 454 },
  { name: "Enfermagem", module: "Conhecimentos Específicos", count: 422 },
  { name: "Auditoria e Controle", module: "Conhecimentos Específicos", count: 401 },
  { name: "Matemática Financeira", module: "Conhecimentos Específicos", count: 397 },
  { name: "Psicologia", module: "Conhecimentos Específicos", count: 373 },
  { name: "Odontologia", module: "Conhecimentos Específicos", count: 312 },
  { name: "História", module: "Conhecimentos Básicos", count: 309 },
  { name: "Geografia", module: "Conhecimentos Básicos", count: 303 },
  { name: "Legislação e Realidade do Amazonas", module: "Conhecimentos Básicos", count: 302 },
  { name: "História e Geografia do Amapá", module: "Conhecimentos Básicos", count: 297 },
  { name: "Química", module: "Conhecimentos Específicos", count: 288 },
  { name: "Serviço Social", module: "Conhecimentos Específicos", count: 251 },
  { name: "Biblioteconomia e Arquivologia", module: "Conhecimentos Específicos", count: 245 },
  { name: "Farmácia", module: "Conhecimentos Específicos", count: 244 },
  { name: "Direito Ambiental e Sustentabilidade", module: "Conhecimentos Específicos", count: 219 },
  { name: "Física", module: "Conhecimentos Específicos", count: 209 },
  { name: "Legislação Estadual / Institucional", module: "Conhecimentos Específicos", count: 124 },
  { name: "Contabilidade Pública", module: "Conhecimentos Específicos", count: 122 },
  { name: "Direito Empresarial", module: "Conhecimentos Específicos", count: 109 },
  { name: "Direito do Consumidor", module: "Conhecimentos Específicos", count: 107 },
  { name: "Direito Internacional e Serviço Consular", module: "Conhecimentos Específicos", count: 71 },
  { name: "Língua Espanhola", module: "Conhecimentos Básicos", count: 50 },
  { name: "Direito e Processo do Trabalho", module: "Conhecimentos Específicos", count: 44 },
  { name: "Direito Previdenciário", module: "Conhecimentos Específicos", count: 43 },
  { name: "Direito Urbanístico", module: "Conhecimentos Específicos", count: 1 },
];

export const STUDENT_STATUS_OPTIONS = [
  { value: "all", label: "Todas as questões" },
  { value: "unanswered", label: "Não resolvidas" },
  { value: "answered", label: "Já resolvidas" },
  { value: "correct", label: "Que acertei" },
  { value: "wrong", label: "Que errei" },
] as const;

export const ACTIVE_SIMULADO_KEY = "gabarito_livre_active_simulado";

export interface ActiveSimuladoSnapshot {
  examId: string;
  cargoTitle: string;
  concursoTitle: string;
  year: number;
  answeredCount: number;
  totalQuestions: number;
  elapsedSeconds: number;
  selections: Record<number, string>;
  updatedAt: string;
}
