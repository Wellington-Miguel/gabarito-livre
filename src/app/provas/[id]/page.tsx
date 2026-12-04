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
import { SegmentedPill } from "@/components/ui/SegmentedPill";
import { QuestionCard } from "@/components/question/QuestionCard";
import { ExamTimer } from "@/components/sim/ExamTimer";
import { QuestionGridNavigator } from "@/components/sim/QuestionGridNavigator";
import {
  ExamSummaryModal,
  type DisciplineScoreSummary,
} from "@/components/sim/ExamSummaryModal";
import {
  ACTIVE_SIMULADO_KEY,
  type ActiveSimuladoSnapshot,
} from "@/lib/constants";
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

  const [studyMode, setStudyMode] = useState<"simulado" | "caderno">(
    "simulado"
  );
  const [viewLayout, setViewLayout] = useState<"foco" | "lista">("foco");

  const [activeNum, setActiveNum] = useState<number>(1);
  const [selections, setSelections] = useState<Record<number, string>>({});
  const [finished, setFinished] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [mobileGridOpen, setMobileGridOpen] = useState(false);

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

      // Restaura sessão em andamento deste mesmo caderno se existir
      try {
        const raw = window.localStorage.getItem(ACTIVE_SIMULADO_KEY);
        if (raw) {
          const saved = JSON.parse(raw) as ActiveSimuladoSnapshot;
          if (saved && saved.examId === examId) {
            if (saved.selections) setSelections(saved.selections);
            if (typeof saved.elapsedSeconds === "number") {
              setSeconds(saved.elapsedSeconds);
            }
          }
        }
      } catch {
        // ignore
      }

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

  // Persiste sessão em andamento localmente para o card "Em andamento" em /provas
  useEffect(() => {
    if (!exam || items.length === 0 || finished) return;
    const answeredCount = Object.keys(selections).length;
    if (answeredCount === 0 && seconds < 5) return;
    try {
      const snap: ActiveSimuladoSnapshot = {
        examId: exam.exam_id,
        cargoTitle: exam.cargo_title,
        concursoTitle: exam.concurso_title,
        year: exam.year,
        answeredCount,
        totalQuestions: items.length,
        elapsedSeconds: seconds,
        selections,
        updatedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(ACTIVE_SIMULADO_KEY, JSON.stringify(snap));
    } catch {
      // ignore storage quota errors
    }
  }, [exam, items.length, selections, seconds, finished]);

  const currentIndex = useMemo(() => {
    const idx = items.findIndex((i) => i.question_number === activeNum);
    return idx >= 0 ? idx : 0;
  }, [items, activeNum]);

  const currentItem = items[currentIndex] ?? null;

  const handleSimSelect = (qNum: number, letter: string) => {
    if (finished) return;
    setSelections((prev) => ({ ...prev, [qNum]: letter }));
  };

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

    try {
      const raw = window.localStorage.getItem(ACTIVE_SIMULADO_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ActiveSimuladoSnapshot;
        if (parsed?.examId === examId) {
          window.localStorage.removeItem(ACTIVE_SIMULADO_KEY);
        }
      }
    } catch {
      // ignore
    }

    try {
      for (const item of items) {
        const chosen = selections[item.question_number];
        if (!chosen || !item.questions) continue;
        const official = (item.answer ?? "").trim().toUpperCase();
        const isCorrect = item.annulled || chosen.toUpperCase() === official;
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
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10 space-y-6 w-full">
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 h-28 animate-pulse" />
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-8 h-96 animate-pulse" />
      </div>
    );
  }

  if (errorMsg || !exam || items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 w-full">
        <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-8 text-center">
          <h2 className="font-title text-title-lg text-light-on-surface mb-2">
            Não foi possível carregar este caderno
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant mb-6">
            {errorMsg ?? "Caderno de prova não encontrado na base."}
          </p>
          <Link
            href="/provas"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao catálogo de provas</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Top Simulado Header Band */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <Link
                href="/provas"
                className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary hover:underline mb-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Catálogo de Provas</span>
              </Link>
              <h1 className="font-headline text-headline-md text-light-on-surface truncate">
                {exam.cargo_title}
              </h1>
              <p className="font-label text-label-sm text-light-on-surface-variant truncate mt-0.5 tabular-nums">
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
                <button
                  type="button"
                  disabled={finishing}
                  onClick={() => void handleFinishExam()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.98] disabled:opacity-50 transition-all duration-state-change cursor-pointer"
                >
                  <CheckCheck className="w-4 h-4" />
                  <span>
                    {finishing ? "Corrigindo..." : "Finalizar simulado"}
                  </span>
                </button>
              )}

              {finished && (
                <button
                  type="button"
                  onClick={() => setSummaryOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer tabular-nums"
                >
                  <span>
                    Ver desempenho ({summaryStats.correct}/{items.length})
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Secondary Mode & Layout Controls */}
          <div className="pt-3.5 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
            <SegmentedPill
              size="sm"
              options={[
                { value: "simulado", label: "Simulado fechado" },
                { value: "caderno", label: "Caderno aberto" },
              ]}
              value={studyMode}
              onChange={(m) => setStudyMode(m)}
            />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileGridOpen((v) => !v)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface cursor-pointer tabular-nums"
              >
                <LayoutGrid className="w-3.5 h-3.5 text-light-primary" />
                <span>
                  Grade ({Object.keys(selections).length}/{items.length})
                </span>
              </button>

              <div className="inline-flex rounded bg-light-surface-container-lowest border border-light-outline-variant p-0.5">
                <button
                  type="button"
                  onClick={() => setViewLayout("foco")}
                  className={`px-3 py-1 rounded-sm font-label text-label-sm flex items-center gap-1 cursor-pointer transition-colors ${
                    viewLayout === "foco"
                      ? "bg-light-surface-container text-light-primary"
                      : "text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
                >
                  <LayoutGrid className="w-3 h-3" />
                  1 por vez
                </button>
                <button
                  type="button"
                  onClick={() => setViewLayout("lista")}
                  className={`px-3 py-1 rounded-sm font-label text-label-sm flex items-center gap-1 cursor-pointer transition-colors ${
                    viewLayout === "lista"
                      ? "bg-light-surface-container text-light-primary"
                      : "text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
                >
                  <List className="w-3 h-3" />
                  Folha corrida
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content on White Surface */}
      <section className="bg-light-surface-container-lowest py-6 sm:py-8 flex-1">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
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

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      disabled={currentIndex <= 0}
                      onClick={() =>
                        jumpToQuestion(items[currentIndex - 1].question_number)
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:border-light-primary disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Anterior</span>
                    </button>

                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {currentIndex + 1} de {items.length}
                    </span>

                    {currentIndex < items.length - 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          jumpToQuestion(
                            items[currentIndex + 1].question_number
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.98] transition-all duration-state-change cursor-pointer"
                      >
                        <span>Próxima questão</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : studyMode === "simulado" && !finished ? (
                      <button
                        type="button"
                        onClick={() => void handleFinishExam()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
                      >
                        <CheckCheck className="w-4 h-4" />
                        <span>Finalizar simulado</span>
                      </button>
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
        </div>
      </section>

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
