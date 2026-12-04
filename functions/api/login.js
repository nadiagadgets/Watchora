export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return Response.json({error:'Invalid request'}, {status:400}); }
  if (!env.ADMIN_PASSWORD || body.password !== env.ADMIN_PASSWORD) {
    return Response.json({error:'পাসওয়ার্ড সঠিক নয়'}, {status:401});
  }
  const data = new TextEncoder().encode(env.ADMIN_PASSWORD);
  const digest = await crypto.subtle.digest('SHA-256', data);
  const token = [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2,'0')).join('');
  return Response.json({ token });
}
