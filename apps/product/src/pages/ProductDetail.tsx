import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Badge,
  Button,
  EmptyState,
  QuantityStepper,
  ROUTES,
  Rating,
  formatCurrency,
} from '@store/shared';
import { AddToCartButton } from '../components/AddToCartButton';
import { NotFoundState } from '../components/NotFoundState';
import { useProduct } from '../hooks/useProduct';

const backLink =
  'inline-block text-sm font-medium text-brand-600 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-600';

function DetailSkeleton() {
  return (
    <div aria-busy="true" className="animate-pulse space-y-6">
      <p role="status" className="sr-only">
        Loading product
      </p>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="aspect-square rounded-xl bg-slate-200" />
        <div className="space-y-4">
          <div className="h-5 w-24 rounded bg-slate-200" />
          <div className="h-8 w-3/4 rounded bg-slate-200" />
          <div className="h-8 w-32 rounded bg-slate-200" />
          <div className="h-24 w-full rounded bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

export function ProductDetail() {
  const { id } = useParams();
  // Only plain positive integers are valid; anything else is "not found" without an API call.
  const productId = id && /^\d+$/.test(id) ? Number(id) : undefined;

  const { state, retry } = useProduct(productId);
  const [quantity, setQuantity] = useState(1);

  if (state.status === 'loading') return <DetailSkeleton />;
  if (state.status === 'notFound') return <NotFoundState />;
  if (state.status === 'error') {
    return (
      <div role="alert">
        <EmptyState
          title="Couldn't load this product"
          description="Check your connection and try again."
          action={<Button onClick={retry}>Try again</Button>}
        />
      </div>
    );
  }

  const { product } = state;

  return (
    <article className="space-y-6">
      <Link to={ROUTES.products} className={backLink}>
        ← Back to products
      </Link>

      <div className="grid items-start gap-8 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <img src={product.image} alt={product.title} className="size-full object-contain" />
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-6">
          <Badge className="capitalize">{product.category.replace(/-/g, ' ')}</Badge>
          <h1 className="text-2xl font-semibold">{product.title}</h1>
          {product.rating !== undefined && <Rating value={product.rating} />}
          <p className="text-3xl font-bold">{formatCurrency(product.price)}</p>
          <p className="text-slate-600">{product.description}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <AddToCartButton product={product} quantity={quantity} size="lg" />
          </div>
        </div>
      </div>
    </article>
  );
}
