import { getSupabaseClient, SUPABASE_TABLES } from './supabase.js';

/**
 * Administrator authentication helpers using Supabase Auth.
 *
 * SECURITY:
 * - Public administrator registration is intentionally NOT implemented here.
 * - Create admin accounts in Supabase Dashboard -> Authentication -> Users,
 *   then insert their UUID into `public.admin_users` via the SQL Editor.
 * - Database RLS policies enforce authorization; UI checks are only for UX.
 */

function formatAuthError(error) {
  const raw = String(error?.message || '').toLowerCase();
  if (raw.includes('invalid login credentials')) {
    return 'Invalid email address or password.';
  }
  if (raw.includes('email not confirmed')) {
    return 'Email address has not been confirmed yet in Supabase Auth.';
  }
  if (raw.includes('too many requests') || raw.includes('rate limit')) {
    return 'Too many login attempts. Please wait a moment and try again.';
  }
  if (raw.includes('network') || raw.includes('fetch')) {
    return 'Network error while contacting Supabase. Please check your connection.';
  }
  return error?.message || 'Authentication failed. Please try again.';
}

/**
 * Retrieve the current Supabase Auth session (if any).
 */
export async function getSession() {
  const { client, error } = getSupabaseClient();
  if (!client) return { session: null, error };

  const { data, error: sessionError } = await client.auth.getSession();
  if (sessionError) {
    return { session: null, error: { code: 'SESSION_ERROR', message: formatAuthError(sessionError) } };
  }
  return { session: data.session, error: null };
}

/**
 * Check whether the currently authenticated user has a record in `public.admin_users`.
 * Uses RLS policy allowing authenticated users to read only their own `admin_users` row.
 */
export async function getAdminMembership() {
  const { client, error } = getSupabaseClient();
  if (!client) return { isAdmin: false, adminRecord: null, error };

  const { session, error: sessionError } = await getSession();
  if (sessionError || !session?.user?.id) {
    return { isAdmin: false, adminRecord: null, error: sessionError };
  }

  const { data, error: queryError } = await client
    .from(SUPABASE_TABLES.adminUsers)
    .select('id, user_id, role, created_at')
    .eq('user_id', session.user.id)
    .maybeSingle();

  if (queryError) {
    return { isAdmin: false, adminRecord: null, error: { code: 'ADMIN_CHECK_FAILED', message: formatAuthError(queryError) } };
  }

  return { isAdmin: Boolean(data), adminRecord: data, error: null };
}

/**
 * Sign in an administrator using email and password.
 * Immediately signs out if the authenticated account is not listed in `admin_users`.
 */
export async function signInAdmin(email, password) {
  const cleanEmail = String(email || '').trim();
  const cleanPassword = String(password || '');

  if (!cleanEmail || !cleanPassword) {
    return {
      session: null,
      adminRecord: null,
      error: { code: 'VALIDATION_ERROR', message: 'Please enter both email and password.' },
    };
  }

  const { client, error } = getSupabaseClient();
  if (!client) return { session: null, adminRecord: null, error };

  const { data, error: signInError } = await client.auth.signInWithPassword({
    email: cleanEmail,
    password: cleanPassword,
  });

  if (signInError || !data?.session) {
    return {
      session: null,
      adminRecord: null,
      error: { code: 'SIGN_IN_FAILED', message: formatAuthError(signInError) },
    };
  }

  const { isAdmin, adminRecord, error: membershipError } = await getAdminMembership();
  if (membershipError || !isAdmin) {
    await client.auth.signOut();
    return {
      session: null,
      adminRecord: null,
      error: {
        code: 'NOT_AUTHORIZED',
        message: 'This account does not have administrator access.',
      },
    };
  }

  return { session: data.session, adminRecord, error: null };
}

/**
 * Securely sign out the current administrator session.
 */
export async function signOutAdmin() {
  const { client, error } = getSupabaseClient();
  if (!client) return { error };

  const { error: signOutError } = await client.auth.signOut();
  if (signOutError) {
    return { error: { code: 'SIGN_OUT_FAILED', message: formatAuthError(signOutError) } };
  }
  return { error: null };
}

/**
 * Subscribe to auth state changes (returns unsubscribe function).
 */
export function onAuthStateChange(callback) {
  const { client } = getSupabaseClient();
  if (!client || typeof callback !== 'function') {
    return () => {};
  }
  const { data } = client.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });
  return () => {
    data?.subscription?.unsubscribe();
  };
}

/**
 * Guard helper for future protected admin pages.
 * Redirects unauthenticated or unauthorized visitors to the login page.
 */
export async function requireAdminSession({ redirectTo = '/admin/login/' } = {}) {
  const { session, error: sessionError } = await getSession();
  if (sessionError || !session) {
    if (typeof window !== 'undefined' && redirectTo) {
      window.location.replace(redirectTo);
    }
    return { authorized: false, session: null, adminRecord: null, error: sessionError };
  }

  const { isAdmin, adminRecord, error: membershipError } = await getAdminMembership();
  if (membershipError || !isAdmin) {
    await signOutAdmin();
    if (typeof window !== 'undefined' && redirectTo) {
      window.location.replace(redirectTo);
    }
    return {
      authorized: false,
      session: null,
      adminRecord: null,
      error: membershipError || { code: 'NOT_AUTHORIZED', message: 'Administrator access required.' },
    };
  }

  return { authorized: true, session, adminRecord, error: null };
}
