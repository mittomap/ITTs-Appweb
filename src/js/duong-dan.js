/* Đường dẫn sạch, không dấu # (anh 22/12/2026: "có dấu # hơi kỳ"). NẠP ĐẦU TIÊN, là nơi DUY NHẤT đụng tới thanh địa chỉ.
   Trong code vẫn viết link dạng khóa '#/luyen-tap/nghe/de-4' (href, A.url.*, route, admin). File này đổi khóa ra địa chỉ thật và ngược lại:
     app     #/luyen-tap  ↔ <gốc>/luyen-tap/        admin.html#/khoa-hoc ↔ <gốc>/admin/khoa-hoc/        mentor.html#/lich-ca ↔ <gốc>/mentor/lich-ca/
   - Đọc trang đang mở: A.loc.hash (trả về khóa '#/...'). KHÔNG đọc location.hash (scripts/link-test.js chặn).
   - Chuyển trang: A.loc.hash = '#/...'; thay trang không thêm lịch sử: A.loc.replace('#/...'). history.pushState / replaceState nhận khóa như cũ.
   - Link gửi ra ngoài (sao chép, QR, tin nhắn): A.loc.link('#/...') cho địa chỉ đầy đủ.
   - Vẫn nghe sự kiện 'hashchange' như cũ: đổi trang bằng cách nào cũng có, kể cả Back.
   - Link cũ có # tự đổi sang địa chỉ sạch, giữ nguyên mã và tham số.
   Giữ dấu # ở nơi không đổi được địa chỉ: khung nhúng (artifact claude.ai, khung xem trước của trang quản trị), dev.html, mở từ file.
   Mở thẳng, tải lại link sâu: <trang>/index.html và 404.html do scripts/trang-tinh.js sinh ra, nạp index.html gốc và đặt window.ITTS_GOC. Bản Next.js không cần: gốc app lấy ở thẻ <base> có sẵn trong trang (trang chủ trong khung nhúng thì vẫn giữ dấu #). */
