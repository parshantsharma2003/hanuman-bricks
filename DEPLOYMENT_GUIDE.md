# Deployment & Handover Guide — Hanuman Bhatta Company

> **Honest Status Notice:** This guide prepares your repository for **GitHub → Cloudflare Pages → Supabase → Custom Domain**. No Git repository has been pushed, no Cloudflare Pages project has been created, no domain purchase is assumed, and no live Supabase credentials have been connected yet. Complete each manual step below using your own accounts.

---

## 1. Project Architecture

- **Framework:** Astro `^7.5.3` (`output: 'static'`, `trailingSlash: 'always'`)
- **Language:** Plain JavaScript (no TypeScript, no React runtime on public pages)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Backend / Database / Auth / Storage:** Supabase (`@supabase/supabase-js`)
- **Hosting:** Cloudflare Pages (static `dist/` output — no Node server or SPA catch-all redirect needed)
- **Public Routes:** 10 Hindi (default `/`) + 10 English (`/en/...`) canonical pages, `/hi/` alias (`noindex, follow`), and custom `404.html` (`noindex`)
- **Admin Routes:** `/admin/login/`, `/admin/`, `/admin/products/`, `/admin/enquiries/`, `/admin/gallery/`, `/admin/settings/` (`noindex, nofollow` + `X-Robots-Tag: noindex, nofollow` + `Cache-Control: no-store`)
- **Security & Caching Headers:** `public/_headers` (auto-copied to `dist/_headers`)

---

## 2. GitHub Repository Preparation

### Pre-Push Safety Verification
- `.gitignore` excludes `dist/`, `.astro/`, `node_modules/`, `.env`, `.env.*` (while keeping `.env.example`), logs, and IDE files.
- No `.env` file, no `service_role` / `sb_secret_*` keys, no passwords, and no temporary test files exist in the project root.

### Exact Windows PowerShell Commands

Run these inside `c:\Users\parsh\OneDrive\Desktop\Hanuman brick company`:

```powershell
# 1. Initialize Git (only if .git does not already exist)
git init -b main

# 2. Check which files will be staged (confirm NO .env or secrets appear)
git status

# 3. Stage all project files
git add .

# 4. Double-check staged files before committing
git status

# 5. Create initial commit
git commit -m "Initial production-ready rebuild for Hanuman Bhatta Company"

# 6. Create an EMPTY repository on GitHub (do NOT initialize with README/.gitignore),
#    then copy its HTTPS URL and connect it:
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# 7. Push to GitHub
git push -u origin main
```

*(If you already created a GitHub repository with history, do **not** force-push. Clone or pull cleanly instead.)*

---

## 3. Cloudflare Pages Deployment

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. In the left sidebar, open **Workers & Pages**.
3. Check if a project for **Hanuman Bhatta Company** already exists (if yes, open it instead of creating a duplicate).
4. Otherwise click **Create → Pages → Connect to Git**.
5. Authorize GitHub (if not already connected) and select your repository.
6. Set:
   - **Project name:** e.g. `hanuman-bhatta-company`
   - **Production branch:** `main`
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
7. Open **Environment variables** and add your public variables (see Section 4 below).
8. Node version is pinned to **22** via `.nvmrc` (or set `NODE_VERSION=22` in Environment variables if needed).
9. Click **Save and Deploy**.
10. Watch the **Deployment log** until it prints `28 page(s) built` and `Success`.
11. Open the generated `https://<project>.pages.dev` URL to test the live site before connecting a custom domain.

> **Do NOT add a SPA `_redirects` catch-all (`/* /index.html 200`).** Astro outputs real HTML files per route plus `404.html` so broken URLs return genuine HTTP `404` status codes for SEO.

---

## 4. Production Environment Variables

| Variable | Local `.env` | Cloudflare Pages | Safe Publicly? | Purpose |
| --- | --- | --- | --- | --- |
| `PUBLIC_SUPABASE_URL` | Yes | Yes (Production & Preview) | Yes | Supabase Project URL (`https://<ref>.supabase.co`) |
| `PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Yes (Production & Preview) | Yes | Supabase Publishable key (`sb_publishable_...`) |
| `PUBLIC_SITE_URL` | Optional | Yes (Production only, once domain is live) | Yes | Canonical domain (e.g. `https://hanumanbhatta.in`) — activates canonicals, `hreflang`, `og:url`, `WebSite`, `BreadcrumbList`, and XML sitemap |
| `PUBLIC_PHONE_NUMBER` | Optional | Yes (once verified) | Yes | Confirmed phone number (`+91...`) — enables `tel:` call buttons |
| `PUBLIC_WHATSAPP_NUMBER` | Optional | Yes (once verified) | Yes | Confirmed WhatsApp number (`+91...`) — enables `wa.me` links |
| `PUBLIC_MAPS_URL` | Optional | Yes (once verified) | Yes | Verified Google Maps location link |

