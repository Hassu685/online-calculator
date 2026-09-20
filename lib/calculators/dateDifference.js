// Difference between two calendar dates (date-only arithmetic, no time zones).
import {
  addDays,
  compareDates,
  daysBetween,
  diffYearsMonthsDays,
  formatDateLong,
  parseISODate,
} from '../dateUtils.js';
import { fail } from './shared.js';

/**
 * @param {{ start: string, end: string, includeEnd?: boolean }} input
 */
export function calculateDateDifference({ start, end, includeEnd = false }) {
  const errors = {};
  const first = parseISODate(start);
  const second = parseISODate(end);
  if (!first) errors.start = 'Please enter a valid start date.';
  if (!second) errors.end = 'Please enter a valid end date.';
  if (Object.keys(errors).length) return fail(errors);

  const reversed = compareDates(second, first) < 0;
  const earlier = reversed ? second : first;
  const later = reversed ? first : second;
  const effectiveEnd = includeEnd ? addDays(later, 1) : later;

  const totalDays = daysBetween(earlier, effectiveEnd);
  const { years, months, days, totalMonths } = diffYearsMonthsDays(earlier, effectiveEnd);

  return {
    ok: true,
    sameDate: totalDays === 0,
    reversed,
    includeEnd: Boolean(includeEnd),
    totalDays,
    weeks: Math.floor(totalDays / 7),
    remainingDays: totalDays % 7,
    totalMonths,
    years,
    months,
    days,
    earlierLabel: formatDateLong(earlier),
    laterLabel: formatDateLong(later),
  };
}
