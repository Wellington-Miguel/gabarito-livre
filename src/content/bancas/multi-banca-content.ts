import {
  FGV_ALL_FLASHCARDS,
  FGV_BANCA_REFERENCES,
  FGV_CONFUSING_PAIRS_DUELS,
  FGV_FLOWCHARTS,
  FGV_TIPS,
} from "./fgv";
import { FGV_POLICE_DISCIPLINES, getBancaProfile } from "./catalog";
import type {
  BancaDisciplinePriority,
  BancaFlashcard,
  BancaFlowchart,
  BancaSlug,
  BancaTip,
  CareerTrack,
  ConfusingPairDuelItem,
} from "@/types/banca";
import type { BancaReferenceItem } from "@/types/materials";

/**
 * Disciplinas extras para as demais Carreiras (Tribunais, Fiscal/Controle, Administrativa, Bancária, Saúde/Educação)
 * utilizadas transversalmente nas bancas conforme a carreira selecionada pelo usuário.
 */
export const EXTRA_CAREER_DISCIPLINES: BancaDisciplinePriority[] = [
  {
    discipline: "Direito Processual Civil",
    shortLabel: "Processo Civil",
    module: "Conhecimentos Específicos",
    careerTracks: ["tribunais"],
    weightPercent: 18,
    trapLevel: "Crítico",
    hotTopics: [
      "Tutelas Provisórias: Urgência (estabilização Art. 304) e Evidência",
      "Recursos: Apelação, Agravo de Instrumento (Tema 988 STJ) e Embargos",
      "Cumprimento de Sentença, Prazos em Dias Úteis e IRDR",
    ],
    recommendedKeywords: ["tutela provisória", "agravo", "cumprimento de sentença"],
    targetCargos: ["Analista Judiciário", "Técnico Judiciário", "Magistratura", "MP"],
    bancaTrapSummary:
      "Atenção máxima à diferença entre tutela antecipada antecedente (estabiliza) e cautelar antecedente (não estabiliza) e contagem de prazos dobrados.",
  },
  {
    discipline: "Direito Civil",
    shortLabel: "Direito Civil",
    module: "Conhecimentos Específicos",
    careerTracks: ["tribunais"],
    weightPercent: 12,
    trapLevel: "Alto",
    hotTopics: [
      "Parte Geral: Capacidade Civil, Negócio Jurídico, Nulidade vs. Anulabilidade",
      "Prescrição vs. Decadência e Responsabilidade Civil",
      "Contratos, Direitos Reais, Família e Sucessões",
    ],
    recommendedKeywords: ["negócio jurídico", "prescrição", "usucapião"],
    targetCargos: ["Analista Judiciário", "Oficial de Justiça", "Cartórios"],
    bancaTrapSummary:
      "Simulação gera NULIDADE absoluta (Art. 167 CC), enquanto erro, dolo, coação, lesão e fraude contra credores geram ANULABILIDADE.",
  },
  {
    discipline: "Direito Tributário",
    shortLabel: "Direito Tributário",
    module: "Conhecimentos Específicos",
    careerTracks: ["fiscal_controle"],
    weightPercent: 22,
    trapLevel: "Crítico",
    hotTopics: [
      "Limitações ao Poder de Tributar: Princípios (Anterioridades) e Imunidades",
      "Crédito Tributário: Lançamento, Suspensão (Art. 151), Extinção e Exclusão",
      "Responsabilidade Tributária (Arts. 134–138 CTN e Súmulas 430/435/360 STJ)",
    ],
    recommendedKeywords: ["imunidade", "crédito tributário", "lançamento"],
    targetCargos: ["Auditor Fiscal", "Analista Tributário", "Procurador"],
    bancaTrapSummary:
      "Exclusão (Isenção e Anistia) NÃO dispensa obrigações acessórias; inadimplemento isolado do tributo não responsabiliza sócio-gerente (Súmula 430 STJ).",
  },
  {
    discipline: "Contabilidade Geral",
    shortLabel: "Contabilidade Geral",
    module: "Conhecimentos Específicos",
    careerTracks: ["fiscal_controle", "policial"],
    weightPercent: 20,
    trapLevel: "Crítico",
    hotTopics: [
      "CPC 00 (Estrutura Conceitual), Balanço Patrimonial e DRE",
      "Estoques (CPC 16), Imobilizado/Depreciação (CPC 27) e Impairment (CPC 01)",
      "Provisões vs. Passivos Contingentes (CPC 25) e DFC (CPC 03)",
    ],
    recommendedKeywords: ["patrimônio líquido", "depreciação", "provisão"],
    targetCargos: ["Auditor Fiscal", "Auditor de Controle", "Agente PF", "Contador"],
    bancaTrapSummary:
      "Depreciação inicia quando o ativo está disponível para uso (mesmo ocioso) e Estoques são mensurados pelo menor entre Custo e VRL.",
  },
  {
    discipline: "Auditoria e Controle",
    shortLabel: "Auditoria & Controle",
    module: "Conhecimentos Específicos",
    careerTracks: ["fiscal_controle"],
    weightPercent: 16,
    trapLevel: "Alto",
    hotTopics: [
      "Controle Externo na CF/88 (Art. 71 — Julgar vs. Parecer Prévio do TCU)",
      "Risco de Auditoria, Evidências e Amostragem (NBC TA 200/500/530)",
      "Opinião Modificada no Relatório (NBC TA 705: Ressalva, Adversa, Abstenção)",
    ],
    recommendedKeywords: ["tribunal de contas", "auditoria", "evidência"],
    targetCargos: ["Auditor de Controle Externo (TCU/TCE)", "CGU", "Auditor Fiscal"],
    bancaTrapSummary:
      "TCU aprecia mediante parecer prévio as contas do Presidente (quem julga é o Congresso) e julga as contas dos administradores públicos.",
  },
  {
    discipline: "Administração Financeira e Orçamentária (AFO)",
    shortLabel: "AFO & LRF",
    module: "Conhecimentos Específicos",
    careerTracks: ["fiscal_controle", "administrativa", "tribunais"],
    weightPercent: 16,
    trapLevel: "Alto",
    hotTopics: [
      "PPA, LDO, LOA e Princípios Orçamentários (Exclusividade e Não Afetação)",
      "Créditos Adicionais (Suplementar, Especial, Extraordinário) e Fontes",
      "Restos a Pagar, DEA, Suprimento de Fundos e Limites de Pessoal na LRF",
    ],
    recommendedKeywords: ["créditos adicionais", "restos a pagar", "responsabilidade fiscal"],
    targetCargos: ["Analista Administrativo", "Controle", "Legislativo", "CNU"],
    bancaTrapSummary:
      "Cauções e ARO são ingressos EXTRAORÇAMENTÁRIOS; na LOA, a exceção da exclusividade abrange créditos suplementares e ARO (não inclui especiais!).",
  },
  {
    discipline: "Administração Geral e Pública",
    shortLabel: "Administração Pública",
    module: "Conhecimentos Específicos",
    careerTracks: ["administrativa", "fiscal_controle"],
    weightPercent: 18,
    trapLevel: "Moderado",
    hotTopics: [
      "Planejamento Estratégico, Matriz SWOT, Balanced Scorecard (BSC) e OKR",
      "Modelos Patrimonialista, Burocrático, Gerencial (PDRAE) e Governança",
      "Gestão por Processos (BPM), Projetos e Teorias Motivacionais (Herzberg)",
    ],
    recommendedKeywords: ["planejamento estratégico", "governança", "motivação"],
    targetCargos: ["Analista Executivo", "Gestor Governamental", "Técnico Administrativo"],
    bancaTrapSummary:
      "Eficiência = meios/custos; Eficácia = atingir meta; Efetividade = impacto real. Em Herzberg, salário é fator higiênico (evita insatisfação).",
  },
  {
    discipline: "Tecnologia da Informação",
    shortLabel: "TI, SQL & Dados",
    module: "Conhecimentos Específicos",
    careerTracks: ["fiscal_controle", "bancaria", "administrativa", "tribunais"],
    weightPercent: 15,
    trapLevel: "Alto",
    hotTopics: [
      "Bancos de Dados Relacionais, Modelagem Dimensional e SQL (JOIN, GROUP BY, NULL)",
      "Engenharia de Software, Scrum Guide 2020, COBIT 2019 e ITIL 4",
      "Segurança de Aplicações (OWASP), Ciência de Dados/Python e LGPD",
    ],
    recommendedKeywords: ["SELECT", "Scrum", "LGPD"],
    targetCargos: ["Auditor Fiscal", "Analista de TI", "Agente de Tecnologia (BB/Caixa)"],
    bancaTrapSummary:
      "Em SQL, COUNT(coluna) ignora NULL enquanto COUNT(*) conta tudo; na LGPD, Encarregado (DPO) não é agente de tratamento.",
  },
  {
    discipline: "Economia e Finanças",
    shortLabel: "Finanças & Bancários",
    module: "Conhecimentos Específicos",
    careerTracks: ["bancaria"],
    weightPercent: 28,
    trapLevel: "Alto",
    hotTopics: [
      "Sistema Financeiro Nacional: CMN (normativo), BACEN, CVM, SUSEP e PREVIC",
      "Política Monetária (Selic, Compulsório, Open Market), Cambial e Pix/Open Finance",
      "Mercado de Capitais, Garantias (Aval vs. Fiança) e Prevenção à Lavagem de Dinheiro",
    ],
    recommendedKeywords: ["banco central", "taxa de juros", "câmbio"],
    targetCargos: ["Escriturário Banco do Brasil", "Técnico Bancário Caixa", "BNDES", "BACEN"],
    bancaTrapSummary:
      "Órgãos normativos (CMN, CNSP, CNPC) NÃO executam fiscalização direta: quem supervisiona/executa são BACEN, CVM, SUSEP e PREVIC!",
  },
  {
    discipline: "Matemática Financeira",
    shortLabel: "Matemática Financeira",
    module: "Conhecimentos Específicos",
    careerTracks: ["bancaria", "fiscal_controle"],
    weightPercent: 18,
    trapLevel: "Alto",
    hotTopics: [
      "Juros Simples vs. Compostos, Taxas Equivalentes, Efetivas e Nominais",
      "Sistemas de Amortização: SAC (amortização constante) vs. Tabela Price (prestação constante)",
      "Desconto Racional vs. Comercial e Avaliação de Investimentos (VPL e TIR)",
    ],
    recommendedKeywords: ["juros compostos", "amortização", "taxa efetiva"],
    targetCargos: ["Bancários (BB/Caixa/Banrisul)", "Auditor Fiscal", "Analista Financeiro"],
    bancaTrapSummary:
      "Taxa Nominal tem período de capitalização diferente do período da taxa (ex.: 12% a.a. com capitalização mensal → efetiva de 1% a.m., que equivale a >12% a.a.!).",
  },
  {
    discipline: "Legislação do SUS e Saúde Pública",
    shortLabel: "Legislação do SUS",
    module: "Conhecimentos Específicos",
    careerTracks: ["saude_educacao"],
    weightPercent: 25,
    trapLevel: "Alto",
    hotTopics: [
      "CF/88 (Arts. 196–200), Lei 8.080/1990 e Lei 8.142/1990 (Conselhos e Conferências)",
      "Decreto 7.508/2011 (4 Portas de Entrada, Regiões de Saúde e COAP)",
      "PNAB (Atenção Primária) e Vigilância Epidemiológica (Incidência vs. Prevalência)",
    ],
    recommendedKeywords: ["8.080", "conselho de saúde", "7.508"],
    targetCargos: ["EBSERH", "Secretarias de Saúde", "Enfermeiro", "Médico", "Técnico"],
    bancaTrapSummary:
      "Conselho de Saúde tem caráter PERMANENTE e DELIBERATIVO (não apenas consultivo!) e paridade de 50% de usuários.",
  },
  {
    discipline: "Pedagogia e Legislação Educacional",
    shortLabel: "LDB & Pedagogia",
    module: "Conhecimentos Específicos",
    careerTracks: ["saude_educacao"],
    weightPercent: 24,
    trapLevel: "Alto",
    hotTopics: [
      "LDB (Lei 9.394/96): Educação Básica obrigatória (4 aos 17 anos), Carga Horária e Gestão Democrática",
      "BNCC, Projeto Político-Pedagógico (PPP) e Avaliação Formativa vs. Somativa",
      "Teorias da Aprendizagem (Piaget, Vygotsky, Wallon) e Educação Inclusiva",
    ],
    recommendedKeywords: ["LDB", "avaliação", "currículo"],
    targetCargos: ["Professor", "Pedagogo", "Técnico em Assuntos Educacionais (IFs/UF)"],
    bancaTrapSummary:
      "Na LDB, a avaliação deve ser contínua e cumulativa, com prevalência dos aspectos QUALITATIVOS sobre os quantitativos.",
  },
];

