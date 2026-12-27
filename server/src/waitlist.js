// Android waitlist: people leave an email on meetbagha.com/get to hear when Bagha is on Google Play.
// Stored in the FAM KV namespace under "wl:<email>". Exported by .github/workflows/waitlist.yml.
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i;
export async function waitlistRoute(request, url, env, reply) {
  if (url.pathname !== '/waitlist') return null;
  if (request.method !== 'POST') return reply({ error: 'not_found' }, 404);
  if (!env.FAM) return reply({ error: 'not_set_up' }, 503);
  let b; try { b = await request.json(); } catch { return reply({ error: 'bad_json' }, 400); }
  const email = String(b.email || '').trim().toLowerCase();
  if (!EMAIL.test(email)) return reply({ error: 'bad_email' }, 400);
  const ip = request.headers.get('CF-Connecting-IP') || 'x';
  const rk = 'wlrate:' + ip, n = Number(await env.FAM.get(rk)) || 0;
  if (n >= 10) return reply({ error: 'slow_down' }, 429);
  await env.FAM.put(rk, String(n + 1), { expirationTtl: 3600 });
  const key = 'wl:' + email;
  if (!(await env.FAM.get(key))) {
    await env.FAM.put(key, JSON.stringify({ at: new Date().toISOString(), platform: String(b.platform || '').slice(0, 10), src: String(b.src || '').slice(0, 40) }));
  }
  return reply({ ok: true });
}
