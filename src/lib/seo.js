import { BUSINESS_INFO } from './business.js';
import { getLocalizedPath, getSiteOrigin } from '../i18n/utils.js';

/**
 * Build verified Schema.org LocalBusiness JSON-LD.
 * Includes ONLY confirmed business details — zero fake ratings, reviews,
 * opening hours, founding dates, coordinates, certifications, or phone numbers.
 */
export function buildLocalBusinessSchema({ lang = 'hi', description, astroSite }) {
  const siteOrigin = getSiteOrigin(astroSite);
  const homeUrl = siteOrigin ? `${siteOrigin}${getLocalizedPath('/', lang)}` : undefined;

  const sameAs = Object.values(BUSINESS_INFO.social || {}).filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS_INFO.name.en,
    alternateName: BUSINESS_INFO.name.hi,
    description,
    ...(homeUrl ? { url: homeUrl } : {}),
    ...(BUSINESS_INFO.contact.phone ? { telephone: BUSINESS_INFO.contact.phone } : {}),
    ...(BUSINESS_INFO.contact.mapUrl ? { hasMap: BUSINESS_INFO.contact.mapUrl } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${BUSINESS_INFO.address.street}, ${BUSINESS_INFO.address.village}`,
      addressLocality: BUSINESS_INFO.address.town,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: BUSINESS_INFO.address.countryCode,
    },
    areaServed: [
      { '@type': 'City', name: 'Gohana' },
      { '@type': 'AdministrativeArea', name: 'Sonipat' },
      { '@type': 'AdministrativeArea', name: 'Rohtak' },
      { '@type': 'AdministrativeArea', name: 'Panipat' },
      { '@type': 'AdministrativeArea', name: 'Jind' },
      { '@type': 'City', name: 'Safidon' },
      { '@type': 'City', name: 'Julana' },
    ],
    knowsAbout:
      lang === 'hi'
        ? ['लाल मिट्टी ईंट निर्माण', 'अव्वल ईंट', 'लाल पेटी ईंट', 'लाल मिट्टी की छत वाली टाइलें', 'खपरैल', 'गोहाना ईंट भट्ठा']
        : ['Red clay brick manufacturing', 'Awwal bricks', 'Lal Peti bricks', 'Red clay roofing tiles', 'Khaprail', 'Brick kiln Gohana'],
  };
}

/**
 * Build verified Schema.org WebSite JSON-LD.
 */
export function buildWebSiteSchema({ lang = 'hi', name, alternateName, astroSite }) {
  const siteOrigin = getSiteOrigin(astroSite);
  if (!siteOrigin) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    alternateName,
    url: `${siteOrigin}${getLocalizedPath('/', lang)}`,
    inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
  };
}

/**
 * Build verified Schema.org WebPage JSON-LD.
 */
export function buildWebPageSchema({ lang = 'hi', title, description, canonicalPath, astroSite }) {
  const siteOrigin = getSiteOrigin(astroSite);
  const pageUrl = siteOrigin && canonicalPath ? `${siteOrigin}${canonicalPath}` : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
    ...(pageUrl ? { url: pageUrl } : {}),
  };
}

/**
 * Build accurate Schema.org Product JSON-LD using ONLY verified product data.
 * Intentionally omits aggregateRating, review, and stock availability claims.
 */
export function buildProductSchema(product, lang, astroSite) {
  const siteOrigin = getSiteOrigin(astroSite);
  const pageUrl = siteOrigin ? `${siteOrigin}${getLocalizedPath(product.route, lang)}` : undefined;
  const imageUrl =
    product.image && (product.image.startsWith('http') || siteOrigin)
      ? product.image.startsWith('http')
        ? product.image
        : `${siteOrigin}${product.image}`
      : undefined;

  const hasConfirmedPrice =
    !product.priceOnRequest &&
    typeof product.pricePerBrick === 'number' &&
    Number.isFinite(product.pricePerBrick) &&
    product.pricePerBrick > 0;

  const isRoofing = product.category === 'roofing';
  const categoryName = isRoofing
    ? lang === 'hi'
      ? 'छत निर्माण सामग्री'
      : 'Roofing Materials'
    : product.category === 'other'
      ? lang === 'hi'
        ? 'अन्य मिट्टी निर्माण सामग्री'
        : 'Clay Construction Materials'
      : lang === 'hi'
        ? 'लाल मिट्टी की ईंट'
        : 'Red Clay Bricks';
  const unitText = isRoofing ? 'tile' : 'brick';

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name[lang],
    ...(Array.isArray(product.altNames) && product.altNames.length ? { alternateName: product.altNames } : {}),
    description: product.description[lang],
    category: categoryName,
    ...(product.material?.[lang] ? { material: product.material[lang] } : {}),
    ...(product.colour?.[lang] ? { color: product.colour[lang] } : {}),
    ...(imageUrl ? { image: imageUrl } : {}),
    brand: {
      '@type': 'Brand',
      name: BUSINESS_INFO.name.en,
    },
    ...(hasConfirmedPrice
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: product.currency,
            price: product.pricePerBrick,
            ...(pageUrl ? { url: pageUrl } : {}),
            priceSpecification: [
              {
                '@type': 'UnitPriceSpecification',
                price: product.pricePerBrick,
                priceCurrency: product.currency,
                unitText,
              },
              ...(!isRoofing && product.pricePerThousand
                ? [
                    {
                      '@type': 'UnitPriceSpecification',
                      price: product.pricePerThousand,
                      priceCurrency: product.currency,
                      referenceQuantity: {
                        '@type': 'QuantitativeValue',
                        value: 1000,
                        unitText: 'brick',
                      },
                    },
                  ]
                : []),
            ],
          },
        }
      : {}),
  };
}

/**
 * Build Schema.org FAQPage JSON-LD from verified question/answer pairs.
 */
export function buildFaqSchema(items = []) {
  if (!Array.isArray(items) || !items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * Build accurate Schema.org Article JSON-LD for helpful local guides / blog posts.
 */
export function buildArticleSchema({ article, lang = 'hi', astroSite }) {
  const siteOrigin = getSiteOrigin(astroSite);
  const pageUrl = siteOrigin ? `${siteOrigin}${getLocalizedPath(article.route, lang)}` : undefined;
  const imageUrl =
    article.image && (article.image.startsWith('http') || siteOrigin)
      ? article.image.startsWith('http')
        ? article.image
        : `${siteOrigin}${article.image}`
      : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title[lang],
    description: article.excerpt[lang],
    inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
    ...(pageUrl ? { mainEntityOfPage: pageUrl, url: pageUrl } : {}),
    ...(imageUrl ? { image: imageUrl } : {}),
    author: {
      '@type': 'Organization',
      name: BUSINESS_INFO.name.en,
    },
    publisher: {
      '@type': 'Organization',
      name: BUSINESS_INFO.name.en,
    },
  };
}

/**
 * Build Schema.org BreadcrumbList JSON-LD.
 * Emits item URLs only when a real production origin (`PUBLIC_SITE_URL`) is configured.
 */
export function buildBreadcrumbSchema(items, astroSite) {
  const siteOrigin = getSiteOrigin(astroSite);
  if (!siteOrigin) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteOrigin}${item.path}`,
    })),
  };
}
