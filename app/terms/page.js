import Link from 'next/link';
import ProsePage from '@/components/ProsePage';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

const DESCRIPTION = `The terms for using ${siteConfig.name}: acceptable use, accuracy of results and limits of liability.`;

export const metadata = buildMetadata({ title: 'Terms of Use', description: DESCRIPTION, path: '/terms', absoluteTitle: false });

export default function TermsPage() {
  return (
    <ProsePage
      title="Terms"
      path="/terms"
      description={DESCRIPTION}
      updated={siteConfig.lastUpdated}
      lead={`By using ${siteConfig.name} you agree to these terms. If you do not agree, please do not use the website.`}
    >
      <h2>Using the website</h2>
      <p>
        You may use the calculators and content for personal, educational and business purposes. Please do not misuse the website, for example by attempting to disrupt it, gain unauthorised access, or use automated tools to place an unreasonable load on it.
      </p>

      <h2>Accuracy of results</h2>
      <p>
        We work to make the calculators accurate and to explain the formulas and assumptions they use. However, results are estimates provided for general information, and they may differ from figures produced by your school, lender, employer, government body or another authority. You are responsible for checking that a result is suitable for your purpose.
      </p>

      <h2>No professional advice</h2>
      <p>
        Nothing on this website is medical, financial, legal, tax or other professional advice. See the <Link href="/disclaimer">disclaimer</Link> for more detail.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The website’s text, design and code are owned by the site operator or used under licence. You may link to any page, and you may quote short extracts with attribution. You may not copy the website or its content in bulk without permission.
      </p>

      <h2>Availability</h2>
      <p>
        We aim to keep the website available, but we do not guarantee that it will always be uninterrupted or error free. We may change, suspend or remove any part of it at any time.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, the website is provided “as is”, and the site operator is not liable for any loss or damage arising from your use of, or reliance on, the website or its results. Nothing in these terms limits liability that cannot be limited by law.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. Continuing to use the website after a change means you accept the updated terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent through the <Link href="/contact">contact page</Link>.
      </p>
    </ProsePage>
  );
}
