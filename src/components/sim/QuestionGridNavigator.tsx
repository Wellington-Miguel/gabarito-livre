"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import type { ExamQuestionWithDetails } from "@/types/database";

interface QuestionGridNavigatorProps {
  items: ExamQuestionWithDetails[];
  activeNumber: number;
  selections: Record<number, string>;
  finished: boolean;
  onSelectQuestion: (questionNumber: number) => void;
}

export function QuestionGridNavigator({
  items,
  activeNumber,
  selections,
  finished,
  onSelectQuestion,
}: QuestionGridNavigatorProps) {
  const answeredCount = Object.keys(selections).length;

  return (
    <GlassCard variant="glass" className="p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-white">Cartão-Resposta</h3>
        <span className="text-xs text-[#92DEFF] font-medium">
          {answeredCount}/{items.length} marcadas
        </span>
      </div>

      {/* Barra de Progresso */}
      <div className="h-1.5 w-full rounded-full bg-[#09182D] overflow-hidden mb-4">
        <div
          className="h-full rounded-full bg-[#0086FF] transition-all duration-300"
          style={{
            width: `${Math.round(
              (answeredCount / Math.max(1, items.length)) * 100
            )}%`,
          }}
        />
      </div>

      <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-5 xl:grid-cols-6 gap-1.5 max-h-[360px] overflow-y-auto pr-1">
        {items.map((item) => {
          const qNum = item.question_number;
          const chosen = selections[qNum];
          const isCurrent = activeNumber === qNum;
          const official = (item.answer ?? "").trim().toUpperCase();
          const isCorrect =
            item.annulled ||
            (chosen && chosen.toUpperCase() === official);

          let cellClass =
            "bg-[#09182D] text-[#94A3B8] border-white/[0.08] hover:border-[#0086FF]/50 hover:text-white";

          if (finished) {
            if (item.annulled) {
              cellClass =
                "bg-amber-500/20 text-amber-300 border-amber-400/40 font-semibold";
            } else if (!chosen) {
              cellClass = "bg-[#09182D]/60 text-[#94A3B8]/60 border-white/[0.06]";
            } else if (isCorrect) {
              cellClass =
                "bg-[#10B981]/20 text-[#10B981] border-[#10B981]/50 font-semibold";
            } else {
              cellClass =
                "bg-[#EF4444]/20 text-[#EF4444] border-[#EF4444]/50 font-semibold";
            }
          } else if (isCurrent) {
            cellClass =
              "bg-[#FFFFFF] text-[#020202] border-white font-bold shadow-[0_4px_12px_rgba(255,255,255,0.2)]";
          } else if (chosen) {
            cellClass =
              "bg-[#0086FF]/22 text-[#92DEFF] border-[#0086FF]/55 font-semibold";
          }

          return (
            <button
              key={qNum}
              type="button"
              onClick={() => onSelectQuestion(qNum)}
              className={cn(
                "h-9 rounded-xl border text-xs flex flex-col items-center justify-center transition-all cursor-pointer tabular-nums",
                cellClass,
                isCurrent && finished && "ring-2 ring-white"
              )}
              title={`Questão ${qNum}${chosen ? ` (${chosen})` : ""}`}
            >
              <span className="leading-none">{qNum}</span>
              {chosen && (
                <span className="text-[9px] opacity-85 leading-none mt-0.5">
                  {chosen}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </GlassCard>
  );
}
