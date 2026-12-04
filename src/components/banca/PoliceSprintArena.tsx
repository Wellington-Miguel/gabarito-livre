"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Brain,
  CheckCircle2,
  ChevronRight,
  Flame,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  Zap,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { QuestionCard } from "@/components/question/QuestionCard";
import { FGV_POLICE_DISCIPLINES } from "@/content/bancas/catalog";
import { fetchQuestionsPage } from "@/lib/repositories/data-repository";
import { isCardDue } from "@/lib/repositories/banca-study-repository";
import { useStudy } from "@/providers/study-provider";
import type {
  BancaDisciplinePriority,
  BancaFlashcard,
  BancaTip,
  SrsCardProgress,
  SrsRating,
} from "@/types/banca";
import type { QuestionWithContext } from "@/types/database";

interface PoliceSprintArenaProps {
  bancaShortName?: string;
  availableDisciplines?: BancaDisciplinePriority[];
  initialDiscipline: string;
  tips: BancaTip[];
  flashcards: BancaFlashcard[];
  srsMap: Record<string, SrsCardProgress>;
  sprintCompletedCount: number;
  onReviewCard: (cardId: string, rating: SrsRating) => Promise<unknown>;
  onFinishSprint: () => Promise<unknown>;
}

type SprintStep = "setup" | "briefing" | "flashcards" | "questions" | "done";

