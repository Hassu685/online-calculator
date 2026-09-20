import { Suspense } from 'react';
import CalculatorCard from '@/components/CalculatorCard';
import CategoryCard from '@/components/CategoryCard';
import CalculatorDirectory from '@/components/CalculatorDirectory';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { getAllSummaries, getCategoriesWithCounts } from '@/lib/registry';
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from '@/lib/seo';

const TITLE = 'Calculators — Browse Free Online Calculator Tools';
const DESCRIPTION =
  'Browse free online calculators for math, finance, health, students, dates, business and unit conversion. Search by name or filter by category.';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/calculators',
  keywords: ['calculators', 'online calculators', 'calculator tools', 'free calculators', 'online calculation tools'],
});

export default function CalculatorsPage() {
  const calculators = getAllSummaries();
  const categories = getCategoriesWithCounts();

  return (
    <div className="container page">
      <JsonLd
        data={[
          webPageJsonLd({ name: TITLE, description: DESCRIPTION, path: '/calculators' }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Calculators', path: '/calculators' },
          ]),
        ]}
      />
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Calculators' }]} />
      <header className="page-header">
        <h1 className="page-title">Calculators</h1>
        <p className="page-lead">
          Free online calculators and converters for math, finance, health, students, dates and business. Search by name or filter by category, then open a tool to get an answer with the working shown.
        </p>
      </header>

      <h2 className="sr-only">All calculators</h2>

      {/* The fallback is the full list, so the cards are in the HTML before JavaScript loads. */}
      <Suspense
        fallback={
          <div className="grid grid--tools">
            {calculators.map((calc) => (
              <CalculatorCard key={calc.slug} calculator={calc} />
            ))}
          </div>
        }
      >
        <CalculatorDirectory calculators={calculators} categories={categories} />
      </Suspense>

      <section className="directory-categories" aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="section__title">Calculators by category</h2>
        <p className="section__text">Math, finance, health, student, date and time, business calculators and unit converters.</p>
        <div className="grid grid--categories">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} useLabel />
          ))}
        </div>
      </section>
    </div>
  );
}
