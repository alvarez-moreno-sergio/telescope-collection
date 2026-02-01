FROM node:20-alpine

WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

EXPOSE 5050
RUN ["npm", "install"]
CMD ["npm", "run", "start"]
