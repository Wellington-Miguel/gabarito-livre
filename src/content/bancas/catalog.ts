import type { BancaProfile, PoliceDisciplinePriority } from "@/types/banca";

export const BANCA_PROFILES: BancaProfile[] = [
  {
    slug: "fgv",
    name: "Fundação Getulio Vargas",
    shortName: "FGV",
    status: "active",
    tagline:
      "Interpretação densa, casos concretos policiais baseados no STF/STJ e alternativas milimetricamente próximas.",
    policeFocusSummary:
      "Banca dominante em concursos de Polícia Civil (PC-RJ, PC-SC, PC-MG, PC-AM, PC-RN), Polícia Militar (PM-SP, PM-RJ, PM-CE), Polícia Penal e Perícia Oficial. Reprova pelo Português próprio ('FGVês') e por cobrar Direito Penal/Processual em narrativas práticas.",
    examStyleBadges: [
      "Múltipla Escolha (A–E)",
      "Casos Concretos ('João e Maria')",
      "Português Eliminatório",
      "Informativos STF/STJ",
    ],
    stats: {
      uniqueQuestions: 58336,
      examsCount: 1499,
      policeDisciplinesCount: 9,
      typicalFormat: "60 a 100 questões (A–E) • Sem fator de anulação líquida",
    },
  },
  {
    slug: "cebraspe",
    name: "Cebraspe (CESPE/UnB)",
    shortName: "Cebraspe",
    status: "coming_soon",
    tagline:
      "Julgamento Certo/Errado com penalidade (1 errada anula 1 certa) e forte cobrança jurisprudencial.",
    policeFocusSummary:
      "Histórica em PF, PRF e diversas Polícias Civis e Científicas. Módulo em preparação para futura ingestão de provas.",
    examStyleBadges: ["Certo / Errado", "1 Errada = -1 Certa", "Jurisprudência Pura"],
    stats: {
      uniqueQuestions: 0,
      examsCount: 0,
      policeDisciplinesCount: 9,
      typicalFormat: "120 itens Certo / Errado",
    },
  },
  {
    slug: "fcc",
    name: "Fundação Carlos Chagas",
    shortName: "FCC",
    status: "coming_soon",
    tagline:
      "Precisão técnica na letra da lei combinada com doutrina consolidada e raciocínio estruturado.",
    policeFocusSummary:
      "Presente em carreiras de Segurança, Tribunais e Perícias estaduais. Estrutura pronta para expansão.",
    examStyleBadges: ["Múltipla Escolha (A–E)", "Letra da Lei + Súmulas"],
    stats: {
      uniqueQuestions: 0,
      examsCount: 0,
      policeDisciplinesCount: 8,
      typicalFormat: "60 a 80 questões (A–E)",
    },
  },
  {
    slug: "vunesp",
    name: "Fundação Vunesp",
    shortName: "Vunesp",
    status: "coming_soon",
    tagline:
      "Enunciados diretos, fidelidade ao texto legal e recorrência previsível de temas clássicos.",
    policeFocusSummary:
      "Tradicional em carreiras da PC-SP, Academia do Barro Branco e Guardas Municipais.",
    examStyleBadges: ["Múltipla Escolha (A–E)", "Alta Literalidade"],
    stats: {
      uniqueQuestions: 0,
      examsCount: 0,
      policeDisciplinesCount: 8,
      typicalFormat: "60 a 80 questões (A–E)",
    },
  },
];

/**
 * As 9 Disciplinas-Chave da Área Policial na FGV mapeadas 1:1 com CANONICAL_DISCIPLINES.
 */
