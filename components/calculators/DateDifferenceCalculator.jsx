'use client';

import CalculatorForm from '../CalculatorForm';
import CalculatorInput from '../CalculatorInput';
import { Checkbox } from '../FormControls';
import { ResultNotes, ResultRows, ResultValue } from '../CalculatorResult';
import useCalculatorForm from './useCalculatorForm';
import { calculateDateDifference } from '@/lib/calculators/dateDifference';
import { todayISO } from '@/lib/dateUtils';
import { formatNumber } from '@/lib/format';

const num = (n) => formatNumber(n, { maxDecimals: 0 });
const plural = (n, word) => `${num(n)} ${word}${n === 1 ? '' : 's'}`;

export default function DateDifferenceCalculator() {
  const form = useCalculatorForm({
    initialValues: { start: '', end: '', includeEnd: false },
    clientDefaults: () => ({ end: todayISO() }),
    calculate: calculateDateDifference,
  });
  const { values, errors, setValue } = form;

  return (
    <CalculatorForm
      form={form}
      title="Choose two dates"
      emptyText="Choose a start date and an end date, then select Calculate."
      renderResult={(r) => {
        const notes = [];
        if (r.reversed) notes.push(`Your end date is before your start date, so the dates were swapped: ${r.earlierLabel} to ${r.laterLabel}.`);
        if (r.sameDate) notes.push('Both dates are the same day, so the difference is zero days.');
        if (r.includeEnd) notes.push('The end date is counted as a full day.');
        return (
          <>
            <ResultValue label="Difference" value={plural(r.totalDays, 'day')} sub={`${r.earlierLabel} to ${r.laterLabel}`} />
            <ResultRows
              rows={[
                { label: 'Years, months and days', value: `${plural(r.years, 'year')}, ${plural(r.months, 'month')}, ${plural(r.days, 'day')}`, strong: true },
                { label: 'Weeks and days', value: `${plural(r.weeks, 'week')}, ${plural(r.remainingDays, 'day')}` },
                { label: 'Whole months', value: num(r.totalMonths) },
                { label: 'Total days', value: num(r.totalDays) },
              ]}
            />
            <ResultNotes notes={notes} />
          </>
        );
      }}
    >
      <CalculatorInput id="dd-start" label="Start date" type="date" value={values.start} onChange={(v) => setValue('start', v)} error={errors.start} min="0001-01-01" />
      <CalculatorInput id="dd-end" label="End date" type="date" value={values.end} onChange={(v) => setValue('end', v)} error={errors.end} hint="Defaults to today." min="0001-01-01" />
      <Checkbox
        id="dd-include"
        label="Include the end date in the count"
        checked={values.includeEnd}
        onChange={(v) => setValue('includeEnd', v)}
        hint="Counts both the first and the last day, for example a hotel stay counted by day."
      />
    </CalculatorForm>
  );
}
