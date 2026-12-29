import { getPricedProducts, getPublishedProducts } from '../data/products.js';

/**
 * Centralized business configuration for Hanuman Bhatta Company.
 *
 * SECURITY & ACCURACY:
 * - Never scatter pricing or contact numbers across components.
 * - Unverified contact details come from environment variables (`PUBLIC_*`) and remain
 *   null until confirmed by the business or loaded from Supabase `site_settings`.
 * - Never invent phone numbers, WhatsApp numbers, founding dates, or map coordinates.
 */

const envPhone = (import.meta.env.PUBLIC_PHONE_NUMBER || '').trim();
const envWhatsApp = (import.meta.env.PUBLIC_WHATSAPP_NUMBER || '').trim();
const envMapsUrl = (import.meta.env.PUBLIC_MAPS_URL || '').trim();

export const BUSINESS_INFO = {
  name: {
    en: 'Hanuman Bhatta Company',
    hi: 'हनुमान भट्ठा कंपनी',
  },
  category: {
    en: 'Red Clay Brick Manufacturer',
    hi: 'लाल मिट्टी ईंट निर्माता',
  },
  address: {
    street: 'Kahlpa-Bhanderi Road',
    village: 'Kahlpa',
    town: 'Gohana',
    state: 'Haryana',
    postalCode: '131301',
    country: 'India',
    countryCode: 'IN',
    lines: {
      en: [
        'Kahlpa-Bhanderi Road,',
        'Kahlpa, Gohana,',
        'Haryana – 131301, India.',
      ],
      hi: [
        'काल्हपा-भंडेरी रोड,',
        'काल्हपा, गोहाना,',
        'हरियाणा – 131301, भारत।',
      ],
    },
    formatted: {
      en: 'Kahlpa-Bhanderi Road, Kahlpa, Gohana, Haryana – 131301, India',
      hi: 'काल्हपा-भंडेरी रोड, काल्हपा, गोहाना, हरियाणा – 131301, भारत',
    },
    short: {
      en: 'Kahlpa, Gohana, Haryana',
      hi: 'काल्हपा, गोहाना, हरियाणा',
    },
    eyebrow: {
      en: 'KAHLPA · GOHANA · HARYANA',
      hi: 'काल्हपा · गोहाना · हरियाणा',
    },
  },
  // Verified business contact details (can be overridden via PUBLIC_* env vars or Supabase site_settings).
  contact: {
    phone: envPhone || '+919996669463',
    phoneDisplay: envPhone || '+91 99966 69463',
    whatsapp: envWhatsApp || '+918295669463',
    whatsappDisplay: envWhatsApp || '+91 82956 69463',
    email: null,
    hours: null,
    mapUrl: envMapsUrl || 'https://share.google/4VWF4Oa5K3K5JyU3b',
  },
  // Verified official profiles (also used for Schema.org `sameAs`).
  social: {
    googleProfile: 'https://share.google/4VWF4Oa5K3K5JyU3b',
    facebook: 'https://www.facebook.com/people/Hanuman-Bhatta-Company-Gohana/100092541192601/',
    youtube: 'https://www.youtube.com/@hanumanbhatta',
    instagram: 'https://www.instagram.com/hanuman_bhatta/',
  },
};

export const isPhoneConfigured = Boolean(BUSINESS_INFO.contact.phone);
export const isWhatsAppConfigured = Boolean(BUSINESS_INFO.contact.whatsapp);

/**
 * Strip non-digits for `wa.me` links while keeping country code digits intact.
 */
function sanitizeDigits(value) {
  return String(value || '').replace(/\D/g, '');
}

/**
 * Build a working WhatsApp enquiry URL.
 * When `PUBLIC_WHATSAPP_NUMBER` is not yet configured, uses `https://wa.me/?text=...`
 * so the link opens WhatsApp with the pre-filled message without risking calling a fake number.
 */
export function getWhatsAppUrl(message = '') {
  const digits = sanitizeDigits(BUSINESS_INFO.contact.whatsapp);
  const textParam = message ? `?text=${encodeURIComponent(message)}` : '';
  return digits ? `https://wa.me/${digits}${textParam}` : `https://wa.me/${textParam}`;
}

/**
 * Build a `tel:` link when verified phone is configured, otherwise link to `#contact`.
 */
