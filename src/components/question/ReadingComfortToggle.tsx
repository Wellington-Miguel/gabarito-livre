"use client";

import React from "react";
import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStudy } from "@/providers/study-provider";

export function ReadingComfortToggle({ className }: { className?: string }) {
  const { readingComfort, toggleReadingComfort } = useStudy();

  return (
    <button
      type="button"
      onClick={toggleReadingComfort}
      title="Suaviza o contraste e amplia o entrelinhamento para sessões longas de estudo"
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs transition-all cursor-pointer border select-none",
        readingComfort
          ? "bg-[#0086FF]/20 text-[#92DEFF] border-[#0086FF]/45"
          : "bg-white/[0.04] text-[#94A3B8] hover:text-white border-white/[0.10]"
      )}
    >
      <Eye className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">Conforto de Leitura</span>
      <span className="sm:hidden">Leitura</span>
    </button>
  );
}
