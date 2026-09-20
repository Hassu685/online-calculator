import CalculatorLayout from '@/components/CalculatorLayout';
import LoanCalculator from '@/components/calculators/LoanCalculator';
import { getCalculator } from '@/lib/registry';
import { buildCalculatorMetadata } from '@/lib/seo';

const SLUG = 'loan-calculator';

export const metadata = buildCalculatorMetadata(SLUG);

export default function Page() {
  return (
    <CalculatorLayout calc={getCalculator(SLUG)}>
      <LoanCalculator />
    </CalculatorLayout>
  );
}
