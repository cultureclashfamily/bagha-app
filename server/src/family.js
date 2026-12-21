// Family save: keeps a family's learners and progress so every phone in the family sees the same Bagha,
// and so the family league is real. Stored in Cloudflare KV (binding FAM).
// A family is identified by a long random id that only the family's phones know. To add another phone,
// a phone asks for a short join code that works for 15 minutes.

const ID_RE = /^[A-Za-z0-9_-]{24,40}$/;
const CODE_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I, easy to read out
const MAX_BYTES = 300_000;
const MAX_LEARNERS = 6;
const KEEP = { expirationTtl: 2 * 365 * 24 * 3600 }; // deleted after 2 years without a lesson (see the privacy policy)

const rand = (n, abc) => {
  const b = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(b, x => abc[x % abc.length]).join('');
};
const newId = () => rand(32, 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789');

// Keeps the newest copy of each learner (by its `upd` time), so phones never undo each other's lessons.
export function mergeLearners(a, b) {
  const byId = new Map();
  for (const p of [...(a || []), ...(b || [])]) {
    if (!p || typeof p.id !== 'string' || typeof p.name !== 'string') continue;
    const old = byId.get(p.id);
    if (!old || (Number(p.upd) || 0) > (Number(old.upd) || 0)) byId.set(p.id, p);
  }
  return [...byId.values()].sort((x, y) => (Number(x.startDay) || 0) - (Number(y.startDay) || 0)).slice(0, MAX_LEARNERS);
}

async function getFam(env, id) {
  const v = await env.FAM.get('fam:' + id, 'json');
  return v && Array.isArray(v.profiles) ? v : null;
}

// Returns a Response, or null if the path isn't a family route.
export async function familyRoute(request, url, env, reply) {
  const p = url.pathname;
  if (p === '/report') {
    // Someone flagged an Ask Bagha answer as wrong or not OK for children. Kept for a year for the family to review.
    if (!env.FAM || request.method !== 'POST') return reply({ error: 'not_found' }, 404);
    let b = {};
    try { b = JSON.parse((await request.text()).slice(0, 4000)); } catch { return reply({ error: 'bad_request' }, 400); }
    const keep = { q: String(b.q || '').slice(0, 300), why: String(b.why || '').slice(0, 20), rom: String(b.rom || '').slice(0, 200), en: String(b.en || '').slice(0, 200), note: String(b.note || '').slice(0, 400), status: String(b.status || '').slice(0, 20), at: new Date().toISOString() };
    await env.FAM.put('report:' + Date.now() + ':' + rand(4, CODE_ABC), JSON.stringify(keep), { expirationTtl: 365 * 24 * 3600 });
    return reply({ ok: true });
  }
  if (!p.startsWith('/family') && p !== '/join') return null;
  if (!env.FAM) return reply({ error: 'not_set_up' }, 503);
  if (request.method !== 'POST') return reply({ error: 'not_found' }, 404);
  const text = await request.text();
  if (text.length > MAX_BYTES) return reply({ error: 'too_big' }, 413);
  let body = {};
  try { body = text ? JSON.parse(text) : {}; } catch { return reply({ error: 'bad_request' }, 400); }

  // New family, with this phone's learners.
  if (p === '/family/new') {
    const id = newId();
    const profiles = mergeLearners([], body.profiles);
    await env.FAM.put('fam:' + id, JSON.stringify({ profiles, at: Date.now() }), KEEP);
    return reply({ fam: id, profiles });
  }

  // Join with a short code: returns the family id.
  if (p === '/join') {
    const code = String(body.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 6) return reply({ error: 'bad_code' }, 400);
    const id = await env.FAM.get('code:' + code);
    if (!id) return reply({ error: 'bad_code' }, 404);
    const fam = await getFam(env, id);
    if (!fam) return reply({ error: 'bad_code' }, 404);
    return reply({ fam: id, profiles: fam.profiles });
  }

  const m = p.match(/^\/family\/([^/]+)(\/code)?$/);
  if (!m || !ID_RE.test(m[1])) return reply({ error: 'not_found' }, 404);
  const id = m[1];
  const fam = await getFam(env, id);
  if (!fam) return reply({ error: 'no_family' }, 404);

  // A join code for another phone, valid 15 minutes.
  if (m[2]) {
    const code = rand(6, CODE_ABC);
    await env.FAM.put('code:' + code, id, { expirationTtl: 900 });
    return reply({ code, minutes: 15 });
  }

  // Sync: merge this phone's learners in and send back the whole family. Only writes when something changed.
  const profiles = mergeLearners(fam.profiles, body.profiles);
  if (JSON.stringify(profiles) !== JSON.stringify(fam.profiles)) {
    await env.FAM.put('fam:' + id, JSON.stringify({ profiles, at: Date.now() }), KEEP);
  }
  return reply({ profiles });
}
