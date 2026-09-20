import Link from 'next/link';
import { Info } from 'lucide-react';
import Breadcrumbs from './Breadcrumbs';
import FAQ from './FAQ';
import JsonLd from './JsonLd';
import RichText from './RichText';
import Icon from './Icon';
import { getRelated } from '@/lib/registry';
import { breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from '@/lib/seo';

/**
 * Reusable page template for every calculator:
 * breadcrumb, H1, short intro, calculator (children), notice, formula,
 * how it works, example, extra sections, FAQ and related calculators.
 * The calculator sits directly under the intro so the tool is never buried.
 */
export default function CalculatorLayout({ calc, children }) {
  const path = `/calculators/${calc.slug}`;
  const related = getRelated(calc);
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Calculators', href: '/calculators' },
    { name: calc.name },
  ];

  return (
    <article className="container container--calc page">
      <JsonLd
        data={[
          webPageJsonLd({ name: calc.seo.title, description: calc.seo.description, path }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Calculators', path: '/calculators' },
            { name: calc.name, path },
          ]),
          faqJsonLd(calc.faqs),
        ]}
      />

      <Breadcrumbs items={crumbs} />

      <header className="page-header">
        <h1 className="page-title">{calc.name}</h1>
        <p className="page-lead"><RichText text={calc.intro} /></p>
      </header>

      {children}

      {calc.notice && (
        <aside className="notice" aria-label={calc.notice.title}>
          <Info size={18} aria-hidden="true" />
          <p>
            <strong>{calc.notice.title}.</strong> {calc.notice.text}
          </p>
        </aside>
      )}

      <div className="prose-sections">
        <section className="prose-section" aria-labelledby="formula-heading">
          <h2 id="formula-heading">Formula</h2>
          <dl className="formula-list">
            {calc.formula.items.map((item) => (
              <div key={item.label} className="formula-list__item">
                <dt>{item.label}</dt>
                <dd><code>{item.expression}</code></dd>
              </div>
            ))}
          </dl>
          {calc.formula.note && <p className="prose-note"><RichText text={calc.formula.note} /></p>}
        </section>

        <section className="prose-section" aria-labelledby="how-heading">
          <h2 id="how-heading">How it works</h2>
          <ol className="steps">
            {calc.howTo.steps.map((step) => (
              <li key={step}><RichText text={step} /></li>
            ))}
          </ol>
          {calc.howTo.outro && <p><RichText text={calc.howTo.outro} /></p>}
        </section>

        <section className="prose-section" aria-labelledby="example-heading">
          <h2 id="example-heading">Example</h2>
          <div className="example">
            <h3 className="example__title">{calc.example.title}</h3>
            <ul>
              {calc.example.lines.map((line) => (
                <li key={line}><RichText text={line} /></li>
              ))}
            </ul>
          </div>
        </section>

        {(calc.extraSections || []).map((section) => (
          <section key={section.id} id={section.id} className="prose-section" aria-labelledby={`${section.id}-heading`}>
            <h2 id={`${section.id}-heading`}>{section.heading}</h2>
            {(section.paragraphs || []).map((paragraph) => (
              <p key={paragraph}><RichText text={paragraph} /></p>
            ))}
            {section.table && (
              <div className="table-wrap" tabIndex={0} role="region" aria-label={section.table.caption}>
                <table className="table">
                  <caption className="sr-only">{section.table.caption}</caption>
                  <thead>
                    <tr>
                      {section.table.headers.map((header, i) => (
                        <th key={`${header}-${i}`} scope="col">{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row.join('|')}>
                        {row.map((cell, i) =>
                          i === 0 ? <th key={`${cell}-${i}`} scope="row">{cell}</th> : <td key={`${cell}-${i}`}>{cell}</td>,
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        <section className="prose-section" aria-labelledby="faq-heading">
          <h2 id="faq-heading">Frequently asked questions</h2>
          <FAQ items={calc.faqs} />
        </section>

        {related.length > 0 && (
          <section className="prose-section" aria-labelledby="related-heading">
            <h2 id="related-heading">Related calculators</h2>
            <ul className="related-list">
              {related.map((item) => (
                <li key={item.slug} className="related-list__item">
                  <span className="related-list__icon"><Icon name={item.icon} size={20} /></span>
                  <div>
                    <Link href={`/calculators/${item.slug}`} className="related-list__link">{item.name}</Link>
                    <p>{item.blurb}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
