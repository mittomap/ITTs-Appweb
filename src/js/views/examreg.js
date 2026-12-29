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
  const testOf = (r) => [r.test && !r.test.startsWith(r.exam) ? r.test : '', r.level].filter(Boolean).join(' · ');

  /* Trang chủ: trung tâm đang chờ học viên trả lời, hoặc còn tối đa 14 ngày tới ngày thi đã đăng ký */
  A.examRegReminder = () => {
    pull(6e5);
    const L = all(), w = L.find((r) => (r.status === 'agree' && !r.ok) || r.status === 'fix');
    if (w && /^#\/?$/.test(A.loc.hash || '#/')) return `<a class="card pad er-remind" href="${A.url.examReg(esc(w.id))}"><span class="flex-none w-17 h-17 rounded-16 bg-redT text-redI grid place-items-center font-bold text-center text-15 leading-[1.1]">${A.icon.reg(26)}</span><div><div class="eyebrow">Đăng ký thi ${esc(w.exam)}</div><b>${esc(ST[w.status].name)}</b><p class="muted">${esc(w.msg || X(ST[w.status].desc))}</p></div><span class="er-go">${A.icon.next(18)}</span></a>`;
    const near = L.filter((r) => r.status === 'registered' && r.date && days(r.date) >= 0 && days(r.date) <= 14).sort((a, b) => a.date.localeCompare(b.date))[0];
    if (!near) return '';
    const n = days(near.date);
    return `<a class="card pad er-remind" href="${A.url.examReg(esc(near.id))}"><span class="flex-none w-17 h-17 rounded-16 bg-redT text-redI grid place-items-center font-bold text-center text-15 leading-[1.1]">${n === 0 ? 'Hôm nay' : n + ' ngày'}</span><div><div class="eyebrow">Ngày thi ${esc(near.exam)}</div><b>${n === 0 ? 'Hôm nay bạn thi' : 'Còn ' + n + ' ngày đến ngày thi'}, ${esc(dmy(near.date))}</b><p class="muted">${esc([near.place, near.time, near.sbd && 'SBD ' + near.sbd].filter(Boolean).join(' · '))}${near.place || near.time || near.sbd ? '. ' : ''}${esc(X('erNearS'))}</p></div><span class="er-go">${A.icon.next(18)}</span></a>`;
  };

  const DK0 = 'itts-exam-reg-draft', draftOf = (k) => { try { const d = JSON.parse(localStorage.getItem(k) || 'null'); return d && d.v === 2 && d.F ? d : null; } catch (e) { return null; } };
  /* Nhắn Zalo khi muốn hỏi nhanh hoặc gửi không được: chỉ kể nhu cầu, không kèm số giấy tờ */
  const zaloReg = (r) => { const i = r.info || {}, chot = r.date && ['agree', 'registered'].includes(r.status);
    A.zaloGo(X('erZaloT', { ky: r.exam }), [chot ? X('erZaloHas', { ngay: dmy(r.date), noi: r.place }) : r.month ? X('erZaloWant', { luc: A.lowF(want(r, true)) }) : r.date ? '' : X('erZaloNext'), !chot && (r.city || r.place) ? '+' + X('erZaloAt', { noi: r.city || r.place }) : '', i.fullName && i.phone ? X('zoAcc0', { ten: i.fullName, sdt: i.phone }) : i.fullName ? X('zoMeN', { ten: i.fullName }) : ''], '', { title: X('erZalo'), ask: X('erZaloIn', { ky: r.exam }), end: X(chot ? 'erZaloAsk' : 'erZaloDoc') }); };
  const row = (k, v) => (v ? `<div><span>${esc(k)}</span><b>${v}</b></div>` : '');
  const wantRows = (r) => `${row('Kỳ thi', esc([r.exam, testOf(r)].filter(Boolean).join(' · ')))}${row('Muốn thi', esc(want(r)))}${row(LB('city'), esc(r.city))}${row(LB('need'), esc(dmy(r.need)))}${row(LB('note'), esc(r.note))}`;
  const infoRows = (i, exam) => `${['fullName', 'dob', 'gender', 'birthPlace', 'ethnic', 'nationality', 'idType', 'idNo', 'idIssue', 'idPlace', 'idExpiry', 'phone', 'email', 'address', 'org', 'studentId', 'purpose', 'specialNote'].map((k) => row(LB(k), esc(k === 'idNo' ? mask(i[k]) : ['dob', 'idIssue', 'idExpiry'].includes(k) ? dmy(i[k]) : i[k])) + (k === 'fullName' && exam === 'APTIS' ? row('Tên trên chứng chỉ', esc(latin(i.fullName))) : '')).join('')}`;
  A.regInfoRows = infoRows; A.regWantRows = wantRows;

  /* Ba màn Đăng ký thi viết bằng React: next/man/thi/. Phần dữ liệu, máy chủ, ngày tuần ở trên dùng chung với admin nên nằm lại đây */
  A.thi = { ST, MAIN, OPEN, DK0, cfg: CFG, exams, exCfg, days, today, months, wOpen, wDay, wText, mText, want, soon, qua, testOf, mask, latin, dmy, nhan: LB, thu: sample, mau: demo, send, keep, draftOf, zalo: zaloReg, pull: (gap, lai) => { if (lai) lastPull = 0; pull(gap); } };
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
