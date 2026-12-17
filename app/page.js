import { BookOpen, Eye, Gift, Smartphone, UserX, Zap } from 'lucide-react';
import Button from '@/components/Button';
import CalculatorCard from '@/components/CalculatorCard';
import CategoryCard from '@/components/CategoryCard';
import FAQ from '@/components/FAQ';
import HeroSearch from '@/components/HeroSearch';
import JsonLd from '@/components/JsonLd';
import QuickPercent from '@/components/QuickPercent';
import { getAllSummaries, getCategoriesWithCounts } from '@/lib/registry';
import { GUIDES } from '@/lib/guides';
import { buildMetadata, faqJsonLd, websiteJsonLd } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Free Online Calculators for Math, Finance & More | CalcWisePro',
  description:
    'Use free online calculators for percentages, loans, BMI, GPA, dates and unit conversions. Fast, easy-to-read results that work on any device, with no signup.',
  path: '/',
  keywords: [
    'free online calculators',
    'online calculators',
    'free calculator tools',
    'math calculators',
    'financial calculators',
    'everyday calculators',
    'online calculation tools'
  ],
});

const BENEFITS = [
  { icon: Gift, title: 'Free to use', text: 'Every calculator is free, with no limits on how often you use it.' },
  { icon: Zap, title: 'Fast calculations', text: 'Results appear straight away. Nothing is sent to a server to be worked out.' },
  { icon: BookOpen, title: 'Easy to understand', text: 'Each tool shows its formula, the steps and a worked example.' },
  { icon: Smartphone, title: 'Mobile friendly', text: 'Forms and results are built to be comfortable on a phone as well as a desktop.' },
  { icon: UserX, title: 'No unnecessary signup', text: 'There are no accounts to create. Open a calculator and use it.' },
  { icon: Eye, title: 'Clear results', text: 'Plain-language results, friendly error messages and no confusing symbols.' },
];

const FAQS = [
  {
    q: 'Are these online calculators really free?',
    a: 'Yes. All the calculators and converters are free to use, and you do not need an account.',
  },
  {
    q: 'Are the results accurate?',
    a: 'The calculators use standard formulas, show the working, and are tested with normal, decimal, zero and invalid values. Results are estimates for general use, so check anything important against an official or professional source.',
  },
  {
    q: 'Is the information I enter stored or sent anywhere?',
    a: 'No. The calculations run in your browser, so the numbers you type are not sent to our server or saved.',
  },
  {
    q: 'Can I use the calculators on my phone?',
    a: 'Yes. Every calculator is designed to work on phones, tablets and computers, with number keyboards on mobile.',
  },
  {
    q: 'Do the health and finance calculators give professional advice?',
    a: 'No. They are for information only. For medical, legal or financial decisions, speak to a qualified professional. See the [disclaimer](/disclaimer) for details.',
  },
  {
    q: 'Which calculators are available?',
    a: 'You can calculate percentages, age, BMI, discounts, loan payments, GPA, CGPA, profit margin and the difference between dates, and convert units. Browse them on the [calculators page](/calculators).',
  },
];

export default function HomePage() {
  const calculators = getAllSummaries();
  const categories = getCategoriesWithCounts();

  return (
    <>
      <JsonLd data={[websiteJsonLd(), faqJsonLd(FAQS)]} />

      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <h1 id="hero-title" className="hero__title">Free Online Calculators &amp; Useful Tools</h1>
            <p className="hero__text">
              Calculate common math, finance, health, student and everyday values quickly. Clear results, worked steps, and no signup.
            </p>
            <HeroSearch calculators={calculators} />
            <div className="hero__actions">
              <Button href="/calculators" size="lg">Explore Calculators</Button>
              <Button href="#popular-calculators" variant="secondary" size="lg">Browse All Tools</Button>
            </div>
          </div>
          <div className="hero__aside">
            <QuickPercent />
          </div>
        </div>
      </section>

      <section className="section" id="popular-calculators" aria-labelledby="popular-title">
        <div className="container">
          <div className="section__head">
            <h2 id="popular-title" className="section__title">Popular calculators</h2>
            <p className="section__text">Ten calculators for the numbers people work out most often.</p>
          </div>
          <div className="grid grid--tools">
            {calculators.map((calc) => (
              <CalculatorCard key={calc.slug} calculator={calc} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" id="categories" aria-labelledby="categories-title">
        <div className="container">
          <div className="section__head">
            <h2 id="categories-title" className="section__title">Browse by category</h2>
            <p className="section__text">Find math, finance, health, student, date, business and converter tools.</p>
          </div>
          <div className="grid grid--categories">
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <div className="section__head">
            <h2 id="why-title" className="section__title">Why use these tools</h2>
          </div>
          <ul className="grid grid--benefits">
            {BENEFITS.map(({ icon: BenefitIcon, title, text }) => (
              <li key={title} className="benefit">
                <span className="benefit__icon"><BenefitIcon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
                <div>
                  <h3 className="benefit__title">{title}</h3>
                  <p className="benefit__text">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="guides-title">
        <div className="container">
          <div className="section__head">
            <h2 id="guides-title" className="section__title">Latest guides</h2>
            <p className="section__text">Practical explanations, formulas and examples for everyday calculations.</p>
          </div>
          <div className="grid grid--tools">
            {GUIDES.slice(0, 6).map((guide) => (
              <article key={guide.slug} className="card card--interactive tool-card">
                <div className="tool-card__icon"><BookOpen size={22} strokeWidth={1.75} aria-hidden="true" /></div>
                <div className="tool-card__body">
                  <h3 className="tool-card__title">
                    <a href={`/guides/${guide.slug}`} className="stretched-link">{guide.title}</a>
                  </h3>
                  <p className="tool-card__text">{guide.description}</p>
                  <p className="tool-card__meta">Practical guide</p>
                </div>
              </article>
            ))}
          </div>
          <div className="section__actions"><Button href="/guides" variant="secondary">View all guides</Button></div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <div className="section__head">
            <h2 id="faq-title" className="section__title">Frequently asked questions</h2>
          </div>
          <FAQ items={FAQS} />
        </div>
      </section>
    </>
  );
}
