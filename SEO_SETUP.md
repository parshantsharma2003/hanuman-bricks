# SEO & Search Engine Verification Guide — Hanuman Bhatta Company

> **Status:** Technical SEO metadata, Schema.org structured data, bilingual routing, `robots.txt`, non-blocking fonts, and buying/FAQ content are implemented in this repository. External search console registrations, domain verification, sitemap submission, and indexing requests have **not** been performed yet and require your manual action once the production domain is live.

---

## Before Starting: Configure Your Live Domain

1. Purchase your production domain (for example, `https://hanumanbhatta.in`).
2. Set `PUBLIC_SITE_URL` in `.env` (locally) and in **Cloudflare Pages → Settings → Environment variables** (Production):
   ```env
   PUBLIC_SITE_URL=https://YOUR-REAL-DOMAIN.in
   ```
3. Uncomment and update the `Sitemap:` line in `public/robots.txt`:
   ```txt
   Sitemap: https://YOUR-REAL-DOMAIN.in/sitemap-index.xml
   ```
4. Trigger a fresh deployment (`npm run build`). Canonical tags, reciprocal `hreflang` links (`hi-IN`, `en-IN`, `x-default`), `og:url`, `BreadcrumbList` URLs, `WebSite` URL, and `sitemap-index.xml` / `sitemap-0.xml` will activate automatically.

---

## 1. Google Search Console Setup

1. Open [Google Search Console](https://search.google.com/search-console).
2. Click **Add property**.
3. Choose **Domain** (recommended — covers `http`/`https` and `www`/non-`www` together) and enter `YOUR-REAL-DOMAIN.in`.

---

## 2. Domain Ownership Verification

1. Google Search Console provides a **TXT DNS record** (`google-site-verification=...`).
2. Open your DNS provider (Cloudflare DNS) and add:
   - **Type:** `TXT`
   - **Name:** `@`
   - **Content:** paste the exact string from Search Console
   - **TTL:** Auto
3. Return to Search Console and click **Verify**.

---

## 3. XML Sitemap Submission

1. In Search Console, open **Sitemaps** in the left menu.
2. Enter `sitemap-index.xml`.
3. Click **Submit**.
4. Verify status reads **Success** and confirms **20** discovered public URLs (10 Hindi + 10 English, with zero `/admin/` and zero `/hi/` pages).

---

## 4. Bing Webmaster Tools Setup

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Sign in and choose **Import from Google Search Console** (fastest method once Google verification is complete) OR add the domain manually via DNS TXT record.
3. Submit `https://YOUR-REAL-DOMAIN.in/sitemap-index.xml`.

---

## 5. Google Business Profile Website-Link Verification

1. Open your official **Google Business Profile** for **Hanuman Bhatta Company**.
2. Verify exact NAP consistency against the website:
   - **Name:** `Hanuman Bhatta Company`
   - **Address:** `Kahlpa-Bhanderi Road, Kahlpa, Gohana, Haryana – 131301, India`
   - **Phone:** Add the exact same verified number to both Google Business Profile and `PUBLIC_PHONE_NUMBER` / `/admin/settings/`.
   - **Website:** Set to `https://YOUR-REAL-DOMAIN.in/`.
3. Copy the verified Google Maps share link and set it as `PUBLIC_MAPS_URL` (and save in `/admin/settings/`).
4. Upload authentic photographs of the kiln, brick stacks, Awwal Brick, Lal Peti Brick, drying fields, and tractor-trolley loading.

---

## 6. Structured Data Testing

1. Open the [Schema Markup Validator](https://validator.schema.org/).
2. Test each key URL:
   - `/` (Hindi homepage: `LocalBusiness`, `WebSite`, `WebPage`)
   - `/en/` (English homepage)
   - `/bricks/awwal-bricks/` and `/en/bricks/awwal-bricks/` (`Product`, `BreadcrumbList`)
   - `/bricks/lal-peti-bricks/` and `/en/bricks/lal-peti-bricks/` (`Product`, `BreadcrumbList`)
   - `/faq/` and `/en/faq/` (`FAQPage`, `BreadcrumbList`)
3. Confirm **0 errors** and verify prices, address, and business name match visible page content.

---

## 7. Rich Results Test Instructions

1. Open Google's [Rich Results Test](https://search.google.com/test/rich-results).
2. Enter your live URLs for `/bricks/awwal-bricks/`, `/bricks/lal-peti-bricks/`, and `/faq/`.
3. Note: Google may show non-critical optional-field warnings for `Product` (such as missing `aggregateRating` or `review`). **Do not** add fake reviews or fabricated ratings to silence optional warnings.

---

## 8. PageSpeed Insights Testing

1. Open [PageSpeed Insights](https://pagespeed.web.dev/).
2. Test both **Mobile** (primary audience on Android) and **Desktop** for `/`, `/bricks/`, `/bricks/awwal-bricks/`, and `/contact/`.
3. Target Core Web Vitals thresholds:
   - **LCP** ≤ 2.5 s (ensure authentic hero photo is compressed WebP/AVIF ≤ 200 KB)
   - **INP** ≤ 200 ms
   - **CLS** ≤ 0.1

---

## 9. Indexing Inspection

1. In Search Console, use the top **URL Inspection** bar.
2. Inspect `/`, `/en/`, `/bricks/`, `/bricks/awwal-bricks/`, `/bricks/lal-peti-bricks/`, `/brick-price/`, `/manufacturing/`, and `/contact/`.
3. Confirm **User-declared canonical** matches **Google-selected canonical** and that alternate Hindi/English URLs are linked cleanly.

---

## 10. Requesting Indexing for Updated Pages

1. After publishing major content or price updates, paste the updated URL into **URL Inspection**.
2. Wait for inspection to finish, then click **Request Indexing**.
3. Avoid spamming repeated indexing requests for unchanged pages; Google re-crawls automatically via your XML sitemap.
