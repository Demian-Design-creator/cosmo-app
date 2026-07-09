/* COSMO Service Worker — オフライン対応（PWA）
   方針：同一オリジンはネットワーク優先（更新を確実に取得）→失敗時キャッシュ（オフライン起動）。
   GitHub API（CLOUD SYNC）等の外部オリジンには一切介入しない。 */
const CACHE = 'cosmo-v1';
const SHELL = [
  './',
  './index.html',
  './DotGothic16.ttf',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== 'GET') return; // 外部API・非GETは素通し
  e.respondWith(
    fetch(e.request)
      .then(res => {
        /* 正常レスポンスのみキャッシュ（デプロイ中の404等でプリキャッシュ済みの
           正常なシェルを壊さない＝オフライン起動の破損防止） */
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(e.request, { ignoreSearch: true })
          .then(m => m || caches.match('./index.html')))
  );
});
