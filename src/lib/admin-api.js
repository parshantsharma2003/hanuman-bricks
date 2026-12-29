import { getSupabaseClient, STORAGE_BUCKET, SUPABASE_TABLES } from './supabase.js';
import { getAdminMembership, getSession, signOutAdmin } from './auth.js';
import {
  ALLOWED_ENQUIRY_STATUSES,
  generateMediaPath,
  validateMediaFile,
} from './api.js';

/**
 * Privileged administrator data-access module.
 *
 * SECURITY:
 * - Always relies on Supabase RLS (`public.is_admin()`) as the true authority.
 * - Also verifies active session + `admin_users` membership before every operation
 *   for clear UX and immediate handling of expired sessions.
 * - Never uses a service_role key or bypasses RLS.
 */

export const ENQUIRY_STATUS_LABELS = {
  new: 'New',
  contacted: 'Contacted',
  quoted: 'Quoted',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export const PENDING_ENQUIRY_STATUSES = ['new', 'contacted', 'quoted', 'confirmed'];

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidSlug(slug) {
  return SLUG_PATTERN.test(String(slug || '').trim());
}

function isAuthExpiredError(error) {
  const msg = String(error?.message || '').toLowerCase();
  const code = String(error?.code || '').toLowerCase();
  return (
    code === 'pgrst301' ||
    msg.includes('jwt expired') ||
    msg.includes('invalid jwt') ||
    msg.includes('not authenticated')
  );
}

/**
 * Verify an active, authorized administrator session before running any mutation/query.
 */
async function assertAdmin() {
  const { client, error: clientError } = getSupabaseClient();
  if (!client) return { client: null, adminRecord: null, error: clientError };

  const { session, error: sessionError } = await getSession();
  if (sessionError || !session) {
    return {
      client: null,
      adminRecord: null,
      error: {
        code: 'SESSION_EXPIRED',
        message: 'Your session has expired. Please sign in again.',
      },
    };
  }

  const { isAdmin, adminRecord, error: memberError } = await getAdminMembership();
  if (memberError || !isAdmin) {
    if (isAuthExpiredError(memberError)) {
      return {
        client: null,
        adminRecord: null,
        error: {
          code: 'SESSION_EXPIRED',
          message: 'Your session has expired. Please sign in again.',
        },
      };
    }
    await signOutAdmin();
    return {
      client: null,
      adminRecord: null,
      error: {
        code: 'NOT_AUTHORIZED',
        message: 'This account does not have administrator permissions.',
      },
    };
  }

  return { client, adminRecord, error: null };
}

function wrapDbError(error, fallbackMessage) {
  if (isAuthExpiredError(error)) {
    return {
      code: 'SESSION_EXPIRED',
      message: 'Your session has expired. Please sign in again.',
    };
  }
  return {
    code: error?.code || 'DB_ERROR',
    message: error?.message || fallbackMessage,
  };
}

// -----------------------------------------------------------------------------
// Storage (`business-media`) helpers
// -----------------------------------------------------------------------------
export async function adminUploadMedia(file, folder = 'gallery') {
  const validation = validateMediaFile(file);
  if (!validation.valid) {
    return { publicUrl: null, path: null, error: { code: 'INVALID_FILE', message: validation.error } };
  }

  const { client, error } = await assertAdmin();
  if (!client) return { publicUrl: null, path: null, error };

  const filePath = generateMediaPath(folder, file.name);
  const { error: uploadError } = await client.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: '31536000',
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    return {
      publicUrl: null,
      path: null,
      error: wrapDbError(uploadError, 'Image upload failed.'),
    };
  }

  const { data: urlData } = client.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  return {
    publicUrl: urlData?.publicUrl || null,
    path: filePath,
    error: null,
  };
}

export function extractStoragePathFromUrl(publicUrl) {
  if (!publicUrl) return null;
  const marker = `/storage/v1/object/public/${STORAGE_BUCKET}/`;
  const idx = String(publicUrl).indexOf(marker);
  if (idx === -1) return null;
  return decodeURIComponent(String(publicUrl).slice(idx + marker.length).split('?')[0]);
}

