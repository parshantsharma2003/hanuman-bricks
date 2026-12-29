# Local SEO & Regional Search Strategy — Hanuman Bhatta Company

> **Honest Positioning:** Kahlpa, Gohana (`Kahlpa-Bhanderi Road, Village Kahlpa, Gohana, Haryana – 131301`) is our **only** manufacturing kiln and physical business address. Zero fake branch offices, fake reviews, guaranteed rankings, or unverified village lists are used anywhere on this website.

---

## 1. Keyword Map

### Location Keywords
| Market | Target Queries (English) | Target Queries (Hindi) | Primary Target Page |
| --- | --- | --- | --- |
| **Gohana (Kiln Base)** | bricks in Gohana, brick manufacturer in Gohana, brick kiln in Gohana, bhatta in Gohana, red bricks in Gohana | ईंट भट्ठा गोहाना, गोहाना में ईंट | `/`, `/areas-we-serve/gohana/` |
| **Rohtak** | bricks supplier near Rohtak, brick kiln near Rohtak, red bricks Rohtak | ईंट भट्ठा रोहतक | `/areas-we-serve/` *(draft page: `rohtak`)* |
| **Sonipat** | brick manufacturer Sonipat, bricks supplier near Sonipat, brick kiln Sonipat | ईंट भट्ठा सोनीपत | `/areas-we-serve/` *(draft page: `sonipat`)* |
| **Panipat** | bricks supplier near Panipat, red bricks Panipat, brick kiln near Panipat | ईंट भट्ठा पानीपत | `/areas-we-serve/` *(draft page: `panipat`)* |
| **Jind** | bricks supplier near Jind, brick kiln Jind, red bricks Jind | ईंट भट्ठा जींद | `/areas-we-serve/` *(draft page: `jind`)* |
| **Safidon** | bricks supplier Safidon, bhatta near Safidon | ईंट भट्ठा सफीदों | `/areas-we-serve/` *(draft page: `safidon`)* |
| **Julana** | bricks supplier Julana, bhatta near Julana | ईंट भट्ठा जुलाना | `/areas-we-serve/` *(draft page: `julana`)* |

### Product Keywords
- Awwal bricks / First-class red bricks / अव्वल ईंट → `/bricks/awwal-bricks/`
- Lal Peti bricks / डेढ़ नंबर ईंट → `/bricks/lal-peti-bricks/`
- Red clay roofing tiles / Khaprail / Terracotta roof tiles / खपरैल → `/bricks/red-clay-roofing-tiles/`
- Brick Roda / ईंट रोड़ा → `/bricks/brick-roda/`
- Bricks price per 1,000 → `/brick-price/`
- Brick kiln direct supply / ईंट का भट्टा / लाल ईंट → `/`, `/guides/buying-bricks-directly-from-kiln-in-gohana/`

---

## 2. Regional Location Pages Status (`src/data/locations.js`)

| Slug | Status | Reason / Requirements Before Publishing |
| --- | --- | --- |
| `gohana` | **Published** (`/areas-we-serve/gohana/`, `/en/areas-we-serve/gohana/`) | Verified real kiln address, authentic photos, pricing, and Gohana FAQs. |
| `rohtak` | **Unpublished Draft** | Add verified nearby village names, delivery/freight notes, and authentic project photo before reviewing & publishing. |
| `sonipat` | **Unpublished Draft** | Add verified nearby village names, delivery notes, and real photo before publishing. |
| `panipat` | **Unpublished Draft** | Add verified nearby village names & confirm transport feasibility before publishing. |
| `jind` | **Unpublished Draft** | Add verified nearby village names & confirm transport feasibility before publishing. |
| `safidon` | **Unpublished Draft** | Add verified nearby village names & delivery example before publishing. |
| `julana` | **Unpublished Draft** | Add verified nearby village names & delivery example before publishing. |

