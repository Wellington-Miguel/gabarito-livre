import type {
  BancaDisciplinePriority,
  BancaProfile,
  BancaSlug,
  CareerTrack,
  CareerTrackMeta,
} from "@/types/banca";

export const CAREER_TRACKS: CareerTrackMeta[] = [
  {
    id: "geral",
    label: "Geral da Banca (Tronco Comum)",
    shortLabel: "Geral da Banca",
    description:
      "Estilo universal da examinadora em Português, RLM, Informática, Constitucional e Administrativo — válido para qualquer edital.",
  },
  {
    id: "policial",
    label: "Carreiras Policiais & Segurança",
    shortLabel: "Policial",
    description:
      "Polícia Federal, PRF, Polícias Civis, PM, Polícia Penal, Perícia Oficial e Guardas.",
  },
  {
    id: "tribunais",
    label: "Tribunais, MP, Defensoria & Jurídica",
    shortLabel: "Tribunais & Jurídica",
    description:
      "Técnico e Analista Judiciário (TJ, TRF, TRT, TRE), Ministério Público, Magistratura, Defensoria e OAB.",
  },
  {
    id: "fiscal_controle",
    label: "Fiscal, Tribunais de Contas & Controle",
    shortLabel: "Fiscal & Controle",
    description:
      "Receita Federal, SEFAZ, ISS, TCU, TCEs, CGU e Controladorias Estaduais/Municipais.",
  },
  {
    id: "administrativa",
    label: "Administrativa, Executiva & Reguladoras",
    shortLabel: "Administrativa",
    description:
      "CNU, Ministérios, Autarquias, INSS, Agências Reguladoras, Prefeituras e Assembleias.",
  },
  {
    id: "bancaria",
    label: "Bancária & Sistema Financeiro",
    shortLabel: "Bancária",
    description:
      "Banco do Brasil, Caixa, BNDES, BACEN, CVM, Banrisul, BNB e Cooperativas.",
  },
  {
    id: "saude_educacao",
    label: "Saúde (SUS / EBSERH) & Educação",
    shortLabel: "Saúde & Educação",
    description:
      "Secretarias de Saúde, EBSERH, Hospitais Universitários, Magistério e Secretarias de Educação.",
  },
];