**Never add or expose:**
- `SUPABASE_SERVICE_ROLE_KEY` or any `sb_secret_*` key
- Database passwords
- Administrator email passwords

*(Note: After changing any `PUBLIC_*` variable in Cloudflare Pages, trigger a **Retry deployment / new deployment** because Astro embeds `PUBLIC_*` values at build time.)*

---

## 5. Connecting the Custom Domain (`hanumanbhatta.in`)

> Skip this section until you verify availability and purchase `hanumanbhatta.in` (or your chosen domain). Your `https://<project>.pages.dev` subdomain will work normally in the meantime.

1. **Purchase or verify ownership** of `hanumanbhatta.in` at your registrar (Cloudflare Registrar, GoDaddy, Namecheap, etc.).
2. **Add the domain to Cloudflare:**
   - Cloudflare Dashboard → **Add a site** → enter `hanumanbhatta.in` → pick the **Free** plan.
   - If registered outside Cloudflare, Cloudflare will show two **nameservers** (e.g. `xxx.ns.cloudflare.com`). Replace your registrar's nameservers with those two values and wait for propagation (minutes to 24 hours).
3. **Add the domain to Cloudflare Pages:**
   - **Workers & Pages → your project → Custom domains → Set up a custom domain**.
   - Add `hanumanbhatta.in` (preferred canonical domain).
   - Optionally add `www.hanumanbhatta.in`.
4. **Understand the DNS records before confirming:**
   - **`CNAME @ → <project>.pages.dev`** (Proxied / orange cloud): routes your root domain `hanumanbhatta.in` to Cloudflare Pages using CNAME flattening.
   - **`CNAME www → <project>.pages.dev`** (Proxied / orange cloud): routes `www.hanumanbhatta.in` so redirect rules apply cleanly.
   - **`TXT @ → google-site-verification=...`**: added later during Google Search Console verification (proves domain ownership without affecting traffic).
5. **Enable HTTPS & verify SSL:**
   - Cloudflare automatically issues a Universal SSL certificate. Confirm **Status: Active** under Custom domains.
   - Under **SSL/TLS → Edge Certificates**, enable **Always Use HTTPS**.
6. **Redirect alternate hostname (`www` → non-`www`):**
   - Go to **Rules → Redirect Rules → Create rule**:
     - Match: `Hostname equals www.hanumanbhatta.in`
     - Redirect: Dynamic `concat("https://hanumanbhatta.in", http.request.uri.path)` with status **`301` (Permanent)**.
7. **Update `PUBLIC_SITE_URL` & `public/robots.txt`:**
   - Set `PUBLIC_SITE_URL=https://hanumanbhatta.in` in Cloudflare Pages Production env vars.
   - Uncomment `Sitemap: https://hanumanbhatta.in/sitemap-index.xml` in `public/robots.txt`, commit, and push.

---

## 6. Production Supabase Configuration

Complete all steps in [SUPABASE_SETUP.md](SUPABASE_SETUP.md), plus these **production Auth URL updates**:

1. Execute migrations in exact order inside **Supabase Dashboard → SQL Editor**:
   - `0001_initial_schema.sql`
   - `0002_rls_and_security.sql`
   - `0003_storage_business_media.sql`
   - `0004_update_enquiry_statuses.sql`
   - `0005_enquiry_delivery_location.sql`
   - `supabase/seed/001_initial_products.sql`
2. Disable public signups under **Authentication → Providers / Sign In** (`Allow new users to sign up` = **OFF**).
3. Create your first admin user in **Authentication → Users** (Auto Confirm enabled) and insert its UUID into `public.admin_users`.
4. **Update Authentication URLs (critical — remove localhost!):**
   - Go to **Authentication → URL Configuration**:
     - **Site URL:** `https://hanumanbhatta.in` (or your `*.pages.dev` URL until the custom domain is active)
     - **Redirect URLs:** add:
       - `https://hanumanbhatta.in/admin/login/`
       - `https://hanumanbhatta.in/admin/`
   - Remove any `http://localhost:...` redirect entries if not actively developing locally.
