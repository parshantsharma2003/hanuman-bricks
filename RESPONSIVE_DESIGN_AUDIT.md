# Responsive Design Audit — Hanuman Bhatta Company

> **Honest testing disclosure:** Live Chrome viewport screenshot inspection could not run in this environment because Chrome remote debugging (`DevToolsActivePort`) is disabled. All fixes below were verified through **source-level layout/breakpoint auditing, fixed-width/overflow scanning across `src/`, and production `npm run build`**. Manual visual inspection across `320px`, `375px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px` is recommended after launching `npm run dev` or deploying to Cloudflare Pages.

---

## 1. Breakpoints & Fluid Architecture

Built mobile-first using Tailwind CSS v4 defaults + targeted fluid scales (no single blanket media query):

| Range | Target Devices | Key Layout Behavior |
| --- | --- | --- |
| `320px – 374px` | Small mobile | Tight `0.875rem` container padding, compact wordmark (`clamp` / safe truncate), full-width buttons & form fields, single-column KPI strip on `/admin/`, stacked product/price/enquiry cards |
| `375px – 479px` | Standard mobile | `0.875–1.125rem` side padding, `2×2` symmetric KPI strip (`min-[380px]:grid-cols-2`), full-width CTAs, zero horizontal table scrolling |
| `480px – 767px` | Large mobile | `1.125–1.75rem` padding, comfortable vertical timeline with `4:3` photo slots, stacked admin & public comparison cards |
| `768px – 1023px` | Tablet (`md:`) | 2-column product/form/guide grids, full comparison & admin tables, balanced `2-col` manufacturing process grid |
| `1024px – 1279px` | Laptop (`lg:`) | Desktop public horizontal navigation, fixed `w-64` charcoal admin sidebar, `3-col` manufacturing grid (avoids cramped 7-column Hindi titles at `1024px`), `4-col` KPI strip |
| `1280px – 1439px` | Desktop (`xl:`) | Full **7-column horizontal manufacturing timeline rail**, generous editorial whitespace |
| `1440px – 1920px+` | Large & wide desktop | Centered `max-width: 78rem` (`1248px`) container with balanced editorial margins (never stretched edge-to-edge) |

---

## 2. Pages Inspected

- **Public (Hindi & English):** `/`, `/en/`, `/bricks/`, `/en/bricks/`, `/bricks/awwal-bricks/`, `/en/bricks/awwal-bricks/`, `/bricks/lal-peti-bricks/`, `/en/bricks/lal-peti-bricks/`, `/brick-price/`, `/en/brick-price/`, `/manufacturing/`, `/en/manufacturing/`, `/about/`, `/en/about/`, `/areas-we-serve/`, `/en/areas-we-serve/`, `/contact/`, `/en/contact/`, `/faq/`, `/en/faq/`, `/404.html`
- **Admin:** `/admin/login/`, `/admin/`, `/admin/products/`, `/admin/enquiries/`, `/admin/gallery/`, `/admin/settings/`

---

## 3. Components & Pages Modified

