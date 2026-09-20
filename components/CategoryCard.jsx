import Link from 'next/link';
import Icon from './Icon';

/** Category tile. Categories without any published calculator are shown but not linked. */
export default function CategoryCard({ category, useLabel = false }) {
  const countText = category.count === 1 ? '1 tool' : `${category.count} tools`;
  const content = (
    <>
      <span className="category-card__icon">
        <Icon name={category.icon} size={22} />
      </span>
      <span className="category-card__body">
        <span className="category-card__name">{useLabel ? category.label : category.name}</span>
        <span className="category-card__text">{category.description}</span>
        <span className="category-card__count">{category.active ? countText : 'Coming soon'}</span>
      </span>
    </>
  );

  if (!category.active) {
    return <div className="card category-card category-card--inactive">{content}</div>;
  }
  return (
    <Link href={`/calculators?category=${category.slug}`} className="card card--interactive category-card">
      {content}
    </Link>
  );
}
