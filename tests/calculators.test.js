import test from 'node:test';
import assert from 'node:assert/strict';

import { parseNumber, readNumber } from '../lib/calculators/shared.js';
import { formatNumber, formatFixed, formatSmart, roundTo } from '../lib/format.js';
import { calculatePercentage } from '../lib/calculators/percentage.js';
import { calculateAge } from '../lib/calculators/age.js';
import { calculateBmi } from '../lib/calculators/bmi.js';
import { calculateDiscount } from '../lib/calculators/discount.js';
import { calculateLoan } from '../lib/calculators/loan.js';
import { calculateGpa } from '../lib/calculators/gpa.js';
import { calculateCgpa } from '../lib/calculators/cgpa.js';
import { calculateProfitMargin } from '../lib/calculators/profitMargin.js';
import { calculateDateDifference } from '../lib/calculators/dateDifference.js';
import { convertUnits, convertValue, UNIT_CATEGORIES } from '../lib/calculators/unitConverter.js';

const BAD_WORDS = /\b(NaN|Infinity|undefined|null)\b/;

/** Recursively make sure no user-facing string contains NaN/Infinity/undefined/null. */
function assertClean(value, path = 'result') {
  if (typeof value === 'string') {
    assert.doesNotMatch(value, BAD_WORDS, `${path} contains a forbidden word: "${value}"`);
  } else if (typeof value === 'number') {
    assert.ok(Number.isFinite(value), `${path} is not finite`);
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => assertClean(v, `${path}[${i}]`));
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (v === null) continue; // explicit "not applicable" values are handled by the UI
      assertClean(v, `${path}.${k}`);
    }
  }
}

test('parseNumber accepts plain decimals and thousands separators only', () => {
  assert.equal(parseNumber('12'), 12);
  assert.equal(parseNumber(' 12.5 '), 12.5);
  assert.equal(parseNumber('.5'), 0.5);
  assert.equal(parseNumber('-3'), -3);
  assert.equal(parseNumber('1,234.5'), 1234.5);
  for (const bad of ['', '  ', 'abc', '1e5', 'Infinity', '-Infinity', 'NaN', '1..2', '1,2', '--1', '12abc', null, undefined]) {
    assert.ok(Number.isNaN(parseNumber(bad)), `expected NaN for ${bad}`);
  }
});

test('readNumber returns friendly errors', () => {
  assert.equal(readNumber('', { label: 'loan amount' }).error, 'Please enter a valid loan amount.');
  assert.equal(readNumber('0', { label: 'loan amount', positive: true }).error, 'Loan amount must be greater than zero.');
  assert.equal(readNumber('-1', { label: 'price', min: 0 }).error, 'Price cannot be negative.');
  assert.match(readNumber('1e99', { label: 'x' }).error, /valid x/);
  assert.match(readNumber('9999999999999999', { label: 'x' }).error, /too large/);
  assert.equal(readNumber('', { optional: true }).value, 0);
});

test('format helpers never leak NaN/Infinity', () => {
  assert.equal(formatNumber(NaN), '—');
  assert.equal(formatNumber(Infinity), '—');
  assert.equal(formatNumber(undefined), '—');
  assert.equal(formatSmart(NaN), '—');
  assert.equal(formatFixed(1234.5), '1,234.50');
  assert.equal(formatNumber(-0), '0');
  assert.equal(roundTo(1.005, 2), 1.01);
  assert.equal(formatSmart(0.1 + 0.2), '0.3');
  assert.equal(formatSmart(1e-9), '1 × 10^−9');
});

// ---------------------------------------------------------------- percentage

test('percentage: X% of Y', () => {
  const r = calculatePercentage('of', { a: '15', b: '240' });
  assert.equal(r.value, 36);
  assert.equal(calculatePercentage('of', { a: '0', b: '240' }).value, 0);
  assert.equal(calculatePercentage('of', { a: '12.5', b: '80' }).value, 10);
  assert.equal(calculatePercentage('of', { a: '-10', b: '50' }).value, -5);
  assert.equal(calculatePercentage('of', { a: '0.1', b: '0.2' }).value, 0.0002);
});

