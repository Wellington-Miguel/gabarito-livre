"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookMarked,
  CheckCircle2,
  Compass,
  Library,
  Scale,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { BANCA_PROFILES, CAREER_TRACKS } from "@/content/bancas/catalog";
import { resolveBancaContent } from "@/content/bancas/multi-banca-content";
import { cn, formatNumber } from "@/lib/utils";
import type { CareerTrack } from "@/types/banca";

export default function BancasHubPage() {
  const [careerFilter, setCareerFilter] = useState<CareerTrack>("geral");
  const [search, setSearch] = useState("");

  const filteredBancas = useMemo(() => {
    return BANCA_PROFILES.filter((banca) => {
      if (
        careerFilter !== "geral" &&
        !banca.supportedCareers.includes(careerFilter)
      ) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${banca.name} ${banca.shortName} ${banca.tagline} ${banca.generalSummary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [careerFilter, search]);

  const activeCareerMeta =
    CAREER_TRACKS.find((c) => c.id === careerFilter) ?? CAREER_TRACKS[0];

  return (
    <div className="w-full overflow-hidden pb-20">
      {/* Hero Banca em Foco — Multi-Banca & Multi-Carreira */}
      <section className="relative bg-[#020202] hero-horizon-glow pt-10 pb-14 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-[#0086FF]/40 text-xs text-[#92DEFF] mb-5">
                <Target className="w-3.5 h-3.5 text-[#0086FF]" />
                <span>
                  Banca em Foco • 8 Grandes Examinadoras • Estilo Geral + Recorte por Carreira
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white leading-[1.1]">
                Não Estude Apenas a Matéria.{" "}
                <span className="text-ice-gradient">Domine cada Examinadora.</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
                Cada banca cobra o mesmo edital de um jeito próprio. Escolha abaixo a{" "}
                <strong className="text-white">Examinadora</strong> para estudar suas{" "}
                <strong className="text-white">
                  Dicas Gerais, Dossiê Bibliográfico, Matriz de Disciplinas,
                  Fluxogramas e Flashcards SRS
                </strong>{" "}
                — e filtre dentro da banca a{" "}
                <strong className="text-white">Carreira</strong> do seu concurso, tudo conectado ao{" "}
                <Link href="/materiais" className="text-[#92DEFF] hover:underline">
                  Material de Apoio
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link href="/materiais">
                <PillButton variant="outline" size="md">
                  <Library className="w-4 h-4 text-[#10B981]" />
                  <span>Material de Apoio (61 Matérias)</span>
                </PillButton>
              </Link>
              <Link href="/questoes">
                <PillButton variant="primary" size="md">
                  <span>Explorar Questões</span>
                  <ArrowUpRight className="w-4 h-4" />
                </PillButton>
              </Link>
            </div>
          </div>

          {/* Barra de Filtro: Visão Geral das Bancas vs. Filtrar Bancas por Carreira */}
          <GlassCard variant="glass" className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#92DEFF] font-semibold uppercase tracking-wider">
                <Compass className="w-4 h-4 text-[#0086FF]" />
                <span>
                  {careerFilter === "geral"
                    ? "Exibindo Perfil Geral de Todas as Bancas"
                    : `Filtrando Bancas que Organizam: ${activeCareerMeta.label}`}
                </span>
              </div>

              <div className="relative w-full md:w-64">
                <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar banca (ex: Cebraspe, FCC)..."
                  className="w-full rounded-full bg-[#09182D] border border-white/[0.12] pl-9 pr-3.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#0086FF]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CAREER_TRACKS.map((track) => {
                const active = careerFilter === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setCareerFilter(track.id)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer",
                      active
                        ? "bg-white text-[#020202] border-white shadow-[0_4px_14px_rgba(255,255,255,0.16)]"
                        : "bg-[#09182D]/80 text-[#94A3B8] border-white/[0.09] hover:text-white"
                    )}
                  >
                    {track.id === "geral"
                      ? "Todas • Visão Geral"
                      : track.shortLabel}
                  </button>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Grid de Todas as Grandes Bancas Pré-Configuradas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <span>
            <strong className="text-white">{filteredBancas.length}</strong>{" "}
            bancas examinadoras configuradas • Clique na banca para ver Dicas Gerais ou escolha direto uma Carreira
          </span>
          <span>Banca e Carreira desacopladas para estudo sob medida</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredBancas.map((banca) => {
            const bundle = resolveBancaContent(banca.slug, careerFilter);
            const hasFullQuestionsDb = banca.status === "full_questions_db";
            const summaryText =
              careerFilter !== "geral" && banca.careerSummaries[careerFilter]
                ? banca.careerSummaries[careerFilter]!
                : banca.generalSummary;

            const targetHref =
              careerFilter === "geral"
                ? `/bancas/${banca.slug}`
                : `/bancas/${banca.slug}?carreira=${careerFilter}`;

            return (
              <GlassCard
                key={banca.slug}
                variant={hasFullQuestionsDb ? "elevated" : "glass"}
                className="p-6 sm:p-7 flex flex-col justify-between gap-5 glass-panel-hover"
              >
                <div className="space-y-4">
                  {/* Topo Institucional da Banca (Sem misturar carreira no nome!) */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#0086FF]/20 border border-[#0086FF]/40 text-xs font-bold text-[#92DEFF]">
                          {banca.shortName}
                        </span>
                        {hasFullQuestionsDb ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 text-[11px] font-medium text-[#10B981]">
                            <CheckCircle2 className="w-3 h-3" />
                            {formatNumber(banca.stats.uniqueQuestions)} questões + Central Completa
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-[11px] text-white/85">
                            <Sparkles className="w-3 h-3 text-[#0086FF]" />
                            Central Pré-Configurada • Dicas & Carreiras
                          </span>
                        )}
                      </div>

                      <h2 className="text-xl sm:text-2xl font-bold text-white">
                        {banca.name}
                      </h2>
                    </div>

                    <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#09182D] border border-white/[0.08] text-[#94A3B8]">
                      {banca.stats.typicalFormat}
                    </span>
                  </div>

                  {/* Resumo Geral da Banca (ou da Carreira filtrada) */}
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {summaryText}
                  </p>

                  {/* Badges do Estilo de Prova da Banca */}
                  <div className="flex flex-wrap gap-1.5">
                    {banca.examStyleBadges.map((badge) => (
                      <span
                        key={badge}
                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#09182D] border border-white/[0.08] text-white/85"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Seletor Direto de Carreiras dentro desta Banca */}
                  <div className="rounded-2xl bg-[#09182D]/85 border border-white/[0.08] p-3.5 space-y-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] block">
                      Entrar direto por Escopo / Carreira na {banca.shortName}:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {banca.supportedCareers.map((cId) => {
                        const cm = CAREER_TRACKS.find((t) => t.id === cId);
                        if (!cm) return null;
                        const active = careerFilter === cId;
                        const href =
                          cId === "geral"
                            ? `/bancas/${banca.slug}`
                            : `/bancas/${banca.slug}?carreira=${cId}`;
                        return (
                          <Link
                            key={cId}
                            href={href}
                            className={cn(
                              "text-[11px] px-2.5 py-1 rounded-full border transition-colors",
                              active
                                ? "bg-[#0086FF] text-white border-[#0086FF] font-semibold"
                                : "bg-white/[0.04] hover:bg-white/[0.1] text-[#92DEFF] border-white/[0.1]"
                            )}
                          >
                            {cId === "geral" ? "Geral da Banca" : cm.shortLabel}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Rodapé com Indicadores da Banca + Botões */}
                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#94A3B8]">
                    <span className="inline-flex items-center gap-1">
                      <BookMarked className="w-3.5 h-3.5 text-[#0086FF]" />
                      <strong className="text-white">{bundle.tips.length}</strong>{" "}
                      dicas
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Scale className="w-3.5 h-3.5 text-[#10B981]" />
                      <strong className="text-white">
                        {bundle.disciplines.length}
                      </strong>{" "}
                      matérias no recorte
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link href={`/bancas/${banca.slug}?tab=dossie`}>
                      <PillButton variant="outline" size="sm">
                        <span>Dossiê</span>
                      </PillButton>
                    </Link>
                    <Link href={targetHref}>
                      <PillButton variant="primary" size="sm">
                        <span>Acessar {banca.shortName}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </PillButton>
                    </Link>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
