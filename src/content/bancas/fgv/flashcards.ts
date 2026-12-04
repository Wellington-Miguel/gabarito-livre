import type { BancaFlashcard } from "@/types/banca";

export const FGV_CURATED_FLASHCARDS: BancaFlashcard[] = [
  // =========================================================================
  // 1. LÍNGUA PORTUGUESA (TERROR DA FGV)
  // =========================================================================
  {
    id: "fgv-pt-01",
    banca: "fgv",
    discipline: "Língua Portuguesa",
    subtopic: "Reescritura de Frases",
    kind: "pegadinha_fgv",
    careerTags: ["policial", "geral"],
    front:
      "Na FGV, quando o enunciado pede a reescritura que 'MANTÉM O SENTIDO ORIGINAL e a correção', qual é a armadilha nº 1 nas alternativas gramaticalmente perfeitas?",
    back:
      "A FGV coloca frases 100% corretas na gramática, mas que trocam sutilmente a relação lógica (ex.: trocam concessão 'embora' por causa 'já que', ou mudam a voz passiva alterando o foco/escopo de um advérbio como 'apenas'). Cheque SEMPRE o sentido antes de caçar erro de vírgula!",
    fgvAlert:
      "Atenção ao deslocamento da palavra 'APENAS' ou 'SÓ': mudar de posição quase sempre altera o sentido na FGV.",
    practiceKeyword: "reescritura",
  },
  {
    id: "fgv-pt-02",
    banca: "fgv",
    discipline: "Língua Portuguesa",
    subtopic: "Causa vs. Explicação",
    kind: "par_confuso",
    careerTags: ["policial", "geral"],
    front:
      "Como a FGV diferencia CAUSA de EXPLICAÇÃO em frases com 'porque / pois / já que'?",
    back:
      "• CAUSA = origem real/cronológica do fato (vem antes na realidade): 'A rua alagou porque choveu forte' (choveu → alagou).\n• EXPLICAÇÃO = justificativa de uma dedução ou ordem no imperativo: 'Choveu de madrugada, porque o chão está molhado' (o chão molhado não causou a chuva; apenas explica como deduzi!) ou 'Não saia, pois é perigoso'.",
    fgvAlert:
      "Verbo no IMPERATIVO antes do 'pois/porque' → 99% das vezes é EXPLICAÇÃO, nunca causa!",
    practiceKeyword: "explicação",
  },
  {
    id: "fgv-pt-03",
    banca: "fgv",
    discipline: "Língua Portuguesa",
    subtopic: "Ambiguidade Estrutural",
    kind: "pegadinha_fgv",
    careerTags: ["policial", "geral"],
    front:
      "Na frase policial típica da FGV: 'O investigador prendeu o suspeito em sua casa', qual é o vício cobrado e como a FGV exige eliminá-lo?",
    back:
      "Há AMBIGUIDADE no possessivo 'sua' (casa do investigador ou do suspeito?). A FGV considera incorreta a simples inversão para 'Em sua casa, o investigador...' (continua ambíguo!) e exige reestruturação explícita: 'na casa deste' (suspeito) ou 'na casa daquele' (investigador).",
    fgvAlert:
      "'Este' retoma o termo mais próximo; 'Aquele' retoma o mais distante.",
    practiceKeyword: "ambiguidade",
  },
  {
    id: "fgv-pt-04",
    banca: "fgv",
    discipline: "Língua Portuguesa",
    subtopic: "Tipologia Textual FGV",
    kind: "par_confuso",
    careerTags: ["policial", "geral"],
    front:
      "Na terminologia predileta da FGV, qual a diferença entre texto INJUNTIVO, NORMATIVO e DISSERTATIVO-ARGUMENTATIVO?",
    back:
      "• INJUNTIVO / INSTRUCIONAL: orienta, aconselha ou ensina passo a passo (manuais, receitas, cartilhas de prevenção).\n• NORMATIVO / PRESCRITIVO: impõe regra cogente/obrigatória (leis, editais, portarias policiais).\n• ARGUMENTATIVO: defende uma tese com juízo de valor para persuadir o leitor.",
    fgvAlert:
      "Modalizadores ('infelizmente', 'de forma brilhante', 'lamentavelmente') denunciam SUBJETIVIDADE / opinião do autor.",
    practiceKeyword: "injuntivo",
  },

  // =========================================================================
  // 2. DIREITO PENAL E CRIMINOLOGIA
  // =========================================================================
  {
    id: "fgv-pen-01",
    banca: "fgv",
    discipline: "Direito Penal e Criminologia",
    subtopic: "Crimes Funcionais Policiais",
    kind: "par_confuso",
    careerTags: ["policial"],
    front:
      "Policial exige R$ 5.000 de comerciante para não lavrar auto de infração/flagrante vs. Policial solicita propina vs. Policial emprega ameaça grave de violência física para obter dinheiro. Qual crime em cada caso?",
    back:
      "1) EXIGIR vantagem indevida valendo-se da função (temor da autoridade / metus publicae potestatis) → CONCUSSÃO (Art. 316 CP, pena 2 a 12 anos!).\n2) SOLICITAR, RECEBER ou ACEITAR promessa → CORRUPÇÃO PASSIVA (Art. 317 CP).\n3) Empregar VIOLÊNCIA ou GRAVE AMEAÇA de mal injusto alheio às atribuições → EXTORSÃO (Art. 158 CP).",
    fgvAlert:
      "Após o Pacote Anticrime, a pena máxima da Concussão subiu para 12 anos (igualando à Corrupção Passiva)!",
    practiceKeyword: "concussão",
  },
  {
    id: "fgv-pen-02",
    banca: "fgv",
    discipline: "Direito Penal e Criminologia",
    subtopic: "Iter Criminis — Ponte de Ouro",
    kind: "caso_concreto",
    careerTags: ["policial"],
    front:
      "Mévio tem 6 munições no revólver. Dispara 1 tiro contra Tício, erra (ou acerta de raspão sem risco letal) e, podendo prosseguir, vai embora por conta própria. Tentativa de homicídio ou Desistência Voluntária?",
    back:
      "DESISTÊNCIA VOLUNTÁRIA (Art. 15, 1ª parte, CP — 'Ponte de Ouro' de Liszt). Pela Fórmula de Frank ('posso prosseguir, mas não quero'), afasta-se a tentativa e o agente responde APENAS pelos atos já praticados (lesão corporal leve ou disparo de arma de fogo). Não precisa ser espontânea, basta ser VOLUNTÁRIA!",
    fgvAlert:
      "Se esgotou todas as munições e depois socorreu a vítima salvando-a → ARREPENDIMENTO EFICAZ (2ª parte do Art. 15).",
    practiceKeyword: "desistência voluntária",
  },
  {
    id: "fgv-pen-03",
    banca: "fgv",
    discipline: "Direito Penal e Criminologia",
    subtopic: "Erro de Tipo vs. Erro de Proibição",
    kind: "par_confuso",
    careerTags: ["policial"],
    front:
      "Como distinguir rapidamente ERRO DE TIPO (Art. 20 CP) de ERRO DE PROIBIÇÃO (Art. 21 CP) nos casos concretos da FGV?",
    back:
      "• ERRO DE TIPO: O agente NÃO SABE O QUE FAZ na realidade fática (ex.: leva celular alheio achando que é o seu). Exclui SEMPRE o DOLO (se vencível, pune por culpa se prevista; se invencível, exclui dolo e culpa).\n• ERRO DE PROIBIÇÃO: O agente SABE exatamente o que faz, mas acha que a lei permite. Recai sobre a potencial consciência da ilicitude (culpabilidade): se inevitável, isenta de pena; se evitável, diminui de 1/6 a 1/3.",
    fgvAlert:
      "Descriminante Putativa Fática (legítima defesa imaginária por erro nos fatos) segue o Art. 20 §1º (isenta de pena se inevitável; responde por culpa imprópria se evitável).",
    practiceKeyword: "erro de tipo",
  },
  {
    id: "fgv-pen-04",
    banca: "fgv",
    discipline: "Direito Penal e Criminologia",
    subtopic: "Criminologia — Prevenção Criminal",
    kind: "letra_lei_juris",
    careerTags: ["policial"],
    front:
      "Na Criminologia cobrada pela FGV (PC e Polícia Penal), diferencie Prevenção PRIMÁRIA, SECUNDÁRIA e TERCIÁRIA.",
    back:
      "• PRIMÁRIA: Ataca a raiz social do delito (educação, saúde, moradia, emprego) — longo prazo, dirigida a toda a sociedade.\n• SECUNDÁRIA: Atua onde o crime se exterioriza (policiamento ostensivo, iluminação urbana, barreiras policiais, grupos vulneráveis) — curto/médio prazo.\n• TERCIÁRIA: Dirigida especificamente ao PRESO / EGRESSO para evitar a REINCIDÊNCIA (ressocialização).",
    fgvAlert:
      "Policiamento ostensivo na rua = Prevenção SECUNDÁRIA (a FGV tenta dizer que é primária!).",
    practiceKeyword: "prevenção",
  },

  // =========================================================================
  // 3. DIREITO PROCESSUAL PENAL
  // =========================================================================
  {
    id: "fgv-cpp-01",
    banca: "fgv",
    discipline: "Direito Processual Penal",
    subtopic: "Busca Domiciliar Sem Mandado",
    kind: "caso_concreto",
    careerTags: ["policial"],
    front:
      "Denúncia anônima + nervosismo do suspeito que correu ao avistar a viatura autorizam ingresso policial forçado em domicílio sem mandado por suspeita de tráfico (crime permanente)?",
    back:
      "NÃO! Segundo jurisprudência pacífica do STF (Tema 280) e STJ cobrada exaustivamente pela FGV, a entrada sem mandado exige FUNDADAS RAZÕES previamente justificadas (diligências preliminares objetivas, campana, visualização da droga). Denúncia anônima isolada, 'tirocínio policial' ou mera fuga/nervosismo tornam a prova ILÍCITA!",
    fgvAlert:
      "Consentimento do morador p/ entrar sem mandado só vale se for LIVRE, sem coerção, e documentado (vídeo/áudio ou escrito — HC 598.051/STJ).",
    practiceKeyword: "domicílio",
  },
  {
    id: "fgv-cpp-02",
    banca: "fgv",
    discipline: "Direito Processual Penal",
    subtopic: "Reconhecimento de Pessoas (Art. 226 CPP)",
    kind: "pegadinha_fgv",
    careerTags: ["policial"],
    front:
      "O procedimento do Art. 226 do CPP (descrição prévia + alinhamento com pessoas semelhantes) é 'mera recomendação' ou requisito de validade na FGV?",
    back:
      "É REQUISITO DE VALIDADE (garantia mínima epistêmica)! Desde a virada jurisprudencial do STJ/STF, o reconhecimento fotográfico ou presencial por 'show-up' (mostrar foto avulsa no WhatsApp/álbum da delegacia sem observar o Art. 226) é NULO e não pode fundamentar condenação nem mesmo se repetido em juízo!",
    fgvAlert:
      "Pegadinha clássica: alternativas antigas diziam 'mera recomendação'. Hoje a FGV marca como NULO / PROVA INVÁLIDA.",
    practiceKeyword: "reconhecimento",
  },
  {
    id: "fgv-cpp-03",
    banca: "fgv",
    discipline: "Direito Processual Penal",
    subtopic: "Cadeia de Custódia (Pacote Anticrime)",
    kind: "letra_lei_juris",
    careerTags: ["policial"],
    front:
      "Quais são as 5 etapas EXTERNAS (na cena do crime / transporte) da Cadeia de Custódia no Art. 158-B do CPP e quando ela se inicia?",
    back:
      "Inicia-se com a PRESERVAÇÃO DO LOCAL DE CRIME ou com procedimentos policiais/periciais nos quais seja detectada a existência de vestígio.\nEtapas externas na ordem: 1) Reconhecimento → 2) Isolamento → 3) Fixação (fotos/croqui) → 4) Coleta → 5) Acondicionamento → 6) Transporte (depois vêm Recebimento, Processamento, Armazenamento e Descarte).",
    fgvAlert:
      "VESTÍGIO = todo objeto/material bruto constatado no local. EVIDÊNCIA = vestígio após análise técnica que comprova vínculo com o fato!",
    practiceKeyword: "cadeia de custódia",
  },
  {
    id: "fgv-cpp-04",
    banca: "fgv",
    discipline: "Direito Processual Penal",
    subtopic: "Inquérito Policial",
    kind: "pegadinha_fgv",
    careerTags: ["policial"],
    front:
      "O Delegado de Polícia constatou atipicidade manifesta do fato durante o Inquérito já instaurado. Ele pode mandar ARQUIVAR o Inquérito Policial?",
    back:
      "JAMAIS (Art. 17 do CPP — Princípio da Indisponibilidade)! A autoridade policial nunca pode mandar arquivar autos de inquérito já instaurado (mesmo diante de fato atípico ou morte do agente). O que o delegado pode fazer ANTES de instaurar é indeferir a abertura se o fato for evidentemente atípico, cabendo recurso ao Chefe de Polícia (Art. 5º §2º).",
    fgvAlert:
      "Acesso do advogado ao IP (SV 14): alcança diligências JÁ DOCUMENTADAS; não alcança diligências em andamento (ex: interceptação ativa).",
    practiceKeyword: "arquivar autos de inquérito",
  },

  // =========================================================================
  // 4. DIREITO CONSTITUCIONAL
  // =========================================================================
  {
    id: "fgv-con-01",
    banca: "fgv",
    discipline: "Direito Constitucional",
    subtopic: "Art. 144 — Segurança Pública e Guardas",
    kind: "letra_lei_juris",
    careerTags: ["policial"],
    front:
      "Segundo o STF e o Art. 144 da CF cobrados pela FGV: as Guardas Municipais integram o Sistema Único de Segurança Pública (SUSP) e podem fazer prisão em flagrante?",
    back:
      "SIM para ambos (ADPF 995 / STF reconheceu as GMs como órgãos de segurança pública integrantes do SUSP, e qualquer pessoa/agente pode prender em flagrante delito). PORÉM, as Guardas Municipais NÃO possuem poder amplo de investigação criminal (polícia judiciária) nem podem realizar busca pessoal/domiciliar sem relação direta com flagrante ou proteção de bens/serviços/instalações!",
    fgvAlert:
      "O rol do caput do Art. 144 da CF é TAXATIVO quanto à criação de novos órgãos policiais pelos Estados (ex: Polícia Científica foi incluída via EC, mas Estado não cria órgão policial fora do modelo federal).",
    practiceKeyword: "guardas municipais",
  },
  {
    id: "fgv-con-02",
    banca: "fgv",
    discipline: "Direito Constitucional",
    subtopic: "Uso de Algemas — Súmula Vinculante 11",
    kind: "pegadinha_fgv",
    careerTags: ["policial"],
    front:
      "Quais são os 3 fundamentos excepcionais da Súmula Vinculante 11 para uso lícito de algemas e o que é exigido formalmente do policial?",
    back:
      "Só é lícito em caso de:\n1) Resistência;\n2) Fundado receio de fuga; ou\n3) Perigo à integridade física própria ou alheia (por parte do preso ou de terceiros).\nEXIGÊNCIA FORMAL: Justificativa POR ESCRITO! Caso contrário: nulidade da prisão/ato processual + responsabilidade disciplinar, civil e penal do agente + responsabilidade civil do Estado.",
    fgvAlert:
      "A FGV adora omitir a exigência de justificativa 'POR ESCRITO' ou dizer que basta 'gravidade abstrata do crime de homicídio'. Errado!",
    practiceKeyword: "algemas",
  },
  {
    id: "fgv-con-03",
    banca: "fgv",
    discipline: "Direito Constitucional",
    subtopic: "CPI vs. Reserva de Jurisdição",
    kind: "par_confuso",
    careerTags: ["policial", "geral"],
    front:
      "A CPI pode quebrar sigilo telefônico (registros de ligações) vs. determinar interceptação telefônica (escuta) e busca domiciliar?",
    back:
      "• CPI PODE diretamente (por voto da maioria): quebrar sigilo BANCÁRIO, FISCAL e de DADOS TELEFÔNICOS (extrato de chamadas passadas), convocar investigados/testemunhas e prender em FLAGRANTE.\n• CPI NÃO PODE (Cláusula de Reserva de Jurisdição — só Juiz!): interceptação telefônica (escuta ao vivo), busca e apreensão domiciliar, prisão preventiva/temporária e indisponibilidade geral de bens.",
    fgvAlert:
      "Diferencie SIGILO DE DADOS TELEFÔNICOS (registros pretéritos → CPI pode) de INTERCEPTAÇÃO DAS COMUNICAÇÕES (escuta → só Juiz)!",
    practiceKeyword: "comissão parlamentar de inquérito",
  },
  {
    id: "fgv-con-04",
    banca: "fgv",
    discipline: "Direito Constitucional",
    subtopic: "Inviolabilidade Domiciliar — Conceito de Casa",
    kind: "caso_concreto",
    careerTags: ["policial"],
    front:
      "Quarto de hotel ocupado, gabinete profissional fechado ao público e boleia de caminhão usada como moradia entram na proteção constitucional de 'casa' (Art. 5º, XI, CF)?",
    back:
      "SIM! Para o STF e a FGV, 'casa' abrange qualquer compartimento habitado, aposento ocupado de habitação coletiva (quarto de hotel/motel enquanto hospedado) e compartimento privado não aberto ao público onde alguém exerce profissão ou atividade (escritório de advocacia/consultório).",
    fgvAlert:
      "Durante a NOITE, nem com ordem judicial se entra na casa alheia! À noite só em: Flagrante delito, Desastre ou Para prestar socorro (ou consentimento válido).",
    practiceKeyword: "inviolável o domicílio",
  },

  // =========================================================================
  // 5. DIREITO ADMINISTRATIVO
  // =========================================================================
  {
    id: "fgv-adm-01",
    banca: "fgv",
    discipline: "Direito Administrativo",
    subtopic: "Ciclo de Polícia e Delegação (STF Tema 532)",
    kind: "pegadinha_fgv",
    careerTags: ["policial", "geral"],
    front:
      "Quais fases do Ciclo de Polícia podem ser delegadas a empresa pública ou sociedade de economia mista (ex.: BHTrans aplicar multa de trânsito)?",
    back:
      "As 4 fases são: 1) Ordem (legislação), 2) Consentimento (licença/alvará), 3) Fiscalização e 4) Sanção (multa).\nSegundo o STF (Tema 532), é CONSTITUCIONAL delegar Consentimento, Fiscalização e SANÇÃO (multa!) a pessoa jurídica de direito privado integrante da Administração Indireta com CAPITAL SOCIAL MAJORITARIAMENTE PÚBLICO e que preste exclusivamente serviço público sem concorrência. Apenas a ORDEM de polícia é indelegável!",
    fgvAlert:
      "Particulares puros (concessionárias privadas/terceirizadas) só podem receber apoio material/consentimento/fiscalização (ex: radar fotográfico), NUNCA aplicar sanção!",
    practiceKeyword: "ciclo de polícia",
  },
  {
    id: "fgv-adm-02",
    banca: "fgv",
    discipline: "Direito Administrativo",
    subtopic: "Responsabilidade Civil — Morte de Preso e Bala Perdida",
    kind: "caso_concreto",
    careerTags: ["policial"],
    front:
      "Qual a responsabilidade civil do Estado na morte/suicídio de detento em presídio e no caso de vítima atingida por bala perdida durante confronto policial?",
    back:
      "• MORTE DE DETENTO (Tema 592 STF): Responsabilidade OBJETIVA (Art. 37 §6º CF — omissão específica no dever de guarda), excluída apenas se o Estado provar que a morte não podia ser evitada (impossibilidade absoluta de agir).\n• BALA PERDIDA EM CONFRONTO POLICIAL (Tema 1237 STF): Responsabilidade OBJETIVA do Estado, cabendo AO ESTADO o ônus da prova de que o projétil NÃO partiu da arma de seus agentes (perícia conclusiva) para afastar o nexo causal!",
    fgvAlert:
      "Perícia inconclusiva no confronto policial = o Estado RESPONDE civilmente (ônus probatório estatal).",
    practiceKeyword: "responsabilidade civil do estado",
  },
  {
    id: "fgv-adm-03",
    banca: "fgv",
    discipline: "Direito Administrativo",
    subtopic: "Nova Lei de Improbidade (Lei 14.230)",
    kind: "pegadinha_fgv",
    careerTags: ["policial", "geral"],
    front:
      "Delegado ou escrivão age com grave imprudência/negligência funcional causando prejuízo ao erário (sem vontade livre e consciente de alcançar o resultado ilícito). Há ato de improbidade administrativa?",
    back:
      "NÃO! Após a Lei 14.230/2021, foram EXTINTOS todos os atos culposos de improbidade administrativa (inclusive no dano ao erário do Art. 10). Hoje exige-se sempre DOLO ESPECÍFICO (vontade livre e consciente de alcançar o resultado ilícito tipificado). O mero exercício da função ou divergência na interpretação da lei também não configuram improbidade!",
    fgvAlert:
      "O agente ainda pode responder disciplinarmente (PAD) e ressarcir o dano civilmente, mas NÃO por ação de improbidade!",
    practiceKeyword: "improbidade",
  },
  {
    id: "fgv-adm-04",
    banca: "fgv",
    discipline: "Direito Administrativo",
    subtopic: "Excesso de Poder vs. Desvio de Poder",
    kind: "par_confuso",
    careerTags: ["policial", "geral"],
    front:
      "Policial remove subordinado desafeto para delegacia longínqua alegando 'interesse do serviço' vs. Delegado aplica pena de demissão que era exclusiva do Governador. Qual modalidade de Abuso de Poder em cada?",
    back:
      "• Remover desafeto sob falso interesse público → DESVIO DE PODER / FINALIDADE (vício no elemento FINALIDADE — o agente tem competência, mas busca fim pessoal/vingança).\n• Aplicar demissão fora de sua alçada → EXCESSO DE PODER (vício no elemento COMPETÊNCIA — extrapola os limites legais de suas atribuições).",
    fgvAlert:
      "Excesso de poder (vício de competência não exclusiva) às vezes admite convalidação (ratificação); Desvio de finalidade NUNCA admite convalidação!",
    practiceKeyword: "desvio de poder",
  },

  // =========================================================================
  // 6. LEGISLAÇÃO ESPECÍFICA E INSTITUCIONAL (LEIS PENAIS ESPECIAIS)
  // =========================================================================
  {
    id: "fgv-leg-01",
    banca: "fgv",
    discipline: "Legislação Específica e Institucional",
    subtopic: "Lei Maria da Penha — Afastamento do Agressor (Art. 12-C)",
    kind: "letra_lei_juris",
    careerTags: ["policial"],
    front:
      "Em risco atual ou iminente à vida/integridade da mulher, o Delegado ou o Policial podem decretar imediatamente o afastamento do agressor do lar?",
    back:
      "SIM, na ordem subsidiária estrita do Art. 12-C da Lei 11.340/06:\n1º) Pelo JUIZ (regra);\n2º) Pelo DELEGADO DE POLÍCIA, quando o Município NÃO for sede de comarca;\n3º) Pelo POLICIAL, quando o Município NÃO for sede de comarca E NÃO houver delegado disponível no momento da denúncia.\nNos casos 2 e 3, o juiz deve ser comunicado em no máximo 24 HORAS e decidirá em igual prazo (24h) sobre manutenção ou revogação!",
    fgvAlert:
      "Se o município É sede de comarca, nem Delegado nem Policial podem conceder o afastamento direto!",
    practiceKeyword: "maria da penha",
  },
  {
    id: "fgv-leg-02",
    banca: "fgv",
    discipline: "Legislação Específica e Institucional",
    subtopic: "Abuso de Autoridade (Lei 13.869/2019)",
    kind: "pegadinha_fgv",
    careerTags: ["policial"],
    front:
      "O que exige o Art. 1º §1º da Lei de Abuso de Autoridade (13.869/2019) para que a conduta do policial seja crime, e quais são os efeitos da condenação na perda do cargo?",
    back:
      "1) Exige DOLO ESPECÍFICO: finalidade específica de prejudicar outrem, beneficiar a si mesmo/terceiro, ou por mero capricho ou satisfação pessoal.\n2) PERDA DO CARGO / INABILITAÇÃO (1 a 5 anos): NÃO é efeito automático! Exige REINCIDÊNCIA ESPECÍFICA em crime de abuso de autoridade E declaração motivada na sentença!",
    fgvAlert:
      "Na Lei de Tortura (9.455/97), a perda do cargo É efeito automático na 1ª condenação; na Lei de Abuso de Autoridade, exige REINCIDÊNCIA ESPECÍFICA! A FGV cruza essas duas leis direto!",
    practiceKeyword: "abuso de autoridade",
  },
  {
    id: "fgv-leg-03",
    banca: "fgv",
    discipline: "Legislação Específica e Institucional",
    subtopic: "Lei de Drogas — Tráfico Privilegiado (Art. 33 §4º)",
    kind: "letra_lei_juris",
    careerTags: ["policial"],
    front:
      "Quais os 4 requisitos cumulativos do Tráfico Privilegiado (redução de 1/6 a 2/3) e ele é considerado equiparado a crime hediondo?",
    back:
      "Requisitos cumulativos: 1) Agente primário; 2) Bons antecedentes; 3) Não se dedicar às atividades criminosas; 4) Não integrar organização criminosa.\nNÃO É EQUIPARADO A HEDIONDO (Súmula 512 cancelada + Art. 112 §5º da LEP)! E lembre: ser 'mula' do tráfico, por si só, NÃO comprova integração estável em organização criminosa.",
    fgvAlert:
      "Inquéritos em curso ou ações penais sem trânsito em julgado NÃO podem afastar os bons antecedentes/primariedade (Súmula 444 STJ).",
    practiceKeyword: "tráfico",
  },
  {
    id: "fgv-leg-04",
    banca: "fgv",
    discipline: "Legislação Específica e Institucional",
    subtopic: "Interceptação Telefônica (Lei 9.296/96)",
    kind: "pegadinha_fgv",
    careerTags: ["policial"],
    front:
      "Cabe interceptação telefônica em crime punido apenas com DETENÇÃO? E quantas vezes o prazo de 15 dias pode ser renovado?",
    back:
      "• NÃO cabe se o fato investigado constituir infração penal punida, no máximo, com pena de DETENÇÃO (exige-se RECLUSÃO — salvo crime conexo de detenção descoberto fortuitamente / serendipidade!).\n• Prazo: 15 dias, renovável por iguais períodos SEM LIMITE fixo de vezes, desde que comprovada a indispensabilidade do meio de prova e mediante decisão fundamentada!",
    fgvAlert:
      "Captação ambiental (Art. 8º-A, incluído pelo Pacote Anticrime) exige crime com pena máxima SUPERIOR a 4 anos ou infrações penais conexas.",
    practiceKeyword: "interceptação",
  },

  // =========================================================================
  // 7. RACIOCÍNIO LÓGICO-MATEMÁTICO
  // =========================================================================
  {
    id: "fgv-rlm-01",
    banca: "fgv",
    discipline: "Raciocínio Lógico-Matemático",
    subtopic: "Negação vs. Equivalência do 'Se... então'",
    kind: "par_confuso",
    careerTags: ["policial", "geral"],
    front:
      "Dada a afirmação do delegado: 'Se a digital está na arma (P), então Caio esteve na cena (Q)'. Qual é a NEGAÇÃO e quais as 2 EQUIVALÊNCIAS na FGV?",
    back:
      "• NEGAÇÃO (Regra do MANÉ — Mantém a 1ª E Nega a 2ª, trocando por 'E'):\n  'A digital está na arma E Caio NÃO esteve na cena' (P ∧ ~Q). NUNCA use 'Se... então' para negar outro 'Se... então'!\n• EQUIVALÊNCIA 1 (Contrapositiva — Inverte e Nega ambas):\n  'Se Caio NÃO esteve na cena, então a digital NÃO está na arma' (~Q → ~P).\n• EQUIVALÊNCIA 2 (Regra do NEYMAR — Nega a 1ª OU Mantém a 2ª):\n  'A digital NÃO está na arma OU Caio esteve na cena' (~P ∨ Q).",
    fgvAlert:
      "80% dos erros em RLM ocorrem porque o candidato marca a equivalência achando que o comando pediu a negação (ou vice-versa). Sublinhe NEGAÇÃO vs. EQUIVALENTE!",
    practiceKeyword: "negação",
  },
  {
    id: "fgv-rlm-02",
    banca: "fgv",
    discipline: "Raciocínio Lógico-Matemático",
    subtopic: "Negação de Quantificadores ('Todo / Algum / Nenhum')",
    kind: "pegadinha_fgv",
    careerTags: ["policial", "geral"],
    front:
      "Qual a negação lógica correta de 'Todo suspeito interrogado mentiu'?",
    back:
      "NUNCA é 'Nenhum suspeito mentiu'! A negação de TODO (universal afirmativo) é 'PELO MENOS UM / ALGUM... NÃO' (particular negativo):\n→ 'Pelo menos um suspeito interrogado NÃO mentiu' (ou 'Existe suspeito interrogado que falou a verdade').\nJá a negação de 'NENHUM A é B' é 'ALGUM A é B'.",
    fgvAlert:
      "Regra de bolso: Universal (Todo/Nenhum) nega com Particular (Algum); jamais negue Todo com Nenhum!",
    practiceKeyword: "todo",
  },
  {
    id: "fgv-rlm-03",
    banca: "fgv",
    discipline: "Raciocínio Lógico-Matemático",
    subtopic: "Princípio da Casa dos Pombos",
    kind: "caso_concreto",
    careerTags: ["policial", "geral"],
    front:
      "Em uma gaveta escura de evidências há 10 cápsulas de 9mm, 8 de .40 e 6 de .380. Qual o número MÍNIMO de cápsulas retiradas ao acaso para GARANTIR pelo menos 4 do mesmo calibre?",
    back:
      "Use o 'Método do Mais Azarado do Mundo': tente empatar no limite quase ganhando (3 de cada calibre) + 1 tiro final que estoura a banca!\nPior cenário sem completar 4: 3 (de 9mm) + 3 (de .40) + 3 (de .380) = 9 cápsulas.\nA próxima cápsula (+1) obrigatoriamente fechará 4 de algum calibre: 9 + 1 = 10 cápsulas!",
    fgvAlert:
      "Cuidado quando uma cor/calibre tem MENOS unidades que o limite (ex: se só houvesse 2 de .380, você esgotaria as 2 dela: 3 + 3 + 2 + 1 = 9)!",
    practiceKeyword: "garantir",
  },
  {
    id: "fgv-rlm-04",
    banca: "fgv",
    discipline: "Raciocínio Lógico-Matemático",
    subtopic: "Interrogatório de Suspeitos (Verdade e Mentira)",
    kind: "caso_concreto",
    careerTags: ["policial"],
    front:
      "No interrogatório da FGV: Alfa diz 'Beta é o culpado'; Beta diz 'Gama é o culpado'; Gama diz 'Beta está mentindo'. Sabendo que APENAS UM falou a verdade e há 1 culpado, como resolver em 15 segundos?",
    back:
      "Procure as duas frases CONTRADITÓRIAS entre si (Beta: 'Gama é culpado' vs. Gama: 'Beta mente')! Em duas proposições contraditórias, obrigatoriamente UMA é Verdadeira e a OUTRA é Falsa.\nLogo, a 1ª pessoa fora da dupla (Alfa) COM CERTEZA MENTIU ('Beta é culpado' = Falso → Beta é inocente). Se Beta mentiu ao acusar Gama, Gama também é inocente. Sobra ALFA como culpado e Gama falou a verdade!",
    fgvAlert:
      "Sempre ache o par contraditório primeiro: ali já está consumida a única verdade disponível!",
    practiceKeyword: "culpado",
  },

  // =========================================================================
  // 8. INFORMÁTICA & SEGURANÇA DIGITAL
  // =========================================================================
  {
    id: "fgv-inf-01",
    banca: "fgv",
    discipline: "Informática",
    subtopic: "Malwares em Provas Policiais",
    kind: "par_confuso",
    careerTags: ["policial", "geral"],
    front:
      "Diferencie RANSOMWARE, ROOTKIT, WORM e SPEAR PHISHING no vocabulário da FGV.",
    back:
      "• RANSOMWARE: sequestra dados (criptografia — Crypto) ou bloqueia tela (Locker) exigindo resgate (geralmente em criptomoedas).\n• ROOTKIT: conjunto de ferramentas usado APÓS invasão para ESCONDER a presença do invasor/processos do sistema operacional e antivírus.\n• WORM (Verme): propaga-se AUTOMATICAMENTE pela rede explorando vulnerabilidades, sem precisar de arquivo hospedeiro nem clique humano.\n• SPEAR PHISHING: golpe de engenharia social DIRECIONADO a um alvo específico (ex: delegado ou diretor financeiro), diferente do phishing em massa.",
    fgvAlert:
      "Vírus precisa de hospedeiro e execução; Worm se autorreplica sozinho pela rede!",
    practiceKeyword: "ransomware",
  },
  {
    id: "fgv-inf-02",
    banca: "fgv",
    discipline: "Informática",
    subtopic: "Hash Forense vs. Assinatura Digital",
    kind: "par_confuso",
    careerTags: ["policial", "geral"],
    front:
      "Na preservação de vestígios digitais e documentos eletrônicos, qual o papel da Função HASH (SHA-256) e qual chave ASSINA na Assinatura Digital?",
    back:
      "• HASH (SHA-256 / MD5): unidirecional (irreversível, NÃO é criptografia de confidencialidade!). Garante INTEGRIDADE: se 1 bit do arquivo apreendido mudar, o hash muda completamente.\n• ASSINATURA DIGITAL: o remetente assina cifrando o hash com sua CHAVE PRIVADA; qualquer destinatário valida com a CHAVE PÚBLICA do remetente. Garante Autenticidade, Integridade e Não-Repúdio (NÃO garante confidencialidade/sigilo por si só!).",
    fgvAlert:
      "Para CONFIDENCIALIDADE (sigilo): cifra com a chave PÚBLICA do destinatário. Para ASSINATURA: usa a chave PRIVADA do remetente!",
    practiceKeyword: "assinatura digital",
  },
  {
    id: "fgv-inf-03",
    banca: "fgv",
    discipline: "Informática",
    subtopic: "Backup Completo, Incremental e Diferencial",
    kind: "par_confuso",
    careerTags: ["policial", "geral"],
    front:
      "Qual a diferença crítica entre Backup INCREMENTAL e Backup DIFERENCIAL quanto à velocidade de restauração e marcação do atributo de arquivo?",
    back:
      "• INCREMENTAL: copia apenas o que mudou desde o ÚLTIMO backup (seja completo ou incremental) — marca/limpa o bit de arquivamento. Backup mais rápido, mas RESTAURAÇÃO MAIS LENTA (precisa do Completo + TODOS os incrementais em sequência).\n• DIFERENCIAL: copia tudo o que mudou cumulativamente desde o último COMPLETO (não limpa o bit). Restauração rápida: basta o Completo + o ÚLTIMO Diferencial!",
    fgvAlert:
      "Na restauração de emergência de delegacia/servidor: Completo + Último Diferencial (só 2 mídias!).",
    practiceKeyword: "backup",
  },
  {
    id: "fgv-inf-04",
    banca: "fgv",
    discipline: "Informática",
    subtopic: "Excel / LibreOffice Calc — Referências $",
    kind: "pegadinha_fgv",
    careerTags: ["policial", "geral"],
    front:
      "Na célula C2 está a fórmula `=A$1+$B2`. Se o escrivão copiar C2 e colar em D4 (1 coluna à direita e 2 linhas abaixo), qual será a fórmula resultante?",
    back:
      "O cifrão `$` TRAVA apenas o que vem imediatamente DEPOIS dele:\n• `A$1`: coluna A é livre (+1 coluna → B) e linha `$1` é travada → vira `B$1`.\n• `$B2`: coluna `$B` é travada e linha 2 é livre (+2 linhas → 4) → vira `$B4`.\nResultado final em D4: `=B$1+$B4`!",
    fgvAlert:
      "Confira separado: deslocamento horizontal muda letras sem `$`; deslocamento vertical muda números sem `$`.",
    practiceKeyword: "planilha",
  },

  // =========================================================================
  // 9. DIREITOS HUMANOS, ÉTICA E CIDADANIA
  // =========================================================================
  {
    id: "fgv-dh-01",
    banca: "fgv",
    discipline: "Direitos Humanos, Ética e Cidadania",
    subtopic: "Hierarquia dos Tratados no STF",
    kind: "pegadinha_fgv",
    careerTags: ["policial", "geral"],
    front:
      "Qual o status normativo no Brasil do Pacto de San José da Costa Rica (CADH) vs. Convenção da ONU sobre Pessoas com Deficiência / Tratado de Marraqueche?",
    back:
      "• SUPRALEGAL (acima das leis ordinárias, abaixo da Constituição): tratados de Direitos Humanos aprovados pelo rito comum — ex.: Pacto de San José da Costa Rica (paralisou a prisão civil do depositário infiel!).\n• EQUIVALENTE A EMENDA CONSTITUCIONAL (Art. 5º §3º CF): tratados de DH aprovados em CADA Casa do Congresso, em 2 TURNOS, por 3/5 dos votos dos respectivos membros (ex.: Convenção de NY sobre PcD, Marraqueche e Convenção Interamericana contra o Racismo).",
    fgvAlert:
      "Tratados comuns (comércio, tributário, extradição fora de DH) têm status de LEI ORDINÁRIA.",
    practiceKeyword: "tratados",
  },
  {
    id: "fgv-dh-02",
    banca: "fgv",
    discipline: "Direitos Humanos, Ética e Cidadania",
    subtopic: "Regras de Mandela — Isolamento Solitário",
    kind: "letra_lei_juris",
    careerTags: ["policial"],
    front:
      "Segundo as Regras de Mandela (ONU) muito cobradas em Polícia Penal e PC pela FGV, o que caracteriza o 'confinamento solitário prolongado' absolutamente proibido?",
    back:
      "• Confinamento solitário = isolamento do preso por 22 HORAS OU MAIS por dia sem contato humano significativo.\n• Confinamento solitário PROLONGADO (proibido como tortura/tratamento cruel!) = período SUPERIOR A 15 DIAS CONSECUTIVOS! Também é estritamente proibido aplicar solitária a mulheres grávidas/lactantes e pessoas com deficiência mental/física que se agrave.",
    fgvAlert:
      "Atenção: no RDD brasileiro (LEP, Art. 52) os prazos legais internos são distintos, mas se o enunciado citar 'Segundo as Regras de Mandela', o teto é 15 DIAS consecutivos!",
    practiceKeyword: "mandela",
  },
  {
    id: "fgv-dh-03",
    banca: "fgv",
    discipline: "Direitos Humanos, Ética e Cidadania",
    subtopic: "Uso Diferenciado/Progressivo da Força (ONU / Lei 13.060)",
    kind: "caso_concreto",
    careerTags: ["policial"],
    front:
      "É legítimo o disparo de arma de fogo contra pessoa em fuga que esteja DESARMADA e não represente risco imediato de morte ou lesão grave a policiais ou terceiros?",
    back:
      "NÃO (Art. 2º, parágrafo único, I, da Lei 13.060/2014 + Princípios da ONU)! Não é legítimo o uso de arma de fogo contra pessoa em fuga que esteja desarmada ou que não represente risco imediato de morte ou de lesão aos agentes de segurança pública ou a terceiros, nem contra veículo que apenas desrespeite bloqueio policial em via pública (salvo risco imediato de morte/lesão).",
    fgvAlert:
      "Desrespeitar blitz/bloqueio sozinho NÃO autoriza disparo contra o veículo segundo expressa previsão legal!",
    practiceKeyword: "arma de fogo",
  },
  {
    id: "fgv-dh-04",
    banca: "fgv",
    discipline: "Direitos Humanos, Ética e Cidadania",
    subtopic: "Lei de Tortura (Lei 9.455/97) — Crime Próprio ou Comum?",
    kind: "pegadinha_fgv",
    careerTags: ["policial"],
    front:
      "No Brasil, o crime de Tortura é crime PRÓPRIO de agente público (como na Convenção da ONU) ou crime COMUM?",
    back:
      "REGRA NO BRASIL (Lei 9.455/97): Tortura é CRIME COMUM (qualquer pessoa pode praticar: tortura-prova, tortura-crime, tortura-discriminatória)!\nEXCEÇÕES (crimes próprios): Tortura-castigo (quem guarda/poder/autoridade sobre a vítima) e Tortura do Art. 1º §1º (submeter pessoa PRESA ou sujeita a medida de segurança). Se praticada por AGENTE PÚBLICO, incide causa de aumento de 1/6 a 1/3 + perda AUTOMÁTICA do cargo e interdição pelo DOBRO do prazo da pena aplicada!",
    fgvAlert:
      "Pegadinha internacional: nas Convenções da ONU/OEA exige-se vínculo com agente público; na Lei brasileira 9.455/97 é CRIME COMUM!",
    practiceKeyword: "tortura",
  },
];
