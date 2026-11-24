import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

const DEFAULT_SUPABASE_URL = "https://wxbtsbsfwkzggnvfnega.supabase.co";
const LS_URL_KEY = "gl_supabase_url";
const LS_PUB_KEY = "gl_supabase_publishable_key";
const LEGACY_DOCS_KEY = "fgv_supabase_key";

let cachedClient: SupabaseClient | null = null;
let cachedSignature = "";

function isPlaceholderKey(key: string | undefined | null): boolean {
  if (!key) return true;
  const trimmed = key.trim();
  if (!trimmed) return true;
  if (trimmed === "sb_publishable_..." || trimmed.endsWith("...")) return true;
  if (trimmed.includes("COLE_SUA_CHAVE")) return true;
  return false;
}

export function getSupabaseConfig(): {
  url: string;
  publishableKey: string;
  configured: boolean;
} {
  const envUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const envKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  let runtimeUrl = "";
  let runtimeKey = "";

  if (typeof window !== "undefined") {
    runtimeUrl = window.localStorage.getItem(LS_URL_KEY)?.trim() ?? "";
    runtimeKey =
      window.localStorage.getItem(LS_PUB_KEY)?.trim() ||
      window.localStorage.getItem(LEGACY_DOCS_KEY)?.trim() ||
      "";
  }

  const url = envUrl || runtimeUrl || DEFAULT_SUPABASE_URL;
  const publishableKey = !isPlaceholderKey(envKey)
    ? envKey!
    : !isPlaceholderKey(runtimeKey)
    ? runtimeKey
    : "sb_publishable_placeholder";

  const configured =
    !isPlaceholderKey(envKey) || !isPlaceholderKey(runtimeKey);

  return { url, publishableKey, configured };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig().configured;
}

export function saveRuntimeSupabaseConfig(url: string, key: string): void {
  if (typeof window === "undefined") return;
  if (key.trim().startsWith("sb_secret_")) {
    throw new Error(
      "Segurança: nunca utilize uma chave sb_secret_ no navegador. Use apenas sb_publishable_..."
    );
  }
  window.localStorage.setItem(LS_URL_KEY, url.trim() || DEFAULT_SUPABASE_URL);
  window.localStorage.setItem(LS_PUB_KEY, key.trim());
  cachedClient = null;
  cachedSignature = "";
}

export function getSupabaseBrowserClient(): SupabaseClient {
  const { url, publishableKey } = getSupabaseConfig();
  if (publishableKey.startsWith("sb_secret_")) {
    throw new Error(
      "Chave inválida: NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY não pode ser sb_secret_."
    );
  }

  const signature = `${url}::${publishableKey}`;
  if (cachedClient && cachedSignature === signature) {
    return cachedClient;
  }

  cachedClient = createBrowserClient(url, publishableKey);
  cachedSignature = signature;
  return cachedClient;
}
