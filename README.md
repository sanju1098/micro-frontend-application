# Store MFE

A small online store built as a micro frontend (MFE) application. A **shell** hosts four independently
built **remotes** (product, cart, orders, user) using Webpack 5 Module Federation. Shared types,
components, and helpers live in one workspace package.

**Stack:** React, TypeScript, React Router, Tailwind CSS v4, Webpack 5 Module Federation, npm workspaces.

## Structure

| Path              | What it is                                                    | Port |
| ----------------- | ------------------------------------------------------------- | ---- |
| `apps/shell`      | Host: layout, navbar, sidebar, routing, Home page             | 3000 |
| `apps/product`    | Remote: product list and detail, add to cart                  | 3001 |
| `apps/cart`       | Remote: cart, quantity controls, checkout                     | 3002 |
| `apps/orders`     | Remote: order list and detail                                 | 3003 |
| `apps/user`       | Remote: profile view and edit                                 | 3004 |
| `packages/shared` | Contract, types, utilities, hooks, components, Tailwind theme | n/a  |

## Quick start

Requires **Node 20.11 or newer**.

```bash
npm install
npm run start:all
```

Open http://localhost:3000.

## Scripts

| Command                        | What it does                                  |
| ------------------------------ | --------------------------------------------- |
| `npm run start:all`            | Shell and all four remotes                    |
| `npm run start:product-orders` | Shell with only Product and Orders            |
| `npm run start:shell`          | Shell only (remote pages show their fallback) |
| `npm run start:remotes`        | The four remotes without the shell            |
| `npm run start:<app>`          | One app: `product`, `cart`, `orders`, `user`  |
| `npm run build:all`            | Production build of every app                 |
| `npm run check`                | Typecheck and lint                            |
| `npm run format`               | Format everything with Prettier               |

If a script fails with `EADDRINUSE`, a previous dev server is still holding that port.

## Run modes

- **Full app:** `start:all`. The shell loads each remote from `localhost:3001` to `3004` at runtime.
- **Partial app:** start the shell plus any subset of remotes. Missing remotes show a fallback with a
  Reload button, and the rest of the app keeps working.