export async function adminDeleteMediaByUrl(publicUrl) {
  const path = extractStoragePathFromUrl(publicUrl);
  if (!path) return { ok: true, skipped: true, error: null };

  const { client, error } = await assertAdmin();
  if (!client) return { ok: false, skipped: false, error };

  const { error: removeError } = await client.storage
    .from(STORAGE_BUCKET)
    .remove([path]);

  if (removeError) {
    return { ok: false, skipped: false, error: wrapDbError(removeError, 'Could not remove file from storage.') };
  }
  return { ok: true, skipped: false, error: null };
}

// -----------------------------------------------------------------------------
// Products CRUD
// -----------------------------------------------------------------------------
export async function adminListProducts() {
  const { client, error } = await assertAdmin();
  if (!client) return { products: [], error };

  const { data, error: queryError } = await client
    .from(SUPABASE_TABLES.products)
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (queryError) return { products: [], error: wrapDbError(queryError, 'Failed to load products.') };
  return { products: data || [], error: null };
}

export const ALLOWED_PRODUCT_CATEGORIES = ['regular', 'special', 'other', 'roofing'];

export const PRODUCT_CATEGORY_LABELS = {
  regular: 'Regular Building Bricks',
  special: 'Special Firing-Condition',
  other: 'Other Clay Materials',
  roofing: 'Roofing Materials',
};

export const ALLOWED_MANUFACTURING_METHODS = ['handmade', 'machine_made', 'other'];

function nullableTrim(val) {
  const s = String(val ?? '').trim();
  return s ? s : null;
}

