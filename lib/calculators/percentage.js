// Percentage calculations. Pure functions - no UI, no database.
import { clean, formatNumber, formatPercent } from '../format.js';
import { fail, readFields } from './shared.js';

export const PERCENTAGE_MODES = [
  { id: 'of', label: 'X% of Y', description: 'What is X% of Y?' },
  { id: 'whatPercent', label: 'X is what % of Y', description: 'X is what percentage of Y?' },
  { id: 'change', label: '% change', description: 'Percentage increase or decrease from X to Y' },
  { id: 'increase', label: 'Increase by %', description: 'Increase a number by X%' },
  { id: 'decrease', label: 'Decrease by %', description: 'Decrease a number by X%' },
];

export function percentOf(percent, value) {
  return clean((percent * value) / 100);
}

export function whatPercent(part, whole) {
  if (whole === 0) return null;
  return clean((part / whole) * 100);
}

export function percentChange(from, to) {
  if (from === 0) return null;
  return clean(((to - from) / Math.abs(from)) * 100);
}

export function increaseBy(value, percent) {
  return clean(value + (value * percent) / 100);
}

export function decreaseBy(value, percent) {
  return clean(value - (value * percent) / 100);
}

const n = (value) => formatNumber(value, { maxDecimals: 6 });

/**
 * mode: one of PERCENTAGE_MODES ids.
 * inputs: { a, b } raw strings - meaning depends on the mode (see the UI labels).
 */
export function calculatePercentage(mode, inputs) {
  switch (mode) {
    case 'of': {
      const { values, errors, hasErrors } = readFields({
        a: [inputs.a, { label: 'percentage' }],
        b: [inputs.b, { label: 'number' }],
      });
      if (hasErrors) return fail(errors);
      const value = percentOf(values.a, values.b);
      return {
        ok: true,
        mode,
        value,
        headline: `${n(values.a)}% of ${n(values.b)} is`,
        display: n(value),
        steps: [`(${n(values.a)} ÷ 100) × ${n(values.b)} = ${n(value)}`],
        notes: [],
      };
    }
    case 'whatPercent': {
      const { values, errors, hasErrors } = readFields({
        a: [inputs.a, { label: 'value' }],
        b: [inputs.b, { label: 'total' }],
      });
      if (hasErrors) return fail(errors);
      const value = whatPercent(values.a, values.b);
      if (value === null) return fail({ b: 'The total cannot be zero when finding a percentage.' });
      return {
        ok: true,
        mode,
        value,
        headline: `${n(values.a)} is`,
        display: `${n(value)}% of ${n(values.b)}`,
        steps: [`(${n(values.a)} ÷ ${n(values.b)}) × 100 = ${n(value)}%`],
        notes: [],
      };
    }
    case 'change': {
      const { values, errors, hasErrors } = readFields({
        a: [inputs.a, { label: 'starting value' }],
        b: [inputs.b, { label: 'new value' }],
      });
      if (hasErrors) return fail(errors);
      const value = percentChange(values.a, values.b);
      if (value === null) {
        return fail({ a: 'The starting value cannot be zero - a percentage change from zero is undefined.' });
      }
      const direction = value > 0 ? 'increase' : value < 0 ? 'decrease' : 'no change';
      const notes = [];
      if (values.a < 0) notes.push('The starting value is negative, so the change is measured against its absolute value.');
      return {
        ok: true,
        mode,
        value,
        direction,
        headline: direction === 'no change' ? 'Percentage change' : `Percentage ${direction}`,
        display: direction === 'no change' ? '0%' : formatPercent(Math.abs(value), 6),
        steps: [
          `(${n(values.b)} − ${n(values.a)}) ÷ ${n(Math.abs(values.a))} × 100 = ${n(value)}%`,
        ],
        notes,
      };
    }
    case 'increase':
    case 'decrease': {
      const { values, errors, hasErrors } = readFields({
        a: [inputs.a, { label: 'percentage' }],
        b: [inputs.b, { label: 'number' }],
      });
      if (hasErrors) return fail(errors);
      const isIncrease = mode === 'increase';
      const value = isIncrease ? increaseBy(values.b, values.a) : decreaseBy(values.b, values.a);
      const amount = percentOf(values.a, values.b);
      const notes = [];
      if (!isIncrease && values.a > 100) notes.push('A decrease of more than 100% gives a negative number.');
      return {
        ok: true,
        mode,
        value,
        headline: `${n(values.b)} ${isIncrease ? 'increased' : 'decreased'} by ${n(values.a)}% is`,
        display: n(value),
        steps: [
          `${n(values.a)}% of ${n(values.b)} = ${n(amount)}`,
          `${n(values.b)} ${isIncrease ? '+' : '−'} ${n(amount)} = ${n(value)}`,
        ],
        notes,
      };
    }
    default:
      return fail({ form: 'Please choose a calculation type.' });
  }
}
