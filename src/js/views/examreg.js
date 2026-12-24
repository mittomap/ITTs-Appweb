/* Đăng ký thi (anh đổi cách làm 24/12/2026, docs/luong/dang-ky-thi.md): học viên gửi thông tin cá nhân kỳ thi cần, kèm tuần, tháng muốn thi;
   trung tâm tìm lịch rồi liên hệ lại. App không bày lịch thi, không bắt chọn trường, ngày.
   Máy chủ: scripts/apps-script/thi.gs (action mentor_thi_...). Máy học viên (localStorage 'itts-exam-regs') chỉ giữ bản máy chủ trả về, số giấy tờ còn 4 số cuối.
   Tài khoản mẫu: gửi thật, kèm demo=1 để admin hiện nhãn Mẫu (anh 24/12/2026: tự test từ đầu tới cuối). Dùng thử: chỉ nằm trên máy này. */
(function (A) {
  const KEY = 'itts-exam-regs', { esc } = A, X = (k, v) => A.uiTx(k, v);
  A.REG_STATUS = [
    { id: 'received', name: 'Đã nhận thông tin', tone: 'blu', desc: 'erDReceived' },
    { id: 'finding', name: 'Đang tìm lịch', tone: 'amb', desc: 'erDFinding' },
    { id: 'agree', name: 'Chờ bạn chốt lịch', adm: 'Chờ học viên chốt lịch', tone: 'red', desc: 'erDAgree' },
    { id: 'registered', name: 'Đã đăng ký thi', tone: 'grn', desc: 'erDRegistered' },
    { id: 'scored', name: 'Đã có điểm', tone: 'grn', desc: 'erDScored' },
    { id: 'fix', name: 'Cần bổ sung', tone: 'red', side: true, desc: 'erDFix' },
    { id: 'cancelled', name: 'Đã hủy', tone: 'gray', side: true, desc: 'erDCancelled' }
  ];
  const ST = {}; A.REG_STATUS.forEach((s) => { ST[s.id] = s; });
  const MAIN = A.REG_STATUS.filter((s) => !s.side).map((s) => s.id), OPEN = ['received', 'finding', 'agree', 'fix'];
  A.REG_PURPOSES = ['Chuẩn đầu ra tốt nghiệp', 'Xét tuyển, miễn học tiếng Anh', 'Tuyển dụng, thi công chức, viên chức', 'Học thạc sĩ, tiến sĩ', 'Nâng hạng, bổ nhiệm', 'Du học, làm việc nước ngoài', 'Khác'];
  const CFG = () => A.EXAM_REG || {}, exams = () => (CFG().exams || []).filter((x) => x && x.on !== false && (((A.EXAMS || {})[x.exam] || {}).on !== false)), exCfg = (x) => (CFG().exams || []).find((e) => e.exam === x) || {};
  const LB = (k) => (CFG().labels || {})[k] || k;

  /* ---------- Lưu trên máy ---------- */
  /* Hồ sơ lưu theo cách cũ (trước 24/12/2026, chọn trường và ngày): đổi trạng thái sang bộ mới, bỏ ảnh giấy tờ */
  const OLD = { new: 'fix', registering: 'finding', remind: 'registered', waiting: 'registered', cert: 'scored' };
  const all = () => A.userBag.all(KEY).filter((r) => r && r.info && !(!r.srv && (window.ITTS_ADMIN ? r._bag === KEY : demo())) /* đăng ký mẫu, đăng ký thử cũ của tài khoản mẫu chưa từng gửi lên máy chủ: bỏ (24/12/2026) */).map((r) => { if (OLD[r.status]) r.status = OLD[r.status]; if (!ST[r.status]) r.status = 'received'; if (r.centerName && !r.place) r.place = r.centerName; ['photo', 'idFront', 'idBack'].forEach((k) => { delete r[k]; }); r.hist = (r.hist || []).map((h) => Object.assign({}, h, { s: OLD[h.s] || h.s })); return r; });
  const saveAll = (L) => { try { A.userBag.save(KEY, L); return true; } catch (e) { A.toast(X('erFull'), { type: 'err' }); return false; } };
  const find = (id) => all().find((r) => r.id === id);
  const put = (r) => { const L = all(), i = L.findIndex((x) => x.id === r.id); if (i < 0) L.push(r); else L[i] = r; return saveAll(L); };
  A.examRegs = { all, saveAll, find, put, KEY };

  /* ---------- Máy chủ ---------- */
  const sample = () => !!(A.auth && A.auth.trial), demo = () => !!(A.auth && A.auth.sample && !A.auth.trial);
  /* Trình duyệt tự động không chạm máy chủ thật, như dong-bo.js */
  const url = () => (navigator.webdriver && !window.ITTS_TK_THU ? '' : (A.afi && A.afi.api ? A.afi.api() : ''));
  const send = (act, p) => { const u = url(); if (!u) return Promise.resolve({ ok: false, error: 'net' });
    const ac = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 45000);
    return fetch(u, { method: 'POST', body: new URLSearchParams(Object.assign({ action: 'mentor_thi_' + act, uid: A.mq.uid() }, p)), signal: ac ? ac.signal : undefined }).then((r) => r.json()).then((r) => (r && typeof r === 'object' ? r : { ok: false, error: 'net' })).catch(() => ({ ok: false, error: 'net' })).finally(() => clearTimeout(tm)); };
  const keep = (o) => put(Object.assign({}, o, { srv: 1 }));
  let lastPull = 0, pulling = false;
  /* Lấy bản mới của trung tâm. Đổi máy, đăng nhập lại cũng thấy đủ vì mã máy đi theo tài khoản (dong-bo.js) */
  const pull = (gap) => { if (window.ITTS_ADMIN || sample() || !A.auth || A.auth.guest || !url() || pulling || Date.now() - lastPull < gap) return; pulling = true;
    send('my', {}).then((r) => { pulling = false; lastPull = Date.now(); if (!r.ok || !Array.isArray(r.list)) return; const was = JSON.stringify(all()), L = all().filter((o) => !o.srv).concat(r.list.map((o) => Object.assign({}, o, { srv: 1 }))); /* giữ đăng ký kiểu cũ chưa từng gửi lên máy chủ */ if (JSON.stringify(L) === was) return; saveAll(L);
      const h = A.loc.hash; if ((/^#\/?$/.test(h) || (/^#\/dang-ky-thi/.test(h) && !/\/(moi|sua)$/.test(h))) && !document.querySelector('.dlg-back')) A.rerenderView(); }); };
  A.examRegPull = pull;

  /* ---------- Ngày, tuần ---------- */
  const today = () => A.today(), dmy = (d) => (d ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4) : '');
  const days = (d) => Math.round((new Date(d + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 864e5);
  const pad = (n) => String(n).padStart(2, '0');
  /* Tuần trong tháng: 1 đến 7, 8 đến 14, 15 đến 21, 22 đến cuối tháng, để tuần nào cũng nằm gọn trong một tháng */
  const wEnd = (m, w) => (w < 4 ? w * 7 : new Date(+m.slice(0, 4), +m.slice(5), 0).getDate());
  const wDay = (m, w) => m + '-' + pad(wEnd(m, w));
  const wOpen = (m) => [1, 2, 3, 4].filter((w) => days(wDay(m, w)) >= 1);
  const wText = (m, w) => `${(w - 1) * 7 + 1} đến ${wEnd(m, w)}/${+m.slice(5)}`;
  const mText = (m) => 'Tháng ' + +m.slice(5) + '/' + m.slice(0, 4);
  const months = () => { const O = [], n = Math.min(12, Math.max(2, +CFG().months || 6)), d = new Date(today() + 'T00:00:00'); for (let i = 0; O.length < n && i < 14; i++) { const x = new Date(d.getFullYear(), d.getMonth() + i, 1), m = x.getFullYear() + '-' + pad(x.getMonth() + 1); if (wOpen(m).length) O.push(m); } return O; };
  /* "Tuần 2, 3 tháng 1/2027 (8 đến 14/1, 15 đến 21/1)" */
  const want = (r, short) => { if (!r.month) return r.date ? '' : X('erWantNo'); const W = (r.weeks || []).slice().sort(), m = mText(r.month); return W.length ? `Tuần ${W.join(', ')} ${A.lowF(m)}${short ? '' : ` (${W.map((w) => wText(r.month, w)).join(', ')})`}` : `${m}, tuần nào cũng được`; };
  /* Gấp: hết tuần muốn thi trong vòng lead ngày */
  const soon = (r) => { if (!r.month || !OPEN.includes(r.status || 'received')) return false; const W = r.weeks && r.weeks.length ? r.weeks : [4], d = days(wDay(r.month, Math.max(...W))); return d < (+exCfg(r.exam).lead || 14); };
  const mask = (v) => { v = String(v || ''); return !v ? '' : /^•/.test(v) ? v : '••••' + v.slice(-4); };
  const latin = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toUpperCase().trim().replace(/\s+/g, ' ');
  /* Tuần muốn thi đã qua mà chưa có lịch */
  const qua = (r) => { if (!r.month || !['received', 'finding'].includes(r.status)) return false; const W = r.weeks && r.weeks.length ? r.weeks : [4]; return days(wDay(r.month, Math.max(...W))) < 0; };
  A.regExamDate = (r) => r.date || ''; A.regMask = mask; A.regLatin = latin; A.regDmy = dmy; A.regWant = want; A.regSoon = soon; A.regLabel = LB;
  const tag = (id) => `<span class="tag er-t-${ST[id].tone}">${esc(ST[id].name)}</span>`;
  const testOf = (r) => [r.test && !r.test.startsWith(r.exam) ? r.test : '', r.level].filter(Boolean).join(' · ');

  /* Trang chủ: trung tâm đang chờ học viên trả lời, hoặc còn tối đa 14 ngày tới ngày thi đã đăng ký */
  A.examRegReminder = () => {
    pull(6e5);
    const L = all(), w = L.find((r) => (r.status === 'agree' && !r.ok) || r.status === 'fix');
    if (w && /^#\/?$/.test(A.loc.hash || '#/')) return `<a class="card pad er-remind" href="${A.url.examReg(esc(w.id))}"><span class="er-rd">${A.icon.reg(26)}</span><div><div class="eyebrow">Đăng ký thi ${esc(w.exam)}</div><b>${esc(ST[w.status].name)}</b><p class="muted">${esc(w.msg || X(ST[w.status].desc))}</p></div><span class="er-go">${A.icon.next(18)}</span></a>`;
    const near = L.filter((r) => r.status === 'registered' && r.date && days(r.date) >= 0 && days(r.date) <= 14).sort((a, b) => a.date.localeCompare(b.date))[0];
    if (!near) return '';
    const n = days(near.date);
    return `<a class="card pad er-remind" href="${A.url.examReg(esc(near.id))}"><span class="er-rd">${n === 0 ? 'Hôm nay' : n + ' ngày'}</span><div><div class="eyebrow">Ngày thi ${esc(near.exam)}</div><b>${n === 0 ? 'Hôm nay bạn thi' : 'Còn ' + n + ' ngày đến ngày thi'}, ${esc(dmy(near.date))}</b><p class="muted">${esc([near.place, near.time, near.sbd && 'SBD ' + near.sbd].filter(Boolean).join(' · '))}${near.place || near.time || near.sbd ? '. ' : ''}${esc(X('erNearS'))}</p></div><span class="er-go">${A.icon.next(18)}</span></a>`;
  };

  /* ---------- Trang danh sách ---------- */
  const progressBar = (r) => { if (r.status === 'cancelled') return ''; const cur = r.status === 'fix' ? 0 : MAIN.indexOf(r.status);
    return `<ol class="er-steps" aria-label="Tiến trình đăng ký thi" tabindex="0">${MAIN.map((id, i) => `<li class="${i < cur ? 'done' : i === cur ? 'cur' : ''}"${i === cur ? ' aria-current="step"' : ''}><i>${i < cur ? A.icon.check(12) : i + 1}</i><span>${esc(ST[id].name)}</span></li>`).join('')}</ol>`; };
  const head = (r) => { const t = testOf(r), done = r.date && ['registered', 'scored', 'agree'].includes(r.status); return `<div class="eyebrow">${esc([r.exam, t].filter(Boolean).join(' · '))}</div><h3>${esc(done ? [dmy(r.date), r.place].filter(Boolean).join(' · ') : want(r, true) || r.place || '')}</h3><p class="muted">${esc([done ? r.time : r.city, (r.info || {}).fullName].filter(Boolean).join(' · '))}</p>`; };
  const regCard = (r) => `<a class="card pad er-card" href="${A.url.examReg(esc(r.id))}"><div class="row"><div>${head(r)}</div>${tag(r.status)}</div>${progressBar(r)}${r.msg ? `<p class="er-msg"><b>Trung tâm nhắn:</b> ${esc(r.msg)}</p>` : ''}</a>`;

  /* Chỉ học (hay đang chọn) TOEIC mà mở thẳng địa chỉ này: nói rõ trung tâm nhận kỳ thi nào */
  const regNo = () => ({ title: 'Đăng ký thi', edit: () => '#/chu-giao-dien', html: () => `<div class="card empty les-lock">${A.cam('think', 88)}<h2>${esc(X('erNoT'))}</h2><p class="muted">${esc(X('erNoS'))}</p><div class="row" style="justify-content:center;gap:10px"><a class="btn b-r" href="#/">${esc(X('nfUp', { trang: 'Trang chủ' }))}</a><a class="btn b-o" href="${A.url.examRegNew()}">${esc(X('erNoGo'))}</a></div></div>` });
  const DK0 = 'itts-exam-reg-draft', draftOf = (k) => { try { const d = JSON.parse(localStorage.getItem(k) || 'null'); return d && d.v === 2 && d.F ? d : null; } catch (e) { return null; } };
  const names = () => exams().map((x) => x.exam).join(', ');
  A.views.examReg = () => (!A.examRegFor() ? regNo() : {
    title: 'Đăng ký thi', edit: () => '#/don-dang-ky-thi',
    mount() { pull(15000); },
    html() {
      const L = all().slice().reverse(), old = L.filter((r) => ['scored', 'cancelled'].includes(r.status)), act = L.filter((r) => !old.includes(r)), d = draftOf(DK0);
      const o = { cls: 'er-hero', title: 'Đăng ký thi ' + esc(names()), sub: esc(X('erSub')), aside: `<a class="btn b-r" href="${A.url.examRegNew()}">${esc(d && d.F.exam ? X('erGoOn', { ky: d.F.exam }) : X('erNew'))}</a>` };
      return `${L.length ? A.pageHead(o) : A.hz({ mood: 'hi', t: o.title, s: o.sub, cta: o.aside })}
        ${A.examRegReminder()}
        ${act.length ? `<section class="stack"><div class="sec-h"><h2>Đăng ký của bạn</h2></div>${act.map(regCard).join('')}</section>` : ''}
        ${old.length ? `<section class="stack"><div class="sec-h"><h2>Đã xong hoặc đã hủy</h2></div>${old.map(regCard).join('')}</section>` : ''}
        ${L.length ? '' : `<ol class="hz-next er-3">${['erS1', 'erS2', 'erS3'].map((k, i) => `<li class="card hz-n"><span class="er-no">${i + 1}</span><b>${esc(X(k))}</b></li>`).join('')}</ol>`}
        <p class="er-priv">${A.icon.lock(13)} ${esc(X(sample() ? 'erPrivTry' : demo() ? 'erPrivDemo' : 'erPriv'))}</p>`;
    }
  });

  /* Nhắn Zalo khi muốn hỏi nhanh hoặc gửi không được: chỉ kể nhu cầu, không kèm số giấy tờ */
  const zaloReg = (r) => { const i = r.info || {}, chot = r.date && ['agree', 'registered'].includes(r.status);
    A.zaloGo(X('erZaloT', { ky: r.exam }), [chot ? X('erZaloHas', { ngay: dmy(r.date), noi: r.place }) : r.month ? X('erZaloWant', { luc: A.lowF(want(r, true)) }) : r.date ? '' : X('erZaloNext'), !chot && (r.city || r.place) ? '+' + X('erZaloAt', { noi: r.city || r.place }) : '', i.fullName && i.phone ? X('zoAcc0', { ten: i.fullName, sdt: i.phone }) : i.fullName ? X('zoMeN', { ten: i.fullName }) : ''], '', { title: X('erZalo'), ask: X('erZaloIn', { ky: r.exam }), end: X(chot ? 'erZaloAsk' : 'erZaloDoc') }); };
  const row = (k, v) => (v ? `<div><span>${esc(k)}</span><b>${v}</b></div>` : '');
  const wantRows = (r) => `${row('Kỳ thi', esc([r.exam, testOf(r)].filter(Boolean).join(' · ')))}${row('Muốn thi', esc(want(r)))}${row(LB('city'), esc(r.city))}${row(LB('need'), esc(dmy(r.need)))}${row(LB('note'), esc(r.note))}`;
  const infoRows = (i, exam) => `${['fullName', 'dob', 'gender', 'birthPlace', 'ethnic', 'nationality', 'idType', 'idNo', 'idIssue', 'idPlace', 'idExpiry', 'phone', 'email', 'address', 'org', 'studentId', 'purpose', 'specialNote'].map((k) => row(LB(k), esc(k === 'idNo' ? mask(i[k]) : ['dob', 'idIssue', 'idExpiry'].includes(k) ? dmy(i[k]) : i[k])) + (k === 'fullName' && exam === 'APTIS' ? row('Tên trên chứng chỉ', esc(latin(i.fullName))) : '')).join('')}`;
  A.regInfoRows = infoRows; A.regWantRows = wantRows;

  /* ---------- Trang một đăng ký ---------- */
  A.views.examRegDetail = (id) => ({
    title: 'Đăng ký thi', edit: () => '#/ho-so-thi/' + encodeURIComponent(id), crumb: ['#/dang-ky-thi', 'Đăng ký thi'],
    mount() { pull(15000); },
    html() {
      const r = find(id); if (!r) return `<div class="card empty">${A.cam('sad', 80)}<h2>Không tìm thấy đăng ký này</h2><a class="btn b-r" href="#/dang-ky-thi">Về danh sách</a></div>`;
      const d = r.date, n = d ? days(d) : null, p = A.store.get().profile, past = r.status === 'registered' && n != null && n < 0;
      const hist = (r.hist || []).slice().reverse(), fixed = ['agree', 'registered', 'scored'].includes(r.status);
      return `<section class="card pad stack"><div class="row"><div>${head(r)}</div>${tag(r.status)}</div>
        ${progressBar(r)}<p class="er-now">${esc(!r.srv && !sample() && OPEN.includes(r.status) ? X('erDLocal') : past ? X('erDPast') : qua(r) ? X('erDLate') : r.status === 'agree' && r.ok ? X('erDOk') : X(ST[r.status].desc, { sdt: (r.info || {}).phone || '' }))}</p>
        ${r.msg ? `<p class="er-msg"><b>Trung tâm nhắn:</b> ${esc(r.msg)}</p>` : ''}
        ${fixed && (d || r.place) ? `<div class="er-kv">${row('Ngày thi', d ? esc(dmy(d)) + (n >= 0 ? ` · còn ${n} ngày` : '') : '')}${row('Giờ, phòng thi', esc(r.time))}${row('Nơi thi', esc(r.place))}${row('Lệ phí thi', esc(r.fee))}${row('Số báo danh', esc(r.sbd))}${row('Điểm thi', esc(r.score))}</div>` : ''}
        <div class="row" style="justify-content:flex-start;gap:8px">${r.status === 'agree' && !r.ok ? `<button class="btn b-r" data-er="ok">${esc(X('erOkBtn'))}</button>` : ''}${OPEN.includes(r.status) ? `<a class="btn ${r.status === 'fix' ? 'b-r' : 'b-o'}" href="${A.url.examRegEdit(esc(r.id))}">${r.status === 'agree' && !r.ok ? esc(X('erOkNo')) : 'Sửa thông tin'}</a>` : ''}${A.zaloNum() && !['cancelled', 'scored'].includes(r.status) ? `<button class="btn b-o" data-er="zalo">${A.icon.zalo(18)} ${esc(X('erZalo'))}</button>` : ''}${r.status === 'registered' && d && n >= 0 && p.examDate !== d ? `<button class="btn b-o" data-er="setdate">Dùng ngày này cho lộ trình</button>` : ''}${OPEN.includes(r.status) ? '<button class="btn b-link" data-er="cancel">Hủy đăng ký</button>' : ''}${['cancelled', 'scored'].includes(r.status) ? '<button class="btn b-o" data-er="del">Xóa hẳn</button>' : ''}</div></section>
      <section class="card pad stack"><h2 style="font-size:18px">Thông tin bạn đã gửi</h2><div class="er-kv">${wantRows(r)}${infoRows(r.info || {}, r.exam)}</div></section>
      ${hist.length ? `<section class="card pad stack"><h2 style="font-size:18px">Lịch sử cập nhật</h2><div class="hist">${hist.map((h) => `<div><span>${esc(ST[h.s] ? ST[h.s].name : h.s)}${h.note ? `<br><small class="muted">${esc(h.note)}</small>` : ''}</span><span class="muted">${esc(new Date(h.at).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }))}</span></div>`).join('')}</div></section>` : ''}`;
    },
    onClick(b) {
      const r = find(id); if (!r || !b.dataset.er) return;
      const a = b.dataset.er, bad = (z) => { if (z.o) keep(z.o); A.toast(X(z.error === 'st' ? 'erLateEdit' : z.error === 'new' ? 'erOkNew' : 'erNet'), { type: 'warn' }); A.rerenderView(); };
      if (a === 'zalo') { zaloReg(r); return; }
      if (a === 'ok') { if (!r.srv) { r.ok = r.upd = Date.now(); r.hist = (r.hist || []).concat({ s: 'agree', at: r.ok, note: 'Học viên đồng ý lịch thi' }); put(r); A.rerenderView(); return; }
        A.busyBtn(send('ok', { id, upd: r.upd }).then((z) => { if (!z.ok) return bad(z); keep(z.o); A.rerenderView(); }), b); return; }
      if (a === 'setdate') { A.store.get().profile.examDate = r.date; A.store.save(); A.toast('Lộ trình đã được tính theo ngày thi này'); return true; }
      if (a === 'cancel') { A.dialog({ title: 'Hủy đăng ký thi này?', html: '<p class="muted">Trung tâm sẽ ngừng tìm lịch cho bạn.</p>', ok: 'Hủy đăng ký', cancel: 'Giữ lại', cls: 'dlg-sm' }).then((ok) => { if (!ok) return;
        if (!r.srv) { r.status = 'cancelled'; r.hist = (r.hist || []).concat({ s: 'cancelled', at: Date.now(), note: 'Học viên hủy' }); put(r); A.rerenderView(); return; }
        A.busyBtn(send('cancel', { id }).then((z) => { if (!z.ok) return bad(z); keep(z.o); A.rerenderView(); }), b); }); return; }
      if (a === 'del') { A.dialog({ title: 'Xóa hẳn đăng ký này?', html: '<p class="muted">Mọi thông tin bạn đã gửi trong đăng ký này sẽ bị xóa ở trung tâm và không lấy lại được.</p>', ok: 'Xóa hẳn', cancel: 'Giữ lại', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; const go = () => { saveAll(all().filter((x) => x.id !== id)); A.loc.hash = '#/dang-ky-thi'; };
        if (!r.srv) return go(); A.busyBtn(send('del', { id }).then((z) => (z.ok || z.error === 'id' ? go() : bad(z))), b); }); }
    }
  });

  /* ---------- Biểu mẫu 3 bước ---------- */
  const STEPS = ['Kỳ thi, thời gian', 'Thông tin cá nhân', 'Xem lại và gửi'];
  A.views.examRegNew = (editId) => {
    const old = editId ? find(editId) : null, p = A.store.get().profile, DKEY = DK0 + (old ? '-' + old.id : '');
    if (editId && (!old || !OPEN.includes(old.status))) return A.views.examRegDetail(editId);
    const own = [...new Set((A.COURSES || []).filter((c) => c.owned).map((c) => c.exam))].filter((x) => exams().some((e) => e.exam === x)), one = exams().length === 1 ? exams()[0].exam : own.length === 1 ? own[0] : '';
    const taken = (x) => !old && all().find((r) => r.exam === x && (OPEN.includes(r.status) || (r.status === 'registered' && (!r.date || days(r.date) >= 0))));
    const nid = () => 'er' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const fresh = () => (old ? Object.assign(JSON.parse(JSON.stringify(old)), { any: !!old.month && !(old.weeks || []).length, month: old.month || 'none', info: Object.assign({}, old.info, { idNo: '' }) })
      : { id: nid(), exam: one && !taken(one) ? one : '', test: '', level: '', month: '', weeks: [], any: false, city: '', need: '', note: '', info: { fullName: p.fullName || p.name || '', phone: p.phone || '', email: p.email || '', nationality: 'Việt Nam', idType: 'CCCD' } });
    const sv = draftOf(DKEY); let F = sv ? sv.F : fresh(), I = F.info, step = sv ? Math.min(2, sv.step || 0) : 0, errs = {}, restored = !!sv, touched = false, sent = false, busy = false, fail = '', tmr = 0;
    F.agree = false; if (F.month && F.month !== 'none' && !months().includes(F.month)) { F.month = ''; F.weeks = []; } if (F.month && F.month !== 'none') F.weeks = (F.weeks || []).filter((w) => wOpen(F.month).includes(w));
    const draft = (now) => { clearTimeout(tmr); const w = () => { try { localStorage.setItem(DKEY, JSON.stringify({ v: 2, F, step, at: Date.now() })); } catch (e) { /* đầy */ } }; if (now) w(); else tmr = setTimeout(w, 300); };
    const dropDraft = () => { clearTimeout(tmr); localStorage.removeItem(DKEY); };
    const setLevel = () => { const c = exCfg(F.exam), t = (p.goals || {})[F.exam] || p.target; if (!(c.levels || []).includes(F.level)) F.level = (c.levels || []).includes(t) ? t : ''; if (!(c.tests || []).includes(F.test)) F.test = (c.tests || [])[0] || ''; };
    if (F.exam) setLevel();
    const opt = ' <small class="muted">(không bắt buộc)</small>';
    const foot = (k, hint) => (errs[k] ? `<small class="er-err" id="er-e-${k}">${esc(errs[k])}</small>` : hint ? `<small class="muted" data-hint="${k}">${esc(hint)}</small>` : '');
    const field = (o, k, attrs, hint, free) => `<div class="field${errs[k] ? ' er-bad' : ''}"><label for="er-${k}">${esc(LB(k))}${free ? opt : ''}</label><input id="er-${k}" data-${o === F ? 'f' : 'i'}="${k}" value="${esc(o[k] || '')}" ${attrs || ''}${errs[k] ? ` aria-invalid="true" aria-describedby="er-e-${k}"` : ''}>${foot(k, hint)}</div>`;
    const select = (o, k, opts, hint, free) => `<div class="field${errs[k] ? ' er-bad' : ''}"><label for="er-${k}">${esc(LB(k))}${free ? opt : ''}</label><select id="er-${k}" data-${o === F ? 'f' : 'i'}="${k}"${errs[k] ? ` aria-invalid="true" aria-describedby="er-e-${k}"` : ''}><option value="">Chọn…</option>${opts.map((x) => `<option ${o[k] === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>${foot(k, hint)}</div>`;
    const pick = (attr, on, t, s) => `<button type="button" class="er-s" ${attr} aria-pressed="${on}"><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</button>`;
    const block = (k, t, h) => `<div class="er-q${errs[k] ? ' er-bad' : ''}" role="group" aria-label="${esc(t)}"><h3>${esc(t)}</h3>${h}${errs[k] ? `<p class="er-err">${esc(errs[k])}</p>` : ''}</div>`;

    const stepWant = () => { const c = exCfg(F.exam), M = months(), m = F.month && F.month !== 'none' ? F.month : '';
      const ex = `<div class="er-pick2">${exams().map((e) => { const t = taken(e.exam); return t ? `<a class="card pad er-opt" href="${A.url.examReg(esc(t.id))}"><b>${esc(e.exam)}</b><span class="muted">${esc(X('erTaken'))}</span></a>` : `<button type="button" class="card pad er-opt" data-ex="${esc(e.exam)}" aria-pressed="${F.exam === e.exam}"${old && old.exam !== e.exam ? ' hidden' : ''}><b>${esc(e.exam)}</b><span class="muted">${esc(e.desc || '')}</span></button>`; }).join('')}</div>`;
      if (!F.exam) return block('exam', X('erQExam'), ex);
      return block('exam', X('erQExam'), ex)
        + block('month', X('erQMonth'), `<div class="er-sess">${M.map((x) => pick(`data-mo="${x}"`, F.month === x, mText(x))).join('')}${pick('data-mo="none"', F.month === 'none', X('erMonthNo'))}</div>`)
        + (m ? block('weeks', X('erQWeek', { thang: A.lowF(mText(m)) }), `<div class="er-sess">${wOpen(m).map((w) => pick(`data-we="${w}"`, !F.any && F.weeks.includes(w), 'Tuần ' + w, wText(m, w))).join('')}${pick('data-we="any"', F.any, X('erWeekAny'))}</div>${(F.any || F.weeks.length) && soon({ exam: F.exam, month: m, weeks: F.any ? [] : F.weeks }) ? `<p class="er-soon">${esc(X('erSoon', { ky: F.exam }))}</p>` : ''}`) : '')
        + `<div class="form">${select(F, 'level', c.levels || [])}${(c.tests || []).length ? select(F, 'test', c.tests) : ''}${field(F, 'city', 'list="er-cities" maxlength="80" autocomplete="off" placeholder="Ví dụ: TP.HCM"')}${field(F, 'need', `type="date" min="${today()}"`, X('erNeedS'), true)}</div><datalist id="er-cities">${(CFG().cities || []).map((x) => `<option value="${esc(x)}">`).join('')}</datalist>
        <div class="field"><label for="er-note">${esc(LB('note'))}${opt}</label><textarea id="er-note" data-f="note" rows="2" maxlength="400" placeholder="${esc(X('erNotePh'))}">${esc(F.note || '')}</textarea></div>`; };
    const pass = () => I.idType === 'Hộ chiếu', group = (t, h) => `<div class="er-q"><h3>${esc(t)}</h3><div class="form">${h}</div></div>`;
    const had = () => old && old.info.idNo && I.idType === old.info.idType;
    /* Tài khoản mẫu: điền nhanh các ô còn trống để thử, không đụng ô đã gõ */
    const MAU = { fullName: 'Nguyễn Thử Nghiệm', dob: '2002-03-04', gender: 'Nữ', birthPlace: 'Đồng Nai', ethnic: 'Kinh', nationality: 'Việt Nam', idType: 'CCCD', idNo: '000000000000', idIssue: '2021-05-20', idPlace: 'Bộ Công an', phone: '0900000000', email: 'thu@example.com', address: '1 Lê Lợi, TP.HCM', org: 'Trường thử nghiệm', purpose: A.REG_PURPOSES[0] };
    const stepInfo = () => (demo() ? `<button type="button" class="btn btn-sm b-o er-mau" data-er-mau>${esc(X('erMau'))}</button>` : '') + group(X('erG1'), field(I, 'fullName', 'autocomplete="name" maxlength="60"', F.exam === 'APTIS' ? X('erLatin', { ten: latin(I.fullName) || 'NGUYEN VAN A' }) : '') + field(I, 'dob', `type="date" autocomplete="bday" max="${today()}"`) + select(I, 'gender', ['Nam', 'Nữ']) + (F.exam === 'VSTEP' ? field(I, 'birthPlace', 'maxlength="60" placeholder="Ví dụ: Đồng Nai"') + field(I, 'ethnic', 'maxlength="30" placeholder="Ví dụ: Kinh"') : '') + field(I, 'nationality', 'maxlength="40"'))
      + group(X('erG2'), select(I, 'idType', ['CCCD', 'Hộ chiếu']) + field(I, 'idNo', `inputmode="${pass() ? 'text' : 'numeric'}" maxlength="14" autocomplete="off"${had() ? ` placeholder="${esc(mask(old.info.idNo))}"` : ''}`, had() ? X('erIdKeep') : pass() ? '' : X('erId12')) + field(I, 'idIssue', `type="date" max="${today()}"`) + field(I, 'idPlace', 'list="er-places" maxlength="80" autocomplete="off" placeholder="Ví dụ: Bộ Công an"') + field(I, 'idExpiry', 'type="date"', pass() ? '' : X('erExpS'), !pass()) + `<datalist id="er-places">${(CFG().idPlaces || []).map((x) => `<option value="${esc(x)}">`).join('')}</datalist>`)
      + group(X('erG3'), field(I, 'phone', 'type="tel" inputmode="tel" maxlength="14" autocomplete="tel"', X('erPhoneS')) + field(I, 'email', 'type="email" autocomplete="email" maxlength="80"') + field(I, 'address', 'maxlength="160" autocomplete="street-address"'))
      + group(X('erG4'), field(I, 'org', 'maxlength="100"') + field(I, 'studentId', 'maxlength="30" autocomplete="off"', '', true) + select(I, 'purpose', A.REG_PURPOSES) + field(I, 'specialNote', `maxlength="200" placeholder="${esc(X('erSpecPh'))}"`, '', true));
    const cur = () => Object.assign({}, F, { month: F.month === 'none' ? '' : F.month, weeks: F.any ? [] : F.weeks, info: Object.assign({}, I, had() && !I.idNo ? { idNo: old.info.idNo } : {}) });
    const M0 = () => A.MENTOR_ROOM && A.mq && A.mq.tx ? { u: A.mq.tx('cPolicyUrl'), t: A.mq.tx('cPolicy') } : { u: 'https://thetutors.edu.vn/chinh-sach-bao-mat/', t: 'Xem chính sách' };
    const stepReview = () => { const r = cur(), P = M0(); return `<div class="er-kv">${wantRows(r)}</div><div class="er-kv">${infoRows(r.info, r.exam)}</div>
        <label class="er-chk${errs.agree ? ' er-bad' : ''}"><input type="checkbox" data-f="agree" ${F.agree ? 'checked' : ''}><span>${esc(X('erAgree'))} <a href="${esc(P.u)}" target="_blank" rel="noopener">${esc(P.t)}</a></span></label>
        ${errs.agree ? `<p class="er-err">${esc(X('erAgreeNo'))}</p>` : ''}
        ${I.dob && (new Date(today()) - new Date(I.dob)) / (365.25 * 864e5) < 16 ? `<p class="er-soon">${esc(X('erTeen'))}</p>` : ''}
        <p class="er-priv">${A.icon.info(14)} ${esc(X(sample() ? 'erPrivTry' : demo() ? 'erPrivDemo' : 'erFree'))}</p>
        ${fail ? `<div class="exp-note warn" role="alert"><span class="exp-ic" aria-hidden="true">${A.icon.info(18)}</span><p>${esc(X(fail))}</p>${A.zaloNum() && fail !== 'erLateEdit' ? `<button type="button" class="btn btn-sm b-o" data-er="zalo">${esc(X('erZalo'))}</button>` : ''}</div>` : ''}`; };

    /* Đang sửa ô báo lỗi thì bỏ lời báo của ô đó ngay */
    const ok1 = (k, t) => { if (!errs[k]) return; delete errs[k]; t.removeAttribute('aria-invalid'); const w = t.closest('.er-bad'), e = document.getElementById('er-e-' + k) || (k === 'agree' && document.querySelector('.er-chk + .er-err')); if (w) w.classList.remove('er-bad'); if (e) e.remove(); };
    const validate = () => { errs = {};
      const need = (o, L) => L.forEach((k) => { if (!String(o[k] || '').trim()) errs[k] = X('erNeedF'); });
      if (step === 0) { if (!F.exam) { errs.exam = X('erNeedExam'); return false; } if (!F.month) errs.month = X('erNeedMonth'); else if (F.month !== 'none' && !F.any && !F.weeks.length) errs.weeks = X('erNeedWeek'); need(F, ['level', 'city'].concat((exCfg(F.exam).tests || []).length ? ['test'] : [])); if (F.need && F.need < today()) errs.need = X('erBadDate'); }
      if (step === 1) {
        need(I, ['fullName', 'dob', 'gender', 'nationality', 'idType', 'idIssue', 'idPlace', 'phone', 'email', 'address', 'org', 'purpose'].concat(had() ? [] : ['idNo'], F.exam === 'VSTEP' ? ['birthPlace', 'ethnic'] : [], pass() ? ['idExpiry'] : []));
        const id = String(I.idNo || '').replace(/[\s.-]/g, '');
        if (I.fullName && I.fullName.trim().split(/\s+/).length < 2) errs.fullName = 'Bạn ghi đủ họ và tên nhé';
        if (id && !(pass() ? /^[A-Z0-9]{6,12}$/i : /^\d{12}$/).test(id)) errs.idNo = pass() ? 'Số hộ chiếu chưa đúng' : 'Số CCCD gồm 12 chữ số';
        if (I.phone && !/^0\d{9}$/.test(I.phone.replace(/[\s.-]/g, ''))) errs.phone = 'Số điện thoại cần đủ 10 số và bắt đầu bằng 0';
        if (I.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(I.email.trim())) errs.email = 'Email chưa đúng';
        if (I.dob) { const age = (new Date(today()) - new Date(I.dob)) / (365.25 * 864e5); if (!(age >= 13 && age <= 90)) errs.dob = 'Ngày sinh chưa đúng'; }
        if (I.idIssue && (I.idIssue > today() || (I.dob && I.idIssue < I.dob))) errs.idIssue = 'Ngày cấp chưa đúng';
        const by = F.month && F.month !== 'none' ? wDay(F.month, F.any ? 4 : Math.max(...F.weeks)) : today(); if (I.idExpiry && I.idExpiry < by) errs.idExpiry = X('erExpBad');
      }
      if (step === 2 && !F.agree) errs.agree = 1;
      return !Object.keys(errs).length; };
    const done = (r) => { dropDraft(); sent = true; touched = false; if (old) A.toast(X('erEdited'), 'ok'); else A.toast(X(sample() ? 'erSavedDemo' : 'erSentOk'), 'ok'); A.loc.hash = A.url.examReg(r.id); };
    const submit = (b) => { if (busy) return; const r = cur(), now = Date.now();
      r.info = Object.assign({}, r.info, { phone: String(I.phone).replace(/\D/g, ''), idNo: String(I.idNo || (old && !old.srv && had() ? old.info.idNo : '')).replace(/[\s.-]/g, '').toUpperCase(), email: I.email.trim(), fullName: I.fullName.trim().replace(/\s+/g, ' ') });
      ['any', 'agree', 'srv', 'hist'].forEach((k) => { delete r[k]; }); if (F.exam !== 'VSTEP') { delete r.info.birthPlace; delete r.info.ethnic; }
      if (sample()) { const o = Object.assign({}, old || { at: now, msg: '', place: '', date: '', time: '', fee: '', sbd: '', score: '' }, r, { status: !old || old.status === 'fix' || (old.status === 'agree' && want(old) + old.city + old.note !== want(r) + r.city + r.note) ? 'received' : old.status, upd: now }); if (o.status === 'received') o.ok = 0; if (!o.info.idNo && old) o.info.idNo = old.info.idNo; o.hist = ((old || {}).hist || []).concat({ s: o.status, at: now, note: old ? 'Học viên sửa thông tin' : 'Học viên gửi thông tin' }); if (put(o)) done(o); return; }
      busy = true; fail = ''; draft(true);
      A.busyBtn(send('send', { id: r.id, demo: demo() ? '1' : '', edit: old && old.srv ? '1' : '', o: JSON.stringify({ exam: r.exam, test: r.test, level: r.level, month: r.month, weeks: r.weeks, city: r.city, need: r.need, note: r.note, info: r.info }) }).then((z) => { busy = false;
        if (z.ok) { keep(z.o); if (/^#\/dang-ky-thi\/.*(moi|sua)$/.test(A.loc.hash)) done(z.o); else { dropDraft(); sent = true; A.toast(X('erSentOk'), 'ok'); } return; }
        if (z.o) keep(z.o); if (z.error === 'open') { lastPull = 0; pull(0); }
        fail = { st: 'erLateEdit', open: 'erOpen', many: 'erMany', data: 'erData' }[z.error] || 'erNet'; if (/^#\/dang-ky-thi\/.*(moi|sua)$/.test(A.loc.hash)) A.rerenderView(); }), b); };
    return {
      title: old ? 'Sửa đăng ký thi' : 'Đăng ký thi', edit: () => (step === 1 ? '#/chu-giao-dien/reg-purposes' : '#/don-dang-ky-thi'), crumb: [A.url.examRegs(), 'Đăng ký thi'],
      unmount: () => { if (F.exam && touched && !sent) draft(true); },
      html() { const B = [stepWant, stepInfo, stepReview][step]();
        return `<section class="card pad stack er-wiz"><ol class="er-wsteps">${STEPS.map((t, i) => `<li class="${i < step ? 'done' : i === step ? 'cur' : ''}"${i === step ? ' aria-current="step"' : ''}><i>${i < step ? A.icon.check(12) : i + 1}</i><span>${t}</span></li>`).join('')}</ol>
          ${restored ? `<div class="er-restore"><span>${A.icon.check(14)} ${esc(X('erDraft'))}</span><button type="button" class="btn b-link" data-er-reset>${old ? 'Bỏ thay đổi' : 'Điền lại từ đầu'}</button></div>` : ''}
          ${step ? `<p class="muted er-tip">${esc(X(step === 1 ? 'erTip2' : 'erTip3'))}</p>` : ''}
          ${B}
          ${step === 0 && !F.exam ? '' : `<div class="row er-nav">${step ? '<button type="button" class="btn b-o" data-nav="-1">Quay lại</button>' : '<span></span>'}<button type="button" class="btn b-r" data-nav="1">${esc(step === 2 ? X(old ? 'erSendEdit' : 'erSend') : 'Tiếp tục')}</button></div>`}</section>`; },
      onClick(b) { if (b.dataset.er === 'zalo') { zaloReg(cur()); return; } touched = true; const r = this._click(b); if (F.exam && !sent && !busy) draft(); return r; },
      _click(b) { const D = b.dataset;
        if (D.erReset != null) { dropDraft(); F = fresh(); I = F.info; if (F.exam) setLevel(); step = 0; errs = {}; restored = false; touched = false; clearTimeout(tmr); setTimeout(dropDraft, 0); return true; }
        if (D.erMau != null) { Object.keys(MAU).forEach((k) => { if (!String(I[k] || '').trim() && !(k === 'idNo' && had())) I[k] = MAU[k]; }); errs = {}; return true; }
        if (D.ex) { if (F.exam !== D.ex) { F.exam = D.ex; F.level = ''; F.test = ''; setLevel(); } errs = {}; return true; }
        if (D.mo) { if (F.month !== D.mo) { F.month = D.mo; F.weeks = []; F.any = false; } delete errs.month; delete errs.weeks; return true; }
        if (D.we) { if (D.we === 'any') { F.any = !F.any; F.weeks = []; } else { const w = +D.we; F.any = false; F.weeks = F.weeks.includes(w) ? F.weeks.filter((x) => x !== w) : F.weeks.concat(w).sort(); } delete errs.weeks; return true; }
        if (D.nav) {
          if (+D.nav < 0) { step--; errs = {}; fail = ''; scrollTo(0, 0); return true; }
          if (!validate()) { setTimeout(() => { const e = document.querySelector('.er-wiz .er-bad'); if (!e) return; scrollBy({ top: e.getBoundingClientRect().top - 120 }); const i = e.querySelector('input,select'); if (i) i.focus({ preventScroll: true }); }, 60); return true; }
          if (step === 2) return submit(b);
          step++; scrollTo(0, 0); return true;
        } },
      onInput(e) { const t = e.target, k = t.dataset.i || t.dataset.f; if (!k) return; touched = true; if (t.type !== 'checkbox') (t.dataset.i ? I : F)[k] = t.value; ok1(k, t); draft(); if (k === 'fullName' && F.exam === 'APTIS') { const h = document.querySelector('[data-hint=fullName]'); if (h) h.textContent = X('erLatin', { ten: latin(t.value) || 'NGUYEN VAN A' }); } },
      onChange(e) { const t = e.target, k = t.dataset.i || t.dataset.f; if (!k) return; touched = true; (t.dataset.i ? I : F)[k] = t.type === 'checkbox' ? t.checked : t.value; ok1(k, t); draft(); if (k === 'idType') { errs = {}; return true; } return false; }
    };
  };
})(window.App);
/* Thẻ "Đăng ký thi" ở trang Hồ sơ */
(function (A) {
  /* Học viên chỉ học TOEIC thì không hiện Đăng ký thi VSTEP, APTIS (trừ khi đã có đăng ký); chưa mua gì thì vẫn hiện */
  A.examRegFor = () => { const own = (A.COURSES || []).filter((c) => c && c.owned).map((c) => c.exam); return A.rule('ownExamsOnly') === false || (!own.length && A.hien('dangkythi')) || own.some((e) => e !== 'TOEIC') || A.examRegs.all().length > 0; };
  A.examRegCard = () => {
    if (!A.examRegFor()) return '';
    const L = A.examRegs.all().filter((r) => !['scored', 'cancelled'].includes(r.status)), last = L[L.length - 1];
    return `<section class="card pad row er-pcard"><div><h2 style="font-size:18px">Đăng ký thi VSTEP, APTIS</h2><p class="muted" style="font-size:14px">${last ? A.esc(`${last.exam}: ${A.lowF(A.REG_STATUS.find((s) => s.id === last.status).name)}`) : A.esc(A.uiTx('erSub'))}</p></div><a class="btn b-r" href="#/dang-ky-thi">${last ? 'Xem đăng ký' : 'Đăng ký thi'}</a></section>`;
  };
})(window.App);
