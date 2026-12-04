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
  Download,
  GitBranch,
  Library,
  Lightbulb,
  Shield,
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
import { BANCA_PROFILES } from "@/content/bancas/catalog";
import {
  FGV_ALL_FLASHCARDS,
  FGV_CONFUSING_PAIRS_DUELS,
  FGV_FLOWCHARTS,
  FGV_TIPS,
} from "@/content/bancas/fgv";
import { useBancaStudy } from "@/lib/hooks/use-banca-study";
import { isCardDue } from "@/lib/repositories/banca-study-repository";
import { cn } from "@/lib/utils";
import { useStudy } from "@/providers/study-provider";
import type { BancaSlug } from "@/types/banca";

type HubTab =
  | "radar"
  | "dossie"
  | "sprint"
  | "flashcards"
  | "fluxogramas"
  | "dicionario"
  | "duelo";

const TABS: { id: HubTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "radar", label: "Radar Policial 80/20", icon: Shield },
  { id: "dossie", label: "Dossiê & Referências", icon: BookMarked },
  { id: "sprint", label: "Sprint 15 min", icon: Zap },
  { id: "flashcards", label: "Flashcards SRS", icon: Brain },
  { id: "fluxogramas", label: "Fluxogramas", icon: GitBranch },
  { id: "dicionario", label: "Dicionário FGVês", icon: Lightbulb },
  { id: "duelo", label: "Duelo A vs. B", icon: Swords },
];

function BancaFocusDetailContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const slug = (params?.slug ?? "fgv").toLowerCase() as BancaSlug;

  const profile = BANCA_PROFILES.find((b) => b.slug === slug);
  const { answersList } = useStudy();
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
  } = useBancaStudy("fgv");

  const initialTab = (searchParams.get("tab") as HubTab) || "radar";
  const [activeTab, setActiveTab] = useState<HubTab>(
    TABS.some((t) => t.id === initialTab) ? initialTab : "radar"
  );
  const [flashcardDiscipline, setFlashcardDiscipline] = useState(
    searchParams.get("discipline") ?? ""
  );
  const [sprintDiscipline, setSprintDiscipline] = useState("");
  const [backupOpen, setBackupOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [backupFeedback, setBackupFeedback] = useState<string | null>(null);

  useEffect(() => {
    const qTab = searchParams.get("tab") as HubTab | null;
    if (qTab && TABS.some((t) => t.id === qTab)) {
      setActiveTab(qTab);
    }
  }, [searchParams]);

  const changeTab = (tab: HubTab) => {
    setActiveTab(tab);
    router.replace(`/bancas/${slug}?tab=${tab}`, { scroll: false });
  };

  const dueCount = useMemo(() => {
    return [...progress.customFlashcards, ...FGV_ALL_FLASHCARDS].filter((c) =>
      isCardDue(progress.srsMap[c.id])
    ).length;
  }, [progress.customFlashcards, progress.srsMap]);

  if (!profile || profile.status !== "active") {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <GlassCard variant="elevated" className="p-8 text-center space-y-4">
          <Target className="w-10 h-10 text-[#0086FF] mx-auto" />
          <h1 className="text-2xl font-bold text-white">
            {profile ? `${profile.name} — Em Preparação` : "Banca não encontrada"}
          </h1>
          <p className="text-sm text-[#94A3B8] max-w-md mx-auto">
            Atualmente todos os nossos esforços e as 58.336 questões auditadas estão concentrados no QG Tático da FGV.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link href="/bancas">
              <PillButton variant="outline" size="md">
                Voltar para Bancas
              </PillButton>
            </Link>
            <Link href="/bancas/fgv">
              <PillButton variant="primary" size="md">
                Abrir QG da FGV
              </PillButton>
            </Link>
          </div>
        </GlassCard>
      </div>
    );
  }

  const handleDownloadBackup = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gabarito-livre-fgv-backup-${new Date()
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
    <div className="w-full pb-20">
      {/* Cabeçalho do QG FGV */}
      <section className="bg-[#020202] border-b border-white/[0.08] pt-7 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/bancas"
              className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Todas as Bancas</span>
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
                <span>Backup / Portabilidade</span>
              </button>

              <Link href="/materiais">
                <PillButton variant="outline" size="sm">
                  <Library className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Biblioteca de Materiais (61)</span>
                </PillButton>
              </Link>

              <Link href="/questoes">
                <PillButton variant="outline" size="sm">
                  <BookOpen className="w-3.5 h-3.5 text-[#0086FF]" />
                  <span>Ir para 58k Questões FGV</span>
                </PillButton>
              </Link>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-0.5 rounded-full bg-[#0086FF]/20 text-[#92DEFF] border border-[#0086FF]/40 text-xs font-semibold">
                  QG ESPECIALISTA FGV
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30 text-xs font-medium">
                  <Shield className="w-3.5 h-3.5" />
                  Trilha Carreira Policial
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em]">
                Fundação Getulio Vargas — Preparação Aguçada
              </h1>
              <p className="text-xs sm:text-sm text-[#94A3B8] max-w-2xl">
                Domine o Português próprio da FGV, as pegadinhas de Penal/Processo Penal baseadas no STJ/STF e acelere sua retenção com repetição espaçada.
              </p>
            </div>

            {/* Mini KPIs do Aluno na Banca */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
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
                <span className="text-base font-bold text-white tabular-nums">
                  {progress.completedFlowchartIds.length}/{FGV_FLOWCHARTS.length}
                </span>
              </div>
              <div className="rounded-2xl bg-[#0F1B31] border border-white/[0.09] px-3.5 py-2.5">
                <span className="text-[11px] text-[#94A3B8] block">
                  Sprints 15m
                </span>
                <span className="text-base font-bold text-[#10B981] tabular-nums">
                  {progress.sprintCompletedCount} feitos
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

          {/* Barra de Abas das 6 Subfuncionalidades */}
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

      {/* Conteúdo Ativo da Subfuncionalidade */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === "radar" && (
          <PoliceRadarPanel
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

        {activeTab === "sprint" && (
          <PoliceSprintArena
            initialDiscipline={sprintDiscipline}
            tips={FGV_TIPS}
            flashcards={[...progress.customFlashcards, ...FGV_ALL_FLASHCARDS]}
            srsMap={progress.srsMap}
            sprintCompletedCount={progress.sprintCompletedCount}
            onReviewCard={reviewCard}
            onFinishSprint={completeSprint}
          />
        )}

        {activeTab === "flashcards" && (
          <FlashcardsArena
            officialCards={FGV_ALL_FLASHCARDS}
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
            flowcharts={FGV_FLOWCHARTS}
            completedIds={progress.completedFlowchartIds}
            onToggleCompleted={toggleFlowchartDone}
          />
        )}

        {activeTab === "dicionario" && (
          <TipsDictionaryPanel
            tips={FGV_TIPS}
            masteredTipIds={progress.masteredTipIds}
            onToggleMastered={toggleTipDone}
          />
        )}

        {activeTab === "duelo" && (
          <ConfusingPairsDuel
            items={FGV_CONFUSING_PAIRS_DUELS}
            bestStreak={progress.duelBestStreak}
            totalCorrect={progress.duelTotalCorrect}
            totalPlayed={progress.duelTotalPlayed}
            onAttempt={registerDuelAttempt}
          />
        )}
      </div>

      {/* Modal de Backup / Restauração JSON */}
      {backupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020202]/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-3xl bg-[#0F1B31] border border-white/[0.14] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Portabilidade & Backup Gratuito (JSON)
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
              Seu progresso SRS, sprints e flashcards pessoais já ficam salvos automaticamente neste navegador (e sincronizam na nuvem ao entrar na conta). Você também pode baixar uma cópia JSON a qualquer momento.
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
                placeholder='Cole aqui o conteúdo do arquivo JSON exportado...'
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
          Carregando QG Banca em foco...
        </div>
      }
    >
      <BancaFocusDetailContent />
    </Suspense>
  );
}
