"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  ExternalLink,
  Highlighter,
  Scale,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { MaterialsRepository } from "@/lib/repositories/materials-repository";
import { cn } from "@/lib/utils";
import type { HighlightedLawArticle } from "@/types/materials";

interface HighlightedLawViewerProps {
  laws: HighlightedLawArticle[];
  bookmarkedIds: string[];
  onToggleBookmark: (lawId: string) => Promise<unknown>;
}

function renderHighlightedText(rawText: string, showHighlights: boolean) {
  const parts = rawText.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("==") && part.endsWith("==")) {
      const inner = part.slice(2, -2);
      if (!showHighlights) {
        return <span key={idx}>{inner}</span>;
      }
      return (
        <mark
          key={idx}
          className="bg-amber-400/20 text-amber-100 border-b border-amber-300/70 px-1 py-0.5 rounded font-medium"
        >
          {inner}
        </mark>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function HighlightedLawViewer({
  laws,
  bookmarkedIds,
  onToggleBookmark,
}: HighlightedLawViewerProps) {
  const [showHighlights, setShowHighlights] = useState(true);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [liveCounts, setLiveCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let active = true;
    async function loadLiveIncidence() {
      const entries = await Promise.all(
        laws.slice(0, 8).map(async (law) => {
          if (!law.practiceKeyword) return null;
          const count = await MaterialsRepository.countLiveQuestionsForTerm(
            law.discipline,
            law.practiceKeyword
          );
          return count !== null && count > 0 ? ([law.id, count] as const) : null;
        })
      );
      if (!active) return;
      const map: Record<string, number> = {};
      for (const e of entries) {
        if (e) map[e[0]] = e[1];
      }
      if (Object.keys(map).length > 0) {
        setLiveCounts(map);
      }
    }
    void loadLiveIncidence();
    return () => {
      active = false;
    };
  }, [laws]);

  const visibleLaws = onlyBookmarked
    ? laws.filter((l) => bookmarkedIds.includes(l.id))
    : laws;

  return (
    <div className="space-y-5">
      {/* Barra de Modo Vade Mecum Grifado vs. Lei Seca */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-white flex items-center gap-2">
            <Scale className="w-4 h-4 text-[#0086FF]" />
            <span>Vade Mecum & Normas Grifadas por Incidência</span>
          </h3>
          <p className="text-xs text-[#94A3B8]">
            Os trechos grifados correspondem exatamente às exceções, prazos e gatilhos que as bancas alteram nas alternativas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHighlights((v) => !v)}
            className={cn(
              "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer",
              showHighlights
                ? "bg-amber-500/20 text-amber-200 border-amber-400/45"
                : "bg-white/[0.04] text-[#94A3B8] border-white/[0.1] hover:text-white"
            )}
          >
            <Highlighter className="w-3.5 h-3.5" />
            <span>{showHighlights ? "Grifos Ativos" : "Modo Lei Seca"}</span>
          </button>

          <button
            type="button"
            onClick={() => setOnlyBookmarked((v) => !v)}
            className={cn(
              "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer",
              onlyBookmarked
                ? "bg-[#0086FF]/20 text-[#92DEFF] border-[#0086FF]/45"
                : "bg-white/[0.04] text-[#94A3B8] border-white/[0.1] hover:text-white"
            )}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Meus Grifos Salvos</span>
          </button>
        </div>
      </div>

      {visibleLaws.map((law) => {
        const isBookmarked = bookmarkedIds.includes(law.id);
        const incidence = liveCounts[law.id] ?? law.incidenceCount;
        const qParams = new URLSearchParams();
        qParams.set("discipline", law.discipline);
        if (law.practiceKeyword) qParams.set("q", law.practiceKeyword);

        return (
          <GlassCard
            key={law.id}
            variant="glass"
            className="p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-white/[0.08]">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0086FF]/15 border border-[#0086FF]/35 text-xs font-semibold text-[#92DEFF]">
                    {law.articleRef}
                  </span>
                  <span className="text-xs text-[#94A3B8]">{law.diploma}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[11px] font-medium text-[#10B981]">
                    {liveCounts[law.id]
                      ? `${incidence} questões reais no banco`
                      : `Alta incidência (~${incidence} aparições)`}
                  </span>
                </div>
                <h4 className="text-base font-semibold text-white">
                  {law.title}
                </h4>
              </div>

              <button
                type="button"
                onClick={() => void onToggleBookmark(law.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer",
                  isBookmarked
                    ? "bg-[#0086FF] text-white border-[#0086FF]"
                    : "bg-white/[0.04] text-[#94A3B8] border-white/[0.1] hover:text-white"
                )}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{isBookmarked ? "Salvo" : "Salvar"}</span>
              </button>
            </div>

            <div className="rounded-2xl bg-[#09182D] border border-white/[0.09] p-4 sm:p-5 text-sm sm:text-[15px] text-white/95 leading-[1.8] whitespace-pre-line font-normal">
              {renderHighlightedText(law.rawText, showHighlights)}
            </div>

            {law.examTrapNote && (
              <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-100 leading-relaxed">
                <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-300">
                    Como a Banca Cobra / Pegadinha:{" "}
                  </strong>
                  {law.examTrapNote}
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              {law.officialUrl ? (
                <a
                  href={law.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors"
                >
                  <span>Consultar texto oficial na íntegra</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#0086FF]" />
                </a>
              ) : (
                <span />
              )}

              <Link href={`/questoes?${qParams.toString()}`}>
                <PillButton variant="outline" size="sm">
                  <span>Praticar Questões deste Dispositivo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </PillButton>
              </Link>
            </div>
          </GlassCard>
        );
      })}

      {visibleLaws.length === 0 && (
        <GlassCard variant="glass" className="p-8 text-center text-sm text-[#94A3B8]">
          Você ainda não salvou dispositivos favoritos nesta disciplina.
        </GlassCard>
      )}
    </div>
  );
}
