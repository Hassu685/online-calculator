import Link from 'next/link';
import ProsePage from '@/components/ProsePage';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

const DESCRIPTION = `About ${siteConfig.name}: free online calculators built to be accurate, easy to read and quick to use on any device.`;

export const metadata = buildMetadata({ title: 'About', description: DESCRIPTION, path: '/about', absoluteTitle: false });

export default function AboutPage() {
  return (
    <ProsePage
      title="About"
      path="/about"
      description={DESCRIPTION}
      lead={`${siteConfig.name} is a collection of free online calculators and tools for everyday numbers.`}
    >
      <h2>What we are building</h2>
      <p>
        Most people only need a calculator once in a while: a percentage, a loan payment, an exact age, a unit conversion. The aim here is to make each of those quick, clear and trustworthy, without ads in the way of the tool or an account to create.
      </p>
      <p>
        We are starting with ten calculators covering math, finance, health, students, dates, business and unit conversion. You can browse them all on the <Link href="/calculators">calculators page</Link>. More tools and guides will be added over time.
      </p>

      <h2>How the calculators work</h2>
      <ul>
        <li><strong>Calculations happen in your browser.</strong> The numbers you enter are not sent to a server to be worked out.</li>
        <li><strong>The working is shown.</strong> Each calculator page includes the formula, the steps and a worked example, so you can check the result yourself.</li>
        <li><strong>Edge cases are handled.</strong> Empty fields, zero, negative numbers, invalid dates and very large values produce a helpful message instead of a confusing result.</li>
        <li><strong>Assumptions are stated.</strong> Where methods differ, such as grade scales or CGPA to percentage conversion, the page tells you which method is used and lets you choose where it makes sense.</li>
      </ul>

      <h2>What the results are for</h2>
      <p>
        Results are meant for general information and quick estimates. They are not professional medical, financial or legal advice, and they do not replace official figures from your school, lender or employer. Read the <Link href="/disclaimer">disclaimer</Link> for more.
      </p>

      <h2>Get in touch</h2>
      <p>
        Found a mistake, or want to suggest a calculator? Please use the <Link href="/contact">contact page</Link>. Corrections are welcome.
      </p>
    </ProsePage>
  );
}