function validateProductPayload(payload) {
  const slug = String(payload?.slug || '').trim().toLowerCase();
  const name_hi = String(payload?.name_hi || '').trim();
  const name_en = String(payload?.name_en || '').trim();
  const local_name_hi = nullableTrim(payload?.local_name_hi);
  const local_name_en = nullableTrim(payload?.local_name_en);
  const category = ALLOWED_PRODUCT_CATEGORIES.includes(payload?.category)
    ? payload.category
    : 'regular';
  const isRoofing = category === 'roofing';
  const traditional_grade = nullableTrim(payload?.traditional_grade);
  const firing_condition = nullableTrim(payload?.firing_condition);
  const appearance_hi = nullableTrim(payload?.appearance_hi);
  const appearance_en = nullableTrim(payload?.appearance_en);
  const description_hi = String(payload?.description_hi || '').trim();
  const description_en = String(payload?.description_en || '').trim();
  const suitability_warning_hi = nullableTrim(payload?.suitability_warning_hi);
  const suitability_warning_en = nullableTrim(payload?.suitability_warning_en);
  const grade = nullableTrim(payload?.grade);
  const price_on_request = Boolean(payload?.price_on_request);
  const sort_order = Number.isFinite(Number(payload?.sort_order))
    ? Math.trunc(Number(payload.sort_order))
    : 0;

  // Roofing-specific optional fields
  const material_hi = nullableTrim(payload?.material_hi);
  const material_en = nullableTrim(payload?.material_en);
  const rawMethod = nullableTrim(payload?.manufacturing_method);
  const manufacturing_method =
    rawMethod && ALLOWED_MANUFACTURING_METHODS.includes(rawMethod) ? rawMethod : null;
  const tile_profile = nullableTrim(payload?.tile_profile);
  const dimensions = nullableTrim(payload?.dimensions);
  const weight_per_tile = nullableTrim(payload?.weight_per_tile);
  const colour_hi = nullableTrim(payload?.colour_hi);
  const colour_en = nullableTrim(payload?.colour_en);
  const finish_hi = nullableTrim(payload?.finish_hi);
  const finish_en = nullableTrim(payload?.finish_en);
  const installation_info_hi = nullableTrim(payload?.installation_info_hi);
  const installation_info_en = nullableTrim(payload?.installation_info_en);
  const unit_label_hi = nullableTrim(payload?.unit_label_hi) || (isRoofing ? 'टाइल (पीस)' : null);
  const unit_label_en = nullableTrim(payload?.unit_label_en) || (isRoofing ? 'pieces' : null);
  const alt_names = Array.isArray(payload?.alt_names)
    ? payload.alt_names.map((s) => String(s || '').trim()).filter(Boolean)
    : [];

  if (!name_hi || !name_en) return { error: 'Both Hindi and English product names are required.' };
  if (!slug || !isValidSlug(slug)) {
    return { error: 'Slug must contain only lowercase letters, numbers, and hyphens (e.g. awwal-bricks).' };
  }
  if (!isRoofing && !grade) {
    return { error: 'Product grade or material classification is required for brick products.' };
  }
  if (!description_hi || !description_en) {
    return { error: 'Both Hindi and English descriptions are required.' };
  }

  let price_per_brick = null;
  let price_per_1000 = null;
  let price_per_100 = null;
  let min_order_quantity = null;

  if (payload?.min_order_quantity !== undefined && payload?.min_order_quantity !== null && String(payload.min_order_quantity).trim() !== '') {
    const moq = Number(payload.min_order_quantity);
    if (!Number.isFinite(moq) || moq <= 0 || !Number.isInteger(moq)) {
      return { error: 'Minimum order quantity must be a positive whole number.' };
    }
    min_order_quantity = moq;
  }

  if (!price_on_request) {
    const p1 = Number(payload?.price_per_brick);
    if (!Number.isFinite(p1) || p1 <= 0) {
      return {
        error: isRoofing
          ? 'Price per tile must be a positive number (or enable Contact for Price).'
          : 'Price per brick must be a positive number (or enable Contact for Price).',
      };
    }
    price_per_brick = Number(p1.toFixed(2));

    if (isRoofing) {
      if (payload?.price_per_100 !== undefined && payload?.price_per_100 !== null && String(payload.price_per_100).trim() !== '') {
        const p100 = Number(payload.price_per_100);
        if (!Number.isFinite(p100) || p100 <= 0) {
          return { error: 'Price per 100 tiles must be a positive number.' };
        }
        price_per_100 = Number(p100.toFixed(2));
      }
      price_per_1000 = null;
    } else {
      const p1000 = Number(payload?.price_per_1000);
      if (!Number.isFinite(p1000) || p1000 <= 0) {
        return { error: 'Price per 1,000 bricks must be a positive number (or enable Contact for Price).' };
      }
      price_per_1000 = Number(p1000.toFixed(2));
    }
  }

  return {
    data: {
      slug,
      name_hi,
      name_en,
      local_name_hi,
      local_name_en,
      alt_names,
      category,
      traditional_grade: isRoofing ? (traditional_grade || 'Roofing Materials') : traditional_grade,
      firing_condition,
      material_hi,
      material_en,
      manufacturing_method,
      tile_profile,
      dimensions,
      weight_per_tile,
      colour_hi,
      colour_en,
      finish_hi,
      finish_en,
      installation_info_hi,
      installation_info_en,
      unit_label_hi,
      unit_label_en,
      appearance_hi,
      appearance_en,
      description_hi,
      description_en,
      characteristics_hi: Array.isArray(payload?.characteristics_hi) ? payload.characteristics_hi : [],
      characteristics_en: Array.isArray(payload?.characteristics_en) ? payload.characteristics_en : [],
      applications_hi: Array.isArray(payload?.applications_hi) ? payload.applications_hi : [],
      applications_en: Array.isArray(payload?.applications_en) ? payload.applications_en : [],
      suitability_warning_hi,
      suitability_warning_en,
      grade: isRoofing ? null : grade,
      price_per_brick,
      price_per_1000,
      price_per_100,
      min_order_quantity,
      price_on_request,
      image_url: nullableTrim(payload?.image_url),
      is_published: Boolean(payload?.is_published),
      sort_order,
    },
    error: null,
  };
}

export async function adminCreateProduct(payload) {
  const validated = validateProductPayload(payload);
  if (validated.error) {
    return { product: null, error: { code: 'VALIDATION_ERROR', message: validated.error } };
  }

  const { client, error } = await assertAdmin();
  if (!client) return { product: null, error };

  const { data, error: insertError } = await client
    .from(SUPABASE_TABLES.products)
    .insert([validated.data])
    .select('*')
    .single();

  if (insertError) return { product: null, error: wrapDbError(insertError, 'Failed to create product.') };
  return { product: data, error: null };
}

