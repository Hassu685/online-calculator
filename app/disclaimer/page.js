import ProsePage from '@/components/ProsePage';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

const DESCRIPTION = `${siteConfig.name} calculators are for general information only and do not provide medical, financial, legal or other professional advice.`;

export const metadata = buildMetadata({ title: 'Disclaimer', description: DESCRIPTION, path: '/disclaimer', absoluteTitle: false });

export default function DisclaimerPage() {
  return (
    <ProsePage
      title="Disclaimer"
      path="/disclaimer"
      description={DESCRIPTION}
      updated={siteConfig.lastUpdated}
      lead="The calculators and content on this website are provided for general information and convenience."
    >
      <h2>General information only</h2>
      <p>
        Results are estimates based on the values you enter and on standard formulas. They are not guaranteed to be accurate, complete or suitable for any particular purpose.
      </p>

      <h2>Health calculators</h2>
      <p>
        The BMI calculator is for informational purposes. It does not provide a medical diagnosis or professional medical advice. BMI has limits: it does not measure body fat, and it is not designed for children, teenagers or pregnant women. Speak to a doctor or qualified health professional about your health.
      </p>

      <h2>Finance and business calculators</h2>
      <p>
        The loan, discount and profit margin calculators give estimates only. They do not include fees, taxes, insurance or other charges that may apply, and they are not financial advice, an offer of credit or a recommendation. Your lender, seller or accountant may calculate figures differently.
      </p>

      <h2>Student calculators</h2>
      <p>
        Institutions use different grade scales and rules, including for CGPA to percentage conversion. The GPA and CGPA calculators use the scale or method shown on the page. Official results always come from your institution.
      </p>

      <h2>Dates and conversions</h2>
      <p>
        Date results use calendar dates without time zones. Some organisations and cultures count age or elapsed time differently, so check the rule that applies to you. Unit conversions use standard definitions and are shown to a limited number of digits.
      </p>

      <h2>Use at your own risk</h2>
      <p>
        You use the website and its results at your own risk. For important decisions, confirm the figures with an official source or a qualified professional.
      </p>
    </ProsePage>
  );
}
