/* Luồng soạn bài: admin › Kho bài tập, và phần bài học, đề của trang Xuất bản. Chỉ có ở bản Next.js, nơi bài nằm trong PostgreSQL (window.ITTS_KHO: next/khach/kho.ts; máy chủ: next/lib/may-chu/kho.ts).
   Bài soạn ở #/soan như thường lệ; mỗi mục sửa tự gửi lên máy chủ thành nháp chung của đội. Phần vẽ: next/man/quan-tri/kho.tsx, nút dùng data-kh.
   Nạp trước admin.js để trang Kho, Xuất bản có dữ liệu ngay lần vẽ đầu; vì vậy A.adm, A.qtr chỉ đọc lúc cần. */
(function (A) {
  const K = window.ITTS_KHO; if (!window.ITTS_ADMIN || !K) return;
  const { esc } = A, Q = () => A.qtr, ten = () => String(localStorage.getItem('itts-adm-ten') || '').trim(), XM = 'itts-kho-bao';
  const X = { d: null, su: null, err: '', busy: false, q: '', kq: null, tim: false, bo: new Set(), them: new Set() };
  const on = (r) => A.adm && [].concat(r).includes(A.adm.route()), ve = () => { if (on(['kho', 'publish']) && !(document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName) && document.activeElement.type !== 'checkbox')) A.adm.rerender(); };
  const loi = (e) => ({ nhap: 'Mục này đang có nháp chưa xuất bản.', hong: 'Có bài chưa đủ nội dung nên máy chủ không nhận.', data: 'Nội dung vừa sửa không đúng cấu trúc nên máy chủ không nhận.', trung: 'Có người khác vừa sửa cùng mục.', mo: 'Khóa của bài này chưa xuất bản, bạn chọn cả khóa rồi xuất bản lại.', ky_thi: 'Đề chưa chọn kỳ thi. Bạn mở đề, chọn ô Kỳ thi rồi xuất bản lại:' }[e] || Q().xbLoi(e));
  const tai = () => { X.busy = true; X.err = ''; return Promise.all([K.goi('kho', {}), K.goi('su', {})]).then(([a, b]) => { X.busy = false; X.err = a.ok ? '' : a.error || 'net'; X.d = a.ok ? a : null; X.su = b.ok ? b.list : []; ve(); }); };

  /* Nháp trong kho được tích sẵn khi do chính người này sửa (hoặc chưa ghi tên); nháp của người khác thì tự tích */
  const cuaToi = (x) => !x.by || x.by === ten(), tich = (x) => (cuaToi(x) ? !X.bo.has(x.u) : X.them.has(x.u)), chon = () => K.nhap().filter(tich).map((x) => x.u);
  const ngoai = () => Q().draftKeys().filter((k) => !K.laKho(k)); /* giá, chữ, tour...: vẫn là nháp trên máy này */
  const doiTen = (u) => K.ten(u);

  A.khoQt = { X, K, ten, tai, loi, tich, chon, ngoai, cuaToi, luc: (t) => Q().xbLuc(t) };
  A.admPages = Object.assign(A.admPages || {}, { kho: A.qtrMan.kho });

  A.khoXuat = async (b) => {
    if (!(await K.doXong())) { A.toast(K.loi ? loi(K.loi) : 'Chưa gửi được nháp lên máy chủ. Bạn thử lại nhé.', { type: 'warn', long: true }); return; }
    const us = chon(), dr = ngoai(); if (!us.length && !dr.length) { A.toast('Bạn chưa chọn mục nào để xuất bản.', { type: 'warn' }); return; }
    const L = us.filter((u) => !u.startsWith('tt:') || us.length === 1).map(doiTen).concat(dr.map(Q().drName)), xoa = K.nhap().filter((x) => x.xoa && us.includes(x.u)).length;
    const thay = Object.fromEntries(K.nhap().map((x) => [x.u, x.v])); /* đúng bản đang hiện trên trang */
    const ok = await A.dialog({ title: 'Xuất bản cho học viên?', html: `<ul class="qtr-ol">${L.slice(0, 6).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${L.length > 6 ? `<p class="muted">và ${L.length - 6} mục nữa</p>` : ''}${xoa ? `<p><b>${xoa} mục sẽ bị xóa khỏi app.</b></p>` : ''}<p class="muted">Cần quay lại thì chọn bản cũ ở danh sách các lần xuất bản.</p>`, ok: 'Xuất bản', cancel: 'Hủy', cls: 'dlg-sm' }); if (!ok) return;
    const m = Q().merged(); Object.keys(m).forEach((k) => { if (K.laKho(k)) delete m[k]; }); if (m._mv) Object.keys(m._mv).forEach((k) => { if (K.laKho(k)) delete m._mv[k]; });
    const viec = K.goi('xuat', { data: JSON.stringify(m), goc: String(window.ITTS_CONTENT_ID || 0), muc: JSON.stringify(us.map((u) => ({ u, v: thay[u] }))), by: ten(), note: L.join(', ').slice(0, 200) }); A.busyBtn(viec, b); const r = await viec;
    if (r.error === 'cu') { A.dialog({ title: 'Nháp vừa đổi', html: `<p class="muted">${esc(r.muc.map(doiTen).join(', '))} vừa được ${esc(r.by || 'người khác')} sửa tiếp. Bạn tải lại trang để xem bản mới rồi xuất bản.</p>`, ok: 'Tải lại trang', cancel: 'Để sau', cls: 'dlg-sm' }).then((y) => { if (y) location.reload(); }); return; }
    if (!r.ok) { A.toast(/hong|mo|ky_thi/.test(r.error) && r.muc ? loi(r.error) + ' ' + r.muc.map(doiTen).join(', ') : loi(r.error), { type: 'warn', long: true }); return; }
    let d = {}; try { d = JSON.parse(localStorage.getItem('itts-admin-draft') || '{}') || {}; } catch (e) { d = {}; } Object.keys(d).forEach((k) => { if (k !== '_mv' && !K.laKho(k)) { delete d[k]; if (d._mv) delete d._mv[k]; } }); localStorage.setItem('itts-admin-draft', JSON.stringify(d)); localStorage.removeItem('itts-admin-pub');
    A.adm.log('Xuất bản cho học viên: ' + L.join(', ').slice(0, 300)); await Q().rpXong(); A.baoWeb(); bao('Đã xuất bản. Khoảng một phút nữa học viên mở app là thấy. Giá, thời hạn trên web và chính sách tự đổi theo sau đó.');
  };
  /* Dùng lại một bản xuất bản cũ: bài học, đề chỉ lùi khi người bấm chọn, kèm danh sách mục sẽ lùi */
  A.khoLai = async (x, b) => {
    const xem = K.goi('lai', { id: String(x.id), xem: '1' }); A.busyBtn(xem, b); const v = await xem; if (!v.ok) { A.toast(loi(v.error), { type: 'warn' }); return; }
    let bai = v.giong && v.muc.length > 0; const nghe = (e) => { if (e.target.id === 'kho-lai-bai') bai = e.target.checked; }; document.addEventListener('change', nghe);
    const ok = await A.dialog({ title: 'Dùng lại bản ' + Q().xbLuc(x.at) + '?', html: `<p class="muted">Giá, chữ trên app và cài đặt trở về lúc đó. Bản đang dùng vẫn nằm trong danh sách.</p>${v.muc.length ? `<label class="flex-row items-center gap-2 [&_input]:w-4.5 [&_input]:h-4.5"><input type="checkbox" id="kho-lai-bai"${bai ? ' checked' : ''}> Đưa cả ${v.muc.length} bài học, đề đã đổi sau đó về bản cũ</label><ul class="qtr-ol">${v.muc.slice(0, 6).map((u) => `<li>${esc(doiTen(u))}</li>`).join('')}</ul>${v.muc.length > 6 ? `<p class="muted">và ${v.muc.length - 6} mục nữa</p>` : ''}` : ''}`, ok: 'Dùng lại', cancel: 'Hủy', cls: 'dlg-sm' }); document.removeEventListener('change', nghe); if (!ok) return;
    const viec = K.goi('lai', { id: String(x.id), by: ten(), bai: bai ? '1' : '' }); A.busyBtn(viec, b); const r = await viec; if (!r.ok) { A.toast(loi(r.error), { type: 'warn' }); return; }
    localStorage.removeItem('itts-admin-pub'); A.adm.log('Dùng lại bản xuất bản cũ'); A.baoWeb(); bao('Đã dùng lại bản cũ.');
  };
  /* Bỏ nháp của mình: cả phần trong kho lẫn phần trên máy này; nháp người khác giữ nguyên */
  A.khoBo = () => { const us = K.nhap().filter(cuaToi).map((x) => x.u), kia = K.nhap().length - us.length;
    A.dialog({ title: 'Bỏ toàn bộ nháp của bạn?', html: `<p class="muted">Mọi thay đổi chưa xuất bản của bạn sẽ mất, không hoàn tác được.${kia ? ` ${kia} mục nháp của người khác vẫn còn.` : ''}</p>`, ok: 'Bỏ nháp', cancel: 'Hủy', cls: 'dlg-sm' }).then(async (ok) => { if (!ok) return; if (us.length && !(await K.boNhap(us))) { A.toast(loi(K.loi), { type: 'warn' }); return; } let d = {}; try { d = JSON.parse(localStorage.getItem('itts-admin-draft') || '{}') || {}; } catch (e) { d = {}; } Object.keys(d).forEach((k) => { if (k !== '_mv' && !K.laKho(k)) delete d[k]; }); localStorage.setItem('itts-admin-draft', JSON.stringify(d)); A.adm.log('Bỏ toàn bộ nháp của mình'); bao('Đã bỏ nháp.'); }); };
  /* Tải lại trang để mở bản mới nhất trong database, rồi báo kết quả */
  const bao = (t) => { try { sessionStorage.setItem(XM, t); } catch (e) { /* bỏ qua */ } location.reload(); };
  try { const t = sessionStorage.getItem(XM); if (t) { sessionStorage.removeItem(XM); setTimeout(() => A.toast(t, { type: 'ok', long: true }), 300); } } catch (e) { /* bỏ qua */ }

  document.addEventListener('submit', (e) => { const f = e.target.closest && e.target.closest('[data-khf]'); if (!f) return; e.preventDefault(); const q = f.querySelector('input').value.trim(); if (q.length < 2) { A.toast('Bạn gõ ít nhất 2 chữ.', { type: 'warn' }); return; }
    X.q = q; X.tim = true; A.busyBtn(K.goi('tim', { q }).then((r) => { X.tim = false; X.kq = r.ok ? r : null; if (!r.ok) A.toast(loi(r.error), { type: 'warn' }); if (document.activeElement) document.activeElement.blur(); ve(); }), f.querySelector('button')); });
  document.addEventListener('change', (e) => { const t = e.target; if (!t.dataset || !t.dataset.khu) return; const x = K.nhap().find((y) => y.u === t.dataset.khu); if (!x) return; const S = cuaToi(x) ? X.bo : X.them; if (cuaToi(x) ? !t.checked : t.checked) S.add(x.u); else S.delete(x.u); A.adm.rerender(); });
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-kh]'); if (!b) return; const a = b.dataset.kh, u = b.dataset.u;
    if (a === 'tai') { A.busyBtn(tai(), b); return; }
    if (a === 'gui') { A.busyBtn(K.doXong(), b); return; }
    if (a === 'xoatim') { X.kq = null; X.q = ''; A.adm.rerender(); return; }
    if (a === 'bo') { A.dialog({ title: 'Bỏ nháp này?', html: `<p class="muted">${esc(doiTen(u))} trở về bản học viên đang thấy.</p>`, ok: 'Bỏ nháp', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (ok) A.busyBtn(K.doXong().then(() => K.boNhap([u])).then((r) => { if (r) bao('Đã bỏ nháp.'); else A.toast(loi(K.loi), { type: 'warn' }); }), b); }); return; }
    if (a === 'lay') { A.dialog({ title: 'Lấy lại bản trước lần sửa này?', html: `<p class="muted">${esc(doiTen(u))} trở lại như trước lúc ${esc(b.dataset.at)}. Bản này vào nháp để bạn xem lại rồi mới xuất bản.</p>`, ok: 'Lấy lại', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (ok) A.busyBtn(K.goi('su_lay', { id: b.dataset.id, by: ten() }).then((r) => { if (r.ok) bao('Đã đưa bản cũ vào nháp.'); else A.toast(loi(r.error), { type: 'warn', long: true }); }), b); }); return; }
    if (a === 'kia') { K.giu(u, false); return; }
  });

  /* Hai người cùng sửa một mục: hỏi, không tự đè. Đóng hộp thì nháp vẫn ở máy này, lần lưu sau hỏi lại */
  let dangHoi = false; const hoi = () => { const x = K.dung[0]; if (!x || dangHoi || !A.dialog) return; dangHoi = true;
    A.dialog({ title: 'Hai người cùng sửa một mục', html: `<p>${esc(doiTen(x.u))}: ${x.xb ? 'có người vừa xuất bản bản mới' : `<b>${esc(x.by || 'người khác')}</b> vừa lưu lúc ${esc(Q().xbLuc(x.at))}`}. Bản của bạn còn trên máy này, chưa gửi lên.</p><p><button type="button" class="qtr-btn ghost" data-kh="kia" data-u="${esc(x.u)}">Bỏ bản của tôi, lấy bản kia</button></p>`, ok: 'Giữ bản của tôi', cancel: 'Để sau', cls: 'dlg-sm' }).then((ok) => { dangHoi = false; if (ok) K.giu(x.u, true); else K.dung.shift(); }); };
  K.nghe.push(() => { hoi(); ve(); });
  addEventListener('beforeunload', (e) => { if (K.st === 'gui') { e.preventDefault(); e.returnValue = ''; } });
})(window.App);
