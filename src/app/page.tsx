"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ListChecks,
  Target,
  TrendingUp,
  XCircle,
} from "lucide-react";
import {
  CANONICAL_DISCIPLINES,
  LEVELS,
  PLATFORM_STATS,
  UFS,
  YEARS,
} from "@/lib/constants";
import { cn, formatNumber, formatRelativeDate } from "@/lib/utils";
import { useStudy } from "@/providers/study-provider";

const STUDY_PATHS = [
  {
    step: "01",
    title: "Revisar a teoria",
    mobileTitle: "Revisar a teoria",
    description:
      "Resumos, mapas mentais, leis grifadas e apostilas organizados por disciplina.",
    cta: "Ver materiais",
    mobileCta: "Ver materiais →",
    href: "/materiais",
    icon: BookOpen,
  },
  {
    step: "02",
    title: "Resolver questões",
    mobileTitle: "Resolver questões",
    description:
      "Pratique com questões reais da FGV e filtre pelo assunto que quer dominar.",
    cta: "Abrir banco de questões",
    mobileCta: "Abrir banco →",
    href: "/questoes",
    icon: ListChecks,
  },
  {
    step: "03",
    title: "Fazer um simulado",
    mobileTitle: "Fazer simulado",
    description:
      "Treine com cadernos de provas reais e cronômetro, no seu ritmo.",
    cta: "Ver provas e simulados",
    mobileCta: "Ver provas →",
    href: "/provas",
    icon: Clock,
  },
  {
    step: "04",
    title: "Conhecer a banca",
    mobileTitle: "Conhecer a banca",
    description:
      "Entenda como a sua examinadora cobra os conteúdos e o que priorizar.",
    cta: "Explorar as bancas",
    mobileCta: "Explorar →",
    href: "/bancas",
    icon: Target,
  },
] as const;

