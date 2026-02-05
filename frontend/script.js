const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");
const historyBox = document.getElementById("chat-history");

let chats = [];
let currentChat = [];
let activeIndex = null;

/* Add message */
function addMessage(text, role) {
    const welcome = document.querySelector(".welcome-message");
    if (welcome) welcome.remove();

    const div = document.createElement("div");
    div.className = `message ${role}`;
    div.innerText = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;

    currentChat.push({ text, role });
}

/* Send */
async function sendMessage() {
    const question = input.value.trim();
    if (!question) return;

    addMessage(question, "user");
    input.value = "";

    const thinking = document.createElement("div");
    thinking.className = "message bot";
    thinking.innerText = "Thinking...";
    chatBox.appendChild(thinking);

    const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question })
    });

    const data = await res.json();
    thinking.remove();
    addMessage(data.answer, "bot");
}

/* New chat */
function newChat() {
    if (currentChat.length) {
        chats.push({
            title: `Chat ${chats.length + 1}`,
            pinned: false,
            messages: [...currentChat]
        });
        renderHistory();
    }

    chatBox.innerHTML = `
        <div class="welcome-message">
            Ask me anything about literature — I’m here to answer you.
        </div>
    `;
    currentChat = [];
    activeIndex = null;
}

/* Render sidebar */
function renderHistory() {
    historyBox.innerHTML = "";

    const sorted = [...chats].sort((a,b) => b.pinned - a.pinned);

    sorted.forEach(chat => {
        const index = chats.indexOf(chat);

        const item = document.createElement("div");
        item.className = "chat-item" + (index === activeIndex ? " active" : "");

        const title = document.createElement("span");
        title.innerText = chat.pinned ? "📌 " + chat.title : chat.title;
        title.onclick = () => loadChat(index);

        const more = document.createElement("span");
        more.className = "more";
        more.innerText = "⋯";
        more.onclick = e => {
            e.stopPropagation();
            showMenu(e, index);
        };

        item.appendChild(title);
        item.appendChild(more);
        historyBox.appendChild(item);
    });
}

/* Menu */
function showMenu(e, index) {
    closeMenus();

    const menu = document.createElement("div");
    menu.className = "menu";

    menu.innerHTML = `
        <div onclick="renameChat(${index})">✏ Rename</div>
        <div onclick="togglePin(${index})">📌 Pin / Unpin</div>
        <div class="danger" onclick="deleteChat(${index})">🗑 Delete</div>
    `;

    e.target.parentNode.appendChild(menu);

    document.addEventListener("click", closeMenus, { once: true });
}

function closeMenus() {
    document.querySelectorAll(".menu").forEach(m => m.remove());
}

/* Actions */
function renameChat(index) {
    const name = prompt("Rename chat:", chats[index].title);
    if (name) chats[index].title = name;
    renderHistory();
}

function togglePin(index) {
    chats[index].pinned = !chats[index].pinned;
    renderHistory();
}

function deleteChat(index) {
    chats.splice(index, 1);
    newChat();
    renderHistory();
}

function clearAllChats() {
    chats = [];
    newChat();
    renderHistory();
}

/* Load chat */
function loadChat(index) {
    activeIndex = index;
    currentChat = chats[index].messages;
    chatBox.innerHTML = "";
    currentChat.forEach(m => addMessage(m.text, m.role));
    renderHistory();
}

/* Enter */
input.addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});
