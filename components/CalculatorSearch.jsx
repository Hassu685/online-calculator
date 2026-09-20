'use client';

import { Search } from 'lucide-react';

/** Controlled search box with an accessible (visually hidden) label. */
export default function CalculatorSearch({ id, value, onChange, label = 'Search calculators', placeholder = 'Search calculators, e.g. loan or BMI', ...props }) {
  return (
    <div className="search">
      <label htmlFor={id} className="sr-only">{label}</label>
      <Search size={18} className="search__icon" aria-hidden="true" />
      <input
        id={id}
        type="search"
        className="search__input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck="false"
        enterKeyHint="search"
        {...props}
      />
    </div>
  );
}
