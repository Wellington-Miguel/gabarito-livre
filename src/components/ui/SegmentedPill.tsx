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
        "inline-flex items-center p-1 rounded bg-light-surface-container-low border border-light-outline-variant gap-1",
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
              "rounded-sm transition-all duration-state-change font-label cursor-pointer select-none flex items-center justify-center gap-1.5 whitespace-nowrap",
              fullWidth && "flex-1",
              size === "sm"
                ? "px-2.5 py-1 text-label-sm"
                : "px-3.5 py-2 text-label-lg",
              active
                ? "bg-light-surface-container-lowest text-light-primary border border-light-outline-variant shadow-2xs"
                : "text-light-on-surface-variant hover:text-light-on-surface border border-transparent bg-transparent"
            )}
          >
            <span>{opt.label}</span>
            {opt.badge !== undefined && (
              <span
                className={cn(
                  "text-[11px] px-1.5 py-0.5 rounded font-mono tabular-nums",
                  active
                    ? "bg-light-surface-container text-light-primary"
                    : "bg-light-surface-container text-light-on-surface-variant"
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
