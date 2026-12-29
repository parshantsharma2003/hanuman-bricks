# Security Audit — Hanuman Bhatta Company

> **Honesty note:** No `.git` repository exists in this workspace yet, so Git commit history could **not** be scanned. Database RLS policies and Storage policies have been reviewed statically in SQL files, **not** executed against a live Supabase project yet.

---

## Findings & Fixes Applied

| Issue | What Was Wrong | What Was Changed | Status |
| --- | --- | --- | --- |
| Missing HTTP security headers | Cloudflare Pages had no `public/_headers` configuration for hardening browser behavior. | Added `public/_headers` with `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and `Cache-Control: no-store` + `X-Robots-Tag: noindex, nofollow` on `/admin/*`. | **Resolved** |
| Missing public enquiry rate limiting | Public `enquiries` inserts have client-side duplicate protection only (30s identical-payload guard), which does not stop automated HTTP abuse against Supabase REST. | Documented limitation clearly below. Static Astro + Cloudflare Pages has no server runtime for custom rate limiting without Cloudflare Turnstile / WAF or Edge Functions. | **Manual action required** |
| Transitive `npm audit` findings | `npm audit --omit=dev` reports **5 vulnerabilities (3 moderate, 2 high)** in `css-what`, `css-select`, and `domutils` via `svgo` inside `astro@7.5.3`. | Did **not** run `npm audit fix --force` (would downgrade `astro` to `5.15.9`, a major breaking change). Note: these packages run at **build time only** on trusted local SVGs/CSS and are not shipped in browser runtime bundles. Monitor upstream Astro updates. | **Accepted build-time risk / monitor** |
| Header unconfigured WhatsApp CTA | `Header.astro` previously rendered `https://wa.me/?text=...` even when `PUBLIC_WHATSAPP_NUMBER` was unset. | Updated `Header.astro` to link to the localized `/contact/#enquiry` page until `PUBLIC_WHATSAPP_NUMBER` is confirmed. | **Resolved** |
| Custom error handling page | No custom `404.astro` existed. | Added bilingual `src/pages/404.astro` (`noindex, nofollow`) exposing zero stack traces or internal paths. | **Resolved** |

---

## Static Security Checklist (Verified in Codebase)

- **RLS on all 5 tables (`0002_rls_and_security.sql`)**: Enabled on `admin_users`, `products`, `enquiries`, `gallery`, and `site_settings`.
- **Safe `search_path` on SQL functions**: `public.is_admin()` and `public.set_updated_at()` both use `set search_path = ''`.
- **Non-recursive admin helper**: `public.is_admin()` uses `security definer`, `stable`, and `(select auth.uid())`.
- **No privilege escalation on `admin_users`**: Zero `INSERT`, `UPDATE`, or `DELETE` policies for `anon` or `authenticated`.
- **Private enquiries protection**: Anonymous visitors have `INSERT` only (`status = 'new'`), zero `SELECT` access; `submitEnquiry()` never chains `.select()`.
- **Storage bucket (`business-media`)**: Public read only; `INSERT`/`UPDATE`/`DELETE` restricted to `public.is_admin()`; `5 MB` max; MIME allowlist (`jpeg`, `png`, `webp`, `avif`).
- **No secret keys in frontend**: Static scan confirms zero `service_role` keys, zero `sb_secret_*` values, zero `.signUp()` calls, and zero `innerHTML =` assignments across `src/`. `src/lib/env.js` explicitly rejects `sb_secret_*` keys if accidentally placed in `PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- **Admin authentication**: Email/password login via Supabase Auth; `signInAdmin()` verifies `admin_users` membership immediately after sign-in and signs out non-admin accounts; expired JWTs redirect to `/admin/login/?reason=expired`.
- **`.gitignore` & `.env.example`**: `.env` and `.env.*` ignored; only blank placeholders in `.env.example`.

---

## Remaining Limitations & Manual Actions

1. **Execute & test live RLS in Supabase**: Run migrations `0001`–`0005` and verify every anonymous/non-admin/admin test in `SUPABASE_SETUP.md`.
2. **Disable public Auth signups**: Ensure **Allow new users to sign up** is turned **OFF** in Supabase Dashboard.
3. **Add rate limiting / bot protection for enquiries**: Enable Cloudflare WAF rate limiting rules and/or add Cloudflare Turnstile + a Supabase Edge Function if spam enquiries occur.
4. **Optional Content-Security-Policy (CSP)**: Once your final Supabase project URL and domain are confirmed, add a tailored `Content-Security-Policy` header in `public/_headers` (allowing `'self'`, your `*.supabase.co` origin, `fonts.googleapis.com`, and `fonts.gstatic.com`) and test thoroughly so inline Astro scripts and admin uploads keep working.
5. **Audit future Git history**: Once `git init` is performed, confirm `.env` is never committed (use `git status` before every push).
6. **Track Astro patch releases**: Upgrade `astro` within v7 once upstream updates `svgo` / `css-select` / `domutils` to clear the build-time `npm audit` warnings.
