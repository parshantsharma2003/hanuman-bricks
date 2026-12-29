import { getPublishedProducts as getStaticPublishedProducts } from '../data/products.js';
import { getSupabaseClient, STORAGE_BUCKET, SUPABASE_TABLES } from './supabase.js';
import { getAdminMembership } from './auth.js';

export const ALLOWED_ENQUIRY_STATUSES = [
  'new',
  'contacted',
  'quoted',
  'confirmed',
  'completed',
  'cancelled',
];
export const ALLOWED_MEDIA_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
export const MAX_MEDIA_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const PUBLIC_PRODUCT_COLUMNS =
  'id, slug, name_hi, name_en, local_name_hi, local_name_en, alt_names, category, traditional_grade, firing_condition, material_hi, material_en, manufacturing_method, tile_profile, dimensions, weight_per_tile, colour_hi, colour_en, finish_hi, finish_en, installation_info_hi, installation_info_en, appearance_hi, appearance_en, description_hi, description_en, characteristics_hi, characteristics_en, applications_hi, applications_en, suitability_warning_hi, suitability_warning_en, unit_label_hi, unit_label_en, grade, price_per_brick, price_per_1000, price_per_100, min_order_quantity, price_on_request, image_url, is_published, sort_order, updated_at';

const PUBLIC_GALLERY_COLUMNS =
  'id, title_hi, title_en, image_url, alt_hi, alt_en, sort_order, is_published, created_at';

const ADMIN_ENQUIRY_COLUMNS =
  'id, customer_name, phone, email, product_id, product_slug, quantity, delivery_location, estimated_cost, message, preferred_language, status, created_at, updated_at';

/**
 * Normalize a Supabase `products` row into the UI-friendly bilingual shape
 * compatible with `src/data/products.js`.
 */
export function mapSupabaseProductRow(row) {
  const isRoofing = row.category === 'roofing';
  const priceOnRequest =
    Boolean(row.price_on_request) ||
    row.price_per_brick == null ||
    (!isRoofing && row.price_per_1000 == null);
  return {
    id: row.slug,
    dbId: row.id,
    slug: row.slug,
    route: `/bricks/${row.slug}/`,
    category: row.category || 'regular',
    categoryLabel: isRoofing
      ? { hi: 'छत निर्माण सामग्री', en: 'Roofing Materials' }
      : undefined,
    grade: row.grade ?? null,
    gradeLabel: {
      hi: row.traditional_grade || (isRoofing ? 'छत निर्माण सामग्री' : row.grade ? `ग्रेड ${row.grade}` : ''),
      en: row.traditional_grade || (isRoofing ? 'Roofing Materials' : row.grade ? `Grade ${row.grade}` : ''),
    },
    localName: {
      hi: row.local_name_hi || row.name_hi,
      en: row.local_name_en || row.name_en,
    },
    altNames: Array.isArray(row.alt_names) ? row.alt_names : [],
    name: {
      hi: row.name_hi,
      en: row.name_en,
    },
    material: row.material_hi || row.material_en
      ? { hi: row.material_hi || '', en: row.material_en || '' }
      : null,
    manufacturingMethod: row.manufacturing_method || null,
    tileProfile: row.tile_profile || null,
    dimensions: row.dimensions || null,
    weightPerTile: row.weight_per_tile || null,
    colour: row.colour_hi || row.colour_en
      ? { hi: row.colour_hi || '', en: row.colour_en || '' }
      : null,
    finish: row.finish_hi || row.finish_en
      ? { hi: row.finish_hi || '', en: row.finish_en || '' }
      : null,
    installationInfo: row.installation_info_hi || row.installation_info_en
      ? { hi: row.installation_info_hi || '', en: row.installation_info_en || '' }
      : null,
    unitLabel: row.unit_label_hi || row.unit_label_en
      ? { hi: row.unit_label_hi || 'टाइल (पीस)', en: row.unit_label_en || 'pieces' }
      : isRoofing
        ? { hi: 'टाइल (पीस)', en: 'pieces' }
        : { hi: 'ईंट', en: 'bricks' },
    firingCondition: {
      hi: row.firing_condition || '',
      en: row.firing_condition || '',
    },
    appearance: {
      hi: row.appearance_hi || '',
      en: row.appearance_en || '',
    },
    description: {
      hi: row.description_hi,
      en: row.description_en,
    },
    characteristics: {
      hi: Array.isArray(row.characteristics_hi) ? row.characteristics_hi : [],
      en: Array.isArray(row.characteristics_en) ? row.characteristics_en : [],
    },
    applications: {
      hi: Array.isArray(row.applications_hi) ? row.applications_hi : [],
      en: Array.isArray(row.applications_en) ? row.applications_en : [],
    },
    suitabilityWarning: {
      hi: row.suitability_warning_hi || null,
      en: row.suitability_warning_en || null,
    },
    pricePerBrick: priceOnRequest ? null : Number(row.price_per_brick),
    pricePerThousand: priceOnRequest || row.price_per_1000 == null ? null : Number(row.price_per_1000),
    pricePer100: priceOnRequest || row.price_per_100 == null ? null : Number(row.price_per_100),
    minOrderQuantity: row.min_order_quantity == null ? null : Number(row.min_order_quantity),
    priceOnRequest,
    currency: 'INR',
    image: row.image_url || null,
    sortOrder: row.sort_order ?? 0,
    published: Boolean(row.is_published),
    updatedAt: row.updated_at || null,
  };
}

