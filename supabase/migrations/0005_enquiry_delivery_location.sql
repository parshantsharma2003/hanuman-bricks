-- =============================================================================
-- Migration 0005: Dedicated enquiry fields for delivery location, product slug,
-- and indicative brick cost estimate.
-- Additive and idempotent (safe on existing databases).
-- =============================================================================

alter table public.enquiries
  add column if not exists delivery_location text check (delivery_location is null or length(btrim(delivery_location)) <= 200),
  add column if not exists product_slug text check (product_slug is null or length(btrim(product_slug)) <= 100),
  add column if not exists estimated_cost numeric(12, 2) check (estimated_cost is null or estimated_cost >= 0);

comment on column public.enquiries.delivery_location is 'Customer village, locality, or construction site location.';
comment on column public.enquiries.product_slug is 'Product slug snapshot (e.g. awwal-bricks) in case product_id is not resolved yet.';
comment on column public.enquiries.estimated_cost is 'Indicative bricks-only estimate at submission time (excludes transport/unloading).';
