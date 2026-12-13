// Served at /sw.js with a build-specific version by app/sw.js/route.ts.
const CACHE_VERSION = '__PWA_BUILD_ID__';
const STATIC_CACHE = `ipa-quiz-static-${CACHE_VERSION}`;
const PAGE_CACHE = `ipa-quiz-pages-${CACHE_VERSION}`;
const CONTENT_CACHE = `ipa-quiz-content-${CACHE_VERSION}`;
const FIGURE_CACHE = `ipa-quiz-figures-${CACHE_VERSION}`;
const MAX_FIGURE_ENTRIES = 400;
const OFFLINE_URL = '/offline';
const MAX_CONTENT_ENTRIES = 100;
const MAX_PAGE_ENTRIES = 50;
const MAX_STATIC_ENTRIES = 200;
const CONTENT_PATH_PREFIXES = ['/q/', '/essays/', '/blog/'];
const CACHE_GROUPS = [
  [FIGURE_CACHE, 'ipa-quiz-figures-', MAX_FIGURE_ENTRIES],
  [STATIC_CACHE, 'ipa-quiz-static-', MAX_STATIC_ENTRIES],
  [PAGE_CACHE, 'ipa-quiz-pages-', MAX_PAGE_ENTRIES],
  [CONTENT_CACHE, 'ipa-quiz-content-', MAX_CONTENT_ENTRIES],
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(PAGE_CACHE);
    try {
      const res = await fetch(OFFLINE_URL, { credentials: 'same-origin', cache: 'no-cache' });
      if (res.ok) await cache.put(OFFLINE_URL, res);
    } catch { /* Existing visited pages are migrated even when offline. */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    // Preserve visited questions and their chunks BEFORE removing old caches.
    // They are only fallbacks offline; never serve migrated HTML ahead of network.
    const migrated = [];
    try {
      for (const [current, prefix] of CACHE_GROUPS) {
        const target = await caches.open(current);
        for (const name of names.filter(n => n.startsWith(prefix) && n !== current).reverse()) {
          const old = await caches.open(name);
          // Do not evict a visited page or one of its chunks during migration.
          // Normal browsing still applies the per-cache bounds when storing.
          for (const request of await old.keys()) {
            if (!(await target.match(request))) {
              const response = await old.match(request);
              if (response) await target.put(request, response);
            }
          }
          migrated.push(name);
        }
      }
      // Delete only the cache families actually copied above. Unknown
      // ipa-quiz-* stores may belong to another feature and must survive.
      await Promise.all(migrated.map(name => caches.delete(name)));
    } catch { /* Keep every old cache on quota/copy failure; read it below. */ }
    await self.clients.claim();
  })());
});

async function savedResponse(cacheName, request) {
  const prefix = CACHE_GROUPS.find(([name]) => name === cacheName)[1];
  const names = await caches.keys();
  for (const name of [cacheName, ...names.filter(n => n.startsWith(prefix) && n !== cacheName).reverse()]) {
    // Avoid creating an empty cache if a failed migration left only old stores.
    if (!names.includes(name)) continue;
    const response = await (await caches.open(name)).match(request);
    if (response) return response;
  }
}

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  const removable = keys.filter(key => {
    const url = new URL(key.url);
    return url.pathname + url.search !== OFFLINE_URL;
  });
  await Promise.all(removable.slice(0, Math.max(0, keys.length - maxEntries)).map(key => cache.delete(key)));
}

async function store(cacheName, request, response, limit) {
  // A storage quota failure must never turn a successful online response into offline HTML.
  try {
    const cache = await caches.open(cacheName);
    await cache.put(request, response);
    await trimCache(cacheName, limit);
  } catch { /* best effort */ }
}

