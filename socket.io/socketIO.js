const initSocket = (io) => {
	const users = [];
	io.on("connection", (socket) => {
		console.log("A user connected", socket.id);
		users.push({
			id: socket.id,
			user: "user " + users.length + 1,
		});

		// Handle new messages
		socket.on("chat message", (msg) => {
			console.log("Message received:", msg);
			// Send the message to everyone except its sender.
			socket.broadcast.emit("chat message", msg);
		});

		// Handle disconnection
		socket.on("disconnect", () => {
			console.log("A user disconnected");
		});
	});
};

module.exports = {
	initSocket,
};
