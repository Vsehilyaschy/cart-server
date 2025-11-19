const jsonServer = require('json-server'); // Подключение JSON сервера
const server = jsonServer.create(); // Старт сервера
const router = jsonServer.router('db.json'); // Старт его с db.json
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(router);

const port = 8000; // Старт на необходимом посту

server.listen(port, () => {
    console.log(`JSON Server is running on port ${port}`);
});