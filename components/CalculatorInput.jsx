import { useId } from 'react';

/** Shared wrapper: label, control, hint and error, wired together for screen readers. */
export function Field({ id, label, hint, error, optional, children, className = '' }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={`field${error ? ' field--error' : ''} ${className}`.trim()}>
      <label htmlFor={id} className="field__label">
        {label}
        {optional && <span className="field__optional"> (optional)</span>}
      </label>
      {children({ describedBy: [hintId, errorId].filter(Boolean).join(' ') || undefined, invalid: Boolean(error) })}
      {hint && <p id={hintId} className="field__hint">{hint}</p>}
      {error && <p id={errorId} className="field__error">{error}</p>}
    </div>
  );
}

/**
 * Text/number/date input with an accessible label.
 * Numbers use type="text" + inputMode="decimal": mobile keyboards show digits,
 * and we control validation and messages (type="number" hides invalid input).
 */
export default function CalculatorInput({
  id, label, value, onChange, error, hint, optional, type = 'text', inputMode, prefix, suffix, className, ...rest
}) {
  const autoId = useId();
  const inputId = id || autoId;
  const numeric = type === 'text' && inputMode !== 'text';
  return (
    <Field id={inputId} label={label} hint={hint} error={error} optional={optional} className={className}>
      {({ describedBy, invalid }) => (
        <div className={`input-group${prefix ? ' input-group--prefix' : ''}${suffix ? ' input-group--suffix' : ''}`}>
          {prefix && <span className="input-group__addon" aria-hidden="true">{prefix}</span>}
          <input
            id={inputId}
            className="input"
            type={type}
            inputMode={numeric ? inputMode || 'decimal' : undefined}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            aria-invalid={invalid ? 'true' : undefined}
            aria-describedby={describedBy}
            autoComplete="off"
            {...rest}
          />
          {suffix && <span className="input-group__addon" aria-hidden="true">{suffix}</span>}
        </div>
      )}
    </Field>
  );
}
