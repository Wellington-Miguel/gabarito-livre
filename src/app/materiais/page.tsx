"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Library,
  Network,
  Scale,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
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
    provider: "STF Oficial",
    tag: "Constitucional",
    url: "https://portal.stf.jus.br/constituicao-supremo/",
  },
  {
    title: "Jurisprudência em Teses",
    provider: "STJ Oficial",
    tag: "Penal / Adm / Civil",
    url: "https://scon.stj.jus.br/SCON/jt/",
  },
  {
    title: "Manual de Redação (3ª Ed.)",
    provider: "Presidência / Planalto",
    tag: "Português",
    url: "https://www4.planalto.gov.br/centrodeestudos/assuntos/manual-de-redacao-da-presidencia-da-republica/manual-de-redacao.pdf",
  },
  {
    title: "Cartilha de Segurança (PDF)",
    provider: "CERT.br / NIC.br",
    tag: "Informática & TI",
    url: "https://cartilha.cert.br/livro/cartilha-seguranca-internet.pdf",
  },
  {
    title: "Repositório ENAP & EV.G",
    provider: "Governo Federal",
    tag: "Gestão / Licitações",
    url: "https://repositorio.enap.gov.br/",
  },
  {
    title: "MCASP & MTO Orçamentário",
    provider: "Tesouro Nacional",
    tag: "AFO & Contábil",
    url: "https://www.tesourotransparente.gov.br/publicacoes/manual-de-contabilidade-aplicada-ao-setor-publico-mcasp/",
  },
];

