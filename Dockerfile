# syntax=docker/dockerfile:1
# Build and runtime use the same Debian/Node ABI, including on arm64.
FROM node:24-bookworm-slim AS native-base
WORKDIR /app
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*
COPY package.json package-lock.json ./
COPY apps/server/package.json ./apps/server/package.json
COPY apps/web/package.json ./apps/web/package.json
COPY packages/core/package.json ./packages/core/package.json

FROM native-base AS build
RUN npm ci --no-audit --no-fund
COPY tsconfig.base.json ./
COPY packages/core/ ./packages/core/
COPY apps/server/ ./apps/server/
COPY apps/web/ ./apps/web/
# These are PUBLIC browser settings. No SESSION_SECRET, WS Key or SK build args.
ARG PUBLIC_ORIGIN
ARG VITE_MAP_PROVIDER=mock
ARG VITE_TENCENT_MAP_KEY=
ARG VITE_TENCENT_STYLE_LIGHT=LIGHT
ARG VITE_TENCENT_STYLE_DARK=DARK
ENV VITE_MAP_PROVIDER=$VITE_MAP_PROVIDER \
    VITE_TENCENT_MAP_KEY=$VITE_TENCENT_MAP_KEY \
    VITE_TENCENT_STYLE_LIGHT=$VITE_TENCENT_STYLE_LIGHT \
    VITE_TENCENT_STYLE_DARK=$VITE_TENCENT_STYLE_DARK
RUN npm run build

FROM native-base AS production-deps
# Do not install the web workspace's production dependencies into the server image.
RUN npm ci --omit=dev --workspace=@route-atlas/server --include-workspace-root=false --no-audit --no-fund \
    && mkdir -p apps/server/node_modules \
    && rm -rf node_modules/@route-atlas

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    PORT=8787 \
    DATABASE_URL=file:/var/lib/route-atlas/route-atlas.db \
    BACKUP_DIRECTORY=/var/backups/route-atlas
# Image-owned empty directories seed Docker named volumes with the correct uid/gid.
RUN mkdir -p /var/lib/route-atlas /var/backups/route-atlas \
    && chown node:node /var/lib/route-atlas /var/backups/route-atlas \
    && chmod 700 /var/lib/route-atlas /var/backups/route-atlas
COPY --from=production-deps /app/node_modules ./node_modules
COPY --from=production-deps /app/apps/server/node_modules ./apps/server/node_modules
COPY --from=build /app/apps/server/package.json ./apps/server/package.json
COPY --from=build /app/apps/server/dist/index.js ./apps/server/dist/index.js
COPY --from=build /app/apps/server/drizzle ./apps/server/drizzle
COPY --from=build /app/apps/web/dist ./apps/web/dist
COPY deploy/backup.mjs deploy/healthcheck.mjs ./deploy/
USER node
EXPOSE 8787
STOPSIGNAL SIGTERM
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD ["node", "deploy/healthcheck.mjs"]
CMD ["node", "apps/server/dist/index.js"]
