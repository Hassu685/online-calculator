'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import CalculatorSearch from './CalculatorSearch';
import Icon from './Icon';
import { searchSummaries } from '@/lib/registry';

/** Homepage search: shows matching calculators as you type. Enter opens the best match. */
export default function HeroSearch({ calculators }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchSummaries(calculators, query).slice(0, 5), [calculators, query]);
  const hasQuery = query.trim().length > 0;

  function onSubmit(event) {
    event.preventDefault();
    if (!hasQuery) return;
    if (results.length > 0) router.push(`/calculators/${results[0].slug}`);
    else router.push(`/calculators?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <form className="hero-search" role="search" onSubmit={onSubmit}>
      <CalculatorSearch id="hero-search" value={query} onChange={setQuery} />
      <div className="hero-search__results" aria-live="polite">
        {hasQuery && results.length === 0 && (
          <p className="hero-search__empty">No calculator matches “{query.trim()}”. <Link href="/calculators">Browse all calculators</Link></p>
        )}
        {hasQuery && results.length > 0 && (
          <ul className="hero-search__list">
            {results.map((item) => (
              <li key={item.slug}>
                <Link href={`/calculators/${item.slug}`} className="hero-search__item">
                  <Icon name={item.icon} size={18} />
                  <span>{item.name}</span>
                  <span className="hero-search__cat">{item.categoryName}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </form>
  );
}
