import type { BancaTip, ConfusingPairDuelItem } from "@/types/banca";

export const FGV_TIPS: BancaTip[] = [
  // DICIONÁRIO FGVÊS
  {
    id: "tip-fgv-01",
    banca: "fgv",
    category: "dicionario_fgves",
    discipline: "Língua Portuguesa",
    careerTags: ["policial", "geral"],
    title: "Quando a FGV pede 'avaliação subjetiva' ou 'marca de opinião do enunciador'",
    triggerPhrase: "Assinale a opção em que se observa interferência subjetiva do autor...",
    decodedMeaning:
      "Não procure a opinião política do texto inteiro! Procure ADJETIVOS VALORATIVOS (antepondo o substantivo ou não objetivos) e ADVÉRBIOS MODALIZADORES ('lamentavelmente', 'curiosamente', 'mero detalhe', 'brilhante operação').",
    practicalExample:
      "'Foram apreendidos 30 fuzis importados' (100% objetivo: 'importados' é adjetivo relacional/classificador) vs. 'A tímida resposta policial gerou revolta' ('tímida' é avaliação subjetiva!).",
    goldenRule:
      "Adjetivo ANTES do substantivo na FGV ('grande policial' vs. 'policial grande') quase sempre carrega valor subjetivo/figurado!",
    practiceKeyword: "adjetivo",
  },
  {
    id: "tip-fgv-02",
    banca: "fgv",
    category: "dicionario_fgves",
    discipline: "Língua Portuguesa",
    careerTags: ["policial", "geral"],
    title: "Inferência Válida vs. Extrapolação (Compreensão vs. Interpretação)",
    triggerPhrase: "Depreende-se / Infere-se corretamente do segmento acima que...",
    decodedMeaning:
      "• COMPREENSÃO ('segundo o texto'): está escrito explícito na superfície.\n• INFERÊNCIA ('infere-se / deduz-se'): não está escrito literalmente, mas é consequência lógica necessária de uma pista linguística (ex: 'João parou de fumar' → pressupõe que fumava antes; 'Até o delegado se surpreendeu' → era o menos provável de se surpreender).",
    practicalExample:
      "Se o texto diz 'A criminalidade caiu nos bairros patrulhados', inferir que 'caiu na cidade inteira' é EXTRAPOLAÇÃO (errado na FGV!).",
    goldenRule:
      "Desconfie imediatamente de palavras absolutas nas alternativas de interpretação da FGV: 'sempre', 'jamais', 'unicamente', 'todos'.",
    practiceKeyword: "infere-se",
  },
  {
    id: "tip-fgv-03",
    banca: "fgv",
    category: "dicionario_fgves",
    discipline: "Língua Portuguesa",
    careerTags: ["policial", "geral"],
    title: "Substituição de 'Adjetivo' por 'Locução Adjetiva' (e vice-versa)",
    triggerPhrase: "O termo sublinhado NÃO pode ser substituído por um adjetivo equivalente em...",
    decodedMeaning:
      "A FGV mistura complemento nominal (paciente) com adjunto adnominal (agente/posse). 'Invasão da polícia' (a polícia invadiu → invasão policial) funciona; já 'prisão do criminoso' (o criminoso foi preso, é paciente!) NÃO vira 'prisão criminosa'!",
    practicalExample:
      "'Medo do escuro' / 'Respeito às leis' (pacientes, preposição exigida por substantivo abstrato) = Complemento Nominal.",
    goldenRule:
      "Se o termo preposicionado SOFRE a ação do substantivo abstrato, é Complemento Nominal e raramente aceita troca direta por adjetivo sem mudar o sentido!",
    practiceKeyword: "complemento nominal",
  },

  // ARMADILHAS POLICIAIS
  {
    id: "tip-fgv-04",
    banca: "fgv",
    category: "armadilha_policial",
    discipline: "Direito Processual Penal",
    careerTags: ["policial"],
    title: "Acesso ao Celular Apreendido em Flagrante Policial",
    triggerPhrase: "Após prender Caio em flagrante, os policiais desbloquearam seu aparelho celular para verificar mensagens...",
    decodedMeaning:
      "PROVA ILÍCITA na FGV! A apreensão física do aparelho em flagrante é legítima, mas o ACESSO AOS DADOS / CONVERSAS DE WHATSAPP pela polícia exige PRÉVIA AUTORIZAÇÃO JUDICIAL (STJ/STF e Marco Civil da Internet), salvo consentimento livre e documentado do preso.",
    practicalExample:
      "Exceção raríssima aceita pelo STJ: telefone de vítima morta entregue pela família/cônjuge para elucidar o homicídio.",
    goldenRule:
      "Apreender o celular no flagrante = PODE. Vasculhar WhatsApp/fotos sem ordem judicial = PROVA ILÍCITA!",
    practiceKeyword: "aparelho celular",
  },
  {
    id: "tip-fgv-05",
    banca: "fgv",
    category: "armadilha_policial",
    discipline: "Direito Penal e Criminologia",
    careerTags: ["policial"],
    title: "Peculato-Apropriação vs. Peculato-Furto vs. Peculato-Estelionato",
    triggerPhrase: "O escrivão, valendo-se da facilidade de ter a chave do cartório fora do horário...",
    decodedMeaning:
      "• Se já tinha a POSSE LÍCITA do bem em razão do cargo → Peculato-Apropriação ou Desvio (Art. 312 caput).\n• Se NÃO tinha a posse, mas subtraiu valendo-se da FACILIDADE de ser funcionário → Peculato-Furto (Art. 312 §1º).\n• Se recebeu dinheiro entregue por ERRO DE OUTREM (que o agente não provocou!) → Peculato Mediante Erro de Outrem (Art. 313). Se o próprio policial ENGANOU o cidadão para entregar → ESTELIONATO comum (Art. 171)!",
    practicalExample:
      "Agente induz cidadão a erro dizendo que precisa pagar taxa inexistente no bolso dele → Estelionato (não é Art. 313!).",
    goldenRule:
      "Provocou o erro = Estelionato (Art. 171). Aproveitou erro espontâneo de terceiro no exercício do cargo = Art. 313!",
    practiceKeyword: "peculato",
  },
  {
    id: "tip-fgv-06",
    banca: "fgv",
    category: "armadilha_policial",
    discipline: "Direito Processual Penal",
    careerTags: ["policial"],
    title: "Flagrante Preparado (Crime Impossível) vs. Flagrante Esperado vs. Ação Controlada",
    triggerPhrase: "Policiais disfarçados induzem o alvo a conseguir droga que ele não possuía e o prendem no ato...",
    decodedMeaning:
      "• PREPARADO / PROVOCADO (Súmula 145 STF): o policial induz/instiga e ao mesmo tempo torna impossível a consumação → NULO (crime impossível).\n• ESPERADO: a polícia apenas aguarda de tocaia sem instigar e prende no 1º ato executório → VÁLIDO.\n• PRORROGADO / AÇÃO CONTROLADA: a polícia retarda o flagrante para pegar os chefes/carga maior → VÁLIDO (na Lei de Drogas exige autorização judicial e oitiva do MP; na Lei de Org. Criminosa 12.850 exige prévia comunicação ao juiz!).",
    practicalExample:
      "Comprar droga que o traficante JÁ trazia consigo em estoque ('ter em depósito' / 'trazer consigo' preexistente) é flagrante VÁLIDO pelo verbo nuclear anterior!",
    goldenRule:
      "Compare Lei de Drogas (autorização judicial prévia na ação controlada) vs. Lei 12.850 Org. Criminosa (comunicação prévia ao juiz, que estabelece limites se quiser)!",
    practiceKeyword: "flagrante preparado",
  },
  {
    id: "tip-fgv-07",
    banca: "fgv",
    category: "armadilha_policial",
    discipline: "Direito Constitucional",
    careerTags: ["policial"],
    title: "Competência Policial: Polícia Judiciária vs. Polícia Administrativa",
    triggerPhrase: "No tocante às atribuições constitucionais das polícias no Art. 144 da CF/88...",
    decodedMeaning:
      "• Polícia Federal = HÍBRIDA! Exerce polícia marítima, aeroportuária e de fronteiras (administrativa/ostensiva) + polícia judiciária da União (exclusiva).\n• Polícias Civis = Polícia judiciária e apuração de infrações penais, EXCETO as militares e de competência federal.\n• PMs = Policiamento ostensivo, preservação da ordem pública e apuração de crimes MILITARES estaduais (IPM).",
    practicalExample:
      "O Ministério Público PODE investigar criminalmente por meios próprios (STF Tema 184 / 2024 com parâmetros de controle judicial), pois 'polícia judiciária exclusiva da PF' não significa monopólio da investigação penal.",
    goldenRule:
      "PF tem exclusividade de Polícia Judiciária da União, mas NÃO monopólio da investigação criminal (MP e CPI também investigam dentro de seus limites)!",
    practiceKeyword: "polícia judiciária",
  },

  // TÉCNICAS DE DESEMPATE ENTRE 2 ALTERNATIVAS
  {
    id: "tip-fgv-08",
    banca: "fgv",
    category: "desempate_alternativas",
    discipline: "Língua Portuguesa",
    careerTags: ["policial", "geral"],
    title: "Técnica da 'Anomalia Isolada' em Questões de Exemplos (A–E)",
    triggerPhrase: "Assinale a frase em que o termo sublinhado exerce função DIFERENTE das demais...",
    decodedMeaning:
      "Em metade das questões de Português da FGV você nem precisa saber o nome técnico! Compare as 5 alternativas entre si em pares: 4 seguirão exatamente a mesma lógica semântica/sintática e 1 será o 'patinho feio'.",
    practicalExample:
      "4 alternativas têm 'de + substantivo' indicando matéria ('anel de ouro', 'muro de pedra', 'porta de ferro', 'caixa de papelão') e 1 indica posse/conteúdo ('copo de água'). Marque a diferente!",
    goldenRule:
      "Travou no nome gramatical na FGV? Agrupe 4 irmãs gêmeas por substituição e marque a única intrusa!",
    practiceKeyword: "diferente das demais",
  },
  {
    id: "tip-fgv-09",
    banca: "fgv",
    category: "desempate_alternativas",
    discipline: "Direito Penal e Criminologia",
    careerTags: ["policial"],
    title: "Como desempatar casos concretos jurídicos da FGV entre duas teses",
    triggerPhrase: "Diante da situação hipotética narrada, o delegado deverá...",
    decodedMeaning:
      "Quando sobrarem duas alternativas em Penal/Processo Penal na FGV: uma costuma trazer a literalidade fria de um artigo isolado e a outra traz o ENTENDIMENTO ATUAL DO STJ/STF aplicável exatamente ao detalhe extra que a banca plantou no final do enunciado.",
    practicalExample:
      "A FGV nunca escreve um detalhe à toa no caso concreto ('...embora o réu fosse reincidente específico...', '...sem prévia campana...', '...mediante grave ameaça...'). A alternativa certa é a que CONSOME todos os detalhes do enunciado!",
    goldenRule:
      "Na FGV, nenhum adjetivo ou circunstância no final do caso concreto é enfeite: ele existe para ativar uma exceção legal ou súmula do STJ!",
    practiceKeyword: "situação hipotética",
  },

  // CHECKLIST DE PROVA
  {
    id: "tip-fgv-10",
    banca: "fgv",
    category: "checklist_prova",
    discipline: "Conhecimentos Básicos / Gerais",
    careerTags: ["policial", "geral"],
    title: "Gestão de Tempo em Provas Policiais da FGV (Regra dos 3 Blocos)",
    triggerPhrase: "Estratégia de execução para cadernos de 60 a 80 questões FGV (4h a 5h de prova)",
    decodedMeaning:
      "Nunca comece pela questão 1 de Português a frio se ela tiver 5 textos longos filosofando! Na FGV, Português consome energia mental máxima; se você gastar 1h40 nas primeiras 20 questões, vai errar Penal e Processo Penal por cansaço.",
    practicalExample:
      "Bloco 1 (Aquecimento e Pontos Garantidos — 60 min): Direito Penal, Processo Penal, Constitucional e Legislação.\nBloco 2 (Mente Aquecida — 75 min): Língua Portuguesa (fazendo primeiro gramática/reescritura e depois interpretação).\nBloco 3 (Cálculo & Fechamento — 65 min): RLM, Informática, Administrativo e revisão das marcadas em dúvida.",
    goldenRule:
      "Travou mais de 2m30s em uma questão de RLM ou Português da FGV? Risque 3 absurdas com a tesoura, marque asterisco entre as 2 restantes e avance!",
    practiceKeyword: "",
  },
];

