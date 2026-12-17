# Deploying DocDecode on Hostinger (Node.js hosting)

Requires a Hostinger plan with **Node.js Web Apps** (Business / Cloud / VPS). Plain shared PHP hosting cannot run Next.js.

## 1. One-time Supabase setup
1. Supabase Dashboard -> **SQL Editor** -> paste and run `supabase/schema.sql`. (Tables, RLS, signup trigger, credit function, private `documents` bucket.)
2. **Authentication -> URL Configuration**: set *Site URL* to your domain and add `https://your-domain.com/auth/callback` to *Redirect URLs*.
3. **Project Settings -> API**: copy the `service_role` key (used only by the Stripe webhook; keep secret).

## 2. Create the app in hPanel
1. hPanel -> **Websites -> Add website -> Node.js Apps -> Import Git repository** and pick `rejoicenkwocha3-spec/DocDecode`.
2. Framework: **Next.js** (or "Other"). Node version: **20 or 22**.
3. Build command: `npm install && npm run build`
4. Start command / entry file: `npm start` (runs `node server.js`)
5. Add the environment variables below, then **Deploy**. Redeploy on each push.

## 3. Environment variables
| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | yes | Public. Must be set **before build** (inlined). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | Public. Set before build. |
| `NEXT_PUBLIC_SITE_URL` | yes | e.g. `https://your-domain.com`. |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER` / `_GROWTH` / `_SCALE` | yes | Stripe Payment Links ($47 / $57 / $97). Set before build. |
| `GEMINI_API_KEY` | for AI tools | Server only. Without it tools return a clear "not configured" error. |
| `GEMINI_MODEL` | no | Default `gemini-2.5-flash`. |
| `SUPABASE_SERVICE_ROLE_KEY` | for payments | Server only. Webhook uses it to activate plans. |
| `STRIPE_WEBHOOK_SECRET` | for payments | `whsec_...` from the Stripe webhook endpoint. |

`PORT` is provided by Hostinger. Never commit `.env*` (already git-ignored).

## 4. Stripe (verified payments)
1. Stripe Dashboard -> **Developers -> Webhooks -> Add endpoint**: `https://your-domain.com/api/stripe/webhook`, event `checkout.session.completed`. Copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
2. On each Payment Link, set **After payment -> redirect** to `https://your-domain.com/app/billing?status=success`.
3. Plans activate **only** when the signed webhook arrives (amount 4700/5700/9700 cents maps to Starter/Growth/Scale). A redirect alone grants nothing. The upgrade button sends `client_reference_id` so the payer is matched to their account.

## 5. Domain and SSL
Connect your domain under the website in hPanel and enable the free SSL, then update `NEXT_PUBLIC_SITE_URL` and the Supabase redirect URLs.

## Local development
```
cp .env.example .env.local   # fill in values
npm install
npm run dev
```
