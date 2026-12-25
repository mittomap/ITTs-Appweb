/* Bài học viên nộp (docs/luong/bai-nop.md): admin › Việc cần xử lý, và Cổng Mentor. Xem bài, chấm điểm, nhận xét, cho nộp lại; xem ai đã nhận tài liệu.
   Dữ liệu ở máy chủ (scripts/apps-script/bai.gs): lưu là học viên thấy ngay, không qua Xuất bản. admin.js gọi A.hwAdmin.page() để vẽ; nút dùng data-hwa.
   Người vào được: quản trị (mật khẩu máy chủ) và Mentor có mã riêng. File này còn vẽ thẻ soạn tài liệu, bài giao ở trang buổi học (A.hwAdmin.edit, studio.js gọi). */
(function (A) {
  if (!A.hw || !window.ITTS_ADMIN) return;
  const { esc } = A, H = A.hw, U = () => A.adm, PORTAL = window.ITTS_PORTAL === 'mentor';
  const X = { list: null, err: '', busy: false, at: 0, f: 'sent', q: '', cur: '', d: null, fe: '', dr: {} }; /* dr: nhận xét đang viết dở theo từng bài */
  const KEY = () => (A.mq && A.mq.AKEY) || 'itts-mq-key', key = () => localStorage.getItem(KEY()) || '';
  const on = () => U().route() === 'baitap', redraw = () => { if (on()) U().rerender(); };
  const errText = (r) => (/\s/.test(r.error || '') ? r.error : r.error === 'key' ? 'Mật khẩu hoặc mã đăng nhập chưa đúng.' : r.error === 'new' ? 'Học viên vừa nộp bản mới. Đã tải lại, bạn xem bản mới rồi chấm nhé.' : r.error === 'graded' ? 'Bài này vừa được người khác chấm. Đã tải lại điểm mới, bạn xem lại rồi lưu nếu vẫn muốn đổi.' : r.error === 'old' ? 'Máy chủ chưa có bản mới của phần bài nộp. Thử lại sau ít phút.' : 'Chưa kết nối được máy chủ, điểm chưa được lưu. Thử lại nhé.');
  const load = (force) => { if (!key() || X.busy || (!force && Date.now() - X.at < 60000)) return Promise.resolve(); X.busy = true;
    return H.send('list', { key: key() }).then((r) => { X.busy = false; X.at = Date.now(); if (r.ok) { X.list = (r.list || []).sort((a, b) => b.at - a.at); X.err = ''; } else { X.err = r.error; if (r.error === 'key') X.list = null; } if (!(X.cur && X.d)) redraw(); }); }; /* đang chấm một bài thì không vẽ lại, tránh mất chữ đang gõ */
  const FIL = [['sent', 'Chờ chấm'], ['done', 'Đã chấm'], ['again', 'Chờ nộp lại'], ['all', 'Mọi bài nộp'], ['docs', 'Đã nhận tài liệu']];
  const inF = (x, f) => (f === 'docs' ? x.k === 'd' : x.k === 't' && (f === 'all' || H.state(x)[0] === f));
  const cname = (cid) => { const c = A.findCourse && A.findCourse(cid); return c ? A.courseName(c) : cid || ''; };
  const task = (x) => { try { const S = A.findSession(x.sid); return H.tasks(S).find((t) => t.id === x.tid); } catch (e) { return null; } };
  /* Mở thẳng thẻ Bài thầy giao của buổi 1 khóa chính trong trình soạn (studio.js cuộn tới thẻ) */
  const goTask = () => '#/soan/khoa-hoc/' + (A.MAIN_COURSE || 'vstep-b1') + '/0';

  document.addEventListener('submit', (e) => { const m = e.target.dataset && e.target.dataset.hwaform; if (!m) return; e.preventDefault(); const b = e.target.querySelector('button.pri');
    if (m === 'key') { localStorage.setItem(KEY(), e.target.querySelector('input').value.trim()); X.err = ''; X.list = null; X.busy = false; A.busyBtn(load(true), b); return; }
    const x = X.list.find((y) => y.id === X.cur), D = X.d; if (!x) return; X.fe = '';
    const sc = String(D.sc).trim().replace(',', '.'); if (sc === '' ? !D.again : !(+sc >= 0 && +sc <= D.max)) { X.fe = sc === '' ? 'Nhập điểm, hoặc bật "Cho học viên sửa và nộp lại".' : 'Điểm phải từ 0 đến ' + H.num(D.max) + '.'; return redraw(); }
    if (D.again && !String(D.note || '').trim()) { X.fe = 'Viết nhận xét để học viên biết cần sửa gì.'; return redraw(); }
    if (D.by) localStorage.setItem('itts-hw-by', D.by);
    A.busyBtn(H.send('grade', { key: key(), id: x.id, at: x.at, gat: x.gat || 0, sc, max: D.max, note: D.note, again: D.again ? '1' : '', by: D.by }).then((r) => { if (r.ok) { X.list = X.list.map((y) => (y.id === r.x.id ? r.x : y)); X.cur = ''; X.d = null; delete X.dr[x.id]; if (U().log && !PORTAL) U().log('Chấm bài: ' + x.tt); A.toast('Đã lưu điểm và nhận xét', 'ok'); redraw(); scrollTo(0, 0); } else { X.fe = errText(r); if (/^(new|graded)$/.test(r.error)) { X.busy = false; return load(true).then(redraw); } redraw(); } }), b); });
  document.addEventListener('input', (e) => { const t = e.target, D = t.dataset || {}; if (D.hwaf && X.d) { X.d[D.hwaf] = t.type === 'checkbox' ? t.checked : t.value; if (X.fe) { X.fe = ''; redraw(); } /* đã sửa thì bỏ lời báo lỗi cũ */ } else if ('hwaq' in D) { X.q = t.value; redraw(); } });
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-hwa]'); if (!b) return; const k = b.dataset.hwa;
    if (k === 'soan') { sessionStorage.setItem('itts-st-hw', '1'); return; }
    if (k === 'reload') { X.err = ''; X.busy = false; A.busyBtn(load(true), b); }
    else if (k === 'f') { X.f = b.dataset.v; redraw(); }
    else if (k === 'del') { const x = X.list.find((y) => y.id === X.cur); if (!x) return; const cho = b.dataset.all ? 'het' : 'mot'; if (X.xoa !== cho) { X.xoa = cho; return redraw(); }
      A.busyBtn(H.send('del', { key: key(), id: x.id, all: b.dataset.all || '' }).then((r) => { if (r.ok) { X.list = X.list.filter((y) => !r.ids.includes(y.id)); r.ids.forEach((i) => delete X.dr[i]); X.cur = ''; X.d = null; if (U().log) U().log('Xóa theo yêu cầu: ' + r.ids.length + ' mục của ' + x.name + ' (mã ' + (x.who || '') + ')'); A.toast('Đã xóa ' + r.ids.length + ' mục khỏi máy chủ', 'ok'); redraw(); scrollTo(0, 0); } else { X.fe = errText(r); redraw(); } }), b); }
    else if (k === 'back') { X.xoa = ''; if (X.d) X.dr[X.cur] = X.d; X.cur = ''; X.d = null; X.fe = ''; redraw(); }
    else if (k === 'open') { const x = X.list.find((y) => y.id === b.dataset.id); if (!x) return; X.cur = x.id; X.fe = X.xoa = ''; X.d = X.dr[x.id] || { sc: x.gat && x.sc != null ? H.num(x.sc) : '', max: +x.max || +H.cfg().max || 10, note: x.gat ? x.note || '' : '', again: !!x.again, by: localStorage.getItem('itts-hw-by') || '' }; redraw(); scrollTo(0, 0); } });
  /* Số bài chờ chấm cạnh tên mục trong menu */
  const waiting = () => (X.list ? X.list.filter((x) => inF(x, 'sent')).length : 0);

  /* ---------- Soạn: thẻ Tài liệu thầy gửi, Bài thầy giao ở trang buổi học (studio.js truyền bộ ô nhập của nó) ---------- */
  const rid = () => Math.random().toString(36).slice(2, 9);
  const edit = (sp, T) => { const one = (f, title, cols, add, blank, note) => { const p = sp.concat(f), L = T.gv(p), v = esc(JSON.stringify(Object.assign({ id: f[0] + rid() }, blank)));
      return T.card(title, `<p class="st-hint wide">${note}</p>` + (Array.isArray(L) ? L : []).map((r, i) => `<div class="st-hw wide">${String((r || {}).name || '').trim() ? '' : '<p class="st-hint wide"><b>Chưa có tên, học viên chưa thấy mục này.</b></p>'}${cols(p.concat(i))}<button type="button" class="st-btn ghost sm danger" data-sa="rm" data-sp="${T.PA(p)}" data-i="${i}">${T.I.trash} Xóa</button></div>`).join('') + (Array.isArray(L) ? `<div class="st-row-add wide"><button type="button" class="st-btn ghost sm" data-sa="addrow" data-sp="${T.PA(p)}" data-blank="${v}">${T.I.plus} ${add}</button></div>` : `<div class="st-row-add wide"><button type="button" class="st-btn ghost sm" data-sa="set" data-sp="${T.PA(p)}" data-val="[${v}]">${T.I.plus} ${add}</button></div>`)); };
    return one('docs', 'Tài liệu gửi học viên', (p) => T.text(p.concat('name'), 'Tên tài liệu') + T.text(p.concat('url'), 'Link tài liệu (Google Drive, PDF...)', { ph: 'https://', hint: 'Đặt quyền xem cho mọi người có link.' }) + T.text(p.concat('note'), 'Ghi chú', { opt: true, wide: true }), 'Thêm tài liệu', { name: '', url: '', note: '' }, 'Hiện ở trang cuối bài học. Học viên mở tài liệu là được ghi Đã nhận.')
      + one('tasks', 'Bài thầy giao', (p) => T.text(p.concat('name'), 'Tên bài') + T.text(p.concat('url'), 'Link đề bài', { opt: true, ph: 'https://' }) + T.text(p.concat('text'), 'Yêu cầu', { area: true, wide: true, rows: 3 }), 'Thêm bài thầy giao', { name: '', text: '', url: '' }, 'Học viên viết bài, dán link hoặc chụp ảnh rồi nộp ở trang cuối bài học. Bài nộp nằm ở mục Bài học viên nộp để chấm.'); };
  /* Phần vẽ ở next/man/quan-tri đọc dữ liệu qua đây */
  A.baiQt = { FIL, H, PORTAL, U, X, cname, errText, goTask, inF, key, load, task };
  A.hwAdmin = { page: A.qtrMan.baiNop, waiting, edit };
  if (U() && on()) redraw();
  /* Có mật khẩu sẵn thì tải một lần để hiện số bài chờ chấm ở menu */
  if (key()) setTimeout(() => load().then(() => { if (U() && waiting() && !on() && /^(dash|mhome)$/.test(U().route())) U().rerender(); }), 3000);
})(window.App);
