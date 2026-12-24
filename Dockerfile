# Dockerfile — Lets Uncover Next.js App
# Multi-stage build:
#  1. deps   — install production + dev dependencies
#  2. builder — build the Next.js application (needs dev deps + DATABASE_URL)
#  3. runner  — lean production image with only the built output + prod deps

# ---------------------------------------------------------------------------
# 1. Install dependencies
# ---------------------------------------------------------------------------
FROM node:20-alpine AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a796ec8369c3b153ad596#node-alpine
RUN apk add --no-cache libc6-compat openssl wget
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci --frozen-lockfile

# ---------------------------------------------------------------------------
# 2. Build the application
# ---------------------------------------------------------------------------
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Next.js needs DATABASE_URL at build time for any build-time DB access
ARG DATABASE_URL
ENV DATABASE_URL=$DATABASE_URL

# Disable telemetry during the build
ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# ---------------------------------------------------------------------------
# 3. Production runner
# ---------------------------------------------------------------------------
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

# Create a non-root user and group
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Install wget for healthcheck
RUN apk add --no-cache wget

# Copy only the production-necessary artifacts from the builder stage
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./.next/standalone
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

# The Next.js standalone server listens on port 3000
EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# `server.js` is created by Next.js in the standalone output
CMD ["node", ".next/standalone/server.js"]
