"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Brain,
  CheckCircle2,
  Eye,
  Layers,
  Library,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { SegmentedPill } from "@/components/ui/SegmentedPill";
import { FGV_POLICE_DISCIPLINES } from "@/content/bancas/catalog";
import {
  computeNextSrsReview,
  isCardDue,
} from "@/lib/repositories/banca-study-repository";
import { cn, getMaterialHref } from "@/lib/utils";
import type {
  BancaDisciplinePriority,
  BancaFlashcard,
  FlashcardKind,
  SrsCardProgress,
  SrsRating,
} from "@/types/banca";

interface FlashcardsArenaProps {
  bancaShortName?: string;
  availableDisciplines?: BancaDisciplinePriority[];
  officialCards: BancaFlashcard[];
  customCards: BancaFlashcard[];
  srsMap: Record<string, SrsCardProgress>;
  selectedDiscipline: string;
  onSelectDiscipline: (disc: string) => void;
  onReview: (cardId: string, rating: SrsRating) => Promise<unknown>;
  onAddCustomCard: (
    input: Omit<BancaFlashcard, "id" | "banca" | "kind" | "createdAt">
  ) => Promise<unknown>;
  onDeleteCustomCard: (cardId: string) => Promise<unknown>;
}

const KIND_LABELS: Record<FlashcardKind, { label: string; color: string }> = {
  pegadinha_fgv: {
    label: "Pegadinha da Banca",
    color: "bg-amber-500/15 text-amber-300 border-amber-400/30",
  },
  par_confuso: {
    label: "Par Confuso",
    color: "bg-[#0086FF]/15 text-[#92DEFF] border-[#0086FF]/35",
  },
  caso_concreto: {
    label: "Caso Concreto",
    color: "bg-purple-500/15 text-purple-300 border-purple-400/30",
  },
  letra_lei_juris: {
    label: "Lei + Jurisprudência",
    color: "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/30",
  },
  erro_pessoal: {
    label: "Meu Caderno de Erros",
    color: "bg-rose-500/15 text-rose-300 border-rose-400/30",
  },
};

function formatIntervalLabel(days: number): string {
  if (days <= 0) return "10 min";
  if (days === 1) return "1 dia";
  return `${days} dias`;
}

