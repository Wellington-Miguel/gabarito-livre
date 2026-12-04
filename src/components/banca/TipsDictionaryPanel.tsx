"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookMarked,
  CheckCircle2,
  Library,
  Lightbulb,
  Search,
  ShieldAlert,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { CAREER_TRACKS } from "@/content/bancas/catalog";
import { cn, getMaterialHref } from "@/lib/utils";
import type { BancaTip, CareerTrack } from "@/types/banca";

interface TipsDictionaryPanelProps {
  bancaShortName: string;
  activeCareer: CareerTrack;
  tips: BancaTip[];
  masteredTipIds: string[];
  onToggleMastered: (tipId: string) => Promise<unknown>;
}

type FilterMode = "all" | "geral_banca" | "carreira" | "desempate";

export function TipsDictionaryPanel({
  bancaShortName,
  activeCareer,
  tips,
  masteredTipIds,
  onToggleMastered,
}: TipsDictionaryPanelProps) {
  const [mode, setMode] = useState<FilterMode>("all");
  const [query, setQuery] = useState("");

  const isGeneralTip = (t: BancaTip) =>
    t.category === "estilo_geral_banca" ||
    t.category === "dicionario_fgves" ||
    (t.careerTags.includes("geral") &&
      t.category !== "armadilha_policial" &&
      t.category !== "dica_carreira");

  const isCareerSpecificTip = (t: BancaTip) =>
    t.category === "dica_carreira" ||
    t.category === "armadilha_policial" ||
    !t.careerTags.includes("geral");

  const filtered = useMemo(() => {
    return tips.filter((t) => {
      if (mode === "geral_banca" && !isGeneralTip(t)) return false;
      if (mode === "carreira" && !isCareerSpecificTip(t)) return false;
      if (
        mode === "desempate" &&
        t.category !== "desempate_alternativas" &&
        t.category !== "checklist_prova"
      ) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${t.title} ${t.discipline} ${t.triggerPhrase ?? ""} ${t.decodedMeaning} ${t.goldenRule}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [mode, query, tips]);

  const getBadgeInfo = (tip: BancaTip) => {
    if (tip.category === "desempate_alternativas" || tip.category === "checklist_prova") {
      return {
        label: "Estratégia & Desempate",
        cls: "bg-amber-500/15 text-amber-300 border-amber-400/35",
      };
    }
    if (isCareerSpecificTip(tip)) {
      const specificTags = tip.careerTags.filter((c) => c !== "geral");
      const labels = specificTags
        .map((c) => CAREER_TRACKS.find((ct) => ct.id === c)?.shortLabel ?? c)
        .join(" • ");
      return {
        label: `Foco Carreira: ${labels || "Específica"}`,
        cls: "bg-rose-500/15 text-rose-300 border-rose-400/35",
      };
    }
    return {
      label: `Dica Geral • ${bancaShortName}`,
      cls: "bg-[#0086FF]/15 text-[#92DEFF] border-[#0086FF]/35",
    };
  };

  const careerLabel =
    CAREER_TRACKS.find((c) => c.id === activeCareer)?.shortLabel ?? "Carreira";

  return (
    <div className="space-y-6">
      {/* Filtros: Geral da Banca vs. Específicas da Carreira */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all" as const, label: `Todas (${tips.length})` },
            { id: "geral_banca" as const, label: `Dicas Gerais da ${bancaShortName}` },
            {
              id: "carreira" as const,
              label:
                activeCareer === "geral"
                  ? "Dicas por Carreira"
                  : `Foco: ${careerLabel}`,
            },
            { id: "desempate" as const, label: "Desempate & Prova" },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setMode(btn.id)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer",
                mode === btn.id
                  ? "bg-white text-[#020202] border-white"
                  : "bg-white/[0.04] text-[#94A3B8] border-white/[0.09] hover:text-white"
              )}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar comando, matéria ou tema..."
            className="w-full rounded-full bg-[#09182D] border border-white/[0.12] pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#0086FF]"
          />
        </div>
      </div>

      {/* Grid de Cartões de Inteligência */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((tip) => {
          const mastered = masteredTipIds.includes(tip.id);
          const badge = getBadgeInfo(tip);

          return (
            <GlassCard
              key={tip.id}
              variant="glass"
              className="p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full text-[11px] font-medium border",
                        badge.cls
                      )}
                    >
                      {badge.label}
                    </span>
                    <span className="text-xs text-[#94A3B8]">
                      {tip.discipline}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => void onToggleMastered(tip.id)}
                    className={cn(
                      "inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border transition-colors cursor-pointer",
                      mastered
                        ? "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/35"
                        : "bg-white/[0.03] text-[#94A3B8] border-white/[0.08] hover:text-white"
                    )}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {mastered ? "Lido" : "Marcar lido"}
                  </button>
                </div>

                <h4 className="text-base font-semibold text-white leading-snug">
                  {tip.title}
                </h4>

                {tip.triggerPhrase && (
                  <div className="rounded-xl bg-[#09182D] border border-white/[0.08] p-3 text-xs text-[#92DEFF] italic">
                    <span className="not-italic font-semibold text-white/75 block mb-0.5">
                      Como aparece na prova:
                    </span>
                    “{tip.triggerPhrase}”
                  </div>
                )}

                <p className="text-xs sm:text-sm text-white/90 leading-relaxed whitespace-pre-line">
                  {tip.decodedMeaning}
                </p>

                <div className="text-xs text-[#94A3B8] bg-white/[0.02] rounded-xl p-3 border border-white/[0.06] leading-relaxed whitespace-pre-line">
                  <strong className="text-white">Exemplo Prático: </strong>
                  {tip.practicalExample}
                </div>

                <div className="rounded-xl bg-[#0086FF]/10 border border-[#0086FF]/30 p-3 flex items-start gap-2.5 text-xs text-[#CBEFFF] leading-relaxed">
                  <Lightbulb className="w-4 h-4 text-[#0086FF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Regra de Ouro: </strong>
                    {tip.goldenRule}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={getMaterialHref(tip.discipline)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#10B981] hover:text-white transition-colors"
                >
                  <Library className="w-3.5 h-3.5" />
                  <span>Estudar Material & Mapa</span>
                </Link>

                {tip.practiceKeyword && (
                  <Link
                    href={`/questoes?discipline=${encodeURIComponent(
                      tip.discipline
                    )}&q=${encodeURIComponent(tip.practiceKeyword)}`}
                  >
                    <PillButton variant="outline" size="sm">
                      <BookMarked className="w-3.5 h-3.5 text-[#0086FF]" />
                      <span>Praticar Questões</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </PillButton>
                  </Link>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <GlassCard
          variant="glass"
          className="p-8 text-center text-sm text-[#94A3B8]"
        >
          <ShieldAlert className="w-6 h-6 text-[#0086FF] mx-auto mb-2" />
          Nenhuma dica encontrada para esse filtro. Alterne para &ldquo;Todas&rdquo; para ver o conjunto completo da banca.
        </GlassCard>
      )}
    </div>
  );
}
