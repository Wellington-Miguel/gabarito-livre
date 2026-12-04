import type { BancaReferenceItem } from "@/types/materials";

export const FGV_BANCA_REFERENCES: BancaReferenceItem[] = [
  // =========================================================================
  // 1. PADRÃO DE ELABORAÇÃO & ENGENHARIA DA BANCA FGV
  // =========================================================================
  {
    id: "fgv-ref-padrao-portugues",
    banca: "fgv",
    category: "padrao_elaboracao",
    discipline: "Língua Portuguesa",
    title: "O Método 'FGVês': Lógica Textual, Ambiguidade e Reescritura Semântica",
    authorsOrSource: "Comissão Permanente de Linguagens — FGV Conhecimento",
    whyItMatters:
      "Português representa quase 50% do volume histórico da FGV (28.552 questões) e é a principal matéria de corte em todas as carreiras.",
    keyTakeaways: [
      "A banca utiliza microtextos filosóficos, provérbios, máximas literárias (Machado de Assis, Millôr Fernandes, Carlos Drummond) e textos jornalísticos curtos.",
      "Raramente pergunta o nome da oração subordinada de forma direta: pede uma frase equivalente ou pergunta qual alteração mantém o sentido original.",
      "Adjetivos antepostos vs. pospostos ao substantivo são cobrados quase em toda prova como mudança de sentido (valor subjetivo vs. objetivo).",
      "Em tipologia textual, diferencia rigorosamente 'texto descritivo' (fotografia estática/características simultâneas) de 'texto narrativo' (mudança de estado no tempo).",
    ],
    practiceKeyword: "reescritura",
  },
  {
    id: "fgv-ref-padrao-casos",
    banca: "fgv",
    category: "padrao_elaboracao",
    discipline: "Direito Penal e Criminologia",
    title: "Enunciados Hipotéticos ('João, Maria e Caio') e Jurisprudência Contra Legem",
    authorsOrSource: "Padrão OAB / Magistratura / Carreiras Policiais FGV",
    whyItMatters:
      "Diferente de bancas literais, a FGV transforma súmulas e informativos recentes do STJ/STF em histórias concretas do cotidiano policial e administrativo.",
    keyTakeaways: [
      "Quando o enunciado narra detalhes fáticos aparentemente irrelevantes (ex.: 'município que NÃO é sede de comarca', 'reparou o dano antes do recebimento da denúncia'), cada detalhe ativa uma exceção legal específica.",
      "Se houver divergência entre a letra fria antiga do CPP/CP e entendimento pacificado das duas Turmas Criminais do STJ (5ª e 6ª Turmas) ou Plenário do STF, a FGV cobra a posição dos Tribunais Superiores.",
      "Nas alternativas jurídicas, 3 costumam errar o instituto principal e as 2 finais diferem apenas na consequência jurídica (ex.: isenção de pena vs. exclusão da ilicitude).",
    ],
    practiceKeyword: "jurisprudência",
  },
  {
    id: "fgv-ref-padrao-exatas",
    banca: "fgv",
    category: "padrao_elaboracao",
    discipline: "Raciocínio Lógico-Matemático",
    title: "Modelagem de Cenários Reais em RLM, Estatística e Planilhas",
    authorsOrSource: "Núcleo Quantitativo — FGV (EPGE / EMAp)",
    whyItMatters:
      "A tradição matemática da FGV privilegia raciocínio dedutivo, interpretação de enunciados e armadilhas de contagem sobre aplicação mecânica de fórmulas.",
    keyTakeaways: [
      "Lógica proposicional aparece disfarçada em promessas políticas, regras de edital ou interrogatórios contraditórios de suspeitos.",
      "Princípio da Casa dos Pombos aparece sem citar o nome técnico ('qual o número mínimo de meias/cartas/processos que devem ser retirados às cegas para garantir...').",
      "Em Informática/Excel, a FGV exige simulação mental da fórmula célula a célula, testando referências mistas ($), CONT.VALORES e PROCV.",
    ],
    practiceKeyword: "pelo menos",
  },

  // =========================================================================
  // 2. BIBLIOGRAFIA & REFERÊNCIAS CLÁSSICAS ALINHADAS À FGV
  // =========================================================================
  {
    id: "fgv-ref-bib-portugues",
    banca: "fgv",
    category: "bibliografia_referencia",
    discipline: "Língua Portuguesa",
    title: "Base Teórica do Português FGV: Fiorin & Savioli, Bechara, Garcia e MRPR",
    authorsOrSource:
      "José Luiz Fiorin & Francisco Platão Savioli (Lições de Texto / Para Entender o Texto) • Othon M. Garcia (Comunicação em Prosa Moderna) • Evanildo Bechara",
    whyItMatters:
      "A abordagem da FGV sobre pressupostos, subentendidos, tipologia textual, argumentação e coesão reflete diretamente a linguística textual clássica brasileira.",
    keyTakeaways: [
      "Fiorin & Savioli fundamentam toda a distinção da FGV entre pressupostos (marcados linguisticamente no texto) e subentendidos (inferências contextuais do leitor).",
      "Othon Moacyr Garcia ('Comunicação em Prosa Moderna', publicado pela própria Editora FGV!) é a matriz histórica das questões de clareza, concisão, paralelismo sintático/semântico e ambiguidade.",
      "Para Redação Oficial e padronização administrativa, a referência absoluta é a 3ª Edição do Manual de Redação da Presidência da República (gratuita).",
    ],
    externalUrl:
      "https://www4.planalto.gov.br/centrodeestudos/assuntos/manual-de-redacao-da-presidencia-da-republica/manual-de-redacao.pdf",
    practiceKeyword: "ambiguidade",
  },
  {
    id: "fgv-ref-bib-publico",
    banca: "fgv",
    category: "bibliografia_referencia",
    discipline: "Direito Constitucional",
    title: "Doutrina e Fontes de Direito Público: Mendes & Branco, Carvalho Filho e Di Pietro",
    authorsOrSource:
      "Gilmar Mendes & Paulo Gonet Branco • Luís Roberto Barroso • José dos Santos Carvalho Filho • Maria Sylvia Zanella Di Pietro",
    whyItMatters:
      "Em Constitucional e Administrativo, a FGV alinha-se à doutrina clássica citada nos votos do STF e STJ, sem adotar teses isoladas sem respaldo jurisprudencial.",
    keyTakeaways: [
      "Em Direitos Fundamentais e Controle de Constitucionalidade, a estrutura conceitual segue Gilmar Mendes/Gonet Branco e a coletânea aberta 'A Constituição e o Supremo' (STF).",
      "Em Atos Administrativos, Poder de Polícia e Serviços Públicos, Carvalho Filho e Di Pietro sustentam a nomenclatura cobrada nas alternativas da FGV.",
      "Em Governança e Controle Externo, o Referencial Básico de Governança do TCU é cobrado literalmente.",
    ],
    externalUrl: "https://portal.stf.jus.br/constituicao-supremo/",
    practiceKeyword: "controle de constitucionalidade",
  },
  {
    id: "fgv-ref-bib-penal",
    banca: "fgv",
    category: "bibliografia_referencia",
    discipline: "Direito Processual Penal",
    title: "Ciências Criminais na FGV: Bitencourt, Greco, Badaró, Renato Brasileiro e Informativos",
    authorsOrSource:
      "Cezar Roberto Bitencourt • Rogério Greco • Gustavo Badaró • Aury Lopes Jr. • Jurisprudência em Teses STJ",
    whyItMatters:
      "Nas carreiras policiais, jurídicas e de tribunais, a FGV equilibra a dogmática penal garantista com os precedentes vinculantes das Cortes Superiores.",
    keyTakeaways: [
      "Na Teoria do Crime (tipicidade conglobante, imputação objetiva, domínio do fato vs. teoria monista), Bitencourt e Greco explicam 95% das distinções conceituais.",
      "Em Processo Penal (sistema acusatório, cadeia de custódia, standard probatório e nulidades do reconhecimento pessoal), a banca segue de perto os precedentes da 5ª e 6ª Turmas do STJ.",
      "Em Criminologia, a matriz clássica cobrada segue Shecaira e Molina & Gomes (escolas, modelos de reação ao delito e prevenção primária/secundária/terciária).",
    ],
    externalUrl: "https://scon.stj.jus.br/SCON/jt/",
    practiceKeyword: "reconhecimento",
  },
  {
    id: "fgv-ref-bib-contabil-afo",
    banca: "fgv",
    category: "bibliografia_referencia",
    discipline: "Contabilidade Geral",
    title: "Pronunciamentos CPC, MCASP/STN e Manual Técnico de Orçamento (MTO)",
    authorsOrSource:
      "Comitê de Pronunciamentos Contábeis (CPC/CFC) • Secretaria do Tesouro Nacional (MCASP) • Giacomoni (Orçamento Público)",
    whyItMatters:
      "Em provas fiscais, controle, tribunais e policiais federais/perícia, a FGV copia trechos diretos das normas técnicas oficiais brasileiras.",
    keyTakeaways: [
      "Para Contabilidade Geral/Societária: leitura direta dos itens de alcance, reconhecimento e mensuração dos CPCs 00, 01, 03, 04, 16, 25 e 27.",
      "Para AFO e Contabilidade Pública: MCASP (Partes I — PCO e Parte II — PCASP) e MTO da Secretaria de Orçamento Federal (ambos 100% abertos e gratuitos).",
    ],
    externalUrl: "https://www.cpc.org.br/CPC/Documentos-Emitidos/Pronunciamentos",
    practiceKeyword: "pronunciamento",
  },

  // =========================================================================
  // 3. JURISPRUDÊNCIA & TESES FAVORITAS DA FGV
  // =========================================================================
  {
    id: "fgv-ref-juris-domicilio",
    banca: "fgv",
    category: "jurisprudencia_favorita",
    discipline: "Direito Processual Penal",
    title: "Tema 280 STF & HC 598.051 STJ: Ingresso Domiciliar em Crime Permanente",
    authorsOrSource: "STF (RE 603.616 — Tema 280) e STJ (6ª Turma)",
    whyItMatters:
      "É o caso concreto policial mais recorrente nas provas da FGV entre 2021 e 2026.",
    keyTakeaways: [
      "Mesmo nos crimes permanentes (como tráfico de drogas ou posse irregular de arma), a entrada forçada em domicílio sem mandado judicial exige FUNDADAS RAZÕES devidamente justificadas pelas circunstâncias do caso.",
      "Denúncia anônima isolada, nervosismo do suspeito ao ver a viatura, fuga para dentro de casa ou fama de ponto de tráfico NÃO configuram, sozinhos, fundadas razões.",
      "O consentimento do morador para entrada policial deve ser livre de coação e comprovado pelo Estado (registro em áudio/vídeo sempre que possível).",
    ],
    externalUrl: "https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=280",
    practiceKeyword: "domicílio",
  },
  {
    id: "fgv-ref-juris-nepotismo-policia",
    banca: "fgv",
    category: "jurisprudencia_favorita",
    discipline: "Direito Administrativo",
    title: "Súmula Vinculante 13 (Nepotismo) & Tema 532 STF (Delegação do Poder de Polícia)",
    authorsOrSource: "Supremo Tribunal Federal — Plenário",
    whyItMatters:
      "Dois temas campeões absolutos em Direito Administrativo e Constitucional na FGV.",
    keyTakeaways: [
      "SV 13: Veda nomeação de cônjuge/companheiro/parente até o 3º grau para cargo em comissão, confiança ou função gratificada (inclusive nepotismo cruzado). Exceção do STF: cargos de natureza POLÍTica (Secretário Estadual/Municipal, Ministro), salvo comprovada inidoneidade técnica, fraude ou troca de favores!",
      "Tema 532 STF: É constitucional a delegação do poder de polícia (inclusive aplicação de MULTA de trânsito!) por meio de lei a pessoas jurídicas de direito privado integrantes da Administração Indireta de capital social majoritariamente público que prestem exclusivamente serviço público de atuação própria do Estado e em regime não concorrencial.",
    ],
    externalUrl: "https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1227",
    practiceKeyword: "nepotismo",
  },
  {
    id: "fgv-ref-juris-sumulas-penais",
    banca: "fgv",
    category: "jurisprudencia_favorita",
    discipline: "Direito Penal e Criminologia",
    title: "Pacote das 8 Súmulas do STJ Mais Cobradas pela FGV",
    authorsOrSource: "Superior Tribunal de Justiça — 3ª Seção",
    whyItMatters:
      "Atalho direto para acertar questões de Parte Especial e Execução Penal em segundos.",
    keyTakeaways: [
      "Súmula 582 STJ: Consuma-se o crime de roubo (e furto) com a inversão da posse do bem mediante emprego de violência ou grave ameaça, ainda que por breve tempo e em seguida à perseguição imediata (Teoria da Amotio/Apprehensio — prescinde de posse mansa e pacífica!).",
      "Súmula 567 STJ: Sistema de vigilância realizado por monitoramento eletrônico ou por existência de segurança no interior de estabelecimento comercial, por si só, NÃO torna impossível a configuração do crime de furto.",
      "Súmula 542 STJ: A ação penal relativa ao crime de lesão corporal resultante de violência doméstica contra a mulher é PÚBLICA INCONDICIONADA.",
      "Súmula 522 STJ: A conduta de atribuir-se falsa identidade perante autoridade policial é TÍPICA (Art. 307 CP), ainda que em situação de alegada autodefesa!",
      "Súmula 231 STJ: A incidência da circunstância atenuante NÃO pode conduzir à redução da pena abaixo do mínimo legal (na 2ª fase da dosimetria).",
    ],
    externalUrl: "https://scon.stj.jus.br/SCON/sumstj/",
    practiceKeyword: "súmula",
  },

  // =========================================================================
  // 4. PORTAIS E REPOSITÓRIOS ABERTOS QUE ALIMENTAM AS PROVAS
  // =========================================================================
  {
    id: "fgv-ref-open-acervo",
    banca: "fgv",
    category: "fontes_abertas_banca",
    discipline: "Conhecimentos Básicos / Gerais",
    title: "Portal FGV Conhecimento & Repositório Digital FGV (FGV SB / Bibliotecas)",
    authorsOrSource: "Fundação Getulio Vargas — Acesso Aberto",
    whyItMatters:
      "Fonte primária dos editais oficiais, cadernos de provas, comunicados de gabarito definitivo e publicações acadêmicas abertas da própria instituição.",
    keyTakeaways: [
      "Todos os editais recentes contêm a matriz exata de subtópicos usada pela banca para encomendar questões inéditas aos professores pareceristas.",
      "A Biblioteca Digital FGV disponibiliza livros e periódicos gratuitos (Revista de Administração Pública - RAP, Conjuntura Econômica) muito usados em Administração Pública, Economia e Atualidades.",
    ],
    externalUrl: "https://conhecimento.fgv.br/concursos",
    practiceKeyword: "administração pública",
  },
  {
    id: "fgv-ref-open-teses",
    banca: "fgv",
    category: "fontes_abertas_banca",
    discipline: "Noções de Direito",
    title: "Jurisprudência em Teses do STJ & Informativos Comentados STF",
    authorsOrSource: "STJ / STF — Dados Abertos Judiciários",
    whyItMatters:
      "Em vez de ler milhares de acórdãos inteiros, os cadernos gratuitos 'Jurisprudência em Teses' listam enunciados numerados idênticos às alternativas de múltipla escolha da FGV.",
    keyTakeaways: [
      "Foque nas edições sobre Direito Penal, Processo Penal, Direito Administrativo, Improbidade, Concurso Público, Licitações e Direito Constitucional.",
      "Compare sempre se a tese sofreu superação legislativa recente (ex.: Lei 14.230/21 na improbidade).",
    ],
    externalUrl: "https://scon.stj.jus.br/SCON/jt/",
    practiceKeyword: "jurisprudência",
  },
];