5. Verify RLS policies (anonymous `SELECT` on `enquiries` must return `[]`; anonymous upload to `business-media` must fail).

---

## 7. Live Website Verification Checklist

Test directly on your live HTTPS URL (never mark as passed until tested live):

- **Public Pages:** `/`, `/en/`, `/bricks/`, `/en/bricks/`, `/bricks/awwal-bricks/`, `/bricks/lal-peti-bricks/`, `/brick-price/`, `/manufacturing/`, `/about/`, `/areas-we-serve/`, `/contact/`, `/faq/`, and an invalid URL confirming `404.html`.
- **Customer Flow:** Quantity calculator live updates, enquiry submission + confirmation card (verify row appears in Supabase `enquiries` with `status = 'new'`), WhatsApp message encoding, `tel:` dialer on Android, mobile menu drawer, and language switching keeping the exact equivalent page.
- **Admin Flow:** `/admin/login/` with valid admin, wrong password error, unauthorized user rejection, `/admin/` KPI overview, product create/edit/price update/delete (confirm public site shows updated price), enquiry status update (`new → contacted → quoted → confirmed → completed → cancelled`), gallery image upload & delete, settings save, and logout redirect.

---

## 8. Production SEO Setup

Once `PUBLIC_SITE_URL` is live and deployed:
1. Open `https://hanumanbhatta.in/sitemap-index.xml` and confirm it lists `sitemap-0.xml` with **20 canonical URLs** (no `/admin/`, no `/hi/`).
2. Open `https://hanumanbhatta.in/robots.txt` and confirm `Sitemap:` points to your real domain and `/admin/` + `/hi/` are disallowed.
3. Follow [SEO_SETUP.md](SEO_SETUP.md) for:
   - Google Search Console domain verification (DNS TXT)
   - Sitemap submission
   - URL Inspection & requesting indexing for key public pages
   - Bing Webmaster Tools & Google Business Profile consistency
   - Rich Results Test & PageSpeed Insights
4. *(Optional)* **Google Analytics 4:** Not installed by default to keep performance fast and avoid unnecessary third-party cookies/scripts. If you later choose to add GA4, load only the measurement tag after privacy review.

---

## 9. Future Deployments, Monitoring & Rollback

### Deploy Future Changes
```powershell
git status
git add .
git commit -m "Describe your update"
git push origin main
```
Cloudflare Pages automatically builds and deploys every push to `main`.

### Monitoring
- **Build & deploy logs:** Cloudflare Dashboard → Workers & Pages → your project → **Deployments**.
- **Runtime errors:** Browser DevTools (**Console** + **Network** tabs).
- **Database & Auth errors:** Supabase Dashboard → **Logs** (Auth, Postgres, Storage, API).

### Roll Back a Broken Deployment
1. Open Cloudflare Dashboard → **Workers & Pages → your project → Deployments**.
2. Find the last known working deployment in the list.
3. Click the **⋯ (menu)** button next to it → **Rollback to this deployment**.
4. Cloudflare switches live traffic back immediately (seconds, no rebuild required). Then fix the bug locally and push a clean commit.

---

## 10. Common Troubleshooting

| Symptom | Likely Cause | Fix |
| --- | --- | --- |
| Build fails on Cloudflare | Node version mismatch or syntax error | Confirm `.nvmrc` (`22`) is pushed and `Build command` is `npm run build`, output `dist`. |
| Admin says "Supabase is not configured" | Env vars missing or added after build | Add `PUBLIC_SUPABASE_URL` & `PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Cloudflare Pages, then trigger a **new deployment**. |
| Admin login rejects valid account | User UUID not added to `public.admin_users` | Insert user UUID into `public.admin_users` via Supabase SQL Editor. |
| Enquiry submit fails | Migration `0005` not run or RLS policy issue | Run `0001`–`0005` in order; check Supabase API logs. |
| Image upload fails | `business-media` bucket/policies missing or file > 5 MB | Re-check `0003_storage_business_media.sql` and ensure JPEG/PNG/WebP/AVIF ≤ 5 MB. |
| Canonicals / sitemap missing | `PUBLIC_SITE_URL` is blank | Set `PUBLIC_SITE_URL` in Cloudflare Pages Production env vars and redeploy. |
