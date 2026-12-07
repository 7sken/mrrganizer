# Etap 1: budowanie aplikacji Next.js (next build)
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Adres backendu w sieci Dockera – Next.js przekazuje do niego zapytania /api
ARG API_URL=http://backend:4000
ENV API_URL=$API_URL \
    NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# Etap 2: lekki obraz z samodzielnym serwerem Next.js (output: 'standalone')
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
# Nie uruchamiamy aplikacji jako root
USER node
EXPOSE 3000
CMD ["node", "server.js"]
