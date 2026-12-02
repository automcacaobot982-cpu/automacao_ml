/* ============================================================
   Service Worker - Painel do Projeto (MBK Mercado Livre)
   - Guarda o "shell" do app (index, manifest, icones) p/ abrir offline
     e carregar rapido.
   - Os DADOS das planilhas Google NUNCA sao cacheados: passam direto pela
     rede, para o painel sempre mostrar o numero mais recente.
   - Troque a versao (v1 -> v2...) sempre que publicar uma mudanca, para
     o navegador baixar os arquivos novos.
   ============================================================ */
const CACHE = "painel-mbk-v1";

const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-48.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Dados ao vivo (Google Sheets / gviz): sempre pela rede, sem cache.
  if (url.hostname.indexOf("google.com") > -1 || url.hostname.indexOf("gstatic.com") > -1) {
    return; // deixa o navegador buscar normalmente
  }

  // Navegacao (abrir o app): tenta a rede, cai para o index em cache se offline.
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).catch(() => caches.match("./index.html")));
    return;
  }

  // Demais arquivos do app: cache primeiro, rede como reserva.
  e.respondWith(
    caches.match(req).then((cacheado) => {
      if (cacheado) return cacheado;
      return fetch(req).then((resp) => {
        if (resp && resp.ok && url.origin === self.location.origin) {
          const copia = resp.clone();
          caches.open(CACHE).then((c) => c.put(req, copia));
        }
        return resp;
      });
    })
  );
});
