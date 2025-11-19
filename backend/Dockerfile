FROM node:18

# install netcat
RUN apt-get update && apt-get install -y netcat-openbsd

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["./wait-for-mysql.sh", "npm", "start"]

