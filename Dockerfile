# syntax=docker/dockerfile:1

# One Dockerfile builds every app. Choose the app and the runtime flavour:
#   docker build --target remote --build-arg APP=product -t store-product .
#   docker build --target shell  --build-arg APP=shell   -t store-shell   .

ARG NODE_VERSION=22

# ---- deps: install the workspace. Cached until a package.json or the lockfile changes ----
FROM node:${NODE_VERSION}-slim AS deps
WORKDIR /repo
COPY package.json package-lock.json ./
COPY packages/shared/package.json packages/shared/
COPY apps/shell/package.json apps/shell/
COPY apps/product/package.json apps/product/
COPY apps/cart/package.json apps/cart/
COPY apps/orders/package.json apps/orders/
COPY apps/user/package.json apps/user/
RUN --mount=type=cache,target=/root/.npm npm ci

# ---- build: compile one app ----
FROM deps AS build
ARG APP
# Only the shell reads these. They are public URLs, not secrets.
ARG PRODUCT_URL
ARG CART_URL
ARG ORDERS_URL
ARG USER_URL
# Makes the shell's webpack config fail on a missing remote URL instead of falling back to localhost.
ENV REQUIRE_REMOTE_URLS=1
RUN test -n "$APP" || { echo "Pass --build-arg APP=<shell|product|cart|orders|user>"; exit 1; }
COPY tsconfig.base.json ./
COPY packages packages
COPY apps apps
WORKDIR /repo/apps/${APP}
RUN npm run build

# ---- runtime base: unprivileged nginx on port 8080 ----
FROM nginxinc/nginx-unprivileged:stable-alpine AS runtime
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1

# ---- shell: falls back to index.html for client-side routes ----
FROM runtime AS shell
ARG APP=shell
COPY docker/nginx.shell.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/apps/${APP}/dist /usr/share/nginx/html
RUN nginx -t

# ---- remote: static files with CORS, remoteEntry.js never cached ----
FROM runtime AS remote
ARG APP
COPY docker/nginx.remote.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/apps/${APP}/dist /usr/share/nginx/html
RUN nginx -t