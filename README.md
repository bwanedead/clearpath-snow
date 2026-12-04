# Clearpath — snow removal by Ryan Betts

Solo shovel snow clearing site: marketing pages, booking/subscription UI, Stripe Checkout, contact intake, FAQ, and legal placeholders.

Temporary brand name **Clearpath** — rename in `src/lib/config.ts` when you lock the final name.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Stripe Checkout (one-time payment + subscription)
- Optional Resend for contact email

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm start       # serve production build
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Marketing home |
| `/services` | Scope + pricing |
| `/how-it-works` | Booking process |
| `/faq` | FAQ |
| `/book` | One-time + subscription booking |
| `/book/success` | Confirmation (Stripe or demo) |
| `/contact` | Contact form |
| `/privacy` · `/terms` | Legal placeholders |
| `/sitemap.xml` · `/robots.txt` | SEO basics |

## Environment

Copy `.env.example` → `.env.local`. Placeholders only — never commit live secrets.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for Checkout redirects + sitemap |
| `CONTACT_EMAIL` | Public contact + form destination |
| `CONTACT_PHONE` | Optional phone on contact page |
| `STRIPE_SECRET_KEY` | Stripe secret (test key for local) |
| `STRIPE_PRICE_ONE_OFF` | Optional Dashboard price ID for one-offs |
| `STRIPE_PRICE_SUBSCRIPTION` | Optional Dashboard price ID for season sub |
| `RESEND_API_KEY` / `CONTACT_FROM_EMAIL` | Optional email send for contact form |

### Demo mode

- **No Stripe keys:** booking validates, then redirects to `/book/success?demo=1` so the flow completes.
- **No Resend keys:** contact form succeeds with a clear demo message; payload is logged server-side.

## What’s left for go-live

- Final business name (Clearpath is temporary)
- Exact service city / area copy in `serviceConfig`
- Real pricing amounts (and Stripe Prices if using Price IDs)
- Stripe live keys + webhook fulfillment
- Resend (or other) email for contact
- Domain + hosting
- Facebook / Meta ads once the domain is live

## Key files

- `src/lib/config.ts` — brand, area, scope, pricing, FAQ
- `src/app/api/checkout/route.ts` — Stripe Checkout + demo redirect
- `src/app/api/contact/route.ts` — contact intake
- `src/components/BookingForm.tsx` — booking UI
