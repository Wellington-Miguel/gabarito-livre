"use client";

import React, { useState } from "react";
import { ChevronDown, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface BaseTextAccordionProps {
  baseText: string;
  readingComfort?: boolean;
  defaultOpen?: boolean;
}

export function BaseTextAccordion({
  baseText,
  readingComfort = false,
  defaultOpen = false,
}: BaseTextAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const isShort = baseText.length < 420;

  return (
    <div className="bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container/50 transition-colors duration-state-change cursor-pointer"
      >
        <div className="flex items-center gap-2 font-label text-label-sm text-light-primary">
          <FileText className="w-4 h-4 shrink-0" />
          <span>Texto-base associado</span>
          <span className="text-light-on-surface-variant font-normal">
            ({open ? "ocultar" : "clique para expandir"})
          </span>
        </div>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-light-on-surface-variant transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {(open || isShort) && (
        <div
          className={cn(
            "px-4 sm:px-5 pb-4 pt-2 border-t border-light-outline-variant font-body text-body-md text-light-on-surface whitespace-pre-line leading-relaxed text-pretty",
            !open && isShort && "line-clamp-4",
            readingComfort && "reading-comfort-text"
          )}
        >
          {baseText}
        </div>
      )}
    </div>
  );
}
