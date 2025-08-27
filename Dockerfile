FROM node:22-alpine

# RUN apk add --no-cache python3 make g++

WORKDIR /usr/src/app

RUN corepack enable

COPY package.json yarn.lock ./

RUN yarn

COPY . .

RUN yarn build

EXPOSE 3000
CMD ["yarn", "build"]