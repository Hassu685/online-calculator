'use client';

import CalculatorForm from '../CalculatorForm';
import CalculatorInput from '../CalculatorInput';
import { ResultRows, ResultValue } from '../CalculatorResult';
import useCalculatorForm from './useCalculatorForm';
import { calculateAge } from '@/lib/calculators/age';
import { todayISO } from '@/lib/dateUtils';
import { formatNumber } from '@/lib/format';

const plural = (n, word) => `${formatNumber(n, { maxDecimals: 0 })} ${word}${n === 1 ? '' : 's'}`;

export default function AgeCalculator() {
  const form = useCalculatorForm({
    initialValues: { dob: '', asOf: '' },
    clientDefaults: () => ({ asOf: todayISO() }),
    calculate: calculateAge,
  });
  const { values, errors, setValue } = form;

  return (
    <CalculatorForm
      form={form}
      title="Enter your dates"
      emptyText="Enter a date of birth and select Calculate to see your exact age."
      renderResult={(r) => {
        const next = r.nextBirthday;
        return (
          <>
            <ResultValue
              label="Age"
              value={`${plural(r.years, 'year')}, ${plural(r.months, 'month')}, ${plural(r.days, 'day')}`}
              sub={`On ${r.asOfLabel}`}
            />
            <ResultRows
              rows={[
                { label: 'Total months', value: formatNumber(r.totalMonths, { maxDecimals: 0 }) },
                { label: 'Total weeks', value: formatNumber(r.totalWeeks, { maxDecimals: 0 }) },
                { label: 'Total days', value: formatNumber(r.totalDays, { maxDecimals: 0 }) },
                { label: 'Born on', value: `${r.bornOn.weekday}, ${r.bornOn.label}` },
                {
                  label: 'Next birthday',
                  value: `${next.weekday}, ${next.label}`,
                },
                {
                  label: next.daysUntil === 0 ? 'Birthday' : 'Days until then',
                  value:
                    next.daysUntil === 0
                      ? 'On the calculation date'
                      : `${plural(next.daysUntil, 'day')} (${plural(next.monthsUntil, 'month')}, ${plural(next.remainderDays, 'day')})`,
                },
                { label: 'Turning', value: formatNumber(next.turningAge, { maxDecimals: 0 }) },
              ]}
            />
          </>
        );
      }}
    >
      <CalculatorInput
        id="age-dob"
        label="Date of birth"
        type="date"
        value={values.dob}
        onChange={(v) => setValue('dob', v)}
        error={errors.dob}
        min="0001-01-01"
        max={values.asOf || undefined}
      />
      <CalculatorInput
        id="age-asof"
        label="Calculate age on"
        type="date"
        value={values.asOf}
        onChange={(v) => setValue('asOf', v)}
        error={errors.asOf}
        hint="Defaults to today. Change it to work out an age on another date."
        min="0001-01-01"
      />
    </CalculatorForm>
  );
}