// A label or a Next router (RSC) response is insufficient for a cold start.
// Use the canonical document, including the scripts needed for local grading.
const questionPath = path => typeof path === 'string' && /^\/q\/[\w-]+\/\d{4}-[\w-]+\/[\w-]+\/q\d+(?:[ab]|-[1-5])?$/.test(path);
const SAVED_QUESTION = 'X-Offline-Question';
async function dependencies(response) {
  if (!response?.ok || response.redirected || !response.headers.get('content-type')?.includes('text/html')) return null;
  const html = await response.text();
  const marker = html.match(/data-offline-assets="([^"]*)"/);
  if (!marker) return null;
  const files = new Map();
  for (const match of html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="(\/_next\/static\/[^"]+?\.(?:js|css)(?:\?[^"]*)?)"[^>]*>/gi)) {
    if (/\bnomodule\b/i.test(match[0])) continue;
    files.set(match[1].replaceAll('&amp;', '&'), STATIC_CACHE);
  }
  // The App Router can reference client components only in inline Flight
  // records. Their chunks are required even without a matching preload tag.
  for (const script of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (!script[1].includes('self.__next_f.push')) continue;
    for (const match of script[1].matchAll(/"(?:\/_next\/)?(static\/chunks\/[\w%~.\[\]/-]+\.(?:js|css)(?:\?[\w=.&%-]+)?)\\?"/g)) {
      const url = new URL('/_next/' + match[1], self.location.origin);
      if (url.pathname.startsWith('/_next/static/')) files.set(url.pathname + url.search, STATIC_CACHE);
    }
  }
  if (![...files.keys()].some(name => name.split('?')[0].endsWith('.js'))) return null;
  for (const path of JSON.parse(decodeURIComponent(marker[1]))) {
    const url = new URL(path, self.location.origin);
    if (url.origin !== self.location.origin || url.pathname.startsWith('/api/') ||
        !/\.(?:png|jpe?g|webp|gif|svg|mp3)$/i.test(url.pathname)) return null;
    files.set(url.pathname + url.search, FIGURE_CACHE);
  }
  return files;
}

function usableFile(response, path) {
  if (!response?.ok || response.status !== 200 || response.redirected || response.headers.get('content-length') === '0') return false;
  const type = response.headers.get('content-type') ?? '';
  const name = path.split('?')[0];
  if (name.endsWith('.js')) return /javascript/.test(type);
  if (name.endsWith('.css')) return type.includes('text/css');
  return type.startsWith(name.endsWith('.mp3') ? 'audio/' : 'image/');
}

async function completeFiles(files, checks) {
  if (!files) return false;
  for (const [url, cache] of files) {
    if (!checks.has(url)) checks.set(url, usableFile(await savedResponse(cache, url), url));
    if (!checks.get(url)) return false;
  }
  return true;
}

// Only SAVE_QUESTION (after the practice grant) publishes a document.
// A navigation, RSC prefetch or legacy document is never proof of a grant.
async function preparedPage(path, checks = new Map()) {
  const page = await savedResponse(CONTENT_CACHE, path);
  if (page?.headers.get(SAVED_QUESTION) !== path) return;
  if (await completeFiles(await dependencies(page.clone()), checks)) return page;
}

async function prepareQuestion(path) {
  const page = await fetch(path, { cache: 'no-cache' });
  const files = await dependencies(page.clone());
  if (!files) return;
  // Fetch the whole new set before replacing any mutable figures or HTML.
  const pending = [];
  for (const [url, cache] of files) {
    if (cache === STATIC_CACHE && usableFile(await savedResponse(cache, url), url)) continue;
    const resource = await fetch(url, { cache: 'no-cache' });
    if (!usableFile(resource, url)) return;
    pending.push({ url, cache, resource });
  }
  for (const { url, cache, resource } of pending) {
    await (await caches.open(cache)).put(url, resource);
  }
  for (const cache of new Set(pending.map(item => item.cache))) {
    await trimCache(cache, cache === STATIC_CACHE ? MAX_STATIC_ENTRIES : MAX_FIGURE_ENTRIES);
  }
  if (!await completeFiles(files, new Map())) return;
  const saved = new Response(page.body, { headers: page.headers });
  saved.headers.set(SAVED_QUESTION, path);
  await store(CONTENT_CACHE, path, saved, MAX_CONTENT_ENTRIES);
}

