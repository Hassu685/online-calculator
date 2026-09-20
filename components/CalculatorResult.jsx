'use client';

import { useEffect, useId, useRef } from 'react';
import { AnimatePresence, m } from 'framer-motion';

/**
 * Result card. The body is a polite live region, so screen readers announce a
 * new result when it appears. `runId` changes on every successful calculation
 * and replays the reveal animation.
 */
export default function CalculatorResult({ title = 'Result', hasResult, runId = 0, stale = false, emptyText, children }) {
  const titleId = useId();
  const cardRef = useRef(null);

  // On small screens the result can sit below the fold. After a successful
  // calculation, bring it into view (only if it is off-screen).
  useEffect(() => {
    if (runId === 0 || !cardRef.current) return;
    const { top } = cardRef.current.getBoundingClientRect();
    if (top > window.innerHeight - 140) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      cardRef.current.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }, [runId]);

  return (
    <section ref={cardRef} className="card result-card" aria-labelledby={titleId}>
      <h2 id={titleId} className="card__title">{title}</h2>
      <div className="result-card__body" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
          {hasResult ? (
            <m.div
              key={`result-${runId}`}
              className={`result${stale ? ' result--stale' : ''}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {stale && <p className="result__stale">Inputs changed. Select Calculate to update this result.</p>}
              {children}
            </m.div>
          ) : (
            <m.p
              key="empty"
              className="result-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {emptyText || 'Enter your values and select Calculate to see the result here.'}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/** The headline number. */
export function ResultValue({ label, value, sub, tone }) {
  return (
    <div className={`result-value${tone ? ` result-value--${tone}` : ''}`}>
      <p className="result-value__label">{label}</p>
      <p className="result-value__number">{value}</p>
      {sub && <p className="result-value__sub">{sub}</p>}
    </div>
  );
}

/** Label/value rows: rows = [{ label, value, strong? }] */
export function ResultRows({ rows }) {
  return (
    <dl className="result-rows">
      {rows.filter(Boolean).map((row) => (
        <div key={row.label} className={`result-rows__row${row.strong ? ' result-rows__row--strong' : ''}`}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ResultSteps({ title = 'Working', steps }) {
  if (!steps || steps.length === 0) return null;
  return (
    <div className="result-steps">
      <h3 className="result-steps__title">{title}</h3>
      <ul>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
    </div>
  );
}

export function ResultNotes({ notes, tone = 'info' }) {
  if (!notes || notes.length === 0) return null;
  return (
    <div className={`result-notes result-notes--${tone}`}>
      {notes.map((note) => (
        <p key={note}>{note}</p>
      ))}
    </div>
  );
}
