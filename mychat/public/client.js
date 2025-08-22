const socket = io();
let username = prompt("Ismingizni kiriting:");

// serverga ism yuborish
socket.emit("newUser", username);

// foydalanuvchilar ro‘yxatini olish
socket.on("userList", (users) => {
    let userList = document.getElementById("userList");
    userList.innerHTML = "";
    users.forEach((user) => {
        let li = document.createElement("li");
        li.textContent = user;
        userList.appendChild(li);
    });
});

// xabarlarni olish
socket.on("message", (data) => {
    let messages = document.getElementById("messages");
    let p = document.createElement("p");
    p.innerHTML = `<strong>${data.user}:</strong> ${data.text}`;
    messages.appendChild(p);
});

// xabar yuborish
function sendMessage() {
    let input = document.getElementById("messageInput");
    let message = input.value;
    socket.emit("sendMessage", message);
    input.value = "";
}
