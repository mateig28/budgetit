# Budget App — Plan de proiect + Prompturi Claude Code

## Project summary

Aplicație de bugetare mobile-first (PWA), personală + familie (conturi separate prin auth), folosită zilnic pe termen de ani. Bugetare totală și pe categorii/subcategorii custom, tracking hibrid (cheltuieli mari individuale + agregate pe categorii mici + import CSV bancar), multi-currency (RON/EUR/CHF/USD cu curs live), forecast venituri+cheltuieli, dashboard dens, statistici și flags de optimizare. Timeline: 1–2 săptămâni relaxat, în 3 faze.

## Stack final

- **Next.js 15** (App Router, TypeScript) + **Tailwind CSS**
- **Supabase** — Postgres, Auth (Google OAuth), RLS per user
- **Vercel** — hosting + env vars
- **TanStack Query** — data fetching/caching client
- **Recharts** — toate graficele
- **Papaparse** — parsing CSV (ING/Revolut)
- **Frankfurter API** (api.frankfurter.app) — cursuri valutare ECB, gratuit, fără API key, suportă RON/EUR/CHF/USD; cache zilnic în DB
- **PWA** — manifest + icons (fără service worker/offline; sync clar prin Supabase)
- **Resend** — email pentru weekly summary (v2)
- Export PDF: pagină de raport print-optimizată → PDF (v3)

## Arhitectură pe scurt

- Toate datele per `user_id` cu RLS pe fiecare tabel → conturile de familie sunt automat separate, zero cod extra pentru multi-user.
- Sume stocate în moneda originală + snapshot al cursului la data tranzacției; agregările convertesc în moneda de bază (RON) cu cursul istoric.
- Forecast rule-based (nu ML): recurente + planned expenses + medii pe categorii din istoric.
- Auto-categorizare CSV pe reguli user-defined (merchant contains "X" → categoria Y), fără AI.

---

## Milestones

### M0 — Setup infrastructură
**Done când:** repo pe GitHub, Supabase project creat, Google OAuth funcțional, deploy pe Vercel cu env vars, schema DB + RLS aplicate.
**Timeline:** pessimist 1 zi / realist 3–4 ore / optimist 2 ore

### M1 (v1) — Core: auth, conturi, tranzacții, bugete, dashboard
**Done când:** login Google, conturi multiple + pot total, categorii/subcategorii custom, quick add (FAB → sumă → categorie chips → save, cu "add details" opțional), bugete lunare + perioade custom (total + per categorie/subcategorie), multi-currency cu curs live, dashboard dens (balanță, status bugete, cash flow, donut categorii, bar lunar, line trend), comparație lună vs luna trecută, dark/light din setări (dark default), PWA instalabilă, tranzacții recurente (auto + reminder in-app + editare sumă).
**Timeline:** pessimist 7 zile / realist 4–5 zile / optimist 3 zile

### M2 (v2) — Forecast, planificare, goals, notificări
**Done când:** forecast venituri + cheltuieli pe 1–3 luni, planned future expenses cu dată + impact vizibil pe forecast + what-if scenarios, savings goals legate de conturi cu contribuții sugerate, comparații custom (orice perioadă vs orice perioadă), heatmap + vizualizări avansate, flags de optimizare rule-based (ex: categorie X a crescut 40% vs media pe 3 luni), notificări in-app (aproape de limită buget, recurente scadente) + weekly summary pe email.
**Timeline:** pessimist 6 zile / realist 4 zile / optimist 2–3 zile

### M3 (v3) — Import CSV, export, familie, polish
**Done când:** import CSV din ING + Revolut cu mapping per bancă, auto-categorizare pe reguli editabile, review screen înainte de commit, dedupe la re-import; export CSV + PDF complet (raport, statistici, charts, flags) pe perioadă selectabilă; onboarding familie (conturile lor Google); design polish la nivel de portfolio.
**Timeline:** pessimist 5 zile / realist 3–4 zile / optimist 2 zile

---

## Task breakdown

### M0 — Setup

