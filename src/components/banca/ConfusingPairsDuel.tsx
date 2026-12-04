"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Flame,
  Library,
  RotateCcw,
  Swords,
  Trophy,
  XCircle,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { cn, getMaterialHref } from "@/lib/utils";
import type { ConfusingPairDuelItem } from "@/types/banca";

interface ConfusingPairsDuelProps {
  items: ConfusingPairDuelItem[];
  bestStreak: number;
  totalCorrect: number;
  totalPlayed: number;
  onAttempt: (isCorrect: boolean, newStreak: number) => Promise<unknown>;
}

export function ConfusingPairsDuel({
  items,
  bestStreak,
  totalCorrect,
  totalPlayed,
  onAttempt,
}: ConfusingPairsDuelProps) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<"A" | "B" | null>(null);
  const [streak, setStreak] = useState(0);

  const current = items[index % items.length];
  if (!current) return null;

  const isCorrect = picked !== null && picked === current.correctOption;
  const hitRate =
    totalPlayed > 0 ? Math.round((totalCorrect / totalPlayed) * 100) : 0;

  const handleChoose = async (choice: "A" | "B") => {
    if (picked !== null) return;
    setPicked(choice);
    const right = choice === current.correctOption;
    const nextStreak = right ? streak + 1 : 0;
    setStreak(nextStreak);
    await onAttempt(right, nextStreak);
  };

  const handleNext = () => {
    setPicked(null);
    setIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <div className="space-y-5">
      {/* Placar de Velocidade / Precisão */}
      <div className="grid grid-cols-3 gap-3">
        <GlassCard variant="glass" className="p-4 flex items-center gap-3">
          <Flame className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <p className="text-lg font-bold text-white tabular-nums">
              {streak}
            </p>
            <p className="text-[11px] text-[#94A3B8]">Sequência Atual</p>
          </div>
        </GlassCard>

        <GlassCard variant="glass" className="p-4 flex items-center gap-3">
          <Trophy className="w-5 h-5 text-[#0086FF] shrink-0" />
          <div>
            <p className="text-lg font-bold text-white tabular-nums">
              {bestStreak}
            </p>
            <p className="text-[11px] text-[#94A3B8]">Recorde Pessoal</p>
          </div>
        </GlassCard>

        <GlassCard variant="glass" className="p-4 flex items-center gap-3">
          <Swords className="w-5 h-5 text-[#10B981] shrink-0" />
          <div>
            <p className="text-lg font-bold text-white tabular-nums">
              {hitRate}% ({totalPlayed})
            </p>
            <p className="text-[11px] text-[#94A3B8]">Precisão no Duelo</p>
          </div>
        </GlassCard>
      </div>

      {/* Arena A vs. B */}
      <GlassCard variant="elevated" className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#0086FF]/15 border border-[#0086FF]/35 text-xs font-semibold text-[#92DEFF]">
              Duelo A vs. B • {current.pairTitle}
            </span>
            <span className="text-xs text-[#94A3B8]">{current.discipline}</span>
          </div>
          <span className="text-xs text-[#94A3B8] tabular-nums">
            Desafio {(index % items.length) + 1} / {items.length}
          </span>
        </div>

        <p className="text-base sm:text-lg font-medium text-white leading-relaxed">
          {current.scenario}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(["A", "B"] as const).map((letter) => {
            const text = letter === "A" ? current.optionA : current.optionB;
            const isSelected = picked === letter;
            const isRightOption = current.correctOption === letter;

            let style =
              "bg-[#09182D] border-white/[0.1] hover:border-[#0086FF]/60";
            if (picked !== null) {
              if (isRightOption) {
                style =
                  "bg-[#10B981]/15 border-[#10B981] shadow-[0_0_24px_rgba(16,185,129,0.14)]";
              } else if (isSelected) {
                style = "bg-rose-500/15 border-rose-400";
              } else {
                style = "bg-[#09182D]/50 border-white/[0.05] opacity-60";
              }
            }

            return (
              <button
                key={letter}
                type="button"
                disabled={picked !== null}
                onClick={() => void handleChoose(letter)}
                className={cn(
                  "rounded-2xl p-5 border text-left transition-all flex items-start gap-3.5 cursor-pointer disabled:cursor-default",
                  style
                )}
              >
                <span className="w-8 h-8 rounded-full bg-white/[0.08] border border-white/[0.14] flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {letter}
                </span>
                <span className="text-sm sm:text-[15px] font-medium text-white leading-relaxed">
                  {text}
                </span>
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="rounded-2xl bg-[#09182D] border border-white/[0.1] p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              {isCorrect ? (
                <span className="inline-flex items-center gap-2 text-[#10B981]">
                  <CheckCircle2 className="w-5 h-5" />
                  Na mosca! Você escapou da armadilha de prova.
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 text-rose-400">
                  <XCircle className="w-5 h-5" />
                  Caiu na casca de banana! O correto em prova é a opção{" "}
                  {current.correctOption}.
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              {current.explanation}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                <Link href={getMaterialHref(current.discipline)}>
                  <PillButton variant="outline" size="sm">
                    <Library className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Revisar Base Teórica</span>
                  </PillButton>
                </Link>
                {current.practiceKeyword && (
                  <Link
                    href={`/questoes?discipline=${encodeURIComponent(
                      current.discipline
                    )}&q=${encodeURIComponent(current.practiceKeyword)}`}
                  >
                    <PillButton variant="outline" size="sm">
                      <span>Ver Questões Reais deste Par</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </PillButton>
                  </Link>
                )}
              </div>

              <PillButton
                type="button"
                variant="primary"
                size="md"
                onClick={handleNext}
              >
                <RotateCcw className="w-4 h-4" />
                Próximo Duelo
              </PillButton>
            </div>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
