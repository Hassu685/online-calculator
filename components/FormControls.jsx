import { useId } from 'react';
import { Field } from './CalculatorInput';

/** Native <select> with the same label/error wiring as CalculatorInput. */
export function SelectField({ id, label, value, onChange, options, error, hint, optional, className, ...rest }) {
  const autoId = useId();
  const selectId = id || autoId;
  return (
    <Field id={selectId} label={label} hint={hint} error={error} optional={optional} className={className}>
      {({ describedBy, invalid }) => (
        <select
          id={selectId}
          className="input select"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={invalid ? 'true' : undefined}
          aria-describedby={describedBy}
          {...rest}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      )}
    </Field>
  );
}

/** Radio group styled as a segmented control. Native radios keep keyboard behaviour (arrow keys). */
export function SegmentedControl({ legend, name, value, onChange, options, className = '' }) {
  const base = useId();
  return (
    <fieldset className={`segmented ${className}`.trim()}>
      <legend className="field__label">{legend}</legend>
      <div className="segmented__options">
        {options.map((option) => {
          const id = `${base}-${option.value}`;
          return (
            <span key={option.value} className="segmented__option">
              <input
                id={id}
                type="radio"
                name={`${name}-${base}`}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
              />
              <label htmlFor={id}>{option.label}</label>
            </span>
          );
        })}
      </div>
    </fieldset>
  );
}

export function Checkbox({ id, label, checked, onChange, hint }) {
  const autoId = useId();
  const inputId = id || autoId;
  return (
    <div className="checkbox">
      <input id={inputId} type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} aria-describedby={hint ? `${inputId}-hint` : undefined} />
      <label htmlFor={inputId}>{label}</label>
      {hint && <p id={`${inputId}-hint`} className="field__hint">{hint}</p>}
    </div>
  );
}
