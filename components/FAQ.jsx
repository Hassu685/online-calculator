import RichText from './RichText';

/** Native <details> accordion: keyboard accessible and works without JavaScript. */
export default function FAQ({ items }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q} className="faq__item">
          <summary className="faq__question">{item.q}</summary>
          <p className="faq__answer">
            <RichText text={item.a} />
          </p>
        </details>
      ))}
    </div>
  );
}
