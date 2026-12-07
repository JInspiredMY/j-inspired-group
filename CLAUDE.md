# CLAUDE.md — journeyinspired.group

Corporate site and future consolidated platform for Journey Inspired. `main` is production.

**Domain status (decided 7 Dec 2026):** journeyinspired.travel (repo `JInspiredMY/JInspired-Website`) stays the live customer-facing site for the 1 Jan 2027 launch. Consolidation into this repo (`.travel` → `/travel`, journeycurated.com → `/journey-curated`) is planned for **Q1 2027**. The journeyinspired.group domain is not yet pointed at Vercel; this site is only at `j-inspired-group.vercel.app`.

## Read before building

- **Scope authority:** `docs/journeyinspired-group_design-brief_v1.4.md`. It wins over every other doc in this repo, over training data and over prior chats — **except on domain timing:** v1.4 describes the consolidation as already done, but the Domain status above (7 Dec 2026) supersedes it. Until Q1 2027, `.travel` is a separate live site and no redirects exist.
- **Delivery scope and dates:** JI-PMO-001 **v2.0** (canonical copy on Google Drive). Repo docs cite v1.8 — treat as stale.
- **Hard constraints with full rationale:** `.github/copilot-instructions.md` — applies to Claude, not just Copilot.
- **Page specs:** `docs/information-architecture.md`. **Copy rules:** `docs/content-governance.md`. Both still partly describe the old 3-domain model; v1.4 wins.
- **Unsure whether something is Phase 1 scope? Don't build it — ask.**

## Hard constraints

1. **No AI features.** No LLM calls, chatbots, recommenders, AI SDK dependencies, or present-tense "AI-powered" copy. Phase 1 has zero customer-facing AI. The "AI-Powered … Travel Concierge" line may appear only as future vision in Our Story. Use "Curating Transformational Travel Experiences" everywhere else.
2. **No live payments.** Phase 1 is invoice-only (quote → invoice → bank transfer). Stripe is Phase 2 (R21) — do not add it.
3. **Clerk + Supabase/Postgres are for the admin/platform build only.** No customer accounts in R1–R4.
4. **8 institutional pages only** — Home, Our Story, Ecosystem Model, Partnership Opportunities, Governance, Press, Careers, Contact — plus the `/travel` and `/journey-curated` path groups. No blog, pricing tables or "book now" on the 8. Do not scaffold `/journey-curated` IA from its name.
5. **Never fabricate** leadership bios, legal-entity details, job listings, partner names, testimonials or statistics. Use honest placeholders.
6. **Health & Wellness is non-clinical curation.** No medical advice, diagnoses, treatment outcomes or clinical claims in copy.
7. **Pillars:** names and order come from `lib/pillars.ts` only — import, never retype. Curated Experiences, Corporate Travel and Group Travel are **not** pillars.
8. **No invented brand identity.** Brand values live only in `styles/tokens.css`; mark placeholders `PLACEHOLDER — pending brand kit`.

## Commands

```bash
npm install
npm run dev          # falls back to :3001 if :3000 is taken
npm run build        # run before every PR — there is no lint or test script
npx tsc --noEmit     # typecheck — run before every PR
npm run db:generate  # create a Drizzle migration from db/schema.ts
# npm run db:migrate — CI only (needs DIRECT_URL). Never run locally against production.
```

## Architecture — what is true in code today

- **Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind v4 (CSS-first; no theme values in `tailwind.config.js`), shadcn/ui `base-nova` on `@base-ui/react` (not Radix), `lucide-react`. Alias `@/*` → repo root. Vercel hosting. DNS for journeyinspired.group is at GoDaddy (not Cloudflare, as older docs say).
- **Pages:** hardcoded JSX in `app/<route>/page.tsx`. Real slugs are `/ecosystem-model` and `/partnerships` (docs say `/ecosystem` — code wins). Nav is inline in `app/layout.tsx`; `components/Nav.tsx` and `Footer.tsx` exist but are not wired in.
- **Content:** `content/*.mdx` exists but there is **no MDX pipeline** — pages do not read it. Wiring MDX is an architectural change: flag it first.
- **Forms:** `components/EnquiryForm.tsx` → `POST /api/enquiry` → Resend → email to `RESEND_TO_EMAIL`. Nothing is stored.
- **Analytics (PDPA):** `CookieConsent.tsx` sets `localStorage.analytics_consent` and fires `analytics-consent`; only then does `Analytics.tsx` load GA4/PostHog. Never load tracking before consent.
- **Database:** Drizzle + `postgres-js` on pooled `DATABASE_URL` (`db/index.ts`). `db/schema.ts` is empty — R1 adds `destinations`. Migrations go in `db/migrations/` and are applied by `.github/workflows/db-migrate.yml` on merge to `main`.
- **Auth:** `middleware.ts` protects `/admin(.*)` with Clerk. `/admin` does not exist yet (R1). `<ClerkProvider>` wraps the app; no sign-in UI on public pages.
- **Env vars:** see `.env.example` (comments give scope). Never commit `.env.local`. `DIRECT_URL` is CI-only.

## Conventions

- kebab-case files and routes; one TypeScript functional component per file in `components/` (`components/ui/` for shadcn primitives).
- Every change — code or copy — goes through a PR.
- Keep this file under ~80 lines. Detail belongs in `docs/`; this file points to it.

## Known mistakes — add a line whenever the same mistake happens twice

- **Pillar 4 is "Nature & Adventure Tourism"** (renamed 22 Nov 2026, JI-TAX-P4-REV-001). "Nature, Eco & Adventure Tourism" is deprecated — never reintroduce it, including from old chats or Drive documents.
- **Stale docs.** Anything predating v1.4 may describe three domains, Next.js 14 or "no Clerk, no Supabase". Trust the code and v1.4.
- **`agentRules: false` in `next.config.js`** stops `next dev` rewriting this file. Keep it.
- **Never edit an applied migration.** Generate a new one.
- **Don't build customer-facing travel pages here before Q1 2027.** Launch fixes go to `JInspired-Website`.