export const BANCA_PROFILES: BancaProfile[] = [
  {
    slug: "fgv",
    name: "Fundação Getulio Vargas",
    shortName: "FGV",
    status: "full_questions_db",
    tagline:
      "Interpretação semântica densa, casos concretos hipotéticos, jurisprudência atualizada do STF/STJ e alternativas milimetricamente próximas.",
    generalSummary:
      "Uma das bancas mais exigentes do país em todas as áreas. Substitui a decoreba isolada por estudos de caso práticos, cobra reescritura e coesão em Português como filtro eliminatório universal e exige domínio de informativos recentes em Direito e pronunciamentos técnicos em Contabilidade/TI.",
    careerSummaries: {
      geral:
        "No tronco comum de qualquer concurso FGV, Língua Portuguesa (reescritura, conectivos e ambiguidade) e RLM/Informática respondem pela maior taxa de eliminação em mínimos por matéria.",
      policial:
        "Dominante em Polícias Civis (PC-RJ, PC-SC, PC-MG, PC-AM), PMs e Perícias. Transforma cada questão de Penal e Processo Penal em uma ocorrência policial com pegadinhas sobre cadeia de custódia, busca domiciliar e crimes funcionais.",
      tribunais:
        "Banca oficial do Exame de Ordem (OAB), ENAM (Magistratura) e dezenas de TJs/TRFs/MPs. Cobra Processo Civil, Constitucional e Administrativo com foco total em súmulas e recursos repetitivos.",
      fiscal_controle:
        "Organizadora da Receita Federal, STN, TCU, CGU e diversas SEFAZ. Exige cálculo rápido em Contabilidade (CPCs), Estatística inferencial, Direito Tributário jurisprudencial e SQL/Ciência de Dados.",
      administrativa:
        "Forte em Ministérios, Câmaras/Assembleias (Câmara dos Deputados, Senado, ALESP) e Agências. Cobra Gestão Estratégica (BSC/SWOT), Lei 14.133/21, AFO (MCASP) e Redação Oficial.",
      bancaria:
        "Quando assume seleções financeiras (como CVM, STN e bancos de fomento), aprofunda Economia, Finanças Corporativas, Matemática Financeira e Mercado de Capitais.",
      saude_educacao:
        "Organiza grandes Secretarias Estaduais de Educação e Saúde (SES-MT, Funsaúde, SEE-MG/SP), cobrando casos clínicos completos, Decreto 7.508/11 no SUS e avaliação formativa/LDB na Educação.",
    },
    supportedCareers: [
      "geral",
      "policial",
      "tribunais",
      "fiscal_controle",
      "administrativa",
      "bancaria",
      "saude_educacao",
    ],
    examStyleBadges: [
      "Múltipla Escolha (A–E)",
      "Estudos de Caso",
      "Português Semântico",
      "Jurisprudência STF/STJ",
    ],
    stats: {
      uniqueQuestions: 58336,
      examsCount: 1499,
      mappedDisciplinesCount: 61,
      typicalFormat: "60 a 100 questões (A–E)",
      penaltyModel: "Sem fator de anulação líquida (chute estratégico permitido)",
    },
  },
  {
    slug: "cebraspe",
    name: "Cebraspe (CESPE/UnB)",
    shortName: "Cebraspe",
    status: "preconfigured_hub",
    tagline:
      "Referência em itens Certo/Errado com fator de correção (1 errada anula 1 certa), interdisciplinaridade e forte peso jurisprudencial.",
    generalSummary:
      "Histórica organizadora de grandes concursos federais. Seu modelo clássico de 120 itens Certo/Errado exige gestão de risco cirúrgica (deixar em branco itens sem confiança estatística), leitura atenta a inversões sutis de conceitos e domínio de julgados recentes.",
    careerSummaries: {
      geral:
        "Em qualquer prova Cebraspe, o texto-base serve para julgar reescrituras gramaticais e inferências diretas; na dúvida real sem eliminação, deixar em branco protege a pontuação líquida.",
      policial:
        "Banca tradicional da Polícia Federal (PF), Polícia Rodoviária Federal (PRF), Polícia Penal Federal e diversas PCs/PMs. Forte peso em Informática/Redes, Contabilidade (PF), Trânsito (PRF) e Processo Penal.",
      tribunais:
        "Forte presença em STJ, TST, TRFs, TJs, MPU e AGU/PGFN. Cobra informativos do STF e STJ quase em tempo real.",
      fiscal_controle:
        "Tradicional em TCs (TCU histórico, TCEs), SEFAZ e BACEN. Mistura TI/Auditoria de Dados com Contabilidade Pública (MCASP) e AFO.",
      administrativa:
        "INSS, Ibama, ICMBio, ANATEL, ANP e Ministérios: foco intenso em Direito Administrativo, Ética (Decreto 1.171/94), AFO e legislação específica da autarquia.",
      bancaria:
        "Organizadora recorrente da Caixa (TI), BACEN e BNB: cobra Segurança Cibernética, Arquitetura de Software e Sistema Financeiro Nacional.",
      saude_educacao:
        "Atua em hospitais federais, Ebserh (edições históricas) e secretarias de educação com itens diretos sobre protocolos clínicos e LDB.",
    },
    supportedCareers: [
      "geral",
      "policial",
      "tribunais",
      "fiscal_controle",
      "administrativa",
      "bancaria",
      "saude_educacao",
    ],
    examStyleBadges: [
      "Certo / Errado (120 itens) ou A–E",
      "1 Errada Anula 1 Certa",
      "Gestão de Branco",
      "Informativos STF/STJ",
    ],
    stats: {
      uniqueQuestions: 0,
      examsCount: 0,
      mappedDisciplinesCount: 45,
      typicalFormat: "120 itens (C/E) ou 60–80 (A–E)",
      penaltyModel: "No modo C/E: +1,00 certo | -1,00 errado | 0,00 em branco",
    },
  },
  {
    slug: "fcc",
    name: "Fundação Carlos Chagas",
    shortName: "FCC",
    status: "preconfigured_hub",
    tagline:
      "A rainha dos TRTs, TRFs e SEFAZ: precisão técnica na letra da lei, súmulas, gramática normativa clássica e raciocínio lógico elegante.",
    generalSummary:
      "Reconhecida pela altíssima qualidade técnica e previsibilidade justa: raramente apresenta questões polêmicas ou mal redigidas. Combina cobrança rigorosa da literalidade legal (prazos, quóruns e competências) com súmulas e doutrina majoritária pacífica.",
    careerSummaries: {
      geral:
        "Português da FCC cobra gramática clássica pura (concordância verbal/nominal, vozes verbais, pronomes oblíquos, crase e pontuação) com textos literários sofisticados.",
      tribunais:
        "Dominante absoluta em TRTs (Direito e Processo do Trabalho), TRFs e TJs. Exige leitura exaustiva da letra seca da CF, CPC, CLT e Regimento Interno + Redação Discursiva filosófica/social.",
      fiscal_controle:
        "Referência em SEFAZ estaduais (SP, BA, PE, SC, GO) e TCEs: provas pesadas de ICMS/Direito Tributário, Contabilidade Avançada e Auditoria.",
      policial:
        "Atua em Polícias Científicas, PMs e Defensorias/Segurança, cobrando literalidade cirúrgica do CP, CPP e leis especiais.",
      administrativa:
        "Assembleias Legislativas, Sabesp, Metrô e autarquias estaduais com foco em Lei 14.133/21 e Administração Pública.",
      bancaria:
        "Histórica em Banco do Brasil (edições anteriores) e bancos estaduais (Banrisul), com Matemática Financeira rigorosa.",
    },
    supportedCareers: [
      "geral",
      "tribunais",
      "fiscal_controle",
      "policial",
      "administrativa",
      "bancaria",
    ],
    examStyleBadges: [
      "Múltipla Escolha (A–E)",
      "Letra da Lei + Súmulas",
      "Gramática Normativa Pura",
      "Discursiva Subjetiva",
    ],
    stats: {
      uniqueQuestions: 0,
      examsCount: 0,
      mappedDisciplinesCount: 42,
      typicalFormat: "60 a 100 questões (A–E)",
      penaltyModel: "Sem penalidade por erro (peso diferenciado por bloco)",
    },
  },
  {
    slug: "vunesp",
    name: "Fundação Vunesp",
    shortName: "Vunesp",
    status: "preconfigured_hub",
    tagline:
      "Enunciados objetivos, alta fidelidade ao texto da lei, Português previsível (crase, regência, conjunções) e tradição em SP e no Brasil.",
    generalSummary:
      "Banca extremamente organizada e direta. Premia o candidato que domina a letra seca da legislação, resolve muitas provas anteriores (alta taxa de repetição dos mesmos artigos!) e treina velocidade em Matemática/RLM e Informática.",
    careerSummaries: {
      geral:
        "Português Vunesp segue um roteiro quase matemático: sinônimos/antônimos, sentido próprio vs. figurado, crase, colocação pronominal, regência e conjunções.",
      tribunais:
        "Banca oficial histórica do TJ-SP (Escrevente, Contador, Assistente, Magistratura) e MP-SP: exige gabaritar letra fria de códigos e Normas da Corregedoria.",
      policial:
        "Tradicional em PC-SP, Academia do Barro Branco (Oficial PM-SP), Soldado PM-SP e Guardas Municipais.",
      administrativa:
        "Centenas de Câmaras Municipais, Prefeituras (SP, Campinas, Ribeirão, SJC) e autarquias estaduais (Unesp, Sabesp).",
      saude_educacao:
        "Gigante em concursos de Magistério (Prefeitura de SP / Estado) e Saúde municipal/estadual.",
      fiscal_controle:
        "ISS de grandes municípios paulistas (ISS-SP, ISS-Campinas) e TCE-SP.",
    },
    supportedCareers: [
      "geral",
      "tribunais",
      "policial",
      "administrativa",
      "saude_educacao",
      "fiscal_controle",
    ],
    examStyleBadges: [
      "Múltipla Escolha (A–E)",
      "Alta Literalidade Legal",
      "Padrão Repetível",
      "Português Estruturado",
    ],
    stats: {
      uniqueQuestions: 0,
      examsCount: 0,
      mappedDisciplinesCount: 38,
      typicalFormat: "50 a 100 questões (A–E)",
      penaltyModel: "Sem penalidade por erro (nota de corte elevada — 85%+)",
    },
  },
  {
    slug: "cesgranrio",
    name: "Fundação Cesgranrio",
    shortName: "Cesgranrio",
    status: "preconfigured_hub",
    tagline:
      "Líder em Carreiras Bancárias, Estatais (Petrobras/Transpetro) e Concurso Nacional Unificado (CNU), com enunciados contextualizados.",
    generalSummary:
      "Conhecida por provas equilibradas, textos bem selecionados, cobrança moderna de Políticas Públicas, Ética, Diversidade, Atualidades do Mercado Financeiro e Redação Dissertativo-Argumentativa decisiva.",
    careerSummaries: {
      geral:
        "Português foca em compreensão global, referentes pronominais ('que/o qual/cujo'), pontuação e uso de conectivos sem pegadinhas artificiais.",
      bancaria:
        "Dominante absoluta em Banco do Brasil, Caixa Econômica Federal, BNDES, BACEN (apoio) e Basa: foco em Conhecimentos Bancários, Open Finance, Pix, Lavagem de Dinheiro, Vendas/Negociação e TI.",
      administrativa:
        "Banca do CNU 1ª Edição, Petrobras, Transpetro, IBGE e IPEA: forte cobrança de Políticas Públicas, Administração Pública e Realidade Brasileira.",
      fiscal_controle:
        "Atua em estatais federais e controle interno corporativo (Compliance, Lei das Estatais 13.303/16 e Contabilidade).",
    },
    supportedCareers: [
      "geral",
      "bancaria",
      "administrativa",
      "fiscal_controle",
    ],
    examStyleBadges: [
      "Múltipla Escolha (A–E)",
      "Forte em Bancos & CNU",
      "Políticas Públicas & Ética",
      "Redação Eliminatória",
    ],
    stats: {
      uniqueQuestions: 0,
      examsCount: 0,
      mappedDisciplinesCount: 32,
      typicalFormat: "60 a 70 questões (A–E) + Redação",
      penaltyModel: "Sem penalidade líquida (atenção a mínimos por bloco)",
    },
  },
  {
    slug: "ibfc",
    name: "IBFC",
    shortName: "IBFC",
    status: "preconfigured_hub",
    tagline:
      "Gigante em EBSERH, Correios, Polícias Penais/Militar e Tribunais Estaduais: questões diretas de quatro ou cinco alternativas.",
    generalSummary:
      "O Instituto Brasileiro de Formação e Capacitação conduz megaconcursos nacionais (Correios, EBSERH) e estaduais. Suas provas privilegiam classificação morfossintática direta, RLM de tabelas-verdade/conjuntos e letra expressa da lei.",
    careerSummaries: {
      geral:
        "Em RLM e Informática, o IBFC cobra diretamente tabelas-verdade, equivalências e atalhos de teclado/fórmulas básicas sem textos longos.",
      saude_educacao:
        "Referência nacional na rede EBSERH e Secretarias Estaduais de Saúde (Lei 8.080, 8.142, Decreto 7.508 e Regimento EBSERH) e Educação.",
      policial:
        "Forte em Polícias Penais (BA, MG, GO, AC), PMs (PM-BA, PM-PB, PM-RN) e PCs.",
      administrativa:
        "Correios, IBGE (temporários/efetivos) e órgãos estaduais.",
      tribunais:
        "TJ-MG, TJ-PE e TRTs regionais.",
    },
    supportedCareers: [
      "geral",
      "saude_educacao",
      "policial",
      "administrativa",
      "tribunais",
    ],
    examStyleBadges: [
      "Múltipla Escolha (A–D ou A–E)",
      "Enunciados Curtos",
      "Forte em EBSERH & Policial",
      "Morfossintaxe Direta",
    ],
    stats: {
      uniqueQuestions: 0,
      examsCount: 0,
      mappedDisciplinesCount: 35,
      typicalFormat: "50 a 80 questões (A–D ou A–E)",
      penaltyModel: "Sem penalidade por erro (exige mínimo por disciplina)",
    },
  },
  {
    slug: "aocp",
    name: "Instituto AOCP",
    shortName: "Instituto AOCP",
    status: "preconfigured_hub",
    tagline:
      "Forte atuação em MP, TRTs, Polícias, Perícias e EBSERH/Saúde, com foco em gramática normativa e legislação seca com troca de prazos.",
    generalSummary:
      "Banca paranaense de alcance nacional. Costuma cobrar análise sintática tradicional em Português (funções do SE/QUE, regência, acentuação) e artigos literais com inversão entre regra geral e exceção em Direito.",
    careerSummaries: {
      geral:
        "Provas limpas e objetivas: quem faz revisão espaçada de letra da lei e gramática normativa atinge índices altíssimos.",
      policial:
        "PMs, Polícias Científicas/Perícia Oficial (PR, PE, GO), PC-GO e Polícias Penais.",
      tribunais:
        "MP-RS, MP-MS, TRTs e Defensorias Estaduais.",
      saude_educacao:
        "Concursos nacionais anteriores da EBSERH e grandes prefeituras/estados.",
      administrativa:
        "SANEPAR, BRDE, autarquias e conselhos profissionais.",
    },
    supportedCareers: [
      "geral",
      "policial",
      "tribunais",
      "saude_educacao",
      "administrativa",
    ],
    examStyleBadges: [
      "Múltipla Escolha (A–E)",
      "Análise Sintática Clássica",
      "Troca de Prazos Legais",
    ],
    stats: {
      uniqueQuestions: 0,
      examsCount: 0,
      mappedDisciplinesCount: 34,
      typicalFormat: "50 a 80 questões (A–E)",
      penaltyModel: "Sem penalidade por erro",
    },
  },
  {
    slug: "idecan",
    name: "IDECAN",
    shortName: "IDECAN",
    status: "preconfigured_hub",
    tagline:
      "Crescente em Carreiras Policiais, Perícias, Fiscos Municipais e IFs: Português técnico pesado e cobrança minuciosa de detalhes legais.",
    generalSummary:
      "O IDECAN elevou fortemente a complexidade de suas provas recentes: cobra classificação sintática profunda em Português (período composto, fonética/dígrafos, morfologia), RLM trabalhoso e rodapés de leis especiais.",
    careerSummaries: {
      geral:
        "Atenção máxima a Fonética (encontros vocálicos, dígrafos, contagem de fonemas vs. letras) e Período Composto — temas raros em outras bancas, mas carimbados no IDECAN!",
      policial:
        "PRF (apoio histórico), PC-CE, PM-CE, Perícia Forense (PEFOCE), Polícia Penal-CE e Guardas.",
      saude_educacao:
        "Institutos Federais (IFs — TAE e Docentes) e Secretarias de Saúde.",
      fiscal_controle:
        "Fiscos municipais e estaduais e Controladorias.",
      administrativa:
        "INMETRO, autarquias federais e conselhos de fiscalização profissional.",
    },
    supportedCareers: [
      "geral",
      "policial",
      "saude_educacao",
      "fiscal_controle",
      "administrativa",
    ],
    examStyleBadges: [
      "Múltipla Escolha (A–D ou A–E)",
      "Fonética & Sintaxe Pesada",
      "Detalhes de Legislação",
    ],
    stats: {
      uniqueQuestions: 0,
      examsCount: 0,
      mappedDisciplinesCount: 32,
      typicalFormat: "60 a 100 questões",
      penaltyModel: "Sem penalidade por erro",
    },
  },
];

