-- =============================================================================
-- Migration 0006: Expand `public.products` for traditional Haryana brick types
-- Preserves existing product IDs, slugs, prices, and enquiry foreign keys.
-- Supports nullable prices when `price_on_request = true` ("Contact for Price").
-- =============================================================================

alter table public.products
  add column if not exists local_name_hi text,
  add column if not exists local_name_en text,
  add column if not exists category text not null default 'regular',
  add column if not exists traditional_grade text,
  add column if not exists firing_condition text,
  add column if not exists appearance_hi text,
  add column if not exists appearance_en text,
  add column if not exists characteristics_hi text[] not null default '{}',
  add column if not exists characteristics_en text[] not null default '{}',
  add column if not exists suitability_warning_hi text,
  add column if not exists suitability_warning_en text,
  add column if not exists price_on_request boolean not null default false;

-- Allow NULL prices for "Contact for Price" varieties.
alter table public.products
  alter column price_per_brick drop not null,
  alter column price_per_1000 drop not null;

-- Replace category check safely.
alter table public.products
  drop constraint if exists products_category_check;
alter table public.products
  add constraint products_category_check
  check (category in ('regular', 'special', 'partial'));

-- Ensure prices are either NULL (when price_on_request = true) or strictly non-negative.
alter table public.products
  drop constraint if exists products_price_per_brick_check;
alter table public.products
  add constraint products_price_per_brick_check
  check (price_per_brick is null or price_per_brick >= 0);

alter table public.products
  drop constraint if exists products_price_per_1000_check;
alter table public.products
  add constraint products_price_per_1000_check
  check (price_per_1000 is null or price_per_1000 >= 0);

-- When price_on_request is false, require confirmed non-null prices.
alter table public.products
  drop constraint if exists products_price_consistency_check;
alter table public.products
  add constraint products_price_consistency_check
  check (
    price_on_request = true
    or (price_per_brick is not null and price_per_1000 is not null)
  );

create index if not exists idx_products_category_sort
  on public.products (category, is_published, sort_order);

comment on column public.products.traditional_grade is
  'Traditional local bhatta trade sorting label — NOT an official BIS IS 1077:2025 compressive strength class.';
comment on column public.products.price_on_request is
  'When true, frontend displays "Contact for Price" instead of calculating or showing ₹0.';
