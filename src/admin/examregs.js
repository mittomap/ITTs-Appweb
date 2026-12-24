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
  const tag = (id) => `<span class="tag er-t-${st(id).tone}">${esc(name(st(id)))}</span>`;
  const okTag = (r) => (r.status === 'agree' && r.ok ? ' <span class="tag er-t-grn">Học viên đã đồng ý</span>' : '');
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
  const keyCard = () => `<section class="qtr-card" style="max-width:560px"><h2>Nhập mật khẩu máy chủ để xem đăng ký thi</h2><p class="qtr-mute">${U().keyHint}</p>
      <form data-eraform="key" class="qtr-ra"><label class="vh" for="era-key">Mật khẩu máy chủ</label>${U().pwBox('<input id="era-key" class="qtr-in" type="password" autocomplete="off" placeholder="Mật khẩu máy chủ">', 'max-width:280px')}<button class="qtr-btn pri">Mở</button></form>${X.err === 'key' ? `<p class="mq-err" role="alert">${errText('key')}</p>` : ''}</section>`;

  const page = (id) => {
    if (id) return one(id); X.ed = null; X.id = X.no = '';
    const H = U().secHref, need = !key() || X.err === 'key', L = list();
    if (!need && !X.list && !X.err) load(true); else if (!need) load();
    const head = `<div class="qtr-ph"><div><h1>Đăng ký thi</h1><p class="qtr-mute">Học viên gửi thông tin và tuần muốn thi. Bạn tìm lịch, gọi hoặc nhắn Zalo cho học viên, chốt xong thì ghi nơi thi, ngày thi vào đây để học viên thấy trong app.</p></div><div class="qtr-ra" data-tour-at="er-links">${need ? '' : '<button type="button" class="qtr-btn ghost" data-era="reload">Tải lại</button>'}<a class="qtr-btn ghost" href="${H('EXAM_CENTERS')}">Đơn vị tổ chức thi</a></div></div>`;
    const chips = [['open', 'Đang xử lý']].concat(ST().map((s) => [s.id, name(s)]), [['all', 'Tất cả']]);
    const M = L.filter((r) => inF(r, X.f) && hit(r, X.q)), P = A.pager('examregs', M, { admin: true, key: X.f + X.q });
    const row = (r) => { const i = r.info || {}, d = r.date ? days(r.date) : null, fixed = r.date && ['agree', 'registered', 'scored'].includes(r.status);
      return `<tr><td data-l="Gửi lúc" class="qtr-nowrap">${esc(U().dtx(r.at))}</td><td data-l="Học viên"><b>${esc(i.fullName || '')}</b>${r.local || r.demo ? ' <span class="tag t-gray">Mẫu</span>' : ''}<br><small class="qtr-mute">${esc(i.phone || '')}</small></td>
        <td data-l="Kỳ thi">${esc(r.exam)}${r.level ? ' ' + esc(r.level) : ''}${r.test ? `<br><small class="qtr-mute">${esc(r.test)}</small>` : ''}</td>
        <td data-l="${fixed ? 'Đã chốt' : 'Muốn thi'}">${fixed ? `<b>${esc(A.regDmy(r.date))}</b>${d >= 0 ? ` <span class="qtr-mute">còn ${d} ngày</span>` : ''}<br><small class="qtr-mute">${esc(r.place)}</small>` : `${esc(A.regWant(r, true))} ${A.regSoon(r) && WAIT.includes(r.status) ? '<span class="tag er-t-red">Gấp</span>' : ''}<br><small class="qtr-mute">${esc(r.city || '')}${r.need ? ' · cần chứng chỉ trước ' + esc(A.regDmy(r.need)) : ''}</small>`}</td>
        <td data-l="Trạng thái">${tag(r.status)}${okTag(r)}${r.by ? `<br><small class="qtr-mute">${esc(r.by)}</small>` : ''}</td><td class="act"><a class="qtr-btn ghost sm" href="${esc(H('examregs', r.id))}">Mở</a></td></tr>`; };
    const wait = !need && !X.list && !X.err;
    return head + (need ? (L.length ? keyCard() : keyCard().replace('<section ', '<section data-tour-at="er-filter" ')) : X.err ? `<section class="qtr-card"><p class="mq-err" role="alert">${esc(errText(X.err))}</p></section>` : '') + (need && !L.length ? '' : `<div class="qtr-chips" data-tour-at="er-filter" role="group" aria-label="Lọc theo trạng thái">${chips.map(([f, t]) => `<button type="button" class="qtr-chip" data-era="f" data-v="${f}" aria-pressed="${X.f === f}">${esc(t)} <small>${L.filter((r) => inF(r, f)).length}</small></button>`).join('')}
      <label class="vh" for="era-q">Tìm đăng ký</label><input id="era-q" class="qtr-in" data-eraq placeholder="Tìm tên, số điện thoại" value="${esc(X.q)}" style="max-width:240px"></div>
      ${wait ? `<section class="qtr-card">${U().busy('Đang tải đăng ký thi…')}</section>` : M.length ? `<section class="qtr-card flush" data-pgl="examregs"><table class="qtr-tbl xep"><thead><tr><th>Gửi lúc</th><th>Học viên</th><th>Kỳ thi</th><th>Lịch thi</th><th>Trạng thái</th><th class="act"><span class="vh">Thao tác</span></th></tr></thead><tbody>${P.rows.map(row).join('')}</tbody></table>${P.html}</section>`
        : `<section class="qtr-card"><p class="qtr-mute">${X.q ? 'Không tìm thấy ai. Bạn thử số điện thoại, hoặc bấm Tất cả.' : need ? 'Bạn nhập mật khẩu ở trên thì thấy đăng ký học viên gửi.' : L.length ? 'Không có đăng ký nào ở mục này.' : 'Chưa có đăng ký nào. Học viên gửi ở trang Đăng ký thi trong app thì hiện ở đây.'}</p></section>`}`);
  };

  const FLD = ['status', 'msg', 'place', 'date', 'time', 'fee', 'sbd', 'score'];
  const val = (r) => Object.assign({}, r, X.ed && X.ed.id === r.id ? X.ed.v : {});
  const one = (id) => {
    if (X.id !== id) { X.id = id; X.no = ''; X.ed = null; }
    const H = U().secHref, back = `<p><a href="${H('examregs')}">‹ Đăng ký thi</a></p>`, r = list().find((x) => x.id === id);
    if (!r) { const need = !key() || X.err === 'key'; if (!need && !X.list && !X.err) { load(true); return `<div class="qtr-ph"><div>${back}<h1>Đăng ký thi</h1></div></div><section class="qtr-card">${U().busy('Đang tải đăng ký thi…')}</section>`; }
      return `<div class="qtr-ph"><div>${back}<h1>${need ? 'Đăng ký thi' : 'Không tìm thấy đăng ký này'}</h1>${need ? '' : `<p class="qtr-mute">${esc(X.err ? errText(X.err) : 'Có thể học viên đã xóa.')}</p>`}</div></div>${need ? keyCard() : ''}`; }
    const v = val(r), i = r.info || {}, inp = (k, t, ph, type) => `<label class="qtr-f"><span>${t}</span><input class="qtr-in" data-erf="${k}" type="${type || 'text'}" value="${esc(v[k] || '')}" placeholder="${esc(ph || '')}"></label>`;
    const kv = (k, x) => `<div><span>${esc(k)}</span><b>${x}</b></div>`;
    return `<div class="qtr-ph"><div>${back}<h1>${esc(i.fullName || '')} ${tag(r.status)}${okTag(r)}${A.regSoon(r) && WAIT.includes(r.status) ? ' <span class="tag er-t-red">Gấp</span>' : ''}</h1><p class="qtr-mute">${esc([r.exam, r.level, r.test].filter(Boolean).join(' · '))} · gửi lúc ${esc(U().dtx(r.at))}${r.local ? ' · chỉ nằm trên máy này' : r.demo ? ' · tài khoản mẫu' : ''}</p></div>
        <div class="qtr-ra">${/^0\d{9}$/.test(i.phone || '') ? `<a class="qtr-btn ghost" href="tel:${esc(i.phone)}">Gọi ${esc(i.phone)}</a><button type="button" class="qtr-btn ghost" data-era="zalo">Nhắn Zalo</button>` : ''}<button type="button" class="qtr-ib danger" data-era="rm" aria-label="Xóa đăng ký">${U().IC.trash}</button></div></div>
      <div class="er-qtr-grid"><div class="er-qtr-col"><section class="qtr-card"><h2>Học viên muốn</h2><div class="er-kv">${A.regWantRows(r)}</div></section>
        <section class="qtr-card" data-tour-at="er-update"><h2>Cập nhật cho học viên</h2>
        <label class="qtr-f"><span>Trạng thái</span><select class="qtr-in" data-erf="status">${ST().map((x) => `<option value="${x.id}" ${v.status === x.id ? 'selected' : ''}>${esc(name(x))}</option>`).join('')}</select></label>
        ${inp('place', 'Nơi thi', 'Ví dụ: Trường ĐH Sư phạm TP.HCM, 280 An Dương Vương')}<div class="er-qtr-2">${inp('date', 'Ngày thi', '', 'date')}${inp('time', 'Giờ, phòng thi', 'Ví dụ: 7:30, phòng 302')}</div>
        <div class="er-qtr-2">${inp('fee', 'Lệ phí thi', 'Ví dụ: 1.800.000đ')}${inp('sbd', 'Số báo danh')}</div>${v.status === 'scored' || v.score ? inp('score', 'Điểm thi', r.exam === 'APTIS' ? 'Ví dụ: 152/200, B2' : 'Ví dụ: 6.5, bậc 4 (B2)') : ''}
        <label class="qtr-f"><span>Lời nhắn (học viên đọc được)</span><textarea class="qtr-in" data-erf="msg" rows="3" maxlength="800" placeholder="Ví dụ: Trường còn đợt 17/1, lệ phí 1.800.000đ. Bạn thi được ngày này không?">${esc(v.msg || '')}</textarea></label>
        <label class="qtr-f"><span>Tên bạn</span><input class="qtr-in" data-erwho maxlength="60" autocomplete="name" placeholder="Ví dụ: Hoa" value="${esc(me())}"></label>
        <div class="qtr-ra"><button type="button" class="qtr-btn pri" data-era="save">Lưu cập nhật</button></div></section></div>
      <section class="qtr-card"><div class="qtr-ch"><h2>Thông tin cá nhân</h2><div class="qtr-ra"><button type="button" class="qtr-btn ghost sm" data-era="copy">Chép để điền đơn</button></div></div>
        <div class="er-kv">${kv(A.regLabel('idNo'), r.loiSo ? 'Chưa đọc được số đã lưu. Bạn báo người phụ trách kỹ thuật.' : `${esc(X.no || A.regMask(i.idNo))} <button type="button" class="qtr-btn ghost sm" data-era="no">${X.no ? 'Ẩn' : 'Hiện'}</button>`)}${A.regInfoRows(Object.assign({}, i, { idNo: '' }), r.exam)}</div>${(r.xem || []).length ? `<p class="qtr-mute">Đã xem số giấy tờ: ${r.xem.slice(-3).reverse().map((x) => esc(x.by || '?') + ', ' + esc(U().dtx(x.at))).join('; ')}</p>` : ''}</section></div>
      <section class="qtr-card flush"><table class="qtr-tbl"><thead><tr><th>Thời gian</th><th>Trạng thái</th><th>Ghi chú</th></tr></thead><tbody>${(r.hist || []).slice().reverse().map((h) => `<tr><td class="qtr-nowrap">${esc(U().dtx(h.at))}</td><td>${tag(h.s)}</td><td>${esc(h.note || '')}</td></tr>`).join('')}</tbody></table></section>`;
  };
  A.admPages = Object.assign(A.admPages || {}, { examregs: page });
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
