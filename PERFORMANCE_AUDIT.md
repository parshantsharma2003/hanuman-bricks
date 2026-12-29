# Performance Audit — Hanuman Bhatta Company

> **Honesty note:** Lighthouse and live CrUX/PageSpeed Insights scores have **not** been measured yet because the site has not been deployed and Chrome remote debugging is unavailable in this environment. No scores are fabricated. Targets below remain goals to verify after deployment.

**Targets:** Performance 90+ · Accessibility 95+ · Best Practices 95+ · SEO 95+

---

## Findings & Fixes Applied

| Issue | What Was Wrong | What Was Changed | Status |
| --- | --- | --- | --- |
| Eager Supabase bundle on public homepage & catalogue | `src/lib/live-products.js` statically imported `api.js` (which imports `auth.js` and `@supabase/supabase-js`, ~222 KB uncompressed) on public pages even when Supabase was unconfigured. | Converted `live-products.js` and `BrickCalculator.astro` to dynamically `import('./api.js')` **only** when `isSupabaseConfigured` is true. Homepage entry script dropped to `52 bytes`. | **Resolved** |
| Render-blocking Google Fonts stylesheet | `BaseLayout.astro` loaded Google Fonts via a blocking `<link rel="stylesheet">`, delaying First Contentful Paint (FCP) on slower mobile networks. | Switched to `rel="preload" as="style"` + `media="print" onload="this.media='all'"` + `<noscript>` fallback while keeping `display=swap` and `preconnect`. | **Resolved** |
| Missing static asset caching headers | No Cloudflare Pages caching header rules existed for immutable hashed bundles (`/_astro/*`) or images. | Added `public/_headers` with `max-age=31536000, immutable` on `/_astro/*` and `max-age=604800, stale-while-revalidate=86400` on `/images/*`. | **Resolved** |
| Unused legacy component | `src/components/HomePlaceholder.astro` remained on disk unreferenced. | Deleted `HomePlaceholder.astro` and obsolete `src/pages/admin/.gitkeep`. | **Resolved** |
| Image lazy loading & CLS | Need explicit dimensions and non-lazy hero image. | `ImagePlaceholder.astro` enforces explicit `width`/`height` + `aspect-ratio`; hero and product primary images use `loading="eager"` + `fetchpriority="high"`, below-the-fold images use `loading="lazy"`. | **Resolved** (for placeholder & future `<img>` swaps) |
| Third-party scripts | Verify no analytics/chat/animation bloat. | Zero analytics widgets, zero heavy animation libraries, zero React runtime shipped on public pages. | **Verified clean** |

---

## Current Build Snapshot

- Static pages built: **28** (including custom `404.html`, 20 canonical public pages, `/hi/` alias, and 6 `/admin/` pages).
- Public CSS: single hashed stylesheet (`~41.6 KB` uncompressed; smaller with Brotli/Gzip on Cloudflare Pages).
- Homepage entry JS: `52 bytes` (dynamic Supabase fetch loads only when configured).
- Dependencies: strictly `astro`, `tailwindcss`, `@tailwindcss/vite`, `@astrojs/sitemap`, `@supabase/supabase-js`, `@lucide/astro`.

---

## Remaining Manual Actions (Post-Deployment)

1. **Supply authentic compressed photos**: Convert real kiln, Awwal Brick, Lal Peti Brick, manufacturing step, and tractor-trolley photos to **WebP or AVIF** (target ≤ 200 KB for the hero image, ≤ 120 KB for product/timeline cards).
2. **Optional self-hosted fonts**: Consider self-hosting subsetted Devanagari fonts if PageSpeed Insights reports third-party font latency on slow 3G/4G connections.
3. **Run PageSpeed Insights**: Test `/`, `/bricks/`, `/bricks/awwal-bricks/`, and `/contact/` on **Mobile** and **Desktop** after deploying to Cloudflare Pages.
4. **Monitor Real Core Web Vitals**: Check LCP (≤ 2.5s), INP (≤ 200ms), and CLS (≤ 0.1) in Google Search Console once traffic accumulates.
