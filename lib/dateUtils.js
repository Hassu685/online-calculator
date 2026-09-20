// Calendar-date helpers. Everything here works with plain
// { year, month (1-12), day } objects and integer "day numbers" so that
// time zones and daylight saving changes can never affect a date-only result.

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const WEEKDAY_NAMES = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
];

const MS_PER_DAY = 86_400_000;
export const MIN_YEAR = 1;
export const MAX_YEAR = 9999;

export function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year, month) {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

/** Parse "YYYY-MM-DD" (the value of <input type="date">). Returns null if invalid. */
export function parseISODate(text) {
  if (typeof text !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < MIN_YEAR || year > MAX_YEAR) return null;
  if (month < 1 || month > 12) return null;
  if (day < 1 || day > daysInMonth(year, month)) return null;
  return { year, month, day };
}

/** Days since 1970-01-01 for a calendar date (UTC arithmetic, no time zones). */
export function toDayNumber({ year, month, day }) {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return Math.round(date.getTime() / MS_PER_DAY);
}

export function fromDayNumber(dayNumber) {
  const date = new Date(dayNumber * MS_PER_DAY);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}

export function compareDates(a, b) {
  return toDayNumber(a) - toDayNumber(b);
}

export function daysBetween(start, end) {
  return toDayNumber(end) - toDayNumber(start);
}

export function addDays(date, days) {
  return fromDayNumber(toDayNumber(date) + days);
}

/**
 * Add whole months to a date. If the target month is shorter than the
 * start day (e.g. 31 Jan + 1 month) the last day of that month is used.
 */
export function addMonthsClamped(date, months) {
  const total = date.year * 12 + (date.month - 1) + months;
  const year = Math.floor(total / 12);
  const month = (((total % 12) + 12) % 12) + 1;
  return { year, month, day: Math.min(date.day, daysInMonth(year, month)) };
}

/**
 * Whole years, months and days from `start` to `end` (start <= end).
 * Months are counted once the start day-of-month has been reached; if a month
 * is too short for that day, its last day counts.
 */
export function diffYearsMonthsDays(start, end) {
  let totalMonths = (end.year - start.year) * 12 + (end.month - start.month);
  let anchor = addMonthsClamped(start, totalMonths);
  if (compareDates(anchor, end) > 0) {
    totalMonths -= 1;
    anchor = addMonthsClamped(start, totalMonths);
  }
  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    days: daysBetween(anchor, end),
    totalMonths,
  };
}

export function weekdayName(date) {
  return WEEKDAY_NAMES[((toDayNumber(date) % 7) + 11) % 7]; // 1970-01-01 was a Thursday
}

export function formatDateLong(date) {
  return `${MONTH_NAMES[date.month - 1]} ${date.day}, ${date.year}`;
}

/** Today's date in the visitor's own calendar, as "YYYY-MM-DD". */
export function todayISO(now = new Date()) {
  const y = String(now.getFullYear()).padStart(4, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
