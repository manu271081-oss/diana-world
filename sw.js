/* Diana World 3.0 — offline pack, revision 11.
 * Keep a separate cache for each release to avoid changing assets behind
 * a running service worker. Never delete caches belonging to other apps. */
const CACHE = 'diana-world-v30-r11';
const PREFIX = 'diana-world-';
const REV = '30r11';
const ROOT = new URL('./', self.registration.scope);
const MAIN = new URL('index.html', ROOT).href;
const CORE = [
  'index.html', 'manifest.json', 'icon.png', 'icon512.png',
  'misiones-27.js', 'pintura28.css', 'pintura28.js',
  'tartas28.js', 'cuentos28.js', 'chistes29.css', 'chistes29.js',
  'tiendas31.js', 'pizzeria31.js', 'ejercicio31.js',
  'movimiento33.js', 'naturaleza33.js', 'exploracion33.js', 'musica33.js', 'hospital33.js',
  'feria34.js', 'santa34.js', 'disfraces35.js', 'audio36_1.js', 'audio36_2.js', 'audio36_3.js', 'audio37_01.js', 'audio37_02.js', 'audio37_03.js', 'audio37_04.js', 'audio37_05.js', 'audio37_06.js', 'audio37_07.js', 'audio37_08.js', 'audio37_09.js', 'biblioteca36.js', 'museo39.css', 'museo39_cuadros_1.js', 'museo39_cuadros_2.js', 'museo39_cuadros_3.js', 'museo39_cuadros_4.js', 'museo39_cuadros_5.js', 'museo310_pinturas_1.js', 'museo310_pinturas_2.js', 'museo310_pinturas_3.js', 'museo310_esculturas_01.js', 'museo310_esculturas_02.js', 'museo310_monumentos_1.js', 'museo310_monumentos_2.js', 'museo310_monumentos_3.js', 'museo310_arquitectura_1.js', 'museo310_arquitectura_2.js', 'museo39.js', 'chess311-engine.js', 'ajedrez311.js', 'ajedrez311.css', 'parchis311.js', 'parchis311.css', 'oca311.js', 'oca311.css'
];
const STATIC = CORE.filter(name => !name.endsWith('.html') && !name.endsWith('.json'));
const VERSIONED = STATIC.map(name => name + '?rev=' + REV);
// Pre-generated narration may be absent. Its paths are listed separately below.
const OPTIONAL = Array.from({length:8},(_,id)=>['mp3','ogg'].map(ext=>'audio/cuentos/'+id+'.'+ext)).flat();
const toURL = path => new URL(path, ROOT).href;
const scoped = url => url.origin === ROOT.origin && url.pathname.startsWith(ROOT.pathname);
const cleanResponse = r => r && r.ok && r.status !== 206 && r.type !== 'opaque';
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const entries = [...CORE, ...VERSIONED];
    // Fail an incomplete *core* update so installed users keep the working version.
    const results = await Promise.allSettled(entries.map(async path => {
      const url = toURL(path);
      const response = await fetch(new Request(url, {cache:'reload'}));
      if (!cleanResponse(response)) throw new Error('Recurso esencial: ' + path);
      await cache.put(url, response);
    }));
    if (results.some(result => result.status === 'rejected')) {
      await caches.delete(CACHE);
      throw new Error('Actualización incompleta: se conserva la versión anterior.');
    }
    await Promise.allSettled(OPTIONAL.map(async path => {
      const url = toURL(path);
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4500);
      try {
        const response = await fetch(new Request(url, {cache:'reload',signal:controller.signal}));
        if (cleanResponse(response)) await cache.put(url, response);
      } finally { clearTimeout(timer); }
    }));
    // No autoclaim during a game: the core UI offers a nonintrusive reload notice.
  })());
});
self.addEventListener('message', event => {
  if (event.data?.type === 'DIANA_ACTIVATE_UPDATE') self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
const OFFLINE = `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Diana World · Sin conexión</title><style>body{margin:0;background:#e8d9fa;color:#533c65;font:600 19px system-ui;min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:24px;box-sizing:border-box;text-align:center}main{max-width:400px;background:#fff9f4;padding:24px;border-radius:26px}button{background:#ffebb2;border:0;border-radius:18px;color:#533c65;padding:14px 22px;min-height:44px;font:inherit;touch-action:manipulation}</style><main><h1>🌈 Diana World</h1><p>El juego todavía no se ha guardado entero en este dispositivo.</p><p>Conecta internet un momentito y vuelve a entrar. Tus partidas no se han borrado.</p><button onclick="location.reload()">Volver a intentar</button></main></html>`;
function fallback() {
  return new Response(OFFLINE,{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
}
async function navigate(request) {
  const cache = await caches.open(CACHE);
  const url = new URL(request.url);
  const appEntry = [ROOT.pathname, new URL(MAIN).pathname, new URL('index_2.html',ROOT).pathname].includes(url.pathname);
  const target = appEntry ? MAIN : request.url;
  // Do not store an unversioned future HTML under this release's core cache.
  // Its versioned JS/CSS can be loaded on the network until the new worker is ready.
  try {
    const response = await fetch(new Request(target,{cache:'no-store',credentials:'same-origin'}));
    if (response.ok) return response;
    const saved = await cache.match(target);
    return saved || (appEntry ? fallback() : response);
  } catch {
    return await cache.match(target) || fallback();
  }
}
async function staticResponse(request) {
  const cache = await caches.open(CACHE);
  const existing = await cache.match(request);
  if (existing) return existing;
  // Cache only successful full media/static responses; never cache 404, partial
  // responses, opaque resources, or requests outside this game's scope.
  const response = await fetch(request);
  if (cleanResponse(response)) {
    try { await cache.put(request,response.clone()); } catch {}
  }
  return response;
}
async function rangeResponse(request) {
  const cache = await caches.open(CACHE);
  // A media player may ask for a byte range even offline. Serve a slice only
  // when a complete successful response is already stored.
  const full = await cache.match(request.url);
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
  if (!full || full.status !== 200 || !range || (!range[1] && !range[2])) return fetch(request);
  const body = await full.arrayBuffer();
  const length = body.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(0,length-Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]),length-1) : length-1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= length || end < start) {
    return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
  }
  return new Response(body.slice(start,end+1),{status:206,headers:{
    'Content-Type':full.headers.get('Content-Type') || 'application/octet-stream',
    'Content-Range':`bytes ${start}-${end}/${length}`,
    'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'
  }});
}
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || !scoped(url)) return;
  if (request.mode === 'navigate') {
    event.respondWith(navigate(request));
  } else if (request.headers.has('Range')) {
    event.respondWith(rangeResponse(request));
  } else if (/\.(?:js|css|png|jpg|jpeg|webp|svg|ico|json|mp3|ogg|m4a|wav|woff2?)$/i.test(url.pathname)) {
    event.respondWith(staticResponse(request));
  }
});
