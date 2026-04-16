# Base stage for common setup
FROM node:24-alpine AS base
WORKDIR /app
COPY package*.json ./

# Builder stage: Installs dependencies and builds the application
FROM base AS builder
RUN npm install
COPY . .
RUN npm run build

# Development stage: Uses builder's artifacts but remains in dev mode
FROM builder AS development
EXPOSE 4000
RUN chmod +x scripts/entrypoint.sh
ENTRYPOINT ["sh", "scripts/entrypoint.sh"]

# Production stage: Lean image with only production dependencies
FROM base AS production
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/drizzle ./drizzle
COPY --from=builder /app/scripts ./scripts
RUN chmod +x scripts/entrypoint.sh

EXPOSE 4000
ENTRYPOINT ["sh", "scripts/entrypoint.sh"]
