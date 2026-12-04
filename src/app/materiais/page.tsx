"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Landmark,
  Search,
} from "lucide-react";
import { openPrintableStudySheetPdf } from "@/components/materiais/pdf-sheet-exporter";
import {
  ALL_HIGHLIGHTED_LAWS,
  ALL_STUDY_PACKAGES,
  CLUSTER_META,
} from "@/content/materiais";
import { BANCA_PROFILES, CAREER_TRACKS } from "@/content/bancas/catalog";
import { useMaterialsStudy } from "@/lib/hooks/use-materials-study";
import { cn, formatNumber } from "@/lib/utils";
import type { BancaSlug, CareerTrack } from "@/types/banca";
import type { DisciplineCluster } from "@/types/materials";

const FEATURED_REPOSITORIES = [
  {
    title: "A Constituição e o Supremo",
    provider: "Constituição • STF Oficial",
    url: "https://portal.stf.jus.br/constituicao-supremo/",
  },
  {
    title: "Jurisprudência em Teses",
    provider: "STJ • Base Livre",
    url: "https://scon.stj.jus.br/SCON/jt/",
  },
  {
    title: "Manual de Redação (3ª Ed.)",
    provider: "Presidência / Planalto",
    url: "https://www4.planalto.gov.br/centrodeestudos/assuntos/manual-de-redacao-da-presidencia-da-republica/manual-de-redacao.pdf",
  },
  {
    title: "Cartilha de Segurança (PDF)",
    provider: "CERT.br / NIC.br",
    url: "https://cartilha.cert.br/livro/cartilha-seguranca-internet.pdf",
  },
  {
    title: "Repositório ENAP & EV.G",
    provider: "ENAP / EV.G",
    url: "https://repositorio.enap.gov.br/",
  },
  {
    title: "MCASP & MTO Orçamentário",
    provider: "Tesouro Nacional",
    url: "https://www.tesourotransparente.gov.br/publicacoes/manual-de-contabilidade-aplicada-ao-setor-publico-mcasp/",
  },
];

function parseWeightPct(weightLabel: string, idx: number): number {
  const match = weightLabel.match(/(\d+)\s*%/);
  if (match) return Math.min(100, Math.max(25, Number(match[1])));
  return idx === 0 ? 92 : 85;
}

