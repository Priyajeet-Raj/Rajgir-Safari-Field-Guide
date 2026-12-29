# Rajgir Safari Field Guide (PWA)

An independent, bilingual (**English & Hindi**), offline-first Progressive Web App designed as a calm digital wildlife companion for visitors exploring **Rajgir Zoo Safari, Nalanda, Bihar, India**.

> **Disclaimer:** This is an independent educational project. It is not officially affiliated with, operated by, or endorsed by Rajgir Zoo Safari, the Department of Environment, Forest and Climate Change (Government of Bihar), or the Central Zoo Authority.

## Key Features

- **Bilingual Experience (English & हिन्दी):** Full translation across navigation, onboarding, safari zones, 13 species profiles, 9 conservation chapters, 12 quiz questions, Digital Safari Passport, offline banners, and project documentation. Uses **Playfair Display**, **DM Sans**, and **Noto Sans Devanagari**.
- **Manual Safari Zone Explorer:** Select the zone your bus is entering (`Herbivore`, `Bear`, `Leopard`, `Tiger`, `Lion` + separate walk-through `Exotic Aviary`) with zero GPS or internet dependency.
- **Wildlife Encyclopedia & 19-Section Species Profiles:** Instant offline search by English name, Hindi name, or scientific name, with taxonomy and IUCN Red List status filters. Clearly separates general species biology from verified Rajgir Zoo Safari notes.
- **Conservation Education Centre:** Nine structured chapters written for families, children, and travellers, plus an interactive personal visitor pledge checklist.
- **Interactive Wildlife Quiz:** Twelve scientifically grounded bilingual multiple-choice questions with topic filters, immediate feedback, explanations, score tracking, and replay.
- **Digital Safari Passport:** Tracks explored zones, discovered species, read chapters, quiz mastery, pledges, and 6 earned badges locally using **IndexedDB** (with `localStorage` fallback). No account required.
- **Offline-First PWA:** Configured with `vite-plugin-pwa` (Workbox service worker, Web App Manifest, PNG icons including padded maskable icon & iOS Apple Touch Icon, runtime image/font caching, and in-app install button).

## Data Architecture

All wildlife content is separated from UI components inside `src/data/`:

- `src/data/zones.ts` — Verified zone metadata and Bihar Forest Department references
- `src/data/species.ts` — Bilingual species profiles with IUCN/CITES/WPA citations and verification flags
- `src/data/conservation.ts` — 9 conservation chapters, visitor pledges, and daily facts
- `src/data/quiz.ts` — 12 bilingual quiz questions
- `src/i18n/translations.ts` — Centralized English/Hindi interface copy
- `src/utils/storage.ts` — IndexedDB + `localStorage` persistence for the Digital Safari Passport

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploying

This app is a static Vite SPA with Workbox PWA generation. After running `npm run build`, deploy the `dist/` directory to any HTTPS static host (Cloud Run, Netlify, Vercel, Cloudflare Pages, or Firebase Hosting). Configure SPA fallback rewrites so all routes (e.g. `/zones/tiger-safari`, `/wildlife/asiatic-lion`) serve `index.html`.

HTTPS is required for service worker registration, offline caching, and home-screen installation prompts.

## Data Requiring Official Verification

The following items are intentionally left uninvented and flagged inside the app's **About** page pending official Bihar Forest Department / Central Zoo Authority records:

1. Current exact animal counts, individual names, ages, sexes, and origins per enclosure.
2. Exact official area (in hectares) for the Bear, Leopard, and Tiger safari zones, plus the Exotic Aviary.
3. Daily operational bus entry order and geo-referenced internal enclosure route map.
4. Exact post-2022 Wild Life (Protection) Amendment Act Gazette Schedule numbers for chital, sambar, hog deer, barking deer, nilgai, and wild boar.
5. Complete current inventory of bird species inside the Exotic Aviary and native species in the butterfly zone.
6. Official reptile inventory (if any reptile exhibits are confirmed in future updates).

## Primary Public References

- Department of Environment, Forest & Climate Change, Govt. of Bihar — https://rajgirsafari.bihar.gov.in
- IUCN Red List of Threatened Species — https://www.iucnredlist.org
- CITES — https://cites.org

## Credits

Developed by Priyajeet Raj.
