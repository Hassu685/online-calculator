import CalculatorLayout from '@/components/CalculatorLayout';
import ProfitMarginCalculator from '@/components/calculators/ProfitMarginCalculator';
import { getCalculator } from '@/lib/registry';
import { buildCalculatorMetadata } from '@/lib/seo';

const SLUG = 'profit-margin-calculator';

export const metadata = buildCalculatorMetadata(SLUG);

export default function Page() {
  return (
    <CalculatorLayout calc={getCalculator(SLUG)}>
      <ProfitMarginCalculator />
    </CalculatorLayout>
  );
}
