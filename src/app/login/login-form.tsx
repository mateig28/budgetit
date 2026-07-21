"use client";

import { useState } from "react";

import { createClient } from "@/lib/supabase/client";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18Z"
      />
      <path
        fill="#FBBC05"
        d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33Z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58Z"
      />
    </svg>
  );
}

export function LoginForm({ configured }: { configured: boolean }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signInWithGoogle() {
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
        },
      });
      if (error) {
        setError(error.message);
        setLoading(false);
      }
      // La succes, browserul e redirecționat către Google, deci nu resetăm loading.
    } catch (e) {
      setError(e instanceof Error ? e.message : "Eroare necunoscută");
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen-safe pt-safe pb-safe flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        {/* Logo / marcă */}
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="mb-5 flex size-16 items-center justify-center rounded-[1.25rem] bg-accent shadow-lg shadow-accent/20">
            <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="13" width="4" height="8" rx="1.2" fill="#05221a" />
              <rect x="10" y="8" width="4" height="13" rx="1.2" fill="#05221a" />
              <rect x="17" y="3" width="4" height="18" rx="1.2" fill="#05221a" />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">BudgetIt</h1>
          <p className="mt-2 text-sm text-muted">
            Bugetul tău, sub control. Conturi, tranzacții și forecast
            într-un singur loc.
          </p>
        </div>

        {configured ? (
          <>
            <button
              type="button"
              onClick={signInWithGoogle}
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-foreground px-4 py-3.5 text-sm font-medium text-bg transition active:scale-[0.98] disabled:opacity-60"
            >
              <GoogleIcon />
              {loading ? "Se conectează…" : "Continuă cu Google"}
            </button>

            {error && (
              <p className="mt-4 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-center text-sm text-danger">
                {error}
              </p>
            )}

            <p className="mt-8 text-center text-xs leading-relaxed text-muted">
              Prin autentificare ești de acord cu procesarea datelor tale
              financiare doar în acest cont.
            </p>
          </>
        ) : (
          <div className="rounded-xl border border-warning/30 bg-warning/10 px-4 py-4 text-sm text-warning">
            <p className="font-medium">Supabase nu este configurat încă.</p>
            <p className="mt-2 text-warning/80">
              Adaugă <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
              și{" "}
              <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
              în <code className="font-mono">.env.local</code> și repornește
              serverul.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