| Task | Cine face | Estimate | Dependențe | Status |
|---|---|---|---|---|
| Creare cont/proiect Supabase | Tu | 10 min | — | ☐ |
| Google OAuth în Google Cloud Console + Supabase | Tu (pași de la Claude Code) | 20 min | Supabase project | ☐ |
| Init repo Next.js + push GitHub | AI | 15 min | — | ☐ |
| Schema DB + RLS (migration SQL) | AI | 1 h | Supabase project | ☐ |
| Vercel project + env vars | Tu (pași de la Claude Code) | 15 min | Repo | ☐ |
| Seed categorii default + test 2 useri RLS | AI + tu | 30 min | Schema | ☐ |

### M1 — Core

| Task | Cine face | Estimate | Dependențe | Status |
|---|---|---|---|---|
| Auth flow (Google) + protected routes | AI | 1 h | M0 | ☐ |
| Design system (tokens, dark/light, componente de bază) | AI | 2 h | — | ☐ |
| CRUD conturi + pot total | AI | 1.5 h | Auth | ☐ |
| CRUD categorii/subcategorii | AI | 1.5 h | Auth | ☐ |
| Quick add FAB + formular detaliat | AI + tu (test UX pe telefon) | 3 h | Conturi, categorii | ☐ |
| Sync cursuri valutare (cron zilnic + cache DB) | AI | 1.5 h | M0 | ☐ |
| Bugete (total, per categorie, perioade custom) | AI | 3 h | Categorii | ☐ |
| Tranzacții recurente (generare auto + reminders) | AI | 2.5 h | Tranzacții | ☐ |
| Dashboard dens + charts | AI + tu (feedback layout) | 4 h | Toate de mai sus | ☐ |
| Comparație lună vs lună | AI | 1 h | Dashboard | ☐ |
| PWA manifest + icons + instalare iPhone | AI + tu (test pe iPhone 15 Pro) | 1 h | — | ☐ |
| Settings (temă, monedă de bază, profil) | AI | 1 h | — | ☐ |

### M2 — Forecast & planificare

| Task | Cine face | Estimate | Dependențe | Status |
|---|---|---|---|---|
| Engine forecast (recurente + planned + medii istorice) | AI | 3 h | M1 | ☐ |
| Planned expenses + impact pe forecast | AI | 2 h | Forecast | ☐ |
| What-if scenarios | AI | 2 h | Forecast | ☐ |
| Savings goals + contribuții sugerate | AI | 2 h | Conturi | ☐ |
| Comparații custom + heatmap | AI | 2.5 h | M1 | ☐ |
| Flags optimizare (rule-based) | AI | 2 h | Statistici | ☐ |
| Notificări in-app | AI | 2 h | Bugete, recurente | ☐ |
| Weekly summary email (Resend + cron) | AI + tu (cont Resend, 10 min) | 2 h | Statistici | ☐ |

### M3 — Import, export, polish

| Task | Cine face | Estimate | Dependențe | Status |
|---|---|---|---|---|
| Export CSV real din ING + Revolut (sample files) | Tu | 15 min | — | ☐ |
| Parser CSV per bancă + mapping | AI | 3 h | Sample files | ☐ |
| Reguli auto-categorizare + UI editare reguli | AI | 2.5 h | Parser | ☐ |
| Review screen import + dedupe | AI | 2 h | Parser | ☐ |
| Export CSV pe perioadă | AI | 1 h | — | ☐ |
| Raport PDF complet (print page) | AI | 3 h | Charts, flags | ☐ |
| Onboarding familie + test RLS final | Tu + AI | 1 h | Tot | ☐ |
| Design polish portfolio-level | AI + tu (feedback) | 3 h | Tot | ☐ |

---

## Risks & blind spots

**1. RLS greșit configurat**
- Tehnic: un user vede datele altuia.
- Business: pierzi încrederea familiei + descalifică proiectul din portfolio.
- User final: date financiare expuse.
- Soluție: RLS activat pe TOATE tabelele din prima migrare, policies pe `auth.uid() = user_id`, test obligatoriu cu 2 conturi înainte de M1 done. Service role key niciodată în client.

**2. Formatele CSV ING/Revolut se schimbă**
- Tehnic: parserul crapă silențios sau importă greșit.
- Business: pierzi trust în cifre → nu mai folosești appul.
- Soluție: mapping per bancă configurabil (nu hardcodat), review screen obligatoriu înainte de commit, validare sume (total import vs total parsat).

