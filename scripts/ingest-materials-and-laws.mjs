#!/usr/bin/env node
/**
 * Pipeline de Extração de Leis Abertas, Mineração de Incidência FGV & Ingestão Supabase
 * -------------------------------------------------------------------------------------
 * 1) Extrai dispositivos oficiais em Domínio Público (Portal da Legislação Planalto / LexML)
 *    aplicando grifos táticos automáticos (==trecho==) em exceções, prazos e gatilhos de prova.
 * 2) Opcionalmente minera a incidência real nas 58.336 questões FGV na tabela `questions`.
 * 3) Faz upsert em `public.law_articles` no Supabase (via SUPABASE_SERVICE_ROLE_KEY) e/ou
 *    gera `supabase/seed_extracted_laws.sql` pronto para colar no SQL Editor do Supabase!
 *
 * Exemplos de uso:
 *   npm run extract:laws
 *   npm run ingest:materials
 *   node scripts/ingest-materials-and-laws.mjs --extract-planalto --mine-incidence --push-supabase
 */

import fs from "node:fs";
import path from "node:path";

const STAGING_JSON = path.resolve("scripts/extracted-laws-staging.json");
const SEED_SQL_OUT = path.resolve("supabase/seed_extracted_laws.sql");

const args = new Set(process.argv.slice(2));
const shouldExtract = args.has("--extract-planalto") || args.size === 0;
const shouldMine = args.has("--mine-incidence") || args.has("--all");
const shouldPush = args.has("--push-supabase") || args.has("--all");

/**
 * Fontes Primárias Oficiais em Domínio Público (Portal da Legislação — Planalto)
 */
const PLANALTO_TARGETS = [
  {
    id: "ext-cf-art5-lxiii",
    discipline: "Direito Constitucional",
    diploma: "Constituição Federal de 1988",
    url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
    articleRef: "Art. 5º, LXIII e LXIV",
    title: "Direito ao Silêncio (Nemo Tenetur se Detegere) e Identificação dos Responsáveis",
    regex: /LXIII\s*-\s*o preso ser[\s\S]{20,380}?advogado;/i,
    fallbackText:
      "LXIII - o preso será informado de seus direitos, ==entre os quais o de permanecer calado==, sendo-lhe assegurada a assistência da família e de advogado;",
    examTrapNote:
      "A falta de advertência sobre o direito ao silêncio no momento da abordagem policial gera ilicitude da confissão informal obtida (STF Tema 1185 / Jurisprudência recente)!",
    practiceKeyword: "permanecer calado",
  },
  {
    id: "ext-cp-art14",
    discipline: "Direito Penal e Criminologia",
    diploma: "Código Penal (Decreto-Lei nº 2.848/1940)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm",
    articleRef: "Art. 14, I, II e Parágrafo Único",
    title: "Crime Consumado, Tentativa e Regra de Redução da Pena",
    regex: /Art\.\s*14\s*-\s*Diz-se o crime[\s\S]{30,520}?um a dois terços\./i,
    fallbackText:
      "Art. 14 - Diz-se o crime: I - consumado, quando nele se reúnem todos os elementos de sua definição legal; II - tentado, quando, iniciada a execução, ==não se consuma por circunstâncias alheias à vontade do agente==. Parágrafo único - ==Salvo disposição em contrário==, pune-se a tentativa com a pena correspondente ao crime consumado, ==diminuída de um a dois terços==.",
    examTrapNote:
      "O critério para escolher a fração de redução (1/3 a 2/3) é o iter criminis percorrido: quanto MAIS PRÓXIMO da consumação, MENOR a redução (1/3)!",
    practiceKeyword: "tentativa",
  },
  {
    id: "ext-cpp-art226",
    discipline: "Direito Processual Penal",
    diploma: "Código de Processo Penal (Decreto-Lei nº 3.689/1941)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm",
    articleRef: "Art. 226, I e II",
    title: "Procedimento Obrigatório de Reconhecimento de Pessoas (Nulidade STJ/STF)",
    regex: /Art\.\s*226\.\s*Quando houver necessidade[\s\S]{40,650}?semelhança,/i,
    fallbackText:
      "Art. 226. Quando houver necessidade de fazer-se o reconhecimento de pessoa, proceder-se-á pela seguinte forma: I - a pessoa que tiver de fazer o reconhecimento será convidada a ==descrever a pessoa que deva ser reconhecida==; II - a pessoa, cujo reconhecimento se pretender, será colocada, se possível, ==ao lado de outras que com ela tiverem qualquer semelhança==, convidando-se quem tiver de fazer o reconhecimento a apontá-la;",
    examTrapNote:
      "Para o STJ e o STF, o Art. 226 do CPP constitui garantia mínima cogente de validade da prova (e não mera recomendação), aplicando-se inclusive ao reconhecimento fotográfico!",
    practiceKeyword: "reconhecimento de pessoa",
  },
  {
    id: "ext-lei14133-art28",
    discipline: "Direito Administrativo",
    diploma: "Nova Lei de Licitações e Contratos (Lei nº 14.133/2021)",
    url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm",
    articleRef: "Art. 28, I a V",
    title: "As 5 Modalidades de Licitação (Extinção de Convite, Tomada de Preços e RDC)",
    regex: /Art\.\s*28\.\s*São modalidades de licitação:[\s\S]{20,320}?diálogo competitivo\./i,
    fallbackText:
      "Art. 28. São modalidades de licitação: I - ==pregão==; II - ==concorrência==; III - ==concurso==; IV - ==leilão==; V - ==diálogo competitivo==.",
    examTrapNote:
      "A Lei 14.133/2021 extinguiu definitivamente a Tomada de Preços e o Convite, e vedou a criação de outras modalidades ou a combinação entre elas (§ 2º)!",
    practiceKeyword: "diálogo competitivo",
  },
  {
    id: "ext-sus-lei8080-art7",
    discipline: "Legislação do SUS e Saúde Pública",
    diploma: "Lei Orgânica da Saúde (Lei nº 8.080/1990)",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l8080.htm",
    articleRef: "Art. 7º, I a IV",
    title: "Princípios Fundamentais do Sistema Único de Saúde (SUS)",
    regex: /Art\.\s*7º\s*As ações e serviços[\s\S]{30,680}?preconceitos ou privilégios de qualquer espécie;/i,
    fallbackText:
      "Art. 7º As ações e serviços públicos de saúde e os serviços privados contratados ou conveniados que integram o Sistema Único de Saúde (SUS) são desenvolvidos obedecendo aos seguintes princípios: I - ==universalidade de acesso== aos serviços de saúde em todos os níveis de assistência; II - ==integralidade de assistência==...; IV - ==igualdade da assistência à saúde, sem preconceitos ou privilégios de qualquer espécie==;",
    examTrapNote:
      "Na letra literal do Art. 7º da Lei 8.080/90 aparece a palavra 'IGUALDADE' da assistência (embora a doutrina e portarias do MS associem diretamente ao princípio da Equidade!).",
    practiceKeyword: "universalidade",
  },
];

