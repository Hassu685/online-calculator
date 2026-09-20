// Calculator registry: the single source of truth for calculator metadata
// and page content in Phase 1. To add a calculator later:
//   1. add lib/calculators/<name>.js (pure logic) and lib/content/<slug>.js (copy),
//   2. import the content here and add it to CALCULATORS,
//   3. add components/calculators/<Name>Calculator.jsx and app/calculators/<slug>/page.js.
// The sitemap, directory, search and related links pick it up automatically.

import { CATEGORIES, getCategory } from './categories.js';
import percentage from './content/percentage-calculator.js';
import age from './content/age-calculator.js';
import bmi from './content/bmi-calculator.js';
import discount from './content/discount-calculator.js';
import loan from './content/loan-calculator.js';
import gpa from './content/gpa-calculator.js';
import cgpa from './content/cgpa-calculator.js';
import profitMargin from './content/profit-margin-calculator.js';
import dateDifference from './content/date-difference-calculator.js';
import unitConverter from './content/unit-converter.js';

export const CALCULATORS = [
  percentage,
  age,
  bmi,
  discount,
  loan,
  gpa,
  cgpa,
  profitMargin,
  dateDifference,
  unitConverter,
];

export function getCalculator(slug) {
  return CALCULATORS.find((c) => c.slug === slug) || null;
}

export function calculatorPath(slug) {
  return `/calculators/${slug}`;
}

/** Small serialisable summary used by cards, search and the directory. */
export function toSummary(calc) {
  const category = getCategory(calc.category);
  return {
    slug: calc.slug,
    name: calc.name,
    description: calc.shortDescription,
    category: calc.category,
    categoryName: category ? category.name : '',
    icon: calc.icon,
    keywords: calc.seo.keywords,
  };
}

export function getAllSummaries() {
  return CALCULATORS.map(toSummary);
}

export function getRelated(calc) {
  return (calc.related || [])
    .map((item) => {
      const target = getCalculator(item.slug);
      return target ? { ...toSummary(target), blurb: item.blurb } : null;
    })
    .filter(Boolean);
}

/** Categories with their calculator counts. A category is "active" when it has at least one calculator. */
export function getCategoriesWithCounts() {
  return CATEGORIES.map((category) => {
    const count = CALCULATORS.filter((c) => c.category === category.slug).length;
    return { ...category, count, active: count > 0 };
  });
}

/**
 * Case-insensitive search over name, keywords, description and category.
 * Every word typed must match somewhere. Name matches rank first, then
 * keyword matches, then description/category matches.
 */
export function searchSummaries(summaries, query) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return summaries;

  // Match at the start of a word, so "age" finds "Age Calculator" but not "percentAGE".
  const startsWord = (text, term) => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z0-9])${escaped}`).test(text);
  };

  const scored = [];
  summaries.forEach((item, index) => {
    const name = item.name.toLowerCase();
    const keywords = item.keywords.join(' ').toLowerCase();
    const other = `${item.description} ${item.categoryName}`.toLowerCase();
    let score = 0;
    for (const term of terms) {
      if (startsWord(name, term)) score += 3;
      else if (startsWord(keywords, term)) score += 2;
      else if (startsWord(other, term)) score += 1;
      else return; // every word must match something
    }
    scored.push({ item, score, index });
  });
  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored.map((entry) => entry.item);
}
