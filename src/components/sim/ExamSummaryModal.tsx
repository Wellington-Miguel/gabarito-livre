"use client";

import React from "react";
import Link from "next/link";
import {
  Award,
  BarChart3,
  CheckCircle2,
  Clock,
  MinusCircle,
  X,
  XCircle,
} from "lucide-react";
import { formatDuration } from "@/lib/utils";

export interface DisciplineScoreSummary {
  discipline: string;
  total: number;
  correct: number;
  answered: number;
}

interface ExamSummaryModalProps {
  open: boolean;
  onClose: () => void;
  examTitle: string;
  cargoTitle: string;
  elapsedSeconds: number;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  byDiscipline: DisciplineScoreSummary[];
}

export function ExamSummaryModal({
  open,
  onClose,
  examTitle,
  cargoTitle,
  elapsedSeconds,
  totalQuestions,
  correctCount,
  wrongCount,
  blankCount,
  byDiscipline,
}: ExamSummaryModalProps) {
  if (!open) return null;

  const scorePct = Math.round(
    (correctCount / Math.max(1, totalQuestions)) * 100
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8 max-h-[90dvh] overflow-y-auto shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-light-surface-container font-label text-label-sm text-light-primary mb-2">
              <Award className="w-3.5 h-3.5" />
              Simulado Finalizado
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Resultado Oficial do Caderno
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1 line-clamp-2">
              {examTitle} — {cargoTitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar resumo"
            className="w-9 h-9 rounded bg-light-surface-container-low hover:bg-light-surface-container border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-4">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Aproveitamento
            </span>
            <p className="font-display text-headline-md text-light-primary mt-1 tabular-nums">
              {scorePct}%
            </p>
          </div>
          <div className="rounded bg-on-success-container border border-success/50 p-4">
            <span className="font-label text-label-sm text-on-success inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Acertos
            </span>
            <p className="font-display text-headline-md text-on-success mt-1 tabular-nums">
              {correctCount}
            </p>
          </div>
          <div className="rounded bg-light-error-container border border-light-error/50 p-4">
            <span className="font-label text-label-sm text-light-on-error-container inline-flex items-center gap-1">
              <XCircle className="w-3.5 h-3.5 text-light-error" /> Erros
            </span>
            <p className="font-display text-headline-md text-light-on-error-container mt-1 tabular-nums">
              {wrongCount}
            </p>
          </div>
          <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-4">
            <span className="font-label text-label-sm text-light-on-surface-variant inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-light-primary" /> Tempo
            </span>
            <p className="font-mono text-title-md font-bold text-light-on-surface mt-1.5 tabular-nums">
              {formatDuration(elapsedSeconds)}
            </p>
            {blankCount > 0 && (
              <span className="font-label text-label-sm text-light-on-surface-variant inline-flex items-center gap-1 mt-0.5 tabular-nums">
                <MinusCircle className="w-3 h-3" /> {blankCount} em branco
              </span>
            )}
          </div>
        </div>

        {/* Discipline Breakdown */}
        <div className="space-y-3 mb-7">
          <h3 className="font-title text-title-md text-light-on-surface">
            Desempenho por disciplina no caderno
          </h3>
          <div className="space-y-2.5">
            {byDiscipline.map((d) => {
              const pct = Math.round((d.correct / Math.max(1, d.total)) * 100);
              return (
                <div
                  key={d.discipline}
                  className="rounded bg-light-surface-container-low border border-light-outline-variant p-3.5"
                >
                  <div className="flex items-center justify-between font-label text-label-sm mb-1.5">
                    <span className="text-light-on-surface">{d.discipline}</span>
                    <span className="font-mono text-light-primary font-semibold tabular-nums">
                      {d.correct}/{d.total} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="anim-bar h-full rounded-full bg-light-primary"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-light-outline-variant">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:border-light-primary cursor-pointer"
          >
            Revisar gabarito no caderno
          </button>
          <Link
            href="/desempenho"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
          >
            <BarChart3 className="w-4 h-4" />
            <span>Ir para Desempenho</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
