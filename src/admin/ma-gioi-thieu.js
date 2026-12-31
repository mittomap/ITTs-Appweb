/* admin › Tài trợ thành viên › Mã giới thiệu: mã dùng chung nhập lúc tạo tài khoản (vd ITTs cho nhân viên dùng thử). Vẽ ở next/man/quan-tri/ma-gioi-thieu.tsx.
   Máy chủ giữ mã, đếm lượt, tự cấp gói: scripts/apps-script/ma.gs, next/lib/may-chu/ma-gioi-thieu.ts. Bấm lưu là có hiệu lực ngay, không qua Xuất bản.
   Xem và thu hồi từng người ở trang Học viên (src/admin/hoc-vien.js). */
(function (A) {
  if (!window.ITTS_ADMIN) return;
  const { esc } = A, U = () => A.adm, H = () => A.hvQt, WK = 'itts-adm-ten';
  const X = { ds: null, err: '', busy: false, at: 0, mo: '' };
  const on = () => (U() ? U().route() : '') === 'magt', redraw = () => { if (on()) U().rerender(); };
  const errText = (e) => (e === 'trung' ? 'Mã này có rồi, bạn chọn mã khác.' : e === 'bad' ? 'Máy chủ chưa nhận. Bạn xem lại các ô vừa nhập.' : H().errText(e));
  const tai = () => { if (!H().key()) return Promise.resolve(); X.busy = true; X.err = '';
    return H().send('mads', {}).then((r) => { X.busy = false; X.at = Date.now(); if (r.ok) X.ds = r.ds; else X.err = r.error || 'net'; redraw(); }); };
  const mo = () => { if (H().key() && !X.busy && X.err !== 'key' && (!X.ds ? !X.err : Date.now() - X.at > 60000)) tai(); };
  const goi = (r) => [r.thang ? `${r.thang} tháng ${A.packName(r.kt)}` : '', r.mm ? `${r.mm} tháng Mentor` : '', r.ngay ? `${r.ngay} ngày Mentor` : ''].filter(Boolean).join(', ');
  const nay = () => A.dayKey(new Date()), dmy = (s) => (s ? s.split('-').reverse().join('/') : '');
  /* Mã đang nhận người mới hay không, và vì sao */
  const tt = (r) => (!r.on ? ['er-t-gray', 'Đang tắt'] : r.het && nay() > r.het ? ['er-t-gray', 'Hết hạn nhập'] : r.dung >= r.max ? ['er-t-amb', 'Hết lượt'] : ['er-t-grn', 'Đang nhận']);
  /* Link gửi người dùng: mở app là hộp Tạo tài khoản có sẵn mã (login.js) */
  const link = (r) => (A.loc.root || U().appUrl) + '?ma=' + encodeURIComponent(r.hien);
  const gui = (b, r, moi, xong) => { const di = () => H().send('maghi', Object.assign({}, r, { ma: r.hien, moi: moi ? 1 : 0, on: r.on ? 1 : 0 })).then((x) => { if (x.ok) { xong(); return tai(); }
    if (x.error === 'net') return A.dialog({ cls: 'dlg-sm', title: 'Chưa rõ máy chủ đã nhận chưa', html: '<p class="muted">Mạng bị ngắt giữa chừng. Bạn tải lại danh sách rồi xem mã đã đổi chưa.</p>', ok: 'Tải lại', cancel: 'Thôi' }).then((y) => (y ? tai() : 0)); A.toast(errText(x.error), { type: 'warn' }); }); return A.busyBtn(di(), b); };
  const cot = (r) => ({ hien: r.hien, ten: r.ten, on: r.on, max: r.max, het: r.het, kt: r.kt, thang: r.thang, mm: r.mm, ngay: r.ngay });
  const sua = (b, r) => { const K = H().kyGoi(), moi = !r, f = Object.assign({}, r ? cot(r) : { hien: '', ten: '', on: 1, max: 50, het: '', kt: K[0], thang: 1, mm: 0, ngay: 0 }, { by: String(localStorage.getItem(WK) || '').trim() });
    ['max', 'thang', 'mm', 'ngay'].forEach((k) => { f[k] = String(f[k]); }); if (!K.includes(f.kt)) f.kt = K.find((x) => A.packOf(x).includes(f.kt)) || K[0];
    const o = H().o, so = (v, a, z) => /^\d+$/.test(v) && +v >= a && +v <= z;
    H().hop(moi ? 'Thêm mã giới thiệu' : 'Sửa mã ' + r.hien, () => `${moi ? o(f, 'hien', 'Mã', 'maxlength="20" autocomplete="off" placeholder="Ví dụ: ITTs"', 'Chữ và số. Người nhập gõ hoa hay thường đều được.') : ''}${o(f, 'ten', 'Dành cho ai', 'maxlength="60" placeholder="Ví dụ: Nhân viên ITTs"')}
      <div class="hv-hai">${o(f, 'max', 'Số người tối đa', 'type="number" min="1" max="1000" inputmode="numeric"')}${o(f, 'het', 'Ngày cuối nhập mã', 'type="date"', 'Để trống là không hạn')}</div>
      <label class="qtr-f"><span>Gói học</span><select class="qtr-in" data-hvi="kt">${K.map((x) => `<option value="${esc(x)}"${f.kt === x ? ' selected' : ''}>${esc(A.packName(x))}</option>`).join('')}</select></label>${o(f, 'thang', 'Số tháng học', 'type="number" min="0" max="12" inputmode="numeric"')}
      <div class="hv-hai">${o(f, 'mm', 'Số tháng Mentor', 'type="number" min="0" max="12" inputmode="numeric"')}${o(f, 'ngay', 'Thêm ngày Mentor lẻ', 'type="number" min="0" max="60" inputmode="numeric"', 'Không cần thì để 0')}</div>
      ${moi ? '' : '<p class="qtr-hint">Đổi gói chỉ tính cho người nhập mã từ lúc này. Người đã nhận giữ nguyên.</p>'}${H().ten(f)}`, moi ? 'Thêm mã' : 'Lưu', f,
    (v) => { const m = v.hien.toUpperCase().replace(/[^A-Z0-9]/g, ''); return moi && (m.length < 3 || m.length > 20) ? 'Mã cần từ 3 đến 20 chữ hoặc số.' : moi && (X.ds || []).some((x) => x.ma === m) ? errText('trung') : !v.ten ? 'Bạn ghi mã này dành cho ai.' : !so(v.max, 1, 1000) ? 'Số người từ 1 đến 1000.' : !moi && +v.max < r.dung ? `Đã có ${r.dung} người dùng mã. Muốn dừng nhận thêm thì bạn tắt mã.` : !so(v.thang, 0, 12) || !so(v.mm, 0, 12) ? 'Số tháng từ 0 đến 12.' : !so(v.ngay, 0, 60) ? 'Số ngày Mentor từ 0 đến 60.' : !(+v.thang + +v.mm + +v.ngay) ? 'Bạn nhập ít nhất một thứ để cấp.' : ''; })
      .then((v) => v && gui(b, v, moi, () => { U().log((moi ? 'Thêm' : 'Sửa') + ' mã giới thiệu ' + v.hien); A.toast(moi ? 'Đã thêm mã.' : 'Đã lưu.', 'ok'); })); };
  const tat = (b, r) => A.dialog({ cls: 'dlg-sm', title: r.on ? `Tắt mã ${esc(r.hien)}?` : `Bật mã ${esc(r.hien)}?`, html: `<p class="muted">${r.on ? 'Người mới không nhập mã này được nữa. Người đã nhận vẫn học tới hết hạn.' : 'Ai có mã đều nhập được, tới khi hết lượt hoặc hết hạn.'}</p>`, ok: r.on ? 'Tắt mã' : 'Bật mã', cancel: 'Thôi' })
    .then((y) => y && gui(b, Object.assign(cot(r), { on: r.on ? 0 : 1, by: String(localStorage.getItem(WK) || '').trim() }), false, () => { U().log((r.on ? 'Tắt' : 'Bật') + ' mã giới thiệu ' + r.hien); A.toast(r.on ? 'Đã tắt mã.' : 'Đã bật mã.', 'ok'); }));
  A.admPages = Object.assign(A.admPages || {}, { magt: () => A.qtrMan.maGioiThieu() });
  A.maQt = { X, mo, tai, goi, tt, dmy, link, errText };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-magt]'); if (!b) return; e.preventDefault(); const k = b.dataset.magt, r = (X.ds || []).find((x) => x.ma === b.dataset.m);
    if (k === 'tai') A.busyBtn(tai(), b); else if (k === 'them') sua(b); else if (k === 'sua' && r) sua(b, r); else if (k === 'tat' && r) tat(b, r); else if (k === 'ai' && r) { X.mo = X.mo === r.ma ? '' : r.ma; redraw(); }
    else if (k === 'link' && r) { const t = link(r); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => A.toast('Đã chép link'), () => A.toast(t, { long: true })); } });
  if (on()) redraw(); /* mở thẳng trang này: admin.js vẽ trước khi file này nạp */
})(window.App);
