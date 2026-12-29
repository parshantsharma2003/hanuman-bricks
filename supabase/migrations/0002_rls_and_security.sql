-- =============================================================================
-- Migration 0002: Row Level Security (RLS) policies and admin helper
-- Enforces strict least-privilege access at the database layer.
-- =============================================================================

-- Enable RLS on every application table.
alter table public.admin_users enable row level security;
alter table public.products enable row level security;
alter table public.enquiries enable row level security;
alter table public.gallery enable row level security;
alter table public.site_settings enable row level security;

-- -----------------------------------------------------------------------------
-- Non-recursive admin helper function.
-- `security definer` bypasses RLS on `admin_users` solely to answer whether
-- the caller's `auth.uid()` exists in `public.admin_users`.
-- `set search_path = ''` prevents search_path hijacking attacks.
-- -----------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- -----------------------------------------------------------------------------
-- admin_users policies
-- Authenticated users may read ONLY their own membership row.
-- No INSERT / UPDATE / DELETE policies exist for anon or authenticated roles,
-- so nobody (including admins via the browser) can grant admin privileges.
-- -----------------------------------------------------------------------------
drop policy if exists "admin_users_select_own" on public.admin_users;
create policy "admin_users_select_own"
  on public.admin_users
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- -----------------------------------------------------------------------------
-- products policies
-- Public visitors: read published products only.
-- Authenticated admins: full CRUD access.
-- -----------------------------------------------------------------------------
drop policy if exists "products_public_read_published" on public.products;
create policy "products_public_read_published"
  on public.products
  for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "products_admin_select_all" on public.products;
create policy "products_admin_select_all"
  on public.products
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "products_admin_insert" on public.products;
create policy "products_admin_insert"
  on public.products
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "products_admin_update" on public.products;
create policy "products_admin_update"
  on public.products
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "products_admin_delete" on public.products;
create policy "products_admin_delete"
  on public.products
  for delete
  to authenticated
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- gallery policies
-- Public visitors: read published gallery records only.
-- Authenticated admins: full CRUD access.
-- -----------------------------------------------------------------------------
drop policy if exists "gallery_public_read_published" on public.gallery;
create policy "gallery_public_read_published"
  on public.gallery
  for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "gallery_admin_select_all" on public.gallery;
create policy "gallery_admin_select_all"
  on public.gallery
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "gallery_admin_insert" on public.gallery;
create policy "gallery_admin_insert"
  on public.gallery
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "gallery_admin_update" on public.gallery;
create policy "gallery_admin_update"
  on public.gallery
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "gallery_admin_delete" on public.gallery;
create policy "gallery_admin_delete"
  on public.gallery
  for delete
  to authenticated
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- enquiries policies
-- Public visitors: INSERT only (status forced to 'new'; cannot SELECT any rows).
-- Authenticated admins: SELECT, UPDATE, and DELETE.
-- -----------------------------------------------------------------------------
drop policy if exists "enquiries_public_insert" on public.enquiries;
create policy "enquiries_public_insert"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (
    status = 'new'
    and preferred_language in ('hi', 'en')
    and length(btrim(customer_name)) between 1 and 120
    and length(btrim(phone)) between 7 and 20
    and length(btrim(quantity)) between 1 and 100
    and (
      product_id is null
      or exists (
        select 1
        from public.products p
        where p.id = enquiries.product_id
          and p.is_published = true
      )
    )
  );

drop policy if exists "enquiries_admin_select" on public.enquiries;
create policy "enquiries_admin_select"
  on public.enquiries
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "enquiries_admin_update" on public.enquiries;
create policy "enquiries_admin_update"
  on public.enquiries
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "enquiries_admin_delete" on public.enquiries;
create policy "enquiries_admin_delete"
  on public.enquiries
  for delete
  to authenticated
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- site_settings policies
-- Strictly administrator-managed until an explicit public allowlist is needed.
-- -----------------------------------------------------------------------------
drop policy if exists "site_settings_admin_select" on public.site_settings;
create policy "site_settings_admin_select"
  on public.site_settings
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "site_settings_admin_insert" on public.site_settings;
create policy "site_settings_admin_insert"
  on public.site_settings
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "site_settings_admin_update" on public.site_settings;
create policy "site_settings_admin_update"
  on public.site_settings
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "site_settings_admin_delete" on public.site_settings;
create policy "site_settings_admin_delete"
  on public.site_settings
  for delete
  to authenticated
  using (public.is_admin());
