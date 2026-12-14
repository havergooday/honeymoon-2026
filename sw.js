// 오프라인 저장용 서비스 워커
// - 페이지(HTML): 인터넷이 되면 항상 새로 받고, 끊겼을 때만 저장본을 보여 준다.
// - 데이터(JSON): 페이지처럼 인터넷 우선, 끊겼을 때만 저장본.
// - 그림·글꼴·아이콘: 저장본을 먼저 쓴다. 이 파일들을 바꾸면 VERSION 숫자를 올린다.
const VERSION = "v6";
const CACHE = "honeymoon-" + VERSION;
const ASSETS = [
  "./",
  "index.html",
  "sights.html",
  "plan.html",
  "checklist.html",
  "know.html",
  "data/know.json",
  "img/know/accademia-fi-1.jpg",
  "img/know/accademia-ve-1.jpg",
  "img/know/canal-grande-1.jpg",
  "img/know/duomo-3.jpg",
  "img/know/eiffel-1.jpg",
  "img/know/gondola-1.jpg",
  "img/know/isole-1.jpg",
  "img/know/louvre-1.jpg",
  "img/know/louvre-10.jpg",
  "img/know/louvre-11.jpg",
  "img/know/louvre-12.jpg",
  "img/know/louvre-2.jpg",
  "img/know/louvre-3.jpg",
  "img/know/louvre-4.jpg",
  "img/know/louvre-5.jpg",
  "img/know/louvre-6.jpg",
  "img/know/louvre-7.jpg",
  "img/know/louvre-8.jpg",
  "img/know/louvre-9.jpg",
  "img/know/notre-dame-3.jpg",
  "img/know/pantheon-1.jpg",
  "img/know/sainte-chapelle-1.jpg",
  "img/know/salute-1.jpg",
  "img/know/san-marco-1.jpg",
  "img/know/san-marco-2.jpg",
  "img/know/san-pietro-1.jpg",
  "img/know/sistina-1.jpg",
  "img/know/sistina-2.jpg",
  "img/know/sospiri-1.jpg",
  "img/know/trevi-1.jpg",
  "img/know/uffizi-1.jpg",
  "img/know/uffizi-2.jpg",
  "img/know/uffizi-3.jpg",
  "img/know/uffizi-4.jpg",
  "img/know/uffizi-6.jpg",
  "img/know/uffizi-7.jpg",
  "img/know/vaticani-1.jpg",
  "img/know/vaticani-4.jpg",
  "img/know/vaticani-5.jpg",
  "data/plan.json",
  "manifest.webmanifest",
  "fonts/pretendard-subset.woff2",
  "fonts/noto-serif-kr-subset.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "img/map-paris.jpg",
  "img/map-venezia.jpg",
  "img/map-firenze.jpg",
  "img/map-roma.jpg",
  "img/sights-paris.jpg",
  "img/sights-venezia.jpg",
  "img/sights-firenze.jpg",
  "img/sights-roma.jpg",
  "img/food-paris.jpg",
  "img/food-paris-zoom.jpg",
  "img/plan/bargello.jpg",
  "img/plan/borghese.jpg",
  "img/plan/burano.jpg",
  "img/plan/campo-fiori.jpg",
  "img/plan/canal-grande.jpg",
  "img/plan/cannaregio.jpg",
  "img/plan/cappelle-medicee.jpg",
  "img/plan/champs-elysees-nye.jpg",
  "img/plan/galeries-lafayette.jpg",
  "img/plan/grand-palais-glace.jpg",
  "img/plan/monti.jpg",
  "img/plan/murano.jpg",
  "img/plan/officina-smn.jpg",
  "img/plan/orangerie.jpg",
  "img/plan/palazzo-massimo.jpg",
  "img/plan/passages-couverts.jpg",
  "img/plan/piazza-ferretto.jpg",
  "img/plan/pincio.jpg",
  "img/plan/pont-alexandre-iii.jpg",
  "img/plan/san-miniato.jpg",
  "img/plan/santo-spirito.jpg",
  "img/plan/tuileries-noel.jpg",
  "img/plan/zattere.jpg",
  "img/emoji/1f1eb-1f1f7.png",
  "img/emoji/1f1ee-1f1f9.png",
  "img/emoji/1f1ef-1f1f5.png",
  "img/emoji/1f309.png",
  "img/emoji/1f330.png",
  "img/emoji/1f35c.png",
  "img/emoji/1f366.png",
  "img/emoji/1f3ad.png",
  "img/emoji/1f3d8.png",
  "img/emoji/1f3db.png",
  "img/emoji/1f3df.png",
  "img/emoji/1f3f0.png",
  "img/emoji/1f444.png",
  "img/emoji/1f4f7.png",
  "img/emoji/1f5bc.png",
  "img/emoji/1f5fc.png",
  "img/emoji/1f689.png",
  "img/emoji/1f6d2.png",
  "img/emoji/1f950.png",
  "img/emoji/1f959.png",
  "img/emoji/2615.png",
  "img/emoji/26ea.png",
  "img/emoji/26f2.png",
  "img/sights/sacre-coeur.jpg",
  "img/sights/garnier.jpg",
  "img/sights/louvre.jpg",
  "img/sights/orsay.jpg",
  "img/sights/notre-dame.jpg",
  "img/sights/sainte-chapelle.jpg",
  "img/sights/pompidou.jpg",
  "img/sights/vosges.jpg",
  "img/sights/invalides.jpg",
  "img/sights/arc.jpg",
  "img/sights/eiffel.jpg",
  "img/sights/trocadero.jpg",
  "img/sights/santa-lucia.jpg",
  "img/sights/ca-doro.jpg",
  "img/sights/rialto.jpg",
  "img/sights/san-marco.jpg",
  "img/sights/ducale.jpg",
  "img/sights/salute.jpg",
  "img/sights/guggenheim.jpg",
  "img/sights/accademia-ve.jpg",
  "img/sights/smn.jpg",
  "img/sights/mercato.jpg",
  "img/sights/accademia-fi.jpg",
  "img/sights/duomo.jpg",
  "img/sights/signoria.jpg",
  "img/sights/uffizi.jpg",
  "img/sights/ponte-vecchio.jpg",
  "img/sights/pitti.jpg",
  "img/sights/santa-croce.jpg",
  "img/sights/michelangelo.jpg",
  "img/sights/maggiore.jpg",
  "img/sights/colosseo.jpg",
  "img/sights/foro.jpg",
  "img/sights/bocca.jpg",
  "img/sights/vittoriano.jpg",
  "img/sights/trevi.jpg",
  "img/sights/spagna.jpg",
  "img/sights/pantheon.jpg",
  "img/sights/navona.jpg",
  "img/sights/santangelo.jpg",
  "img/sights/san-pietro.jpg",
  "img/sights/trastevere.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("honeymoon-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  if (req.mode === "navigate") {
    // 페이지마다 자기 주소로 저장한다(쿼리는 무시).
    const url = new URL(req.url);
    const key = url.origin + url.pathname;
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(key, copy));
          }
          return res;
        })
        .catch(() => caches.match(key).then((hit) => hit || caches.match("index.html")))
    );
    return;
  }

  // 추천 데이터(JSON)는 자주 바뀌므로 페이지처럼 인터넷 우선, 끊기면 저장본
  if (new URL(req.url).pathname.endsWith(".json")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req)));
});
