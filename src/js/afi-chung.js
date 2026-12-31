/* Tài trợ thành viên (docs/luong/afi.md): phần dùng chung của trang trưởng nhóm (views/afi-nhom.js) và mục Tài trợ thành viên ở trang quản trị (src/admin/tai-tro.js):
   trạng thái một mã, giá trị gói, lời nhắn viết sẵn. Bổ sung vào A.afi (afi.js). Luật cấp mã ở máy chủ: scripts/apps-script/afi-luat.gs */
(function (A) {
  if (!A.afi) return;
  const F = A.afi, { cfg, tx, show, units, names, orNames, dmy, link, leadLink, addTx, fullPrice, payPrice } = F;
  /* Kỳ thi chung một học phí (VSTEP và APTIS): tài trợ một là mở cả hai, nên gộp thành một suất. gom: bỏ kỳ thi trùng gói trong danh sách "lt-..." */
  const gom = (cids) => { const seen = {}; return (cids || []).filter((id) => { const k = /^lt-/.test(id) ? A.packKey(id.slice(3)) : id; return seen[k] ? false : (seen[k] = true); }); }, chon = (g) => units({ cids: g.cids, pct: g.pct }).length > 1;
  const low = (s) => s.replace(/(^|, )(Lộ|Gói)/g, (m, a, b) => a + b.toLowerCase());
  /* Học đến hết ngày nào: đúng cách app tính (account.js, A.moAdd trong goal-calc.js): từ đầu ngày mở khóa, cộng số tháng của voucher */
  const hocDen = (g) => { const t = g.paidAt || g.actAt; if (!t) return 0; const d = A.moAdd(new Date(t).setHours(0, 0, 0, 0), g.months); return new Date(d).setHours(23, 59, 59, 0); };
  /* Trạng thái một mã, dùng chung cho trang trưởng nhóm và trang quản trị. own: mã do người đang xem giữ */
  const ST = { 'new': ['amb', 'Chưa kích hoạt'], claim: ['blu', 'Chờ thanh toán'], act: ['grn', 'Đã kích hoạt'], off: ['gray', 'Đã thu hồi'], exp: ['gray', 'Hết hạn mã'] };
  const hetHoc = (g) => g.st === 'act' && hocDen(g) < Date.now();
  const tt = (g, own) => { const con = (t, n) => t && t - Date.now() < n * 864e5; return hetHoc(g) ? ['gray', 'Hết hạn học'] : g.st === 'act' && con(hocDen(g), 14) ? ['amb', 'Sắp hết hạn học'] : g.st !== 'new' ? ST[g.st] : g.held ? ['blu', g.acc ? 'Chưa chọn khóa' : 'Đang tạo tài khoản'] : con(g.until, 3) ? ['amb', 'Sắp hết hạn mã'] : own && !g.sent ? ['gray', 'Chưa gửi'] : ST.new; };
  /* Các dòng trong popup chi tiết của một mã, dùng chung trang trưởng nhóm và trang quản trị. Dòng trống tự bỏ */
  const mocs = (g) => { const act = g.st === 'act', d = act ? (hetHoc(g) ? 0 : Math.max(1, Math.floor((hocDen(g) - Date.now()) / 864e5))) : 0, mo = g.paidAt || g.actAt, phi = g.st === 'claim' && !g.one ? units(g).reduce((n, u) => n + priceOf(u, g).price, 0) : 0;
    return [[g.one && chon(g) && /^(new|claim)$/.test(g.st) ? 'Chọn 1 khóa' : 'Khóa học', what(g)], [g.paidAt ? 'Ngày mở khóa' : 'Ngày kích hoạt', act ? dmy(mo) : ''], ['Học đến', act ? dmy(hocDen(g)) + (d > 0 ? ` (còn ${d} ngày)` : ' (đã hết hạn)') : ''],
      ['Máy đang học', act && !hetHoc(g) ? g.devs + '/' + g.maxDevs : ''], ['Suất học', g.months + ' tháng, ' + (g.pct >= 100 ? 'đã gồm học phí' : 'giảm ' + g.pct + '% học phí')], ['Kèm theo', addTx(g.add)], ['Ngày nhận mã', g.st === 'claim' ? dmy(g.actAt) : ''], ['Ngày lấy mã', dmy(g.at)], ['Cần thanh toán', g.st === 'claim' && phi > 0 ? A.money(phi) : ''], [g.st === 'claim' ? 'Thanh toán trước' : 'Dùng trước', g.st === 'new' || g.st === 'claim' ? dmy(g.until) : ''], ['Hết hạn mã', g.st === 'exp' ? dmy(g.until) : ''], ['Ngày thu hồi', g.st === 'off' ? dmy(g.offAt) : '']].filter((x) => x[1]); };
  const bang = (L) => `<dl class="afa-dl">${L.map(([k, v]) => `<div><dt>${k}</dt><dd>${A.esc(v)}</dd></div>`).join('')}</dl>`;
  const what = (g) => (g.one && chon(g) ? orNames(g) : names(g.cids, g.pct));
  /* Cấp bán (anh chốt 28/12/2026, bán theo cấp): cấp 1 VSTEP và APTIS, cấp 2 TOEIC, cấp 3 IELTS */
  const CAP = [['VSTEP', 'APTIS'], ['TOEIC'], ['IELTS']], capOf = (cids) => { const N = [...new Set((cids || []).map((id) => { const ex = /^lt-/.test(id) ? id.slice(3) : (A.findCourse(id) || {}).exam; return CAP.findIndex((L) => L.includes(ex)) + 1; }).filter(Boolean))].sort(); return N.length ? 'Cấp ' + N.join(', ') : ''; };
  /* Giá trị của gói: app theo bảng giá hôm nay (giảm một phần thì chỉ tính phần được giảm), add-on theo số đã ghi lúc cấp */
  const giaApp = (g) => { const L = units(g).map((u) => { const r = priceOf(u, { months: +g.months || 1, pct: g.pct }); return +g.pct >= 100 ? r.full : r.full - r.price; }); return !L.length ? 0 : g.one ? Math.max(...L) : L.reduce((a, b) => a + b, 0); }, giaAdd = (L) => (L || []).reduce((n, x) => n + (+x.gia || 0), 0);
  const message = (g, club) => tx('msg', { them: g.add && g.add.length ? tx('msgThem', { them: addTx(g.add) }) : '', clb: club, loai: g.pct >= 100 ? 'học' : 'giảm ' + g.pct + '%', giam: g.pct, khoa: low(what(g)), thang: g.months, link: link(g.c), ma: show(g.c), han: g.until ? tx(g.pct < 100 ? 'msgHanPay' : 'msgHan', { han: dmy(g.until) }) : '' });
  /* Lời nhắn trung tâm gửi trưởng nhóm kèm mã. l: người, club: tên câu lạc bộ, p: đợt (có thể trống), n: số suất */
  const leadMsg = (l, t, club, p, n) => tx('leadMsg', { ten: l.name, clb: club, suat: p && n ? tx('leadMsgSuat', { ct: p.name, n, khoa: (p.pick === 'one' && chon(p) ? 'mỗi bạn chọn 1 trong ' : '') + low(names(p.cids, p.pct)), muc: p.pct >= 100 ? 'đã gồm học phí' : 'giảm ' + p.pct + '%', them: p.add && p.add.length ? ', kèm ' + addTx(p.add) : '', thang: p.months }) : '', link: leadLink(), ma: t });

  const priceOf = (u, g) => { const ex = u.ex || (A.findCourse(u.cid) || {}).exam; return { full: fullPrice(g.months, ex), price: payPrice(g.months, ex, g.pct) }; };
  const copy = (t, ok) => (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject()).catch(() => { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); const r = document.execCommand('copy'); a.remove(); if (!r) throw new Error('copy'); })
    .then(() => A.toast(ok || 'Đã chép', 'ok'), () => A.toast('Trình duyệt không cho chép. Bạn chọn chữ rồi chép tay nhé.', 'warn'));
  Object.assign(F, { gom, chon, low, hocDen, hetHoc, tt, mocs, bang, what, priceOf, capOf, giaApp, giaAdd, message, leadMsg, copy });
})(window.App);
