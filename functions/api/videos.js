export async function onRequestGet({ env }) {
  const { results } = await env.DB.prepare(
    'SELECT id, url, thumbnail FROM videos ORDER BY id DESC'
  ).all();
  return Response.json(results || []);
}

export async function onRequestPost({ request, env }) {
  const auth = await authorize(request, env);
  if (!auth) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  let body;
  try { body = await request.json(); } catch { return Response.json({error:'Invalid JSON'}, {status:400}); }
  const url = validUrl(body.url), thumbnail = validUrl(body.thumbnail);
  if (!url || !thumbnail) return Response.json({error:'সঠিক ভিডিও ও Thumbnail URL দিন'}, {status:400});
  await env.DB.prepare('INSERT INTO videos (url, thumbnail) VALUES (?, ?)').bind(url, thumbnail).run();
  return Response.json({ success: true });
}

export async function onRequestDelete({ request, env, params }) {
  const auth = await authorize(request, env);
  if (!auth) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) return Response.json({error:'Invalid ID'}, {status:400});
  await env.DB.prepare('DELETE FROM videos WHERE id = ?').bind(id).run();
  return Response.json({ success: true });
}

async function authorize(request, env) {
  const token = request.headers.get('Authorization') || '';
  const expected = await hash(env.ADMIN_PASSWORD || '');
  return !!env.ADMIN_PASSWORD && token === `Bearer ${expected}`;
}
async function hash(value) {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2,'0')).join('');
}
function validUrl(value) {
  try { const u = new URL(value); return ['http:','https:'].includes(u.protocol) ? u.href : ''; }
  catch { return ''; }
}