export async function adminUpdateProduct(id, payload) {
  if (!id) return { product: null, error: { code: 'VALIDATION_ERROR', message: 'Product ID is required.' } };
  const validated = validateProductPayload(payload);
  if (validated.error) {
    return { product: null, error: { code: 'VALIDATION_ERROR', message: validated.error } };
  }

  const { client, error } = await assertAdmin();
  if (!client) return { product: null, error };

  const { data, error: updateError } = await client
    .from(SUPABASE_TABLES.products)
    .update(validated.data)
    .eq('id', id)
    .select('*')
    .single();

  if (updateError) return { product: null, error: wrapDbError(updateError, 'Failed to update product.') };
  return { product: data, error: null };
}

export async function adminToggleProductPublished(id, isPublished) {
  const { client, error } = await assertAdmin();
  if (!client) return { ok: false, error };

  const { error: updateError } = await client
    .from(SUPABASE_TABLES.products)
    .update({ is_published: Boolean(isPublished) })
    .eq('id', id);

  if (updateError) return { ok: false, error: wrapDbError(updateError, 'Failed to update publish status.') };
  return { ok: true, error: null };
}

export async function adminDeleteProduct(id) {
  const { client, error } = await assertAdmin();
  if (!client) return { ok: false, error };

  const { error: deleteError } = await client
    .from(SUPABASE_TABLES.products)
    .delete()
    .eq('id', id);

  if (deleteError) return { ok: false, error: wrapDbError(deleteError, 'Failed to delete product.') };
  return { ok: true, error: null };
}

// -----------------------------------------------------------------------------
// Enquiries Management
// -----------------------------------------------------------------------------
export async function adminListEnquiries() {
  const { client, error } = await assertAdmin();
  if (!client) return { enquiries: [], error };

  const { data, error: queryError } = await client
    .from(SUPABASE_TABLES.enquiries)
    .select('id, customer_name, phone, email, product_id, product_slug, quantity, delivery_location, estimated_cost, message, preferred_language, status, created_at, updated_at')
    .order('created_at', { ascending: false });

  if (queryError) return { enquiries: [], error: wrapDbError(queryError, 'Failed to load enquiries.') };
  return { enquiries: data || [], error: null };
}

