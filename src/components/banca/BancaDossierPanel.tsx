"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookMarked,
  BookOpen,
  ExternalLink,
  FileSearch,
  Library,
  Scale,
  Search,
  Sparkles,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { CANONICAL_DISCIPLINES } from "@/lib/constants";
import { getBancaProfile } from "@/content/bancas/catalog";
import { MaterialsRepository } from "@/lib/repositories/materials-repository";
import { cn, formatNumber, getMaterialHref } from "@/lib/utils";
import type { BancaSlug } from "@/types/banca";
import type {
  BancaReferenceCategory,
  BancaReferenceItem,
} from "@/types/materials";

interface BancaDossierPanelProps {
  banca: BancaSlug;
}

const CATEGORY_LABELS: Record<
  BancaReferenceCategory | "all",
  { label: string; badge: string }
> = {
  all: { label: "Visão Completa", badge: "" },
  padrao_elaboracao: {
    label: "DNA & Padrão de Prova",
    badge: "bg-[#0086FF]/15 text-[#92DEFF] border-[#0086FF]/35",
  },
  bibliografia_referencia: {
    label: "Bibliografia de Referência",
    badge: "bg-purple-500/15 text-purple-300 border-purple-400/35",
  },
  jurisprudencia_favorita: {
    label: "Súmulas & Teses Favoritas",
    badge: "bg-amber-500/15 text-amber-300 border-amber-400/35",
  },
  fontes_abertas_banca: {
    label: "Portais & Fontes Primárias",
    badge: "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/35",
  },
};