test('percentage: X is what % of Y', () => {
  assert.equal(calculatePercentage('whatPercent', { a: '25', b: '200' }).value, 12.5);
  assert.equal(calculatePercentage('whatPercent', { a: '0', b: '200' }).value, 0);
  const zero = calculatePercentage('whatPercent', { a: '5', b: '0' });
  assert.equal(zero.ok, false);
  assert.ok(zero.errors.b);
});

test('percentage: change, increase, decrease', () => {
  assert.equal(calculatePercentage('change', { a: '80', b: '100' }).value, 25);
  assert.equal(calculatePercentage('change', { a: '100', b: '80' }).value, -20);
  assert.equal(calculatePercentage('change', { a: '100', b: '100' }).direction, 'no change');
  assert.equal(calculatePercentage('change', { a: '0', b: '5' }).ok, false);
  assert.equal(calculatePercentage('increase', { a: '20', b: '50' }).value, 60);
  assert.equal(calculatePercentage('decrease', { a: '20', b: '50' }).value, 40);
  assert.equal(calculatePercentage('decrease', { a: '150', b: '50' }).value, -25);
});

test('percentage: invalid input never produces NaN', () => {
  for (const mode of ['of', 'whatPercent', 'change', 'increase', 'decrease']) {
    for (const [a, b] of [['', ''], ['abc', '5'], ['5', 'xyz'], ['1e400', '1'], ['Infinity', '1'], ['5', '0']]) {
      const r = calculatePercentage(mode, { a, b });
      assertClean(r, `${mode}(${a},${b})`);
    }
  }
  assert.equal(calculatePercentage('nope', { a: '1', b: '1' }).ok, false);
  assertClean(calculatePercentage('of', { a: '999999999999999', b: '999999999999999' }));
});

// ---------------------------------------------------------------- age

test('age: years, months, days', () => {
  const r = calculateAge({ dob: '1995-03-15', asOf: '2026-09-10' });
  assert.deepEqual([r.years, r.months, r.days], [31, 5, 26]);
  assert.equal(r.totalMonths, 377);
  assert.equal(r.totalDays, 11502);
  assert.equal(r.nextBirthday.label, 'March 15, 2027');
  assert.equal(r.nextBirthday.daysUntil, 186);
  assert.equal(r.nextBirthday.turningAge, 32);
});

test('age: birthday today, same day, next day', () => {
  const today = calculateAge({ dob: '2000-06-01', asOf: '2026-06-01' });
  assert.deepEqual([today.years, today.months, today.days], [26, 0, 0]);
  assert.equal(today.isBirthdayToday, true);
  assert.equal(today.nextBirthday.daysUntil, 0);

  const born = calculateAge({ dob: '2026-06-01', asOf: '2026-06-01' });
  assert.deepEqual([born.years, born.months, born.days, born.totalDays], [0, 0, 0, 0]);
  assert.equal(born.nextBirthday.turningAge, 1);
  assert.equal(born.nextBirthday.label, 'June 1, 2027');

  const dayAfter = calculateAge({ dob: '2000-06-01', asOf: '2026-06-02' });
  assert.deepEqual([dayAfter.years, dayAfter.months, dayAfter.days], [26, 0, 1]);
});

test('age: leap-day birthdays and month-end dates', () => {
  const leap = calculateAge({ dob: '2000-02-29', asOf: '2023-02-28' });
  assert.deepEqual([leap.years, leap.months, leap.days], [23, 0, 0]);
  const before = calculateAge({ dob: '2000-02-29', asOf: '2023-02-27' });
  assert.deepEqual([before.years, before.months, before.days], [22, 11, 29]);
  assert.equal(before.nextBirthday.label, 'February 28, 2023');
  const leapYearNext = calculateAge({ dob: '2000-02-29', asOf: '2023-03-01' });
  assert.equal(leapYearNext.nextBirthday.label, 'February 29, 2024');

  const monthEnd = calculateAge({ dob: '2024-01-31', asOf: '2024-03-01' });
  assert.deepEqual([monthEnd.years, monthEnd.months, monthEnd.days], [0, 1, 1]);
  assert.equal(monthEnd.totalDays, 30);
});

