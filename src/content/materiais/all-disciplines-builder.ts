import { CANONICAL_DISCIPLINES, type DisciplineMeta } from "@/lib/constants";
import { disciplineToSlug } from "@/lib/utils";
import type { BancaSlug, CareerTrack } from "@/types/banca";
import type {
  DisciplineCluster,
  DisciplineStudyPackage,
  EssentialTopicItem,
  HighlightedLawArticle,
  LearningStage,
  MindMapNode,
  OpenSourceResource,
  StudySubtopic,
  SummarySection,
} from "@/types/materials";
import {
  DEEP_DISCIPLINE_PACKAGES,
  type BaseDisciplineStudyPackage,
} from "./deep-packages";

interface DomainBlueprint {
  cluster: DisciplineCluster;
  overview: string;
  fgvAngle: string;
  topics: [string, string, string, string];
  keywords: [string, string, string, string];
  pillars: [string, string, string];
  trapAlert: string;
  normDiploma: string;
  normRef: string;
  normTitle: string;
  normRawText: string;
  normTrap: string;
  normUrl: string;
  sources: {
    title: string;
    provider: string;
    kind: OpenSourceResource["kind"];
    url: string;
    description: string;
  }[];
}

const SPECIFIC_BLUEPRINTS: Record<string, Partial<DomainBlueprint>> = {
  Medicina: {
    cluster: "saude_biologicas",
    overview:
      "Clínica Médica, Cirurgia Geral, Pediatria, Ginecologia e Obstetrícia, Medicina Preventiva/Epidemiologia, Urgências e Ética Médica (CFM).",
    fgvAngle:
      "A FGV cobra casos clínicos completos estilo Residência/Perícia Médica com conduta diagnóstica e terapêutica baseada nas Diretrizes Brasileiras (SBC, SBD, MS) e Código de Ética Médica.",
    topics: [
      "Clínica Médica e Emergências Cardiovasculares/Sépticas",
      "Vigilância Epidemiológica, Notificação Compulsória e SUS",
      "Pediatria (PNI/Vacinação) e Ginecologia/Obstetrícia (Pré-Natal)",
      "Código de Ética Médica (Resolução CFM 2.217/2018) e Documentos Médicos",
    ],
    keywords: ["paciente", "diagnóstico", "notificação", "ética médica"],
    normDiploma: "Código de Ética Médica (Resolução CFM nº 2.217/2018)",
    normRef: "Cap. IX — Sigilo Profissional (Art. 73)",
    normTitle: "Regra do Sigilo Médico e Exceções Legais",
    normRawText:
      "É vedado ao médico revelar fato de que tenha conhecimento em virtude do exercício de sua profissão, ==salvo por motivo justo, dever legal ou consentimento, por escrito, do paciente==. Permanece essa proibição: a) mesmo que o fato seja de conhecimento público ou o paciente tenha falecido; b) ==quando de seu depoimento como testemunha==.",
    normTrap:
      "Mesmo intimado como testemunha em juízo, o médico declarará seu impedimento quanto a fatos cobertos pelo sigilo profissional!",
    normUrl: "https://portal.cfm.org.br/etica-medica/codigo-2010/",
  },
  "Engenharia e Arquitetura": {
    cluster: "engenharia_ciencias",
    overview:
      "Planejamento e Orçamento de Obras (SINAPI, BDI, Curva ABC, PERT/CPM), Estruturas, Instalações, Acessibilidade (NBR 9050), Licenciamento e Obras Públicas na Lei 14.133/2021.",
    fgvAngle:
      "Forte cobrança de gerenciamento de projetos de obras (caminho crítico PERT/CPM, composição de BDI Acórdão 2622/2013 TCU), NBR 9050 (Acessibilidade) e fiscalização contratual.",
    topics: [
      "Orçamentação de Obras Públicas: SINAPI, Curva ABC e BDI (TCU)",
      "Planejamento e Controle: Cronograma Físico-Financeiro e Rede PERT/CPM",
      "Normas Técnicas ABNT: NBR 9050 (Acessibilidade), NBR 6118 e Patologias",
      "Contratação de Obras e Serviços de Engenharia na Lei 14.133/2021",
    ],
    keywords: ["obra", "BDI", "NBR", "cronograma"],
    normDiploma: "Lei nº 14.133/2021 & Jurisprudência de Obras do TCU",
    normRef: "Art. 6º, XII, XXV e XXVI (Obra, Projeto Básico e Anteprojeto)",
    normTitle: "Regimes de Contratação de Engenharia e BDI Diferenciado",
    normRawText:
      "Na contratação de obras e serviços de engenharia sob a ==Lei 14.133/2021==, admitem-se os regimes de empreitada por preço unitário, preço global, integral, contratação por tarefa, ==contratação integrada== (a partir de anteprojeto) e ==semi-integrada== (a partir de projeto básico). Conforme ==Súmula 253 do TCU==, aplica-se ==BDI reduzido== para fornecimento de materiais e equipamentos de natureza específica relevantes.",
    normTrap:
      "Imposto de Renda Pessoa Jurídica (IRPJ) e CSLL NÃO podem compor o cálculo do BDI de obras públicas (Súmula 254 TCU)!",
    normUrl: "https://portal.tcu.gov.br/obras-publicas/",
  },
  "Pedagogia e Legislação Educacional": {
    cluster: "linguagens_humanas",
    overview:
      "Lei de Diretrizes e Bases da Educação (LDB — Lei 9.394/1996), BNCC, PNE, ECA aplicado à escola, Tendências Pedagógicas, Didática, Avaliação (Diagnóstica, Formativa e Somativa) e Educação Inclusiva.",
    fgvAngle:
      "A FGV apresenta situações reais de sala de aula e gestão escolar pedindo a classificação em Avaliação Formativa/Mediadora, Tendências Progressistas (Luckesi/Libâneo) ou dispositivos atualizados da LDB e BNCC.",
    topics: [
      "LDB (Lei 9.394/1996): Organização da Educação Nacional, Carga Horária e Níveis",
      "Base Nacional Comum Curricular (BNCC) e Projeto Político-Pedagógico (PPP)",
      "Teorias da Aprendizagem (Piaget, Vygotsky, Wallon) e Tendências Pedagógicas",
      "Avaliação Escolar (Diagnóstica, Formativa, Somativa) e Educação Especial Inclusiva",
    ],
    keywords: ["LDB", "avaliação", "currículo", "aprendizagem"],
    normDiploma: "Lei de Diretrizes e Bases da Educação — LDB (Lei nº 9.394/1996)",
    normRef: "Arts. 4º, 21 e 24",
    normTitle: "Educação Básica Obrigatória dos 4 aos 17 Anos e Avaliação Contínua",
    normRawText:
      "Art. 4º, I - ==educação básica obrigatória e gratuita dos 4 (quatro) aos 17 (dezessete) anos de idade==, organizada em: a) pré-escola; b) ensino fundamental; c) ensino médio.\nArt. 24, V, 'a' - avaliação ==contínua e cumulativa== do desempenho do aluno, com ==prevalência dos aspectos qualitativos sobre os quantitativos== e dos resultados ao longo do período sobre os de eventuais provas finais.",
    normTrap:
      "Creche (0 a 3 anos) faz parte da Educação Infantil (e, portanto, da Educação Básica), sendo gratuita, mas a obrigatoriedade constitucional de matrícula para os pais começa aos 4 anos (pré-escola)!",
    normUrl: "https://www.planalto.gov.br/ccivil_03/leis/l9394.htm",
  },
  "Direito Civil": {
    cluster: "juridico_policial",
    overview:
      "LINDB, Parte Geral (Personalidade, Capacidade, Bens, Negócio Jurídico e Defeitos, Prescrição e Decadência), Obrigações, Contratos, Responsabilidade Civil, Direitos Reais, Família e Sucessões.",
    fgvAngle:
      "Casos práticos sobre defeitos do negócio jurídico (erro, dolo, coação, lesão, estado de perigo vs. fraude contra credores), prescrição/decadência e responsabilidade civil.",
    topics: [
      "Parte Geral: Capacidade Civil (Estatuto da Pessoa com Deficiência), Negócio Jurídico e Defeitos",
      "Prescrição (pretensão condenatória — Art. 189) vs. Decadência (direito potestativo)",
      "Obrigações, Contratos e Responsabilidade Civil (Objetiva Art. 927 § único vs. Subjetiva)",
      "Direitos Reais (Posse, Propriedade, Usucapião), Família e Sucessões",
    ],
    keywords: ["negócio jurídico", "prescrição", "responsabilidade civil", "usucapião"],
    normDiploma: "Código Civil (Lei nº 10.406/2002)",
    normRef: "Arts. 3º, 4º e 166–171",
    normTitle: "Capacidade Civil Atualizada e Nulidade vs. Anulabilidade",
    normRawText:
      "Art. 3º São ==absolutamente incapazes== de exercer pessoalmente os atos da vida civil ==apenas os menores de 16 (dezesseis) anos== (Redação dada pela Lei nº 13.146/2015).\nSimulação (Art. 167) gera ==NULIDADE ABSOLUTA== do negócio jurídico (não convalesce pelo tempo), enquanto Erro, Dolo, Coação, Estado de Perigo, Lesão e Fraude contra Credores geram ==ANULABILIDADE== (Art. 171).",
    normTrap:
      "Desde o Estatuto da Pessoa com Deficiência (Lei 13.146/2015), não existe mais absolutamente incapaz maior de idade no Brasil — pessoas que não puderem exprimir sua vontade são RELATIVAMENTE incapazes (Art. 4º, III)!",
    normUrl: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm",
  },
  "Direito Processual Civil": {
    cluster: "juridico_policial",
    overview:
      "Normas Fundamentais do CPC/2015, Jurisdição e Competência, Tutelas Provisórias (Urgência e Evidência), Procedimento Comum, Cumprimento de Sentença, Recursos e Precedentes Vinculantes (Art. 927).",
    fgvAngle:
      "Cobra prazos em dias úteis, estabilização da tutela antecipada antecedente (Art. 304 — só cabe contra ela recurso, não mera contestação segundo letra literal vs. visão extensiva STJ), agravo de instrumento (taxatividade mitigada Tema 988 STJ) e recursos.",
    topics: [
      "Tutelas Provisórias: Urgência (Antecipada vs. Cautelar, Estabilização Art. 304) e Evidência",
      "Procedimento Comum: Petição Inicial, Improcedência Liminar, Audiência Art. 334 e Contestação",
      "Sistema Recursal (Apelação, Agravo de Instrumento — Tema 988 STJ, Embargos, REsp/RE)",
      "Cumprimento de Sentença, Execução e Precedentes Obrigatórios (IRDR e Recursos Repetitivos)",
    ],
    keywords: ["tutela provisória", "agravo de instrumento", "cumprimento de sentença", "apelação"],
    normDiploma: "Código de Processo Civil (Lei nº 13.105/2015)",
    normRef: "Arts. 300, 304 e 1.015",
    normTitle: "Estabilização da Tutela Antecipada Antecedente e Taxatividade Mitigada",
    normRawText:
      "Art. 304. A ==tutela antecipada==, concedida nos termos do art. 303 (caráter antecedente), ==torna-se estável== se da decisão que a conceder não for interposto o respectivo recurso. § 5º O direito de rever, reformar ou invalidar a tutela antecipada estabilizada ==extingue-se após 2 (dois) anos==, contados da ciência da decisão que extinguiu o processo (==não faz coisa julgada material==, § 6º!).",
    normTrap:
      "Apenas a tutela ANTECIPADA antecedente estabiliza — a tutela CAUTELAR antecedente NUNCA estabiliza!",
    normUrl: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm",
  },
  "Direito Tributário": {
    cluster: "juridico_policial",
    overview:
      "Sistema Tributário Nacional (CF/88 + Reforma Tributária EC 132/2023), Limitações ao Poder de Tributar (Princípios e Imunidades), Espécies Tributárias, Obrigação, Crédito Tributário (Lançamento, Suspensão, Extinção e Exclusão no CTN) e Execução Fiscal.",
    fgvAngle:
      "Especialidade histórica da FGV (Exame de Ordem + Receitas Federal e Estaduais): casos práticos sobre Imunidade Recíproca estendida a estatais (ECT/Infraero), responsabilidade de sócio-gerente (Súmula 430 STJ) e causas do Art. 151/156/175 do CTN.",
    topics: [
      "Princípios Tributários (Legalidade, Anterioridade Anual/Nonagesimal) e Imunidades (Art. 150 CF)",
      "Espécies Tributárias (Impostos, Taxas — Súmula Vinculante 19 e 29, Contribuições, Empréstimo Compulsório)",
      "Responsabilidade Tributária (Arts. 128–138 CTN: Denúncia Espontânea e Súmulas 430/435 STJ)",
      "Crédito Tributário: Suspensão (MOR-DE-CON-RE-PA), Extinção e Exclusão (Isenção e Anistia)",
    ],
    keywords: ["imunidade", "crédito tributário", "lançamento", "responsabilidade tributária"],
    normDiploma: "Código Tributário Nacional (Lei nº 5.172/1966) & Súmulas STJ",
    normRef: "Arts. 135, 138, 151 e 175 do CTN",
    normTitle: "Exclusão vs. Suspensão do Crédito e Responsabilidade de Sócios",
    normRawText:
      "Art. 175. ==Excluem o crédito tributário==: I - a ==isenção==; II - a ==anistia==. Parágrafo único. A exclusão do crédito tributário ==não dispensa o cumprimento das obrigações acessórias==.\n==Súmula 430 STJ==: O inadimplemento da obrigação tributária pela sociedade ==não gera, por si só==, a responsabilidade solidária do sócio-gerente (exige ato com excesso de poderes ou infração à lei/dissolução irregular — Súmula 435).",
    normTrap:
      "Denúncia espontânea (Art. 138 CTN) afasta a multa moratória e punitiva se acompanhada do pagamento do tributo e juros, MAS não se aplica aos tributos sujeitos a lançamento por homologação regularmente declarados e pagos a destempo (Súmula 360 STJ)!",
    normUrl: "https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm",
  },
  "Direitos Humanos, Ética e Cidadania": {
    cluster: "juridico_policial",
    overview:
      "Teoria Geral e Gerações/Dimensões de Direitos Humanos, Declaração Universal (DUDH 1948), Pacto de San José da Costa Rica (CADH), Hierarquia dos Tratados no STF, Regras de Mandela, Combate à Tortura e Ética no Serviço Público (Decreto 1.171/94).",
    fgvAngle:
      "Combina o controle de convencionalidade e status dos tratados (Art. 5º, §3º CF) com regras operacionais de custódia (Audiência de Custódia na CADH e Regras de Mandela).",
    topics: [
      "Status Normativo dos Tratados de Direitos Humanos no Brasil (Emenda vs. Supralegal) e IDC",
      "Sistema Interamericano: Comissão Interamericana vs. Corte IDH e Pacto de San José",
      "Regras Mínimas da ONU para Tratamento de Reclusos (Regras de Mandela) e Uso da Força",
      "Ética Pública, Decreto 1.171/1994 (vedação de censura — só aplica penalidade de Censura!) e Cidadania",
    ],
    keywords: ["direitos humanos", "tratados", "pacto de san josé", "ética"],
    normDiploma: "CF/88 (Art. 5º, § 3º e § 4º) & Decreto nº 1.171/1994",
    normRef: "Art. 5º, § 3º CF e Item XXII Decreto 1.171/94",
    normTitle: "Equivalência de Emenda Constitucional e Penalidade da Comissão de Ética",
    normRawText:
      "CF, Art. 5º, § 3º: Os tratados e convenções internacionais sobre direitos humanos que forem aprovados, ==em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros==, serão equivalentes às emendas constitucionais.\nDecreto 1.171/94: A pena aplicável ao servidor público pela Comissão de Ética é ==exclusivamente a de CENSURA== e sua fundamentação constará do respectivo parecer, assinado por todos os seus integrantes, com ciência do faltoso.",
    normTrap:
      "Comissão de Ética NÃO demite nem suspende servidor: aplica apenas CENSURA! Além disso, no Sistema Interamericano, o indivíduo pode peticionar diretamente à COMISSÃO Interamericana, mas NÃO diretamente à CORTE IDH!",
    normUrl: "https://www.planalto.gov.br/ccivil_03/decreto/d1171.htm",
  },
  "Auditoria e Controle": {
    cluster: "gestao_contabeis",
    overview:
      "Controle Externo Constitucional (Arts. 70 a 75 CF — Tribunais de Contas), Controle Interno, Normas Brasileiras de Auditoria (NBC TA 200 a 705 e NBASP/ISSAI), Risco de Auditoria, Amostragem, Evidências e Tipos de Opinião.",
    fgvAngle:
      "Cobra competências do TCU (julgar contas dos administradores vs. apreciar mediante parecer prévio as contas do Presidente!) e tipos de relatório na NBC TA 705 (Com Ressalva, Abstenção de Opinião e Opinião Adversa).",
    topics: [
      "Controle Externo na CF/88 (Arts. 70–75): Competências do Congresso Nacional e do TCU",
      "Risco de Auditoria (RA = RI × RC × RD) e Materialidade (NBC TA 200 / 320)",
      "Procedimentos, Evidências (Suficiência = quantidade; Adequação = qualidade) e Amostragem",
      "Relatório do Auditor Independente (NBC TA 700/705): Ressalva, Adversa e Abstenção",
    ],
    keywords: ["tribunal de contas", "auditoria", "evidência", "controle externo"],
    normDiploma: "CF/88 (Art. 71) & NBC TA 705 (Modificações na Opinião)",
    normRef: "Art. 71, I, II e III CF + NBC TA 705",
    normTitle: "Julgamento vs. Parecer Prévio no TCU e Matriz de Opinião Modificada",
    normRawText:
      "CF, Art. 71: Compete ao TCU: I - ==apreciar as contas prestadas anualmente pelo Presidente da República, mediante parecer prévio== (60 dias); II - ==julgar as contas dos administradores e demais responsáveis== por dinheiros, bens e valores públicos; III - apreciar, para fins de registro, a legalidade dos atos de admissão de pessoal, ==excetuadas as nomeações para cargo de provimento em comissão==.\nNBC TA 705: Distorção relevante + generalizada = ==Opinião Adversa==; Impossibilidade de obter evidência relevante + generalizada = ==Abstenção de Opinião==.",
    normTrap:
      "O TCU NÃO julga as contas do Presidente da República (quem julga é o Congresso Nacional, Art. 49, IX) e NÃO registra nomeações para cargos em comissão!",
    normUrl: "https://portal.tcu.gov.br/",
  },
};