/**
 * Dicas Extras de Carreiras na FGV + Dicas Gerais e por Carreira das Demais Grandes Bancas
 */
export const MULTI_BANCA_TIPS: BancaTip[] = [
  // FGV — Dicas de outras carreiras (Tribunais, Fiscal/Controle, Administrativa, Saúde)
  {
    id: "tip-fgv-trib-01",
    banca: "fgv",
    category: "dica_carreira",
    discipline: "Direito Processual Civil",
    careerTags: ["tribunais"],
    title: "Casos de Prazos e Tutela Antecipada Antecedente em Tribunais (TJs/TRFs/OAB)",
    triggerPhrase: "Concedida a tutela antecipada em caráter antecedente, o réu apresentou apenas contestação...",
    decodedMeaning:
      "Na literalidade do Art. 304 do CPC cobrada em provas objetivas da FGV, apenas a interposição do RECURSO (agravo de instrumento) impede a estabilização — embora em provas de Magistratura/Analista ela possa mencionar a divergência da 3ª Turma do STJ quando o enunciado cita 'segundo o STJ'!",
    practicalExample:
      "Observe o comando: 'Nos termos expressos do CPC' = exige recurso; 'De acordo com a jurisprudência do STJ' = cheque se o enunciado fala em impugnação equivalente.",
    goldenRule:
      "Leia o comando final antes de marcar: na FGV, 'consoante o texto do CPC' ≠ 'consoante entendimento do STJ'!",
    practiceKeyword: "tutela antecipada",
  },
  {
    id: "tip-fgv-fisc-01",
    banca: "fgv",
    category: "dica_carreira",
    discipline: "Contabilidade Geral",
    careerTags: ["fiscal_controle"],
    title: "Pegadinha FGV em Provas Fiscais/Controle: Frete, IPI e Descontos no Estoque (CPC 16)",
    triggerPhrase: "A Cia Alfa adquiriu mercadorias para revenda com IPI destacado, ICMS recuperável e frete...",
    decodedMeaning:
      "Custo de Aquisição na FGV = Preço + Tributos NÃO recuperáveis (ex.: IPI na compra por comércio revendedor!) + Frete/Seguro pagos pelo COMPRADOR − Descontos INCONDICIONAIS (comerciais) − Tributos recuperáveis (ICMS/PIS/COFINS não cumulativos).",
    practicalExample:
      "Desconto financeiro (obtido depois, por pagar boleto antecipado) NÃO reduz o estoque: é Receita Financeira na DRE!",
    goldenRule:
      "Frete na compra = Estoque (Ativo). Frete na venda = Despesa com Vendas (DRE)!",
    practiceKeyword: "estoques",
  },
  {
    id: "tip-fgv-adm-01",
    banca: "fgv",
    category: "dica_carreira",
    discipline: "Administração Geral e Pública",
    careerTags: ["administrativa", "fiscal_controle"],
    title: "Matriz SWOT e BSC em Estudos de Caso Administrativos da FGV",
    triggerPhrase: "Uma autarquia identificou alta rotatividade de servidores e aprovação de nova lei federal favorável...",
    decodedMeaning:
      "A FGV mistura variáveis internas e externas na mesma alternativa! Rotatividade da própria equipe = FRAQUEZA (ambiente interno, controlável); Nova lei federal ou queda da taxa de juros = OPORTUNIDADE ou AMEAÇA (ambiente externo, incontrolável).",
    practicalExample:
      "Nunca marque 'Oportunidade de capacitar a equipe interna' — ação interna é estratégia, não oportunidade externa da SWOT!",
    goldenRule:
      "SWOT: Da porta para dentro = Força/Fraqueza. Da porta para fora = Oportunidade/Ameaça.",
    practiceKeyword: "SWOT",
  },

  // CEBRASPE — Geral + Carreiras
  {
    id: "tip-ceb-gen-01",
    banca: "cebraspe",
    category: "estilo_geral_banca",
    discipline: "Conhecimentos Básicos / Gerais",
    careerTags: ["geral", "policial", "tribunais", "fiscal_controle", "administrativa", "bancaria", "saude_educacao"],
    title: "Matemática da Aprovação no Cebraspe: Quando Chutar vs. Deixar em Branco",
    triggerPhrase: "A cada item julgado em desacordo com o gabarito oficial definitivo, será descontado 1,00 ponto...",
    decodedMeaning:
      "No chute totalmente cego (50%/50%), o valor esperado matemático é ZERO (+1 × 0,5 − 1 × 0,5 = 0), mas a variância pode destruir sua nota! Só marque o item se tiver convicção ≥ 65–70% ou identificar claramente a 'palavra-pivô' adulterada pelo examinador.",
    practicalExample:
      "Em provas de 120 itens da PF/PRF/Tribunais, aprovados no topo costumam marcar entre 92 e 108 itens com ~88–92% de acerto bruto, deixando 12 a 25 itens em branco.",
    goldenRule:
      "Não lute com o item que você nunca viu na vida: o branco no Cebraspe vale mais do que um erro (-2 pontos relativos face ao concorrente que acertou)!",
    practiceKeyword: "julgue",
  },
  {
    id: "tip-ceb-gen-02",
    banca: "cebraspe",
    category: "estilo_geral_banca",
    discipline: "Língua Portuguesa",
    careerTags: ["geral", "policial", "tribunais", "fiscal_controle", "administrativa"],
    title: "Vírgula antes do 'E' e Deslocamento de Adjunto Adverbial no Cebraspe",
    triggerPhrase: "A retirada da vírgula imediatamente após '...' manteria a correção gramatical do período.",
    decodedMeaning:
      "1) Adjunto adverbial deslocado de CURTA extensão (até 2 palavras): vírgula FACULTATIVA (retirar mantém a correção!). De LONGA extensão (3+ palavras): vírgula OBRIGATÓRIA no padrão Cebraspe.\n2) Vírgula antes da conjunção 'E': CORRETA quando os sujeitos das duas orações são DIFERENTES!",
    practicalExample:
      "'O juiz proferiu a sentença, e o réu recorreu' → sujeitos distintos, vírgula correta!",
    goldenRule:
      "Contou 3 ou mais palavras no adjunto adverbial antecipado? No Cebraspe, retirar a vírgula torna o item ERRADO!",
    practiceKeyword: "vírgula",
  },
  {
    id: "tip-ceb-pol-01",
    banca: "cebraspe",
    category: "dica_carreira",
    discipline: "Informática",
    careerTags: ["policial", "fiscal_controle", "bancaria"],
    title: "Peso Desproporcional de TI, Redes e Contabilidade nas Carreiras Policiais/Fiscais Cebraspe",
    triggerPhrase: "Em provas como PF e PRF, o bloco de Informática/TI e Contabilidade representa até 50% dos itens...",
    decodedMeaning:
      "O Cebraspe usa TI (Redes TCP/IP, Linux, Python/R, Bancos de Dados e Segurança) e Contabilidade Geral como diferencial competitivo nas carreiras policiais federais e de controle, enquanto a maioria estuda só Direito.",
    practicalExample:
      "Na PF, Informática (36 itens) + Contabilidade (24 itens) + Português (24 itens) somam 84 dos 120 itens da prova!",
    goldenRule:
      "Em editais Cebraspe para PF/Fisco, trate TI e Contabilidade como matérias principais desde o dia 1!",
    practiceKeyword: "protocolo",
  },

  // FCC — Geral + Carreiras
  {
    id: "tip-fcc-gen-01",
    banca: "fcc",
    category: "estilo_geral_banca",
    discipline: "Língua Portuguesa",
    careerTags: ["geral", "tribunais", "fiscal_controle", "administrativa", "policial"],
    title: "A Fórmula Clássica da FCC em Concordância, Voz Passiva e Pronomes",
    triggerPhrase: "Transpondo-se a frase acima para a voz passiva, a forma verbal resultante será...",
    decodedMeaning:
      "Na transposição Voz Ativa → Voz Passiva Analítica na FCC, conte os verbos e mantenha EXATAMENTE o mesmo tempo e modo verbal! A frase passiva terá sempre (N + 1) verbos em relação à ativa.",
    practicalExample:
      "'Os auditores vinham analisando os processos' (2 verbos, pret. imperfeito) → 'Os processos vinham sendo analisados pelos auditores' (3 verbos, pret. imperfeito).",
    goldenRule:
      "Conte os verbos na ativa, some +1 e cheque o tempo verbal do auxiliar: resolve a questão da FCC em 10 segundos!",
    practiceKeyword: "voz passiva",
  },
  {
    id: "tip-fcc-trib-01",
    banca: "fcc",
    category: "dica_carreira",
    discipline: "Direito Constitucional",
    careerTags: ["tribunais", "fiscal_controle"],
    title: "Padrão FCC em Tribunais (TRTs/TRFs/TJs): Literalidade + Súmulas Vinculantes",
    triggerPhrase: "Nos termos da Constituição Federal e da jurisprudência sumulada do STF...",
    decodedMeaning:
      "Em provas de Técnico e Analista de Tribunais, 75% das questões de Direito da FCC saem da leitura literal da CF/88, CPC e CLT, trocando apenas uma competência ('privativa' por 'concorrente') ou um prazo ('15 dias' por '30 dias').",
    practicalExample:
      "Tema clássico FCC: competências do CNJ (Art. 103-B, §4º — não tem função jurisdicional!) vs. STF.",
    goldenRule:
      "Para FCC em Tribunais, o Vade Mecum Grifado vale ouro: leia os artigos-chave toda semana!",
    practiceKeyword: "competência",
  },

  // VUNESP — Geral + Carreiras
  {
    id: "tip-vun-gen-01",
    banca: "vunesp",
    category: "estilo_geral_banca",
    discipline: "Língua Portuguesa",
    careerTags: ["geral", "tribunais", "policial", "administrativa", "saude_educacao"],
    title: "O Checklist Fixo das 10 Questões de Português da Vunesp",
    triggerPhrase: "Assinale a alternativa em que o sinal indicativo de crase está empregado corretamente...",
    decodedMeaning:
      "Quase toda prova Vunesp cobra exatamente os mesmos 6 tópicos nesta ordem: 1) Interpretação direta, 2) Sentido próprio vs. figurado, 3) Sinônimo contextual, 4) Crase, 5) Colocação pronominal (próclise com palavras atrativas: 'não', 'que', 'nunca', advérbios!), 6) Regência e Conjunções.",
    practicalExample:
      "Em colocação pronominal, a Vunesp ama iniciar frase com pronome oblíquo ('Me entregaram' — errado!) ou colocar ênclise após 'não/que' ('Não entregaram-me' — errado!).",
    goldenRule:
      "Dominar Palavras Atrativas de Próclise + Casos Proibidos de Crase garante 40% da prova de Português da Vunesp!",
    practiceKeyword: "crase",
  },
  {
    id: "tip-vun-trib-01",
    banca: "vunesp",
    category: "dica_carreira",
    discipline: "Direito Processual Civil",
    careerTags: ["tribunais", "policial"],
    title: "Como Gabaritar Legislação Seca na Vunesp (TJ-SP / PC-SP / Prefeituras)",
    triggerPhrase: "De acordo com o Código de Processo Civil, o prazo para...",
    decodedMeaning:
      "A Vunesp copia o caput ou o parágrafo da lei palavra por palavra e altera APENAS: 1) 'vedado' para 'permitido', 2) 'salvo' para 'inclusive', ou 3) o número de dias/anos do prazo.",
    practicalExample:
      "No TJ-SP, candidatos aprovados leem os artigos listados no edital grifando todos os números, prazos e palavras negativas.",
    goldenRule:
      "Estude para a Vunesp com o Modo Grifado ligado em /materiais focando em números, prazos e exceções ('salvo/exceto')!",
    practiceKeyword: "prazo",
  },

  // CESGRANRIO — Geral + Bancária + Administrativa/CNU
  {
    id: "tip-cesg-banc-01",
    banca: "cesgranrio",
    category: "dica_carreira",
    discipline: "Economia e Finanças",
    careerTags: ["bancaria", "geral"],
    title: "Arquitetura do SFN e Atualidades Financeiras na Cesgranrio (BB / Caixa / BNDES)",
    triggerPhrase: "No âmbito do Sistema Financeiro Nacional, compete ao Conselho Monetário Nacional...",
    decodedMeaning:
      "A Cesgranrio cobra em TODA prova bancária a diferença entre órgãos NORMATIVOS (CMN — verbos 'fixar diretrizes, regular, disciplinar, limitar') e SUPERVISORES (BACEN e CVM — verbos 'autorizar, fiscalizar, punir, executar, emitir moeda'). Somado a Pix, Open Finance, Drex e LGPD bancária.",
    practicalExample:
      "Quem FIXA a meta de inflação é o CMN; quem DEFINE a meta da Taxa Selic (via COPOM) para cumprir a meta de inflação é o BACEN!",
    goldenRule:
      "Verbo de execução/fiscalização atribuído ao CMN na Cesgranrio = alternativa 100% FALSA!",
    practiceKeyword: "conselho monetário",
  },
  {
    id: "tip-cesg-adm-01",
    banca: "cesgranrio",
    category: "dica_carreira",
    discipline: "Administração Geral e Pública",
    careerTags: ["administrativa", "fiscal_controle"],
    title: "Padrão CNU / Estatais na Cesgranrio: Ciclo de Políticas Públicas e Governança",
    triggerPhrase: "Uma política pública federal encontra-se na etapa em que se mensuram os impactos efetivos...",
    decodedMeaning:
      "Em provas executivas e do CNU, a Cesgranrio cobra estudos de caso sobre as fases do Ciclo de Políticas Públicas (Formação da Agenda → Formulação → Tomada de Decisão → Implementação → Avaliação ex-ante, in itinere e ex-post) e transversalidade federativa.",
    practicalExample:
      "Avaliação de impacto que mede mudanças reais na vida do público-alvo após o programa = Avaliação de Efetividade (ex-post).",
    goldenRule:
      "Relacione sempre o estágio do ciclo ao objetivo gerencial descrito no caso concreto!",
    practiceKeyword: "políticas públicas",
  },

  // IBFC, AOCP e IDECAN
  {
    id: "tip-ibfc-gen-01",
    banca: "ibfc",
    category: "estilo_geral_banca",
    discipline: "Raciocínio Lógico-Matemático",
    careerTags: ["geral", "saude_educacao", "policial", "administrativa", "tribunais"],
    title: "Tabelas-Verdade, Tautologia e Operações de Conjuntos no IBFC",
    triggerPhrase: "Considere a proposição composta (P → Q) ↔ (~Q → ~P). Essa proposição classifica-se como...",
    decodedMeaning:
      "Diferente da FGV, o IBFC cobra diretamente a nomenclatura lógica formal: Tautologia (tudo V), Contradição (tudo F) e Contingência (V e F), além do número de linhas da tabela-verdade ($2^n$, onde $n$ é o número de proposições simples distintas!).",
    practicalExample:
      "Com 4 proposições simples (p, q, r, s), a tabela-verdade possui $2^4 = 16$ linhas.",
    goldenRule:
      "No IBFC, decore a tabela dos 5 conectivos (E, OU, OU...OU, SE...ENTÃO, SE E SOMENTE SE) e a fórmula $2^n$!",
    practiceKeyword: "proposição",
  },
  {
    id: "tip-ibfc-saude-01",
    banca: "ibfc",
    category: "dica_carreira",
    discipline: "Legislação do SUS e Saúde Pública",
    careerTags: ["saude_educacao"],
    title: "Padrão IBFC em Concursos EBSERH e Secretarias de Saúde",
    triggerPhrase: "De acordo com o Decreto nº 7.508/2011, são Portas de Entrada às ações e aos serviços de saúde nas Redes...",
    decodedMeaning:
      "Nas provas de Saúde e EBSERH, o IBFC cobra literalmente os incisos das Leis 8.080/90, 8.142/90, Lei 12.550/11 (criação da EBSERH — empresa pública federal de direito privado!) e Decreto 7.508/11.",
    practicalExample:
      "Atenção Ambulatorial Especializada e Hospitalar NÃO é porta de entrada direta no Decreto 7.508/11 (exige referenciamento pelas 4 portas de entrada!).",
    goldenRule:
      "EBSERH = Empresa Pública (capital 100% público, regime CLT). Portas de Entrada SUS = Primária, Urgência/Emergência, Psicossocial e Especiais de Acesso Aberto!",
    practiceKeyword: "7.508",
  },
  {
    id: "tip-aocp-gen-01",
    banca: "aocp",
    category: "estilo_geral_banca",
    discipline: "Língua Portuguesa",
    careerTags: ["geral", "policial", "tribunais", "saude_educacao", "administrativa"],
    title: "Funções Sintáticas do 'SE' e do 'QUE' no Instituto AOCP",
    triggerPhrase: "No excerto 'Vendem-se terrenos urbanos', a partícula 'se' exerce a mesma função sintática que em...",
    decodedMeaning:
      "O Instituto AOCP cobra análise morfossintática clássica em toda prova: distinguir Partícula Apassivadora (VTD/VTDI + sujeito paciente com o qual o verbo concorda) de Índice de Indeterminação do Sujeito (VI/VTI/VL + verbo obrigatoriamente na 3ª pessoa do singular!).",
    practicalExample:
      "'Precisa-se de novos peritos' (VTI = IIS, singular obrigatório) vs. 'Analisaram-se os laudos' (VTD = PA, plural concordando com 'laudos').",
    goldenRule:
      "Consegue passar para 'Os laudos foram analisados'? Então o 'SE' é Partícula Apassivadora e o termo é Sujeito Paciente!",
    practiceKeyword: "partícula",
  },
  {
    id: "tip-idecan-gen-01",
    banca: "idecan",
    category: "estilo_geral_banca",
    discipline: "Língua Portuguesa",
    careerTags: ["geral", "policial", "saude_educacao", "fiscal_controle", "administrativa"],
    title: "A Assinatura do IDECAN: Fonologia (Dígrafos/Fonemas) e Período Composto",
    triggerPhrase: "Assinale a alternativa cuja palavra apresenta maior número de letras do que de fonemas, contendo dígrafo vocálico...",
    decodedMeaning:
      "O IDECAN é famoso por cobrar Fonética pesada! Dígrafo = 2 letras que representam 1 único som/fonema (consonantais: ch, lh, nh, rr, ss, qu, gu, sc, sç, xc; vocálicos/nasais: am, an, em, en, im, in, om, on, um, un em final de sílaba!). Já a letra 'X' com som de /ks/ ('táxi', 'fixo') é DÍFONO (1 letra = 2 fonemas!).",
    practicalExample:
      "'CAMPO' = 5 letras e 4 fonemas ('am' é dígrafo vocálico: /kãpo/). 'TÁXI' = 4 letras e 5 fonemas (/taksi/).",
    goldenRule:
      "Vai prestar IDECAN? Revise Fonologia (dígrafos vs. encontros consonantais, ditongos crescentes/decrescentes) e Orações Subordinadas!",
    practiceKeyword: "oração",
  },
];

