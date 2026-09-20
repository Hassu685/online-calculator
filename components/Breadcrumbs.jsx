import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

/** items: [{ name, href? }] - the last item is the current page and is not a link. */
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.name}>
              {isLast || !item.href ? (
                <span aria-current={isLast ? 'page' : undefined}>{item.name}</span>
              ) : (
                <Link href={item.href}>{item.name}</Link>
              )}
              {!isLast && <ChevronRight size={14} aria-hidden="true" className="breadcrumbs__sep" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
