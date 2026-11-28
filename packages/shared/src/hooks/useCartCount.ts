import { useState } from 'react';
import { EVENTS, countItems, getCart, useEvent } from '@store/shared';

export function useCartCount(): number {
  const [count, setCount] = useState(() => countItems(getCart()));

  useEvent(EVENTS.CART_UPDATED, ({ count: next }) => setCount(next));

  return count;
}
