import Link from "next/link";

export const metadata = {
  title: "Eroare autentificare",
};

export default function AuthCodeErrorPage() {
  return (
    <main className="min-h-screen-safe pt-safe pb-safe flex flex-col items-center justify-center px-6 text-center">
      <div className="w-full max-w-sm">
        <h1 className="text-xl font-semibold">Autentificarea nu a reușit</h1>
        <p className="mt-3 text-sm text-muted">
          A apărut o problemă la schimbul codului de autentificare. Încearcă din
          nou.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition active:scale-[0.98]"
        >
          Înapoi la login
        </Link>
      </div>
    </main>
  );
}