export default function MateriaisHubPage() {
  const { progress, recordPdfExported } = useMaterialsStudy();
  const [cluster, setCluster] = useState<DisciplineCluster | "all">("all");
  const [selectedBanca, setSelectedBanca] = useState<BancaSlug | "all">("all");
  const [selectedCareer, setSelectedCareer] = useState<CareerTrack | "all">("all");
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
          ...pkg.highlightedLaws.map((l) => `${l.diploma} ${l.articleRef} ${l.title}`),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [cluster, onlyDeep, query, selectedBanca, selectedCareer]);

  return (
    <div className="w-full overflow-hidden pb-20">
      {/* Hero Biblioteca de Materiais de Apoio */}
      <section className="relative bg-[#020202] hero-horizon-glow pt-10 pb-14 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-[#0086FF]/40 text-xs text-[#92DEFF] mb-5">
                <Library className="w-3.5 h-3.5 text-[#0086FF]" />
                <span>
                  Material de Apoio Aberto • 61 Disciplinas • Mapas Mentais, Lei Grifada & PDF
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white leading-[1.1]">
                Base Teórica Direta ao Ponto.{" "}
                <span className="text-ice-gradient">Conectada às Provas.</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
                Acervo universal multi-banca e multi-carreira:{" "}
                <strong className="text-white">
                  Resumos 80/20, Mapas Mentais Interativos, Vade Mecum Grifado,
                  Apostilas PDF em A4 e Repositórios Públicos Oficiais
                </strong>{" "}
                conectados às grades de{" "}
                <Link href="/bancas" className="text-[#92DEFF] hover:underline">
                  FGV, Cebraspe, FCC, Vunesp, Cesgranrio e demais bancas
                </Link>
                .
              </p>
            </div>

            {/* KPIs do Acervo + Progresso do Aluno */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 shrink-0">
              <div className="rounded-2xl bg-[#0F1B31]/90 border border-white/[0.1] px-4 py-3">
                <span className="text-[11px] text-[#94A3B8] block">
                  Disciplinas Estruturadas
                </span>
                <span className="text-lg font-bold text-white tabular-nums">
                  {progress.studiedDisciplineSlugs.length} / {ALL_STUDY_PACKAGES.length}
                </span>
              </div>
              <div className="rounded-2xl bg-[#0F1B31]/90 border border-white/[0.1] px-4 py-3">
                <span className="text-[11px] text-[#94A3B8] block">
                  Leis & Normas Grifadas
                </span>
                <span className="text-lg font-bold text-[#92DEFF] tabular-nums">
                  {ALL_HIGHLIGHTED_LAWS.length}+ dispositivos
                </span>
              </div>
              <div className="rounded-2xl bg-[#0F1B31]/90 border border-white/[0.1] px-4 py-3">
                <span className="text-[11px] text-[#94A3B8] block">
                  Fontes Abertas Oficiais
                </span>
                <span className="text-lg font-bold text-[#10B981] tabular-nums">
                  {totalOpenSources} acervos
                </span>
              </div>
              <div className="rounded-2xl bg-[#0F1B31]/90 border border-white/[0.1] px-4 py-3">
                <span className="text-[11px] text-[#94A3B8] block">
                  Meus Artigos Salvos
                </span>
                <span className="text-lg font-bold text-amber-300 tabular-nums">
                  {progress.bookmarkedLawIds.length} favoritos
                </span>
              </div>
            </div>
          </div>

          {/* Vitrine Rápida de Repositórios Públicos Oficiais */}
          <GlassCard variant="glass" className="p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#92DEFF] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#0086FF]" />
                Fontes Primárias Gratuitas & Domínio Público que Alimentam o Acervo
              </span>
              <Link
                href="/bancas"
                className="inline-flex items-center gap-1 text-xs text-[#94A3B8] hover:text-white"
              >
                <Target className="w-3.5 h-3.5 text-[#0086FF]" />
                <span>Explorar Todas as Bancas em Foco (8 Examinadoras)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {FEATURED_REPOSITORIES.map((repo) => (
                <a
                  key={repo.title}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-[#09182D]/90 hover:bg-[#0086FF]/14 border border-white/[0.08] hover:border-[#0086FF]/45 p-3 flex items-center justify-between gap-3 transition-all"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.06] text-[#92DEFF]">
                        {repo.tag}
                      </span>
                      <span className="text-[11px] text-[#94A3B8] truncate">
                        {repo.provider}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-white truncate mt-1">
                      {repo.title}
                    </p>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[#0086FF] shrink-0" />
                </a>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Filtros por Área do Conhecimento + Busca */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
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
                    "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer",
                    active
                      ? "bg-white text-[#020202] border-white shadow-[0_4px_14px_rgba(255,255,255,0.16)]"
                      : "bg-white/[0.04] text-[#94A3B8] border-white/[0.09] hover:text-white"
                  )}
                >
                  {CLUSTER_META[c].shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedBanca}
              onChange={(e) =>
                setSelectedBanca(e.target.value as BancaSlug | "all")
              }
              className="rounded-full bg-[#09182D] border border-white/[0.12] px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#0086FF]"
            >
              <option value="all">Todas as Bancas (8)</option>
              {BANCA_PROFILES.map((b) => (
                <option key={b.slug} value={b.slug}>
                  Grade {b.shortName}
                </option>
              ))}
            </select>

            <select
              value={selectedCareer}
              onChange={(e) =>
                setSelectedCareer(e.target.value as CareerTrack | "all")
              }
              className="rounded-full bg-[#09182D] border border-white/[0.12] px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#0086FF]"
            >
              <option value="all">Todas as Carreiras</option>
              {CAREER_TRACKS.filter((c) => c.id !== "geral").map((c) => (
                <option key={c.id} value={c.id}>
                  Carreira: {c.shortLabel}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setOnlyDeep((v) => !v)}
              className={cn(
                "px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer",
                onlyDeep
                  ? "bg-[#0086FF]/20 text-[#92DEFF] border-[#0086FF]/50"
                  : "bg-[#09182D] text-[#94A3B8] border-white/[0.1] hover:text-white"
              )}
            >
              ★ Destaque Lote 1 Aprofundado
            </button>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar disciplina, lei ou tema..."
                className="w-full rounded-full bg-[#09182D] border border-white/[0.12] pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#0086FF]"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#94A3B8]">
          <span>
            Exibindo <strong className="text-white">{filtered.length}</strong> de{" "}
            {ALL_STUDY_PACKAGES.length} disciplinas com material estruturado
          </span>
          <span className="hidden sm:inline">
            Clique em <strong>PDF</strong> para gerar a apostila A4 imediata ou abra o guia interativo
          </span>
        </div>

        {/* Grid das 61 Disciplinas */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((pkg) => {
            const studied = progress.studiedDisciplineSlugs.includes(pkg.slug);
            const clusterInfo = CLUSTER_META[pkg.cluster];

            return (
              <GlassCard
                key={pkg.slug}
                variant="glass"
                className="p-5 flex flex-col justify-between gap-4 glass-panel-hover"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full text-[11px] font-medium border",
                        clusterInfo.badgeClass
                      )}
                    >
                      {clusterInfo.shortLabel}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {pkg.tier === "lote_1_aprofundado" && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30 text-[10px] font-semibold">
                          Guia Completo
                        </span>
                      )}
                      {studied && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#10B981] font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Estudado
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <Link
                      href={`/materiais/${pkg.slug}`}
                      className="text-base sm:text-lg font-semibold text-white hover:text-[#92DEFF] transition-colors leading-snug block"
                    >
                      {pkg.discipline}
                    </Link>
                    <p className="text-xs text-[#94A3B8] mt-1.5 line-clamp-2 leading-relaxed">
                      {pkg.overview}
                    </p>
                  </div>

                  {/* Preview de Subtópicos */}
                  <div className="space-y-1.5 pt-1">
                    {pkg.essentialTopics.slice(0, 2).map((tp) => (
                      <div
                        key={tp.title}
                        className="flex items-center justify-between gap-2 text-xs rounded-xl bg-[#09182D]/80 border border-white/[0.06] px-3 py-1.5"
                      >
                        <span className="text-white/85 truncate">{tp.title}</span>
                        <span className="text-[10px] text-[#92DEFF] shrink-0">
                          {tp.weightLabel}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Bancas & Carreiras Vinculadas */}
                  <div className="flex flex-wrap items-center gap-1 pt-0.5">
                    {pkg.applicableBancas.slice(0, 5).map((bSlug) => (
                      <Link
                        key={bSlug}
                        href={`/bancas/${bSlug}`}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] hover:bg-[#0086FF]/20 text-[#92DEFF] border border-white/[0.08] uppercase font-medium transition-colors"
                        title={`Ver como a banca ${bSlug.toUpperCase()} cobra esta matéria`}
                      >
                        {bSlug}
                      </Link>
                    ))}
                    {pkg.applicableBancas.length > 5 && (
                      <span className="text-[10px] px-1.5 py-0.5 text-[#94A3B8]">
                        +{pkg.applicableBancas.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Badges de Recursos Inclusos */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-[#94A3B8]">
                    <span className="inline-flex items-center gap-1">
                      <Network className="w-3 h-3 text-[#0086FF]" />
                      Mapa Mental
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Scale className="w-3 h-3 text-amber-300" />
                      {pkg.highlightedLaws.length} Lei/Norma
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Bookmark className="w-3 h-3 text-[#10B981]" />
                      {formatNumber(pkg.questionsCount)} q. no banco
                    </span>
                  </div>
                </div>

                {/* Rodapé do Card */}
                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      openPrintableStudySheetPdf(pkg);
                      void recordPdfExported(pkg.slug);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.1] text-xs text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
                    title="Abrir Apostila A4 pronta para salvar em PDF"
                  >
                    <Download className="w-3.5 h-3.5 text-[#0086FF]" />
                    <span>PDF</span>
                  </button>

                  <Link href={`/materiais/${pkg.slug}`}>
                    <PillButton variant="primary" size="sm">
                      <FileText className="w-3.5 h-3.5" />
                      <span>Abrir Material</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </PillButton>
                  </Link>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
