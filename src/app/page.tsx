"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  BarChart3,
  Settings2,
  Sparkles,
  ChevronRight,
  Library,
  Target,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { SegmentedPill } from "@/components/ui/SegmentedPill";
import { PerformanceAreaChart } from "@/components/charts/PerformanceAreaChart";
import {
  CANONICAL_DISCIPLINES,
  LEVELS,
  PLATFORM_STATS,
  UFS,
  YEARS,
} from "@/lib/constants";
import { formatNumber, formatRelativeDate } from "@/lib/utils";
import { useStudy } from "@/providers/study-provider";

export default function HomePage() {
  const router = useRouter();
  const { answersList, user } = useStudy();

  const [quickMode, setQuickMode] = useState<"questoes" | "provas">("questoes");
  const [quickDiscipline, setQuickDiscipline] = useState("Língua Portuguesa");
  const [quickYear, setQuickYear] = useState("2025");
  const [quickLevel, setQuickLevel] = useState("Superior");
  const [quickUf, setQuickUf] = useState("");

  const correctCount = answersList.filter((a) => a.is_correct).length;
  const accuracy =
    answersList.length > 0
      ? Math.round((correctCount / answersList.length) * 100)
      : 0;

  const handleQuickLaunch = () => {
    const params = new URLSearchParams();
    if (quickMode === "questoes") {
      if (quickDiscipline) params.set("discipline", quickDiscipline);
      if (quickYear) params.set("year", quickYear);
      if (quickLevel) params.set("level", quickLevel);
      router.push(`/questoes?${params.toString()}`);
    } else {
      if (quickYear) params.set("year", quickYear);
      if (quickLevel) params.set("level", quickLevel);
      if (quickUf) params.set("uf", quickUf);
      router.push(`/provas?${params.toString()}`);
    }
  };

  return (
    <div className="w-full overflow-hidden">
      {/* =================================================================== */}
      {/* SEÇÃO HERO ESPACIAL (#020202 -> #011025 + Glow Radial Estilo Noma) */}
      {/* =================================================================== */}
      <section className="relative bg-[#020202] hero-horizon-glow pt-10 pb-20 sm:pt-14 sm:pb-24 border-b border-white/[0.08]">
        {/* Textura sutil estelar no topo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(1px 1px at 18% 22%, rgba(255,255,255,0.8) 50%, transparent 100%), radial-gradient(1px 1px at 76% 16%, rgba(146,222,255,0.9) 50%, transparent 100%), radial-gradient(1.5px 1.5px at 52% 10%, rgba(255,255,255,0.7) 50%, transparent 100%), radial-gradient(1px 1px at 86% 42%, rgba(255,255,255,0.6) 50%, transparent 100%), radial-gradient(1px 1px at 12% 58%, rgba(146,222,255,0.7) 50%, transparent 100%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Topo Centralizado (01_layout_noma.jpg) */}
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-[#0086FF]/40 text-xs text-white/90 mb-6 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#0086FF]" />
              <span>Plataforma Open Source • Zero Fricção</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold tracking-[-0.03em] leading-[1.08] text-white">
              Sua Aprovação Avança{" "}
              <span className="block mt-1">
                Onde Você{" "}
                <span className="text-ice-gradient">Decidir Estudar.</span>
              </span>
            </h1>

            <p className="mt-5 text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed font-normal">
              Explore gratuitamente{" "}
              <strong className="text-white font-medium">
                {formatNumber(PLATFORM_STATS.uniqueQuestions)} questões únicas
              </strong>{" "}
              e{" "}
              <strong className="text-white font-medium">
                {formatNumber(PLATFORM_STATS.totalExams)} cadernos reais da FGV
              </strong>{" "}
              com gabarito 100% auditado. Comece sem login e sincronize na nuvem
              quando quiser.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href="/materiais">
                <PillButton variant="primary" size="lg">
                  <Library className="w-4 h-4" />
                  Material de Apoio
                </PillButton>
              </Link>
              <Link href="/bancas">
                <PillButton variant="outline" size="lg">
                  <Target className="w-4 h-4 text-[#0086FF]" />
                  Banca em Foco
                </PillButton>
              </Link>
              <Link href="/questoes">
                <PillButton variant="outline" size="lg">
                  Explorar Questões
                </PillButton>
              </Link>
              <Link href="/provas">
                <PillButton variant="outline" size="lg">
                  Simular Prova Real
                </PillButton>
              </Link>
            </div>
          </div>

          {/* Grid Assimétrico de Cards de Vidro Flutuantes (Estilo Noma) */}
          <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Coluna Esquerda: "Acervo & Saldo" + "Atividade Recente" */}
            <div className="lg:col-span-4 space-y-5">
              <GlassCard variant="glass" className="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-white">
                    Base Oficial Consolidada
                  </span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#0086FF]/15 text-[#92DEFF] border border-[#0086FF]/30">
                    FGV • 2012–2026
                  </span>
                </div>
                <div className="divide-y divide-white/[0.08] text-sm">
                  <div className="py-2.5 flex items-center justify-between">
                    <span className="text-[#94A3B8]">Questões Únicas</span>
                    <span className="font-semibold text-white tabular-nums">
                      {formatNumber(PLATFORM_STATS.uniqueQuestions)}
                    </span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between">
                    <span className="text-[#94A3B8]">Provas Reais</span>
                    <span className="font-semibold text-white tabular-nums">
                      {formatNumber(PLATFORM_STATS.totalExams)}
                    </span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between">
                    <span className="text-[#94A3B8]">Disciplinas Canônicas</span>
                    <span className="font-semibold text-white tabular-nums">
                      {PLATFORM_STATS.totalDisciplines}
                    </span>
                  </div>
                  <div className="pt-2.5 flex items-center justify-between">
                    <span className="text-[#94A3B8]">Seu Ritmo Atual</span>
                    <span className="font-semibold text-[#92DEFF] tabular-nums">
                      {answersList.length} resolvidas ({accuracy}%)
                    </span>
                  </div>
                </div>
              </GlassCard>

              <GlassCard variant="glass" className="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-sm font-medium text-white">
                    Atividade Recente
                  </span>
                  <Link
                    href="/desempenho"
                    className="text-xs text-[#0086FF] hover:text-[#92DEFF]"
                  >
                    Ver tudo
                  </Link>
                </div>

                {answersList.length === 0 ? (
                  <div className="rounded-2xl bg-hatch p-4 border border-white/[0.08] text-xs text-[#94A3B8] leading-relaxed">
                    Nenhuma questão respondida ainda. Suas respostas ficam salvas
                    automaticamente{" "}
                    <strong className="text-white">
                      {user ? "na nuvem" : "neste dispositivo"}
                    </strong>
                    .
                  </div>
                ) : (
                  <div className="space-y-3">
                    {answersList.slice(0, 2).map((item) => (
                      <div
                        key={item.question_hash}
                        className="flex items-center justify-between gap-3 py-1"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center shrink-0">
                            <CheckCircle2
                              className={
                                item.is_correct
                                  ? "w-4 h-4 text-[#10B981]"
                                  : "w-4 h-4 text-[#EF4444]"
                              }
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-white truncate">
                              {item.discipline ?? `Questão #${item.question_hash.slice(0, 6)}`}
                            </p>
                            <p className="text-[11px] text-[#94A3B8]">
                              {formatRelativeDate(item.answered_at)}
                            </p>
                          </div>
                        </div>
                        <span
                          className={
                            item.is_correct
                              ? "text-xs font-semibold text-[#10B981]"
                              : "text-xs font-semibold text-[#EF4444]"
                          }
                        >
                          Alt. {item.selected_option}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </GlassCard>
            </div>

            {/* Centro Visual + Dock Circular de Vidro (Desktop >= 1024px) */}
            <div className="hidden lg:flex lg:col-span-3 flex-col items-end justify-center pr-2">
              <div className="flex flex-col gap-3">
                <Link href="/bancas" title="Banca em Foco">
                  <PillButton variant="circle" aria-label="Banca em Foco">
                    <Target className="w-4 h-4" />
                  </PillButton>
                </Link>
                <Link href="/questoes" title="Explorador de Questões">
                  <PillButton variant="circle" aria-label="Explorador de Questões">
                    <BookOpen className="w-4 h-4" />
                  </PillButton>
                </Link>
                <Link href="/provas" title="Catálogo de Simulados">
                  <PillButton variant="circle" aria-label="Catálogo de Simulados">
                    <FileCheck2 className="w-4 h-4" />
                  </PillButton>
                </Link>
                <Link href="/desempenho" title="Análise de Desempenho">
                  <PillButton variant="circle" aria-label="Análise de Desempenho">
                    <BarChart3 className="w-4 h-4" />
                  </PillButton>
                </Link>
                <Link href="/login" title="Sincronização em Nuvem">
                  <PillButton variant="circle" aria-label="Sincronização em Nuvem">
                    <Settings2 className="w-4 h-4" />
                  </PillButton>
                </Link>
              </div>
            </div>

            {/* Coluna Direita: Launcher Interativo (Inspirado no widget Send/Receive Noma) */}
            <div className="lg:col-span-5">
              <GlassCard variant="glass" className="p-5 sm:p-6">
                <SegmentedPill
                  fullWidth
                  options={[
                    { value: "questoes", label: "Questões" },
                    { value: "provas", label: "Simulados" },
                  ]}
                  value={quickMode}
                  onChange={setQuickMode}
                  className="mb-5"
                />

                {quickMode === "questoes" ? (
                  <div className="space-y-3.5">
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-1.5">
                        Disciplina Canônica (61 opções)
                      </label>
                      <select
                        value={quickDiscipline}
                        onChange={(e) => setQuickDiscipline(e.target.value)}
                        className="w-full rounded-full bg-[#09182D] border border-white/[0.11] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0086FF]"
                      >
                        <option value="">Todas as disciplinas</option>
                        {CANONICAL_DISCIPLINES.map((d) => (
                          <option key={d.name} value={d.name}>
                            {d.name} ({formatNumber(d.count)})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-[#94A3B8] mb-1.5">
                          Ano da Prova
                        </label>
                        <select
                          value={quickYear}
                          onChange={(e) => setQuickYear(e.target.value)}
                          className="w-full rounded-full bg-[#09182D] border border-white/[0.11] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0086FF]"
                        >
                          <option value="">Todos</option>
                          {YEARS.map((y) => (
                            <option key={y} value={String(y)}>
                              {y}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-[#94A3B8] mb-1.5">
                          Escolaridade
                        </label>
                        <select
                          value={quickLevel}
                          onChange={(e) => setQuickLevel(e.target.value)}
                          className="w-full rounded-full bg-[#09182D] border border-white/[0.11] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0086FF]"
                        >
                          <option value="">Todas</option>
                          {LEVELS.map((lv) => (
                            <option key={lv} value={lv}>
                              {lv}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-1.5">
                        Unidade Federativa (UF)
                      </label>
                      <select
                        value={quickUf}
                        onChange={(e) => setQuickUf(e.target.value)}
                        className="w-full rounded-full bg-[#09182D] border border-white/[0.11] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0086FF]"
                      >
                        <option value="">Nacional + Todos os Estados</option>
                        {UFS.map((u) => (
                          <option key={u.code} value={u.code}>
                            {u.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-[#94A3B8] mb-1.5">
                          Ano do Edital
                        </label>
                        <select
                          value={quickYear}
                          onChange={(e) => setQuickYear(e.target.value)}
                          className="w-full rounded-full bg-[#09182D] border border-white/[0.11] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0086FF]"
                        >
                          <option value="">Todos</option>
                          {YEARS.map((y) => (
                            <option key={y} value={String(y)}>
                              {y}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-[#94A3B8] mb-1.5">
                          Escolaridade
                        </label>
                        <select
                          value={quickLevel}
                          onChange={(e) => setQuickLevel(e.target.value)}
                          className="w-full rounded-full bg-[#09182D] border border-white/[0.11] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0086FF]"
                        >
                          <option value="">Todas</option>
                          {LEVELS.map((lv) => (
                            <option key={lv} value={lv}>
                              {lv}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                <p className="text-xs text-[#94A3B8] mt-4 mb-4">
                  Filtros combináveis instantâneos com textos-base e figuras em
                  200 DPI.
                </p>

                <PillButton
                  type="button"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={handleQuickLaunch}
                >
                  {quickMode === "questoes"
                    ? "Iniciar Bateria de Questões"
                    : "Abrir Catálogo de Simulados"}
                </PillButton>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SEÇÃO INFERIOR MARINHO (#011025 + Container Elevado #0F1B31)       */}
      {/* =================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-[-0.02em] text-white leading-tight">
              Foco Absoluto no Que
              <br />
              Define a Sua Nota.
            </h2>
          </div>
          <div className="flex flex-col sm:items-end gap-2">
            <Link href="/desempenho">
              <PillButton variant="outline" size="md">
                Painel de Desempenho
              </PillButton>
            </Link>
            <p className="text-xs text-[#94A3B8] max-w-xs sm:text-right">
              Métricas granulares por disciplina, módulo e evolução diária de
              acerto.
            </p>
          </div>
        </div>

        {/* Container Elevado (#0F1B31) estilo "Apple Inc. / A little clarity" */}
        <GlassCard variant="elevated" className="p-5 sm:p-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <PerformanceAreaChart answers={answersList} demoFallback />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <h3 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                Clareza real em cada sessão de estudo.
              </h3>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                Identifique seus pontos fortes entre as 61 disciplinas da FGV,
                simule cadernos completos com cronômetro oficial e acompanhe sua
                curva de retenção sem anúncios ou paywalls.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.11] p-4">
                  <Clock className="w-4 h-4 text-[#0086FF] mb-2" />
                  <p className="text-lg font-semibold text-white">1.499</p>
                  <p className="text-xs text-[#94A3B8]">
                    Cadernos reais com cronômetro
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.11] p-4">
                  <BookOpen className="w-4 h-4 text-[#0086FF] mb-2" />
                  <p className="text-lg font-semibold text-white">5.511</p>
                  <p className="text-xs text-[#94A3B8]">
                    Gráficos e figuras via CDN
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link href="/desempenho">
                  <PillButton variant="primary" size="lg">
                    <span>Ver análise detalhada</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </PillButton>
                </Link>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Atalhos Rápidos por Disciplinas Mais Cobradas */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-semibold text-white">
              Disciplinas em Destaque na FGV
            </h3>
            <Link
              href="/questoes"
              className="text-xs text-[#0086FF] hover:text-[#92DEFF] inline-flex items-center gap-1"
            >
              <span>Ver todas as 61 disciplinas</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CANONICAL_DISCIPLINES.slice(0, 8).map((disc) => (
              <Link
                key={disc.name}
                href={`/questoes?discipline=${encodeURIComponent(disc.name)}`}
                className="group"
              >
                <GlassCard
                  variant="frosted"
                  interactive
                  className="p-5 h-full flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.07] text-[#94A3B8] border border-white/[0.09]">
                      {disc.module}
                    </span>
                    <h4 className="text-[15px] font-semibold text-white mt-2.5 line-clamp-2 group-hover:text-[#92DEFF] transition-colors">
                      {disc.name}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.09]">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white text-[#0066CC] text-xs font-semibold shadow-sm">
                      {formatNumber(disc.count)} aparições
                    </span>
                    <span className="w-7 h-7 rounded-full bg-white/[0.07] group-hover:bg-[#0086FF] flex items-center justify-center text-[#0086FF] group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
