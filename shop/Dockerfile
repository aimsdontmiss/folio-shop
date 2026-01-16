FROM node:18.17.1
WORKDIR /react
COPY package*.json ./
RUN npm install
COPY . .
CMD ["npm", "run", "build"]