test('age: invalid dates', () => {
  assert.ok(calculateAge({ dob: '', asOf: '2026-01-01' }).errors.dob);
  assert.ok(calculateAge({ dob: '2026-02-30', asOf: '2026-03-01' }).errors.dob);
  assert.ok(calculateAge({ dob: '2000-01-01', asOf: 'garbage' }).errors.asOf);
  assert.ok(calculateAge({ dob: '2030-01-01', asOf: '2026-01-01' }).errors.dob);
  assertClean(calculateAge({ dob: '0000-01-01', asOf: '2026-01-01' }));
});

// ---------------------------------------------------------------- bmi

test('bmi: metric and imperial agree', () => {
  const metric = calculateBmi({ heightUnit: 'cm', weightUnit: 'kg', heightCm: '175', weight: '70' });
  assert.equal(metric.bmi, 22.9);
  assert.equal(metric.category.id, 'normal');
  const imperial = calculateBmi({ heightUnit: 'ftin', weightUnit: 'lb', heightFt: '5', heightIn: '9', weight: '154.3' });
  assert.ok(Math.abs(imperial.bmi - 22.8) <= 0.2, `imperial bmi ${imperial.bmi}`);
});

test('bmi: category boundaries use the displayed value', () => {
  const at = (bmiTarget) => {
    // height 200 cm -> BMI = weight / 4
    return calculateBmi({ heightUnit: 'cm', weightUnit: 'kg', heightCm: '200', weight: String(bmiTarget * 4) });
  };
  assert.equal(at(18.4).category.id, 'underweight');
  assert.equal(at(18.5).category.id, 'normal');
  assert.equal(at(24.9).category.id, 'normal');
  assert.equal(at(25).category.id, 'overweight');
  assert.equal(at(30).category.id, 'obese1');
  assert.equal(at(35).category.id, 'obese2');
  assert.equal(at(40).category.id, 'obese3');
});

test('bmi: validation', () => {
  assert.ok(calculateBmi({ heightUnit: 'cm', weightUnit: 'kg', heightCm: '', weight: '70' }).errors.heightCm);
  assert.ok(calculateBmi({ heightUnit: 'cm', weightUnit: 'kg', heightCm: '175', weight: '' }).errors.weight);
  assert.ok(calculateBmi({ heightUnit: 'cm', weightUnit: 'kg', heightCm: '0', weight: '70' }).errors.heightCm);
  assert.ok(calculateBmi({ heightUnit: 'cm', weightUnit: 'kg', heightCm: '-5', weight: '70' }).errors.heightCm);
  assert.ok(calculateBmi({ heightUnit: 'cm', weightUnit: 'kg', heightCm: '20', weight: '70' }).errors.heightCm);
  assert.ok(calculateBmi({ heightUnit: 'cm', weightUnit: 'kg', heightCm: '175', weight: '5000' }).errors.weight);
  assert.ok(calculateBmi({ heightUnit: 'ftin', weightUnit: 'lb', heightFt: '', heightIn: '2', weight: '150' }).errors.heightFt);
  assert.ok(calculateBmi({ heightUnit: 'ftin', weightUnit: 'lb', heightFt: '5', heightIn: '12', weight: '150' }).errors.heightIn);
  const okNoInches = calculateBmi({ heightUnit: 'ftin', weightUnit: 'lb', heightFt: '6', heightIn: '', weight: '180' });
  assert.equal(okNoInches.ok, true);
  assertClean(okNoInches);
});

// ---------------------------------------------------------------- discount

