const videosEl = document.getElementById('videos');
const searchEl = document.getElementById('search');
let videos = [];

function safeUrl(value) {
  try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; }
  catch { return ''; }
}
function render(list) {
  videosEl.innerHTML = '';
  if (!list.length) {
    videosEl.innerHTML = '<div class="empty"><h2>কোনো ভিডিও পাওয়া যায়নি</h2><p>অ্যাডমিন ভিডিও যোগ করলে এখানে দেখা যাবে।</p></div>';
    return;
  }
  list.forEach(video => {
    const card = document.createElement('article');
    card.className = 'video-card';
    const img = document.createElement('img');
    img.className = 'thumb';
    img.src = safeUrl(video.thumbnail) || 'https://placehold.co/640x360/172337/ffffff?text=Watchora';
    img.alt = 'ভিডিও থাম্বনেইল';
    img.loading = 'lazy';
    card.appendChild(img);
    card.addEventListener('click', () => playVideo(video.url));
    videosEl.appendChild(card);
  });
}
async function loadVideos() {
  try {
    const response = await fetch('/api/videos');
    if (!response.ok) throw new Error('Could not load videos');
    videos = await response.json();
    render(videos);
  } catch {
    videosEl.innerHTML = '<div class="empty"><h2>ভিডিও লোড করা যায়নি</h2><p>Cloudflare D1 সেটআপ এবং ডেপ্লয়মেন্ট পরীক্ষা করুন।</p></div>';
  }
}
function playVideo(rawUrl) {
  const url = safeUrl(rawUrl);
  if (!url) return;
  const player = document.getElementById('player');
  const area = document.getElementById('playerContent');
  area.innerHTML = '';
  const isFile = /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
  const media = document.createElement(isFile ? 'video' : 'iframe');
  if (isFile) { media.src = url; media.controls = true; media.autoplay = true; }
  else { media.src = url; media.allow = 'autoplay; fullscreen; picture-in-picture'; media.allowFullscreen = true; }
  area.appendChild(media);
  player.classList.remove('hidden');
}
function closePlayer() {
  document.getElementById('player').classList.add('hidden');
  document.getElementById('playerContent').innerHTML = '';
}
document.getElementById('closePlayer').addEventListener('click', closePlayer);
document.getElementById('player').addEventListener('click', e => { if (e.target.id === 'player') closePlayer(); });
function doSearch() {
  const q = searchEl.value.trim().toLocaleLowerCase();
  render(videos.filter(v => (v.url + ' ' + v.thumbnail).toLocaleLowerCase().includes(q)));
}
document.getElementById('searchBtn').addEventListener('click', doSearch);
searchEl.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
loadVideos();
