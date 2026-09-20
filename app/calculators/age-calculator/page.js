import CalculatorLayout from '@/components/CalculatorLayout';
import AgeCalculator from '@/components/calculators/AgeCalculator';
import { getCalculator } from '@/lib/registry';
import { buildCalculatorMetadata } from '@/lib/seo';

const SLUG = 'age-calculator';

export const metadata = buildCalculatorMetadata(SLUG);

export default function Page() {
  return (
    <CalculatorLayout calc={getCalculator(SLUG)}>
      <AgeCalculator />
    </CalculatorLayout>
  );
}
