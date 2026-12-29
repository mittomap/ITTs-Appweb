/* Giữ bài đang học khi mất mạng (vòng chấm 2, 23/12/2026): đang làm bài mà rớt mạng, tải lại trang vẫn mở được phần đã tải.
   Nguyên tắc: có mạng thì LUÔN lấy trang mới từ máy chủ (không bao giờ giữ bản cũ); bộ nhớ chỉ dùng khi mạng hỏng.
   Trang hỏi máy chủ bằng 'no-cache' (27/12/2026, khi bỏ nhắc tải bản mới): mở hay tải lại là ra bản mới, không chờ hết 10 phút bộ nhớ đệm của GitHub Pages.
   Không đụng trang quản trị, Cổng Mentor, version.json, âm thanh, video, máy chủ khác. Đăng ký: src/js/mat-mang.js (RULES.offline).
   Muốn tắt: RULES.offline = false, hoặc thay file này bằng bản chỉ còn self.registration.unregister(). */
const KHO = 'tt-app-1', GOC = new URL('./', self.location).pathname;
const boQua = (u) => u.origin !== location.origin || u.pathname.indexOf(GOC) !== 0 || /^(admin|mentor)(\/|\.html|$)/.test(u.pathname.slice(GOC.length)) || /version\.json$|content-data\.js$|\.(mp3|mp4|m4a|webm|ogg|wav)$/.test(u.pathname);
const khoa = (u, trang) => (trang ? u.origin + u.pathname : u.href);
const coBan = (u) => /-\d{9,}\.(js|css)$/.test(u.pathname) || /\/_next\/static\//.test(u.pathname) || /[?&]v=\d{9,}/.test(u.search); /* tên file có số phiên bản: nội dung không đổi */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((K) => Promise.all(K.filter((k) => k.indexOf('tt-app-') === 0 && k !== KHO).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
const cat = async (k, r) => { if (!r || !r.ok || r.status !== 200) return; const c = await caches.open(KHO); await c.put(k, r); };
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || q.headers.has('range') || boQua(u)) return;
  const trang = q.mode === 'navigate' || /\.html$|\/$/.test(u.pathname);
  if (!trang && coBan(u)) { e.respondWith(caches.match(q.url).then((c) => c || fetch(q).then((r) => { const b = r.clone(); e.waitUntil(cat(q.url, b).catch(() => {})); return r; }))); return; }
  e.respondWith((trang ? fetch(q, { cache: 'no-cache' }) : fetch(q)).then((r) => { const b = r.clone(); e.waitUntil(cat(khoa(u, trang), b).catch(() => {})); return r; })
    .catch(async (x) => { const c = await caches.match(khoa(u, trang)) || (trang ? await caches.match(self.location.origin + GOC + '404.html') : null); if (c) return c; throw x; }));
});
/* Trang vừa mở báo các file nó đang dùng: cất vào kho (lần đầu mở chưa qua sw), bỏ gói của bản cũ */
self.addEventListener('message', (e) => {
  const d = e.data || {}; if (d.t !== 'giu' || !Array.isArray(d.f)) return;
  e.waitUntil((async () => {
    const c = await caches.open(KHO);
    /* Trang trước, file sau, sáu file một lúc: học viên rớt mạng ngay sau khi mở bài vẫn còn trang để tải lại (trước đây trang được cất cuối cùng, từng file một) */
    const giu = async (f) => { try { const u = new URL(f, self.location); if (boQua(u)) return; const trang = /\.html$|\/$/.test(u.pathname), k = khoa(u, trang); if (!trang && await c.match(k)) return; await cat(k, await fetch(u.href)); } catch (x) { /* lần sau */ } };
    await Promise.all([GOC + '404.html', GOC, GOC + 'index.html'].map(giu));
    const L = d.f.slice(); await Promise.all([1, 2, 3, 4, 5, 6].map(async () => { while (L.length) await giu(L.shift()); }));
    if (d.v) for (const r of await c.keys()) { const m = /-(\d{9,})\.(js|css)$/.exec(new URL(r.url).pathname) || /[?&]v=(\d{9,})/.exec(r.url); if (m ? m[1] !== String(d.v) : /\/_next\/static\//.test(r.url) && !d.f.includes(r.url)) await c.delete(r); }
  })());
});
