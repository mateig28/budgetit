# BudgetIt

Aplicație de bugetare mobile-first (PWA) — conturi, tranzacții, bugete, forecast, multi-currency.

**Stack:** Next.js 15 (App Router, TypeScript strict) · Tailwind CSS v4 · Supabase (Postgres, Auth, RLS) · TanStack Query · Recharts · Vercel.

Context complet în [`CLAUDE.md`](./CLAUDE.md) și planul pe faze în [`PLAN.md`](./PLAN.md).

## Rulare locală

```bash
npm install
cp .env.local.example .env.local   # completează valorile din Supabase
npm run dev                         # http://localhost:3000
```

Fără `.env.local` aplicația pornește oricum și afișează un ecran de setup.

## Variabile de mediu

Vezi [`.env.local.example`](./.env.local.example). Necesare pentru auth:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (doar server-side)

## Structură

```
src/app            # rute (App Router)
src/components      # componente (providers/, ui/, feature folders)
src/lib            # business logic + env
src/lib/supabase   # clients browser/server + middleware session
supabase/migrations# SQL versionat (aditiv, aplicat manual)
```

## Scripturi

- `npm run dev` — server de dezvoltare (Turbopack)
- `npm run build` — build de producție
- `npm run start` — rulează build-ul
- `npm run lint` — ESLint

## Deploy

Push pe `main` → deploy producție pe Vercel. Push pe branch → preview deploy.
Variabilele de mediu se setează în Vercel → Project → Settings → Environment Variables.
