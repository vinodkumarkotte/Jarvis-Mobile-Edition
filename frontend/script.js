const chat = document.getElementById('chat');
const input = document.getElementById('msg');
const sendBtn = document.getElementById('send');

function handleSend() {
  const t = input.value.trim();
  if (!t) return;

  add('YOU: ' + t, 'user');
  input.value = '';

  const aiBubble = add('J.A.R.V.I.S: Processing...', 'ai');
  sendBtn.disabled = true;

  setTimeout(() => {
    aiBubble.innerText = 'J.A.R.V.I.S: Systems online. How may I assist you, Boss?';
    chat.scrollTop = chat.scrollHeight;
    sendBtn.disabled = false;
  }, 1000);
}

sendBtn.addEventListener('click', handleSend);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    handleSend();
  }
});

function add(text, who) {
  const d = document.createElement('div');
  d.className = 'msg ' + who;
  d.innerText = text;
  chat.appendChild(d);
  chat.scrollTop = chat.scrollHeight;
  return d;
}
