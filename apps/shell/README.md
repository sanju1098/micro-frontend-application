# Shell

The host application. Owns the layout, routing, and Home page, and loads every remote at runtime.

- **Port:** 3000 · **Run:** `npm run start:shell`
- **Owns:** navbar (cart badge, user name), sidebar, `/home`, 404 page, `RemoteBoundary`
- **Loads:** `product/App`, `cart/App`, `orders/App`, `user/App`
- **Listens to:** `cart:updated`, `user:updated`, `order:created`
- **Config:** `PRODUCT_URL`, `CART_URL`, `ORDERS_URL`, `USER_URL` (defaults to localhost)

Never import from a remote's source. Remote types are declared in `src/declarations.d.ts`.