test('discount: 20% off 100, with and without tax', () => {
  const r = calculateDiscount({ price: '100', discount: '20', tax: '' });
  assert.deepEqual([r.discountAmount, r.salePrice, r.total, r.hasTax], [20, 80, 80, false]);
  const t = calculateDiscount({ price: '100', discount: '20', tax: '8' });
  assert.deepEqual([t.taxAmount, t.total], [6.4, 86.4]);
  const free = calculateDiscount({ price: '49.99', discount: '100' });
  assert.deepEqual([free.salePrice, free.total], [0, 0]);
  const none = calculateDiscount({ price: '49.99', discount: '0' });
  assert.equal(none.salePrice, 49.99);
});

test('discount: validation', () => {
  assert.ok(calculateDiscount({ price: '', discount: '10' }).errors.price);
  assert.ok(calculateDiscount({ price: '0', discount: '10' }).errors.price);
  assert.ok(calculateDiscount({ price: '-5', discount: '10' }).errors.price);
  assert.ok(calculateDiscount({ price: '50', discount: '101' }).errors.discount);
  assert.ok(calculateDiscount({ price: '50', discount: '-1' }).errors.discount);
  assert.ok(calculateDiscount({ price: '50', discount: '10', tax: 'abc' }).errors.tax);
});

// ---------------------------------------------------------------- loan

test('loan: standard amortising payment', () => {
  const r = calculateLoan({ amount: '10000', rate: '6', term: '3', termUnit: 'years' });
  assert.equal(r.monthlyPayment, 304.22);
  assert.equal(r.totalPayment, 10951.92);
  assert.equal(r.totalInterest, 951.92);
  assert.equal(r.months, 36);
  const months = calculateLoan({ amount: '10000', rate: '6', term: '36', termUnit: 'months' });
  assert.equal(months.monthlyPayment, 304.22);
});

test('loan: zero interest, tiny and huge values', () => {
  const zero = calculateLoan({ amount: '1000', rate: '0', term: '3', termUnit: 'months' });
  assert.equal(zero.monthlyPayment, 333.33);
  assert.equal(zero.totalPayment, 1000);
  assert.equal(zero.totalInterest, 0);
  assertClean(zero);
  const tiny = calculateLoan({ amount: '1', rate: '0.01', term: '50', termUnit: 'years' });
  assert.equal(tiny.ok, true);
  assert.ok(tiny.totalInterest >= 0);
  assertClean(tiny);
  const huge = calculateLoan({ amount: '1000000000000', rate: '100', term: '50', termUnit: 'years' });
  assert.equal(huge.ok, true);
  assertClean(huge);
});

test('loan: validation', () => {
  assert.ok(calculateLoan({ amount: '', rate: '5', term: '5' }).errors.amount);
  assert.ok(calculateLoan({ amount: '0', rate: '5', term: '5' }).errors.amount);
  assert.ok(calculateLoan({ amount: '100', rate: '-1', term: '5' }).errors.rate);
  assert.ok(calculateLoan({ amount: '100', rate: '101', term: '5' }).errors.rate);
  assert.ok(calculateLoan({ amount: '100', rate: '5', term: '' }).errors.term);
  assert.ok(calculateLoan({ amount: '100', rate: '5', term: '51', termUnit: 'years' }).errors.term);
  assert.ok(calculateLoan({ amount: '100', rate: '5', term: '0.01', termUnit: 'months' }).errors.term);
  assert.ok(calculateLoan({ amount: '100', rate: '5', term: '601', termUnit: 'months' }).errors.term);
});

// ---------------------------------------------------------------- gpa

test('gpa: credit weighted on the default scale', () => {
  const r = calculateGpa({
    scaleId: 'plus-minus',
    courses: [
      { name: 'Calculus', credits: '4', grade: 'A' },
      { name: 'History', credits: '3', grade: 'B+' },
      { name: 'Chemistry', credits: '3', grade: 'B-' },
    ],
  });
  // (4*4 + 3*3.3 + 3*2.7) / 10 = 3.4
  assert.equal(r.gpa, 3.4);
  assert.equal(r.totalCredits, 10);
  assert.equal(r.hasWeighting, false);
});

