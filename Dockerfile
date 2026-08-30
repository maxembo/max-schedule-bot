 FROM node:26-alpine

  WORKDIR /app

  COPY package.json package-lock.json ./
  RUN npm ci --omit=dev

  COPY src ./src

  CMD ["npm", "start"]