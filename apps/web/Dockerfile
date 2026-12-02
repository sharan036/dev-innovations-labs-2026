# Build the isolated Next.js application, never the legacy root Vite app.
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --engine-strict
COPY . .
# Indexing is a build-time choice. All previews default to noindex.
ARG ALLOW_INDEXING=false
RUN DIL_STANDALONE_BUILD=true ALLOW_INDEXING=$ALLOW_INDEXING npm run build

FROM node:22-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production PORT=8080 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone/ ./
COPY --from=build --chown=node:node /app/.next/static/ ./.next/static/
COPY --from=build --chown=node:node /app/public/ ./public/
USER node
EXPOSE 8080
CMD ["node", "server.js"]