export const FGV_CONFUSING_PAIRS_DUELS: ConfusingPairDuelItem[] = [
  {
    id: "duel-01",
    banca: "fgv",
    discipline: "Língua Portuguesa",
    pairTitle: "Causa vs. Explicação",
    scenario:
      "Na frase do relatório policial: 'Feche imediatamente o perímetro, pois há risco de explosão secundária', o conectivo 'pois' introduz:",
    optionA: "Causa real do fechamento",
    optionB: "Explicação / justificativa de uma ordem",
    correctOption: "B",
    explanation:
      "O verbo principal ('Feche') está no IMPERATIVO! Na FGV, oração iniciada por 'pois / porque' após ordem no imperativo ou dedução lógica é SEMPRE coordenada sindética EXPLICATIVA, nunca subordinada causal.",
    practiceKeyword: "explicação",
  },
  {
    id: "duel-02",
    banca: "fgv",
    discipline: "Direito Penal e Criminologia",
    pairTitle: "Concussão vs. Corrupção Passiva",
    scenario:
      "Investigador aborda motorista irregular e diz: 'Imponho o pagamento de R$ 2.000 agora mesmo para eu não apreender seu veículo'. Qual o crime?",
    optionA: "Concussão (Art. 316 CP — verbo EXIGIR)",
    optionB: "Corrupção Passiva (Art. 317 CP — verbo SOLICITAR)",
    correctOption: "A",
    explanation:
      "Impor / exigir pagamento valendo-se do temor da função pública configura CONCUSSÃO (crime formal, consuma-se com a mera exigência, pena de 2 a 12 anos). Pedir/solicitar sem imposição configuraria Corrupção Passiva.",
    practiceKeyword: "concussão",
  },
  {
    id: "duel-03",
    banca: "fgv",
    discipline: "Direito Processual Penal",
    pairTitle: "Reconhecimento Fotográfico (Art. 226 CPP)",
    scenario:
      "Na delegacia, mostra-se uma única foto de WhatsApp do suspeito à vítima sem alinhamento com semelhantes, e em juízo a vítima apenas confirma aquela lembrança. Para a FGV/STJ:",
    optionA: "Válido, pois o Art. 226 do CPP é mera recomendação",
    optionB: "Nulo! O Art. 226 do CPP é garantia mínima de validade",
    correctOption: "B",
    explanation:
      "O STJ e o STF superaram o antigo entendimento de 'mera recomendação': a inobservância do Art. 226 do CPP invalida o reconhecimento e não permite condenação lastreada nele, mesmo que reiterado em juízo.",
    practiceKeyword: "reconhecimento",
  },
  {
    id: "duel-04",
    banca: "fgv",
    discipline: "Direito Processual Penal",
    pairTitle: "Arquivamento do Inquérito Policial",
    scenario:
      "Concluídas as diligências de Inquérito Policial instaurado, o Delegado verifica legítima defesa cristalina e atipicidade evidente. Ele deve:",
    optionA: "Determinar diretamente o arquivamento fundamentado do IP",
    optionB: "Relatar o IP e remetê-lo sem arquivar (Indisponibilidade — Art. 17 CPP)",
    correctOption: "B",
    explanation:
      "Pelo Art. 17 do CPP, a autoridade policial NUNCA pode mandar arquivar autos de inquérito policial já instaurado, qualquer que seja a evidência de atipicidade ou excludente.",
    practiceKeyword: "arquivar autos",
  },
  {
    id: "duel-05",
    banca: "fgv",
    discipline: "Legislação Específica e Institucional",
    pairTitle: "Perda do Cargo: Tortura vs. Abuso de Autoridade",
    scenario:
      "Policial primário é condenado pela 1ª vez por crime da Lei de Abuso de Autoridade (Lei 13.869/2019). Ele perde o cargo público nesta condenação?",
    optionA: "Sim, é efeito automático da primeira condenação",
    optionB: "Não! Na Lei de Abuso exige-se reincidência específica e motivação",
    correctOption: "B",
    explanation:
      "Diferença campeã da FGV: na Lei de TORTURA (9.455/97) a perda do cargo é AUTOMÁTICA na 1ª condenação; já na Lei de ABUSO DE AUTORIDADE (13.869/19) exige-se REINCIDÊNCIA ESPECÍFICA e declaração motivada na sentença!",
    practiceKeyword: "abuso de autoridade",
  },
  {
    id: "duel-06",
    banca: "fgv",
    discipline: "Raciocínio Lógico-Matemático",
    pairTitle: "Negação vs. Equivalência Condicional",
    scenario:
      "Qual é a NEGAÇÃO lógica da afirmação: 'Se o laudo atrasou, então a audiência foi adiada'?",
    optionA: "Se a audiência não foi adiada, então o laudo não atrasou",
    optionB: "O laudo atrasou e a audiência não foi adiada",
    correctOption: "B",
    explanation:
      "A opção A é a EQUIVALÊNCIA (contrapositiva)! A NEGAÇÃO de 'Se P, então Q' aplica a Regra do MANÉ: Mantém a 1ª E Nega a 2ª → 'O laudo atrasou E a audiência NÃO foi adiada'.",
    practiceKeyword: "negação",
  },
  {
    id: "duel-07",
    banca: "fgv",
    discipline: "Língua Portuguesa",
    pairTitle: "Partícula Apassivadora vs. Índice de Indeterminação",
    scenario:
      "Qual das duas redações policiais está 100% CORRETA segundo a concordância verbal cobrada pela FGV?",
    optionA: "Identificaram-se dois suspeitos; trata-se de reincidentes perigosos.",
    optionB: "Identificou-se dois suspeitos; tratam-se de reincidentes perigosos.",
    correctOption: "A",
    explanation:
      "'Identificar' é VTD sem preposição → dois suspeitos foram identificados ('Identificaram-se'). Já 'tratar-se DE' tem preposição → índice de indeterminação do sujeito, verbo travado no singular ('trata-se de')!",
    practiceKeyword: "trata-se",
  },
  {
    id: "duel-08",
    banca: "fgv",
    discipline: "Direito Administrativo",
    pairTitle: "Nova Lei de Improbidade (Lei 14.230/21)",
    scenario:
      "Agente policial bate viatura oficial por imprudência (excesso de velocidade injustificado), gerando dano ao erário, mas sem intenção deliberada de lesar o patrimônio. Responde por Improbidade Administrativa?",
    optionA: "Sim, o dano ao erário do Art. 10 admite modalidade culposa",
    optionB: "Não! A Lei 14.230 extinguiu toda improbidade culposa (exige dolo)",
    correctOption: "B",
    explanation:
      "Desde 2021 (Lei 14.230), não existe mais ato de improbidade culposo nem mesmo no dano ao erário (Art. 10). O servidor responde civil/administrativamente para ressarcir o conserto, mas NÃO por improbidade!",
    practiceKeyword: "improbidade",
  },
  {
    id: "duel-09",
    banca: "fgv",
    discipline: "Direito Constitucional",
    pairTitle: "Poderes da CPI vs. Reserva de Jurisdição",
    scenario:
      "Uma CPI estadual que investiga milícias decide, por maioria absoluta, determinar a escuta ao vivo (interceptação telefônica) de suspeitos. A ordem é:",
    optionA: "Válida, pois a CPI tem poderes de investigação próprios das autoridades judiciais",
    optionB: "Inconstitucional! Interceptação telefônica está sob reserva de jurisdição (só Juiz)",
    correctOption: "B",
    explanation:
      "A CPI pode quebrar sigilo de DADOS telefônicos (registros de chamadas passadas), bancário e fiscal, mas NUNCA determinar interceptação telefônica (Art. 5º, XII, CF — exclusivo de ordem judicial para investigação criminal/processo penal).",
    practiceKeyword: "comissão parlamentar",
  },
  {
    id: "duel-10",
    banca: "fgv",
    discipline: "Informática",
    pairTitle: "Assinatura Digital: Qual Chave Assina?",
    scenario:
      "Para assinar digitalmente um laudo pericial eletrônico garantindo autenticidade e não-repúdio, o perito utiliza:",
    optionA: "A sua própria Chave PRIVADA para assinar (e terceiros conferem com a Pública)",
    optionB: "A Chave PÚBLICA do juiz destinatário para assinar",
    correctOption: "A",
    explanation:
      "Na Assinatura Digital, quem assina usa sua CHAVE PRIVADA (só ele possui!) sobre o hash do arquivo, e qualquer pessoa confere com a chave pública do perito. A chave pública do destinatário só é usada quando se quer criptografar para SIGILO.",
    practiceKeyword: "assinatura digital",
  },
];
