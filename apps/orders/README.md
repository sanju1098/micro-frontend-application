# Orders MFE

Order list and order detail (read-only). Mounted at **two prefixes**, `/orders/*` and `/order/*`, which
is why one `<Routes>` with `index` and `:id` serves both.

- **Port:** 3003 · **Routes:** `/orders`, `/order/:id` · **Exposes:** `./App`
- **Run:** `npm run start:orders`, then open http://localhost:3003/orders
- **Listens to:** `order:created`
- **Status:** every order is `placed`. `shipped`, `delivered`, and `cancelled` are styled but unused.

Seed an order to test standalone:

```js
localStorage.setItem(
  'store:orders',
  JSON.stringify([
    {
      id: 'ORD-TEST1',
      status: 'shipped',
      total: 59.97,
      createdAt: new Date().toISOString(),
      items: [{ productId: 1, title: 'Test item', price: 19.99, image: '', quantity: 3 }],
    },
  ]),
);
```

Product links are absolute, so they only resolve inside the shell.
