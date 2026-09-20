import CalculatorLayout from '@/components/CalculatorLayout';
import CgpaCalculator from '@/components/calculators/CgpaCalculator';
import { getCalculator } from '@/lib/registry';
import { buildCalculatorMetadata } from '@/lib/seo';

const SLUG = 'cgpa-calculator';

export const metadata = buildCalculatorMetadata(SLUG);

export default function Page() {
  return (
    <CalculatorLayout calc={getCalculator(SLUG)}>
      <CgpaCalculator />
    </CalculatorLayout>
  );
}