export const FGV_POLICE_DISCIPLINES: PoliceDisciplinePriority[] = [
  {
    discipline: "Língua Portuguesa",
    shortLabel: "Português FGV",
    module: "Conhecimentos Básicos",
    policeWeightPercent: 24,
    trapLevel: "Crítico",
    hotTopics: [
      "Reescritura (manutenção de sentido vs. correção)",
      "Tipologia e gêneros textuais (injuntivo, narrativo, dissertativo)",
      "Valor semântico dos conectivos (causa vs. explicação, concessão)",
      "Ambiguidade estrutural, implícitos e inferências válidas",
      "Funções do 'QUE' e do 'SE' + Crase",
    ],
    recommendedKeywords: ["reescritura", "sentido", "conjunção", "ambiguidade"],
    targetCargos: ["Investigador", "Inspetor", "Escrivão", "Soldado", "Delegado", "Perito"],
    fgvTrapSummary:
      "A FGV raramente pede nomenclatura gramatical isolada: ela cobra se a troca de uma estrutura altera o sentido original ou elimina uma ambiguidade.",
  },
  {
    discipline: "Direito Penal e Criminologia",
    shortLabel: "Penal & Criminologia",
    module: "Conhecimentos Específicos",
    policeWeightPercent: 16,
    trapLevel: "Crítico",
    hotTopics: [
      "Teoria do Crime: Erro de Tipo vs. Erro de Proibição",
      "Iter Criminis: Desistência Voluntária, Arrependimento Eficaz e Posterior",
      "Crimes contra a Administração Pública (Peculato, Concussão, Corrupção)",
      "Crimes contra a Pessoa e Patrimônio (qualificadoras e Súmulas STJ)",
      "Criminologia: Escolas, Prevenção (1ª, 2ª, 3ª) e Vitimologia",
    ],
    recommendedKeywords: ["peculato", "arrependimento", "erro de tipo", "criminologia"],
    targetCargos: ["Delegado", "Investigador", "Inspetor", "Escrivão", "Policial Penal"],
    fgvTrapSummary:
      "Todo enunciado é uma mini-novela policial ('Caio, policial civil, durante diligência...'). Cuidado redobrado com dolo eventual vs. culpa consciente e crimes funcionais.",
  },
  {
    discipline: "Direito Processual Penal",
    shortLabel: "Processo Penal",
    module: "Conhecimentos Específicos",
    policeWeightPercent: 15,
    trapLevel: "Crítico",
    hotTopics: [
      "Inquérito Policial (características, sigilo, Súmula Vinculante 14 e arquivamento)",
      "Cadeia de Custódia da Prova (Arts. 158-A a 158-F do CPP)",
      "Busca Domiciliar sem Mandado e Fundadas Razões (STF/STJ)",
      "Reconhecimento de Pessoas (Art. 226 CPP — nulidade STJ)",
      "Prisão em Flagrante, Preventiva, Temporária e ANPP",
    ],
    recommendedKeywords: ["inquérito", "flagrante", "cadeia de custódia", "reconhecimento"],
    targetCargos: ["Delegado", "Investigador", "Escrivão", "Inspetor", "Perito"],
    fgvTrapSummary:
      "A FGV cobra jurisprudência recentíssima do STJ/STF contrariando a leitura apressada do CPP antigo (ex: Art. 226 não é mais 'mera recomendação'!).",
  },
  {
    discipline: "Direito Constitucional",
    shortLabel: "Constitucional",
    module: "Conhecimentos Específicos",
    policeWeightPercent: 11,
    trapLevel: "Alto",
    hotTopics: [
      "Art. 5º: Inviolabilidade domiciliar, sigilo de dados vs. comunicações, algemas (SV 11)",
      "Art. 144: Segurança Pública, competências das Polícias e Guardas Municipais (STF)",
      "Remédios Constitucionais (HC, Mandado de Segurança, Habeas Data)",
      "Comissão Parlamentar de Inquérito (CPI — poderes instrutórios e reserva de jurisdição)",
    ],
    recommendedKeywords: ["art. 144", "inviolável", "segurança pública", "habeas corpus"],
    targetCargos: ["Soldado", "Oficial", "Investigador", "Delegado", "Policial Penal"],
    fgvTrapSummary:
      "Adora misturar o que a CPI ou o Delegado/MP podem requisitar diretamente (dados cadastrais/fiscais na CPI) com o que exige ordem judicial (interceptação telefônica e busca domiciliar).",
  },
  {
    discipline: "Direito Administrativo",
    shortLabel: "Administrativo",
    module: "Conhecimentos Específicos",
    policeWeightPercent: 10,
    trapLevel: "Alto",
    hotTopics: [
      "Poder de Polícia: Ciclo de Polícia e delegação a estatais (STF Tema 532)",
      "Responsabilidade Civil do Estado (ação policial, bala perdida, morte de detento)",
      "Atos Administrativos (anulação, revogação, convalidação e atributos)",
      "Nova Improbidade Administrativa (Lei 14.230 — exigência de dolo específico)",
    ],
    recommendedKeywords: ["poder de polícia", "improbidade", "responsabilidade civil", "anulação"],
    targetCargos: ["Investigador", "Escrivão", "Delegado", "Oficial", "Inspetor"],
    fgvTrapSummary:
      "Fique atento à reforma da Lei de Improbidade (não existe mais modalidade culposa!) e à diferença entre polícia administrativa (preventiva/bens) e polícia judiciária (repressiva/pessoas).",
  },
  {
    discipline: "Legislação Específica e Institucional",
    shortLabel: "Leis Penais & Estatutos",
    module: "Conhecimentos Específicos",
    policeWeightPercent: 8,
    trapLevel: "Alto",
    hotTopics: [
      "Lei de Drogas (11.343/06): Porte pessoal (STF Tema 506) vs. Tráfico Privilegiado",
      "Abuso de Autoridade (13.869/19): exigência de finalidade específica e divergência hermenêutica",
      "Interceptação Telefônica (9.296/96), Organizações Criminosas (12.850/13) e Hediondos",
      "Lei Maria da Penha (medidas protetivas concedidas pelo Delegado/Policial — Art. 12-C)",
    ],
    recommendedKeywords: ["abuso de autoridade", "drogas", "maria da penha", "hediondos"],
    targetCargos: ["Delegado", "Investigador", "Policial Penal", "Soldado", "Escrivão"],
    fgvTrapSummary:
      "Na Lei Maria da Penha (Art. 12-C), a FGV cobra exatamente a ordem de quem pode afastar o agressor do lar (Juiz -> Delegado se não for sede de comarca -> Policial se não houver delegado).",
  },
  {
    discipline: "Raciocínio Lógico-Matemático",
    shortLabel: "RLM FGV",
    module: "Conhecimentos Básicos",
    policeWeightPercent: 7,
    trapLevel: "Alto",
    hotTopics: [
      "Negação e Equivalência de Proposições Compostas ('Se... então', 'Ou... ou')",
      "Quantificadores Lógicos ('Todo', 'Algum', 'Nenhum')",
      "Princípio da Casa dos Pombos ('pior cenário garantido')",
      "Problemas de Verdades e Mentiras (interrogatório de suspeitos) e Combinatória",
    ],
    recommendedKeywords: ["negação", "equivalente", "suspeitos", "pelo menos"],
    targetCargos: ["Investigador", "Escrivão", "Soldado", "Perito", "Papiloscopista"],
    fgvTrapSummary:
      "A FGV contextualiza lógica proposicional como depoimentos conflitantes de testemunhas/suspeitos. Dominar a Regra do MANÉ e contrapositiva resolve metade da prova.",
  },
  {
    discipline: "Informática",
    shortLabel: "Informática & Cyber",
    module: "Conhecimentos Básicos",
    policeWeightPercent: 5,
    trapLevel: "Moderado",
    hotTopics: [
      "Segurança da Informação: Ransomware, Phishing, Spear Phishing, Rootkit, Botnet",
      "Criptografia, Hash (integridade de vestígio digital) e Assinatura Digital",
      "Redes, Protocolos (HTTPS, DNS, VPN, Deep/Dark Web) e Navegadores",
      "Planilhas (Excel/Calc — PROCV, CONT.SE, referências $) e Windows 10/11",
    ],
    recommendedKeywords: ["ransomware", "phishing", "assinatura digital", "excel"],
    targetCargos: ["Investigador", "Escrivão", "Inspetor", "Soldado"],
    fgvTrapSummary:
      "Em carreiras policiais, a FGV puxa pesado em Segurança/Malwares, preservação de hash SHA-256 e atalhos ou fórmulas capciosas do Excel/Calc.",
  },
  {
    discipline: "Direitos Humanos, Ética e Cidadania",
    shortLabel: "Direitos Humanos",
    module: "Conhecimentos Básicos",
    policeWeightPercent: 4,
    trapLevel: "Moderado",
    hotTopics: [
      "Hierarquia dos Tratados de Direitos Humanos no STF (Emenda vs. Supralegal)",
      "Pacto de San José da Costa Rica (CADH) e Audiência de Custódia",
      "Regras de Mandela (tratamento de pessoas presas) e Uso Progressivo da Força",
      "Prevenção e Combate à Tortura",
    ],
    recommendedKeywords: ["direitos humanos", "tratados", "mandela", "tortura"],
    targetCargos: ["Policial Penal", "Soldado", "Investigador", "Delegado", "Guarda"],
    fgvTrapSummary:
      "A armadilha número 1 é afirmar que todo tratado de direitos humanos tem status constitucional: só tem equivalência de Emenda se aprovado por 3/5 em 2 turnos nas duas Casas!",
  },
];
