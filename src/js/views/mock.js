/* Thi thử VSTEP bậc 3-5: đủ 4 kỹ năng, đồng hồ từng phần, nghe 1 lần, nộp bài, quy đổi điểm, giữ bài khi F5 */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.views = A.views || {};
  /* Giờ làm từng phần lấy từ Cấu trúc đề VSTEP (admin › Thông tin kỳ thi); số trong code chỉ là dự phòng */
  const SEC0 = [
    { k: 'listening', name: 'Nghe', mins: 40, n: 35 },
    { k: 'reading', name: 'Đọc', mins: 60, n: 40 },
    { k: 'writing', name: 'Viết', mins: 60, n: 2 },
    { k: 'speaking', name: 'Nói', mins: 12, n: 3 }
  ];
  const SECS = new Proxy(SEC0, { get: (t, p) => { const x = t[p]; return x && typeof x === 'object' && x.k ? Object.assign({}, x, { mins: A.formatMins(A.VSTEP_FORMAT, x.k, x.mins) }) : x; } });
  const KEY = (id) => 'itts-mock-' + id;
  const half = (x) => Math.round(x * 2) / 2;
  A.mockBand = (s) => A.vstepLevel(s);

  /* Đảo thứ tự phương án cố định theo đề + câu để đáp án phân bố đều A–D */
  function seeded(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }
  function mix(item, seed) {
    const r = seeded(seed), idx = [0, 1, 2, 3].slice(0, item.opts.length);
    const num = (o) => parseFloat(String(o).replace(/[^\d.]/g, ''));
    if (item.opts.every((o) => /^\d/.test(o))) idx.sort((x, y) => num(item.opts[x]) - num(item.opts[y]));
    else for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    item.opts = idx.map((k) => item.opts[k]); item.a = idx.indexOf(item.a); return item;
  }
  /* Danh sách câu Nghe theo thứ tự 1–35 */
  function listenItems(T) {
    const out = [];
    T.L.p1.forEach((q, i) => out.push({ part: 1, g: 'p1-' + i, audio: q[0], q: q[1], opts: q[2], a: q[3], ex: q[4] }));
    T.L.p2.forEach((c, ci) => c.qs.forEach((q) => out.push({ part: 2, g: 'p2-' + ci, q: q[0], opts: q[1], a: q[2], ex: q[3] })));
    T.L.p3.forEach((c, ci) => c.qs.forEach((q) => out.push({ part: 3, g: 'p3-' + ci, q: q[0], opts: q[1], a: q[2], ex: q[3] })));
    return out.map((q, i) => mix(q, T.id + 'L' + i));
  }
  function readItems(T) {
    const out = [];
    T.R.forEach((p, pi) => p.qs.forEach((q) => out.push({ pass: pi, q: q[0], opts: q[1], a: q[2], ex: q[3], para: q[4] })));
    return out.map((q, i) => mix(q, T.id + 'R' + i));
  }
  A.mockItems = { L: listenItems, R: readItems }; /* dùng cho dữ liệu mẫu (src/js/demo.js) */
  /* Bài đang làm dở lưu trên máy; dữ liệu cũ hoặc hỏng thì bỏ qua, làm lại từ đầu */
  const load = (id) => { try { const v = JSON.parse(localStorage.getItem(KEY(id)) || 'null'); return v && typeof v === 'object' && !Array.isArray(v) && Number.isInteger(v.sec) && v.sec >= -1 && v.sec <= SECS.length && Array.isArray(v.left) ? v : null; } catch (e) { return null; } };

  A.views.mocks = () => { let ex = A.pickExam(); return {
    edit: () => '#/soan/thi-thu',
    title: 'Thi thử',
    onClick(b) { if (b.dataset.ex) { ex = b.dataset.ex; A.pickExam(ex); return true; } },
    html() {
      const hist = store.get().tests.filter((t) => t.skill === 'mock');
      const best = (id) => hist.filter((t) => t.id === id && t.score10 != null).reduce((m, t) => Math.max(m, t.score10), -1);
      const exams = A.testExams(A.MOCKS);
      if (!exams.includes(ex)) ex = exams[0] || 'VSTEP';
      const list = A.MOCKS.filter((T) => A.examOf(T) === ex), apt = ex === 'APTIS';
      const FMT = A.examFormat(ex) || [], none = !list.length; /* kỳ thi chưa có đề (TOEIC): vẫn hiện cấu trúc đề, phần danh sách là khối nói rõ vì sao trống */
      const card = (T) => {
        const D = load(T.id), b = best(T.id), a2 = !!T.secs, nS = a2 ? T.secs.length : 4, going = D && D.sec >= 0 && D.sec < nS, secName = going ? (a2 ? A.skMeta(T.secs[D.sec].k).name : SECS[D.sec].name) : '';
        const mins = a2 ? T.secs.reduce((t, x) => t + (x.mins || 0), 0) : 0;
        const lk = !A.guestCan('m', T.id) && !A.testDone('m', T.id); /* đề đã làm vẫn mở lại được */
        const tx = A.uiTx;
        return A.testCard({ id: T.id,
          cls: 'mock-card' + (lk ? ' g-locked' : ''), attr: ' data-tour-at="mock-card"' + (lk ? A.guestLockAttr('more', ex) : ''),
          ico: `<span class="ico mk-no">${icon.timer(18)}</span>`,
          kind: A.testKinds((a2 ? T.secs : SECS).map((x) => x.k)),
          st: going ? 'on' : 'ok', stTx: going ? tx('tcGoing') : A.testBest(b),
          title: T.title, desc: T.theme ? tx('tcTheme', { chude: T.theme }) : '', facts: [a2 ? tx('tcMins', { phut: mins }) : tx('tcFull'), ex === 'TOEIC' && a2 ? tx('tcQs', { n: T.secs.reduce((t, S) => t + S.parts.reduce((n, P) => n + (P.sets || []).reduce((k, s) => k + (s.qs || []).length, 0), 0), 0) }) : a2 ? '' : tx('tcLv'), going && A.testBest(b)], /* số câu từng phần đã có ở bảng cấu trúc đề phía trên */
          foot: lk ? A.guestLockLine(0, ex) : `<div class="tc-acts"><a class="btn btn-sm ${going ? 'b-r' : 'b-o'}" href="${A.url.mock(T.id)}">${esc(going ? tx('tcGo', { phan: secName }) : tx(b >= 0 ? 'tcAgain' : 'tcMock'))}</a></div>`
        });
      };
      const GRP = A.testGroups(list, ex);
      const group = (title, sub, L) => { const gt = A.guestTrim(L, (T) => A.guestCan('m', T.id) || A.testDone('m', T.id)); /* khách: nhóm không có đề mở chỉ còn dòng +N (login.js) */
        return `<section class="stack" style="--n:${Math.max(1, Math.min(L.length, 3))}"><div class="sec-h"><h2>${esc(title)}</h2><span class="muted" style="font-size:14px">${sub && L.length === 1 ? sub.replace(/ · $/, '') : sub + L.length + ' đề'}</span></div>${gt.show.length ? `<div class="grid g-auto">${gt.show.map(card).join('')}</div>` : ''}${A.guestMore(gt.more, '', '', ex, !gt.show.length)}</section>`; };
      /* Mở đầu: đúng một đề nên làm trước (đang thi dở, không thì đề đầu chưa làm của mục tiêu) */
      const can = GRP.reduce((r, g) => r.concat(g.list), []).filter((T) => A.guestCan('m', T.id)), isGo = (T) => { const D = load(T.id); return !!D && D.sec >= 0 && D.sec < (T.secs ? T.secs.length : 4); };
      const rec = can.find(isGo) || can.find((T) => best(T.id) < 0) || can[0], rg = rec && isGo(rec);
      const hero = rec ? A.hz({ mood: 'think', k: `<span>${esc(A.uiTx(rg ? 'hzTestGo' : 'hzTestK'))}</span>`, t: esc(rec.title), s: esc([A.testKinds((rec.secs || SECS).map((x) => x.k)), rec.secs ? A.uiTx('tcMins', { phut: rec.secs.reduce((t, x) => t + (x.mins || 0), 0) }) : A.uiTx('tcFull')].join(' · ')), cta: `<a class="btn b-r" href="${A.url.mock(rec.id)}">${esc(A.uiTx(rg ? 'mixGo' : 'tcMock'))} ${icon.next(18)}</a>` }) : A.pageHead({ title: `Thi thử ${esc(ex)}`, sub: none ? `<p class="ph-sub">${esc((A.UI_TEXT || {}).fmtNoteToeic || '')}</p>` : '' });
      return `${exams.length > 1 ? `<div class="filters" role="group" aria-label="Chọn kỳ thi">${exams.map((e) => `<button data-ex="${e}" aria-pressed="${ex === e}">${e} <small>${A.MOCKS.filter((T) => A.examOf(T) === e).length}</small></button>`).join('')}</div>` : ''}
        ${hero}
        ${none ? '' : A.testNote(ex)}
        <details class="card mk-fmt"><summary><b>${esc(apt ? A.uiTx('mkFmtRut') : (A.UI_TEXT || {}).guestFmt || 'Cấu trúc đề')}</b></summary><div class="card"><div class="table-wrap"><table class="format"><thead><tr><th>Kỹ năng</th><th>Thời gian</th><th>Số phần / câu</th><th>Nội dung</th></tr></thead><tbody>${FMT.map((f) => { const m = A.skMeta(f.skill); return `<tr><td><span class="row" style="justify-content:flex-start;gap:8px;flex-wrap:nowrap"><span class="ico" style="width:32px;height:32px;border-radius:9px;background:${m.tint};color:${m.color}">${icon[m.icon](16)}</span><b>${m.name}</b></span></td><td data-l="Thời gian">${f.time}</td><td data-l="Số phần / câu">${f.parts}</td><td data-l="Nội dung">${esc(f.what)}</td></tr>`; }).join('')}</tbody></table></div></div></details>
        ${none ? A.testEmpty(ex, 'thi thử') : `<div class="row c-tabs"><h3 class="sec-h">Chọn đề</h3>${A.wbook && !(A.auth && A.auth.guest) ? (A.wbook.exam('m', ex), `<a class="btn btn-sm b-o ws-link" data-tour-at="wrongbook" href="${A.url.mockWrong()}">${icon.redo(15)} ${A.esc(A.uiTx('wbBtnM'))}${A.wbook.count('m', '', ex) ? ` <i>${A.wbook.count('m', '', ex)}</i>` : ''}</a>`) : ''}</div>
        <div class="grp-flow${GRP.every((g) => g.list.length < 2) ? ' g1' : ''}">${GRP.map((g) => group(g.title, g.sub, g.list)).join('')}</div>
        <p class="muted mk-note">${ex === 'TOEIC' ? esc(A.uiTx('mkNoteToeic')) : apt ? 'Đề thi thử do The Tutors tự soạn theo dạng đề APTIS General của Hội đồng Anh, không phải đề thi chính thức. Kết quả chỉ mang tính tham khảo.' : 'Đề thi thử do The Tutors tự soạn theo định dạng đề VSTEP bậc 3-5 của Bộ GD&ĐT (Quyết định 729/QĐ-BGDĐT) và dạng đề A2, không phải đề thi chính thức. Điểm chỉ mang tính tham khảo.'}</p>`}`;
    }
  }; };

  A.views.mock = (id) => {
    if (!A.guestCan('m', id) && !A.testDone('m', id)) return A.testWall('Thi thử', 'm', id); /* chưa có khóa còn hạn của kỳ thi: chỉ guestMocks đề đầu; đề đã nộp vẫn mở để xem lại */
    const T = A.MOCKS.find((x) => x.id === id);
    if (!T) return A.views.notFound();
    if (T.secs) return A.views.mockA2(T);
    const LI = listenItems(T), RI = readItems(T), KL = 'm:' + id + ':l';
    const tmBlank = () => ({ L: A.tm.blank(), R: A.tm.blank(), tab: { R: [0, 0, 0, 0], W: [0, 0] }, mk: 0 });
    const fresh = () => ({ fl: {}, sec: -1, left: SECS.map((s) => s.mins * 60), pL: {}, pR: {}, played: {}, texts: ['', ''], tab: 0, st: 0, self: {}, at: null, tm: tmBlank() });
    let D = load(id) || fresh(); D.tm = D.tm || tmBlank(); D.fl = D.fl || {};
    /* Khung xem trước của trình soạn: mở thẳng kỹ năng / phần đang soạn */
    if (A.PV && A.PV.mock && A.PV.mock.id === id) { D = fresh(); D.sec = A.PV.mock.sec; D.tab = A.PV.mock.tab || 0; D.st = A.PV.mock.st || 0; } let root, tick = null, run = null, playing = null, sp = null;
    const save = () => { try { localStorage.setItem(KEY(id), JSON.stringify(D)); } catch (e) { /* bỏ qua */ } };
    /* Thời gian đã dùng của phần đang thi (theo đồng hồ làm bài); cộng dồn thời gian cho bài đọc / task viết đang mở */
    const el = (s) => SECS[s].mins * 60 - D.left[s];
    const acct = () => { const s = D.sec; if (s !== 1 && s !== 2) return; const e = el(s), k = s === 1 ? 'R' : 'W', t = D.tab || 0; D.tm.tab[k][t] = (D.tm.tab[k][t] || 0) + Math.max(0, e - (D.tm.mk || 0)); D.tm.mk = e; if (s === 1) A.tm.mark(D.tm.R, e); };
    const gk = (i) => 'm|' + id + '|' + i; /* khóa bản ghi âm của từng câu Nói */
    const stop = () => { A.ghi.stop(); if (run) run(); run = null; if (tick) clearInterval(tick); tick = null; A.tts.stop(); playing = null; if (sp && sp.t) clearInterval(sp.t); sp = null; };
    const right = (items, picks) => items.filter((q, i) => picks[i] === q.a).length;
    const scoreL = () => half(right(LI, D.pL) / Math.max(1, LI.length) * 10), scoreR = () => half(right(RI, D.pR) / Math.max(1, RI.length) * 10);

    function bar() {
      const s = D.sec;
      const steps = SECS.map((x, i) => `<span class="mk-step${i === s ? ' on' : i < s || s === 4 ? ' done' : ''}">${i < s || s === 4 ? icon.check(13) : i + 1} ${x.name}</span>`).join('<i class="mk-sep"></i>');
      const timer = s >= 0 && s < 3 ? `<div class="timer ${D.left[s] <= 120 ? 'low' : ''}" role="timer">${icon.clock(20)} <span id="tleft">${A.fmt(D.left[s])}</span></div>` : s === 3 ? `<span class="tag t-red">Nói ${D.st + 1}/${T.S.length}</span>` : s === 4 ? '<span class="tag t-grn">Đã nộp bài</span>' : '';
      return `<header class="exam-bar"><div class="row" style="gap:12px"><a class="ib" href="#/thi-thu" aria-label="${s === 4 ? 'Về danh sách đề' : 'Thoát (bài làm được giữ lại)'}"${s >= 0 && s < 4 ? ' data-guard="Bài làm được lưu, nhưng đồng hồ vẫn chạy như phòng thi thật. Hết giờ, phần đang làm sẽ tự nộp." data-guard-title="Bạn đang thi, thoát ra?"' : ''}>${icon.back()}</a><div><div class="eyebrow">Thi thử VSTEP</div><b>${esc(T.title)}</b></div></div><div class="mk-steps">${steps}</div>${s >= 0 && s < 4 && A.hintBtn && A.examHowOf ? A.hintBtn(A.examHowOf(SECS[s].k)) : ''}${timer}${A.reportBtn({ where: T.title, key: 'MOCKS', path: [A.MOCKS.indexOf(T)], ask: true }, 'bar')}</header>`;
    }
    function opts(q, i, picks, tag, done) {
      return `<div class="opts">${q.opts.map((o, k) => { let cl = ''; if (done && k === q.a) cl = 'good'; else if (done && picks[i] === k) cl = 'bad'; else if (!done && picks[i] === k) cl = 'sel'; return `<button class="opt ${cl}" data-${tag}="${i}:${k}" ${done ? 'disabled' : ''}><span class="key">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`; }).join('')}</div>${done ? A.rl.explain(picks[i] === q.a, 'ABCD'[q.a], q.ex, picks[i] == null) : ''}`;
    }
    /* Tiêu đề câu: số câu + nút Đánh dấu (đang thi) hoặc nút xem đoạn liên quan (xem lại) */
    /* Hỏi Mentor câu này chỉ có ở màn xem lại sau khi nộp (đang thi thì không, như phòng thi thật) */
    function qHead(i, text, tag, done, list) {
      const q = (tag === 'L' ? LI : RI)[i] || {}, pk = (tag === 'L' ? D.pL : D.pR)[i];
      const ask = done ? A.askCtx({ where: `Thi thử · ${T.title} · ${tag === 'L' ? 'Nghe' : 'Đọc'} câu ${i + 1}`, part: tag === 'L' ? 'listen' : 'reading', q: text || '', mine: pk == null ? 'Chưa làm' : A.optTxt(q.opts, pk), right: A.optTxt(q.opts, q.a), opts: q.opts }, 'sm') : '';
      return `<div class="eq-h"><h4>${i + 1}. ${esc(text)}</h4><div class="rl-acts">${done ? A.rl.chip(list) + ask : A.rl.flagBtn(D.fl[tag + i], `data-flag="${tag + i}"`)}</div></div>`;
    }
    function audioBtn(g, text, label, done) {
      const used = D.played[g], on = playing === g;
      if (done) return `<div class="mk-tr-audio"><div class="audio"><button class="play${on ? ' on' : ''}" data-play="${g}" aria-label="${on ? 'Dừng' : 'Nghe lại'} ${esc(label)}">${on ? icon.stop() : icon.play()}</button><div class="meta"><b>${esc(label)}</b>${on ? 'Đang phát…' : 'Nghe lại không giới hạn'}</div></div><details class="mk-tr" open><summary>Xem lời thoại · ${esc(label)}</summary><div class="transcript">${A.markIn(text, LI.map((q, i) => (q.g === g ? { n: i, text: A.rl.evText(text, q.ex, q.ev) } : null)).filter((x) => x && x.text))}</div></details></div>`;
      return `<div class="audio"><button class="play${on ? ' on' : ''}" data-play="${g}" ${used && !on ? 'disabled' : ''} aria-label="Nghe ${esc(label)}">${on ? icon.stop() : icon.play()}</button><div class="meta"><b>${esc(label)}</b>${on ? 'Đang phát…' : used ? 'Bạn đã nghe đoạn này. Khi thi, mỗi đoạn chỉ phát một lần.' : 'Bấm để nghe. Đoạn này chỉ phát một lần.'}</div></div>`;
    }
    function nav(items, picks, tag, base, sticky) {
      const done = D.sec === 4, T2 = tag.toUpperCase();
      return A.rl.nav(items.map((q, i) => (sticky && !base(i) ? null : { n: i + 1, attr: `data-${tag}go="${i}"`, ans: picks[i] != null, fl: !done && D.fl[T2 + i], cur: base(i), res: done ? (picks[i] == null ? 'skip' : picks[i] === q.a ? 'good' : 'bad') : null })).filter(Boolean), { sticky, hint: done ? 'Bấm số câu để xem lại lời giải.' : 'Bấm số câu để nhảy tới câu đó.' });
    }
    function listening(done) {
      const part = D.tab || 0, P = part + 1;
      const tabs = `<div class="mk-tabs">${['Thông báo ngắn', 'Hội thoại', 'Bài nói'].map((t, i) => { const ix = LI.map((q, j) => (q.part === i + 1 ? j + 1 : 0)).filter(Boolean); return `<button data-tab="${i}" aria-pressed="${part === i}">Part ${i + 1} · ${t}${ix.length ? ' (' + ix[0] + '–' + ix[ix.length - 1] + ')' : ''}</button>`; }).join('')}</div>`;
      let body = '';
      if (P === 1) body = LI.map((q, i) => q.part !== 1 ? '' : `<article class="card eq${A.rl.cur(KL, i)}" ${A.rl.q(KL, i, null)}>${qHead(i, q.q, 'L', done, null)}${audioBtn(q.g, q.audio, 'Đoạn ' + (i + 1), done)}${opts(q, i, D.pL, 'l', done)}</article>`).join('');
      else {
        const src = P === 2 ? T.L.p2 : T.L.p3;
        body = src.map((c, ci) => { const g = 'p' + P + '-' + ci; return `<article class="card eq"><div class="eyebrow">${esc(c.title)}</div>${audioBtn(g, c.audio, c.title, done)}${LI.map((q, i) => q.g !== g ? '' : `<div class="mk-sub${A.rl.cur(KL, i)}" ${A.rl.q(KL, i, null)}>${qHead(i, q.q, 'L', done, null)}${opts(q, i, D.pL, 'l', done)}</div>`).join('')}</article>`; }).join('');
      }
      return `<div class="exam" style="grid-template-columns:minmax(0,860px);justify-content:center" ${A.rl.wrap(KL)}><div class="stack">${tabs}${nav(LI, D.pL, 'l', (i) => LI[i].part === P)}${body}${done ? '' : foot('Nghe', LI, D.pL, part < 2)}</div></div>`;
    }
    function reading(done) {
      const p = D.tab || 0, Pg = T.R[p];
      const tabs = `<div class="mk-tabs">${T.R.map((x, i) => { const ix = RI.map((q, j) => (q.pass === i ? j + 1 : 0)).filter(Boolean); return `<button data-tab="${i}" aria-pressed="${p === i}">Bài ${i + 1}${ix.length ? ' (' + ix[0] + '–' + ix[ix.length - 1] + ')' : ''}</button>`; }).join('')}</div>`;
      /* Đang thi: không gợi ý đoạn (giống phòng thi). Xem lại sau khi nộp: bấm câu hỏi thì đoạn chứa đáp án sáng lên */
      const K = 'm:' + id + ':r' + p, mine = RI.filter((q) => q.pass === p).length, did = RI.filter((q, i) => q.pass === p && D.pR[i] != null).length;
      return `<div class="stack mk-read">${tabs}<div class="exam" ${A.rl.wrap(K)}>${A.rl.tabs(K, did, mine)}<div class="sticky rl-col-p">${A.rl.passage({ key: K, title: Pg.title, paras: Pg.text })}</div>
        <div class="stack rl-col-q">${nav(RI, D.pR, 'r', (i) => RI[i].pass === p, true)}${RI.map((q, i) => { if (q.pass !== p) return ''; const hl = done ? A.rl.paras(Pg.text, { para: q.para, q: q.q, ex: q.ex, ev: q.ev }) : null; return `<article class="card eq${A.rl.cur(K, i)}" id="rq${i}" ${A.rl.q(K, i, hl)}>${qHead(i, q.q, 'R', done, hl)}${opts(q, i, D.pR, 'r', done)}</article>`; }).join('')}${done ? '' : foot("Đọc", RI, D.pR, p < T.R.length - 1)}</div></div></div>`;
    }
    function foot(name, items, picks, more) {
      const n = Object.keys(picks).length;
      return `<div class="mk-foot"><span class="muted">Đã làm ${n}/${items.length} câu</span><button class="btn ${more ? 'b-q' : 'b-r'}" data-act="submitsec">Nộp bài ${name}</button>${more ? '<button class="btn b-r" data-act="nexttab">Phần tiếp ›</button>' : ''}</div>`;
    }
    function writing(done) {
      const t = D.tab || 0, W = T.W[t], n = A.words(D.texts[t]);
      const tabs = `<div class="mk-tabs">${T.W.map((w, i) => `<button data-tab="${i}" aria-pressed="${t === i}">${w.task} · ${w.min}+ từ (<span data-wn="${i}">${A.words(D.texts[i])}</span> từ)</button>`).join('')}</div>`;
      return `<div class="stack">${tabs}<div class="exam ex-write"><div class="stack"><div class="card pad stack"><div class="eyebrow">${W.task} · gợi ý ${W.mins} phút · chiếm ${t ? '2/3' : '1/3'} điểm Viết</div><p style="font-size:17px;line-height:1.6">${esc(W.prompt)}</p></div>
        <label for="essay" class="vh">Bài viết</label><textarea id="essay" class="write" style="min-height:340px" placeholder="Bắt đầu viết…" ${done ? 'disabled' : ''}>${esc(D.texts[t])}</textarea>
        <div class="row"><span class="wc ${n >= W.min ? 'ok' : ''}" id="wc">${n} / ${W.min} từ</span>${done ? '' : `<span class="row" style="gap:8px">${t === 0 ? '<button class="btn b-o" data-act="nexttab">Task 2 ›</button>' : ''}<button class="btn b-r" data-act="submitsec">Nộp bài Viết</button></span>`}</div></div>
        <div class="stack sticky"><div class="card pad stack"><b>Tiêu chí chấm</b><ul class="mk-ul">${W.checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>${done ? `<div class="card pad stack"><b>Bài mẫu / dàn ý</b><p style="white-space:pre-line;font-size:15px;line-height:1.7">${esc(W.sample)}</p></div>` : '<div class="card pad muted" style="font-size:14px">Bài mẫu hiện sau khi nộp toàn bộ bài thi.</div>'}</div></div></div>`;
    }
    function speaking() {
      const s = T.S[D.st], ph = sp ? sp.phase : (s.prep ? 'prep' : 'ready'), tm = sp ? sp.time : (s.prep || s.lim);
      return `<div class="exam" style="grid-template-columns:minmax(0,820px);justify-content:center"><div class="card q-card">
        <div class="q-head"><span class="tag t-red">${esc(s.part)}</span><span class="muted" style="font-size:14px">${s.prep ? 'Chuẩn bị ' + A.fmt(s.prep) : 'Nói ngay, không có giờ chuẩn bị'} · Nói ${A.fmt(s.lim)}</span></div>
        <div class="q-stage"><div class="ask"><span class="bub">${icon.chat()}</span><span class="who">${s.mind ? 'Chủ đề' : s.options ? 'Tình huống' : 'Giám khảo hỏi'}</span><div class="say">“${esc(s.q)}”</div>
          ${s.options ? `<div class="options3">${s.options.map((o, i) => `<div><b>${i + 1}.</b> ${esc(o)}</div>`).join('')}</div><p class="muted" style="font-size:14px">Bạn chọn giải pháp tốt nhất, giải thích lý do chọn và lý do không chọn hai giải pháp còn lại.</p>` : ''}
          ${s.mind ? `<div class="mind"><div class="mind-h">Gợi ý triển khai</div>${s.mind.map((x, i) => `<div class="n"><span>${i + 1}</span>${esc(x)}</div>`).join('')}</div>${s.follow ? `<div class="mk-follow"><b>Câu hỏi mở rộng (giám khảo có thể hỏi thêm)</b><ul>${s.follow.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}` : ''}</div></div>
        <div class="rec"><button class="btn btn-sm ${ph === 'speak' ? 'b-dark' : 'b-r'}" data-act="spk">${icon.mic()} ${ph === 'prep' && !sp ? 'Bắt đầu chuẩn bị' : ph === 'prep' ? 'Bỏ qua chuẩn bị' : ph === 'speak' ? 'Dừng' : ph === 'end' ? 'Nói lại' : 'Bắt đầu nói'}</button>
          <span class="hint">${ph === 'prep' && sp ? 'Đang chuẩn bị, ghi nhanh ý chính…' : ph === 'speak' ? 'Đang tính giờ nói…' : ph === 'end' ? (sp.cut ? 'Đã dừng. Bạn bấm Tiếp để sang câu sau.' : 'Hết giờ rồi! Bạn bấm Tiếp để sang câu sau.') : 'Bấm để bắt đầu.'}</span>
          <span class="clock ${tm <= 5 && sp ? 'low' : ''}" id="sclock">${A.fmt(tm)}</span></div>${ph === 'end' ? A.ghi.html(gk(D.st)) : ''}
        <div class="q-foot"><span></span><span class="mid">${D.st + 1}/${T.S.length}</span><button class="btn b-r" data-act="snext">${D.st === T.S.length - 1 ? 'Nộp bài thi' : 'Tiếp →'}</button></div></div></div>`;
    }
    function intro() {
      return `<div class="exam" style="grid-template-columns:minmax(0,760px);justify-content:center"><div class="card pad stack mk-intro">${cam('happy', 88)}<h2>${esc(T.title)}</h2><p class="muted">Chủ đề xuyên suốt: ${esc(T.theme)}</p>
        <div class="mk-rows">${SECS.map((s, i) => { const m = A.skillMeta[s.k]; return `<div><span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](18)}</span><b>${i + 1}. ${m.name}</b><span>${s.k === 'speaking' ? 'khoảng 12 phút · 3 phần' : s.mins + ' phút · ' + (s.k === 'writing' ? '2 bài' : s.n + ' câu')}</span></div>`; }).join('')}</div>
        <div class="eyebrow">Lưu ý khi thi</div><ul class="mk-ul"><li>Làm lần lượt Nghe → Đọc → Viết → Nói. Khi đã nộp một phần, bạn không quay lại phần đó được.</li><li>Mỗi đoạn nghe chỉ phát một lần, nên bạn đeo tai nghe và chuẩn bị sẵn trước khi bấm nghe.</li><li>Khi hết giờ của một phần, bài làm phần đó được tự nộp.</li><li>Đồng hồ chỉ chạy khi bạn bấm Bắt đầu thi. Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ nhưng đồng hồ vẫn chạy.</li><li>Bạn giữ nguyên giờ máy khi làm bài để đồng hồ tính đúng nhé.</li></ul>${A.examHow ? `<details class="mk-how"><summary>${esc(A.uiTx('mkHow'))}</summary>${A.examHow(T)}</details>` : ''}
        <div class="row clk-acts"><a class="btn b-o" href="#/thi-thu">Hủy</a><button class="btn b-r" data-act="start">Bắt đầu thi</button></div></div></div>`;
    }
    function tmReview() {
      const tm = D.tm, lim = (k) => SECS[k].mins * 60, used = (k) => Math.min(lim(k), Math.max(0, el(k)));
      const SL = A.tm.mcq(tm.L, LI, D.pL, lim(0), used(0), true), SR = A.tm.mcq(tm.R, RI, D.pR, lim(1), used(1), false);
      const pass = T.R.map((p, pi) => { const ids = RI.map((q, i) => i).filter((i) => RI[i].pass === pi); return { t: tm.tab.R[pi] || 0, n: ids.length, r: ids.filter((i) => D.pR[i] === RI[i].a).length }; });
      const tasks = T.W.map((w, i) => ({ t: tm.tab.W[i] || 0, w: A.words(D.texts[i]), min: w.min }));
      return A.tm.mock({ L: { S: SL }, R: { S: SR, pass }, W: { used: used(2), limit: lim(2), tasks } });
    }
    function result() {
      const L = scoreL(), R = scoreR(), W = D.self.W, S = D.self.S;
      const all = W != null && S != null ? half((L + R + W + S) / 4) : null, fl = A.clk.note(A.clk.sum(D.clk));
      const pick = (k) => `<select class="mk-sel" data-self="${k}" aria-label="Tự chấm ${k === 'W' ? 'Viết' : 'Nói'}"><option value="">Tự chấm…</option>${Array.from({ length: 21 }, (x, i) => i / 2).map((v) => `<option value="${v}" ${D.self[k] === v ? 'selected' : ''}>${v.toFixed(1).replace('.', ',')}</option>`).join('')}</select>`;
      const box = (name, k, v, sub) => { const m = A.skillMeta[k]; return `<div class="mk-sc"><span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](18)}</span><small>${name}</small><b>${v == null ? '—' : v.toFixed(1).replace('.', ',')}</b>${sub}</div>`; };
      const rev = D.rev || 'L';
      const grp = {}; LI.forEach((q, i) => { if (D.pL[i] != null && D.pL[i] !== q.a) { const k = 'Nghe Part ' + q.part; grp[k] = (grp[k] || 0) + 1; } }); RI.forEach((q, i) => { if (D.pR[i] != null && D.pR[i] !== q.a) { const k = 'Đọc bài ' + (q.pass + 1); grp[k] = (grp[k] || 0) + 1; } });
      const wk = Object.keys(grp).sort((x, y) => grp[y] - grp[x])[0], say = A.rl.say({ right: right(LI, D.pL) + right(RI, D.pR), total: LI.length + RI.length, skip: LI.length - Object.keys(D.pL).length + RI.length - Object.keys(D.pR).length, where: wk && grp[wk] > 1 ? wk : '' });
      return `<div class="stack mk-res"><section class="card pad score rl-score"><div><div class="eyebrow">Kết quả thi thử</div><div class="big">${all == null ? '…' : all.toFixed(1).replace('.', ',')}<small style="font-size:20px;color:var(--mute)">/10</small></div><p class="muted">${all == null ? 'Bạn tự chấm phần Viết và Nói để xem điểm tổng và trình độ ước tính nhé.' : (/^Chưa/.test(A.mockBand(all)) ? A.mockBand(all) : 'Ước tính ' + A.mockBand(all)) + '. Điểm tổng là trung bình 4 kỹ năng, làm tròn 0,5.'}</p>${say}</div><div class="chips" style="margin-left:auto"><button class="btn b-o" data-act="again">Thi lại</button><a class="btn b-o" href="#/thi-thu">Đề khác</a></div></section>
        ${fl}<div class="mk-scores">${box('Nghe', 'listening', L, '<small>' + right(LI, D.pL) + '/' + LI.length + ' câu đúng</small>')}${box('Đọc', 'reading', R, '<small>' + right(RI, D.pR) + '/' + RI.length + ' câu đúng</small>')}${box('Viết', 'writing', W, pick('W'))}${box('Nói', 'speaking', S, pick('S'))}</div>
        <div class="mk-note-row"><p class="muted mk-note">${esc((A.UI_TEXT || {}).mkScoreNote || 'Điểm Nghe và Đọc được quy đổi từ số câu đúng sang thang 10, nên có thể lệch một chút so với bảng quy đổi chính thức. Với phần Viết và Nói, bạn tự chấm theo tiêu chí và bài mẫu bên dưới, hoặc chọn gói Chấm, chữa đề thi thử 1-1 để Mentor chấm.')}</p>${A.comboBtn()}</div>${tmReview()}
        ${A.wbook && A.wbook.count('m', T.id) ? `<div class="ws-res">${A.wbook.link('m', T.id)}<span class="muted">Bạn xem lại và làm lại những câu Nghe, Đọc đã sai của đề này ngay trong sổ.</span></div>` : ''}<div class="mk-tabs">${[['L', 'Xem lại Nghe'], ['R', 'Xem lại Đọc'], ['W', 'Bài Viết + bài mẫu'], ['S', 'Bài Nói']].map((x) => `<button data-rev="${x[0]}" aria-pressed="${rev === x[0]}">${x[1]}</button>`).join('')}</div>
        ${rev === 'L' ? listening(true) : rev === 'R' ? reading(true) : rev === 'S' ? A.ghi.list(T.S.map((s, i) => ({ t: s.q, k: gk(i), s: s.sample || '' }))) : writing(true)}</div>`;
    }
    function body() {
      if (D.sec === -1) return intro();
      if (D.sec === 4) return result();
      return [listening, reading, writing, speaking][D.sec](false);
    }
    function draw(keep) { if (!root) return; const y = scrollY; root.innerHTML = `<div class="lesson mock">${bar()}${body()}</div>`; if (keep !== false) scrollTo(0, y); }
    function startTimer() {
      if (run) run(); run = null;
      if (D.sec < 0 || D.sec > 2) return;
      const s = D.sec; D.clk = D.clk || [];
      if (!D.clk[s]) D.clk[s] = A.clk.make(D.left[s]);
      else if (A.clk.resume(D.clk[s])) A.clk.warn(KEY(id));
      D.left[s] = A.clk.secs(D.clk[s]); save();
      const out = () => { D.left[s] = 0; A.toast('Hết giờ phần ' + SECS[s].name + ', bài đã được nộp.'); nextSec(); };
      if (D.left[s] <= 0) return out();
      run = A.clk.run(D.clk[s], { save, end: out, flag: () => A.clk.warn(KEY(id)), tick(L) {
        D.left[s] = L; const el = document.getElementById('tleft'); if (el) { el.textContent = A.fmt(L); el.parentElement.classList.toggle('low', L <= 120); }
      } });
    }
    function nextSec() {
      stop(); acct(); D.sec++; D.tab = 0; D.tm.mk = 0;
      if (D.sec === 4) finish();
      save(); draw(false); scrollTo({ top: 0 }); startTimer();
    }
    function finish() {
      D.at = new Date().toISOString(); D.rev = 'L';
      store.addTest({ id: T.id, title: 'Thi thử · ' + T.title + ' (Nghe + Đọc)', skill: 'mock', att: D.at, score10: half((scoreL() + scoreR()) / 2), ...((Object.keys(D.pL).length + Object.keys(D.pR).length) * 2 < LI.length + RI.length ? { phan: 1 } : {}), flags: A.clk.sum(D.clk) }); /* phan: chưa làm tới nửa đề, cùng luật với đề luyện */
      if (Object.keys(D.pL).length + Object.keys(D.pR).length) store.markDay(); /* nộp trắng không giữ chuỗi */
      /* Sổ câu sai của Thi thử: ghi từng câu Nghe, Đọc đã làm; câu để trống không vào sổ (cùng luật với buổi học, đề luyện) */
      if (A.wbook) {
        const base = { src: T.id, src_t: T.title, src_o: A.MOCKS.indexOf(T) };
        LI.forEach((q, i) => D.pL[i] != null && A.wbook.note('m', T.id + ':L' + i, D.pL[i] === q.a, () => Object.assign({ q: q.q, opts: q.opts, a: q.a, u: D.pL[i] == null ? '' : q.opts[D.pL[i]], ex: q.ex, au: q.audio || audioText(q.g), sk: 'Nghe', qn: i + 1, ty: 'Part ' + q.part, o: i }, base)));
        RI.forEach((q, i) => D.pR[i] != null && A.wbook.note('m', T.id + ':R' + i, D.pR[i] === q.a, () => Object.assign({ q: q.q, opts: q.opts, a: q.a, u: D.pR[i] == null ? '' : q.opts[D.pR[i]], ex: q.ex, ctx: { k: 'mr', id: T.id, pass: q.pass }, sk: 'Đọc', qn: i + 1, ty: 'Passage ' + (q.pass + 1), o: 100 + i }, base)));
        A.wbook.save();
      }
    }
    /* Tự chấm Viết, Nói xong: điểm ở Tiến độ, lịch sử theo đúng điểm tổng đang hiện ở màn kết quả */
    function dongBoDiem() {
      const t = (store.get().tests || []).find((x) => x.id === T.id && x.att && x.att === D.at); if (!t) return;
      const L = scoreL(), R = scoreR(), W = D.self.W, S = D.self.S, du = W != null && S != null;
      t.score10 = du ? half((L + R + W + S) / 4) : half((L + R) / 2); t.title = 'Thi thử · ' + T.title + (du ? '' : ' (Nghe + Đọc)');
    }
    function spk() {
      const s = T.S[D.st];
      const run = (phase, secs) => {
        if (sp && sp.t) clearInterval(sp.t);
        if (phase === 'speak') { (D.noi = D.noi || {})[D.st] = 1; save(); A.ghi.start(gk(D.st)); } else A.ghi.stop();
        sp = { phase, time: secs, t: setInterval(() => {
          sp.time--; const el = document.getElementById('sclock');
          if (sp.time <= 0) { clearInterval(sp.t); if (sp.phase === 'prep') run('speak', s.lim); else { sp = { phase: 'end', time: 0 }; A.ghi.stop(() => root && draw()); } draw(); return; }
          if (el) { el.textContent = A.fmt(sp.time); el.classList.toggle('low', sp.time <= 5); }
        }, 1000) };
        draw();
      };
      if (!sp) return run(s.prep ? 'prep' : 'speak', s.prep || s.lim);
      if (sp.phase === 'prep') return run('speak', s.lim);
      if (sp.phase === 'speak') { clearInterval(sp.t); sp = { phase: 'end', time: sp.time, cut: 1 }; A.ghi.stop(() => root && draw()); return draw(); }
      run('speak', s.lim);
    }
    function audioText(g) { const [p, i] = g.split('-'); return p === 'p1' ? T.L.p1[+i][0] : (p === 'p2' ? T.L.p2 : T.L.p3)[+i].audio; }
    return {
      title: T.title, full: true,
      edit: () => '#/soan/thi-thu/' + A.MOCKS.indexOf(T) + (D.sec >= 0 && D.sec < 4 ? '/' + D.sec + (D.sec < 2 ? '/' + (D.tab || 0) : '') : ''),
      mount(el) { root = el; draw(); startTimer(); },
      unmount() { stop(); save(); },
      onClick(b) {
        const d = b.dataset;
        if (d.flag && D.sec < 4) { if (D.fl[d.flag]) delete D.fl[d.flag]; else D.fl[d.flag] = 1; save(); draw(); return; }
        if (d.act === 'start') { D.sec = 0; D.tab = 0; save(); draw(false); scrollTo({ top: 0 }); startTimer(); return; }
        if (d.l && D.sec === 0) { const [i, k] = d.l.split(':').map(Number); A.tm.pick(D.tm.L, i, k, D.pL[i], el(0)); D.pL[i] = k; save(); }
        else if (d.r && D.sec === 1) { const [i, k] = d.r.split(':').map(Number); A.tm.pick(D.tm.R, i, k, D.pR[i], el(1)); D.pR[i] = k; save(); }
        else if (d.lgo != null) { const i = +d.lgo; D.tab = LI[i].part - 1; draw(); const el = root.querySelector(`[data-l^="${i}:"]`); if (el) el.closest('.eq, .mk-sub').scrollIntoView({ block: 'center' }); return; }
        else if (d.rgo != null) { const i = +d.rgo; if (RI[i].pass !== (D.tab || 0)) acct(); D.tab = RI[i].pass; draw(); const el = document.getElementById('rq' + i); if (el) el.scrollIntoView({ block: 'center' }); return; }
        else if (d.tab != null) { if (D.sec < 4) acct(); D.tab = +d.tab; save(); draw(false); scrollTo({ top: 0 }); return; }
        else if (d.rev) { D.rev = d.rev; D.tab = 0; save(); }
        else if (d.act === 'nexttab') { acct(); D.tab = (D.tab || 0) + 1; save(); draw(false); scrollTo({ top: 0 }); return; }
        else if (d.play) {
          const g = d.play;
          if (playing === g) { A.tts.stop(); playing = null; }
          else if (!D.played[g] || D.sec === 4) { A.tts.stop(); if (A.tts.play(audioText(g), () => { playing = null; if (A.tts.failed && D.sec !== 4) { delete D.played[g]; save(); } draw(); }, A.tts.EXAM)) { playing = g; D.played[g] = 1; save(); } /* file không mở được: trả lại lượt nghe */ else A.toast('Trình duyệt này chưa hỗ trợ đọc to.'); }
        }
        else if (d.act === 'submitsec') {
          const miss = D.sec === 0 ? LI.length - Object.keys(D.pL).length : D.sec === 1 ? RI.length - Object.keys(D.pR).length : 1;
          if (miss > 0) { const L = D.sec === 0 ? LI : D.sec === 1 ? RI : null; if (L) { const sec0 = D.sec, ds = L.map((x, i) => i).filter((i) => !(i in (D.sec ? D.pR : D.pL))).map((i) => i + 1); A.hoiTrong(ds, A.uiTx('lsTrongNop')).then((v) => { if (v && root && D.sec === sec0) nextSec(); }); return; } const sec1 = D.sec; A.hoiNop('Viết', T.W.map((w, i) => [w, A.words(D.texts[i])]).filter((x) => x[1] < x[0].min).map((x) => A.uiTx('nopViet', { ten: x[0].task, n: x[1], min: x[0].min }))).then((v) => { if (v && root && D.sec === sec1) nextSec(); }); return; }
          return nextSec();
        }
        else if (d.act === 'spk') return spk();
        else if (d.act === 'snext' && D.st === T.S.length - 1) { const sec1 = D.sec, con = T.S.filter((x, i) => !(D.noi || {})[i]).length; if (sp && sp.t && sp.phase === 'speak') spk(); A.hoiNop('Nói', con ? [A.uiTx('nopNoi', { n: con })] : []).then((v) => { if (!v || !root || D.sec !== sec1) return; A.ghi.stop(); if (sp && sp.t) clearInterval(sp.t); sp = null; nextSec(); }); return; }
        else if (d.act === 'snext') { A.ghi.stop(); if (sp && sp.t) clearInterval(sp.t); sp = null; if (D.st < T.S.length - 1) { D.st++; save(); } else return nextSec(); }
        else if (d.act === 'again') { stop(); D = fresh(); save(); draw(false); scrollTo({ top: 0 }); return; }
        else return;
        draw();
      },
      onChange(e) { const k = e.target.dataset && e.target.dataset.self; if (k) { D.self[k] = e.target.value === '' ? undefined : +e.target.value; dongBoDiem(); save(); draw(); } },
      onInput(e) {
        if (e.target.id === 'essay' && D.sec === 2) { const t = D.tab || 0; D.texts[t] = e.target.value; save(); const n = A.words(D.texts[t]), wc = document.getElementById('wc'); const wn = root.querySelector(`[data-wn="${t}"]`); if (wn) wn.textContent = n; if (wc) { wc.textContent = n + ' / ' + T.W[t].min + ' từ'; wc.classList.toggle('ok', n >= T.W[t].min); } }
      }
    };
  };
})(window.App);
