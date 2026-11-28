# TODO

Planned improvements. None of these block the current app.

## 1. Cross-tab sync

Events stay inside one tab, so a change in tab A shows in tab B only after a refresh.

- Listen to the browser `storage` event, which fires in the _other_ tabs when `localStorage` changes.
- Suggested: a `useStorageSync(key, onChange)` hook in `@store/shared`, used by the shell hooks
  (`useCartCount`, `useCurrentUser`, `useOrderCount`) and the Cart, Orders, and User hooks.
- Keep the existing custom events for same-tab updates. The `storage` event doesn't fire in the tab that wrote.

## 2. Tests

- **Vitest + React Testing Library** for `@store/shared`: cart math in cents, `createOrder`, `storage`
  failure paths, the event bus, and `Button`, `Modal`, `QuantityStepper`.
- **Playwright** for the checkout journey (profile → add to cart → checkout → order). Run it against
  `docker compose up` so the test target matches the real build.
- Add a CI job that runs `npm run check`, the unit tests, and the e2e test.

## 3. Real backend (Node + Express)

Replace the `localStorage` helpers with API calls.

- The helpers in `cart.ts`, `orders.ts`, and `user.ts` are **synchronous today**, so going async also
  touches the hooks that read initial state (`useState(getCart)`, `useState(getOrders)`, and so on).
  The event-driven flow between MFEs can stay as it is.
- Decide on auth, and add CORS for the five origins.
- Add the API base URL as a build-time variable, like the remote URLs.

## 4. Module Federation 2.0

- Move to `@module-federation/enhanced` with manifest-based loading (`mf-manifest.json`).
- Remote URLs get resolved at runtime, so changing one no longer needs a shell rebuild.
- Generated remote types replace the hand-written `declare module` blocks in the shell.
- Touches all five webpack configs. The CORS headers on the remotes are already in place for
  `fetch()`-based loading.

## Noted while adding Docker

- Add security headers (CSP, `X-Content-Type-Options`) to the nginx configs. `add_header` is not
  inherited into `location` blocks that set their own, so do it with a shared `include`.
- A hot-reload dev setup inside Docker (webpack-dev-server host binding and file watching).
