const starterMessages = [
  {
    role: 'assistant',
    content:
      "Hello! I'm NEXUS AI. Ask me to write, plan, explain code, brainstorm ideas, or summarize anything you need.",
  },
];

const quickPrompts = [
  'Build me a landing page for a SaaS product',
  'Explain React hooks in simple terms',
  'Write a professional email reply',
  'Help me plan a mobile app idea',
];

const cannedResponses = [
  "Here’s a strong starting point. I’d break this into a clean goal, a simple first version, and a polished next step so you can move quickly.",
  'That sounds great. I can help with the UI, structure the logic, and turn it into a practical version you can expand later.',
  'A good approach is to start with the core user flow, keep the interface simple, and add refinements once the main experience feels smooth.',
  'I can help you shape that into something usable. Tell me your audience, the goal, and the tone you want, and I will draft it.',
];

const state = {
  messages: [...starterMessages],
  isTyping: false,
};

const elements = {
  promptGrid: document.querySelector('[data-prompts]'),
  messageList: document.querySelector('[data-message-list]'),
  form: document.querySelector('[data-composer-form]'),
  input: document.querySelector('[data-composer-input]'),
  sendButton: document.querySelector('[data-send-button]'),
  newChatButton: document.querySelector('[data-new-chat]'),
  chatCount: document.querySelector('[data-chat-count]'),
};

function conversationCount() {
  return state.messages.filter((message) => message.role === 'user').length;
}

function createMessageElement(message) {
  const row = document.createElement('article');
  row.className = `message-row ${message.role}`;

  const avatar = document.createElement('div');
  avatar.className = `avatar ${message.role}`;
  avatar.textContent = message.role === 'assistant' ? 'AI' : 'You';

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';

  message.content.split('\n').forEach((line) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = line;
    bubble.appendChild(paragraph);
  });

  row.append(avatar, bubble);
  return row;
}

function createTypingElement() {
  const row = document.createElement('article');
  row.className = 'message-row assistant';

  const avatar = document.createElement('div');
  avatar.className = 'avatar assistant';
  avatar.textContent = 'AI';

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble typing';

  for (let index = 0; index < 3; index += 1) {
    bubble.appendChild(document.createElement('span'));
  }

  row.append(avatar, bubble);
  return row;
}

function renderMessages() {
  elements.messageList.innerHTML = '';

  state.messages.forEach((message) => {
    elements.messageList.appendChild(createMessageElement(message));
  });

  if (state.isTyping) {
    elements.messageList.appendChild(createTypingElement());
  }

  if (elements.chatCount) {
    elements.chatCount.textContent = String(conversationCount());
  }

  window.requestAnimationFrame(() => {
    elements.messageList.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  });
}

function resetConversation() {
  state.messages = [...starterMessages];
  state.isTyping = false;
  elements.input.value = '';
  renderMessages();
}

function sendMessage(text) {
  const trimmed = text.trim();

  if (!trimmed || state.isTyping) {
    return;
  }

  state.messages.push({
    role: 'user',
    content: trimmed,
  });

  state.isTyping = true;
  elements.input.value = '';
  elements.sendButton.disabled = true;
  renderMessages();

  window.setTimeout(() => {
    const replyText = cannedResponses[Math.floor(Math.random() * cannedResponses.length)];

    state.messages.push({
      role: 'assistant',
      content: `${replyText}\n\nYou said: "${trimmed}"`,
    });

    state.isTyping = false;
    elements.sendButton.disabled = false;
    renderMessages();
    elements.input.focus();
  }, 900);
}

function renderPrompts() {
  elements.promptGrid.innerHTML = '';

  quickPrompts.forEach((prompt) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'prompt-card';
    button.textContent = prompt;
    button.addEventListener('click', () => sendMessage(prompt));
    elements.promptGrid.appendChild(button);
  });
}

elements.form.addEventListener('submit', (event) => {
  event.preventDefault();
  sendMessage(elements.input.value);
});

elements.newChatButton.addEventListener('click', resetConversation);

elements.input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendMessage(elements.input.value);
  }
});

renderPrompts();
renderMessages();
