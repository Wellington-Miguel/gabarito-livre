"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ExternalLink,
  Library,
  RotateCcw,
  Scissors,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { BaseTextAccordion } from "./BaseTextAccordion";
import { QuestionImageFrame } from "./QuestionImageFrame";
import { ReadingComfortToggle } from "./ReadingComfortToggle";
import { cn, getMaterialHref } from "@/lib/utils";
import { BancaStudyRepository } from "@/lib/repositories/banca-study-repository";
import { useStudy } from "@/providers/study-provider";
import type { QuestionRow, QuestionExamAppearance } from "@/types/database";

interface QuestionCardProps {
  question: QuestionRow;
  displayNumber?: number;
  examContext?: {
    exam_id?: string;
    concurso_title?: string;
    cargo_title?: string;
    year?: number;
    uf?: string;
    level?: string;
  } | null;
  appearances?: QuestionExamAppearance[];
  /**
   * Em modo simulado fechado (deferredFeedback=true), o aluno marca as alternativas
   * sem revelar o gabarito até finalizar a prova ou clicar em "Ver gabarito".
   */
  deferredFeedback?: boolean;
  simSelectedOption?: string | null;
  onSimSelectOption?: (letter: string) => void;
  forceReveal?: boolean;
  defaultExpandBaseText?: boolean;
}

