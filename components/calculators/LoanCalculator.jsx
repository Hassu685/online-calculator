'use client';

import CalculatorForm from '../CalculatorForm';
import CalculatorInput from '../CalculatorInput';
import { SegmentedControl } from '../FormControls';
import { ResultNotes, ResultRows, ResultValue } from '../CalculatorResult';
import useCalculatorForm from './useCalculatorForm';
import { calculateLoan } from '@/lib/calculators/loan';
import { formatFixed, formatNumber } from '@/lib/format';

const INITIAL = { amount: '', rate: '', term: '', termUnit: 'years' };

export default function LoanCalculator() {
  const form = useCalculatorForm({ initialValues: INITIAL, calculate: calculateLoan });
  const { values, errors, setValue } = form;

  return (
    <CalculatorForm
      form={form}
      title="Enter your loan details"
      emptyText="Enter the loan amount, interest rate and term, then select Calculate."
      renderResult={(r) => (
        <>
          <ResultValue label="Estimated monthly payment" value={formatFixed(r.monthlyPayment)} sub={`For ${formatNumber(r.months, { maxDecimals: 0 })} months`} />
          <ResultRows
            rows={[
              { label: 'Loan amount', value: formatFixed(r.principal) },
              { label: 'Total interest', value: formatFixed(r.totalInterest) },
              { label: 'Total payment', value: formatFixed(r.totalPayment), strong: true },
            ]}
          />
          <div className="split-bar" role="img" aria-label={`${r.principalShare}% of your payments repay the loan amount and ${r.interestShare}% is interest.`}>
            <div className="split-bar__track">
              <span className="split-bar__principal" style={{ width: `${r.principalShare}%` }} />
              <span className="split-bar__interest" style={{ width: `${r.interestShare}%` }} />
            </div>
            <p className="split-bar__legend" aria-hidden="true">
              <span><i className="dot dot--principal" /> Principal {formatNumber(r.principalShare, { maxDecimals: 1 })}%</span>
              <span><i className="dot dot--interest" /> Interest {formatNumber(r.interestShare, { maxDecimals: 1 })}%</span>
            </p>
          </div>
          <ResultNotes notes={[...r.notes, 'An estimate for a fixed-rate loan. Fees, insurance and taxes are not included.']} />
        </>
      )}
    >
      <CalculatorInput id="loan-amount" label="Loan amount" value={values.amount} onChange={(v) => setValue('amount', v)} error={errors.amount} placeholder="10000" />
      <CalculatorInput id="loan-rate" label="Annual interest rate" suffix="%" value={values.rate} onChange={(v) => setValue('rate', v)} error={errors.rate} placeholder="6.5" />
      <div className="form__row form__row--term">
        <CalculatorInput id="loan-term" label="Loan term" value={values.term} onChange={(v) => setValue('term', v)} error={errors.term} placeholder={values.termUnit === 'years' ? '3' : '36'} />
        <SegmentedControl
          legend="Term unit"
          name="loan-term-unit"
          value={values.termUnit}
          onChange={(v) => setValue('termUnit', v)}
          options={[{ value: 'years', label: 'Years' }, { value: 'months', label: 'Months' }]}
        />
      </div>
    </CalculatorForm>
  );
}
