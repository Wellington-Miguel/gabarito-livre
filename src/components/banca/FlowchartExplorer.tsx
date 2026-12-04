"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  GitBranch,
  Library,
  RotateCcw,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { SegmentedPill } from "@/components/ui/SegmentedPill";
import { cn, getMaterialHref } from "@/lib/utils";
import type { BancaFlowchart } from "@/types/banca";

interface FlowchartExplorerProps {
  flowcharts: BancaFlowchart[];
  completedIds: string[];
  onToggleCompleted: (flowchartId: string) => Promise<unknown>;
}

const TONE_STYLES = {
  emerald: "bg-[#10B981]/12 border-[#10B981]/50 text-[#10B981]",
  rose: "bg-rose-500/12 border-rose-400/50 text-rose-300",
  amber: "bg-amber-500/12 border-amber-400/50 text-amber-300",
  blue: "bg-[#0086FF]/14 border-[#0086FF]/50 text-[#92DEFF]",
};

export function FlowchartExplorer({
  flowcharts,
  completedIds,
  onToggleCompleted,
}: FlowchartExplorerProps) {
  const [selectedId, setSelectedId] = useState(flowcharts[0]?.id ?? "");
  const [viewMode, setViewMode] = useState<"interactive" | "map">("interactive");
  const [history, setHistory] = useState<string[]>(["start"]);

  const activeFlow =
    flowcharts.find((f) => f.id === selectedId) ?? flowcharts[0];

  if (!activeFlow) return null;

  const currentNodeId = history[history.length - 1] ?? activeFlow.rootNodeId;
  const currentNode =
    activeFlow.nodes[currentNodeId] ?? activeFlow.nodes[activeFlow.rootNodeId];
  const isCompleted = completedIds.includes(activeFlow.id);

  const handleSelectFlow = (id: string) => {
    const next = flowcharts.find((f) => f.id === id);
    setSelectedId(id);
    setHistory([next?.rootNodeId ?? "start"]);
  };

  const handleChooseOption = (nextNodeId: string) => {
    setHistory((prev) => [...prev, nextNodeId]);
  };

  const handleBackStep = () => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  };

  const handleRestart = () => {
    setHistory([activeFlow.rootNodeId]);
  };

  const allNodesList = Object.values(activeFlow.nodes);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Lista Lateral de Árvores de Decisão */}
      <div className="lg:col-span-4 space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] px-1">
          Árvores de Decisão Táticas ({flowcharts.length})
        </div>
        {flowcharts.map((flow) => {
          const active = flow.id === activeFlow.id;
          const done = completedIds.includes(flow.id);
          return (
            <button
              key={flow.id}
              type="button"
              onClick={() => handleSelectFlow(flow.id)}
              className={cn(
                "w-full text-left rounded-2xl p-4 border transition-all cursor-pointer",
                active
                  ? "bg-[#0F1B31] border-[#0086FF] shadow-[0_8px_28px_rgba(0,134,255,0.16)]"
                  : "bg-[#09182D]/80 border-white/[0.08] hover:border-white/[0.18]"
              )}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[#92DEFF]">
                  {flow.discipline}
                </span>
                {done ? (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#10B981] font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Dominado
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#94A3B8]">
                    <Clock className="w-3 h-3" />
                    {flow.estimatedMinutes} min
                  </span>
                )}
              </div>
              <h4 className="text-sm font-semibold text-white leading-snug">
                {flow.title}
              </h4>
            </button>
          );
        })}
      </div>

      {/* Área Principal do Fluxograma */}
      <div className="lg:col-span-8 space-y-4">
        <GlassCard variant="elevated" className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#92DEFF] mb-1">
                <GitBranch className="w-3.5 h-3.5 text-[#0086FF]" />
                <span>{activeFlow.discipline}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">
                {activeFlow.title}
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1">
                {activeFlow.subtitle}
              </p>
            </div>

            <div className="shrink-0">
              <SegmentedPill
                options={[
                  { value: "interactive", label: "Passo a Passo" },
                  { value: "map", label: "Mapa Completo" },
                ]}
                value={viewMode}
                onChange={setViewMode}
              />
            </div>
          </div>

          {viewMode === "interactive" ? (
            <div className="pt-6 space-y-6">
              {/* Trilha de Passos Percorridos */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                  <span>Etapa {history.length}</span>
                  {history.length > 1 && (
                    <>
                      <span>•</span>
                      <button
                        type="button"
                        onClick={handleBackStep}
                        className="inline-flex items-center gap-1 text-[#92DEFF] hover:underline cursor-pointer"
                      >
                        <ArrowLeft className="w-3 h-3" />
                        Voltar passo anterior
                      </button>
                    </>
                  )}
                </div>

                {history.length > 1 && (
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1 text-xs text-[#94A3B8] hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reiniciar árvore
                  </button>
                )}
              </div>

              {currentNode.type === "question" ? (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-[#09182D] border border-white/[0.1] p-5">
                    <h4 className="text-base sm:text-lg font-semibold text-white leading-snug">
                      {currentNode.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#94A3B8] mt-2 leading-relaxed">
                      {currentNode.description}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <span className="text-xs text-[#94A3B8] block px-1">
                      Selecione o cenário descrito no enunciado da prova:
                    </span>
                    {currentNode.options?.map((opt) => (
                      <button
                        key={opt.nextNodeId + opt.label}
                        type="button"
                        onClick={() => handleChooseOption(opt.nextNodeId)}
                        className="w-full flex items-center justify-between gap-3 rounded-2xl bg-[#09182D]/90 hover:bg-[#0086FF]/14 border border-white/[0.1] hover:border-[#0086FF]/60 p-4 text-left transition-all cursor-pointer group"
                      >
                        <span className="text-sm text-white/95 font-medium leading-relaxed">
                          {opt.label}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          {opt.badge && (
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.07] text-[#92DEFF]">
                              {opt.badge}
                            </span>
                          )}
                          <ChevronRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#0086FF] group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div
                    className={cn(
                      "rounded-2xl border p-5 sm:p-6 space-y-3",
                      TONE_STYLES[currentNode.tone ?? "blue"]
                    )}
                  >
                    {currentNode.verdictTitle && (
                      <span className="inline-block px-3 py-1 rounded-full bg-black/30 text-xs font-bold tracking-wider uppercase">
                        {currentNode.verdictTitle}
                      </span>
                    )}
                    <h4 className="text-lg sm:text-xl font-bold text-white">
                      {currentNode.title}
                    </h4>
                    <p className="text-sm text-white/90 leading-relaxed whitespace-pre-line">
                      {currentNode.description}
                    </p>
                  </div>

                  {currentNode.fgvTrapNote && (
                    <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-200 leading-relaxed">
                      <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-amber-300">
                          Cuidado em Prova:{" "}
                        </strong>
                        {currentNode.fgvTrapNote}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <PillButton
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleRestart}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Testar Outro Caminho
                      </PillButton>

                      <PillButton
                        type="button"
                        variant={isCompleted ? "ghost" : "outline"}
                        size="sm"
                        onClick={() => void onToggleCompleted(activeFlow.id)}
                      >
                        <CheckCircle2
                          className={cn(
                            "w-4 h-4",
                            isCompleted ? "text-[#10B981]" : "text-[#94A3B8]"
                          )}
                        />
                        {isCompleted
                          ? "Fluxograma Dominado"
                          : "Marcar como Dominado"}
                      </PillButton>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link href={getMaterialHref(activeFlow.discipline)}>
                        <PillButton variant="outline" size="md">
                          <Library className="w-4 h-4 text-[#10B981]" />
                          <span>Material & Mapa</span>
                        </PillButton>
                      </Link>

                      <Link
                        href={`/questoes?discipline=${encodeURIComponent(
                          activeFlow.discipline
                        )}${
                          currentNode.practiceKeyword
                            ? `&q=${encodeURIComponent(currentNode.practiceKeyword)}`
                            : ""
                        }`}
                      >
                        <PillButton variant="primary" size="md">
                          <span>Resolver Questões deste Ramo</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </PillButton>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Modo Mapa Completo de Revisão Rápida */
            <div className="pt-6 space-y-3">
              {allNodesList.map((node) => (
                <div
                  key={node.id}
                  className={cn(
                    "rounded-2xl p-4 border",
                    node.type === "result"
                      ? TONE_STYLES[node.tone ?? "blue"]
                      : "bg-[#09182D] border-white/[0.08]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                      {node.type === "question"
                        ? "Nó de Pergunta"
                        : `Conclusão • ${node.verdictTitle ?? "Diagnóstico"}`}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    {node.title}
                  </p>
                  <p className="text-xs text-white/80 mt-1 leading-relaxed whitespace-pre-line">
                    {node.description}
                  </p>
                  {node.options && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {node.options.map((o) => (
                        <span
                          key={o.nextNodeId + o.label}
                          className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.06] text-[#92DEFF]"
                        >
                          → {o.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