test('gpa: blank rows are ignored, partial rows are errors', () => {
  const ok = calculateGpa({
    scaleId: 'simple',
    courses: [{ name: '', credits: '', grade: '' }, { name: 'X', credits: '3', grade: 'A' }],
  });
  assert.equal(ok.gpa, 4);
  const bad = calculateGpa({ scaleId: 'simple', courses: [{ name: 'X', credits: '', grade: 'A' }] });
  assert.ok(bad.errors.rows[0].credits);
  const noGrade = calculateGpa({ scaleId: 'simple', courses: [{ name: 'X', credits: '3', grade: '' }] });
  assert.ok(noGrade.errors.rows[0].grade);
  assert.ok(calculateGpa({ scaleId: 'simple', courses: [{ name: '', credits: '', grade: '' }] }).errors.form);
  assert.ok(calculateGpa({ scaleId: 'simple', courses: [{ credits: '0', grade: 'A' }] }).errors.rows[0].credits);
  assert.ok(calculateGpa({ scaleId: 'simple', courses: [{ credits: '3', grade: 'Z' }] }).errors.rows[0].grade);
  assert.ok(calculateGpa({ scaleId: 'unknown', courses: [] }).errors.form);
});

test('gpa: honors/AP bonus and failing grades', () => {
  const r = calculateGpa({
    scaleId: 'plus-minus',
    courses: [
      { credits: '3', grade: 'A', level: 'ap' }, // 5.0
      { credits: '3', grade: 'B', level: 'honors' }, // 3.5
      { credits: '3', grade: 'F', level: 'ap' }, // still 0
    ],
  });
  assert.equal(r.gpa, 2.83);
  assert.equal(r.unweightedGpa, 2.33);
  assert.equal(r.hasWeighting, true);
});

test('gpa: custom grade points and scales', () => {
  const r = calculateGpa({ scaleId: 'custom', courses: [{ credits: '2', grade: '9.5' }, { credits: '4', grade: '8' }] });
  assert.equal(r.gpa, 8.5);
  assert.ok(calculateGpa({ scaleId: 'custom', courses: [{ credits: '2', grade: '11' }] }).errors.rows[0].grade);
  assert.ok(calculateGpa({ scaleId: 'custom', courses: [{ credits: '2', grade: '-1' }] }).errors.rows[0].grade);
  const a43 = calculateGpa({ scaleId: 'plus-minus-43', courses: [{ credits: '3', grade: 'A+' }] });
  assert.equal(a43.gpa, 4.3);
});

// ---------------------------------------------------------------- cgpa

test('cgpa: credit-weighted cumulative GPA', () => {
  const r = calculateCgpa({
    scaleMax: '4',
    semesters: [
      { gpa: '3.2', credits: '18' },
      { gpa: '3.6', credits: '15' },
      { gpa: '3.8', credits: '16' },
    ],
  });
  assert.equal(r.cgpa, 3.52);
  assert.equal(r.totalCredits, 49);
  assert.equal(r.percentage, null);
});

test('cgpa: optional percentage conversions and validation', () => {
  const semesters = [{ gpa: '8', credits: '20' }];
  const prop = calculateCgpa({ scaleMax: '10', semesters, conversion: 'proportional' });
  assert.equal(prop.percentage.value, 80);
  const mult = calculateCgpa({ scaleMax: '10', semesters, conversion: 'multiplier', multiplier: '9.5' });
  assert.equal(mult.percentage.value, 76);
  assert.ok(calculateCgpa({ scaleMax: '10', semesters, conversion: 'multiplier', multiplier: '' }).errors.multiplier);
  assert.ok(calculateCgpa({ scaleMax: '', semesters }).errors.scaleMax);
  assert.ok(calculateCgpa({ scaleMax: '4', semesters: [{ gpa: '4.5', credits: '10' }] }).errors.rows[0].gpa);
  assert.ok(calculateCgpa({ scaleMax: '4', semesters: [{ gpa: '3', credits: '0' }] }).errors.rows[0].credits);
  assert.ok(calculateCgpa({ scaleMax: '4', semesters: [{ gpa: '', credits: '' }] }).errors.form);
  const high = calculateCgpa({ scaleMax: '10', semesters, conversion: 'multiplier', multiplier: '20' });
  assert.ok(high.notes.some((n) => /above 100/.test(n)));
});

