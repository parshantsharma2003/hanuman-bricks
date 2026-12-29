-- =============================================================================
-- Migration 007: Safely archive Addha/Pauna & add Red Clay Roofing Tiles schema
--
-- SAFETY GUARANTEES:
-- - Does NOT delete historical customer enquiries or break foreign-key references.
-- - Archives any existing Addha / Pauna rows by setting `is_published = false`
--   and `sort_order = 999` so they are no longer visible in public queries or URLs.
-- - Expands `public.products` with nullable roofing-tile specification columns.
-- - Drops NOT NULL from `grade` so roofing tiles do not require brick-grade values.
-- - Leaves all unconfirmed roofing-tile specs and prices strictly NULL.
-- =============================================================================

-- 1. Add roofing-tile & extended clay-material specification columns (all nullable).
alter table public.products
  add column if not exists material_hi text,
  add column if not exists material_en text,
  add column if not exists manufacturing_method text,
  add column if not exists tile_profile text,
  add column if not exists dimensions text,
  add column if not exists weight_per_tile text,
  add column if not exists colour_hi text,
  add column if not exists colour_en text,
  add column if not exists finish_hi text,
  add column if not exists finish_en text,
  add column if not exists installation_info_hi text,
  add column if not exists installation_info_en text,
  add column if not exists price_per_100 numeric(10, 2),
  add column if not exists min_order_quantity integer,
  add column if not exists unit_label_hi text,
  add column if not exists unit_label_en text,
  add column if not exists alt_names text[] not null default '{}';

-- 2. Allow NULL brick grade for non-brick products (e.g. Red Clay Roofing Tiles).
alter table public.products
  alter column grade drop not null;

-- 3. Add non-negative constraints for optional roofing tile pricing & MOQ.
alter table public.products
  drop constraint if exists products_price_per_100_check;
alter table public.products
  add constraint products_price_per_100_check
  check (price_per_100 is null or price_per_100 >= 0);

alter table public.products
  drop constraint if exists products_min_order_quantity_check;
alter table public.products
  add constraint products_min_order_quantity_check
  check (min_order_quantity is null or min_order_quantity > 0);

alter table public.products
  drop constraint if exists products_manufacturing_method_check;
alter table public.products
  add constraint products_manufacturing_method_check
  check (
    manufacturing_method is null
    or manufacturing_method in ('handmade', 'machine_made', 'other')
  );

-- 4. Update price consistency constraint:
--    Roofing tiles may specify `price_per_brick` (used as price per tile) without `price_per_1000`.
alter table public.products
  drop constraint if exists products_price_consistency_check;
alter table public.products
  add constraint products_price_consistency_check
  check (
    price_on_request = true
    or (category = 'roofing' and price_per_brick is not null)
    or (category <> 'roofing' and price_per_brick is not null and price_per_1000 is not null)
  );

-- 5. Migrate existing 'partial' category rows safely before updating category check.
alter table public.products
  drop constraint if exists products_category_check;

-- Keep Brick Roda as a distinct product under 'other' clay construction materials.
update public.products
set
  category = 'other',
  description_hi = 'ईंट रोड़ा (रोरा) टूटे या कुचले हुए पकी मिट्टी के टुकड़ों की अलग सामग्री है। इसका उपयोग निर्दिष्ट भराई, समतलीकरण, सोलिंग और एग्रीगेट कार्यों में किया जाता है। इसे पूरी इमारती ईंटों के साथ मिलाकर नहीं रखा जाता।',
  description_en = 'Brick Roda / Rora consists of broken or crushed fired clay brick fragments used for specified filling, levelling, soling, and aggregate applications. It is kept separate from whole building bricks.',
  characteristics_hi = array['खुले टूटे या कुचले हुए मिट्टी के टुकड़े', 'पूरी इमारती ईंट नहीं', 'भराई व सोलिंग के लिए अलग सामग्री रूप'],
  characteristics_en = array['Broken or crushed fired clay brick fragments', 'Not complete building bricks', 'Separate material form for filling and soling']
where slug = 'brick-roda';

-- Safely ARCHIVE Addha / Pauna without destroying any historical customer enquiries
-- or breaking foreign-key references from `public.enquiries`.
update public.products
set
  is_published = false,
  category = 'other',
  sort_order = 999
where slug in ('addha-pauna-bricks', 'addha-bricks', 'pauna-bricks')
   or lower(coalesce(name_en, '')) like '%addha%'
   or lower(coalesce(name_en, '')) like '%pauna%'
   or coalesce(name_hi, '') like '%अद्धा%'
   or coalesce(name_hi, '') like '%पौना%';

-- Catch any remaining legacy 'partial' rows before applying the new constraint.
update public.products
set category = 'other'
where category = 'partial';

alter table public.products
  add constraint products_category_check
  check (category in ('regular', 'special', 'other', 'roofing'));

-- NOTE FOR MANUAL INSPECTION BEFORE ANY OPTIONAL HARD DELETE:
-- Run this read-only query in Supabase SQL Editor to verify whether any historical
-- customer enquiries reference Addha / Pauna before considering deletion:
--
--   select e.id, e.customer_name, e.created_at, e.product_slug, p.slug
--   from public.enquiries e
--   left join public.products p on p.id = e.product_id
--   where p.slug in ('addha-pauna-bricks', 'addha-bricks', 'pauna-bricks')
--      or lower(coalesce(e.product_slug, '')) like '%addha%'
--      or lower(coalesce(e.product_slug, '')) like '%pauna%';
--
-- Only if 0 rows are returned (or enquiries are confirmed not needed) should an
-- administrator manually delete the archived product row.

comment on column public.products.manufacturing_method is
  'Editable method for clay products such as roofing tiles: handmade, machine_made, other, or NULL until confirmed.';
comment on column public.products.price_per_brick is
  'Unit price in INR: per brick for wall/kiln bricks, or per tile for category=roofing.';
