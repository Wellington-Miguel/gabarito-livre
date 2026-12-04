"use client";

import React from "react";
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
  const pct = Math.round((answeredCount / Math.max(1, items.length)) * 100);

  return (
    <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-title text-title-md text-light-on-surface">
          Cartão-Resposta
        </h3>
        <span className="font-mono text-mono-md text-light-primary tabular-nums">
          {answeredCount}/{items.length} marcadas
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full rounded-full bg-light-surface-container overflow-hidden mb-4">
        <div
          className="h-full rounded-full bg-light-primary transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-5 xl:grid-cols-6 gap-1.5 max-h-[360px] overflow-y-auto pr-1">
        {items.map((item) => {
          const qNum = item.question_number;
          const chosen = selections[qNum];
          const isCurrent = activeNumber === qNum;
          const official = (item.answer ?? "").trim().toUpperCase();
          const isCorrect =
            item.annulled || (chosen && chosen.toUpperCase() === official);

          let cellClass =
            "bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface";

          if (finished) {
            if (item.annulled) {
              cellClass =
                "bg-on-warning-container text-on-warning border-warning font-semibold";
            } else if (!chosen) {
              cellClass =
                "bg-light-surface-container-low/60 text-light-outline border-light-outline-variant";
            } else if (isCorrect) {
              cellClass =
                "bg-on-success-container text-on-success border-success font-semibold";
            } else {
              cellClass =
                "bg-light-error-container text-light-on-error-container border-light-error font-semibold";
            }
          } else if (isCurrent) {
            cellClass =
              "bg-light-primary text-light-on-primary border-light-primary font-bold shadow-xs";
          } else if (chosen) {
            cellClass =
              "bg-[#EFF4FF] dark:bg-dark-secondary-container/40 text-light-primary border-light-primary/60 font-semibold";
          }

          return (
            <button
              key={qNum}
              type="button"
              onClick={() => onSelectQuestion(qNum)}
              className={cn(
                "h-9 rounded-sm border font-mono text-xs flex flex-col items-center justify-center transition-colors duration-state-change cursor-pointer tabular-nums",
                cellClass,
                isCurrent && finished && "ring-2 ring-light-primary"
              )}
              title={`Questão ${qNum}${chosen ? ` (${chosen})` : ""}`}
            >
              <span className="leading-none">{qNum}</span>
              {chosen && (
                <span className="text-[9px] opacity-90 leading-none mt-0.5">
                  {chosen}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
