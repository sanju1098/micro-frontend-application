import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Button,
  Card,
  EmptyState,
  Modal,
  ROUTES,
  clearCart,
  createOrder,
  formatCurrency,
} from '@store/shared';
import { CartItemRow } from '../components/CartItemRow';
import { OrderSummary } from '../components/OrderSummary';
import { useCart } from '../hooks/useCart';

export function CartPage() {
  const { items, count, total } = useCart();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const [failed, setFailed] = useState(false);

  const closeConfirm = () => {
    setConfirming(false);
    setFailed(false);
  };

  const placeOrder = () => {
    const order = createOrder(items);
    if (!order) {
      setFailed(true);
      return;
    }
    clearCart();
    setConfirming(false);
    navigate(ROUTES.orderDetail(order.id), { state: { placed: true } });
  };

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="Browse the products and add something you like."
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
    <section aria-labelledby="cart-heading" className="space-y-6">
      <div>
        <p className="text-brand-600 text-xs font-semibold tracking-widest uppercase">
          Shopping bag
        </p>
        <h1 id="cart-heading" className="mt-1 text-3xl font-bold tracking-tight">
          Cart
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {count} {count === 1 ? 'item' : 'items'}
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
        <Card className="overflow-hidden py-0">
          <ul className="divide-y divide-slate-200">
            {items.map((item) => (
              <CartItemRow key={item.productId} item={item} />
            ))}
          </ul>
        </Card>

        <OrderSummary count={count} total={total} onCheckout={() => setConfirming(true)} />
      </div>

      <Modal
        open={confirming}
        onClose={closeConfirm}
        title="Place your order?"
        footer={
          <>
            <Button variant="secondary" onClick={closeConfirm}>
              Cancel
            </Button>
            <Button onClick={placeOrder}>Place order</Button>
          </>
        }
      >
        <p>
          You&lsquo;re ordering {count} {count === 1 ? 'item' : 'items'} for{' '}
          <strong>{formatCurrency(total)}</strong>. This is a demo store, so no payment is taken.
        </p>
        {failed && (
          <p role="alert" className="mt-3 text-red-600">
            We couldn&lsquo;t save your order. Please try again.
          </p>
        )}
      </Modal>
    </section>
  );
}
