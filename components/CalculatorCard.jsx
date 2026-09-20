import Link from 'next/link';
import Icon from './Icon';

/** Directory / homepage card. The title link stretches over the whole card. */
export default function CalculatorCard({ calculator }) {
  return (
    <article className="card card--interactive tool-card">
      <div className="tool-card__icon">
        <Icon name={calculator.icon} size={22} />
      </div>
      <div className="tool-card__body">
        <h3 className="tool-card__title">
          <Link href={`/calculators/${calculator.slug}`} className="stretched-link">
            {calculator.name}
          </Link>
        </h3>
        <p className="tool-card__text">{calculator.description}</p>
        <p className="tool-card__meta">{calculator.categoryName}</p>
      </div>
    </article>
  );
}
