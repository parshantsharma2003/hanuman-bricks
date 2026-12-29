# Red Clay Roofing Tiles — Product Documentation

**Status:** Published in static code (`src/data/products.js`), localized Hindi & English pages created, Supabase migration & seed prepared (not yet executed on live DB).

---

## 1. Product Identity

- **English Name:** Red Clay Roofing Tiles
- **Hindi Name:** लाल मिट्टी की छत वाली टाइलें
- **Product Slug:** `red-clay-roofing-tiles`
- **Category Key:** `roofing` (`Roofing Materials` / `छत निर्माण सामग्री`) — displayed in Catalogue Section C (*Other Clay Construction Materials*) with a distinct architectural terracotta layout.
- **Hindi Route:** `/bricks/red-clay-roofing-tiles/`
- **English Route:** `/en/bricks/red-clay-roofing-tiles/`
- **Alternative / Search Names:**
  - Clay Roof Tiles
  - Terracotta Roofing Tiles
  - Khaprail
  - Red Clay Roof Tiles
  - छत की मिट्टी की टाइलें
  - खपरैल

---

## 2. Confirmed vs. Pending Fields

No technical specifications, pricing, or performance claims have been invented.

| Field | Current Value | Status |
| --- | --- | --- |
| Material | Natural clay / terracotta (`प्राकृतिक मिट्टी / टेराकोटा`) | Confirmed |
| Colour | Natural red, reddish-brown or terracotta colour | Confirmed |
| Primary Application | Roof covering for suitable sloped-roof structures | Confirmed |
| Other Applications | Traditional buildings, farmhouses, sheds, cottages, architectural roofing (design & installation dependent) | Confirmed |
| Installation Guidance | Select profile, dimensions, and installation method per roof design | Confirmed |
| **Manufacturing Method** | `NULL` (editable dropdown: Handmade / Machine-made / Other) | **Awaiting confirmation** |
| **Tile Profile / Type** | `NULL` | **Awaiting confirmation** |
| **Dimensions** | `NULL` | **Awaiting confirmation** |
| **Weight per Tile** | `NULL` | **Awaiting confirmation** |
| **Finish** | `NULL` | **Awaiting confirmation** |
| **Price per Tile** | `NULL` (`Contact for Price`) | **Awaiting confirmation** |
| **Price per 100 Tiles** | `NULL` | **Awaiting confirmation** |
| **Minimum Order Quantity** | `NULL` | **Awaiting confirmation** |
| **Product Photography** | `/images/red-clay-roofing-tiles.jpg` (1156 × 867 px) | Confirmed |

> Performance claims (waterproofing rating, wind resistance, lifespan, thermal insulation, load capacity, coverage per tile) are **explicitly omitted** until verified specifications are provided.

---

## 3. Admin Dashboard Management

In `/admin/products/`, selecting category **`Roofing Materials (Tiles)`**:
- Automatically **hides and unrequires** ordinary brick-grade fields (`grade`, `traditional_grade`, `firing_condition`).
- Opens the dedicated **Roofing Tile Specifications** panel with all editable bilingual fields listed above.
- Labels unit price as **Price per Tile (₹)** and adds optional **Price per 100 Tiles (₹)** and **Minimum Order Quantity (pieces)**.
- Keeps **`Contact for Price`** active while pricing is unconfirmed.

---

## 4. Enquiry System Behavior

- Listed separately in `EnquiryForm.astro` under **`Roofing Materials (Tiles)`** (`<optgroup>`).
- Selecting it switches the quantity field to **Tile Quantity (pieces)** / **टाइल की मात्रा (पीस में)**.
- While `price_on_request = true`, the form displays **Contact for Price** / **भाव के लिए संपर्क करें** and never calculates `₹0`.
- Excluded from the brick-only `BrickCalculator.astro` so tile and brick quantities are never mixed.
- Stores `product_slug = 'red-clay-roofing-tiles'` and resolved `product_id` in Supabase `enquiries`.
- `/admin/enquiries/` displays roofing tile enquiries clearly with unit suffix `pieces (roofing tiles)` / `tiles`.

---

## 5. SEO & Structured Data

- Unique Hindi & English `<title>` and `<meta name="description">` targeting natural search terms (`Red clay roofing tiles`, `Clay roof tiles Haryana`, `Terracotta roof tiles`, `Khaprail tiles`, `छत की लाल मिट्टी की टाइलें`, `खपरैल टाइलें`).
- Reciprocal `hreflang` + `x-default` via `src/i18n/utils.js` `LOCALIZED_ROUTES` (activates once `PUBLIC_SITE_URL` is configured).
- `Product` JSON-LD includes `category: "Roofing Materials"`, `alternateName` array, `material`, and `color`; omits `offers` while `price_on_request = true`.
- Included in `@astrojs/sitemap` output on production build.

---

## 6. Database Migration & Seed (Run Manually in Supabase)

1. Run [0007_remove_addha_add_roofing_tiles.sql](supabase/migrations/0007_remove_addha_add_roofing_tiles.sql) in Supabase SQL Editor.
   - Adds nullable roofing tile columns.
   - Drops `NOT NULL` from `grade`.
   - Safely archives any existing Addha / Pauna rows (`is_published = false`, `sort_order = 999`) **without deleting historical enquiries**.
   - Migrates `brick-roda` to `category = 'other'` and updates `products_category_check` to `('regular', 'special', 'other', 'roofing')`.
2. Run [003_red_clay_roofing_tiles.sql](supabase/seed/003_red_clay_roofing_tiles.sql) to insert the roofing tile product record idempotently (`on conflict (slug) do nothing`).
3. Verify in `/admin/products/` and add confirmed dimensions, weight, manufacturing method, price, and authentic photographs when available.
