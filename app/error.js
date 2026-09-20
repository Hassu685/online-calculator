'use client';

import ErrorState from '@/components/ErrorState';

export default function GlobalError({ reset }) {
  return (
    <div className="container page">
      <ErrorState
        message="An unexpected error occurred while loading this page. You can try again, or go back to the homepage."
        onRetry={reset}
      />
    </div>
  );
}
