const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatLog = document.querySelector("#chat-log");
const newChatButton = document.querySelector("#clear-chat");
const suggestionButtons = document.querySelectorAll("[data-prompt]");

const starters = [
  {
    role: "assistant",
    text: "Hi! I'm Nexus AI, a ChatGPT-style demo assistant. Ask me anything, or try one of the prompt cards below."
  }
];

const cannedReplies = [
  "That is a great question. Here is a simple way to think about it: start with the goal, list the steps, then improve one piece at a time.",
  "I can help with that. If this were connected to a real AI API, this area would stream the model response back into the chat.",
  "Here is a quick draft: define the problem clearly, keep the user experience simple, and test with real examples.",
  "Absolutely. For a first version, focus on a clean interface, useful prompts, and a reliable send-and-reply flow."
];

function renderMessage(message) {
  const wrapper = document.createElement("article");
  wrapper.className = `message ${message.role}-message`;

  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = message.role === "user" ? "U" : "N";

  const bubble = document.createElement("div");
  bubble.className = "message-content";
  const paragraph = document.createElement("p");
  paragraph.textContent = message.text;
  bubble.appendChild(paragraph);

  wrapper.append(avatar, bubble);
  chatLog.appendChild(wrapper);
  wrapper.scrollIntoView({ block: "end", behavior: "smooth" });
}

function setComposerHeight() {
  chatInput.style.height = "auto";
  chatInput.style.height = `${Math.min(chatInput.scrollHeight, 180)}px`;
}

function getReply(prompt) {
  const normalizedPrompt = prompt.toLowerCase();

  if (normalizedPrompt.includes("business")) {
    return "For a business idea, I would start with the customer pain point, the target audience, the offer, and one clear next action to validate demand.";
  }

  if (normalizedPrompt.includes("code") || normalizedPrompt.includes("learn")) {
    return "To learn coding, pick one small project and build it end to end. HTML, CSS, and JavaScript are a strong first path for web apps like this one.";
  }

  if (normalizedPrompt.includes("summarize")) {
    return "Sure. Paste the text you want summarized, and I can turn it into short bullet points, a one-paragraph summary, or action items.";
  }

  const replyIndex = Math.abs(prompt.length + prompt.charCodeAt(0)) % cannedReplies.length;
  return cannedReplies[replyIndex];
}

function showTypingIndicator() {
  const typing = document.createElement("article");
  typing.className = "message assistant-message typing-message";
  typing.innerHTML = `
    <div class="message-avatar" aria-hidden="true">N</div>
    <div class="message-content">
      <div class="typing" aria-label="NEXUS Chat is typing">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  `;
  chatLog.appendChild(typing);
  typing.scrollIntoView({ block: "end", behavior: "smooth" });
  return typing;
}

function handleSubmit(event) {
  event.preventDefault();
  const prompt = chatInput.value.trim();

  if (!prompt) {
    return;
  }

  renderMessage({ role: "user", text: prompt });
  chatInput.value = "";
  setComposerHeight();

  const typingIndicator = showTypingIndicator();
  window.setTimeout(() => {
    typingIndicator.remove();
    renderMessage({ role: "assistant", text: getReply(prompt) });
  }, 650);
}

function resetChat() {
  chatLog.innerHTML = "";
  starters.forEach(renderMessage);
  chatInput.focus();
}

chatForm.addEventListener("submit", handleSubmit);
newChatButton.addEventListener("click", resetChat);
chatInput.addEventListener("input", setComposerHeight);
chatInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    chatForm.requestSubmit();
  }
});

suggestionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    chatInput.value = button.dataset.prompt;
    setComposerHeight();
    chatInput.focus();
  });
});

resetChat();