export function FlashcardsArena({
  bancaShortName = "Banca",
  availableDisciplines,
  officialCards,
  customCards,
  srsMap,
  selectedDiscipline,
  onSelectDiscipline,
  onReview,
  onAddCustomCard,
  onDeleteCustomCard,
}: FlashcardsArenaProps) {
  const discList = availableDisciplines ?? FGV_POLICE_DISCIPLINES;
  const [queueMode, setQueueMode] = useState<"due" | "all" | "custom">("due");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  const [newDisc, setNewDisc] = useState(
    selectedDiscipline || discList[0]?.discipline || "Língua Portuguesa"
  );
  const [newSubtopic, setNewSubtopic] = useState("");
  const [newFront, setNewFront] = useState("");
  const [newBack, setNewBack] = useState("");
  const [newAlert, setNewAlert] = useState("");
  const [newKeyword, setNewKeyword] = useState("");

  const allMergedCards = useMemo(
    () => [...customCards, ...officialCards],
    [customCards, officialCards]
  );

  const filteredCards = useMemo(() => {
    return allMergedCards.filter((card) => {
      if (
        selectedDiscipline &&
        card.discipline !== selectedDiscipline
      ) {
        return false;
      }
      if (queueMode === "custom") {
        return card.kind === "erro_pessoal";
      }
      if (queueMode === "due") {
        return isCardDue(srsMap[card.id]);
      }
      return true;
    });
  }, [allMergedCards, queueMode, selectedDiscipline, srsMap]);

  const dueTotalCount = useMemo(() => {
    return allMergedCards.filter((c) => {
      if (selectedDiscipline && c.discipline !== selectedDiscipline) return false;
      return isCardDue(srsMap[c.id]);
    }).length;
  }, [allMergedCards, selectedDiscipline, srsMap]);

  const safeIndex =
    filteredCards.length === 0
      ? 0
      : Math.min(currentIndex, filteredCards.length - 1);
  const activeCard = filteredCards[safeIndex] ?? null;
  const activeProgress = activeCard ? srsMap[activeCard.id] : undefined;

  const nextIntervals = useMemo(() => {
    if (!activeCard) return null;
    return {
      again: formatIntervalLabel(
        computeNextSrsReview(activeCard.id, activeProgress, "again").intervalDays
      ),
      hard: formatIntervalLabel(
        computeNextSrsReview(activeCard.id, activeProgress, "hard").intervalDays
      ),
      good: formatIntervalLabel(
        computeNextSrsReview(activeCard.id, activeProgress, "good").intervalDays
      ),
      easy: formatIntervalLabel(
        computeNextSrsReview(activeCard.id, activeProgress, "easy").intervalDays
      ),
    };
  }, [activeCard, activeProgress]);

  const handleRate = async (rating: SrsRating) => {
    if (!activeCard) return;
    setFlipped(false);
    await onReview(activeCard.id, rating);
    if (queueMode !== "due") {
      setCurrentIndex((i) => (i + 1) % Math.max(1, filteredCards.length));
    } else {
      setCurrentIndex(0);
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    await onAddCustomCard({
      discipline: newDisc,
      subtopic: newSubtopic.trim() || "Anotação Policial",
      careerTags: ["policial"],
      front: newFront.trim(),
      back: newBack.trim(),
      fgvAlert: newAlert.trim() || undefined,
      practiceKeyword: newKeyword.trim() || undefined,
    });
    setNewSubtopic("");
    setNewFront("");
    setNewBack("");
    setNewAlert("");
    setNewKeyword("");
    setCreateOpen(false);
    setQueueMode("custom");
    setCurrentIndex(0);
    setFlipped(false);
  };

  const practiceHref = useMemo(() => {
    if (!activeCard) return "/questoes";
    const params = new URLSearchParams();
    params.set("discipline", activeCard.discipline);
    if (activeCard.practiceKeyword) {
      params.set("q", activeCard.practiceKeyword);
    }
    return `/questoes?${params.toString()}`;
  }, [activeCard]);

  return (
    <div className="space-y-6">
      {/* Barra de Filtros e Criação Rápida */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <SegmentedPill
            options={[
              { value: "due", label: `Para Hoje (${dueTotalCount})` },
              { value: "all", label: `Todos (${allMergedCards.length})` },
              { value: "custom", label: `Meus Erros (${customCards.length})` },
            ]}
            value={queueMode}
            onChange={(v) => {
              setQueueMode(v);
              setCurrentIndex(0);
              setFlipped(false);
            }}
          />

          <select
            value={selectedDiscipline}
            onChange={(e) => {
              onSelectDiscipline(e.target.value);
              setCurrentIndex(0);
              setFlipped(false);
            }}
            className="rounded-full bg-[#09182D] border border-white/[0.12] px-4 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#0086FF]"
          >
            <option value="">Todas as Disciplinas do Recorte ({discList.length})</option>
            {discList.map((d) => (
              <option key={d.discipline} value={d.discipline}>
                {d.shortLabel} (~{d.weightPercent}% peso)
              </option>
            ))}
          </select>
        </div>

        <PillButton
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setCreateOpen(true)}
        >
          <Plus className="w-4 h-4 text-[#0086FF]" />
          Criar Flashcard Pessoal
        </PillButton>
      </div>

      {/* Área Central do Flashcard */}
      {!activeCard ? (
        <GlassCard variant="elevated" className="p-8 sm:p-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-7 h-7 text-[#10B981]" />
          </div>
          <h3 className="text-xl font-semibold text-white">
            {queueMode === "custom"
              ? "Seu Caderno de Erros ainda está vazio"
              : "Meta de revisão batida neste filtro!"}
          </h3>
          <p className="text-sm text-[#94A3B8] max-w-md mx-auto mt-2 leading-relaxed">
            {queueMode === "custom"
              ? "Crie seus próprios cartões aqui ou clique em '+ Virar Flashcard' sempre que errar uma questão em /questoes."
              : "Todos os cartões vencidos foram agendados pelo algoritmo de repetição espaçada. Você pode revisar o baralho completo ou ir direto para as questões reais."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {queueMode === "due" && (
              <PillButton
                type="button"
                variant="primary"
                size="md"
                onClick={() => {
                  setQueueMode("all");
                  setCurrentIndex(0);
                }}
              >
                <Layers className="w-4 h-4" />
                Estudar Baralho Completo
              </PillButton>
            )}
            {queueMode === "custom" && (
              <PillButton
                type="button"
                variant="primary"
                size="md"
                onClick={() => setCreateOpen(true)}
              >
                <Plus className="w-4 h-4" />
                Criar Primeiro Cartão
              </PillButton>
            )}
            <Link
              href={
                selectedDiscipline
                  ? `/questoes?discipline=${encodeURIComponent(selectedDiscipline)}`
                  : "/questoes"
              }
            >
              <PillButton variant="outline" size="md">
                Praticar Questões Reais
                <ArrowUpRight className="w-4 h-4" />
              </PillButton>
            </Link>
          </div>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <GlassCard
              variant="elevated"
              className="p-6 sm:p-8 min-h-[340px] flex flex-col justify-between relative overflow-hidden"
            >
              {/* Topo do Cartão */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium border",
                      KIND_LABELS[activeCard.kind].color
                    )}
                  >
                    {KIND_LABELS[activeCard.kind].label}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/[0.06] text-xs text-white font-medium">
                    {activeCard.discipline}
                  </span>
                  <span className="text-xs text-[#94A3B8]">
                    • {activeCard.subtopic}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#94A3B8] tabular-nums">
                    Cartão {safeIndex + 1} de {filteredCards.length}
                  </span>
                  {activeCard.kind === "erro_pessoal" && (
                    <button
                      type="button"
                      onClick={() => void onDeleteCustomCard(activeCard.id)}
                      title="Excluir cartão pessoal"
                      className="w-7 h-7 rounded-full bg-rose-500/10 hover:bg-rose-500/20 border border-rose-400/25 flex items-center justify-center text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Corpo (Frente vs. Verso) */}
              <div className="py-7 space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-[#92DEFF] mb-2">
                    <Brain className="w-3.5 h-3.5 text-[#0086FF]" />
                    {flipped
                      ? `Diagnóstico & Regra (${bancaShortName})`
                      : `Desafio Tático • ${bancaShortName}`}
                  </span>

                  {!flipped ? (
                    <p className="text-base sm:text-xl font-medium text-white leading-relaxed">
                      {activeCard.front}
                    </p>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-xs text-[#94A3B8] border-l-2 border-white/15 pl-3">
                        {activeCard.front}
                      </p>
                      <div className="rounded-2xl bg-[#09182D] border border-[#0086FF]/30 p-4 sm:p-5 text-sm sm:text-[15px] text-white/95 leading-relaxed whitespace-pre-line">
                        {activeCard.back}
                      </div>

                      {activeCard.fgvAlert && (
                        <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-amber-200 leading-relaxed">
                          <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-amber-300">
                              Alerta de Pegadinha ({bancaShortName}):{" "}
                            </strong>
                            {activeCard.fgvAlert}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Rodapé Interativo: Virar ou Avaliar SRS */}
              <div className="pt-4 border-t border-white/[0.08]">
                {!flipped ? (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={filteredCards.length <= 1}
                        onClick={() =>
                          setCurrentIndex((i) =>
                            i === 0 ? filteredCards.length - 1 : i - 1
                          )
                        }
                        className="px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-xs text-[#94A3B8] hover:text-white disabled:opacity-40 cursor-pointer"
                      >
                        Anterior
                      </button>
                      <button
                        type="button"
                        disabled={filteredCards.length <= 1}
                        onClick={() =>
                          setCurrentIndex((i) => (i + 1) % filteredCards.length)
                        }
                        className="px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-xs text-[#94A3B8] hover:text-white disabled:opacity-40 cursor-pointer"
                      >
                        Pular
                      </button>
                    </div>

                    <PillButton
                      type="button"
                      variant="primary"
                      size="lg"
                      onClick={() => setFlipped(true)}
                    >
                      <Eye className="w-4 h-4" />
                      Revelar Resposta ({bancaShortName})
                    </PillButton>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                      <span>Como foi sua lembrança? (Agenda próxima revisão):</span>
                      <button
                        type="button"
                        onClick={() => setFlipped(false)}
                        className="inline-flex items-center gap-1 text-[#92DEFF] hover:underline cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Voltar à pergunta
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <button
                        type="button"
                        onClick={() => void handleRate("again")}
                        className="rounded-2xl bg-rose-500/12 hover:bg-rose-500/22 border border-rose-400/35 p-3 text-left transition-colors cursor-pointer"
                      >
                        <span className="block text-xs font-semibold text-rose-300">
                          Errei
                        </span>
                        <span className="text-[11px] text-[#94A3B8]">
                          Rever em {nextIntervals?.again}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleRate("hard")}
                        className="rounded-2xl bg-amber-500/12 hover:bg-amber-500/22 border border-amber-400/35 p-3 text-left transition-colors cursor-pointer"
                      >
                        <span className="block text-xs font-semibold text-amber-300">
                          Difícil
                        </span>
                        <span className="text-[11px] text-[#94A3B8]">
                          Em {nextIntervals?.hard}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleRate("good")}
                        className="rounded-2xl bg-[#0086FF]/15 hover:bg-[#0086FF]/25 border border-[#0086FF]/45 p-3 text-left transition-colors cursor-pointer"
                      >
                        <span className="block text-xs font-semibold text-[#92DEFF]">
                          Bom
                        </span>
                        <span className="text-[11px] text-[#94A3B8]">
                          Em {nextIntervals?.good}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleRate("easy")}
                        className="rounded-2xl bg-[#10B981]/15 hover:bg-[#10B981]/25 border border-[#10B981]/45 p-3 text-left transition-colors cursor-pointer"
                      >
                        <span className="block text-xs font-semibold text-[#10B981]">
                          Fácil
                        </span>
                        <span className="text-[11px] text-[#94A3B8]">
                          Em {nextIntervals?.easy}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Lateral: Ponte Direta p/ Questões Reais + Estatísticas SRS */}
          <div className="lg:col-span-4 space-y-4">
            <GlassCard variant="glass" className="p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#0086FF]" />
                <h4 className="text-sm font-semibold text-white">
                  Validar na Prática (58k Questões)
                </h4>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Acabou de revisar{" "}
                <strong className="text-white">{activeCard.subtopic}</strong>?
                Dispare uma bateria real da FGV pré-filtrada exatamente neste
                assunto para fixar na memória de longo prazo.
              </p>
              <Link href={practiceHref} className="block">
                <PillButton variant="primary" size="md" className="w-full">
                  <span>Treinar Questões deste Tema</span>
                  <ArrowUpRight className="w-4 h-4" />
                </PillButton>
              </Link>
              <Link
                href={getMaterialHref(activeCard.discipline)}
                className="block pt-1"
              >
                <PillButton variant="outline" size="md" className="w-full">
                  <Library className="w-4 h-4 text-[#10B981]" />
                  <span>Material, Mapa & Lei Grifada</span>
                </PillButton>
              </Link>
            </GlassCard>

            <GlassCard variant="glass" className="p-5 space-y-2.5 text-xs">
              <span className="font-semibold text-white block mb-1">
                Status deste Cartão no seu SRS
              </span>
              <div className="flex justify-between text-[#94A3B8]">
                <span>Repetições concluídas</span>
                <span className="text-white font-medium">
                  {activeProgress?.repetitions ?? 0}x
                </span>
              </div>
              <div className="flex justify-between text-[#94A3B8]">
                <span>Intervalo atual</span>
                <span className="text-white font-medium">
                  {activeProgress
                    ? formatIntervalLabel(activeProgress.intervalDays)
                    : "Novo cartão"}
                </span>
              </div>
              <div className="flex justify-between text-[#94A3B8]">
                <span>Quedas (Errei)</span>
                <span className="text-white font-medium">
                  {activeProgress?.lapses ?? 0}
                </span>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* Modal de Criação de Flashcard Pessoal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020202]/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-3xl bg-[#0F1B31] border border-white/[0.14] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">
                Novo Flashcard Pessoal ({bancaShortName})
              </h3>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={(e) => void handleCreateSubmit(e)} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#94A3B8] mb-1">
                    Disciplina
                  </label>
                  <select
                    value={newDisc}
                    onChange={(e) => setNewDisc(e.target.value)}
                    className="w-full rounded-2xl bg-[#09182D] border border-white/[0.12] px-3 py-2.5 text-xs text-white"
                  >
                    {discList.map((d) => (
                      <option key={d.discipline} value={d.discipline}>
                        {d.discipline}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#94A3B8] mb-1">
                    Subtema (ex: Prisão Preventiva)
                  </label>
                  <input
                    type="text"
                    value={newSubtopic}
                    onChange={(e) => setNewSubtopic(e.target.value)}
                    placeholder="Ex: Cadeia de Custódia"
                    className="w-full rounded-2xl bg-[#09182D] border border-white/[0.12] px-3 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#94A3B8] mb-1">
                  Frente (Pergunta ou Caso Concreto que você errou)
                </label>
                <textarea
                  required
                  rows={3}
                  value={newFront}
                  onChange={(e) => setNewFront(e.target.value)}
                  placeholder="Digite a dúvida ou armadilha da FGV..."
                  className="w-full rounded-2xl bg-[#09182D] border border-white/[0.12] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#94A3B8] mb-1">
                  Verso (Regra / Jurisprudência / Resposta)
                </label>
                <textarea
                  required
                  rows={3}
                  value={newBack}
                  onChange={(e) => setNewBack(e.target.value)}
                  placeholder="Explique o gabarito direto ao ponto..."
                  className="w-full rounded-2xl bg-[#09182D] border border-white/[0.12] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#94A3B8] mb-1">
                    Alerta de Pegadinha (opcional)
                  </label>
                  <input
                    type="text"
                    value={newAlert}
                    onChange={(e) => setNewAlert(e.target.value)}
                    placeholder="Ex: Exige reincidência específica"
                    className="w-full rounded-2xl bg-[#09182D] border border-white/[0.12] px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#94A3B8] mb-1">
                    Palavra-chave p/ Questões (opcional)
                  </label>
                  <input
                    type="text"
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value)}
                    placeholder="Ex: cadeia de custódia"
                    className="w-full rounded-2xl bg-[#09182D] border border-white/[0.12] px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <PillButton
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setCreateOpen(false)}
                >
                  Cancelar
                </PillButton>
                <PillButton type="submit" variant="primary" size="sm">
                  Salvar no Baralho
                </PillButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
