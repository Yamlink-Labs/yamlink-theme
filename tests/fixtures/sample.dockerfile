# Yamlink — Development container
# Multi-stage: builder + production image

ARG NODE_VERSION=20
ARG ALPINE_VERSION=3.19

# ── Stage 1: Builder ─────────────────────────────────────────────
FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS builder

LABEL maintainer="yamlink@example.com"
LABEL org.opencontainers.image.title="yamlink-dev"
LABEL org.opencontainers.image.version="1.0.0"

WORKDIR /app

# Install build dependencies
RUN apk add --no-cache git python3 make g++

# Copy manifests first for layer caching
COPY package.json package-lock.json ./

RUN npm ci --frozen-lockfile

# Copy source and build
COPY . .
RUN npm run build && npm run validate

# ── Stage 2: Production ──────────────────────────────────────────
FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS production

ENV NODE_ENV=production
ENV PORT=3000

WORKDIR /app

RUN addgroup -S yamlink && adduser -S yamlink -G yamlink

COPY --from=builder --chown=yamlink:yamlink /app/dist ./dist
COPY --from=builder --chown=yamlink:yamlink /app/node_modules ./node_modules
COPY --chown=yamlink:yamlink package.json .

USER yamlink

EXPOSE ${PORT}

HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost:${PORT}/health || exit 1

CMD ["node", "dist/server.js"]
