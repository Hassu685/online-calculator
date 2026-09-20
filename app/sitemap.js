import { CALCULATORS } from '@/lib/registry';
import { absoluteUrl } from '@/lib/site';
import { GUIDES } from '@/lib/guides';

export default function sitemap() {
  const staticPages = [
    { path: '/', priority: 1 },
    { path: '/calculators', priority: 0.9 },
    { path: '/about', priority: 0.4 },
    { path: '/contact', priority: 0.3 },
    { path: '/privacy-policy', priority: 0.2 },
    { path: '/terms', priority: 0.2 },
    { path: '/disclaimer', priority: 0.2 },
  ];
  const tools = CALCULATORS.map((calc) => ({ path: `/calculators/${calc.slug}`, priority: 0.8 }));
  const guides = GUIDES.map((guide) => ({ path: `/guides/${guide.slug}`, priority: 0.7 }));
  staticPages.splice(2, 0, { path: '/guides', priority: 0.85 });
  return [...staticPages.slice(0, 2), ...tools, ...staticPages.slice(2), ...guides].map((page) => ({
    url: absoluteUrl(page.path),
    priority: page.priority,
  }));
}
