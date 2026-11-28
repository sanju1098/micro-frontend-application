import { Link } from 'react-router-dom';
import { EmptyState, ROUTES } from '@store/shared';
import { OrderCard } from '../components/OrderCard';
import { useOrders } from '../hooks/useOrders';

export function OrderList() {
  const orders = useOrders();

  if (orders.length === 0) {
    return (
      <EmptyState
        title="No orders yet"
        description="Orders you place will show up here."
        action={
          <Link
            to={ROUTES.products}
            className="bg-brand-600 hover:bg-brand-700 inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium text-white"
          >
            Browse products
          </Link>
        }
      />
    );
  }

  return (
    <section aria-labelledby="orders-heading" className="space-y-6">
      <div>
        <p className="text-brand-600 text-xs font-semibold tracking-widest uppercase">Account</p>
        <h1 id="orders-heading" className="mt-1 text-3xl font-bold tracking-tight">
          Orders
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {orders.length} {orders.length === 1 ? 'order' : 'orders'}
        </p>
      </div>

      <ul className="space-y-4">
        {orders.map((order) => (
          <li key={order.id}>
            <OrderCard order={order} />
          </li>
        ))}
      </ul>
    </section>
  );
}