/**
 * Referências de Dossiê para as Demais Grandes Bancas
 */
export const OTHER_BANCAS_REFERENCES: BancaReferenceItem[] = [
  {
    id: "ceb-ref-01",
    banca: "cebraspe",
    category: "padrao_elaboracao",
    discipline: "Conhecimentos Básicos / Gerais",
    title: "Engenharia do Item Certo/Errado e Controle de Variância Líquida",
    authorsOrSource: "Método UnB / Cebraspe",
    whyItMatters:
      "Compreender como o examinador cria um item ERRado (trocando um único advérbio restritivo ou invertendo sujeito competente) evita cair em falsos positivos.",
    keyTakeaways: [
      "Itens com termos moderadores ('em regra', 'pode', 'admite-se', 'entre outros') tendem estatisticamente a estar CERTOS quando compatíveis com o instituto.",
      "Itens que restringem competências ou vedam exceções jurisprudenciais com 'em qualquer hipótese', 'exclusivamente' ou 'jamais' exigem alerta máximo.",
      "Em provas Cebraspe de múltipla escolha (A–E), não há desconto por erro, mas mantém-se o foco em jurisprudência do STF/STJ.",
    ],
    externalUrl: "https://www.cebraspe.org.br/",
  },
  {
    id: "ceb-ref-02",
    banca: "cebraspe",
    category: "bibliografia_referencia",
    discipline: "Direito Constitucional",
    title: "Informativos STF/STJ, Manual de Redação da Presidência e Guias TCU/CERT.br",
    authorsOrSource: "STF • STJ • Presidência da República • CERT.br",
    whyItMatters:
      "As quatro fontes abertas oficiais de onde saem a maioria esmagadora dos itens de Direito, Redação Oficial e Segurança da Informação no Cebraspe.",
    keyTakeaways: [
      "Em Direito Público e Penal: Informativos dos últimos 24 meses e Jurisprudência em Teses do STJ.",
      "Em Redação Oficial: cobrança literal da 3ª Edição do Manual de Redação da Presidência da República.",
    ],
    externalUrl: "https://scon.stj.jus.br/SCON/jt/",
    practiceKeyword: "jurisprudência",
  },
  {
    id: "fcc-ref-01",
    banca: "fcc",
    category: "padrao_elaboracao",
    discipline: "Direito Constitucional",
    title: "Tríade de Ouro da FCC: Letra da Lei + Súmulas + Gramática de Bechara/Cunha & Cintra",
    authorsOrSource: "Fundação Carlos Chagas — Departamento de Seleções",
    whyItMatters:
      "Em TRTs, TRFs, TJs e SEFAZ, a FCC recompensa a precisão literal nos códigos e o domínio da norma culta clássica.",
    keyTakeaways: [
      "Em Direito Constitucional, Administrativo, Civil, CPC e Trabalho: 70% a 80% das questões cobram diretamente o texto legal e as Súmulas (STF, STJ e TST).",
      "Nas provas discursivas de Tribunais da FCC, temas contemporâneos (filosofia, sociologia, tecnologia e cidadania — Bauman, Han, Foucault, Arendt) exigem repertório sociocultural articulado.",
    ],
    externalUrl: "https://www.concursosfcc.com.br/",
    practiceKeyword: "súmula",
  },
  {
    id: "vun-ref-01",
    banca: "vunesp",
    category: "padrao_elaboracao",
    discipline: "Língua Portuguesa",
    title: "Matriz Previsível da Vunesp: Gramática Aplicada + Leitura Seca dos Artigos do Edital",
    authorsOrSource: "Fundação Vunesp",
    whyItMatters:
      "As notas de corte na Vunesp costumam superar 85%–90%; errar detalhes bobos de prazo ou crase custa centenas de posições.",
    keyTakeaways: [
      "Mapeie literalmente os artigos indicados no edital (ex.: no TJ-SP, o edital lista exatamente do Art. X ao Art. Y de cada código!).",
      "Treine exaustivamente Crase, Colocação Pronominal, Concordância e Regência Verbal/Nominal.",
    ],
    externalUrl: "https://www.vunesp.com.br/",
    practiceKeyword: "crase",
  },
  {
    id: "cesg-ref-01",
    banca: "cesgranrio",
    category: "padrao_elaboracao",
    discipline: "Economia e Finanças",
    title: "Dossiê Cesgranrio: Resoluções CMN/BACEN, Cartilhas CVM e Políticas Públicas (IPEA/ENAP)",
    authorsOrSource: "Banco Central • CVM Educacional • IPEA / ENAP",
    whyItMatters:
      "Base direta para Banco do Brasil, Caixa, BNDES, Petrobras e blocos do CNU.",
    keyTakeaways: [
      "Portal do Cidadão BACEN e Portal do Investidor CVM oferecem cartilhas gratuitas oficiais cobrindo todo o edital de Conhecimentos Bancários.",
      "Na Redação Cesgranrio, estruture introdução com tese clara, 2 parágrafos de desenvolvimento com dados/repertório legítimo e conclusão com proposta articulada.",
    ],
    externalUrl: "https://www.bcb.gov.br/cidadaniafinanceira",
    practiceKeyword: "banco central",
  },
  {
    id: "ibfc-ref-01",
    banca: "ibfc",
    category: "padrao_elaboracao",
    discipline: "Legislação do SUS e Saúde Pública",
    title: "Padrão Direto IBFC: Legislação Estruturante, Tabelas-Verdade e Morfossintaxe",
    authorsOrSource: "IBFC Concursos",
    whyItMatters:
      "Ideal para concursos da EBSERH, Correios, Polícias Estaduais e Secretarias.",
    keyTakeaways: [
      "Enunciados curtos e objetivos: evite superinterpretar onde a banca apenas transcreveu o inciso legal.",
      "Em RLM, garanta 100% dos pontos em Tabela-Verdade, Diagramas Lógicos e Operações com Conjuntos.",
    ],
    externalUrl: "https://www.ibfc.org.br/",
  },
  {
    id: "aocp-ref-01",
    banca: "aocp",
    category: "padrao_elaboracao",
    discipline: "Língua Portuguesa",
    title: "Dossiê Instituto AOCP: Sintaxe do Período e Exceções Expressas na Lei",
    authorsOrSource: "Instituto AOCP",
    whyItMatters:
      "Presente em MPs, TRTs, Perícias e Polícias Estaduais.",
    keyTakeaways: [
      "Foque na classificação das funções do 'QUE' e do 'SE', regência verbal e acentuação gráfica.",
      "Em Direito, destaque no texto legal todas as expressões 'salvo', 'exceto', 'independentemente de' e 'vedado'.",
    ],
    externalUrl: "https://www.institutoaocp.org.br/",
  },
  {
    id: "idecan-ref-01",
    banca: "idecan",
    category: "padrao_elaboracao",
    discipline: "Língua Portuguesa",
    title: "Dossiê IDECAN: Gramática Aprofundada (Fonologia/Morfossintaxe) e Leis Especiais",
    authorsOrSource: "IDECAN",
    whyItMatters:
      "Diferencial decisivo nas provas policiais, periciais, fiscais e de Institutos Federais organizadas pelo IDECAN.",
    keyTakeaways: [
      "Inclua Fonética/Fonologia (dígrafos vocálicos e consonantais, encontros vocálicos, divisão silábica) no seu ciclo de Português.",
      "Revise os parágrafos finais e disposições transitórias/específicas das leis especiais do edital.",
    ],
    externalUrl: "https://www.idecan.org.br/",
  },
];

