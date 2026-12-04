"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Brain,
  CheckCircle2,
  Flame,
  Layers,
  Library,
  Target,
  Zap,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { getCareerMeta } from "@/content/bancas/catalog";
import { cn, getMaterialHref } from "@/lib/utils";
import type {
  BancaDisciplinePriority,
  BancaProfile,
  CareerTrack,
} from "@/types/banca";
import type { AnswerRecord } from "@/types/database";

interface PoliceRadarPanelProps {
  bancaProfile: BancaProfile;
  career: CareerTrack;
  disciplines: BancaDisciplinePriority[];
  answersList: AnswerRecord[];
  onJumpToFlashcards: (discipline: string) => void;
  onStartSprintForDiscipline: (discipline: string) => void;
}

export function PoliceRadarPanel({
  bancaProfile,
  career,
  disciplines,
  answersList,
  onJumpToFlashcards,
  onStartSprintForDiscipline,
}: PoliceRadarPanelProps) {
  const [selectedCargo, setSelectedCargo] = useState("");
  const careerMeta = getCareerMeta(career);

  const cargoOptions = useMemo(() => {
    const unique = Array.from(
      new Set(disciplines.flatMap((d) => d.targetCargos))
    ).filter((c) => c && c !== "Todos os Cargos" && c !== "Todos os Cargos Públicos");
    return unique.slice(0, 8);
  }, [disciplines]);

  const enrichedDisciplines = useMemo(() => {
    const byDisc = new Map<string, { total: number; correct: number }>();
    for (const ans of answersList) {
      if (!ans.discipline) continue;
      const cur = byDisc.get(ans.discipline) ?? { total: 0, correct: 0 };
      cur.total += 1;
      if (ans.is_correct) cur.correct += 1;
      byDisc.set(ans.discipline, cur);
    }

    return disciplines
      .map((d) => {
        const stats = byDisc.get(d.discipline) ?? { total: 0, correct: 0 };
        const accuracy =
          stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : null;

        let urgencyScore = d.weightPercent * 2;
        let statusLabel = "Diagnóstico Pendente";
        let statusColor = "bg-white/[0.06] text-[#92DEFF] border-white/[0.12]";

        if (accuracy === null || stats.total < 5) {
          urgencyScore += 25;
          statusLabel =
            stats.total === 0
              ? "Sem diagnóstico (0 questões)"
              : `Amostra baixa (${stats.total}/5)`;
          statusColor = "bg-[#0086FF]/15 text-[#92DEFF] border-[#0086FF]/35";
        } else if (accuracy < 65) {
          urgencyScore += (70 - accuracy) * 1.4;
          statusLabel = `Alerta Crítico (${accuracy}%)`;
          statusColor = "bg-rose-500/15 text-rose-300 border-rose-400/35";
        } else if (accuracy < 78) {
          urgencyScore += (80 - accuracy) * 0.8;
          statusLabel = `Em Evolução (${accuracy}%)`;
          statusColor = "bg-amber-500/15 text-amber-300 border-amber-400/35";
        } else {
          statusLabel = `Forte (${accuracy}%)`;
          statusColor = "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/35";
        }

        return {
          ...d,
          solved: stats.total,
          correct: stats.correct,
          accuracy,
          urgencyScore,
          statusLabel,
          statusColor,
        };
      })
      .sort((a, b) => b.urgencyScore - a.urgencyScore);
  }, [answersList, disciplines]);

  const topPriority = enrichedDisciplines[0];

  return (
    <div className="space-y-6">
      {/* Banner de Recomendação Inteligente 80/20 */}
      {topPriority && (
        <GlassCard variant="elevated" className="p-5 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0086FF]/15 border border-[#0086FF]/35 text-xs font-medium text-[#92DEFF]">
                <Flame className="w-3.5 h-3.5 text-[#0086FF]" />
                <span>
                  Prioridade Nº 1 • {bancaProfile.shortName} ({careerMeta.shortLabel})
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-white">
                Ataque agora:{" "}
                <span className="text-ice-gradient">
                  {topPriority.discipline}
                </span>{" "}
                (~{topPriority.weightPercent}% de peso típico)
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                {topPriority.bancaTrapSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link href={getMaterialHref(topPriority.discipline)}>
                <PillButton type="button" variant="outline" size="md">
                  <Library className="w-4 h-4 text-[#10B981]" />
                  Estudar Material & Mapa
                </PillButton>
              </Link>
              <PillButton
                type="button"
                variant="primary"
                size="md"
                onClick={() =>
                  onStartSprintForDiscipline(topPriority.discipline)
                }
              >
                <Zap className="w-4 h-4" />
                Sprint 15m
              </PillButton>
              <PillButton
                type="button"
                variant="outline"
                size="md"
                onClick={() => onJumpToFlashcards(topPriority.discipline)}
              >
                <Brain className="w-4 h-4 text-[#0086FF]" />
                Flashcards
              </PillButton>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Cabeçalho da Matriz + Filtro Opcional de Cargo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-base font-semibold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0086FF]" />
            <span>
              Matriz de Disciplinas — {bancaProfile.shortName} • {careerMeta.label}
            </span>
          </h4>
          <p className="text-xs text-[#94A3B8]">
            Ordenada automaticamente cruzando o peso nos editais deste recorte com o seu índice de acerto atual.
          </p>
        </div>

        {cargoOptions.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#94A3B8] shrink-0">Refinar cargo:</span>
            <select
              value={selectedCargo}
              onChange={(e) => setSelectedCargo(e.target.value)}
              className="rounded-full bg-[#09182D] border border-white/[0.12] px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#0086FF]"
            >
              <option value="">Todos os cargos deste foco</option>
              {cargoOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Grid de Disciplinas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {enrichedDisciplines.map((item, idx) => {
          const params = new URLSearchParams();
          params.set("discipline", item.discipline);
          if (bancaProfile.status === "full_questions_db") {
            params.set("banca", bancaProfile.shortName);
          }
          if (selectedCargo) params.set("cargo", selectedCargo);
          const questoesUrl = `/questoes?${params.toString()}`;

          return (
            <GlassCard
              key={item.discipline}
              variant="glass"
              className="p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-white/[0.08] text-xs font-bold text-white flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-[#92DEFF]">
                      Peso ~{item.weightPercent}%
                    </span>
                    {item.trapLevel === "Crítico" && (
                      <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                        <AlertTriangle className="w-3 h-3" />
                        Alta Pegadinha
                      </span>
                    )}
                  </div>

                  <span
                    className={cn(
                      "text-[11px] px-2.5 py-0.5 rounded-full border font-medium",
                      item.statusColor
                    )}
                  >
                    {item.statusLabel}
                  </span>
                </div>

                <div>
                  <h5 className="text-base font-semibold text-white">
                    {item.discipline}
                  </h5>
                  <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                    {item.bancaTrapSummary}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-[#94A3B8]">
                    <span>Relevância no Edital ({careerMeta.shortLabel})</span>
                    <span className="text-white tabular-nums">
                      {item.solved} resolvidas
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0086FF] to-[#92DEFF]"
                      style={{
                        width: `${Math.min(100, item.weightPercent * 3.5)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Subtópicos Clicáveis */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.hotTopics.slice(0, 3).map((topic, tIdx) => {
                    const kw = item.recommendedKeywords[tIdx] ?? "";
                    const kwParams = new URLSearchParams();
                    kwParams.set("discipline", item.discipline);
                    if (kw) kwParams.set("q", kw);
                    if (selectedCargo) kwParams.set("cargo", selectedCargo);
                    return (
                      <Link
                        key={topic}
                        href={`/questoes?${kwParams.toString()}`}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-[#09182D] hover:bg-[#0086FF]/15 border border-white/[0.08] hover:border-[#0086FF]/40 text-white/85 transition-colors"
                        title="Abrir questões deste subtópico"
                      >
                        {topic}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={getMaterialHref(item.discipline)}
                    className="text-xs text-[#10B981] hover:text-white inline-flex items-center gap-1"
                  >
                    <Library className="w-3.5 h-3.5" />
                    Material & Mapa
                  </Link>
                  <span className="text-white/20">•</span>
                  <button
                    type="button"
                    onClick={() => onJumpToFlashcards(item.discipline)}
                    className="text-xs text-[#92DEFF] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Target className="w-3.5 h-3.5 text-[#0086FF]" />
                    Flashcards
                  </button>
                  <span className="text-white/20">•</span>
                  <button
                    type="button"
                    onClick={() => onStartSprintForDiscipline(item.discipline)}
                    className="text-xs text-[#92DEFF] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-300" />
                    Sprint 15m
                  </button>
                </div>

                <Link href={questoesUrl}>
                  <PillButton variant="outline" size="sm">
                    <span>Treinar Questões</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </PillButton>
                </Link>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#09182D]/70 border border-white/[0.08] p-4 flex items-center gap-3 text-xs text-[#94A3B8]">
        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
        <span>
          Cada disciplina acima conecta-se diretamente ao <strong>Material de Apoio Universal</strong> (resumos, mapas mentais, leis grifadas e apostilas PDF) e ao explorador de questões.
        </span>
      </div>
    </div>
  );
}
