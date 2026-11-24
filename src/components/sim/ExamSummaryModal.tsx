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
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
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
    <div className="fixed inset-0 z-50 bg-[#020202]/85 backdrop-blur-lg flex items-center justify-center p-4 overflow-y-auto">
      <GlassCard
        variant="elevated"
        className="w-full max-w-2xl p-6 sm:p-8 max-h-[90dvh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0086FF]/15 text-[#92DEFF] border border-[#0086FF]/30 text-xs font-medium mb-2">
              <Award className="w-3.5 h-3.5 text-[#0086FF]" />
              Simulado Finalizado
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white">
              Resultado Oficial do Caderno
            </h2>
            <p className="text-xs text-[#94A3B8] mt-1 line-clamp-2">
              {examTitle} — {cargoTitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Métricas Principais */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="rounded-2xl bg-[#09182D] border border-white/[0.08] p-4">
            <span className="text-xs text-[#94A3B8]">Aproveitamento</span>
            <p className="text-2xl font-bold text-white mt-1">{scorePct}%</p>
          </div>
          <div className="rounded-2xl bg-[#09182D] border border-[#10B981]/25 p-4">
            <span className="text-xs text-[#10B981] inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Acertos
            </span>
            <p className="text-2xl font-bold text-[#10B981] mt-1">
              {correctCount}
            </p>
          </div>
          <div className="rounded-2xl bg-[#09182D] border border-[#EF4444]/25 p-4">
            <span className="text-xs text-[#EF4444] inline-flex items-center gap-1">
              <XCircle className="w-3.5 h-3.5" /> Erros
            </span>
            <p className="text-2xl font-bold text-[#EF4444] mt-1">
              {wrongCount}
            </p>
          </div>
          <div className="rounded-2xl bg-[#09182D] border border-white/[0.08] p-4">
            <span className="text-xs text-[#94A3B8] inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#0086FF]" /> Tempo
            </span>
            <p className="text-lg font-bold text-white font-mono mt-1.5">
              {formatDuration(elapsedSeconds)}
            </p>
            {blankCount > 0 && (
              <span className="text-[11px] text-[#94A3B8] inline-flex items-center gap-1 mt-0.5">
                <MinusCircle className="w-3 h-3" /> {blankCount} em branco
              </span>
            )}
          </div>
        </div>

        {/* Desempenho por Disciplina da Prova */}
        <div className="space-y-3 mb-7">
          <h3 className="text-sm font-semibold text-white">
            Desempenho por Disciplina no Caderno
          </h3>
          <div className="space-y-2.5">
            {byDiscipline.map((d) => {
              const pct = Math.round((d.correct / Math.max(1, d.total)) * 100);
              return (
                <div
                  key={d.discipline}
                  className="rounded-2xl bg-[#09182D] border border-white/[0.07] p-3.5"
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-medium text-white">
                      {d.discipline}
                    </span>
                    <span className="text-[#92DEFF] font-semibold tabular-nums">
                      {d.correct}/{d.total} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0086FF]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/[0.09]">
          <PillButton variant="outline" onClick={onClose}>
            Revisar Gabarito no Caderno
          </PillButton>
          <Link href="/desempenho">
            <PillButton variant="primary">
              <BarChart3 className="w-4 h-4" />
              Ir para Dashboard
            </PillButton>
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
