"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  CloudUpload,
  Lock,
  Mail,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { GlassCard } from "@/components/ui/GlassCard";
import { PillButton } from "@/components/ui/PillButton";
import { SegmentedPill } from "@/components/ui/SegmentedPill";
import {
  getSupabaseBrowserClient,
  getSupabaseConfig,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import { AnswerRepository } from "@/lib/repositories/answer-repository";
import { useStudy } from "@/providers/study-provider";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, syncNow } = useStudy();

  const initialMode =
    searchParams.get("mode") === "signup" ? "signup" : "signin";
  const [mode, setMode] = useState<"signin" | "signup">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const pendingCount = AnswerRepository.getPendingSyncCount();

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!isSupabaseConfigured()) {
      setErrorMsg(
        "Configure primeiro sua NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY em .env.local ou no botão 'Conectar Chave' do topo."
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = getSupabaseBrowserClient();
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          setErrorMsg(error.message);
          return;
        }
        const synced = await syncNow();
        setSuccessMsg(
          synced > 0
            ? `Login realizado! ${synced} respostas locais foram sincronizadas na nuvem.`
            : "Login realizado com sucesso!"
        );
        router.push("/desempenho");
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (error) {
          setErrorMsg(error.message);
          return;
        }
        if (data.session) {
          await syncNow();
          router.push("/desempenho");
        } else {
          setSuccessMsg(
            "Conta criada! Verifique seu e-mail para confirmar o acesso e sincronizar automaticamente suas respostas."
          );
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleOAuth = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    if (!isSupabaseConfigured()) {
      setErrorMsg(
        "Configure primeiro sua NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY para usar o Google OAuth."
      );
      return;
    }

    // Verifica antes do redirecionamento se o provedor Google está ativo no painel do Supabase
    try {
      const cfg = getSupabaseConfig();
      const settingsRes = await fetch(
        `${cfg.url.replace(/\/+$/, "")}/auth/v1/settings`,
        { headers: { apikey: cfg.publishableKey } }
      );
      if (settingsRes.ok) {
        const settings = (await settingsRes.json()) as {
          external?: { google?: boolean };
        };
        if (settings.external && settings.external.google === false) {
          setErrorMsg(
            "O login com Google ainda não foi ativado no painel do Supabase (Authentication → Providers → Google). Use E-mail e Senha acima ou ative o provedor Google no Supabase."
          );
          return;
        }
      }
    } catch {
      // Prossegue para o fluxo padrão caso não consiga consultar settings
    }

    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/desempenho`,
      },
    });
    if (error) {
      setErrorMsg(error.message);
    }
  };

  return (
    <div className="min-h-[calc(100dvh-4rem)] hero-horizon-glow flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <BrandLogo size="lg" className="justify-center mb-3" />
          <p className="text-sm text-[#94A3B8]">
            Sincronize gratuitamente seu histórico de questões e simulados em
            qualquer dispositivo.
          </p>
        </div>

        <GlassCard variant="glass" className="p-6 sm:p-8">
          <SegmentedPill
            fullWidth
            options={[
              { value: "signin", label: "Entrar" },
              { value: "signup", label: "Criar Conta" },
            ]}
            value={mode}
            onChange={(m) => {
              setMode(m);
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className="mb-6"
          />

          {/* Banner Híbrido de Respostas Pendentes */}
          {pendingCount > 0 && !user && (
            <div className="mb-5 rounded-2xl bg-[#0086FF]/12 border border-[#0086FF]/35 p-3.5 flex items-start gap-3 text-xs">
              <CloudUpload className="w-4 h-4 text-[#0086FF] shrink-0 mt-0.5" />
              <span className="text-white/90 leading-relaxed">
                Você possui{" "}
                <strong className="text-[#92DEFF]">
                  {pendingCount}{" "}
                  {pendingCount === 1
                    ? "questão resolvida"
                    : "questões resolvidas"}
                </strong>{" "}
                neste navegador. Ao autenticar, tudo será sincronizado
                automaticamente via <code className="text-[#92DEFF]">submit_answer</code>.
              </span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-4 rounded-2xl bg-[#EF4444]/12 border border-[#EF4444]/35 p-3.5 flex items-start gap-2.5 text-xs text-red-200">
              <AlertCircle className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 rounded-2xl bg-[#10B981]/12 border border-[#10B981]/35 p-3.5 flex items-start gap-2.5 text-xs text-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={(e) => void handleEmailAuth(e)} className="space-y-4">
            <div>
              <label className="block text-xs text-[#94A3B8] mb-1.5">
                E-mail
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="voce@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-full bg-[#09182D] border border-white/[0.11] pl-11 pr-4 py-3 text-sm text-white placeholder:text-[#94A3B8]/60 focus:outline-none focus:border-[#0086FF]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#94A3B8] mb-1.5">
                Senha (mínimo 6 caracteres)
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-full bg-[#09182D] border border-white/[0.11] pl-11 pr-4 py-3 text-sm text-white placeholder:text-[#94A3B8]/60 focus:outline-none focus:border-[#0086FF]"
                />
              </div>
            </div>

            <PillButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={loading}
              className="w-full mt-2"
            >
              {loading
                ? "Autenticando..."
                : mode === "signin"
                ? "Entrar e Sincronizar"
                : "Criar Conta Gratuita"}
            </PillButton>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/[0.09]" />
            <span className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
              ou continue com
            </span>
            <div className="h-px flex-1 bg-white/[0.09]" />
          </div>

          <PillButton
            type="button"
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => void handleGoogleOAuth()}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M12 10.2v3.9h5.5c-.2 1.2-.9 2.3-2 3l3.2 2.5c1.9-1.7 3-4.3 3-7.4 0-.7-.1-1.4-.2-2H12z"
              />
              <path
                fill="#34A853"
                d="M12 22c2.7 0 5-.9 6.7-2.4l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.9v2.6C4.6 19.8 8 22 12 22z"
              />
              <path
                fill="#4A90E2"
                d="M6.2 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H2.9C2.3 8.9 2 10.4 2 12s.3 3.1.9 4.4l3.3-2.6z"
              />
              <path
                fill="#FBBC05"
                d="M12 5.9c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 2.9 14.7 2 12 2 8 2 4.6 4.2 2.9 7.6l3.3 2.6C7 7.7 9.3 5.9 12 5.9z"
              />
            </svg>
            <span>Continuar com Google</span>
          </PillButton>
        </GlassCard>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60dvh] flex items-center justify-center text-sm text-[#94A3B8]">
          Carregando autenticação...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
