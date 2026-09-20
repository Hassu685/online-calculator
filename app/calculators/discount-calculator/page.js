import CalculatorLayout from '@/components/CalculatorLayout';
import DiscountCalculator from '@/components/calculators/DiscountCalculator';
import { getCalculator } from '@/lib/registry';
import { buildCalculatorMetadata } from '@/lib/seo';

const SLUG = 'discount-calculator';

export const metadata = buildCalculatorMetadata(SLUG);

export default function Page() {
  return (
    <CalculatorLayout calc={getCalculator(SLUG)}>
      <DiscountCalculator />
    </CalculatorLayout>
  );
}
