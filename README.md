# Store MFE

An online store built as a micro frontend (MFE) application. A **shell** hosts four independently
built and deployed **remotes** (product, cart, orders, user) using Webpack 5 Module Federation. Shared
types, components, and helpers live in one workspace package.

**Stack:** React, TypeScript, React Router, Tailwind CSS v4, Webpack 5 Module Federation, npm workspaces,
Docker (nginx), Vercel.

## Live deployment

| App       | URL                                          |
| --------- | -------------------------------------------- |
| **Shell** | https://store-web-mfe.vercel.app/            |
| Product   | https://store-product-mfe.vercel.app/product |
| Cart      | https://store-cart-mfe.vercel.app/cart       |
| Orders    | https://store-orders-mfe.vercel.app/orders   |
| User      | https://store-user-mfe.vercel.app/user       |

Open the **shell** to use the app. The remote URLs are the same apps running on their own, which is
useful for testing a single MFE in isolation. Cart, orders, and profile data is stored in each browser
origin separately, so a remote opened on its own does not share data with the shell.

## Structure

| Path              | What it is                                                    | Dev port |
| ----------------- | ------------------------------------------------------------- | -------- |
| `apps/shell`      | Host: layout, navbar, sidebar, routing, Home page             | 3000     |
| `apps/product`    | Remote: product list and detail, add to cart                  | 3001     |
| `apps/cart`       | Remote: cart, quantity controls, checkout                     | 3002     |
| `apps/orders`     | Remote: order list and detail                                 | 3003     |
| `apps/user`       | Remote: profile view and edit                                 | 3004     |
| `packages/shared` | Contract, types, utilities, hooks, components, Tailwind theme | n/a      |

## Quick start

Requires **Node 22.18 or newer** (or 24.11+). Check with `node -v`.

```bash
npm install
npm run start:all
```

Open http://localhost:3000.

## Scripts

| Command                        | What it does                                          |
| ------------------------------ | ----------------------------------------------------- |
| `npm run start:all`            | Shell and all four remotes                            |
| `npm run start:product-orders` | Shell with only Product and Orders                    |
| `npm run start:shell`          | Shell only (remote pages show their fallback)         |
| `npm run start:remotes`        | The four remotes without the shell                    |
| `npm run start:<app>`          | One app: `product`, `cart`, `orders`, `user`          |
| `npm run build:all`            | Production build of every app                         |
| `npm run check`                | Typecheck and lint                                    |
| `npm run typecheck`            | Typecheck every workspace                             |
| `npm run lint` / `lint:fix`    | Run ESLint, with or without auto-fix                  |
| `npm run format`               | Format everything with Prettier                       |
| `npm run docker:up`            | Build and run all five apps in containers (3000-3004) |
| `npm run docker:build`         | Build the Docker images                               |
| `npm run docker:down`          | Stop and remove the containers                        |

If a script fails with `EADDRINUSE`, a previous dev server or container is still holding that port.

## Run modes

- **Full app:** `start:all`. The shell loads each remote from `localhost:3001` to `3004` at runtime.
- **Partial app:** start the shell plus any subset of remotes. Missing remotes show a fallback with a
  Reload button, and the rest of the app keeps working.
- **Standalone remote:** `start:<app>`. Each remote runs on its own. Its `localStorage` is separate from
  every other origin, so seed any data it needs (see the app's README).

## Configuration

The shell finds remotes through environment variables, read **at build time**. Locally they default to
`localhost`. On Vercel and in Docker they are required, and a missing or malformed value fails the build.
Each value is an `https://` origin with no trailing slash and no path.

| Variable      | Default                 | Production value                       |
| ------------- | ----------------------- | -------------------------------------- |
| `PRODUCT_URL` | `http://localhost:3001` | `https://store-product-mfe.vercel.app` |
| `CART_URL`    | `http://localhost:3002` | `https://store-cart-mfe.vercel.app`    |
| `ORDERS_URL`  | `http://localhost:3003` | `https://store-orders-mfe.vercel.app`  |
| `USER_URL`    | `http://localhost:3004` | `https://store-user-mfe.vercel.app`    |

Changing one of these requires **rebuilding the shell**.

The app name shown in the header comes from `BRAND.name` in `packages/shared/src/contract/brand.ts`.
The browser tab title is set separately in `apps/shell/public/index.html`.

## Deployment (Vercel)

Each app is its own Vercel project, deployed from this repo.

**Settings for every project:**

| Setting                                                              | Value                                    |
| -------------------------------------------------------------------- | ---------------------------------------- |
| Root Directory                                                       | `apps/<name>`                            |
| Framework Preset                                                     | Other (commands come from `vercel.json`) |
| Include source files outside of the Root Directory in the Build Step | On                                       |
| Node.js Version                                                      | 22.x                                     |

Each app's `vercel.json` sets the install command (`cd ../.. && npm ci`, since the workspace is
installed from the repo root), the build command, and the output directory.

**Order for a first deploy:** the four remotes first, then the shell.

