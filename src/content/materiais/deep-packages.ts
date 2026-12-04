import { disciplineToSlug } from "@/lib/utils";
import type { DisciplineStudyPackage } from "@/types/materials";

export type BaseDisciplineStudyPackage = Omit<
  DisciplineStudyPackage,
  "applicableBancas" | "applicableCareers" | "bancaAngles" | "subtopics"
>;

export const DEEP_DISCIPLINE_PACKAGES: BaseDisciplineStudyPackage[] = [
  {
    slug: disciplineToSlug("Língua Portuguesa"),
    discipline: "Língua Portuguesa",
    module: "Conhecimentos Básicos",
    cluster: "linguagens_humanas",
    questionsCount: 28552,
    tier: "lote_1_aprofundado",
    overview:
      "Maior volume de toda a plataforma (28.552 questões). Estudo orientado à semântica textual, reescritura fiel, coesão referencial/sequencial, tipologia textual e sintaxe aplicada ao sentido.",
    fgvAngle:
      "A FGV não cobra decoreba de nomenclatura isolada: cobra se a substituição de conectivos, pontuação ou ordem dos termos preserva o sentido original, mantém a correção gramatical e elimina ambiguidades.",
    essentialTopics: [
      {
        title: "Reescritura: Sentido, Correção e Clareza",
        weightLabel: "28% da prova",
        summary: "Troca de voz ativa/passiva, nominalização, posição do adjetivo (homem grande vs. grande homem) e eliminação de ambiguidade.",
        keyword: "reescritura",
      },
      {
        title: "Coesão e Valor Semântico dos Conectivos",
        weightLabel: "24% da prova",
        summary: "Distinção cirúrgica entre causa e explicação, concessão ('embora', 'conquanto', 'posto que'), condição ('caso', 'desde que') e proporção.",
        keyword: "conjunção",
      },
      {
        title: "Tipologia e Gêneros Textuais",
        weightLabel: "18% da prova",
        summary: "Diferença entre texto narrativo (progressão temporal), descritivo (simultaneidade/retrato), dissertativo-argumentativo (tese/opinião) e injuntivo.",
        keyword: "texto",
      },
      {
        title: "Funções do 'QUE', do 'SE' e Crase",
        weightLabel: "16% da prova",
        summary: "Pronome relativo vs. conjunção integrante; partícula apassivadora vs. índice de indeterminação do sujeito; casos proibidos e facultativos de crase.",
        keyword: "crase",
      },
      {
        title: "Inferência, Pressupostos e Subentendidos",
        weightLabel: "14% da prova",
        summary: "Marcadores linguísticos de pressuposição ('ainda', 'já', 'parou de', 'tornou-se') contra extrapolações inválidas.",
        keyword: "infere-se",
      },
    ],
    summarySections: [
      {
        heading: "1. Matriz de Conectivos Críticos (Semântica em Prova)",
        bullets: [
          "Concessivas (ideia contrária que NÃO impede o fato principal): embora, conquanto, ainda que, mesmo que, posto que, se bem que, apesar de, malgrado.",
          "Causais vs. Explicativas: Causa é a origem real na ordem dos fatos ('Como choveu, a rua alagou'); Explicação é a justificativa de uma ordem ou dedução ('Não saia, pois está chovendo' / 'Choveu, porque o chão está molhado').",
          "Conformativas: conforme, consoante, segundo, como (= de acordo com).",
          "Proporcionais: à medida que, à proporção que, ao passo que (atenção: 'na medida em que' = CAUSA, equivalente a 'tendo em vista que'!).",
        ],
        highlightBox: {
          title: "Armadilha Clássica: 'Posto que' e 'Na medida em que'",
          content:
            "No português culto de prova, 'posto que' é CONCESSIVO (= embora), nunca causal/explicativo! Já 'na medida em que' é CAUSAL (= porque), enquanto 'à medida que' (com crase) é PROPORCIONAL.",
          tone: "amber",
        },
      },
      {
        heading: "2. Reescritura, Ambiguidade e Ordem dos Termos",
        bullets: [
          "Inversão Adjetivo + Substantivo frequentemente muda a classe gramatical e o sentido: 'certas notícias' (algumas) ≠ 'notícias certas' (verdadeiras); 'pobre rapaz' (coitado) ≠ 'rapaz pobre' (sem recursos).",
          "Ambiguidade com Pronome Possessivo ('seu/sua'): 'João encontrou Maria e pediu seu documento' — reescreve-se usando 'o documento dele/dela' para desambiguar.",
          "Gerúndio mal empregado: não deve indicar ação posterior imediata divorciada da anterior nem substituir adjetivo restritivo permanente.",
        ],
      },
      {
        heading: "3. Crase e Regência: Os 5 Mandamentos Rápidos",
        bullets: [
          "Nunca ocorre crase antes de: verbo ('a partir de'), palavra masculina ('a prazo', 'a pé'), pronomes indefinidos/pessoais ('a cada', 'a ela', 'a ninguém') e artigo indefinido ('a uma').",
          "Expressões adverbiais femininas recebem crase ('às pressas', 'à noite', 'à vista'), mas instrumentos puros sem ambiguidade costumam dispensar na tradição moderna (salvo para evitar duplo sentido, ex.: 'ferido à faca' segundo parte da banca).",
          "Crase facultativa (3 casos): antes de nome próprio feminino ('a/à Paula'), antes de pronome possessivo feminino adjetivo singular ('a/à minha equipe') e após a preposição 'até' ('até a/à porta').",
        ],
      },
    ],
    mindMap: {
      id: "pt-root",
      label: "Língua Portuguesa Tática",
      badge: "28.5k questões",
      tone: "blue",
      children: [
        {
          id: "pt-semantica",
          label: "Compreensão & Semântica",
          tone: "blue",
          practiceKeyword: "sentido",
          children: [
            { id: "pt-s1", label: "Pressupostos (gatilho no texto: 'ainda', 'deixou de')", summary: "Verdade indiscutível marcada por palavra do texto." },
            { id: "pt-s2", label: "Subentendidos (intenção/contexto pragmático)", summary: "Dedução de responsabilidade do leitor; cuidado com extrapolação." },
            { id: "pt-s3", label: "Tipologia: Narrar (tempo) vs. Descrever (espaço/estado)", practiceKeyword: "narrativo" },
          ],
        },
        {
          id: "pt-coesao",
          label: "Coesão & Conectivos",
          tone: "emerald",
          practiceKeyword: "conjunção",
          children: [
            { id: "pt-c1", label: "Anáfora (retoma termo anterior: 'este', 'isso') vs. Catáfora (antecipa: 'isto')" },
            { id: "pt-c2", label: "Concessão: conquanto, posto que, malgrado, em que pese" },
            { id: "pt-c3", label: "Causa ('já que', 'na medida em que') vs. Consequência ('tanto que')" },
          ],
        },
        {
          id: "pt-sintaxe",
          label: "Sintaxe & Reescritura",
          tone: "amber",
          practiceKeyword: "reescritura",
          children: [
            { id: "pt-x1", label: "SE Apassivador (VTD + concorda: 'Alugam-se salas') vs. Indeterminador (VTI/VI: 'Precisa-se de técnicos')" },
            { id: "pt-x2", label: "Vírgula: PROIBIDA entre Sujeito-Verbo-Complemento; isola adjunto deslocado longo e aposto explicativo" },
            { id: "pt-x3", label: "Orações Adjetivas: Restritiva (sem vírgula, limita) vs. Explicativa (com vírgula, generaliza)" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "pt-mrpr-clareza",
        discipline: "Língua Portuguesa",
        diploma: "Manual de Redação da Presidência da República (3ª Ed.)",
        articleRef: "Cap. I — Atributos da Redação Oficial",
        title: "Clareza, Precisão, Objetividade, Concisão e Impessoalidade",
        rawText:
          "A redação oficial deve caracterizar-se por: ==clareza e precisão==, ==objetividade==, ==concisão==, ==coesão e coerência==, ==impessoalidade==, formalidade e padronização, e uso da norma padrão da língua portuguesa. Na 3ª edição, ==aboliu-se a distinção entre Aviso, Ofício e Memorando==, adotando-se o ==Padrão Ofício== único, e substituiu-se 'Vossa Excelência' por =='Senhor' para diversas autoridades inferiores aos Chefes de Poder== nos endereçamentos internos conforme o Decreto nº 9.758/2019.",
        examTrapNote:
          "Bancas adoram cobrar a antiga divisão 'Memorando = interno / Ofício = externo'. Pela 3ª Edição do MRPR, tudo virou Padrão Ofício!",
        incidenceCount: 412,
        officialUrl: "https://www4.planalto.gov.br/centrodeestudos/assuntos/manual-de-redacao-da-presidencia-da-republica/manual-de-redacao.pdf",
        practiceKeyword: "redação oficial",
      },
      {
        id: "pt-acordo-hifen",
        discipline: "Língua Portuguesa",
        diploma: "Acordo Ortográfico da Língua Portuguesa (Decreto 6.583/2008)",
        articleRef: "Bases IX a XVI — Acentuação e Hífen",
        title: "Queda do Trema, Ditongos Abertos em Paroxítonas e Regra do Hífen",
        rawText:
          "1) Deixam de ser acentuados os ==ditongos abertos 'éi' e 'ói' nas palavras paroxítonas== (ideia, assembleia, heroico, jiboia), mantendo-se nas oxítonas e monossílabos (herói, anéis, céu). 2) No hífen com prefixos: =='iguais separa, diferentes junta'== (micro-ondas, anti-inflamatório vs. autoescola, infraestrutura), salvo prefixos sempre hifenizados (ex-, vice-, além-, aquém-, recém-, pós-, pré-, pró-).",
        examTrapNote:
          "Cuidado com 'inter-relação' e 'sub-bibliotecário' (consoantes iguais mantêm hífen) versus 'intermunicipal' e 'superinteressante' (juntam).",
        incidenceCount: 380,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm",
        practiceKeyword: "ortografia",
      },
    ],
    openSources: [
      {
        id: "os-pt-mrpr",
        title: "Manual de Redação da Presidência da República (PDF Oficial Integral)",
        provider: "Planalto / Presidência da República",
        kind: "manual_tecnico",
        license: "Domínio Público Oficial",
        url: "https://www4.planalto.gov.br/centrodeestudos/assuntos/manual-de-redacao-da-presidencia-da-republica/manual-de-redacao.pdf",
        description: "Texto integral gratuito cobrindo gramática normativa aplicada, coesão, concisão, regência, crase e Padrão Ofício.",
      },
      {
        id: "os-pt-abl",
        title: "Vocabulário Ortográfico da Língua Portuguesa (VOLP)",
        provider: "Academia Brasileira de Letras (ABL)",
        kind: "lei_oficial",
        license: "Consulta Pública Oficial",
        url: "https://www.academia.org.br/nossa-lingua/busca-no-vocabulario",
        description: "Referência oficial legal sobre grafia, hífen, dupla prosódia e gênero gramatical no Brasil.",
      },
      {
        id: "os-pt-senado",
        title: "Cursos Gratuitos de Português, Ortografia e Redação Legislativa",
        provider: "Saberes — Instituto Legislativo Brasileiro (Senado Federal)",
        kind: "curso_gratuito",
        license: "Acesso Aberto Governamental",
        url: "https://saberes.senado.leg.br/",
        description: "Apostilas abertas e módulos gratuitos elaborados pelo Senado sobre revisão textual, novo acordo ortográfico e clareza.",
      },
    ],
    pdfChecklist: [
      "Diferenciar Causa ('já que', 'na medida em que') de Explicação (após imperativo ou hipótese) e Concessão ('conquanto', 'posto que').",
      "Conferir sempre se a retirada ou inserção de vírgulas em oração adjetiva transforma Restritiva em Explicativa (muda o sentido!).",
      "Checar no pronome 'este/esse/aquele': no espaço temporal/textual, 'esse/isso' retoma o que já foi dito; 'este/isto' anuncia o que virá.",
      "Em questões de reescritura FGV, eliminar primeiro as alternativas com erro gramatical grosseiro (regência/crase) e depois comparar a fidelidade semântica.",
    ],
  },
  {
    slug: disciplineToSlug("Direito Constitucional"),
    discipline: "Direito Constitucional",
    module: "Conhecimentos Específicos",
    cluster: "juridico_policial",
    questionsCount: 2026,
    tier: "lote_1_aprofundado",
    overview:
      "Eixo estruturante de todas as carreiras públicas e policiais: Direitos e Garantias Fundamentais (Art. 5º ao 17), Organização Político-Administrativa, Poderes (Legislativo/CPI, Executivo, Judiciário), Funções Essenciais e Defesa do Estado / Segurança Pública (Art. 144).",
    fgvAngle:
      "A FGV apresenta casos concretos envolvendo prefeitos, deputados, CPIs ou operações policiais e exige a jurisprudência consolidada do STF (Repercussão Geral e Súmulas Vinculantes).",
    essentialTopics: [
      {
        title: "Direitos e Deveres Individuais (Art. 5º CF + STF)",
        weightLabel: "27% da prova",
        summary: "Inviolabilidade domiciliar, sigilo de comunicações vs. dados, direito de reunião (sem prévia autorização, apenas aviso), remédios constitucionais e SV 11.",
        keyword: "inviolável",
      },
      {
        title: "Segurança Pública (Art. 144 CF e Jurisprudência STF)",
        weightLabel: "20% da prova",
        summary: "Rol taxativo de órgãos no Art. 144, Polícias Penais (EC 104/2019), Guardas Municipais no SUSP (ADPF 995 STF) e competências PF/PRF/PC/PM.",
        keyword: "segurança pública",
      },
      {
        title: "Repartição de Competências Federativas (Arts. 21 a 25 e 30)",
        weightLabel: "19% da prova",
        summary: "Competência privativa da União (direito penal, processual, trânsito, informática) vs. concorrente (direito tributário, penitenciário, ambiental, consumidor).",
        keyword: "competência legislativa",
      },
      {
        title: "Poder Legislativo, Processo Legislativo e CPI (Art. 58, §3º)",
        weightLabel: "18% da prova",
        summary: "Poderes de investigação próprios das autoridades judiciais vs. cláusula de reserva de jurisdição.",
        keyword: "comissão parlamentar",
      },
      {
        title: "Controle de Constitucionalidade (ADI, ADC, ADPF)",
        weightLabel: "16% da prova",
        summary: "Legitimados universais vs. especiais (pertinência temática), modulação de efeitos (2/3 do STF) e efeito vinculante.",
        keyword: "ação direta",
      },
    ],
    summarySections: [
      {
        heading: "1. Cláusula de Reserva de Jurisdição vs. Poderes de CPI e MP",
        bullets: [
          "Exigem ORDEM JUDICIAL (nem CPI nem MP podem decretar sozinhos): busca e apreensão domiciliar (Art. 5º, XI), interceptação telefônica (Art. 5º, XII), prisão (salvo flagrante delito!) e indisponibilidade/bloqueio geral de bens.",
          "CPI PODE determinar diretamente (por decisão fundamentada do colegiado): quebra de sigilo bancário, fiscal e de dados telefônicos (extrato de ligações já ocorridas, não escuta em tempo real!), condução coercitiva de testemunha recalcitrante (não de investigado para interrogatório).",
        ],
        highlightBox: {
          title: "Distinção Vital no STF: Dados Telefônicos vs. Comunicação Telefônica",
          content:
            "Comunicação telefônica (conversa em tempo real) exige ordem judicial para fins penais. Registros/extrato de ligações (quem ligou para quem) podem ser quebrados por CPI estadual ou federal fundamentadamente.",
          tone: "blue",
        },
      },
      {
        heading: "2. Tratados Internacionais e Direitos Fundamentais",
        bullets: [
          "Tratados de Direitos Humanos aprovados em CADA Casa do Congresso, em 2 turnos, por 3/5 dos votos = Equivalentes às Emendas Constitucionais (Art. 5º, §3º — ex.: Convenção de Nova York, Tratado de Marraqueche, Convenção Interamericana contra o Racismo).",
          "Tratados de Direitos Humanos aprovados pelo rito ordinário (ex.: Pacto de San José da Costa Rica) = Status SUPRALEGAL (abaixo da CF, acima das leis ordinárias — paralisou a prisão civil do depositário infiel, SV 25).",
          "Demais tratados internacionais (comerciais, tributários) = Status de Lei Ordinária Federal.",
        ],
      },
      {
        heading: "3. Segurança Pública (Art. 144 CF) Atualizado",
        bullets: [
          "Órgãos do Art. 144 (rol taxativo para criação de novas polícias pelos Estados): PF, PRF, PFF, Polícias Civis, Polícias Militares e Corpos de Bombeiros Militares, e Polícias Penais (federais, estaduais e distrital — EC 104/2019).",
          "STF (ADPF 995): Guardas Municipais integram o Sistema Único de Segurança Pública (SUSP) e podem realizar policiamento ostensivo comunitário e prisão em flagrante, mas NÃO possuem poder de investigação criminal (polícia judiciária).",
        ],
      },
    ],
    mindMap: {
      id: "dc-root",
      label: "Direito Constitucional",
      badge: "2.026 questões",
      tone: "blue",
      children: [
        {
          id: "dc-art5",
          label: "Art. 5º ao 17 — Direitos Fundamentais",
          tone: "blue",
          practiceKeyword: "direitos fundamentais",
          children: [
            { id: "dc-a1", label: "Casa = asilo inviolável (Flagrante / Desastre / Socorro = dia ou noite; Ordem Judicial = SÓ DURANTE O DIA)" },
            { id: "dc-a2", label: "Remédios: HC (locomoção, gratuito), HD (dados pessoais, gratuito), MS (líquido e certo residual, 120 dias), Ação Popular (cidadão/título eleitor)" },
            { id: "dc-a3", label: "Nacionalidade (Art. 12): Cargos privativos de NATO (MP3.COM + Diplomata + Oficial Forças Armadas + Min. Estado Defesa)" },
          ],
        },
        {
          id: "dc-fed",
          label: "Federação & Competências",
          tone: "emerald",
          practiceKeyword: "competência",
          children: [
            { id: "dc-f1", label: "Privativa da União (Art. 22 — CAPÍTULO: Civil, Agrário, Penal, Informática, Trabalho, Comercial, Eleitoral, Processual...)" },
            { id: "dc-f2", label: "Concorrente União/Estados/DF (Art. 24 — PUTO FE: Penitenciário, Urbanístico, Tributário, Orçamentário, Financeiro, Econômico)" },
          ],
        },
        {
          id: "dc-seg",
          label: "Defesa do Estado & Art. 144",
          tone: "amber",
          practiceKeyword: "art. 144",
          children: [
            { id: "dc-s1", label: "Polícia Civil: polícia judiciária estadual e apuração de infrações penais (exceto militares)" },
            { id: "dc-s2", label: "Polícia Penal (EC 104/19): segurança dos estabelecimentos penais, vinculada ao órgão administrador do sistema penal" },
            { id: "dc-s3", label: "Súmula Vinculante 11: Algemas só em resistência, fundado receio de fuga ou perigo à integridade, justificado por escrito!" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "cf-art5-xi-xii",
        discipline: "Direito Constitucional",
        diploma: "Constituição Federal de 1988",
        articleRef: "Art. 5º, XI e XII",
        title: "Inviolabilidade Domiciliar e Sigilo das Comunicações",
        rawText:
          "XI - a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, ==salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial==;\nXII - é inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, ==no último caso, por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal==.",
        examTrapNote:
          "No STF (Tema 280), a entrada forçada em domicílio sem mandado mesmo em crime permanente (tráfico) exige 'fundadas razões' aferidas previamente e devidamente justificadas a posteriori — denúncia anônima isolada NÃO basta!",
        incidenceCount: 318,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
        practiceKeyword: "asilo inviolável",
      },
      {
        id: "cf-art144",
        discipline: "Direito Constitucional",
        diploma: "Constituição Federal de 1988",
        articleRef: "Art. 144, caput e §§ 4º a 8º",
        title: "Órgãos da Segurança Pública e Competências Constitucionais",
        rawText:
          "Art. 144. A segurança pública, dever do Estado, direito e responsabilidade de todos, é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio, através dos seguintes órgãos: I - polícia federal; II - polícia rodoviária federal; III - polícia ferroviária federal; IV - polícias civis; V - polícias militares e corpos de bombeiros militares; ==VI - polícias penais federal, estaduais e distrital==. § 4º Às ==polícias civis, dirigidas por delegados de polícia de carreira==, incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, ==exceto as militares==.",
        examTrapNote:
          "Estados NÃO podem criar órgãos policiais fora do rol do Art. 144 (ex.: 'Polícia Científica' autônoma fora da estrutura constitucional foi objeto de reiteradas ADIs, exigindo observância à simetria/jurisprudência do STF).",
        incidenceCount: 245,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
        practiceKeyword: "segurança pública",
      },
      {
        id: "stf-sv11",
        discipline: "Direito Constitucional",
        diploma: "Supremo Tribunal Federal — Súmulas Vinculantes",
        articleRef: "Súmula Vinculante 11",
        title: "Uso Lícito de Algemas e Justificativa Escrita",
        rawText:
          "Só é lícito o uso de algemas em casos de ==resistência== e de ==fundado receio de fuga== ou de ==perigo à integridade física própria ou alheia==, por parte do preso ou de terceiros, ==justificada a excepcionalidade por escrito==, sob pena de responsabilidade disciplinar, civil e penal do agente ou da autoridade e de ==nulidade da prisão ou do ato processual a que se refere==, sem prejuízo da responsabilidade civil do Estado.",
        examTrapNote:
          "A falta de justificativa escrita gera NULIDADE do ato/prisão (não é mera irregularidade administrativa!).",
        incidenceCount: 142,
        officialUrl: "https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1220",
        practiceKeyword: "algemas",
      },
    ],
    openSources: [
      {
        id: "os-dc-stf-const",
        title: "A Constituição e o Supremo (Livro Oficial Comentado Artigo por Artigo)",
        provider: "Supremo Tribunal Federal (STF)",
        kind: "jurisprudencia",
        license: "Domínio Público Oficial",
        url: "https://portal.stf.jus.br/constituicao-supremo/",
        description: "Obra digital gratuita mantida pelo próprio STF com todos os artigos da CF/88 anotados com a jurisprudência atualizada da Corte.",
      },
      {
        id: "os-dc-planalto",
        title: "Constituição da República Federativa do Brasil (Texto Compilado)",
        provider: "Portal da Legislação — Planalto",
        kind: "lei_oficial",
        license: "Domínio Público Oficial",
        url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
        description: "Texto constitucional compilado em tempo real com todas as Emendas Constitucionais promulgadas.",
      },
      {
        id: "os-dc-senado",
        title: "Direito Constitucional — Cursos e Apostilas Abertas ILB",
        provider: "Saberes Senado Federal",
        kind: "apostila_aberta",
        license: "Acesso Aberto Governamental",
        url: "https://saberes.senado.leg.br/",
        description: "Trilhas gratuitas de Direito Constitucional, Processo Legislativo e Controle de Constitucionalidade.",
      },
    ],
    pdfChecklist: [
      "Memorizar os cargos privativos de brasileiro NATO (Art. 12, §3º) e hipóteses de perda/extradição.",
      "Revisar Reserva de Jurisdição (o que CPI pode vs. o que só Juiz pode).",
      "Dominar legitimados universais vs. especiais (pertinência temática: Governador, Mesa de Assembleia, Confederação Sindical/Entidade de Classe nacional).",
      "Ler integralmente o Art. 5º, Art. 37 e Art. 144 da CF/88 + Súmulas Vinculantes 11, 13, 14 e 25.",
    ],
  },
  {
    slug: disciplineToSlug("Direito Administrativo"),
    discipline: "Direito Administrativo",
    module: "Conhecimentos Específicos",
    cluster: "juridico_policial",
    questionsCount: 1222,
    tier: "lote_1_aprofundado",
    overview:
      "Regime Jurídico-Administrativo, Poderes da Administração (especialmente Poder de Polícia), Atos Administrativos, Nova Lei de Licitações (Lei 14.133/2021), Nova Improbidade Administrativa (Lei 14.230/2021), Agentes Públicos e Responsabilidade Civil do Estado.",
    fgvAngle:
      "A FGV explora intensamente a atualização legislativa (fim da improbidade culposa na Lei 14.230/21; diálogo competitivo e dispensa na Lei 14.133/21) e o Tema 532 do STF (delegação das fases de consentimento e fiscalização do poder de polícia).",
    essentialTopics: [
      {
        title: "Poderes Administrativos e Ciclo de Polícia (STF Tema 532)",
        weightLabel: "24% da prova",
        summary: "Ordem, consentimento, fiscalização e sanção: o que é delegável a pessoas jurídicas de direito privado estatais (ex.: BHTrans).",
        keyword: "poder de polícia",
      },
      {
        title: "Nova Improbidade Administrativa (Lei 8.429 c/ Lei 14.230/21)",
        weightLabel: "22% da prova",
        summary: "Exigência exclusiva de DOLO ESPECÍFICO, rol taxativo no Art. 11, prescrição única de 8 anos (intercorrente em 4 anos) e legitimidade ativa.",
        keyword: "improbidade",
      },
      {
        title: "Nova Lei de Licitações e Contratos (Lei 14.133/2021)",
        weightLabel: "22% da prova",
        summary: "5 modalidades (Pregão, Concorrência, Concurso, Leilão, Diálogo Competitivo — extintos Convite e Tomada de Preços!), Inexigibilidade vs. Dispensa.",
        keyword: "14.133",
      },
      {
        title: "Responsabilidade Civil do Estado (Art. 37, §6º CF)",
        weightLabel: "17% da prova",
        summary: "Teoria do Risco Administrativo (objetiva para condutas comissivas; excludentes: caso fortuito externo, culpa exclusiva da vítima) e ação regressiva subjetiva.",
        keyword: "responsabilidade civil",
      },
      {
        title: "Atos Administrativos: Elementos, Atributos e Extinção",
        weightLabel: "15% da prova",
        summary: "COFIFOMO, PATI (autoexecutoriedade não está em todos os atos!), Anulação (ilegalidade, ex tunc, Adm ou Judiciário) vs. Revogação (mérito, ex nunc, só Adm).",
        keyword: "anulação",
      },
    ],
    summarySections: [
      {
        heading: "1. Ciclo de Polícia e Delegação (Jurisprudência STF)",
        bullets: [
          "As 4 fases do Ciclo de Polícia: 1) Ordem de polícia (legislação — indelegável), 2) Consentimento (alvará/CNH — delegável), 3) Fiscalização (radares/vistorias — delegável), 4) Sanção (multa — delegável apenas a estatais de capital majoritariamente público que prestem serviço público em regime não concorrencial, conforme STF Tema 532!).",
          "Polícia Administrativa (incide sobre bens, direitos e atividades; caráter predominantemente preventivo; exercida por vários órgãos) ≠ Polícia Judiciária (incide sobre pessoas; caráter repressivo/investigativo de infrações penais; PC e PF).",
        ],
        highlightBox: {
          title: "Reforma da Improbidade (Lei 14.230/2021) — Campeã de Questões",
          content:
            "1) NÃO existe mais improbidade culposa (nem no dano ao erário!). 2) Exige-se DOLO ESPECÍFICO (vontade livre e consciente de alcançar o resultado ilícito). 3) Art. 11 (princípios) agora tem ROL TAXATIVO.",
          tone: "rose",
        },
      },
      {
        heading: "2. Lei 14.133/2021: Mapa Rápido de Licitações",
        bullets: [
          "Modalidades válidas hoje: Pregão (bens e serviços comuns), Concorrência (bens/serviços especiais e obras/engenharia), Concurso, Leilão (alienação de bens móveis E imóveis!) e Diálogo Competitivo.",
          "Regra de ouro das fases: Preparatória → Divulgação do edital → Apresentação de propostas e lances → Julgamento → Habilitação → Recursal → Homologação (habilitação vem DEPOIS do julgamento como regra geral!).",
        ],
      },
    ],
    mindMap: {
      id: "da-root",
      label: "Direito Administrativo",
      badge: "1.222 questões",
      tone: "emerald",
      children: [
        {
          id: "da-atos",
          label: "Atos & Poderes",
          tone: "blue",
          practiceKeyword: "atos administrativos",
          children: [
            { id: "da-at1", label: "Elementos (CO-FI-FO-MO-OB): Competência e Forma admitem convalidação (vício sanável)" },
            { id: "da-at2", label: "Anulação (ilegalidade, 5 anos Art. 54 Lei 9.784 salvo má-fé) vs. Revogação (conveniência/oportunidade)" },
            { id: "da-at3", label: "Poder de Polícia: Discricionariedade, Autoexecutoriedade e Coercibilidade (DAC)" },
          ],
        },
        {
          id: "da-leis",
          label: "Licitações (14.133) & Improbidade (14.230)",
          tone: "amber",
          practiceKeyword: "improbidade",
          children: [
            { id: "da-l1", label: "Improbidade: Só Dolo Específico • Prescrição 8 anos do fato (4 anos intercorrente)" },
            { id: "da-l2", label: "Inexigibilidade (Art. 74: inviabilidade de competição, rol exemplificativo) vs. Dispensa (Art. 75: rol taxativo)" },
          ],
        },
        {
          id: "da-resp",
          label: "Responsabilidade Civil & Organização",
          tone: "emerald",
          practiceKeyword: "responsabilidade objetiva",
          children: [
            { id: "da-r1", label: "Art. 37, §6º: Estado + Concessionárias respondem OBJETIVAMENTE perante usuários E terceiros não usuários (STF)" },
            { id: "da-r2", label: "Custódia Estatal (preso morto no presídio — STF Tema 592): Responsabilidade OBJETIVA por omissão específica" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "adm-cf-37-6",
        discipline: "Direito Administrativo",
        diploma: "Constituição Federal de 1988",
        articleRef: "Art. 37, § 6º",
        title: "Responsabilidade Civil Objetiva do Estado e Regressiva do Agente",
        rawText:
          "§ 6º As pessoas jurídicas de direito público e as de ==direito privado prestadoras de serviços públicos== responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, ==assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa==.",
        examTrapNote:
          "Pelo STF (Tema 940), a vítima NÃO pode processar diretamente o servidor público pelo ato funcional (tese da dupla garantia): a ação deve ser proposta apenas contra o Estado/concessionária!",
        incidenceCount: 274,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
        practiceKeyword: "direito de regresso",
      },
      {
        id: "adm-lei8429-art1",
        discipline: "Direito Administrativo",
        diploma: "Lei nº 8.429/1992 (com redação da Lei nº 14.230/2021)",
        articleRef: "Art. 1º, §§ 1º, 2º e 3º",
        title: "Dolo Específico e Vedação da Responsabilidade por Divergência Interpretativa",
        rawText:
          "§ 1º Consideram-se atos de improbidade administrativa as condutas ==dolosas== tipificadas nos arts. 9º, 10 e 11 desta Lei, ressalvados tipos previstos em leis especiais. § 2º Considera-se dolo a ==vontade livre e consciente de alcançar o resultado ilícito== tipificado nos arts. 9º, 10 e 11 desta Lei, ==não bastando a voluntariedade do agente==. § 8º Não configura improbidade a ação ou omissão decorrente de divergência interpretativa da lei, baseada em jurisprudência, ainda que não pacificada.",
        examTrapNote:
          "A FGV testa se o candidato lembra que o mero dolo genérico ('voluntariedade') não configura mais improbidade: exige-se finalidade ilícita comprovada.",
        incidenceCount: 196,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/leis/l8429compilada.htm",
        practiceKeyword: "improbidade administrativa",
      },
    ],
    openSources: [
      {
        id: "os-da-enap",
        title: "Repositório Institucional ENAP & Escola Virtual de Governo (EV.G)",
        provider: "ENAP — Governo Federal",
        kind: "apostila_aberta",
        license: "Creative Commons / Acesso Aberto",
        url: "https://repositorio.enap.gov.br/",
        description: "Centenas de cadernos, apostilas e manuais gratuitos sobre Nova Lei de Licitações, PAD, Improbidade e Direito Administrativo.",
      },
      {
        id: "os-da-stj",
        title: "Jurisprudência em Teses — Direito Administrativo (Edições Oficiais)",
        provider: "Superior Tribunal de Justiça (STJ)",
        kind: "jurisprudencia",
        license: "Domínio Público Oficial",
        url: "https://scon.stj.jus.br/SCON/jt/",
        description: "Compilados oficiais das teses pacíficas do STJ sobre Concurso Público, PAD, Improbidade, Desapropriação e Poder de Polícia.",
      },
    ],
    pdfChecklist: [
      "Revisar Súmula 473 do STF + Art. 54 da Lei 9.784/99 (prazo decadencial de 5 anos para anulação).",
      "Conferir todas as mudanças da Lei 14.230/2021 na Improbidade Administrativa (dolo específico, prazos de suspensão de direitos políticos até 14 anos no Art. 9º e até 12 anos no Art. 10).",
      "Diferenciar Permissão (ato/contrato precário, licitação qualquer modalidade) de Concessão (contrato não precário, só Concorrência ou Diálogo Competitivo, apenas a pessoa jurídica ou consórcio).",
    ],
  },
  {
    slug: disciplineToSlug("Direito Penal e Criminologia"),
    discipline: "Direito Penal e Criminologia",
    module: "Conhecimentos Específicos",
    cluster: "juridico_policial",
    questionsCount: 582,
    tier: "lote_1_aprofundado",
    overview:
      "Teoria Geral do Crime (conceito analítico tripartite), Erro Jurídico-Penal, Iter Criminis, Concurso de Pessoas, Parte Especial (Crimes contra a Pessoa, Patrimônio, Fé Pública e Administração Pública) e Criminologia moderna.",
    fgvAngle:
      "Campeã de narrativas complexas ('Tício subtrai celular mediante grave ameaça...'). Cobra distinções milimétricas: Erro de Tipo vs. Erro de Proibição, Desistência Voluntária vs. Arrependimento Posterior, Concussão vs. Corrupção Passiva e Escolas Criminológicas.",
    essentialTopics: [
      {
        title: "Teoria do Crime: Tipicidade, Ilicitude e Culpabilidade",
        weightLabel: "26% da prova",
        summary: "Princípio da Insignificância (MARI), Dolo Eventual vs. Culpa Consciente, Erro de Tipo (Art. 20 — exclui dolo) vs. Erro de Proibição (Art. 21 — isenta/reduz pena).",
        keyword: "erro de tipo",
      },
      {
        title: "Iter Criminis: Tentativa, Desistência e Arrependimentos (Arts. 14 a 17)",
        weightLabel: "20% da prova",
        summary: "Ponte de Ouro (Art. 15: responde só pelos atos já praticados) vs. Ponte de Prata (Art. 16: redução de 1/3 a 2/3 nos crimes sem violência/grave ameaça).",
        keyword: "arrependimento",
      },
      {
        title: "Crimes contra a Administração Pública (Arts. 312 a 359 CP)",
        weightLabel: "22% da prova",
        summary: "Peculato (apropriação, desvio, furto, culposo — extinção de punibilidade antes da sentença irrecorrível!), Concussão ('exigir') vs. Corrupção Passiva ('solicitar/receber').",
        keyword: "peculato",
      },
      {
        title: "Crimes contra a Pessoa e o Patrimônio + Súmulas STJ",
        weightLabel: "18% da prova",
        summary: "Feminicídio (Lei 14.994/24 — crime autônomo no Art. 121-A!), Roubo impróprio, Estelionato (representação como regra — Art. 171, §5º) e Súmula 582 STJ (teoria da amotio).",
        keyword: "estelionato",
      },
      {
        title: "Criminologia: Escolas, Prevenção Criminal e Vitimologia",
        weightLabel: "14% da prova",
        summary: "Escola Clássica (Beccaria, livre-arbítrio) vs. Positiva (Lombroso/Ferri/Garofalo, determinismo); Prevenção Primária, Secundária e Terciária.",
        keyword: "criminologia",
      },
    ],
    summarySections: [
      {
        heading: "1. Quadro Definitivo: Arts. 15, 16 e 17 do Código Penal",
        bullets: [
          "Desistência Voluntária (Art. 15, 1ª parte): O agente pode prosseguir na execução, mas para por vontade própria (não precisa ser espontânea!). Consequência: afasta a tentativa; responde só pelos atos já praticados.",
          "Arrependimento Eficaz (Art. 15, 2ª parte): Esgotou os atos executórios, mas age para impedir que o resultado ocorra — e DE FATO impede! Mesma consequência: responde apenas pelos atos praticados.",
          "Arrependimento Posterior (Art. 16): Crime JÁ CONSUMADO, cometido SEM violência ou grave ameaça à pessoa + reparação do dano ou restituição da coisa até o RECEBIMENTO da denúncia/queixa. Reduz a pena de 1/3 a 2/3.",
          "Crime Impossível (Art. 17): Ineficácia ABSOLUTA do meio ou impropriedade ABSOLUTA do objeto (se for relativa, há tentativa punível! Ver Súmula 567 STJ sobre câmeras de vigilância).",
        ],
        highlightBox: {
          title: "Atenção Legislativa: Feminicídio (Lei 14.994/2024)",
          content:
            "O Feminicídio deixou de ser mera qualificadora do Art. 121, §2º, VI e passou a ser CRIME AUTÔNOMO no Art. 121-A do Código Penal, com pena de reclusão de 20 a 40 anos!",
          tone: "rose",
        },
      },
      {
        heading: "2. Criminologia Essencial para Carreiras Policiais",
        bullets: [
          "Objeto da Criminologia (Ciência empírica e interdisciplinar): 1) Crime, 2) Criminoso/Delinquente, 3) Vítima e 4) Controle Social (formal: Polícia, MP, Judiciário; informal: família, escola, mídia).",
          "Níveis de Prevenção: Primária (educação, saúde, emprego — ataca a raiz antes do crime, longo prazo); Secundária (policiamento ostensivo, iluminação urbana, grupos de risco — curto/médio prazo); Terciária (população carcerária — evitar a reincidência).",
          "Vitimização: Primária (dano direto do crime), Secundária/Sobrevitimização (sofrimento causado pelas instâncias formais — delegacia/processo), Terciária (falta de amparo social/estigma comunitário).",
        ],
      },
    ],
    mindMap: {
      id: "dp-root",
      label: "Direito Penal & Criminologia",
      badge: "582 questões",
      tone: "rose",
      children: [
        {
          id: "dp-teoria",
          label: "Teoria do Crime (FT + I + C)",
          tone: "blue",
          practiceKeyword: "culpabilidade",
          children: [
            { id: "dp-t1", label: "Fato Típico: Conduta (dolo/culpa) + Resultado + Nexo + Tipicidade (formal + material)" },
            { id: "dp-t2", label: "Excludentes de Ilicitude (Art. 23 — BRUCE LEE): Estado de Necessidade, Legítima Defesa, Estrito Cumprimento, Exercício Regular" },
            { id: "dp-t3", label: "Culpabilidade: Imputabilidade (18 anos / higidez) + Potencial Consciência da Ilicitude + Exigibilidade de Conduta Diversa" },
          ],
        },
        {
          id: "dp-func",
          label: "Crimes Funcionais (Arts. 312–327)",
          tone: "amber",
          practiceKeyword: "concussão",
          children: [
            { id: "dp-f1", label: "Peculato Culposo (Art. 312 §3º): Reparação ANTES da sentença irrecorrível EXTINGUE punibilidade; DEPOIS reduz metade" },
            { id: "dp-f2", label: "Concussão (EXIGIR — Art. 316, pena 2 a 12 anos!) vs. Corrupção Passiva (SOLICITAR/RECEBER/ACEITAR — Art. 317)" },
            { id: "dp-f3", label: "Art. 30 CP: Qualidade de funcionário público (elementar) COMUNICA-SE ao particular coautor se este souber!" },
          ],
        },
        {
          id: "dp-crim",
          label: "Criminologia Policial",
          tone: "purple",
          practiceKeyword: "criminologia",
          children: [
            { id: "dp-c1", label: "Teorias do Consenso (Anomia/Merton, Associação Diferencial/Sutherland — crime de colarinho branco, Subcultura)" },
            { id: "dp-c2", label: "Teorias do Conflito (Labeling Approach / Etiquetamento — Becker/Baratta; Criminologia Crítica)" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "cp-arts-15-16",
        discipline: "Direito Penal e Criminologia",
        diploma: "Código Penal (Decreto-Lei nº 2.848/1940)",
        articleRef: "Arts. 15 e 16",
        title: "Desistência Voluntária, Arrependimento Eficaz e Arrependimento Posterior",
        rawText:
          "Art. 15 - O agente que, ==voluntariamente==, desiste de prosseguir na execução ou ==impede que o resultado se produza==, só responde pelos atos já praticados.\nArt. 16 - Nos crimes cometidos ==sem violência ou grave ameaça à pessoa==, reparado o dano ou restituída a coisa, ==até o recebimento da denúncia ou da queixa==, por ato voluntário do agente, a pena será reduzida de ==um a dois terços==.",
        examTrapNote:
          "Se a reparação do dano ocorrer APÓS o recebimento da denúncia (mas antes do julgamento), não cabe Art. 16: aplica-se apenas a atenuante genérica do Art. 65, III, 'b' do CP!",
        incidenceCount: 164,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm",
        practiceKeyword: "arrependimento posterior",
      },
      {
        id: "cp-art-312",
        discipline: "Direito Penal e Criminologia",
        diploma: "Código Penal (Decreto-Lei nº 2.848/1940)",
        articleRef: "Art. 312, caput e §§ 1º a 3º",
        title: "Peculato (Apropriação, Desvio, Furto e Culposo)",
        rawText:
          "Art. 312 - Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, ==de que tem a posse em razão do cargo==, ou desviá-lo, em proveito próprio ou alheio. § 1º Aplica-se a mesma pena, se o funcionário público, ==embora não tendo a posse==, o subtrai, ou concorre para que seja subtraído, ==valendo-se de facilidade que lhe proporciona a qualidade de funcionário==. § 2º Se o funcionário concorre culposamente para o crime de outrem: detenção, de três meses a um ano. § 3º No caso do parágrafo anterior, a reparação do dano, ==se precede à sentença irrecorrível, extingue a punibilidade==; se lhe é posterior, reduz de metade a pena imposta.",
        examTrapNote:
          "Se o servidor usa meramente a máquina/veículo público para serviço rápido e devolve intacto sem ânimo de apropriação definitiva ('peculato de uso' de bem infungível), é FATO ATÍPICO penalmente (pode ser apenas improbidade/infração administrativa, salvo prefeito no DL 201/67!).",
        incidenceCount: 189,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm",
        practiceKeyword: "peculato",
      },
    ],
    openSources: [
      {
        id: "os-dp-cp",
        title: "Código Penal Compilado Oficial (Planalto)",
        provider: "Presidência da República",
        kind: "lei_oficial",
        license: "Domínio Público Oficial",
        url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm",
        description: "Texto atualizado com Pacote Anticrime, Lei 14.994/2024 (Feminicídio) e alterações recentes em crimes patrimoniais.",
      },
      {
        id: "os-dp-stj",
        title: "Jurisprudência em Teses — Direito Penal (Todas as Edições)",
        provider: "Superior Tribunal de Justiça (STJ)",
        kind: "jurisprudencia",
        license: "Domínio Público Oficial",
        url: "https://scon.stj.jus.br/SCON/jt/",
        description: "Fonte direta de 80% das questões de Direito Penal da FGV: teses sobre Roubo, Furto, Crimes contra a Administração e Dosimetria.",
      },
    ],
    pdfChecklist: [
      "Distinguir Erro sobre os Pressupostos Fáticos de Causa de Justificação (Descriminante Putativa — Art. 20, §1º) de Erro de Proibição Indireto.",
      "Memorizar Súmulas 582 (consumação do roubo/furto), 567 (sistema de vigilância não torna crime impossível), 599 (insignificância não se aplica contra a Adm Pública, salvo contrabando de cigarro até 1.000 maços no Tema 1143 ou bagatela ínfima excepcional).",
      "Revisar as 4 velocidades do Direito Penal (Silva Sánchez) e o Direito Penal do Inimigo (Günther Jakobs).",
    ],
  },
  {
    slug: disciplineToSlug("Direito Processual Penal"),
    discipline: "Direito Processual Penal",
    module: "Conhecimentos Específicos",
    cluster: "juridico_policial",
    questionsCount: 565,
    tier: "lote_1_aprofundado",
    overview:
      "Inquérito Policial, Ação Penal e ANPP (Art. 28-A), Jurisdição e Competência, Teoria Geral da Prova, Cadeia de Custódia (Arts. 158-A a 158-F), Reconhecimento de Pessoas (Art. 226) e Prisões / Medidas Cautelares.",
    fgvAngle:
      "Cobra intensamente as viradas jurisprudenciais do STJ/STF: nulidade do reconhecimento fotográfico sem observar o Art. 226 do CPP, quebra da cadeia de custódia, impossibilidade de prisão preventiva de ofício pelo juiz e Súmula Vinculante 14.",
    essentialTopics: [
      {
        title: "Inquérito Policial, SV 14 e Arquivamento",
        weightLabel: "25% da prova",
        summary: "Características (escrito, dispensável, sigiloso, inquisitivo, indisponível para o Delegado), acesso do defensor aos elementos JÁ documentados (SV 14).",
        keyword: "inquérito policial",
      },
      {
        title: "Provas, Cadeia de Custódia (158-A) e Reconhecimento (226)",
        weightLabel: "26% da prova",
        summary: "10 etapas da Cadeia de Custódia (Reconhecimento até Descarte); Art. 226 do CPP como garantia cogente de validade no STJ; Teoria dos Frutos da Árvore Envenenada.",
        keyword: "cadeia de custódia",
      },
      {
        title: "Prisões: Flagrante, Preventiva e Temporária (Lei 7.960/89)",
        weightLabel: "24% da prova",
        summary: "Espécies de flagrante (próprio, impróprio, presumido, esperado vs. preparado Súmula 145 STF), audiência de custódia em 24h e vedação de preventiva de ofício.",
        keyword: "prisão preventiva",
      },
      {
        title: "Ação Penal e Acordo de Não Persecução Penal (ANPP — Art. 28-A)",
        weightLabel: "15% da prova",
        summary: "Pena mínima inferior a 4 anos + sem violência/grave ameaça + confissão formal e circunstanciada (vedado em violência doméstica/familiar ou reincidente).",
        keyword: "acordo de não persecução",
      },
      {
        title: "Competência Processual Penal",
        weightLabel: "10% da prova",
        summary: "Regra do lugar da consumação (Art. 70 — teoria do resultado), exceção nos crimes dolosos contra a vida (STJ: local da ação/conduta!), foro por prerrogativa.",
        keyword: "competência",
      },
    ],
    summarySections: [
      {
        heading: "1. Cadeia de Custódia da Prova (Pacote Anticrime — Arts. 158-A a 158-F)",
        bullets: [
          "Início da Cadeia de Custódia: Preservação do local de crime OU procedimentos policiais/periciais nos quais seja detectada a existência de vestígio.",
          "As 10 fases em ordem cronológica (Art. 158-B): 1) Reconhecimento → 2) Isolamento → 3) Fixação → 4) Coleta → 5) Acondicionamento → 6) Transporte → 7) Recebimento → 8) Processamento → 9) Armazenamento → 10) Descarte.",
          "Coleta de vestígios: preferencialmente por Perito Oficial, dando encaminhamento à Central de Custódia.",
        ],
        highlightBox: {
          title: "Virada Histórica no STJ/STF: Art. 226 do CPP (Reconhecimento de Pessoas)",
          content:
            "O procedimento do Art. 226 do CPP NÃO é mera recomendação! A inobservância das formalidades (descrição prévia + alinhamento com semelhantes) gera NULIDADE da prova, e o reconhecimento fotográfico isolado jamais sustenta condenação.",
          tone: "amber",
        },
      },
      {
        heading: "2. Sistema Acusatório e Prisões Cautelares",
        bullets: [
          "Juiz NUNCA decreta prisão preventiva de ofício — nem na investigação, nem no curso da ação penal, nem ao converter prisão em flagrante em preventiva sem requerimento do MP/querelante/assistente ou representação do Delegado (Art. 311 CPP + STJ/STF)!",
          "Revisão nonagesimal (Art. 316, parágrafo único): O órgão emissor da decisão deve revisar a necessidade de manutenção da preventiva a cada 90 dias, mediante decisão fundamentada.",
        ],
      },
    ],
    mindMap: {
      id: "dpp-root",
      label: "Direito Processual Penal",
      badge: "565 questões",
      tone: "blue",
      children: [
        {
          id: "dpp-ip",
          label: "Inquérito Policial (Arts. 4º–23)",
          tone: "blue",
          practiceKeyword: "inquérito",
          children: [
            { id: "dpp-i1", label: "Indisponível (Art. 17: Delegado NÃO arquiva IP!), Inquisitivo, Escrito, Dispensável" },
            { id: "dpp-i2", label: "SV 14 STF: Advogado acessa autos JÁ DOCUMENTADOS (diligências em andamento permanecem sigilosas)" },
            { id: "dpp-i3", label: "Indiciamento (Lei 12.830/13): Ato PRIVATIVO do Delegado de Polícia por ato fundamentado técnico-jurídico" },
          ],
        },
        {
          id: "dpp-prova",
          label: "Provas & Cadeia de Custódia",
          tone: "emerald",
          practiceKeyword: "prova ilícita",
          children: [
            { id: "dpp-p1", label: "Art. 157: Ilícitas por derivação (exceções: Fonte Independente e Descoberta Inevitável)" },
            { id: "dpp-p2", label: "Exame de Corpo de Delito (Art. 158): Indispensável nos crimes não transeuntes; confissão NÃO supre!" },
            { id: "dpp-p3", label: "Art. 226 CPP: Procedimento obrigatório no reconhecimento presencial e fotográfico" },
          ],
        },
        {
          id: "dpp-prisao",
          label: "Prisões & Cautelares",
          tone: "rose",
          practiceKeyword: "flagrante",
          children: [
            { id: "dpp-pr1", label: "Flagrante Esperado (VÁLIDO) vs. Preparado/Provocado (NULO — crime impossível, Súmula 145 STF)" },
            { id: "dpp-pr2", label: "Preventiva (Art. 312): Fumus comissi delicti + Periculum libertatis + Contemporaneidade + Sem ofício!" },
            { id: "dpp-pr3", label: "Temporária (Lei 7.960/89): SÓ na investigação • 5+5 dias (comuns) ou 30+30 dias (hediondos)" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "cpp-art158a-b",
        discipline: "Direito Processual Penal",
        diploma: "Código de Processo Penal (Decreto-Lei nº 3.689/1941)",
        articleRef: "Arts. 158-A e 158-B",
        title: "Conceito e Etapas da Cadeia de Custódia",
        rawText:
          "Art. 158-A. Considera-se cadeia de custódia o conjunto de todos os procedimentos utilizados para manter e documentar a ==história cronológica do vestígio== coletado em locais ou em vítimas de crimes, para rastrear sua posse e manuseio a partir de seu ==reconhecimento até o descarte==.\n§ 1º O início da cadeia de custódia dá-se com a ==preservação do local de crime== ou com procedimentos policiais ou periciais nos quais seja detectada a existência de vestígio.",
        examTrapNote:
          "A FGV costuma trocar a ordem das primeiras fases: lembre-se do mnemônico RIF-CAT-RPAD (Reconhecimento, Isolamento, Fixação, Coleta, Acondicionamento, Transporte...). Fixação (fotos/croqui) vem ANTES da Coleta!",
        incidenceCount: 151,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm",
        practiceKeyword: "cadeia de custódia",
      },
      {
        id: "stf-sv14",
        discipline: "Direito Processual Penal",
        diploma: "Supremo Tribunal Federal — Súmulas Vinculantes",
        articleRef: "Súmula Vinculante 14",
        title: "Acesso do Defensor aos Elementos de Prova Documentados no Inquérito",
        rawText:
          "É direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, ==já documentados em procedimento investigatório== realizado por órgão com competência de polícia judiciária, digam respeito ao exercício do direito de defesa.",
        examTrapNote:
          "A SV 14 NÃO garante acesso a diligências em curso ou ainda não concluídas (como interceptação telefônica em andamento ou busca domiciliar prestes a ser cumprida).",
        incidenceCount: 178,
        officialUrl: "https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1230",
        practiceKeyword: "súmula vinculante 14",
      },
    ],
    openSources: [
      {
        id: "os-dpp-cpp",
        title: "Código de Processo Penal Compilado Oficial (Planalto)",
        provider: "Presidência da República",
        kind: "lei_oficial",
        license: "Domínio Público Oficial",
        url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm",
        description: "CPP atualizado com as reformas do Pacote Anticrime (Lei 13.964/2019) e julgados do STF nas ADIs do Juiz das Garantias.",
      },
      {
        id: "os-dpp-cnj",
        title: "Manuais de Audiência de Custódia e Reconhecimento de Pessoas (Resolução CNJ 484/2022)",
        provider: "Conselho Nacional de Justiça (CNJ)",
        kind: "manual_tecnico",
        license: "Domínio Público Oficial",
        url: "https://atos.cnj.jus.br/atos/detalhar/4872",
        description: "Diretrizes oficiais cogentes sobre reconhecimento pessoal em procedimentos criminais e atuação policial.",
      },
    ],
    pdfChecklist: [
      "Decorar as 10 etapas da Cadeia de Custódia (Art. 158-B do CPP) na ordem exata.",
      "Revisar prazos de conclusão do IP: Regra CPP (10 dias preso improrrogáveis / 30 solto; na Justiça Federal: 15+15 preso; Lei de Drogas: 30 preso / 90 solto, ambos duplicáveis pelo juiz!).",
      "Checar requisitos cumulativos do ANPP (Art. 28-A) e quem homologa (Juiz, em audiência com investigado e defensor).",
    ],
  },
  {
    slug: disciplineToSlug("Legislação Específica e Institucional"),
    discipline: "Legislação Específica e Institucional",
    module: "Conhecimentos Específicos",
    cluster: "juridico_policial",
    questionsCount: 7009,
    tier: "lote_1_aprofundado",
    overview:
      "Segunda maior disciplina do banco (7.009 questões): Estatutos de Servidores (Lei 8.112/90 e estaduais), Leis Penais Especiais (Drogas, Abuso de Autoridade, Maria da Penha, Hediondos, Orcrim, Interceptação, Armas) e Regimentos Internos.",
    fgvAngle:
      "Cobra exceções literais de estatutos combinadas com temas recentes do STF (ex.: Tema 506 sobre porte de cannabis para consumo pessoal, Art. 12-C da Lei Maria da Penha e dolo especial na Lei de Abuso de Autoridade).",
    essentialTopics: [
      {
        title: "Regime Jurídico dos Servidores (Lei 8.112/90 e Estatutos)",
        weightLabel: "28% da prova",
        summary: "Formas de provimento (nomeação, promoção, readaptação, reversão, aproveitamento, reintegração, recondução), vacância e PAD.",
        keyword: "reintegração",
      },
      {
        title: "Lei de Drogas (11.343/06) + STF Tema 506",
        weightLabel: "20% da prova",
        summary: "Tráfico privilegiado (Art. 33, §4º — NÃO é equiparado a hediondo!), porte pessoal de maconha (descriminalização penal pelo STF até 40g/6 plantas, mantido ilícito administrativo).",
        keyword: "drogas",
      },
      {
        title: "Lei Maria da Penha (11.340/06) e Medidas Protetivas (Art. 12-C)",
        weightLabel: "18% da prova",
        summary: "Inaplicabilidade da Lei 9.099/95 (Art. 41), Súmula 542 STJ (lesão corporal leve é pública incondicionada) e afastamento urgente do agressor pelo Delegado/Policial.",
        keyword: "maria da penha",
      },
      {
        title: "Abuso de Autoridade (13.869/19) e Interceptação (9.296/96)",
        weightLabel: "18% da prova",
        summary: "Finalidade específica (prejudicar outrem, beneficiar a si/terceiro ou mero capricho); captação ambiental (8-A da Lei 9.296/96).",
        keyword: "abuso de autoridade",
      },
      {
        title: "Organizações Criminosas (12.850/13) e Crimes Hediondos (8.072/90)",
        weightLabel: "16% da prova",
        summary: "Conceito de Orcrim (4 ou mais pessoas + pena máx > 4 anos ou transnacional), colaboração premiada, infiltração policial e progressão de regime (Art. 112 LEP).",
        keyword: "organização criminosa",
      },
    ],
    summarySections: [
      {
        heading: "1. Provimento Derivado: O Quarteto dos 'R' na Lei 8.112/90",
        bullets: [
          "Reintegração: Retorno do servidor ESTÁVEL cuja demissão foi invalidada administrativa ou judicialmente (com ressarcimento de todas as vantagens!).",
          "Recondução: Retorno do servidor ESTÁVEL ao cargo anterior por inabilitação em estágio probatório relativo a outro cargo OU reintegração do anterior ocupante.",
          "Reversão: Retorno à atividade do servidor APOSENTADO (por cessação de invalidez ou no interesse da administração).",
          "Readaptação: Investidura em cargo de atribuições afins respeitada a habilitação, em razão de limitação física ou mental.",
        ],
      },
      {
        heading: "2. Destaques das Leis Penais Especiais",
        bullets: [
          "Lei Maria da Penha (Art. 12-C): Verificado risco atual ou iminente à vida/integridade da mulher, o agressor é imediatamente afastado do lar: I) pelo Juiz; II) pelo Delegado de Polícia, quando o Município NÃO for sede de comarca; III) pelo Policial, quando o Município não for sede de comarca E não houver delegado disponível no momento (comunicando o juiz em 24h!).",
          "Abuso de Autoridade (Lei 13.869/19): Todos os crimes são de ação penal PÚBLICA INCONDICIONADA (admite privada subsidiária). Efeito de perda do cargo NÃO é automático: exige reincidência em crime de abuso de autoridade + declaração motivada na sentença!",
        ],
        highlightBox: {
          title: "Tráfico Privilegiado (Art. 33, §4º da Lei 11.343/06)",
          content:
            "Agente primário + bons antecedentes + não se dedique a atividades criminosas + não integre organização criminosa: redução de 1/6 a 2/3 e AFASTAMENTO da natureza hedionda! Inquéritos em curso ou atos infracionais NÃO podem afastar o privilégio isoladamente (STJ).",
          tone: "emerald",
        },
      },
    ],
    mindMap: {
      id: "lei-root",
      label: "Legislação Específica & Penal Especial",
      badge: "7.009 questões",
      tone: "amber",
      children: [
        {
          id: "lei-serv",
          label: "Estatutos & Lei 8.112/90",
          tone: "blue",
          practiceKeyword: "provimento",
          children: [
            { id: "lei-s1", label: "Posse (30 dias da nomeação, admite procuração) vs. Exercício (15 dias da posse, pessoal)" },
            { id: "lei-s2", label: "PAD: Advertência prescreve em 180d • Suspensão em 2 anos • Demissão em 5 anos (ou prazo penal se crime!)" },
          ],
        },
        {
          id: "lei-penal",
          label: "Leis Penais Especiais",
          tone: "rose",
          practiceKeyword: "maria da penha",
          children: [
            { id: "lei-p1", label: "Maria da Penha: Independe de coabitação • Aplica-se a mulheres trans (STJ) • Vedada cesta básica/multa isolada" },
            { id: "lei-p2", label: "Interceptação (9.296/96): Prazo 15 dias renováveis • Proibida em crime punido com detenção!" },
            { id: "lei-p3", label: "Tortura (9.455/97): Crime COMUM (salvo tortura-castigo Art. 1º II = próprio!) e extraterritorialidade incondicionada" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "lmp-art12c",
        discipline: "Legislação Específica e Institucional",
        diploma: "Lei Maria da Penha (Lei nº 11.340/2006)",
        articleRef: "Art. 12-C, I a III e § 1º",
        title: "Afastamento Urgente do Agressor pelo Juiz, Delegado ou Policial",
        rawText:
          "Art. 12-C. Verificada a existência de risco atual ou iminente à vida ou à integridade física ou psicológica da mulher em situação de violência doméstica e familiar, ou de seus dependentes, o agressor será imediatamente afastado do lar, domicílio ou local de convivência com a ofendida: I - pelo juiz; II - ==pelo delegado de polícia, quando o Município não for sede de comarca==; ou III - ==pelo policial, quando o Município não for sede de comarca e não houver delegado disponível no momento da denúncia==. § 1º Nas hipóteses dos incisos II e III do caput deste artigo, o juiz será comunicado no prazo máximo de ==24 (vinte e quatro) horas== e decidirá, em igual prazo, sobre a manutenção ou a revogação da medida.",
        examTrapNote:
          "Se o município FOR sede de comarca, nem o delegado nem o policial podem decretar o afastamento do lar de ofício: apenas o Juiz!",
        incidenceCount: 215,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm",
        practiceKeyword: "afastado do lar",
      },
      {
        id: "laa-art1",
        discipline: "Legislação Específica e Institucional",
        diploma: "Lei de Abuso de Autoridade (Lei nº 13.869/2019)",
        articleRef: "Art. 1º, §§ 1º e 2º",
        title: "Elemento Subjetivo Especial e Crime Hermenêutico",
        rawText:
          "§ 1º As condutas descritas nesta Lei constituem crime de abuso de autoridade quando praticadas pelo agente com a ==finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou, ainda, por mero capricho ou satisfação pessoal==.\n§ 2º A divergência na interpretação de lei ou na avaliação de fatos e provas ==não configura abuso de autoridade==.",
        examTrapNote:
          "Não existe abuso de autoridade culposo nem por dolo eventual puro sem uma das finalidades específicas do § 1º.",
        incidenceCount: 162,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm",
        practiceKeyword: "mero capricho",
      },
    ],
    openSources: [
      {
        id: "os-lei-lexml",
        title: "Rede LexML Brasil — Portal Oficial de Legislação e Jurisprudência",
        provider: "Senado Federal / Congresso Nacional",
        kind: "lei_oficial",
        license: "Domínio Público Oficial",
        url: "https://www.lexml.gov.br/",
        description: "Busca unificada oficial em leis federais, estaduais, municipais e súmulas atualizadas.",
      },
      {
        id: "os-lei-cgu",
        title: "Manual de Processo Administrativo Disciplinar (PAD) — CGU",
        provider: "Controladoria-Geral da União (CGU)",
        kind: "manual_tecnico",
        license: "Domínio Público Oficial",
        url: "https://www.gov.br/corregedorias/pt-br/assuntos/manuais-e-orientacoes",
        description: "Guia gratuito completo de referência para questões de regime disciplinar na Lei 8.112/90 e estatutos correlatos.",
      },
    ],
    pdfChecklist: [
      "Conferir tabela de Provimento e Vacância (Promoção e Readaptação são AMBOS provimento e vacância simultaneamente!).",
      "Revisar Lei 9.296/96: interceptação telefônica (15d) vs. captação ambiental (15d, exige pena máxima > 4 anos ou infração conexa!).",
      "Checar equiparados a hediondos (TTT: Tortura, Tráfico ilícito — exceto privilegiado! — e Terrorismo) + Pacote Anticrime na Lei 8.072/90.",
    ],
  },
  {
    slug: disciplineToSlug("Raciocínio Lógico-Matemático"),
    discipline: "Raciocínio Lógico-Matemático",
    module: "Conhecimentos Básicos",
    cluster: "exatas_ti",
    questionsCount: 4867,
    tier: "lote_1_aprofundado",
    overview:
      "Lógica Proposicional (conectivos, negações e equivalências), Lógica de Argumentação e Quantificadores, Princípio da Casa dos Pombos, Sequências/Ciclos, Análise Combinatória, Probabilidade e Conjuntos.",
    fgvAngle:
      "A FGV raramente pede 'construa a tabela-verdade': ela coloca frases cotidianas ou depoimentos de testemunhas e pede a NEGAÇÃO, a EQUIVALÊNCIA de 'Se P, então Q' ou o menor número garantido de objetos (Casa dos Pombos).",
    essentialTopics: [
      {
        title: "Negação e Equivalência de Proposições Compostas",
        weightLabel: "32% da prova",
        summary: "Regra do MANÉ (negação da condicional), Leis de De Morgan (E vira OU; OU vira E) e as 2 equivalências sagradas de P → Q (~Q → ~P e ~P v Q).",
        keyword: "equivalente",
      },
      {
        title: "Quantificadores Lógicos ('Todo', 'Algum', 'Nenhum')",
        weightLabel: "20% da prova",
        summary: "Negação de 'Todo A é B' = 'Algum A não é B' (NUNCA 'Nenhum A é B'!). Diagramas de Venn em silogismos.",
        keyword: "negação",
      },
      {
        title: "Princípio da Casa dos Pombos (Azarado) & Verdades/Mentiras",
        weightLabel: "18% da prova",
        summary: "Cálculo do pior cenário possível + 1 para ter certeza absoluta; teste de hipóteses por contradição em interrogatórios.",
        keyword: "pelo menos",
      },
      {
        title: "Análise Combinatória (Arranjo vs. Combinação) e Probabilidade",
        weightLabel: "18% da prova",
        summary: "A ordem importa? Sim = Arranjo/PFC; Não = Combinação (divide pela permutação!). Probabilidade da união e complementar (1 - P(nenhum)).",
        keyword: "probabilidade",
      },
      {
        title: "Operações com Conjuntos (Inclusão-Exclusão) e Ciclos",
        weightLabel: "12% da prova",
        summary: "Preenchimento de diagramas começando SEMPRE pela interseção central; resto da divisão em calendários/sequências periódicas.",
        keyword: "interseção",
      },
    ],
    summarySections: [
      {
        heading: "1. Tabela de Bolso: Negação e Equivalência (80% das Questões de Lógica)",
        bullets: [
          "Negação de 'P e Q' (Conjunção): ~P OU ~Q (De Morgan).",
          "Negação de 'P ou Q' (Disjunção Inclusiva): ~P E ~Q (De Morgan).",
          "Negação de 'Se P, então Q' (Condicional): MAntém a primeira E NEga a segunda → 'P e ~Q' (Regra do MANÉ! Nega sem usar 'Se... então'!).",
          "Equivalência 1 de 'Se P, então Q' (Contrapositiva): Inverte e nega as duas → 'Se ~Q, então ~P'.",
          "Equivalência 2 de 'Se P, então Q' (Regra do NEYMAR): NEga a primeira OU MAntém a segunda → '~P ou Q'.",
        ],
        highlightBox: {
          title: "Negação de Quantificadores (PEA + NETO)",
          content:
            "Negação de TODO ('Todo policial é atento') → ALGUM NÃO ('Pelo menos um policial não é atento'). Negação de NENHUM ('Nenhum suspeito fugiu') → ALGUM ('Existe suspeito que fugiu').",
          tone: "blue",
        },
      },
      {
        heading: "2. Atalhos FGV em Casa dos Pombos e Probabilidade",
        bullets: [
          "Casa dos Pombos ('qual o número mínimo de retiradas para garantir K itens do mesmo tipo?'): Imagine que você é a pessoa mais azarada do mundo — esgote o máximo possível SEM completar K em nenhum grupo, e some +1 no final!",
          "Probabilidade com 'Pelo menos um': Quase sempre o caminho mais rápido é 100% menos a probabilidade de NENHUM ocorrer: P(pelo menos 1) = 1 - P(zero).",
        ],
      },
    ],
    mindMap: {
      id: "rlm-root",
      label: "Raciocínio Lógico-Matemático",
      badge: "4.867 questões",
      tone: "purple",
      children: [
        {
          id: "rlm-prop",
          label: "Lógica Proposicional",
          tone: "blue",
          practiceKeyword: "se, então",
          children: [
            { id: "rlm-p1", label: "Condicional (P → Q): SÓ é Falsa na Vera Fischer (V → F = F)" },
            { id: "rlm-p2", label: "Negação (MANÉ): ~(P → Q) ≡ P ^ ~Q" },
            { id: "rlm-p3", label: "Equivalências: (~Q → ~P)  OU  (~P v Q)" },
          ],
        },
        {
          id: "rlm-quant",
          label: "Quantificadores & Conjuntos",
          tone: "emerald",
          practiceKeyword: "algum",
          children: [
            { id: "rlm-q1", label: "~(Todo A é B) ≡ Algum A não é B" },
            { id: "rlm-q2", label: "~(Nenhum A é B) ≡ Algum A é B" },
            { id: "rlm-q3", label: "n(A ∪ B) = n(A) + n(B) - n(A ∩ B)" },
          ],
        },
        {
          id: "rlm-cont",
          label: "Contagem, Pombos & Probabilidade",
          tone: "amber",
          practiceKeyword: "probabilidade",
          children: [
            { id: "rlm-c1", label: "Ordem importa (senhas, cargos distintos) = Arranjo • Ordem NÃO importa (comissão, duplas) = Combinação" },
            { id: "rlm-c2", label: "Teorema de Azar (Casa dos Pombos): Máximo sem atingir a meta + 1" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "rlm-leis-logica",
        discipline: "Raciocínio Lógico-Matemático",
        diploma: "Leis Clássicas do Cálculo Proposicional (De Morgan & Contraposição)",
        articleRef: "Identidades Tautológicas Fundamentais",
        title: "Leis de De Morgan, Negação da Condicional e Equivalências",
        rawText:
          "1) Leis de De Morgan: ==¬(P ∧ Q) ⇔ (¬P ∨ ¬Q)== e ==¬(P ∨ Q) ⇔ (¬P ∧ ¬Q)==.\n2) Negação da Implicação Material: ==¬(P → Q) ⇔ (P ∧ ¬Q)==.\n3) Dupla Equivalência da Condicional: ==(P → Q) ⇔ (¬Q → ¬P) ⇔ (¬P ∨ Q)==.\n4) Condição Suficiente vs. Necessária em 'P → Q': ==P é condição suficiente para Q==, enquanto ==Q é condição necessária para P==.",
        examTrapNote:
          "Quando a FGV escreve 'A é condição necessária para B', a seta aponta PARA a necessária: B → A (e não A → B)!",
        incidenceCount: 620,
        officialUrl: "https://portaldaobmep.impa.br/",
        practiceKeyword: "condição necessária",
      },
    ],
    openSources: [
      {
        id: "os-rlm-impa",
        title: "Portal OBMEP da Matemática — Apostilas e Aulas Abertas (IMPA)",
        provider: "Instituto de Matemática Pura e Aplicada (IMPA / MCTI)",
        kind: "apostila_aberta",
        license: "Acesso Aberto Educacional",
        url: "https://portaldaobmep.impa.br/",
        description: "Material gratuito de excelência sobre Lógica, Princípio da Casa dos Pombos, Análise Combinatória, Probabilidade e Aritmética.",
      },
      {
        id: "os-rlm-livroaberto",
        title: "Livro Aberto de Matemática (REA — IMPA / SBM)",
        provider: "Sociedade Brasileira de Matemática",
        kind: "apostila_aberta",
        license: "Creative Commons BY-SA",
        url: "https://livroaberto.mat.br/",
        description: "Livros-texto colaborativos sob licença livre com teoria limpa e demonstrações acessíveis.",
      },
    ],
    pdfChecklist: [
      "Nunca negar 'Se A, então B' com outro 'Se..., então...': usar sempre 'A e não B' (MANÉ).",
      "Lembrar: em 'P → Q', P é Suficiente e Q é Necessária ('Se nasceu em Manaus, é amazonense').",
      "Em problemas de conjuntos com 3 grupos, começar preenchendo a interseção dos 3 e ir descontando nas interseções duplas.",
    ],
  },
  {
    slug: disciplineToSlug("Informática"),
    discipline: "Informática",
    module: "Conhecimentos Básicos",
    cluster: "exatas_ti",
    questionsCount: 3049,
    tier: "lote_1_aprofundado",
    overview:
      "Segurança da Informação (ameaças, malwares, criptografia, assinatura digital), Redes e Internet (protocolos, navegadores, nuvem), Planilhas Eletrônicas (Excel e LibreOffice Calc), Editores de Texto (Word/Writer) e Sistemas Operacionais (Windows 10/11 e Linux).",
    fgvAngle:
      "A FGV adora fórmulas aninhadas do Excel/Calc (PROCV/PROCX, SE, CONT.SE, referências mistas $A1 vs. A$1), detalhes práticos do Windows Explorer e conceitos precisos da Cartilha de Segurança do CERT.br.",
    essentialTopics: [
      {
        title: "Planilhas Eletrônicas: Excel e LibreOffice Calc",
        weightLabel: "30% da prova",
        summary: "Trancamento de células ($), funções SE, SOMA, MÉDIA, CONT.VALORES vs. CONT.NÚM, CONT.SE, PROCV (4º argumento FALSO/0 = busca exata!).",
        keyword: "excel",
      },
      {
        title: "Segurança da Informação e Malwares (CERT.br)",
        weightLabel: "25% da prova",
        summary: "Vírus (exige hospedeiro/execução) vs. Worm (autorreplicação em rede), Ransomware, Trojan, Rootkit, Spyware (Keylogger/Screenlogger) e Phishing.",
        keyword: "ransomware",
      },
      {
        title: "Criptografia, Hash e Assinatura Digital",
        weightLabel: "16% da prova",
        summary: "Simétrica (mesma chave, rápida) vs. Assimétrica (par pública/privada); Assinatura Digital = assina com chave PRIVADA do remetente + verifica com PÚBLICA.",
        keyword: "assinatura digital",
      },
      {
        title: "Redes, Internet, Navegadores e Computação em Nuvem",
        weightLabel: "16% da prova",
        summary: "HTTPS (TLS), DNS, DHCP, IMAP vs. POP3, guia anônima (não esconde tráfego do provedor nem da rede da empresa!) e modelos IaaS, PaaS, SaaS.",
        keyword: "navegador",
      },
      {
        title: "Windows 10/11, Arquivos e Editores de Texto (Word/Writer)",
        weightLabel: "13% da prova",
        summary: "Caracteres proibidos em nomes de arquivos Windows (\\ / : * ? \" < > |), Shift+Delete, Pincel de Formatação e Quebra de Seção vs. Página.",
        keyword: "windows",
      },
    ],
    summarySections: [
      {
        heading: "1. Dicionário CERT.br de Malwares e Golpes",
        bullets: [
          "Vírus vs. Worm: O Vírus infecta arquivos existentes e depende da execução pelo usuário; o Worm é um programa autônomo que explora vulnerabilidades de rede para se propagar automaticamente.",
          "Ransomware: Sequestra dados via criptografia (Crypto) ou bloqueia tela (Locker) exigindo resgate (geralmente em criptomoedas). Defesa nº 1: Backup offline atualizado (regra 3-2-1).",
          "Rootkit: Conjunto de programas para esconder e assegurar a presença permanente de um invasor no equipamento comprometido, interceptando chamadas do sistema operacional.",
        ],
        highlightBox: {
          title: "Assinatura Digital vs. Confidencialidade na Criptografia Assimétrica",
          content:
            "Para CONFIDENCIALIDADE (sigilo): cifra com a chave PÚBLICA do destinatário. Para ASSINATURA DIGITAL (autenticidade + integridade + não repúdio): assina o hash com a chave PRIVADA do remetente!",
          tone: "emerald",
        },
      },
      {
        heading: "2. Pegadinhas Clássicas do Excel / Calc na FGV",
        bullets: [
          "Operadores em fórmulas: ':' significa ATÉ (intervalo contínuo: =SOMA(A1:A4) soma 4 células); ';' significa E (células isoladas: =SOMA(A1;A4) soma apenas A1 e A4!).",
          "Precedência aritmética: Parênteses → Exponenciação (^) → Multiplicação/Divisão (* /) → Adição/Subtração (+ -) → Concatenação (&) → Comparação (=, <>, >).",
          "Referência mista ao arrastar: em =$A1, a coluna A está travada e a linha 1 varia; em =A$1, a coluna varia e a linha 1 está travada.",
        ],
      },
    ],
    mindMap: {
      id: "inf-root",
      label: "Informática & Segurança Digital",
      badge: "3.049 questões",
      tone: "blue",
      children: [
        {
          id: "inf-sec",
          label: "Segurança (CIDN + CERT.br)",
          tone: "rose",
          practiceKeyword: "phishing",
          children: [
            { id: "inf-s1", label: "Pilares: Confidencialidade (criptografia), Integridade (hash SHA-256), Disponibilidade (backup/redundância), Autenticidade" },
            { id: "inf-s2", label: "Malwares: Vírus, Worm, Trojan, Ransomware, Rootkit, Bot/Zumbi (DDoS)" },
          ],
        },
        {
          id: "inf-plan",
          label: "Excel & LibreOffice Calc",
          tone: "emerald",
          practiceKeyword: "planilha",
          children: [
            { id: "inf-p1", label: "Intervalo ':' (até) vs. União ';' (e) vs. Espaço ' ' (interseção!)" },
            { id: "inf-p2", label: "CONT.NÚM (só números/datas) vs. CONT.VALORES (qualquer célula não vazia)" },
          ],
        },
        {
          id: "inf-net",
          label: "Redes, Web & Nuvem",
          tone: "amber",
          practiceKeyword: "protocolo",
          children: [
            { id: "inf-n1", label: "Guia Anônima (Ctrl+Shift+N Chrome / Ctrl+Shift+P Firefox-Edge): apenas não salva histórico/cookies locais" },
            { id: "inf-n2", label: "Nuvem: IaaS (infra/VMs) • PaaS (ambiente dev) • SaaS (app pronto p/ usuário final)" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "certbr-malwares",
        discipline: "Informática",
        diploma: "Cartilha de Segurança para Internet — CERT.br / NIC.br",
        articleRef: "Cap. Códigos Maliciosos (Malware) e Criptografia",
        title: "Definições Oficiais de Códigos Maliciosos e Mecanismos de Segurança",
        rawText:
          "==Worm==: programa capaz de se propagar automaticamente pelas redes, enviando cópias de si mesmo de computador para computador, ==sem necessitar ser explicitamente executado==.\n==Rootkit==: conjunto de programas e técnicas que permite ==esconder e assegurar a presença de um invasor== ou de outro código malicioso em um computador comprometido.\n==Função de resumo (Hash)==: algoritmo que mapeia dados de tamanho variável para uma sequência fixa de bits (unidirecional), garantindo a ==integridade== da informação.",
        examTrapNote:
          "A FGV copia literalmente os parágrafos da Cartilha do CERT.br! Nunca confunda Hash (sem chave, só integridade) com Criptografia Simétrica (reversível com chave, confidencialidade).",
        incidenceCount: 295,
        officialUrl: "https://cartilha.cert.br/livro/cartilha-seguranca-internet.pdf",
        practiceKeyword: "rootkit",
      },
    ],
    openSources: [
      {
        id: "os-inf-certbr",
        title: "Cartilha de Segurança para Internet (Livro Oficial Completo em PDF)",
        provider: "CERT.br / NIC.br / CGI.br",
        kind: "apostila_aberta",
        license: "Creative Commons BY-NC-ND",
        url: "https://cartilha.cert.br/livro/cartilha-seguranca-internet.pdf",
        description: "A fonte número 1 de todas as bancas brasileiras (especialmente FGV) para questões de Segurança da Informação, Golpes e Redes.",
      },
      {
        id: "os-inf-libreoffice",
        title: "Guias Oficiais em Português do LibreOffice (Calc e Writer)",
        provider: "The Document Foundation Brasil",
        kind: "manual_tecnico",
        license: "Creative Commons / GPL",
        url: "https://pt-br.libreoffice.org/ajuda/documentacao/",
        description: "Documentação oficial aberta em português detalhando funções de planilha, referências e atalhos.",
      },
    ],
    pdfChecklist: [
      "Baixar/ler o capítulo de Códigos Maliciosos e Golpes na Internet da Cartilha CERT.br.",
      "Praticar cálculos manuais de =SOMA(A1:B2) vs. =SOMA(A1;B2) e =MÉDIA com células vazias vs. células com zero (zero entra na média, vazia é ignorada!).",
      "Memorizar os 9 caracteres proibidos no nome de arquivos do Windows: \\ / : * ? \" < > |.",
    ],
  },
  {
    slug: disciplineToSlug("Tecnologia da Informação"),
    discipline: "Tecnologia da Informação",
    module: "Conhecimentos Específicos",
    cluster: "exatas_ti",
    questionsCount: 2488,
    tier: "lote_1_aprofundado",
    overview:
      "Bancos de Dados (Modelagem Relacional/Dimensional, SQL avançado, Transações ACID, NoSQL), Engenharia de Software (Scrum/Kanban, UML, Testes), Ciência de Dados/Python, Redes/Segurança (OWASP, ISO 27001/27002), Governança (ITIL 4, COBIT 2019) e LGPD.",
    fgvAngle:
      "Em provas de TI e Perícia/Analista, a FGV cobra consultas SQL reais (GROUP BY + HAVING, LEFT JOIN, Window Functions), complexidade algorítmica/Python e papéis/eventos exatos do Scrum Guide 2020 e da LGPD.",
    essentialTopics: [
      {
        title: "Banco de Dados Relacional, Normalização e SQL",
        weightLabel: "28% da prova",
        summary: "1FN, 2FN, 3FN e BCNF; INNER vs. LEFT/FULL JOIN, WHERE vs. HAVING, Subqueries correlacionadas, Window Functions (ROW_NUMBER, RANK, DENSE_RANK) e ACID.",
        keyword: "SELECT",
      },
      {
        title: "Engenharia de Software e Agilidade (Scrum Guide 2020)",
        weightLabel: "22% da prova",
        summary: "3 Pilares (Transparência, Inspeção, Adaptação), 3 Accountabilities (PO, Scrum Master, Developers), Artefatos e Compromissos (Meta do Produto, Meta da Sprint, DoD).",
        keyword: "Scrum",
      },
      {
        title: "Segurança Aplicada, OWASP Top 10, ISO 27001 e LGPD",
        weightLabel: "20% da prova",
        summary: "Broken Access Control, Injection (SQLi/XSS), bases legais da LGPD (Lei 13.709/18), papéis (Controlador, Operador, Encarregado/DPO) e incidentes.",
        keyword: "LGPD",
      },
      {
        title: "Ciência de Dados, Aprendizado de Máquina e Python/R",
        weightLabel: "16% da prova",
        summary: "Supervisionado (Classificação/Regressão) vs. Não Supervisionado (Clustering/PCA), Overfitting, Matriz de Confusão (Precisão, Recall, F1-Score).",
        keyword: "Python",
      },
      {
        title: "Governança de TI (COBIT 2019 e ITIL 4) e Arquitetura",
        weightLabel: "14% da prova",
        summary: "Governança (EDM — avaliar, dirigir, monitorar) vs. Gestão (APO, BAI, DSS, MEA) no COBIT; Sistema de Valor de Serviço (SVS) na ITIL 4.",
        keyword: "COBIT",
      },
    ],
    summarySections: [
      {
        heading: "1. SQL de Prova FGV: Onde 90% dos Candidatos Escorregam",
        bullets: [
          "COUNT(*) conta TODAS as linhas (inclusive com NULL), enquanto COUNT(coluna) ignora valores NULL! Da mesma forma, AVG(coluna) ignora NULLs no numerador e no denominador.",
          "Lógica ternária do NULL em SQL: qualquer comparação com '=' ou '<>' contra NULL resulta em UNKNOWN (nunca TRUE!). Usa-se obrigatoriamente IS NULL / IS NOT NULL; em NOT IN (subquery), um único NULL na subquery zera todo o retorno!",
          "RANK() vs. DENSE_RANK(): após empate no 1º lugar (dois 1ºs), RANK() pula para 3º; DENSE_RANK() segue para 2º sem pular numeração.",
        ],
        highlightBox: {
          title: "Atualização Scrum Guide 2020",
          content:
            "Não se fala mais em 'Development Team' separado do 'Scrum Team': existe UM único Scrum Team (sem subtimes/hierarquia), composto por 1 Product Owner, 1 Scrum Master e Developers, autogerenciável (self-managing, substituindo self-organizing).",
          tone: "blue",
        },
      },
      {
        heading: "2. LGPD (Lei 13.709/2018) na Veia",
        bullets: [
          "Agentes de Tratamento (Art. 5º, IX): APENAS o Controlador (quem toma as decisões referentes ao tratamento) e o Operador (quem realiza o tratamento em nome do controlador). O Encarregado (DPO) NÃO é agente de tratamento!",
          "Dado Pessoal Sensível: origem racial/étnica, convicção religiosa, opinião política, filiação a sindicato, dado referente à saúde/vida sexual, dado genético ou biométrico.",
        ],
      },
    ],
    mindMap: {
      id: "ti-root",
      label: "Tecnologia da Informação",
      badge: "2.488 questões",
      tone: "emerald",
      children: [
        {
          id: "ti-bd",
          label: "Bancos de Dados & SQL",
          tone: "blue",
          practiceKeyword: "GROUP BY",
          children: [
            { id: "ti-b1", label: "Ordem Lógica SQL: FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT" },
            { id: "ti-b2", label: "Formas Normais: 1FN (atributos atômicos) • 2FN (sem dependência parcial) • 3FN (sem dependência transitiva)" },
          ],
        },
        {
          id: "ti-es",
          label: "Eng. Software, Ágil & Gov",
          tone: "amber",
          practiceKeyword: "ITIL",
          children: [
            { id: "ti-e1", label: "Scrum 2020: Backlog do Produto (Meta do Produto), Sprint Backlog (Meta da Sprint), Increment (Definition of Done)" },
            { id: "ti-e2", label: "COBIT 2019: Governança = EDM • Gestão = APO, BAI, DSS, MEA" },
          ],
        },
        {
          id: "ti-sec",
          label: "OWASP, Redes & LGPD",
          tone: "rose",
          practiceKeyword: "dados pessoais",
          children: [
            { id: "ti-s1", label: "OWASP Top 10: A01 Broken Access Control • A02 Cryptographic Failures • A03 Injection" },
            { id: "ti-s2", label: "LGPD: NÃO se aplica para segurança pública, defesa nacional ou investigação e repressão de infrações penais (Art. 4º, III)" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "lgpd-arts4-5",
        discipline: "Tecnologia da Informação",
        diploma: "Lei Geral de Proteção de Dados — LGPD (Lei nº 13.709/2018)",
        articleRef: "Art. 4º, III e Art. 5º, II e IX",
        title: "Exceção de Segurança Pública/Penal e Conceito de Agentes de Tratamento",
        rawText:
          "Art. 4º Esta Lei ==não se aplica== ao tratamento de dados pessoais: III - realizado para fins exclusivos de: a) ==segurança pública==; b) defesa nacional; c) segurança do Estado; ou d) ==atividades de investigação e repressão de infrações penais==.\nArt. 5º, IX - ==agentes de tratamento: o controlador e o operador==.",
        examTrapNote:
          "A FGV adora incluir o 'Encarregado (DPO)' ou a 'ANPD' como agentes de tratamento: ERRADO! Só Controlador e Operador são agentes de tratamento.",
        incidenceCount: 184,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
        practiceKeyword: "controlador",
      },
    ],
    openSources: [
      {
        id: "os-ti-scrum",
        title: "Guia do Scrum Oficial 2020 (Português — Ken Schwaber & Jeff Sutherland)",
        provider: "ScrumGuides.org",
        kind: "manual_tecnico",
        license: "Creative Commons BY-SA 4.0",
        url: "https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-PortugueseBR-3.0.pdf",
        description: "As 14 páginas oficiais gratuitas de onde saem 100% das questões de Scrum em concursos.",
      },
      {
        id: "os-ti-owasp",
        title: "OWASP Top 10 — Riscos Críticos de Segurança em Aplicações Web",
        provider: "OWASP Foundation",
        kind: "manual_tecnico",
        license: "Creative Commons BY-SA 4.0",
        url: "https://owasp.org/Top10/pt_BR/",
        description: "Documentação aberta oficial em português das vulnerabilidades mais cobradas em provas de TI.",
      },
      {
        id: "os-ti-anpd",
        title: "Guias Orientativos Oficiais sobre LGPD e Segurança da Informação",
        provider: "Autoridade Nacional de Proteção de Dados (ANPD)",
        kind: "apostila_aberta",
        license: "Domínio Público Oficial",
        url: "https://www.gov.br/anpd/pt-br/documentos-e-publicacoes",
        description: "Guias gratuitos oficiais sobre Controlador/Operador/Encarregado, Cookies e Segurança para agentes públicos.",
      },
    ],
    pdfChecklist: [
      "Ler na íntegra o Scrum Guide 2020 (14 páginas) — decorar Timeboxes para Sprint de 1 mês: Planning 8h, Daily 15min, Review 4h, Retrospective 3h.",
      "Revisar comportamento de NULL em funções de agregação SQL, COALESCE e cláusula HAVING.",
      "Conferir métricas de Machine Learning: Recall = VP/(VP+FN) [sensibilidade] vs. Precisão = VP/(VP+FP).",
    ],
  },
  {
    slug: disciplineToSlug("Legislação do SUS e Saúde Pública"),
    discipline: "Legislação do SUS e Saúde Pública",
    module: "Conhecimentos Específicos",
    cluster: "saude_biologicas",
    questionsCount: 3473,
    tier: "lote_1_aprofundado",
    overview:
      "Saúde na Constituição (Arts. 196 a 200), Lei Orgânica da Saúde (Lei 8.080/1990), Participação da Comunidade e Financiamento (Lei 8.142/1990), Decreto 7.508/2011 (Regiões de Saúde, COAP, RENAME, RENASES), PNAB e Vigilância em Saúde.",
    fgvAngle:
      "A FGV mistura princípios doutrinários e organizativos da Lei 8.080/90, troca os percentuais/prazos dos Conselhos e Conferências de Saúde da Lei 8.142/90 e cobra os serviços mínimos para instituir uma Região de Saúde no Decreto 7.508/11.",
    essentialTopics: [
      {
        title: "CF/88 (Arts. 196–200): Saúde Pública vs. Iniciativa Privada",
        weightLabel: "24% da prova",
        summary: "Iniciativa privada é LIVRE à assistência, participa do SUS de forma COMPLEMENTAR (preferência a filantrópicas/sem fins lucrativos), vedada destinação de recursos públicos para auxílio/subvenção a instituições com fins lucrativos.",
        keyword: "complementar",
      },
      {
        title: "Lei 8.080/1990: Princípios, Diretrizes e Competências",
        weightLabel: "28% da prova",
        summary: "Universalidade, Integralidade, Equidade, Descentralização, Regionalização e Hierarquização; competências das direções nacional, estadual e municipal.",
        keyword: "8.080",
      },
      {
        title: "Lei 8.142/1990: Controle Social (Conselhos e Conferências)",
        weightLabel: "20% da prova",
        summary: "Conferência (a cada 4 anos) vs. Conselho de Saúde (permanente e deliberativo! Paridade: 50% usuários + 50% demais segmentos).",
        keyword: "conselho de saúde",
      },
      {
        title: "Decreto 7.508/2011 e Redes de Atenção à Saúde (RAS)",
        weightLabel: "16% da prova",
        summary: "Portas de entrada do SUS (Atenção Primária, Urgência/Emergência, Psicossocial e Especiais de Acesso Aberto), Regiões de Saúde e COAP.",
        keyword: "7.508",
      },
      {
        title: "Epidemiologia, Indicadores de Saúde e Notificação Compulsória",
        weightLabel: "12% da prova",
        summary: "Incidência (casos novos) vs. Prevalência (casos existentes), Letalidade vs. Mortalidade, Endemia vs. Epidemia.",
        keyword: "epidemiológica",
      },
    ],
    summarySections: [
      {
        heading: "1. Decoreba Obrigatória: Decreto 7.508/2011 e Lei 8.142/1990",
        bullets: [
          "As 4 Portas de Entrada das Redes de Atenção no SUS (Art. 9º do Decreto 7.508/11): 1) Atenção Primária; 2) Atenção de Urgência e Emergência; 3) Atenção Psicossocial (CAPS); 4) Especiais de Acesso Aberto.",
          "Mínimo para instituir uma Região de Saúde (Art. 5º): Atenção Primária + Urgência/Emergência + Psicossocial + Ambulatorial Especializada e Hospitalar + Vigilância em Saúde.",
          "Conselho de Saúde (Lei 8.142/90): Caráter PERMANENTE e DELIBERATIVO (suas decisões são homologadas pelo chefe do poder legalmente constituído). Representação dos USUÁRIOS é PARITÁRIA (50%) em relação ao conjunto dos demais segmentos (25% trabalhadores + 25% gestores/prestadores).",
        ],
      },
    ],
    mindMap: {
      id: "sus-root",
      label: "Legislação do SUS & Saúde",
      badge: "3.473 questões",
      tone: "emerald",
      children: [
        {
          id: "sus-cf",
          label: "CF/88 (Arts. 196–200)",
          tone: "blue",
          practiceKeyword: "art. 198",
          children: [
            { id: "sus-c1", label: "Acesso universal e igualitário • Relevância pública das ações de saúde" },
            { id: "sus-c2", label: "Vedada participação direta/indireta de empresas/capitais estrangeiros na assistência, SALVO casos previstos em lei (Lei 13.097/15 ampliou exceções!)" },
          ],
        },
        {
          id: "sus-8080",
          label: "Leis 8.080/90 & 8.142/90",
          tone: "emerald",
          practiceKeyword: "conferência de saúde",
          children: [
            { id: "sus-l1", label: "Universalidade + Integralidade + Equidade + Descentralização com direção única em cada esfera" },
            { id: "sus-l2", label: "Conferência (4 em 4 anos, diretrizes) vs. Conselho (permanente, deliberativo, 50% usuários)" },
          ],
        },
        {
          id: "sus-7508",
          label: "Decreto 7.508/11 & Epidemiologia",
          tone: "amber",
          practiceKeyword: "prevalência",
          children: [
            { id: "sus-d1", label: "4 Portas de Entrada: Primária, Urgência/Emergência, Psicossocial, Especiais Acesso Aberto" },
            { id: "sus-d2", label: "Incidência (casos novos / risco) vs. Prevalência (fotografia total = incidência × duração)" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "sus-lei8142-art1",
        discipline: "Legislação do SUS e Saúde Pública",
        diploma: "Lei nº 8.142/1990",
        articleRef: "Art. 1º, §§ 1º, 2º e 4º",
        title: "Conferência de Saúde e Conselho de Saúde (Controle Social no SUS)",
        rawText:
          "§ 1º A Conferência de Saúde reunir-se-á ==a cada quatro anos== com a representação dos vários segmentos sociais, para avaliar a situação de saúde e propor as diretrizes para a formulação da política de saúde...\n§ 2º O Conselho de Saúde, em caráter ==permanente e deliberativo==, órgão colegiado composto por representantes do governo, prestadores de serviço, profissionais de saúde e usuários, atua na formulação de estratégias e no controle da execução da política de saúde...\n§ 4º A representação dos ==usuários nos Conselhos de Saúde e Conferências será paritária== em relação ao conjunto dos demais segmentos.",
        examTrapNote:
          "A pegadinha nº 1 da FGV é dizer que o Conselho de Saúde tem caráter 'apenas consultivo': ERRADO, ele é PERMANENTE e DELIBERATIVO!",
        incidenceCount: 310,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/leis/l8142.htm",
        practiceKeyword: "permanente e deliberativo",
      },
    ],
    openSources: [
      {
        id: "os-sus-bvs",
        title: "Biblioteca Virtual em Saúde (BVS) — Ministério da Saúde",
        provider: "Ministério da Saúde / BIREME-OPAS",
        kind: "apostila_aberta",
        license: "Domínio Público / Acesso Aberto",
        url: "https://bvsms.saude.gov.br/",
        description: "Manuais oficiais gratuitos do Ministério da Saúde: PNAB, Cadernos de Atenção Básica, Guia de Vigilância em Saúde e legislação SUS.",
      },
      {
        id: "os-sus-ares",
        title: "Acervo de Recursos Educacionais em Saúde (ARES — UNA-SUS / FIOCRUZ)",
        provider: "UNA-SUS / FIOCRUZ",
        kind: "curso_gratuito",
        license: "Creative Commons / REA",
        url: "https://ares.unasus.gov.br/",
        description: "Maior repositório digital aberto de materiais didáticos, fluxogramas clínicos e apostilas do SUS no Brasil.",
      },
    ],
    pdfChecklist: [
      "Decorar as 4 Portas de Entrada e os 5 serviços mínimos da Região de Saúde no Decreto 7.508/2011.",
      "Revisar Lei 8.142/90: requisitos para transferência fundo a fundo aos Municípios/Estados (Fundo de Saúde, Conselho, Plano, Relatórios, Contrapartida e PCCS).",
      "Diferenciar Vigilância Epidemiológica, Sanitária (inclui bens, produtos e serviços!) e Saúde do Trabalhador no Art. 6º da Lei 8.080/90.",
    ],
  },
  {
    slug: disciplineToSlug("Administração Geral e Pública"),
    discipline: "Administração Geral e Pública",
    module: "Conhecimentos Específicos",
    cluster: "gestao_contabeis",
    questionsCount: 1508,
    tier: "lote_1_aprofundado",
    overview:
      "Processo Organizacional (PODC), Planejamento Estratégico (SWOT, BSC, OKR, Matriz GUT, 5W2H), Gestão por Processos (BPM), Gestão de Projetos (PMBOK 6/7), Gestão de Pessoas/Liderança e Evolução da Administração Pública no Brasil (Patrimonialista, Burocrática, Gerencial/PDRAE e Governança Pública).",
    fgvAngle:
      "A FGV cobra estudos de caso gerenciais onde você precisa classificar elementos na Matriz SWOT, distinguir Eficiência/Eficácia/Efetividade ou identificar as 4 perspectivas do Balanced Scorecard (BSC).",
    essentialTopics: [
      {
        title: "Planejamento Estratégico, BSC e Ferramentas da Qualidade",
        weightLabel: "28% da prova",
        summary: "Níveis Estratégico/Tático/Operacional, Matriz SWOT (Forças/Fraquezas = internas; Oportunidades/Ameaças = externas), 4 perspectivas do BSC e Ciclo PDCA.",
        keyword: "planejamento estratégico",
      },
      {
        title: "Modelos de Administração Pública e Governança (Decreto 9.203/17)",
        weightLabel: "25% da prova",
        summary: "Patrimonialismo → Burocracia Weberiana (1936 DASP, foco nos meios/controles a priori) → Nova Gestão Pública Gerencial (1995 PDRAE, foco nos resultados/cidadão-cliente).",
        keyword: "burocrática",
      },
      {
        title: "Gestão de Pessoas, Motivação e Liderança",
        weightLabel: "20% da prova",
        summary: "Maslow, Dois Fatores de Herzberg (Higiênicos evitam insatisfação vs. Motivacionais geram satisfação!), Vroom, Avaliação 360º e Liderança Situacional.",
        keyword: "motivação",
      },
      {
        title: "Gestão por Processos (BPM) e Gestão de Projetos",
        weightLabel: "15% da prova",
        summary: "Processos Primários (finalísticos), de Suporte (apoio) e Gerenciais; notação BPMN (eventos, atividades, gateways).",
        keyword: "processos",
      },
      {
        title: "Estrutura Organizacional (Linear, Funcional, Matricial)",
        weightLabel: "12% da prova",
        summary: "Departamentalização funcional vs. por projetos/matricial (dupla subordinação quebra a unidade de comando clássica, mas dá flexibilidade!).",
        keyword: "matricial",
      },
    ],
    summarySections: [
      {
        heading: "1. Os 3 'E' + Balanced Scorecard (Kaplan & Norton)",
        bullets: [
          "Eficiência = Fazer certo / uso racional dos recursos (meios/custos). Eficácia = Atingir a meta/objetivo proposto (entrega). Efetividade = Impacto real e transformação duradoura na sociedade/público-alvo.",
          "As 4 Perspectivas Clássicas do BSC (de baixo para cima na relação de causa e efeito): 1) Aprendizado e Crescimento → 2) Processos Internos → 3) Clientes (ou Sociedade no setor público) → 4) Financeira (ou Orçamentária).",
          "Teoria dos Dois Fatores de Herzberg: Salário, ambiente físico e benefícios são fatores HIGIÊNICOS (extrínsecos — apenas evitam a insatisfação, não motivam de forma sustentável!); Reconhecimento, responsabilidade e conteúdo do cargo são MOTIVACIONAIS (intrínsecos).",
        ],
      },
    ],
    mindMap: {
      id: "adm-root",
      label: "Administração Geral & Pública",
      badge: "1.508 questões",
      tone: "blue",
      children: [
        {
          id: "adm-podc",
          label: "Estratégia, SWOT & BSC",
          tone: "blue",
          practiceKeyword: "SWOT",
          children: [
            { id: "adm-p1", label: "SWOT: Ambiente Interno (controlável: Forças e Fraquezas) vs. Externo (incontrolável: Oportunidades e Ameaças)" },
            { id: "adm-p2", label: "BSC: Financeira • Clientes • Processos Internos • Aprendizado e Crescimento" },
          ],
        },
        {
          id: "adm-pub",
          label: "Administração Pública & Governança",
          tone: "emerald",
          practiceKeyword: "governança",
          children: [
            { id: "adm-pu1", label: "PDRAE 1995 (Bresser-Pereira): Núcleo Estratégico, Atividades Exclusivas, Serviços Não Exclusivos (OS/Publicização), Produção p/ Mercado" },
            { id: "adm-pu2", label: "Governança (direcionar/avaliar/monitorar + accountability) ≠ Gestão (executar/operar recursos)" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "gov-dec9203",
        discipline: "Administração Geral e Pública",
        diploma: "Decreto nº 9.203/2017 & Referencial Básico de Governança do TCU",
        articleRef: "Arts. 2º a 5º — Conceito, Princípios e Mecanismos de Governança",
        title: "Governança Pública: Liderança, Estratégia e Controle",
        rawText:
          "Art. 2º, I - ==governança pública==: conjunto de mecanismos de ==liderança, estratégia e controle== postos em prática para ==avaliar, direcionar e monitorar== a gestão, com vistas à condução de políticas públicas e à prestação de serviços de interesse da sociedade.\nArt. 3º São princípios da governança pública: capacidade de resposta, integridade, confiabilidade, melhoria regulatória, ==prestação de contas e responsabilidade (accountability)== e transparência.",
        examTrapNote:
          "Decorar os 3 mecanismos de Governança do TCU/Decreto 9.203: Liderança, Estratégia e Controle (LEC) e os 3 verbos da governança: Avaliar, Direcionar e Monitorar (ADM)!",
        incidenceCount: 168,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9203.htm",
        practiceKeyword: "accountability",
      },
    ],
    openSources: [
      {
        id: "os-adm-tcu",
        title: "Referencial Básico de Governança Organizacional (TCU — PDF Oficial)",
        provider: "Tribunal de Contas da União (TCU)",
        kind: "manual_tecnico",
        license: "Domínio Público Oficial",
        url: "https://portal.tcu.gov.br/governanca/governancapublica/organizacional/levantamento-de-governanca/",
        description: "Referência oficial direta das bancas para Governança Pública, Gestão de Riscos e Controles Internos.",
      },
      {
        id: "os-adm-evg",
        title: "Catálogo de Cursos Abertos de Gestão Estratégica, BPM e Projetos",
        provider: "Escola Virtual de Governo (EV.G / ENAP)",
        kind: "curso_gratuito",
        license: "Acesso Aberto Governamental",
        url: "https://www.escolavirtual.gov.br/",
        description: "Apostilas e cursos gratuitos com certificação oficial da ENAP sobre BSC, OKR, BPMN e Gestão Pública.",
      },
    ],
    pdfChecklist: [
      "Dominar a diferença entre Eficiência (meios), Eficácia (resultados/metas) e Efetividade (impacto social).",
      "Em Herzberg: lembrar que aumento salarial isolado é fator HIGIÊNICO, não motivacional!",
      "Revisar as 4 setores do Estado no Plano Diretor da Reforma do Aparelho do Estado (1995): OS = Publicização (serviços não exclusivos).",
    ],
  },
  {
    slug: disciplineToSlug("Administração Financeira e Orçamentária (AFO)"),
    discipline: "Administração Financeira e Orçamentária (AFO)",
    module: "Conhecimentos Específicos",
    cluster: "gestao_contabeis",
    questionsCount: 713,
    tier: "lote_1_aprofundado",
    overview:
      "Ciclo e Instrumentos de Planejamento (PPA, LDO e LOA na CF/88), Princípios Orçamentários, Créditos Adicionais (Suplementares, Especiais e Extraordinários), Receita Pública (etapas e classificações), Despesa Pública (Empenho, Liquidação, Pagamento, DEA, Restos a Pagar e Suprimento de Fundos) e Lei de Responsabilidade Fiscal (LC 101/2000).",
    fgvAngle:
      "A FGV cobra intensamente casos práticos do MCASP e da Lei 4.320/64: classificação de receita orçamentária vs. extraorçamentária (cauções/ARO), fontes de abertura de créditos adicionais e limites de despesa com pessoal na LRF.",
    essentialTopics: [
      {
        title: "PPA, LDO e LOA (Arts. 165 a 169 da CF/88) e Princípios",
        weightLabel: "25% da prova",
        summary: "PPA (DOM: Diretrizes, Objetivos e Metas regionalizadas), LDO (metas/prioridades, equilíbrio, alterações tributárias), LOA (orçamento fiscal, seguridade e investimento das estatais). Princípios da Exclusividade, Não Afetação e Anualidade.",
        keyword: "lei orçamentária",
      },
      {
        title: "Créditos Adicionais (Arts. 40 a 46 da Lei 4.320/64)",
        weightLabel: "22% da prova",
        summary: "Suplementar (reforço de dotação existente), Especial (despesa sem dotação específica) e Extraordinário (imprevisível e urgente — MP/Decreto, independe de indicação de fonte!).",
        keyword: "créditos adicionais",
      },
      {
        title: "Receita e Despesa Pública: Estágios, Restos a Pagar e DEA",
        weightLabel: "28% da prova",
        summary: "Regime Contábil Misto (Art. 35 Lei 4.320: caixa para receita, competência/empenho para despesa); Restos a Pagar Processados vs. Não Processados.",
        keyword: "restos a pagar",
      },
      {
        title: "Lei de Responsabilidade Fiscal (LC 101/2000)",
        weightLabel: "25% da prova",
        summary: "Receita Corrente Líquida (RCL), Limites de Pessoal (União 50%, Estados 60%, Municípios 60%), Limite Prudencial (95%), Renúncia de Receita (Art. 14) e Regra de Ouro.",
        keyword: "responsabilidade fiscal",
      },
    ],
    summarySections: [
      {
        heading: "1. Receita Orçamentária vs. Ingressos Extraorçamentários",
        bullets: [
          "Ingressos Extraorçamentários (NÃO pertencem ao Estado, são meramente transitórios/passivos financeiros e sua devolução independe de autorização na LOA): Cauções em dinheiro, fianças, depósitos de terceiros, retenções em folha (INSS/IRRF a repassar) e Operação de Crédito por Antecipação de Receita Orçamentária (ARO)!",
          "Fontes para Créditos Suplementares e Especiais (Art. 43, §1º da Lei 4.320/64): 1) Superávit financeiro apurado em balanço patrimonial do exercício anterior (Ativo Financeiro − Passivo Financeiro); 2) Excesso de arrecadação; 3) Anulação parcial ou total de dotações; 4) Operações de crédito autorizadas.",
        ],
        highlightBox: {
          title: "Exceções ao Princípio da Exclusividade (Art. 165, §8º CF)",
          content:
            "A LOA não conterá dispositivo estranho à previsão da receita e à fixação da despesa, RESSALVADA: 1) autorização para abertura de créditos SUPLEMENTARES (cuidado: não inclui especiais!) e 2) contratação de operações de crédito, ainda que por ARO!",
          tone: "amber",
        },
      },
    ],
    mindMap: {
      id: "afo-root",
      label: "AFO, Lei 4.320 & LRF",
      badge: "713 questões",
      tone: "amber",
      children: [
        {
          id: "afo-ciclo",
          label: "Instrumentos & Créditos",
          tone: "blue",
          practiceKeyword: "suplementares",
          children: [
            { id: "afo-c1", label: "PPA (4 anos, entra no 2º ano do mandato e vai até o 1º do seguinte) • LDO • LOA" },
            { id: "afo-c2", label: "Especiais e Extraordinários abertos nos ÚLTIMOS 4 MESES do exercício podem ser reabertos no seguinte pelos seus saldos!" },
          ],
        },
        {
          id: "afo-exec",
          label: "Receita, Despesa & LRF",
          tone: "emerald",
          practiceKeyword: "empenho",
          children: [
            { id: "afo-e1", label: "Despesa: Fixação → Empenho (Ordinário, Estimativo, Global) → Liquidação → Pagamento" },
            { id: "afo-e2", label: "LRF Pessoal: União 50% RCL • Estados 60% (Exec 49%, Leg+TC 3%, Jud 6%, MP 2%) • Municípios 60% (Exec 54%, Leg 6%)" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "afo-lei4320-art35",
        discipline: "Administração Financeira e Orçamentária (AFO)",
        diploma: "Lei nº 4.320/1964",
        articleRef: "Arts. 35 e 36",
        title: "Regime Orçamentário Misto e Conceito de Restos a Pagar",
        rawText:
          "Art. 35. Pertencem ao exercício financeiro: I - as receitas ==nele arrecadadas==; II - as despesas ==nele legalmente empenhadas==.\nArt. 36. Consideram-se ==Restos a Pagar== as despesas empenhadas mas não pagas até o dia 31 de dezembro distinguindo-se as ==processadas das não processadas==.",
        examTrapNote:
          "Sob a ótica ORÇAMENTÁRIA (Lei 4.320), o regime é misto (caixa na receita, empenho na despesa). Já sob a ótica PATRIMONIAL (MCASP/Contabilidade Pública), vale o regime de COMPETÊNCIA integral tanto para VPA quanto para VPD!",
        incidenceCount: 192,
        officialUrl: "https://www.planalto.gov.br/ccivil_03/leis/l4320.htm",
        practiceKeyword: "exercício financeiro",
      },
    ],
    openSources: [
      {
        id: "os-afo-mcasp",
        title: "Manual de Contabilidade Aplicada ao Setor Público (MCASP Oficial)",
        provider: "Secretaria do Tesouro Nacional (STN)",
        kind: "manual_tecnico",
        license: "Domínio Público Oficial",
        url: "https://www.tesourotransparente.gov.br/publicacoes/manual-de-contabilidade-aplicada-ao-setor-publico-mcasp/",
        description: "Bíblia oficial gratuita da STN sobre procedimentos orçamentários, Restos a Pagar, DEA e demonstrações públicas.",
      },
      {
        id: "os-afo-mto",
        title: "Manual Técnico de Orçamento (MTO Oficial — SOF)",
        provider: "Secretaria de Orçamento Federal — Ministério do Planejamento",
        kind: "manual_tecnico",
        license: "Domínio Público Oficial",
        url: "https://www1.siop.planejamento.gov.br/mto/",
        description: "Referência oficial gratuita da classificação funcional-programática, esfera, GND e natureza da receita/despesa.",
      },
    ],
    pdfChecklist: [
      "Conferir os 3 tipos de Empenho: Ordinário (valor exato, pagamento único), Estimativo (base variável: luz, água, diárias) e Global (valor certo, pagamento parcelado: aluguel, obras por etapas).",
      "Memorizar cálculo do Superávit Financeiro = Ativo Financeiro − Passivo Financeiro (não confundir com Superávit Orçamentário!).",
      "Revisar vedações do Limite Prudencial (95% do limite máximo de pessoal no Art. 22, parágrafo único da LRF).",
    ],
  },
  {
    slug: disciplineToSlug("Contabilidade Geral"),
    discipline: "Contabilidade Geral",
    module: "Conhecimentos Específicos",
    cluster: "gestao_contabeis",
    questionsCount: 1269,
    tier: "lote_1_aprofundado",
    overview:
      "Estrutura Conceitual (CPC 00 R2), Patrimônio e Fatos Contábeis, Escrituração/Partidas Dobradas, Balanço Patrimonial (Lei 6.404/76), Demonstração do Resultado do Exercício (DRE), DFC (CPC 03), Estoques (CPC 16), Ativo Imobilizado/Depreciação (CPC 27), Intangível (CPC 04) e Provisões vs. Passivos Contingentes (CPC 25).",
    fgvAngle:
      "A FGV é extremamente técnica em Contabilidade: exige conhecimento literal dos Pronunciamentos do CPC (especialmente CPC 00, CPC 16, CPC 25 e CPC 27) combinado com cálculos rápidos de CMV, Depreciação, Ajuste a Valor Presente e DFC.",
    essentialTopics: [
      {
        title: "Estrutura Conceitual (CPC 00 R2): Características Qualitativas",
        weightLabel: "20% da prova",
        summary: "Fundamentais: Relevância e Representação Fidedigna (completa, neutra e isenta de erros — prudência voltou apoiando a neutralidade!). De Melhoria: Comparabilidade, Verificabilidade, Tempestividade e Compreensibilidade.",
        keyword: "representação fidedigna",
      },
      {
        title: "Balanço Patrimonial, Contas Retificadoras e Lei 6.404/76",
        weightLabel: "24% da prova",
        summary: "Ativo Circulante/Não Circulante (RLP, Investimentos, Imobilizado, Intangível — não existe mais Ativo Diferido!), Passivo e Patrimônio Líquido (Ações em Tesouraria e Prejuízos Acumulados retificam o PL!).",
        keyword: "patrimônio líquido",
      },
      {
        title: "Operações com Mercadorias, Estoques (CPC 16) e DRE",
        weightLabel: "22% da prova",
        summary: "Mensuração pelo MENOR valor entre o Custo e o Valor Realizável Líquido; PEPS vs. Média Ponderada (UEPS é vedado pelo CPC 16 e pelo Fisco!); cálculo da Receita Líquida e Lucro Bruto.",
        keyword: "estoques",
      },
      {
        title: "Imobilizado (CPC 27), Intangível (CPC 04) e Impairment (CPC 01)",
        weightLabel: "18% da prova",
        summary: "Início da depreciação (quando disponível para uso!), Valor Depreciável = Custo − Valor Residual; pesquisa = despesa no resultado vs. desenvolvimento = pode ativar no Intangível.",
        keyword: "depreciação",
      },
      {
        title: "Provisões e Contingências (CPC 25) & Fluxos de Caixa (CPC 03)",
        weightLabel: "16% da prova",
        summary: "Saída Provável = Contabiliza Provisão + Divulga; Possível = Apenas divulga em Nota Explicativa; Remota = Nem contabiliza nem divulga.",
        keyword: "provisão",
      },
    ],
    summarySections: [
      {
        heading: "1. Regras de Ouro dos CPCs Mais Cobrados pela FGV",
        bullets: [
          "CPC 16 (Estoques): Fretes sobre COMPRAS pagos pelo comprador entram no CUSTO do estoque; fretes sobre VENDAS pagos pelo vendedor são DESPESA operacional na DRE! IPI recuperável e ICMS recuperável NÃO entram no custo do estoque.",
          "CPC 27 (Imobilizado): A depreciação começa quando o ativo está DISPONÍVEL PARA USO (no local e condição necessários), mesmo que ainda esteja ocioso, e NÃO cessa quando o ativo fica temporariamente parado!",
          "CPC 25 (Provisões vs. Ativos Contingentes): Passivo provável e mensurável = PROVISÃO no Balanço; já Ativo Contingente provável NÃO é reconhecido no Balanço (só quando for PRATICAMENTE CERTO, deixando de ser contingente!).",
        ],
      },
    ],
    mindMap: {
      id: "cont-root",
      label: "Contabilidade Geral & CPCs",
      badge: "1.269 questões",
      tone: "emerald",
      children: [
        {
          id: "cont-cpc00",
          label: "CPC 00 & Lei 6.404/76",
          tone: "blue",
          practiceKeyword: "CPC 00",
          children: [
            { id: "cont-c1", label: "Fundamentais (Relevância + Representação Fidedigna) vs. Melhoria (CVTC: Comparabilidade, Verificabilidade, Tempestividade, Compreensibilidade)" },
            { id: "cont-c2", label: "PL: Capital Social, Reservas de Capital, Ajustes de Avaliação Patrimonial, Reservas de Lucros, (-) Ações em Tesouraria, (-) Prejuízos Acumulados" },
          ],
        },
        {
          id: "cont-mens",
          label: "Estoques, Imobilizado & Provisões",
          tone: "amber",
          practiceKeyword: "valor realizável",
          children: [
            { id: "cont-m1", label: "Estoques (CPC 16): Menor entre Custo e Valor Realizável Líquido" },
            { id: "cont-m2", label: "CPC 01 (Impairment): Valor Recuperável = MAIOR valor entre Valor Justo Líquido de Despesa de Venda e Valor em Uso!" },
          ],
        },
      ],
    },
    highlightedLaws: [
      {
        id: "cpc25-provisoes",
        discipline: "Contabilidade Geral",
        diploma: "Pronunciamento Técnico CPC 25 (NBC TG 25)",
        articleRef: "Itens 14, 27 e 31–35",
        title: "Reconhecimento de Provisões, Passivos Contingentes e Ativos Contingentes",
        rawText:
          "Uma ==provisão== deve ser reconhecida quando: (a) a entidade tem uma obrigação presente (legal ou não formalizada) como resultado de evento passado; (b) ==seja provável== que será necessária uma saída de recursos que incorporam benefícios econômicos para liquidar a obrigação; e (c) possa ser feita uma estimativa confiável do valor.\nA entidade ==não deve reconhecer um passivo contingente== (obrigação possível ou saída não provável), devendo divulgá-lo em notas explicativas, a menos que seja ==remota== a possibilidade de saída.",
        examTrapNote:
          "Cuidado: 'Provisão para Créditos de Liquidação Duvidosa (PCLD)' e 'Provisão para Depreciação' NÃO são provisões do CPC 25 (passivos), mas sim contas retificadoras do Ativo!",
        incidenceCount: 230,
        officialUrl: "https://www.cpc.org.br/CPC/Documentos-Emitidos/Pronunciamentos",
        practiceKeyword: "passivo contingente",
      },
    ],
    openSources: [
      {
        id: "os-cont-cpc",
        title: "Pronunciamentos Técnicos Oficiais Completos do CPC (CPC 00 a CPC 50)",
        provider: "Comitê de Pronunciamentos Contábeis (CPC)",
        kind: "lei_oficial",
        license: "Acesso Público Oficial",
        url: "https://www.cpc.org.br/CPC/Documentos-Emitidos/Pronunciamentos",
        description: "Todos os Pronunciamentos Contábeis oficiais em PDF gratuito, de onde a FGV retira literalmente os enunciados.",
      },
      {
        id: "os-cont-cfc",
        title: "Normas Brasileiras de Contabilidade (NBC TG e NBC TSP) — CFC",
        provider: "Conselho Federal de Contabilidade (CFC)",
        kind: "lei_oficial",
        license: "Domínio Público Oficial",
        url: "https://cfc.org.br/tecnica/normas-brasileiras-de-contabilidade/",
        description: "Acervo completo atualizado das normas técnicas e profissionais de contabilidade no Brasil.",
      },
    ],
    pdfChecklist: [
      "Decorar: Estoque = MENOR entre Custo e VRL (CPC 16) vs. Valor Recuperável no Teste de Impairment = MAIOR entre Valor Justo Líquido e Valor em Uso (CPC 01).",
      "Na DFC (CPC 03): Juros e dividendos PAGOS ou RECEBIDOS podem ser classificados em Operacional (encorajado) ou Financiamento/Investimento conforme política consistente.",
      "Revisar fórmulas da DRE: Receita Bruta − Deduções (devoluções, abatimentos, descontos incondicionais, tributos s/ vendas) = Receita Líquida − CMV = Lucro Bruto.",
    ],
  },
];
