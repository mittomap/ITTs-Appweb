/* Cỡ chữ tự chọn (Team academic 31/12/2026: chữ hơi nhỏ, thêm nút tăng cỡ trên thanh trên; docs/10 mục 85). Ba mức Vừa, Lớn, Rất lớn, nhớ theo máy.
   Tăng là phóng cả giao diện (zoom trên html, nhân thêm vào A.applyUiZoom ở util.js), không chỉ tăng chữ, nên khối và nút lớn theo, chữ không tràn khỏi khung.
   Phóng 125% trên cửa sổ 1366 thì trang chỉ còn chỗ như cửa sổ 1093. CSS zoom không tự đổi mốc @media nên A.coMedia nhân các mốc lên cùng tỉ lệ: bố cục tự về đúng kiểu của màn nhỏ hơn,
   là kiểu app vốn có và đã kiểm. Mã JS cần hỏi bề rộng màn để chọn bố cục thì dùng A.khopMan('(max-width:700px)'), A.rongMan(), không dùng matchMedia, innerWidth.
   A.coChuBtn(cho): nút trên thanh trên ('' app, 'bai' thanh bài học, 'de' thanh làm đề, 'qt' trang quản trị, Cổng Mentor). A.coChuDlg(): hộp cho điện thoại đang trong bài học. */