**Shell project:** add `PRODUCT_URL`, `CART_URL`, `ORDERS_URL`, and `USER_URL` for the Production and
Preview environments (values in the table above).

**What each `vercel.json` provides:**

- Remotes: CORS headers, `remoteEntry.js` served with revalidation (never long-term cached), and an SPA
  fallback for paths without a dot, so refreshing a standalone URL like `/cart` works. A missing file
  with an extension stays a real 404.
- Shell: an SPA fallback so refreshing a deep link such as `/order/ORD-…` works.

**Rules:**

- **Independent deploys.** Any remote can be redeployed without touching the shell. Roll back a single
  project from its Vercel deployments list, and the shell picks it up on the next load.
- **Backward-compatible contract.** Shell and remotes deploy independently, so old and new versions run
  side by side during a rollout. Add fields to events and storage shapes. Don't rename or remove them.
- **The shell must rebuild when a remote changes**, because it generates the only stylesheet (see
  Styling). The shell lists the four remotes in its `devDependencies` (never imported) so Vercel's
  skip-unaffected-builds logic rebuilds it when a remote changes.
- **Preview deployments** of the shell use the production remotes unless you override the URL
  variables for that branch.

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
  --build-arg PRODUCT_URL=https://store-product-mfe.vercel.app \
  --build-arg CART_URL=https://store-cart-mfe.vercel.app \
  --build-arg ORDERS_URL=https://store-orders-mfe.vercel.app \
  --build-arg USER_URL=https://store-user-mfe.vercel.app \
  -t store-shell .
```

- The shell's four URLs are build arguments (baked into the JavaScript) and are required.
- Containers listen on port 8080 and run as a non-root user. Compose maps them to ports 3000 to 3004.
- Deploying to a different CPU architecture than your machine? Add `--platform linux/amd64` (or `arm64`).
- A remote's own URL supports deep links and refresh. Paths without a dot fall back to `index.html`,
  while a missing file with an extension stays a 404.

## Styling

Tailwind v4 is configured in CSS, and the colors and fonts live in `packages/shared/src/styles/theme.css`.

**The shell generates the only stylesheet in the browser.** Its `index.css` scans `packages/shared` and
every app's `src`. Remotes import their own `index.css` in `bootstrap.tsx` (standalone mode only) and
never in `App.tsx`. Separate partial Tailwind sheets per remote would be appended in navigation order,
and a later sheet's plain utility would override an earlier sheet's responsive variant, so layouts
would change after a refresh.

## Documentation

- [Architecture](docs/architecture.md): how the pieces fit, the shared contract, and the event flow
- [Adding a new MFE](docs/adding-an-mfe.md): step-by-step checklist
- [Shared package](packages/shared/README.md): what is exported and the rules for changing it
- [TODO](docs/TODO.md): planned improvements

## Conventions

- TypeScript `strict`, ESLint (with React Hooks and a11y rules), and Prettier. Husky runs them on
  commit through lint-staged.
- [Conventional Commits](https://www.conventionalcommits.org/), for example `feat(cart): add quantity controls`.
- Babel (`@babel/core` and the presets) is installed once in the root `package.json`, pinned to v7.
  Don't add it per app.
- Organize by feature, not by file type. Components use PascalCase, hooks use `useX`.
- No MFE imports from another MFE's source. Anything shared goes through `@store/shared`.
- Shared storage is written only through the helpers in `@store/shared`, never directly.
- Interactive UI must be keyboard accessible and labelled for screen readers.

## Known limitations

- **Browser-only storage.** Cart, orders, and profile live in `localStorage`. Don't enter real personal
  data, and expect nothing to sync across devices.
- **Other browser tabs don't sync.** Events stay inside one tab, so a change in tab A shows in tab B
  after a refresh.
- **New Tailwind classes in a remote** show up in the shell only after the shell is rebuilt.
- **`remoteEntry.js` has no content hash**, by design, so it must be served with revalidation. Both the
  Vercel and nginx configs already do this.
- **Hot reload across the shell and remotes is unreliable.** Refresh manually after editing a remote.
- **The mock API is third party.** Products come from [DummyJSON](https://dummyjson.com) and can change.

## Troubleshooting

| Symptom                                          | Fix                                                                                        |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `EBADENGINE` warning on install                  | Upgrade Node to 22.18 or newer                                                             |
| TypeScript generics fail to parse during a build | Mixed Babel versions. Keep one Babel 7 install at the root (`npm ls @babel/core`)          |
| Shell shows "X is unavailable"                   | That remote isn't running or deployed, or its URL variable is wrong. Check the Network tab |
| Changed a `*_URL` variable and nothing changed   | The URLs are baked in at build time. Rebuild or redeploy the shell                         |
| Layout changes after a refresh                   | A remote is shipping its own CSS. Remotes must import `index.css` in `bootstrap.tsx` only  |
| Refreshing a remote's own URL gives a 404        | Check that the remote's `vercel.json` (or `nginx.remote.conf`) has the SPA fallback rule   |
| `EADDRINUSE` on start                            | Stop the old dev server or container using that port                                       |
