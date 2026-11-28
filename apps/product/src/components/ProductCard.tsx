import { Link } from 'react-router-dom';
import { Badge, Card, Rating, ROUTES, formatCurrency, type Product } from '@store/shared';
import { AddToCartButton } from './AddToCartButton';

export function ProductCard({ product }: { product: Product }) {
  const href = ROUTES.productDetail(product.id);

  return (
    <Card
      padded={false}
      className="group hover:border-brand-200 flex flex-1 flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* The title link below is the accessible one; this image link is a mouse-only shortcut. */}
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden="true"
        className="block aspect-square overflow-hidden bg-slate-50"
      >
        <img
          src={product.image}
          alt=""
          loading="lazy"
          className="size-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Badge className="self-start capitalize">{product.category.replace(/-/g, ' ')}</Badge>

        <h2 className="line-clamp-2 text-base font-semibold">
          <Link
            to={href}
            className="hover:text-brand-600 focus-visible:outline-brand-600 focus-visible:outline-2"
          >
            {product.title}
          </Link>
        </h2>

        {product.rating !== undefined && <Rating value={product.rating} />}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="text-lg font-bold">{formatCurrency(product.price)}</span>
          <AddToCartButton product={product} size="sm" />
        </div>
      </div>
    </Card>
  );
}
