// Cumulative GPA from semester GPAs weighted by credit hours.
import { roundTo } from '../format.js';
import { fail, isBlank, readNumber } from './shared.js';

export const CONVERSION_MODES = [
  { id: 'none', label: 'Do not convert' },
  { id: 'proportional', label: 'Proportional: CGPA ÷ scale maximum × 100' },
  { id: 'multiplier', label: 'My institution’s multiplier: CGPA × factor' },
];

function rowIsBlank(row) {
  return isBlank(row.name) && isBlank(row.gpa) && isBlank(row.credits);
}

/**
 * @param {{ scaleMax: string, semesters: Array<{name?: string, gpa: string, credits: string}>,
 *           conversion?: 'none'|'proportional'|'multiplier', multiplier?: string }} input
 */
export function calculateCgpa({ scaleMax, semesters, conversion = 'none', multiplier }) {
  const errors = {};
  const max = readNumber(scaleMax, { label: 'GPA scale maximum', positive: true, max: 100 });
  if (max.error) errors.scaleMax = max.error;

  let factor = NaN;
  if (conversion === 'multiplier') {
    const f = readNumber(multiplier, { label: 'multiplier', positive: true, max: 1000 });
    if (f.error) errors.multiplier = f.error;
    else factor = f.value;
  }

  const rowErrors = {};
  const used = [];
  semesters.forEach((row, index) => {
    if (rowIsBlank(row)) return;
    const errs = {};
    const gpa = readNumber(row.gpa, {
      label: 'semester GPA',
      min: 0,
      max: max.error ? undefined : max.value,
    });
    const credits = readNumber(row.credits, { label: 'credit hours', positive: true, max: 1000 });
    if (gpa.error) errs.gpa = gpa.error;
    if (credits.error) errs.credits = credits.error;
    if (Object.keys(errs).length) {
      rowErrors[index] = errs;
      return;
    }
    used.push({ index, name: String(row.name || '').trim(), gpa: gpa.value, credits: credits.value });
  });

  if (Object.keys(rowErrors).length) errors.rows = rowErrors;
  if (Object.keys(errors).length) return fail(errors);
  if (used.length === 0) return fail({ form: 'Add at least one semester with a GPA and credit hours.' });

  const totalCredits = used.reduce((sum, s) => sum + s.credits, 0);
  const weighted = used.reduce((sum, s) => sum + s.gpa * s.credits, 0);
  const cgpa = weighted / totalCredits;

  let percentage = null;
  const notes = [];
  if (conversion === 'proportional') {
    percentage = { value: roundTo((cgpa / max.value) * 100, 2), method: 'Proportional (CGPA ÷ scale maximum × 100)' };
  } else if (conversion === 'multiplier') {
    percentage = { value: roundTo(cgpa * factor, 2), method: `CGPA × ${roundTo(factor, 4)}` };
    if (percentage.value > 100) notes.push('This percentage is above 100. Check that the multiplier matches your institution’s rule.');
  }
  if (percentage) {
    notes.push('Percentage conversion rules differ between institutions. Use the official rule published by your university or board.');
  }

  return {
    ok: true,
    cgpa: roundTo(cgpa, 2),
    scaleMax: max.value,
    totalCredits: roundTo(totalCredits, 2),
    weightedPoints: roundTo(weighted, 2),
    semesterCount: used.length,
    semesters: used,
    percentage,
    notes,
  };
}
