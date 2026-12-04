"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowUp,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  Loader2,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { SegmentedPill } from "@/components/ui/SegmentedPill";
import { FilterDrawer } from "@/components/ui/FilterDrawer";
import { QuestionCard } from "@/components/question/QuestionCard";
import {
  BANCAS,
  CANONICAL_DISCIPLINES,
  LEVELS,
  MODULES,
  QUESTION_TYPES,
  STUDENT_STATUS_OPTIONS,
  UFS,
  YEARS,
} from "@/lib/constants";
import { fetchQuestionsPage } from "@/lib/repositories/data-repository";
import { formatNumber } from "@/lib/utils";
import { useStudy } from "@/providers/study-provider";
import type {
  QuestionFilters,
  QuestionWithContext,
  StudentQuestionStatus,
} from "@/types/database";

const PAGE_SIZE = 10;

const DEFAULT_FILTERS: QuestionFilters = {
  banca: "FGV",
  discipline: "",
  module: "",
  year: "",
  uf: "",
  level: "",
  cargoQuery: "",
  keyword: "",
  status: "all",
  hideAnnulled: true,
  onlyWithImage: false,
  questionType: "",
};

function QuestoesExplorerContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const {
    answersMap,
    readingComfort,
    toggleReadingComfort,
    connectionVersion,
  } = useStudy();

  const [filters, setFilters] = useState<QuestionFilters>(() => ({
    ...DEFAULT_FILTERS,
    discipline: searchParams.get("discipline") ?? "",
    module: searchParams.get("module") ?? "",
    year: searchParams.get("year") ?? "",
    uf: searchParams.get("uf") ?? "",
    level: searchParams.get("level") ?? "",
    cargoQuery: searchParams.get("cargo") ?? "",
    keyword: searchParams.get("q") ?? "",
  }));

  const [keywordDraft, setKeywordDraft] = useState(filters.keyword);
  const [cargoDraft, setCargoDraft] = useState(filters.cargoQuery);
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [questions, setQuestions] = useState<QuestionWithContext[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Debounce campos textuais
  useEffect(() => {
    const t = setTimeout(() => {
      setFilters((prev) => {
        if (prev.keyword === keywordDraft && prev.cargoQuery === cargoDraft) {
          return prev;
        }
        setPage(1);
        return { ...prev, keyword: keywordDraft, cargoQuery: cargoDraft };
      });
    }, 400);
    return () => clearTimeout(t);
  }, [keywordDraft, cargoDraft]);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    const res = await fetchQuestionsPage(filters, page, PAGE_SIZE, answersMap);
    setQuestions(res.items);
    setTotal(res.total);
    if (res.error) setErrorMsg(res.error);
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, page, connectionVersion]);

  useEffect(() => {
    void loadQuestions();
  }, [loadQuestions]);

  const updateFilter = <K extends keyof QuestionFilters>(
    key: K,
    val: QuestionFilters[K]
  ) => {
    setPage(1);
    setFilters((prev) => ({ ...prev, [key]: val }));
  };

  const resetFilters = () => {
    setKeywordDraft("");
    setCargoDraft("");
    setPage(1);
    setFilters(DEFAULT_FILTERS);
    router.replace("/questoes");
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const renderFilterFields = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      <div>
        <label className="block text-xs text-[#94A3B8] mb-1.5">Banca</label>
        <select
          value={filters.banca}
          onChange={(e) => updateFilter("banca", e.target.value)}
          className="w-full rounded-2xl bg-[#09182D] border border-white/[0.11] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
        >
          {BANCAS.map((b) => (
            <option key={b} value={b}>
              {b} — Fundação Getulio Vargas
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs text-[#94A3B8] mb-1.5">
          Disciplina (61 canônicas)
        </label>
        <select
          value={filters.discipline}
          onChange={(e) => updateFilter("discipline", e.target.value)}
          className="w-full rounded-2xl bg-[#09182D] border border-white/[0.11] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
        >
          <option value="">Todas as disciplinas</option>
          {CANONICAL_DISCIPLINES.map((d) => (
            <option key={d.name} value={d.name}>
              {d.name} ({formatNumber(d.count)})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs text-[#94A3B8] mb-1.5">Módulo</label>
        <select
          value={filters.module}
          onChange={(e) => updateFilter("module", e.target.value)}
          className="w-full rounded-2xl bg-[#09182D] border border-white/[0.11] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
        >
          <option value="">Todos os módulos</option>
          {MODULES.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs text-[#94A3B8] mb-1.5">
          Formato da Questão
        </label>
        <select
          value={filters.questionType}
          onChange={(e) => updateFilter("questionType", e.target.value)}
          className="w-full rounded-2xl bg-[#09182D] border border-white/[0.11] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
        >
          <option value="">Todos os formatos</option>
          {QUESTION_TYPES.map((qt) => (
            <option key={qt.value} value={qt.value}>
              {qt.label}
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
        <label className="block text-xs text-[#94A3B8] mb-1.5">
          UF / Abrangência
        </label>
        <select
          value={filters.uf}
          onChange={(e) => updateFilter("uf", e.target.value)}
          className="w-full rounded-2xl bg-[#09182D] border border-white/[0.11] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
        >
          <option value="">Todas (BR + 27 UFs)</option>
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
          <option value="">Todos os níveis</option>
          {LEVELS.map((lv) => (
            <option key={lv} value={lv}>
              {lv}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs text-[#94A3B8] mb-1.5">
          Cargo (busca textual)
        </label>
        <input
          type="text"
          placeholder="Ex: Auditor, Juiz, Analista..."
          value={cargoDraft}
          onChange={(e) => setCargoDraft(e.target.value)}
          className="w-full rounded-2xl bg-[#09182D] border border-white/[0.11] px-3.5 py-2.5 text-sm text-white placeholder:text-[#94A3B8]/60 focus:outline-none focus:border-[#0086FF]"
        />
      </div>

      <div className="sm:col-span-2 lg:col-span-4 flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-xs text-[#94A3B8] hover:text-white cursor-pointer select-none">
            <input
              type="checkbox"
              checked={filters.hideAnnulled}
              onChange={(e) => updateFilter("hideAnnulled", e.target.checked)}
              className="rounded accent-[#0086FF] w-4 h-4"
            />
            <span>Ocultar questões anuladas</span>
          </label>

          <label className="inline-flex items-center gap-2 text-xs text-[#94A3B8] hover:text-white cursor-pointer select-none">
            <input
              type="checkbox"
              checked={filters.onlyWithImage}
              onChange={(e) => updateFilter("onlyWithImage", e.target.checked)}
              className="rounded accent-[#0086FF] w-4 h-4"
            />
            <span>Apenas questões com figuras/gráficos</span>
          </label>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Limpar todos os filtros
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#0086FF]">
            Explorador Inteligente
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white mt-1">
            Banco de Questões
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            {loading
              ? "Consultando base oficial no Supabase..."
              : `${formatNumber(total)} questões encontradas`}
          </p>
        </div>

        {/* Filtro de Status do Aluno em Pílula Branca (#FFFFFF) */}
        <div className="overflow-x-auto pb-1 -mx-1 px-1">
          <SegmentedPill
            size="sm"
            options={STUDENT_STATUS_OPTIONS.map((o) => ({
              value: o.value as StudentQuestionStatus,
              label: o.label,
            }))}
            value={filters.status}
            onChange={(val) => updateFilter("status", val)}
          />
        </div>
      </div>

      {/* Barra de Busca no Enunciado + Botão Mobile Bottom Sheet */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            placeholder="Buscar palavra-chave ou expressão no enunciado da questão..."
            value={keywordDraft}
            onChange={(e) => setKeywordDraft(e.target.value)}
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
          <span>Filtros</span>
        </PillButton>
      </div>

      {/* Painel de Filtros Desktop (>= 768px) */}
      <GlassCard variant="glass" className="hidden md:block p-5 mb-8">
        {renderFilterFields()}
      </GlassCard>

      {/* Drawer Deslizante Mobile (< 768px) */}
      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onReset={resetFilters}
      >
        {renderFilterFields()}
      </FilterDrawer>

      {/* Layout Principal com Dock Circular de Vidro Lateral no Desktop (>= 1024px) */}
      <div className="relative flex items-start gap-5">
        <div className="flex-1 min-w-0 space-y-6">
          {loading ? (
            <div className="space-y-5">
              {[1, 2, 3].map((n) => (
                <GlassCard key={n} className="p-6 animate-pulse">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-6 w-16 rounded-full bg-white/10" />
                    <div className="h-6 w-40 rounded-full bg-white/10" />
                  </div>
                  <div className="space-y-2.5 mb-6">
                    <div className="h-4 w-full rounded bg-white/10" />
                    <div className="h-4 w-11/12 rounded bg-white/10" />
                    <div className="h-4 w-3/4 rounded bg-white/10" />
                  </div>
                  <div className="space-y-2.5">
                    {[1, 2, 3, 4].map((alt) => (
                      <div
                        key={alt}
                        className="h-12 w-full rounded-2xl bg-[#09182D]"
                      />
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          ) : errorMsg ? (
            <GlassCard hatch className="p-8 text-center">
              <Filter className="w-8 h-8 text-[#0086FF] mx-auto mb-3" />
              <h3 className="text-base font-semibold text-white mb-1">
                Não foi possível carregar esta consulta
              </h3>
              <p className="text-sm text-[#94A3B8] max-w-md mx-auto mb-4">
                {errorMsg}
              </p>
              <PillButton
                variant="primary"
                size="sm"
                onClick={() => void loadQuestions()}
              >
                Tentar novamente
              </PillButton>
            </GlassCard>
          ) : questions.length === 0 ? (
            <GlassCard hatch className="p-10 text-center">
              <Loader2 className="w-7 h-7 text-[#0086FF] mx-auto mb-3" />
              <h3 className="text-base font-semibold text-white mb-1">
                Nenhuma questão encontrada para esta combinação
              </h3>
              <p className="text-sm text-[#94A3B8] mb-5">
                Experimente remover um dos filtros ou buscar outro termo.
              </p>
              <PillButton variant="primary" size="sm" onClick={resetFilters}>
                Limpar filtros
              </PillButton>
            </GlassCard>
          ) : (
            <>
              {questions.map((q, idx) => (
                <QuestionCard
                  key={q.question_hash}
                  question={q}
                  displayNumber={(page - 1) * PAGE_SIZE + idx + 1}
                  appearances={q.exam_questions}
                />
              ))}

              {/* Paginação */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#94A3B8]">
                  Página <strong className="text-white">{page}</strong> de{" "}
                  <strong className="text-white">
                    {formatNumber(totalPages)}
                  </strong>{" "}
                  ({formatNumber(total)} questões)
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

        {/* Dock Circular de Vidro Fixo na Lateral (Desktop >= 1024px) */}
        <aside className="hidden lg:flex flex-col gap-3 sticky top-24 shrink-0">
          <PillButton
            variant="circle"
            onClick={toggleReadingComfort}
            title="Alternar Conforto de Leitura"
            className={
              readingComfort ? "border-[#0086FF] bg-[#0086FF]/20 text-white" : ""
            }
          >
            <Eye className="w-4 h-4" />
          </PillButton>
          <PillButton
            variant="circle"
            onClick={resetFilters}
            title="Resetar filtros"
          >
            <RotateCcw className="w-4 h-4" />
          </PillButton>
          <Link href="/desempenho" title="Ir para Desempenho">
            <PillButton variant="circle">
              <BarChart3 className="w-4 h-4" />
            </PillButton>
          </Link>
          <PillButton
            variant="circle"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            title="Voltar ao topo"
          >
            <ArrowUp className="w-4 h-4" />
          </PillButton>
        </aside>
      </div>
    </div>
  );
}

export default function QuestoesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-[#94A3B8]">
          Carregando explorador de questões...
        </div>
      }
    >
      <QuestoesExplorerContent />
    </Suspense>
  );
}