function inferCluster(name: string): DisciplineCluster {
  const n = name.toLowerCase();
  if (
    n.includes("direito") ||
    n.includes("legislação estadual") ||
    n.includes("noções de direito")
  ) {
    return "juridico_policial";
  }
  if (
    n.includes("língua") ||
    n.includes("pedagogia") ||
    n.includes("comunicação") ||
    n.includes("biblioteconomia") ||
    n.includes("serviço social") ||
    n === "história" ||
    n === "geografia"
  ) {
    return "linguagens_humanas";
  }
  if (
    n.includes("administração") ||
    n.includes("contabilidade") ||
    n.includes("economia") ||
    n.includes("auditoria") ||
    n.includes("matemática financeira")
  ) {
    return "gestao_contabeis";
  }
  if (
    n.includes("matemática") ||
    n.includes("raciocínio") ||
    n.includes("estatística") ||
    n.includes("informática") ||
    n.includes("tecnologia")
  ) {
    return "exatas_ti";
  }
  if (
    n.includes("medicina") ||
    n.includes("saúde") ||
    n.includes("enfermagem") ||
    n.includes("odontologia") ||
    n.includes("farmácia") ||
    n.includes("psicologia") ||
    n.includes("biologia")
  ) {
    return "saude_biologicas";
  }
  if (
    n.includes("engenharia") ||
    n.includes("física") ||
    n.includes("química")
  ) {
    return "engenharia_ciencias";
  }
  return "regional_geral";
}

