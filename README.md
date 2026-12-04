# Clearpath — snow removal by Ryan Betts

Solo shovel snow clearing site: marketing pages, booking/subscription UI, and Stripe Checkout.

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

## Environment

Copy `.env.example` → `.env.local`. Placeholders only — never commit live secrets.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for Checkout redirects |
| `CONTACT_EMAIL` | Public contact + form destination |
| `CONTACT_PHONE` | Optional phone on contact page |
| `STRIPE_SECRET_KEY` | Stripe secret (test key for local) |
| `STRIPE_PRICE_ONE_OFF` | Optional Dashboard price ID for one-offs |
| `STRIPE_PRICE_SUBSCRIPTION` | Optional Dashboard price ID for season sub |
| `RESEND_API_KEY` / `CONTACT_FROM_EMAIL` | Optional email send for contact form |

Without Stripe keys, `/api/checkout` validates the booking form and returns a clear demo stub (no charge). Without Resend, contact messages are logged server-side with a TODO-style response.

## What’s implemented

- Home, Services & pricing, How it works, Contact, Book (+ success)
- Service scope, honest positioning, placeholder pricing
- Service-area / schedule constraints in `src/lib/config.ts`
- Stripe Checkout session creation (payment + subscription modes)
- Contact API with Resend path or stub

## What’s stubbed / left for go-live

- **Business name** — Clearpath is temporary
- **Service city / exact area** — edit `serviceConfig` in `src/lib/config.ts`
- **Real pricing** — edit `pricingConfig` (and Stripe Prices if you use Price IDs)
- **Stripe live keys** + webhook fulfillment (email Ryan, calendar hold, etc.)
- **Email provider** — Resend (or swap provider) for reliable contact delivery
- **Domain + hosting** (Vercel is a natural fit)
- **Facebook / Meta ads** creative and pixel once the domain is live
- Optional: address geofencing, calendar sync, customer portal for subscriptions

## Key files

- `src/lib/config.ts` — brand, area, scope, pricing
- `src/app/api/checkout/route.ts` — Stripe Checkout
- `src/app/api/contact/route.ts` — contact intake
- `src/components/BookingForm.tsx` — booking UI
