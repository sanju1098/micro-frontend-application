import { Link } from 'react-router-dom';
import { EmptyState, ROUTES } from '@store/shared';

export function NotFoundState() {
  return (
    <EmptyState
      title="Product not found"
      description="This product doesn't exist or is no longer available."
      action={
        <Link
          to={ROUTES.products}
          className="bg-brand-600 hover:bg-brand-700 inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium text-white"
        >
          Back to products
        </Link>
      }
    />
  );
}
