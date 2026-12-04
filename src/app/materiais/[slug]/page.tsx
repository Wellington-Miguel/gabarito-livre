"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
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
import type {
  DisciplineStudyPackage,
  LearningStage,
} from "@/types/materials";

type MaterialTab = "resumo" | "mapa" | "leis" | "fontes";

const TABS: {
  id: MaterialTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "resumo", label: "Resumo Direto", icon: FileText },
  { id: "mapa", label: "Mapa Mental", icon: Network },
  { id: "leis", label: "Letra da Lei / Normas", icon: Scale },
  { id: "fontes", label: "Fontes Abertas & PDF", icon: Library },
];

const STAGE_META: Record<LearningStage, { label: string; cls: string }> = {
  base: {
    label: "Nível 1 • Base",
    cls: "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/35",
  },
  intermediario: {
    label: "Nível 2 • Aplicação",
    cls: "bg-[#0086FF]/15 text-[#92DEFF] border-[#0086FF]/35",
  },
  avancado: {
    label: "Nível 3 • Aprofundamento",
    cls: "bg-amber-500/15 text-amber-300 border-amber-400/35",
  },
};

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
  const [selectedSubtopicIdx, setSelectedSubtopicIdx] = useState<number>(() => {
    const raw = Number(searchParams.get("topico") ?? "1");
    return Number.isFinite(raw) && raw >= 1 ? raw - 1 : 0;
  });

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
    const qTopico = searchParams.get("topico");
    if (qTopico) {
      const n = Number(qTopico);
      if (Number.isFinite(n) && n >= 1) {
        setSelectedSubtopicIdx(n - 1);
      }
    }
  }, [searchParams]);

  const syncUrl = (tab: MaterialTab, topicIdx: number) => {
    const qp = new URLSearchParams();
    qp.set("topico", String(topicIdx + 1));
    qp.set("tab", tab);
    router.replace(`/materiais/${slug}?${qp.toString()}`, { scroll: false });
  };

  const changeTab = (tab: MaterialTab) => {
    setActiveTab(tab);
    syncUrl(tab, selectedSubtopicIdx);
  };

  const selectSubtopic = (idx: number) => {
    setSelectedSubtopicIdx(idx);
    syncUrl(activeTab, idx);
  };

  const subtopics = pkg?.subtopics ?? [];
  const safeIdx =
    subtopics.length === 0
      ? 0
      : Math.min(Math.max(0, selectedSubtopicIdx), subtopics.length - 1);
  const activeSubtopic = subtopics[safeIdx] ?? null;

  const subtopicQuestionsHref = useMemo(() => {
    if (!pkg) return "/questoes";
    const qp = new URLSearchParams();
    qp.set("discipline", pkg.discipline);
    if (activeSubtopic?.practiceKeyword) {
      qp.set("q", activeSubtopic.practiceKeyword);
    }
    return `/questoes?${qp.toString()}`;
  }, [activeSubtopic, pkg]);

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
  const completedInDiscipline = subtopics.filter((_, idx) =>
    progress.completedTopicKeys.includes(`${pkg.slug}:${idx}`)
  ).length;

  const handleExportPdf = () => {
    openPrintableStudySheetPdf(pkg);
    void recordPdfExported(pkg.slug);
  };

  return (
    <div className="w-full flex-1 bg-dark-surface text-dark-on-surface pb-20">
      {/* Cabeçalho da Disciplina */}
      <section className="hero-grid-bg border-b border-white/[0.08] pt-7 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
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
                <span>Apostila Completa (PDF)</span>
              </PillButton>

              <Link
                href={`/questoes?discipline=${encodeURIComponent(pkg.discipline)}`}
              >
                <PillButton variant="primary" size="sm">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    Todas as Questões ({formatNumber(pkg.questionsCount)})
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
                <span className="px-3 py-0.5 rounded-full bg-[#0086FF]/15 text-[#92DEFF] border border-[#0086FF]/35 text-xs font-medium">
                  {completedInDiscipline}/{subtopics.length} subtópicos concluídos
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em]">
                {pkg.discipline}
              </h1>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                {pkg.overview}
              </p>
            </div>

            {/* Card Multi-Banca & Multi-Carreira */}
            <div className="rounded-2xl bg-[#0F1B31] border border-[#0086FF]/35 p-4 max-w-md space-y-2 shrink-0">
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

              <div className="flex flex-wrap gap-1">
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
        </div>
      </section>

      {/* FLUXO PRINCIPAL: TRILHA DE SUBTÓPICOS (ESQ) -> MATERIAIS DO SUBTÓPICO + QUESTÕES (DIR) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Coluna 1: Trilha Gradual de Aprendizado por Subtópico */}
          <aside className="lg:col-span-4 space-y-3">
            <div className="px-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#92DEFF] flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#0086FF]" />
                1. Escolha o Subtópico (Ordem Gradual)
              </span>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Cada subtópico reúne seus próprios materiais de apoio e leva direto às questões do tema.
              </p>
            </div>

            <div className="space-y-2.5">
              {subtopics.map((sub, idx) => {
                const active = idx === safeIdx;
                const topicKey = `${pkg.slug}:${idx}`;
                const done = progress.completedTopicKeys.includes(topicKey);
                const stageMeta = STAGE_META[sub.stage];

                return (
                  <div
                    key={sub.id}
                    className={cn(
                      "rounded-2xl border p-4 transition-all",
                      active
                        ? "bg-[#0F1B31] border-[#0086FF] shadow-[0_8px_28px_rgba(0,134,255,0.18)]"
                        : "bg-[#09182D]/85 border-white/[0.08] hover:border-white/[0.18]"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <button
                        type="button"
                        onClick={() => selectSubtopic(idx)}
                        className="flex items-center gap-2 text-left cursor-pointer"
                      >
                        <span
                          className={cn(
                            "w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0",
                            active
                              ? "bg-[#0086FF] text-white"
                              : "bg-white/[0.08] text-white/80"
                          )}
                        >
                          {sub.order}
                        </span>
                        <span
                          className={cn(
                            "text-[10px] px-2 py-0.5 rounded-full border font-medium",
                            stageMeta.cls
                          )}
                        >
                          {stageMeta.label}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => void toggleTopicCompleted(topicKey)}
                        title={
                          done ? "Desmarcar subtópico" : "Concluir subtópico"
                        }
                        className="cursor-pointer shrink-0"
                      >
                        <CheckCircle2
                          className={cn(
                            "w-4 h-4 transition-colors",
                            done
                              ? "text-[#10B981]"
                              : "text-white/25 hover:text-white/60"
                          )}
                        />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectSubtopic(idx)}
                      className="w-full text-left cursor-pointer space-y-1"
                    >
                      <h3 className="text-sm font-semibold text-white leading-snug">
                        {sub.title}
                      </h3>
                      <p className="text-xs text-[#94A3B8] line-clamp-2 leading-relaxed">
                        {sub.summary}
                      </p>
                      <div className="pt-1 flex items-center justify-between text-[11px] text-[#92DEFF]">
                        <span>{sub.weightLabel}</span>
                        <span>
                          {sub.highlightedLaws.length} norma(s) • Mapa • Resumo
                        </span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Coluna 2: Workspace do Subtópico Selecionado -> Tipos de Materiais -> Questões */}
          {activeSubtopic && (
            <main className="lg:col-span-8 space-y-5">
              {/* Card Cabeçalho do Subtópico + Botão Direto para Questões daquele Tópico */}
              <GlassCard variant="elevated" className="p-5 sm:p-7 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "px-2.5 py-0.5 rounded-full text-[11px] font-semibold border",
                          STAGE_META[activeSubtopic.stage].cls
                        )}
                      >
                        Etapa {activeSubtopic.order} de {subtopics.length} •{" "}
                        {STAGE_META[activeSubtopic.stage].label}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-xs text-white/85">
                        {activeSubtopic.weightLabel}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                      {activeSubtopic.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                      {activeSubtopic.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-col items-stretch sm:items-end gap-2 shrink-0">
                    <Link href={subtopicQuestionsHref}>
                      <PillButton variant="primary" size="md" className="w-full">
                        <BookOpen className="w-4 h-4" />
                        <span>Questões deste Tópico</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </PillButton>
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        void toggleTopicCompleted(`${pkg.slug}:${safeIdx}`)
                      }
                      className={cn(
                        "inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer",
                        progress.completedTopicKeys.includes(
                          `${pkg.slug}:${safeIdx}`
                        )
                          ? "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40"
                          : "bg-white/[0.04] text-[#94A3B8] border-white/[0.1] hover:text-white"
                      )}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {progress.completedTopicKeys.includes(
                          `${pkg.slug}:${safeIdx}`
                        )
                          ? "Tópico Concluído"
                          : "Marcar Concluído"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Passo 2: Seletor de Tipo de Material de Apoio DENTRO do Subtópico */}
                <div className="pt-3 border-t border-white/[0.08] space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] block">
                    2. Escolha o Formato de Material de Apoio para este Subtópico:
                  </span>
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
                            "inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap border transition-all cursor-pointer",
                            active
                              ? "bg-white text-[#020202] border-white shadow-[0_4px_16px_rgba(255,255,255,0.18)]"
                              : "bg-[#09182D] text-[#94A3B8] border-white/[0.09] hover:text-white"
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
              </GlassCard>

              {/* Conteúdo do Formato Escolhido para o Subtópico */}
              {activeTab === "resumo" && (
                <div className="space-y-5">
                  {activeSubtopic.studyNotes.map((sec) => (
                    <GlassCard
                      key={sec.heading}
                      variant="glass"
                      className="p-6 space-y-4"
                    >
                      <h3 className="text-lg font-semibold text-white">
                        {sec.heading}
                      </h3>

                      <ul className="space-y-3">
                        {sec.bullets.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm text-white/90 leading-relaxed"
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

                  {/* Checklist deste Subtópico */}
                  <GlassCard variant="glass" className="p-5 sm:p-6 space-y-3">
                    <h4 className="text-sm font-semibold text-white">
                      Checklist Prático deste Subtópico
                    </h4>
                    <ul className="space-y-2">
                      {activeSubtopic.checklist.map((item, i) => (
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

                  {/* Adaptação por Banca */}
                  {Object.keys(pkg.bancaAngles).length > 0 && (
                    <GlassCard variant="glass" className="p-5 sm:p-6 space-y-3">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#92DEFF] block">
                        Como as Bancas Cobram {pkg.discipline}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {Object.entries(pkg.bancaAngles)
                          .filter(([, desc]) => Boolean(desc))
                          .map(([bSlug, desc]) => {
                            const bp = BANCA_PROFILES.find(
                              (b) => b.slug === bSlug
                            );
                            return (
                              <Link
                                key={bSlug}
                                href={`/bancas/${bSlug}`}
                                className="rounded-2xl bg-[#09182D] hover:bg-[#0086FF]/12 border border-white/[0.08] p-3.5 space-y-1 transition-all"
                              >
                                <span className="text-xs font-bold text-[#92DEFF] block">
                                  {bp?.shortName ?? bSlug.toUpperCase()}
                                </span>
                                <p className="text-xs text-[#94A3B8] leading-relaxed">
                                  {desc}
                                </p>
                              </Link>
                            );
                          })}
                      </div>
                    </GlassCard>
                  )}
                </div>
              )}

              {activeTab === "mapa" && (
                <InteractiveMindMap
                  key={activeSubtopic.id}
                  discipline={pkg.discipline}
                  root={activeSubtopic.mindMap}
                  onPrintPdf={handleExportPdf}
                />
              )}

              {activeTab === "leis" && (
                <HighlightedLawViewer
                  laws={activeSubtopic.highlightedLaws}
                  bookmarkedIds={progress.bookmarkedLawIds}
                  onToggleBookmark={toggleBookmarkedLaw}
                />
              )}

              {activeTab === "fontes" && (
                <div className="space-y-5">
                  <GlassCard variant="glass" className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#92DEFF]">
                          Apostila Completa em PDF (A4)
                        </span>
                        <h3 className="text-lg font-bold text-white">
                          Exportar Caderno de {pkg.discipline}
                        </h3>
                        <p className="text-xs text-[#94A3B8]">
                          Inclui todos os subtópicos, resumo, mapa mental, leis grifadas e checklist para impressão ou leitura offline.
                        </p>
                      </div>
                      <PillButton
                        type="button"
                        variant="primary"
                        size="md"
                        onClick={handleExportPdf}
                        className="shrink-0"
                      >
                        <Download className="w-4 h-4" />
                        <span>Gerar PDF</span>
                      </PillButton>
                    </div>
                  </GlassCard>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeSubtopic.openSources.map((src) => (
                      <GlassCard
                        key={src.id}
                        variant="glass"
                        className="p-5 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#0086FF]/15 border border-[#0086FF]/35 text-[11px] font-medium text-[#92DEFF]">
                              {KIND_BADGE[src.kind] ?? "Fonte Aberta"}
                            </span>
                            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#10B981]/12 border border-[#10B981]/30 text-[#10B981]">
                              {src.license}
                            </span>
                          </div>
                          <div>
                            <p className="text-xs text-[#94A3B8] font-medium">
                              {src.provider}
                            </p>
                            <h4 className="text-sm sm:text-base font-semibold text-white mt-0.5">
                              {src.title}
                            </h4>
                            <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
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

              {/* Rodapé de Navegação Gradual entre Subtópicos + CTA Questões */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <PillButton
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={safeIdx === 0}
                    onClick={() => selectSubtopic(safeIdx - 1)}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Subtópico Anterior</span>
                  </PillButton>

                  <PillButton
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={safeIdx >= subtopics.length - 1}
                    onClick={() => selectSubtopic(safeIdx + 1)}
                  >
                    <span>Próximo Subtópico</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </PillButton>
                </div>

                <Link href={subtopicQuestionsHref}>
                  <PillButton variant="primary" size="md">
                    <span>Praticar Questões de “{activeSubtopic.title.split(":")[0]}”</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </PillButton>
                </Link>
              </div>
            </main>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MaterialDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-[#94A3B8]">
          Carregando Trilha de Materiais...
        </div>
      }
    >
      <MaterialDetailContent />
    </Suspense>
  );
}
