// Mở được khi mất mạng: có mạng thì lấy bản mới, không có thì dùng bản đã lưu.
const CACHE = 'muanha-v1';
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('muanha-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const own = u.origin === location.origin, font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!own && !font) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(r, { ignoreSearch: own });
    const net = fetch(r).then(x => { if (x.ok || x.type === 'opaque') c.put(r, x.clone()); return x; });
    if (r.mode !== 'navigate') return hit || net;
    const slow = new Promise((_, no) => setTimeout(no, 3000));
    try { const x = await Promise.race([net, slow]); if (x.ok) return x; } catch {}
    net.catch(() => {});
    return hit || (await c.match('./index.html')) || net;
  })());
});
