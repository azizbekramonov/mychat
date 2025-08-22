const express = require("express");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

let users = {}; // foydalanuvchilar ro‘yxati

// static fayllarni ulash (index.html, client.js, style.css)
app.use(express.static("public"));

io.on("connection", (socket) => {
    console.log("Yangi foydalanuvchi ulanmoqda...");

    // foydalanuvchi nomini olish
    socket.on("newUser", (username) => {
        users[socket.id] = username;
        console.log(username + " qo‘shildi.");
        io.emit("userList", Object.values(users)); // hamma foydalanuvchilarni yuborish
        io.emit("message", { user: "Server", text: `${username} chatga qo‘shildi!` });
    });

    // xabarlarni yuborish
    socket.on("sendMessage", (message) => {
        io.emit("message", { user: users[socket.id], text: message });
    });

    // foydalanuvchi chiqib ketdi
    socket.on("disconnect", () => {
        let username = users[socket.id];
        delete users[socket.id];
        io.emit("userList", Object.values(users));
        io.emit("message", { user: "Server", text: `${username} chiqib ketdi.` });
    });
});

server.listen(3001, () => {
    console.log("Server http://localhost:3001 da ishlayapti");
});
