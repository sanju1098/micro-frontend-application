import { EVENTS, STORAGE_KEYS } from '../contract';
import type { CartItem, Order } from '../types';
import { cartTotal } from './cart';
import { emit } from './event-bus';
import { storage } from './storage';

export function getOrders(): Order[] {
  const orders = storage.get<unknown>(STORAGE_KEYS.orders, []);
  return Array.isArray(orders) ? (orders as Order[]) : [];
}

export function getOrder(id: string): Order | undefined {
  return getOrders().find((order) => order.id === id);
}

const newOrderId = (): string =>
  `ORD-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

/** Saves a new order (newest first) and emits order:created. Returns null if it couldn't be saved. */
export function createOrder(items: CartItem[]): Order | null {
  if (items.length === 0) return null;

  const order: Order = {
    id: newOrderId(),
    items,
    total: cartTotal(items),
    status: 'placed',
    createdAt: new Date().toISOString(),
  };

  if (!storage.set(STORAGE_KEYS.orders, [order, ...getOrders()])) return null;

  emit(EVENTS.ORDER_CREATED, { order });
  return order;
}
