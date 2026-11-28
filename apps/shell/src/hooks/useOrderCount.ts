import { useState } from 'react';
import { EVENTS, getOrders, useEvent } from '@store/shared';

export function useOrderCount(): number {
  const [count, setCount] = useState(() => getOrders().length);

  useEvent(EVENTS.ORDER_CREATED, () => setCount(getOrders().length));

  return count;
}