export async function adminUpdateEnquiryStatus(id, status) {
  if (!id || !ALLOWED_ENQUIRY_STATUSES.includes(status)) {
    return { ok: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid enquiry status.' } };
  }

  const { client, error } = await assertAdmin();
  if (!client) return { ok: false, error };

  const { error: updateError } = await client
    .from(SUPABASE_TABLES.enquiries)
    .update({ status })
    .eq('id', id);

  if (updateError) return { ok: false, error: wrapDbError(updateError, 'Failed to update enquiry status.') };
  return { ok: true, error: null };
}

export async function adminDeleteEnquiry(id) {
  const { client, error } = await assertAdmin();
  if (!client) return { ok: false, error };

  const { error: deleteError } = await client
    .from(SUPABASE_TABLES.enquiries)
    .delete()
    .eq('id', id);

  if (deleteError) return { ok: false, error: wrapDbError(deleteError, 'Failed to delete enquiry.') };
  return { ok: true, error: null };
}

// -----------------------------------------------------------------------------
// Gallery CRUD
// -----------------------------------------------------------------------------
export async function adminListGallery() {
  const { client, error } = await assertAdmin();
  if (!client) return { items: [], error };

  const { data, error: queryError } = await client
    .from(SUPABASE_TABLES.gallery)
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (queryError) return { items: [], error: wrapDbError(queryError, 'Failed to load gallery.') };
  return { items: data || [], error: null };
}

function validateGalleryPayload(payload) {
  const title_hi = String(payload?.title_hi || '').trim();
  const title_en = String(payload?.title_en || '').trim();
  const alt_hi = String(payload?.alt_hi || '').trim();
  const alt_en = String(payload?.alt_en || '').trim();
  const image_url = String(payload?.image_url || '').trim();
  const sort_order = Number.isFinite(Number(payload?.sort_order))
    ? Math.trunc(Number(payload.sort_order))
    : 0;

  if (!title_hi || !title_en) return { error: 'Both Hindi and English titles are required.' };
  if (!alt_hi || !alt_en) return { error: 'Both Hindi and English alt text are required.' };
  if (!image_url) return { error: 'An uploaded image is required.' };

  return {
    data: {
      title_hi,
      title_en,
      alt_hi,
      alt_en,
      image_url,
      sort_order,
      is_published: Boolean(payload?.is_published),
    },
    error: null,
  };
}

export async function adminCreateGalleryItem(payload) {
  const validated = validateGalleryPayload(payload);
  if (validated.error) {
    return { item: null, error: { code: 'VALIDATION_ERROR', message: validated.error } };
  }

  const { client, error } = await assertAdmin();
  if (!client) return { item: null, error };

  const { data, error: insertError } = await client
    .from(SUPABASE_TABLES.gallery)
    .insert([validated.data])
    .select('*')
    .single();

  if (insertError) return { item: null, error: wrapDbError(insertError, 'Failed to save gallery image.') };
  return { item: data, error: null };
}

export async function adminUpdateGalleryItem(id, payload) {
  const validated = validateGalleryPayload(payload);
  if (validated.error) {
    return { item: null, error: { code: 'VALIDATION_ERROR', message: validated.error } };
  }

  const { client, error } = await assertAdmin();
  if (!client) return { item: null, error };

  const { data, error: updateError } = await client
    .from(SUPABASE_TABLES.gallery)
    .update(validated.data)
    .eq('id', id)
    .select('*')
    .single();

  if (updateError) return { item: null, error: wrapDbError(updateError, 'Failed to update gallery image.') };
  return { item: data, error: null };
}

export async function adminToggleGalleryPublished(id, isPublished) {
  const { client, error } = await assertAdmin();
  if (!client) return { ok: false, error };

  const { error: updateError } = await client
    .from(SUPABASE_TABLES.gallery)
    .update({ is_published: Boolean(isPublished) })
    .eq('id', id);

  if (updateError) return { ok: false, error: wrapDbError(updateError, 'Failed to update publish status.') };
  return { ok: true, error: null };
}

export async function adminDeleteGalleryItem(id) {
  const { client, error } = await assertAdmin();
  if (!client) return { ok: false, error };

  const { error: deleteError } = await client
    .from(SUPABASE_TABLES.gallery)
    .delete()
    .eq('id', id);

  if (deleteError) return { ok: false, error: wrapDbError(deleteError, 'Failed to delete gallery record.') };
  return { ok: true, error: null };
}

// -----------------------------------------------------------------------------
// Site Settings (`business_profile` key inside `site_settings`)
// -----------------------------------------------------------------------------
export const BUSINESS_SETTINGS_KEY = 'business_profile';

export async function adminGetBusinessSettings() {
  const { client, error } = await assertAdmin();
  if (!client) return { settings: null, updatedAt: null, error };

  const { data, error: queryError } = await client
    .from(SUPABASE_TABLES.siteSettings)
    .select('setting_key, setting_value, updated_at')
    .eq('setting_key', BUSINESS_SETTINGS_KEY)
    .maybeSingle();

  if (queryError) return { settings: null, updatedAt: null, error: wrapDbError(queryError, 'Failed to load settings.') };
  return {
    settings: data?.setting_value || {},
    updatedAt: data?.updated_at || null,
    error: null,
  };
}

export async function adminSaveBusinessSettings(settings) {
  const { client, error } = await assertAdmin();
  if (!client) return { settings: null, updatedAt: null, error };

  const urlFields = ['google_maps_url', 'social_facebook', 'social_instagram', 'social_youtube'];
  for (const field of urlFields) {
    const val = String(settings?.[field] || '').trim();
    if (val) {
      try {
        const parsed = new URL(val);
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
          return {
            settings: null,
            updatedAt: null,
            error: { code: 'VALIDATION_ERROR', message: `Invalid URL protocol for ${field}. Use https://` },
          };
        }
      } catch {
        return {
          settings: null,
          updatedAt: null,
          error: { code: 'VALIDATION_ERROR', message: `Please enter a valid full URL (starting with https://) for ${field}.` },
        };
      }
    }
  }

  const cleanValue = {
    business_name_hi: String(settings?.business_name_hi || '').trim(),
    business_name_en: String(settings?.business_name_en || '').trim(),
    contact_phone: String(settings?.contact_phone || '').trim(),
    whatsapp_number: String(settings?.whatsapp_number || '').trim(),
    address_hi: String(settings?.address_hi || '').trim(),
    address_en: String(settings?.address_en || '').trim(),
    google_maps_url: String(settings?.google_maps_url || '').trim(),
    description_hi: String(settings?.description_hi || '').trim(),
    description_en: String(settings?.description_en || '').trim(),
    opening_hours: String(settings?.opening_hours || '').trim(),
    social_facebook: String(settings?.social_facebook || '').trim(),
    social_instagram: String(settings?.social_instagram || '').trim(),
    social_youtube: String(settings?.social_youtube || '').trim(),
  };

  const { data, error: upsertError } = await client
    .from(SUPABASE_TABLES.siteSettings)
    .upsert(
      {
        setting_key: BUSINESS_SETTINGS_KEY,
        setting_value: cleanValue,
      },
      { onConflict: 'setting_key' }
    )
    .select('setting_value, updated_at')
    .single();

  if (upsertError) return { settings: null, updatedAt: null, error: wrapDbError(upsertError, 'Failed to save settings.') };
  return {
    settings: data?.setting_value || cleanValue,
    updatedAt: data?.updated_at || null,
    error: null,
  };
}