function getClusterDefaultSources(
  cluster: DisciplineCluster,
  discipline: string
): OpenSourceResource[] {
  const slug = disciplineToSlug(discipline);
  switch (cluster) {
    case "juridico_policial":
      return [
        {
          id: `os-${slug}-planalto`,
          title: `Legislação Federal Compilada Aplicada a ${discipline}`,
          provider: "Portal da Legislação — Planalto / LexML",
          kind: "lei_oficial",
          license: "Domínio Público Oficial",
          url: "https://www.lexml.gov.br/",
          description: `Acesso direto aos códigos, estatutos e leis atualizadas exigidos em ${discipline}.`,
        },
        {
          id: `os-${slug}-stj`,
          title: `Jurisprudência em Teses & Súmulas Anotadas (${discipline})`,
          provider: "STJ / STF — Dados Abertos",
          kind: "jurisprudencia",
          license: "Domínio Público Oficial",
          url: "https://scon.stj.jus.br/SCON/jt/",
          description: "Enunciados consolidados dos Tribunais Superiores usados como base das questões de casos concretos da FGV.",
        },
      ];
    case "saude_biologicas":
      return [
        {
          id: `os-${slug}-bvs`,
          title: `Protocolos Clínicos, Diretrizes e Manuais Oficiais — ${discipline}`,
          provider: "Biblioteca Virtual em Saúde (BVS / Ministério da Saúde)",
          kind: "manual_tecnico",
          license: "Domínio Público Oficial",
          url: "https://bvsms.saude.gov.br/",
          description: `Guias técnicos, protocolos assistenciais e publicações abertas oficiais aplicáveis a ${discipline}.`,
        },
        {
          id: `os-${slug}-scielo`,
          title: `SciELO Livros & Periódicos Abertos em Ciências da Saúde`,
          provider: "SciELO Brasil / FAPESP / BIREME",
          kind: "apostila_aberta",
          license: "Creative Commons Acesso Aberto",
          url: "https://books.scielo.org/",
          description: "Obras acadêmicas revisadas por pares e manuais universitários brasileiros em PDF gratuito.",
        },
      ];
    case "gestao_contabeis":
      return [
        {
          id: `os-${slug}-enap`,
          title: `Repositório Institucional ENAP & EV.G — ${discipline}`,
          provider: "ENAP / Governo Federal",
          kind: "apostila_aberta",
          license: "Creative Commons / Acesso Aberto",
          url: "https://repositorio.enap.gov.br/",
          description: `Cadernos técnicos, cursos gratuitos e apostilas oficiais voltadas para ${discipline} no setor público.`,
        },
        {
          id: `os-${slug}-fgv-rap`,
          title: "Biblioteca Digital FGV — Publicações e Periódicos Abertos",
          provider: "Fundação Getulio Vargas (FGV)",
          kind: "apostila_aberta",
          license: "Acesso Aberto Institucional",
          url: "https://bibliotecadigital.fgv.br/",
          description: "Artigos, cadernos de pesquisa de economia, finanças e gestão produzidos pela própria FGV.",
        },
      ];
    case "exatas_ti":
      return [
        {
          id: `os-${slug}-impa`,
          title: `Acervo Aberto de Ciências Exatas e Computação (${discipline})`,
          provider: "IMPA / Livro Aberto / NIC.br",
          kind: "apostila_aberta",
          license: "Creative Commons / Acesso Aberto",
          url: "https://portaldaobmep.impa.br/",
          description: `Fundamentos teóricos, listas resolvidas e guias técnicos abertos para ${discipline}.`,
        },
        {
          id: `os-${slug}-capes`,
          title: "eduCAPES — Repositório de Objetos Educacionais Abertos (MEC)",
          provider: "CAPES / Ministério da Educação",
          kind: "apostila_aberta",
          license: "Licença Aberta Educacional",
          url: "https://educapes.capes.gov.br/",
          description: "Livros universitários da Universidade Aberta do Brasil (UAB) em PDF gratuito.",
        },
      ];
    case "engenharia_ciencias":
      return [
        {
          id: `os-${slug}-tcu-dnit`,
          title: `Manuais Técnicos Públicos e Orientações de Engenharia/Ciências`,
          provider: "TCU / DNIT / eduCAPES (UAB)",
          kind: "manual_tecnico",
          license: "Domínio Público Oficial",
          url: "https://educapes.capes.gov.br/",
          description: `Apostilas universitárias abertas da rede federal e manuais públicos de fiscalização aplicáveis a ${discipline}.`,
        },
      ];
    case "regional_geral":
      return [
        {
          id: `os-${slug}-ibge`,
          title: `IBGE Cidades & Panorama Estadual Oficial — ${discipline}`,
          provider: "Instituto Brasileiro de Geografia e Estatística (IBGE)",
          kind: "manual_tecnico",
          license: "Domínio Público Oficial",
          url: "https://cidades.ibge.gov.br/",
          description: "Dados demográficos, econômicos, históricos, biomas, PIB e indicadores sociais cobrados literalmente em provas regionais da FGV.",
        },
        {
          id: `os-${slug}-ipea`,
          title: "IPEA — Retratos, Atlas e Políticas Públicas do Brasil",
          provider: "Instituto de Pesquisa Econômica Aplicada (IPEA)",
          kind: "apostila_aberta",
          license: "Domínio Público Oficial",
          url: "https://www.ipea.gov.br/portal/",
          description: "Relatórios gratuitos sobre conjuntura socioeconômica, infraestrutura, meio ambiente e desenvolvimento regional.",
        },
      ];
    default:
      return [
        {
          id: `os-${slug}-educapes`,
          title: `Acervo Universitário Aberto (UAB / eduCAPES) — ${discipline}`,
          provider: "CAPES / Ministério da Educação",
          kind: "apostila_aberta",
          license: "Creative Commons / REA",
          url: "https://educapes.capes.gov.br/",
          description: `Livros didáticos, resumos estruturados e guias acadêmicos gratuitos para ${discipline}.`,
        },
        {
          id: `os-${slug}-senado`,
          title: "Biblioteca Digital do Senado Federal & Domínio Público",
          provider: "Senado Federal",
          kind: "apostila_aberta",
          license: "Acesso Aberto Governamental",
          url: "https://www2.senado.leg.br/bdsf/",
          description: "Obras clássicas, legislação setorial e coletâneas temáticas gratuitas em PDF.",
        },
      ];
  }
}