**3. Forecast slab la început (istoric puțin)**
- Tehnic: mediile pe 1 lună de date sunt zgomot.
- User: cifre care par precise dar sunt greșite → decizii proaste.
- Soluție: forecast-ul afișează confidence ("bazat pe 1 lună de date — orientativ"), ponderare crescută pe recurente + planned (care sunt certe) vs medii istorice.

**4. Scope creep pe dashboard-ul dens**
- Tehnic: 6 chart-uri + statistici = risc de dashboard lent și haotic pe mobil.
- Soluție: dashboard pe secțiuni colapsabile / tabs, lazy loading pe charts, lock pe feature list v1 — orice idee nouă intră pe lista v2/v3, nu în sprintul curent.

**5. API-ul de curs valutar down**
- Soluție: cursurile se sincronizează zilnic prin cron și se salvează în DB; appul citește mereu din DB, niciodată direct din API. Dacă cron-ul eșuează, folosești ultimul curs + indicator de vechime.

**6. PWA pe iOS**
- iOS are quirks (safe areas, standalone mode, fără push în v1). Test devreme pe iPhone 15 Pro, nu la final.

**Pas pe care l-ai fi omis:** dedupe la import CSV. Dacă imporți de 2 ori același extras sau perioada se suprapune, dublezi tranzacții și toate statisticile mint. Soluția: hash pe (dată + sumă + descriere + cont) cu skip automat + raport "X duplicate ignorate".

**Al doilea:** tranzacțiile cash agregate ("~200 RON pe mâncare săptămâna asta") au nevoie de un tip separat de tranzacție (aggregate) ca să nu strice statisticile per-tranzacție (medii, count). Marcat în schemă din start.

---

## Security check

- **GDPR / date personale:** date financiare = sensibile. Pentru uz personal+familie: minim necesar. Dacă devine public: privacy policy, ștergere cont + date (delete cascade), export date la cerere. Fundația (delete cascade, export) e oricum în v3. — AI
- **Auth:** Google OAuth prin Supabase (PKCE flow). Fără parole stocate. Session refresh gestionat de Supabase. — AI + tu (setup Google Console)
- **Payment data:** N/A — nu procesezi plăți, nu stochezi carduri.
- **Rate limiting / abuse:** risc mic (app privat). Supabase are rate limiting built-in pe auth. Rutele API (cron, import) protejate cu auth check + secret pe cron. — AI
- **Database:** RLS pe toate tabelele, fără excepții. Queries prin Supabase client (parametrizate implicit). — AI
- **Secrets:** toate în Vercel env vars. `SUPABASE_SERVICE_ROLE_KEY` doar server-side. `.env.local` în `.gitignore`. Cron routes protejate cu `CRON_SECRET`. — AI + tu (le introduci în Vercel)

---

## Post-launch plan

**Testing:** manual pe telefon la finalul fiecărui milestone (checklist de flows: add tranzacție, buget depășit, schimb monedă, import). La M3: Playwright pe 4–5 flows critice ca regression suite. Test RLS cu 2 conturi la M0 și re-test la M3.

**Deployment:** Vercel — fiecare push pe branch = preview deploy, merge în `main` = production. Migrations DB prin fișiere SQL versionate în repo, aplicate manual în Supabase SQL editor (simplu și controlat la scara asta). Rollback: revert commit + redeploy; migrations scrise aditiv (nu ștergi coloane în aceeași migrare în care le înlocuiești).

**Monitoring:** Vercel Analytics (gratuit) pentru erori/perf, Supabase dashboard pentru DB size și auth logs. Alertă care cere acțiune: erori repetate pe cron-ul de cursuri sau pe generarea recurentelor.

---

## Cum folosești prompturile

1. Creează folderul proiectului și pune în el **CLAUDE.md** și **PLAN.md** (acest fișier, redenumit) — Claude Code citește CLAUDE.md automat la fiecare sesiune; ăsta e contextul lui permanent.
2. Deschide Claude Code în folder și rulează prompturile în ordine (P0 → P9). Un prompt = o sesiune/conversație nouă.
3. Fiecare prompt include instrucțiunea ca Claude Code să facă tot ce poate autonom și să-ți dea **pași numerotați detaliați** doar unde e obligatorie intervenția ta.
4. La final de prompt: Claude Code bifează statusul în CLAUDE.md (secțiunea "Status curent") + îți dă "ce verifici acum" — 2–3 minute de test pe telefon, apoi sesiune nouă cu următorul prompt.

