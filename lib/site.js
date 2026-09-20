// Central site configuration. Change the name/tagline here (or via env vars).

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'Calcwise',
  tagline: 'Free online calculators and useful tools',
  description:
    'Free online calculators for percentages, loans, BMI, GPA, dates and unit conversions. Fast, clear results on any device, with no signup.',
  locale: 'en_US',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  lastUpdated: 'September 19, 2026', // shown on the legal pages
};

function normalise(url) {
  const trimmed = url.trim().replace(/\/+$/, '');
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/**
 * Production origin used for canonical URLs, Open Graph, sitemap and robots.
 * Reads NEXT_PUBLIC_SITE_URL. It is never hard-coded: local development falls
 * back to the dev server address, and a production build without the variable
 * fails loudly instead of publishing wrong canonical URLs.
 */
export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv && fromEnv.trim()) return normalise(fromEnv);
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return normalise(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (process.env.NODE_ENV !== 'production') return `http://localhost:${process.env.PORT || 3000}`;
  throw new Error(
    'NEXT_PUBLIC_SITE_URL is not set. Add your production domain (for example https://www.example.com) to your environment variables.',
  );
}

export function absoluteUrl(path = '/') {
  const base = getSiteUrl();
  return path === '/' ? base : `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/calculators', label: 'Calculators' },
  { href: '/about', label: 'About' },
  { href: '/guides', label: 'Guides' },
];

export const legalNav = [
  { href: '/contact', label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms' },
  { href: '/disclaimer', label: 'Disclaimer' },
];
