-- ============================================================================
-- Gabarito Livre — Seed Automático de Dispositivos Legais Extraídos & Grifados
-- Gerado por scripts/ingest-materials-and-laws.mjs
-- ============================================================================

insert into public.law_articles (
  id, discipline, diploma, article_ref, title, raw_text, exam_trap_note, incidence_count, official_url, practice_keyword
) values
(
  'ext-cf-art5-lxiii',
  'Direito Constitucional',
  'Constituição Federal de 1988',
  'Art. 5º, LXIII e LXIV',
  'Direito ao Silêncio (Nemo Tenetur se Detegere) e Identificação dos Responsáveis',
  'LXIII - o preso será informado de seus direitos, ==entre os quais o de permanecer calado==, sendo-lhe assegurada a assistência da família e de advogado;',
  'A falta de advertência sobre o direito ao silêncio no momento da abordagem policial gera ilicitude da confissão informal obtida (STF Tema 1185 / Jurisprudência recente)!',
  48,
  'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
  'permanecer calado'
),
(
  'ext-cp-art14',
  'Direito Penal e Criminologia',
  'Código Penal (Decreto-Lei nº 2.848/1940)',
  'Art. 14, I, II e Parágrafo Único',
  'Crime Consumado, Tentativa e Regra de Redução da Pena',
  'Art. 14 - Diz-se o crime: I - consumado, quando nele se reúnem todos os elementos de sua definição legal; II - tentado, quando, iniciada a execução, ==não se consuma por circunstâncias alheias à vontade do agente==. Parágrafo único - ==Salvo disposição em contrário==, pune-se a tentativa com a pena correspondente ao crime consumado, ==diminuída de um a dois terços==.',
  'O critério para escolher a fração de redução (1/3 a 2/3) é o iter criminis percorrido: quanto MAIS PRÓXIMO da consumação, MENOR a redução (1/3)!',
  48,
  'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
  'tentativa'
),
(
  'ext-cpp-art226',
  'Direito Processual Penal',
  'Código de Processo Penal (Decreto-Lei nº 3.689/1941)',
  'Art. 226, I e II',
  'Procedimento Obrigatório de Reconhecimento de Pessoas (Nulidade STJ/STF)',
  'Art. 226. Quando houver necessidade de fazer-se o reconhecimento de pessoa, proceder-se-á pela seguinte forma: I - a pessoa que tiver de fazer o reconhecimento será convidada a ==descrever a pessoa que deva ser reconhecida==; II - a pessoa, cujo reconhecimento se pretender, será colocada, se possível, ==ao lado de outras que com ela tiverem qualquer semelhança==, convidando-se quem tiver de fazer o reconhecimento a apontá-la;',
  'Para o STJ e o STF, o Art. 226 do CPP constitui garantia mínima cogente de validade da prova (e não mera recomendação), aplicando-se inclusive ao reconhecimento fotográfico!',
  48,
  'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm',
  'reconhecimento de pessoa'
),
(
  'ext-lei14133-art28',
  'Direito Administrativo',
  'Nova Lei de Licitações e Contratos (Lei nº 14.133/2021)',
  'Art. 28, I a V',
  'As 5 Modalidades de Licitação (Extinção de Convite, Tomada de Preços e RDC)',
  'Art. 28. São modalidades de licitação: I - ==pregão==; II - ==concorrência==; III - ==concurso==; IV - ==leilão==; V - ==diálogo competitivo==.',
  'A Lei 14.133/2021 extinguiu definitivamente a Tomada de Preços e o Convite, e vedou a criação de outras modalidades ou a combinação entre elas (§ 2º)!',
  48,
  'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm',
  'diálogo competitivo'
),
(
  'ext-sus-lei8080-art7',
  'Legislação do SUS e Saúde Pública',
  'Lei Orgânica da Saúde (Lei nº 8.080/1990)',
  'Art. 7º, I a IV',
  'Princípios Fundamentais do Sistema Único de Saúde (SUS)',
  'Art. 7º As ações e serviços públicos de saúde e os serviços privados contratados ou conveniados que integram o Sistema Único de Saúde (SUS) são desenvolvidos obedecendo aos seguintes princípios: I - ==universalidade de acesso== aos serviços de saúde em todos os níveis de assistência; II - ==integralidade de assistência==...; IV - ==igualdade da assistência à saúde, sem preconceitos ou privilégios de qualquer espécie==;',
  'Na letra literal do Art. 7º da Lei 8.080/90 aparece a palavra ''IGUALDADE'' da assistência (embora a doutrina e portarias do MS associem diretamente ao princípio da Equidade!).',
  48,
  'https://www.planalto.gov.br/ccivil_03/leis/l8080.htm',
  'universalidade'
)
on conflict (id) do update set
  raw_text = excluded.raw_text,
  exam_trap_note = excluded.exam_trap_note,
  incidence_count = excluded.incidence_count,
  updated_at = now();
