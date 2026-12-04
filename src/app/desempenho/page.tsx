"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Laptop,
  RefreshCw,
  XCircle,
} from "lucide-react";
import {
  PerformanceAreaChart,
  type ChartRange,
} from "@/components/charts/PerformanceAreaChart";
import { cn, formatNumber, formatRelativeDate } from "@/lib/utils";
import { useStudy } from "@/providers/study-provider";

const PERIOD_TABS: { value: ChartRange; label: string; fullLabel: string }[] = [
  { value: "7D", label: "7D", fullLabel: "Últimos 7 dias" },
  { value: "30D", label: "30D", fullLabel: "Últimos 30 dias" },
  { value: "Tudo", label: "Tudo", fullLabel: "Todo o histórico" },
];

function getDisciplineStatusMeta(accuracy: number) {
  if (accuracy >= 80) {
    return {
      label: "Excelente",
      barClass: "bg-success",
      pillClass: "bg-on-success-container text-on-success",
      textClass: "text-on-success",
    };
  }
  if (accuracy >= 70) {
    return {
      label: "Bom",
      barClass: "bg-light-primary",
      pillClass: "bg-light-surface-container text-light-primary",
      textClass: "text-light-primary",
    };
  }
  if (accuracy >= 60) {
    return {
      label: "Revisar",
      barClass: "bg-warning",
      pillClass: "bg-on-warning-container text-on-warning",
      textClass: "text-on-warning",
    };
  }
  return {
    label: "Prioridade",
    barClass: "bg-light-error",
    pillClass: "bg-light-error-container text-light-on-error-container",
    textClass: "text-light-on-error-container",
  };
}

