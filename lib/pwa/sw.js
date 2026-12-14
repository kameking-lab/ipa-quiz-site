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

function bypassCache(pathname) {
  return /^\/(?:admin|api|auth|billing|account|settings|me)(?:\/|$)/i.test(pathname) ||
    pathname === '/sw.js' || pathname === '/manifest.webmanifest';
}

function canSave(response) {
  return !/(?:^|,)\s*(?:private|no-store)\b/i.test(response.headers.get('Cache-Control') || '') &&
    (!response.url || !bypassCache(new URL(response.url).pathname));
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(PAGE_CACHE);
    try {
      const res = await fetch(OFFLINE_URL, { credentials: 'same-origin', cache: 'no-cache' });
      if (res.ok && canSave(res)) await cache.put(OFFLINE_URL, res);
    } catch { /* Existing visited pages are migrated even when offline. */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    // Preserve visited questions and their chunks BEFORE removing old caches.
    // They are only fallbacks offline; never serve migrated HTML ahead of network.
    // Remove private keys first, even if migration later fails for lack of space.
    for (const name of names.filter(name => CACHE_GROUPS.some(([, prefix]) => name.startsWith(prefix)))) {
      const cache = await caches.open(name);
      for (const key of await cache.keys()) {
        if (bypassCache(new URL(key.url).pathname)) await cache.delete(key, { ignoreVary: true });
      }
    }
    const migrated = [];
    try {
      for (const [current, prefix] of CACHE_GROUPS) {
        const target = await caches.open(current);
        for (const name of names.filter(n => n.startsWith(prefix) && n !== current).reverse()) {
          const old = await caches.open(name);
          // Do not evict a visited page or one of its chunks during migration.
          // Normal browsing still applies the per-cache bounds when storing.
          for (const request of await old.keys()) {
            if (bypassCache(new URL(request.url).pathname)) continue;
            if (!(await target.match(request))) {
              const response = await old.match(request);
              if (response && canSave(response)) await target.put(request, response);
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
    if (response && canSave(response)) return response;
  }
}

// Late idle chunks from the same visit must not immediately displace the
// runtime just reused by SAVE_QUESTION.
let latestScriptsAndStyles = new Set();
async function trimCache(cacheName, maxEntries, keep = new Set(), replacing) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  const excess = keys.length - maxEntries;
  if (excess <= 0) return;
  // Until the HTML write succeeds the previous edition must remain readable,
  // including its revision-specific figures, even if that write fails.
  if (replacing) {
    const previous = await savedResponse(CONTENT_CACHE, replacing);
    if (previous?.headers.get(SAVED_QUESTION) === replacing) {
      const revision = previous.headers.get(FIGURE_REVISION);
      for (const [url, family] of (await dependencies(previous)) ?? []) {
        if (family !== cacheName) continue;
        keep.add(url);
        if (revision && family === FIGURE_CACHE) keep.add(figureKey(url, revision));
      }
    }
  }
  const removable = keys.filter(key => {
    const url = new URL(key.url);
    const path = url.pathname + url.search;
    return path !== OFFLINE_URL && !keep.has(path);
  });
  await Promise.all(removable.slice(0, excess).map(key => cache.delete(key)));
  return removable.length < excess;
}

async function store(cacheName, request, response, limit) {
  // A storage quota failure must never turn a successful online response into offline HTML.
  try {
    const cache = await caches.open(cacheName);
    await cache.put(request, response);
    await trimCache(cacheName, limit, cacheName === STATIC_CACHE ? latestScriptsAndStyles : undefined);
  } catch { /* best effort */ }
}

// A label or a Next router (RSC) response is insufficient for a cold start.
// Use the canonical document, including the scripts needed for local grading.
const questionPath = path => typeof path === 'string' && /^\/q\/[\w-]+\/\d{4}-[\w-]+\/[\w-]+\/q\d+(?:[ab]|-[1-5])?(?:\?paper=1)?$/.test(path);
const SAVED_QUESTION = 'X-Offline-Question';
async function dependencies(response) {
  if (!response?.ok || !canSave(response) || response.redirected || !response.headers.get('content-type')?.includes('text/html')) return null;
  const html = await response.text();
  const marker = html.match(/data-offline-assets="([^"]*)"/);
  if (!marker) return null;
  const files = new Map();
  for (const match of html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="(\/_next\/static\/[^"]+?\.(?:js|css)(?:\?[^"]*)?)"[^>]*>/gi)) {
    if (/\bnomodule\b/i.test(match[0])) continue;
    files.set(match[1].replaceAll('&amp;', '&'), STATIC_CACHE);
  }
  function addChunks(data) {
    for (const match of data.matchAll(/"(?:\/_next\/)?(static\/(?:immutable\/)?chunks\/[\w%~.\[\]/-]+\.(?:js|css)(?:\?[\w=.&%-]+)?)"/g)) {
      const url = new URL('/_next/' + match[1], self.location.origin);
      if (url.pathname.startsWith('/_next/static/')) files.set(url.pathname + url.search, STATIC_CACHE);
    }
  }
  // Next streams Flight at arbitrary byte boundaries, even inside a filename.
  // Decode the data arguments in document order without executing inline JS.
  const flight = [];
  for (const [, script] of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    const push = script.trim().match(/^self\.__next_f\.push\(([\s\S]+)\);?$/);
    if (push) {
      const [type, data] = JSON.parse(push[1]);
      if (type === 1) flight.push(data);
      // Paths are ASCII, including in a binary Flight frame.
      if (type === 3) flight.push(atob(data));
    } else if (script.trimStart().startsWith('(globalThis[')) {
      addChunks(script);
    }
  }
  addChunks(flight.join(''));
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
  if (!response?.ok || !canSave(response) || response.status !== 200 || response.redirected || response.headers.get('content-length') === '0') return false;
  const type = response.headers.get('content-type') ?? '';
  const name = path.split('?')[0];
  if (name.endsWith('.js')) return /javascript/.test(type);
  if (name.endsWith('.css')) return type.includes('text/css');
  return type.startsWith(name.endsWith('.mp3') ? 'audio/' : 'image/');
}

// The HTML is the commit record. A first save can use the canonical figure URL.
// If that slot is occupied, stage a different key, leaving every reader intact.
const FIGURE_REVISION = 'X-Offline-Figures';
const figureKey = (url, revision) => '/_offline/' + revision + url;
async function savedFigure(url, revision) {
  const original = await savedResponse(FIGURE_CACHE, url);
  if (!revision || original?.headers.get(FIGURE_REVISION) === revision) return original;
  return savedResponse(FIGURE_CACHE, figureKey(url, revision));
}

// Keep the edition of the actual navigation, even if another tab saves a
// newer document at the same path, or the worker sleeps before a lazy load.
function questionKey(url) {
  const path = url.pathname.replace(/\/$/, '');
  return questionPath(path) && url.searchParams.get('paper') === '1' ? path + '?paper=1' : path;
}
const clientFiguresKey = id => '/_offline/client/' + id;
async function rememberClientFigures(id, path, page, files) {
  const revision = page.headers.get(FIGURE_REVISION);
  if (!id || !revision) return;
  const urls = [...files].filter(([, cache]) => cache === FIGURE_CACHE).map(([url]) => url);
  if (!urls.length) return;
  await store(PAGE_CACHE, clientFiguresKey(id), Response.json({ path, revision, urls }), MAX_PAGE_ENTRIES);
}

async function clientFigure(event, url) {
  if (!event.clientId) return;
  const referrer = event.request.referrer;
  const from = referrer && questionKey(new URL(referrer));
  if (from && !questionPath(from)) return;
  // Unavailable Cache Storage must not prevent ordinary network image loads.
  const record = await savedResponse(PAGE_CACHE, clientFiguresKey(event.clientId)).catch(() => undefined);
  if (!record) return;
  const { path, revision, urls } = await record.json();
  if ((from && from !== path) || !urls.includes(url)) return;
  const figure = await savedFigure(url, revision);
  return usableFile(figure, url) ? figure : Response.error();
}

async function offlineMedia(event, url) {
  const referrer = event.request.referrer || (event.clientId && (await self.clients.get(event.clientId))?.url);
  const from = referrer && questionKey(new URL(referrer));
  if (questionPath(from)) {
    const page = await savedResponse(CONTENT_CACHE, from);
    if (page?.headers.get(SAVED_QUESTION) === from) {
      const figure = await savedFigure(url, page.headers.get(FIGURE_REVISION));
      if (figure) return figure;
      // Eviction after navigation must not substitute a different edition.
      if ((await dependencies(page))?.get(url) === FIGURE_CACHE) return Response.error();
    }
  }
  return await savedResponse(FIGURE_CACHE, figureKey(url, 'network')) ?? savedResponse(FIGURE_CACHE, url);
}

async function completeFiles(files, checks, revision) {
  if (!files) return false;
  for (const [url, cache] of files) {
    if (cache === FIGURE_CACHE) {
      if (!usableFile(await savedFigure(url, revision), url)) return false;
    } else {
      if (!checks.has(url)) checks.set(url, usableFile(await savedResponse(cache, url), url));
      if (!checks.get(url)) return false;
    }
  }
  return true;
}

// Only SAVE_QUESTION (after the practice grant) publishes a document.
// A navigation, RSC prefetch or legacy document is never proof of a grant.
async function preparedPage(path, checks = new Map()) {
  const page = await savedResponse(CONTENT_CACHE, path);
  if (page?.headers.get(SAVED_QUESTION) !== path) return;
  const files = await dependencies(page.clone());
  if (await completeFiles(files, checks, page.headers.get(FIGURE_REVISION))) return { page, files };
}

let publishing = Promise.resolve();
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
  // Serialize only publication so two saves cannot both claim a vacant URL.
  publishing = publishing.then(() => publishQuestion(path, page, files, pending)).catch(() => {});
  await publishing;
}

async function publishQuestion(path, page, files, pending) {
  const revision = crypto.randomUUID();
  const staged = [];
  const scriptsAndStyles = new Set([...files.keys()].filter(url => files.get(url) === STATIC_CACHE));
  if (scriptsAndStyles.size > MAX_STATIC_ENTRIES || files.size - scriptsAndStyles.size > MAX_FIGURE_ENTRIES) return;
  let published = false;
  try {
    for (const { url, cache, resource } of pending) {
      const target = await caches.open(cache);
      if (cache === STATIC_CACHE) {
        await target.put(url, resource);
        continue;
      }
      const key = await savedResponse(cache, url) ? figureKey(url, revision) : url;
      const figure = new Response(resource.body, { headers: resource.headers });
      figure.headers.set(FIGURE_REVISION, revision);
      await target.put(key, figure);
      staged.push(key);
    }
    // Shared runtime chunks can be the oldest entries and absent from pending.
    // Trim before committing the HTML, then check the actual remaining files.
    const staticOverflow = await trimCache(STATIC_CACHE, MAX_STATIC_ENTRIES, new Set(scriptsAndStyles), path);
    const figureOverflow = staged.length && await trimCache(FIGURE_CACHE, MAX_FIGURE_ENTRIES, new Set(staged), path);
    if (!await completeFiles(files, new Map(), revision)) return;
    const saved = new Response(page.body, { headers: page.headers });
    saved.headers.set(SAVED_QUESTION, path);
    saved.headers.set(FIGURE_REVISION, revision);
    await (await caches.open(CONTENT_CACHE)).put(path, saved);
    latestScriptsAndStyles = scriptsAndStyles;
    published = true;
    // If the two editions alone exceeded the limit, the old one can now go.
    if (staticOverflow) await trimCache(STATIC_CACHE, MAX_STATIC_ENTRIES, scriptsAndStyles);
    if (figureOverflow) await trimCache(FIGURE_CACHE, MAX_FIGURE_ENTRIES, new Set(staged));
  } finally {
    if (!published && staged.length) {
      const cache = await caches.open(FIGURE_CACHE);
      await Promise.all(staged.map(key => cache.delete(key)));
    }
  }
  await trimCache(CONTENT_CACHE, MAX_CONTENT_ENTRIES, new Set([path]));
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
      if (!url.search || url.search === '?paper=1') stored.add(url.pathname + url.search);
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

// A new document may still report navigator.onLine when its network request
// failed. Mark only the fallback HTML, without changing the stored response.
async function offlineDocument(response) {
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = await response.text();
  const marked = new Response(html.replace(/<html\b/i, '<html data-offline-document'), response);
  marked.headers.delete('content-encoding');
  marked.headers.delete('content-length');
  return marked;
}

async function networkFirst(event, cacheName, limit) {
  const { request } = event;
  const url = new URL(request.url);
  const path = questionKey(url);
  const question = questionPath(path);
  // Ordinary online image loads must never overwrite a saved edition.
  const media = cacheName === FIGURE_CACHE;
  const key = media ? figureKey(url.pathname + url.search, 'network') : request;
  if (media) {
    const figure = await clientFigure(event, url.pathname + url.search);
    if (figure) return figure;
  }
  try {
    // Revalidate HTTP caches too (including HTML, RSC and versionless images).
    const response = await fetch(request, { cache: 'no-cache' });
    if (response.ok && canSave(response) && !question) event.waitUntil(store(cacheName, key, response.clone(), limit));
    return response;
  } catch {
    if (question) {
      if (request.mode !== 'navigate') return Response.error();
      const saved = await preparedPage(path).catch(() => undefined);
      if (saved) {
        await rememberClientFigures(event.resultingClientId, path, saved.page, saved.files);
        return offlineDocument(saved.page);
      }
    } else {
      const cached = media ? await offlineMedia(event, url.pathname + url.search) : await savedResponse(cacheName, request);
      if (cached) return request.mode === 'navigate' && path === OFFLINE_URL ? offlineDocument(cached) : cached;
    }
    if (request.mode === 'navigate') {
      const offline = await savedResponse(PAGE_CACHE, OFFLINE_URL);
      if (offline) return offlineDocument(offline);
    }
    // Never send an HTML offline shell as an RSC/script response.
    return Response.error();
  }
}

async function cacheFirst(event) {
  const cached = await savedResponse(STATIC_CACHE, event.request);
  if (cached) return cached;
  const response = await fetch(event.request);
  if (response.ok && canSave(response)) event.waitUntil(store(STATIC_CACHE, event.request, response.clone(), MAX_STATIC_ENTRIES));
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  // Keep auth, updates and the manifest out of Cache Storage.
  if (bypassCache(url.pathname)) return;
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
