/* Hợp đồng điện tử của một đơn, và nút "Đổi, bảo lưu, dừng gói" (28/12/2026). Chữ chính sách không chép vào app: lấy từ web giới thiệu
   (assets/data/chinh-sach.json, sinh ra khi build web), để trang chính sách và hợp đồng luôn là một bản. Bảng nối từng ý: repo web docs/chinh-sach.md */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const T = (k, v) => A.uiTx(k, v), esc = A.esc, hai = (n) => String(n).padStart(2, '0');
  const gio = (t) => { const d = new Date(t); return `${hai(d.getHours())}:${hai(d.getMinutes())} ngày ${A.fmtDate(d)}`; };
  const goc = () => { try { return new URL(T('termsUrl')).origin; } catch (e) { return 'https://thetutors.edu.vn'; } };
  const lay = (f) => fetch(`${goc()}/assets/data/${f}.json`, { signal: window.AbortSignal && AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
  /* Bản chính sách áp dụng cho đơn: bản mới nhất đã có hiệu lực lúc khách đồng ý; đơn đặt trước bản đầu tiên thì lấy bản đầu */
  A.banChinhSach = (N, t) => { const d = new Date(t), luc = `${A.dayKey(d)}-${hai(d.getHours())}${hai(d.getMinutes())}` /* đổi giá, thời hạn giữa ngày thì mã bản kèm giờ phút (2026-12-31-1432) */, V = (N.versions || [N.date]).slice().sort(); return V.filter((x) => x <= luc).pop() || V[0]; };
  const banCua = async (t) => { const N = await lay('chinh-sach'), v = A.banChinhSach(N, t); return v === (N.id || N.date) ? N : lay('chinh-sach-' + v); };
  const laCap = (o) => /^CAP/.test(o.id); /* gói trung tâm cấp, gồm người mua trên web: app không biết số tiền đã nhận */
  /* Chỉ đơn đã đánh dấu đồng ý hoặc gói trung tâm cấp mới có hợp đồng; đơn mô phỏng trước 28/12/2026 thì không */
  A.coHopDong = (id) => { const o = (A.store.get().orders || []).find((x) => x.id === id); return !!o && (+o.dongY > 0 || laCap(o)); };
  const trang = (o, C) => {
    const cap = laCap(o);
    const P = (s) => (C.pages || []).find((x) => x.slug === s), dk = +o.dongY || 0;
    const dong = (k, v) => (v ? `<tr><th>${esc(k)}</th><td>${v}</td></tr>` : '');
    const muc = (s) => { const p = P(s); return p ? `<section><h2>${esc(p.h1)}</h2>${p.html}</section>` : ''; };
    return `<main><button onclick="print()">${esc(T('hdIn'))}</button><h1>${esc(T('hdT'))}</h1><p>${esc(T('hdSo', { ma: o.id }))}</p>
      <h2>${esc(T('hdMua'))}</h2><table>${dong('Họ và tên', esc(o.buyer.name))}${dong('Số điện thoại', esc(o.buyer.phone))}${dong('Email', esc(o.buyer.email || ''))}</table>
      <h2>${esc(T('hdGoi'))}</h2><table>${o.lines.map((x) => dong(x.name, `${x.sub ? esc(x.sub) + '<br>' : ''}${cap ? '' : esc(A.money(x.price))}${x.waitTx ? '<br>Hạn ' + esc(x.waitTx) : x.endAt ? '<br>Dùng đến ' + A.fmtDate(x.endAt) : ''}`)).join('')}${o.modOff ? dong(o.modOffLabel || 'Giảm giá', '−' + A.money(o.modOff)) : ''}${o.promoOff ? dong('Mã giới thiệu ' + (o.promo || ''), '−' + A.money(o.promoOff)) : ''}${cap ? dong('Thanh toán', esc(T('hdCap'))) : dong('Đã thanh toán', `<b>${esc(A.money(o.total))}</b>`) + dong('Cách thanh toán', esc(A.mua.tenCachTra(o.pay)))}${dong('Gói được mở lúc', gio(o.at))}${dong('Khách hàng đồng ý điều khoản lúc', dk ? gio(dk) : '')}</table>
      ${muc('thong-tin-doanh-nghiep')}${['dieu-khoan-su-dung', 'chinh-sach-cung-cap-dich-vu', 'chinh-sach-thanh-toan', 'chinh-sach-hoan-tien', 'chinh-sach-giai-quyet-khieu-nai'].map(muc).join('')}</main>`;
  };
  const khung = (than, ten) => `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><base href="${esc(goc())}/hop-dong/"><title>${esc(ten)}</title><style>*{word-spacing:.07em}body{font:15px/1.6 Plus Jakarta Sans,system-ui,sans-serif;color:#12151C;margin:0;background:#fff}main{max-width:780px;margin:0 auto;padding:24px 16px 48px}h1{font-size:24px}h2{font-size:19px;margin:28px 0 8px}h3{font-size:16px;margin:18px 0 6px}table{width:100%;border-collapse:collapse;margin:8px 0}th,td{border:1px solid #d9dce3;padding:8px 10px;text-align:left;vertical-align:top}main>table th{width:38%;font-weight:500}button{font:inherit;padding:10px 18px;border:0;border-radius:10px;background:#C2410C;color:#fff;cursor:pointer;float:right}@media print{button{display:none}main{padding:0}}</style></head><body>${than}</body></html>`;
  const moHopDong = async (id) => {
    const o = (A.store.get().orders || []).find((x) => x.id === id); if (!o) return;
    const ten = `Hop-dong-The-Tutors-${o.id}`, w = window.open('', '_blank'); /* mở thẻ ngay trong cú bấm, chờ tải xong mới mở thì điện thoại chặn */
    if (w) { w.document.write(khung(`<main><p>${esc(T('hdCho'))}</p></main>`, ten)); w.document.close(); }
    try {
      const h = khung(trang(o, await banCua(+o.dongY || +o.at)), ten);
      if (w && !w.closed) { w.document.open(); w.document.write(h); w.document.close(); return; }
      const a = document.createElement('a'), u = URL.createObjectURL(new Blob([h], { type: 'text/html' })); a.href = u; a.download = ten + '.html'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
    } catch (e) { if (w) w.close(); A.toast(T('hdLoi'), { type: 'warn' }); }
  };
  /* Đổi, bảo lưu, dừng gói: chọn một việc, app soạn sẵn tin gửi Zalo. Nhân viên làm ở admin › Học viên (docs/03) */
  const moDoi = async () => {
    const V = [['doi', 'dsDoi'], ['luu', 'dsLuu'], ['dung', 'dsDung']], ic = A.icon.next(16);
    const v = await A.dialog({ title: esc(T('dsT')), cls: 'dlg-sm', html: `<div class="flex flex-col gap-1.5 w-full">${V.map(([k, t]) => `<button type="button" class="hb-row" data-dlg="${k}"><span class="hb-tx"><b>${esc(T(t))}</b><small>${esc(T(t + 'S'))}</small></span>${ic}</button>`).join('')}</div><p class="muted lg-small">${A.csTx(T('dsLink'))}</p>` });
    const c = V.find((x) => x[0] === v); if (!c) return;
    const a = A.account(), co = [...new Set(a.items.filter((x) => x.left > 0 || x.wait).map((x) => (x.bundle ? A.packTitle(x.bundle) : x.name)))].join(', '), p = A.store.get().profile || {}, don = (A.store.get().orders || [])[0];
    A.zaloGo(T(c[1]), [co ? T('dsCo', { goi: co }) : '', don ? T('dsDon', { ma: don.id }) : '', p.fullName && p.phone ? T('zoAcc', { ten: p.fullName, sdt: p.phone }) : ''], 'app', { ask: T(c[1] + 'Z'), end: T('dsEnd') });
  };
  document.addEventListener('click', (e) => { const h = e.target.closest && e.target.closest('[data-hopdong],[data-doigoi]'); if (!h) return; e.preventDefault(); if (h.dataset.hopdong) moHopDong(h.dataset.hopdong); else moDoi(); });
})(window.App);
