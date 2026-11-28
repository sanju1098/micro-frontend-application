# Adding a new MFE

The steps below use a hypothetical **wishlist** remote on port 3005 at `/wishlist`. Replace the names
with your own. Copy from the simplest remote, `apps/user`.

## 1. Register it in the contract

`packages/shared/src/contract/ports.ts`

```ts
export const PORTS = { /* …existing… */ wishlist: 3005 } as const;
```

`packages/shared/src/contract/routes.ts`

```ts
export const ROUTES = { /* …existing… */ wishlist: '/wishlist' } as const;
```

If the MFE emits events or stores data, also add entries to `events.ts`, `storage-keys.ts`, and the
`EventPayloads` type, plus a shared helper next to `cart.ts`, `orders.ts`, and `user.ts`.

## 2. Scaffold from an existing remote

```bash
mkdir -p apps/wishlist/public apps/wishlist/src
cp apps/user/{postcss.config.mjs,tsconfig.json,webpack.config.mjs} apps/wishlist/
cp apps/user/public/index.html apps/wishlist/public/
cp apps/user/src/{index.ts,index.css,declarations.d.ts,bootstrap.tsx,App.tsx} apps/wishlist/src/
```

## 3. Edit the copies

| File                 | Change                                                                  |
| -------------------- | ----------------------------------------------------------------------- |
| `webpack.config.mjs` | `name: 'wishlist'` and the dev-server `port: 3005`                      |
| `public/index.html`  | Title: `Store: Wishlist (standalone)`                                   |
| `src/bootstrap.tsx`  | Mount at `` `${ROUTES.wishlist}/*` `` and redirect to `ROUTES.wishlist` |
| `src/App.tsx`        | Your relative routes. Keep `import './index.css'` in this file          |

Create `apps/wishlist/package.json` (same as the other remotes, name `@store/wishlist`), then install:

```bash
npm i -D -w @store/wishlist webpack webpack-cli webpack-dev-server \
  html-webpack-plugin mini-css-extract-plugin css-loader style-loader \
  postcss postcss-loader tailwindcss @tailwindcss/postcss \
  babel-loader \
  @types/react @types/react-dom
```

Keep the shared-singleton config unchanged, and keep `exposes: { './App': './src/App' }`.

## 4. Register it in the shell

1. **`apps/shell/webpack.config.mjs`**: add to `remotes`:
   ```js
   wishlist: `wishlist@${remoteUrl('WISHLIST_URL', 3005)}/remoteEntry.js`,
   ```
2. **`apps/shell/src/declarations.d.ts`**: add `declare module 'wishlist/App' { … }` (copy an existing one).
3. **`apps/shell/src/App.tsx`**: add the lazy import at module level, then a route wrapped in
   `RemoteBoundary`:
   ```tsx
   const WishlistApp = lazy(() => import('wishlist/App'));
   // …
   <Route
     path={`${ROUTES.wishlist}/*`}
     element={
       <RemoteBoundary name="Wishlist">
         <WishlistApp />
       </RemoteBoundary>
     }
   />;
   ```
4. **`apps/shell/src/layout/Sidebar.tsx`**: add an entry to `links`.

## 5. Root scripts

Add `start:wishlist`, and include it in `start:all` and `start:remotes`:

```json
"start:wishlist": "npm start -w apps/wishlist"
```

Include the script in `start:all` and `start:remotes`, and add `start:product-orders` only if the
partial-development preset should include the new MFE.

## 6. Docker

- Add `COPY apps/wishlist/package.json apps/wishlist/` to the `deps` stage of the `Dockerfile`, or
  `npm ci` will fail because the workspace's manifest is missing.
- Copy the app source into the existing build stage; no Dockerfile app-specific source copy is needed
  because `COPY apps apps` already includes it.
- Add a `wishlist` service to `docker-compose.yml`: `target: remote`, `APP: wishlist`, ports `'3005:8080'`.
- Pass `WISHLIST_URL` to the shell image in `docker-compose.yml` and add `ARG WISHLIST_URL` to the
  Dockerfile build stage.
- Add `WISHLIST_URL` to Vercel shell environment settings and deploy the remote before the shell.

## 7. Checklist

- [ ] `npm run check` passes
- [ ] The app runs standalone at `localhost:3005/wishlist`, and a refresh on a deep link works
- [ ] It loads inside the shell, with its styles
- [ ] Stop the app and confirm the shell shows the fallback instead of crashing
- [ ] No duplicate-React or "Invalid hook call" errors in the console
- [ ] `npm run build:all` produces `apps/wishlist/dist/remoteEntry.js`
- [ ] The README table, `PORTS`, and the architecture doc are updated
- [ ] The production URL variable (`WISHLIST_URL`) is added to the deployment settings

## Rules to follow

- Routes inside the remote are relative. Import router APIs only from `react-router-dom`.
- Never import from another MFE. Use `@store/shared`, events, and storage helpers.
- Never write shared storage keys directly. Add or use a helper in `@store/shared`.
- Keep `@store/shared` stateless.
