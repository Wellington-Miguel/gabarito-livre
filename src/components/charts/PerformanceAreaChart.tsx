"use client";

import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { SegmentedPill } from "@/components/ui/SegmentedPill";
import type { AnswerRecord } from "@/types/database";

export type ChartRange = "7D" | "30D" | "6M" | "1A" | "Tudo";

const RANGE_OPTIONS: { value: ChartRange; label: string }[] = [
  { value: "7D", label: "7D" },
  { value: "30D", label: "30D" },
  { value: "6M", label: "6M" },
  { value: "1A", label: "1A" },
  { value: "Tudo", label: "Tudo" },
];

interface ChartPoint {
  label: string;
  accuracy: number;
  resolved: number;
  correct: number;
}

interface PerformanceAreaChartProps {
  answers: AnswerRecord[];
  demoFallback?: boolean;
  title?: string;
  subtitle?: string;
}

const DEMO_SERIES: ChartPoint[] = [
  { label: "Sem 1", accuracy: 58, resolved: 42, correct: 24 },
  { label: "Sem 2", accuracy: 64, resolved: 65, correct: 42 },
  { label: "Sem 3", accuracy: 61, resolved: 54, correct: 33 },
  { label: "Sem 4", accuracy: 72, resolved: 88, correct: 63 },
  { label: "Sem 5", accuracy: 76, resolved: 95, correct: 72 },
  { label: "Sem 6", accuracy: 74, resolved: 80, correct: 59 },
  { label: "Sem 7", accuracy: 83, resolved: 112, correct: 93 },
];

export function PerformanceAreaChart({
  answers,
  demoFallback = false,
  title = "Evolução de Acertos",
  subtitle = "TAXA DE PRECISÃO",
}: PerformanceAreaChartProps) {
  const [range, setRange] = useState<ChartRange>("30D");

  const { series, isDemo, currentAccuracy, totalResolved } = useMemo(() => {
    if (answers.length === 0) {
      if (demoFallback) {
        return {
          series: DEMO_SERIES,
          isDemo: true,
          currentAccuracy: 83,
          totalResolved: 536,
        };
      }
      return {
        series: [
          { label: "Hoje", accuracy: 0, resolved: 0, correct: 0 },
        ],
        isDemo: false,
        currentAccuracy: 0,
        totalResolved: 0,
      };
    }

    const now = Date.now();
    const cutoffMs: Record<ChartRange, number> = {
      "7D": 7 * 86400000,
      "30D": 30 * 86400000,
      "6M": 180 * 86400000,
      "1A": 365 * 86400000,
      Tudo: Number.MAX_SAFE_INTEGER,
    };

    const filtered = answers.filter((a) => {
      const t = new Date(a.answered_at).getTime();
      return range === "Tudo" || now - t <= cutoffMs[range];
    });

    const source = filtered.length > 0 ? filtered : answers;
    const buckets = new Map<
      string,
      { label: string; sortKey: number; resolved: number; correct: number }
    >();

    for (const ans of source) {
      const d = new Date(ans.answered_at);
      if (Number.isNaN(d.getTime())) continue;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
        2,
        "0"
      )}-${String(d.getDate()).padStart(2, "0")}`;
      const label = new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "short",
      }).format(d);

      const existing = buckets.get(key) ?? {
        label,
        sortKey: new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(),
        resolved: 0,
        correct: 0,
      };
      existing.resolved += 1;
      if (ans.is_correct) existing.correct += 1;
      buckets.set(key, existing);
    }

    const sortedPoints = Array.from(buckets.values())
      .sort((a, b) => a.sortKey - b.sortKey)
      .map((b) => ({
        label: b.label,
        resolved: b.resolved,
        correct: b.correct,
        accuracy: Math.round((b.correct / Math.max(1, b.resolved)) * 100),
      }));

    // Se só houver 1 dia de estudo, adiciona ponto base inicial para formar curva suave
    const finalPoints =
      sortedPoints.length === 1
        ? [
            { label: "Início", accuracy: 0, resolved: 0, correct: 0 },
            sortedPoints[0],
          ]
        : sortedPoints;

    const totalCorrect = source.filter((a) => a.is_correct).length;
    const acc = Math.round((totalCorrect / Math.max(1, source.length)) * 100);

    return {
      series: finalPoints,
      isDemo: false,
      currentAccuracy: acc,
      totalResolved: source.length,
    };
  }, [answers, demoFallback, range]);

  return (
    <div className="rounded-3xl bg-[#09182D] border border-white/[0.11] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-baseline gap-2.5">
          <h3 className="text-lg sm:text-xl font-semibold text-white">
            {title}
          </h3>
          <span className="text-xs tracking-wider uppercase text-[#94A3B8]">
            {subtitle}
          </span>
          {isDemo && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#0086FF]/15 text-[#92DEFF] border border-[#0086FF]/30">
              Prévia
            </span>
          )}
        </div>

        <SegmentedPill
          size="sm"
          options={RANGE_OPTIONS}
          value={range}
          onChange={setRange}
        />
      </div>

      <div className="h-[220px] sm:h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={series}
            margin={{ top: 12, right: 12, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="brandBlueArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0086FF" stopOpacity={0.42} />
                <stop offset="95%" stopColor="#0086FF" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              stroke="rgba(255,255,255,0.06)"
              vertical={false}
              strokeDasharray="3 3"
            />
            <XAxis
              dataKey="label"
              stroke="#94A3B8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickFormatter={(v) => `${v}%`}
              stroke="#94A3B8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload || payload.length === 0) return null;
                const pt = payload[0].payload as ChartPoint;
                return (
                  <div className="rounded-full bg-[#0F1B31]/95 backdrop-blur-xl border border-white/15 px-4 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-center gap-2 text-xs">
                    <span className="w-2 h-2 rounded-full bg-[#0086FF]" />
                    <span className="font-semibold text-white">
                      {pt.accuracy}% acerto
                    </span>
                    <span className="text-[#94A3B8]">
                      ({pt.correct}/{pt.resolved} em {pt.label})
                    </span>
                  </div>
                );
              }}
            />
            <Area
              type="monotone"
              dataKey="accuracy"
              stroke="#0086FF"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#brandBlueArea)"
              activeDot={{
                r: 5,
                fill: "#92DEFF",
                stroke: "#0086FF",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Rodapé inspirado no card "Apple Inc. $245.00" em 01_layout_noma.jpg */}
      <div className="mt-4 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-baseline gap-2.5">
          <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            {currentAccuracy}%
          </span>
          <span className="text-xs font-medium text-[#0086FF]">
            {totalResolved} questões analisadas
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#020202]/60 border border-white/[0.09] p-1 text-xs">
          <span className="px-3.5 py-1 rounded-full bg-[#FFFFFF] text-[#020202] font-semibold">
            Precisão
          </span>
          <span className="px-3.5 py-1 rounded-full text-[#94A3B8]">
            FGV Oficial
          </span>
        </div>
      </div>
    </div>
  );
}
