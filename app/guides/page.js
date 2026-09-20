import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { GUIDES } from '@/lib/guides';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Calculator Guides — Learn How Calculations Work',
  description: 'Practical guides explaining percentage, age, BMI, discount, loan, GPA, CGPA, profit margin, date difference and unit conversions.',
  path: '/guides',
  keywords: ['calculator guides', 'calculation guides', 'how to calculate', 'math calculator guides'],
});

export default function GuidesPage() {
  return (
    <div className="container page">
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Guides' }]} />
      <header className="page-header">
        <h1 className="page-title">Calculator Guides</h1>
        <p className="page-lead">Simple, practical explanations of common calculations, formulas and examples.</p>
      </header>
      <div className="grid grid--tools">
        {GUIDES.map((guide) => (
          <article key={guide.slug} className="card card--interactive tool-card">
            <div className="tool-card__body">
              <h2 className="tool-card__title"><Link href={`/guides/${guide.slug}`} className="stretched-link">{guide.title}</Link></h2>
              <p className="tool-card__text">{guide.description}</p>
              <p className="tool-card__meta">Guide · Related calculator</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
