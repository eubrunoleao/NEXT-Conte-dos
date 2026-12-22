const CACHE_NAME = "next-estudos-v1";
const STATIC_ASSETS = [
  "/",
  "/login",
  "/cadastro",
  "/dashboard",
  "/concursos",
  "/disciplinas",
  "/biblioteca",
  "/questoes",
  "/simulados",
  "/planejamento",
  "/anotacoes",
  "/estatisticas",
  "/configuracoes"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET") return;
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(request).then((networkResponse) => {
        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(request, responseClone);
        });
        return networkResponse;
      }).catch(() => {
        return new Response(
          "<h1>Sem conexão</h1><p>Você está offline. Abra o app quando estiver conectado.</p>",
          { headers: { "Content-Type": "text/html" } }
        );
      });
    })
  );
});
