import type { EVENTS } from '../contract';
import type { CartItem, Order, User } from './models';

export interface EventPayloads {
  [EVENTS.CART_UPDATED]: { items: CartItem[]; count: number };
  [EVENTS.ORDER_CREATED]: { order: Order };
  [EVENTS.USER_UPDATED]: { user: User };
}
