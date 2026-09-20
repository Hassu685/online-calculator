'use client';

import { useState } from 'react';
import Link from 'next/link';
import { percentOf } from '@/lib/calculators/percentage';
import { parseNumber } from '@/lib/calculators/shared';
import { formatNumber } from '@/lib/format';

/** Small live demo for the hero: updates as you type, using the same engine as the full calculator. */
export default function QuickPercent() {
  const [percent, setPercent] = useState('15');
  const [value, setValue] = useState('240');

  const p = parseNumber(percent);
  const v = parseNumber(value);
  const valid = Number.isFinite(p) && Number.isFinite(v) && Math.abs(p) <= 1e15 && Math.abs(v) <= 1e15;
  const answer = valid ? formatNumber(percentOf(p, v), { maxDecimals: 6 }) : '—';

  return (
    <div className="card quick-calc">
      <h2 className="quick-calc__title">Try it: what is X% of Y?</h2>
      <div className="quick-calc__row">
        <div className="field">
          <label htmlFor="quick-percent" className="field__label">Percentage</label>
          <div className="input-group input-group--suffix">
            <input id="quick-percent" className="input" inputMode="decimal" value={percent} onChange={(e) => setPercent(e.target.value)} autoComplete="off" />
            <span className="input-group__addon" aria-hidden="true">%</span>
          </div>
        </div>
        <div className="field">
          <label htmlFor="quick-value" className="field__label">Number</label>
          <input id="quick-value" className="input" inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" />
        </div>
      </div>
      <p className="quick-calc__result" aria-live="polite">
        <span className="quick-calc__label">Answer</span>
        <span className="quick-calc__number">{answer}</span>
      </p>
      <p className="quick-calc__hint">
        {valid ? 'Enter any two numbers.' : 'Enter valid numbers to see the answer.'}{' '}
        <Link href="/calculators/percentage-calculator">Open the full percentage calculator</Link>
      </p>
    </div>
  );
}
