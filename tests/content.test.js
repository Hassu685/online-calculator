import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CALCULATORS, getCalculator, getCategoriesWithCounts, getRelated, searchSummaries, getAllSummaries } from '../lib/registry.js';
import { CATEGORIES } from '../lib/categories.js';
import { stripMarkup } from '../lib/seo.js';

const EXPECTED_SLUGS = [
  'percentage-calculator', 'age-calculator', 'bmi-calculator', 'discount-calculator', 'loan-calculator',
  'gpa-calculator', 'cgpa-calculator', 'profit-margin-calculator', 'date-difference-calculator', 'unit-converter',
];

test('Phase 1 has exactly the ten specified calculators, at the specified URLs', () => {
  assert.deepEqual(CALCULATORS.map((c) => c.slug).sort(), [...EXPECTED_SLUGS].sort());
  for (const slug of EXPECTED_SLUGS) {
    assert.ok(existsSync(new URL(`../app/calculators/${slug}/page.js`, import.meta.url)), `missing page for ${slug}`);
    assert.match(slug, /^[a-z0-9-]+$/, 'slugs are clean lowercase');
  }
});

test('every calculator has complete, unique SEO and page content', () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const calc of CALCULATORS) {
    assert.ok(calc.seo.title.length <= 60, `${calc.slug} title too long (${calc.seo.title.length})`);
    assert.ok(calc.seo.description.length >= 100 && calc.seo.description.length <= 165, `${calc.slug} description length ${calc.seo.description.length}`);
    assert.ok(!titles.has(calc.seo.title), `duplicate title ${calc.seo.title}`);
    assert.ok(!descriptions.has(calc.seo.description), `duplicate description for ${calc.slug}`);
    titles.add(calc.seo.title);
    descriptions.add(calc.seo.description);

    const primary = calc.name.toLowerCase().replace(' calculator', '');
    assert.ok(calc.seo.title.toLowerCase().includes(primary), `${calc.slug} title should contain its primary keyword`);
    assert.ok(calc.seo.description.toLowerCase().includes(primary), `${calc.slug} description should contain its primary keyword`);

    assert.ok(calc.intro.length > 60, `${calc.slug} intro`);
    assert.ok(calc.formula.items.length >= 1, `${calc.slug} formula`);
    assert.ok(calc.howTo.steps.length >= 3, `${calc.slug} how-to steps`);
    assert.ok(calc.example.lines.length >= 2, `${calc.slug} example`);
    assert.ok(calc.faqs.length >= 3 && calc.faqs.length <= 5, `${calc.slug} needs 3-5 FAQs, has ${calc.faqs.length}`);
    assert.ok(getRelated(calc).length >= 1, `${calc.slug} needs related calculators`);
  }
});

test('related links and inline links only point to real pages', () => {
  const valid = new Set(['/', '/calculators', '/about', '/contact', '/disclaimer', ...EXPECTED_SLUGS.map((s) => `/calculators/${s}`)]);
  for (const calc of CALCULATORS) {
    for (const rel of calc.related) assert.ok(getCalculator(rel.slug), `${calc.slug} -> unknown related ${rel.slug}`);
    const allText = JSON.stringify(calc);
    for (const match of allText.matchAll(/\]\((\/[^)]*)\)/g)) {
      assert.ok(valid.has(match[1]), `${calc.slug} links to missing page ${match[1]}`);
    }
  }
});

test('required internal links from the spec exist', () => {
  const rel = (slug) => getCalculator(slug).related.map((r) => r.slug);
  assert.ok(['discount-calculator', 'profit-margin-calculator', 'gpa-calculator'].every((s) => rel('percentage-calculator').includes(s)));
  assert.ok(['discount-calculator', 'profit-margin-calculator'].every((s) => rel('loan-calculator').includes(s)));
  assert.ok(['cgpa-calculator', 'percentage-calculator'].every((s) => rel('gpa-calculator').includes(s)));
  assert.ok(rel('age-calculator').includes('date-difference-calculator'));
});

test('required disclaimers and explanations are present', () => {
  assert.match(getCalculator('bmi-calculator').notice.text, /does not provide a medical diagnosis or professional medical advice/);
  assert.match(getCalculator('cgpa-calculator').notice.text, /no single CGPA-to-percentage formula/);
  const pm = JSON.stringify(getCalculator('profit-margin-calculator'));
  assert.ok(/Profit margin vs markup/.test(pm));
  assert.ok(getCalculator('unit-converter').extraSections.length === 7, 'one section per unit category');
});

test('every category is defined and categories with tools are active', () => {
  assert.deepEqual(CATEGORIES.map((c) => c.slug), ['math', 'finance', 'health', 'students', 'date-time', 'business', 'converters']);
  const cats = getCategoriesWithCounts();
  for (const calc of CALCULATORS) assert.ok(cats.find((c) => c.slug === calc.category), `unknown category ${calc.category}`);
  for (const c of cats) assert.equal(c.active, c.count > 0);
});

test('directory search finds the right calculators', () => {
  const all = getAllSummaries();
  assert.deepEqual(searchSummaries(all, 'loan').map((c) => c.slug), ['loan-calculator']);
  assert.equal(searchSummaries(all, 'percentage')[0].slug, 'percentage-calculator');
  assert.equal(searchSummaries(all, 'AGE')[0].slug, 'age-calculator');
  assert.equal(searchSummaries(all, 'kg to pounds')[0].slug, 'unit-converter');
  assert.equal(searchSummaries(all, '').length, 10);
  assert.equal(searchSummaries(all, 'zzzz').length, 0);
  assert.equal(searchSummaries(all, '(*[').length, 0); // regex characters are safe
});

test('stripMarkup removes inline link and bold syntax for structured data', () => {
  assert.equal(stripMarkup('Use the [CGPA Calculator](/calculators/cgpa-calculator) for **semesters**.'), 'Use the CGPA Calculator for semesters.');
});
