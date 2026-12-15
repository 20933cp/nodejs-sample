FROM registry.cn-hangzhou.aliyuncs.com/library/node:16-alpine
WORKDIR /app
COPY . /app/
RUN npm install
EXPOSE 3000
CMD npm start
