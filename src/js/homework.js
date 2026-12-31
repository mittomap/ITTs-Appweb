/* Tài liệu thầy gửi, bài thầy giao cuối mỗi buổi (docs/luong/bai-nop.md). Phần dùng chung (gọi máy chủ scripts/apps-script/bai.gs) và thẻ của học viên ở trang cuối buổi.
   Admin, Cổng Mentor: src/admin/homework.js. Trạng thái chỉ đổi khi máy chủ đã nhận: mất mạng thì bài vẫn nằm trong ô, không báo "Đã nộp".
   Bộ nhớ: store.hw = { at, l: { 'buổi:mã': bản ghi máy chủ } }, store.hwD = { 'buổi:mã': { text, link } } (nháp đang gõ). Ảnh chọn dở chỉ giữ trong phiên. */
(function (A) {
  const cfg = () => A.HOMEWORK || {}, DEF = JSON.parse(JSON.stringify(cfg().text || {}));
  const tx = (k, v) => { const T = cfg().text || {}; return String(T[k] != null && T[k] !== '' ? T[k] : DEF[k] || '').replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m)); };
  const arr = (x) => (Array.isArray(x) ? x : []);
  const docs = (S) => arr(S && S.docs).filter((d) => d && d.id && d.name), tasks = (S) => arr(S && S.tasks).filter((d) => d && d.id && d.name);
  const has = (S) => cfg().on !== false && !!(docs(S).length || tasks(S).length);
  const safe = (u) => (/^(https?:\/\/|assets\/)[^\s"'<>]+$/i.test(String(u || '').trim()) ? String(u).trim() : '');
  const api = () => { const u = A.mq && A.mq.url ? A.mq.url() : ''; return /^https:\/\//.test(u) || /^http:\/\/(localhost|127\.0\.0\.1)/.test(u) ? u : ''; };
  /* Trả { ok, ... } hoặc { ok: false, error }. 'net': mất mạng, 'old': máy chủ chưa có bai.gs */
  const send = (act, p) => {
    const u = api(); if (!u) return Promise.resolve({ ok: false, error: 'old' });
    const body = new URLSearchParams({ action: 'mentor_bai_' + act }); Object.keys(p || {}).forEach((k) => { const v = p[k]; if (v != null) body.set(k === 'sid' ? 'bsid' : k, typeof v === 'object' ? JSON.stringify(v) : String(v)); }); /* Google Apps Script giữ riêng hai tên sid và c, gửi lên là trả lỗi 400: mã bài học phải gửi bằng tên bsid */
    const ac = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 45000);
    return fetch(u, { method: 'POST', body, signal: ac ? ac.signal : undefined }).then((r) => r.json())
      .then((r) => (!r || typeof r !== 'object' ? { ok: false, error: 'net' } : !r.ok && r.error === 'action' ? { ok: false, error: 'old' } : r))
      .catch(() => ({ ok: false, error: 'net' })).finally(() => clearTimeout(tm));
  };
  const when = (t) => { const d = new Date(t), p = (n) => String(n).padStart(2, '0'); return `${p(d.getHours())}:${p(d.getMinutes())} ${p(d.getDate())}/${p(d.getMonth() + 1)}`; };
  const num = (n) => String(n).replace('.', ',');
  /* Trạng thái một bài: [mã, màu nhãn, chữ] */
  const state = (x) => (!x ? ['todo', 'amb', tx('stTodo')] : x.again ? ['again', 'red', tx('stAgain')] : x.gat ? ['done', 'grn', tx('stDone')] : ['sent', 'blu', tx('stSent')]);
  const tag = ([, c, t]) => `<span class="tag er-t-${c}">${A.esc(t)}</span>`;
  /* Ảnh bài làm: tải từng tấm khi người xem bấm mở */
  const IMG = {};
  const loadImgs = (box, x, auth) => { if (box.dataset.on) return; box.dataset.on = '1'; for (let i = 0; i < (x.img || 0); i++) { const w = document.createElement('div'); w.className = 'hw-img'; w.textContent = 'Đang tải ảnh ' + (i + 1) + '…'; box.appendChild(w);
    const ck = [x.id, x.at, i].join('|'); (IMG[ck] ? Promise.resolve(IMG[ck]) : send('img', Object.assign({ id: x.id, n: i }, auth))).then((r) => { if (r.ok && r.img) IMG[ck] = r; if (!r.ok || !/^[A-Za-z0-9+/=]+$/.test(r.img || '')) { w.textContent = 'Chưa tải được ảnh ' + (i + 1) + '. Bạn đóng rồi mở lại để thử lần nữa nhé.'; delete box.dataset.on; return; } const im = new Image(), a = document.createElement('a'); im.alt = 'Ảnh bài làm ' + (i + 1); im.src = 'data:image/jpeg;base64,' + r.img; a.href = '#'; a.setAttribute('aria-label', 'Phóng to ảnh ' + (i + 1)); a.onclick = (e) => { e.preventDefault(); w.classList.toggle('big'); }; a.appendChild(im); w.textContent = ''; w.appendChild(a); }); } };
  const hw = A.hw = { cfg, tx, docs, tasks, has, api, send, when, num, state, tag, loadImgs, safe };
  if (window.ITTS_ADMIN) return;

  const { esc, icon } = A, st = () => A.store.get(), key = (sid, id) => sid + ':' + id;
  const mem = () => { const s = st(); if (!s.hw || !s.hw.l) s.hw = { at: 0, l: {} }; return s.hw; }, rec = (sid, id) => mem().l[key(sid, id)];
  const draft = (k) => { const s = st(); if (!s.hwD) s.hwD = {}; return s.hwD[k] || (s.hwD[k] = { text: '', link: '' }); };
  const PIC = {}, OPEN = {}, ERR = {}; let cur = null, busy = '', lastMy = 0, seq = 0; /* seq: số lần ghi bản mới, để câu trả lời my hỏi trước đó không đè lên */
  const who = () => ({ uid: A.mq.uid(), name: A.mq.meName(), demo: A.auth && A.auth.sample ? '1' : '' });
  const put = (x) => { seq++; mem().l[key(x.sid, x.tid)] = x; A.store.save(); };
  const guest = () => !!(A.auth && A.auth.guest);

  const docRow = (S, d) => { const x = rec(S.id, d.id), u = safe(d.url), g = guest() ? ' data-login="more" data-login-tab="signup"' : '';
    return `<li class="hw-it"><span class="hw-ic" aria-hidden="true">${icon.book(18)}</span><div class="hw-tx flex-1 min-w-0 flex flex-col gap-2"><b>${esc(d.name)}</b>${d.note ? `<p class="muted">${esc(d.note)}</p>` : ''}</div>
      <div class="hw-act flex flex-wrap gap-2 items-center justify-end">${x ? tag(['', 'grn', tx('docGot')]) : tag(['', 'amb', tx('docTodo')])}${u ? `<a class="btn btn-sm b-o" href="${esc(u)}" target="_blank" rel="noopener" ${g || `data-hw="open" data-id="${esc(d.id)}"`}>${esc(tx('docOpen'))}</a>` : ''}${x || u ? '' : `<button type="button" class="btn btn-sm b-o" ${g || `data-hw="recv" data-id="${esc(d.id)}"`}>${esc(tx('docBtn'))}</button>`}</div></li>`; };
  const mine = (x) => `<details class="hw-mine [&_a]:wrap-anywhere" data-hwm="${esc(x.tid)}"><summary>${esc(tx('seeMine'))}</summary>${x.text ? `<p class="hw-text">${esc(x.text)}</p>` : ''}${x.link ? `<p><a href="${esc(safe(x.link))}" target="_blank" rel="noopener">${esc(x.link)}</a></p>` : ''}${x.img ? '<div class="hw-imgs flex flex-wrap gap-2.5 mt-2"></div>' : ''}</details>`;
  const form = (S, t, x) => { const k = key(S.id, t.id), D = draft(k), P = PIC[k] || [], keep = x && x.img && !P.length && !D.drop;
    if (x && x.again && D.from !== x.gat) { D.from = x.gat; if (!D.text && !D.link) { D.text = x.text || ''; D.link = x.link || ''; } } /* nộp lại: điền sẵn bài cũ để sửa tiếp */
    if (guest()) return `<div class="row"><p class="muted">${esc(tx('guest'))}</p><button type="button" class="btn b-r" data-login="more" data-login-tab="signup">${esc((A.UI_TEXT || {}).signupBtn || 'Tạo tài khoản')}</button></div>${tx('sampleText') ? `<details class="hw-mine [&_a]:wrap-anywhere" data-hwm="mau"><summary>${esc(tx('sample'))}</summary><p class="hw-text">${esc(tx('sampleText'))}</p><div class="hw-res flex flex-col gap-1 px-3.5 py-3 rounded-12 bg-[color:var(--card,#fff)]"><b class="text-20 text-grnI">${esc(tx('score', { diem: tx('sampleScore'), max: num(+hw.cfg().max || 10) }))}</b><p><b>${esc(tx('noteOf'))}:</b> ${esc(tx('sampleNote'))}</p><small class="muted">${esc(tx('sampleBy'))}</small></div></details>` : ''}`;
    return `<div class="hw-form flex flex-col gap-3 pt-1"><div class="field"><label for="hw-t-${esc(t.id)}">${esc(tx('fText'))}</label><textarea id="hw-t-${esc(t.id)}" rows="4" maxlength="8000" data-hwf="text" data-k="${esc(k)}" placeholder="${esc(tx('fTextPh'))}">${esc(D.text)}</textarea></div>
      <div class="field"><label for="hw-l-${esc(t.id)}">${esc(tx('fLink'))}</label><input id="hw-l-${esc(t.id)}" type="url" inputmode="url" maxlength="500" data-hwf="link" data-k="${esc(k)}" value="${esc(D.link)}" placeholder="${esc(tx('fLinkPh'))}"></div>
      <div class="flex flex-wrap gap-2 items-center">${P.map((b, i) => `<span class="mq-file hw-th p-1"><img src="data:image/jpeg;base64,${b}" alt="Ảnh ${i + 1}"><button type="button" class="ib mq-fx w-7 h-7 rounded-8" data-hw="rmpic" data-k="${esc(k)}" data-i="${i}" aria-label="Bỏ ảnh ${i + 1}">${icon.x(14)}</button></span>`).join('')}${keep ? `<span class="mq-file">${icon.clip(13)} ${esc(tx('imgOld', { n: x.img }))}<button type="button" class="ib mq-fx w-7 h-7 rounded-8" data-hw="dropimg" data-k="${esc(k)}" aria-label="Bỏ ảnh đã nộp">${icon.x(14)}</button></span>` : ''}
        ${P.length < 3 ? `<label class="btn btn-sm b-o cursor-pointer relative">${icon.clip(16)} ${esc(tx('fPick'))}<input type="file" class="vh" accept="image/*" multiple data-hwpic="${esc(k)}"></label><small class="muted">${esc(tx('fPickNote'))}</small>` : ''}</div>
      ${ERR[k] ? `<p class="mq-err" role="alert">${esc(ERR[k])}</p>` : ''}
      <div class="row hw-go items-center [&_small]:flex-1 [&_small]:min-w-45"><small class="muted">${esc(tx('privacy'))}</small><span class="row" style="gap:8px">${x && !x.again ? `<button type="button" class="btn b-o" data-hw="cancel" data-id="${esc(t.id)}">${esc(tx('cancel'))}</button>` : ''}<button type="button" class="btn b-r" data-hw="send" data-id="${esc(t.id)}"${busy === k ? ' disabled' : ''}>${esc(tx(x ? 'resend' : 'send'))}</button></span></div></div>`; };
  const lanCu = (x) => (x && x.old && x.old.length && !x.gat ? x.old[x.old.length - 1] : null);
  const ket = (x, last) => (x && x.gat ? `<div class="hw-res flex flex-col gap-1 px-3.5 py-3 rounded-12 bg-[color:var(--card,#fff)]">${x.sc != null ? `<b class="text-20 text-grnI">${esc(tx('score', { diem: num(x.sc), max: num(x.max) }))}</b>` : ''}${x.note ? `<p class="hw-text"><b>${esc(tx('noteOf'))}:</b> ${esc(x.note)}</p>` : ''}<small class="muted">${esc(tx('gradedBy', { ai: x.by || 'The Tutors', luc: when(x.gat) }))}</small></div>` : x ? `<p class="muted">${esc(tx('sentAt', { luc: when(x.at) }))}${last && last.sc != null ? ' · ' + esc(tx('oldTry', { diem: num(last.sc), max: num(last.max) })) : ''}</p>` : '');
  /* Bài đã nộp của bài học đang khóa (khóa hết hạn): xem điểm, nhận xét, bài làm ngay trong hộp thoại, không bắt gia hạn mới xem được */
  hw.xem = (S, t) => { const x = rec(S.id, t.id); if (!x) return; cur = S; if (x.gat) { (st().hwSeen || (st().hwSeen = {}))[key(S.id, t.id)] = x.gat; A.store.save(); }
    const cid = A.courseOfSession(S.id), giaHan = x.again && A.courseAccess(cid) === 'exp';
    A.dialog({ title: esc(t.name), html: `<div class="stack"><div>${tag(state(giaHan ? x : Object.assign({}, x, { again: 0 })))}</div>${ket(x, lanCu(x))}${giaHan ? `<p>${esc(tx('againLock'))}</p>` : ''}${mine(x)}</div>`, ok: giaHan ? esc(A.uiTx('expRenewBtn')) : esc(tx('dong')), cancel: giaHan ? esc(tx('dong')) : '' }).then((ok) => { if (ok && giaHan) A.showShop(cid); }); };
  const taskRow = (S, t) => { const x = rec(S.id, t.id), k = key(S.id, t.id), s = state(x), u = safe(t.url), edit = !x || x.again || OPEN[k];
    const last = lanCu(x);
    return `<li class="hw-it hw-task items-start"><span class="hw-ic" aria-hidden="true">${icon.pen(18)}</span><div class="hw-tx flex-1 min-w-0 flex flex-col gap-2"><div class="hw-h flex flex-wrap gap-2 items-center justify-between"><b>${esc(t.name)}</b>${tag(s)}</div>${t.text ? `<p class="hw-text">${esc(t.text)}</p>` : ''}${u ? `<p><a class="btn btn-sm b-o" href="${esc(u)}" target="_blank" rel="noopener">${esc(tx('openTask'))}</a></p>` : ''}
      ${ket(x, last)}
      ${x ? mine(x) : ''}${x && x.gat && !x.again && draft(k).lost ? `<div class="hw-res flex flex-col gap-1 px-3.5 py-3 rounded-12 bg-[color:var(--card,#fff)]"><p>${esc(tx('eLost'))}</p><p class="hw-text">${esc([draft(k).text, draft(k).link].filter(Boolean).join('\n'))}</p><div><button type="button" class="btn btn-sm b-o" data-hw="cancel" data-id="${esc(t.id)}">${esc(tx('lostOk'))}</button></div></div>` : ''}${edit ? form(S, t, x) : !x.gat ? `<div><button type="button" class="btn btn-sm b-o" data-hw="edit" data-id="${esc(t.id)}">${esc(tx('edit'))}</button></div>` : ''}</div></li>`; };
  const inner = (S) => { const D = docs(S), T = tasks(S);
    return `<p class="muted">${esc(tx(T.length ? 'sub' : 'subDocs'))}</p>${D.length ? `<div class="hw-g"><h3>${esc(tx('docs'))}</h3>${!guest() ? `<p class="muted hw-dn">${esc(tx('docNote'))}</p>` : ''}<ul class="[list-style:none] m-0 p-0 flex flex-col gap-2.5">${D.map((d) => docRow(S, d)).join('')}</ul></div>` : ''}${T.length ? `<div class="hw-g"><h3>${esc(tx('tasks'))}</h3><ul class="[list-style:none] m-0 p-0 flex flex-col gap-2.5">${T.map((t) => taskRow(S, t)).join('')}</ul></div>` : ''}`; };
  const typing = () => { const f = document.activeElement, b = document.getElementById('hw-box'); return !!(f && b && b.contains(f) && /^(TEXTAREA|INPUT)$/.test(f.tagName)); };
  const redraw = () => { if (hw.onNav) hw.onNav(); /* mục cuối buổi ở mục lục (next/man/bai-hoc/MucLuc.tsx) */ const b = document.getElementById('hw-box'); if (!b || !cur) return; const f = document.activeElement, id = f && b.contains(f) ? f.id : '', a = id && f.selectionStart; const op = [...b.querySelectorAll('details[open]')].map((d) => d.dataset.hwm); const picks = [...b.querySelectorAll('[data-hwpic]')]; b.innerHTML = inner(cur); /* đang mở hộp chọn ảnh mà thẻ vẽ lại (tự cập nhật trạng thái): giữ đúng ô chọn cũ, không thì ảnh vừa chọn rơi mất */ b.querySelectorAll('[data-hwpic]').forEach((n) => { const o = picks.find((x) => x.dataset.hwpic === n.dataset.hwpic); if (o) { o.disabled = n.disabled; n.replaceWith(o); } }); op.forEach((t) => { const d = b.querySelector(`details[data-hwm="${CSS.escape(t)}"]`); if (d) d.open = true; }); if (id) { const n = document.getElementById(id); if (n) { n.focus({ preventScroll: true }); if (a != null) try { n.setSelectionRange(a, a); } catch (e) { /* ô link */ } } } };
  /* Lấy trạng thái mới từ máy chủ: khi mở trang cuối buổi, và một lần sau khi mở app nếu có bài đang chờ chấm */
  const pull = (quiet) => { if (guest() || A.PV || !api() || Date.now() - lastMy < 30000) return; lastMy = Date.now(); const s0 = seq;
    send('my', { uid: A.mq.uid() }).then((r) => { if (!r.ok || !Array.isArray(r.list)) return; if (s0 !== seq || busy) { lastMy = 0; return setTimeout(() => pull(quiet), 1500); } const old = mem().l, l = {}; let nw = null; r.list.forEach((x) => { const k = key(x.sid, x.tid); l[k] = x; const o = old[k]; if (o && x.k === 't' && x.gat && x.gat !== o.gat) nw = x; });
      const same = JSON.stringify(old) === JSON.stringify(l); st().hw = { at: Date.now(), l }; A.store.save();
      if (!same) { if (typing()) document.getElementById('hw-box').addEventListener('focusout', () => setTimeout(() => { if (!busy) redraw(); }, 400), { once: true }); else redraw(); if (/^#\/(bai-giao)?$/.test(A.loc.hash || '#/') && !document.querySelector('.dlg-back')) A.rerenderView(); } /* đang gõ thì chờ rời ô, không thay ô nhập dưới tay */
      if (nw && !(quiet && cur && document.getElementById('hw-box'))) A.toast(tx(nw.again ? 'againNew' : 'gradedNew', { ten: nw.tt }), { type: 'ok', sticky: true, key: 'hw', action: { label: tx('view'), fn: () => hw.go(nw.sid, nw.tid) } }); }); };
  hw.go = (sid, tid) => { const S = A.findSession(sid); if (!S) return; if (!A.sessionOpen(A.courseOfSession(sid), sid)) { const t = tasks(S).find((x) => x.id === tid), mo = () => { if (t) hw.xem(S, t); }; if (/^#\/bai-giao/.test(A.loc.hash)) mo(); else { A.loc.hash = A.url.homework(); setTimeout(mo, 350); } return; } /* bài học đã khóa: sang trang Bài thầy giao, mở luôn hộp xem điểm của bài đó */ A.store.lesson(sid).part = S.parts.length; A.store.save(); const u = A.url.lesson(sid, S.parts.length); if (A.loc.hash === u) A.rerenderView(); else A.loc.hash = u; setTimeout(() => { const b = document.getElementById('hw-box'); if (b) b.scrollIntoView({ block: 'start' }); }, 500); };
  hw.card = (S) => { if (!has(S)) return ''; cur = S; setTimeout(() => { if (document.getElementById('hw-box') && !guest() && !A.PV) seen(S); }, 1500); setTimeout(pull, 0, true); return `<section class="card pad stack hw" id="hw-box" aria-label="${esc(hw.name(S))}" data-tour-at="homework">${inner(S)}</section>`; };
  /* Bài vừa chấm mà học viên chưa mở xem: ô ở Trang chủ nhắc (views/hub.js), không để điểm nằm im trong mục Bài thầy giao. Đã xem = đã mở phần bài giao của buổi đó */
  hw.fresh = () => { if (guest() || !A.store) return []; const s = st().hwSeen || {}; return Object.values(mem().l).filter((x) => x && x.k === 't' && x.gat && s[key(x.sid, x.tid)] !== x.gat && Date.now() - (+x.gat || Date.parse(x.gat) || 0) < 14 * 864e5 && A.findSession(x.sid)).sort((a, b) => +new Date(b.gat) - +new Date(a.gat)); };
  const seen = (S) => { let n = 0; const s = st().hwSeen || (st().hwSeen = {}); tasks(S).forEach((t) => { const x = rec(S.id, t.id); if (x && x.gat && s[key(S.id, t.id)] !== x.gat) { s[key(S.id, t.id)] = x.gat; n++; } }); if (n) A.store.save(); };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-hwgo]'); if (b) { e.preventDefault(); hw.go(b.dataset.hwgo, b.dataset.hwt); } });
  hw.cids = () => [...new Set(Object.values(mem().l).map((x) => x && x.cid).filter(Boolean))];
  hw.rec = rec; hw.pull = pull; /* trang Bài thầy giao (views/hub.js) */
  /* Tên mục cuối buổi: '' = buổi không có tài liệu, bài giao */
  hw.name = (S) => (!has(S) ? '' : tx(!tasks(S).length ? 'titleD' : docs(S).length ? 'title' : 'titleT'));
  /* Trạng thái mục cuối buổi: { left: còn việc phải làm, t: chữ, c: màu nhãn }; null = buổi không có gì. Chỉ bài giao chưa nộp mới là việc còn nợ (nhãn vàng, đỏ); tài liệu chưa mở và khách chưa đăng nhập thì nhãn thường */
  hw.nav = (S) => { if (!has(S)) return null; const T = tasks(S), X = T.map((t) => rec(S.id, t.id)), n = (f) => X.filter(f).length, o = (left, k, c, v) => ({ left, t: tx(k, { n: v, t: T.length }), c });
    if (!T.length) { const d = docs(S).filter((x) => !rec(S.id, x.id)).length; return d ? o(false, 'navDocsN', 'blu', d) : o(false, 'navGot', 'grn'); }
    if (guest()) return o(false, 'navGuest', 'blu', T.length);
    const ag = n((x) => x && x.again), no = n((x) => !x); return ag ? o(true, 'navAgainN', 'red', ag) : no ? o(true, 'navTodo', 'amb', no) : X.every((x) => x.gat) ? o(false, 'navDone', 'grn') : o(false, 'navSent', 'blu'); };

  /* Ảnh: thu nhỏ cho tới khi vừa một ô lưu của máy chủ (270.000 ký tự base64) */
  const shrink = (file) => new Promise((ok, no) => { const url = URL.createObjectURL(file), im = new Image(); im.onerror = () => { URL.revokeObjectURL(url); no(new Error('img')); };
    im.onload = () => { let out = ''; /* giới hạn theo chiều ngang: chữ trong ảnh dài vẫn đọc được */ for (const [m, q] of [[1400, .7], [1200, .65], [1100, .55], [900, .5], [800, .42], [700, .35]]) { const r = Math.min(1, m / im.width, 12000 / im.height), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * r)); c.height = Math.max(1, Math.round(im.height * r)); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); out = c.toDataURL('image/jpeg', q).split(',')[1] || ''; if (out && out.length <= 268000) break; } URL.revokeObjectURL(url); if (out && out.length <= 270000) ok(out); else no(new Error('long')); }; im.src = url; });
  const errOf = (r) => (r.error === 'net' ? tx('eNet') : /\s/.test(r.error || '') ? r.error : r.error === 'busy' ? tx('eNet') : tx('eOld'));
  const base = (S, t) => Object.assign(who(), { sid: S.id, cid: (A.courseOfSession && A.courseOfSession(S.id)) || '', bt: 'Bài ' + S.no + ' · ' + (S.title || ''), tid: t.id, tt: t.name });
  const recv = (S, d) => { if (rec(S.id, d.id) || A.PV || (A.auth && A.auth.trial)) return; send('recv', base(S, d)).then((r) => { if (r.ok && r.x) { put(r.x); redraw(); } else A.toast(tx('eDoc'), { type: 'err' }); }); };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-hw]'); if (!b || !cur) return; const a = b.dataset.hw, S = cur, id = b.dataset.id, k = key(S.id, id);
    if (a === 'open' || a === 'recv') { const d = docs(S).find((x) => x.id === id); if (d) recv(S, d); return; } /* link vẫn mở thẻ mới như thường */
    e.preventDefault(); e.stopPropagation();
    if (a === 'edit') { const x = rec(S.id, id), D = draft(k); if (!D.text && !D.link) { D.text = x.text || ''; D.link = x.link || ''; } OPEN[k] = 1; return redraw(); }
    if (a === 'cancel') { delete OPEN[k]; delete ERR[k]; delete PIC[k]; delete st().hwD[k]; A.store.save(); return redraw(); }
    if (a === 'dropimg') { draft(b.dataset.k).drop = 1; A.store.save(); return redraw(); }
    if (a === 'rmpic') { PIC[b.dataset.k].splice(+b.dataset.i, 1); return redraw(); }
    if (a === 'send') { if (busy) return; const t = tasks(S).find((x) => x.id === id), D = draft(k), x = rec(S.id, id), P = PIC[k] || [], text = D.text.trim(), link = D.link.trim(), keep = !!(x && x.img && !P.length && !D.drop); if (!t) return;
      ERR[k] = !text && !link && !P.length && !keep ? tx('eEmpty') : link && !/^https?:\/\/\S+$/i.test(link) ? tx('eLink') : x && !P.length && !D.drop && text === (x.text || '').trim() && link === (x.link || '') ? tx('eSame') : ''; if (ERR[k]) return redraw();
      if (A.thuGui && A.thuGui()) return; if (A.PV) return A.toast('Đang xem trước, bài không được gửi.');
      busy = k; b.closest('.hw-form').querySelectorAll('textarea,input,.mq-fx').forEach((i) => { i.disabled = true; }); A.busyBtn(send('send', Object.assign(base(S, t), { de: t.text || '', text, link, imgs: P, keep: keep ? '1' : '' })).then((r) => { busy = ''; if (r.x && (r.ok || r.error === 'done')) { put(r.x); delete OPEN[k]; delete PIC[k]; if (r.ok) delete st().hwD[k]; else D.lost = 1; A.store.save(); if (r.ok) A.toast(tx('sentOk'), 'ok'); } else ERR[k] = errOf(r); redraw(); }), b); }
  }, true);
  document.addEventListener('input', (e) => { const d = e.target.dataset || {}; if (!d.hwf) return; draft(d.k)[d.hwf] = e.target.value; clearTimeout(hw._t); hw._t = setTimeout(() => A.store.save(), 400); });
  document.addEventListener('change', (e) => { const k = e.target.dataset && e.target.dataset.hwpic; if (!k) return; const F = [...e.target.files].slice(0, 3 - (PIC[k] || []).length); e.target.value = ''; /* chọn lại đúng ảnh vừa xóa vẫn nhận */ ERR[k] = ''; Promise.all(F.map((f) => shrink(f).catch((er) => { ERR[k] = tx(er && er.message === 'long' ? 'eLong' : 'eImg'); return ''; }))).then((L) => { PIC[k] = (PIC[k] || []).concat(L.filter(Boolean)).slice(0, 3); redraw(); }); });
  document.addEventListener('toggle', (e) => { const d = e.target; if (!d.dataset || !d.dataset.hwm || !d.open || !cur) return; const x = rec(cur.id, d.dataset.hwm), b = d.querySelector('.hw-imgs'); if (x && b) loadImgs(b, x, { uid: A.mq.uid() }); }, true);
  /* Đang chờ chấm: hỏi lại khi quay lại tab và mỗi phút */
  const waits = () => Object.values(mem().l).some((x) => x && x.k === 't' && (!x.gat || x.again || Date.now() - (+x.gat || Date.parse(x.gat) || 0) < 6048e5)); /* vừa chấm trong 7 ngày: Mentor có thể sửa điểm hay cho nộp lại */
  document.addEventListener('visibilitychange', () => { if (!document.hidden && A.store && waits()) pull(true); });
  setInterval(() => { if (!document.hidden && A.store && waits()) pull(true); }, 60000);
  /* Mở app: có bài đang chờ chấm thì hỏi máy chủ một lần */
  setTimeout(() => { if (A.store && Object.values(mem().l).some((x) => x && x.k === 't')) pull(); }, 5000);
})(window.App);
