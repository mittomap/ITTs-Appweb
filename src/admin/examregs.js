/* Luồng đăng ký thi: admin › Việc cần xử lý › Đăng ký thi (docs/luong/dang-ky-thi.md). Học viên gửi thông tin và tuần muốn thi (src/js/views/examreg.js),
   nhân viên tìm lịch, liên hệ, rồi ghi lịch đã chốt ở đây; app của học viên tự thấy. Dữ liệu ở máy chủ (scripts/apps-script/thi.gs, mentor_thi_...),
   mở bằng mật khẩu máy chủ như Đơn chuyển khoản. Đăng ký của tài khoản mẫu (demo) và bản chỉ nằm trên trình duyệt này (dùng thử) có nhãn Mẫu.
   admin.js gọi A.admPages.examregs(id) để vẽ; nút dùng data-era. */
(function (A) {
  if (!window.ITTS_ADMIN) return;
  const { esc } = A, U = () => A.adm;
  const X = { list: null, err: '', busy: false, at: 0, f: 'open', q: '', id: '', no: '', ed: null, saving: false };
  const KEY = () => (A.mq && A.mq.AKEY) || 'itts-mq-key', key = () => localStorage.getItem(KEY()) || '', WK = 'itts-adm-ten', me = () => String(localStorage.getItem(WK) || '').trim();
  const api = () => (A.afi && A.afi.api ? A.afi.api() : '');
  const ST = () => A.REG_STATUS, st = (id) => ST().find((s) => s.id === id) || ST()[0], name = (s) => s.adm || s.name;
  const OPEN = ['received', 'finding', 'agree', 'fix'], WAIT = ['received', 'finding'];
  const on = () => U() && String(U().route()).split('/')[0] === 'examregs';
  const redraw = () => { if (on() && !X.ed) U().rerender(); };
  const send = (act, p) => { const u = api(); if (!u) return Promise.resolve({ ok: false, error: 'noapi' });
    return fetch(u, { method: 'POST', body: new URLSearchParams(Object.assign({ action: 'mentor_thi_' + act, key: key() }, p)) }).then((r) => r.json()).catch(() => ({ ok: false, error: 'net' })); };
  const load = (force) => { if (!key() || !api() || X.busy || (!force && Date.now() - X.at < 20000)) return Promise.resolve();
    X.busy = true; return send('list').then((r) => { X.busy = false; X.at = Date.now(); const was = JSON.stringify(X.list) + X.err; if (r.ok) { X.list = r.list; X.err = ''; } else X.err = r.error || 'net';
      if (JSON.stringify(X.list) + X.err === was) return; redraw(); if (U() && U().navRedraw) U().navRedraw(); if (U() && U().route() === 'dash' && !/^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName)) U().rerender(); }); };
  const errText = (e) => ({ key: 'Mật khẩu máy chủ chưa đúng.', noapi: 'Chưa có địa chỉ máy chủ (mục Hỏi Mentor › Máy chủ).', action: 'Máy chủ chưa có phần đăng ký thi. Thử lại sau ít phút.', id: 'Học viên đã xóa đăng ký này.', date: 'Đã đăng ký thi thì cần có nơi thi và ngày thi.', data: 'Máy chủ không nhận thông tin này. Bấm Tải lại rồi thử lại.' }[e] || 'Chưa kết nối được máy chủ. Kiểm tra mạng rồi thử lại.');
  const local = () => A.examRegs.all().filter((r) => !r.srv).map((r) => Object.assign(r, { local: 1 }));
  /* Việc gấp lên đầu, rồi tới người gửi trước */
  const list = () => (X.list || []).concat(local()).sort((a, b) => (A.regSoon(b) && WAIT.includes(b.status) ? 1 : 0) - (A.regSoon(a) && WAIT.includes(a.status) ? 1 : 0) || (OPEN.includes(b.status) ? 1 : 0) - (OPEN.includes(a.status) ? 1 : 0) || (OPEN.includes(a.status) ? a.at - b.at : b.upd - a.upd));
  const nrm = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
  const hit = (r, q) => { const k = nrm(q).trim(), i = r.info || {}; return !k || [i.fullName, i.phone, i.email, r.exam, r.city, r.place].some((x) => nrm(x).includes(k)); };
  const inF = (r, f) => f === 'all' || (f === 'open' ? OPEN.includes(r.status) : r.status === f);
  const days = (d) => Math.round((new Date(d + 'T00:00:00') - new Date(A.today() + 'T00:00:00')) / 864e5);


  const FLD = ['status', 'msg', 'place', 'date', 'time', 'fee', 'sbd', 'score'];
  const val = (r) => Object.assign({}, r, X.ed && X.ed.id === r.id ? X.ed.v : {});
  /* Phần vẽ ở next/man/quan-tri đọc dữ liệu qua đây */
  A.thiQt = { ST, U, WAIT, X, days, errText, hit, inF, key, list, load, me, name, st, val };
  A.admPages = Object.assign(A.admPages || {}, { examregs: A.qtrMan.dangKyThi });
  /* Số chờ xử lý ở menu, Tổng quan; danh sách cho ô tìm trên cùng (admin.js) */
  A.erAdmin = { waiting: () => (X.list || []).concat(local()).filter((r) => r.status === 'received' || (r.status === 'finding' && A.regSoon(r)) || (r.status === 'agree' && r.ok)).length, list, load, reset: () => { X.err = ''; X.list = null; X.at = 0; load(true); } };

  const cur = () => list().find((r) => r.id === X.id);
  const put = (o) => { const i = (X.list || []).findIndex((r) => r.id === o.id); if (i >= 0) X.list[i] = o; };
  const idNo = (r) => (X.no ? Promise.resolve(X.no) : r.local ? Promise.resolve(r.info.idNo) : !me() ? (A.toast('Bạn điền ô Tên bạn trước. App ghi lại ai đã xem số giấy tờ.', { type: 'warn' }), Promise.resolve(null)) : send('idno', { id: r.id, by: me() }).then((z) => { if (z.ok) { r.xem = z.xem; return z.idNo; } A.toast(errText(z.error), { type: 'warn' }); return null; }));
  const save = (b) => { const r = cur(); if (!r) return; const v = {}; FLD.forEach((k) => { v[k] = String(val(r)[k] || '').trim(); });
    const bad = !me() ? 'Bạn ghi tên mình để biết ai đang lo đăng ký này.' : ['agree', 'registered'].includes(v.status) && (!v.place || !v.date) ? 'Bạn điền nơi thi và ngày thi trước nhé.' : v.status === 'fix' && !v.msg ? 'Bạn ghi lời nhắn để học viên biết cần bổ sung gì.' : v.status === 'scored' && !v.score ? 'Bạn điền điểm thi nhé.' : '';
    if (bad) { A.toast(bad, { type: 'warn' }); return; }
    const ok = () => { X.ed = null; U().log('Đăng ký thi của ' + ((r.info || {}).fullName || r.id) + ': ' + name(st(v.status))); A.toast(r.local ? 'Đã lưu trên máy này' : 'Đã lưu, học viên mở app là thấy', 'ok'); U().rerender(); U().navRedraw(); };
    if (r.local) { const o = Object.assign({}, r, v, { by: me(), upd: Date.now() }); delete o.local; if (r.status !== 'agree' || r.date !== v.date || r.place !== v.place) delete o.ok; o.hist = (r.hist || []).concat({ s: v.status, at: Date.now(), note: v.status === r.status ? 'Trung tâm cập nhật' : '' }); if (A.examRegs.put(o)) ok(); return; }
    A.busyBtn(send('set', { id: r.id, upd: r.upd, by: me(), o: JSON.stringify(v) }).then((z) => { if (z.ok) { put(z.o); ok(); return; }
      if (z.error === 'new') { put(z.o); X.no = ''; A.dialog({ cls: 'dlg-sm', title: 'Đăng ký này vừa thay đổi', html: '<p class="muted">Học viên hoặc người khác vừa sửa. App đã tải bản mới, phần bạn đang gõ vẫn còn. Bạn xem lại rồi bấm Lưu.</p>', ok: 'Xem lại' }); U().rerender(); return; }
      A.toast(errText(z.error), { type: 'warn' }); }), b); };
  const ztext = (r) => { const i = r.info || {}, at = [r.place, A.regDmy(r.date), r.time].filter(Boolean).join(', ');
    return `Chào ${i.fullName || 'bạn'}, The Tutors nhắn bạn về đăng ký thi ${r.exam}. ` + (r.status === 'agree' && at ? `Trung tâm tìm được lịch: ${at}${r.fee ? `, lệ phí ${r.fee}` : ''}. Bạn thi được lịch này không?` : r.status === 'registered' && at ? `Trung tâm đã đăng ký xong: ${at}. Hôm thi bạn mang giấy tờ bản gốc và tới sớm 30 phút nhé.` : r.status === 'fix' ? (r.msg || 'Trung tâm cần bạn bổ sung thông tin.') : `Trung tâm đã nhận thông tin, bạn muốn thi ${A.lowF(A.regWant(r, true))}${r.city ? ' ở ' + r.city : ''}. Bạn tiện nói chuyện lúc nào để trung tâm tư vấn lịch thi?`); };
  const zalo = (r) => { let t = ztext(r); const f = (e) => { if (e.target.id === 'era-zt') t = e.target.value; }; document.addEventListener('input', f);
    A.dialog({ cls: 'dlg-sm', title: 'Nhắn Zalo cho học viên', html: `<label class="qtr-f"><span>Tin nhắn (sửa được)</span><textarea id="era-zt" class="qtr-in" rows="7">${esc(t)}</textarea></label><p class="muted">App chép sẵn tin rồi mở Zalo của số này. Bạn dán vào khung chat và bấm gửi.</p>`, ok: 'Chép và mở Zalo', cancel: 'Thôi' }).then((y) => { document.removeEventListener('input', f); if (!y) return;
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => A.toast('Đã chép tin nhắn', 'ok'), () => A.toast('Máy chưa cho chép. Bạn mở lại hộp này và chép tay.', { type: 'warn' }));
      window.open('https://zalo.me/' + r.info.phone, '_blank', 'noopener'); }); };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-era]'); if (!b) return; const k = b.dataset.era, r = cur();
    if (k === 'reload') { X.err = ''; A.busyBtn(load(true).then(() => U().rerender()), b); }
    else if (k === 'f') { X.f = b.dataset.v; U().rerender(); }
    else if (!r) return;
    else if (k === 'save') save(b);
    else if (k === 'zalo') zalo(r);
    else if (k === 'no') { if (X.no) { X.no = ''; U().rerender(); } else A.busyBtn(idNo(r).then((n) => { if (n) { X.no = n; U().rerender(); } }), b); }
    else if (k === 'copy') A.busyBtn(idNo(r).then((n) => { if (n == null) return; const i = Object.assign({}, r.info, { idNo: n }); const t = ['fullName', 'dob', 'gender', 'birthPlace', 'ethnic', 'nationality', 'idType', 'idNo', 'idIssue', 'idPlace', 'idExpiry', 'phone', 'email', 'address', 'org', 'studentId', 'purpose', 'specialNote'].filter((x) => i[x]).map((x) => `${A.regLabel(x).replace(/ \(.*\)$/, '')}: ${/^(dob|idIssue|idExpiry)$/.test(x) ? A.regDmy(i[x]) : i[x]}`).join('\n');
      return (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => A.toast('Đã chép thông tin của ' + i.fullName, 'ok'), () => A.toast('Máy chưa cho chép. Bạn bấm Hiện rồi chép tay.', { type: 'warn' })); }), b);
    else if (k === 'rm') A.dialog({ cls: 'dlg-sm', title: 'Xóa đăng ký thi này?', html: `<p class="muted">Mọi thông tin của ${esc(r.info.fullName)} trong đăng ký này bị xóa hẳn, học viên cũng không còn thấy. Học viên chỉ đổi ý thì chọn trạng thái Đã hủy.</p>`, ok: 'Xóa hẳn', cancel: 'Giữ lại' }).then((y) => { if (!y) return;
      const go = () => { X.ed = null; U().log('Xóa đăng ký thi của ' + r.info.fullName); A.loc.hash = U().secHref('examregs'); };
      if (r.local) { A.examRegs.saveAll(A.examRegs.all().filter((x) => x.id !== r.id)); go(); return; }
      A.busyBtn(send('rm', { id: r.id }).then((z) => { if (z.ok || z.error === 'id') { X.list = X.list.filter((x) => x.id !== r.id); go(); } else A.toast(errText(z.error), { type: 'warn' }); }), b); });
  });
  document.addEventListener('input', (e) => { const D = (e.target || {}).dataset || {};
    if (D.erf && on()) { if (!X.ed || X.ed.id !== X.id) X.ed = { id: X.id, v: {} }; X.ed.v[D.erf] = e.target.value; if (D.erf === 'status') { if (X.ed.v.msg == null) X.ed.v.msg = ''; /* lời nhắn cũ nói về trạng thái cũ */ U().rerender(); } }
    if ('erwho' in D) { try { localStorage.setItem(WK, e.target.value.trim()); } catch (x) { /* đầy */ } }
    if ('eraq' in D) { X.q = e.target.value; const p = e.target.selectionStart; U().rerender(); const i = document.getElementById('era-q'); if (i) { i.focus(); i.setSelectionRange(p, p); } } });
  document.addEventListener('submit', (e) => { if (!(e.target.dataset && e.target.dataset.eraform)) return; e.preventDefault(); localStorage.setItem(KEY(), e.target.querySelector('input').value.trim()); if (document.activeElement) document.activeElement.blur(); X.err = ''; X.list = null; load(true).then(() => { if (!X.err && U().keyIn) U().keyIn(true); }); U().rerender(); });
  if (!window.ITTS_PORTAL) { setTimeout(() => load(), 1600); setInterval(() => { if (!document.hidden) load(); }, 60000); }
  if (on()) U().rerender(); /* mở thẳng địa chỉ này: admin.js vẽ trước khi file này tải xong */
})(window.App);