/**
 * Cartões SRS Iniciais Pré-Configurados para as Demais Grandes Bancas
 */
export const OTHER_BANCAS_FLASHCARDS: BancaFlashcard[] = [
  {
    id: "ceb-fc-01",
    banca: "cebraspe",
    discipline: "Língua Portuguesa",
    subtopic: "Pontuação & Reescritura",
    kind: "pegadinha_fgv",
    careerTags: ["geral", "policial", "tribunais", "fiscal_controle", "administrativa"],
    front:
      "No Cebraspe, o item afirma: 'A supressão da vírgula após \"No âmbito da Administração Pública Federal,\" manteria a correção gramatical'. Certo ou Errado?",
    back:
      "ERRADO! Trata-se de adjunto adverbial antecipado de LONGA extensão (6 palavras). Para o Cebraspe, a vírgula é OBRIGATÓRIA em adjuntos longos deslocados (só é facultativa nos curtos, de até 2 palavras).",
    fgvAlert: "Conte as palavras do adjunto deslocado antes de julgar!",
    practiceKeyword: "vírgula",
  },
  {
    id: "ceb-fc-02",
    banca: "cebraspe",
    discipline: "Direito Administrativo",
    subtopic: "Improbidade (Lei 14.230/21)",
    kind: "letra_lei_juris",
    careerTags: ["geral", "policial", "tribunais", "fiscal_controle", "administrativa"],
    front:
      "Julgue (Padrão Cebraspe): 'Configura ato de improbidade administrativa que causa lesão ao erário a conduta culposa grave de agente público que negligencia licitação'.",
    back:
      "ERRADO! Desde a Lei nº 14.230/2021, foi extinta toda modalidade culposa de improbidade administrativa (inclusive no Art. 10 — lesão ao erário). Exige-se sempre DOLO ESPECÍFICO!",
    practiceKeyword: "improbidade",
  },
  {
    id: "fcc-fc-01",
    banca: "fcc",
    discipline: "Língua Portuguesa",
    subtopic: "Transposição de Voz Verbal",
    kind: "pegadinha_fgv",
    careerTags: ["geral", "tribunais", "fiscal_controle"],
    front:
      "Padrão Clássico FCC: Transpondo 'Os peritos haviam examinado os documentos' para a voz passiva analítica, qual forma verbal se obtém?",
    back:
      "'Os documentos HAVIAM SIDO EXAMINADOS pelos peritos'. Regra FCC: Ativa tem 2 verbos (haviam examinado, pret. mais-que-perfeito composto) → Passiva terá 3 verbos no mesmo tempo!",
    practiceKeyword: "voz passiva",
  },
  {
    id: "vun-fc-01",
    banca: "vunesp",
    discipline: "Língua Portuguesa",
    subtopic: "Crase & Pronomes",
    kind: "pegadinha_fgv",
    careerTags: ["geral", "tribunais", "policial", "administrativa"],
    front:
      "Na Vunesp, por que ocorre erro em: 'O ofício foi encaminhado à Vossa Excelência e entregue à ela em mãos'?",
    back:
      "Duplo erro clássico da Vunesp: NUNCA ocorre crase antes de pronomes de tratamento ('Vossa Excelência', salvo Senhora/Senhorita/Dona) nem antes de pronomes pessoais ('ela')!",
    practiceKeyword: "crase",
  },
  {
    id: "cesg-fc-01",
    banca: "cesgranrio",
    discipline: "Economia e Finanças",
    subtopic: "Sistema Financeiro Nacional",
    kind: "par_confuso",
    careerTags: ["bancaria", "geral"],
    front:
      "Padrão Cesgranrio (BB/Caixa): Qual a diferença entre o papel do CMN e do BACEN quanto à inflação e juros?",
    back:
      "• CMN (Órgão Normativo Máximo): FIXA a meta anual de inflação.\n• BACEN / COPOM (Órgão Supervisor/Executor): DEFINE a meta da Taxa Selic e executa a política monetária para atingir a meta fixada pelo CMN.",
    practiceKeyword: "conselho monetário",
  },
  {
    id: "ibfc-fc-01",
    banca: "ibfc",
    discipline: "Legislação do SUS e Saúde Pública",
    subtopic: "Decreto 7.508/2011",
    kind: "letra_lei_juris",
    careerTags: ["saude_educacao", "geral"],
    front:
      "Padrão IBFC (EBSERH): Quais são exatamente as 4 Portas de Entrada das Redes de Atenção à Saúde no SUS?",
    back:
      "1) Atenção Primária;\n2) Atenção de Urgência e Emergência;\n3) Atenção Psicossocial;\n4) Especiais de Acesso Aberto.\n(Cuidado: Ambulatorial Especializada e Hospitalar NÃO são portas de entrada!)",
    practiceKeyword: "7.508",
  },
  {
    id: "aocp-fc-01",
    banca: "aocp",
    discipline: "Língua Portuguesa",
    subtopic: "Funções do SE",
    kind: "par_confuso",
    careerTags: ["geral", "policial", "tribunais"],
    front:
      "Padrão Instituto AOCP: Diferencie 'Alugam-se apartamentos' de 'Trata-se de casos urgentes'.",
    back:
      "• 'Alugam-se apartamentos': VTD → 'SE' é Partícula Apassivadora ('apartamentos' é sujeito paciente, verbo concorda no plural).\n• 'Trata-se de casos urgentes': VTI → 'SE' é Índice de Indeterminação do Sujeito (verbo fica obrigatoriamente no singular!).",
    practiceKeyword: "partícula",
  },
  {
    id: "idecan-fc-01",
    banca: "idecan",
    discipline: "Língua Portuguesa",
    subtopic: "Fonologia — Letras vs. Fonemas",
    kind: "pegadinha_fgv",
    careerTags: ["geral", "policial", "saude_educacao"],
    front:
      "Padrão IDECAN: Quantas letras e quantos fonemas existem em 'GUERRA' e em 'FIXO'?",
    back:
      "• 'GUERRA': 6 letras e 4 fonemas (2 dígrafos consonantais: 'GU' antes de E sem som de U + 'RR' → /gɛRa/).\n• 'FIXO': 4 letras e 5 fonemas ('X' tem som de /ks/ = dífono → /fikso/).",
    practiceKeyword: "fonema",
  },
];

