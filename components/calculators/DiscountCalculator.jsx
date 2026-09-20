'use client';

import CalculatorForm from '../CalculatorForm';
import CalculatorInput from '../CalculatorInput';
import { ResultRows, ResultValue } from '../CalculatorResult';
import useCalculatorForm from './useCalculatorForm';
import { calculateDiscount } from '@/lib/calculators/discount';
import { formatFixed, formatNumber } from '@/lib/format';

export default function DiscountCalculator() {
  const form = useCalculatorForm({ initialValues: { price: '', discount: '', tax: '' }, calculate: calculateDiscount });
  const { values, errors, setValue } = form;

  return (
    <CalculatorForm
      form={form}
      title="Enter the price and discount"
      emptyText="Enter a price and a discount percentage, then select Calculate."
      renderResult={(r) => (
        <>
          <ResultValue
            label={r.hasTax ? 'Final price including tax' : 'Sale price'}
            value={formatFixed(r.hasTax ? r.total : r.salePrice)}
            sub={`You save ${formatFixed(r.amountSaved)}`}
          />
          <ResultRows
            rows={[
              { label: 'Original price', value: formatFixed(r.originalPrice) },
              { label: `Discount (${formatNumber(r.discountPercent, { maxDecimals: 4 })}%)`, value: `−${formatFixed(r.discountAmount)}` },
              { label: 'Sale price', value: formatFixed(r.salePrice), strong: !r.hasTax },
              r.hasTax && { label: `Tax (${formatNumber(r.taxPercent, { maxDecimals: 4 })}%)`, value: `+${formatFixed(r.taxAmount)}` },
              r.hasTax && { label: 'Final price', value: formatFixed(r.total), strong: true },
              { label: 'Amount saved', value: formatFixed(r.amountSaved) },
            ]}
          />
        </>
      )}
    >
      <CalculatorInput id="disc-price" label="Original price" value={values.price} onChange={(v) => setValue('price', v)} error={errors.price} placeholder="100" />
      <CalculatorInput id="disc-percent" label="Discount" suffix="%" value={values.discount} onChange={(v) => setValue('discount', v)} error={errors.discount} placeholder="20" />
      <CalculatorInput id="disc-tax" label="Tax rate" suffix="%" optional value={values.tax} onChange={(v) => setValue('tax', v)} error={errors.tax} hint="Sales tax or VAT, applied after the discount." placeholder="0" />
    </CalculatorForm>
  );
}