// ---------------------------------------------------------------- profit margin

test('profit margin: margin vs markup', () => {
  const r = calculateProfitMargin({ revenue: '100', cost: '60' });
  assert.deepEqual([r.profit, r.marginPercent, r.markupPercent], [40, 40, 66.67]);
  const loss = calculateProfitMargin({ revenue: '80', cost: '100' });
  assert.deepEqual([loss.profit, loss.marginPercent, loss.markupPercent, loss.isLoss], [-20, -25, -20, true]);
  const even = calculateProfitMargin({ revenue: '50', cost: '50' });
  assert.equal(even.isBreakEven, true);
  const zeroCost = calculateProfitMargin({ revenue: '50', cost: '0' });
  assert.equal(zeroCost.marginPercent, 100);
  assert.equal(zeroCost.markupPercent, null);
  assertClean(zeroCost);
});

test('profit margin: validation', () => {
  assert.ok(calculateProfitMargin({ revenue: '0', cost: '5' }).errors.revenue);
  assert.ok(calculateProfitMargin({ revenue: '', cost: '5' }).errors.revenue);
  assert.ok(calculateProfitMargin({ revenue: '10', cost: '-5' }).errors.cost);
  assert.ok(calculateProfitMargin({ revenue: '10', cost: 'x' }).errors.cost);
});

// ---------------------------------------------------------------- date difference

test('date difference: basics, weeks and ymd', () => {
  const r = calculateDateDifference({ start: '2024-01-01', end: '2024-12-31' });
  assert.equal(r.totalDays, 365); // 2024 is a leap year
  assert.equal(r.weeks, 52);
  assert.equal(r.remainingDays, 1);
  assert.deepEqual([r.years, r.months, r.days], [0, 11, 30]);
  const incl = calculateDateDifference({ start: '2024-01-01', end: '2024-12-31', includeEnd: true });
  assert.equal(incl.totalDays, 366);
  assert.deepEqual([incl.years, incl.months, incl.days], [1, 0, 0]);
});

test('date difference: same date, reversed, leap years', () => {
  const same = calculateDateDifference({ start: '2026-05-05', end: '2026-05-05' });
  assert.equal(same.totalDays, 0);
  assert.equal(same.sameDate, true);
  assert.equal(calculateDateDifference({ start: '2026-05-05', end: '2026-05-05', includeEnd: true }).totalDays, 1);
  const rev = calculateDateDifference({ start: '2026-03-01', end: '2026-02-01' });
  assert.equal(rev.reversed, true);
  assert.equal(rev.totalDays, 28);
  assert.equal(calculateDateDifference({ start: '2024-02-28', end: '2024-03-01' }).totalDays, 2);
  assert.equal(calculateDateDifference({ start: '2023-02-28', end: '2023-03-01' }).totalDays, 1);
  assert.equal(calculateDateDifference({ start: '2000-01-01', end: '2100-01-01' }).totalDays, 36525);
  assert.equal(calculateDateDifference({ start: '0001-01-01', end: '9999-12-31' }).ok, true);
});

test('date difference: invalid dates', () => {
  assert.ok(calculateDateDifference({ start: '', end: '2026-01-01' }).errors.start);
  assert.ok(calculateDateDifference({ start: '2026-01-01', end: '' }).errors.end);
  assert.ok(calculateDateDifference({ start: '2026-02-29', end: '2026-03-01' }).errors.start);
  assert.ok(calculateDateDifference({ start: '2026-13-01', end: '2026-03-01' }).errors.start);
});