export default function DesempenhoPage() {
  const { user, answersList, syncing, syncNow } = useStudy();
  const [period, setPeriod] = useState<ChartRange>("30D");

  const metrics = useMemo(() => {
    const now = Date.now();
    const cutoffMs: Record<ChartRange, number> = {
      "7D": 7 * 86400000,
      "30D": 30 * 86400000,
      "6M": 180 * 86400000,
      "1A": 365 * 86400000,
      Tudo: Number.MAX_SAFE_INTEGER,
    };

    const periodAnswers =
      period === "Tudo"
        ? answersList
        : answersList.filter(
            (a) => now - new Date(a.answered_at).getTime() <= cutoffMs[period]
          );

    const activeSource =
      periodAnswers.length > 0 || answersList.length === 0
        ? periodAnswers
        : answersList;

    const total = activeSource.length;
    const correct = activeSource.filter((a) => a.is_correct).length;
    const wrong = total - correct;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    // Sequência de dias consecutivos (Study Streak global)
    const uniqueDaysGlobal = new Set<string>();
    for (const a of answersList) {
      const d = new Date(a.answered_at);
      if (!Number.isNaN(d.getTime())) {
        uniqueDaysGlobal.add(
          `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
        );
      }
    }

    let streak = 0;
    const cursor = new Date();
    for (let i = 0; i < 365; i++) {
      const key = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
      if (uniqueDaysGlobal.has(key)) {
        streak += 1;
      } else if (i > 0) {
        break;
      }
      cursor.setDate(cursor.getDate() - 1);
    }

    const activeDaysInPeriod = new Set<string>();
    for (const a of activeSource) {
      const d = new Date(a.answered_at);
      if (!Number.isNaN(d.getTime())) {
        activeDaysInPeriod.add(
          `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
        );
      }
    }

    // Desempenho agrupado por disciplina
    const byDiscMap = new Map<
      string,
      { discipline: string; total: number; correct: number }
    >();

    for (const a of activeSource) {
      const disc = a.discipline ?? "Disciplina Geral";
      const cur = byDiscMap.get(disc) ?? {
        discipline: disc,
        total: 0,
        correct: 0,
      };
      cur.total += 1;
      if (a.is_correct) cur.correct += 1;
      byDiscMap.set(disc, cur);
    }

    const byDiscipline = Array.from(byDiscMap.values())
      .map((d) => ({
        ...d,
        accuracy: Math.round((d.correct / Math.max(1, d.total)) * 100),
      }))
      .sort((a, b) => b.total - a.total);

    const pendingLocal = answersList.filter((a) => !a.synced).length;

    return {
      total,
      correct,
      wrong,
      accuracy,
      streak,
      sessionsCount: activeDaysInPeriod.size,
      byDiscipline,
      pendingLocal,
    };
  }, [answersList, period]);

  const currentPeriodMeta =
    PERIOD_TABS.find((p) => p.value === period) ?? PERIOD_TABS[1];

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Desktop Deep Cobalt Hero Band */}
      <section className="hidden md:block hero-grid-bg text-dark-on-surface py-12">
        <div className="max-w-[1200px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="anim-up font-label text-label-sm text-dark-secondary uppercase tracking-wider">
              Painel pessoal de estudos
            </span>
            <h1 className="anim-up anim-d1 font-display text-display-lg text-dark-on-surface text-balance">
              Seu desempenho, com{" "}
              <span className="text-dark-secondary">mais contexto.</span>
            </h1>
            <p className="anim-up anim-d2 font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Veja como seus acertos evoluem, encontre as disciplinas que
              merecem atenção e escolha o próximo passo com base no seu
              histórico.
            </p>

            {/* Cloud vs Local Sync Status */}
            <div className="anim-up anim-d2 pt-1 flex flex-wrap items-center gap-3">
              {user ? (
                <>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface">
                    <Cloud className="w-4 h-4 text-success" />
                    <span>Sincronizado na nuvem ({user.email})</span>
                  </span>
                  <button
                    type="button"
                    disabled={syncing}
                    onClick={() => void syncNow()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-dark-surface-container hover:bg-dark-surface-container-high border border-dark-outline-variant font-label text-label-sm text-dark-on-surface transition-colors cursor-pointer"
                  >
                    <RefreshCw
                      className={cn("w-3.5 h-3.5", syncing && "animate-spin")}
                    />
                    <span>Sincronizar</span>
                  </button>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface-variant">
                    <Laptop className="w-4 h-4 text-dark-secondary" />
                    <span>
                      Salvo neste dispositivo ({metrics.pendingLocal}{" "}
                      {metrics.pendingLocal === 1 ? "resposta" : "respostas"})
                    </span>
                  </span>
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors"
                  >
                    <span>Salvar progresso na nuvem</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Floating White Period Selector Card */}
          <article className="anim-up anim-d2 lg:col-span-5 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-md p-5 flex items-center justify-between gap-4">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                Período Selecionado
              </span>
              <span className="font-title text-title-lg text-light-on-surface">
                {currentPeriodMeta.fullLabel}
              </span>
            </div>
            <div
              role="tablist"
              aria-label="Período"
              className="inline-flex p-1 rounded bg-light-surface-container-low border border-light-outline-variant gap-0.5"
            >
              {PERIOD_TABS.map((t) => {
                const active = period === t.value;
                return (
                  <button
                    key={t.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPeriod(t.value)}
                    className={cn(
                      "px-2.5 py-1 rounded-sm font-label text-label-sm transition-colors cursor-pointer",
                      active
                        ? "bg-light-surface-container-lowest text-light-primary border border-light-outline-variant"
                        : "text-light-on-surface-variant hover:text-light-on-surface border border-transparent"
                    )}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </article>
        </div>
      </section>

      {/* Mobile Header + Period Selector + Sync Bar */}
      <section className="md:hidden bg-light-surface-container-lowest border-b border-light-outline-variant px-4 pt-5 pb-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h1 className="font-headline text-headline-md text-light-on-surface">
            Desempenho
          </h1>
          <div
            role="tablist"
            aria-label="Período"
            className="inline-flex p-0.5 rounded bg-light-surface-container-low border border-light-outline-variant gap-0.5"
          >
            {PERIOD_TABS.map((t) => {
              const active = period === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPeriod(t.value)}
                  className={cn(
                    "px-2.5 py-1 rounded-sm font-label text-label-sm cursor-pointer",
                    active
                      ? "bg-light-surface-container-lowest text-light-primary border border-light-outline-variant"
                      : "text-light-on-surface-variant"
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded bg-light-surface-container-low border border-light-outline-variant px-3 py-2">
          {user ? (
            <>
              <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface truncate">
                <Cloud className="w-3.5 h-3.5 text-success shrink-0" />
                <span className="truncate">{user.email}</span>
              </span>
              <button
                type="button"
                disabled={syncing}
                onClick={() => void syncNow()}
                className="font-label text-label-sm text-light-primary shrink-0 cursor-pointer"
              >
                {syncing ? "Sincronizando..." : "Sincronizar"}
              </button>
            </>
          ) : (
            <>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Salvo neste dispositivo ({metrics.pendingLocal})
              </span>
              <Link
                href="/login"
                className="font-label text-label-sm text-light-primary shrink-0"
              >
                Salvar na nuvem →
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Section: 4 KPI Cards on Tinted Surface */}
      <section className="bg-light-surface-container-low py-5 md:py-10 border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-5 flex flex-col justify-between gap-1.5 sm:gap-2 h-full hover:-translate-y-0.5 transition-transform duration-state-change">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Taxa de acerto
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-headline-md sm:text-headline-lg text-light-primary sm:text-light-on-surface tabular-nums">
                {metrics.accuracy}%
              </span>
            </div>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              <span className="text-on-success">
                {formatNumber(metrics.correct)} acertos
              </span>{" "}
              •{" "}
              <span className="text-light-on-error-container">
                {formatNumber(metrics.wrong)} erros
              </span>
            </span>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-5 flex flex-col justify-between gap-1.5 sm:gap-2 h-full hover:-translate-y-0.5 transition-transform duration-state-change">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Questões respondidas
            </span>
            <span className="font-display text-headline-md sm:text-headline-lg text-light-on-surface tabular-nums">
              {formatNumber(metrics.total)}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              em {metrics.sessionsCount}{" "}
              {metrics.sessionsCount === 1 ? "dia de estudo" : "dias de estudo"}
            </span>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-5 flex flex-col justify-between gap-1.5 sm:gap-2 h-full hover:-translate-y-0.5 transition-transform duration-state-change">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Sequência de estudo
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-headline-md sm:text-headline-lg text-light-primary tabular-nums">
                {metrics.streak} {metrics.streak === 1 ? "dia" : "dias"}
              </span>
            </div>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              constância diária registrada
            </span>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-5 flex flex-col justify-between gap-1.5 sm:gap-2 h-full hover:-translate-y-0.5 transition-transform duration-state-change">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Próxima meta
            </span>
            <span className="font-title text-title-md sm:text-title-lg text-light-on-surface">
              Revisar caderno de erros
            </span>
            <Link
              href="/questoes?status=wrong"
              className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary hover:underline"
            >
              <span>Continuar praticando</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </article>
        </div>
      </section>

      {/* Section: Animated Chart + Precision by Discipline + Recent Activity on White Surface */}
      <section className="bg-light-surface-container-lowest py-6 md:py-12 flex-1">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col gap-6 sm:gap-8">
          <PerformanceAreaChart
            answers={answersList}
            externalRange={period}
            onRangeChange={setPeriod}
            title="Curva semanal de acertos"
            subtitle="Evolução ao longo do tempo"
          />

          {/* Desempenho por Disciplina (Desktop Table + Mobile Cards) */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
            <header className="px-4 sm:px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-4">
              <h2 className="font-title text-title-md sm:text-title-lg text-light-on-surface">
                Desempenho por disciplina
              </h2>
              <Link
                href="/questoes?status=wrong"
                className="font-label text-label-sm sm:text-label-lg text-light-primary hover:underline shrink-0"
              >
                Praticar pontos fracos
              </Link>
            </header>

            {metrics.byDiscipline.length === 0 ? (
              <div className="p-8 text-center flex flex-col items-center gap-4">
                <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                  Suas estatísticas por disciplina aparecerão aqui assim que
                  você responder questões no banco ou nos simulados.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/questoes"
                    className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
                  >
                    Resolver questões
                  </Link>
                  <Link
                    href="/provas"
                    className="px-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:border-light-primary"
                  >
                    Iniciar simulado
                  </Link>
                </div>
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                        <th className="px-6 py-3 font-label text-label-sm text-light-on-surface-variant">
                          Disciplina
                        </th>
                        <th className="px-6 py-3 font-label text-label-sm text-light-on-surface-variant">
                          Resolvidas
                        </th>
                        <th className="px-6 py-3 font-label text-label-sm text-light-on-surface-variant">
                          Precisão
                        </th>
                        <th className="px-6 py-3 font-label text-label-sm text-light-on-surface-variant text-right">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant">
                      {metrics.byDiscipline.map((d) => {
                        const meta = getDisciplineStatusMeta(d.accuracy);
                        return (
                          <tr
                            key={d.discipline}
                            className="hover:bg-light-surface-container-low/60 transition-colors"
                          >
                            <td className="px-6 py-3.5">
                              <Link
                                href={`/questoes?discipline=${encodeURIComponent(
                                  d.discipline
                                )}`}
                                className="font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors"
                              >
                                {d.discipline}
                              </Link>
                            </td>
                            <td className="px-6 py-3.5 font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                              {formatNumber(d.total)}
                            </td>
                            <td className="px-6 py-3.5">
                              <div className="flex items-center gap-3">
                                <div className="w-32 h-2 rounded-full bg-light-surface-container overflow-hidden">
                                  <div
                                    className={cn(
                                      "anim-bar h-full rounded-full",
                                      meta.barClass
                                    )}
                                    style={{ width: `${d.accuracy}%` }}
                                  />
                                </div>
                                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                                  {d.accuracy}%
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-3.5 text-right">
                              <span
                                className={cn(
                                  "px-2.5 py-0.5 rounded-full font-label text-label-sm",
                                  meta.pillClass
                                )}
                              >
                                {meta.label}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="md:hidden divide-y divide-light-outline-variant">
                  {metrics.byDiscipline.map((d) => {
                    const meta = getDisciplineStatusMeta(d.accuracy);
                    return (
                      <Link
                        key={d.discipline}
                        href={`/questoes?discipline=${encodeURIComponent(
                          d.discipline
                        )}`}
                        className="p-4 flex flex-col gap-2 hover:bg-light-surface-container-low transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-title text-title-md text-light-on-surface truncate">
                            {d.discipline}
                          </span>
                          <span
                            className={cn(
                              "font-mono text-mono-md tabular-nums shrink-0",
                              meta.textClass
                            )}
                          >
                            {d.accuracy}%
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                          <div
                            className={cn(
                              "anim-bar h-full rounded-full",
                              meta.barClass
                            )}
                            style={{ width: `${d.accuracy}%` }}
                          />
                        </div>
                        <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                          {formatNumber(d.total)}{" "}
                          {d.total === 1
                            ? "questão resolvida"
                            : "questões resolvidas"}{" "}
                          • {meta.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </>
            )}
          </article>

          {/* Recent Activity Log (preserves full student history context) */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
            <header className="px-4 sm:px-6 py-4 border-b border-light-outline-variant flex items-center justify-between">
              <h2 className="font-title text-title-md sm:text-title-lg text-light-on-surface">
                Atividade recente
              </h2>
              <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                Últimas {Math.min(6, answersList.length)}
              </span>
            </header>

            {answersList.length === 0 ? (
              <div className="p-6 text-center font-body text-body-md text-light-on-surface-variant">
                Nenhuma resposta registrada ainda. Suas últimas questões
                resolvidas aparecerão aqui automaticamente.
              </div>
            ) : (
              <div className="divide-y divide-light-outline-variant">
                {answersList.slice(0, 6).map((item) => (
                  <div
                    key={item.question_hash}
                    className="px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={cn(
                          "w-8 h-8 rounded border flex items-center justify-center shrink-0",
                          item.is_correct
                            ? "bg-on-success-container border-success/40 text-on-success"
                            : "bg-light-error-container border-light-error/40 text-light-error"
                        )}
                      >
                        {item.is_correct ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <XCircle className="w-4 h-4" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-title text-title-md text-light-on-surface truncate">
                          {item.discipline ??
                            `Questão #${item.question_hash.slice(0, 8)}`}
                        </p>
                        <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                          {formatRelativeDate(item.answered_at)} •{" "}
                          {item.attempts}x
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0 tabular-nums",
                        item.is_correct
                          ? "bg-on-success-container text-on-success"
                          : "bg-light-error-container text-light-on-error-container"
                      )}
                    >
                      {item.is_correct ? "Acerto" : "Erro"} (
                      {item.selected_option})
                    </span>
                  </div>
                ))}
              </div>
            )}
          </article>
        </div>
      </section>
    </div>
  );
}
