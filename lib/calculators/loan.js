// Fixed-rate amortising loan: monthly payment, total paid and total interest.
import { roundTo } from '../format.js';
import { fail, readFields } from './shared.js';

const MAX_TERM_MONTHS = 600; // 50 years

/** Monthly payment for principal P, annual rate (percent) and n monthly payments. */
export function monthlyPayment(principal, annualRatePercent, months) {
  const r = annualRatePercent / 100 / 12;
  if (r === 0) return principal / months;
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

/**
 * @param {{ amount: string, rate: string, term: string, termUnit: 'years'|'months' }} input
 */
export function calculateLoan({ amount, rate, term, termUnit = 'years' }) {
  const { values, errors, hasErrors } = readFields({
    amount: [amount, { label: 'loan amount', positive: true }],
    rate: [rate, { label: 'interest rate', min: 0, max: 100 }],
    term: [term, { label: 'loan term', positive: true }],
  });
  if (hasErrors) return fail(errors);

  const months = Math.round(termUnit === 'months' ? values.term : values.term * 12);
  if (months < 1) return fail({ term: 'Loan term must be at least one month.' });
  if (months > MAX_TERM_MONTHS) return fail({ term: 'Loan term must be 50 years (600 months) or less.' });

  const payment = roundTo(monthlyPayment(values.amount, values.rate, months), 2);
  const summed = roundTo(payment * months, 2);
  // Rounding each payment to cents can leave the total a few cents under the
  // amount borrowed (for example a 0% loan split three ways). Never show that.
  const totalPayment = Math.max(summed, roundTo(values.amount, 2));
  const totalInterest = roundTo(totalPayment - values.amount, 2);
  const interestShare = totalPayment > 0 ? roundTo((totalInterest / totalPayment) * 100, 1) : 0;

  const notes = [];
  if (summed < totalPayment) {
    notes.push('Payments are rounded to the nearest cent, so the final payment may differ by a few cents.');
  }

  return {
    ok: true,
    principal: values.amount,
    annualRate: values.rate,
    months,
    monthlyPayment: payment,
    totalPayment,
    totalInterest,
    interestShare,
    principalShare: roundTo(100 - interestShare, 1),
    notes,
  };
}
