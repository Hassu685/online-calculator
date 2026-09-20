import CalculatorLayout from '@/components/CalculatorLayout';
import UnitConverter from '@/components/calculators/UnitConverter';
import { getCalculator } from '@/lib/registry';
import { buildCalculatorMetadata } from '@/lib/seo';

const SLUG = 'unit-converter';

export const metadata = buildCalculatorMetadata(SLUG);

export default function Page() {
  return (
    <CalculatorLayout calc={getCalculator(SLUG)}>
      <UnitConverter />
    </CalculatorLayout>
  );
}
