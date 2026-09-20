// SEO helpers: metadata builders and JSON-LD structured data.
import { absoluteUrl, siteConfig } from './site.js';
import { getCalculator } from './registry.js';

/** Strip the tiny inline markup ([text](url), **bold**) from a string for plain-text use. */
export function stripMarkup(text) {
  return String(text)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1');
}

export function buildMetadata({ title, description, path = '/', keywords, absoluteTitle = true, noIndex = false, type = 'website' }) {
  const url = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [{ url: absoluteUrl('/opengraph-image'), width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [absoluteUrl('/opengraph-image')] },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function buildCalculatorMetadata(slug) {
  const calc = getCalculator(slug);
  if (!calc) return {};
  return buildMetadata({
    title: calc.seo.title,
    description: calc.seo.description,
    path: `/calculators/${calc.slug}`,
    keywords: calc.seo.keywords,
  });
}

// ---------------------------------------------------------------- JSON-LD

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: absoluteUrl('/'),
    description: siteConfig.description,
    inLanguage: 'en',
  };
}

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageJsonLd({ name, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: siteConfig.name, url: absoluteUrl('/') },
  };
}

export function faqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: stripMarkup(item.q),
      acceptedAnswer: { '@type': 'Answer', text: stripMarkup(item.a) },
    })),
  };
}