// ---------------------------------------------------------------- unit converter

test('units: examples from the spec', () => {
  assert.equal(convertUnits({ category: 'length', from: 'm', to: 'km', value: '1500' }).result, 1.5);
  assert.equal(Number(convertUnits({ category: 'weight', from: 'kg', to: 'lb', value: '1' }).result.toFixed(5)), 2.20462);
  assert.equal(convertUnits({ category: 'temperature', from: 'c', to: 'f', value: '100' }).result, 212);
  assert.equal(convertUnits({ category: 'temperature', from: 'f', to: 'c', value: '32' }).result, 0);
  assert.equal(convertUnits({ category: 'temperature', from: 'c', to: 'k', value: '0' }).result, 273.15);
  assert.equal(convertUnits({ category: 'data', from: 'mb', to: 'gb', value: '2500' }).result, 2.5);
  assert.equal(convertUnits({ category: 'data', from: 'gib', to: 'mib', value: '1' }).result, 1024);
  assert.equal(convertUnits({ category: 'data', from: 'b', to: 'bit', value: '1' }).result, 8);
  assert.equal(convertUnits({ category: 'speed', from: 'ms', to: 'kmh', value: '10' }).display, '36');
  assert.equal(convertUnits({ category: 'area', from: 'ha', to: 'm2', value: '1' }).result, 10000);
  assert.equal(convertUnits({ category: 'volume', from: 'gal-us', to: 'l', value: '1' }).display, '3.785411784');
  assert.equal(convertUnits({ category: 'length', from: 'mi', to: 'km', value: '1' }).display, '1.609344');
});

test('units: every unit round-trips within every category', () => {
  for (const category of UNIT_CATEGORIES) {
    for (const from of category.units) {
      for (const to of category.units) {
        const there = convertValue(category.id, from.id, to.id, 12.5);
        const back = convertValue(category.id, to.id, from.id, there);
        assert.ok(Math.abs(back - 12.5) / 12.5 < 1e-9, `${category.id}: ${from.id} -> ${to.id} -> ${from.id} = ${back}`);
      }
    }
  }
});

test('units: validation and edge cases', () => {
  assert.ok(convertUnits({ category: 'nope', from: 'm', to: 'km', value: '1' }).errors.form);
  assert.ok(convertUnits({ category: 'length', from: 'zzz', to: 'km', value: '1' }).errors.from);
  assert.ok(convertUnits({ category: 'length', from: 'm', to: 'zzz', value: '1' }).errors.to);
  assert.ok(convertUnits({ category: 'length', from: 'm', to: 'km', value: '' }).errors.value);
  assert.ok(convertUnits({ category: 'length', from: 'm', to: 'km', value: 'abc' }).errors.value);
  assert.match(convertUnits({ category: 'length', from: 'm', to: 'km', value: '-1' }).errors.value, /cannot be negative/);
  assert.ok(convertUnits({ category: 'temperature', from: 'c', to: 'f', value: '-300' }).errors.value);
  assert.equal(convertUnits({ category: 'temperature', from: 'c', to: 'f', value: '-40' }).result, -40);
  assert.ok(convertUnits({ category: 'temperature', from: 'k', to: 'c', value: '-1' }).errors.value);
  const same = convertUnits({ category: 'length', from: 'm', to: 'm', value: '5' });
  assert.equal(same.sameUnit, true);
  assert.equal(same.result, 5);
  const zero = convertUnits({ category: 'length', from: 'm', to: 'km', value: '0' });
  assert.equal(zero.display, '0');
  const big = convertUnits({ category: 'data', from: 'pb', to: 'bit', value: '999999999999999' });
  assert.equal(big.ok, true);
  assertClean(big);
  assert.equal(convertValue('length', 'm', 'km', Infinity), null);
});
