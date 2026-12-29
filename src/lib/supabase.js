import { createClient } from '@supabase/supabase-js';
import { getPublicSupabaseConfig, logSupabaseDevWarning } from './env.js';

/**
 * Application database table names (must match SQL migrations in supabase/migrations/).
 */
export const SUPABASE_TABLES = {
  adminUsers: 'admin_users',
  products: 'products',
  enquiries: 'enquiries',
  gallery: 'gallery',
  siteSettings: 'site_settings',
  locationPages: 'location_pages',
  blogPosts: 'blog_posts',
};

/**
 * Supabase Storage bucket for product, manufacturing, kiln, and gallery imagery.
 */
export const STORAGE_BUCKET = 'business-media';

const config = getPublicSupabaseConfig();
logSupabaseDevWarning(config);

export const isSupabaseConfigured = config.isConfigured;
export const supabaseConfigIssues = config.issues;

/**
 * Browser-safe Supabase client using ONLY the public URL and publishable key.
 * Returns null when environment variables are absent or invalid so the public
 * static site keeps working cleanly without hardcoded credentials.
 *
 * SECURITY: Never expose a service_role or secret key in browser code.
 */
export const supabase = config.isConfigured
  ? createClient(config.url, config.publishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;

/**
 * Helper returning the active client or a clear error object for UI handlers.
 */
export function getSupabaseClient() {
  if (!supabase) {
    return {
      client: null,
      error: {
        code: 'SUPABASE_NOT_CONFIGURED',
        message:
          supabaseConfigIssues.join(' ') ||
          'Supabase environment variables are not configured.',
      },
    };
  }
  return { client: supabase, error: null };
}
