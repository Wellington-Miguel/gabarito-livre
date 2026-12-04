"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Search } from "lucide-react";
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
    <div className="w-full flex-1 flex flex-col">
      {/* Section 1: Deep Cobalt Hero Band */}
      <section className="hero-grid-bg text-dark-on-surface">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-7 sm:py-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
          <div className="flex flex-col gap-3.5 sm:gap-4 max-w-2xl">
            <p className="anim-up font-mono text-mono-md text-dark-secondary uppercase tracking-wider">
              Banca em Foco • {BANCA_PROFILES.length} Grandes Examinadoras •
              Estilo Geral + Recorte por Carreira
            </p>
            <h1 className="anim-up anim-d1 font-display text-display-lg-mobile sm:text-display-lg text-dark-on-surface text-balance">
              Não Estude Apenas a Matéria.
              <br />
              <span className="text-dark-secondary">
                Domine cada Examinadora.
              </span>
            </h1>
            <p className="anim-up anim-d2 font-body text-body-md sm:text-body-lg text-dark-on-surface-variant text-pretty">
              Cada banca cobra o mesmo edital de um jeito próprio. Escolha
              abaixo a Examinadora para estudar suas Dicas Gerais, Dossiê
              Bibliográfico, Matriz de Disciplinas, Fluxogramas e Flashcards SRS
              — e filtre dentro da banca a Carreira do seu concurso.
            </p>
          </div>

          <div className="anim-up anim-d2 flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/materiais"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-label text-label-lg hover:border-dark-secondary transition-colors duration-state-change"
            >
              <BookOpen className="w-4 h-4" />
              <span>Material de Apoio (61 Matérias)</span>
            </Link>
            <Link
              href="/questoes"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span>Explorar Questões</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Career Scope Filter Bar on Soft Tinted Surface */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-6">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              {careerFilter === "geral"
                ? "Exibindo perfil geral de todas as bancas"
                : `Filtrando bancas que organizam: ${activeCareerMeta.label}`}
            </span>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar banca (ex: Cebraspe, FCC)..."
                className="w-full pl-9 pr-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary"
              />
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filtrar por carreira"
          >
            {CAREER_TRACKS.map((track) => {
              const active = careerFilter === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setCareerFilter(track.id)}
                  className={cn(
                    "px-3.5 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change cursor-pointer",
                    active
                      ? "bg-light-primary text-light-on-primary"
                      : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-on-surface"
                  )}
                >
                  {track.id === "geral"
                    ? "Todas • Visão Geral"
                    : track.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Examinadoras Grid on White Surface */}
      <section className="bg-light-surface-container-lowest py-6 sm:py-10 flex-1">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-body text-body-md text-light-on-surface-variant">
              <strong className="text-light-on-surface">
                {filteredBancas.length}
              </strong>{" "}
              bancas examinadoras configuradas • Clique na banca para ver Dicas
              Gerais ou escolha direto uma Carreira
            </p>
            <span className="hidden sm:inline font-label text-label-sm text-light-on-surface-variant">
              Banca e Carreira desacopladas para estudo sob medida
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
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
                <article
                  key={banca.slug}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 h-full hover:-translate-y-1 hover:border-light-primary transition-all duration-state-change"
                >
                  <div className="flex flex-col gap-3.5 sm:gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-mono text-mono-md text-light-primary font-semibold">
                          {banca.shortName}
                        </span>
                        {hasFullQuestionsDb ? (
                          <span className="font-label text-label-sm text-on-success">
                            {formatNumber(banca.stats.uniqueQuestions)} questões
                            • Central Completa
                          </span>
                        ) : (
                          <span className="font-label text-label-sm text-light-primary">
                            Central Pré-Configurada • Dicas &amp; Carreiras
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-mono-md text-light-on-surface-variant">
                        {banca.stats.typicalFormat}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-headline text-title-lg sm:text-headline-md text-light-on-surface">
                        {banca.name}
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                        {summaryText}
                      </p>
                    </div>

                    <div className="hidden sm:flex flex-wrap gap-1.5">
                      {banca.examStyleBadges.map((badge) => (
                        <span
                          key={badge}
                          className="px-2.5 py-1 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>

                    <div className="hidden sm:flex bg-light-surface-container-low border border-light-outline-variant rounded p-3.5 flex-col gap-2">
                      <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                        Entrar direto por escopo / carreira na {banca.shortName}:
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
                                "px-2.5 py-1 rounded font-label text-label-sm transition-colors",
                                active
                                  ? "bg-light-primary text-light-on-primary"
                                  : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-on-surface"
                              )}
                            >
                              {cId === "geral"
                                ? "Geral da Banca"
                                : cm.shortLabel}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <footer className="pt-3.5 sm:pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4">
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {bundle.tips.length} dicas • {bundle.disciplines.length}{" "}
                      matérias
                    </span>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/bancas/${banca.slug}?tab=dossie`}
                        className="hidden sm:inline-flex px-3.5 py-2 rounded border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary transition-colors"
                      >
                        Dossiê
                      </Link>
                      <Link
                        href={targetHref}
                        className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
                      >
                        <span>Acessar {banca.shortName}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
