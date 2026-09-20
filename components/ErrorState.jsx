import { CircleAlert } from 'lucide-react';
import Button from './Button';

export default function ErrorState({ title = 'Something went wrong', message, onRetry, homeLink = true }) {
  return (
    <div className="state state--error" role="alert">
      <CircleAlert size={28} aria-hidden="true" />
      <h2 className="state__title">{title}</h2>
      {message && <p className="state__text">{message}</p>}
      <div className="state__actions">
        {onRetry && <Button onClick={onRetry}>Try again</Button>}
        {homeLink && <Button href="/" variant="secondary">Back to home</Button>}
      </div>
    </div>
  );
}
