import CalculatorLayout from '@/components/CalculatorLayout';
import BmiCalculator from '@/components/calculators/BmiCalculator';
import { getCalculator } from '@/lib/registry';
import { buildCalculatorMetadata } from '@/lib/seo';

const SLUG = 'bmi-calculator';

export const metadata = buildCalculatorMetadata(SLUG);

export default function Page() {
  return (
    <CalculatorLayout calc={getCalculator(SLUG)}>
      <BmiCalculator />
    </CalculatorLayout>
  );
}