export function getBancaProfile(slug: string): BancaProfile | undefined {
  return BANCA_PROFILES.find((b) => b.slug === slug.toLowerCase());
}

export function getCareerMeta(track: CareerTrack): CareerTrackMeta {
  return CAREER_TRACKS.find((c) => c.id === track) ?? CAREER_TRACKS[0];
}

/**
 * Disciplinas Policiais FGV mantidas com compatibilidade total + careerTracks explícito
 */
export const FGV_POLICE_DISCIPLINES: BancaDisciplinePriority[] = [
  {
    discipline: "Língua Portuguesa",
    shortLabel: "Português",
    module: "Conhecimentos Básicos",
    careerTracks: ["geral", "policial", "tribunais", "fiscal_controle", "administrativa", "bancaria", "saude_educacao"],
    weightPercent: 24,
    trapLevel: "Crítico",
    hotTopics: [
      "Reescritura (manutenção de sentido vs. correção)",
      "Tipologia e gêneros textuais (injuntivo, narrativo, dissertativo)",
      "Valor semântico dos conectivos (causa vs. explicação, concessão)",
      "Ambiguidade estrutural, implícitos e inferências válidas",
      "Funções do 'QUE' e do 'SE' + Crase",
    ],
    recommendedKeywords: ["reescritura", "sentido", "conjunção", "ambiguidade"],
    targetCargos: ["Todos os Cargos", "Analista", "Técnico", "Auditor", "Policial"],
    bancaTrapSummary:
      "Cobra se a troca de uma estrutura altera o sentido original, muda a relação lógica entre orações ou elimina uma ambiguidade.",
  },
  {
    discipline: "Direito Penal e Criminologia",
    shortLabel: "Penal & Criminologia",
    module: "Conhecimentos Específicos",
    careerTracks: ["policial", "tribunais"],
    weightPercent: 16,
    trapLevel: "Crítico",
    hotTopics: [
      "Teoria do Crime: Erro de Tipo vs. Erro de Proibição",
      "Iter Criminis: Desistência Voluntária, Arrependimento Eficaz e Posterior",
      "Crimes contra a Administração Pública (Peculato, Concussão, Corrupção)",
      "Crimes contra a Pessoa e Patrimônio (qualificadoras e Súmulas STJ)",
      "Criminologia: Escolas, Prevenção (1ª, 2ª, 3ª) e Vitimologia",
    ],
    recommendedKeywords: ["peculato", "arrependimento", "erro de tipo", "criminologia"],
    targetCargos: ["Delegado", "Investigador", "Analista Judiciário", "Técnico", "Policial Penal"],
    bancaTrapSummary:
      "Enunciados em forma de narrativa prática. Cuidado redobrado com dolo eventual vs. culpa consciente, crimes funcionais e súmulas do STJ.",
  },
  {
    discipline: "Direito Processual Penal",
    shortLabel: "Processo Penal",
    module: "Conhecimentos Específicos",
    careerTracks: ["policial", "tribunais"],
    weightPercent: 15,
    trapLevel: "Crítico",
    hotTopics: [
      "Inquérito Policial (características, sigilo, Súmula Vinculante 14 e arquivamento)",
      "Cadeia de Custódia da Prova (Arts. 158-A a 158-F do CPP)",
      "Busca Domiciliar sem Mandado e Fundadas Razões (STF/STJ)",
      "Reconhecimento de Pessoas (Art. 226 CPP — nulidade STJ)",
      "Prisão em Flagrante, Preventiva, Temporária e ANPP",
    ],
    recommendedKeywords: ["inquérito", "flagrante", "cadeia de custódia", "reconhecimento"],
    targetCargos: ["Delegado", "Investigador", "Escrivão", "Analista Judiciário", "Perito"],
    bancaTrapSummary:
      "Forte cobrança de jurisprudência recente do STJ/STF superando leituras antigas do CPP (ex.: Art. 226 cogente e vedação de preventiva de ofício).",
  },
  {
    discipline: "Direito Constitucional",
    shortLabel: "Constitucional",
    module: "Conhecimentos Específicos",
    careerTracks: ["geral", "policial", "tribunais", "fiscal_controle", "administrativa"],
    weightPercent: 14,
    trapLevel: "Alto",
    hotTopics: [
      "Art. 5º: Inviolabilidade domiciliar, sigilo de dados vs. comunicações, remédios",
      "Repartição de Competências (União vs. Estados vs. Municípios)",
      "Poder Legislativo, Processo Legislativo e CPI (Art. 58, §3º)",
      "Controle de Constitucionalidade e Segurança Pública (Art. 144)",
    ],
    recommendedKeywords: ["inviolável", "competência", "comissão parlamentar", "habeas corpus"],
    targetCargos: ["Todos os Cargos Públicos", "Tribunais", "Fiscos", "Policial"],
    bancaTrapSummary:
      "Mistura competências privativas e concorrentes e contrapõe poderes diretos da CPI/MP com a cláusula de reserva de jurisdição.",
  },
  {
    discipline: "Direito Administrativo",
    shortLabel: "Administrativo",
    module: "Conhecimentos Específicos",
    careerTracks: ["geral", "policial", "tribunais", "fiscal_controle", "administrativa"],
    weightPercent: 14,
    trapLevel: "Alto",
    hotTopics: [
      "Nova Lei de Licitações e Contratos (Lei 14.133/2021)",
      "Nova Improbidade Administrativa (Lei 14.230/2021 — dolo específico)",
      "Poder de Polícia (Ciclo de Polícia e delegação — STF Tema 532)",
      "Responsabilidade Civil do Estado e Atos Administrativos",
    ],
    recommendedKeywords: ["14.133", "improbidade", "poder de polícia", "responsabilidade civil"],
    targetCargos: ["Administrativo", "Tribunais", "Controle", "Policial"],
    bancaTrapSummary:
      "Explora intensamente o fim da improbidade culposa (Lei 14.230/21), modalidades da Lei 14.133/21 e responsabilidade objetiva estatal.",
  },
  {
    discipline: "Raciocínio Lógico-Matemático",
    shortLabel: "RLM",
    module: "Conhecimentos Básicos",
    careerTracks: ["geral", "policial", "tribunais", "fiscal_controle", "administrativa", "bancaria"],
    weightPercent: 10,
    trapLevel: "Alto",
    hotTopics: [
      "Negação e Equivalência de Proposições Compostas ('Se... então')",
      "Quantificadores Lógicos ('Todo', 'Algum', 'Nenhum')",
      "Princípio da Casa dos Pombos e Problemas de Verdades/Mentiras",
      "Análise Combinatória, Probabilidade e Conjuntos",
    ],
    recommendedKeywords: ["negação", "equivalente", "probabilidade", "pelo menos"],
    targetCargos: ["Técnico", "Analista", "Auditor", "Bancário", "Policial"],
    bancaTrapSummary:
      "Contextualiza proposições lógicas em diálogos e regras práticas; dominar Regra do MANÉ, contrapositiva e Casa dos Pombos destrava a prova.",
  },
  {
    discipline: "Informática",
    shortLabel: "Informática",
    module: "Conhecimentos Básicos",
    careerTracks: ["geral", "policial", "tribunais", "administrativa", "bancaria", "saude_educacao"],
    weightPercent: 8,
    trapLevel: "Moderado",
    hotTopics: [
      "Planilhas Eletrônicas (Excel/Calc — PROCV, CONT.SE, referências $)",
      "Segurança da Informação: Ransomware, Phishing, Rootkit, Assinatura Digital",
      "Redes, Protocolos (HTTPS, DNS, VPN), Navegadores e Nuvem",
      "Windows 10/11 e Editores de Texto (Word/Writer)",
    ],
    recommendedKeywords: ["ransomware", "phishing", "assinatura digital", "excel"],
    targetCargos: ["Todos os Cargos"],
    bancaTrapSummary:
      "Forte foco em simulação de fórmulas do Excel/Calc e conceitos da Cartilha de Segurança do CERT.br.",
  },
  {
    discipline: "Legislação Específica e Institucional",
    shortLabel: "Legislação Específica",
    module: "Conhecimentos Específicos",
    careerTracks: ["policial", "tribunais", "administrativa"],
    weightPercent: 8,
    trapLevel: "Alto",
    hotTopics: [
      "Regime Jurídico dos Servidores (Lei 8.112/90 e Estatutos Estaduais)",
      "Lei de Drogas (11.343/06), Abuso de Autoridade (13.869/19) e Maria da Penha",
      "Regimentos Internos de Tribunais e Leis Orgânicas",
    ],
    recommendedKeywords: ["reintegração", "abuso de autoridade", "maria da penha", "regimento"],
    targetCargos: ["Tribunais", "Policial", "Executivo"],
    bancaTrapSummary:
      "Cobra prazos, quóruns regimentais, formas de provimento/vacância e exceções literais de leis especiais.",
  },
  {
    discipline: "Direitos Humanos, Ética e Cidadania",
    shortLabel: "Ética & Direitos Humanos",
    module: "Conhecimentos Básicos",
    careerTracks: ["geral", "policial", "administrativa", "tribunais"],
    weightPercent: 5,
    trapLevel: "Moderado",
    hotTopics: [
      "Código de Ética (Decreto 1.171/94 — penalidade exclusiva de Censura)",
      "Hierarquia dos Tratados de Direitos Humanos no STF (Emenda vs. Supralegal)",
      "Pacto de San José da Costa Rica e Regras de Mandela",
    ],
    recommendedKeywords: ["direitos humanos", "tratados", "ética", "mandela"],
    targetCargos: ["Executivo", "Policial", "Tribunais"],
    bancaTrapSummary:
      "Atenção ao quórum de 3/5 em 2 turnos nas 2 Casas para tratados equivalentes a EC e às atribuições da Comissão de Ética.",
  },
];
