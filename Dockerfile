FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .
RUN npm run build

FROM node:24-alpine

WORKDIR /app

RUN npm i -g http-server

COPY --from=build /app/build ./dist

EXPOSE 8080

CMD ["http-server", "dist", "-p", "8080", "-c-1"]