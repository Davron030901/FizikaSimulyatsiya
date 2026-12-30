# PhysicsLab API (Express + Prisma). Yig'ish: docker compose build api
FROM node:22-bookworm-slim AS base
# Prisma baza bilan ishlashi uchun OpenSSL kerak, slim obrazda u yo'q.
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /app

FROM base AS build
COPY package.json .npmrc ./
# postinstall (prisma generate) sxemani o'qiydi
COPY prisma/schema.prisma prisma/
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run build

FROM base
ENV NODE_ENV=production
# node_modules to'liq olinadi: seed uchun tsx, migratsiya uchun prisma kerak.
COPY --from=build --chown=node:node /app ./
USER node
EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:4000/api/health').then(r=>r.json()).then(b=>process.exit(b.data.database==='connected'?0:1),()=>process.exit(1))"]
CMD ["node", "dist/index.js"]
