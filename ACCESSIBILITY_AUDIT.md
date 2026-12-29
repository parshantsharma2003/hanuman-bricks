# Accessibility Audit — Hanuman Bhatta Company

> **Honesty note:** Manual screen-reader testing (NVDA/TalkBack/VoiceOver) and automated Lighthouse/axe browser audits have **not** been run in a live browser yet because Chrome remote debugging is unavailable here. All code-level WCAG 2.2 AA practices below were inspected and hardened in source files.

---

## Findings & Fixes Applied

| Issue | What Was Wrong | What Was Changed | Status |
| --- | --- | --- | --- |
| Muted text contrast slightly below WCAG AA | `--color-muted: #77736d` on ivory `#f8f6f1` yielded `~4.40:1` contrast (just under the `4.5:1` AA threshold for normal/small text). | Darkened `--color-muted` and `--color-ink-subtle` in `src/styles/global.css` to `#635f59` (`~5.8:1` on `#f8f6f1` and `~6.3:1` on `#ffffff`). | **Resolved** |
| Admin confirm dialog focus restoration | `AdminLayout.astro`'s modal moved focus to Cancel when opened and closed on Escape, but did not restore focus to the triggering button on close. | Saved `document.activeElement` before opening and restored focus cleanly inside `cleanup()`. | **Resolved** |
| Unconfigured WhatsApp links confusing keyboard/mobile users | Header CTA previously pointed to `https://wa.me/?text=...` without a number. | Updated `Header.astro` to route directly to `/contact/#enquiry` when `PUBLIC_WHATSAPP_NUMBER` is unset. | **Resolved** |

---

## Verified Accessibility Patterns

- **Document language**: Exact `<html lang="hi">` on Hindi pages and `<html lang="en">` on English pages.
- **Skip link**: Keyboard-accessible skip-to-main-content link present at top of `BaseLayout.astro`.
- **Heading hierarchy**: Exactly one `<h1>` per public page and logical `<h2>` → `<h3>` nesting.
- **Keyboard navigation & focus indicators**: Global `:focus-visible` outline (`2px solid #963c2c`, `2px` offset) preserved across links, buttons, and inputs.
- **Mobile navigation**: `aria-expanded`, `aria-controls`, localized `aria-label` updates, Escape-key close with focus return to toggle button.
- **Forms & validation**: Explicit `<label for="...">`, `aria-invalid`, `aria-describedby`, `role="alert"` inline validation errors, `role="status"` / `aria-live="polite"` confirmation and toast announcements, `<fieldset>/<legend>` for preferred language radio group.
- **Touch targets**: Public buttons and inputs enforce `min-h-[46px]`; mobile drawer rows enforce `min-h-[48px]`; compact mobile language switcher enforces `min-h-[40px]`.
- **Non-color status communication**: Admin status badges, active nav links, and form errors always combine **text labels, borders, or underlines** with color (never color alone).
- **Motion sensitivity**: Global `prefers-reduced-motion: reduce` disables smooth scrolling and transitions.
- **Semantic HTML**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<address>`, `<figure>`, `<details>/<summary>`, `<dl>/<dt>/<dd>`.

---

## Remaining Manual Tests

1. Test full keyboard-only traversal (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`) on both public pages and `/admin/*`.
2. Test with **Android TalkBack** on mobile Chrome (primary visitor device) across Hindi and English pages, especially `EnquiryForm`, `BrickCalculator`, and the mobile drawer.
3. Verify contrast and Devanagari glyph legibility with real uploaded photos once placeholders are replaced.
4. Run **Lighthouse Accessibility** and **axe DevTools** in Chrome after deployment (target: **95+**).
