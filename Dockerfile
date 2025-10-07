FROM node:22.11-alpine
WORKDIR /app
# COPY public ./public
# COPY .next ./.next
COPY node_modules ./node_modules
COPY package.json .
COPY dist ./dist
EXPOSE 3000
CMD ["sh", "-c", "yarn start"]