import Breadcrumbs from './Breadcrumbs';
import JsonLd from './JsonLd';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

/** Layout for text pages (About, Contact, legal pages). */
export default function ProsePage({ title, lead, path, description, updated, children }) {
  return (
    <div className="container container--narrow page">
      <JsonLd
        data={[
          webPageJsonLd({ name: title, description, path }),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: title, path }]),
        ]}
      />
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: title }]} />
      <header className="page-header">
        <h1 className="page-title">{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
        {updated && <p className="page-updated">Last updated: {updated}</p>}
      </header>
      <div className="prose">{children}</div>
    </div>
  );
}
