"use client";

import React, { useState } from "react";
import { ZoomIn, X } from "lucide-react";

interface QuestionImageFrameProps {
  imageUrl: string;
  alt?: string;
}

/**
 * Moldura limpa arredondada (rounded-xl bg-white/95 p-3) projetada especialmente
 * para os 5.511 recortes PNG em 200 DPI (que possuem fundo branco nativo).
 */
export function QuestionImageFrame({
  imageUrl,
  alt = "Figura ou gráfico da questão",
}: QuestionImageFrameProps) {
  const [zoomed, setZoomed] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <>
      <div className="my-4">
        <div
          onClick={() => setZoomed(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setZoomed(true);
          }}
          className="group relative inline-block max-w-full rounded-xl bg-white/95 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.35)] border border-white/25 cursor-zoom-in transition-transform hover:scale-[1.005]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="max-h-[420px] w-auto max-w-full object-contain rounded-lg mx-auto"
          />
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#020202]/80 text-white px-2.5 py-1 text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            <ZoomIn className="w-3.5 h-3.5 text-[#0086FF]" />
            Ampliar
          </span>
        </div>
      </div>

      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-[#020202]/90 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setZoomed(false)}
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            className="fixed top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white cursor-pointer"
            aria-label="Fechar zoom"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-5xl max-h-[90dvh] overflow-auto rounded-2xl bg-white p-4 shadow-2xl"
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
