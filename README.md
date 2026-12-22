# SurgeonFinder.co

Next.js (App Router) build of SurgeonFinder.co ("The Connected Surgical Ecosystem"), deployed on Vercel.
Migrated from the single-file static prototype; design, copy and behaviour are unchanged, but every page now has its own URL.

## Run locally

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # production build (all pages are pre-rendered as static HTML)

## Where things live

| What | Where |
| --- | --- |
| Patient guides (38, with sources) | `lib/guides-data.ts` |
| Stats hubs (9) and their sources | `lib/stats-data.ts` |
| Sample surgeons, specialties, partner cards, URL helpers | `lib/site.ts` |
| Page routes and SEO titles/descriptions | `app/**/page.tsx` |
| Page markup (converted from the prototype) | `components/views/*.tsx` |
| Interactive pieces (search, filters, forms, tabs, header) | `components/*.tsx` |
| Styles (unchanged from the prototype) | `app/globals.css` |
| Fonts (self-hosted Montserrat + Open Sans) | `app/fonts/` |

## URLs

| Page | URL |
| --- | --- |
| Patient guide | `/resources/patient-guides/<slug>/` |
| Stats hub | `/stats/<slug>/` |
| Surgeon profile | `/find-a-surgeon/<name-slug>/` |
| Search results | `/find-a-surgeon/?specialty=…&location=…&q=…` |

Old prototype links such as `/#guide-acl-recovery-time` are forwarded to the new URL in the browser.
`/sitemap.xml` and `/robots.txt` are generated at build time.

## Deploy

Vercel builds every push: `main` goes to production, other branches get preview URLs.
The old SiteGround FTP workflow has been removed.

## Before launch

- All surgeon profiles and partners are fictional samples.
- Search and forms are prototype only and send no data.
- Every guide is marked "Clinical review pending" until reviewed by a doctor.
- See the **Build notes** page in the password-protected admin area (`/admin/build-notes/`) for integrations, SEO and compliance checkpoints.

## Forms, referrals and admin (December 2026)

All forms post to `/api/submit/`, which validates them, saves them to Postgres and sends email through Resend.
Set these in Vercel → Project → Settings → Environment Variables:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres connection string (e.g. Neon from the Vercel Marketplace). The table is created automatically. |
| `RESEND_API_KEY`, `EMAIL_FROM` | Resend API key and a sender on a verified domain, e.g. `SurgeonFinder <hello@surgeonfinder.co>` |
| `ADMIN_EMAIL` | Where copies of every submission go |
| `ADMIN_PASSWORD` (`ADMIN_USER`, default `admin`) | Login for `/admin/`, which lists submissions and lets you set their status |
| `REFERRAL_EMAIL_RN1` … `RN4` | Each referral-network practice's inbox (see `lib/referral-network.ts`) |

- Referral network: `lib/referral-network.ts` (placeholders — set `placeholder: false` for real practices so they appear in the sitemap and Google).
- Topic hubs and city pages: `lib/hubs-data.ts`. City pages are `noindex` until `CITY_PAGES_INDEXABLE` is set to `true`.
- New guides: `lib/guides-extra.ts`.

## Paid listings and ad space (December 2026)

`/advertise/` sells listings to surgeons, practices and surgical product/service businesses: **US$300/month or US$1,200/year (USD)**.
The form saves the application (admin → "Paid listing / ad"), then sends the buyer to Stripe Checkout for a recurring subscription.

| Variable | Purpose |
| --- | --- |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_test_…` for testing, `sk_live_…` for real payments) |
| `STRIPE_WEBHOOK_SECRET` | Signing secret of the webhook below |
| `STRIPE_PRICE_MONTHLY`, `STRIPE_PRICE_YEARLY` | Optional Price IDs; without them the built-in US$300/month and US$1,200/year prices are used |
| `STRIPE_CURRENCY` | Optional, defaults to `usd` |
| `STRIPE_PORTAL_URL` | Optional Stripe customer-portal login link, shown to advertisers to manage or cancel |

Stripe → Developers → Webhooks → add endpoint `https://www.surgeonfinder.co/api/stripe-webhook/` with events
`checkout.session.completed`, `invoice.payment_failed`, `customer.subscription.deleted`.
Statuses then update automatically: awaiting payment → paid → (set "live" by hand once published) → payment failed / cancelled.