function loadEnvLocal() {
  if (!fs.existsSync(".env.local")) return {};
  const raw = fs.readFileSync(".env.local", "utf8");
  return Object.fromEntries(
    raw
      .split(/\r?\n/)
      .filter((l) => l && !l.startsWith("#") && l.includes("="))
      .map((l) => {
        const idx = l.indexOf("=");
        return [
          l.slice(0, idx).trim(),
          l.slice(idx + 1).trim().replace(/^["']|["']$/g, ""),
        ];
      })
  );
}

function stripHtmlAndAutoHighlight(htmlSnippet) {
  const clean = htmlSnippet
    .replace(/<strike[\s\S]*?<\/strike>/gi, " ")
    .replace(/<s\b[\s\S]*?<\/s>/gi, " ")
    .replace(/<del[\s\S]*?<\/del>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  // Auto-grifa gatilhos clássicos de prova caso o texto bruto ainda não possua marcações ==
  if (clean.includes("==")) return clean;
  return clean.replace(
    /\b(salvo[^.;,]*|exceto[^.;,]*|vedad[oa][^.;,]*|não se consuma[^.;,]*|permanecer calado|um a dois terços|diálogo competitivo|universalidade de acesso|integralidade de assistência)\b/gi,
    "==$1=="
  );
}

async function fetchPlanaltoExtract(target) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);
    const res = await fetch(target.url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (GabaritoLivre OpenSource Legal Extractor)",
      },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return target.fallbackText;

    const buf = await res.arrayBuffer();
    const contentType = res.headers.get("content-type") || "";
    const charset = contentType.toLowerCase().includes("iso-8859-1")
      ? "latin1"
      : "utf-8";
    const html = new TextDecoder(charset).decode(buf);
    const plainCandidate = stripHtmlAndAutoHighlight(html);
    const match = plainCandidate.match(target.regex);
    if (match && match[0]) {
      return stripHtmlAndAutoHighlight(match[0]);
    }
  } catch {
    // Sem rede ou bloqueio temporário -> usa texto auditado offline
  }
  return target.fallbackText;
}

