-- =============================================================================
-- Migration 0001: Initial schema for Hanuman Bhatta Company
-- Tables: admin_users, products, enquiries, gallery, site_settings
-- =============================================================================

create extension if not exists pgcrypto;

-- Trigger helper to keep `updated_at` timestamps accurate.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 1. admin_users
-- Maps Supabase Auth users (`auth.users`) to administrator roles.
-- Managed exclusively through Supabase Dashboard / privileged SQL Editor.
-- -----------------------------------------------------------------------------
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  role text not null default 'admin' check (role in ('admin', 'super_admin')),
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 2. products
-- Centralized bilingual brick catalogue and pricing.
-- -----------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name_hi text not null check (length(btrim(name_hi)) > 0),
  name_en text not null check (length(btrim(name_en)) > 0),
  description_hi text not null check (length(btrim(description_hi)) > 0),
  description_en text not null check (length(btrim(description_en)) > 0),
  grade text not null check (length(btrim(grade)) > 0),
  price_per_brick numeric(10, 2) not null check (price_per_brick >= 0),
  price_per_1000 numeric(10, 2) not null check (price_per_1000 >= 0),
  applications_hi text[] not null default '{}',
  applications_en text[] not null default '{}',
  image_url text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_published_sort
  on public.products (is_published, sort_order);

drop trigger if exists trg_products_set_updated_at on public.products;
create trigger trg_products_set_updated_at
  before update on public.products
  for each row
  execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 3. enquiries
-- Customer brick price and delivery enquiries (private to administrators).
-- -----------------------------------------------------------------------------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (length(btrim(customer_name)) between 1 and 120),
  phone text not null check (length(btrim(phone)) between 7 and 20),
  email text check (email is null or length(btrim(email)) between 5 and 254),
  product_id uuid references public.products (id) on delete set null,
  quantity text not null check (length(btrim(quantity)) between 1 and 100),
  message text check (message is null or length(message) <= 2000),
  preferred_language text not null default 'hi' check (preferred_language in ('hi', 'en')),
  status text not null default 'new' check (status in ('new', 'contacted', 'quoted', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status_created_at
  on public.enquiries (status, created_at desc);

create index if not exists idx_enquiries_product_id
  on public.enquiries (product_id);

drop trigger if exists trg_enquiries_set_updated_at on public.enquiries;
create trigger trg_enquiries_set_updated_at
  before update on public.enquiries
  for each row
  execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 4. gallery
-- Authentic business photographs with bilingual titles and alt text.
-- -----------------------------------------------------------------------------
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title_hi text not null check (length(btrim(title_hi)) > 0),
  title_en text not null check (length(btrim(title_en)) > 0),
  image_url text not null check (length(btrim(image_url)) > 0),
  alt_hi text not null check (length(btrim(alt_hi)) > 0),
  alt_en text not null check (length(btrim(alt_en)) > 0),
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_gallery_published_sort
  on public.gallery (is_published, sort_order);

-- -----------------------------------------------------------------------------
-- 5. site_settings
-- Key-value configuration managed by authorized administrators.
-- -----------------------------------------------------------------------------
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  setting_key text not null unique check (setting_key ~ '^[a-z0-9]+(?:_[a-z0-9]+)*$'),
  setting_value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_site_settings_set_updated_at on public.site_settings;
create trigger trg_site_settings_set_updated_at
  before update on public.site_settings
  for each row
  execute function public.set_updated_at();
