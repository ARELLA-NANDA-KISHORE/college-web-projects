function sendMessage() {
    const input = document.getElementById("messageInput");
    const messageText = input.value.trim();

    if (messageText === "") {
        return;
    }

    const messageDiv = document.createElement("div");
    messageDiv.className = "message";
    messageDiv.textContent = messageText;

    document.getElementById("chatBox").appendChild(messageDiv);

    input.value = "";
    document.getElementById("chatBox").scrollTop =
        document.getElementById("chatBox").scrollHeight;
}
