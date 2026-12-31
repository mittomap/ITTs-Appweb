/* Đo lường: Meta Pixel, Google Tag Manager, thanh đồng ý cookie (docs/luong/nen-chung.md mục "Đo lường quảng cáo"). Mã và công tắc: A.RULES.doLuong, sửa ở admin › Cài đặt › Đo lường quảng cáo.
   Luật:
   - Pixel chỉ tải khi người xem bấm Đồng ý. Tag Manager tải ở chế độ từ chối (Consent Mode) tới khi bấm Đồng ý, như web giới thiệu.
   - Tag Manager chỉ chạy ở app.thetutors.edu.vn, bản GitHub Pages không có. Pixel thì chạy ở cả hai bản (anh dặn 31/12/2026): trong Facebook, lọc theo tên miền để bỏ lượt của đội ngũ. Máy lập trình, khung xem trước, trang quản trị, Cổng Mentor, tài khoản quản trị: không tải gì.
   - Link có vé tài trợ (?ve=) hay mã thành viên (/<trường>/<mã>) KHÔNG BAO GIỜ được có mặt trong một trang đã tải Pixel, Tag Manager, vì hai thứ đó tự đọc thanh địa chỉ:
     mở thẳng link đó thì trang ấy không tải (cam); đang ở trang đã tải mà bấm sang link đó thì A.loc.chan (duong-dan.js) cho tải lại cả trang.
   - Không gửi tên, số điện thoại, email, bài làm. Số điện thoại chỉ đi qua máy chủ, đã băm, khi người học tự tích ô (next/lib/may-chu/meta.ts). */
