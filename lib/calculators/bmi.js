// Body Mass Index (adults). Informational only - not medical advice.
import { formatNumber, roundTo } from '../format.js';
import { fail, readNumber } from './shared.js';

export const CM_PER_INCH = 2.54;
export const KG_PER_LB = 0.45359237;

export const BMI_CATEGORIES = [
  { id: 'underweight', label: 'Underweight', min: 0, max: 18.5, range: 'Below 18.5' },
  { id: 'normal', label: 'Healthy weight', min: 18.5, max: 25, range: '18.5 – 24.9' },
  { id: 'overweight', label: 'Overweight', min: 25, max: 30, range: '25.0 – 29.9' },
  { id: 'obese1', label: 'Obesity (class 1)', min: 30, max: 35, range: '30.0 – 34.9' },
  { id: 'obese2', label: 'Obesity (class 2)', min: 35, max: 40, range: '35.0 – 39.9' },
  { id: 'obese3', label: 'Obesity (class 3)', min: 40, max: Infinity, range: '40.0 and above' },
];

const EXPLANATIONS = {
  underweight:
    'A BMI below 18.5 falls in the underweight range for adults. BMI does not show why, so a doctor is the right person to ask if you are concerned.',
  normal:
    'A BMI from 18.5 to 24.9 falls in the healthy weight range for adults. BMI is one general indicator and does not measure body fat, fitness or overall health.',
  overweight:
    'A BMI from 25.0 to 29.9 falls in the overweight range for adults. BMI can read high for people with a lot of muscle, so it is best treated as a starting point for a conversation with a health professional.',
  obese1:
    'A BMI from 30.0 to 34.9 falls in the class 1 obesity range for adults. A doctor can look at your wider health picture, which BMI alone cannot show.',
  obese2:
    'A BMI from 35.0 to 39.9 falls in the class 2 obesity range for adults. A doctor can help you understand what this means for you and what support is available.',
  obese3:
    'A BMI of 40.0 or above falls in the class 3 obesity range for adults. A doctor can help you understand what this means for you and what support is available.',
};

export function categoryForBmi(bmi) {
  return BMI_CATEGORIES.find((c) => bmi >= c.min && bmi < c.max) || BMI_CATEGORIES[BMI_CATEGORIES.length - 1];
}

export function bmiFromMetric(weightKg, heightCm) {
  const meters = heightCm / 100;
  return weightKg / (meters * meters);
}

/**
 * @param {object} input
 * @param {'cm'|'ftin'} input.heightUnit
 * @param {'kg'|'lb'} input.weightUnit
 * @param {string} input.heightCm
 * @param {string} input.heightFt
 * @param {string} input.heightIn
 * @param {string} input.weight
 */
export function calculateBmi(input) {
  const { heightUnit = 'cm', weightUnit = 'kg' } = input;
  const errors = {};
  let heightCm = NaN;

  if (heightUnit === 'ftin') {
    const ft = readNumber(input.heightFt, { label: 'height in feet', min: 0, max: 8, integer: true });
    const inch = readNumber(input.heightIn, { label: 'height in inches', min: 0, max: 11.99, optional: true });
    if (ft.error) errors.heightFt = ft.error;
    if (inch.error) errors.heightIn = inch.error;
    if (!ft.error && !inch.error) {
      heightCm = (ft.value * 12 + inch.value) * CM_PER_INCH;
    }
  } else {
    const cm = readNumber(input.heightCm, { label: 'height in centimetres', positive: true });
    if (cm.error) errors.heightCm = cm.error;
    else heightCm = cm.value;
  }
  if (Number.isFinite(heightCm) && (heightCm < 50 || heightCm > 275)) {
    const key = heightUnit === 'ftin' ? 'heightFt' : 'heightCm';
    errors[key] = 'Please enter a height between about 50 cm (1 ft 8 in) and 275 cm (9 ft).';
    heightCm = NaN;
  }

  const w = readNumber(input.weight, { label: `weight in ${weightUnit === 'lb' ? 'pounds' : 'kilograms'}`, positive: true });
  let weightKg = NaN;
  if (w.error) errors.weight = w.error;
  else {
    weightKg = weightUnit === 'lb' ? w.value * KG_PER_LB : w.value;
    if (weightKg < 2 || weightKg > 700) {
      errors.weight = 'Please enter a weight between about 2 kg (4.4 lb) and 700 kg (1,543 lb).';
      weightKg = NaN;
    }
  }

  if (Object.keys(errors).length) return fail(errors);

  const raw = bmiFromMetric(weightKg, heightCm);
  const bmi = roundTo(raw, 1); // categorise the value the visitor actually sees
  const category = categoryForBmi(bmi);

  const meters = heightCm / 100;
  const lowKg = 18.5 * meters * meters;
  const highKg = 24.9 * meters * meters;
  const toDisplay = (kg) => (weightUnit === 'lb' ? kg / KG_PER_LB : kg);

  return {
    ok: true,
    bmi,
    category,
    explanation: EXPLANATIONS[category.id],
    heightCm: roundTo(heightCm, 1),
    weightKg: roundTo(weightKg, 2),
    healthyRange: {
      low: roundTo(toDisplay(lowKg), 1),
      high: roundTo(toDisplay(highKg), 1),
      unit: weightUnit === 'lb' ? 'lb' : 'kg',
      text: `${formatNumber(toDisplay(lowKg), { maxDecimals: 1 })} – ${formatNumber(toDisplay(highKg), { maxDecimals: 1 })} ${weightUnit === 'lb' ? 'lb' : 'kg'}`,
    },
    // 0-100 position on a scale that runs from BMI 15 to BMI 40.
    markerPercent: Math.min(100, Math.max(0, ((bmi - 15) / (40 - 15)) * 100)),
  };
}
