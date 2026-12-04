#!/usr/bin/env node
/**
 * Gerador Local Gratuito de Flashcards Táticos para o "Banca em foco" (FGV Policial)
 * ---------------------------------------------------------------------------------
 * Utiliza exclusivamente sua LLM local via Ollama (http://127.0.0.1:11434) — Custo R$ 0,00!
 * Opcionalmente puxa questões reais do Supabase (.env.local) como insumo se houver rede ativa.
 *
 * Uso:
 *   npm run generate:banca
 *   node scripts/generate-banca-ollama.mjs --discipline="Direito Processual Penal" --count=4 --model=llama3.1:8b
 */

import fs from "node:fs";
import path from "node:path";

const OLLAMA_URL = process.env.OLLAMA_URL || "http://127.0.0.1:11434";
const OUTPUT_FILE = path.resolve("scripts/ollama-staging-drafts.json");

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const clean = arg.replace(/^--/, "");
    const eq = clean.indexOf("=");
    return eq === -1 ? [clean, "true"] : [clean.slice(0, eq), clean.slice(eq + 1)];
  })
);

const targetDiscipline = args.discipline || "Direito Processual Penal";
const count = Math.min(10, Math.max(1, Number(args.count || 3)));
const preferredModel = args.model || "";

async function detectModel() {
  const res = await fetch(`${OLLAMA_URL}/api/tags`);
  if (!res.ok) {
    throw new Error(`Ollama não respondeu em ${OLLAMA_URL} (HTTP ${res.status})`);
  }
  const data = await res.json();
  const available = (data.models || []).map((m) => m.name);
  if (available.length === 0) {
    throw new Error("Nenhum modelo encontrado no Ollama. Rode: ollama pull llama3.1:8b");
  }
  if (preferredModel && available.includes(preferredModel)) return preferredModel;
  return (
    available.find((m) => m.startsWith("llama3")) ||
    available.find((m) => m.startsWith("qwen")) ||
    available[0]
  );
}

async function tryFetchSupabaseSample(discipline) {
  try {
    if (!fs.existsSync(".env.local")) return [];
    const raw = fs.readFileSync(".env.local", "utf8");
    const env = Object.fromEntries(
      raw
        .split(/\r?\n/)
        .filter((l) => l && !l.startsWith("#") && l.includes("="))
        .map((l) => {
          const i = l.indexOf("=");
          return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, "")];
        })
    );
    const url = env.NEXT_PUBLIC_SUPABASE_URL;
    const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return [];

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const qUrl = `${url}/rest/v1/questions?select=statement,answer&banca=eq.FGV&discipline=eq.${encodeURIComponent(
      discipline
    )}&annulled=eq.false&limit=5`;
    const res = await fetch(qUrl, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

async function main() {
  const model = await detectModel();
  console.log(`[Banca em foco] Modelo local selecionado: ${model} (Custo R$ 0,00)`);
  console.log(`[Banca em foco] Gerando ${count} flashcards FGV Policial para: "${targetDiscipline}"...`);

  const realSamples = await tryFetchSupabaseSample(targetDiscipline);
  const sampleContext =
    realSamples.length > 0
      ? `\nExemplos reais da base FGV para inspirar o estilo:\n${realSamples
          .map((q, idx) => `${idx + 1}) ${String(q.statement).slice(0, 240)}...`)
          .join("\n")}\n`
      : "";

  const prompt = `Você é um professor especialista em concursos de Carreiras Policiais (Polícia Civil, PM, Polícia Penal e Perícia) focado exclusivamente na banca FGV.
Crie exatamente ${count} flashcards táticos de alto nível para a disciplina "${targetDiscipline}".
Foque em pegadinhas reais da FGV, jurisprudência atual do STF/STJ ou distinções conceituais cobradas em provas policiais.
${sampleContext}
Responda APENAS um objeto JSON válido com a chave "cards" contendo uma lista de objetos no formato exato:
{
  "cards": [
    {
      "subtopic": "Subtema curto",
      "kind": "pegadinha_fgv",
      "front": "Pergunta direta ou mini-caso concreto policial estilo FGV",
      "back": "Resposta técnica objetiva e clara explicando a regra e a exceção",
      "fgvAlert": "Alerta de 1 linha sobre como a FGV tenta induzir ao erro",
      "practiceKeyword": "palavra-chave curta para busca"
    }
  ]
}`;

  const res = await fetch(`${OLLAMA_URL}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      prompt,
      format: "json",
      stream: false,
      options: {
        temperature: 0.35,
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Falha no Ollama: HTTP ${res.status}`);
  }

  const payload = await res.json();
  const parsed = JSON.parse(payload.response);
  const rawCards = Array.isArray(parsed) ? parsed : parsed.cards || [];

  const existing = fs.existsSync(OUTPUT_FILE)
    ? JSON.parse(fs.readFileSync(OUTPUT_FILE, "utf8"))
    : [];

  const nowTag = Date.now().toString(36);
  const validNew = rawCards
    .filter((c) => c && typeof c.front === "string" && typeof c.back === "string")
    .map((c, i) => ({
      id: `ollama-fgv-${nowTag}-${i + 1}`,
      banca: "fgv",
      discipline: targetDiscipline,
      subtopic: String(c.subtopic || "Tópico Tático FGV").trim(),
      kind: ["pegadinha_fgv", "par_confuso", "caso_concreto", "letra_lei_juris"].includes(c.kind)
        ? c.kind
        : "pegadinha_fgv",
      careerTags: ["policial"],
      front: c.front.trim(),
      back: c.back.trim(),
      fgvAlert: c.fgvAlert ? String(c.fgvAlert).trim() : undefined,
      practiceKeyword: c.practiceKeyword ? String(c.practiceKeyword).trim() : undefined,
    }));

  const merged = [...existing, ...validNew];
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(merged, null, 2) + "\n", "utf8");
  console.log(
    `[Banca em foco] Sucesso! +${validNew.length} rascunhos gerados em scripts/ollama-staging-drafts.json (Total em revisão: ${merged.length}). Revise a precisão jurídica antes de mover para src/content/bancas/fgv/generated-ollama.json.`
  );
}

main().catch((err) => {
  console.error("[Banca em foco] Erro:", err.message);
  process.exit(1);
});
