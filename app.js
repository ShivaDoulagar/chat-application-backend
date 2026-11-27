const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const initSocket = require("./socket.io/socketIO");

// initialize express and socket io
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
	cors: {
		origin: "http://localhost:4200",
	},
});

app.use(express.json());

// init Socket.io
initSocket.initSocket(io);

server.listen(3000, () => {
	console.log("server started");
});
