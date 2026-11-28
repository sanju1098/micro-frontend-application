import { Link, useLocation, useParams } from 'react-router-dom';
import {
  Card,
  EmptyState,
  ROUTES,
  countItems,
  formatCurrency,
  formatDate,
  lineTotal,
} from '@store/shared';
import { StatusBadge } from '../components/StatusBadge';
import { useOrders } from '../hooks/useOrders';

const backLink =
  'inline-block text-sm font-medium text-brand-600 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-600';

export function OrderDetail() {
  const { id } = useParams();
  const { state } = useLocation();
  const orders = useOrders();

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <EmptyState
        title="Order not found"
        description="We couldn't find this order. It may have been placed on another device or browser."
        action={
          <Link
            to={ROUTES.orders}
            className="bg-brand-600 hover:bg-brand-700 inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium text-white"
          >
            View all orders
          </Link>
        }
      />
    );
  }

  const justPlaced = Boolean((state as { placed?: boolean } | null)?.placed);
  const count = countItems(order.items);

  return (
    <article className="space-y-6">
      <Link to={ROUTES.orders} className={backLink}>
        ← Back to orders
      </Link>

      {justPlaced && (
        <div
          role="status"
          className="rounded-lg bg-green-50 p-4 text-sm text-green-800 ring-1 ring-green-200"
        >
          <strong>Thank you!</strong> Your order has been placed successfully.
        </div>
      )}

      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">
          Order <span className="font-mono">{order.id}</span>
        </h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
          <StatusBadge status={order.status} />
          <span>Placed on {formatDate(order.createdAt)}</span>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
        <Card className="overflow-hidden py-0">
          <ul className="divide-y divide-slate-200">
            {order.items.map((item) => (
              <li key={item.productId} className="flex gap-4 py-4">
                <div className="size-20 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                  <img
                    src={item.image || undefined}
                    alt=""
                    loading="lazy"
                    className="size-full object-contain"
                  />
                </div>

                <div className="flex min-w-0 flex-1 items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="line-clamp-2 text-base font-semibold">
                      <Link
                        to={ROUTES.productDetail(item.productId)}
                        className="hover:text-brand-600 focus-visible:outline-brand-600 focus-visible:outline-2"
                      >
                        {item.title}
                      </Link>
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {formatCurrency(item.price)} × {item.quantity}
                    </p>
                  </div>
                  <p className="shrink-0 font-semibold">{formatCurrency(lineTotal(item))}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="space-y-4 lg:sticky lg:top-20">
          <h2 className="text-lg font-semibold">Summary</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-600">Items</dt>
              <dd>{count}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-semibold">
              <dt>Total</dt>
              <dd>{formatCurrency(order.total)}</dd>
            </div>
          </dl>
        </Card>
      </div>
    </article>
  );
}
