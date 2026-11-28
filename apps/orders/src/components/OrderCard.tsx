import { Link } from 'react-router-dom';
import { Card, ROUTES, countItems, formatCurrency, formatDate, type Order } from '@store/shared';
import { StatusBadge } from './StatusBadge';

const MAX_THUMBS = 4;

export function OrderCard({ order }: { order: Order }) {
  const count = countItems(order.items);
  const hidden = order.items.length - MAX_THUMBS;

  return (
    <Card className="hover:border-brand-200 flex flex-col gap-4 transition-all hover:shadow-md sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-mono text-sm font-semibold">
            <Link
              to={ROUTES.orderDetail(order.id)}
              className="hover:text-brand-600 focus-visible:outline-brand-600 focus-visible:outline-2"
            >
              {order.id}
            </Link>
          </h2>
          <StatusBadge status={order.status} />
        </div>

        <p className="text-sm text-slate-600">
          {formatDate(order.createdAt)} · {count} {count === 1 ? 'item' : 'items'}
        </p>

        {/* Decorative: the date, item count and total already describe the order. */}
        <ul aria-hidden="true" className="flex items-center gap-1">
          {order.items.slice(0, MAX_THUMBS).map((item) => (
            <li key={item.productId} className="size-10 overflow-hidden rounded-md bg-slate-100">
              <img
                src={item.image || undefined}
                alt=""
                loading="lazy"
                className="size-full object-contain"
              />
            </li>
          ))}
          {hidden > 0 && <li className="pl-1 text-xs text-slate-500">+{hidden} more</li>}
        </ul>
      </div>

      <p className="text-lg font-semibold">{formatCurrency(order.total)}</p>
    </Card>
  );
}
