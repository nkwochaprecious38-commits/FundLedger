# FundLedger

AI bookkeeping and finance workspace: marketing site plus authenticated app (Next.js 15, React 19, TypeScript, Tailwind v4, Supabase, Gemini, Stripe payment links, recharts).

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill the values (never commit it).
3. **Run `supabase/migrations/0001_fundledger_schema.sql` (all objects are prefixed `fl_`, so it is safe in a Supabase project shared with other apps; the signup trigger only acts on users signing up through FundLedger) in the Supabase SQL editor** (idempotent). Until you do, `/app` shows `/setup-required`.
4. In Supabase Auth settings add your site URL and `<site>/auth/callback` as redirect URLs.
5. `npm run dev` (or `npm run build && npm start`).

## Environment variables
See `.env.example`. Server-only: `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `STRIPE_WEBHOOK_SECRET`.

## Stripe
Plans are opened through Stripe Payment Links with `client_reference_id=<org id>`. A redirect is NOT treated as payment: the plan only changes when `POST /api/stripe/webhook` receives a signature-verified `checkout.session.completed`. Create the webhook endpoint in Stripe pointing at `<site>/api/stripe/webhook` and set `STRIPE_WEBHOOK_SECRET`. Plan is mapped from amount (4700 Starter, 5700 Growth, 9700 Scale).

## Hostinger deployment (Node.js hosting)
1. Create a Node.js web app (Node 20+), connect this GitHub repo.
2. Build command `npm run build`, start command `npm start` (honours `$PORT`).
3. Add all environment variables from `.env.example` in the panel.
4. Set `NEXT_PUBLIC_SITE_URL` to your domain and update Supabase redirect URLs and the Stripe webhook. The app is also Vercel-compatible.

## Honest limitations
- AI features (categorization, receipt extraction, AI CFO) need `GEMINI_API_KEY`; without it the app says so (CFO falls back to deterministic answers). Not tested against live Gemini.
- Verified payments need the service-role key and webhook secret; not tested against live Stripe.
- No bank feeds, payment rails or MCP server yet (shown as roadmap). Team invites not implemented.
- Testimonials/case studies are illustrative with fictional companies; legal pages are template text and need legal review.
- Database schema/RLS and app query shapes were tested on local Postgres + PostgREST (31/34 checks passed; the 3 misses were wrong test expectations on counts, not RLS). Not yet run against the live Supabase project.
- Plan names: Starter $47, Growth $57, Scale $97.
