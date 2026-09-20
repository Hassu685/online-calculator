// Number formatting helpers. Every function is safe: it never returns
// "NaN", "Infinity", "undefined" or "null" - it returns a dash instead.

const EN = 'en-US';
const EMPTY = '—';

function normalizeZero(value) {
  return Object.is(value, -0) ? 0 : value;
}

/** Remove floating point noise (0.1 + 0.2 -> 0.3). */
export function clean(value) {
  if (!Number.isFinite(value)) return value;
  return Number(value.toPrecision(14));
}

/** Round to a fixed number of decimals, half away from zero (1.005 -> 1.01). */
export function roundTo(value, decimals = 2) {
  if (!Number.isFinite(value)) return value;
  const factor = 10 ** decimals;
  const shifted = clean(Math.abs(value) * factor);
  return normalizeZero((Math.round(shifted) / factor) * Math.sign(value));
}

/** 1234.5 -> "1,234.5" (up to maxDecimals, trailing zeros trimmed). */
export function formatNumber(value, { maxDecimals = 2, minDecimals = 0 } = {}) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return EMPTY;
  return new Intl.NumberFormat(EN, {
    minimumFractionDigits: minDecimals,
    maximumFractionDigits: Math.max(maxDecimals, minDecimals),
  }).format(normalizeZero(roundTo(value, maxDecimals)));
}

/** 1234.5 -> "1,234.50" (always two decimals; for money-like values). */
export function formatFixed(value, decimals = 2) {
  return formatNumber(value, { maxDecimals: decimals, minDecimals: decimals });
}

/** 12.3456 -> "12.35%". */
export function formatPercent(value, maxDecimals = 2) {
  const text = formatNumber(value, { maxDecimals });
  return text === EMPTY ? EMPTY : `${text}%`;
}

/**
 * Format a converted value: up to 10 significant digits, switching to
 * scientific notation for very large or very small values.
 */
export function formatSmart(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return EMPTY;
  if (value === 0) return '0';
  const abs = Math.abs(value);
  if (abs >= 1e15 || abs < 1e-6) {
    const [mantissa, exponent] = value.toExponential(6).split('e');
    const trimmed = mantissa.replace(/\.?0+$/, '');
    const power = String(Number(exponent)).replace('-', '−');
    return `${trimmed} × 10^${power}`;
  }
  const significant = Number(value.toPrecision(10));
  return new Intl.NumberFormat(EN, { maximumFractionDigits: 12 }).format(significant);
}

/** Capitalise the first letter of a string. */
export function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}
