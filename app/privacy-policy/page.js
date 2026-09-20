import Link from 'next/link';
import ProsePage from '@/components/ProsePage';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

const DESCRIPTION = `How ${siteConfig.name} handles information: calculator inputs stay in your browser, and we do not require accounts.`;

export const metadata = buildMetadata({ title: 'Privacy Policy', description: DESCRIPTION, path: '/privacy-policy', absoluteTitle: false });

export default function PrivacyPolicyPage() {
  return (
    <ProsePage
      title="Privacy Policy"
      path="/privacy-policy"
      description={DESCRIPTION}
      updated={siteConfig.lastUpdated}
      lead={`This policy explains what information ${siteConfig.name} handles when you use the website.`}
    >
      <h2>Calculator inputs</h2>
      <p>
        The calculators run in your browser. The numbers, dates and other values you enter are used to show your result on your own device and are not sent to our servers or stored in a database.
      </p>

      <h2>Information stored on your device</h2>
      <p>
        If you choose a light or dark theme, your choice is saved in your browser’s local storage so the site can remember it. This stays on your device, and you can clear it at any time from your browser settings.
      </p>

      <h2>Information you send us</h2>
      <p>
        If you contact us, we receive the details you choose to provide, such as your name, email address and message. We use them only to respond to you and to improve the website. Please do not send passwords or sensitive personal information.
      </p>

      <h2>Server logs and hosting</h2>
      <p>
        Like most websites, the hosting provider may automatically record technical information when pages are requested, such as IP address, browser type and the time of the request. This is used to deliver the site, keep it secure and understand general traffic.
      </p>

      <h2>Accounts, cookies and advertising</h2>
      <p>
        The website does not currently offer user accounts, and it does not use advertising or tracking cookies. If this changes, for example by adding analytics or advertising, this policy will be updated before those features are introduced and, where required, you will be asked for consent.
      </p>

      <h2>Third-party links</h2>
      <p>
        Pages may link to other websites. We are not responsible for the content or privacy practices of other sites.
      </p>

      <h2>Children</h2>
      <p>
        The website is a general-audience tool and is not directed at children under 13. We do not knowingly collect personal information from children.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us what information we hold about you, or ask us to delete it, by using the <Link href="/contact">contact page</Link>.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top shows when it was last changed.
      </p>
    </ProsePage>
  );
}
