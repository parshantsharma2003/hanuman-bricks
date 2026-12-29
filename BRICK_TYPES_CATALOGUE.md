# Product Catalogue — Hanuman Bhatta Company

> **Technical Standards Notice:** Traditional brick names used by local bhattas in Haryana describe **market sorting, appearance, or firing condition**—they are **not** official BIS compressive strength classes under **IS 1077:2025**. Actual compressive strength and suitability must always be determined through appropriate testing (such as **IS 3495** methods) and engineering judgment. No N/mm² strength values or BIS certifications are claimed anywhere on this website.

---

## Summary of All 8 Active Catalogue Entries

### Category A — Regular Building Bricks (`regular`)

| # | Hindi Name | English Name | Slug / Route | Traditional Grade | Price | Image |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | अव्वल ईंट | Awwal Eent | `/bricks/awwal-bricks/` | Awwal / No. 1 | **₹9 / brick · ₹9,000 / 1,000** | `awwal-bricks.jpg` |
| 2 | लाल पेटी ईंट | Lal Peti Eent | `/bricks/lal-peti-bricks/` | No. 1.5 / Intermediate | **₹8.50 / brick · ₹8,500 / 1,000** | `lal-peti-bricks.jpg` |
| 3 | दोयम ईंट | Doyam Eent | `/bricks/doyam-bricks/` | No. 2 / Second Class | **Contact for Price** (`null`) | `doyam-bricks.jpg` |

### Category B — Special Firing-Condition and Kiln Materials (`special`)

| # | Hindi Name | English Name | Slug / Route | Condition | Price | Image |
| --- | --- | --- | --- | --- | --- | --- |
| 4 | पीली ईंट | Peela Eent | `/bricks/peela-bricks/` | Under-burnt (No. 3) | **Contact for Price** (`null`) | `peela-bricks.jpg` |
| 5 | चटका ईंट | Chatka Eent | `/bricks/chatka-bricks/` | Over-burnt or cracked (separate conditions, No. 4) | **Contact for Price** (`null`) | `chatka-bricks.png` (194×181 — replace with higher-res when ready) |
| 6 | मुंजड़ / खंगर | Munjad / Khangar | `/bricks/munjad-khangar-bricks/` | Heavily fired / potentially vitrified | **Contact for Price** (`null`) | `munjad-khangar-bricks.jpg` |

### Category C — Other Clay Construction Materials (`other` & `roofing`)

| # | Hindi Name | English Name | Slug / Route | Category | Price | Image |
| --- | --- | --- | --- | --- | --- | --- |
| 7 | ईंट रोड़ा | Brick Roda / Rora | `/bricks/brick-roda/` | `other` (Broken clay fragments) | **Contact for Price** (`null`) | `brick-roda.png` (447×447) |
| 8 | लाल मिट्टी की छत वाली टाइलें | Red Clay Roofing Tiles | `/bricks/red-clay-roofing-tiles/` | `roofing` (Roofing Materials — see [ROOFING_TILES_PRODUCT.md](ROOFING_TILES_PRODUCT.md)) | **Contact for Price** (`null`) | `red-clay-roofing-tiles.jpg` |

---

## Price & Calculator Rules

- Confirmed numeric prices (**Awwal Eent** and **Lal Peti Eent**) appear on the homepage, catalogue, price page, product detail pages, and automatic `BrickCalculator`.
- Unconfirmed varieties (`price_on_request = true`, `price_per_brick = NULL`) **never show `₹0`** and **never enter the automatic cost calculator**; they display **Contact for Price** / **भाव के लिए संपर्क करें** and route buyers directly to product-specific enquiry forms.
- Roofing tiles (`category = 'roofing'`) are excluded from the ordinary brick calculator and clearly separated in enquiry forms with piece-based quantities.
- Product `Offer` JSON-LD is omitted for Contact-for-Price products so search engines never receive fabricated zero prices.

---

## Image Notes (All 8 Active Products Populated)

- Every active product, hero banner, delivery section, and all 8 manufacturing steps now have images in `public/images/`.
- Optional future upgrades:
  - Replace `chatka-bricks.png` (`194 × 181 px`) with a higher-resolution authentic kiln photo.
  - Replace `brick-roda.png` (`447 × 447 px`, white studio cutout) with a real yard photo of Brick Roda stock when available.
