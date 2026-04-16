const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("messageInput");
const usernameInput = document.getElementById("username");
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});

function sendMessage() {
    const message = messageInput.value.trim();
    const username = usernameInput.value.trim() || "Фен";

    if (message === "") return;

    // Get current time in HH:MM format
    const now = new Date();
    const timeString = now.getHours().toString().padStart(2, '0') + ":" + 
                       now.getMinutes().toString().padStart(2, '0');

    // Create the message container
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("chat-message");

    // Use internal structure to match your CSS classes
    messageDiv.innerHTML = `
        <div class="msg-meta">
            <span class="msg-user">${username}</span>
            <span class="msg-time">${timeString}</span>
        </div>
        <p class="msg-text"></p>
    `;

    // Security: Set textContent to prevent XSS scripts
    messageDiv.querySelector(".msg-text").textContent = message;

    // Add to chat and scroll down
    chatBox.appendChild(messageDiv);
    chatBox.scrollTo({
        top: chatBox.scrollHeight,
        behavior: 'smooth'
    });

    // Reset input
    messageInput.value = "";
    messageInput.focus();
}