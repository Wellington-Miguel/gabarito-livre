import type { BancaFlowchart } from "@/types/banca";

export const FGV_FLOWCHARTS: BancaFlowchart[] = [
  {
    id: "flow-cpp-busca-domiciliar",
    banca: "fgv",
    title: "Legalidade da Entrada Policial em Domicílio Sem Mandado",
    subtitle:
      "Árvore de decisão baseada no Art. 5º, XI da CF + Tema 280 STF e HC 598.051 STJ (recordista na FGV)",
    discipline: "Direito Processual Penal",
    careerTags: ["policial"],
    estimatedMinutes: 3,
    rootNodeId: "start",
    nodes: {
      start: {
        id: "start",
        type: "question",
        title: "1. Há mandado judicial válido sendo cumprido DURANTE O DIA?",
        description:
          "Verifique primeiro se a guarnição possui ordem judicial específica de busca e apreensão e o horário da diligência.",
        options: [
          { label: "Sim, mandado válido durante o dia", nextNodeId: "res_licita_mandado", badge: "Regra Geral" },
          { label: "Tem mandado, mas já é NOITE", nextNodeId: "q_emergencia_noite", badge: "Cuidado" },
          { label: "NÃO há mandado judicial", nextNodeId: "q_consentimento" },
        ],
      },
      q_emergencia_noite: {
        id: "q_emergencia_noite",
        type: "question",
        title: "2. Há situação atual de Flagrante Delito, Desastre ou Socorro?",
        description:
          "Durante a noite, nem mesmo o mandado judicial autoriza o ingresso forçado sem uma das exceções constitucionais.",
        options: [
          { label: "Sim (desastre, socorro ou flagrante com fundadas razões)", nextNodeId: "q_fundadas_razoes" },
          { label: "Não, apenas cumprimento ordinário do mandado à noite", nextNodeId: "res_ilicita_noite" },
        ],
      },
      q_consentimento: {
        id: "q_consentimento",
        type: "question",
        title: "2. Houve consentimento LIVRE do morador comprovado em vídeo/áudio ou escrito?",
        description:
          "Segundo o STJ (HC 598.051), cabe ao Estado provar a voluntariedade do consentimento (sem coação/intimidação armada) com registro audiovisual/documental.",
        options: [
          { label: "Sim, consentimento livre e registrado", nextNodeId: "res_licita_consentimento" },
          { label: "Não houve consentimento (ou palavra isolada dos policiais sem registro)", nextNodeId: "q_desastre_socorro" },
        ],
      },
      q_desastre_socorro: {
        id: "q_desastre_socorro",
        type: "question",
        title: "3. Trata-se de Desastre ou Prestação de Socorro imediato (ex: gritos de violência doméstica)?",
        description:
          "Gritos de socorro ou incêndio/desabamento autorizam entrada imediata a qualquer hora do dia ou da noite.",
        options: [
          { label: "Sim, socorro real ou desastre", nextNodeId: "res_licita_socorro" },
          { label: "Não, a equipe suspeita de crime permanente (tráfico / arma)", nextNodeId: "q_fundadas_razoes" },
        ],
      },
      q_fundadas_razoes: {
        id: "q_fundadas_razoes",
        type: "question",
        title: "4. Qual era a base ANTERIOR ao ingresso para suspeitar de flagrante no imóvel?",
        description:
          "O STF (Tema 280) exige 'fundadas razões' aferidas ANTES de entrar (não vale justificar apenas porque achou droga lá dentro!).",
        options: [
          {
            label: "Apenas denúncia anônima, nervosismo, fuga ao ver viatura ou 'faro policial'",
            nextNodeId: "res_ilicita_sem_fundamento",
            badge: "Pegadinha FGV",
          },
          {
            label: "Campana prévia, visualização externa da venda/arma, cão farejador na rua ou monitoramento objetivo",
            nextNodeId: "res_licita_flagrante",
            badge: "Fundadas Razões",
          },
        ],
      },
      res_licita_mandado: {
        id: "res_licita_mandado",
        type: "result",
        title: "Busca Domiciliar LÍCITA (Cumprimento de Mandado Diurno)",
        description:
          "Cumpridos os requisitos do Art. 240 e seguintes do CPP durante o dia, a diligência e as provas colhidas são plenamente válidas.",
        verdictTitle: "PROVA VÁLIDA",
        fgvTrapNote:
          "Mandados genéricos/coletivos ('varredura em toda uma rua ou comunidade sem individualizar casas') são NULOS segundo o STJ!",
        practiceKeyword: "busca domiciliar",
        tone: "emerald",
      },
      res_ilicita_noite: {
        id: "res_ilicita_noite",
        type: "result",
        title: "Ingresso ILÍCITO + Possível Abuso de Autoridade (Art. 22, §1º, III)",
        description:
          "Cumprir mandado judicial à noite (ou entre 21h e 5h na Lei de Abuso de Autoridade) sem flagrante/socorro/desastre viola o Art. 5º, XI da CF e contamina todas as provas derivadas.",
        verdictTitle: "PROVA ILÍCITA (NULA)",
        fgvTrapNote:
          "Na Lei 13.869/19 (Art. 22, §1º, III), cumprir mandado de busca domiciliar após as 21h ou antes das 5h configura crime de abuso de autoridade!",
        practiceKeyword: "inviolável o domicílio",
        tone: "rose",
      },
      res_licita_consentimento: {
        id: "res_licita_consentimento",
        type: "result",
        title: "Ingresso LÍCITO por Consentimento Válido e Documentado",
        description:
          "O titular do domicílio abriu mão voluntariamente da inviolabilidade, com comprovação idônea pelo Estado.",
        verdictTitle: "PROVA VÁLIDA",
        fgvTrapNote:
          "Se o suspeito já estava algemado na calçada cercado por fuzis e 'autorizou verbalmente' sem gravação, o STJ e a FGV consideram o consentimento VICIADO/INVÁLIDO!",
        practiceKeyword: "consentimento do morador",
        tone: "emerald",
      },
      res_licita_socorro: {
        id: "res_licita_socorro",
        type: "result",
        title: "Ingresso LÍCITO (Exceção Constitucional de Socorro / Desastre)",
        description:
          "Qualquer hora do dia ou da noite: se no interior forem encontrados objetos ilícitos à vista (encontro fortuito / plain view), a apreensão também é válida.",
        verdictTitle: "DILIGÊNCIA LEGÍTIMA",
        fgvTrapNote:
          "Em violência doméstica com pedido de socorro audível da rua, há simultaneamente prestação de socorro e flagrante delito.",
        practiceKeyword: "prestar socorro",
        tone: "emerald",
      },
      res_ilicita_sem_fundamento: {
        id: "res_ilicita_sem_fundamento",
        type: "result",
        title: "Busca ILÍCITA — Ausência de Justa Causa Prévia (Teoria dos Frutos da Árvore Envenenada)",
        description:
          "Mesmo que os policiais encontrem 50 kg de cocaína dentro da casa, a entrada sem fundadas razões prévias anula a apreensão e relaxa/tranca a prisão!",
        verdictTitle: "PROVA ILÍCITA (STF/STJ)",
        fgvTrapNote:
          "Este é o caso concreto Nº 1 em Processo Penal na FGV nos últimos 4 anos: 'indivíduo correu para dentro de casa ao ver a viatura'. Sem elemento objetivo prévio, é NULO!",
        practiceKeyword: "fundadas razões",
        tone: "rose",
      },
      res_licita_flagrante: {
        id: "res_licita_flagrante",
        type: "result",
        title: "Ingresso LÍCITO em Crime Permanente com Fundadas Razões",
        description:
          "Tráfico de drogas (guardar/ter em depósito) e posse irregular/ilegal de arma são crimes permanentes: havendo elementos objetivos prévios documentados no auto, dispensa-se mandado a qualquer hora.",
        verdictTitle: "FLAGRANTE VÁLIDO",
        fgvTrapNote:
          "As razões devem ser justificadas a posteriori nos autos, sob pena de responsabilidade disciplinar, civil e penal.",
        practiceKeyword: "crime permanente",
        tone: "emerald",
      },
    },
  },
  {
    id: "flow-penal-iter-criminis",
    banca: "fgv",
    title: "Iter Criminis: Tentativa, Desistência ou Arrependimento?",
    subtitle:
      "Classifique em segundos qualquer narrativa policial de execução interrompida na FGV (Arts. 14 a 17 do CP)",
    discipline: "Direito Penal e Criminologia",
    careerTags: ["policial"],
    estimatedMinutes: 3,
    rootNodeId: "start",
    nodes: {
      start: {
        id: "start",
        type: "question",
        title: "1. O meio era ABSOLUTAMENTE ineficaz ou o objeto ABSOLUTAMENTE impróprio?",
        description:
          "Ex.: Atirar em cadáver achando que dormia, ou tentar envenenar com açúcar puro.",
        options: [
          { label: "Sim, ineficácia/impropriedade ABSOLUTA", nextNodeId: "res_impossivel" },
          { label: "Não (era idôneo ou apenas relativamente ineficaz, ex: arma falhou)", nextNodeId: "q_consumou" },
        ],
      },
      q_consumou: {
        id: "q_consumou",
        type: "question",
        title: "2. O crime chegou a se CONSUMAR (reuniu todos os elementos do tipo)?",
        description:
          "Verifique se o resultado naturalístico (ou a inversão da posse tranquila/imediata no furto/roubo — Súmula 582 STJ) já ocorreu.",
        options: [
          { label: "NÃO se consumou", nextNodeId: "q_motivo_nao_consumacao" },
          { label: "SIM, já se consumou, mas o agente reparou o dano depois", nextNodeId: "q_arrependimento_posterior" },
        ],
      },
      q_motivo_nao_consumacao: {
        id: "q_motivo_nao_consumacao",
        type: "question",
        title: "3. Por que o resultado NÃO se consumou?",
        description:
          "Aplique a Fórmula de Frank: a interrupção veio de fator externo ou da vontade do próprio agente?",
        options: [
          {
            label: "Circunstâncias ALHEIAS à vontade (polícia chegou, vítima reagiu, munição travou)",
            nextNodeId: "res_tentativa",
          },
          {
            label: "Por VONTADE PRÓPRIA do agente (mesmo que aconselhado por terceiro)",
            nextNodeId: "q_esgotou_atos",
          },
        ],
      },
      q_esgotou_atos: {
        id: "q_esgotou_atos",
        type: "question",
        title: "4. O agente ainda tinha meios para continuar ou JÁ havia esgotado os atos executórios?",
        description:
          "Ex.: Ainda restavam balas no tambor vs. descarregou tudo/deu o veneno e depois aplicou o antídoto salvando a vítima.",
        options: [
          { label: "Podia prosseguir, mas parou no meio ('posso, mas não quero')", nextNodeId: "res_desistencia" },
          { label: "Já esgotou tudo, agiu ativamente para impedir o resultado e CONSEGUIU salvá-la", nextNodeId: "res_arrep_eficaz" },
        ],
      },
      q_arrependimento_posterior: {
        id: "q_arrependimento_posterior",
        type: "question",
        title: "5. O crime foi SEM violência/grave ameaça à pessoa E reparou até o RECEBIMENTO da denúncia?",
        description:
          "Cheque os requisitos cumulativos do Art. 16 do CP (ex: furto ou estelionato vs. roubo).",
        options: [
          { label: "Sim, sem violência/ameaça e reparação integral ANTES do recebimento da denúncia", nextNodeId: "res_arrep_posterior" },
          { label: "Teve violência/ameaça (ex: roubo) ou devolveu SÓ DEPOIS do recebimento da denúncia", nextNodeId: "res_atenuante" },
        ],
      },
      res_impossivel: {
        id: "res_impossivel",
        type: "result",
        title: "CRIME IMPOSSÍVEL (Art. 17 do CP — Tentativa Inidônea)",
        description:
          "Não se pune nem a tentativa! O Código Penal adota a Teoria Objetiva Temperada (se a ineficácia for apenas RELATIVA — ex: sistema de monitoramento/vigilância em supermercado conforme Súmula 567 STJ — HÁ TENTATIVA!).",
        verdictTitle: "FATO ATÍPICO (ART. 17 CP)",
        fgvTrapNote:
          "Súmula 567 STJ na FGV: câmeras e seguranças de loja NÃO tornam o furto absolutamente impossível → responde por furto tentado!",
        practiceKeyword: "crime impossível",
        tone: "amber",
      },
      res_tentativa: {
        id: "res_tentativa",
        type: "result",
        title: "CRIME TENTADO (Art. 14, II, do CP)",
        description:
          "Pena do crime consumado diminuída de 1/3 a 2/3 conforme o iter criminis percorrido (quanto mais perto da consumação, menor a redução!).",
        verdictTitle: "TENTATIVA PUNÍVEL",
        fgvTrapNote:
          "Contravenções penais e crimes culposos (salvo culpa imprópria), habituais e preterdolosos NÃO admitem tentativa!",
        practiceKeyword: "tentativa",
        tone: "blue",
      },
      res_desistencia: {
        id: "res_desistencia",
        type: "result",
        title: "DESISTÊNCIA VOLUNTÁRIA (Art. 15, 1ª parte — Ponte de Ouro)",
        description:
          "Exclui a tipicidade da tentativa! O agente responde SOMENTE pelos atos já praticados (ex: invasão de domicílio ou lesão corporal).",
        verdictTitle: "SÓ ATOS JÁ PRATICADOS",
        fgvTrapNote:
          "Se o agente fugiu porque ouviu sirene da viatura se aproximando, NÃO é voluntária → é TENTATIVA!",
        practiceKeyword: "desistência voluntária",
        tone: "emerald",
      },
      res_arrep_eficaz: {
        id: "res_arrep_eficaz",
        type: "result",
        title: "ARREPENDIMENTO EFICAZ (Art. 15, 2ª parte — Resipiscência)",
        description:
          "Como conseguiu impedir o resultado morte/consumação, responde apenas pelos atos já praticados (ex: lesão corporal). Atenção: se apesar do socorro a vítima MORRER, responde por homicídio consumado (com atenuante do Art. 65, III, 'b')!",
        verdictTitle: "SÓ ATOS JÁ PRATICADOS",
        fgvTrapNote:
          "O arrependimento precisa ser EFICAZ: tentar salvar e falhar não afasta o crime consumado!",
        practiceKeyword: "arrependimento eficaz",
        tone: "emerald",
      },
      res_arrep_posterior: {
        id: "res_arrep_posterior",
        type: "result",
        title: "ARREPENDIMENTO POSTERIOR (Art. 16 do CP — Ponte de Prata)",
        description:
          "Causa obrigatória de diminuição de pena de 1/3 a 2/3! Exige reparação voluntária do dano ou restituição da coisa ATÉ O RECEBIMENTO (não oferecimento!) da denúncia ou queixa.",
        verdictTitle: "REDUÇÃO DE 1/3 A 2/3",
        fgvTrapNote:
          "Pegadinha FGV: em cheque sem fundos pago antes do recebimento da denúncia, Súmula 554 do STF obstava justa causa, mas em estelionato comum aplica-se Art. 16 CP!",
        practiceKeyword: "arrependimento posterior",
        tone: "emerald",
      },
      res_atenuante: {
        id: "res_atenuante",
        type: "result",
        title: "Mera ATENUANTE GENÉRICA (Art. 65, III, 'b', do CP)",
        description:
          "Se reparou o dano APÓS o recebimento da denúncia (mas antes do julgamento) ou em crime com violência/ameaça, não cabe Art. 16, restando apenas atenuante na 2ª fase da dosimetria.",
        verdictTitle: "ATENUANTE NA 2ª FASE",
        fgvTrapNote:
          "No Peculato CULPOSO, reparar o dano antes da sentença irrecorrível EXTINGUE a punibilidade (Art. 312 §3º CP)!",
        practiceKeyword: "peculato culposo",
        tone: "amber",
      },
    },
  },
  {
    id: "flow-pt-particula-se-que",
    banca: "fgv",
    title: "Diagnóstico Cirúrgico das Funções do 'SE' e do 'QUE'",
    subtitle:
      "Resolva questões de análise sintática e transposição de voz verbal da FGV sem decorar tabelas gigantes",
    discipline: "Língua Portuguesa",
    careerTags: ["policial", "geral"],
    estimatedMinutes: 3,
    rootNodeId: "start",
    nodes: {
      start: {
        id: "start",
        type: "question",
        title: "1. Qual palavra a questão da FGV destacou para comparação entre alternativas?",
        description: "Escolha a partícula alvo do enunciado.",
        options: [
          { label: "Palavra 'SE' acoplada a verbo (ex: 'Analisam-se provas' / 'Precisa-se de peritos')", nextNodeId: "q_se_preposicao" },
          { label: "Palavra 'QUE' introduzindo oração (Conjunção Integrante vs. Pronome Relativo)", nextNodeId: "q_que_isso" },
        ],
      },
      q_se_preposicao: {
        id: "q_se_preposicao",
        type: "question",
        title: "2. Tente passar para a Voz Passiva Analítica ('X é analisado'). Dá certo e NÃO há preposição antes do termo?",
        description:
          "Teste prático: 'Analisaram-se os laudos' → 'Os laudos foram analisados'. Faz sentido?",
        options: [
          {
            label: "SIM! Vira 'foram analisados' (Verbo Transitivo Direto sem preposição)",
            nextNodeId: "res_se_pa",
            badge: "Pluraliza!",
          },
          {
            label: "NÃO! Tem preposição ('Precisa-se DE peritos') ou o verbo é intransitivo/ligação ('Vive-se bem')",
            nextNodeId: "res_se_iis",
            badge: "Singular!",
          },
        ],
      },
      q_que_isso: {
        id: "q_que_isso",
        type: "question",
        title: "2. Troque a oração inteira iniciada por 'QUE' pela palavra 'ISSO'. A frase continua perfeita?",
        description:
          "Ex.: 'O delegado afirmou QUE o álibi era falso' → 'O delegado afirmou ISSO'.",
        options: [
          { label: "SIM! Substitui perfeitamente por 'ISSO' (ou 'DISSO')", nextNodeId: "res_que_integrante" },
          { label: "NÃO! O 'QUE' retoma um substantivo anterior e pode ser trocado por 'O QUAL / A QUAL'", nextNodeId: "res_que_relativo" },
        ],
      },
      res_se_pa: {
        id: "res_se_pa",
        type: "result",
        title: "Pronome Apassivador (PA) — Sujeito Paciente Expresso!",
        description:
          "O termo sem preposição É O SUJEITO PACIENTE e o verbo OBRIGATORIAMENTE concorda com ele no plural ('Apreenderam-se duas armas' = Duas armas foram apreendidas).",
        verdictTitle: "PARTÍCULA APASSIVADORA",
        fgvTrapNote:
          "Erro clássico cobrado pela FGV: 'Aluga-se salas' (ERRADO! O certo é 'Alugam-se salas').",
        practiceKeyword: "voz passiva",
        tone: "emerald",
      },
      res_se_iis: {
        id: "res_se_iis",
        type: "result",
        title: "Índice de Indeterminação do Sujeito (IIS) — Verbo Travado na 3ª do Singular!",
        description:
          "Com Verbo Transitivo Indireto ('Confia-se nos investigadores'), Intransitivo ('Morre-se de frio') ou de Ligação ('É-se feliz'), o sujeito é INDETERMINADO e o verbo fica SEMPRE no singular!",
        verdictTitle: "ÍNDICE DE INDETERMINAÇÃO",
        fgvTrapNote:
          "Nunca pluralize 'Precisam-se de policiais' ou 'Tratam-se de crimes graves' → o correto é SEMPRE 'Trata-se de crimes graves'!",
        practiceKeyword: "trata-se",
        tone: "blue",
      },
      res_que_integrante: {
        id: "res_que_integrante",
        type: "result",
        title: "CONJUNÇÃO INTEGRANTE — Introduz Oração Subordinada Substantiva",
        description:
          "Não exerce função sintática dentro da oração; apenas liga a oração principal à substantiva ('É necessário ISSO' = Subjetiva; 'Afirmou ISSO' = Objetiva Direta).",
        verdictTitle: "CONJUNÇÃO INTEGRANTE",
        fgvTrapNote:
          "Se vier 'tão/tanto/tamanho ... QUE', cuidado: é Conjunção Subordinativa CONSECUTIVA (indica consequência, não troca por ISSO)!",
        practiceKeyword: "conjunção integrante",
        tone: "emerald",
      },
      res_que_relativo: {
        id: "res_que_relativo",
        type: "result",
        title: "PRONOME RELATIVO — Introduz Oração Subordinada Adjetiva",
        description:
          "Retoma antecedente (coesão anafórica). Atenção às VÍRGULAS na FGV: SEM vírgula = Adjetiva Restritiva (limita a um subgrupo); COM vírgula = Adjetiva Explicativa (generaliza para todos)!",
        verdictTitle: "PRONOME RELATIVO",
        fgvTrapNote:
          "Tirar ou pôr vírgula antes de pronome relativo MUDE O SENTIDO na FGV ('Os policiais que estavam de folga...' vs. 'Os policiais, que estavam de folga...').",
        practiceKeyword: "pronome relativo",
        tone: "amber",
      },
    },
  },
  {
    id: "flow-rlm-proposicoes",
    banca: "fgv",
    title: "Árvore Rápida de Negação e Equivalência Lógica (RLM FGV)",
    subtitle:
      "Identifique o conectivo da frase do enunciado e chegue à alternativa exata sem montar tabela-verdade",
    discipline: "Raciocínio Lógico-Matemático",
    careerTags: ["policial", "geral"],
    estimatedMinutes: 2,
    rootNodeId: "start",
    nodes: {
      start: {
        id: "start",
        type: "question",
        title: "1. O enunciado da FGV pediu a NEGAÇÃO ou uma frase EQUIVALENTE?",
        description: "Primeiro passo obrigatório: nunca confunda os dois comandos!",
        options: [
          { label: "Pediu a NEGAÇÃO ('É falso que...', 'Não é verdade que...')", nextNodeId: "q_neg_conectivo", badge: "Negação" },
          { label: "Pediu uma proposição LOGICAMENTE EQUIVALENTE", nextNodeId: "q_eq_conectivo", badge: "Equivalência" },
        ],
      },
      q_neg_conectivo: {
        id: "q_neg_conectivo",
        type: "question",
        title: "2. Qual é a estrutura da frase original que você precisa NEGAR?",
        description: "Identifique o operador principal da frase.",
        options: [
          { label: "Condicional: 'Se P, então Q' (ou 'Quem P, Q')", nextNodeId: "res_neg_condicional" },
          { label: "Conjunção 'P e Q' ou Disjunção 'P ou Q' (Leis de De Morgan)", nextNodeId: "res_neg_demorgan" },
          { label: "Quantificador: 'Todo A é B' ou 'Nenhum A é B'", nextNodeId: "res_neg_quantificador" },
        ],
      },
      q_eq_conectivo: {
        id: "q_eq_conectivo",
        type: "question",
        title: "2. A frase original é uma Condicional ('Se P, então Q') ou uma Disjunção ('P ou Q')?",
        description: "As duas transformações campeãs da FGV.",
        options: [
          { label: "É 'Se P, então Q' (procure nas alternativas outro 'Se... então' ou um 'OU')", nextNodeId: "res_eq_condicional" },
          { label: "É 'Não P ou Q' / 'P ou Q' e as alternativas estão em 'Se... então'", nextNodeId: "res_eq_disjuncao" },
        ],
      },
      res_neg_condicional: {
        id: "res_neg_condicional",
        type: "result",
        title: "Regra do MANÉ: Mantém a 1ª E Nega a 2ª → (P e NÃO Q)",
        description:
          "Troque o 'Se... então' pelo conectivo 'E' (mas/porém), mantenha a causa intacta e negue o consequente! Ex: Negar 'Se chove, a pista escorrega' = 'Chove E a pista NÃO escorrega'.",
        verdictTitle: "P ∧ ~Q",
        fgvTrapNote:
          "Elimine na hora qualquer alternativa que comece com 'Se...' quando o comando pedir a NEGAÇÃO de uma condicional!",
        practiceKeyword: "negação",
        tone: "emerald",
      },
      res_neg_demorgan: {
        id: "res_neg_demorgan",
        type: "result",
        title: "Leis de De Morgan: Nega TUDO e inverte 'E' ↔ 'OU'",
        description:
          "• Negar (P e Q) → (~P OU ~Q)\n• Negar (P ou Q) → (~P E ~Q) [que a FGV costuma escrever como 'Nem P, nem Q'!]",
        verdictTitle: "NEGA AMBAS + TROCA E/OU",
        fgvTrapNote:
          "'Nem A nem B' na língua portuguesa é exatamente (~A ∧ ~B) — a negação perfeita de 'A ou B'!",
        practiceKeyword: "falso afirmar",
        tone: "blue",
      },
      res_neg_quantificador: {
        id: "res_neg_quantificador",
        type: "result",
        title: "Quebra do Universal com Particular ('Algum / Pelo menos um')",
        description:
          "• Negar 'TODO A é B' → 'Algum A NÃO é B' (Pelo menos um A não é B).\n• Negar 'NENHUM A é B' → 'Algum A É B' (Existe A que é B).",
        verdictTitle: "PEA + NÃO / ALGUM É",
        fgvTrapNote:
          "Jamais marque 'Nenhum' como negação de 'Todo'!",
        practiceKeyword: "pelo menos um",
        tone: "amber",
      },
      res_eq_condicional: {
        id: "res_eq_condicional",
        type: "result",
        title: "Duas Equivalências Oficiais de (P → Q)",
        description:
          "1ª Opção (Contrapositiva): 'Se NÃO Q, então NÃO P' (~Q → ~P) — inverte a ordem e nega as duas.\n2ª Opção (Disjunção / Neymar): 'NÃO P ou Q' (~P ∨ Q) — nega a primeira OU mantém a segunda.",
        verdictTitle: "(~Q → ~P)  ou  (~P ∨ Q)",
        fgvTrapNote:
          "A FGV adora disfarçar (P → Q) como 'Todo P é Q' ou 'P é condição suficiente para Q'!",
        practiceKeyword: "logicamente equivalente",
        tone: "emerald",
      },
      res_eq_disjuncao: {
        id: "res_eq_disjuncao",
        type: "result",
        title: "Transformar 'P ou Q' em Condicional: 'Se NÃO P, então Q'",
        description:
          "Ex.: 'O investigado entrega a senha OU o perito quebra a criptografia' equivale a 'Se o investigado NÃO entrega a senha, então o perito quebra a criptografia'!",
        verdictTitle: "~P → Q",
        fgvTrapNote:
          "Vale para os dois lados (pois o OU é comutativo): também equivale a 'Se o perito NÃO quebra, o investigado entrega'.",
        practiceKeyword: "equivalente",
        tone: "emerald",
      },
    },
  },
];
