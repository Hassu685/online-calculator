// Age calculation using calendar dates only (no time zones).
import {
  compareDates,
  daysBetween,
  daysInMonth,
  diffYearsMonthsDays,
  formatDateLong,
  parseISODate,
  weekdayName,
} from '../dateUtils.js';
import { fail } from './shared.js';

function birthdayInYear(dob, year) {
  return { year, month: dob.month, day: Math.min(dob.day, daysInMonth(year, dob.month)) };
}

/**
 * @param {{ dob: string, asOf: string }} input - ISO dates (YYYY-MM-DD)
 */
export function calculateAge({ dob, asOf }) {
  const errors = {};
  const birth = parseISODate(dob);
  const target = parseISODate(asOf);
  if (!birth) errors.dob = 'Please enter a valid date of birth.';
  if (!target) errors.asOf = 'Please enter a valid calculation date.';
  if (Object.keys(errors).length) return fail(errors);
  if (compareDates(birth, target) > 0) {
    return fail({ dob: 'Date of birth cannot be after the calculation date.' });
  }

  const { years, months, days, totalMonths } = diffYearsMonthsDays(birth, target);
  const totalDays = daysBetween(birth, target);

  // Next birthday: a Feb 29 birthday is observed on Feb 28 in non-leap years.
  let next = birthdayInYear(birth, target.year);
  if (compareDates(next, target) < 0 || next.year - birth.year < 1) {
    next = birthdayInYear(birth, target.year + 1);
  }
  const daysUntil = daysBetween(target, next);
  const monthsUntil = diffYearsMonthsDays(target, next);

  return {
    ok: true,
    years,
    months,
    days,
    totalMonths,
    totalWeeks: Math.floor(totalDays / 7),
    totalDays,
    isBirthdayToday: daysUntil === 0,
    nextBirthday: {
      date: next,
      label: formatDateLong(next),
      weekday: weekdayName(next),
      daysUntil,
      monthsUntil: monthsUntil.totalMonths,
      remainderDays: monthsUntil.days,
      turningAge: next.year - birth.year,
    },
    bornOn: { label: formatDateLong(birth), weekday: weekdayName(birth) },
    asOfLabel: formatDateLong(target),
  };
}
