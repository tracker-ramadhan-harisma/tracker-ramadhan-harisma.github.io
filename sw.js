// Aplikasi Tracker Ramadhan HARISMA: selalu ambil versi terbaru saat online,
// pakai salinan terakhir saat offline.
const C = 'harisma-v1';
const CORE = ['./', 'index.html', 'kegiatan.html', 'logo.webp', 'pwa.js', 'manifest.webmanifest', 'icon-192.webp', 'icon-512.webp'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== C) await caches.delete(k);
    await self.clients.claim();
  })());
});

const keyOf = u => { const x = new URL(u); x.searchParams.delete('t'); x.searchParams.delete('v'); return x.href; };

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const same = u.origin === location.origin;
  const api = u.hostname === 'script.google.com';
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!same && !api && !font) return;

  if (font) { // huruf jarang berubah: pakai salinan, perbarui di belakang
    e.respondWith(caches.open(C).then(async c => {
      const hit = await c.match(r);
      const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }

  e.respondWith((async () => {
    const c = await caches.open(C);
    const nav = same && r.mode === 'navigate';
    const k = nav ? keyOf(u.origin + u.pathname) : keyOf(r.url);
    try {
      const res = same ? await fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }) : await fetch(r);
      if (res.ok) c.put(k, res.clone());
      return res;
    } catch (err) {
      const hit = (await c.match(k)) || (nav ? await c.match(new URL('./', location).href) : null);
      if (hit) return hit;
      throw err;
    }
  })());
});
