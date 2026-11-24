"use client";

import React, { use, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { SegmentedPill } from "@/components/ui/SegmentedPill";
import { QuestionCard } from "@/components/question/QuestionCard";
import { ExamTimer } from "@/components/sim/ExamTimer";
import { QuestionGridNavigator } from "@/components/sim/QuestionGridNavigator";
import {
  ExamSummaryModal,
  type DisciplineScoreSummary,
} from "@/components/sim/ExamSummaryModal";
import { fetchExamSimulado } from "@/lib/repositories/data-repository";
import { useStudy } from "@/providers/study-provider";
import type { ExamQuestionWithDetails, ExamRow } from "@/types/database";

export default function SimuladoExamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const examId = decodeURIComponent(id);
  const { submitAnswer, connectionVersion } = useStudy();

  const [exam, setExam] = useState<ExamRow | null>(null);
  const [items, setItems] = useState<ExamQuestionWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Modo de Resolução: "simulado" (gabarito só ao finalizar) vs "caderno" (feedback imediato)
  const [studyMode, setStudyMode] = useState<"simulado" | "caderno">("simulado");
  // Visualização: "foco" (1 questão por vez) vs "lista" (caderno contínuo)
  const [viewLayout, setViewLayout] = useState<"foco" | "lista">("foco");

  const [activeNum, setActiveNum] = useState<number>(1);
  const [selections, setSelections] = useState<Record<number, string>>({});
  const [finished, setFinished] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [mobileGridOpen, setMobileGridOpen] = useState(false);

  // Cronômetro
  const [seconds, setSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchExamSimulado(examId).then((res) => {
      if (!active) return;
      setExam(res.exam);
      setItems(res.items);
      if (res.items.length > 0) {
        setActiveNum(res.items[0].question_number);
      }
      if (res.error) setErrorMsg(res.error);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [examId, connectionVersion]);

  useEffect(() => {
    if (!timerRunning || finished || loading || items.length === 0) return;
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning, finished, loading, items.length]);

  const currentIndex = useMemo(() => {
    const idx = items.findIndex((i) => i.question_number === activeNum);
    return idx >= 0 ? idx : 0;
  }, [items, activeNum]);

  const currentItem = items[currentIndex] ?? null;

  const handleSimSelect = (qNum: number, letter: string) => {
    if (finished) return;
    setSelections((prev) => ({ ...prev, [qNum]: letter }));
  };

  // Cálculo de nota do Simulado
  const summaryStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    const discMap = new Map<string, DisciplineScoreSummary>();

    for (const item of items) {
      const chosen = selections[item.question_number];
      const official = (item.answer ?? "").trim().toUpperCase();
      const dName = item.discipline || "Conhecimentos Específicos";
      const entry = discMap.get(dName) ?? {
        discipline: dName,
        total: 0,
        correct: 0,
        answered: 0,
      };
      entry.total += 1;

      if (item.annulled) {
        correct += 1;
        entry.correct += 1;
        if (chosen) entry.answered += 1;
      } else if (!chosen) {
        blank += 1;
      } else {
        entry.answered += 1;
        if (chosen.toUpperCase() === official) {
          correct += 1;
          entry.correct += 1;
        } else {
          wrong += 1;
        }
      }
      discMap.set(dName, entry);
    }

    return {
      correct,
      wrong,
      blank,
      byDiscipline: Array.from(discMap.values()).sort(
        (a, b) => b.total - a.total
      ),
    };
  }, [items, selections]);

  const handleFinishExam = async () => {
    if (finishing) return;
    setFinishing(true);
    setTimerRunning(false);
    setFinished(true);

    // Persiste todas as questões respondidas no AnswerRepository (LocalStorage ou RPC submit_answer)
    try {
      for (const item of items) {
        const chosen = selections[item.question_number];
        if (!chosen || !item.questions) continue;
        const official = (item.answer ?? "").trim().toUpperCase();
        const isCorrect =
          item.annulled || chosen.toUpperCase() === official;
        await submitAnswer({
          question_hash: item.question_hash,
          selected_option: chosen,
          is_correct: isCorrect,
          exam_id: examId,
          discipline: item.discipline,
          module: item.module,
        });
      }
    } finally {
      setFinishing(false);
      setSummaryOpen(true);
    }
  };

  const jumpToQuestion = (qNum: number) => {
    setActiveNum(qNum);
    setMobileGridOpen(false);
    if (viewLayout === "lista") {
      const el = document.getElementById(`exam-q-${qNum}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <GlassCard className="p-6 h-28 animate-pulse" />
        <GlassCard className="p-8 h-96 animate-pulse" />
      </div>
    );
  }

  if (errorMsg || !exam || items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <GlassCard hatch className="p-8 text-center">
          <h2 className="text-lg font-semibold text-white mb-2">
            Não foi possível carregar este caderno
          </h2>
          <p className="text-sm text-[#94A3B8] mb-6">
            {errorMsg ?? "Caderno de prova não encontrado na base."}
          </p>
          <Link href="/provas">
            <PillButton variant="primary" size="sm">
              <ArrowLeft className="w-4 h-4" />
              Voltar ao catálogo de provas
            </PillButton>
          </Link>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Barra Superior do Simulado */}
      <GlassCard variant="glass" className="p-4 sm:p-5 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <Link
              href="/provas"
              className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white mb-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Catálogo de Provas
            </Link>
            <h1 className="text-lg sm:text-xl font-semibold text-white truncate">
              {exam.cargo_title}
            </h1>
            <p className="text-xs text-[#94A3B8] truncate mt-0.5">
              {exam.concurso_title} • {exam.year} • {exam.uf} • {exam.level} (
              {items.length} questões)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <ExamTimer
              seconds={seconds}
              running={timerRunning}
              finished={finished}
              onToggle={() => setTimerRunning((r) => !r)}
              onReset={() => setSeconds(0)}
            />

            {studyMode === "simulado" && !finished && (
              <PillButton
                variant="primary"
                size="sm"
                disabled={finishing}
                onClick={() => void handleFinishExam()}
              >
                <CheckCheck className="w-4 h-4" />
                <span>{finishing ? "Corrigindo..." : "Finalizar Simulado"}</span>
              </PillButton>
            )}

            {finished && (
              <PillButton
                variant="primary"
                size="sm"
                onClick={() => setSummaryOpen(true)}
              >
                Ver Desempenho ({summaryStats.correct}/{items.length})
              </PillButton>
            )}
          </div>
        </div>

        {/* Controles Secundários: Simulado vs Estudo Comentado + Foco vs Lista */}
        <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <SegmentedPill
            size="sm"
            options={[
              { value: "simulado", label: "Simulado Fechado" },
              { value: "caderno", label: "Caderno Aberto" },
            ]}
            value={studyMode}
            onChange={(m) => setStudyMode(m)}
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileGridOpen((v) => !v)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] text-xs text-white cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#0086FF]" />
              Grade ({Object.keys(selections).length}/{items.length})
            </button>

            <div className="inline-flex rounded-full bg-[#09182D] border border-white/[0.1] p-0.5">
              <button
                type="button"
                onClick={() => setViewLayout("foco")}
                className={`px-3 py-1 rounded-full text-xs flex items-center gap-1 cursor-pointer ${
                  viewLayout === "foco"
                    ? "bg-white text-[#020202] font-medium"
                    : "text-[#94A3B8] hover:text-white"
                }`}
              >
                <LayoutGrid className="w-3 h-3" />
                1 por vez
              </button>
              <button
                type="button"
                onClick={() => setViewLayout("lista")}
                className={`px-3 py-1 rounded-full text-xs flex items-center gap-1 cursor-pointer ${
                  viewLayout === "lista"
                    ? "bg-white text-[#020202] font-medium"
                    : "text-[#94A3B8] hover:text-white"
                }`}
              >
                <List className="w-3 h-3" />
                Folha corrida
              </button>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Grade Colapsável no Mobile */}
      {mobileGridOpen && (
        <div className="lg:hidden mb-6">
          <QuestionGridNavigator
            items={items}
            activeNumber={activeNum}
            selections={selections}
            finished={finished}
            onSelectQuestion={jumpToQuestion}
          />
        </div>
      )}

      {/* Grid Principal: Questão(ões) + Grade Lateral */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 xl:col-span-9 space-y-6">
          {viewLayout === "foco" && currentItem && currentItem.questions ? (
            <>
              <QuestionCard
                key={currentItem.question_number}
                question={{
                  ...currentItem.questions,
                  discipline: currentItem.discipline,
                  module: currentItem.module,
                  answer: currentItem.answer,
                  annulled: currentItem.annulled,
                }}
                displayNumber={currentItem.question_number}
                examContext={{
                  exam_id: exam.exam_id,
                  concurso_title: exam.concurso_title,
                  cargo_title: exam.cargo_title,
                  year: exam.year,
                  uf: exam.uf,
                  level: exam.level,
                }}
                deferredFeedback={studyMode === "simulado"}
                simSelectedOption={
                  selections[currentItem.question_number] ?? null
                }
                onSimSelectOption={(letter) =>
                  handleSimSelect(currentItem.question_number, letter)
                }
                forceReveal={finished}
                defaultExpandBaseText
              />

              {/* Navegação Anterior / Próxima */}
              <div className="flex items-center justify-between gap-3">
                <PillButton
                  variant="outline"
                  disabled={currentIndex <= 0}
                  onClick={() =>
                    jumpToQuestion(items[currentIndex - 1].question_number)
                  }
                >
                  <ChevronLeft className="w-4 h-4" />
                  Questão Anterior
                </PillButton>

                <span className="text-xs text-[#94A3B8]">
                  {currentIndex + 1} de {items.length}
                </span>

                {currentIndex < items.length - 1 ? (
                  <PillButton
                    variant="primary"
                    onClick={() =>
                      jumpToQuestion(items[currentIndex + 1].question_number)
                    }
                  >
                    Próxima Questão
                    <ChevronRight className="w-4 h-4" />
                  </PillButton>
                ) : studyMode === "simulado" && !finished ? (
                  <PillButton
                    variant="primary"
                    onClick={() => void handleFinishExam()}
                  >
                    <CheckCheck className="w-4 h-4" />
                    Finalizar Simulado
                  </PillButton>
                ) : (
                  <div />
                )}
              </div>
            </>
          ) : (
            <div className="space-y-6">
              {items.map(
                (item) =>
                  item.questions && (
                    <div
                      key={item.question_number}
                      id={`exam-q-${item.question_number}`}
                      className="scroll-mt-24"
                    >
                      <QuestionCard
                        question={{
                          ...item.questions,
                          discipline: item.discipline,
                          module: item.module,
                          answer: item.answer,
                          annulled: item.annulled,
                        }}
                        displayNumber={item.question_number}
                        examContext={{
                          exam_id: exam.exam_id,
                          concurso_title: exam.concurso_title,
                          cargo_title: exam.cargo_title,
                          year: exam.year,
                          uf: exam.uf,
                          level: exam.level,
                        }}
                        deferredFeedback={studyMode === "simulado"}
                        simSelectedOption={
                          selections[item.question_number] ?? null
                        }
                        onSimSelectOption={(letter) =>
                          handleSimSelect(item.question_number, letter)
                        }
                        forceReveal={finished}
                      />
                    </div>
                  )
              )}
            </div>
          )}
        </div>

        {/* Grade Lateral Desktop */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24">
          <QuestionGridNavigator
            items={items}
            activeNumber={activeNum}
            selections={selections}
            finished={finished}
            onSelectQuestion={jumpToQuestion}
          />
        </aside>
      </div>

      {/* Modal Final de Resumo */}
      <ExamSummaryModal
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
        examTitle={exam.concurso_title}
        cargoTitle={exam.cargo_title}
        elapsedSeconds={seconds}
        totalQuestions={items.length}
        answeredCount={Object.keys(selections).length}
        correctCount={summaryStats.correct}
        wrongCount={summaryStats.wrong}
        blankCount={summaryStats.blank}
        byDiscipline={summaryStats.byDiscipline}
      />
    </div>
  );
}
