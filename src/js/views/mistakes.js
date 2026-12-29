/* Sổ câu sai: gom mọi câu làm sai trong các buổi học về MỘT chỗ.
   - Ghi lại khi làm bài (màn học gọi A.mistakes.record): đáp án đã chọn, trạng thái còn sai / đã hiểu / đã làm lại đúng.
   - Ba lối vào cùng một dữ liệu: ngăn Sổ tay trong buổi (tab Sổ câu sai), dòng nhắc ở trang Tự đánh giá, trang toàn khóa #/khoa-hoc/<khóa>/so-cau-sai.
   - Bài Viết, Nói, Flashcard là tự chấm nên không đưa vào. */
(function (A) {
  const { esc, icon, store } = A;
  const SOFT = ['cards', 'speak', 'write'];
  const lessonOf = (sid) => store.get().lessons[sid] || {};
  const book = (sid) => { const L = store.lesson(sid); return (L.wrong = L.wrong || {}); };

  /* Đáp án học viên đã chọn, dạng chữ để hiện lại trong sổ */
  /* Câu sai trong bài nhiều câu: đã trả lời mà chưa đúng. Câu để trống là chưa làm, không phải câu sai */
  const lam = (q, s) => !!s && (A.qt.done(q, s) || A.qt.filled(q, s) > 0);
  const saiCua = (q, X) => (q.qs || []).map((c, i) => i).filter((i) => lam(q.qs[i], X[i]) && !A.qt.grade(q.qs[i], X[i]));
  A.mistakes = {
    record(sid, pi, gi, q, right, G, some, pt) { /* some: đạt mốc nhưng còn câu con sai; pt = [số ý đúng, tổng ý] khi đúng một phần */
      if (!q || SOFT.includes(q.kind)) return;
      const W = book(sid), k = pi + ':' + gi, e = W[k];
      if (right && !some) { if (e && e.st === 'open') { e.st = 'fixed'; e.t = Date.now(); } return; }
      let u = '';
      if (A.qt && A.qt.owns(q.kind)) u = A.qt.userText(q, G.x);
      else if (q.kind === 'mc' || q.kind === 'theory' || q.kind === 'dialogue') u = q.opts[G.picked];
      else if (q.kind === 'order') u = G.sel.map((i) => q.bank[i]).join(' ');
      else if (q.kind === 'type') u = G.typed;
      else if (q.kind === 'match') u = 'Nối đúng ' + (pt ? pt[0] : 0) + '/' + q.pairs.length + ' cặp';
      const x = q.kind === 'passage' && G.x && G.x.sub ? { x: JSON.parse(JSON.stringify(G.x.sub)) } : {}; /* bài nhiều câu: giữ lựa chọn từng câu để sổ hiện đúng câu nào sai */
      const w = q.kind === 'passage' && G.x && G.x.sub ? saiCua(q, G.x.sub).length : 1; /* số câu sai trong bài, để mọi chỗ đếm theo câu */
      W[k] = { u, ...x, st: 'open', t: Date.now(), n: ((e && e.n) || 0) + 1, ...(w > 1 ? { w } : {}), ...(right ? { some: 1 } : {}), ...(pt ? { pt } : {}) };
    }
  };

  /* Danh sách câu sai của một buổi. Câu sai từ trước khi có sổ (chưa ghi đáp án) vẫn được đưa vào. */
  const items = (S) => {
    const L = lessonOf(S.id), W = L.wrong || {}, P = L.parts || {}, out = [];
    S.parts.forEach((p, pi) => p.pages.forEach((q, gi) => {
      if (SOFT.includes(q.kind)) return;
      const k = pi + ':' + gi, e = W[k], r = ((P[pi] || {}).res || {})[gi];
      const bo = ((P[pi] || {}).qb || {})[gi], sw = ((P[pi] || {}).qw || {})[gi]; let st = e ? e.st : r === false && !(bo && !sw) ? 'open' : null; if (e && st === 'open' && e.x && q.qs && e.x.length === q.qs.length && !saiCua(q, e.x).length) st = null; /* chỉ còn câu để trống */
      if (st === 'open' && r === true && !(e && e.some) && !(sw && sw.length)) st = 'fixed'; /* bài nhiều câu đạt mốc mà còn câu sai: câu đó vẫn ở trong sổ */
      if (st) out.push({ S, pi, gi, q, p, k, st, x: e ? e.x : null, w: (e && e.w) || 0, u: e ? e.u : null, pt: e ? e.pt : null, n: e ? e.n : 1 });
    }));
    return out;
  };
  const openOf = (S) => items(S).filter((x) => x.st === 'open');
  A.mistakes.items = items;
  /* Đơn vị là CÂU, khớp màn cuối bài: số câu sai ghi lúc kiểm tra (w); bài làm trước 22/12/2026 chưa ghi thì suy từ từng câu, số ý đúng, rồi "Sai câu 1, 3" */
  const qn = (it) => { const Q = it.q.qs || []; if (it.q.kind === 'passage' && it.x && Q.length && it.x.length === Q.length) return Math.max(1, saiCua(it.q, it.x).length); if (it.w) return it.w; if (it.q.kind !== 'passage' || !Q.length) return 1; if (it.pt) return Math.max(1, it.pt[1] - it.pt[0]); return Math.max(1, (String(it.u || '').match(/\d+/g) || []).length); };
  const sum = (L) => L.reduce((n, x) => n + qn(x), 0); A.mistakes.sum = sum; A.mistakes.qn = qn;
  A.mistakes.count = (S) => sum(openOf(S));
  A.mistakes.total = (cid) => (cid ? A.sessionsOf(cid) : A.sessionsOf(A.myCourse() || A.MAIN_COURSE)).reduce((n, S) => n + sum(openOf(S)), 0);

  const answerText = (q) => (A.qt && A.qt.owns(q.kind) ? A.qt.answerText(q) : q.kind === 'match' ? q.pairs.map((x) => x[0] + ' – ' + x[1]).join(' · ') : q.opts ? q.opts[q.a] : q.a || '');
  const prompt = (q) => (q.kind === 'theory' || q.kind === 'dialogue' ? q.p || q.instr : q.p || q.instr || '');

  /* Bài nhiều câu (đọc, nghe một đoạn): hiện từng câu sai với đề, câu đã chọn, đáp án, giải thích như Sổ câu sai của Luyện tập.
     Bản ghi cũ chưa có lựa chọn từng câu thì lấy số câu trong chữ "Sai câu 1, 3" */
  const gap = (s) => esc(String(s || '').replace(/\{\{[^}]*\}\}/g, '____').replace(/\[\[|\]\]/g, ''));
  /* Câu chỉ có ô chọn hay đoạn nghe, không có chữ riêng (bộ câu nghe cùng yêu cầu): không in dòng "____" trống */
  const coChu = (s) => /[\p{L}\d]/u.test(String(s || '').replace(/\{\{[^}]*\}\}/g, ''));
  /* Các câu sai trong một mục của sổ; số câu ghi ra là số trên dãy ô ở màn học */
  const badOf = (it) => { const Q = it.q.qs || [], X = it.x && it.x.length === Q.length ? it.x : null, old = String(it.u || '').match(/\d+/g) || []; return Q.map((q, i) => i).filter((i) => (X ? lam(Q[i], X[i]) && !A.qt.grade(Q[i], X[i]) : !old.length || old.includes(String(i + 1)))); };
  const subs = (it) => {
    const Q = it.q.qs || [], X = it.x && it.x.length === Q.length ? it.x : null, so = (i) => A.sttMan(it.p, it.gi, i);
    return badOf(it).map((i) => { const q = Q[i], done = X && A.qt.done(q, X[i]), u = X ? (done ? A.qt.userText(q, X[i]) : '') : null;
      return `<div class="flex flex-col gap-1.5 px-0 py-3 [border-top:1px_solid_var(--line)] [&:first-of-type]:[border-top:0]"><div class="font-bold text-[15.5px] -mt-0.5">${prompt(q) ? `${so(i)}. ${esc(prompt(q))}` : `Câu ${so(i)}`}</div>${coChu(q.s) ? `<div class="mt-1.5 px-2.5 py-2 rounded-8 bg-soft text-[14.5px]">${gap(q.s)}</div>` : ''}<div class="ws-ans">${u != null ? `<span class="ws-u inline-flex items-center gap-1.25 text-[color:var(--bad,#E03131)] [&_s]:whitespace-pre-line">${icon.x(14)} ${u ? `Bạn chọn: <s>${esc(u)}</s>` : 'Bạn chưa làm'}</span>` : ''}</div><details class="[&>summary]:cursor-pointer [&>summary]:font-semibold [&>summary]:min-h-7"><summary>${esc(A.uiTx('wsKey'))}</summary><span class="ws-a inline-flex items-center gap-1.25 text-grnI [&_b]:whitespace-pre-line">${icon.check(14)} <b>${esc(answerText(q))}</b></span>${q.ex ? `<p class="mx-3 mt-1.5 mb-0 text-[13.5px] text-ink2">${esc(q.ex)}</p>` : ''}${q.audio && q.script ? `<p class="mx-3 mt-1.5 mb-0 text-[13.5px] text-ink2 ws-lt">${esc(A.uiTx('lsScXem'))}: ${esc(q.script)}</p>` : ''}</details></div>`; }).join('');
  };
  const srcText = (q) => { const T = q.passage && q.passage.text ? q.passage.text : q.text; const L = Array.isArray(T) ? T : T ? [T] : []; return L.length ? `<details class="ws-ctx flex-[1_1_100%] border border-line rounded-10 bg-soft"><summary>${icon.book ? icon.book(14) : ''} Xem đoạn văn</summary><div class="ws-ctx-b px-3 pt-0 pb-2.5 text-14 leading-[1.6] whitespace-pre-line max-h-[44vh] overflow-auto [&_p]:mx-0 [&_p]:my-1.5">${L.map((p) => `<p>${esc(typeof p === 'string' ? p : p.t || '')}</p>`).join('')}</div></details>` : ''; };

  /* Bài đọc, bài nghe nhiều câu: dòng tiêu đề là câu sai đầu tiên, không phải lời dặn giờ làm bài */
  const dauSai = (it) => { const Q = it.q.qs || [], X = it.x && it.x.length === Q.length ? it.x : null, i = Q.findIndex((q, k) => (X ? lam(q, X[k]) && !A.qt.grade(q, X[k]) : (String(it.u || '').match(/\d+/g) || []).includes(String(k + 1)))), q = Q[i]; return q ? `Câu ${A.sttMan(it.p, it.gi, i)}: ${String((coChu(q.s) && q.s) || prompt(q) || prompt(it.q)).replace(/\{\{[^}]*\}\}/g, '____').replace(/\[\[|\]\]/g, '')}` : ''; };

  /* Một câu trong sổ: câu đầu mở sẵn, các câu sau thu gọn (bấm để mở) */
  A.mistakes.card = (it, open, where) => {
    const { S, pi, gi, q, p, st } = it, id = S.id + ':' + pi + ':' + gi;
    const nq = qn(it), meta = `${where === 'all' ? 'Bài ' + S.no + ' · ' : ''}Phần ${pi + 1}${A.partType(p) ? ' · ' + esc(A.partType(p)) : ''} · ${nq > 1 ? `${nq} câu` : `Câu ${A.sttMan(p, gi, badOf(it)[0])}`}`;
    const badge = st === 'open' ? (it.pt ? `<span class="text-12 font-bold text-amb bg-ambT px-2 py-0.5 rounded-full">${esc(A.uiTx('ptBook', { dung: it.pt[0], tong: it.pt[1] }).replace(/ ý$/, q.kind === 'passage' ? ' câu' : ' ý'))}</span>` : '') + (it.n > 1 ? `<span class="text-12 font-bold text-redI bg-redT px-2 py-0.5 rounded-full">Sai ${it.n} lần</span>` : '') : `<span class="inline-flex items-center gap-1 text-12 font-bold text-grnI bg-grnT px-2 py-0.5 rounded-full">${icon.check(13)} ${st === 'got' ? 'Đã hiểu' : 'Đã làm lại đúng'}</span>`;
    const body = `<div class="font-bold text-[15.5px] -mt-0.5">${esc(prompt(q))}</div>${q.ctx ? `<div class="mt-1.5 px-2.5 py-2 rounded-8 bg-soft text-[14.5px]">${esc(q.ctx)}</div>` : ''}${q.s ? `<div class="mt-1.5 px-2.5 py-2 rounded-8 bg-soft text-[14.5px]">${esc(String(q.s).replace(/\{\{[^}]*\}\}/g, '____').replace(/\[\[|\]\]/g, ''))}</div>` : ''}
      ${q.kind === 'passage' && (q.qs || []).length && subs(it) ? srcText(q) + subs(it) : `<div class="ws-ans">${it.u != null && it.u !== '' ? `<span class="ws-u inline-flex items-center gap-1.25 text-[color:var(--bad,#E03131)] [&_s]:whitespace-pre-line">${icon.x(14)} ${it.pt || q.kind === 'passage' ? `Bạn làm: ${esc(it.u)}` : `Bạn chọn: <s>${esc(it.u)}</s>`}</span>` : ''}</div><details class="[&>summary]:cursor-pointer [&>summary]:font-semibold [&>summary]:min-h-7"><summary>${esc(A.uiTx('wsKey'))}</summary><span class="ws-a inline-flex items-center gap-1.25 text-grnI [&_b]:whitespace-pre-line">${icon.check(14)} <b>${esc(answerText(q))}</b></span>${q.ex ? `<p class="mx-3 mt-1.5 mb-0 text-[13.5px] text-ink2">${esc(q.ex)}</p>` : ''}</details>`}
      <div class="flex flex-wrap gap-1.5 mx-3 mt-2.5 mb-3"><button class="btn btn-sm b-o" data-mk="redo:${id}" data-tour-at="ws-redo">${icon.redo(15)} ${nq > 1 ? 'Làm lại các câu này' : 'Làm lại câu này'}</button>${st === 'open' ? `<button class="btn btn-sm b-o" data-mk="got:${id}">${icon.check(15)} Đã hiểu</button>` : `<button class="btn btn-sm b-o" data-mk="reopen:${id}">Đưa lại vào danh sách</button>`}${A.askBtn(`data-mk="ask:${id}"`)}</div>`;
    return `<details class="ws-card${st === 'open' ? '' : ' done'}"${open ? ' open' : ''}><summary><span class="ws-meta text-[12.5px] text-mute font-semibold">${meta}</span>${badge}<span class="ws-sq [flex-basis:100%] font-semibold text-[14.5px] overflow-hidden text-ellipsis whitespace-nowrap">${esc((q.kind === 'passage' && dauSai(it)) || q.s || (q.kind === 'theory' && q.title ? q.title + ' · ' + prompt(q) : prompt(q)))}</span></summary>${body}</details>`;
  };

  /* Khung danh sách dùng chung cho ngăn Sổ tay và trang toàn khóa: lọc theo kỹ năng và trạng thái */
  A.mistakes.listHTML = (list, f, where) => {
    const open = list.filter((x) => x.st === 'open'), done = sum(list) - sum(open);
    if (!list.length) return `<div class="ws-empty flex flex-col items-center text-center gap-1.5 px-0 py-3 text-mute text-14">${A.cam ? A.cam('happy', 64) : ''}<p>Chưa có câu sai nào${where === 'all' ? '' : ' trong bài này'}. Khi bạn làm bài, câu sai sẽ tự được lưu vào đây.</p></div>`;
    const names = []; list.forEach((x) => { if (!names.includes(x.p.name)) names.push(x.p.name); });
    const pool = f.st === 'done' ? list.filter((x) => x.st !== 'open') : open, sks = names.filter((n) => n === f.sk || pool.some((x) => x.p.name === n)); /* phần không có câu nào thì không hiện ô lọc */
    const shown = pool.filter((x) => f.sk === 'all' || x.p.name === f.sk);
    const chip = (k, v, label, n) => `<button class="ws-chip" data-mkf="${k}:${esc(v)}" aria-pressed="${f[k] === v}">${label} <i>${n}</i></button>`;
    return `<div class="ws-f">${chip('st', 'open', 'Còn sai', sum(open))}${chip('st', 'done', 'Đã xong', done)}</div>
      ${sks.length > 1 ? `<div class="ws-f">${chip('sk', 'all', 'Tất cả', sum(pool))}${sks.map((n) => chip('sk', n, esc(n), sum(pool.filter((x) => x.p.name === n)))).join('')}</div>` : ''}
      ${shown.length ? `<div class="ws-list flex flex-col gap-2">${shown.map((x, i) => A.mistakes.card(x, i === 0, where)).join('')}</div>` : `<p class="muted ws-none text-[12.5px] text-mute m-0">${f.st === 'open' ? 'Không còn câu sai nào ở mục này. Giỏi lắm!' : 'Chưa có câu nào ở mục này.'}</p>`}
      ${f.st === 'open' && shown.length ? '<p class="text-[12.5px] text-mute m-0">Khi bạn bấm “Đã hiểu” hoặc làm lại đúng, câu đó sẽ chuyển sang mục Đã xong.</p>' : ''}`;
  };

  /* Làm lại: đưa học viên vào đúng câu trong buổi học; nhiều câu thì chạy lần lượt qua các phần */
  A.mistakes.redo = (sid, keys) => {
    const S = A.findSession(sid); if (!S || !keys.length) return;
    const L = store.lesson(sid); if (!L.parts || Array.isArray(L.parts)) L.parts = {};
    const q = keys.map((k) => k.split(':').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    q.forEach(([pi]) => { const ps = (L.parts[pi] = L.parts[pi] || { qi: 0, res: {}, streak: 0, best: 0, done: false }); Object.assign(ps, { streak: 0, redo: null }); });
    /* Bài nhiều câu: chỉ mở các câu còn sai, sửa đúng câu nào thì sổ bớt câu đó */
    items(S).filter((x) => keys.includes(x.k) && x.st === 'open' && A.nhieuCau(x.q)).forEach((x) => { const w = badOf(x), ps = L.parts[x.pi]; if (w.length) (ps.rq = ps.rq || {})[x.gi] = w; });
    const [pi, gi] = q.shift();
    const nQ = sum(items(S).filter((x) => keys.includes(x.k))); if (!L.redoN) L.back = [+L.part || 0]; L.redoQ = q.length ? q : null; L.redoN = q.length + 1; L.redoAt = 1; L.redoT = nQ; L.redoI = 1;
    L.part = pi; L.parts[pi].qi = gi; L.parts[pi].si = ((L.parts[pi].rq || {})[gi] || [0])[0]; store.get().lastLesson = sid; store.save();
    const h = A.url.lesson(sid, pi);
    if (A.loc.hash === h) window.dispatchEvent(new HashChangeEvent('hashchange')); else A.loc.hash = h;
    A.toast(nQ > 1 ? 'Làm lại ' + nQ + ' câu sai' : 'Làm lại câu sai');
  };

  /* Bấm trong sổ (cả ngăn bên phải lẫn trang toàn khóa) */
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-mk]'); if (!b) return;
    const [act, sid, pi, gi] = b.dataset.mk.split(':'), k = pi + ':' + gi, S = A.findSession(sid); if (!S) return;
    if (act === 'all') { A.mistakes.redo(sid, openOf(S).map((x) => x.k)); return; }
    if (act === 'redo') { A.mistakes.redo(sid, [k]); return; }
    const W = book(sid);
    if (act === 'got') { W[k] = Object.assign(W[k] || { u: null, n: 1 }, { st: 'got', t: Date.now() }); A.toast('Đã chuyển sang mục Đã xong'); }
    else if (act === 'reopen') { W[k] = Object.assign(W[k] || { u: null, n: 1 }, { st: 'open', t: Date.now() }); }
    else if (act === 'ask') {
      const q = ((S.parts[pi] || {}).pages || [])[gi] || {}, u = (W[k] || {}).u, opt = (i) => (q.opts && i != null && q.opts[i] != null ? 'ABCD'[i] + '. ' + q.opts[i] : '');
      A.mentorAsk({ where: `Bài ${S.no} · Phần ${+pi + 1} (${S.parts[pi].name}) · Hoạt động ${+gi + 1}`, part: S.parts[pi].name, q: [q.p || q.instr || '', q.s || q.ctx || ''].filter(Boolean).join(' · '), mine: u || '', right: opt(q.a) });
      return;
    }
    store.save();
    if (!b.closest('.nt') && A.rerenderView) A.rerenderView();
  }, true);

  /* Trang cả kỳ thi (lọc theo bài, kỹ năng, trạng thái): next/man/hoc-vien/SoCauSai.tsx */
})(window.App);
