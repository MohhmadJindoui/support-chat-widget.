const widgetStyles = document.createElement('link');
widgetStyles.rel = 'stylesheet';
widgetStyles.href = new URL('./widget.css', document.currentScript.src).href;
document.head.append(widgetStyles);

const chatButton = document.createElement('button');
chatButton.id = 'support-chat-button';
chatButton.type = 'button';
chatButton.textContent = 'צ׳אט תמיכה';

const chatPanel = document.createElement('section');
chatPanel.id = 'support-chat-panel';
chatPanel.hidden = true;
chatPanel.dir = 'rtl';
chatPanel.setAttribute('aria-labelledby', 'support-chat-title');

chatPanel.innerHTML = `
<header class="chat-header">
  <h2 id="support-chat-title">צ׳אט תמיכה</h2>
  <button id="chat-close" type="button" aria-label="סגירת הצ׳אט">×</button>
</header>

<p>שלום! איך אפשר לעזור לכם?</p>
  <div id="chat-messages" role="log" aria-label="הודעות"></div>

  <form id="chat-form">
    <label for="chat-input">הודעה</label>
    <input id="chat-input" type="text" dir="auto"
           placeholder="...כתבו כאן" required>
    <button type="submit">שליחה</button>
  </form>
`;

chatButton.setAttribute('aria-controls', chatPanel.id);
chatButton.setAttribute('aria-expanded', 'false');
document.body.append(chatButton, chatPanel);

const closeButton = chatPanel.querySelector('#chat-close');
const chatForm = chatPanel.querySelector('#chat-form');
const chatInput = chatPanel.querySelector('#chat-input');
const chatMessages = chatPanel.querySelector('#chat-messages');

function setChatOpen(isOpen) {
    chatPanel.hidden = !isOpen;
    chatButton.setAttribute('aria-expanded', String(isOpen));
}

chatButton.addEventListener('click', () => {
    setChatOpen(chatPanel.hidden);
});

closeButton.addEventListener('click', () => {
    setChatOpen(false);
    chatButton.focus();
});

chatForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const message = chatInput.value.trim();
    if (!message) return;

    const messageLine = document.createElement('p');
    messageLine.dir = 'auto';
    messageLine.textContent = message;
    messageLine.classList.add('chat-bubble', 'chat-bubble--customer');
    chatMessages.append(messageLine);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    chatInput.value = '';
    chatInput.focus();

    setTimeout(() => {
        const replyLine = document.createElement('p');
        replyLine.textContent =
            'תמיכה: שלום! כדי לעזור עם הניקוי, מה דגם מכונת הקפה?';
        replyLine.classList.add('chat-bubble', 'chat-bubble--support');
        chatMessages.append(replyLine);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 700);
});