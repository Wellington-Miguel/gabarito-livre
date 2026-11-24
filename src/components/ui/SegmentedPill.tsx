"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface SegmentedOption<T extends string = string> {
  value: T;
  label: string;
  badge?: string | number;
}

interface SegmentedPillProps<T extends string = string> {
  options: readonly SegmentedOption<T>[] | SegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
  size?: "sm" | "md";
  fullWidth?: boolean;
  className?: string;
}

/**
 * Componente de Assinatura Noma / Gabarito Livre:
 * Pílula ativa branca pura (#FFFFFF) com texto #020202 sobre trilho de vidro escuro (#09182D).
 */
export function SegmentedPill<T extends string = string>({
  options,
  value,
  onChange,
  size = "md",
  fullWidth = false,
  className,
}: SegmentedPillProps<T>) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex items-center p-1 rounded-full bg-[#09182D]/90 border border-white/[0.11] backdrop-blur-md",
        fullWidth && "flex w-full",
        className
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "rounded-full transition-all duration-200 font-medium cursor-pointer select-none flex items-center justify-center gap-1.5 whitespace-nowrap",
              fullWidth && "flex-1",
              size === "sm" ? "px-3 py-1 text-xs" : "px-4 py-2 text-sm",
              active
                ? "bg-[#FFFFFF] text-[#020202] shadow-[0_4px_14px_rgba(255,255,255,0.2)]"
                : "text-[#94A3B8] hover:text-white bg-transparent"
            )}
          >
            <span>{opt.label}</span>
            {opt.badge !== undefined && (
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-full font-semibold",
                  active
                    ? "bg-[#020202]/10 text-[#020202]"
                    : "bg-white/10 text-[#94A3B8]"
                )}
              >
                {opt.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
