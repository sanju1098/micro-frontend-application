export const PORTS = {
  shell: 3000,
  product: 3001,
  cart: 3002,
  orders: 3003,
  user: 3004,
} as const;

export type AppName = keyof typeof PORTS;
