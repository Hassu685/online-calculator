'use client';

import CalculatorForm from '../CalculatorForm';
import CalculatorInput from '../CalculatorInput';
import { ResultNotes, ResultRows, ResultValue } from '../CalculatorResult';
import useCalculatorForm from './useCalculatorForm';
import { calculateProfitMargin } from '@/lib/calculators/profitMargin';
import { formatFixed, formatPercent } from '@/lib/format';

export default function ProfitMarginCalculator() {
  const form = useCalculatorForm({ initialValues: { revenue: '', cost: '' }, calculate: calculateProfitMargin });
  const { values, errors, setValue } = form;

  return (
    <CalculatorForm
      form={form}
      title="Enter revenue and cost"
      emptyText="Enter your revenue and cost, then select Calculate to see profit, margin and markup."
      renderResult={(r) => (
        <>
          <ResultValue
            label={r.isLoss ? 'Loss' : r.isBreakEven ? 'Profit (break even)' : 'Profit'}
            value={formatFixed(r.profit)}
            tone={r.isLoss ? 'down' : undefined}
          />
          <ResultRows
            rows={[
              { label: 'Revenue', value: formatFixed(r.revenue) },
              { label: 'Cost', value: formatFixed(r.cost) },
              { label: 'Profit margin', value: formatPercent(r.marginPercent), strong: true },
              { label: 'Markup', value: r.markupPercent === null ? 'Not defined when cost is zero' : formatPercent(r.markupPercent), strong: true },
            ]}
          />
          <ResultNotes
            notes={[
              'Margin is profit as a share of revenue. Markup is profit as a share of cost.',
              ...(r.isLoss ? ['Cost is higher than revenue, so this is a loss.'] : []),
            ]}
          />
        </>
      )}
    >
      <CalculatorInput id="pm-revenue" label="Revenue (selling price)" value={values.revenue} onChange={(v) => setValue('revenue', v)} error={errors.revenue} placeholder="100" />
      <CalculatorInput id="pm-cost" label="Cost" value={values.cost} onChange={(v) => setValue('cost', v)} error={errors.cost} placeholder="60" />
    </CalculatorForm>
  );
}
