"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  FileCheck2,
  FileText,
  Play,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { FilterDrawer } from "@/components/ui/FilterDrawer";
import {
  ACTIVE_SIMULADO_KEY,
  type ActiveSimuladoSnapshot,
  BANCAS,
  LEVELS,
  PLATFORM_STATS,
  QUESTION_TYPES,
  UFS,
  YEARS,
} from "@/lib/constants";
import { fetchExamsPage } from "@/lib/repositories/data-repository";
import {
  formatDuration,
  formatNumber,
  getQuestionTypeLabel,
} from "@/lib/utils";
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
  const [activeSimulado, setActiveSimulado] =
    useState<ActiveSimuladoSnapshot | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ACTIVE_SIMULADO_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ActiveSimuladoSnapshot;
        if (parsed && parsed.examId && parsed.totalQuestions > 0) {
          setActiveSimulado(parsed);
        }
      }
    } catch {
      // ignore invalid storage
    }
  }, []);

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

  const renderDrawerFilters = () => (
    <div className="space-y-3.5">
      <label className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Banca
        </span>
        <select
          value={filters.banca}
          onChange={(e) => updateFilter("banca", e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface"
        >
          {BANCAS.map((b) => (
            <option key={b} value={b}>
              {b}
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
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface"
        >
          <option value="">Todas as UFs</option>
          {UFS.map((u) => (
            <option key={u.code} value={u.code}>
              {u.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Ano
        </span>
        <select
          value={filters.year}
          onChange={(e) => updateFilter("year", e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface"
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
          Escolaridade
        </span>
        <select
          value={filters.level}
          onChange={(e) => updateFilter("level", e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface"
        >
          <option value="">Todas</option>
          {LEVELS.map((lv) => (
            <option key={lv} value={lv}>
              {lv}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          Formato
        </span>
        <select
          value={filters.questionType}
          onChange={(e) => updateFilter("questionType", e.target.value)}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface"
        >
          <option value="">Todos os formatos</option>
          {QUESTION_TYPES.map((qt) => (
            <option key={qt.value} value={qt.value}>
              {qt.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );

  const activePct = activeSimulado
    ? Math.round(
        (activeSimulado.answeredCount /
          Math.max(1, activeSimulado.totalQuestions)) *
          100
      )
    : 0;

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Desktop Deep Cobalt Hero Band */}
      <section className="hidden md:block hero-grid-bg text-dark-on-surface py-12">
        <div className="max-w-[1200px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="anim-up font-label text-label-sm text-dark-secondary uppercase tracking-wider">
              Provas reais da FGV • 2012–2026
            </span>
            <h1 className="anim-up anim-d1 font-display text-display-lg text-dark-on-surface text-balance">
              Treine no ritmo da prova que você vai{" "}
              <span className="text-dark-secondary">enfrentar.</span>
            </h1>
            <p className="anim-up anim-d2 font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Acesse {formatNumber(PLATFORM_STATS.totalExams)} cadernos reais da
              FGV. Escolha por ano, órgão e cargo, e faça cada prova com
              cronômetro e gabarito auditado.
            </p>
            <div className="anim-up anim-d2 flex flex-wrap items-center gap-6 pt-1">
              <span className="inline-flex items-center gap-2 font-body text-body-md text-dark-on-surface-variant">
                <Clock className="w-[18px] h-[18px] text-dark-secondary" />
                Tempo de prova oficial
              </span>
              <span className="inline-flex items-center gap-2 font-body text-body-md text-dark-on-surface-variant">
                <Check className="w-[18px] h-[18px] text-dark-secondary" />
                Gabaritos conferidos
              </span>
            </div>
          </div>

          <article className="anim-up anim-d2 lg:col-span-5 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                  Acervo Completo
                </span>
                <span className="font-display text-headline-lg text-light-on-surface tabular-nums">
                  {formatNumber(PLATFORM_STATS.totalExams)}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  cadernos reais para praticar
                </span>
              </div>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low text-light-primary">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </span>
            </div>
            <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-light-surface-container-low font-label text-label-sm text-light-on-surface">
                  Ano
                </span>
                <span className="px-2.5 py-0.5 rounded bg-light-surface-container-low font-label text-label-sm text-light-on-surface">
                  UF
                </span>
                <span className="px-2.5 py-0.5 rounded bg-light-surface-container-low font-label text-label-sm text-light-on-surface">
                  Cargo
                </span>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                sem perder tempo
              </span>
            </div>
          </article>
        </div>
      </section>

      {/* Search + Filters + Real Active Simulado Banner (Tinted Surface) */}
      <section className="bg-light-surface-container-low py-5 md:py-10 border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col gap-4 sm:gap-6">
          {/* Mobile Heading */}
          <div className="md:hidden flex items-center justify-between gap-2">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Provas &amp; Simulados
            </h1>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-light-primary" />
              <span>Filtrar</span>
            </button>
          </div>

          {/* Desktop Heading */}
          <div className="hidden md:flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                Acervo de Provas
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Encontre seu próximo caderno
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {(filters.year ||
                filters.uf ||
                filters.level ||
                filters.questionType ||
                filters.search) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Limpar filtros</span>
                </button>
              )}
              <span className="px-3 py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                {loading
                  ? `${formatNumber(PLATFORM_STATS.totalExams)} cadernos`
                  : `${formatNumber(total)} cadernos disponíveis`}
              </span>
            </div>
          </div>

          {/* Search & Desktop Selects */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <label className="lg:col-span-5 relative">
              <span className="sr-only">Buscar prova</span>
              <Search className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchDraft}
                onChange={(e) => setSearchDraft(e.target.value)}
                placeholder="Buscar por órgão, cargo ou ano (ex.: TJ-SP, Auditor)..."
                className="w-full pl-10 pr-4 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary"
              />
            </label>

            <select
              aria-label="UF"
              value={filters.uf}
              onChange={(e) => updateFilter("uf", e.target.value)}
              className="hidden md:block lg:col-span-2 rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
            >
              <option value="">Todas as UFs</option>
              {UFS.map((u) => (
                <option key={u.code} value={u.code}>
                  {u.name}
                </option>
              ))}
            </select>

            <select
              aria-label="Ano"
              value={filters.year}
              onChange={(e) => updateFilter("year", e.target.value)}
              className="hidden md:block lg:col-span-2 rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
            >
              <option value="">Todos os anos</option>
              {YEARS.map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>

            <select
              aria-label="Escolaridade"
              value={filters.level}
              onChange={(e) => updateFilter("level", e.target.value)}
              className="hidden md:block lg:col-span-1 rounded bg-light-surface-container-lowest border border-light-outline-variant px-2.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
            >
              <option value="">Nível</option>
              {LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>

            <select
              aria-label="Formato"
              value={filters.questionType}
              onChange={(e) => updateFilter("questionType", e.target.value)}
              className="hidden md:block lg:col-span-2 rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
            >
              <option value="">Formato</option>
              {QUESTION_TYPES.map((qt) => (
                <option key={qt.value} value={qt.value}>
                  {qt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Simulado em Andamento (apenas quando houver sessão real salva localmente) */}
          {activeSimulado && (
            <article className="bg-light-surface-container-lowest border border-light-primary rounded-md p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between sm:justify-start gap-2.5">
                  <span className="px-2.5 py-0.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm">
                    Em andamento
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {formatDuration(activeSimulado.elapsedSeconds)} decorridos
                  </span>
                </div>
                <h3 className="font-title sm:font-headline text-title-md sm:text-headline-md text-light-on-surface">
                  {activeSimulado.cargoTitle} ({activeSimulado.year})
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  {activeSimulado.answeredCount} de{" "}
                  {activeSimulado.totalQuestions} questões respondidas (
                  {activePct}% concluído)
                </p>
              </div>
              <Link
                href={`/provas/${encodeURIComponent(activeSimulado.examId)}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.98] transition-all duration-state-change shrink-0"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Continuar simulado</span>
              </Link>
            </article>
          )}
        </div>
      </section>

      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Filtrar Provas"
        onReset={resetFilters}
      >
        {renderDrawerFilters()}
      </FilterDrawer>

      {/* Cadernos Reais Grid on White Surface */}
      <section className="bg-light-surface-container-lowest py-6 md:py-12 flex-1">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 h-44 animate-pulse"
                >
                  <div className="h-4 w-28 rounded bg-light-surface-container mb-4" />
                  <div className="h-5 w-3/4 rounded bg-light-surface-container-low mb-2" />
                  <div className="h-4 w-1/2 rounded bg-light-surface-container-low" />
                </div>
              ))}
            </div>
          ) : errorMsg ? (
            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-8 text-center">
              <FileCheck2 className="w-8 h-8 text-light-primary mx-auto mb-3" />
              <h3 className="font-title text-title-lg text-light-on-surface mb-1">
                Não foi possível carregar o catálogo
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md mx-auto mb-5">
                {errorMsg}
              </p>
              <button
                type="button"
                onClick={() => void loadExams()}
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
              >
                Tentar novamente
              </button>
            </div>
          ) : exams.length === 0 ? (
            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-10 text-center">
              <h3 className="font-title text-title-lg text-light-on-surface mb-1">
                Nenhuma prova encontrada
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant mb-5">
                Ajuste o ano, estado ou termo de busca para visualizar mais
                cadernos.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
              >
                Mostrar todas as provas
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
                {exams.map((exam) => (
                  <article
                    key={exam.exam_id}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-6 flex flex-col justify-between gap-3.5 sm:gap-4 h-full hover:-translate-y-1 hover:border-light-primary transition-all duration-state-change"
                  >
                    <header className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-sm text-light-primary">
                          {exam.uf} • Nível {exam.level}
                        </span>
                        <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                          {exam.year}
                        </span>
                      </div>
                      <h3 className="font-title text-title-md sm:text-title-lg text-light-on-surface line-clamp-2">
                        {exam.cargo_title}
                      </h3>
                    </header>

                    <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2">
                      {exam.concurso_title} •{" "}
                      {getQuestionTypeLabel(exam.question_type)}
                    </p>

                    <footer className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-4">
                      <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                        {exam.total_questions} questões
                      </span>
                      <Link
                        href={`/provas/${encodeURIComponent(exam.exam_id)}`}
                        className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded bg-light-primary text-light-on-primary font-label text-label-sm sm:text-label-lg hover:bg-light-primary-container active:scale-[0.98] transition-all duration-state-change"
                      >
                        <span className="sm:hidden">Iniciar</span>
                        <span className="hidden sm:inline">
                          Iniciar simulado
                        </span>
                      </Link>
                    </footer>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-8 pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:border-light-primary disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  Página{" "}
                  <strong className="text-light-on-surface">{page}</strong> de{" "}
                  <strong className="text-light-on-surface">
                    {formatNumber(totalPages)}
                  </strong>{" "}
                  ({formatNumber(total)} provas)
                </span>

                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                >
                  <span>Próxima</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default function ProvasPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1200px] mx-auto px-4 py-16 text-center font-body text-body-md text-light-on-surface-variant">
          Carregando catálogo de provas...
        </div>
      }
    >
      <ProvasCatalogContent />
    </Suspense>
  );
}
