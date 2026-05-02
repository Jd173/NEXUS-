const form = document.querySelector("#chat-form");
const input = document.querySelector("#message-input");
const messages = document.querySelector("#messages");
const sendButton = document.querySelector("#send-button");
const newChatButton = document.querySelector("#new-chat-button");
const initialMessagesHtml = messages.innerHTML;

const assistantReplies = [
  "I can help you shape that idea. Tell me the goal, audience, and any details you already have.",
  "That sounds useful. A good next step is to break it into the smallest version people can try.",
  "Here is a simple way to think about it: define the problem, list the must-have features, then build the first flow.",
  "Nice question. If you want, I can turn that into a checklist, code example, or launch plan.",
  "I am a demo assistant right now, but this UI is ready to connect to a real AI API later."
];

const welcomeMessage =
  "Hi! Ask me anything about business, learning to code, planning a project, or brainstorming your next idea.";

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const content = input.value.trim();
  if (!content) {
    return;
  }

  addMessage("user", content);
  input.value = "";
  input.style.height = "auto";
  setSendingState(true);
  showTypingIndicator();

  window.setTimeout(() => {
    removeTypingIndicator();
    addMessage("assistant", createReply(content));
    setSendingState(false);
    input.focus();
  }, 700);
});

input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 180)}px`;
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

newChatButton.addEventListener("click", resetChat);

messages.addEventListener("click", (event) => {
  const button = event.target.closest(".suggestion");

  if (button) {
    input.value = button.textContent.trim();
    input.focus();
    input.dispatchEvent(new Event("input"));
  }
});

function addMessage(role, content) {
  document.querySelector("#empty-state")?.remove();

  const message = document.createElement("article");
  message.className = `message ${role}`;

  const avatar = document.createElement("div");
  avatar.className = role === "assistant" ? "avatar assistant" : "avatar";
  avatar.textContent = role === "user" ? "U" : "N";

  const bubbleWrap = document.createElement("div");
  bubbleWrap.className = "bubble-wrap";

  const meta = document.createElement("div");
  meta.className = "message-meta";
  meta.textContent = role === "user" ? "You" : "NEXUS";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = content;

  bubbleWrap.append(meta, bubble);
  message.append(avatar, bubbleWrap);
  messages.appendChild(message);
  scrollToBottom();
}

function showTypingIndicator() {
  const indicator = document.createElement("article");
  indicator.className = "message assistant";
  indicator.id = "typing-indicator";
  indicator.innerHTML = `
    <div class="avatar assistant">N</div>
    <div class="bubble-wrap">
      <div class="message-meta">NEXUS</div>
      <div class="bubble typing" aria-label="NEXUS is typing">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  messages.appendChild(indicator);
  scrollToBottom();
}

function removeTypingIndicator() {
  document.querySelector("#typing-indicator")?.remove();
}

function createReply(content) {
  const normalized = content.toLowerCase();

  if (normalized.includes("code") || normalized.includes("app")) {
    return "Absolutely. I can help plan the features, design the screens, and write starter code for your app.";
  }

  if (normalized.includes("business")) {
    return "For a business idea, start with the customer problem, the offer, pricing, and one simple way to reach your first users.";
  }

  if (normalized.includes("hello") || normalized.includes("hi")) {
    return "Hey! What do you want to create or learn today?";
  }

  return assistantReplies[Math.floor(Math.random() * assistantReplies.length)];
}

function setSendingState(isSending) {
  sendButton.disabled = isSending;
  input.disabled = isSending;
}

function resetChat() {
  messages.innerHTML = initialMessagesHtml;
  input.value = "";
  input.style.height = "auto";
  setSendingState(false);
  input.focus();
}

function scrollToBottom() {
  const scroller = messages.parentElement;
  scroller.scrollTop = scroller.scrollHeight;
}
