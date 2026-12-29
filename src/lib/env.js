/**
 * Environment variable validation for public browser-safe Supabase settings.
 *
 * SECURITY:
 * - Only reads `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
 * - Explicitly refuses secret/service-role key prefixes if accidentally pasted.
 * - Never throws at module load time so static builds stay functional when
 *   local credentials are not yet configured.
 */

const rawUrl = (import.meta.env.PUBLIC_SUPABASE_URL || '').trim();
const rawPublishableKey = (import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY || '').trim();

const FORBIDDEN_KEY_PATTERN = /^sb_secret_/i;

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getPublicSupabaseConfig() {
  const issues = [];

  if (!rawUrl) {
    issues.push('PUBLIC_SUPABASE_URL is missing.');
  } else if (!isValidHttpUrl(rawUrl)) {
    issues.push('PUBLIC_SUPABASE_URL must be a valid http(s) URL.');
  }

  if (!rawPublishableKey) {
    issues.push('PUBLIC_SUPABASE_PUBLISHABLE_KEY is missing.');
  } else if (FORBIDDEN_KEY_PATTERN.test(rawPublishableKey)) {
    issues.push(
      'SECURITY ERROR: PUBLIC_SUPABASE_PUBLISHABLE_KEY contains a secret key (sb_secret_*). Use the publishable key only.'
    );
  }

  const isConfigured = issues.length === 0;

  return {
    url: isConfigured ? rawUrl.replace(/\/$/, '') : '',
    publishableKey: isConfigured ? rawPublishableKey : '',
    isConfigured,
    issues,
  };
}

export function logSupabaseDevWarning(config) {
  if (import.meta.env.DEV && !config.isConfigured && typeof console !== 'undefined') {
    console.warn(
      `[Supabase] Not configured for local development: ${config.issues.join(' ')} See SUPABASE_SETUP.md.`
    );
  }
}