async function availableQuestions(paths) {
  const checks = new Map();
  const available = [];
  // Avoid opening caches for hundreds of stale history labels.
  const stored = new Set();
  for (const name of await caches.keys()) {
    if (!name.startsWith('ipa-quiz-content-')) continue;
    for (const request of await (await caches.open(name)).keys()) {
      const url = new URL(request.url);
      if (!url.search) stored.add(url.pathname);
    }
  }
  for (const path of new Set(paths.filter(questionPath))) {
    if (!stored.has(path)) continue;
    try {
      if (await preparedPage(path, checks)) available.push(path);
    } catch { /* Ignore invalid or evicted documents independently. */ }
  }
  return available;
}

async function networkFirst(event, cacheName, limit) {
  const { request } = event;
  const path = new URL(request.url).pathname.replace(/\/$/, '');
  const question = questionPath(path);
  try {
    // Revalidate HTTP caches too (including HTML, RSC and versionless images).
    const response = await fetch(request, { cache: 'no-cache' });
    if (response.ok && !question) event.waitUntil(store(cacheName, request, response.clone(), limit));
    return response;
  } catch {
    const cached = question
      ? request.mode === 'navigate' && await preparedPage(path).catch(() => undefined)
      : await savedResponse(cacheName, request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const offline = await savedResponse(PAGE_CACHE, OFFLINE_URL);
      if (offline) return offline;
    }
    // Never send an HTML offline shell as an RSC/script response.
    return Response.error();
  }
}

async function cacheFirst(event) {
  const cached = await savedResponse(STATIC_CACHE, event.request);
  if (cached) return cached;
  const response = await fetch(event.request);
  if (response.ok) event.waitUntil(store(STATIC_CACHE, event.request, response.clone(), MAX_STATIC_ENTRIES));
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  // Keep auth, updates and the manifest out of Cache Storage.
  if (url.pathname.startsWith('/api/') || url.pathname === '/sw.js' || url.pathname === '/manifest.webmanifest') return;
  // Next gives local static image imports content-addressed URLs, including
  // when an optimizer URL wraps the import. Versionless images stay network-first.
  const immutableImage = url.pathname === '/_next/image' &&
    /^\/_next\/static\/(?:immutable\/)?media\/[^/]+\.[a-z0-9~_-]{8,}\.[a-z]+$/i.test(url.searchParams.get('url') ?? '');
  if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/fonts/') || immutableImage) {
    event.respondWith(cacheFirst(event));
    return;
  }
  if (/\.(?:png|jpe?g|webp|gif|svg|mp3)$/i.test(url.pathname)) {
    event.respondWith(networkFirst(event, FIGURE_CACHE, MAX_FIGURE_ENTRIES));
    return;
  }
  const content = CONTENT_PATH_PREFIXES.some(prefix => url.pathname.startsWith(prefix));
  event.respondWith(networkFirst(event, content ? CONTENT_CACHE : PAGE_CACHE,
    content ? MAX_CONTENT_ENTRIES : MAX_PAGE_ENTRIES));
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SAVE_QUESTION' && questionPath(event.data.path)) {
    event.waitUntil(prepareQuestion(event.data.path).catch(() => {}));
  }
  if (event.data?.type === 'CHECK_QUESTIONS' && Array.isArray(event.data.paths)) {
    event.waitUntil(availableQuestions(event.data.paths).catch(() => []).then(paths => event.ports[0]?.postMessage(paths)));
  }
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
  // A client compares its HTML build against the controlling worker, including
  // pages restored from an offline cache or a suspended standalone window.
  if (event.data?.type === 'GET_VERSION') event.ports[0]?.postMessage({ version: CACHE_VERSION });
});

// Push notifications: server pushes JSON {title, body, url, tag} payload.
// Falls back to sensible defaults when payload is missing.
self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = { title: '過去問AI', body: event.data ? event.data.text() : '' };
  }
  const title = payload.title || '過去問AI';
  const body = payload.body || 'デイリーチャレンジが届きました';
  const url = payload.url || '/challenge';
  const tag = payload.tag || 'ipa-quiz-default';
  const options = {
    body,
    icon: '/icon-192.svg',
    badge: '/icon-192.svg',
    tag,
    data: { url },
    renotify: false,
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.navigate(url);
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(url);
      return undefined;
    }),
  );
});