> **Why unpublished?** Publishing 6 thin, near-duplicate city pages would hurt SEO trust and risk doorway-page penalties. Both code (`getPublishedLocations()`) and Supabase (`location_pages_review_before_publish_check`) enforce human review before publishing.

---

## 3. Published Local Guides / Blog (`/guides/` & `/en/guides/`)

1. How to Identify Good Quality Awwal Bricks
2. Awwal vs Lal Peti Bricks: Which Should You Choose?
3. How Many Bricks Are Required to Build a House?
4. Things to Check Before Buying Red Clay Bricks
5. How Brick Manufacturing Works at a Traditional Bhatta
6. Buying Bricks Directly from a Brick Kiln in Gohana
7. What to Consider When Arranging Brick Delivery to Nearby Villages

All 7 guides emit `Article` + `BreadcrumbList` JSON-LD and link naturally to product pages, `/brick-price/`, `/areas-we-serve/`, and `/contact/#enquiry`.

---

## 4. Google Business Profile Alignment Checklist

- [ ] **Exact Real-World Name:** `Hanuman Bhatta Company` (do NOT stuff keywords like "Best Bricks Gohana Rohtak Sonipat" into the business name).
- [ ] **Primary Category:** Brick Manufacturer (select the closest available Google category).
- [ ] **Address:** `Kahlpa-Bhanderi Road, Village Kahlpa, Gohana, Haryana – 131301, India`.
- [ ] **Do NOT create separate profiles** in Rohtak, Sonipat, Panipat, Jind, Safidon, or Julana (only one real kiln exists).
- [ ] **Service Areas:** Add Gohana and neighbouring areas you genuinely deliver to upon enquiry.
- [ ] **Phone & WhatsApp:** Keep consistent with site (`+91 99966 69463` call, `+91 82956 69463` WhatsApp).
- [ ] **Website Link:** Point to the live canonical production domain once purchased.
- [ ] **Photos:** Upload the same authentic kiln, brick stack, moulding, drying, firing, and trolley photos.
- [ ] **Reviews:** Request genuine reviews only from real customers — never fabricate reviews or ratings.

---

## 5. Measurement & Reporting Checklist (GSC + GA4)

### Environment Variables (Optional Activation)
- `PUBLIC_SITE_URL=https://YOUR-DOMAIN.in` — activates canonical tags, reciprocal `hreflang`, `x-default`, `og:url`, `og:image`, and `sitemap-index.xml`.
- `PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX` — activates privacy-friendly GA4 (`anonymize_ip: true`) only when configured. Zero scripts load when unset.

### Monthly Tracking Routine
1. **Google Search Console → Performance:** Track **Impressions**, **Clicks**, **CTR**, and **Average Position** segmented by Hindi vs. English pages and location queries (`gohana`, `rohtak`, `sonipat`, `panipat`, `jind`, `safidon`, `julana`, `awwal`, `lal peti`, `khaprail`).
2. **Indexing Report:** Verify all canonical public URLs (including `/areas-we-serve/gohana/` and `/guides/*`) are indexed; confirm `/admin/*` and `/hi/` remain excluded.
3. **Sitemaps:** Submit `https://YOUR-DOMAIN.in/sitemap-index.xml` and update `public/robots.txt` after domain purchase.
4. **Organic Calls & Enquiries:** Review `/admin/enquiries/` monthly (filter by `preferred_language`, product, and `delivery_location`) to see which real villages generate enquiries—use that real data to enrich & publish draft location pages later!

---

## 6. Remaining Manual Setup Steps

1. Purchase final domain and set `PUBLIC_SITE_URL` in Cloudflare Pages.
2. Run [0008_locations_and_blog.sql](supabase/migrations/0008_locations_and_blog.sql) in Supabase SQL Editor.
3. Verify Google Search Console & submit XML sitemap.
4. Optionally set `PUBLIC_GA_MEASUREMENT_ID` if you want GA4 analytics.
5. Align Google Business Profile with the verified website URL and details above.
