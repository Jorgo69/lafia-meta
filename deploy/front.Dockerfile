# @ Author: Ibra Le Jorgo
# @ Email: ibralejorgo@gmail.com
# @ Create Time: Jeudi 31 Décembre 2026 19:36
# @ Description: Images du site et de l'admin : une seule construction, deux petites images à la fin.
FROM node:24-bookworm-slim AS build
WORKDIR /lafia
ENV NUXT_TELEMETRY_DISABLED=1
# Les listes de dépendances d'abord : tant qu'elles ne changent pas, Docker garde l'installation
COPY package.json package-lock.json ./
COPY packages/ui/package.json packages/ui/
COPY apps/web/package.json apps/web/
COPY apps/admin/package.json apps/admin/
RUN npm ci --no-audit --no-fund
COPY packages packages
COPY apps/web apps/web
COPY apps/admin apps/admin
RUN npm run build -w @lafia/web && npm run build -w @lafia/admin

FROM node:24-bookworm-slim AS server
WORKDIR /app
ENV NODE_ENV=production PORT=3000
# Jamais en administrateur : une faille dans le site ne donne pas la machine
USER node
EXPOSE 3000
CMD ["node", "server/index.mjs"]

FROM server AS web
COPY --from=build --chown=node:node /lafia/apps/web/.output ./

FROM server AS admin
COPY --from=build --chown=node:node /lafia/apps/admin/.output ./
