# syntax=docker/dockerfile:1
ARG NODE_VERSION=24-bookworm-slim
FROM node:${NODE_VERSION} AS build
WORKDIR /opt/app
ENV STRAPI_TELEMETRY_DISABLED=true
RUN npm install -g pnpm@12.29.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY patches ./patches
RUN --mount=type=cache,target=/pnpm/store \
    --mount=type=cache,target=/root/.cache/pnpm \
    pnpm install --frozen-lockfile --store-dir=/pnpm/store
COPY . .
RUN pnpm build

FROM node:${NODE_VERSION}
ENV NODE_ENV=production
WORKDIR /opt/app
COPY --from=build --chown=node:node /opt/app ./
RUN install -d -o node -g node /opt/app/.tmp
USER node
EXPOSE 1337
CMD ["node_modules/.bin/strapi", "start"]
