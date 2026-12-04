"use client";

import React from "react";
import { Pause, Play, RotateCcw, Timer } from "lucide-react";
import { cn, formatDuration } from "@/lib/utils";

interface ExamTimerProps {
  seconds: number;
  running: boolean;
  finished?: boolean;
  onToggle: () => void;
  onReset: () => void;
}

export function ExamTimer({
  seconds,
  running,
  finished = false,
  onToggle,
  onReset,
}: ExamTimerProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5">
      <span
        className={cn(
          "w-2 h-2 rounded-full",
          finished
            ? "bg-light-outline"
            : running
            ? "bg-success animate-pulse"
            : "bg-warning"
        )}
      />
      <Timer className="w-4 h-4 text-light-primary" />
      <span className="font-mono text-mono-md font-semibold text-light-on-surface tabular-nums">
        {formatDuration(seconds)}
      </span>

      {!finished && (
        <div className="flex items-center gap-1 pl-1.5 border-l border-light-outline-variant">
          <button
            type="button"
            onClick={onToggle}
            className="w-6 h-6 rounded-sm hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
            title={running ? "Pausar cronômetro" : "Retomar cronômetro"}
            aria-label={running ? "Pausar cronômetro" : "Retomar cronômetro"}
          >
            {running ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="w-6 h-6 rounded-sm hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
            title="Zerar cronômetro"
            aria-label="Zerar cronômetro"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
