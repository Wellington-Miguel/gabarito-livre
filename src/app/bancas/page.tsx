"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookMarked,
  Brain,
  CheckCircle2,
  Clock,
  GitBranch,
  Library,
  Lock,
  Shield,
  Sparkles,
  Swords,
  Target,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { BANCA_PROFILES } from "@/content/bancas/catalog";
import {
  FGV_ALL_FLASHCARDS,
  FGV_BANCA_REFERENCES,
  FGV_CONFUSING_PAIRS_DUELS,
  FGV_FLOWCHARTS,
  FGV_TIPS,
} from "@/content/bancas/fgv";
import { useBancaStudy } from "@/lib/hooks/use-banca-study";
import { isCardDue } from "@/lib/repositories/banca-study-repository";
import { formatNumber } from "@/lib/utils";

export default function BancasHubPage() {
  const { progress } = useBancaStudy("fgv");

  const totalFgvCards =
    FGV_ALL_FLASHCARDS.length + progress.customFlashcards.length;
  const dueFgvCards = [
    ...progress.customFlashcards,
    ...FGV_ALL_FLASHCARDS,
  ].filter((c) => isCardDue(progress.srsMap[c.id])).length;

  const activeBanca = BANCA_PROFILES.find((b) => b.slug === "fgv")!;
  const upcomingBancas = BANCA_PROFILES.filter((b) => b.slug !== "fgv");

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Banca em foco */}
      <section className="relative bg-[#020202] hero-horizon-glow pt-10 pb-16 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-[#0086FF]/40 text-xs text-[#92DEFF] mb-5">
              <Target className="w-3.5 h-3.5 text-[#0086FF]" />
              <span>Banca em foco • Engenharia Reversa por Examinadora</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white leading-[1.1]">
              Não Estude Apenas a Matéria.{" "}
              <span className="text-ice-gradient">Domine o DNA da Banca.</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
              Cada examinadora cobra a mesma lei de um jeito completamente diferente.
              Preparamos um arsenal tático além das questões —{" "}
              <strong className="text-white">
                Flashcards SRS, Árvores de Decisão, Dicionário de Enunciados,
                Duelos A vs. B e Radar Policial 80/20
              </strong>{" "}
              — começando com força máxima na{" "}
              <strong className="text-white">FGV (Carreiras Policiais)</strong>.
            </p>
          </div>

          {/* Card Principal Destacado: QG FGV Carreira Policial */}
          <GlassCard variant="elevated" className="mt-10 p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#0086FF] text-white text-xs font-bold">
                    ATIVA AGORA • {activeBanca.shortName}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30 text-xs font-medium">
                    <Shield className="w-3.5 h-3.5" />
                    Prioridade Carreiras Policiais
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    {activeBanca.name} — QG Tático Policial
                  </h2>
                  <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">
                    {activeBanca.policeFocusSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeBanca.examStyleBadges.map((badge) => (
                    <span
                      key={badge}
                      className="text-xs px-3 py-1 rounded-full bg-[#09182D] border border-white/[0.09] text-white/85"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link href="/bancas/fgv">
                    <PillButton variant="primary" size="lg">
                      <span>Entrar no QG da FGV</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </PillButton>
                  </Link>
                  <Link href="/bancas/fgv?tab=dossie">
                    <PillButton variant="outline" size="lg">
                      <BookMarked className="w-4 h-4 text-[#92DEFF]" />
                      Dossiê & Bibliografia ({FGV_BANCA_REFERENCES.length})
                    </PillButton>
                  </Link>
                  <Link href="/materiais">
                    <PillButton variant="outline" size="lg">
                      <Library className="w-4 h-4 text-[#10B981]" />
                      Material de Apoio (61 Matérias)
                    </PillButton>
                  </Link>
                </div>
              </div>

              {/* Atalhos Diretos para as 6 Subfuncionalidades FGV */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <Link
                  href="/bancas/fgv?tab=flashcards"
                  className="rounded-2xl bg-[#09182D] hover:bg-[#0086FF]/14 border border-white/[0.09] hover:border-[#0086FF]/45 p-4 transition-all"
                >
                  <Brain className="w-5 h-5 text-[#0086FF] mb-2" />
                  <p className="text-sm font-semibold text-white">
                    Flashcards SRS
                  </p>
                  <p className="text-xs text-[#92DEFF] mt-0.5">
                    {dueFgvCards} p/ hoje ({totalFgvCards} total)
                  </p>
                </Link>

                <Link
                  href="/bancas/fgv?tab=fluxogramas"
                  className="rounded-2xl bg-[#09182D] hover:bg-[#0086FF]/14 border border-white/[0.09] hover:border-[#0086FF]/45 p-4 transition-all"
                >
                  <GitBranch className="w-5 h-5 text-[#10B981] mb-2" />
                  <p className="text-sm font-semibold text-white">
                    Fluxogramas
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    {progress.completedFlowchartIds.length}/
                    {FGV_FLOWCHARTS.length} árvores dominadas
                  </p>
                </Link>

                <Link
                  href="/bancas/fgv?tab=dicionario"
                  className="rounded-2xl bg-[#09182D] hover:bg-[#0086FF]/14 border border-white/[0.09] hover:border-[#0086FF]/45 p-4 transition-all"
                >
                  <Sparkles className="w-5 h-5 text-amber-300 mb-2" />
                  <p className="text-sm font-semibold text-white">
                    Dicionário FGVês
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    {FGV_TIPS.length} pílulas e armadilhas
                  </p>
                </Link>

                <Link
                  href="/bancas/fgv?tab=duelo"
                  className="rounded-2xl bg-[#09182D] hover:bg-[#0086FF]/14 border border-white/[0.09] hover:border-[#0086FF]/45 p-4 transition-all"
                >
                  <Swords className="w-5 h-5 text-rose-400 mb-2" />
                  <p className="text-sm font-semibold text-white">
                    Duelo A vs. B
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    {FGV_CONFUSING_PAIRS_DUELS.length} pares • Recorde:{" "}
                    {progress.duelBestStreak}
                  </p>
                </Link>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs text-[#94A3B8]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                  <strong className="text-white">
                    {formatNumber(activeBanca.stats.uniqueQuestions)}
                  </strong>{" "}
                  questões integradas
                </span>
                <span>•</span>
                <span>
                  <strong className="text-white">
                    {formatNumber(activeBanca.stats.examsCount)}
                  </strong>{" "}
                  provas reais da FGV
                </span>
                <span>•</span>
                <span>
                  <strong className="text-white">9 disciplinas policiais</strong>{" "}
                  mapeadas
                </span>
              </div>
              <span>Zero Fricção • Salvo localmente e sincronizável</span>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Próximas Bancas na Arquitetura */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-white">
              Próximas Bancas Mapeadas na Arquitetura
            </h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Estrutura modular pronta para receber novas bancas conforme o avanço do scraping.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {upcomingBancas.map((banca) => (
            <GlassCard
              key={banca.slug}
              variant="glass"
              hatch
              className="p-5 flex flex-col justify-between gap-4 opacity-85"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white">
                    {banca.shortName}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[#94A3B8] border border-white/[0.1]">
                    <Clock className="w-3 h-3" />
                    Em breve
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {banca.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {banca.examStyleBadges.map((b) => (
                    <span
                      key={b}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-[#09182D] text-[#94A3B8] border border-white/[0.06]"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between text-xs text-[#94A3B8]">
                <span>{banca.stats.typicalFormat}</span>
                <Lock className="w-3.5 h-3.5" />
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