// -----------------------------------------------------------------------------
// Dashboard Overview (strictly real stored Supabase data — zero fake metrics)
// -----------------------------------------------------------------------------
export async function adminGetDashboardOverview() {
  const [{ products, error: prodErr }, { enquiries, error: enqErr }] = await Promise.all([
    adminListProducts(),
    adminListEnquiries(),
  ]);

  const error = prodErr || enqErr;
  if (error) {
    return { overview: null, error };
  }

  const publishedProducts = products.filter((p) => p.is_published).length;
  const totalEnquiries = enquiries.length;
  const newEnquiries = enquiries.filter((e) => e.status === 'new').length;
  const pendingEnquiries = enquiries.filter((e) => PENDING_ENQUIRY_STATUSES.includes(e.status)).length;
  const recentEnquiries = enquiries.slice(0, 6);

  return {
    overview: {
      publishedProducts,
      totalProducts: products.length,
      totalEnquiries,
      newEnquiries,
      pendingEnquiries,
      recentEnquiries,
      products,
    },
    error: null,
  };
}

// -----------------------------------------------------------------------------
// Regional Location Pages CRUD (`location_pages`)
// Content-quality gate: `is_published` requires `content_reviewed = true`.
// -----------------------------------------------------------------------------
export async function adminListLocations() {
  const { client, error } = await assertAdmin();
  if (!client) return { locations: [], error };

  const { data, error: queryError } = await client
    .from(SUPABASE_TABLES.locationPages)
    .select('*')
    .order('sort_order', { ascending: true })
    .order('name_en', { ascending: true });

  if (queryError) return { locations: [], error: wrapDbError(queryError, 'Failed to load location pages.') };
  return { locations: data || [], error: null };
}

export async function adminSaveLocation(id, payload) {
  const slug = String(payload?.slug || '').trim().toLowerCase();
  const name_hi = String(payload?.name_hi || '').trim();
  const name_en = String(payload?.name_en || '').trim();
  const content_reviewed = Boolean(payload?.content_reviewed);
  const is_published = Boolean(payload?.is_published);

  if (!name_hi || !name_en) return { location: null, error: { code: 'VALIDATION_ERROR', message: 'Both Hindi and English location names are required.' } };
  if (!slug || !isValidSlug(slug)) return { location: null, error: { code: 'VALIDATION_ERROR', message: 'Slug must use lowercase letters, numbers, and hyphens.' } };
  if (is_published && !content_reviewed) {
    return {
      location: null,
      error: {
        code: 'REVIEW_REQUIRED',
        message: 'Check “Content quality reviewed” before publishing a regional location page.',
      },
    };
  }

  const record = {
    slug,
    name_hi,
    name_en,
    region_type_hi: nullableTrim(payload?.region_type_hi),
    region_type_en: nullableTrim(payload?.region_type_en),
    description_hi: nullableTrim(payload?.description_hi),
    description_en: nullableTrim(payload?.description_en),
    verified_villages_hi: Array.isArray(payload?.verified_villages_hi) ? payload.verified_villages_hi : [],
    verified_villages_en: Array.isArray(payload?.verified_villages_en) ? payload.verified_villages_en : [],
    delivery_note_hi: nullableTrim(payload?.delivery_note_hi),
    delivery_note_en: nullableTrim(payload?.delivery_note_en),
    image_url: nullableTrim(payload?.image_url),
    seo_title_hi: nullableTrim(payload?.seo_title_hi),
    seo_title_en: nullableTrim(payload?.seo_title_en),
    seo_description_hi: nullableTrim(payload?.seo_description_hi),
    seo_description_en: nullableTrim(payload?.seo_description_en),
    content_reviewed,
    is_published,
    sort_order: Number.isFinite(Number(payload?.sort_order)) ? Math.trunc(Number(payload.sort_order)) : 0,
  };

  const { client, error } = await assertAdmin();
  if (!client) return { location: null, error };

  const query = id
    ? client.from(SUPABASE_TABLES.locationPages).update(record).eq('id', id).select('*').single()
    : client.from(SUPABASE_TABLES.locationPages).insert([record]).select('*').single();
  const { data, error: dbErr } = await query;

  if (dbErr) return { location: null, error: wrapDbError(dbErr, 'Failed to save location page.') };
  return { location: data, error: null };
}