async function mineIncidenceFromSupabase(env, discipline, keyword) {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key || !keyword) return null;

  try {
    const qUrl = `${url}/rest/v1/questions?select=question_hash&discipline=eq.${encodeURIComponent(
      discipline
    )}&statement=ilike.*${encodeURIComponent(keyword)}*&limit=1`;
    const res = await fetch(qUrl, {
      method: "HEAD",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: "count=planned",
      },
    });
    const range = res.headers.get("content-range"); // ex: "0-0/148" ou "*/0"
    if (range && range.includes("/")) {
      const countPart = Number(range.split("/")[1]);
      if (!Number.isNaN(countPart)) return countPart;
    }
  } catch {
    // Ignora falha de rede
  }
  return null;
}

function sqlEscape(str) {
  return String(str ?? "").replace(/'/g, "''");
}

function generateSeedSql(items) {
  const header = `-- ============================================================================
-- Gabarito Livre — Seed Automático de Dispositivos Legais Extraídos & Grifados
-- Gerado por scripts/ingest-materials-and-laws.mjs
-- ============================================================================

insert into public.law_articles (
  id, discipline, diploma, article_ref, title, raw_text, exam_trap_note, incidence_count, official_url, practice_keyword
) values
`;

  const values = items
    .map(
      (it) => `(
  '${sqlEscape(it.id)}',
  '${sqlEscape(it.discipline)}',
  '${sqlEscape(it.diploma)}',
  '${sqlEscape(it.articleRef)}',
  '${sqlEscape(it.title)}',
  '${sqlEscape(it.rawText)}',
  '${sqlEscape(it.examTrapNote)}',
  ${Number(it.incidenceCount || 25)},
  '${sqlEscape(it.officialUrl)}',
  '${sqlEscape(it.practiceKeyword)}'
)`
    )
    .join(",\n");

  const footer = `
on conflict (id) do update set
  raw_text = excluded.raw_text,
  exam_trap_note = excluded.exam_trap_note,
  incidence_count = excluded.incidence_count,
  updated_at = now();
`;

  return header + values + footer;
}

async function pushToSupabase(env, items) {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    console.log(
      "[Ingestão] SUPABASE_SERVICE_ROLE_KEY não definida em .env.local — pulando upsert HTTP direto (use o arquivo supabase/seed_extracted_laws.sql gerado no SQL Editor)."
    );
    return;
  }

  const payload = items.map((it) => ({
    id: it.id,
    discipline: it.discipline,
    diploma: it.diploma,
    article_ref: it.articleRef,
    title: it.title,
    raw_text: it.rawText,
    exam_trap_note: it.examTrapNote,
    incidence_count: it.incidenceCount,
    official_url: it.officialUrl,
    practice_keyword: it.practiceKeyword,
  }));

  const res = await fetch(`${url}/rest/v1/law_articles?on_conflict=id`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: "resolution=merge-duplicates",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Falha ao enviar para law_articles (HTTP ${res.status}): ${txt}`);
  }
  console.log(
    `[Ingestão] Upsert concluído com sucesso em public.law_articles (${payload.length} dispositivos)!`
  );
}

async function main() {
  const env = loadEnvLocal();
  const extracted = [];

  console.log(
    `[Materiais & Leis] Iniciando pipeline (${PLANALTO_TARGETS.length} alvos oficiais)...`
  );

  for (const target of PLANALTO_TARGETS) {
    const rawText = shouldExtract
      ? await fetchPlanaltoExtract(target)
      : target.fallbackText;

    let incidenceCount = 48;
    if (shouldMine) {
      const liveCount = await mineIncidenceFromSupabase(
        env,
        target.discipline,
        target.practiceKeyword
      );
      if (liveCount !== null && liveCount > 0) {
        incidenceCount = liveCount;
      }
    }

    extracted.push({
      id: target.id,
      discipline: target.discipline,
      diploma: target.diploma,
      articleRef: target.articleRef,
      title: target.title,
      rawText,
      examTrapNote: target.examTrapNote,
      incidenceCount,
      officialUrl: target.url,
      practiceKeyword: target.practiceKeyword,
    });
  }

  fs.writeFileSync(STAGING_JSON, JSON.stringify(extracted, null, 2) + "\n", "utf8");
  fs.writeFileSync(SEED_SQL_OUT, generateSeedSql(extracted), "utf8");

  console.log(`[Materiais & Leis] Staging salvo em: ${STAGING_JSON}`);
  console.log(`[Materiais & Leis] Seed SQL gerado em: ${SEED_SQL_OUT}`);

  if (shouldPush) {
    await pushToSupabase(env, extracted);
  }
}

main().catch((err) => {
  console.error("[Materiais & Leis] Erro:", err.message);
  process.exit(1);
});