export default function HomePage() {
  const router = useRouter();
  const { answersList, user } = useStudy();

  const [quickMode, setQuickMode] = useState<"questoes" | "provas">("questoes");
  const [quickDiscipline, setQuickDiscipline] = useState("");
  const [quickYear, setQuickYear] = useState("");
  const [quickLevel, setQuickLevel] = useState("");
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
      const qs = params.toString();
      router.push(qs ? `/questoes?${qs}` : "/questoes");
    } else {
      if (quickYear) params.set("year", quickYear);
      if (quickLevel) params.set("level", quickLevel);
      if (quickUf) params.set("uf", quickUf);
      const qs = params.toString();
      router.push(qs ? `/provas?${qs}` : "/provas");
    }
  };

  return (
    <div className="w-full flex flex-col">
      {/* Section 1: Deep Cobalt Hero Band + Floating White Practice Card */}
      <section className="hero-grid-bg text-dark-on-surface">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-7 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <h1 className="anim-up font-display text-display-lg-mobile sm:text-display-lg text-dark-on-surface text-balance">
              Estude para concursos.
              <br />
              <span className="text-dark-secondary">No seu ritmo.</span>
            </h1>

            <p className="anim-up anim-d1 font-body text-body-md sm:text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Resolva questões reais da FGV, revise a teoria e faça simulados.
              Escolha por onde começar, sem precisar criar conta.
            </p>

            <div className="anim-up anim-d2 hidden sm:block">
              <a
                href="#caminhos"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-dark-on-surface underline underline-offset-4 hover:text-dark-secondary transition-colors duration-state-change"
              >
                <span>Ver caminhos de estudo</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="anim-up anim-d3 pt-5 sm:pt-6 mt-1 sm:mt-2 border-t border-dark-outline-variant grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <p className="font-display text-headline-md sm:text-headline-lg text-dark-on-surface tabular-nums">
                  {formatNumber(PLATFORM_STATS.uniqueQuestions)}
                </p>
                <p className="font-label text-label-sm text-dark-on-surface-variant">
                  questões únicas
                </p>
              </div>
              <div>
                <p className="font-display text-headline-md sm:text-headline-lg text-dark-on-surface tabular-nums">
                  {formatNumber(PLATFORM_STATS.totalExams)}
                </p>
                <p className="font-label text-label-sm text-dark-on-surface-variant">
                  cadernos reais da FGV
                </p>
              </div>
              <div>
                <p className="font-display text-headline-md sm:text-headline-lg text-dark-on-surface tabular-nums">
                  {PLATFORM_STATS.totalDisciplines}
                </p>
                <p className="font-label text-label-sm text-dark-on-surface-variant">
                  disciplinas
                </p>
              </div>
            </div>
          </div>

          {/* Floating White Quick-Start Card */}
          <div className="lg:col-span-5 anim-up anim-d2">
            <article className="bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-md p-4 sm:p-6 flex flex-col gap-4 sm:gap-5 hover:-translate-y-0.5 transition-transform duration-state-change shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-low text-light-primary">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="sm:hidden font-title text-title-lg text-light-on-surface">
                  Comece a praticar
                </h2>
                <span className="font-mono text-mono-md text-light-on-surface-variant">
                  FGV • 2012–2026
                </span>
              </div>

              <div className="hidden sm:block">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Comece a praticar
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Escolha o que quer estudar agora.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Modo de prática"
                className="grid grid-cols-2 p-1 rounded bg-light-surface-container-low border border-light-outline-variant gap-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={quickMode === "questoes"}
                  onClick={() => setQuickMode("questoes")}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-sm font-label text-label-lg transition-colors duration-state-change cursor-pointer",
                    quickMode === "questoes"
                      ? "bg-light-surface-container-lowest text-light-primary border border-light-outline-variant"
                      : "text-light-on-surface-variant hover:text-light-on-surface border border-transparent"
                  )}
                >
                  <ListChecks className="hidden sm:inline w-4 h-4" aria-hidden="true" />
                  <span>Questões</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={quickMode === "provas"}
                  onClick={() => setQuickMode("provas")}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-sm font-label text-label-lg transition-colors duration-state-change cursor-pointer",
                    quickMode === "provas"
                      ? "bg-light-surface-container-lowest text-light-primary border border-light-outline-variant"
                      : "text-light-on-surface-variant hover:text-light-on-surface border border-transparent"
                  )}
                >
                  <Clock className="hidden sm:inline w-4 h-4" aria-hidden="true" />
                  <span>Simulados</span>
                </button>
              </div>

              {quickMode === "questoes" ? (
                <div className="flex flex-col gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Disciplina
                    </span>
                    <select
                      value={quickDiscipline}
                      onChange={(e) => setQuickDiscipline(e.target.value)}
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

                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Ano da prova
                      </span>
                      <select
                        value={quickYear}
                        onChange={(e) => setQuickYear(e.target.value)}
                        className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                      >
                        <option value="">Todos os anos</option>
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
                        value={quickLevel}
                        onChange={(e) => setQuickLevel(e.target.value)}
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
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Unidade Federativa (UF)
                    </span>
                    <select
                      value={quickUf}
                      onChange={(e) => setQuickUf(e.target.value)}
                      className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    >
                      <option value="">Nacional + Todos os Estados</option>
                      {UFS.map((u) => (
                        <option key={u.code} value={u.code}>
                          {u.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Ano do edital
                      </span>
                      <select
                        value={quickYear}
                        onChange={(e) => setQuickYear(e.target.value)}
                        className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                      >
                        <option value="">Todos os anos</option>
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
                        value={quickLevel}
                        onChange={(e) => setQuickLevel(e.target.value)}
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
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleQuickLaunch}
                className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.98] transition-all duration-state-change cursor-pointer"
              >
                <span>
                  {quickMode === "questoes"
                    ? "Resolver questões"
                    : "Explorar simulados"}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* Section 2: "O que vamos estudar hoje?" (Numbered Study Trail 01..04 on White Surface) */}
      <section
        id="caminhos"
        className="bg-light-surface-container-lowest py-7 sm:py-14 border-b border-light-outline-variant"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col gap-5 sm:gap-8">
          <div className="anim-up flex flex-col gap-1">
            <h2 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
              O que vamos estudar hoje?
            </h2>
            <p className="hidden sm:block font-body text-body-md text-light-on-surface-variant">
              Escolha um caminho para a sua próxima sessão.
            </p>
          </div>

          <div className="anim-up anim-d1 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
            {STUDY_PATHS.map((path) => {
              const Icon = path.icon;
              return (
                <Link
                  key={path.step}
                  href={path.href}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 sm:p-6 flex flex-col justify-between gap-2 sm:gap-5 h-full hover:-translate-y-1 hover:border-light-primary transition-all duration-state-change"
                >
                  <div className="flex flex-col gap-2 sm:gap-3">
                    <div className="flex items-center justify-between">
                      <span className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-low text-light-primary">
                        <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-mono-md text-light-on-surface-variant">
                        {path.step}
                      </span>
                    </div>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      <span className="sm:hidden">{path.mobileTitle}</span>
                      <span className="hidden sm:inline">{path.title}</span>
                    </h3>
                    <p className="hidden sm:block font-body text-body-md text-light-on-surface-variant">
                      {path.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-between font-label text-label-sm text-light-primary">
                    <span className="sm:hidden">{path.mobileCta}</span>
                    <span className="hidden sm:inline">{path.cta}</span>
                    <ArrowRight
                      className="hidden sm:inline w-4 h-4"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: "Encontre sua disciplina" (Tinted Surface with Right-Aligned Counts) */}
      <section className="bg-light-surface-container-low py-7 sm:py-14 border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3 sm:gap-4">
            <div className="flex items-center justify-between lg:block">
              <h2 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface text-balance">
                Encontre sua disciplina
              </h2>
              <Link
                href="/questoes"
                className="lg:hidden font-label text-label-sm text-light-primary hover:underline"
              >
                Ver {PLATFORM_STATS.totalDisciplines}
              </Link>
            </div>
            <p className="hidden sm:block font-body text-body-md text-light-on-surface-variant text-pretty">
              Comece pelas matérias mais frequentes no banco de questões da FGV.
            </p>
            <div className="hidden lg:block">
              <Link
                href="/questoes"
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary transition-colors duration-state-change"
              >
                <span>Ver as {PLATFORM_STATS.totalDisciplines} disciplinas</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md divide-y divide-light-outline-variant overflow-hidden">
            {CANONICAL_DISCIPLINES.slice(0, 8).map((disc) => (
              <Link
                key={disc.name}
                href={`/questoes?discipline=${encodeURIComponent(disc.name)}`}
                className="px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-4 hover:bg-light-surface-container-low transition-colors duration-state-change group"
              >
                <span className="font-title text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                  {disc.name}
                </span>
                <span className="inline-flex items-center gap-2 sm:gap-3 font-mono text-mono-md text-light-on-surface-variant tabular-nums shrink-0">
                  <span>
                    {formatNumber(disc.count)}
                    <span className="hidden sm:inline"> questões</span>
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-primary transition-colors"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: "Acompanhe sua evolução" Banner + Real Local/Cloud Activity */}
      <section className="bg-light-surface-container-lowest py-8 sm:py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
          <article className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6">
              <div className="flex items-start sm:items-center gap-4">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-primary shrink-0">
                  <TrendingUp className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-title text-title-md text-light-on-surface">
                    Acompanhe sua evolução
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {answersList.length > 0 ? (
                      <>
                        Você já respondeu{" "}
                        <strong className="text-light-on-surface tabular-nums">
                          {formatNumber(answersList.length)}{" "}
                          {answersList.length === 1 ? "questão" : "questões"}
                        </strong>{" "}
                        com{" "}
                        <strong className="text-light-primary tabular-nums">
                          {accuracy}% de acerto
                        </strong>{" "}
                        • Salvo {user ? "na nuvem" : "neste dispositivo"}.
                      </>
                    ) : (
                      "Veja sua taxa de acertos, seu histórico e o que vale revisar."
                    )}
                  </p>
                </div>
              </div>

              <Link
                href="/desempenho"
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary transition-colors duration-state-change"
              >
                <span>Ver desempenho</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {answersList.length > 0 && (
              <div className="pt-4 border-t border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {answersList.slice(0, 3).map((item) => (
                  <div
                    key={item.question_hash}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded px-3.5 py-2.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {item.is_correct ? (
                        <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-light-error shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="font-label text-label-sm text-light-on-surface truncate">
                          {item.discipline ??
                            `Questão #${item.question_hash.slice(0, 6)}`}
                        </p>
                        <p className="text-[11px] text-light-on-surface-variant">
                          {formatRelativeDate(item.answered_at)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "font-mono text-mono-md tabular-nums shrink-0",
                        item.is_correct
                          ? "text-on-success"
                          : "text-light-on-error-container"
                      )}
                    >
                      Alt. {item.selected_option}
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
