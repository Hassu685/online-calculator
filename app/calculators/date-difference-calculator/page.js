import CalculatorLayout from '@/components/CalculatorLayout';
import DateDifferenceCalculator from '@/components/calculators/DateDifferenceCalculator';
import { getCalculator } from '@/lib/registry';
import { buildCalculatorMetadata } from '@/lib/seo';

const SLUG = 'date-difference-calculator';

export const metadata = buildCalculatorMetadata(SLUG);

export default function Page() {
  return (
    <CalculatorLayout calc={getCalculator(SLUG)}>
      <DateDifferenceCalculator />
    </CalculatorLayout>
  );
}
