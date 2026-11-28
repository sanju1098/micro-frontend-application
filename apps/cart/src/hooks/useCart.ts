import { useState } from 'react';
import { EVENTS, cartTotal, countItems, getCart, useEvent, type CartItem } from '@store/shared';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(getCart);

  // Every cart change, including ones from other MFEs, arrives through this event.
  // The UI never sets items directly, so there's a single source of truth.
  useEvent(EVENTS.CART_UPDATED, ({ items: next }) => setItems(next));

  return { items, count: countItems(items), total: cartTotal(items) };
}
