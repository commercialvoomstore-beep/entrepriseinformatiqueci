# syntax=docker/dockerfile:1

# Production image for Next.js, built for Coolify (or any Docker host) on a
# self-managed VPS. Multi-stage build keeps the final image small by only
# shipping the Next.js "standalone" server output, not the full node_modules
# tree or the source files used to build it.

FROM oven/bun:1-alpine AS base
WORKDIR /app

# --- Dependencies -----------------------------------------------------
FROM base AS deps
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# --- Build --------------------------------------------------------------
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN bun run build

# --- Runtime --------------------------------------------------------------
FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# curl is required for Coolify's (and most PaaS') container healthcheck,
# which runs `curl`/`wget` against the app from inside the container — the
# base bun:alpine image doesn't ship it.
RUN apk add --no-cache curl

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

CMD ["bun", "server.js"]