function inferMultiBancaAndCareers(
  discipline: string,
  cluster: DisciplineCluster,
  fgvAngle: string
): Pick<
  DisciplineStudyPackage,
  "applicableBancas" | "applicableCareers" | "bancaAngles"
> {
  const n = discipline.toLowerCase();

  let applicableCareers: CareerTrack[] = ["geral", "administrativa"];
  let applicableBancas: BancaSlug[] = [
    "fgv",
    "cebraspe",
    "fcc",
    "vunesp",
    "cesgranrio",
    "ibfc",
    "aocp",
    "idecan",
  ];

  if (
    n === "língua portuguesa" ||
    n === "informática" ||
    n === "raciocínio lógico-matemático" ||
    n === "atualidades" ||
    n.includes("conhecimentos básicos")
  ) {
    applicableCareers = [
      "geral",
      "policial",
      "tribunais",
      "fiscal_controle",
      "administrativa",
      "bancaria",
      "saude_educacao",
    ];
  } else if (n.includes("penal") || n.includes("criminologia")) {
    applicableCareers = ["policial", "tribunais"];
    applicableBancas = ["fgv", "cebraspe", "fcc", "vunesp", "ibfc", "aocp", "idecan"];
  } else if (
    n.includes("constitucional") ||
    n === "direito administrativo" ||
    n.includes("legislação específica") ||
    n.includes("direitos humanos") ||
    n.includes("noções de direito")
  ) {
    applicableCareers = [
      "geral",
      "policial",
      "tribunais",
      "fiscal_controle",
      "administrativa",
    ];
  } else if (
    n.includes("civil") ||
    n.includes("eleitoral") ||
    n.includes("trabalho") ||
    n.includes("criança") ||
    n.includes("consumidor") ||
    n.includes("notarial") ||
    n.includes("empresarial") ||
    n.includes("previdenciário") ||
    n.includes("ambiental") ||
    n.includes("urbanístico") ||
    n.includes("internacional")
  ) {
    applicableCareers = ["tribunais", "administrativa"];
    applicableBancas = ["fgv", "cebraspe", "fcc", "vunesp", "aocp", "ibfc"];
  } else if (
    n.includes("tributário") ||
    n.includes("auditoria") ||
    n.includes("contabilidade") ||
    n.includes("afo") ||
    n.includes("estatística")
  ) {
    applicableCareers = n.includes("contabilidade")
      ? ["fiscal_controle", "policial", "administrativa", "tribunais"]
      : ["fiscal_controle", "administrativa", "tribunais"];
    applicableBancas = ["fgv", "cebraspe", "fcc", "vunesp", "cesgranrio", "aocp", "idecan"];
  } else if (
    n.includes("economia") ||
    n.includes("matemática financeira") ||
    n === "matemática" ||
    n.includes("inglês") ||
    n.includes("inglesa")
  ) {
    applicableCareers = ["bancaria", "fiscal_controle", "administrativa", "geral"];
    applicableBancas = ["cesgranrio", "cebraspe", "fgv", "fcc", "vunesp", "ibfc"];
  } else if (n.includes("tecnologia da informação")) {
    applicableCareers = [
      "fiscal_controle",
      "bancaria",
      "policial",
      "tribunais",
      "administrativa",
    ];
  } else if (cluster === "saude_biologicas" || n.includes("pedagogia") || n.includes("serviço social")) {
    applicableCareers = ["saude_educacao"];
    applicableBancas = ["fgv", "ibfc", "vunesp", "aocp", "cebraspe", "idecan"];
  } else if (cluster === "engenharia_ciencias") {
    applicableCareers = ["administrativa", "policial", "fiscal_controle"];
    applicableBancas = ["fgv", "cebraspe", "fcc", "cesgranrio", "vunesp", "aocp"];
  } else if (cluster === "regional_geral") {
    applicableCareers = ["geral", "policial", "administrativa", "tribunais", "saude_educacao"];
    applicableBancas = ["fgv", "cebraspe", "ibfc", "fcc", "idecan"];
  }

  const bancaAngles: Partial<Record<BancaSlug, string>> = {
    fgv: fgvAngle,
    cebraspe:
      cluster === "juridico_policial"
        ? "No Cebraspe (Certo/Errado), exige cruzamento da letra legal com informativos do STF/STJ e atenção cirúrgica a advérbios restritivos."
        : cluster === "linguagens_humanas"
          ? "No Cebraspe, prioriza julgamento de reescritura de trechos do texto, pontuação de adjuntos deslocados e referências coesivas."
          : "No Cebraspe, cobra aplicação conceitual direta em itens interdependentes, exigindo gestão estratégica de itens deixados em branco.",
    fcc:
      cluster === "juridico_policial"
        ? "Na FCC, predomina a fidelidade técnica à letra expressa da lei (prazos, quóruns e competências) somada às súmulas consolidadas."
        : "Na FCC, privilegia a norma padrão clássica, definições consagradas da bibliografia tradicional e enunciados diretos sem pegadinhas ambíguas.",
    vunesp:
      "Na Vunesp, destaca-se pela altíssima literalidade nos artigos/normas do edital e repetição consistente dos tópicos clássicos (corte 85%+).",
    cesgranrio:
      applicableBancas.includes("cesgranrio")
        ? "Na Cesgranrio (Bancos/Estatais/CNU), contextualiza os conceitos em situações contemporâneas de gestão, políticas públicas e regulação."
        : undefined,
  };

  return {
    applicableBancas,
    applicableCareers,
    bancaAngles,
  };
}

