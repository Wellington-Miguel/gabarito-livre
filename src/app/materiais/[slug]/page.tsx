"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Library,
  Network,
  Scale,
  Sparkles,
  Target,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { InteractiveMindMap } from "@/components/materiais/InteractiveMindMap";
import { HighlightedLawViewer } from "@/components/materiais/HighlightedLawViewer";
import { openPrintableStudySheetPdf } from "@/components/materiais/pdf-sheet-exporter";
import { CLUSTER_META, getStudyPackageBySlug } from "@/content/materiais";
import { BANCA_PROFILES, CAREER_TRACKS } from "@/content/bancas/catalog";
import { useMaterialsStudy } from "@/lib/hooks/use-materials-study";
import { MaterialsRepository } from "@/lib/repositories/materials-repository";
import { cn, formatNumber } from "@/lib/utils";
import type { DisciplineStudyPackage } from "@/types/materials";

type MaterialTab = "resumo" | "mapa" | "leis" | "fontes";

const TABS: {
  id: MaterialTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "resumo", label: "Resumo & Tópicos 80/20", icon: FileText },
  { id: "mapa", label: "Mapa Mental Interativo", icon: Network },
  { id: "leis", label: "Letra da Lei & Normas Grifadas", icon: Scale },
  { id: "fontes", label: "Fontes Abertas & PDF", icon: Library },
];

const KIND_BADGE: Record<string, string> = {
  lei_oficial: "Legislação Oficial",
  apostila_aberta: "Apostila / Livro Aberto",
  jurisprudencia: "Jurisprudência / Súmulas",
  manual_tecnico: "Manual Técnico Público",
  curso_gratuito: "Curso Gratuito Oficial",
};

function MaterialDetailContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const slug = params?.slug ?? "";

  const [pkg, setPkg] = useState<DisciplineStudyPackage | null>(
    () => getStudyPackageBySlug(slug) ?? null
  );

  const {
    progress,
    toggleStudiedDiscipline,
    toggleBookmarkedLaw,
    toggleTopicCompleted,
    recordPdfExported,
  } = useMaterialsStudy();

  const initialTab = (searchParams.get("tab") as MaterialTab) || "resumo";
  const [activeTab, setActiveTab] = useState<MaterialTab>(
    TABS.some((t) => t.id === initialTab) ? initialTab : "resumo"
  );

  useEffect(() => {
    setPkg(getStudyPackageBySlug(slug) ?? null);
    let active = true;
    void MaterialsRepository.fetchDisciplinePackage(slug).then((cloudMerged) => {
      if (active && cloudMerged) {
        setPkg(cloudMerged);
      }
    });
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    const qTab = searchParams.get("tab") as MaterialTab | null;
    if (qTab && TABS.some((t) => t.id === qTab)) {
      setActiveTab(qTab);
    }
  }, [searchParams]);

  const changeTab = (tab: MaterialTab) => {
    setActiveTab(tab);
    router.replace(`/materiais/${slug}?tab=${tab}`, { scroll: false });
  };

  if (!pkg) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <GlassCard variant="elevated" className="p-8 text-center space-y-4">
          <Library className="w-10 h-10 text-[#0086FF] mx-auto" />
          <h1 className="text-2xl font-bold text-white">
            Material não encontrado
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Escolha uma das 61 disciplinas canônicas na Biblioteca de Materiais.
          </p>
          <Link href="/materiais">
            <PillButton variant="primary" size="md">
              Voltar para Biblioteca de Materiais
            </PillButton>
          </Link>
        </GlassCard>
      </div>
    );
  }

  const isStudied = progress.studiedDisciplineSlugs.includes(pkg.slug);
  const clusterMeta = CLUSTER_META[pkg.cluster];

  const handleExportPdf = () => {
    openPrintableStudySheetPdf(pkg);
    void recordPdfExported(pkg.slug);
  };

  return (
    <div className="w-full pb-20">
      {/* Cabeçalho da Disciplina */}
      <section className="bg-[#020202] border-b border-white/[0.08] pt-7 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/materiais"
              className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Biblioteca de Materiais (61 Disciplinas)</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void toggleStudiedDiscipline(pkg.slug)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer",
                  isStudied
                    ? "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40"
                    : "bg-white/[0.04] text-[#94A3B8] border-white/[0.1] hover:text-white"
                )}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isStudied ? "Disciplina Estudada" : "Marcar Estudada"}</span>
              </button>

              <PillButton
                type="button"
                variant="outline"
                size="sm"
                onClick={handleExportPdf}
              >
                <Download className="w-3.5 h-3.5 text-[#0086FF]" />
                <span>Baixar / Imprimir PDF (A4)</span>
              </PillButton>

              <Link
                href={`/questoes?discipline=${encodeURIComponent(pkg.discipline)}`}
              >
                <PillButton variant="primary" size="sm">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    Praticar {formatNumber(pkg.questionsCount)} Questões
                  </span>
                </PillButton>
              </Link>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "px-3 py-0.5 rounded-full text-xs font-medium border",
                    clusterMeta.badgeClass
                  )}
                >
                  {clusterMeta.label}
                </span>
                <span className="px-3 py-0.5 rounded-full bg-white/[0.05] text-[#94A3B8] border border-white/[0.09] text-xs">
                  {pkg.module}
                </span>
                {pkg.tier === "lote_1_aprofundado" && (
                  <span className="px-3 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30 text-xs font-semibold">
                    ★ Guia Completo Aprofundado
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em]">
                {pkg.discipline}
              </h1>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                {pkg.overview}
              </p>
            </div>

            {/* Card Multi-Banca & Multi-Carreira */}
            <div className="rounded-2xl bg-[#0F1B31] border border-[#0086FF]/35 p-4 max-w-md space-y-2.5 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#92DEFF]">
                  <Target className="w-3.5 h-3.5 text-[#0086FF]" />
                  Vinculado a {pkg.applicableBancas.length} Bancas & Carreiras
                </span>
                <Link
                  href="/bancas"
                  className="text-[11px] text-[#94A3B8] hover:text-white inline-flex items-center gap-0.5"
                >
                  <span>Bancas</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {pkg.applicableBancas.map((bSlug) => {
                  const bp = BANCA_PROFILES.find((b) => b.slug === bSlug);
                  return (
                    <Link
                      key={bSlug}
                      href={`/bancas/${bSlug}`}
                      className="px-2.5 py-0.5 rounded-full bg-[#09182D] hover:bg-[#0086FF]/20 border border-white/[0.1] hover:border-[#0086FF]/50 text-[11px] font-medium text-white transition-colors"
                    >
                      {bp?.shortName ?? bSlug.toUpperCase()}
                    </Link>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-1 pt-0.5">
                {pkg.applicableCareers
                  .filter((c) => c !== "geral")
                  .map((cId) => {
                    const cm = CAREER_TRACKS.find((c) => c.id === cId);
                    return (
                      <span
                        key={cId}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-[#10B981]/12 border border-[#10B981]/30 text-[#10B981]"
                      >
                        {cm?.shortLabel ?? cId}
                      </span>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Barra de Abas */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => changeTab(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap border transition-all cursor-pointer",
                    active
                      ? "bg-white text-[#020202] border-white shadow-[0_4px_18px_rgba(255,255,255,0.2)]"
                      : "bg-white/[0.03] text-[#94A3B8] border-white/[0.08] hover:text-white hover:border-white/[0.18]"
                  )}
                >
                  <Icon
                    className={cn(
                      "w-4 h-4",
                      active ? "text-[#0086FF]" : "text-[#94A3B8]"
                    )}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conteúdo das Abas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === "resumo" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Coluna Principal: Resumos Diretos Estruturados */}
            <div className="lg:col-span-8 space-y-6">
              {pkg.summarySections.map((sec) => (
                <GlassCard
                  key={sec.heading}
                  variant="elevated"
                  className="p-6 sm:p-7 space-y-4"
                >
                  <h2 className="text-lg sm:text-xl font-semibold text-white">
                    {sec.heading}
                  </h2>

                  <ul className="space-y-3">
                    {sec.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-white/90 leading-relaxed"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#0086FF] mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {sec.highlightBox && (
                    <div className="rounded-2xl bg-[#09182D] border border-[#0086FF]/35 p-4 space-y-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#92DEFF] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#0086FF]" />
                        {sec.highlightBox.title}
                      </span>
                      <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                        {sec.highlightBox.content}
                      </p>
                    </div>
                  )}
                </GlassCard>
              ))}

              {/* Como Cada Grande Banca Cobra esta Disciplina */}
              {Object.keys(pkg.bancaAngles).length > 0 && (
                <GlassCard variant="glass" className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#92DEFF]">
                        Adaptação Tática por Examinadora
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-white">
                        Como as Principais Bancas Cobram {pkg.discipline}
                      </h3>
                    </div>
                    <Link
                      href="/bancas"
                      className="text-xs text-[#0086FF] hover:text-[#92DEFF] inline-flex items-center gap-1"
                    >
                      <span>Banca em Foco</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {Object.entries(pkg.bancaAngles)
                      .filter(([, desc]) => Boolean(desc))
                      .map(([bSlug, desc]) => {
                        const bp = BANCA_PROFILES.find((b) => b.slug === bSlug);
                        return (
                          <Link
                            key={bSlug}
                            href={`/bancas/${bSlug}`}
                            className="rounded-2xl bg-[#09182D] hover:bg-[#0086FF]/12 border border-white/[0.08] hover:border-[#0086FF]/40 p-4 space-y-1.5 transition-all"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-[#92DEFF]">
                                {bp?.shortName ?? bSlug.toUpperCase()}
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                            </div>
                            <p className="text-xs text-[#94A3B8] leading-relaxed">
                              {desc}
                            </p>
                          </Link>
                        );
                      })}
                  </div>
                </GlassCard>
              )}

              {/* Checklist de Revisão Rápida */}
              <GlassCard variant="glass" className="p-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-white">
                    Checklist Final de Domínio ({pkg.discipline})
                  </h3>
                  <button
                    type="button"
                    onClick={handleExportPdf}
                    className="text-xs text-[#92DEFF] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Gerar Apostila PDF
                  </button>
                </div>
                <ul className="space-y-2">
                  {pkg.pdfChecklist.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#94A3B8] leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>

            {/* Coluna Lateral: Matriz 80/20 Interativa + Atalhos */}
            <div className="lg:col-span-4 space-y-4">
              <GlassCard variant="glass" className="p-5 space-y-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#92DEFF]">
                    Roteiro Pareto 80/20
                  </span>
                  <h3 className="text-base font-semibold text-white mt-0.5">
                    Tópicos Mais Cobrados
                  </h3>
                </div>

                <div className="space-y-3">
                  {pkg.essentialTopics.map((tp, idx) => {
                    const topicKey = `${pkg.slug}:${idx}`;
                    const done = progress.completedTopicKeys.includes(topicKey);
                    const qParams = new URLSearchParams();
                    qParams.set("discipline", pkg.discipline);
                    if (tp.keyword) qParams.set("q", tp.keyword);

                    return (
                      <div
                        key={tp.title}
                        className="rounded-2xl bg-[#09182D] border border-white/[0.08] p-3.5 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => void toggleTopicCompleted(topicKey)}
                            className="flex items-start gap-2 text-left cursor-pointer"
                          >
                            <CheckCircle2
                              className={cn(
                                "w-4 h-4 shrink-0 mt-0.5 transition-colors",
                                done ? "text-[#10B981]" : "text-white/25"
                              )}
                            />
                            <span
                              className={cn(
                                "text-xs sm:text-sm font-semibold leading-snug",
                                done ? "line-through text-[#94A3B8]" : "text-white"
                              )}
                            >
                              {tp.title}
                            </span>
                          </button>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#0086FF]/15 text-[#92DEFF] shrink-0">
                            {tp.weightLabel}
                          </span>
                        </div>

                        <p className="text-xs text-[#94A3B8] leading-relaxed">
                          {tp.summary}
                        </p>

                        <div className="pt-1 flex justify-end">
                          <Link
                            href={`/questoes?${qParams.toString()}`}
                            className="inline-flex items-center gap-1 text-[11px] text-[#0086FF] hover:text-[#92DEFF]"
                          >
                            <span>Resolver questões deste tópico</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </GlassCard>

              <GlassCard variant="glass" className="p-5 space-y-3">
                <h4 className="text-sm font-semibold text-white">
                  Próximos Passos Recomendados
                </h4>
                <button
                  type="button"
                  onClick={() => changeTab("mapa")}
                  className="w-full rounded-xl bg-[#09182D] hover:bg-[#0086FF]/15 border border-white/[0.08] p-3 text-left text-xs text-white flex items-center justify-between cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Network className="w-4 h-4 text-[#0086FF]" />
                    Explorar Mapa Mental Interativo
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                </button>
                <button
                  type="button"
                  onClick={() => changeTab("leis")}
                  className="w-full rounded-xl bg-[#09182D] hover:bg-[#0086FF]/15 border border-white/[0.08] p-3 text-left text-xs text-white flex items-center justify-between cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Scale className="w-4 h-4 text-amber-300" />
                    Ler Letra da Lei / Normas Grifadas
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                </button>
                <Link
                  href="/bancas"
                  className="w-full rounded-xl bg-[#09182D] hover:bg-[#0086FF]/15 border border-white/[0.08] p-3 text-left text-xs text-white flex items-center justify-between"
                >
                  <span className="inline-flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#10B981]" />
                    Escolher Minha Banca e Carreira em /bancas
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                </Link>
              </GlassCard>
            </div>
          </div>
        )}

        {activeTab === "mapa" && (
          <InteractiveMindMap
            discipline={pkg.discipline}
            root={pkg.mindMap}
            onPrintPdf={handleExportPdf}
          />
        )}

        {activeTab === "leis" && (
          <HighlightedLawViewer
            laws={pkg.highlightedLaws}
            bookmarkedIds={progress.bookmarkedLawIds}
            onToggleBookmark={toggleBookmarkedLaw}
          />
        )}

        {activeTab === "fontes" && (
          <div className="space-y-6">
            {/* Gerador Destacado de Apostila PDF */}
            <GlassCard variant="elevated" className="p-6 sm:p-7">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#92DEFF]">
                    Exportação Gratuita & Offline
                  </span>
                  <h3 className="text-xl font-bold text-white">
                    Apostila & Ficha Tática em PDF — {pkg.discipline}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    Gera instantaneamente um caderno A4 limpo contendo a Matriz 80/20, Resumo Direto, Mapa Mental Esquematizado, Dispositivos Grifados e Checklist Pré-Prova para imprimir ou salvar no tablet/computador.
                  </p>
                </div>

                <PillButton
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={handleExportPdf}
                  className="shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Gerar PDF desta Disciplina</span>
                </PillButton>
              </div>
            </GlassCard>

            {/* Lista de Repositórios Abertos & Documentação Oficial */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {pkg.openSources.map((src) => (
                <GlassCard
                  key={src.id}
                  variant="glass"
                  className="p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0086FF]/15 border border-[#0086FF]/35 text-xs font-medium text-[#92DEFF]">
                        {KIND_BADGE[src.kind] ?? "Fonte Aberta"}
                      </span>
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#10B981]/12 border border-[#10B981]/30 text-[#10B981]">
                        {src.license}
                      </span>
                    </div>

                    <div>
                      <p className="text-xs text-[#94A3B8] font-medium">
                        {src.provider}
                      </p>
                      <h4 className="text-base font-semibold text-white mt-0.5">
                        {src.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#94A3B8] mt-2 leading-relaxed">
                        {src.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] flex justify-end">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <PillButton variant="outline" size="sm">
                        <span>Acessar Fonte Oficial</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#0086FF]" />
                      </PillButton>
                    </a>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MaterialDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-[#94A3B8]">
          Carregando Material de Apoio...
        </div>
      }
    >
      <MaterialDetailContent />
    </Suspense>
  );
}
