'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import CalculatorCard from './CalculatorCard';
import CalculatorSearch from './CalculatorSearch';
import EmptyState from './EmptyState';
import Button from './Button';
import { searchSummaries } from '@/lib/registry';

/**
 * Searchable, filterable calculator directory.
 * Reads ?q= and ?category= on load so homepage links and searches can deep-link.
 */
export default function CalculatorDirectory({ calculators, categories }) {
  const params = useSearchParams();
  const categoryParam = params.get('category');
  const queryParam = params.get('q');
  const validCategory = (slug) => (categories.some((c) => c.slug === slug && c.active) ? slug : 'all');
  const [query, setQuery] = useState(queryParam || '');
  const [category, setCategory] = useState(validCategory(categoryParam));

  // Follow the address bar when a link on this page (or the browser's back button) changes it.
  useEffect(() => {
    setCategory(validCategory(categoryParam));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryParam]);
  useEffect(() => {
    if (queryParam !== null) setQuery(queryParam);
  }, [queryParam]);

  const results = useMemo(() => {
    const byCategory = category === 'all' ? calculators : calculators.filter((c) => c.category === category);
    return searchSummaries(byCategory, query);
  }, [calculators, category, query]);

  function chooseCategory(slug) {
    setCategory(slug);
    // Keep the address bar in sync without a navigation.
    const url = new URL(window.location.href);
    if (slug === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', slug);
    window.history.replaceState(null, '', url);
  }

  function clearFilters() {
    setQuery('');
    chooseCategory('all');
  }

  const activeCategories = categories.filter((c) => c.active);
  const countText = `${results.length} ${results.length === 1 ? 'calculator' : 'calculators'}`;

  return (
    <div className="directory">
      <div className="directory__controls">
        <CalculatorSearch id="directory-search" value={query} onChange={setQuery} />
        <div role="group" aria-label="Filter by category" className="chips">
          <button
            type="button"
            className="chip"
            aria-pressed={category === 'all'}
            onClick={() => chooseCategory('all')}
          >
            All
          </button>
          {activeCategories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className="chip"
              aria-pressed={category === c.slug}
              onClick={() => chooseCategory(c.slug)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="directory__count" role="status" aria-live="polite">{countText}</p>

      {results.length > 0 ? (
        <div className="grid grid--tools">
          {results.map((item) => (
            <CalculatorCard key={item.slug} calculator={item} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No calculators found"
          message="Try a different word, such as “loan”, “percentage” or “date”, or clear the filters."
        >
          <Button variant="secondary" onClick={clearFilters}>Clear search and filters</Button>
        </EmptyState>
      )}
    </div>
  );
}
