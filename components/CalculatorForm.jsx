'use client';

import { RotateCcw } from 'lucide-react';
import Button from './Button';
import CalculatorResult from './CalculatorResult';

/**
 * Standard calculator body: a form card and a result card side by side on
 * large screens, stacked on small ones. Each calculator supplies its fields
 * (children) and a `renderResult(result)` function.
 */
export default function CalculatorForm({
  form,
  title = 'Enter your values',
  resultTitle = 'Result',
  emptyText,
  submitLabel = 'Calculate',
  renderResult,
  children,
  footer,
  layout = 'split',
}) {
  const { formRef, submit, reset, errors, result, stale, runId } = form;
  return (
    <div className={`calc-grid calc-grid--${layout}`}>
      <section className="card calc-card" aria-label={title}>
        <h2 className="card__title">{title}</h2>
        <form ref={formRef} onSubmit={submit} noValidate className="form">
          {children}
          {errors.form && (
            <p className="form__error" role="alert">{errors.form}</p>
          )}
          <div className="form__actions">
            <Button type="submit">{submitLabel}</Button>
            <Button variant="secondary" onClick={reset}>
              <RotateCcw size={16} aria-hidden="true" /> Reset
            </Button>
          </div>
        </form>
        {footer}
      </section>

      <CalculatorResult title={resultTitle} hasResult={Boolean(result)} runId={runId} stale={stale} emptyText={emptyText}>
        {result && renderResult(result)}
      </CalculatorResult>
    </div>
  );
}
