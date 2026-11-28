import { Link } from 'react-router-dom';
import {
  Button,
  QuantityStepper,
  ROUTES,
  formatCurrency,
  lineTotal,
  removeFromCart,
  updateQuantity,
  type CartItem,
} from '@store/shared';

export function CartItemRow({ item }: { item: CartItem }) {
  const href = ROUTES.productDetail(item.productId);

  return (
    <li className="flex gap-4 py-5">
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden="true"
        className="block size-20 shrink-0 overflow-hidden rounded-xl bg-slate-50 p-1 ring-1 ring-slate-200 sm:size-24"
      >
        <img src={item.image} alt="" loading="lazy" className="size-full object-contain" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-4">
          <h2 className="line-clamp-2 text-base font-semibold">
            <Link
              to={href}
              className="hover:text-brand-600 focus-visible:outline-brand-600 focus-visible:outline-2"
            >
              {item.title}
            </Link>
          </h2>
          <p className="shrink-0 font-semibold">{formatCurrency(lineTotal(item))}</p>
        </div>

        <p className="text-sm text-slate-500">{formatCurrency(item.price)} each</p>

        <div className="mt-auto flex flex-wrap items-center gap-3">
          <QuantityStepper
            value={item.quantity}
            onChange={(quantity) => updateQuantity(item.productId, quantity)}
          />
          <Button
            variant="ghost"
            size="sm"
            aria-label={`Remove ${item.title} from cart`}
            onClick={() => removeFromCart(item.productId)}
          >
            Remove
          </Button>
        </div>
      </div>
    </li>
  );
}