(function (A) {
  if (window.ITTS_ADMIN || window.ITTS_PORTAL || !A.loc || !A.loc.clean) return;
  const L = location, thu = window.ITTS_DL_THU, D = () => (A.RULES || {}).doLuong || {}, cuaApp = thu || /(^|\.)thetutors\.edu\.vn$/.test(L.hostname);
  const dungNoi = () => (cuaApp || /\.github\.io$/.test(L.hostname)) && !A.PV && !(A.auth && A.auth.who === 'admin');
  const px = () => { const d = D(); return d.pixelOn !== false && /^\d{10,20}$/.test(d.pixel || '') ? d.pixel : ''; };
  const gtm = () => { const d = D(); return cuaApp && d.gtmOn !== false && /^GTM-[A-Z0-9]{4,12}$/.test(d.gtm || '') ? d.gtm : ''; };
  const co = () => dungNoi() && !!(px() || gtm());

  /* Địa chỉ được phép có mặt khi đang đo: chỉ trang có tên dưới đây, chỉ tham số quảng cáo */
  const TRANG = /^(|lo-trinh|khoa-hoc|hoc-thu|tu-van|chon-lo-trinh|kiem-tra-dau-vao|hoc-cung-mentor|giao-vien-1-1|cau-mau|luyen-tap|thi-thu|module|tien-do|ho-so|gio-hang|thanh-toan|bai-giao|hoi-mentor|dang-ky-thi)$/;
  const TS = /^(ky|dau|nen|tuan|gio|utm_\w+|fbclid|gclid|zarsrc|v|r)$/;
  const goc = new URL(A.loc.root);
  const sach = (u) => { let x; try { x = new URL(u, L.href); } catch (e) { return false; } if (x.origin !== goc.origin || x.pathname.indexOf(goc.pathname)) return false;
    let p = x.pathname.slice(goc.pathname.length); if (/^#\//.test(x.hash)) { const [a, b] = x.hash.slice(2).split('?'); p = a; if (b) return false; } else if (x.hash && !/^#[a-z][\w-]*$/i.test(x.hash)) return false;
    return TRANG.test(p.replace(/^index\.html$/, '').split('/')[0]) && [...x.searchParams.keys()].every((k) => TS.test(k)); };
  let cam = !sach(L.href), daTai = false, xem = '';
  try { const r = document.referrer; if (r && new URL(r).origin === goc.origin && !sach(r)) cam = true; } catch (e) { /* bỏ qua */ }
  /* duong-dan.js hỏi trước mỗi lần đổi địa chỉ: true = phải tải lại cả trang */
  A.loc.chan = (u) => { if (sach(u)) return false; if (daTai) return true; cam = true; return false; };

  /* ---------- Lựa chọn cookie: 'y', 'n', '' chưa chọn. Cookie chung tên miền để web giới thiệu và app chỉ hỏi một lần */
  const doc = () => { let v = (document.cookie.match(/(?:^|; )itts-ck=([yn])/) || [])[1] || ''; if (!v) try { v = localStorage.getItem('itts-ck') || ''; } catch (e) { /* bỏ qua */ } return v; }; /* cookie trước: đổi ý ở web thì app theo, và ngược lại */
  let CK = doc();
  const ghi = (v) => { CK = v; try { localStorage.setItem('itts-ck', v); } catch (e) { /* chỉ áp cho lần xem này */ } document.cookie = 'itts-ck=' + v + ';path=/;max-age=15552000;SameSite=Lax' + (/(^|\.)thetutors\.edu\.vn$/.test(L.hostname) ? ';domain=.thetutors.edu.vn;Secure' : ''); };

  const nap = (src) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); };
  const g = function () { window.dataLayer.push(arguments); }, quyen = (v) => { const x = v === 'y' ? 'granted' : 'denied'; return { analytics_storage: x, ad_storage: x, ad_user_data: x, ad_personalization: x }; };
  const taiGtm = () => { const id = gtm(); if (!id || cam || window.ITTS_GTM) return; window.ITTS_GTM = 1; daTai = true;
    window.dataLayer = window.dataLayer || []; window.dataLayer.push({ site: 'app' }); g('consent', 'default', Object.assign({ wait_for_update: 500 }, quyen(CK)));
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' }); nap('https://www.googletagmanager.com/gtm.js?id=' + id); };
  /* Người xem tới từ quảng cáo rồi mới bấm Đồng ý ở trang khác: tham số fbclid đã rời địa chỉ nên ghi cookie _fbc thay fbevents.js */
  const fbc = () => { const c = new URLSearchParams(A.loc.vao || '').get('fbclid'); if (c && /^[\w-]{10,400}$/.test(c) && !/(?:^|; )_fbc=/.test(document.cookie)) document.cookie = `_fbc=fb.1.${Date.now()}.${c};path=/;max-age=7776000;SameSite=Lax` + (/(^|\.)thetutors\.edu\.vn$/.test(L.hostname) ? ';domain=.thetutors.edu.vn' : ''); };
  const taiPx = () => { const id = px(); if (!id || cam || CK !== 'y' || window.fbq) return; daTai = true; fbc();
    const n = window.fbq = function () { if (n.callMethod) n.callMethod.apply(n, arguments); else n.queue.push(arguments); }; window._fbq = window._fbq || n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    n.disablePushState = true; n.allowDuplicatePageViews = true; /* app tự báo lượt xem trang; thiếu cờ sau thì Facebook lặng lẽ bỏ mọi PageView từ trang thứ hai */ nap('https://connect.facebook.net/en_US/fbevents.js');
    n('set', 'autoConfig', false, id); /* không tự gửi chữ trên nút, nội dung trang, ô đã điền */ n('init', id); xem = ''; };
  /* Mỗi trang một lượt xem; đổi phần trong bài, đổi tham số không tính */
  const luot = () => { const p = A.loc.hash.split('?')[0]; luotGa(p); if (!window.fbq || cam || CK !== 'y') return; if (p === xem) return; xem = p; window.fbq('track', 'PageView'); };
  /* Google Analytics tự đếm trang đầu, còn đổi trang trong app thì nó không thấy (duong-dan.js đổi địa chỉ không qua history mà nó theo dõi): báo tay, đợi tên trang đổi xong */
  let xemGa = null, cho = null;
  const guiGa = () => { if (!cho) return; clearTimeout(cho.t); if (!cam) g('event', 'page_view', { page_location: cho.u, page_title: document.title }); cho = null; };
  const luotGa = (p) => { if (!window.ITTS_GTM || p === xemGa) return; guiGa(); if (cam) return; const dau = xemGa == null; xemGa = p; if (!dau) cho = { u: L.href, t: setTimeout(guiGa, 400) }; };

  /* ---------- Sự kiện: trình duyệt và máy chủ gửi cùng mã id để Meta gộp làm một. Máy chủ: next/app/api/do-luong */
  const may = () => dungNoi() && !!px() && !!window.ITTS_NEXT;
  const hoiSdt = () => may() && (D().sdtOn === true || thu === 2); /* hỏi gửi số điện thoại đã băm: chỉ bật sau khi Chính sách bảo mật đã ghi */
  const ma = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12));
  const cookie = (k) => (document.cookie.match(new RegExp('(?:^|; )' + k + '=([^;]*)')) || [])[1] || '';
  const qc = () => { if (!hoiSdt()) return false; const q = A.store && A.store.get().qc; return !!(q && q.y); };
  const bao = (ev, ten) => { if (!dungNoi() || !px() || cam || !(CK === 'y' || qc())) return; const id = ma();
    if (window.fbq && CK === 'y') window.fbq('track', ev, ten ? { content_name: ten } : {}, { eventID: id });
    if (!may()) return; const y = CK === 'y', tk = qc() && A.auth && !A.auth.guest && A.tk && A.tk.kem ? A.tk.kem() : null; if (!y && !(tk && tk.pk)) return; /* số điện thoại: máy chủ đối chiếu tài khoản rồi mới băm */
    try { fetch(A.loc.root + 'api/do-luong', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ev, id, px: px(), url: L.origin + L.pathname, ck: y ? 1 : 0, fbp: y ? cookie('_fbp') : '', fbc: y ? cookie('_fbc') : '', ten: ten || '', ...(tk && tk.pk ? { tk } : {}) }) }).catch(() => {}); } catch (e) { /* bỏ qua */ } };
  document.addEventListener('click', (e) => { const a = e.target && e.target.closest && e.target.closest('a[href^="tel:"],a[href*="zalo.me/"]'); if (a) bao('Contact', a.getAttribute('href')[0] === 't' ? 'app_goi' : 'app_zalo'); }, true);

  /* ---------- Tạo tài khoản: login.js gọi truoc() ngay trước khi tạo; trang tải lại rồi mới báo, vì lúc đó mới chắc là đã tạo */
  const K = 'itts-dl-moi', T = (k) => A.uiTx(k);
  const o = () => (hoiSdt() ? `<label class="er-chk lg-small muted" data-qc-o><input type="checkbox" data-qc><span>${A.esc(T('qcO'))}</span></label>` : '');
  const truoc = (el) => { const i = el && el.querySelector('[data-qc]'); try { sessionStorage.setItem(K, i && i.checked ? '1' : '0'); } catch (e) { /* bỏ qua */ } }, thoi = () => { try { sessionStorage.removeItem(K); } catch (e) { /* bỏ qua */ } };
  const luuQc = (y) => { const S = A.store.get(); S.qc = { y: y ? 1 : 0, luc: Date.now() }; A.store.save(); };
  const vuaTao = () => { let v = null; try { v = sessionStorage.getItem(K); } catch (e) { /* bỏ qua */ } if (v == null) return; thoi(); if (!A.auth || A.auth.guest) return; if (v === '1') luuQc(1); bao('CompleteRegistration', 'app_tao_tai_khoan'); };

  /* ---------- Thanh hỏi cookie và hộp Cài đặt cookie */
  let thanh = null;
  const link = () => A.csTx('{baomat}');
  const dong = () => { if (thanh) { thanh.remove(); thanh = null; } };
  const chon = (v) => { const cu = CK; ghi(v); if (window.ITTS_GTM) g('consent', 'update', quyen(v)); if (window.fbq) { if (v !== cu) window.fbq('consent', v === 'y' ? 'grant' : 'revoke'); } else if (v === 'y') taiPx(); luot(); dong(); };
  /* Chỉ hiện ở trang có khung menu: màn học, làm đề không bị che */
  const hoi = () => { const nen = co() && !cam && !CK && document.querySelector('.shell .content'); if (!nen) return dong(); if (thanh) return;
    thanh = document.createElement('div'); thanh.className = 'ck-thanh'; thanh.setAttribute('role', 'region'); thanh.setAttribute('aria-label', 'Cookie');
    thanh.innerHTML = `<p>${A.esc(T('ckText'))} ${link()}</p><div><button type="button" class="btn b-o btn-sm" data-dlck="n">${A.esc(T('ckNo'))}</button><button type="button" class="btn b-r btn-sm" data-dlck="y">${A.esc(T('ckYes'))}</button></div>`;
    document.body.appendChild(thanh); };
  const hop = () => { const vao = A.auth && !A.auth.guest && hoiSdt();
    A.dialog({ cls: 'dlg-sm', title: A.esc(T('ckOpen')), html: `<div class="flex flex-col gap-3 w-full text-left"><label class="er-chk"><input type="checkbox" data-ck-o${CK === 'y' ? ' checked' : ''}><span>${A.esc(T('ckO'))}</span></label>${vao ? `<label class="er-chk"><input type="checkbox" data-qc-o2${qc() ? ' checked' : ''}><span>${A.esc(T('qcO'))}</span></label>` : ''}<p class="muted m-0 text-14">${link()}</p></div>`, ok: T('ckLuu'), cancel: T('ckHuy') })
      .then((ok) => { if (!ok) return; chon(M.ck ? 'y' : 'n'); if (vao && M.qc !== qc()) luuQc(M.qc); A.toast(T('ckXong'), 'ok'); });
    M.ck = CK === 'y'; M.qc = qc(); };
  const M = { ck: false, qc: false }; /* ô trong hộp: đọc lúc bấm vì hộp đóng là mất */
  document.addEventListener('change', (e) => { const d = e.target.dataset; if (!d) return; if (d.ckO != null) M.ck = e.target.checked; if (d.qcO2 != null) M.qc = e.target.checked; });
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-dlck],[data-ck-mo]'); if (!b) return; if (b.dataset.ckMo != null) { e.preventDefault(); hop(); } else chon(b.dataset.dlck); });

  A.doLuong = { co, may, o, truoc, thoi, sach };
  const moi = () => { if (!sach(L.href)) cam = true; hoi(); luot(); };
  window.addEventListener('load', () => { if (!co()) return; taiGtm(); taiPx(); vuaTao(); moi(); setTimeout(hoi, 1200); });
  window.addEventListener('hashchange', () => { if (co()) setTimeout(moi, 0); });
})(window.App = window.App || {});
