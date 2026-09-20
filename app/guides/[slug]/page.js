import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import Button from '@/components/Button';
import RichText from '@/components/RichText';
import JsonLd from '@/components/JsonLd';
import { GUIDES, getGuide } from '@/lib/guides';
import { buildMetadata, breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return buildMetadata({ title: guide.title, description: guide.description, path: `/guides/${guide.slug}`, keywords: guide.keywords, type: 'article' });
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const calculatorPath = `/calculators/${guide.calculator}`;
  return (
    <div className="container container--narrow page">
      <JsonLd data={[webPageJsonLd({ name: guide.title, description: guide.description, path: `/guides/${guide.slug}` }), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }, { name: guide.title, path: `/guides/${guide.slug}` }])]} />
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Guides', href: '/guides' }, { name: guide.title }]} />
      <header className="page-header">
        <p className="eyebrow">Calculator Guide</p>
        <h1 className="page-title">{guide.title}</h1>
        <p className="page-lead">{guide.description}</p>
      </header>
      <div className="prose">
        {guide.sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p><RichText text={text} /></p></section>)}
        <div className="guide-cta"><h2>Try the calculator</h2><p>Put the formula into practice with the free calculator.</p><Button href={calculatorPath}>Open Calculator</Button></div>
      </div>
      <p className="guide-back"><Link href="/guides">← Back to all guides</Link></p>
    </div>
  );
}