export function QuestionCard({
  question,
  displayNumber,
  examContext,
  appearances,
  deferredFeedback = false,
  simSelectedOption,
  onSimSelectOption,
  forceReveal = false,
  defaultExpandBaseText = false,
}: QuestionCardProps) {
  const { answersMap, readingComfort, submitAnswer } = useStudy();
  const savedAnswer = answersMap[question.question_hash];

  const [selected, setSelected] = useState<string | null>(
    simSelectedOption ?? null
  );
  const [submittedOption, setSubmittedOption] = useState<string | null>(null);
  const [eliminated, setEliminated] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedAsFlashcard, setSavedAsFlashcard] = useState(false);

  useEffect(() => {
    if (simSelectedOption !== undefined) {
      setSelected(simSelectedOption);
    }
  }, [simSelectedOption]);

  const sortedAlternatives = useMemo(() => {
    const entries = Object.entries(question.alternatives ?? {}).filter(
      ([, text]) =>
        text !== null && text !== undefined && String(text).trim() !== ""
    ) as [string, string][];

    if (question.question_type === "certo_errado") {
      const order = ["C", "E"];
      return entries.sort(
        ([a], [b]) =>
          order.indexOf(a.toUpperCase()) - order.indexOf(b.toUpperCase())
      );
    }
    return entries.sort(([a], [b]) => a.localeCompare(b));
  }, [question.alternatives, question.question_type]);

  const resolvedContext = useMemo(() => {
    if (examContext) return examContext;
    const first = appearances?.[0];
    if (!first) return null;
    const ex = Array.isArray(first.exams) ? first.exams[0] : first.exams;
    return {
      exam_id: first.exam_id,
      concurso_title: ex?.concurso_title,
      cargo_title: ex?.cargo_title,
      year: ex?.year,
      uf: ex?.uf,
      level: ex?.level,
    };
  }, [examContext, appearances]);

  const isRevealed = deferredFeedback
    ? forceReveal
    : submittedOption !== null;

  const activeChoice = deferredFeedback ? selected : submittedOption ?? selected;
  const officialAnswer = (question.answer ?? "").trim().toUpperCase();
  const isCorrect =
    question.annulled ||
    (activeChoice !== null && activeChoice.toUpperCase() === officialAnswer);

  const handleSelectOption = (letter: string) => {
    if (isRevealed && !deferredFeedback) return;
    if (eliminated[letter]) return;
    setSelected(letter);
    if (deferredFeedback && onSimSelectOption) {
      onSimSelectOption(letter);
    }
  };

  const toggleEliminate = (e: React.MouseEvent, letter: string) => {
    e.stopPropagation();
    if (isRevealed) return;
    setEliminated((prev) => {
      const next = !prev[letter];
      if (next && selected === letter) {
        setSelected(null);
      }
      return { ...prev, [letter]: next };
    });
  };

  const handleConfirmAnswer = async () => {
    if (!selected || submitting) return;
    setSubmitting(true);
    try {
      const correct =
        question.annulled || selected.toUpperCase() === officialAnswer;
      setSubmittedOption(selected);
      await submitAnswer({
        question_hash: question.question_hash,
        selected_option: selected,
        is_correct: correct,
        exam_id: resolvedContext?.exam_id ?? null,
        discipline: question.discipline,
        module: question.module,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetry = () => {
    setSubmittedOption(null);
    setSelected(null);
    setEliminated({});
  };

  const handleSaveErrorFlashcard = async () => {
    if (savedAsFlashcard) return;
    const officialText =
      sortedAlternatives.find(
        ([l]) => l.toUpperCase() === officialAnswer
      )?.[1] ?? officialAnswer;
    const shortStatement =
      question.statement.length > 340
        ? `${question.statement.slice(0, 340).trim()}...`
        : question.statement.trim();

    await BancaStudyRepository.addCustomFlashcard("fgv", {
      discipline: question.discipline,
      subtopic: resolvedContext?.cargo_title
        ? `${resolvedContext.year ?? "FGV"} • ${resolvedContext.cargo_title}`
        : `Questão #${question.question_hash.slice(0, 8)}`,
      careerTags: ["policial", "geral"],
      front: shortStatement,
      back: `Gabarito Oficial FGV (${officialAnswer}): ${officialText}`,
      sourceQuestionHash: question.question_hash,
    });
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("gabarito_banca_study_updated", {
          detail: { banca: "fgv" },
        })
      );
    }
    setSavedAsFlashcard(true);
  };

  return (
    <article
      className={cn(
        "anim-up bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-8 flex flex-col gap-5 transition-colors",
        readingComfort && "reading-comfort-surface"
      )}
    >
      {/* Header: Question Hash / Number + Provenance + Quick Actions */}
      <header className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-light-outline-variant">
        <div className="flex flex-wrap items-center gap-2">
          {displayNumber !== undefined && (
            <span className="px-2.5 py-0.5 rounded bg-light-surface-container font-mono text-mono-md text-light-primary font-semibold tabular-nums">
              Q.{String(displayNumber).padStart(2, "0")}
            </span>
          )}
          <span className="px-2.5 py-0.5 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface-variant">
            #{question.question_hash.slice(0, 6).toUpperCase()}
          </span>

          <span className="font-label text-label-sm text-light-on-surface-variant">
            {question.banca}
          </span>
          <span className="text-light-outline-variant" aria-hidden="true">
            •
          </span>
          <Link
            href={getMaterialHref(question.discipline)}
            title={`Abrir Material de Apoio de ${question.discipline}`}
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            {question.discipline}
          </Link>

          <span className="hidden md:inline text-light-outline-variant">•</span>
          <span className="hidden md:inline font-label text-label-sm text-light-on-surface-variant">
            {question.module}
          </span>

          {question.annulled && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-on-warning-container text-on-warning border border-warning/40 font-label text-label-sm">
              <AlertTriangle className="w-3.5 h-3.5" />
              Anulada oficialmente
            </span>
          )}

          {savedAnswer && !isRevealed && !deferredFeedback && (
            <span
              className={cn(
                "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label text-label-sm border tabular-nums",
                savedAnswer.is_correct
                  ? "bg-on-success-container text-on-success border-success/40"
                  : "bg-light-error-container text-light-on-error-container border-light-error/40"
              )}
            >
              {savedAnswer.is_correct ? "Já acertou" : "Já errou"} (
              {savedAnswer.attempts}x)
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <ReadingComfortToggle />
          <button
            type="button"
            onClick={() => void handleSaveErrorFlashcard()}
            disabled={savedAsFlashcard}
            aria-label="Salvar questão em Flashcards"
            title={
              savedAsFlashcard
                ? "Salva em Flashcards SRS"
                : "Salvar questão como Flashcard SRS"
            }
            className={cn(
              "inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded border transition-colors duration-state-change cursor-pointer",
              savedAsFlashcard
                ? "bg-on-success-container border-success text-on-success"
                : "bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant hover:text-light-primary hover:border-light-primary"
            )}
          >
            {savedAsFlashcard ? (
              <BookmarkCheck className="w-4 h-4" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>

      {/* Sub-bar: Exam Provenance */}
      {resolvedContext &&
        (resolvedContext.year || resolvedContext.cargo_title) && (
          <div className="flex flex-wrap items-center justify-between gap-2 -mt-2 font-label text-label-sm text-light-on-surface-variant">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {resolvedContext.year && (
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {resolvedContext.year}
                </span>
              )}
              {resolvedContext.uf && (
                <>
                  <span>•</span>
                  <span>{resolvedContext.uf}</span>
                </>
              )}
              {resolvedContext.level && (
                <>
                  <span>•</span>
                  <span>{resolvedContext.level}</span>
                </>
              )}
              {resolvedContext.cargo_title && (
                <>
                  <span>•</span>
                  <span className="line-clamp-1 max-w-md text-light-on-surface">
                    {resolvedContext.cargo_title}
                  </span>
                </>
              )}
            </div>

            {resolvedContext.exam_id && !deferredFeedback && (
              <Link
                href={`/provas/${encodeURIComponent(resolvedContext.exam_id)}`}
                className="inline-flex items-center gap-1 text-light-primary hover:underline shrink-0"
              >
                <span>Ver caderno</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        )}

      {/* Base Text Accordion */}
      {question.base_text && (
        <BaseTextAccordion
          baseText={question.base_text}
          readingComfort={readingComfort}
          defaultOpen={defaultExpandBaseText}
        />
      )}

      {/* Statement */}
      <div
        className={cn(
          "font-body text-body-md sm:text-body-lg text-light-on-surface whitespace-pre-line text-pretty",
          readingComfort && "reading-comfort-text"
        )}
      >
        {question.statement}
      </div>

      {/* Image Frame */}
      {question.has_image && question.image_url && (
        <QuestionImageFrame
          imageUrl={question.image_url}
          alt={`Figura da questão ${question.question_hash}`}
        />
      )}

      {/* Alternatives Radio Group */}
      <div
        className="flex flex-col gap-2.5"
        role="radiogroup"
        aria-label="Alternativas da questão"
      >
        {sortedAlternatives.map(([letter, text]) => {
          const upper = letter.toUpperCase();
          const isSelected = activeChoice?.toUpperCase() === upper;
          const isOfficial = !question.annulled && officialAnswer === upper;
          const isCut = Boolean(eliminated[letter]);

          let cardStyle =
            "bg-light-surface-container-lowest border-light-outline-variant hover:-translate-y-0.5 hover:border-light-primary";
          let badgeStyle =
            "bg-light-surface-container text-light-primary";
          let textStyle = "text-light-on-surface";

          if (isRevealed) {
            if (isOfficial) {
              cardStyle = "bg-on-success-container border-success";
              badgeStyle = "bg-success text-on-success font-semibold";
              textStyle = "text-on-success font-medium";
            } else if (isSelected && !question.annulled) {
              cardStyle = "bg-light-error-container border-light-error";
              badgeStyle = "bg-light-error text-light-on-error font-semibold";
              textStyle = "text-light-on-error-container font-medium";
            } else {
              cardStyle =
                "bg-light-surface-container-lowest border-light-outline-variant opacity-65";
            }
          } else if (isSelected) {
            cardStyle = "bg-[#EFF4FF] dark:bg-dark-secondary-container/40 border-light-primary";
            badgeStyle =
              "bg-light-primary text-light-on-primary font-semibold";
            textStyle = "text-light-on-surface font-medium";
          }

          return (
            <div
              key={letter}
              onClick={() => handleSelectOption(letter)}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelectOption(letter);
                }
              }}
              className={cn(
                "group relative text-left border rounded p-3 sm:p-4 flex items-start justify-between gap-3 transition-all duration-state-change cursor-pointer select-none",
                cardStyle,
                isCut && !isRevealed && "opacity-45"
              )}
            >
              <div className="flex items-start gap-2.5 sm:gap-3 min-w-0 flex-1">
                <span
                  className={cn(
                    "inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-sm font-mono text-mono-md shrink-0 mt-0.5 transition-colors",
                    badgeStyle
                  )}
                >
                  {upper}
                </span>

                <span
                  className={cn(
                    "font-body text-body-md leading-relaxed pt-0.5",
                    textStyle,
                    isCut &&
                    !isRevealed &&
                    "line-through text-light-on-surface-variant",
                    readingComfort && "reading-comfort-text !text-[15px]"
                  )}
                >
                  {text}
                </span>
              </div>

              {isRevealed && isOfficial && (
                <CheckCircle2
                  className="w-5 h-5 text-on-success shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}

              {isRevealed && isSelected && !isOfficial && !question.annulled && (
                <XCircle
                  className="w-5 h-5 text-light-error shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}

              {!isRevealed && (
                <button
                  type="button"
                  onClick={(e) => toggleEliminate(e, letter)}
                  title={
                    isCut
                      ? "Restaurar alternativa"
                      : "Riscar / eliminar alternativa"
                  }
                  aria-label={
                    isCut
                      ? `Restaurar alternativa ${upper}`
                      : `Eliminar alternativa ${upper}`
                  }
                  className="opacity-0 group-hover:opacity-100 focus:opacity-100 w-7 h-7 rounded-sm bg-light-surface-container-low hover:bg-light-surface-container border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface transition-opacity shrink-0 cursor-pointer"
                >
                  <Scissors className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Action / Feedback Footer (Standard Immediate Mode) */}
      {!deferredFeedback && (
        <>
          {isRevealed ? (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-4 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {question.annulled ? (
                  <span className="font-label text-label-lg text-on-warning flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    Questão anulada pela banca • Pontuação atribuída a todos
                  </span>
                ) : isCorrect ? (
                  <span className="font-label text-label-lg text-on-success flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    Gabarito oficial: {officialAnswer} • Você acertou
                  </span>
                ) : (
                  <span className="font-label text-label-lg text-light-on-error-container flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 text-light-error shrink-0" />
                    Gabarito oficial: {officialAnswer} • Resposta incorreta (você
                    marcou {activeChoice?.toUpperCase()})
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-light-outline-variant">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={getMaterialHref(question.discipline)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary transition-colors duration-state-change"
                  >
                    <Library className="w-3.5 h-3.5 text-light-primary" />
                    <span>Material de apoio</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => void handleSaveErrorFlashcard()}
                    disabled={savedAsFlashcard}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary disabled:opacity-60 transition-colors duration-state-change cursor-pointer"
                  >
                    <Bookmark className="w-3.5 h-3.5 text-light-primary" />
                    <span>
                      {savedAsFlashcard
                        ? "Salvo em Flashcards"
                        : "+ Virar Flashcard"}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary transition-colors duration-state-change cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Refazer</span>
                </button>
              </div>
            </div>
          ) : (
            <footer className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
              <span className="font-body text-body-md text-light-on-surface-variant">
                {selected
                  ? `Alternativa ${selected.toUpperCase()} selecionada`
                  : "Selecione uma alternativa para responder"}
              </span>
              <button
                type="button"
                disabled={!selected || submitting}
                onClick={() => void handleConfirmAnswer()}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all duration-state-change cursor-pointer"
              >
                <span>
                  {submitting ? "Verificando..." : "Responder questão"}
                </span>
              </button>
            </footer>
          )}
        </>
      )}

      {/* Simulado Finished Feedback */}
      {deferredFeedback && isRevealed && (
        <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between font-label text-label-sm">
          {question.annulled ? (
            <span className="text-on-warning">
              Questão anulada oficialmente
            </span>
          ) : activeChoice ? (
            <span
              className={cn(
                isCorrect
                  ? "text-on-success"
                  : "text-light-on-error-container"
              )}
            >
              {isCorrect
                ? `Você acertou • Gabarito oficial: ${officialAnswer}`
                : `Sua marcação: ${activeChoice} • Gabarito oficial: ${officialAnswer}`}
            </span>
          ) : (
            <span className="text-light-on-surface-variant">
              Em branco • Gabarito oficial:{" "}
              <strong className="text-on-success">{officialAnswer}</strong>
            </span>
          )}
        </div>
      )}
    </article>
  );
}