export function BancaDossierPanel({ banca }: BancaDossierPanelProps) {
  const profile = getBancaProfile(banca);
  const shortName = profile?.shortName ?? banca.toUpperCase();
  const [references, setReferences] = useState<BancaReferenceItem[]>([]);
  const [category, setCategory] = useState<BancaReferenceCategory | "all">("all");

  // Sondador de Incidência em Tempo Real na API do Supabase
  const [probeTerm, setProbeTerm] = useState("jurisprudência");
  const [probeDiscipline, setProbeDiscipline] = useState("");
  const [probeCount, setProbeCount] = useState<number | null>(null);
  const [probing, setProbing] = useState(false);

  useEffect(() => {
    let active = true;
    void MaterialsRepository.fetchBancaReferences(banca).then((items) => {
      if (active) setReferences(items);
    });
    return () => {
      active = false;
    };
  }, [banca]);

  const handleRunProbe = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!probeTerm.trim()) return;
    setProbing(true);
    try {
      const count = await MaterialsRepository.countLiveQuestionsForTerm(
        probeDiscipline,
        probeTerm
      );
      setProbeCount(count);
    } finally {
      setProbing(false);
    }
  };

  useEffect(() => {
    void handleRunProbe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredRefs = useMemo(() => {
    if (category === "all") return references;
    return references.filter((r) => r.category === category);
  }, [category, references]);

  const topDisciplines = useMemo(() => CANONICAL_DISCIPLINES.slice(0, 8), []);

  const probeQuestoesHref = useMemo(() => {
    const params = new URLSearchParams();
    if (probeDiscipline) params.set("discipline", probeDiscipline);
    if (probeTerm.trim()) params.set("q", probeTerm.trim());
    return `/questoes?${params.toString()}`;
  }, [probeDiscipline, probeTerm]);

  return (
    <div className="space-y-8">
      {/* 1. Radar de Incidência Real no Banco + Raio-X Histórico */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <GlassCard variant="elevated" className="lg:col-span-7 p-6 sm:p-7 space-y-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs text-[#92DEFF] mb-1">
              <FileSearch className="w-4 h-4 text-[#0086FF]" />
              <span>Termômetro de Incidência no Acervo de Questões</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-white">
              Pesquisar Incidência de Lei, Súmula ou Tema em Provas
            </h3>
            <p className="text-xs text-[#94A3B8] mt-1">
              Consulte em tempo real quantas vezes um artigo, autor, súmula ou instituto apareceu nos enunciados da banca e vá direto para o Material de Apoio ou para as questões.
            </p>
          </div>

          <form
            onSubmit={(e) => void handleRunProbe(e)}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2.5"
          >
            <div className="sm:col-span-5 relative">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={probeTerm}
                onChange={(e) => setProbeTerm(e.target.value)}
                placeholder="Ex: súmula, improbidade, PROCV..."
                className="w-full rounded-full bg-[#09182D] border border-white/[0.12] pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#0086FF]"
              />
            </div>

            <div className="sm:col-span-4">
              <select
                value={probeDiscipline}
                onChange={(e) => setProbeDiscipline(e.target.value)}
                className="w-full rounded-full bg-[#09182D] border border-white/[0.12] px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#0086FF]"
              >
                <option value="">Todas as 61 disciplinas</option>
                {CANONICAL_DISCIPLINES.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-3">
              <PillButton
                type="submit"
                variant="primary"
                size="md"
                className="w-full"
                disabled={probing}
              >
                {probing ? "Medindo..." : "Medir"}
              </PillButton>
            </div>
          </form>

          {/* Sugestões Rápidas de Sondagem */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-[#94A3B8] mr-1">Testar rápido:</span>
            {[
              "improbidade",
              "cadeia de custódia",
              "reescritura",
              "ransomware",
              "créditos adicionais",
            ].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setProbeTerm(term);
                  void MaterialsRepository.countLiveQuestionsForTerm(
                    probeDiscipline,
                    term
                  ).then(setProbeCount);
                }}
                className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.09] text-[#92DEFF] cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-[#09182D] border border-white/[0.09] p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs text-[#94A3B8] block">
                Resultado para{" "}
                <strong className="text-white">“{probeTerm || "..."}”</strong>
              </span>
              <span className="text-lg font-bold text-white">
                {probeCount !== null
                  ? `${formatNumber(probeCount)} questões reais encontradas`
                  : "Conecte o Supabase para contagem ao vivo ou abra no explorador"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {probeDiscipline && (
                <Link href={getMaterialHref(probeDiscipline)}>
                  <PillButton variant="outline" size="sm">
                    <Library className="w-3.5 h-3.5 text-[#0086FF]" />
                    <span>Material de Apoio</span>
                  </PillButton>
                </Link>
              )}
              <Link href={probeQuestoesHref}>
                <PillButton variant="primary" size="sm">
                  <span>Abrir Questões</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </PillButton>
              </Link>
            </div>
          </div>
        </GlassCard>

        {/* Top Disciplinas da Banca com Link Direto p/ Material */}
        <GlassCard variant="glass" className="lg:col-span-5 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#92DEFF]">
                Volume Histórico FGV
              </span>
              <h4 className="text-base font-semibold text-white">
                Maiores Disciplinas & Guias Teóricos
              </h4>
            </div>
            <Link
              href="/materiais"
              className="text-xs text-[#0086FF] hover:text-[#92DEFF] inline-flex items-center gap-1"
            >
              <span>Ver todas (61)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-2.5">
            {topDisciplines.map((d) => {
              const pct = Math.max(8, Math.round((d.count / 28552) * 100));
              return (
                <div key={d.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <Link
                      href={getMaterialHref(d.name)}
                      className="text-white/90 hover:text-[#92DEFF] font-medium truncate pr-2"
                    >
                      {d.name}
                    </Link>
                    <span className="text-[#94A3B8] tabular-nums shrink-0">
                      {formatNumber(d.count)} q.
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0086FF] to-[#92DEFF]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>

      {/* 2. Dossiê de Bibliografia, Padrões de Elaboração & Súmulas Favoritas */}
      <div className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-white flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-[#0086FF]" />
              <span>
                Dossiê de Referências, Bibliografia & Fontes — {shortName}
              </span>
            </h3>
            <p className="text-xs text-[#94A3B8]">
              De onde os examinadores da {shortName} retiram os textos, os casos práticos e o gabarito oficial — com ponte direta para nossa Biblioteca de Materiais.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                "all",
                "padrao_elaboracao",
                "bibliografia_referencia",
                "jurisprudencia_favorita",
                "fontes_abertas_banca",
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer",
                  category === cat
                    ? "bg-white text-[#020202] border-white"
                    : "bg-white/[0.04] text-[#94A3B8] border-white/[0.09] hover:text-white"
                )}
              >
                {CATEGORY_LABELS[cat].label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredRefs.map((ref) => {
            const catMeta = CATEGORY_LABELS[ref.category];
            const qParams = new URLSearchParams();
            qParams.set("discipline", ref.discipline);
            if (ref.practiceKeyword) qParams.set("q", ref.practiceKeyword);

            return (
              <GlassCard
                key={ref.id}
                variant="glass"
                className="p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full text-[11px] font-medium border",
                        catMeta.badge
                      )}
                    >
                      {catMeta.label}
                    </span>
                    <span className="text-xs text-[#94A3B8]">
                      {ref.discipline}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-white leading-snug">
                      {ref.title}
                    </h4>
                    <p className="text-xs text-[#92DEFF] font-medium mt-1">
                      Fonte / Referência: {ref.authorsOrSource}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {ref.whyItMatters}
                  </p>

                  <div className="rounded-2xl bg-[#09182D] border border-white/[0.08] p-4 space-y-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white/75 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#0086FF]" />
                      Diretrizes Práticas para a Prova
                    </span>
                    <ul className="space-y-1.5">
                      {ref.keyTakeaways.map((tk, i) => (
                        <li
                          key={i}
                          className="text-xs text-white/90 leading-relaxed flex items-start gap-2"
                        >
                          <Scale className="w-3.5 h-3.5 text-[#0086FF] shrink-0 mt-0.5" />
                          <span>{tk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Rodapé Triplo: Fonte Oficial + Material de Apoio + Questões */}
                <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    {ref.externalUrl && (
                      <a
                        href={ref.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#94A3B8] hover:text-white"
                      >
                        <span>Fonte externa gratuita</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#0086FF]" />
                      </a>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={getMaterialHref(ref.discipline)}>
                      <PillButton variant="outline" size="sm">
                        <Library className="w-3.5 h-3.5 text-[#0086FF]" />
                        <span>Material & Mapa</span>
                      </PillButton>
                    </Link>

                    <Link href={`/questoes?${qParams.toString()}`}>
                      <PillButton variant="primary" size="sm">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Questões</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </PillButton>
                    </Link>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
