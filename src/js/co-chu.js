/* Cỡ chữ tự chọn (Team academic 31/12/2026: "chữ hơi nhỏ, thêm tăng size trên navbar", rồi "làm thanh kéo để người dùng tự điều chỉnh, để điểm reset và các điểm khuyến nghị"; docs/10 mục 85).
   Thanh kéo từng 1%, máy tính 90 tới DISPLAY.coMax, điện thoại 100 tới mức trang còn rộng 320px. Điểm Mặc định (100), Lớn, Rất lớn bấm được, kéo gần thì hút vào. Kéo chỉ đổi chữ mẫu, thả tay mới đổi cả trang
   (đổi trong lúc kéo thì chính thanh kéo cũng chạy khỏi con trỏ).
   Đi theo tài khoản (Team academic 31/12/2026): khóa itts-co-chu tách theo người (auth.js USER), đồng bộ qua dong-bo.js KEYS. Khách, tài khoản mẫu, trang quản trị, Cổng Mentor nhớ trên máy. Lưu đúng số đã chọn; màn không tới được mức đó thì dừng ở mức gần nhất, không sửa số đã lưu.
   Tăng là phóng cả giao diện (zoom trên html, nhân thêm vào A.applyUiZoom ở util.js), không chỉ tăng chữ, nên khối và nút lớn theo, chữ không tràn khỏi khung.
   Phóng 125% trên cửa sổ 1366 thì trang chỉ còn chỗ như cửa sổ 1093. CSS zoom không tự đổi mốc @media nên A.coMedia nhân các mốc lên cùng tỉ lệ: bố cục tự về đúng kiểu của màn nhỏ hơn,
   là kiểu app vốn có và đã kiểm. Mã JS cần hỏi bề rộng màn để chọn bố cục thì dùng A.khopMan('(max-width:700px)'), A.rongMan(), không dùng matchMedia, innerWidth.
   A.coChuBtn(cho): nút trên thanh trên ('' app, 'bai' thanh bài học, 'de' thanh làm đề, 'qt' trang quản trị, Cổng Mentor). A.coChuDlg(): hộp cho điện thoại đang trong bài học. */
