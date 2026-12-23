// Lets the game open with no internet once it has been played once.
// Always tries the internet first so new versions show up straight away.
const CACHE = 'playlab-v12';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'sounds/cat.m4a', 'sounds/sheep.m4a', 'sounds/horse.m4a', 'sounds/cow.m4a', 'sounds/lion.m4a', 'sounds/monkey.m4a', 'sounds/duck.m4a', 'sounds/dog.m4a', 'sounds/owl.m4a', 'sounds/pig.m4a', 'sounds/frog.m4a', 'sounds/n1.m4a', 'sounds/n2.m4a', 'sounds/n3.m4a', 'sounds/n4.m4a', 'sounds/n5.m4a', 'sounds/n6.m4a', 'sounds/n7.m4a', 'sounds/n8.m4a', 'sounds/n9.m4a', 'sounds/n10.m4a'];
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
