"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  Download,
  GitBranch,
  Layers,
  Library,
  Lightbulb,
  Swords,
  Target,
  Upload,
  X,
  Zap,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { FlashcardsArena } from "@/components/banca/FlashcardsArena";
import { FlowchartExplorer } from "@/components/banca/FlowchartExplorer";
import { TipsDictionaryPanel } from "@/components/banca/TipsDictionaryPanel";
import { PoliceRadarPanel } from "@/components/banca/PoliceRadarPanel";
import { ConfusingPairsDuel } from "@/components/banca/ConfusingPairsDuel";
import { PoliceSprintArena } from "@/components/banca/PoliceSprintArena";
import { BancaDossierPanel } from "@/components/banca/BancaDossierPanel";
import {
  CAREER_TRACKS,
  getBancaProfile,
  getCareerMeta,
} from "@/content/bancas/catalog";
import { resolveBancaContent } from "@/content/bancas/multi-banca-content";
import { useBancaStudy } from "@/lib/hooks/use-banca-study";
import { isCardDue } from "@/lib/repositories/banca-study-repository";
import { cn, formatNumber } from "@/lib/utils";
import { useStudy } from "@/providers/study-provider";
import type { BancaSlug, CareerTrack } from "@/types/banca";

type HubTab =
  | "dicas"
  | "radar"
  | "dossie"
  | "flashcards"
  | "fluxogramas"
  | "duelo"
  | "sprint";

const TABS: {
  id: HubTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "dicas", label: "Dicas da Banca", icon: Lightbulb },
  { id: "radar", label: "Matriz & Prioridades", icon: Layers },
  { id: "dossie", label: "Dossiê & Referências", icon: BookMarked },
  { id: "flashcards", label: "Flashcards SRS", icon: Brain },
  { id: "fluxogramas", label: "Fluxogramas", icon: GitBranch },
  { id: "duelo", label: "Duelo A vs. B", icon: Swords },
  { id: "sprint", label: "Sprint 15 min", icon: Zap },
];

function normalizeTabParam(raw: string | null): HubTab {
  if (!raw) return "dicas";
  if (raw === "dicionario") return "dicas";
  if (TABS.some((t) => t.id === raw)) return raw as HubTab;
  return "dicas";
}

function normalizeCareerParam(raw: string | null): CareerTrack {
  if (!raw) return "geral";
  if (CAREER_TRACKS.some((c) => c.id === raw)) return raw as CareerTrack;
  return "geral";
}

function BancaFocusDetailContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const slug = (params?.slug ?? "fgv").toLowerCase() as BancaSlug;

  const profile = getBancaProfile(slug);
  const { answersList } = useStudy();

  const [activeCareer, setActiveCareer] = useState<CareerTrack>(() =>
    normalizeCareerParam(searchParams.get("carreira"))
  );
  const [activeTab, setActiveTab] = useState<HubTab>(() =>
    normalizeTabParam(searchParams.get("tab"))
  );

  const {
    progress,
    reviewCard,
    addCustomCard,
    deleteCustomCard,
    toggleFlowchartDone,
    toggleTipDone,
    completeSprint,
    registerDuelAttempt,
    exportBackup,
    importBackup,
  } = useBancaStudy(slug);

  const [flashcardDiscipline, setFlashcardDiscipline] = useState(
    searchParams.get("discipline") ?? ""
  );
  const [sprintDiscipline, setSprintDiscipline] = useState("");
  const [backupOpen, setBackupOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [backupFeedback, setBackupFeedback] = useState<string | null>(null);

  useEffect(() => {
    const qTab = searchParams.get("tab");
    if (qTab) setActiveTab(normalizeTabParam(qTab));
    const qCareer = searchParams.get("carreira");
    if (qCareer) setActiveCareer(normalizeCareerParam(qCareer));
  }, [searchParams]);

  const syncUrl = (nextTab: HubTab, nextCareer: CareerTrack) => {
    const qp = new URLSearchParams();
    qp.set("tab", nextTab);
    if (nextCareer !== "geral") {
      qp.set("carreira", nextCareer);
    }
    router.replace(`/bancas/${slug}?${qp.toString()}`, { scroll: false });
  };

  const changeTab = (tab: HubTab) => {
    setActiveTab(tab);
    syncUrl(tab, activeCareer);
  };

  const changeCareer = (career: CareerTrack) => {
    setActiveCareer(career);
    syncUrl(activeTab, career);
  };

  const bundle = useMemo(
    () => resolveBancaContent(slug, activeCareer),
    [activeCareer, slug]
  );

  const dueCount = useMemo(() => {
    return [...progress.customFlashcards, ...bundle.flashcards].filter((c) =>
      isCardDue(progress.srsMap[c.id])
    ).length;
  }, [bundle.flashcards, progress.customFlashcards, progress.srsMap]);

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <GlassCard variant="elevated" className="p-8 text-center space-y-4">
          <Target className="w-10 h-10 text-[#0086FF] mx-auto" />
          <h1 className="text-2xl font-bold text-white">Banca não encontrada</h1>
          <p className="text-sm text-[#94A3B8] max-w-md mx-auto">
            Selecione uma das 8 examinadoras configuradas na Central de Bancas.
          </p>
          <div className="pt-2 flex justify-center">
            <Link href="/bancas">
              <PillButton variant="primary" size="md">
                Voltar para Todas as Bancas
              </PillButton>
            </Link>
          </div>
        </GlassCard>
      </div>
    );
  }

  const careerMeta = getCareerMeta(activeCareer);
  const activeSummary =
    activeCareer === "geral"
      ? profile.generalSummary
      : profile.careerSummaries[activeCareer] ?? profile.generalSummary;

  const handleDownloadBackup = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gabarito-livre-${slug}-backup-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupFeedback("Backup JSON baixado com sucesso!");
  };

  const handleImportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!importText.trim()) return;
    try {
      await importBackup(importText.trim());
      setImportText("");
      setBackupFeedback("Progresso restaurado e mesclado com sucesso!");
    } catch {
      setBackupFeedback("JSON inválido. Verifique o arquivo exportado.");
    }
  };

  return (
    <div className="w-full flex-1 bg-dark-surface text-dark-on-surface pb-20">
      {/* Cabeçalho Institucional da Banca + Seletor Independente de Carreira */}
      <section className="hero-grid-bg border-b border-white/[0.08] pt-7 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/bancas"
              className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Todas as Bancas Examinadoras (8)</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setBackupFeedback(null);
                  setBackupOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-xs text-[#94A3B8] hover:text-white cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#0086FF]" />
                <span>Backup SRS</span>
              </button>

              <Link href={`/materiais`}>
                <PillButton variant="outline" size="sm">
                  <Library className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Material de Apoio (61)</span>
                </PillButton>
              </Link>

              <Link href="/questoes">
                <PillButton variant="primary" size="sm">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    {profile.stats.uniqueQuestions > 0
                      ? `${formatNumber(profile.stats.uniqueQuestions)} Questões ${profile.shortName}`
                      : "Banco de Questões"}
                  </span>
                </PillButton>
              </Link>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-0.5 rounded-full bg-[#0086FF]/20 text-[#92DEFF] border border-[#0086FF]/40 text-xs font-semibold">
                  BANCA EM FOCO • {profile.shortName}
                </span>
                <span className="px-3 py-0.5 rounded-full bg-white/[0.05] text-[#94A3B8] border border-white/[0.1] text-xs">
                  {profile.stats.typicalFormat}
                </span>
                <span className="px-3 py-0.5 rounded-full bg-white/[0.05] text-[#94A3B8] border border-white/[0.1] text-xs">
                  {profile.stats.penaltyModel}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em]">
                {profile.name}
              </h1>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                {profile.tagline}
              </p>
            </div>

            {/* Mini KPIs do Aluno nesta Banca */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
              <div className="rounded-2xl bg-[#0F1B31] border border-white/[0.09] px-3.5 py-2.5">
                <span className="text-[11px] text-[#94A3B8] block">
                  Dicas no Recorte
                </span>
                <span className="text-base font-bold text-white tabular-nums">
                  {bundle.tips.length} pílulas
                </span>
              </div>
              <div className="rounded-2xl bg-[#0F1B31] border border-white/[0.09] px-3.5 py-2.5">
                <span className="text-[11px] text-[#94A3B8] block">
                  SRS Para Hoje
                </span>
                <span className="text-base font-bold text-[#92DEFF] tabular-nums">
                  {dueCount} cartões
                </span>
              </div>
              <div className="rounded-2xl bg-[#0F1B31] border border-white/[0.09] px-3.5 py-2.5">
                <span className="text-[11px] text-[#94A3B8] block">
                  Fluxogramas
                </span>
                <span className="text-base font-bold text-[#10B981] tabular-nums">
                  {progress.completedFlowchartIds.length}/{bundle.flowcharts.length}
                </span>
              </div>
              <div className="rounded-2xl bg-[#0F1B31] border border-white/[0.09] px-3.5 py-2.5">
                <span className="text-[11px] text-[#94A3B8] block">
                  Recorde Duelo
                </span>
                <span className="text-base font-bold text-amber-300 tabular-nums">
                  {progress.duelBestStreak} seguidas
                </span>
              </div>
            </div>
          </div>

          {/* SELETOR DE ESCOPO: GERAL DA BANCA vs. OPÇÃO POR CARREIRA */}
          <div className="rounded-2xl bg-[#09182D]/90 border border-white/[0.1] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#92DEFF]">
                <Compass className="w-4 h-4 text-[#0086FF]" />
                <span>
                  Escopo na {profile.shortName}: escolha entre Dicas Gerais da Banca ou direcionamento por Carreira
                </span>
              </span>
              <span className="text-[11px] text-[#94A3B8]">
                Ativo agora: <strong className="text-white">{careerMeta.label}</strong>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {profile.supportedCareers.map((cId) => {
                const cm = getCareerMeta(cId);
                const selected = activeCareer === cId;
                return (
                  <button
                    key={cId}
                    type="button"
                    onClick={() => changeCareer(cId)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer",
                      selected
                        ? "bg-[#0086FF] text-white border-[#0086FF] shadow-[0_4px_14px_rgba(0,134,255,0.3)]"
                        : "bg-white/[0.04] text-[#94A3B8] border-white/[0.1] hover:text-white"
                    )}
                  >
                    {cId === "geral"
                      ? `Geral da ${profile.shortName}`
                      : cm.shortLabel}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-white/85 leading-relaxed bg-[#0F1B31]/80 rounded-xl px-3.5 py-2.5 border border-white/[0.07]">
              <strong className="text-[#92DEFF]">
                {activeCareer === "geral"
                  ? `DNA Geral da ${profile.shortName}: `
                  : `Como a ${profile.shortName} cobra ${careerMeta.shortLabel}: `}
              </strong>
              {activeSummary}
            </p>
          </div>

          {/* Barra de Abas das Funcionalidades */}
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
                  {tab.id === "flashcards" && dueCount > 0 && (
                    <span
                      className={cn(
                        "px-1.5 py-0.2 rounded-full text-[10px] font-bold",
                        active
                          ? "bg-[#0086FF] text-white"
                          : "bg-[#0086FF]/20 text-[#92DEFF]"
                      )}
                    >
                      {dueCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conteúdo Ativo */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === "dicas" && (
          <TipsDictionaryPanel
            bancaShortName={profile.shortName}
            activeCareer={activeCareer}
            tips={bundle.tips}
            masteredTipIds={progress.masteredTipIds}
            onToggleMastered={toggleTipDone}
          />
        )}

        {activeTab === "radar" && (
          <PoliceRadarPanel
            bancaProfile={profile}
            career={activeCareer}
            disciplines={bundle.disciplines}
            answersList={answersList}
            onJumpToFlashcards={(disc) => {
              setFlashcardDiscipline(disc);
              changeTab("flashcards");
            }}
            onStartSprintForDiscipline={(disc) => {
              setSprintDiscipline(disc);
              changeTab("sprint");
            }}
          />
        )}

        {activeTab === "dossie" && <BancaDossierPanel banca={slug} />}

        {activeTab === "flashcards" && (
          <FlashcardsArena
            bancaShortName={profile.shortName}
            availableDisciplines={bundle.disciplines}
            officialCards={bundle.flashcards}
            customCards={progress.customFlashcards}
            srsMap={progress.srsMap}
            selectedDiscipline={flashcardDiscipline}
            onSelectDiscipline={setFlashcardDiscipline}
            onReview={reviewCard}
            onAddCustomCard={addCustomCard}
            onDeleteCustomCard={deleteCustomCard}
          />
        )}

        {activeTab === "fluxogramas" && (
          <FlowchartExplorer
            flowcharts={bundle.flowcharts}
            completedIds={progress.completedFlowchartIds}
            onToggleCompleted={toggleFlowchartDone}
          />
        )}

        {activeTab === "duelo" && (
          <ConfusingPairsDuel
            items={bundle.duels}
            bestStreak={progress.duelBestStreak}
            totalCorrect={progress.duelTotalCorrect}
            totalPlayed={progress.duelTotalPlayed}
            onAttempt={registerDuelAttempt}
          />
        )}

        {activeTab === "sprint" && (
          <PoliceSprintArena
            bancaShortName={profile.shortName}
            availableDisciplines={bundle.disciplines}
            initialDiscipline={sprintDiscipline}
            tips={bundle.tips}
            flashcards={[...progress.customFlashcards, ...bundle.flashcards]}
            srsMap={progress.srsMap}
            sprintCompletedCount={progress.sprintCompletedCount}
            onReviewCard={reviewCard}
            onFinishSprint={completeSprint}
          />
        )}
      </div>

      {/* Modal de Backup / Restauração JSON */}
      {backupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020202]/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-3xl bg-[#0F1B31] border border-white/[0.14] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Portabilidade & Backup ({profile.shortName})
              </h3>
              <button
                type="button"
                onClick={() => setBackupOpen(false)}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Seu progresso SRS, sprints e flashcards pessoais desta banca ficam salvos automaticamente neste navegador (e sincronizam na nuvem ao entrar na conta).
            </p>

            <PillButton
              type="button"
              variant="primary"
              size="md"
              className="w-full"
              onClick={handleDownloadBackup}
            >
              <Download className="w-4 h-4" />
              Baixar Meu Progresso (.json)
            </PillButton>

            <form
              onSubmit={(e) => void handleImportSubmit(e)}
              className="pt-3 border-t border-white/[0.09] space-y-3"
            >
              <label className="block text-xs text-[#94A3B8]">
                Restaurar / Mesclar Backup JSON:
              </label>
              <textarea
                rows={4}
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder="Cole aqui o conteúdo do arquivo JSON exportado..."
                className="w-full rounded-2xl bg-[#09182D] border border-white/[0.12] p-3 text-xs font-mono text-white focus:outline-none focus:border-[#0086FF]"
              />
              <div className="flex justify-end">
                <PillButton type="submit" variant="outline" size="sm">
                  <Upload className="w-3.5 h-3.5" />
                  Importar e Mesclar
                </PillButton>
              </div>
            </form>

            {backupFeedback && (
              <div className="rounded-xl bg-[#10B981]/15 border border-[#10B981]/30 p-3 flex items-center gap-2 text-xs text-[#10B981]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{backupFeedback}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function BancaFocusDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-[#94A3B8]">
          Carregando Central da Banca...
        </div>
      }
    >
      <BancaFocusDetailContent />
    </Suspense>
  );
}
