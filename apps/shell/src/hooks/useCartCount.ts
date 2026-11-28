import { useState } from 'react';
import { EVENTS, STORAGE_KEYS, storage, useEvent, type CartItem } from '@store/shared';

const countItems = (items: CartItem[]) => items.reduce((sum, item) => sum + item.quantity, 0);

export function useCartCount(): number {
  const [count, setCount] = useState(() =>
    countItems(storage.get<CartItem[]>(STORAGE_KEYS.cart, [])),
  );

  useEvent(EVENTS.CART_UPDATED, ({ count: next }) => setCount(next));

  return count;
}