window.App = window.App || {};
(function (A) {
  const K = 'itts-co-chu', D = () => (A.DISPLAY || {});
  const so = (x, d) => { const n = Number(x); return n >= 100 && n <= 150 ? n : d; };
  const xemThu = /[?&]pv=/.test(location.search); /* khung xem trước trong trang quản trị: luôn cỡ học viên mới thấy */
  /* Màn hẹp: phóng tới mức trang còn rộng 320px là dừng, hẹp hơn nữa thì chữ dài gãy, nút rớt hàng */
  const tran = () => { const w = Math.min(innerWidth || 1e4, (window.screen && screen.width) || 1e4); return Math.max(1, Math.floor((w / 320) * 100) / 100); };
  const phongDuoc = !(window.CSS && CSS.supports) || CSS.supports('zoom', '1.1'); /* Firefox cũ không phóng được: không hiện nút, không nhân mốc */
  const bat = () => D().coChu !== false && !xemThu && phongDuoc;
  /* Khoảng kéo được trên màn này (%). Thu nhỏ chỉ có trên máy tính, và chỉ khi cỡ đặt trong admin là 100 trở lên */
  /* Máy tính: qua điểm Rất lớn thì dừng trước chỗ menu trái chỉ còn biểu tượng, người kéo chữ to không bị mất chữ trong menu */
  const vuaMenu = () => (innerWidth >= 1024 ? Math.max(so(D().coRatLon, 125), Math.floor(innerWidth / 10.24)) : 999);
  const lon = () => Math.max(100, Math.min(so(D().coMax, 140), vuaMenu(), Math.floor(tran() * 100 + 0.01))), nho = () => (innerWidth >= 1024 && (Number(D().uiZoom) || 100) >= 100 ? 90 : 100);
  /* Điểm mặc định và điểm khuyến nghị: điểm nào vượt mức lớn nhất thì dừng ở đó, hai điểm sát nhau quá thì giữ điểm lớn hơn */
  const cacDiem = () => { const h = lon(), L = [[100, 'ccGoc']]; [[so(D().coLon, 112), 'ccLon'], [so(D().coRatLon, 125), 'ccRat']].forEach(([n, t]) => { const v = Math.min(n, h), c = L[L.length - 1]; if (v > c[0] + 8) L.push([v, t]); else if (v > c[0] && L.length > 1) c[0] = v; else if (v > c[0] + 3) L.push([v, t]); }); return L; };
  /* Bản đầu có ba nút, máy nào đã chọn thì nhớ 1 (Lớn), 2 (Rất lớn): hiểu thành đúng cỡ đang dùng */
  const doi = (n) => (n === 1 ? so(D().coLon, 112) : n === 2 ? so(D().coRatLon, 125) : n >= 80 && n <= 150 ? n : 100);
  const doc = () => { if (khongLuu) return tam; try { return doi(parseInt(A.auth ? A.auth.chon(K) : localStorage.getItem(K), 10) || 0); } catch (e) { return tam; } };
  let tam = 100, khongLuu = false;
  const muc = () => Math.max(nho(), Math.min(lon(), doc()));
  A.coK = () => (bat() ? muc() / 100 : 1);
  A.rongMan = () => innerWidth / A.coK();
  /* Nhân mốc px trong điều kiện @media. "max-width:759px" nghĩa là dưới 760, nên nhân mốc 760 rồi lùi một chút: không có khe hở giữa hai mốc liền nhau */
  const nhan = (q, k) => (k === 1 ? q : q.replace(/\b(min|max)-(width|height)\s*:\s*([\d.]+)px/g, (_, m, c, n) => `${m}-${c}: ${(m === 'min' ? n * k : (Math.floor(+n) + 1) * k - 0.02).toFixed(2)}px`));
  A.khopMan = (q) => typeof matchMedia === 'function' && matchMedia(nhan(q, A.coK())).matches;
  const goc = new WeakMap(), daLam = new WeakMap();
  A.coMedia = () => {
    const k = A.coK();
    const di = (L) => { for (const r of L) { if (r.media && r.media.mediaText !== undefined && !r.href) { if (!goc.has(r)) goc.set(r, r.media.mediaText); const q = nhan(goc.get(r), k); if (/(width|height)/.test(q)) r.media.mediaText = q; } if (r.cssRules) di(r.cssRules); } };
    for (const s of document.styleSheets) { if ((daLam.get(s) || 1) === k) continue; try { di(s.cssRules); daLam.set(s, k); } catch (e) { /* phông từ máy chủ khác: không đọc được, không có mốc màn hình */ } }
    /* màn chờ dựng sẵn (scripts/trang-goi.js) phóng luôn cỡ này trước khi mã tới */
    try { if (!xemThu && !window.ITTS_ADMIN && !(A.auth && A.auth.who)) { /* màn chờ chỉ có cho khách */ if (k === 1) localStorage.removeItem(K + '-k'); else localStorage.setItem(K + '-k', String(k)); } } catch (e) { /* không lưu được: thôi */ }
  };
  addEventListener('load', () => { if (A.applyUiZoom && A.coK() !== 1) A.applyUiZoom(); }); /* file CSS tới sau mã */

  const T = (k) => A.esc(A.uiTx(k));
  const x100 = (v) => ((v - nho()) / (lon() - nho())) * 100, o = (v) => `calc(13px + (100% - 26px) * ${(x100(v) / 100).toFixed(4)})`;
  const chon = () => { const m = muc(), k = m / 100, L = cacDiem();
    return `<div class="cc-dau"><b>${T('ccT')}</b><output>${m}%</output></div><div class="cc-mau" aria-hidden="true"><span style="font-size:16px">${T('ccMau')}</span></div>`
      + `<div class="cc-hang"><span aria-hidden="true">A</span><div><div class="cc-keo"><input type="range" class="gl-range" data-cochu min="${nho()}" max="${lon()}" step="1" value="${m}" data-k="${k}" autocomplete="off" aria-label="${T('ccT')}" aria-valuetext="${m}%" style="--p:${x100(m)}%">${L.map(([v]) => `<i style="left:${o(v)}"></i>`).join('')}</div>`
      + `<div class="cc-moc">${L.map(([v, t]) => { const x = x100(v); return `<button type="button" data-comoc="${v}" aria-pressed="${v === m}" class="${x <= 5 ? 'l' : x >= 95 ? 'r' : ''}" style="left:${x.toFixed(2)}%">${T(t)}</button>`; }).join('')}</div></div><span aria-hidden="true">A</span></div>${A.phongHtml ? A.phongHtml() : ''}`; };
  /* Hộp đang mở đứng yên, giữ cỡ lúc mở (kMo): thả tay xong thanh kéo vẫn ngay dưới con trỏ để thử tiếp. Đóng rồi mở lại thì theo cỡ mới */
  let kMo = 0;
  const hopMo = () => document.querySelector('.cc-menu[open]>.cc-hop');
  const giuCho = (h, r) => { h.style.zoom = String(kMo / A.coK()); h.style.translate = '0px 0px'; const a = h.getBoundingClientRect(); h.style.translate = '100px 0px'; const s = (h.getBoundingClientRect().left - a.left) / 100 || 1; h.style.translate = `${((r.left - a.left) / s).toFixed(2)}px ${((r.top - a.top) / s).toFixed(2)}px`; };
  const coMau = (g, v) => ((16 * v) / (g && g.closest('.cc-hop') && kMo ? kMo * 100 : muc())).toFixed(2) + 'px';
  /* Cập nhật tại chỗ, không vẽ lại thanh đang kéo */
  const hien = (g, v) => { const i = g.querySelector('[data-cochu]'), L = cacDiem(), t = L.find((d) => d[0] === v); i.value = v; i.style.setProperty('--p', x100(v) + '%'); i.setAttribute('aria-valuetext', v + '%' + (t ? ', ' + A.uiTx(t[1]) : ''));
    g.querySelector('output').textContent = v + '%'; g.querySelector('.cc-mau span').style.fontSize = coMau(g, v); g.querySelectorAll('[data-comoc]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.comoc === v))); };
  A.coChuCo = () => bat() && lon() - 100 >= 4;
  A.coChuBtn = (cho) => { if (!A.coChuCo()) return '';
    const t = T('ccT'), lop = { bai: 'chip-stat chip-btn', de: 'rp-btn bar', qt: 'qtr-btn ghost' }[cho] || 'chip-stat chip-btn';
    return `<details class="cc-menu cc-${cho || 'app'}" data-tour-at="co-chu"><summary class="${lop}" title="${t}" aria-label="${t}">${A.icon.coChu(cho === 'de' ? 16 : 18)}<span class="cc-ten">${t}</span></summary><div class="cc-hop card"></div></details>`; };
  const ve = () => document.querySelectorAll('.cc-cho').forEach((e) => { e.innerHTML = chon(); hien(e, muc()); });
  const moHop = (d) => { const h = d.querySelector('.cc-hop'); kMo = A.coK(); h.style.zoom = ''; h.style.translate = ''; h.innerHTML = `<div class="cc-cho">${chon()}</div>`; };
  A.coChuDlg = () => { const p = A.dialog({ title: A.uiTx('ccT'), html: `<div class="cc-cho">${chon()}</div>` }); return p; };
  const dat = (m) => { m = Math.max(nho(), Math.min(lon(), Math.round(m)));
    const cu = A.coK(), y = scrollY, h = hopMo(), r = h && h.getBoundingClientRect(); const nguyen = m === muc() && !!localStorage.getItem(K); /* điện thoại đang dừng ở 100% vì tài khoản lưu 90: bấm lại đúng mức đang thấy thì không ghi đè số đã lưu */ tam = m; khongLuu = false; try { if (!nguyen) localStorage.setItem(K, String(m)); /* cả 100: đã chọn Mặc định thì máy khác cũng về Mặc định */ } catch (e) { khongLuu = true; /* máy chặn lưu, bộ nhớ đầy: giữ tới khi tải lại */ }
    const k = A.coK(); document.querySelectorAll('.cc-cho').forEach((g) => hien(g, muc())); if (k === cu) return;
    A.applyUiZoom(); scrollTo(0, (y * k) / cu); /* vẫn ở đoạn đang đọc */
    dispatchEvent(new Event('resize')); /* đường bài học, dãy số câu, bảng nổi đo lại chỗ */
    if (h) giuCho(h, r);
  };
  A.coChuDat = dat; A.coChuKhoang = () => [nho(), lon()]; /* đặt cỡ theo %, khoảng kéo được: bài kiểm dùng */
  let phim = false, hen = 0; /* bấm phím: từng 1%, ngừng bấm một nhịp mới đổi cả trang; không hút vào điểm, kẻo kẹt ở đó */
  const laKeo = (t) => t && t.matches && t.matches('[data-cochu]');
  document.addEventListener('input', (e) => { const t = e.target; if (!laKeo(t)) return; const v = +t.value, h = !phim && cacDiem().find((d) => Math.abs(d[0] - v) <= 1); hien(t.closest('.cc-cho'), h ? h[0] : v); });
  document.addEventListener('change', (e) => { if (!laKeo(e.target)) return; clearTimeout(hen); if (!phim) dat(+e.target.value); else hen = setTimeout(() => { phim = false; if (e.target.isConnected) dat(+e.target.value); }, 450); });
  document.addEventListener('pointerdown', () => { phim = false; }, true);
  document.addEventListener('click', (e) => {
    const t = e.target, b = t.closest && t.closest('[data-comoc]');
    if (b) { dat(+b.dataset.comoc); return; }
    const m = t.closest && t.closest('.cc-menu>summary'); if (m) moHop(m.parentElement); /* vẽ trước khi hộp mở; lúc màn chờ chưa có mã thì hộp rỗng, CSS ẩn */
    document.querySelectorAll('.cc-menu[open]').forEach((d) => { if (!d.contains(t)) d.open = false; });
  }, true);
  document.addEventListener('keydown', (e) => {
    const i = e.target; 
    if (i.matches && i.matches('[data-cochu]') && /^(Arrow|Page|Home|End)/.test(e.key)) { phim = true; return; }
    if (e.key === 'Escape') document.querySelectorAll('.cc-menu[open]').forEach((d) => { d.open = false; d.querySelector('summary').focus(); });
  });
  /* Lựa chọn vừa đổi từ nơi khác: thẻ khác, hoặc máy khác qua đồng bộ (dong-bo.js) */
  A.coChuLai = () => { khongLuu = false; const y = scrollY, cu = parseFloat(document.documentElement.style.zoom) || 1; A.applyUiZoom(); scrollTo(0, (y * (parseFloat(document.documentElement.style.zoom) || 1)) / cu); ve(); dispatchEvent(new Event('resize')); };
  addEventListener('storage', (e) => { if (String(e.key).split('~')[0] === K && A.applyUiZoom) A.coChuLai(); });
  addEventListener('resize', () => { const i = document.querySelector('[data-cochu]'); if (i && (+i.max !== lon() || +i.min !== nho())) ve(); }); /* xoay máy, kéo cửa sổ: khoảng kéo được đổi */
})(window.App);