export interface ResolvedBancaContent {
  disciplines: BancaDisciplinePriority[];
  tips: BancaTip[];
  references: BancaReferenceItem[];
  flashcards: BancaFlashcard[];
  flowcharts: BancaFlowchart[];
  duels: ConfusingPairDuelItem[];
}

export function resolveBancaContent(
  banca: BancaSlug,
  career: CareerTrack
): ResolvedBancaContent {
  const profile = getBancaProfile(banca);
  const allBaseDisciplines = [
    ...FGV_POLICE_DISCIPLINES,
    ...EXTRA_CAREER_DISCIPLINES,
  ];

  // Deduplica por nome da disciplina priorizando as que batem com a carreira selecionada
  const seenDisc = new Set<string>();
  const disciplines: BancaDisciplinePriority[] = [];

  for (const d of allBaseDisciplines) {
    if (!d.careerTracks.includes(career)) continue;
    if (seenDisc.has(d.discipline)) continue;
    seenDisc.add(d.discipline);
    disciplines.push(d);
  }

  // Caso sobre espaço ou carreira seja 'geral', garante um conjunto rico mínimo
  if (disciplines.length < 4) {
    for (const d of FGV_POLICE_DISCIPLINES) {
      if (d.careerTracks.includes("geral") && !seenDisc.has(d.discipline)) {
        seenDisc.add(d.discipline);
        disciplines.push(d);
      }
    }
  }

  const allTips = [...FGV_TIPS, ...MULTI_BANCA_TIPS];
  const bancaSpecificTips = allTips.filter((t) => t.banca === banca);

  // Filtra dicas pela carreira escolhida (ou mostra gerais + todas se "geral")
  let tips =
    career === "geral"
      ? bancaSpecificTips
      : bancaSpecificTips.filter(
          (t) => t.careerTags.includes(career) || t.careerTags.includes("geral")
        );

  if (tips.length === 0) {
    tips = bancaSpecificTips;
  }

  const allRefs = [...FGV_BANCA_REFERENCES, ...OTHER_BANCAS_REFERENCES];
  const references = allRefs.filter((r) => r.banca === banca);

  const allCards = [...FGV_ALL_FLASHCARDS, ...OTHER_BANCAS_FLASHCARDS];
  const bancaCards = allCards.filter((c) => c.banca === banca);
  const flashcards =
    career === "geral"
      ? bancaCards
      : bancaCards.filter(
          (c) => c.careerTags.includes(career) || c.careerTags.includes("geral")
        );

  // Fluxogramas e Duelos jurídicos/gramaticais servem como árvores táticas (nativos em FGV e compartilhados como apoio nas demais)
  const flowcharts =
    banca === "fgv"
      ? FGV_FLOWCHARTS
      : FGV_FLOWCHARTS.map((f) => ({
          ...f,
          subtitle: `${f.subtitle} • Aplicável às provas de ${profile?.shortName ?? banca.toUpperCase()}`,
        }));

  const duels = FGV_CONFUSING_PAIRS_DUELS;

  return {
    disciplines,
    tips,
    references,
    flashcards: flashcards.length > 0 ? flashcards : bancaCards,
    flowcharts,
    duels,
  };
}