export default function MateriaisHubPage() {
  const { progress, recordPdfExported } = useMaterialsStudy();
  const [cluster, setCluster] = useState<DisciplineCluster | "all">("all");
  const [selectedBanca, setSelectedBanca] = useState<BancaSlug | "all">("all");
  const [selectedCareer, setSelectedCareer] = useState<CareerTrack | "all">(
    "all"
  );
  const [onlyDeep, setOnlyDeep] = useState(false);
  const [query, setQuery] = useState("");

  const totalOpenSources = useMemo(
    () => ALL_STUDY_PACKAGES.reduce((acc, p) => acc + p.openSources.length, 0),
    []
  );

  const filtered = useMemo(() => {
    return ALL_STUDY_PACKAGES.filter((pkg) => {
      if (cluster !== "all" && pkg.cluster !== cluster) return false;
      if (
        selectedBanca !== "all" &&
        !pkg.applicableBancas.includes(selectedBanca)
      ) {
        return false;
      }
      if (
        selectedCareer !== "all" &&
        !pkg.applicableCareers.includes(selectedCareer)
      ) {
        return false;
      }
      if (onlyDeep && pkg.tier !== "lote_1_aprofundado") return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = [
          pkg.discipline,
          pkg.overview,
          ...pkg.essentialTopics.map((t) => `${t.title} ${t.keyword}`),
          ...pkg.highlightedLaws.map(
            (l) => `${l.diploma} ${l.articleRef} ${l.title}`
          ),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [cluster, onlyDeep, query, selectedBanca, selectedCareer]);

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Section 1: Deep Cobalt Hero Band */}
      <section className="hero-grid-bg text-dark-on-surface">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-7 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3.5 sm:gap-4">
            <p className="anim-up font-mono text-mono-md text-dark-secondary uppercase tracking-wider">
              Acervo de Apoio Aberto • {ALL_STUDY_PACKAGES.length} Disciplinas •
              Mapas Mentais, Lei Grifada &amp; PDF
            </p>
            <h1 className="anim-up anim-d1 font-display text-display-lg-mobile sm:text-display-lg text-dark-on-surface text-balance">
              Base Teórica Direta ao Ponto.
              <br />
              <span className="text-dark-secondary">Conectada às Provas.</span>
            </h1>
            <p className="hidden sm:block anim-up anim-d2 font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Acervo universal multi-banca e multi-carreira: Resumos 80/20,
              Mapas Mentais Interativos, Vade Mecum Grifado, Apostilas PDF em A4
              e Repositórios Públicos Oficiais conectados às provas da FGV,
              Cebraspe, FCC, Vunesp, Cesgranrio e demais bancas.
            </p>
          </div>

          <div className="lg:col-span-5 anim-up anim-d2 grid grid-cols-2 gap-2.5 sm:gap-3">
            <div className="bg-dark-surface-container border border-dark-outline-variant rounded-md p-3 sm:p-4 flex flex-col gap-1">
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                Disciplinas Concluídas
              </span>
              <span className="font-display text-title-lg sm:text-headline-lg text-dark-on-surface tabular-nums">
                {progress.studiedDisciplineSlugs.length} /{" "}
                {ALL_STUDY_PACKAGES.length}
              </span>
            </div>
            <div className="bg-dark-surface-container border border-dark-outline-variant rounded-md p-3 sm:p-4 flex flex-col gap-1">
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                Leis e Normas Grifadas
              </span>
              <span className="font-display text-title-lg sm:text-headline-lg text-dark-secondary tabular-nums">
                {ALL_HIGHLIGHTED_LAWS.length}+ dispositivos
              </span>
            </div>
            <div className="hidden sm:flex bg-dark-surface-container border border-dark-outline-variant rounded-md p-4 flex-col gap-1">
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                Fontes Oficiais Abertas
              </span>
              <span className="font-display text-headline-lg text-dark-on-surface tabular-nums">
                {totalOpenSources} acervos
              </span>
            </div>
            <div className="hidden sm:flex bg-dark-surface-container border border-dark-outline-variant rounded-md p-4 flex-col gap-1">
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                Meus Artigos Salvos
              </span>
              <span className="font-display text-headline-lg text-dark-secondary tabular-nums">
                {progress.bookmarkedLawIds.length} favoritos
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Fontes Primárias Gratuitas on Soft Tinted Surface */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-6 sm:py-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Landmark className="w-[18px] h-[18px] text-light-primary shrink-0" />
              <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                Fontes primárias gratuitas e domínio público
              </span>
            </div>
            <Link
              href="/bancas"
              className="inline-flex items-center gap-1 font-label text-label-sm sm:text-label-lg text-light-primary hover:underline"
            >
              <span>Explorar Bancas em Foco</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3 items-stretch">
            {FEATURED_REPOSITORIES.map((repo) => (
              <a
                key={repo.title}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3 sm:p-4 flex items-center justify-between gap-3 h-full hover:-translate-y-0.5 hover:border-light-primary transition-all duration-state-change"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-label text-label-sm text-light-primary truncate">
                    {repo.provider}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface truncate">
                    {repo.title}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-light-on-surface-variant shrink-0 hidden sm:inline" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Filter Bar + 61 Disciplinas Grid on White Surface */}
      <section className="bg-light-surface-container-lowest py-6 sm:py-10 flex-1">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col gap-6">
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 sm:p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="flex flex-wrap items-center gap-1.5 sm:gap-2"
                role="group"
                aria-label="Áreas do conhecimento"
              >
                {(
                  [
                    "all",
                    "juridico_policial",
                    "linguagens_humanas",
                    "gestao_contabeis",
                    "exatas_ti",
                    "saude_biologicas",
                    "engenharia_ciencias",
                    "regional_geral",
                  ] as const
                ).map((c) => {
                  const active = cluster === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCluster(c)}
                      className={cn(
                        "px-3 sm:px-3.5 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change cursor-pointer",
                        active
                          ? "bg-light-primary text-light-on-primary"
                          : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-on-surface"
                      )}
                    >
                      {CLUSTER_META[c].shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
                <select
                  aria-label="Filtrar por banca"
                  value={selectedBanca}
                  onChange={(e) =>
                    setSelectedBanca(e.target.value as BancaSlug | "all")
                  }
                  className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  <option value="all">Todas as Bancas (8)</option>
                  {BANCA_PROFILES.map((b) => (
                    <option key={b.slug} value={b.slug}>
                      {b.shortName}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filtrar por carreira"
                  value={selectedCareer}
                  onChange={(e) =>
                    setSelectedCareer(e.target.value as CareerTrack | "all")
                  }
                  className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  <option value="all">Todas as Carreiras</option>
                  {CAREER_TRACKS.filter((c) => c.id !== "geral").map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.shortLabel}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setOnlyDeep((v) => !v)}
                  className={cn(
                    "px-3 py-1.5 rounded font-label text-label-sm border transition-colors cursor-pointer",
                    onlyDeep
                      ? "bg-light-surface-container text-light-primary border-light-primary"
                      : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary"
                  )}
                >
                  ★ Guia Completo
                </button>

                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar disciplina, lei ou tema..."
                    className="w-full pl-9 pr-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-light-outline-variant">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Exibindo{" "}
                <strong className="text-light-on-surface tabular-nums">
                  {filtered.length}
                </strong>{" "}
                de{" "}
                <strong className="text-light-on-surface tabular-nums">
                  {ALL_STUDY_PACKAGES.length}
                </strong>{" "}
                disciplinas com material estruturado
              </span>
              <span className="hidden sm:inline font-body text-body-md text-light-on-surface-variant">
                Clique em{" "}
                <strong className="text-light-on-surface">PDF</strong> para
                gerar a apostila A4 ou abra o guia interativo
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {filtered.map((pkg) => {
              const studied = progress.studiedDisciplineSlugs.includes(
                pkg.slug
              );
              const clusterInfo = CLUSTER_META[pkg.cluster];

              return (
                <article
                  key={pkg.slug}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-5 flex flex-col justify-between gap-4 h-full hover:-translate-y-1 hover:border-light-primary transition-all duration-state-change"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-primary">
                        {clusterInfo.shortLabel}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {pkg.tier === "lote_1_aprofundado" && (
                          <span className="px-2 py-0.5 rounded bg-on-success-container font-label text-label-sm text-on-success">
                            Guia Completo
                          </span>
                        )}
                        {studied && (
                          <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-success">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Estudado
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <Link
                        href={`/materiais/${pkg.slug}`}
                        className="font-title text-title-md sm:text-title-lg text-light-on-surface hover:text-light-primary transition-colors block"
                      >
                        {pkg.discipline}
                      </Link>
                      <p className="font-body text-body-md text-light-on-surface-variant mt-1 line-clamp-2">
                        {pkg.overview}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2.5 pt-1">
                      {pkg.essentialTopics.slice(0, 2).map((tp, idx) => {
                        const pct = parseWeightPct(tp.weightLabel, idx);
                        return (
                          <div key={tp.title} className="flex flex-col gap-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-label text-label-sm text-light-on-surface truncate">
                                {tp.title}
                              </span>
                              <span className="font-mono text-mono-md text-light-primary tabular-nums shrink-0">
                                {tp.weightLabel}
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-light-surface-container overflow-hidden">
                              <div
                                className="anim-bar h-full bg-light-primary rounded-full"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {pkg.applicableBancas.slice(0, 4).map((bSlug) => (
                        <Link
                          key={bSlug}
                          href={`/bancas/${bSlug}`}
                          className="px-2 py-0.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface-variant hover:border-light-primary hover:text-light-primary uppercase transition-colors"
                        >
                          {bSlug}
                        </Link>
                      ))}
                      {pkg.applicableBancas.length > 4 && (
                        <span className="px-2 py-0.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface-variant">
                          +{pkg.applicableBancas.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  <footer className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {formatNumber(pkg.questionsCount)} q.
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          openPrintableStudySheetPdf(pkg);
                          void recordPdfExported(pkg.slug);
                        }}
                        className="px-3 py-1.5 rounded border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary cursor-pointer transition-colors"
                        title="Abrir Apostila A4 pronta para salvar em PDF"
                      >
                        PDF
                      </button>
                      <Link
                        href={`/materiais/${pkg.slug}`}
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
                      >
                        <span>Abrir Material</span>
                        <ArrowRight className="w-3.5 h-3.5" />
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
