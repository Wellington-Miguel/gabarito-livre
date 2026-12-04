"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  Network,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { cn } from "@/lib/utils";
import type { MindMapNode, MindMapTone } from "@/types/materials";

interface InteractiveMindMapProps {
  discipline: string;
  root: MindMapNode;
  onPrintPdf?: () => void;
}

const TONE_CLASSES: Record<
  MindMapTone,
  { card: string; dot: string; badge: string }
> = {
  blue: {
    card: "border-[#0086FF]/45 bg-[#0086FF]/10",
    dot: "bg-[#0086FF]",
    badge: "bg-[#0086FF]/20 text-[#92DEFF]",
  },
  emerald: {
    card: "border-[#10B981]/45 bg-[#10B981]/10",
    dot: "bg-[#10B981]",
    badge: "bg-[#10B981]/20 text-[#10B981]",
  },
  amber: {
    card: "border-amber-400/45 bg-amber-500/10",
    dot: "bg-amber-400",
    badge: "bg-amber-500/20 text-amber-300",
  },
  rose: {
    card: "border-rose-400/45 bg-rose-500/10",
    dot: "bg-rose-400",
    badge: "bg-rose-500/20 text-rose-300",
  },
  purple: {
    card: "border-purple-400/45 bg-purple-500/10",
    dot: "bg-purple-400",
    badge: "bg-purple-500/20 text-purple-300",
  },
};