export function getPhoneHref(fallbackAnchor = '#contact') {
  if (!BUSINESS_INFO.contact.phone) return fallbackAnchor;
  const cleaned = BUSINESS_INFO.contact.phone.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

/**
 * Return the verified Google Maps URL if configured, otherwise a text-search Maps link
 * using the confirmed street address (never invented coordinates).
 */
export function getDirectionsUrl() {
  if (BUSINESS_INFO.contact.mapUrl) return BUSINESS_INFO.contact.mapUrl;
  const query = `${BUSINESS_INFO.name.en}, ${BUSINESS_INFO.address.formatted.en}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/**
 * Initial verified product catalog & pricing re-exported from src/data/products.js.
 * FEATURED_PRODUCTS keeps homepage comparison focused on confirmed-price varieties.
 */
export const INITIAL_PRODUCTS = getPublishedProducts();
export const FEATURED_PRODUCTS = getPricedProducts();

/**
 * Homepage quality focus keys (copy lives in src/i18n).
 */
export const QUALITY_POINT_KEYS = [
  'soilSelection',
  'sweetWater',
  'moulding',
  'naturalDrying',
  'coalFiring',
  'directSupply',
];

/**
 * Homepage 7-step manufacturing timeline keys (copy lives in src/i18n).
 */
export const HOMEPAGE_PROCESS_STEPS = [
  'soilSelection',
  'soilWaterMixing',
  'brickMoulding',
  'naturalDrying',
  'kilnFiring',
  'brickStorage',
  'customerDelivery',
];

/**
 * Authentic photographs for manufacturing steps (keyed by step key or 0-based index).
 * Unsupplied steps remain null and show clearly labeled placeholders.
 */
export const PROCESS_STEP_IMAGES = {
  soilSelection: {
    src: '/images/process-soil-selection.jpg',
    width: 867,
    height: 1156,
    objectClass: 'object-[50%_42%]',
  },
  soilWaterMixing: {
    src: '/images/process-soil-water-mixing.jpg',
    width: 899,
    height: 1599,
    objectClass: 'object-[50%_40%]',
  },
  brickMoulding: {
    src: '/images/process-brick-moulding.jpg',
    width: 899,
    height: 1599,
    objectClass: 'object-[50%_55%]',
  },
  soilWaterMixing: {
    src: '/images/process-soil-water-mixing.jpg',
    width: 899,
    height: 1599,
    objectClass: 'object-[50%_40%]',
  },
  brickMoulding: {
    src: '/images/process-brick-moulding.jpg',
    width: 899,
    height: 1599,
    objectClass: 'object-[50%_55%]',
  },
  naturalDrying: {
    src: '/images/process-natural-drying.jpg',
    width: 867,
    height: 1156,
    objectClass: 'object-[50%_58%]',
  },
  kilnLoading: {
    src: '/images/process-kiln-loading.jpg',
    width: 867,
    height: 1156,
    objectClass: 'object-[50%_46%]',
  },
  kilnFiring: {
    src: '/images/process-kiln-firing.jpg',
    width: 867,
    height: 1156,
    objectClass: 'object-[50%_46%]',
  },
  brickStorage: {
    src: '/images/process-finished-storage.jpg',
    width: 1280,
    height: 960,
    objectClass: 'object-center',
  },
  customerDelivery: {
    src: '/images/process-customer-delivery.jpg',
    width: 899,
    height: 1599,
    objectClass: 'object-[50%_45%]',
  },
};

/**
 * Extended 9-step manufacturing keys retained from Milestone 1 for future dedicated page.
 */
export const MANUFACTURING_STEP_KEYS = [
  'soilSelection',
  'waterMixing',
  'mudPreparation',
  'brickForming',
  'naturalDrying',
  'kilnLoading',
  'coalFiring',
  'stocking',
  'trolleySupply',
];

/**
 * Primary navigation items pointing to dedicated localized routes.
 */
export const HEADER_NAV_ITEMS = [
  { key: 'home', path: '/' },
  { key: 'bricks', path: '/bricks/' },
  { key: 'manufacturing', path: '/manufacturing/' },
  { key: 'about', path: '/about/' },
  { key: 'contact', path: '/contact/' },
];

/**
 * Extended footer navigation items covering all public pages.
 */
export const FOOTER_NAV_ITEMS = [
  { key: 'home', path: '/' },
  { key: 'bricks', path: '/bricks/' },
  { key: 'price', path: '/brick-price/' },
  { key: 'manufacturing', path: '/manufacturing/' },
  { key: 'about', path: '/about/' },
  { key: 'areas', path: '/areas-we-serve/' },
  { key: 'guides', path: '/guides/' },
  { key: 'faq', path: '/faq/' },
  { key: 'contact', path: '/contact/' },
];

/**
 * Format INR currency values cleanly for Hindi and English locales.
 */
export function formatINR(amount, locale = 'hi-IN') {
  const hasDecimals = !Number.isInteger(amount);
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  }).format(amount);
}