window.App = window.App || {};
(function (A) {
  const K = 'itts-co-chu', D = () => (A.DISPLAY || {}), TEN = ['ccVua', 'ccLon', 'ccRat'];
  const so = (x, d) => { const n = Number(x); return n >= 100 && n <= 140 ? n / 100 : d; };
  const xemThu = /[?&]pv=/.test(location.search); /* khung xem trước trong trang quản trị: luôn cỡ học viên mới thấy */
  /* Màn hẹp: phóng tới mức trang còn rộng 320px là dừng, hẹp hơn nữa thì chữ dài gãy, nút rớt hàng */
  const tran = () => { const w = Math.min(innerWidth || 1e4, (window.screen && screen.width) || 1e4); return Math.max(1, Math.floor((w / 320) * 100) / 100); };
  const phongDuoc = !(window.CSS && CSS.supports) || CSS.supports('zoom', '1.1'); /* Firefox cũ không phóng được: không hiện nút, không nhân mốc */
  const bat = () => D().coChu !== false && !xemThu && phongDuoc;
  /* Các mức dùng được trên màn này; hai mức bị chặn mà gần bằng nhau thì gộp, lấy mức lớn hơn */
  const cacMuc = () => { const t = tran(), L = [1]; [so(D().coLon, 1.12), so(D().coRatLon, 1.25)].forEach((m) => { const k = Math.min(m, t); const c = L[L.length - 1]; if (k > c + 0.08) L.push(k); else if (k > c && L.length > 1) L[L.length - 1] = k; else if (k > c + 0.03) L.push(k); }); return L; };
  const doc = () => { if (khongLuu) return tam; try { return Math.max(0, Math.min(2, parseInt(localStorage.getItem(K), 10) || 0)); } catch (e) { return tam; } };
  let tam = 0, khongLuu = false;
  const muc = () => Math.min(doc(), cacMuc().length - 1);
  A.coK = () => (bat() ? cacMuc()[muc()] : 1);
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
    try { if (!xemThu) { if (k === 1) localStorage.removeItem(K + '-k'); else localStorage.setItem(K + '-k', String(k)); } } catch (e) { /* không lưu được: thôi */ }
  };
  addEventListener('load', () => { if (A.applyUiZoom && A.coK() !== 1) A.applyUiZoom(); }); /* file CSS tới sau mã */

  const T = (k) => A.esc(A.uiTx(k));
  const chon = () => { const n = cacMuc().length, m = muc();
    return `<div class="sh-seg cc-seg" role="radiogroup" aria-label="${T('ccT')}">${TEN.slice(0, n).map((t, i) => `<button type="button" role="radio" data-cochu="${i}" aria-checked="${i === m}"${i === m ? '' : ' tabindex="-1"'}>${T(t)}</button>`).join('')}</div>`; };
  A.coChuCo = () => bat() && cacMuc().length > 1;
  A.coChuBtn = (cho) => { if (!A.coChuCo()) return '';
    const t = T('ccT'), lop = { bai: 'chip-stat chip-btn', de: 'rp-btn bar', qt: 'qtr-btn ghost' }[cho] || 'chip-stat chip-btn';
    return `<details class="cc-menu cc-${cho || 'app'}" data-tour-at="co-chu"><summary class="${lop}" title="${t}" aria-label="${t}">${A.icon.coChu(cho === 'de' ? 16 : 18)}<span class="cc-ten">${t}</span></summary><div class="cc-hop card"></div></details>`; };
  const ve = () => document.querySelectorAll('.cc-cho').forEach((e) => { e.innerHTML = chon(); });
  const moHop = (d) => { d.querySelector('.cc-hop').innerHTML = `<b>${T('ccT')}</b><div class="cc-cho">${chon()}</div><small>${T('ccS')}</small>`; };
  A.coChuDlg = () => { const p = A.dialog({ title: A.uiTx('ccT'), html: `<div class="flex flex-col items-center gap-3"><div class="cc-cho">${chon()}</div><small class="muted">${T('ccS')}</small></div>` }); return p; };
  const dat = (m) => {
    const cu = A.coK(), y = scrollY; tam = m; khongLuu = false; try { if (m) localStorage.setItem(K, String(m)); else localStorage.removeItem(K); } catch (e) { khongLuu = true; /* máy chặn lưu, bộ nhớ đầy: giữ tới khi tải lại */ }
    const k = A.coK(); ve(); if (k === cu) return;
    A.applyUiZoom(); scrollTo(0, (y * k) / cu); /* vẫn ở đoạn đang đọc */
    dispatchEvent(new Event('resize')); /* đường bài học, dãy số câu, bảng nổi đo lại chỗ */
  };
  document.addEventListener('click', (e) => {
    const t = e.target, b = t.closest && t.closest('[data-cochu]');
    if (b) { const g = b.closest('.cc-cho'), m = b.dataset.cochu; dat(+m); const x = g.querySelector(`[data-cochu="${m}"]`); if (x) x.focus({ preventScroll: true }); /* vẽ lại hàng nút thì giữ tiêu điểm, trình đọc màn hình đọc mức vừa chọn */ return; }
    const m = t.closest && t.closest('.cc-menu>summary'); if (m) moHop(m.parentElement); /* vẽ trước khi hộp mở; lúc màn chờ chưa có mã thì hộp rỗng, CSS ẩn */
    document.querySelectorAll('.cc-menu[open]').forEach((d) => { if (!d.contains(t)) d.open = false; });
  }, true);
  document.addEventListener('keydown', (e) => {
    const b = e.target.closest && e.target.closest('[data-cochu]');
    if (b && /^Arrow/.test(e.key)) { const n = cacMuc().length, m = (muc() + (/Right|Down/.test(e.key) ? 1 : n - 1)) % n; e.preventDefault(); const g = b.closest('.cc-cho'); dat(m); const x = g.querySelector(`[data-cochu="${m}"]`); if (x) x.focus(); return; }
    if (e.key === 'Escape') document.querySelectorAll('.cc-menu[open]').forEach((d) => { d.open = false; d.querySelector('summary').focus(); });
  });
  addEventListener('storage', (e) => { if (e.key === K && A.applyUiZoom) { khongLuu = false; A.applyUiZoom(); ve(); dispatchEvent(new Event('resize')); } });
  addEventListener('resize', () => { if (document.querySelector('.cc-cho') && document.querySelectorAll('.cc-cho')[0].querySelectorAll('[data-cochu]').length !== cacMuc().length) ve(); }); /* xoay máy: số mức dùng được đổi */ /* thẻ khác vừa đổi cỡ */
})(window.App);
