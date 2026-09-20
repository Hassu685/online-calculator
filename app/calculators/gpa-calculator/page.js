import CalculatorLayout from '@/components/CalculatorLayout';
import GpaCalculator from '@/components/calculators/GpaCalculator';
import { getCalculator } from '@/lib/registry';
import { buildCalculatorMetadata } from '@/lib/seo';

const SLUG = 'gpa-calculator';

export const metadata = buildCalculatorMetadata(SLUG);

export default function Page() {
  return (
    <CalculatorLayout calc={getCalculator(SLUG)}>
      <GpaCalculator />
    </CalculatorLayout>
  );
}
