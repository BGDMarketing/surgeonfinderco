# SurgeonFinder.co — static prototype

A static HTML/CSS/JS prototype of SurgeonFinder.co ("The Connected Surgical Ecosystem").

## Files
- `index.html` — the whole site (layout, styles, search, profiles, forms, routing)
- `guides.js` — 38 patient guides with numbered sources (orthopaedic + meningioma series)
- `stats.js` — 9 body-region statistics hubs with sources

## Run locally
Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

Then visit http://localhost:8000

## Deploy (GitHub Pages)
Push to a repository, then in **Settings → Pages** choose the `main` branch and `/ (root)`.
The site uses hash links (e.g. `#guide-acl-recovery-time`), so no server rewrites are needed.

## Before launch
- All surgeon profiles and partners are fictional samples.
- Search and forms are prototype only and send no data.
- Every guide is marked "Clinical review pending" until reviewed by a doctor.
- See the in-site **Build notes** page (`#build-notes`) for integrations, SEO and compliance checkpoints.
