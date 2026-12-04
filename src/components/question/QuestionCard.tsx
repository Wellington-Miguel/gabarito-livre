"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  ExternalLink,
  Library,
  Scissors,
  XCircle,
  RotateCcw,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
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

  // Ordena alternativas (A..E ou C/E) ignorando valores nulos (ex: multiple_choice_4 onde E é null)
  const sortedAlternatives = useMemo(() => {
    const entries = Object.entries(question.alternatives ?? {}).filter(
      ([, text]) => text !== null && text !== undefined && String(text).trim() !== ""
    ) as [string, string][];

    if (question.question_type === "certo_errado") {
      const order = ["C", "E"];
      return entries.sort(
        ([a], [b]) => order.indexOf(a.toUpperCase()) - order.indexOf(b.toUpperCase())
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
      sortedAlternatives.find(([l]) => l.toUpperCase() === officialAnswer)?.[1] ??
      officialAnswer;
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
    <GlassCard
      variant="glass"
      className={cn(
        "p-5 sm:p-7 transition-colors",
        readingComfort && "reading-comfort-surface"
      )}
    >
      {/* Cabeçalho de Metadados + Conforto de Leitura */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/[0.09]">
        <div className="flex flex-wrap items-center gap-2">
          {displayNumber !== undefined && (
            <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#FFFFFF] text-[#020202] text-xs font-bold">
              Q.{String(displayNumber).padStart(2, "0")}
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-[#0086FF]/15 text-[#92DEFF] border border-[#0086FF]/30 text-xs font-medium">
            {question.banca}
          </span>
          <Link
            href={getMaterialHref(question.discipline)}
            title={`Abrir Material de Apoio de ${question.discipline}`}
            className="px-3 py-1 rounded-full bg-white/[0.06] hover:bg-[#0086FF]/20 text-white hover:text-[#92DEFF] text-xs font-medium transition-colors"
          >
            {question.discipline}
          </Link>
          <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-white/[0.03] text-[#94A3B8] text-xs border border-white/[0.07]">
            {question.module}
          </span>
          {question.annulled && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30 text-xs font-medium">
              <AlertTriangle className="w-3.5 h-3.5" />
              Anulada Oficialmente
            </span>
          )}
          {savedAnswer && !isRevealed && !deferredFeedback && (
            <span
              className={cn(
                "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border",
                savedAnswer.is_correct
                  ? "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/30"
                  : "bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30"
              )}
            >
              {savedAnswer.is_correct ? "Já acertou" : "Já errou"} (
              {savedAnswer.attempts}x)
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-[#94A3B8]/70 hidden xl:inline">
            #{question.question_hash.slice(0, 8)}
          </span>
          <ReadingComfortToggle />
        </div>
      </div>

      {/* Sub-barra de Proveniência da Prova Real */}
      {resolvedContext && (resolvedContext.year || resolvedContext.cargo_title) && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs text-[#94A3B8]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {resolvedContext.year && (
              <span className="font-medium text-white/80">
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
                <span className="text-white/75 line-clamp-1 max-w-md">
                  {resolvedContext.cargo_title}
                </span>
              </>
            )}
          </div>

          {resolvedContext.exam_id && !deferredFeedback && (
            <Link
              href={`/provas/${resolvedContext.exam_id}`}
              className="inline-flex items-center gap-1 text-[#0086FF] hover:text-[#92DEFF] transition-colors shrink-0"
            >
              <span>Ver caderno</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          )}
        </div>
      )}

      {/* Texto-Base Expansível */}
      {question.base_text && (
        <BaseTextAccordion
          baseText={question.base_text}
          readingComfort={readingComfort}
          defaultOpen={defaultExpandBaseText}
        />
      )}

      {/* Enunciado */}
      <div
        className={cn(
          "text-[15px] sm:text-base text-white/95 leading-[1.72] whitespace-pre-line mb-4",
          readingComfort && "reading-comfort-text"
        )}
      >
        {question.statement}
      </div>

      {/* Moldura Limpa p/ Imagens PNG Recortadas da CDN jsDelivr */}
      {question.has_image && question.image_url && (
        <QuestionImageFrame
          imageUrl={question.image_url}
          alt={`Figura da questão ${question.question_hash}`}
        />
      )}

      {/* Lista de Alternativas */}
      <div className="space-y-2.5 mt-5">
        {sortedAlternatives.map(([letter, text]) => {
          const upper = letter.toUpperCase();
          const isSelected = activeChoice?.toUpperCase() === upper;
          const isOfficial =
            !question.annulled && officialAnswer === upper;
          const isCut = Boolean(eliminated[letter]);

          let cardStyle =
            "bg-[#09182D] border-white/[0.08] hover:border-[#0086FF]/45";
          let badgeStyle =
            "bg-white/[0.06] text-[#94A3B8] border-white/[0.12]";

          if (isRevealed) {
            if (isOfficial) {
              cardStyle =
                "bg-[#10B981]/12 border-[#10B981]/65 shadow-[0_0_24px_rgba(16,185,129,0.12)]";
              badgeStyle =
                "bg-[#10B981] text-[#020202] border-[#10B981] font-bold";
            } else if (isSelected && !question.annulled) {
              cardStyle = "bg-[#EF4444]/12 border-[#EF4444]/65";
              badgeStyle = "bg-[#EF4444] text-white border-[#EF4444] font-bold";
            } else {
              cardStyle = "bg-[#09182D]/60 border-white/[0.05] opacity-65";
            }
          } else if (isSelected) {
            cardStyle =
              "bg-[#0086FF]/14 border-[#0086FF] shadow-[0_0_25px_rgba(0,134,255,0.18)]";
            badgeStyle = "bg-[#0086FF] text-white border-[#0086FF] font-semibold";
          }

          return (
            <div
              key={letter}
              onClick={() => handleSelectOption(letter)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelectOption(letter);
                }
              }}
              className={cn(
                "group relative flex items-start gap-3.5 rounded-2xl p-3.5 sm:p-4 border transition-all duration-150 cursor-pointer select-none",
                cardStyle,
                isCut && !isRevealed && "opacity-40"
              )}
            >
              <span
                className={cn(
                  "w-8 h-8 rounded-full border flex items-center justify-center text-xs shrink-0 mt-0.5 transition-colors",
                  badgeStyle
                )}
              >
                {upper}
              </span>

              <span
                className={cn(
                  "flex-1 text-sm sm:text-[15px] leading-relaxed text-white/90 pt-1",
                  isCut && !isRevealed && "line-through text-[#94A3B8]",
                  readingComfort && "reading-comfort-text !text-[15px]"
                )}
              >
                {text}
              </span>

              {!isRevealed && (
                <button
                  type="button"
                  onClick={(e) => toggleEliminate(e, letter)}
                  title={
                    isCut ? "Restaurar alternativa" : "Riscar/eliminar alternativa"
                  }
                  className="opacity-0 group-hover:opacity-100 focus:opacity-100 w-7 h-7 rounded-full bg-white/[0.05] hover:bg-white/[0.12] flex items-center justify-center text-[#94A3B8] hover:text-white transition-opacity shrink-0 cursor-pointer"
                >
                  <Scissors className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Rodapé de Ação / Feedback de Gabarito */}
      {!deferredFeedback && (
        <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          {!isRevealed ? (
            <>
              <span className="text-xs text-[#94A3B8]">
                {selected
                  ? `Alternativa ${selected.toUpperCase()} selecionada`
                  : "Selecione uma alternativa para responder"}
              </span>
              <PillButton
                type="button"
                variant="primary"
                size="md"
                disabled={!selected || submitting}
                onClick={() => void handleConfirmAnswer()}
              >
                {submitting ? "Verificando..." : "Responder questão"}
              </PillButton>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2.5">
                {question.annulled ? (
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-amber-300">
                    <AlertTriangle className="w-5 h-5" />
                    <span>
                      Questão anulada pela banca (pontuação atribuída a todos).
                    </span>
                  </div>
                ) : isCorrect ? (
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[#10B981]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>
                      Parabéns! Você acertou • Gabarito Oficial:{" "}
                      <strong>{officialAnswer}</strong>
                    </span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[#EF4444]">
                    <XCircle className="w-5 h-5" />
                    <span>
                      Resposta incorreta • Gabarito Oficial:{" "}
                      <strong className="text-[#10B981]">{officialAnswer}</strong>
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link href={getMaterialHref(question.discipline)}>
                  <PillButton type="button" variant="outline" size="sm">
                    <Library className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Material de Apoio</span>
                  </PillButton>
                </Link>

                <PillButton
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => void handleSaveErrorFlashcard()}
                  disabled={savedAsFlashcard}
                >
                  <Brain className="w-3.5 h-3.5 text-[#0086FF]" />
                  {savedAsFlashcard ? "Salvo em Flashcards!" : "+ Virar Flashcard"}
                </PillButton>

                <PillButton
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleRetry}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Refazer
                </PillButton>
              </div>
            </>
          )}
        </div>
      )}

      {/* Em modo Simulado finalizado, mostra feedback enxuto */}
      {deferredFeedback && isRevealed && (
        <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
          {question.annulled ? (
            <span className="text-amber-300 font-medium">
              Questão Anulada Oficialmente
            </span>
          ) : activeChoice ? (
            <span
              className={cn(
                "font-medium",
                isCorrect ? "text-[#10B981]" : "text-[#EF4444]"
              )}
            >
              {isCorrect
                ? `Você acertou (${officialAnswer})`
                : `Sua marcação: ${activeChoice} • Gabarito Oficial: ${officialAnswer}`}
            </span>
          ) : (
            <span className="text-[#94A3B8]">
              Em branco • Gabarito Oficial:{" "}
              <strong className="text-[#10B981]">{officialAnswer}</strong>
            </span>
          )}
        </div>
      )}
    </GlassCard>
  );
}
