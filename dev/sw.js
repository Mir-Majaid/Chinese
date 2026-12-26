/* Offline copy of the study app.
   Page: the newest version first; the saved copy only when the internet is slow or missing.
   Voices: kept after the first use (each file has a number in its address, so a changed file is always loaded again). */
const S = self.registration.scope, PAGE = 'mc-page-1|' + S, VOICE = 'mc-voice-1|' + S, KEEP = 24;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.endsWith('|' + S) && k !== PAGE && k !== VOICE) await caches.delete(k);
  await self.clients.claim();
  try { const c = await caches.open(PAGE); if (!await c.match(S)) { const r = await fetch(S); if (r.ok) await c.put(S, r); } } catch (_) {}
})()));
async function page(req) {
  const c = await caches.open(PAGE), old = await c.match(S);
  const net = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { if (r.ok && !r.redirected) c.put(S, r.clone()).catch(() => {}); return r; });
  if (!old) return net;
  /* the whole new page must be here in time, not only its first bytes: on slow internet the saved copy opens at once */
  const whole = net.then(async r => r.ok ? new Response(await r.blob(), { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }) : r);
  whole.catch(() => {});
  return Promise.race([whole, new Promise(ok => setTimeout(ok, 3000))]).then(r => r && r.ok ? r : old, () => old);
}
async function voice(req) {
  const c = await caches.open(VOICE), hit = await c.match(req.url);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok) {
    const copy = r.clone(), path = new URL(req.url).pathname;
    (async () => {
      const ks = await c.keys();
      for (const k of ks) if (new URL(k.url).pathname === path) await c.delete(k);
      await c.put(req.url, copy);
      const now = await c.keys();
      for (const k of now.slice(0, Math.max(0, now.length - KEEP))) await c.delete(k);
    })().catch(() => {});
  }
  return r;
}
async function small(req) {
  const c = await caches.open(PAGE), old = await c.match(req.url);
  const net = fetch(req).then(async r => {
    if (r.ok) { const copy = r.clone(), path = new URL(req.url).pathname; (async () => { for (const k of await c.keys()) if (k.url !== req.url && new URL(k.url).pathname === path) await c.delete(k); await c.put(req.url, copy); })().catch(() => {}); }
    return r; });
  if (old) { net.catch(() => {}); return old; }
  return net;
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin || !r.url.startsWith(S)) return;
  const rest = r.url.slice(S.length).split(/[?#]/)[0];
  if (rest === '' || rest === 'index.html') { if (r.mode === 'navigate') e.respondWith(page(r)); return; }
  if (/^aud\/.+\.json$/.test(rest)) { if (u.search) e.respondWith(voice(r)); return; }
  if (/^(icon-[\w-]+\.png|manifest\.json|bao3d\.js|snd\.json|bao\/\w+\.webp)$/.test(rest)) e.respondWith(small(r));
  /* everything else (version.json, other folders such as dev/) goes straight to the internet */
});
