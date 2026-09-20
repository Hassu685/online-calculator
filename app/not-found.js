import { SearchX } from 'lucide-react';
import Button from '@/components/Button';
import EmptyState from '@/components/EmptyState';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="container page">
      <EmptyState icon={SearchX} as="h1" title="Page not found" message="The page you are looking for does not exist or has moved.">
        <div className="state__actions">
          <Button href="/calculators">Explore Calculators</Button>
          <Button href="/" variant="secondary">Back to home</Button>
        </div>
      </EmptyState>
    </div>
  );
}
