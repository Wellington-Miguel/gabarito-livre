"use client";

import React, { useMemo, useState } from "react";
import { SegmentedPill } from "@/components/ui/SegmentedPill";
import type { AnswerRecord } from "@/types/database";

export type ChartRange = "7D" | "30D" | "6M" | "1A" | "Tudo";

const RANGE_OPTIONS: { value: ChartRange; label: string }[] = [
  { value: "7D", label: "7D" },
  { value: "30D", label: "30D" },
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
  externalRange?: ChartRange;
  onRangeChange?: (range: ChartRange) => void;
}

const DEMO_SERIES: ChartPoint[] = [
  { label: "Sem 1", accuracy: 68, resolved: 42, correct: 29 },
  { label: "Sem 2", accuracy: 72, resolved: 65, correct: 47 },
  { label: "Sem 3", accuracy: 77, resolved: 54, correct: 42 },
  { label: "Sem 4", accuracy: 75, resolved: 88, correct: 66 },
  { label: "Sem 5", accuracy: 81, resolved: 95, correct: 77 },
  { label: "Sem 6", accuracy: 85, resolved: 80, correct: 68 },
  { label: "Sem 7", accuracy: 87, resolved: 112, correct: 97 },
];

export function PerformanceAreaChart({
  answers,
  demoFallback = false,
  title = "Curva semanal de acertos",
  subtitle = "Evolução ao longo do tempo",
  externalRange,
  onRangeChange,
}: PerformanceAreaChartProps) {
  const [internalRange, setInternalRange] = useState<ChartRange>("30D");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const range = externalRange ?? internalRange;
  const handleRange = (next: ChartRange) => {
    setInternalRange(next);
    onRangeChange?.(next);
  };

  const { series, isDemo, currentAccuracy, hasData } = useMemo(() => {
    if (answers.length === 0) {
      if (demoFallback) {
        return {
          series: DEMO_SERIES,
          isDemo: true,
          currentAccuracy: 83,
          hasData: true,
        };
      }
      return {
        series: [
          { label: "Início", accuracy: 0, resolved: 0, correct: 0 },
          { label: "Hoje", accuracy: 0, resolved: 0, correct: 0 },
        ],
        isDemo: false,
        currentAccuracy: 0,
        hasData: false,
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
        sortKey: new Date(
          d.getFullYear(),
          d.getMonth(),
          d.getDate()
        ).getTime(),
        resolved: 0,
        correct: 0,
      };
      existing.resolved += 1;
      if (ans.is_correct) existing.correct += 1;
      buckets.set(key, existing);
    }

    const sortedPoints = Array.from(buckets.values())
      .sort((a, b) => a.sortKey - b.sortKey)
      .slice(-10)
      .map((b) => ({
        label: b.label,
        resolved: b.resolved,
        correct: b.correct,
        accuracy: Math.round((b.correct / Math.max(1, b.resolved)) * 100),
      }));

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
      hasData: true,
    };
  }, [answers, demoFallback, range]);

  // Compute SVG coordinates inside viewBox 800x220
  const chartGeom = useMemo(() => {
    const xStart = 64;
    const xEnd = 756;
    const yTop = 20;
    const yBottom = 190;
    const count = Math.max(2, series.length);

    const coords = series.map((pt, i) => {
      const x =
        xStart + (i / Math.max(1, count - 1)) * (xEnd - xStart);
      const clamped = Math.max(0, Math.min(100, pt.accuracy));
      const y = yBottom - (clamped / 100) * (yBottom - yTop);
      return {
        ...pt,
        x: Math.round(x * 10) / 10,
        y: Math.round(y * 10) / 10,
      };
    });

    const polylinePoints = coords.map((c) => `${c.x},${c.y}`).join(" ");
    const firstX = coords[0]?.x ?? xStart;
    const lastX = coords[coords.length - 1]?.x ?? xEnd;
    const polygonPoints = `${polylinePoints} ${lastX},${yBottom} ${firstX},${yBottom}`;

    return { coords, polylinePoints, polygonPoints, yBottom };
  }, [series]);

  const activePoint =
    hoveredIndex !== null ? chartGeom.coords[hoveredIndex] : null;

  return (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-6 flex flex-col gap-4 sm:gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-label text-label-sm uppercase tracking-wider text-light-primary block">
            {subtitle}
          </span>
          <div className="flex items-center gap-2">
            <h2 className="font-title text-title-md sm:text-title-lg text-light-on-surface">
              {title}
            </h2>
            {isDemo && (
              <span className="px-2 py-0.5 rounded bg-light-surface-container font-label text-label-sm text-light-primary">
                Prévia
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {!externalRange && (
            <SegmentedPill
              size="sm"
              options={RANGE_OPTIONS}
              value={range}
              onChange={handleRange}
            />
          )}
          <span className="px-3 py-1 rounded bg-light-surface-container-low font-mono text-mono-md text-light-primary tabular-nums">
            Média {currentAccuracy}%
          </span>
        </div>
      </header>

      <div className="relative w-full">
        {activePoint && hasData && (
          <div className="mb-2 inline-flex items-center gap-2 px-3 py-1 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface tabular-nums">
            <span className="w-2 h-2 rounded-full bg-light-primary" />
            <strong>{activePoint.label}:</strong>
            <span className="text-light-primary font-semibold">
              {activePoint.accuracy}% de acerto
            </span>
            <span className="text-light-on-surface-variant">
              ({activePoint.correct}/{activePoint.resolved} questões)
            </span>
          </div>
        )}

        <svg
          viewBox="0 0 800 220"
          className="w-full h-40 sm:h-52 overflow-visible"
          role="img"
          aria-label="Gráfico semanal de acertos"
        >
          <line
            x1="44"
            y1="20"
            x2="780"
            y2="20"
            stroke="var(--chart-grid)"
            strokeDasharray="3 3"
            strokeWidth="1"
          />
          <line
            x1="44"
            y1="62.5"
            x2="780"
            y2="62.5"
            stroke="var(--chart-grid)"
            strokeDasharray="3 3"
            strokeWidth="1"
          />
          <line
            x1="44"
            y1="105"
            x2="780"
            y2="105"
            stroke="var(--chart-grid)"
            strokeDasharray="3 3"
            strokeWidth="1"
          />
          <line
            x1="44"
            y1="147.5"
            x2="780"
            y2="147.5"
            stroke="var(--chart-grid)"
            strokeDasharray="3 3"
            strokeWidth="1"
          />
          <line
            x1="44"
            y1="190"
            x2="780"
            y2="190"
            stroke="var(--chart-grid)"
            strokeWidth="1"
          />

          <text
            x="0"
            y="24"
            fill="var(--chart-axis)"
            fontFamily="var(--font-source-code), Source Code Pro, monospace"
            fontSize="11"
          >
            100%
          </text>
          <text
            x="8"
            y="66.5"
            fill="var(--chart-axis)"
            fontFamily="var(--font-source-code), Source Code Pro, monospace"
            fontSize="11"
          >
            75%
          </text>
          <text
            x="8"
            y="109"
            fill="var(--chart-axis)"
            fontFamily="var(--font-source-code), Source Code Pro, monospace"
            fontSize="11"
          >
            50%
          </text>
          <text
            x="8"
            y="151.5"
            fill="var(--chart-axis)"
            fontFamily="var(--font-source-code), Source Code Pro, monospace"
            fontSize="11"
          >
            25%
          </text>
          <text
            x="16"
            y="194"
            fill="var(--chart-axis)"
            fontFamily="var(--font-source-code), Source Code Pro, monospace"
            fontSize="11"
          >
            0%
          </text>

          {hasData && (
            <>
              <polygon points={chartGeom.polygonPoints} fill="var(--chart-area)" />
              <polyline
                key={`${range}-${series.length}-${currentAccuracy}`}
                className="anim-line"
                fill="none"
                stroke="var(--chart-line)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={chartGeom.polylinePoints}
              />
            </>
          )}

          {chartGeom.coords.map((pt, idx) => {
            const isLast = idx === chartGeom.coords.length - 1;
            return (
              <g
                key={`${pt.label}-${idx}`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer"
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="12"
                  fill="transparent"
                  aria-hidden="true"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isLast ? 5 : 4}
                  fill={isLast ? "var(--chart-line)" : "var(--chart-dot-bg)"}
                  stroke={isLast ? "var(--chart-dot-bg)" : "var(--chart-line)"}
                  strokeWidth={isLast ? 2 : 2.5}
                />
                <text
                  x={pt.x}
                  y="212"
                  textAnchor="middle"
                  fill={isLast ? "var(--chart-axis-strong)" : "var(--chart-axis)"}
                  fontFamily="var(--font-instrument), Instrument Sans, sans-serif"
                  fontWeight={isLast ? "600" : "400"}
                  fontSize="12"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}
        </svg>

        {!hasData && (
          <p className="mt-2 font-body text-body-md text-light-on-surface-variant text-center">
            Responda suas primeiras questões para acompanhar sua curva real de
            precisão ao longo das semanas.
          </p>
        )}
      </div>
    </article>
  );
}
