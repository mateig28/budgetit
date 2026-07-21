# CLAUDE.md — Budget App

Context permanent pentru orice sesiune Claude Code pe acest proiect. Citește și PLAN.md (planul complet pe faze) înainte de orice task.

## Ce construim

Aplicație de bugetare mobile-first (PWA), folosită zilnic de owner + familie (conturi separate prin auth), pe termen de ani. Bugetare totală + per categorie/subcategorie, tracking hibrid (tranzacții individuale + agregate cash + import CSV bancar), multi-currency, forecast, dashboard dens, statistici + flags de optimizare.

## Stack (fix, nu propune alternative)

- Next.js 15, App Router, TypeScript strict, Tailwind
- Supabase: Postgres, Auth (Google OAuth), RLS pe toate tabelele
- Vercel (hosting, cron, env vars)
- TanStack Query, Recharts, Papaparse, date-fns, zod
- Cursuri valutare: api.frankfurter.app, cache zilnic în DB, bază RON
- Email: Resend (doar weekly summary)

## Reguli de arhitectură (non-negociabile)

1. **RLS pe fiecare tabel nou**, policy `auth.uid() = user_id`. Service role key doar server-side.
2. **Multi-currency:** tranzacția păstrează moneda originală + exchange rate snapshot la data ei; agregările convertesc în moneda de bază cu cursul istoric, nu cu cel curent.
3. **Tranzacții agregate** (`is_aggregate = true`, cu perioadă) sunt excluse din statisticile per-tranzacție (count, medii per tranzacție) dar incluse în totaluri și bugete.
4. **Import CSV:** dedupe prin `import_hash` (dată+sumă+descriere+cont); review screen obligatoriu înainte de commit.
5. **Migrations:** fișiere SQL versionate în `supabase/migrations/`, aditive, aplicate manual în Supabase SQL editor.
6. **Cron routes** protejate cu `CRON_SECRET`.
7. Logica de business (forecast, flags, conversii) în `src/lib/` ca funcții pure, testabile, separate de UI.

## Design (important)

- NU UI generic de AI. Fintech premium, distinctiv: dark mode default cu paletă proprie, font distinctiv pentru cifre/display, tokens definiți în Tailwind config. Light mode din setări, la fel de îngrijit.
- Mobile-first strict (iPhone 15 Pro e device-ul principal): safe areas iOS, bottom nav, FAB pentru quick add, bottom sheets în loc de modals.
- Charts Recharts stilizate pe design system, nu default. Skeleton loading per secțiune.

## Structură foldere

- `src/app` — rute (App Router)
- `src/components` — componente (ui/ pentru primitives, feature folders pentru rest)
- `src/lib` — business logic, supabase clients (`src/lib/supabase`), types (`database.types.ts`)
- `supabase/migrations` — SQL versionat

## Mod de lucru cu owner-ul

- Lucrează cât mai autonom: decizii de implementare le iei singur, fără întrebări pe detalii minore.
- Cere input DOAR pentru: acțiuni în dashboard-uri externe (Supabase/Vercel/Google/Resend), secrets, decizii care schimbă scope-ul.
- Când e nevoie de acțiune manuală: pași numerotați exacți, cu ce vede pe ecran la fiecare pas.
- La finalul fiecărui task: listă scurtă "ce verifici manual" (2–3 minute, pe telefon).
- Răspunsuri scurte, în română, termeni tehnici în engleză.

## Faze (detalii în PLAN.md)

- M0: setup + schema + RLS (P0–P1)
- M1/v1: auth, conturi, categorii, tranzacții + quick add, recurente, bugete, dashboard, PWA (P2–P5)
- M2/v2: forecast, planned expenses, what-if, goals, statistici, flags, notificări, weekly email (P6–P7)
- M3/v3: import CSV ING/Revolut + auto-categorizare, export CSV/PDF, GDPR basics, familie, polish (P8–P9)

## Status curent

<!-- Actualizează secțiunea asta la finalul fiecărui prompt finalizat -->
- [x] P0 setup — Next 15 + TS strict + Tailwind v4, clients Supabase (ssr) + middleware, PWA (manifest + icons + dark default), login Google (cod gata; necesită config Supabase/Google/Vercel pentru E2E)
- [ ] P1 schema + RLS
- [ ] P2 design system + auth + shell
- [ ] P3 conturi + categorii + tranzacții + recurente
- [ ] P4 bugete
- [ ] P5 dashboard
- [ ] P6 forecast + planificare
- [ ] P7 statistici + flags + notificări
- [ ] P8 import CSV
- [ ] P9 export + familie + polish
