"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  FileCheck2,
  BarChart3,
  Home,
  User,
  Cloud,
  HardDrive,
  LogOut,
  KeyRound,
  CheckCircle2,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { PillButton } from "@/components/ui/PillButton";
import { cn } from "@/lib/utils";
import { useStudy } from "@/providers/study-provider";
import {
  isSupabaseConfigured,
  saveRuntimeSupabaseConfig,
  getSupabaseConfig,
} from "@/lib/supabase/client";

const NAV_ITEMS = [
  { href: "/", label: "Início", icon: Home },
  { href: "/questoes", label: "Questões", icon: BookOpen },
  { href: "/provas", label: "Provas & Simulados", icon: FileCheck2 },
  { href: "/desempenho", label: "Desempenho", icon: BarChart3 },
];

export function Navigation() {
  const pathname = usePathname();
  const { user, answersList, syncing, signOut, refreshConnection } = useStudy();
  const [configOpen, setConfigOpen] = useState(false);
  const configured = isSupabaseConfigured();
  const currentCfg = getSupabaseConfig();
  const [urlInput, setUrlInput] = useState(currentCfg.url);
  const [keyInput, setKeyInput] = useState(
    configured ? currentCfg.publishableKey : ""
  );

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyInput.trim()) return;
    saveRuntimeSupabaseConfig(urlInput.trim(), keyInput.trim());
    setConfigOpen(false);
    refreshConnection();
  };

  return (
    <>
      {/* Top Translucent Navbar (estilo Noma) */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#020202]/75 border-b border-white/[0.09]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0">
            <BrandLogo />
          </Link>

          <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.03] border border-white/[0.08] p-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-sm transition-all duration-200",
                    active
                      ? "bg-[#FFFFFF] text-[#020202] font-medium shadow-[0_4px_14px_rgba(255,255,255,0.18)]"
                      : "text-[#94A3B8] hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            {!configured && (
              <button
                type="button"
                onClick={() => setConfigOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-amber-500/15 text-amber-300 border border-amber-400/30 hover:bg-amber-500/25 cursor-pointer"
                title="Configurar NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Conectar Chave</span>
              </button>
            )}

            {/* Indicador Híbrido (Visitante LocalStorage vs Cloud Sync) */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/desempenho"
                  className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F1B31]/80 border border-white/[0.12] text-xs text-white/90 hover:border-[#0086FF]/45"
                >
                  <Cloud
                    className={cn(
                      "w-3.5 h-3.5 text-[#10B981]",
                      syncing && "animate-pulse text-[#0086FF]"
                    )}
                  />
                  <span className="max-w-[140px] truncate">
                    {user.email?.split("@")[0] ?? "Estudante"}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[#0086FF]/20 text-[#92DEFF] font-semibold">
                    {answersList.length}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] flex items-center justify-center text-[#94A3B8] hover:text-white cursor-pointer"
                  title="Sair da conta"
                  aria-label="Sair da conta"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/desempenho"
                  className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs text-[#94A3B8] hover:text-white"
                  title="Modo Visitante: progresso salvo neste navegador"
                >
                  <HardDrive className="w-3.5 h-3.5 text-[#0086FF]" />
                  <span>Local: {answersList.length}</span>
                </Link>
                <Link
                  href="/login"
                  className="hidden sm:inline-flex text-sm text-[#94A3B8] hover:text-white px-2.5 py-1.5 transition-colors"
                >
                  Entrar
                </Link>
                <Link href="/login?mode=signup">
                  <PillButton variant="primary" size="sm">
                    Criar conta
                  </PillButton>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Aviso elegante caso a chave publishable ainda não tenha sido colada */}
        {!configured && (
          <div className="bg-[#09182D]/95 border-t border-[#0086FF]/25 px-4 py-2 text-xs text-[#94A3B8] flex flex-wrap items-center justify-center gap-2">
            <span>
              Para consultar as <strong className="text-white">58.336 questões</strong> e{" "}
              <strong className="text-white">1.499 provas</strong> em tempo real, defina{" "}
              <code className="text-[#92DEFF]">NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> em{" "}
              <code className="text-white">.env.local</code> ou
            </span>
            <button
              type="button"
              onClick={() => setConfigOpen(true)}
              className="text-[#0086FF] hover:underline font-medium cursor-pointer"
            >
              cole sua sb_publishable_... aqui
            </button>
          </div>
        )}
      </header>

      {/* Modal rápido de conexão de chave pública (caso não esteja em .env.local) */}
      {configOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020202]/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-3xl bg-[#0F1B31]/95 backdrop-blur-2xl border border-white/[0.14] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-[#0086FF]" />
                <h3 className="text-lg font-semibold text-white">
                  Conectar Supabase Público
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setConfigOpen(false)}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
              Informe sua chave pública (<code className="text-white">sb_publishable_...</code>).
              Nunca utilize chaves secretas (<code className="text-red-400">sb_secret_...</code>).
              Para persistir no servidor, adicione também ao arquivo{" "}
              <code className="text-[#92DEFF]">.env.local</code>.
            </p>
            <form onSubmit={handleSaveKey} className="space-y-3.5">
              <div>
                <label className="block text-xs text-[#94A3B8] mb-1">
                  NEXT_PUBLIC_SUPABASE_URL
                </label>
                <input
                  type="url"
                  required
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="w-full rounded-2xl bg-[#09182D] border border-white/[0.12] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#0086FF]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#94A3B8] mb-1">
                  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
                </label>
                <input
                  type="text"
                  required
                  placeholder="sb_publishable_..."
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  className="w-full rounded-2xl bg-[#09182D] border border-white/[0.12] px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-[#0086FF]"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <PillButton
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setConfigOpen(false)}
                >
                  Cancelar
                </PillButton>
                <PillButton type="submit" variant="primary" size="sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Salvar e Conectar
                </PillButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Bottom Glass Bar (< 768px) */}
      <nav className="fixed bottom-0 inset-x-0 z-40 md:hidden backdrop-blur-xl bg-[#020202]/85 border-t border-white/[0.10] px-2 py-1.5 safe-area-pb">
        <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center py-1.5 rounded-2xl transition-colors",
                  active ? "text-[#0086FF]" : "text-[#94A3B8] hover:text-white"
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium mt-0.5 truncate max-w-full px-1">
                  {item.href === "/provas" ? "Simulados" : item.label}
                </span>
              </Link>
            );
          })}
          <Link
            href="/login"
            className={cn(
              "flex flex-col items-center justify-center py-1.5 rounded-2xl transition-colors",
              pathname.startsWith("/login")
                ? "text-[#0086FF]"
                : "text-[#94A3B8] hover:text-white"
            )}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5">
              {user ? "Conta" : "Entrar"}
            </span>
          </Link>
        </div>
      </nav>
    </>
  );
}
