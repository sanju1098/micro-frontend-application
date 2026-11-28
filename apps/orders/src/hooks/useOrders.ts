import { useState } from 'react';
import { EVENTS, getOrders, useEvent, type Order } from '@store/shared';

export function useOrders(): Order[] {
  const [orders, setOrders] = useState<Order[]>(getOrders);

  // Re-read from storage so this view can't drift from what was saved.
  useEvent(EVENTS.ORDER_CREATED, () => setOrders(getOrders()));

  return orders;
}
