import { isSupabaseConfigured } from './supabase.js';

/**
 * Progressive enhancement for static public product pages:
 * Only dynamically imports Supabase fetch logic when credentials are configured,
 * keeping public static page JavaScript bundles near-zero otherwise.
 */
function formatINRClient(amount, locale = 'hi-IN') {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '';
  const hasDecimals = !Number.isInteger(num);
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  }).format(num);
}

export async function hydrateLiveProducts() {
  if (!isSupabaseConfigured || typeof document === 'undefined') return;
  const targets = document.querySelectorAll('[data-live-product]');
  if (targets.length === 0) return;

  const lang = document.documentElement.lang === 'en' ? 'en' : 'hi';
  const locale = lang === 'en' ? 'en-IN' : 'hi-IN';

  try {
    const { fetchPublishedProducts } = await import('./api.js');
    const { products, source } = await fetchPublishedProducts();
    if (source !== 'supabase' || !products.length) return;

    const bySlug = new Map(products.map((p) => [p.slug, p]));

    targets.forEach((el) => {
      const slug = el.getAttribute('data-live-product');
      const product = bySlug.get(slug);
      if (!product) return;

      el.querySelectorAll('[data-live-field="name"]').forEach((node) => {
        node.textContent = product.name[lang];
      });
      el.querySelectorAll('[data-live-field="grade"]').forEach((node) => {
        node.textContent = product.gradeLabel[lang];
      });
      el.querySelectorAll('[data-live-field="pricePerBrick"]').forEach((node) => {
        if (!product.priceOnRequest && product.pricePerBrick != null) {
          node.textContent = formatINRClient(product.pricePerBrick, locale);
        }
      });
      el.querySelectorAll('[data-live-field="pricePerThousand"]').forEach((node) => {
        if (!product.priceOnRequest && product.pricePerThousand != null) {
          node.textContent = formatINRClient(product.pricePerThousand, locale);
        }
      });
      el.querySelectorAll('[data-live-field="description"]').forEach((node) => {
        node.textContent = product.description[lang];
      });
    });
  } catch {
    // Gracefully retain build-time static product content.
  }
}
