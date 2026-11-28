# Architecture

## Overview

```
                      ┌──────────────────────── Browser ────────────────────────┐
                      │                                                          │
                      │   Shell (:3000)                                          │
                      │   navbar · sidebar · routes · Home                       │
                      │      │ loads at runtime through Module Federation       │
                      │      ├──► product/App  (:3001)  /product/*              │
                      │      ├──► cart/App     (:3002)  /cart/*                 │
                      │      ├──► orders/App   (:3003)  /orders/*  /order/*     │
                      │      └──► user/App     (:3004)  /user/*                 │
                      │                                                          │
                      │   Every app bundles its own copy of @store/shared        │
                      └──────────────────────────────────────────────────────────┘
```

The shell owns the router and the page chrome. Each remote owns one section of the app and is built and
deployed on its own. At runtime the shell fetches each remote's `remoteEntry.js` and loads its exposed
`./App`.

## How loading works

- **`index.ts` → `bootstrap.tsx`.** Every app's webpack entry is `import('./bootstrap')`. That async
  boundary lets Module Federation settle shared dependencies before any React code runs. Without it,
  you get "Shared module is not available for eager consumption".
- **`exposes: { './App': './src/App' }`.** Remotes expose `App`, never `bootstrap`. `bootstrap.tsx`
  exists only for standalone mode.
- **Shared singletons.** `react`, `react-dom`, and `react-router-dom` are singletons in every app, so
  there is one copy at runtime. A second copy of React causes "Invalid hook call"; a second copy of the
  router means the shell's routing context doesn't reach the remote.
- **Remote URLs** come from environment variables with localhost defaults (see the root README).

## Routing

The shell owns the single `BrowserRouter` and mounts each remote at a wildcard path. Remotes therefore
use **relative** routes (`index`, `:id`) and never absolute ones.

| Remote  | Mounted at                 | Inside the remote              |
| ------- | -------------------------- | ------------------------------ |
| product | `/product/*`               | `index` = list, `:id` = detail |
| cart    | `/cart/*`                  | `index` = cart                 |
| orders  | `/orders/*` and `/order/*` | `index` = list, `:id` = detail |
| user    | `/user/*`                  | `index` = profile              |

Orders is mounted at two prefixes so both `/orders` (list) and `/order/:id` (detail) work from one
`<Routes>`. Paths are never typed as strings in app code. Use `ROUTES` from `@store/shared`.

In standalone mode, `bootstrap.tsx` supplies a `BrowserRouter` that mounts `App` at the same path the
shell uses, so links behave identically in both modes.

## The shared contract

`packages/shared/src/contract` is the agreement between all apps. No app hardcodes any of these.

| File              | Defines                                                    |
| ----------------- | ---------------------------------------------------------- |
| `ports.ts`        | `PORTS`: dev-server port per app                           |
| `routes.ts`       | `ROUTES`: every path and path builder                      |
| `events.ts`       | `EVENTS`: names of cross-MFE events                        |
| `storage-keys.ts` | `STORAGE_KEYS`: `store:cart`, `store:orders`, `store:user` |
| `brand.ts`        | `BRAND`: shared display name                               |

## Communication

MFEs never import each other's code and never share a store. They communicate in two ways:

1. **Events** on `window` (`CustomEvent`), typed through `EventPayloads` in `@store/shared`.
2. **Storage.** State that must survive a refresh lives in `localStorage`, always read and written
   through shared helpers.

| Event           | Payload                        | Emitted by                                                   | Listened to by           |
| --------------- | ------------------------------ | ------------------------------------------------------------ | ------------------------ |
| `cart:updated`  | `{ items: CartItem[]; count }` | `addToCart`, `updateQuantity`, `removeFromCart`, `clearCart` | Shell navbar, Cart, Home |
| `order:created` | `{ order: Order }`             | `createOrder`                                                | Orders, Home             |
| `user:updated`  | `{ user: User }`               | `saveUser`                                                   | Shell navbar, User, Home |

Typical flow: Product calls `addToCart` → the helper saves `store:cart` and emits `cart:updated` → the
navbar badge updates. Because the cart logic lives in `@store/shared`, the badge still works when the
Cart remote is down.

Cart, orders, and profile are written only by `addToCart`/`updateQuantity`/…, `createOrder`, and
`saveUser`. No app writes those keys directly. This keeps storage and events from drifting apart, and
it means moving to a real API later changes the helpers, not the screens.

## The shared package

`@store/shared` is consumed as **source**, not a built package. Each app's webpack compiles it, which
is why the babel rule has no `include` filter.

- **Stateless.** Each app bundles its own copy, so module-level state would silently differ between
  MFEs. Shared state goes through events and storage.
- **Money is computed in whole cents** (`cartTotal`, `lineTotal`) to avoid floating-point drift.
- **Styling.** Tailwind v4 is configured in CSS. `theme.css` holds the colors and fonts. Each app's
  `index.css` imports it and adds an `@source` line pointing at `packages/shared/src`. That line is
  required: Tailwind skips `node_modules`, and the workspace link lives there, so without it the shared
  components render unstyled.
- Each remote imports its `index.css` inside `App.tsx` (not `bootstrap.tsx`), so the shell receives the
  remote's styles together with its code.

## Error handling

The shell wraps every remote in `RemoteBoundary` (an error boundary plus `Suspense`). A remote that
fails to load shows a fallback with a Reload button, and the rest of the app keeps working. The button
reloads the page because `React.lazy` caches a failed import, so re-rendering wouldn't retry it.
Network calls handle loading, error, and empty states, and use `AbortController` to cancel stale
requests.

## Data

Products come from DummyJSON. The product MFE fetches paginated catalogue items, while the shell fetches
the Home page's top-rated products. Each caller maps the API response to the shared `Product` shape:
`apps/product/src/services/products.ts` and `apps/shell/src/services/featured.ts`. Requests use
`AbortController` and expose loading, error, retry, or load-more behavior in the UI.

Cart, order, and profile data are demo-only browser state. They use `localStorage` and are scoped to the
current origin, so standalone remotes do not share state with the shell or with other remotes.

## Decisions and trade-offs

| Decision                                  | Why                                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------------------ |
| Webpack Module Federation over Vite       | Best documented and most battle-tested for MFEs                                      |
| Shared package as source                  | Zero build step for shared code; one place to edit                                   |
| Events plus storage, no shared store      | Keeps MFEs decoupled and independently deployable                                    |
| Cart logic in shared, not in the Cart MFE | Product, Cart, and the navbar all need it; keeps the badge working when Cart is down |
| Shell doesn't import from remotes         | A remote must be replaceable without rebuilding the shell                            |
