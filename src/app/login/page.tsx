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
      // fallback to standard OAuth flow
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
    <div className="flex-1 bg-light-surface-container-low flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md anim-up">
        <div className="text-center mb-6">
          <BrandLogo size="lg" className="justify-center mb-3" />
          <p className="font-body text-body-md text-light-on-surface-variant">
            Sincronize gratuitamente seu histórico de questões e simulados em
            qualquer dispositivo.
          </p>
        </div>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8 shadow-sm">
          <SegmentedPill
            fullWidth
            options={[
              { value: "signin", label: "Entrar" },
              { value: "signup", label: "Criar conta" },
            ]}
            value={mode}
            onChange={(m) => {
              setMode(m);
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className="mb-6"
          />

          {pendingCount > 0 && !user && (
            <div className="mb-5 rounded bg-[#EFF4FF] dark:bg-dark-secondary-container/40 border border-light-primary/40 p-3.5 flex items-start gap-3 font-body text-body-md text-light-on-surface">
              <CloudUpload className="w-4 h-4 text-light-primary shrink-0 mt-0.5" />
              <span>
                Você possui{" "}
                <strong className="text-light-primary tabular-nums">
                  {pendingCount}{" "}
                  {pendingCount === 1
                    ? "questão resolvida"
                    : "questões resolvidas"}
                </strong>{" "}
                neste navegador. Ao autenticar, tudo será sincronizado
                automaticamente na nuvem.
              </span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-4 rounded bg-light-error-container border border-light-error/50 p-3.5 flex items-start gap-2.5 font-body text-body-md text-light-on-error-container">
              <AlertCircle className="w-4 h-4 text-light-error shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 rounded bg-on-success-container border border-success/50 p-3.5 flex items-start gap-2.5 font-body text-body-md text-on-success">
              <CheckCircle2 className="w-4 h-4 text-on-success shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={(e) => void handleEmailAuth(e)} className="space-y-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                E-mail
              </span>
              <div className="relative">
                <Mail className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="voce@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Senha (mínimo 6 caracteres)
              </span>
              <div className="relative">
                <Lock className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-light-primary"
                />
              </div>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.98] disabled:opacity-50 transition-all duration-state-change cursor-pointer"
            >
              {loading
                ? "Autenticando..."
                : mode === "signin"
                ? "Entrar e sincronizar"
                : "Criar conta gratuita"}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-light-outline-variant" />
            <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
              ou continue com
            </span>
            <div className="h-px flex-1 bg-light-outline-variant" />
          </div>

          <button
            type="button"
            onClick={() => void handleGoogleOAuth()}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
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
          </button>
        </article>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60dvh] flex items-center justify-center font-body text-body-md text-light-on-surface-variant">
          Carregando autenticação...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
