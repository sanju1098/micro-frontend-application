import { Link } from 'react-router-dom';
import { BRAND, Button, Card, ROUTES } from '@store/shared';
import { FeaturedCard } from '../components/FeaturedCard';
import { useCartCount } from '../hooks/useCartCount';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useFeatured } from '../hooks/useFeatured';
import { useOrderCount } from '../hooks/useOrderCount';
import { FEATURED_COUNT } from '../services/featured';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600';
const primaryLink = `inline-flex h-12 items-center rounded-lg bg-brand-600 px-6 text-base font-medium text-white hover:bg-brand-700 ${focusRing}`;
const secondaryLink = `inline-flex h-12 items-center rounded-lg bg-white px-6 text-base font-medium text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 ${focusRing}`;
const grid = 'grid gap-4 sm:grid-cols-2 xl:grid-cols-4';

function QuickLink({ to, title, detail }: { to: string; title: string; detail: string }) {
  return (
    <Link
      to={to}
      className={`group hover:border-brand-200 block rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md ${focusRing}`}
    >
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{detail}</p>
    </Link>
  );
}

function FeaturedSkeleton() {
  return (
    <Card padded={false} aria-hidden="true" className="flex-1 animate-pulse overflow-hidden">
      <div className="aspect-square bg-slate-200" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-1/3 rounded bg-slate-200" />
        <div className="h-5 w-4/5 rounded bg-slate-200" />
        <div className="h-6 w-1/2 rounded bg-slate-200" />
      </div>
    </Card>
  );
}

export function Home() {
  const user = useCurrentUser();
  const cartCount = useCartCount();
  const orderCount = useOrderCount();
  const { items, loading, error, retry } = useFeatured();

  const firstName = user?.name.trim().split(/\s+/)[0];

  return (
    <div className="space-y-10">
      <section className="border-brand-100 from-brand-50 relative overflow-hidden rounded-3xl border bg-gradient-to-br via-white to-sky-50 p-6 shadow-sm md:p-10">
        <div
          aria-hidden="true"
          className="bg-brand-100/70 absolute -top-24 -right-20 size-64 rounded-full blur-3xl"
        />
        <h1 className="relative text-3xl font-bold tracking-tight md:text-4xl">
          {firstName ? `Welcome back, ${firstName}` : `Welcome to ${BRAND.name}`}{' '}
        </h1>
        <p className="mt-3 max-w-xl text-slate-600">
          Browse the catalogue, manage your cart, and track your orders, all in one place.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={ROUTES.products} className={primaryLink}>
            Shop products
          </Link>
          <Link to={user ? ROUTES.orders : ROUTES.user} className={secondaryLink}>
            {user ? 'View orders' : 'Set up your profile'}
          </Link>
        </div>
      </section>

      <section aria-labelledby="quick-links-heading">
        <h2 id="quick-links-heading" className="sr-only">
          Quick links
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <QuickLink
            to={ROUTES.cart}
            title="Cart"
            detail={
              cartCount === 0
                ? 'Your cart is empty'
                : `${cartCount} ${cartCount === 1 ? 'item' : 'items'}`
            }
          />
          <QuickLink
            to={ROUTES.orders}
            title="Orders"
            detail={
              orderCount === 0
                ? 'No orders yet'
                : `${orderCount} ${orderCount === 1 ? 'order' : 'orders'}`
            }
          />
          <QuickLink
            to={ROUTES.user}
            title="Profile"
            detail={user ? user.email : 'Set up your profile'}
          />
        </div>
      </section>

      <section aria-labelledby="featured-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 id="featured-heading" className="text-xl font-semibold">
            Top rated
          </h2>
          <Link
            to={ROUTES.products}
            className={`text-brand-600 hover:text-brand-700 text-sm font-medium ${focusRing}`}
          >
            View all →
          </Link>
        </div>

        {loading && (
          <div aria-busy="true">
            <p role="status" className="sr-only">
              Loading featured products
            </p>
            <ul className={grid}>
              {Array.from({ length: FEATURED_COUNT }, (_, i) => (
                <li key={i} className="flex">
                  <FeaturedSkeleton />
                </li>
              ))}
            </ul>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex flex-col items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600"
          >
            <p>We couldn&lsquo;t load the featured products.</p>
            <Button variant="secondary" size="sm" onClick={retry}>
              Try again
            </Button>
          </div>
        )}

        {!loading && !error && items.length > 0 && (
          <ul className={grid}>
            {items.map((product) => (
              <li key={product.id} className="flex">
                <FeaturedCard product={product} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