function collectAllIds(node: MindMapNode): string[] {
  const ids = [node.id];
  for (const child of node.children ?? []) {
    ids.push(...collectAllIds(child));
  }
  return ids;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildMindMapSvg(discipline: string, root: MindMapNode): string {
  const branches = root.children ?? [];
  const rows: { level: number; text: string; tone: string }[] = [
    { level: 0, text: `${root.label} (${root.badge ?? discipline})`, tone: "#0086FF" },
  ];

  const palette = ["#0086FF", "#10B981", "#F59E0B", "#F43F5E", "#A855F7"];
  branches.forEach((b, idx) => {
    const color = palette[idx % palette.length];
    rows.push({ level: 1, text: b.label, tone: color });
    for (const leaf of b.children ?? []) {
      rows.push({ level: 2, text: leaf.label, tone: color });
    }
  });

  const height = Math.max(460, 120 + rows.length * 52);
  const width = 1280;

  const body = rows
    .map((r, idx) => {
      const y = 85 + idx * 50;
      const x = r.level === 0 ? 48 : r.level === 1 ? 120 : 210;
      const boxW = width - x - 48;
      const fill =
        r.level === 0 ? "#0F1B31" : r.level === 1 ? "#09182D" : "#061224";
      const fontSize = r.level === 0 ? 18 : r.level === 1 ? 15 : 13;
      const fontWeight = r.level === 2 ? "400" : "700";
      const truncated =
        r.text.length > 125 ? `${r.text.slice(0, 122)}...` : r.text;

      return `
        ${
          r.level > 0
            ? `<line x1="${x - 28}" y1="${y + 18}" x2="${x}" y2="${y + 18}" stroke="${r.tone}" stroke-width="2" stroke-opacity="0.7" />`
            : ""
        }
        <rect x="${x}" y="${y}" width="${boxW}" height="38" rx="12" fill="${fill}" stroke="${r.tone}" stroke-opacity="${
        r.level === 2 ? "0.35" : "0.8"
      }" />
        <circle cx="${x + 18}" cy="${y + 19}" r="5" fill="${r.tone}" />
        <text x="${x + 34}" y="${y + 24}" fill="#FFFFFF" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="${fontSize}" font-weight="${fontWeight}">
          ${escapeXml(truncated)}
        </text>
      `;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="#020813" />
  <text x="48" y="46" fill="#92DEFF" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="14" font-weight="600">
    GABARITO LIVRE • MAPA MENTAL ESTRUTURADO — ${escapeXml(discipline.toUpperCase())}
  </text>
  ${body}
</svg>`;
}

export function InteractiveMindMap({
  discipline,
  root,
  onPrintPdf,
}: InteractiveMindMapProps) {
  const allIds = useMemo(() => collectAllIds(root), [root]);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(allIds.map((id) => [id, true]))
  );

  const toggleNode = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    setExpandedIds(Object.fromEntries(allIds.map((id) => [id, true])));
  };

  const collapseBranches = () => {
    const next: Record<string, boolean> = { [root.id]: true };
    for (const child of root.children ?? []) {
      next[child.id] = false;
    }
    setExpandedIds(next);
  };

  const handleDownloadSvg = () => {
    const svg = buildMindMapSvg(discipline, root);
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mapa-mental-${discipline
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const rootTone = TONE_CLASSES[root.tone ?? "blue"];

  return (
    <GlassCard variant="elevated" className="p-5 sm:p-7 space-y-6">
      {/* Barra de Controles do Mapa Mental */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="inline-flex items-center gap-2 text-xs text-[#92DEFF] mb-1">
            <Network className="w-4 h-4 text-[#0086FF]" />
            <span>Mapa Mental Interativo & Exportável</span>
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-white">
            Árvore Sinóptica — {discipline}
          </h3>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            Clique nos ramos para expandir/recolher para estudo ativo ou abra diretamente as questões reais de cada eixo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={expandAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-xs text-[#94A3B8] hover:text-white cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#0086FF]" />
            <span>Expandir tudo</span>
          </button>
          <button
            type="button"
            onClick={collapseBranches}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-xs text-[#94A3B8] hover:text-white cursor-pointer"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Modo Revisão Cega</span>
          </button>
          <PillButton
            type="button"
            variant="outline"
            size="sm"
            onClick={handleDownloadSvg}
          >
            <Download className="w-3.5 h-3.5 text-[#0086FF]" />
            <span>Baixar Mapa (.SVG)</span>
          </PillButton>
          {onPrintPdf && (
            <PillButton
              type="button"
              variant="primary"
              size="sm"
              onClick={onPrintPdf}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Apostila PDF</span>
            </PillButton>
          )}
        </div>
      </div>

      {/* Raiz Central + Ramos Conectados */}
      <div className="space-y-5">
        <div
          className={cn(
            "rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3",
            rootTone.card
          )}
        >
          <div className="flex items-center gap-3">
            <span className={cn("w-3.5 h-3.5 rounded-full shrink-0", rootTone.dot)} />
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#92DEFF] font-semibold block">
                Nó Central da Disciplina
              </span>
              <h4 className="text-base sm:text-lg font-bold text-white">
                {root.label}
              </h4>
            </div>
          </div>

          {root.badge && (
            <span
              className={cn(
                "px-3 py-1 rounded-full text-xs font-semibold",
                rootTone.badge
              )}
            >
              {root.badge}
            </span>
          )}
        </div>

        {/* Ramos Nível 1 */}
        <div className="grid grid-cols-1 gap-4 pl-2 sm:pl-6 border-l-2 border-[#0086FF]/30">
          {(root.children ?? []).map((branch) => {
            const bTone = TONE_CLASSES[branch.tone ?? "blue"];
            const isOpen = Boolean(expandedIds[branch.id]);
            const hasChildren = Boolean(branch.children && branch.children.length > 0);

            const qParams = new URLSearchParams();
            qParams.set("discipline", discipline);
            if (branch.practiceKeyword) {
              qParams.set("q", branch.practiceKeyword);
            }

            return (
              <div
                key={branch.id}
                className="rounded-2xl bg-[#09182D]/90 border border-white/[0.09] overflow-hidden"
              >
                <div className="p-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleNode(branch.id)}
                    className="flex items-center gap-3 text-left flex-1 cursor-pointer"
                  >
                    <span className={cn("w-2.5 h-2.5 rounded-full shrink-0", bTone.dot)} />
                    <span className="text-sm sm:text-base font-semibold text-white">
                      {branch.label}
                    </span>
                    {hasChildren && (
                      <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-white/[0.06] text-[#94A3B8]">
                        {isOpen ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                        {branch.children!.length} pontos
                      </span>
                    )}
                  </button>

                  <Link
                    href={`/questoes?${qParams.toString()}`}
                    className="inline-flex items-center gap-1 text-xs text-[#92DEFF] hover:text-white px-2.5 py-1 rounded-full bg-[#0086FF]/15 border border-[#0086FF]/30 transition-colors"
                  >
                    <span>Treinar ramo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {hasChildren && isOpen && (
                  <div className="px-4 pb-4 pt-1 space-y-2.5 border-t border-white/[0.06]">
                    {branch.children!.map((leaf) => {
                      const leafParams = new URLSearchParams();
                      leafParams.set("discipline", discipline);
                      if (leaf.practiceKeyword || branch.practiceKeyword) {
                        leafParams.set(
                          "q",
                          leaf.practiceKeyword ?? branch.practiceKeyword ?? ""
                        );
                      }

                      return (
                        <div
                          key={leaf.id}
                          className="ml-2 sm:ml-5 pl-3.5 border-l border-white/[0.14] py-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div>
                            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                              {leaf.label}
                            </p>
                            {leaf.summary && (
                              <p className="text-xs text-[#94A3B8] mt-0.5">
                                {leaf.summary}
                              </p>
                            )}
                          </div>

                          {leaf.practiceKeyword && (
                            <Link
                              href={`/questoes?${leafParams.toString()}`}
                              className="text-[11px] text-[#0086FF] hover:text-[#92DEFF] inline-flex items-center gap-1 shrink-0"
                            >
                              <span>Questões ({leaf.practiceKeyword})</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </Link>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </GlassCard>
  );
}
