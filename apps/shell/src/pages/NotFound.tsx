import { Link } from 'react-router-dom';
import { EmptyState, ROUTES } from '@store/shared';

export function NotFound() {
  return (
    <EmptyState
      title="Page not found"
      description="The page you're looking for doesn't exist or has moved."
      action={
        <Link
          to={ROUTES.home}
          className="bg-brand-600 hover:bg-brand-700 inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium text-white"
        >
          Go to home
        </Link>
      }
    />
  );
}
