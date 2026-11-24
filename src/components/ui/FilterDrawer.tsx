"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { PillButton } from "./PillButton";

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  onReset?: () => void;
  children: React.ReactNode;
}

export function FilterDrawer({
  open,
  onClose,
  title = "Filtros Avançados",
  onReset,
  children,
}: FilterDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden flex flex-col justify-end">
      <div
        className="fixed inset-0 bg-[#020202]/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative z-10 max-h-[86dvh] flex flex-col rounded-t-3xl bg-[#0F1B31]/95 backdrop-blur-2xl border-t border-white/[0.14] shadow-[0_-20px_50px_rgba(0,0,0,0.65)]">
        <div className="flex justify-center pt-3 pb-1">
          <span className="w-11 h-1.5 rounded-full bg-white/20" />
        </div>
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.09]">
          <h3 className="text-base font-semibold text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white"
            aria-label="Fechar filtros"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto space-y-4 flex-1">{children}</div>
        <div className="p-4 border-t border-white/[0.09] bg-[#020202]/70 flex items-center gap-3">
          {onReset && (
            <PillButton
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onReset}
            >
              Limpar
            </PillButton>
          )}
          <PillButton
            type="button"
            variant="primary"
            className="flex-1"
            onClick={onClose}
          >
            Aplicar Filtros
          </PillButton>
        </div>
      </div>
    </div>
  );
}
