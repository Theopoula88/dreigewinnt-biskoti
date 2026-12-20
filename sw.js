// Service Worker: speichert das Spiel im Gerät, damit es auch ohne Internet läuft.
// Bei jeder neuen Version die Nummer erhöhen, dann holen sich alle das Update.
const VERSION = "keks-chaos-v11";

const DATEIEN = [
  "./", "index.html", "manifest.webmanifest",
  "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png",
  "kiki.webp", "mick.webp", "joti.webp", "biskoti.webp",
  "bibliothek.webp", "kueche.webp", "fahrrad.webp", "zocken.jpg", "see.jpg",
  "paddeln.webp", "huehnerhof.webp", "weihnachten.webp", "biskoti-herz.webp",
];

// 1. Beim Installieren: alle Dateien in den Speicher legen
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

// 2. Beim Aktivieren: alte Versionen wegräumen
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((namen) => Promise.all(namen.filter((n) => n !== VERSION).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// 3. Beim Laden:
//    - die Spielseite zuerst aus dem Internet (damit Updates ankommen), sonst aus dem Speicher
//    - Bilder zuerst aus dem Speicher (schnell), sonst aus dem Internet
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const istSeite = e.request.mode === "navigate";
  if (istSeite) {
    e.respondWith(
      fetch(e.request)
        .then((antwort) => { const kopie = antwort.clone(); caches.open(VERSION).then((c) => c.put("index.html", kopie)); return antwort; })
        .catch(() => caches.match("index.html"))
    );
  } else {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((gespeichert) => gespeichert || fetch(e.request)));
  }
});
