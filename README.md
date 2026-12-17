# DocDecode

Document intelligence SaaS: **Parse, Extract, Split, Classify, Fill** and a workspace to run and review them.
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · Supabase (auth, Postgres, storage, RLS) · Gemini API · Stripe Payment Links.

- Public site: home, 6 product pages, 7 industry pages, pricing (+calculator), security, docs, guides, about, contact, legal.
- Auth: sign up, sign in, sign out, password reset, protected `/app/*` routes.
- App: dashboard, 5 working tools, job history/detail with JSON export and delete, billing, settings, credit tracking.
- Setup: `supabase/schema.sql`, `.env.example`, and `DEPLOY_HOSTINGER.md`.

## Known limitations
- No public API or API keys yet (workspace only).
- Fill returns detected fields and filled text; it does not write back into the PDF.
- Accounts are individual (no organizations/teams). No notifications.
- No customer logos/testimonials (none exist yet).
- No SOC 2 / HIPAA claims.
