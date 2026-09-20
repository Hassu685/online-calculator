// Shared validation helpers used by every calculator module.
import { capitalize, formatNumber } from '../format.js';

export const MAX_VALUE = 1e15;

const PLAIN_NUMBER = /^[+-]?(\d+\.?\d*|\.\d+)$/;
const THOUSANDS_NUMBER = /^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/;

/**
 * Turn user input into a finite number, or NaN when it is not a plain
 * decimal number. Accepts "1234.5" and "1,234.5"; rejects "1e5", "Infinity", "abc".
 */
export function parseNumber(raw) {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : NaN;
  if (typeof raw !== 'string') return NaN;
  let text = raw.trim().replace(/\s+/g, '');
  if (text === '') return NaN;
  if (THOUSANDS_NUMBER.test(text)) text = text.replace(/,/g, '');
  if (!PLAIN_NUMBER.test(text)) return NaN;
  const value = Number(text);
  return Number.isFinite(value) ? value : NaN;
}

export function isBlank(raw) {
  return raw === undefined || raw === null || String(raw).trim() === '';
}

/**
 * Read and validate one numeric field.
 * Returns { value, error } - `error` is a friendly sentence or null.
 *
 * options: label ("loan amount"), min, max, positive (> 0), integer, optional
 */
export function readNumber(raw, options = {}) {
  const { label = 'value', min, max, positive = false, integer = false, optional = false, fallback = 0 } = options;
  const Label = capitalize(label);

  if (optional && isBlank(raw)) return { value: fallback, error: null };

  const value = parseNumber(raw);
  if (Number.isNaN(value)) return { value: NaN, error: `Please enter a valid ${label}.` };
  if (Math.abs(value) > MAX_VALUE) {
    return { value: NaN, error: `${Label} is too large. Please enter a smaller number.` };
  }
  if (integer && !Number.isInteger(value)) {
    return { value: NaN, error: `${Label} must be a whole number.` };
  }
  if (positive && value <= 0) return { value: NaN, error: `${Label} must be greater than zero.` };
  if (min !== undefined && value < min) {
    return {
      value: NaN,
      error: min === 0 ? `${Label} cannot be negative.` : `${Label} must be at least ${formatNumber(min, { maxDecimals: 6 })}.`,
    };
  }
  if (max !== undefined && value > max) {
    return { value: NaN, error: `${Label} must be ${formatNumber(max, { maxDecimals: 6 })} or less.` };
  }
  return { value, error: null };
}

/** Run several field reads and collect their errors. */
export function readFields(spec) {
  const values = {};
  const errors = {};
  for (const [key, [raw, options]] of Object.entries(spec)) {
    const { value, error } = readNumber(raw, options);
    values[key] = value;
    if (error) errors[key] = error;
  }
  return { values, errors, hasErrors: Object.keys(errors).length > 0 };
}

export function fail(errors) {
  return { ok: false, errors };
}