function inferStage(index: number, total: number): LearningStage {
  if (index === 0) return "base";
  if (index >= Math.max(2, total - 1)) return "avancado";
  return "intermediario";
}

function buildSubtopicsForPackage(
  base: Omit<DisciplineStudyPackage, "subtopics">
): StudySubtopic[] {
  const total = base.essentialTopics.length;
  const branches = base.mindMap.children ?? [];

  return base.essentialTopics.map((topic, idx) => {
    const kw = (topic.keyword || "").toLowerCase();
    const titleWords = topic.title
      .toLowerCase()
      .split(/[^a-záéíóúâêôãõç0-9]+/i)
      .filter((w) => w.length >= 4);

    // 1. Seleciona seções de resumo mais relevantes para este subtópico
    const matchedSections: SummarySection[] = base.summarySections.filter(
      (sec) => {
        const hay = `${sec.heading} ${sec.bullets.join(" ")}`.toLowerCase();
        if (kw && hay.includes(kw)) return true;
        return titleWords.some((w) => hay.includes(w));
      }
    );

    const studyNotes: SummarySection[] = [
      {
        heading: `Fundamentos de ${topic.title}`,
        bullets: [
          topic.summary,
          `Relevância em prova: ${topic.weightLabel}.`,
          ...(matchedSections.length > 0
            ? matchedSections[0].bullets.slice(0, 3)
            : [
                `Foque nos conceitos estruturantes e exceções expressas de ${topic.title} dentro de ${base.discipline}.`,
                `Compare como diferentes bancas cobram este subtópico: ${base.fgvAngle}`,
              ]),
        ],
        highlightBox:
          matchedSections[0]?.highlightBox ?? {
            title: "Ponto de Atenção em Prova",
            content: `Ao resolver questões sobre ${topic.title}, verifique se a alternativa troca regra geral por exceção ou altera prazos/conceitos-chave.`,
            tone: idx === 0 ? "blue" : idx === total - 1 ? "amber" : "emerald",
          },
      },
    ];

    if (matchedSections.length > 1) {
      studyNotes.push(matchedSections[1]);
    }

    // 2. Seleciona ramo correspondente do Mapa Mental (ou cria árvore focada no subtópico)
    const matchedBranch =
      branches.find((b) => {
        const bText = `${b.label} ${(b.children ?? []).map((c) => c.label).join(" ")}`.toLowerCase();
        if (kw && bText.includes(kw)) return true;
        return titleWords.some((w) => bText.includes(w));
      }) ?? branches[idx % Math.max(1, branches.length)];

    const subtopicMindMap: MindMapNode = {
      id: `${base.slug}-sub-${idx + 1}-map`,
      label: topic.title,
      badge: topic.weightLabel,
      tone: idx === 0 ? "blue" : idx === total - 1 ? "amber" : "emerald",
      practiceKeyword: topic.keyword || undefined,
      children: matchedBranch
        ? [
            {
              ...matchedBranch,
              id: `${base.slug}-sub-${idx + 1}-b1`,
              children: matchedBranch.children ?? [
                {
                  id: `${base.slug}-sub-${idx + 1}-l1`,
                  label: topic.summary,
                  practiceKeyword: topic.keyword || undefined,
                },
              ],
            },
          ]
        : [
            {
              id: `${base.slug}-sub-${idx + 1}-b1`,
              label: "Eixo Central do Subtópico",
              tone: "blue",
              practiceKeyword: topic.keyword || undefined,
              children: [
                {
                  id: `${base.slug}-sub-${idx + 1}-l1`,
                  label: topic.summary,
                },
              ],
            },
          ],
    };

    // 3. Seleciona normas/leis grifadas vinculadas a este subtópico
    const matchedLaws = base.highlightedLaws.filter((law) => {
      const hay = `${law.title} ${law.diploma} ${law.rawText} ${law.practiceKeyword}`.toLowerCase();
      if (kw && hay.includes(kw)) return true;
      return titleWords.some((w) => hay.includes(w));
    });

    const subtopicLaws =
      matchedLaws.length > 0 ? matchedLaws : base.highlightedLaws.slice(0, 1);

    // 4. Checklist objetivo do subtópico
    const checklist = [
      `Compreender os conceitos centrais: ${topic.summary}`,
      subtopicLaws[0]
        ? `Revisar ${subtopicLaws[0].articleRef} (${subtopicLaws[0].diploma}) com grifos ativos.`
        : `Revisar as definições oficiais nas fontes abertas abaixo.`,
      `Resolver uma bateria focada de questões sobre "${topic.title}".`,
    ];

    return {
      id: `${base.slug}-sub-${idx + 1}`,
      order: idx + 1,
      stage: inferStage(idx, total),
      title: topic.title,
      weightLabel: topic.weightLabel,
      summary: topic.summary,
      practiceKeyword: topic.keyword,
      studyNotes,
      mindMap: subtopicMindMap,
      highlightedLaws: subtopicLaws,
      openSources: base.openSources,
      checklist,
    };
  });
}

