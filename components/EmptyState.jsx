import { SearchX } from 'lucide-react';

/** `as` sets the heading level (h1-h3) so the page outline stays valid wherever it is used. */
export default function EmptyState({ title, message, children, icon: IconComponent = SearchX, as: Heading = 'h3' }) {
  return (
    <div className="state">
      <IconComponent size={28} aria-hidden="true" />
      <Heading className="state__title">{title}</Heading>
      {message && <p className="state__text">{message}</p>}
      {children}
    </div>
  );
}