export async function adminDeleteLocation(id) {
  const { client, error } = await assertAdmin();
  if (!client) return { ok: false, error };
  const { error: delErr } = await client.from(SUPABASE_TABLES.locationPages).delete().eq('id', id);
  if (delErr) return { ok: false, error: wrapDbError(delErr, 'Failed to delete location page.') };
  return { ok: true, error: null };
}

// -----------------------------------------------------------------------------
// Blog / Guides CRUD (`blog_posts`)
// -----------------------------------------------------------------------------
export async function adminListBlogPosts() {
  const { client, error } = await assertAdmin();
  if (!client) return { posts: [], error };

  const { data, error: queryError } = await client
    .from(SUPABASE_TABLES.blogPosts)
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (queryError) return { posts: [], error: wrapDbError(queryError, 'Failed to load blog posts.') };
  return { posts: data || [], error: null };
}

export async function adminSaveBlogPost(id, payload) {
  const slug = String(payload?.slug || '').trim().toLowerCase();
  const title_hi = String(payload?.title_hi || '').trim();
  const title_en = String(payload?.title_en || '').trim();

  if (!title_hi || !title_en) return { post: null, error: { code: 'VALIDATION_ERROR', message: 'Both Hindi and English article titles are required.' } };
  if (!slug || !isValidSlug(slug)) return { post: null, error: { code: 'VALIDATION_ERROR', message: 'Slug must use lowercase letters, numbers, and hyphens.' } };

  const record = {
    slug,
    category_hi: nullableTrim(payload?.category_hi),
    category_en: nullableTrim(payload?.category_en),
    title_hi,
    title_en,
    excerpt_hi: nullableTrim(payload?.excerpt_hi),
    excerpt_en: nullableTrim(payload?.excerpt_en),
    content_hi: String(payload?.content_hi || '').trim(),
    content_en: String(payload?.content_en || '').trim(),
    image_url: nullableTrim(payload?.image_url),
    seo_title_hi: nullableTrim(payload?.seo_title_hi),
    seo_title_en: nullableTrim(payload?.seo_title_en),
    seo_description_hi: nullableTrim(payload?.seo_description_hi),
    seo_description_en: nullableTrim(payload?.seo_description_en),
    is_published: Boolean(payload?.is_published),
    sort_order: Number.isFinite(Number(payload?.sort_order)) ? Math.trunc(Number(payload.sort_order)) : 0,
  };

  const { client, error } = await assertAdmin();
  if (!client) return { post: null, error };

  const query = id
    ? client.from(SUPABASE_TABLES.blogPosts).update(record).eq('id', id).select('*').single()
    : client.from(SUPABASE_TABLES.blogPosts).insert([record]).select('*').single();
  const { data, error: dbErr } = await query;

  if (dbErr) return { post: null, error: wrapDbError(dbErr, 'Failed to save blog article.') };
  return { post: data, error: null };
}

export async function adminDeleteBlogPost(id) {
  const { client, error } = await assertAdmin();
  if (!client) return { ok: false, error };
  const { error: delErr } = await client.from(SUPABASE_TABLES.blogPosts).delete().eq('id', id);
  if (delErr) return { ok: false, error: wrapDbError(delErr, 'Failed to delete blog article.') };
  return { ok: true, error: null };
}

export { ALLOWED_ENQUIRY_STATUSES };
