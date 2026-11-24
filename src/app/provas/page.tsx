"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  GraduationCap,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { FilterDrawer } from "@/components/ui/FilterDrawer";
import {
  BANCAS,
  LEVELS,
  PLATFORM_STATS,
  QUESTION_TYPES,
  UFS,
  YEARS,
} from "@/lib/constants";
import { fetchExamsPage } from "@/lib/repositories/data-repository";
import { formatNumber, getQuestionTypeLabel } from "@/lib/utils";
import { useStudy } from "@/providers/study-provider";
import type { ExamFilters, ExamRow } from "@/types/database";

const PAGE_SIZE = 18;

const DEFAULT_EXAM_FILTERS: ExamFilters = {
  banca: "FGV",
  year: "",
  uf: "",
  level: "",
  questionType: "",
  search: "",
};

function ProvasCatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { connectionVersion } = useStudy();

  const [filters, setFilters] = useState<ExamFilters>(() => ({
    ...DEFAULT_EXAM_FILTERS,
    year: searchParams.get("year") ?? "",
    uf: searchParams.get("uf") ?? "",
    level: searchParams.get("level") ?? "",
    search: searchParams.get("q") ?? "",
  }));

  const [searchDraft, setSearchDraft] = useState(filters.search);
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [exams, setExams] = useState<ExamRow[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setFilters((prev) => {
        if (prev.search === searchDraft) return prev;
        setPage(1);
        return { ...prev, search: searchDraft };
      });
    }, 350);
    return () => clearTimeout(t);
  }, [searchDraft]);

  const loadExams = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    const res = await fetchExamsPage(filters, page, PAGE_SIZE);
    setExams(res.items);
    setTotal(res.total);
    if (res.error) setErrorMsg(res.error);
    setLoading(false);
  }, [filters, page, connectionVersion]);

  useEffect(() => {
    void loadExams();
  }, [loadExams]);

  const updateFilter = <K extends keyof ExamFilters>(
    key: K,
    val: ExamFilters[K]
  ) => {
    setPage(1);
    setFilters((prev) => ({ ...prev, [key]: val }));
  };

  const resetFilters = () => {
    setSearchDraft("");
    setPage(1);
    setFilters(DEFAULT_EXAM_FILTERS);
    router.replace("/provas");
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const renderFilterFields = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
      <div>
        <label className="block text-xs text-[#94A3B8] mb-1.5">Banca</label>
        <select
          value={filters.banca}
          onChange={(e) => updateFilter("banca", e.target.value)}
          className="w-full rounded-2xl bg-[#09182D] border border-white/[0.11] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
        >
          {BANCAS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs text-[#94A3B8] mb-1.5">Ano</label>
        <select
          value={filters.year}
          onChange={(e) => updateFilter("year", e.target.value)}
          className="w-full rounded-2xl bg-[#09182D] border border-white/[0.11] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
        >
          <option value="">Todos (2012–2026)</option>
          {YEARS.map((y) => (
            <option key={y} value={String(y)}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs text-[#94A3B8] mb-1.5">UF</label>
        <select
          value={filters.uf}
          onChange={(e) => updateFilter("uf", e.target.value)}
          className="w-full rounded-2xl bg-[#09182D] border border-white/[0.11] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
        >
          <option value="">Nacional + 27 UFs</option>
          {UFS.map((u) => (
            <option key={u.code} value={u.code}>
              {u.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs text-[#94A3B8] mb-1.5">
          Escolaridade
        </label>
        <select
          value={filters.level}
          onChange={(e) => updateFilter("level", e.target.value)}
          className="w-full rounded-2xl bg-[#09182D] border border-white/[0.11] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
        >
          <option value="">Todas</option>
          {LEVELS.map((lv) => (
            <option key={lv} value={lv}>
              {lv}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs text-[#94A3B8] mb-1.5">Formato</label>
        <select
          value={filters.questionType}
          onChange={(e) => updateFilter("questionType", e.target.value)}
          className="w-full rounded-2xl bg-[#09182D] border border-white/[0.11] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
        >
          <option value="">Todos</option>
          {QUESTION_TYPES.map((qt) => (
            <option key={qt.value} value={qt.value}>
              {qt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#0086FF]">
            Modo Caderno de Prova & Simulado Real
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
            Catálogo Oficial de Provas
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            {loading
              ? "Carregando cadernos oficiais..."
              : `${formatNumber(total)} de ${formatNumber(
                  PLATFORM_STATS.totalExams
                )} provas reais disponíveis`}
          </p>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Resetar filtros
        </button>
      </div>

      {/* Busca por Concurso / Cargo */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            placeholder="Buscar por concurso (ex: CNU, Receita, TJ, Câmara) ou cargo..."
            value={searchDraft}
            onChange={(e) => setSearchDraft(e.target.value)}
            className="w-full rounded-full bg-[#0F1B31]/80 backdrop-blur-xl border border-white/[0.11] pl-11 pr-4 py-3 text-sm text-white placeholder:text-[#94A3B8]/70 focus:outline-none focus:border-[#0086FF]"
          />
        </div>

        <PillButton
          type="button"
          variant="outline"
          className="md:hidden shrink-0"
          onClick={() => setDrawerOpen(true)}
        >
          <SlidersHorizontal className="w-4 h-4 text-[#0086FF]" />
          Filtros
        </PillButton>
      </div>

      {/* Painel Desktop */}
      <GlassCard variant="glass" className="hidden md:block p-5 mb-8">
        {renderFilterFields()}
      </GlassCard>

      {/* Bottom Sheet Mobile */}
      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onReset={resetFilters}
      >
        {renderFilterFields()}
      </FilterDrawer>

      {/* Grid de Provas */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <GlassCard key={i} className="p-6 h-52 animate-pulse">
              <div className="h-5 w-24 rounded-full bg-white/10 mb-4" />
              <div className="h-4 w-full rounded bg-white/10 mb-2" />
              <div className="h-4 w-2/3 rounded bg-white/10" />
            </GlassCard>
          ))}
        </div>
      ) : errorMsg ? (
        <GlassCard hatch className="p-8 text-center">
          <FileCheck2 className="w-8 h-8 text-[#0086FF] mx-auto mb-3" />
          <h3 className="text-base font-semibold text-white mb-1">
            Não foi possível carregar o catálogo
          </h3>
          <p className="text-sm text-[#94A3B8] max-w-md mx-auto mb-4">
            {errorMsg}
          </p>
          <PillButton
            variant="primary"
            size="sm"
            onClick={() => void loadExams()}
          >
            Tentar novamente
          </PillButton>
        </GlassCard>
      ) : exams.length === 0 ? (
        <GlassCard hatch className="p-10 text-center">
          <h3 className="text-base font-semibold text-white mb-1">
            Nenhuma prova encontrada
          </h3>
          <p className="text-sm text-[#94A3B8] mb-5">
            Ajuste o ano, estado ou termo de busca para visualizar mais cadernos.
          </p>
          <PillButton variant="primary" size="sm" onClick={resetFilters}>
            Mostrar todas as provas
          </PillButton>
        </GlassCard>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {exams.map((exam) => (
              <Link
                key={exam.exam_id}
                href={`/provas/${encodeURIComponent(exam.exam_id)}`}
                className="group"
              >
                <GlassCard
                  variant="glass"
                  interactive
                  className="p-5 sm:p-6 h-full flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#0086FF]/15 text-[#92DEFF] border border-[#0086FF]/30 text-xs font-semibold">
                          {exam.year}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] text-white/90 text-xs">
                          <MapPin className="w-3 h-3 text-[#0086FF]" />
                          {exam.uf}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#94A3B8]">
                        {getQuestionTypeLabel(exam.question_type)}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-white leading-snug line-clamp-2 group-hover:text-[#92DEFF] transition-colors">
                      {exam.cargo_title}
                    </h3>
                    <p className="text-xs text-[#94A3B8] mt-1.5 line-clamp-2 leading-relaxed">
                      {exam.concurso_title}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3 text-[#94A3B8]">
                      <span className="inline-flex items-center gap-1">
                        <GraduationCap className="w-3.5 h-3.5 text-[#0086FF]" />
                        {exam.level}
                      </span>
                      <span>•</span>
                      <span className="text-white font-medium">
                        {exam.total_questions} questões
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 font-medium text-[#0086FF] group-hover:translate-x-0.5 transition-transform">
                      Simular
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>

          {/* Paginação */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#94A3B8]">
              Página <strong className="text-white">{page}</strong> de{" "}
              <strong className="text-white">
                {formatNumber(totalPages)}
              </strong>{" "}
              ({formatNumber(total)} provas)
            </span>

            <div className="flex items-center gap-2">
              <PillButton
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </PillButton>
              <PillButton
                variant="primary"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Próxima
                <ChevronRight className="w-4 h-4" />
              </PillButton>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function ProvasPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-[#94A3B8]">
          Carregando catálogo de provas...
        </div>
      }
    >
      <ProvasCatalogContent />
    </Suspense>
  );
}
