import ContactForm from '@/components/ContactForm';
import ProsePage from '@/components/ProsePage';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

const DESCRIPTION = `Contact ${siteConfig.name} to report a mistake, ask a question or suggest a new calculator.`;

export const metadata = buildMetadata({ title: 'Contact', description: DESCRIPTION, path: '/contact', absoluteTitle: false });

export default function ContactPage() {
  return (
    <ProsePage
      title="Contact"
      path="/contact"
      description={DESCRIPTION}
      lead="Found a mistake, have a question or want to suggest a calculator? Send a message using the form below."
    >
      <ContactForm contactEmail={siteConfig.contactEmail} />
      <p className="prose-note">
        Please do not include passwords or sensitive personal information in your message.
      </p>
    </ProsePage>
  );
}
