import { redirect } from "next/navigation";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

function SetupNotice() {
  return (
    <main className="min-h-screen-safe pt-safe pb-safe flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6">
        <h1 className="text-lg font-semibold">Aproape gata 🎉</h1>
        <p className="mt-2 text-sm text-muted">
          Aplicația pornește, dar Supabase nu e configurat încă. Completează
          <code className="mx-1 font-mono text-foreground">.env.local</code>
          (după modelul din
          <code className="mx-1 font-mono text-foreground">
            .env.local.example
          </code>
          ) și repornește serverul.
        </p>
        <ol className="mt-4 list-decimal space-y-1 pl-5 text-sm text-muted">
          <li>Creează proiectul Supabase</li>
          <li>Copiază Project URL + anon key în .env.local</li>
          <li>
            Rulează din nou{" "}
            <code className="font-mono text-foreground">npm run dev</code>
          </li>
        </ol>
      </div>
    </main>
  );
}

export default async function Home() {
  if (!isSupabaseConfigured()) {
    return <SetupNotice />;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const displayName =
    (user.user_metadata?.full_name as string | undefined) ??
    user.email ??
    "utilizator";

  return (
    <main className="min-h-screen-safe pt-safe pb-safe flex flex-col items-center justify-center px-6 text-center">
      <div className="w-full max-w-sm">
        <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-accent/15 text-accent">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path
              d="m5 13 4 4L19 7"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="text-xl font-semibold tracking-tight">Ești conectat</h1>
        <p className="mt-2 text-sm text-muted">
          Salut, <span className="text-foreground">{displayName}</span>. Setup-ul
          (P0) funcționează end-to-end.
        </p>

        <form action="/auth/signout" method="post" className="mt-8">
          <button
            type="submit"
            className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground transition active:scale-[0.98]"
          >
            Deconectare
          </button>
        </form>
      </div>
    </main>
  );
}
