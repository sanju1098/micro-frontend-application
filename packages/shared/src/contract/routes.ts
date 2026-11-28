export const ROUTES = {
  home: '/home',
  products: '/product',
  productDetail: (id: string | number) => `/product/${id}`,
  cart: '/cart',
  orders: '/orders',
  order: '/order',
  orderDetail: (id: string | number) => `/order/${id}`,
  user: '/user',
} as const;
