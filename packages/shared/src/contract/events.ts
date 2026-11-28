export const EVENTS = {
  CART_UPDATED: 'cart:updated',
  ORDER_CREATED: 'order:created',
  USER_UPDATED: 'user:updated',
} as const;

export type EventName = (typeof EVENTS)[keyof typeof EVENTS];
