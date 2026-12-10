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
- See the in-site **Build notes** page (`/build-notes/`) for integrations, SEO and compliance checkpoints.
