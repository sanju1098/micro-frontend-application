import { EVENTS, STORAGE_KEYS } from '../contract';
import type { CartItem, Product } from '../types';
import { emit } from './event-bus';
import { storage } from './storage';

export const MAX_QUANTITY = 99;

// Money is summed in whole cents to avoid floating-point drift.
const cents = (item: CartItem): number => Math.round(item.price * 100) * item.quantity;

export const countItems = (items: CartItem[]): number =>
  items.reduce((sum, item) => sum + item.quantity, 0);

export const lineTotal = (item: CartItem): number => cents(item) / 100;

export const cartTotal = (items: CartItem[]): number =>
  items.reduce((sum, item) => sum + cents(item), 0) / 100;

export function getCart(): CartItem[] {
  const items = storage.get<unknown>(STORAGE_KEYS.cart, []);
  return Array.isArray(items) ? (items as CartItem[]) : [];
}

function saveCart(items: CartItem[]): CartItem[] {
  storage.set(STORAGE_KEYS.cart, items);
  emit(EVENTS.CART_UPDATED, { items, count: countItems(items) });
  return items;
}

export function addToCart(product: Product, quantity = 1): CartItem[] {
  const items = getCart();
  const exists = items.some((item) => item.productId === product.id);

  const next = exists
    ? items.map((item) =>
        item.productId === product.id
          ? { ...item, quantity: Math.min(item.quantity + quantity, MAX_QUANTITY) }
          : item,
      )
    : [
        ...items,
        {
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: Math.min(quantity, MAX_QUANTITY),
        },
      ];

  return saveCart(next);
}

export function removeFromCart(productId: number): CartItem[] {
  return saveCart(getCart().filter((item) => item.productId !== productId));
}

export function updateQuantity(productId: number, quantity: number): CartItem[] {
  if (quantity <= 0) return removeFromCart(productId);

  return saveCart(
    getCart().map((item) =>
      item.productId === productId ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY) } : item,
    ),
  );
}

export function clearCart(): void {
  saveCart([]);
}
