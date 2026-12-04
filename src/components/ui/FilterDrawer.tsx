"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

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
  title = "Busca Avançada",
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
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />
      <div className="relative z-10 max-h-[86dvh] flex flex-col rounded-t-lg bg-light-surface-container-lowest border-t border-light-outline-variant shadow-2xl text-light-on-surface">
        <div className="flex justify-center pt-3 pb-1">
          <span className="w-11 h-1.5 rounded-full bg-light-outline-variant" />
        </div>
        <div className="flex items-center justify-between px-5 py-3 border-b border-light-outline-variant">
          <h3 className="font-title text-title-lg text-light-on-surface">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
            aria-label="Fechar filtros"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto space-y-4 flex-1">{children}</div>
        <div className="p-4 border-t border-light-outline-variant bg-light-surface-container-low flex items-center gap-3">
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="flex-1 px-4 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:border-light-primary cursor-pointer"
            >
              Limpar filtros
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
          >
            Aplicar filtros
          </button>
        </div>
      </div>
    </div>
  );
}