### Instrucțiune standard (e deja inclusă în fiecare prompt)

> Lucrează cât mai autonom posibil: ia decizii de implementare singur, nu mă întreba pentru detalii minore. Oprește-te și cere-mi input DOAR pentru: acțiuni în dashboard-uri externe (Supabase/Vercel/Google), secrets, sau decizii care schimbă scope-ul. Când ai nevoie de mine, dă-mi pași numerotați exacți, cu ce văd pe ecran la fiecare pas. La final, listează ce să verific manual. Când termini, bifează promptul în secțiunea "Status curent" din CLAUDE.md.

---

## P0 — Setup proiect + Supabase + deploy

```
Construim o aplicație de bugetare mobile-first (PWA) în Next.js 15 (App Router, TypeScript) + Tailwind + Supabase + Vercel. Eu sunt owner-ul; tu scrii tot codul.

Lucrează cât mai autonom posibil: ia decizii de implementare singur, nu mă întreba pentru detalii minore. Oprește-te și cere-mi input DOAR pentru: acțiuni în dashboard-uri externe (Supabase/Vercel/Google), secrets, sau decizii care schimbă scope-ul. Când ai nevoie de mine, dă-mi pași numerotați exacți. La final, listează ce să verific manual.

În folderul curent există CLAUDE.md și PLAN.md — citește-le complet înainte de orice.

Taskuri:
1. Inițializează proiectul: Next.js 15, TypeScript strict, Tailwind, ESLint, App Router. Structură: src/app, src/components, src/lib, src/lib/supabase, supabase/migrations.
2. Instalează: @supabase/supabase-js, @supabase/ssr, @tanstack/react-query, recharts, papaparse, date-fns, zod.
3. Creează clients Supabase (browser + server, pattern @supabase/ssr) și middleware pentru session refresh.
4. Pregătește .env.local.example cu variabilele necesare și pune .env.local în .gitignore.
5. Ghidează-mă pas cu pas să: creez proiectul Supabase, configurez Google OAuth (Google Cloud Console → OAuth consent screen → credentials → Supabase Auth provider), creez repo GitHub și proiectul Vercel cu env vars.
6. Layout de bază mobile-first: viewport, safe areas iOS, manifest PWA + icons placeholder, tema dark ca default.
7. Commit + push + verifică deploy pe Vercel.

Definition of done: aplicația pornește local și pe Vercel, pagina de login cu Google funcționează end-to-end.
```

## P1 — Schema DB + RLS

```
Citește CLAUDE.md și PLAN.md din repo, apoi continuăm aplicația de bugetare (Next.js + Supabase). Acum: schema completă + RLS. [Instrucțiune standard de autonomie — lucrează singur, pași numerotați doar unde intervin eu.]

Cerințe de domeniu:
- Multi-currency: RON (bază), EUR, CHF, USD. Fiecare tranzacție păstrează moneda originală + exchange rate snapshot la data ei. Tabel exchange_rates cu cursuri zilnice (bază RON).
- Conturi multiple per user (cash, card, economii...) cu monedă proprie; "pot total" = agregare, nu tabel.
- Categorii custom cu subcategorii (self-reference parent_id), tip income/expense, culoare + icon.
- Tranzacții: income/expense/transfer între conturi; flag is_aggregate pentru sume agregate cash (ex: "mâncare săptămâna asta") ca să nu strice statisticile per-tranzacție; câmpuri pentru sursă (manual/import/recurring), import_hash pentru dedupe.
- Bugete: total sau per categorie/subcategorie; perioadă lunară sau custom (start/end); etichetă pentru statistici (ex: "trip Austria").
- Recurente: template cu frecvență, next_due, auto-generare + posibilitate editare sumă.
- Planned expenses (cheltuieli viitoare planificate): sumă, dată, categorie, cont — intră în forecast.
- Savings goals: legate de un cont, target, deadline.
- Reguli de categorizare: pattern pe descriere/merchant → categorie (pentru import CSV).
- Notificări in-app: tabel notifications.
- Profil user: monedă de bază, temă, setări.

Taskuri:
1. Scrie migrarea SQL completă în supabase/migrations/001_initial.sql: tabele, indexuri, foreign keys, RLS ACTIVAT PE TOATE TABELELE cu policies auth.uid() = user_id, trigger de creare profil la signup.
2. Seed opțional de categorii default la primul login (în cod, nu în DB global).
3. Generează types TypeScript pentru schemă în src/lib/database.types.ts.
4. Dă-mi pașii ca să rulez migrarea în Supabase SQL editor.
5. Scrie un mini-ghid de test RLS cu 2 conturi Google; îl rulez și confirm.

Definition of done: migrarea rulează fără erori, RLS verificat cu 2 useri.
```

