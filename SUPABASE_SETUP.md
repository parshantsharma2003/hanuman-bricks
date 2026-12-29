# Supabase Backend Setup Guide — Hanuman Bhatta Company

> **Status:** All SQL migrations, seed data, authentication helpers, and data-access modules are written in this repository. They have **not** been executed against your live Supabase project yet—complete the manual steps below to connect and verify your database.

---

## 1. Connect the Existing Supabase Project

1. Sign in to the [Supabase Dashboard](https://supabase.com/dashboard).
2. Open your existing **Hanuman Bhatta Company** project.
3. Confirm the project status is **Active**.

---

## 2. Where to Find the Project URL and Publishable Key

1. In your Supabase project, go to **Project Settings → API** (or **API Keys**).
2. Copy:
   - **Project URL** (`https://<project-ref>.supabase.co`) → use for `PUBLIC_SUPABASE_URL`
   - **Publishable key** (`sb_publishable_...`, or the legacy `anon` public key if your project has not migrated to publishable keys yet) → use for `PUBLIC_SUPABASE_PUBLISHABLE_KEY`
3. **Never** copy the **`service_role`** or **`sb_secret_*`** key into any `PUBLIC_*` variable, frontend file, or Git repository.

---

## 3. Configure Environment Variables

### Locally
1. Copy `.env.example` to `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Fill in only the public values in `.env`:
   ```env
   PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_KEY
   ```
3. Confirm `.env` is ignored by Git (already included in `.gitignore`).

### On Cloudflare Pages
1. Go to **Cloudflare Dashboard → Workers & Pages → your project → Settings → Environment variables**.
2. Add `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_PUBLISHABLE_KEY` for **Production** (and **Preview** if desired).
3. Trigger a new deployment so Astro bakes the public variables into the static build.

> When these variables are missing locally, the public website continues to work using the static product data in `src/data/products.js` and logs a development warning in the console.

---

## 4. Execute Database Migrations & Seed Data

In **Supabase Dashboard → SQL Editor → New query**, run the files in exact numeric order:

1. `supabase/migrations/0001_initial_schema.sql`
   - Creates `admin_users`, `products`, `enquiries`, `gallery`, `site_settings`, constraints, indexes, and `updated_at` triggers.
2. `supabase/migrations/0002_rls_and_security.sql`
   - Enables RLS on all 5 tables.
   - Creates the non-recursive `public.is_admin()` helper (`security definer`, `set search_path = ''`).
   - Adds least-privilege policies for public visitors and authenticated administrators.
3. `supabase/migrations/0003_storage_business_media.sql`
   - Creates the `business-media` bucket (5 MB limit; JPEG, PNG, WebP, AVIF only) and its read/write policies.
4. `supabase/migrations/0004_update_enquiry_statuses.sql`
   - Ensures the `enquiries.status` CHECK constraint matches the admin dashboard workflow (`new`, `contacted`, `quoted`, `confirmed`, `completed`, `cancelled`).
5. `supabase/migrations/0005_enquiry_delivery_location.sql`
   - Adds optional `delivery_location`, `product_slug`, and `estimated_cost` columns to `public.enquiries`.
6. `supabase/migrations/0006_expand_traditional_brick_types.sql`
   - Expands `public.products` with traditional Haryana metadata columns and supports nullable prices when `price_on_request = true`.
7. `supabase/seed/001_initial_products.sql`
   - Inserts the two confirmed-price products (**Awwal Brick** and **Lal Peti Brick**).
8. `supabase/seed/002_all_traditional_bricks.sql`
   - Backfills missing metadata on Awwal & Lal Peti without overwriting prices, and inserts the 6 additional traditional varieties with `price_on_request = true` and `image_url = NULL`.

*(If you use the Supabase CLI instead, you can run `supabase db push` after linking the project.)*

---

## 5. Create the First Administrator (No Public Registration)

1. Go to **Authentication → Providers → Email**:
   - Ensure **Email** provider is enabled.
   - Disable **Allow new users to sign up** (under **Authentication → Sign In / Providers** or **User Signups**) so public administrator registration is blocked.
2. Go to **Authentication → Users → Add user → Create new user**:
   - Enter the administrator's real email address and a strong unique password.
   - Enable **Auto Confirm User**.
   - Click **Create user**.
3. Copy the newly created user's **UUID** from the Users table.
4. Open **SQL Editor → New query** and run:
   ```sql
   insert into public.admin_users (user_id, role)
   values ('PASTE_AUTH_USER_UUID_HERE', 'super_admin');
   ```
5. Never store admin passwords in code, `.env`, or documentation.

---

## 6. Configure & Verify Supabase Storage

After running `0003_storage_business_media.sql`, check **Storage → Buckets → `business-media`**:

- Confirm bucket is **Public** (for serving published website imagery over CDN).
- Confirm **File size limit** is `5 MB`.
- Confirm **Allowed MIME types**: `image/jpeg`, `image/png`, `image/webp`, `image/avif`.
- Confirm **Policies** allow:
  - `SELECT` for `anon, authenticated` where `bucket_id = 'business-media'`
  - `INSERT`, `UPDATE`, `DELETE` for `authenticated` only when `public.is_admin()` is true
- Recommended folders inside `business-media`:
  - `products/`
  - `manufacturing/`
  - `kiln/`
  - `gallery/`
- Use descriptive lowercase filenames and WebP/AVIF formats where possible (helper: `generateMediaPath()` in `src/lib/api.js`).

> If your SQL Editor role ever blocks policy writes on `storage.objects`, create the 4 policies manually via **Storage → Policies → `business-media`** using the exact `using` / `with check` clauses from `0003_storage_business_media.sql`.

---

## 7. Verify Row Level Security (RLS) Policies

Run these checks after executing the migrations:

1. **Confirm RLS is enabled on every table** (SQL Editor):
   ```sql
   select tablename, rowsecurity
   from pg_tables
   where schemaname = 'public'
     and tablename in ('admin_users', 'products', 'enquiries', 'gallery', 'site_settings')
   order by tablename;
   ```
   Every row must show `rowsecurity = true`.

2. **Anonymous access test** (unauthenticated browser or `curl` using only the publishable key):
   - `GET /rest/v1/products?select=*` → returns only rows with `is_published = true`.
   - `GET /rest/v1/gallery?select=*` → returns only rows with `is_published = true`.
   - `GET /rest/v1/enquiries?select=*` → must return `[]` (no private customer data leaked).
   - `GET /rest/v1/site_settings?select=*` → must return `[]`.
   - `GET /rest/v1/admin_users?select=*` → must return `[]`.
   - `POST /rest/v1/products` with publishable key → must fail with `401`/`403` RLS violation.

3. **Authenticated non-admin test**:
   - Sign in as a user who is NOT in `public.admin_users`.
   - Confirm they cannot read `enquiries`, cannot modify `products`, and `signInAdmin()` in `src/lib/auth.js` signs them back out.

4. **Authenticated admin test**:
   - Sign in as the user added to `public.admin_users`.
   - Confirm reading/updating `enquiries`, managing `products`, `gallery`, `site_settings`, and uploading to `business-media` succeed.
   - Confirm even an admin **cannot** `INSERT` directly into `public.admin_users` from the browser client (no write policy exists).

---

## 8. Test an Enquiry Submission

1. Set `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env`.
2. Start the local dev server: `npm run dev`.
3. Open `/contact/` (Hindi) or `/en/contact/` (English).
4. Submit a test enquiry with a test name, phone number, quantity, and delivery location.
5. Open **Supabase Dashboard → Table Editor → `enquiries`** and verify:
   - Row appears with `status = 'new'`.
   - `preferred_language` is `'hi'` or `'en'`.
   - `message` contains the delivery location and message text.
6. Confirm an unauthenticated `SELECT` on `enquiries` still returns zero rows.
7. Delete the test row afterward.

---

## 9. Avoiding Secret Key Leaks

- Never put `service_role` or `sb_secret_*` keys in `PUBLIC_*` env vars (Astro embeds every `PUBLIC_*` variable into client JavaScript!).
- Never commit `.env` files to Git; use `.env.example` with blank placeholders only.
- `src/lib/env.js` explicitly rejects any `PUBLIC_SUPABASE_PUBLISHABLE_KEY` starting with `sb_secret_`.
- Always use RLS policies as the true security boundary—hiding `/admin/` routes alone is never sufficient.
