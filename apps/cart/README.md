# Cart MFE

Cart with quantity controls, remove, order summary, and checkout.

- **Port:** 3002 · **Route:** `/cart` · **Exposes:** `./App`
- **Run:** `npm run start:cart`, then open http://localhost:3002/cart
- **Emits:** `cart:updated`, `order:created` (checkout calls `createOrder`, then `clearCart`)
- **Listens to:** `cart:updated`

Seed the cart to test standalone (total should read $59.97):

```js
localStorage.setItem(
  'store:cart',
  JSON.stringify([{ productId: 1, title: 'Test item', price: 19.99, image: '', quantity: 3 }]),
);
```

Standalone, checkout redirects back to an empty cart, since there's no order page on this port.
