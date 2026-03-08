import { AlertCircle, FileQuestion, Inbox } from 'lucide-react';

import { cn } from '../lib/cn';
import { Button } from './button';

/* ------------------------------ Empty State ------------------------------- */
interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({
  title = 'No data found',
  description = 'There are no items to display at this time.',
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 py-16 text-center', className)}>
      <div className="rounded-full bg-neutral-100 p-4">
        {icon || <Inbox className="h-8 w-8 text-neutral-400" />}
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-neutral-800">{title}</h3>
        <p className="max-w-sm text-sm text-neutral-500">{description}</p>
      </div>
      {action && (
        <Button variant="primary" size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

/* ------------------------------ Error State ------------------------------- */
interface ErrorStateProps {
  title?: string;
  description?: string;
  retry?: () => void;
  className?: string;
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'An unexpected error occurred. Please try again.',
  retry,
  className,
}: ErrorStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 py-16 text-center', className)}>
      <div className="rounded-full bg-red-50 p-4">
        <AlertCircle className="h-8 w-8 text-red-500" />
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-neutral-800">{title}</h3>
        <p className="max-w-sm text-sm text-neutral-500">{description}</p>
      </div>
      {retry && (
        <Button variant="outline" size="sm" onClick={retry}>
          Try Again
        </Button>
      )}
    </div>
  );
}

/* ----------------------------- Not Found State ----------------------------- */
interface NotFoundStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export function NotFoundState({
  title = 'Page not found',
  description = 'The page you are looking for does not exist or has been moved.',
  className,
}: NotFoundStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 py-16 text-center', className)}>
      <div className="rounded-full bg-neutral-100 p-4">
        <FileQuestion className="h-8 w-8 text-neutral-400" />
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-neutral-800">{title}</h3>
        <p className="max-w-sm text-sm text-neutral-500">{description}</p>
      </div>
    </div>
  );
}
