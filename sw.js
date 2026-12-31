// Rangkaian dahulu supaya versi baharu diterima; salinan simpanan digunakan bila tiada internet.
const STOR = 'satu-satu-4';
const FAIL = ['./', 'index.html', 'css/gaya.css', 'manifest.webmanifest', 'ikon/ikon.svg', 'ikon/ikon-180.png', 'ikon/ikon-512.png', 'audio/manifest.json',
  ...['app', 'garisan', 'ibubapa', 'jadual', 'kandungan', 'klip', 'lukisan', 'rakaman', 'sesi', 'simpan', 'skrin', 'suara', 'aktiviti/baca', 'aktiviti/kira', 'aktiviti/tulis'].map(f => `js/${f}.js`)];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(STOR); await c.addAll(FAIL);
  const m = await (await fetch('audio/manifest.json', { cache: 'no-cache' })).json(); await c.addAll([...new Set(Object.values(m).map(x => 'audio/' + x.fail))]); self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('satu-satu-') && k !== STOR) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(STOR);
    try { const r = await fetch(e.request, { signal: AbortSignal.timeout(4000) }); if (r.status === 200) c.put(e.request, r.clone()); return r; }
    catch { const r = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await c.match('index.html')); if (!r) return Response.error();
      const julat = /^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('range') || ''); if (!julat) return r; // Safari meminta audio secara julat.
      const b = await r.arrayBuffer(), m = +julat[1], t = julat[2] ? Math.min(+julat[2], b.byteLength - 1) : b.byteLength - 1; return new Response(b.slice(m, t + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${m}-${t}/${b.byteLength}`, 'Content-Length': String(t - m + 1) } }); }
  })());
});