/**
 * Public: Fetch published products from Supabase.
 * Falls back cleanly to centralized static data (`src/data/products.js`) when
 * credentials are missing so the public website stays functional.
 */
export async function fetchPublishedProducts() {
  const { client, error } = getSupabaseClient();
  if (!client) {
    return {
      products: getStaticPublishedProducts(),
      source: 'static_fallback',
      error,
    };
  }

  const { data, error: queryError } = await client
    .from(SUPABASE_TABLES.products)
    .select(PUBLIC_PRODUCT_COLUMNS)
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  if (queryError) {
    return {
      products: getStaticPublishedProducts(),
      source: 'static_fallback',
      error: { code: 'PRODUCT_FETCH_FAILED', message: queryError.message },
    };
  }

  return {
    products: (data || []).map(mapSupabaseProductRow),
    source: 'supabase',
    error: null,
  };
}

/**
 * Public: Fetch published gallery records ordered by `sort_order`.
 */
export async function fetchPublishedGallery() {
  const { client, error } = getSupabaseClient();
  if (!client) {
    return { items: [], source: 'unconfigured', error };
  }

  const { data, error: queryError } = await client
    .from(SUPABASE_TABLES.gallery)
    .select(PUBLIC_GALLERY_COLUMNS)
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  if (queryError) {
    return {
      items: [],
      source: 'error',
      error: { code: 'GALLERY_FETCH_FAILED', message: queryError.message },
    };
  }

  return {
    items: data || [],
    source: 'supabase',
    error: null,
  };
}

/**
 * Public: Submit a customer enquiry.
 * Intentionally does NOT chain `.select()` because RLS denies `SELECT` on
 * `enquiries` for anonymous visitors so private customer data stays protected.
 */
export async function submitEnquiry(payload) {
  const customerName = String(payload?.customer_name || '').trim();
  const phone = String(payload?.phone || '').trim();
  const email = payload?.email ? String(payload.email).trim() : null;
  let productId = payload?.product_id || null;
  const productSlug = payload?.product_slug ? String(payload.product_slug).trim() : null;
  const quantityRaw = String(payload?.quantity || '').trim();
  const quantityNum = Number(quantityRaw);
  const deliveryLocation = payload?.delivery_location
    ? String(payload.delivery_location).trim()
    : null;
  const estimatedCost =
    payload?.estimated_cost !== undefined &&
    payload?.estimated_cost !== null &&
    Number.isFinite(Number(payload.estimated_cost)) &&
    Number(payload.estimated_cost) >= 0
      ? Number(Number(payload.estimated_cost).toFixed(2))
      : null;
  const message = payload?.message ? String(payload.message).trim() : null;
  const preferredLanguage = payload?.preferred_language === 'en' ? 'en' : 'hi';

  const phoneDigits = phone.replace(/\D/g, '');
  if (!customerName || !phone || phoneDigits.length < 10 || phoneDigits.length > 12) {
    return {
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Valid customer name and phone number are required.',
      },
    };
  }
  if (!quantityRaw || !Number.isFinite(quantityNum) || quantityNum <= 0) {
    return {
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Quantity must be a positive number.',
      },
    };
  }

  const { client, error } = getSupabaseClient();
  if (!client) {
    return { ok: false, error };
  }

  // Resolve published product UUID from slug if not already supplied.
  if (!productId && productSlug) {
    try {
      const { data: productRow } = await client
        .from(SUPABASE_TABLES.products)
        .select('id')
        .eq('slug', productSlug)
        .eq('is_published', true)
        .maybeSingle();
      if (productRow?.id) productId = productRow.id;
    } catch {
      // Keep productId null and preserve productSlug snapshot.
    }
  }

  const { error: insertError } = await client
    .from(SUPABASE_TABLES.enquiries)
    .insert([
      {
        customer_name: customerName,
        phone,
        email: email || null,
        product_id: productId,
        product_slug: productSlug,
        quantity: String(Math.trunc(quantityNum)),
        delivery_location: deliveryLocation,
        estimated_cost: estimatedCost,
        message,
        preferred_language: preferredLanguage,
        status: 'new',
      },
    ]);

  if (insertError) {
    return {
      ok: false,
      error: { code: 'ENQUIRY_SUBMIT_FAILED', message: insertError.message },
    };
  }

  return { ok: true, error: null };
}