function buildStructuredPackage(meta: DisciplineMeta): DisciplineStudyPackage {
  const slug = disciplineToSlug(meta.name);
  const custom = SPECIFIC_BLUEPRINTS[meta.name];
  const cluster = custom?.cluster ?? inferCluster(meta.name);

  // Tratamento sob medida para disciplinas regionais (MT, RO, TO, AM, AP)
  const isRegional =
    meta.name.includes("Mato Grosso") ||
    meta.name.includes("Rondônia") ||
    meta.name.includes("Tocantins") ||
    meta.name.includes("Amazonas") ||
    meta.name.includes("Amapá");

  const topicsList: EssentialTopicItem[] = custom?.topics
    ? custom.topics.map((t, idx) => ({
        title: t,
        weightLabel: idx === 0 ? "30% da prova" : idx === 1 ? "26% da prova" : idx === 2 ? "24% da prova" : "20% da prova",
        summary: `Eixo prioritário recorrente nos cadernos de ${meta.name} elaborados pela FGV.`,
        keyword: custom.keywords?.[idx] ?? "",
      }))
    : isRegional
      ? [
          {
            title: "Formação Histórica, Ciclos Econômicos e Criação do Estado",
            weightLabel: "30% da prova",
            summary: "Ocupação territorial, tratados de limites, ciclos extrativistas/agropecuários, territórios federais e emancipação política.",
            keyword: "ocupação",
          },
          {
            title: "Geografia Física: Biomas, Hidrografia, Relevo e Clima",
            weightLabel: "28% da prova",
            summary: "Bacias hidrográficas, unidades de conservação, transição entre Amazônia/Cerrado/Pantanal e impactos ambientais.",
            keyword: "bacia",
          },
          {
            title: "Dinâmica Populacional, Urbanização e Economia Atual (IBGE)",
            weightLabel: "24% da prova",
            summary: "Eixos rodoviários/hidroviários, matriz energética, agronegócio/indústria, IDH, povos originários e demografia recente.",
            keyword: "economia",
          },
          {
            title: "Organização Político-Institucional e Cultura Regional",
            weightLabel: "18% da prova",
            summary: "Municípios-polo, mesorregiões/regiões geográficas imediatas (IBGE) e patrimônio histórico-cultural.",
            keyword: "municípios",
          },
        ]
      : [
          {
            title: `Fundamentos Teóricos e Conceitos Estruturantes de ${meta.name}`,
            weightLabel: "30% da prova",
            summary: `Base conceitual, nomenclatura técnica oficial e classificações clássicas mais exigidas em ${meta.name}.`,
            keyword: "",
          },
          {
            title: `Normas, Legislação Aplicada e Diretrizes Técnicas`,
            weightLabel: "26% da prova",
            summary: `Marcos normativos, resoluções profissionais, súmulas ou padrões regulatórios aplicáveis à área.`,
            keyword: "lei",
          },
          {
            title: `Estudos de Caso e Resolução de Problemas Padrão FGV`,
            weightLabel: "24% da prova",
            summary: `Aplicação prática dos institutos em situações-problema contextualizadas e análise comparativa de alternativas.`,
            keyword: "de acordo",
          },
          {
            title: `Tópicos Avançados, Jurisprudência / Atualizações Recentes`,
            weightLabel: "20% da prova",
            summary: `Temas contemporâneos, exceções doutrinárias/técnicas e pontos de desempate nas provas de alto nível.`,
            keyword: "",
          },
        ];

  const overview =
    custom?.overview ??
    (isRegional
      ? `Estudo integrado de ${meta.name} (${meta.count.toLocaleString("pt-BR")} questões catalogadas), abrangendo formação histórica, geopolítica, biomas, hidrografia, matriz econômica e indicadores oficiais do IBGE.`
      : `Guia teórico estruturado de ${meta.name} (${meta.module}), cobrindo fundamentos essenciais, marcos normativos, mapas mentais e fontes abertas aplicáveis às principais bancas do país.`);

  const fgvAngle =
    custom?.fgvAngle ??
    (isRegional
      ? `Na FGV e bancas nacionais, evita-se decoreba isolada de datas, cobrando a relação entre processos de ocupação, logística, biomas e dados do Censo/IBGE.`
      : `Na FGV, privilegia-se a resolução de casos concretos contextualizados; já em FCC/Vunesp/IBFC predomina a cobrança literal das normas e conceitos estruturantes.`);

  const multiMeta = inferMultiBancaAndCareers(meta.name, cluster, fgvAngle);

  const mindMap: MindMapNode = {
    id: `${slug}-root`,
    label: meta.name,
    badge: `${meta.count.toLocaleString("pt-BR")} questões`,
    tone: cluster === "juridico_policial" ? "blue" : cluster === "saude_biologicas" ? "emerald" : "amber",
    children: topicsList.slice(0, 3).map((tp, i) => ({
      id: `${slug}-branch-${i + 1}`,
      label: tp.title,
      tone: i === 0 ? "blue" : i === 1 ? "emerald" : "amber",
      practiceKeyword: tp.keyword || undefined,
      children: [
        {
          id: `${slug}-leaf-${i + 1}-a`,
          label: tp.summary,
        },
        {
          id: `${slug}-leaf-${i + 1}-b`,
          label: `Peso estimado no edital: ${tp.weightLabel} • Validar direto nas questões reais FGV`,
          practiceKeyword: tp.keyword || undefined,
        },
      ],
    })),
  };

  const highlightedLaws: HighlightedLawArticle[] = custom?.normRawText
    ? [
        {
          id: `${slug}-norm-1`,
          discipline: meta.name,
          diploma: custom.normDiploma!,
          articleRef: custom.normRef!,
          title: custom.normTitle!,
          rawText: custom.normRawText,
          examTrapNote: custom.normTrap!,
          incidenceCount: Math.max(12, Math.round(meta.count * 0.08)),
          officialUrl: custom.normUrl!,
          practiceKeyword: custom.keywords?.[0] ?? "",
        },
      ]
    : [
        {
          id: `${slug}-ref-base`,
          discipline: meta.name,
          diploma: isRegional
            ? `Síntese Oficial IBGE & Constituição Estadual — ${meta.name}`
            : `Referencial Normativo & Conceitual — ${meta.name}`,
          articleRef: "Diretriz de Incidência FGV",
          title: `Eixo de Maior Cobrança em ${meta.name}`,
          rawText: isRegional
            ? `Nos concursos estaduais organizados pela FGV, ==${meta.name}== concentra suas questões na transição dos ==ciclos econômicos históricos== para a ==atual inserção logística e agroindustrial/mineral==, articulada à rede hidrográfica, aos ==biomas predominantes== e aos indicadores demográficos medidos pelo ==IBGE==.`
            : `Em ==${meta.name}==, a matriz de cobrança da FGV exige domínio integrado entre ==conceitos estruturantes==, ==normas regulamentadoras vigentes== e ==aplicação em estudos de caso==, penalizando alternativas que generalizam regras com palavras absolutas ('sempre', 'jamais', 'exclusivamente') quando há exceções técnicas expressas.`,
          examTrapNote:
            "Ao resolver questões da FGV nesta matéria, desconfie de alternativas restritivas absolutas e priorize aquela que articula o conceito técnico exatamente ao caso narrado no enunciado.",
          incidenceCount: Math.max(5, Math.round(meta.count * 0.12)),
          officialUrl: isRegional
            ? "https://cidades.ibge.gov.br/"
            : "https://www.lexml.gov.br/",
          practiceKeyword: topicsList[0]?.keyword ?? "",
        },
      ];

  const openSources: OpenSourceResource[] = custom?.sources
    ? custom.sources.map((s, idx) => ({
        id: `os-${slug}-${idx + 1}`,
        ...s,
        license: "Acesso Aberto Oficial",
      }))
    : getClusterDefaultSources(cluster, meta.name);

  const basePkg: Omit<DisciplineStudyPackage, "subtopics"> = {
    slug,
    discipline: meta.name,
    module: meta.module,
    cluster,
    questionsCount: meta.count,
    tier: custom ? "lote_1_aprofundado" : "estruturado_completo",
    overview,
    ...multiMeta,
    fgvAngle,
    essentialTopics: topicsList,
    summarySections: [
      {
        heading: `1. Panorama Estratégico de ${meta.name}`,
        bullets: [
          overview,
          `Adaptação por Banca: ${fgvAngle}`,
          `Estratégia Pareto 80/20: Comece dominando "${topicsList[0].title}" e "${topicsList[1].title}", que concentram a maior incidência nos editais.`,
        ],
        highlightBox: {
          title: "Estudo Universal Multi-Banca + Validação Prática",
          content:
            "Este material serve como base teórica para múltiplas bancas e carreiras. Use os seletores de Banca em Foco para ajustar a tática da sua examinadora e valide nas questões reais.",
          tone: "blue",
        },
      },
      {
        heading: "2. Diretrizes de Revisão Rápida e Eliminação de Distratores",
        bullets: topicsList.map(
          (t) => `${t.title} (${t.weightLabel}): ${t.summary}`
        ),
      },
    ],
    mindMap,
    highlightedLaws,
    openSources,
    pdfChecklist: [
      `Mapear os 4 eixos essenciais de ${meta.name} antes de avançar para temas periféricos.`,
      `Revisar o dispositivo/referencial grifado e consultar a fonte aberta oficial vinculada.`,
      `Resolver uma bateria mínima de 15 a 20 questões reais de ${meta.name} em /questoes e transformar cada erro em Flashcard SRS.`,
    ],
  };

  return {
    ...basePkg,
    subtopics: buildSubtopicsForPackage(basePkg),
  };
}

const deepMap = new Map<string, BaseDisciplineStudyPackage>(
  DEEP_DISCIPLINE_PACKAGES.map((pkg) => [pkg.discipline, pkg])
);

/**
 * Catálogo Completo das 61 Disciplinas Canônicas (100% cobertas com trilha gradual de subtópicos)
 */
export const ALL_STUDY_PACKAGES: DisciplineStudyPackage[] =
  CANONICAL_DISCIPLINES.map((meta) => {
    const deep = deepMap.get(meta.name);
    if (deep) {
      const baseDeep: Omit<DisciplineStudyPackage, "subtopics"> = {
        ...deep,
        ...inferMultiBancaAndCareers(deep.discipline, deep.cluster, deep.fgvAngle),
      };
      return {
        ...baseDeep,
        subtopics: buildSubtopicsForPackage(baseDeep),
      };
    }
    return buildStructuredPackage(meta);
  });

export const ALL_HIGHLIGHTED_LAWS: HighlightedLawArticle[] =
  ALL_STUDY_PACKAGES.flatMap((pkg) => pkg.highlightedLaws);
