"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Cloud,
  Flame,
  HardDrive,
  RefreshCw,
  Target,
  XCircle,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { PerformanceAreaChart } from "@/components/charts/PerformanceAreaChart";
import { formatNumber, formatRelativeDate } from "@/lib/utils";
import { useStudy } from "@/providers/study-provider";

export default function DesempenhoPage() {
  const { user, answersList, syncing, syncNow } = useStudy();

  const metrics = useMemo(() => {
    const total = answersList.length;
    const correct = answersList.filter((a) => a.is_correct).length;
    const wrong = total - correct;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    // Sequência de dias consecutivos (Study Streak)
    const uniqueDays = new Set<string>();
    for (const a of answersList) {
      const d = new Date(a.answered_at);
      if (!Number.isNaN(d.getTime())) {
        uniqueDays.add(
          `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
        );
      }
    }

    let streak = 0;
    const cursor = new Date();
    for (let i = 0; i < 365; i++) {
      const key = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
      if (uniqueDays.has(key)) {
        streak += 1;
      } else if (i > 0) {
        break;
      }
      cursor.setDate(cursor.getDate() - 1);
    }

    // Desempenho agrupado por disciplina
    const byDiscMap = new Map<
      string,
      { discipline: string; total: number; correct: number }
    >();

    for (const a of answersList) {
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
      byDiscipline,
      pendingLocal,
    };
  }, [answersList]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Cabeçalho + Estado de Sincronização */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#0086FF]">
            Análise Pessoal & Métricas
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
            Dashboard de Desempenho
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Acompanhe sua taxa de acerto, constância diária e evolução por
            disciplina.
          </p>
        </div>

        {user ? (
          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F1B31] border border-white/[0.11] text-xs text-white/90">
              <Cloud className="w-4 h-4 text-[#10B981]" />
              <span>Sincronizado na nuvem ({user.email})</span>
            </div>
            <PillButton
              variant="outline"
              size="sm"
              disabled={syncing}
              onClick={() => void syncNow()}
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`}
              />
              Sincronizar
            </PillButton>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs text-[#94A3B8]">
              <HardDrive className="w-4 h-4 text-[#0086FF]" />
              Modo Visitante ({metrics.pendingLocal} salvas neste navegador)
            </span>
            <Link href="/login">
              <PillButton variant="primary" size="sm">
                Salvar progresso na nuvem
              </PillButton>
            </Link>
          </div>
        )}
      </div>

      {/* Cards de Vidro Superiores (Estilo "Your balances") */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard variant="glass" className="p-5">
          <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-2">
            <span>Questões Resolvidas</span>
            <Target className="w-4 h-4 text-[#0086FF]" />
          </div>
          <p className="text-3xl font-semibold text-white tabular-nums">
            {formatNumber(metrics.total)}
          </p>
          <p className="text-xs text-[#94A3B8] mt-1.5">
            Únicas por <code className="text-[#92DEFF]">question_hash</code>
          </p>
        </GlassCard>

        <GlassCard variant="glass" className="p-5">
          <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-2">
            <span>Taxa Global de Acerto</span>
            <Award className="w-4 h-4 text-[#10B981]" />
          </div>
          <p className="text-3xl font-semibold text-white tabular-nums">
            {metrics.accuracy}%
          </p>
          <p className="text-xs text-[#10B981] mt-1.5">
            {formatNumber(metrics.correct)} acertos •{" "}
            <span className="text-[#EF4444]">
              {formatNumber(metrics.wrong)} erros
            </span>
          </p>
        </GlassCard>

        <GlassCard variant="glass" className="p-5">
          <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-2">
            <span>Sequência de Estudo</span>
            <Flame className="w-4 h-4 text-[#0086FF]" />
          </div>
          <p className="text-3xl font-semibold text-white tabular-nums">
            {metrics.streak} {metrics.streak === 1 ? "dia" : "dias"}
          </p>
          <p className="text-xs text-[#94A3B8] mt-1.5">
            Constância diária registrada
          </p>
        </GlassCard>

        <GlassCard variant="glass" hatch className="p-5 flex flex-col justify-between">
          <div>
            <span className="text-xs text-[#94A3B8]">Próxima Meta</span>
            <p className="text-base font-semibold text-white mt-1">
              Revisar cadernos de erros
            </p>
          </div>
          <Link
            href="/questoes"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#0086FF] hover:text-[#92DEFF] mt-3"
          >
            <span>Continuar praticando</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </GlassCard>
      </div>

      {/* Bloco Elevado Principal (#0F1B31): Gráfico #0086FF + Atividade Recente */}
      <GlassCard variant="elevated" className="p-5 sm:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <PerformanceAreaChart
              answers={answersList}
              title="Curva de Desempenho"
              subtitle="HISTÓRICO DO ALUNO"
            />
          </div>

          {/* Card Atividade Recente (Estilo "Recent activity" Noma) */}
          <div className="lg:col-span-4 rounded-3xl bg-[#09182D] border border-white/[0.09] p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-white">
                Atividade Recente
              </h3>
              <span className="text-xs text-[#94A3B8]">
                Últimas {Math.min(6, answersList.length)}
              </span>
            </div>

            {answersList.length === 0 ? (
              <div className="rounded-2xl bg-hatch p-5 border border-white/[0.07] text-center">
                <p className="text-xs text-[#94A3B8] mb-4">
                  Resolva suas primeiras questões para preencher sua linha do
                  tempo de evolução.
                </p>
                <Link href="/questoes">
                  <PillButton variant="primary" size="sm">
                    Resolver questões
                  </PillButton>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-white/[0.07]">
                {answersList.slice(0, 6).map((item) => (
                  <div
                    key={item.question_hash}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-white/[0.05] border border-white/[0.09] flex items-center justify-center shrink-0">
                        {item.is_correct ? (
                          <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                        ) : (
                          <XCircle className="w-4 h-4 text-[#EF4444]" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-white truncate">
                          {item.discipline ?? `Questão #${item.question_hash.slice(0, 8)}`}
                        </p>
                        <p className="text-[11px] text-[#94A3B8]">
                          {formatRelativeDate(item.answered_at)} •{" "}
                          {item.attempts}x
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-semibold shrink-0 ${
                        item.is_correct ? "text-[#10B981]" : "text-[#EF4444]"
                      }`}
                    >
                      {item.is_correct ? "+Acerto" : "Erro"} ({item.selected_option})
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </GlassCard>

      {/* Desempenho por Disciplina */}
      <GlassCard variant="glass" className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Domínio por Disciplina Canônica
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Identifique gargalos e clique para treinar diretamente a matéria.
            </p>
          </div>
        </div>

        {metrics.byDiscipline.length === 0 ? (
          <div className="rounded-2xl bg-[#09182D] bg-hatch-subtle border border-white/[0.08] p-8 text-center">
            <p className="text-sm text-[#94A3B8] mb-4">
              Suas estatísticas por disciplina aparecerão aqui assim que você
              responder questões no Explorador ou nos Simulados.
            </p>
            <Link href="/provas">
              <PillButton variant="outline" size="sm">
                Iniciar um Simulado Real
              </PillButton>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {metrics.byDiscipline.map((d) => (
              <Link
                key={d.discipline}
                href={`/questoes?discipline=${encodeURIComponent(d.discipline)}`}
                className="block rounded-2xl bg-[#09182D] border border-white/[0.08] hover:border-[#0086FF]/45 p-4 transition-colors"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-sm font-medium text-white truncate">
                    {d.discipline}
                  </span>
                  <span className="text-xs font-semibold text-[#92DEFF] shrink-0 tabular-nums">
                    {d.correct}/{d.total} ({d.accuracy}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${d.accuracy}%`,
                      backgroundColor:
                        d.accuracy >= 70
                          ? "#10B981"
                          : d.accuracy >= 50
                          ? "#0086FF"
                          : "#EF4444",
                    }}
                  />
                </div>
              </Link>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
