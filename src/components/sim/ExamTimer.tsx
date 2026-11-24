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
    <div className="inline-flex items-center gap-2 rounded-full bg-[#09182D]/95 border border-white/[0.12] px-3.5 py-1.5 backdrop-blur-md">
      <span
        className={cn(
          "w-2 h-2 rounded-full",
          finished
            ? "bg-[#94A3B8]"
            : running
            ? "bg-[#10B981] animate-pulse"
            : "bg-amber-400"
        )}
      />
      <Timer className="w-4 h-4 text-[#0086FF]" />
      <span className="font-mono text-sm font-semibold text-white tabular-nums">
        {formatDuration(seconds)}
      </span>

      {!finished && (
        <div className="flex items-center gap-1 pl-1 border-l border-white/[0.1]">
          <button
            type="button"
            onClick={onToggle}
            className="w-6 h-6 rounded-full hover:bg-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white cursor-pointer"
            title={running ? "Pausar cronômetro" : "Retomar cronômetro"}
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
            className="w-6 h-6 rounded-full hover:bg-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white cursor-pointer"
            title="Zerar cronômetro"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