(function (A) {
  const L = location, H = history, SEP = '#/';
  const framed = (() => { try { return window.top !== window; } catch (e) { return true; } })();
  const b0 = document.querySelector('base'), goc0 = b0 && typeof b0.href === 'string' ? new URL(b0.href).pathname : '', goc = window.ITTS_GOC || (goc0 && !(framed && L.pathname.replace(/index\.html$/, '') === goc0) ? goc0 : '');
  const old = !/^https?:$/.test(L.protocol) || /(claude|anthropic)[\w-]*\.(ai|com)$/i.test(L.hostname) || /\/dev\.html$/.test(L.pathname) || (framed && !goc);
  const root = goc || L.pathname.replace(/[^/]*$/, ''), pre = window.ITTS_PORTAL === 'mentor' ? 'mentor/' : window.ITTS_ADMIN ? 'admin/' : '';
  const RQ = ['ve']; /* tham số thuộc về một trang (vé tài trợ): nằm trong khóa, sang trang khác thì bỏ */
  const JUNK = ['v', 'r']; /* số chống bộ nhớ đệm lúc tải lại, xong việc thì gỡ khỏi địa chỉ */
  const ONCE = /^(ky|dau|nen|tuan|gio|utm_\w+|fbclid|gclid|zarsrc)$/; /* tham số từ web, quảng cáo: chỉ có nghĩa ở trang đầu tiên, sang trang khác thì bỏ để địa chỉ gọn. Đọc muộn thì dùng A.loc.vao */
  /* Link ngoài mở <admin app>/hoc-vien#sdt=09...: cất số vào sessionStorage cho src/admin/hoc-vien.js (còn nguyên qua bước đăng nhập), gỡ khỏi địa chỉ */
  const sdt = () => { const m = window.ITTS_ADMIN && /^#sdt=(0\d{9})$/.exec(L.hash); if (m) try { sessionStorage.setItem('itts-qt-sdt', m[1]); sessionStorage.setItem('itts-qt-mo', '1'); } catch (e) { /* bỏ qua */ } return !!m; };
  sdt();
  /* Link có mã giới thiệu (?ma=ITTs): cất mã cho hộp Tạo tài khoản (login.js) và dong-bo.js, gỡ khỏi địa chỉ */
  if (!window.ITTS_ADMIN && window.ITTS_PORTAL !== 'mentor' && /[?&]ma=/.test(L.search)) try { const S = new URLSearchParams(L.search), m = String(S.get('ma') || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 20); S.delete('ma'); if (m.length > 2) { sessionStorage.setItem('itts-ma-cho', m); sessionStorage.setItem('itts-ma-mo', '1'); } H.replaceState(H.state, '', L.pathname + (S.toString() ? '?' + S : '') + L.hash); } catch (e) { /* bỏ qua */ }
  const vao = L.search, full = (p) => L.origin + root + p;
  const has = (s) => typeof s === 'string' && s.indexOf(SEP) >= 0;
  const cut = (s) => s.slice(s.indexOf(SEP));
  /* khóa → địa chỉ; keep: phần ?... đang có trên trang */
  const toUrl = (k, keep, p0) => {
    const [p, q] = k.slice(2).split('?'), S = new URLSearchParams(keep || ''); RQ.concat(JUNK).forEach((x) => S.delete(x));
    if (q) new URLSearchParams(q).forEach((v, x) => S.set(x, v));
    const path = p.replace(/^\/+|\/+$/g, ''), s = S.toString();
    return full((p0 == null ? pre : p0) + (path ? path + '/' : '')) + (s ? '?' + s : '');
  };
  const fromPath = () => {
    let p = L.pathname.indexOf(root) ? '' : L.pathname.slice(root.length); if (pre && !p.indexOf(pre)) p = p.slice(pre.length); else if (pre) p = '';
    p = p.replace(/(^|\/)(index|admin|mentor)\.html$/, '$1').replace(/^\/+|\/+$/g, '');
    const S = new URLSearchParams(L.search), q = RQ.filter((x) => S.get(x)).map((x) => x + '=' + encodeURIComponent(S.get(x))).join('&');
    return SEP + p + (q ? '?' + q : '');
  };
  const read = () => (has(L.hash) ? cut(L.hash) : fromPath());
  const norm = (k) => { const [p, q] = k.split('?'); return (p.replace(/\/+$/, '') || '#') + (p.replace(/\/+$/, '') === '#' ? '/' : '') + (q ? '?' + q : ''); };
  /* Link viết trong trang ('#/x', 'admin.html#/x') → địa chỉ sạch; không phải link trong app thì trả về '' */
  const clean = (h) => { const m = /^((index|admin|mentor)\.html)?(\?[^#]*)?(#\/.*)?$/.exec(h || ''); if (!m || !(m[1] || m[4])) return ''; return toUrl(m[4] || SEP, m[3], !m[1] ? pre : m[2] === 'index' ? '' : m[2] + '/'); };

  if (old) {
    if (b0 && goc0) b0.href = L.pathname + L.search; /* bản Next trong khung xem trước: link '#/x' giữ nguyên ?pv=1, không mở thành trang khác */
    A.loc = { clean: false, root: '', vao: L.search, get hash() { return L.hash; }, set hash(k) { if (H.state && H.state.ov) L.replace(k); else L.hash = k; }, replace: (k) => L.replace(k), link: (k) => L.href.split('#')[0] + k, href: () => '' };
    return;
  }
  if (!document.querySelector('base')) { const b = document.createElement('base'); b.href = full(''); document.head.insertBefore(b, document.head.firstChild); } /* ảnh, script viết tương đối luôn tính từ gốc app */
  const push = H.pushState.bind(H), rep = H.replaceState.bind(H);
  let last = '';
  const fix = (u) => { const i = u.indexOf(SEP), b = u.slice(0, i), q = b.indexOf('?'); return toUrl(u.slice(i), b ? (q < 0 ? '' : b.slice(q)) : L.search); };
  /* Trang đã tải Pixel, Tag Manager mà sang link có vé, mã tài trợ: tải lại cả trang để hai thứ đó không đọc được địa chỉ mới (A.loc.chan ở do-luong.js) */
  const lai = (u, thay) => { if (u == null || !A.loc || !A.loc.chan || !A.loc.chan(new URL(u, L.href).href)) return false; if (thay) L.replace(u); else L.assign(u); return true; };
  H.pushState = (s, t, u) => { if (has(u)) u = fix(u); if (lai(u)) return; push(s, t, u); if (u != null) last = read(); };
  H.replaceState = (s, t, u) => { if (has(u)) u = fix(u); if (lai(u, true)) return; rep(s, t, u); if (u != null) last = read(); };
  /* Địa chỉ đang có # hoặc thiếu dấu / cuối → địa chỉ sạch, giữ history.state */
  const tidy = (sang) => { const S = new URLSearchParams(L.search); if (sang) [...S.keys()].forEach((x) => { if (ONCE.test(x)) S.delete(x); }); const u = toUrl(read(), S.toString()); if (u !== L.href) try { rep(H.state, '', u); } catch (e) { /* Safari giới hạn số lần đổi địa chỉ: A.loc.hash vẫn đọc đúng khi còn # */ } };
  const fire = () => { const k = read(); if (k === last) return; last = k; window.dispatchEvent(new HashChangeEvent('hashchange')); };
  tidy(); last = read();

  /* Nghe trước mọi file khác */
  window.addEventListener('hashchange', (e) => {
    if (sdt()) { tidy(); last = ''; window.dispatchEvent(new Event('itts-sdt')); }
    if (has(L.hash) && lai(toUrl(read(), ''), true)) { e.stopImmediatePropagation(); return; } /* dán link có mã vào thanh địa chỉ */
    if (!has(L.hash)) { if (e.isTrusted) e.stopImmediatePropagation(); return; } /* sự kiện do fire() hoặc màn nào tự phát: cho qua */
    const k = norm(read()), same = k === norm(last); tidy(!same); last = read(); if (same) e.stopImmediatePropagation();
  }, true);
  window.addEventListener('popstate', () => { if (!has(L.hash)) setTimeout(fire, 0); }); /* Back, tiến: như trình duyệt, 'hashchange' tới sau 'popstate' */

  A.loc = {
    clean: true, root: full(''), vao,
    get hash() { return read(); },
    set hash(k) { k = has(k) ? cut(k) : SEP + String(k || '').replace(/^#?\/?/, ''); if (norm(k) === norm(read()) || lai(toUrl(k, ''))) return; if (H.state && H.state.ov) { H.replaceState(null, '', k); last = ''; setTimeout(fire, 0); } else L.hash = k; }, /* ov: mục đệm của hộp thoại đang mở (dialog.js), thay chứ không thêm */
    replace(k) { H.replaceState(H.state, '', k); last = ''; setTimeout(fire, 0); },
    link: (k) => toUrl(k, ''),
    href: clean
  };

  /* Bấm link trong app. Chạy sau cùng để màn nào tự xử lý (preventDefault) thì thôi */
  const aOf = (e) => { const a = e.target && e.target.closest && e.target.closest('a[href]'); return a || null; };
  const RAW = new WeakMap(), show = (a) => { if (RAW.has(a)) return; const h = a.getAttribute('href'), u = clean(h); if (u) { RAW.set(a, h); a.setAttribute('href', u); } };
  const back = (a) => { const h = RAW.get(a); if (h == null) return; RAW.delete(a); if (a.getAttribute('href') === clean(h)) a.setAttribute('href', h); };
  const plain = (e) => !e.button && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
  /* Rê chuột, nhấn giữ, chuột phải: link hiện và sao chép ra địa chỉ sạch; bấm thường thì trả lại khóa để code đọc như cũ */
  let hov = null; const on = (e) => { const a = aOf(e); if (hov && hov !== a) back(hov); hov = a; if (a) show(a); }; /* pointermove: vừa bấm xong mà chuột còn đứng trên link */
  ['pointerover', 'pointermove', 'contextmenu'].forEach((t) => document.addEventListener(t, on, true));
  document.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') on(e); else if (hov && plain(e)) back(hov); }, true);
  window.addEventListener('click', (e) => { if (hov && plain(e)) back(hov); }, true);
  window.addEventListener('click', (e) => {
    const a = aOf(e); if (!a || e.defaultPrevented || !plain(e) || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const h = a.getAttribute('href'); if (h[0] !== '#') return;
    e.preventDefault();
    if (has(h)) A.loc.hash = h; else if (h.length > 1) { const x = document.getElementById(h.slice(1)); if (x) x.scrollIntoView(); }
  });
})(window.App = window.App || {});
