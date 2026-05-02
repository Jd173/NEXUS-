const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const messages = document.querySelector("#messages");
const heroSection = document.querySelector("#heroSection");
const promptCards = document.querySelectorAll(".prompt-card");
const newChatButton = document.querySelector("#newChatButton");

const starterMessage = `
  <article class="message message--assistant">
    <div class="message__avatar">AI</div>
    <div class="message__bubble">
      <p>Hello! I am your NEXUS assistant.</p>
      <p>
        Ask me something with the chat box below, or click one of the
        suggested prompts to start a conversation.
      </p>
    </div>
  </article>
`;

const cannedReplies = [
  "That sounds like a strong direction. Start with the problem, show the value quickly, and keep the first experience simple.",
  "A clean next step would be to break this into goals, features, and the smallest version you can launch first.",
  "You can turn that into a polished product by combining a clear headline, a short explanation, and one primary call to action.",
  "If you want, I can help rewrite that into user-friendly copy, app features, or a step-by-step build plan.",
  "A good answer here is to focus on clarity: define the audience, describe the outcome, and show one concrete example."
];

function autoResizeTextarea() {
  chatInput.style.height = "auto";
  chatInput.style.height = `${Math.min(chatInput.scrollHeight, 220)}px`;
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatMessage(text) {
  return escapeHtml(text).replace(/\n/g, "<br />");
}

function createMessage(role, text) {
  const article = document.createElement("article");
  article.className = `message ${role === "user" ? "message--user" : "message--assistant"}`;

  const avatar = document.createElement("div");
  avatar.className = "message__avatar";
  avatar.textContent = role === "user" ? "YO" : "AI";

  const bubble = document.createElement("div");
  bubble.className = "message__bubble";
  bubble.innerHTML = `<p>${formatMessage(text)}</p>`;

  article.append(avatar, bubble);
  messages.appendChild(article);
  messages.scrollTop = messages.scrollHeight;
}

function createTypingMessage() {
  const article = document.createElement("article");
  article.className = "message message--assistant";
  article.dataset.typing = "true";

  const avatar = document.createElement("div");
  avatar.className = "message__avatar";
  avatar.textContent = "AI";

  const bubble = document.createElement("div");
  bubble.className = "message__bubble message__bubble--typing";
  bubble.innerHTML = `
    <div class="typing-dots" aria-label="Assistant is typing">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;

  article.append(avatar, bubble);
  messages.appendChild(article);
  messages.scrollTop = messages.scrollHeight;
  return article;
}

function generateReply(promptText) {
  const normalized = promptText.toLowerCase();

  if (normalized.includes("landing page")) {
    return "For a landing page, lead with a bold headline, one short value statement, social proof, feature highlights, and a strong sign-up button above the fold.";
  }

  if (normalized.includes("javascript") || normalized.includes("promise")) {
    return "A JavaScript promise is a placeholder for a value you do not have yet. It starts pending, then becomes fulfilled with a result or rejected with an error.";
  }

  if (normalized.includes("startup") || normalized.includes("idea")) {
    return "One idea is an AI workspace for small teams that mixes chat, task drafting, and code generation so founders can plan and build from one place.";
  }

  if (normalized.includes("onboarding")) {
    return "Welcome to NEXUS. Ask questions, generate ideas, and shape your product faster with an AI assistant built for thinking and building.";
  }

  return cannedReplies[Math.floor(Math.random() * cannedReplies.length)];
}

function sendPrompt(rawValue) {
  const prompt = rawValue.trim();
  if (!prompt) {
    return;
  }

  if (!heroSection.hidden) {
    heroSection.hidden = true;
  }

  createMessage("user", prompt);
  chatInput.value = "";
  autoResizeTextarea();

  const typingMessage = createTypingMessage();

  window.setTimeout(() => {
    typingMessage.remove();
    createMessage("assistant", generateReply(prompt));
  }, 700);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendPrompt(chatInput.value);
});

chatInput.addEventListener("input", autoResizeTextarea);

chatInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendPrompt(chatInput.value);
  }
});

promptCards.forEach((card) => {
  card.addEventListener("click", () => {
    const prompt = card.dataset.prompt || "";
    chatInput.value = prompt;
    autoResizeTextarea();
    sendPrompt(prompt);
  });
});

newChatButton.addEventListener("click", () => {
  messages.innerHTML = starterMessage;
  heroSection.hidden = false;
  chatInput.value = "";
  autoResizeTextarea();
  chatInput.focus();
});

autoResizeTextarea();
