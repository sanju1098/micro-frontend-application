# Product MFE

Product list with "Load more", product detail, and add to cart.

- **Port:** 3001 · **Routes:** `/product` (list), `/product/:id` (detail) · **Exposes:** `./App`
- **Run:** `npm run start:product`, then open http://localhost:3001/product
- **Data:** DummyJSON, mapped to the shared `Product` type in `src/services/products.ts`
- **Emits:** `cart:updated` (through `addToCart`)

Standalone, "Add to cart" writes to this origin's own storage, so it won't appear in the shell's cart.