export function PoliceSprintArena({
  bancaShortName = "Banca",
  availableDisciplines,
  initialDiscipline,
  tips,
  flashcards,
  srsMap,
  sprintCompletedCount,
  onReviewCard,
  onFinishSprint,
}: PoliceSprintArenaProps) {
  const discList = availableDisciplines ?? FGV_POLICE_DISCIPLINES;
  const { answersMap } = useStudy();
  const [discipline, setDiscipline] = useState(
    initialDiscipline || discList[0]?.discipline || "Língua Portuguesa"
  );
  const [step, setStep] = useState<SprintStep>("setup");

  // Sincroniza quando o usuário clica em "Sprint 15m" a partir do Radar Policial
  useEffect(() => {
    if (initialDiscipline) {
      setDiscipline(initialDiscipline);
    }
  }, [initialDiscipline]);

  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const [sprintQuestions, setSprintQuestions] = useState<QuestionWithContext[]>(
    []
  );
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  const activeTip = useMemo(() => {
    return (
      tips.find((t) => t.discipline === discipline) ??
      tips[0] ??
      null
    );
  }, [discipline, tips]);

  const sprintDeck = useMemo(() => {
    const byDisc = flashcards.filter((c) => c.discipline === discipline);
    const pool = byDisc.length > 0 ? byDisc : flashcards;
    const dueFirst = [...pool].sort((a, b) => {
      const aDue = isCardDue(srsMap[a.id]) ? 0 : 1;
      const bDue = isCardDue(srsMap[b.id]) ? 0 : 1;
      return aDue - bDue;
    });
    return dueFirst.slice(0, 4);
  }, [discipline, flashcards, srsMap]);

  const loadLiveQuestions = useCallback(async () => {
    setLoadingQuestions(true);
    try {
      const res = await fetchQuestionsPage(
        {
          banca: "",
          discipline,
          module: "",
          year: "",
          uf: "",
          level: "",
          cargoQuery: "",
          keyword: "",
          status: "unanswered",
          hideAnnulled: true,
          onlyWithImage: false,
          questionType: "",
        },
        1,
        5,
        answersMap
      );
      setSprintQuestions(res.items.slice(0, 5));
    } finally {
      setLoadingQuestions(false);
    }
  }, [answersMap, discipline]);

  const handleStart = () => {
    setCardIdx(0);
    setCardFlipped(false);
    setStep("briefing");
    void loadLiveQuestions();
  };

  const handleSprintCardRate = async (rating: SrsRating) => {
    const card = sprintDeck[cardIdx];
    if (card) {
      await onReviewCard(card.id, rating);
    }
    setCardFlipped(false);
    if (cardIdx + 1 < sprintDeck.length) {
      setCardIdx((i) => i + 1);
    } else {
      setStep("questions");
    }
  };

  const handleCompleteSprint = async () => {
    await onFinishSprint();
    setStep("done");
  };

  return (
    <div className="space-y-6">
      {step === "setup" && (
        <GlassCard variant="elevated" className="p-6 sm:p-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-xs font-medium text-amber-300">
                <Zap className="w-3.5 h-3.5" />
                <span>Treino Guiado Anti-Procrastinação • 15 Minutos</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                Sprint Tático • {bancaShortName} —{" "}
                <span className="text-ice-gradient">Ciclo Completo</span>
              </h3>

              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Sem perder tempo escolhendo filtros: o Sprint encadeia{" "}
                <strong className="text-white">1 Briefing de Dica da Banca</strong>{" "}
                + <strong className="text-white">4 Flashcards SRS</strong> +{" "}
                <strong className="text-white">
                  5 Questões Reais da Matéria
                </strong>{" "}
                direto do banco oficial em uma única sessão guiada.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl bg-[#09182D] border border-white/[0.08] p-3.5">
                  <span className="text-xs text-[#92DEFF] font-semibold">
                    Etapa 1 (2m)
                  </span>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Dica da {bancaShortName}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#09182D] border border-white/[0.08] p-3.5">
                  <span className="text-xs text-[#92DEFF] font-semibold">
                    Etapa 2 (5m)
                  </span>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    4 Flashcards Ativos
                  </p>
                </div>
                <div className="rounded-2xl bg-[#09182D] border border-white/[0.08] p-3.5">
                  <span className="text-xs text-[#92DEFF] font-semibold">
                    Etapa 3 (8m)
                  </span>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    5 Questões Reais
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#09182D] border border-white/[0.11] p-6 space-y-4">
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>Missão de Hoje</span>
                  <span className="inline-flex items-center gap-1 text-[#10B981] font-medium">
                    <Flame className="w-3.5 h-3.5" />
                    {sprintCompletedCount} sprints concluídos
                  </span>
                </div>

                <div>
                  <label className="block text-xs text-[#94A3B8] mb-1.5">
                    Escolha a Disciplina do Sprint
                  </label>
                  <select
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value)}
                    className="w-full rounded-2xl bg-[#0F1B31] border border-white/[0.14] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0086FF]"
                  >
                    {discList.map((d) => (
                      <option key={d.discipline} value={d.discipline}>
                        {d.discipline} (~{d.weightPercent}%)
                      </option>
                    ))}
                  </select>
                </div>

                <PillButton
                  type="button"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={handleStart}
                >
                  <Play className="w-4 h-4" />
                  Iniciar Sprint 15 Minutos
                </PillButton>
              </div>
            </div>
          </div>
        </GlassCard>
      )}

      {step === "briefing" && activeTip && (
        <GlassCard variant="elevated" className="p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#92DEFF]">
              Etapa 1 de 3 • Briefing Tático ({discipline})
            </span>
            <span className="text-xs text-[#94A3B8]">Leitura de 1 min</span>
          </div>

          <h4 className="text-xl font-semibold text-white">{activeTip.title}</h4>
          <p className="text-sm text-white/90 leading-relaxed whitespace-pre-line">
            {activeTip.decodedMeaning}
          </p>

          <div className="rounded-2xl bg-[#0086FF]/12 border border-[#0086FF]/35 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#CBEFFF]">
            <Lightbulb className="w-4 h-4 text-[#0086FF] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Regra de Ouro: </strong>
              {activeTip.goldenRule}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <PillButton
              type="button"
              variant="primary"
              size="lg"
              onClick={() => setStep("flashcards")}
            >
              <span>Avançar para Flashcards (Etapa 2/3)</span>
              <ChevronRight className="w-4 h-4" />
            </PillButton>
          </div>
        </GlassCard>
      )}

      {step === "flashcards" && sprintDeck[cardIdx] && (
        <GlassCard variant="elevated" className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#92DEFF]">
              Etapa 2 de 3 • Aquecimento SRS ({cardIdx + 1}/{sprintDeck.length})
            </span>
            <span className="text-xs text-[#94A3B8]">
              {sprintDeck[cardIdx].subtopic}
            </span>
          </div>

          {!cardFlipped ? (
            <div className="py-6 space-y-6">
              <p className="text-lg font-medium text-white leading-relaxed">
                {sprintDeck[cardIdx].front}
              </p>
              <PillButton
                type="button"
                variant="primary"
                size="md"
                onClick={() => setCardFlipped(true)}
              >
                <Brain className="w-4 h-4" />
                Mostrar Resposta
              </PillButton>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#09182D] border border-[#0086FF]/35 p-5 text-sm text-white/95 leading-relaxed whitespace-pre-line">
                {sprintDeck[cardIdx].back}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <PillButton
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => void handleSprintCardRate("again")}
                >
                  Errei (10m)
                </PillButton>
                <PillButton
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => void handleSprintCardRate("hard")}
                >
                  Difícil (1d)
                </PillButton>
                <PillButton
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => void handleSprintCardRate("good")}
                >
                  Bom (3d+)
                </PillButton>
                <PillButton
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => void handleSprintCardRate("easy")}
                >
                  Fácil (7d+)
                </PillButton>
              </div>
            </div>
          )}
        </GlassCard>
      )}

      {step === "questions" && (
        <div className="space-y-5">
          <GlassCard
            variant="elevated"
            className="p-5 flex flex-wrap items-center justify-between gap-3"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#92DEFF]">
                Etapa 3 de 3 • Fogo Real FGV ({discipline})
              </span>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Resolva as questões oficiais abaixo e finalize o Sprint para registrar sua meta diária!
              </p>
            </div>

            <PillButton
              type="button"
              variant="primary"
              size="md"
              onClick={() => void handleCompleteSprint()}
            >
              <CheckCircle2 className="w-4 h-4" />
              Concluir Sprint de Hoje
            </PillButton>
          </GlassCard>

          {loadingQuestions ? (
            <GlassCard
              variant="glass"
              className="p-10 flex items-center justify-center gap-3 text-sm text-[#94A3B8]"
            >
              <Loader2 className="w-5 h-5 animate-spin text-[#0086FF]" />
              Carregando 5 questões inéditas da FGV em {discipline}...
            </GlassCard>
          ) : sprintQuestions.length === 0 ? (
            <GlassCard
              variant="glass"
              className="p-8 text-center text-sm text-[#94A3B8]"
            >
              Conecte sua chave pública do Supabase no topo para puxar as 5 questões reais desta etapa, ou conclua a revisão teórica do Sprint!
            </GlassCard>
          ) : (
            <div className="space-y-5">
              {sprintQuestions.map((q, idx) => (
                <QuestionCard
                  key={q.question_hash}
                  question={q}
                  displayNumber={idx + 1}
                  appearances={q.exam_questions}
                />
              ))}

              <div className="flex justify-end">
                <PillButton
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={() => void handleCompleteSprint()}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Finalizar Sprint 15 Minutos
                </PillButton>
              </div>
            </div>
          )}
        </div>
      )}

      {step === "done" && (
        <GlassCard variant="elevated" className="p-8 sm:p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/35 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
          </div>
          <h3 className="text-2xl font-bold text-white">
            Sprint Policial FGV Concluído!
          </h3>
          <p className="text-sm text-[#94A3B8] max-w-md mx-auto">
            Você acumulou{" "}
            <strong className="text-white">
              {sprintCompletedCount} sprints completos
            </strong>
            , atualizou seu algoritmo de repetição espaçada e treinou direto nas questões reais da FGV.
          </p>
          <div className="pt-2 flex justify-center">
            <PillButton
              type="button"
              variant="primary"
              size="md"
              onClick={() => setStep("setup")}
            >
              <RotateCcw className="w-4 h-4" />
              Preparar Novo Sprint
            </PillButton>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
