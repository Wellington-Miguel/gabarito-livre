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
    <div className="mb-4 rounded-2xl bg-[#09182D]/90 border border-white/[0.10] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2 text-xs font-medium text-[#92DEFF]">
          <FileText className="w-4 h-4 text-[#0086FF] shrink-0" />
          <span>Texto-Base Associado</span>
          <span className="text-[#94A3B8] font-normal">
            ({open ? "ocultar" : "clique para expandir"})
          </span>
        </div>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-[#94A3B8] transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {(open || isShort) && (
        <div
          className={cn(
            "px-4 pb-4 pt-1 border-t border-white/[0.06] text-sm text-white/85 whitespace-pre-line leading-relaxed",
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
