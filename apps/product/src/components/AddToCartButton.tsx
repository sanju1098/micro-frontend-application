import { useEffect, useState } from 'react';
import { Button, addToCart, type ButtonProps, type Product } from '@store/shared';

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  size?: ButtonProps['size'];
}

export function AddToCartButton({ product, quantity = 1, size }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1500);
    return () => window.clearTimeout(timer);
  }, [added]);

  const handleClick = () => {
    addToCart(product, quantity); // writes to storage and emits cart:updated
    setAdded(true);
  };

  return (
    <>
      <Button
        size={size}
        onClick={handleClick}
        variant={added ? 'secondary' : 'primary'}
        className="min-w-32"
      >
        {added ? 'Added ✓' : 'Add to cart'}
      </Button>
      <span role="status" className="sr-only">
        {added ? `${product.title} added to cart` : ''}
      </span>
    </>
  );
}
