// Lets the game open with no internet once it has been played once.
// Always tries the internet first so new versions show up straight away.
const CACHE = 'playlab-v16';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'sounds/cat.m4a', 'sounds/sheep.m4a', 'sounds/horse.m4a', 'sounds/cow.m4a', 'sounds/lion.m4a', 'sounds/monkey.m4a', 'sounds/duck.m4a', 'sounds/dog.m4a', 'sounds/owl.m4a', 'sounds/pig.m4a', 'sounds/frog.m4a', 'sounds/n1.m4a', 'sounds/n2.m4a', 'sounds/n3.m4a', 'sounds/n4.m4a', 'sounds/n5.m4a', 'sounds/n6.m4a', 'sounds/n7.m4a', 'sounds/n8.m4a', 'sounds/n9.m4a', 'sounds/n10.m4a', 'sounds/abc-a.m4a', 'sounds/abc-b.m4a', 'sounds/abc-c.m4a', 'sounds/abc-d.m4a', 'sounds/abc-e.m4a', 'sounds/abc-f.m4a', 'sounds/abc-g.m4a', 'sounds/abc-h.m4a', 'sounds/abc-i.m4a', 'sounds/abc-j.m4a', 'sounds/abc-k.m4a', 'sounds/abc-l.m4a', 'sounds/abc-m.m4a', 'sounds/abc-n.m4a', 'sounds/abc-o.m4a', 'sounds/abc-p.m4a', 'sounds/abc-q.m4a', 'sounds/abc-r.m4a', 'sounds/abc-s.m4a', 'sounds/abc-t.m4a', 'sounds/abc-u.m4a', 'sounds/abc-v.m4a', 'sounds/abc-w.m4a', 'sounds/abc-x.m4a', 'sounds/abc-y.m4a', 'sounds/abc-z.m4a', 'sounds/color-red.m4a', 'sounds/color-blue.m4a', 'sounds/color-yellow.m4a', 'sounds/color-green.m4a', 'sounds/color-purple.m4a', 'sounds/color-orange.m4a', 'sounds/color-white.m4a', 'sounds/color-light-blue.m4a', 'sounds/color-light-yellow.m4a', 'sounds/color-pink.m4a'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(m => m || caches.match('./')))
  );
});
