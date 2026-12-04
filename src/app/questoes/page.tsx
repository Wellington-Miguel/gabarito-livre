"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BarChart3,
  Eye,
  Filter,
  Loader2,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { SegmentedPill } from "@/components/ui/SegmentedPill";
import { FilterDrawer } from "@/components/ui/FilterDrawer";
import { QuestionCard } from "@/components/question/QuestionCard";
import {
  BANCAS,
  CANONICAL_DISCIPLINES,
  LEVELS,
  MODULES,
  PLATFORM_STATS,
  QUESTION_TYPES,
  STUDENT_STATUS_OPTIONS,
  UFS,
  YEARS,
} from "@/lib/constants";
import { fetchQuestionsPage } from "@/lib/repositories/data-repository";
import { cn, formatNumber } from "@/lib/utils";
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
    status:
      (searchParams.get("status") as StudentQuestionStatus | null) ?? "all",
  }));

  const [keywordDraft, setKeywordDraft] = useState(filters.keyword);
  const [cargoDraft, setCargoDraft] = useState(filters.cargoQuery);
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [questions, setQuestions] = useState<QuestionWithContext[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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

  const renderFilterSelects = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      <label className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Banca
        </span>
        <select
          value={filters.banca}
          onChange={(e) => updateFilter("banca", e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
        >
          {BANCAS.map((b) => (
            <option key={b} value={b}>
              {b} — Fundação Getulio Vargas
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Disciplina • {PLATFORM_STATS.totalDisciplines} opções
        </span>
        <select
          value={filters.discipline}
          onChange={(e) => updateFilter("discipline", e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
        >
          <option value="">Todas as disciplinas</option>
          {CANONICAL_DISCIPLINES.map((d) => (
            <option key={d.name} value={d.name}>
              {d.name} ({formatNumber(d.count)})
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Módulo
        </span>
        <select
          value={filters.module}
          onChange={(e) => updateFilter("module", e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
        >
          <option value="">Todos os módulos</option>
          {MODULES.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Formato da questão
        </span>
        <select
          value={filters.questionType}
          onChange={(e) => updateFilter("questionType", e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
        >
          <option value="">Todos os formatos</option>
          {QUESTION_TYPES.map((qt) => (
            <option key={qt.value} value={qt.value}>
              {qt.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Ano da prova
        </span>
        <select
          value={filters.year}
          onChange={(e) => updateFilter("year", e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
        >
          <option value="">Todos (2012–2026)</option>
          {YEARS.map((y) => (
            <option key={y} value={String(y)}>
              {y}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          UF / Abrangência
        </span>
        <select
          value={filters.uf}
          onChange={(e) => updateFilter("uf", e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
        >
          <option value="">Todas (BR + 27 UFs)</option>
          {UFS.map((u) => (
            <option key={u.code} value={u.code}>
              {u.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Escolaridade
        </span>
        <select
          value={filters.level}
          onChange={(e) => updateFilter("level", e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
        >
          <option value="">Todos os níveis</option>
          {LEVELS.map((lv) => (
            <option key={lv} value={lv}>
              {lv}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Cargo
        </span>
        <input
          type="text"
          placeholder="Ex: Auditor, Juiz, Analista..."
          value={cargoDraft}
          onChange={(e) => setCargoDraft(e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary"
        />
      </label>

      <div className="sm:col-span-2 lg:col-span-4 flex flex-wrap items-center gap-4 pt-1">
        <label className="inline-flex items-center gap-2 font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.hideAnnulled}
            onChange={(e) => updateFilter("hideAnnulled", e.target.checked)}
            className="rounded-sm accent-light-primary w-4 h-4"
          />
          <span>Ocultar questões anuladas</span>
        </label>

        <label className="inline-flex items-center gap-2 font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.onlyWithImage}
            onChange={(e) => updateFilter("onlyWithImage", e.target.checked)}
            className="rounded-sm accent-light-primary w-4 h-4"
          />
          <span>Apenas questões com figuras/gráficos</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Desktop Deep Cobalt Hero Band */}
      <section className="hidden md:block hero-grid-bg text-dark-on-surface py-10">
        <div className="max-w-[1200px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <span className="anim-up font-label text-label-sm text-dark-secondary uppercase tracking-wider">
              Banco de questões • FGV
            </span>
            <h1 className="anim-up anim-d1 font-display text-display-lg text-dark-on-surface text-balance">
              Encontre a próxima{" "}
              <span className="text-dark-secondary">
                questão que faz diferença.
              </span>
            </h1>
            <p className="anim-up anim-d2 font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Refine sua busca por disciplina, prova e perfil do concurso com
              gabarito auditado e progresso salvo automaticamente.
            </p>
          </div>

          <div className="anim-up anim-d2 lg:col-span-4 border-l-2 border-dark-secondary pl-6 flex flex-col gap-1">
            <span className="font-display text-headline-lg text-dark-on-surface tabular-nums">
              {loading
                ? formatNumber(PLATFORM_STATS.uniqueQuestions)
                : formatNumber(total)}
            </span>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              {loading
                ? "consultando questões oficiais da base..."
                : "questões encontradas com filtros combináveis e progresso salvo neste dispositivo."}
            </p>
          </div>
        </div>
      </section>

      {/* Mobile Compact Header + Filter Trigger */}
      <section className="md:hidden bg-light-surface-container-low border-b border-light-outline-variant px-4 py-3.5 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="px-2.5 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-primary truncate max-w-[190px]">
              {filters.discipline || "Todas as disciplinas"}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums shrink-0">
              {loading ? "..." : `${formatNumber(total)} q.`}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-light-primary" />
            <span>Filtrar</span>
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            placeholder="Buscar palavra-chave no enunciado..."
            value={keywordDraft}
            onChange={(e) => setKeywordDraft(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary"
          />
        </div>

        <div className="overflow-x-auto -mx-1 px-1 pb-0.5">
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
      </section>

      {/* Desktop Section: Busca Avançada (Tinted Surface) */}
      <section className="hidden md:block bg-light-surface-container-low py-10 border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                Busca Avançada
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Monte seu recorte de estudo.
              </h2>
            </div>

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

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-5">
            <div className="relative">
              <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                placeholder="Buscar palavra-chave ou expressão no enunciado da questão..."
                value={keywordDraft}
                onChange={(e) => setKeywordDraft(e.target.value)}
                className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:outline-none focus:border-light-primary"
              />
            </div>

            {renderFilterSelects()}

            <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
              <p className="font-body text-body-md text-light-on-surface-variant">
                {loading
                  ? "Consultando base oficial no Supabase..."
                  : `${formatNumber(total)} questões objetivas com gabaritos auditados.`}
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:border-light-primary transition-colors duration-state-change cursor-pointer"
                >
                  Limpar filtros
                </button>
                <button
                  type="button"
                  onClick={() => void loadQuestions()}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.98] transition-all duration-state-change cursor-pointer"
                >
                  <span>Aplicar filtros</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Mobile Bottom Sheet Filter Drawer */}
      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onReset={resetFilters}
      >
        {renderFilterSelects()}
      </FilterDrawer>

      {/* Interactive Question Solver Section on Clean White Surface */}
      <section className="bg-light-surface-container-lowest py-5 md:py-12 flex-1">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
          <div className="relative flex items-start justify-center gap-6">
            <div className="w-full max-w-4xl space-y-5 sm:space-y-6">
              {loading ? (
                <div className="space-y-5">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8 animate-pulse"
                    >
                      <div className="flex items-center gap-2 mb-4">
                        <div className="h-6 w-16 rounded bg-light-surface-container" />
                        <div className="h-6 w-44 rounded bg-light-surface-container-low" />
                      </div>
                      <div className="space-y-2.5 mb-6">
                        <div className="h-4 w-full rounded bg-light-surface-container-low" />
                        <div className="h-4 w-11/12 rounded bg-light-surface-container-low" />
                        <div className="h-4 w-3/4 rounded bg-light-surface-container-low" />
                      </div>
                      <div className="space-y-2.5">
                        {[1, 2, 3, 4].map((alt) => (
                          <div
                            key={alt}
                            className="h-12 w-full rounded bg-light-surface-container-low"
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : errorMsg ? (
                <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-8 text-center">
                  <Filter className="w-8 h-8 text-light-primary mx-auto mb-3" />
                  <h3 className="font-title text-title-lg text-light-on-surface mb-1">
                    Não foi possível carregar esta consulta
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-md mx-auto mb-5">
                    {errorMsg}
                  </p>
                  <button
                    type="button"
                    onClick={() => void loadQuestions()}
                    className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
                  >
                    Tentar novamente
                  </button>
                </div>
              ) : questions.length === 0 ? (
                <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-10 text-center">
                  <Loader2 className="w-7 h-7 text-light-primary mx-auto mb-3" />
                  <h3 className="font-title text-title-lg text-light-on-surface mb-1">
                    Nenhuma questão encontrada para esta combinação
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant mb-5">
                    Experimente remover um dos filtros ou buscar outro termo.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
                  >
                    Limpar filtros
                  </button>
                </div>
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

                  {/* Pagination Footer */}
                  <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      disabled={page <= 1}
                      onClick={() => {
                        setPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:border-light-primary disabled:opacity-50 disabled:pointer-events-none transition-colors duration-state-change cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Anterior</span>
                    </button>

                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      Página{" "}
                      <strong className="text-light-on-surface">{page}</strong>{" "}
                      de{" "}
                      <strong className="text-light-on-surface">
                        {formatNumber(totalPages)}
                      </strong>
                    </span>

                    <button
                      type="button"
                      disabled={page >= totalPages}
                      onClick={() => {
                        setPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all duration-state-change cursor-pointer"
                    >
                      <span className="sm:hidden">Próxima</span>
                      <span className="hidden sm:inline">Próxima página</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Sticky Side Utility Rail (Desktop >= 1280px) */}
            <aside className="hidden xl:flex flex-col gap-2.5 sticky top-24 shrink-0">
              <button
                type="button"
                onClick={toggleReadingComfort}
                title="Alternar conforto de leitura"
                aria-label="Alternar conforto de leitura"
                className={cn(
                  "w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer",
                  readingComfort
                    ? "border-light-primary bg-light-surface-container text-light-primary"
                    : "border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-primary"
                )}
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={resetFilters}
                title="Resetar filtros"
                aria-label="Resetar filtros"
                className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <Link
                href="/desempenho"
                title="Ir para Desempenho"
                aria-label="Ir para Desempenho"
                className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-primary flex items-center justify-center transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                title="Voltar ao topo"
                aria-label="Voltar ao topo"
                className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function QuestoesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1200px] mx-auto px-4 py-16 text-center font-body text-body-md text-light-on-surface-variant">
          Carregando explorador de questões...
        </div>
      }
    >
      <QuestoesExplorerContent />
    </Suspense>
  );
}
