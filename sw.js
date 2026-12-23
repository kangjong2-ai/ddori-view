// 똘이 폰 화면: 앱 파일은 늘 새로 받고(못 받으면 마지막 것), 현황 자료는 건드리지 않음
const C = "ddori-app";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const k = u.origin + u.pathname;
  const req = e.request.mode === "navigate" ? new Request(u.href, { cache: "no-cache", credentials: "same-origin" }) : e.request;
  e.respondWith(fetch(req).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(k, c)); }
    return r;
  }).catch(() => caches.match(k).then(r => r || Response.error())));
});
