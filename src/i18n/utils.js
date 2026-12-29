import { hi } from './hi.js';
import { en } from './en.js';

export const DEFAULT_LANG = 'hi';
export const SUPPORTED_LANGS = ['hi', 'en'];

const DICTIONARIES = {
  hi,
  en,
};

/**
 * Canonical list of logical public routes available in BOTH Hindi and English.
 * Hindi lives at root (e.g. `/bricks/`), English lives under `/en/` (e.g. `/en/bricks/`).
 */
export const LOCALIZED_ROUTES = [
  '/',
  '/bricks/',
  '/bricks/awwal-bricks/',
  '/bricks/lal-peti-bricks/',
  '/bricks/doyam-bricks/',
  '/bricks/peela-bricks/',
  '/bricks/chatka-bricks/',
  '/bricks/munjad-khangar-bricks/',
  '/bricks/brick-roda/',
  '/bricks/red-clay-roofing-tiles/',
  '/brick-price/',
  '/manufacturing/',
  '/about/',
  '/areas-we-serve/',
  '/areas-we-serve/gohana/',
  '/guides/',
  '/guides/how-to-identify-good-quality-awwal-bricks/',
  '/guides/awwal-vs-lal-peti-bricks/',
  '/guides/how-many-bricks-required-for-house/',
  '/guides/things-to-check-before-buying-red-clay-bricks/',
  '/guides/traditional-bhatta-brick-manufacturing-process/',
  '/guides/buying-bricks-directly-from-kiln-in-gohana/',
  '/guides/arranging-brick-delivery-to-nearby-villages/',
  '/contact/',
  '/faq/',
];

const LOCALIZED_ROUTE_SET = new Set(LOCALIZED_ROUTES);

/**
 * Return the translation dictionary for a language code, defaulting to Hindi.
 */
export function getTranslations(lang = DEFAULT_LANG) {
  return DICTIONARIES[lang] || DICTIONARIES[DEFAULT_LANG];
}

/**
 * Ensure a route path starts and ends with a forward slash (stripping hash/query).
 */
export function normalizeRoutePath(path = '/') {
  if (!path || path === '/') return '/';
  const withoutHashOrQuery = String(path).split('#')[0].split('?')[0].trim();
  if (!withoutHashOrQuery || withoutHashOrQuery === '/') return '/';
  let clean = withoutHashOrQuery;
  if (!clean.startsWith('/')) clean = `/${clean}`;
  if (!clean.endsWith('/')) clean = `${clean}/`;
  return clean;
}

/**
 * Strip `/hi/` or `/en/` prefix to get the logical route path.
 */
export function stripLangPrefix(path = '/') {
  const normalized = normalizeRoutePath(path);
  const stripped = normalized.replace(/^\/(hi|en)(\/|$)/, '/');
  return normalizeRoutePath(stripped);
}

/**
 * Detect active language from the URL path (URL is the single source of truth).
 */
export function getLangFromPath(path = '/') {
  const normalized = normalizeRoutePath(path);
  if (normalized === '/en/' || normalized.startsWith('/en/')) return 'en';
  return DEFAULT_LANG;
}

/**
 * Resolve a logical route for the selected language.
 * Hindi is the default language served at root paths (e.g. `/`, `/bricks/`).
 * English is served under `/en/` (e.g. `/en/`, `/en/bricks/`).
 */
export function getLocalizedPath(path = '/', lang = DEFAULT_LANG) {
  const basePath = stripLangPrefix(path);
  if (lang === 'en') {
    return basePath === '/' ? '/en/' : `/en${basePath}`;
  }
  return basePath;
}

/**
 * Resolve the equivalent localized page URL for the LanguageSwitcher.
 * If the equivalent page does not exist in `LOCALIZED_ROUTES`, falls back to
 * the target language homepage (`/` or `/en/`).
 */
export function resolveEquivalentPath(currentPath = '/', targetLang = DEFAULT_LANG) {
  const basePath = stripLangPrefix(currentPath);
  if (LOCALIZED_ROUTE_SET.has(basePath)) {
    return getLocalizedPath(basePath, targetLang);
  }
  return getLocalizedPath('/', targetLang);
}

/**
 * Compute canonical & hreflang alternate paths for a logical route.
 */
export function getAlternatePaths(path = '/') {
  const basePath = stripLangPrefix(path);
  const target = LOCALIZED_ROUTE_SET.has(basePath) ? basePath : '/';
  return {
    hi: getLocalizedPath(target, 'hi'),
    en: getLocalizedPath(target, 'en'),
    xDefault: getLocalizedPath(target, 'hi'),
  };
}

/**
 * Return the validated production origin (no trailing slash), or empty string if unset.
 * Ensures we never emit fabricated canonical or hreflang URLs before the domain is live.
 */
export function getSiteOrigin(astroSite) {
  const rawEnv = (import.meta.env.PUBLIC_SITE_URL || '').trim().replace(/\/$/, '');
  if (/^https?:\/\/[^/\s]+/i.test(rawEnv)) return rawEnv;
  if (astroSite) {
    const rawAstro = astroSite.toString().replace(/\/$/, '');
    if (/^https?:\/\/[^/\s]+/i.test(rawAstro)) return rawAstro;
  }
  return '';
}