- [global.css](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/styles/global.css) — added `min-h-dvh`, `overflow-wrap: break-word`, fluid `clamp()` heading classes (`.heading-hero` tuned for both Latin and Devanagari, `.heading-page`, `.heading-section`), `max-width: 100%` defaults on `img`, `input`, `select`, `textarea`, tighter `< 400px` container padding.
- [Header.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/components/Header.astro) — fixed `320px` overflow by letting brand wordmark flex with `min-w-0 truncate` instead of `whitespace-nowrap`, tighter mobile gaps, smaller mobile brick mark, scrollable drawer (`max-h-[calc(100dvh-4rem)] overflow-y-auto`), background scroll lock while open, Escape close with focus return, and automatic unlock when resizing to `≥ 1024px`.
- [LanguageSwitcher.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/components/LanguageSwitcher.astro) — tighter `< 380px` horizontal padding while maintaining `40px` touch height.
- [FloatingActions.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/components/FloatingActions.astro) & [Footer.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/components/Footer.astro) — safe-area insets (`env(safe-area-inset-bottom)` / `env(safe-area-inset-right)`) and matching footer bottom clearance so floating buttons never overlap footer links or notches.
- [HeroSection.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/components/home/HeroSection.astro) & [PageHeader.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/components/PageHeader.astro) — applied fluid `clamp()` heading classes so Devanagari headlines scale gracefully from `320px` to `1920px`.
- [ManufacturingTimeline.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/components/home/ManufacturingTimeline.astro) — resolved cramped `1024px` 7-column titles by moving the 7-column horizontal rail to `xl:grid-cols-7` (`1280px+`) and adding a clean `md:grid-cols-2 lg:grid-cols-3` intermediate layout.
- [BricksCatalogPage.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/components/pages/BricksCatalogPage.astro) & [BrickPricePage.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/components/pages/BrickPricePage.astro) — added zero-horizontal-scroll **stacked mobile cards (`md:hidden`)** alongside clean tablet/desktop tables (`hidden md:block`).
- [EnquiryForm.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/components/EnquiryForm.astro) & [BrickCalculator.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/components/BrickCalculator.astro) — added `[&>*]:min-w-0` on form grids so long Hindi `<select>` labels never force overflow on narrow screens.
- [AdminLayout.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/layouts/AdminLayout.astro) — scrollable mobile admin drawer (`max-h-[calc(100dvh-3.5rem)] overflow-y-auto`), background scroll lock, Escape close with focus return, resize unlock at `≥ 1024px`.
- [admin/index.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/pages/admin/index.astro) — replaced asymmetric `divide-x divide-y` KPI borders with symmetric `gap-px bg-rule` (`1-col` `< 380px`, `2×2` tablet/phone, `4×1` desktop) and added **stacked mobile cards** for recently received enquiries.
- [admin/products.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/pages/admin/products.astro) — added **stacked mobile product cards** with touch-friendly `Edit`, `Delete`, and `Published/Draft` toggles alongside the desktop table, plus `[&>*]:min-w-0` on file-upload grid.
- [admin/enquiries.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/pages/admin/enquiries.astro) — added **stacked mobile enquiry cards** with full-width status dropdown, `View Details`, and `Delete` actions alongside the desktop table.
- [admin/gallery.astro](file:///c:/Users/parsh/OneDrive/Desktop/Hanuman%20brick%20company/src/pages/admin/gallery.astro) — added `[&>*]:min-w-0` on upload/preview grid.

---

## 4. Mobile, Tablet & Desktop Issues Fixed

- **Small mobile (`320px – 375px`):**
  - Header wordmark overflow eliminated.
  - Horizontal table scrolling eliminated on `/bricks/`, `/brick-price/`, `/admin/`, `/admin/products/`, and `/admin/enquiries/`.
  - Long Hindi `<select>` options and `<input type="file">` controls constrained inside grid columns.
  - Hero and page headings scale down smoothly via `clamp()`.
  - Floating Call/WhatsApp buttons respect device safe-area insets.
  - Admin KPI grid stacks symmetrically at `< 380px`.
- **Tablet & compact laptop (`768px – 1024px`):**
  - Manufacturing timeline upgraded to a crisp 2-col (`768px`) / 3-col (`1024px`) layout instead of squeezing 7 narrow columns onto `1024px`.
  - Admin sidebar switches cleanly at `1024px` (`lg:`).
- **Desktop (`1280px – 1920px`):**
  - Full 7-column horizontal manufacturing timeline preserved at `1280px+`.
  - Editorial `78rem` container keeps line lengths readable on `1440px` and `1920px` displays.

---

## 5. Verification Status & Remaining Manual Checks

- **Code & build verification:** Verified via `npm run build` (`28` static pages built cleanly) and static scan confirming zero unguarded `min-w-[...]` tables remain visible on mobile (`< md`), zero `innerHTML =`, and clean SEO metadata preserved.
- **Not executed (environment limitation):** Live interactive browser screenshots at `320px`, `375px`, `390px`, `768px`, `1024px`, and `1440px` were **not** captured because Chrome remote debugging is unavailable here.
- **Recommended manual visual pass:** Open Chrome DevTools Device Toolbar (`Ctrl+Shift+M`) against `npm run dev` (or live Cloudflare Pages preview) and spot-check Hindi and English pages across `320×568`, `375×812`, `390×844`, `768×1024`, `1024×768`, `1280×800`, `1440×900`, and `1920×1080` — especially with real kiln/product photographs once uploaded.
