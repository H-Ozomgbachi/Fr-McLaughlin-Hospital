'use client';

import { ErrorState } from '@fmh/ui';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="flex min-h-screen items-center justify-center">
          <ErrorState
            title="Something went wrong"
            description="An unexpected error occurred. Please try again."
            retry={reset}
          />
        </div>
      </body>
    </html>
  );
}
