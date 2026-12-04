"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  FileCheck2,
  BarChart3,
  Home,
  Cloud,
  Laptop,
  LogOut,
  KeyRound,
  CheckCircle2,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";
import { useStudy } from "@/providers/study-provider";
import {
  saveRuntimeSupabaseConfig,
  getSupabaseConfig,
} from "@/lib/supabase/client";

const DESKTOP_NAV_ITEMS = [
  { href: "/", label: "Início" },
  { href: "/materiais", label: "Materiais" },
  { href: "/bancas", label: "Banca em Foco" },
  { href: "/questoes", label: "Questões" },
  { href: "/provas", label: "Provas & Simulados" },
  { href: "/desempenho", label: "Desempenho" },
];

const MOBILE_NAV_ITEMS = [
  { href: "/", label: "Início", icon: Home },
  { href: "/questoes", label: "Questões", icon: BookOpen },
  { href: "/provas", label: "Provas", icon: FileCheck2 },
  { href: "/desempenho", label: "Desempenho", icon: BarChart3 },
];

export function Navigation() {
  const pathname = usePathname();
  const { user, answersList, syncing, signOut, refreshConnection } = useStudy();
  const [configOpen, setConfigOpen] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [urlInput, setUrlInput] = useState(
    "https://wxbtsbsfwkzggnvfnega.supabase.co"
  );
  const [keyInput, setKeyInput] = useState("");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const cfg = getSupabaseConfig();
    setConfigured(cfg.configured);
    setUrlInput(cfg.url);
    setKeyInput(cfg.configured ? cfg.publishableKey : "");
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      window.localStorage.setItem(
        "gabarito_livre_theme",
        nextDark ? "dark" : "light"
      );
    } catch {
      // ignore storage errors
    }
  };

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyInput.trim()) return;
    saveRuntimeSupabaseConfig(urlInput.trim(), keyInput.trim());
    setConfigured(true);
    setConfigOpen(false);
    refreshConnection();
  };

  return (
    <>
      {/* Clean Light Top Navbar */}
      <header className="sticky top-0 z-30 w-full bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-2 lg:gap-4">
          <Link
            href="/"
            className="shrink-0 transition-transform duration-state-change hover:scale-[1.02]"
          >
            <BrandLogo />
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 min-w-0"
          >
            {DESKTOP_NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "px-2 lg:px-3 py-1.5 rounded font-label text-label-sm lg:text-label-lg whitespace-nowrap transition-colors duration-state-change",
                    active
                      ? "bg-light-surface-container text-light-primary"
                      : "text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              title={isDark ? "Mudar para modo claro" : "Mudar para modo escuro"}
              aria-label={isDark ? "Mudar para modo claro" : "Mudar para modo escuro"}
              className="w-8 h-8 md:w-9 md:h-9 rounded bg-light-surface-container-low hover:bg-light-surface-container border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {!configured && (
              <button
                type="button"
                onClick={() => setConfigOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-sm bg-on-warning-container text-on-warning border border-warning/40 hover:border-warning cursor-pointer transition-colors"
                title="Configurar NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Conectar Chave</span>
              </button>
            )}

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/desempenho"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface hover:border-light-primary transition-colors tabular-nums"
                  title="Sincronizado na nuvem"
                >
                  <Cloud
                    className={cn(
                      "w-3.5 h-3.5 text-success",
                      syncing && "animate-pulse text-light-primary"
                    )}
                  />
                  <span className="hidden sm:inline max-w-[110px] truncate font-label text-label-sm">
                    {user.email?.split("@")[0] ?? "Estudante"}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-light-surface-container text-light-primary font-semibold text-xs">
                    {answersList.length}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="w-8 h-8 md:w-9 md:h-9 rounded bg-light-surface-container-lowest hover:bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer transition-colors"
                  title="Sair da conta"
                  aria-label="Sair da conta"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 sm:gap-2.5">
                <Link
                  href="/desempenho"
                  className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface-variant hover:border-light-primary hover:text-light-on-surface transition-colors tabular-nums"
                  title="Salvo neste dispositivo"
                >
                  <Laptop className="hidden sm:inline w-3.5 h-3.5 text-light-primary" />
                  <span className="hidden sm:inline">
                    Local: {answersList.length}
                  </span>
                  <span className="sm:hidden">{answersList.length}</span>
                </Link>
                <Link
                  href="/login"
                  className="hidden sm:inline-flex px-2.5 py-1.5 font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change"
                >
                  Entrar
                </Link>
                <Link
                  href="/login"
                  className="sm:hidden inline-flex items-center justify-center px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm active:scale-[0.98] transition-transform duration-state-change"
                >
                  Entrar
                </Link>
                <Link
                  href="/login?mode=signup"
                  className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.98] transition-all duration-state-change"
                >
                  Criar conta
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Aviso caso a chave publishable não esteja configurada */}
        {!configured && (
          <div className="bg-light-surface-container-low border-t border-light-outline-variant px-4 py-2 text-xs text-light-on-surface-variant flex flex-wrap items-center justify-center gap-2">
            <span>
              Para consultar as{" "}
              <strong className="text-light-on-surface">58.336 questões</strong>{" "}
              e <strong className="text-light-on-surface">1.499 provas</strong>{" "}
              em tempo real, defina{" "}
              <code className="text-light-primary font-mono">
                NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
              </code>{" "}
              em <code className="text-light-on-surface font-mono">.env.local</code> ou
            </span>
            <button
              type="button"
              onClick={() => setConfigOpen(true)}
              className="text-light-primary hover:underline font-semibold cursor-pointer"
            >
              cole sua sb_publishable_... aqui
            </button>
          </div>
        )}
      </header>

      {/* Modal de conexão rápida da chave pública */}
      {configOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-light-primary" />
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Conectar Supabase Público
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setConfigOpen(false)}
                className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                aria-label="Fechar modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant mb-4">
              Informe sua chave pública (
              <code className="font-mono text-light-on-surface">
                sb_publishable_...
              </code>
              ). Nunca utilize chaves secretas (
              <code className="font-mono text-light-error">sb_secret_...</code>
              ). Para persistir no servidor, adicione também ao arquivo{" "}
              <code className="font-mono text-light-primary">.env.local</code>.
            </p>
            <form onSubmit={handleSaveKey} className="space-y-3.5">
              <div>
                <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                  NEXT_PUBLIC_SUPABASE_URL
                </label>
                <input
                  type="url"
                  required
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>
              <div>
                <label className="block font-label text-label-sm text-light-on-surface-variant mb-1">
                  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
                </label>
                <input
                  type="text"
                  required
                  placeholder="sb_publishable_..."
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-mono text-mono-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfigOpen(false)}
                  className="px-4 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:border-light-primary cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Salvar e Conectar</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fixed Mobile Bottom Navigation (< 768px) */}
      <nav
        aria-label="Navegação mobile"
        className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-light-surface-container-lowest border-t border-light-outline-variant"
      >
        <div className="grid grid-cols-4 h-16">
          {MOBILE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 transition-colors duration-state-change",
                  active
                    ? "text-light-primary"
                    : "text-light-on-surface-variant hover:text-light-on-surface"
                )}
              >
                <Icon
                  className={cn("w-5 h-5", active && "stroke-[2.3]")}
                  aria-hidden="true"
                />
                <span className="font-label text-label-sm">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