## P2 — Design system + auth flow + shell

```
Citește CLAUDE.md și PLAN.md din repo, apoi continuăm aplicația de bugetare. Acum: design system + navigație. [Instrucțiune standard de autonomie.]

Cerință critică de design: NU vreau UI generic de AI (gradient mov, glassmorphism default, card-uri albe plate). Vreau un design distinctiv, matur, tip fintech premium: dark mode default cu o paletă proprie bine aleasă, tipografie cu caracter (alege un font distinctiv de pe Google Fonts pentru cifre/display + unul pentru text), spacing generos, micro-interacțiuni subtile. Light mode ca alternativă din setări, la fel de îngrijit. Definește tokens (culori semantice, spacing, radii) în Tailwind config înainte de orice componentă.

Taskuri:
1. Design tokens + componente de bază: Button, Input, Select, Sheet/BottomSheet (mobile), Card, Chip, Tabs, EmptyState, Skeleton.
2. Auth: pagină login (Google), logout, protecție rute, redirect logic.
3. App shell mobile-first: bottom navigation (Dashboard, Tranzacții, Bugete, Planificare, Setări), header minimal, FAB global pentru quick add (placeholder deocamdată).
4. Pagina Setări: toggle temă dark/light (dark default, persistat în profil), monedă de bază, profil, logout.
5. PWA finalizat: manifest complet, icons reale (generează un icon simplu, memorabil), meta pentru iOS standalone. Dă-mi pașii de instalare pe iPhone ca să testez.

Definition of done: mă loghez, navighez între taburi, schimb tema, instalez PWA pe iPhone.
```

## P3 — Conturi, categorii, tranzacții + quick add

```
Citește CLAUDE.md și PLAN.md din repo, apoi continuăm aplicația de bugetare. Acum: core data entry. [Instrucțiune standard de autonomie.]

Taskuri:
1. CRUD conturi: nume, tip (cash/card/economii/investiții), monedă, balanță inițială. Vedere listă cu balanțe + "pot total" convertit în moneda de bază.
2. CRUD categorii + subcategorii: culoare, icon, tip income/expense. La primul login: ofer set default pe care îl pot edita.
3. Sync cursuri valutare: Vercel Cron zilnic → api.frankfurter.app → upsert în exchange_rates. Route protejat cu CRON_SECRET. Fallback: la citire folosește ultimul curs disponibil + indicator de vechime.
4. Quick add prin FAB (prioritate maximă pe UX): bottom sheet → sumă (numpad mare) → chips cu categoriile frecvente + search → cont default preselectat → Save. Țintă: sub 5 secunde pentru o tranzacție. Buton "Detalii" opțional: dată, subcategorie, monedă, transfer, flag agregat (cu selector de perioadă pt. sume agregate tip "mâncare săptămâna asta"), atașament dropdown categorie.
5. Listă tranzacții: grupate pe zi, filtre (cont, categorie, tip, perioadă), edit/delete, indicator monedă originală + valoare convertită.
6. Tranzacții recurente: CRUD template (frecvență, sumă, categorie, cont), generare automată la scadență (cron zilnic sau on-load check), notificare in-app cu opțiune de editare sumă înainte de confirmare, listă recurente în Setări sau tab dedicat.

Definition of done: adaug o tranzacție cash în sub 5 secunde pe telefon; recurentele se generează și primesc reminder.
```

## P4 — Bugete