/**
 * Admin-only: Fetch customer enquiries ordered newest-first.
 * Authorization is enforced by Supabase RLS (`public.is_admin()`).
 */
export async function fetchAdminEnquiries({ status } = {}) {
  const { client, error } = getSupabaseClient();
  if (!client) return { enquiries: [], error };

  const { isAdmin, error: adminError } = await getAdminMembership();
  if (adminError || !isAdmin) {
    return {
      enquiries: [],
      error: adminError || { code: 'NOT_AUTHORIZED', message: 'Administrator access required.' },
    };
  }

  let query = client
    .from(SUPABASE_TABLES.enquiries)
    .select(ADMIN_ENQUIRY_COLUMNS)
    .order('created_at', { ascending: false });

  if (status && ALLOWED_ENQUIRY_STATUSES.includes(status)) {
    query = query.eq('status', status);
  }

  const { data, error: queryError } = await query;
  if (queryError) {
    return {
      enquiries: [],
      error: { code: 'ENQUIRY_FETCH_FAILED', message: queryError.message },
    };
  }

  return { enquiries: data || [], error: null };
}

/**
 * Admin-only: Update an enquiry's workflow status.
 */
export async function updateEnquiryStatus(enquiryId, status) {
  if (!enquiryId || !ALLOWED_ENQUIRY_STATUSES.includes(status)) {
    return {
      ok: false,
      error: { code: 'VALIDATION_ERROR', message: 'Valid enquiry ID and status are required.' },
    };
  }

  const { client, error } = getSupabaseClient();
  if (!client) return { ok: false, error };

  const { isAdmin, error: adminError } = await getAdminMembership();
  if (adminError || !isAdmin) {
    return {
      ok: false,
      error: adminError || { code: 'NOT_AUTHORIZED', message: 'Administrator access required.' },
    };
  }

  const { error: updateError } = await client
    .from(SUPABASE_TABLES.enquiries)
    .update({ status })
    .eq('id', enquiryId);

  if (updateError) {
    return {
      ok: false,
      error: { code: 'ENQUIRY_UPDATE_FAILED', message: updateError.message },
    };
  }

  return { ok: true, error: null };
}

/**
 * Validate image file type and size before uploading to `business-media`.
 */
export function validateMediaFile(file) {
  if (!file) {
    return { valid: false, error: 'Please select an image file.' };
  }
  if (!ALLOWED_MEDIA_MIME_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Only JPEG, PNG, WebP, and AVIF images are allowed.',
    };
  }
  if (file.size > MAX_MEDIA_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: 'Image file size must be 5 MB or smaller.',
    };
  }
  return { valid: true, error: null };
}

/**
 * Build a clean, collision-resistant storage path inside `business-media`.
 */
export function generateMediaPath(folder, originalName) {
  const safeFolder = String(folder || 'gallery')
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '');
  const parts = String(originalName || 'image.webp').toLowerCase().split('.');
  const ext = parts.length > 1 ? parts.pop().replace(/[^a-z0-9]/g, '') : 'webp';
  const baseName = parts
    .join('-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'photo';
  const stamp = Date.now();
  return `${safeFolder}/${stamp}-${baseName}.${ext}`;
}

export { STORAGE_BUCKET };
