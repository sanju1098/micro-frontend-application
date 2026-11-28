import { Button, EmptyState } from '@store/shared';
import { ProductCard } from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/ProductCardSkeleton';
import { useProducts } from '../hooks/useProducts';
import { PAGE_SIZE } from '../services/products';

const grid = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
const errorMessage = "We couldn't load the products. Check your connection and try again.";

export function ProductList() {
  const { items, total, loading, error, loadMore, retry } = useProducts();

  const hasItems = items.length > 0;
  const hasMore = items.length < total;

  return (
    <section aria-labelledby="products-heading" className="space-y-6">
      <div>
        <h1 id="products-heading" className="text-2xl font-semibold">
          Products
        </h1>
        {total > 0 && (
          <p className="mt-1 text-sm text-slate-600">
            Showing {items.length} of {total}
          </p>
        )}
      </div>

      {loading && !hasItems && (
        <div aria-busy="true">
          <p role="status" className="sr-only">
            Loading products
          </p>
          <ul className={grid}>
            {Array.from({ length: PAGE_SIZE }, (_, i) => (
              <li key={i} className="flex">
                <ProductCardSkeleton />
              </li>
            ))}
          </ul>
        </div>
      )}

      {error && !hasItems && (
        <div role="alert">
          <EmptyState
            title="Something went wrong"
            description={errorMessage}
            action={<Button onClick={retry}>Try again</Button>}
          />
        </div>
      )}

      {!loading && !error && !hasItems && (
        <EmptyState title="No products found" description="Please check back later." />
      )}

      {hasItems && (
        <ul className={grid}>
          {items.map((product) => (
            <li key={product.id} className="flex">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}

      {error && hasItems && (
        <div role="alert" className="flex flex-col items-center gap-2 text-sm text-slate-600">
          <p>{errorMessage}</p>
          <Button variant="secondary" onClick={retry}>
            Try again
          </Button>
        </div>
      )}

      {hasItems && hasMore && !error && (
        <div className="flex justify-center">
          <Button variant="secondary" loading={loading} onClick={loadMore}>
            Load more
          </Button>
        </div>
      )}
    </section>
  );
}
