import CalculatorLayout from '@/components/CalculatorLayout';
import PercentageCalculator from '@/components/calculators/PercentageCalculator';
import { getCalculator } from '@/lib/registry';
import { buildCalculatorMetadata } from '@/lib/seo';

const SLUG = 'percentage-calculator';

export const metadata = buildCalculatorMetadata(SLUG);

export default function Page() {
  return (
    <CalculatorLayout calc={getCalculator(SLUG)}>
      <PercentageCalculator />
    </CalculatorLayout>
  );
}