- **Standalone remote:** `start:<app>`. Each remote runs on its own, but its `localStorage` is
  separate from every other origin, so seed any data it needs (see the app's README).

## Configuration

The shell finds remotes through environment variables, defaulting to localhost. Set them at build time
for deployed environments (no trailing slash):

| Variable      | Default                 |
| ------------- | ----------------------- |
| `PRODUCT_URL` | `http://localhost:3001` |
| `CART_URL`    | `http://localhost:3002` |
| `ORDERS_URL`  | `http://localhost:3003` |
| `USER_URL`    | `http://localhost:3004` |

## Documentation

- [Architecture](docs/architecture.md): how the pieces fit, the shared contract, and the event flow
- [Adding a new MFE](docs/adding-an-mfe.md): step-by-step checklist
- [Shared package](packages/shared/README.md): what is exported and the rules for changing it
- App-specific setup notes: [shell](apps/shell/README.md), [product](apps/product/README.md),
  [cart](apps/cart/README.md), [orders](apps/orders/README.md), [user](apps/user/README.md)

## Conventions

- TypeScript `strict`, ESLint (with React Hooks and a11y rules), and Prettier. Husky runs them on
  commit through lint-staged.
- [Conventional Commits](https://www.conventionalcommits.org/), for example `feat(cart): add quantity controls`.
- Organize by feature, not by file type. Components use PascalCase, hooks use `useX`.
- No MFE imports from another MFE's source. Anything shared goes through `@store/shared`.
- Interactive UI must be keyboard accessible and labelled for screen readers.

## Known limitations

- **Browser-only storage.** Cart, orders, and profile live in `localStorage`. Don't enter real personal
  data, and expect nothing to sync across devices.
- **Other browser tabs don't sync.** Events stay inside one tab, so changes in tab A show in tab B
  after a refresh.
- **`remoteEntry.js` has no content hash**, by design. In production it must not be cached for long.
- **Hot reload across the shell and remotes is unreliable.** Refresh manually after editing a remote.
- **The mock API is third party.** Products come from [DummyJSON](https://dummyjson.com) and can change.

## Deploying to Vercel

Each app is deployed as its own Vercel project from this repo. Deploy the four remotes first, then the shell, because the shell needs the remotes' URLs when it builds.

### Before you start

1. Push the repo to GitHub, and make sure `package-lock.json` is committed.
2. Make sure each app folder has its `vercel.json` (`apps/product`, `apps/cart`, `apps/orders`, `apps/user`, `apps/shell`).
3. Create a Vercel account and connect it to your GitHub account.

### Step 1: Deploy the four remotes

Repeat for each remote: `product`, `cart`, `orders`, `user`.

1. In Vercel, click **Add New → Project** and import the repo.
2. Set the **Project name** (for example `store-product`).
3. Set **Root Directory** to `apps/<name>` (for example `apps/product`).
4. Set **Framework Preset** to **Other**.
5. Turn **on** "Include source files outside of the Root Directory in the Build Step".
6. Set the **Node.js Version** to 20.x or newer.
7. Click **Deploy**. No environment variables are needed.
8. When the deploy finishes, open the project's **Domains** tab and copy the production domain (for example `https://store-product.vercel.app`).
9. Check that the remote entry is served correctly:
   ```bash
   curl -I https://store-product.vercel.app/remoteEntry.js
   ```
   Expect `200`, a JavaScript content type, and `access-control-allow-origin: *`.

Keep the four domains. You need them in the next step.

### Step 2: Deploy the shell

1. Click **Add New → Project** and import the same repo again.
2. Set the **Project name** to `store-shell`.
3. Set **Root Directory** to `apps/shell`.
4. Use the same Framework, "Include source files…", and Node.js settings as the remotes.
5. Add these environment variables for **Production** and **Preview**. Each must start with `https://` and have no trailing slash:
   ```
   PRODUCT_URL = https://store-product.vercel.app
   CART_URL    = https://store-cart.vercel.app
   ORDERS_URL  = https://store-orders.vercel.app
   USER_URL    = https://store-user.vercel.app
   ```
6. Click **Deploy**. If a variable is missing, the build fails and names it.

### Step 3: Check the deployment

1. Open the shell's production URL.
2. Click through Home, Products, Cart, Orders, and Profile. None should show an "unavailable" message.
3. Add a product to the cart, check out, and confirm the order appears under Orders.
4. Refresh on `/order/<id>`, `/product/5`, and `/user`. Each should load.
5. Open the browser console and confirm there are no errors.

## Docker

One `Dockerfile` builds every app into a small nginx image. Use it to test the production build or to
self-host. Daily development stays on `npm run start:all`.

```bash
npm run docker:up        # shell on :3000, remotes on :3001 to :3004
```

Build a single image:

```bash
docker build --target remote --build-arg APP=product -t store-product .

docker build --target shell --build-arg APP=shell \
  --build-arg PRODUCT_URL=https://product.example.com \
  --build-arg CART_URL=https://cart.example.com \
  --build-arg ORDERS_URL=https://orders.example.com \
  --build-arg USER_URL=https://user.example.com \
  -t store-shell .
```

- The shell's four URLs are build arguments (baked into the JS) and are required. Changing one means
  rebuilding the shell image.
- Containers listen on port 8080 and run as a non-root user.
- Deploying to a different CPU architecture than your machine? Add `--platform linux/amd64` (or `arm64`).
- Like Vercel, a remote's standalone deep links (for example `/product/5`) return 404. Standalone mode is
  for local development.

### Deploying changes later

- **Change in one remote:** push to Git. Only that project needs to deploy, and the shell loads the new version on the next page load. You don't redeploy the shell.
- **Change in `packages/shared`:** redeploy every app that uses the changed code.
- **Change to a remote's URL:** update the matching variable in the shell project, then **redeploy the shell**. The URLs are baked in at build time.
- **Something went wrong:** open that project's deployments list and roll back to the previous deployment. The shell picks it up on the next load.

### Rules to follow when deploying

- Keep `remoteEntry.js` revalidated, never cached for long. The `vercel.json` files already do this.
- Keep contract changes backward compatible, because the shell and remotes deploy independently and old and new versions run side by side during a rollout. Add fields to events and storage shapes, and don't rename or remove them.
- Don't expect a preview shell to show a remote's preview changes. It uses the production remotes unless you override the URL variables for that branch.

### If something fails

| Symptom                                                   | Fix                                                                                                    |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Build: `Cannot find module '@store/shared'`               | Turn on "Include source files outside of the Root Directory" and redeploy                              |
| Build: `import.meta.dirname` is undefined                 | Set Node.js to 20.x or newer                                                                           |
| Build: `PRODUCT_URL must be set…`                         | Add the missing variable for Production and Preview                                                    |
| Build: missing `@tailwindcss/oxide-…` or `lightningcss-…` | Delete `node_modules` and `package-lock.json`, run `npm install`, and commit                           |
| Shell shows "X is unavailable"                            | Open the Network tab. `404` means a wrong URL. `401` means Deployment Protection is on for that remote |
| Changed a URL but nothing changed                         | Redeploy the shell                                                                                     |
| Refresh on a shell deep link gives a 404                  | Check that `apps/shell/vercel.json` has the `rewrites` entry                                           |
