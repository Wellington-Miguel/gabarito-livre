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
import { cn, getMaterialHref } from "@/lib/utils";
import type { BancaTip, TipCategory } from "@/types/banca";

interface TipsDictionaryPanelProps {
  tips: BancaTip[];
  masteredTipIds: string[];
  onToggleMastered: (tipId: string) => Promise<unknown>;
}

const CATEGORY_META: Record<
  TipCategory | "all",
  { label: string; badge: string }
> = {
  all: { label: "Todas", badge: "" },
  dicionario_fgves: {
    label: "Dicionário FGVês",
    badge: "bg-[#0086FF]/15 text-[#92DEFF] border-[#0086FF]/35",
  },
  armadilha_policial: {
    label: "Armadilhas Policiais",
    badge: "bg-rose-500/15 text-rose-300 border-rose-400/35",
  },
  desempate_alternativas: {
    label: "Desempate (Ficar entre 2)",
    badge: "bg-amber-500/15 text-amber-300 border-amber-400/35",
  },
  checklist_prova: {
    label: "Estratégia de Prova",
    badge: "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/35",
  },
};

export function TipsDictionaryPanel({
  tips,
  masteredTipIds,
  onToggleMastered,
}: TipsDictionaryPanelProps) {
  const [category, setCategory] = useState<TipCategory | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return tips.filter((t) => {
      if (category !== "all" && t.category !== category) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${t.title} ${t.discipline} ${t.triggerPhrase ?? ""} ${t.decodedMeaning} ${t.goldenRule}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, query, tips]);

  return (
    <div className="space-y-6">
      {/* Filtros de Categoria + Busca */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              "all",
              "dicionario_fgves",
              "armadilha_policial",
              "desempate_alternativas",
              "checklist_prova",
            ] as const
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer",
                category === cat
                  ? "bg-white text-[#020202] border-white"
                  : "bg-white/[0.04] text-[#94A3B8] border-white/[0.09] hover:text-white"
              )}
            >
              {CATEGORY_META[cat].label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar comando ou tema..."
            className="w-full rounded-full bg-[#09182D] border border-white/[0.12] pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#0086FF]"
          />
        </div>
      </div>

      {/* Grid de Cartões de Inteligência */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((tip) => {
          const mastered = masteredTipIds.includes(tip.id);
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
                        CATEGORY_META[tip.category].badge
                      )}
                    >
                      {CATEGORY_META[tip.category].label}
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
                  <span>Estudar Base Teórica & Mapa</span>
                </Link>

                {tip.practiceKeyword && (
                  <Link
                    href={`/questoes?discipline=${encodeURIComponent(
                      tip.discipline
                    )}&q=${encodeURIComponent(tip.practiceKeyword)}`}
                  >
                    <PillButton variant="outline" size="sm">
                      <BookMarked className="w-3.5 h-3.5 text-[#0086FF]" />
                      <span>Ver Questões FGV disso</span>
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
        <GlassCard variant="glass" className="p-8 text-center text-sm text-[#94A3B8]">
          <ShieldAlert className="w-6 h-6 text-[#0086FF] mx-auto mb-2" />
          Nenhuma dica encontrada para essa busca.
        </GlassCard>
      )}
    </div>
  );
}
