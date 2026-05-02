const messagesEl = document.getElementById("messages");
const composerEl = document.getElementById("composer");
const inputEl = document.getElementById("messageInput");
const newChatBtn = document.getElementById("newChatBtn");

function autoGrowTextarea() {
  inputEl.style.height = "auto";
  inputEl.style.height = `${Math.min(inputEl.scrollHeight, 220)}px`;
}

function createMessage(role, text) {
  const article = document.createElement("article");
  article.className = `message ${role}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "assistant" ? "AI" : "You";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  article.append(avatar, bubble);
  return article;
}

function appendMessage(role, text) {
  const msg = createMessage(role, text);
  messagesEl.appendChild(msg);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function generateAssistantReply(userText) {
  const responses = [
    "Nice question. In a production app, this would call your backend API.",
    "I can help with coding, product ideas, and content drafts.",
    "This UI is ready for integrating an LLM endpoint next.",
    "Try asking for a feature roadmap and I will suggest one.",
  ];
  const seed = userText.length % responses.length;
  return `${responses[seed]} (Echo: "${userText.slice(0, 90)}")`;
}

function resetChat() {
  messagesEl.innerHTML = "";
  appendMessage(
    "assistant",
    "New chat started. What would you like to build today?"
  );
}

inputEl.addEventListener("input", autoGrowTextarea);

composerEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = inputEl.value.trim();
  if (!value) {
    return;
  }

  appendMessage("user", value);
  inputEl.value = "";
  autoGrowTextarea();

  window.setTimeout(() => {
    appendMessage("assistant", generateAssistantReply(value));
  }, 500);
});

inputEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    composerEl.requestSubmit();
  }
});

newChatBtn.addEventListener("click", resetChat);

autoGrowTextarea();
