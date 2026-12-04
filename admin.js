let token = '';
const loginBox = document.getElementById('loginBox');
const adminBox = document.getElementById('adminBox');
const loginMessage = document.getElementById('loginMessage');
const message = document.getElementById('message');

document.getElementById('login').addEventListener('click', async () => {
  const password = document.getElementById('password').value;
  loginMessage.textContent = 'যাচাই করা হচ্ছে...';
  try {
    const res = await fetch('/api/login', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({password})});
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    token = data.token;
    loginBox.classList.add('hidden');
    adminBox.classList.remove('hidden');
    loadList();
  } catch (e) { loginMessage.textContent = e.message; }
});
document.getElementById('addForm').addEventListener('submit', async e => {
  e.preventDefault();
  const url = document.getElementById('videoUrl').value.trim();
  const thumbnail = document.getElementById('thumbnailUrl').value.trim();
  try {
    const res = await fetch('/api/videos', {method:'POST', headers:{'Content-Type':'application/json','Authorization':`Bearer ${token}`}, body:JSON.stringify({url, thumbnail})});
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not add video');
    message.textContent = 'ভিডিও যোগ হয়েছে।';
    e.target.reset();
    loadList();
  } catch (e) { message.textContent = e.message; }
});
async function loadList() {
  const box = document.getElementById('list');
  try {
    const res = await fetch('/api/videos');
    const list = await res.json();
    box.innerHTML = '';
    if (!list.length) { box.textContent = 'এখনো কোনো ভিডিও নেই।'; return; }
    list.forEach(v => {
      const row = document.createElement('div'); row.className = 'item';
      const span = document.createElement('span'); span.textContent = v.url;
      const btn = document.createElement('button'); btn.textContent = 'Delete';
      btn.addEventListener('click', () => removeVideo(v.id));
      row.append(span, btn); box.appendChild(row);
    });
  } catch { box.textContent = 'তালিকা লোড করা যায়নি।'; }
}
async function removeVideo(id) {
  if (!confirm('ভিডিওটি মুছে ফেলবেন?')) return;
  const res = await fetch(`/api/videos/${id}`, {method:'DELETE', headers:{'Authorization':`Bearer ${token}`}});
  if (res.ok) { message.textContent = 'ভিডিও মুছে ফেলা হয়েছে।'; loadList(); }
  else message.textContent = 'মুছে ফেলা যায়নি।';
}
document.getElementById('logout').addEventListener('click', () => {
  token = ''; adminBox.classList.add('hidden'); loginBox.classList.remove('hidden');
  document.getElementById('password').value = '';
});
