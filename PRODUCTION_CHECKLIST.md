# Production Readiness Checklist — Hanuman Bhatta Company

Use this checklist before and right after deploying to **Cloudflare Pages**.

---

## A. Completed in Codebase

- [x] Static-first Astro + JavaScript + Tailwind CSS v4 architecture (zero React/TypeScript bloat).
- [x] Complete bilingual Hindi (default) + English routing (20 canonical public pages, `/hi/` alias marked `noindex, follow`).
- [x] Centralized product catalogue (`src/data/products.js`) — Awwal Grade 1 (₹9 / ₹9,000) and Lal Peti Grade 1.5 (₹8.50 / ₹8,500); no fake second-class product.
- [x] Reusable live `BrickCalculator` + upgraded `EnquiryForm` (8 fields, live estimate, duplicate guard, preserves inputs on error, confirms only after Supabase `INSERT`).
- [x] Complete Admin Dashboard (`/admin/login/`, `/admin/`, `/admin/products/`, `/admin/enquiries/`, `/admin/gallery/`, `/admin/settings/`), all `noindex, nofollow`, zero `innerHTML =`.
- [x] SQL migrations `0001`–`0005` + seed `001_initial_products.sql` (RLS on all 5 tables, `set search_path = ''`, non-recursive `is_admin()`, aligned 6 enquiry statuses, `business-media` storage policies).
- [x] Custom bilingual `404.astro` page (`noindex, nofollow`).
- [x] Cloudflare Pages `public/_headers` (security headers + static asset caching + `/admin/*` `no-store`).
- [x] Zero localhost URLs, zero test credentials, zero fake phone numbers, zero fake reviews/ratings/statistics in production output.
- [x] Production build (`npm run build`) passes cleanly with zero errors/warnings.

---

## B. Required Before Deployment (Manual Configuration)

- [ ] **Purchase production domain** and set `PUBLIC_SITE_URL=https://YOUR-REAL-DOMAIN.in` in `.env` and Cloudflare Pages.
- [ ] **Uncomment & update `Sitemap:`** line in `public/robots.txt` to match `PUBLIC_SITE_URL`.
- [ ] **Supply verified business contact info** in `.env` and Cloudflare Pages:
  - `PUBLIC_PHONE_NUMBER=+91...`
  - `PUBLIC_WHATSAPP_NUMBER=+91...`
  - `PUBLIC_MAPS_URL=https://maps.app.goo.gl/...`
- [ ] **Configure Supabase credentials** in `.env` and Cloudflare Pages:
  - `PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co`
  - `PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...`
  - Confirm **no** `service_role` or `sb_secret_*` key is ever added to `PUBLIC_*`.
- [ ] **Run Supabase SQL migrations** in order (`0001` → `0002` → `0003` → `0004` → `0005` → `seed/001_initial_products.sql`).
- [ ] **Disable public signups** in Supabase Auth, create the first admin user in the Dashboard, and insert its UUID into `public.admin_users`.
- [ ] **Upload authentic compressed photographs** (WebP/AVIF) for the hero, Awwal Brick, Lal Peti Brick, 8 manufacturing steps, tractor-trolley delivery, and social OG image.
- [ ] **Initialize Git safely** (`.env` is already in `.gitignore`; verify `git status` shows no secrets before pushing).

---

## C. Cloudflare Pages Build Settings

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node.js version:** `20` or `22`+ (built locally on `v24.11.1`)

---

## D. Post-Deployment Verification

- [ ] Confirm custom domain serves HTTPS cleanly with no mixed-content errors.
- [ ] Confirm `public/_headers` headers appear on responses (`X-Frame-Options`, `X-Content-Type-Options`, `Cache-Control`).
- [ ] Confirm `/sitemap-index.xml` and `/sitemap-0.xml` list **20 canonical URLs** (zero `/admin/`, zero `/hi/`).
- [ ] Verify RLS policies per [SUPABASE_SETUP.md](SUPABASE_SETUP.md) (anonymous users cannot read `enquiries` or upload files).
- [ ] Test full live flow: admin login → product price edit → public price update → enquiry submit → status update → gallery upload/delete → settings save → logout.
- [ ] Test mobile responsiveness at `390×844` (Android Chrome) and `1280×800` (desktop).
- [ ] Run Google Search Console, Bing Webmaster Tools, Schema Validator, Rich Results Test, and PageSpeed Insights per [SEO_SETUP.md](SEO_SETUP.md).
- [ ] Verify custom `/404` page renders on an invalid URL.

---

## E. Deployment Blockers Right Now

1. No live `PUBLIC_SITE_URL` domain configured yet.
2. No `PUBLIC_SUPABASE_URL` / `PUBLIC_SUPABASE_PUBLISHABLE_KEY` configured yet (migrations `0001`–`0005` not executed).
3. No verified `PUBLIC_PHONE_NUMBER` / `PUBLIC_WHATSAPP_NUMBER` / `PUBLIC_MAPS_URL` supplied yet.
4. No authentic kiln/product photographs uploaded yet (placeholders currently shown).
