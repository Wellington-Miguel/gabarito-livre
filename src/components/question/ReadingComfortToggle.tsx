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
        "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change cursor-pointer border select-none",
        readingComfort
          ? "bg-light-surface-container text-light-primary border-light-primary"
          : "bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface hover:border-light-primary border-light-outline-variant",
        className
      )}
    >
      <Eye className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">Conforto de leitura</span>
      <span className="sm:hidden">Leitura</span>
    </button>
  );
}