```
Citește CLAUDE.md și PLAN.md din repo, apoi continuăm aplicația de bugetare. Acum: sistemul de bugete. [Instrucțiune standard de autonomie.]

Taskuri:
1. CRUD bugete: buget total lunar + bugete per categorie/subcategorie; perioadă lunară (auto-renew) sau custom (start–end, cu etichetă pt. statistici, ex: "trip Austria").
2. Calcul progres în timp real: cheltuit vs alocat, în moneda de bază, incluzând tranzacțiile agregate și importurile.
3. UI bugete: progress bars cu praguri vizuale (ok / aproape / depășit), vedere lunară + istorice, drill-down pe categorie → tranzacțiile din spatele cifrei.
4. Alerte in-app la 80% și 100% din buget (notifications table + badge în UI).
5. Bugete custom apar separat de cele lunare, cu propriul progres.

Definition of done: setez buget total + 3 bugete pe categorii, adaug tranzacții, văd progres corect și primesc alertă la depășire.
```

## P5 — Dashboard dens + comparații

```
Citește CLAUDE.md și PLAN.md din repo, apoi continuăm aplicația de bugetare. Acum: dashboard-ul principal. [Instrucțiune standard de autonomie.]

Vreau un dashboard DENS dar organizat — totul vizibil prin scroll pe secțiuni, cu lazy loading pe charts ca să rămână rapid pe mobil.

Secțiuni (în ordinea asta):
1. Header: pot total (moneda de bază) + balanțe per cont (scroll orizontal), toggle de vizibilitate sume.
2. Status bugete luna curentă: progress bars compacte, tap → pagina bugete.
3. Cash flow luna curentă: venit vs cheltuit + net, cu bar chart lunar (ultimele 6 luni).
4. Cheltuieli pe categorii: donut interactiv (tap pe segment → drill-down subcategorii → tranzacții).
5. Trend: line chart venituri + cheltuieli pe ultimele 6 luni.
6. Comparație: luna curentă vs luna trecută pe categorii (delta % cu săgeți, verde/roșu), default; buton "Comparație custom" → selectez orice perioadă vs orice perioadă (pagină separată).
7. Alerte & flags active (placeholder pentru flags — vin în faza următoare).

Toate cifrele convertite în moneda de bază cu cursuri istorice. Charts în Recharts, stilizate pe design system (nu default styling). Skeleton loading per secțiune.

Definition of done: dashboard-ul se încarcă rapid pe telefon, toate secțiunile cu date reale, comparația custom funcționează.
```

## P6 — Forecast + planificare + what-if (v2)

```
Citește CLAUDE.md și PLAN.md din repo, apoi continuăm aplicația de bugetare. Acum: forecast și planificare. [Instrucțiune standard de autonomie.]

Taskuri:
1. Engine de forecast (src/lib/forecast.ts, pur + testabil): pentru următoarele 1–3 luni combină (a) recurente confirmate, (b) planned expenses, (c) medii pe categorie din ultimele 3 luni pentru cheltuieli variabile, (d) venituri recurente + medii. Output per lună: venit estimat, cheltuieli estimate pe categorii, net, balanță proiectată per cont și total. Afișează confidence bazat pe câte luni de istoric există ("orientativ — 1 lună de date").
2. Planned expenses: CRUD (sumă, dată, categorie, cont, notă din dropdown), listă cronologică, impact vizibil imediat în forecast; la data scadenței → prompt de conversie în tranzacție reală.
3. What-if: pe pagina de forecast, adaug scenarii temporare ("dacă cumpăr X la 3000 RON în august") → graficul și balanțele proiectate se actualizează live; scenariile se pot salva ca planned sau se aruncă.
4. Pagina Planificare: forecast chart (line, actual→proiectat cu stil diferit pe zona proiectată), lista planned, what-if panel.
5. Savings goals: CRUD legat de un cont de economii (target, deadline), progres din balanța contului, contribuție lunară sugerată = (target − curent) / luni rămase, afișată și în forecast ca "alocare recomandată".

Definition of done: văd balanța proiectată pe 3 luni, adaug un planned expense și un scenariu what-if și văd impactul instant.
```

## P7 — Statistici, flags, notificări complete (v2)

