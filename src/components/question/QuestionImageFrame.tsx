"use client";

import React, { useState } from "react";
import { ZoomIn, X } from "lucide-react";

interface QuestionImageFrameProps {
  imageUrl: string;
  alt?: string;
}

export function QuestionImageFrame({
  imageUrl,
  alt = "Figura ou gráfico da questão",
}: QuestionImageFrameProps) {
  const [zoomed, setZoomed] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <>
      <div className="my-2">
        <div
          onClick={() => setZoomed(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setZoomed(true);
          }}
          className="group relative inline-block max-w-full rounded bg-light-surface-container-lowest p-3 border border-light-outline-variant hover:border-light-primary cursor-zoom-in transition-all duration-state-change"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="max-h-[420px] w-auto max-w-full object-contain rounded-sm mx-auto"
          />
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-light-on-surface/90 text-white px-2.5 py-1 text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            <ZoomIn className="w-3.5 h-3.5 text-dark-secondary" />
            Ampliar
          </span>
        </div>
      </div>

      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomed(false)}
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            className="fixed top-5 right-5 w-10 h-10 rounded-full bg-light-surface-container-lowest hover:bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-on-surface cursor-pointer shadow-md"
            aria-label="Fechar zoom"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-5xl max-h-[90dvh] overflow-auto rounded-md bg-white p-4 shadow-2xl border border-light-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={alt}
              className="max-w-full h-auto object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </>
  );
}
