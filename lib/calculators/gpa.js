// Credit-weighted GPA with documented, selectable grade-point scales.
import { roundTo } from '../format.js';
import { fail, isBlank, readNumber } from './shared.js';

const PLUS_MINUS = [
  ['A+', 4.0], ['A', 4.0], ['A-', 3.7],
  ['B+', 3.3], ['B', 3.0], ['B-', 2.7],
  ['C+', 2.3], ['C', 2.0], ['C-', 1.7],
  ['D+', 1.3], ['D', 1.0], ['D-', 0.7],
  ['F', 0.0],
];

const PLUS_MINUS_43 = PLUS_MINUS.map(([grade, points]) => [grade, grade === 'A+' ? 4.3 : points]);

const SIMPLE = [['A', 4.0], ['B', 3.0], ['C', 2.0], ['D', 1.0], ['F', 0.0]];

function toScale(id, label, description, pairs) {
  return {
    id,
    label,
    description,
    grades: pairs.map(([grade, points]) => ({ grade, points })),
  };
}

export const GRADE_SCALES = [
  toScale(
    'plus-minus',
    '4.0 scale with plus/minus (A+ = 4.0)',
    'The most common US college scale. A and A+ both count as 4.0; plus and minus grades adjust by 0.3 or 0.4.',
    PLUS_MINUS,
  ),
  toScale(
    'plus-minus-43',
    '4.3 scale with plus/minus (A+ = 4.3)',
    'Used by some schools that award extra credit for an A+.',
    PLUS_MINUS_43,
  ),
  toScale(
    'simple',
    '4.0 scale, letters only',
    'Whole letter grades with no plus or minus: A = 4, B = 3, C = 2, D = 1, F = 0.',
    SIMPLE,
  ),
];

export const CUSTOM_SCALE_ID = 'custom';
export const CUSTOM_MAX_POINTS = 10;

export const COURSE_LEVELS = [
  { id: 'standard', label: 'Standard', bonus: 0 },
  { id: 'honors', label: 'Honors (+0.5)', bonus: 0.5 },
  { id: 'ap', label: 'AP / IB (+1.0)', bonus: 1 },
];

export function getScale(id) {
  return GRADE_SCALES.find((s) => s.id === id) || null;
}

export function pointsForGrade(scaleId, grade) {
  const scale = getScale(scaleId);
  if (!scale) return null;
  const found = scale.grades.find((g) => g.grade === grade);
  return found ? found.points : null;
}

function rowIsBlank(row) {
  return isBlank(row.name) && isBlank(row.credits) && isBlank(row.grade);
}

/**
 * @param {{ scaleId: string, courses: Array<{name?: string, credits: string, grade: string, level?: string}> }} input
 * Returns row-level errors as errors.rows[index] = { credits?, grade? }.
 */
export function calculateGpa({ scaleId, courses }) {
  const isCustom = scaleId === CUSTOM_SCALE_ID;
  if (!isCustom && !getScale(scaleId)) return fail({ form: 'Please choose a grade scale.' });

  const rowErrors = {};
  const used = [];

  courses.forEach((row, index) => {
    if (rowIsBlank(row)) return;
    const errs = {};

    const credits = readNumber(row.credits, { label: 'credits', positive: true, max: 100 });
    if (credits.error) errs.credits = credits.error;

    let points = null;
    if (isCustom) {
      const g = readNumber(row.grade, { label: 'grade points', min: 0, max: CUSTOM_MAX_POINTS });
      if (g.error) errs.grade = g.error;
      else points = g.value;
    } else if (isBlank(row.grade)) {
      errs.grade = 'Please choose a grade.';
    } else {
      points = pointsForGrade(scaleId, row.grade);
      if (points === null) errs.grade = 'Please choose a grade from the list.';
    }

    if (Object.keys(errs).length) {
      rowErrors[index] = errs;
      return;
    }
    const level = COURSE_LEVELS.find((l) => l.id === (row.level || 'standard')) || COURSE_LEVELS[0];
    const bonus = points > 0 ? level.bonus : 0; // a failing grade earns no bonus
    used.push({
      index,
      name: String(row.name || '').trim(),
      credits: credits.value,
      points,
      weightedPoints: points + bonus,
    });
  });

  if (Object.keys(rowErrors).length) return fail({ rows: rowErrors });
  if (used.length === 0) return fail({ form: 'Add at least one course with credits and a grade.' });

  const totalCredits = used.reduce((sum, c) => sum + c.credits, 0);
  const qualityPoints = used.reduce((sum, c) => sum + c.credits * c.weightedPoints, 0);
  const unweightedPoints = used.reduce((sum, c) => sum + c.credits * c.points, 0);
  const gpa = qualityPoints / totalCredits;
  const unweightedGpa = unweightedPoints / totalCredits;

  return {
    ok: true,
    gpa: roundTo(gpa, 2),
    unweightedGpa: roundTo(unweightedGpa, 2),
    hasWeighting: Math.abs(gpa - unweightedGpa) > 1e-9,
    totalCredits: roundTo(totalCredits, 2),
    qualityPoints: roundTo(qualityPoints, 2),
    courseCount: used.length,
    courses: used,
    scaleId,
  };
}