```
Citește CLAUDE.md și PLAN.md din repo, apoi continuăm aplicația de bugetare. Acum: statistici avansate + flags + notificări. [Instrucțiune standard de autonomie.]

Taskuri:
1. Pagina Statistici: heatmap cheltuieli (zile × intensitate), top categorii pe perioadă selectabilă, medii pe zi/săptămână/lună, breakdown pe conturi și pe monede, statistici pe etichetele bugetelor custom (ex: cât a costat "trip Austria").
2. Flags de optimizare (rule-based, src/lib/flags.ts): categorie cu creștere >30% vs media pe 3 luni; recurentă a cărei sumă a crescut; buget depășit 2+ luni consecutive; categorie fără buget dar cu cheltuieli constante semnificative; goal off-track vs deadline. Fiecare flag: severitate, explicație scurtă, acțiune sugerată. Afișate pe dashboard (secțiunea 7) + pagina Statistici.
3. Centru de notificări: listă in-app (alerte buget, recurente scadente, flags noi), mark as read, badge pe icon.
4. Weekly summary pe email prin Resend + Vercel Cron (duminică seara): net săptămânal, top 3 categorii, status bugete, flags active. Ghidează-mă să-mi fac cont Resend și să adaug API key în Vercel.

Definition of done: văd heatmap + flags relevante pe datele mele și primesc emailul de sumar.
```

## P8 — Import CSV + auto-categorizare (v3)

```
Citește CLAUDE.md și PLAN.md din repo, apoi continuăm aplicația de bugetare. Acum: import bancar. Am atașat/pus în proiect fișiere CSV exportate real din ING România și Revolut. [Instrucțiune standard de autonomie.]

Taskuri:
1. Analizează fișierele sample și scrie parsere per bancă (src/lib/import/ing.ts, revolut.ts) cu Papaparse: mapare coloane → tranzacție (dată, sumă, monedă, descriere/merchant, tip). Arhitectură extensibilă — adaug ușor alte bănci mai târziu.
2. Reguli de auto-categorizare: tabel category_rules (pattern contains/starts-with pe merchant → categorie/subcategorie), UI de administrare reguli, aplicare la import + sugestie de regulă nouă când categorizez manual ceva la review.
3. Flow de import: upload CSV → detecție bancă (sau selecție) → parse → review screen (toate rândurile, categoria propusă editabilă inline, cont țintă, bifez ce intră) → commit.
4. Dedupe: import_hash pe (dată+sumă+descriere+cont); duplicatele marcate și excluse default, cu raport "X duplicate ignorate".
5. Validare: totalul importat afișat vs suma tranzacțiilor selectate; discrepanțele evidențiate.

Definition of done: import extrasul real ING și Revolut, 80%+ auto-categorizat după câteva reguli, zero duplicate la re-import.
```

## P9 — Export + familie + polish final (v3)

```
Citește CLAUDE.md și PLAN.md din repo, apoi continuăm aplicația de bugetare. Ultima fază: export, familie, polish. [Instrucțiune standard de autonomie.]

Taskuri:
1. Export CSV: tranzacții pe perioadă selectabilă, cu toate câmpurile + valori convertite.
2. Raport PDF complet: pagină /reports/print pe perioadă selectabilă, print-optimizată (A4, page breaks corecte) → include sumar, cash flow, breakdown categorii cu charts, status bugete, statistici, flags, listă tranzacții. Export prin print-to-PDF cu buton dedicat; charts randate static pentru print.
3. GDPR basics: ștergere cont + toate datele (cascade), export complet al datelor mele (JSON).
4. Onboarding familie: flow curat de primul login (setup categorii + primul cont + primul buget în 3 pași), apoi dă-mi checklist să-i loghez pe ai mei și să verific încă o dată izolarea RLS între conturi.
5. Polish portfolio-level: audit vizual pe toate paginile (consistență tokens, empty states, loading states, erori prietenoase), performanță (Lighthouse mobil >90), micro-interacțiuni, screenshot-uri finale pentru portfolio.
6. Regression suite Playwright pe 5 flows: login, quick add, buget + alertă, import CSV, export PDF.

Definition of done: raportul PDF arată complet și profesionist, familia are conturi funcționale izolate, Lighthouse >90.
```

---

## Next 3 actions (azi/mâine)

1. Creează proiectul Supabase + repo GitHub gol (5 min).
2. Deschide Claude Code și rulează **P0** — te ghidează el prin Google OAuth și Vercel.
3. Rulează **P1** și fă testul RLS cu 2 conturi Google înainte să treci mai departe.
