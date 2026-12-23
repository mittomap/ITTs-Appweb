/* Thi thử dạng nhiều phần (secs): đề A2 (Đọc → Nghe → Viết) và đề APTIS (Core → Đọc → Nghe → Viết → Nói). Phần Nói tự luyện theo đồng hồ, có câu mẫu.
   Loại phần 'qt': các dạng câu của qt.js (ghép danh sách, sắp xếp đoạn, điền bảng, tả tranh...) dùng trong đề thi. Mỗi câu chiếm số thứ tự bằng số ý (vd 6–10);
   điểm theo ý (A.qt.points, công tắc RULES.partial), tắt thì sai một ý là mất cả câu. Dạng tự chấm (mw, pic, rd) có trong P.list nhưng không vào P.items, không tính điểm. */
(function (A) {
  const { esc, icon, cam, store } = A;
  const NAMES = { core: 'Core', reading: 'Đọc', listening: 'Nghe', writing: 'Viết', speaking: 'Nói' };
  const norm = (s) => String(s || '').toLowerCase().replace(/[’‘`´ʼ′']/g, '').replace(/\b(a\.m\.|am|p\.m\.|pm|vnd|dong|weeks?)\b/g, '').replace(/[^a-z0-9.:, ]/g, ' ').replace(/\s+/g, ' ').trim();
  const numish = (s) => norm(s).replace(/[.,: ]/g, '');
  function okFill(val, answers) {
    const v = norm(val); if (!v) return false;
    return answers.some((x) => norm(x) === v || (/\d/.test(x) && numish(x) === numish(val)));
  }
  /* Đảo phương án trắc nghiệm cố định theo đề (giữ nguyên thứ tự nếu là số/giờ) */
  function seeded(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }
  function mix(opts, a, seed, fixed) {
    const idx = opts.map((x, i) => i);
    if (!fixed && !opts.every((o) => /^\d/.test(o))) { const r = seeded(seed); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } }
    return { opts: idx.map((k) => opts[k]), a: idx.indexOf(a) };
  }

  /* Đánh số câu trong từng kỹ năng và chuẩn hóa thành danh sách câu hỏi */
  function build(T) {
    return T.secs.map((S) => {
      let n = Math.max(1, +S.start || 1) - 1; const qs = []; /* start: số của câu đầu (TOEIC: phần Đọc bắt đầu từ câu 101) */
      const parts = S.parts.map((P, pi) => {
        const items = [], list = [];
        const add = (q) => { q.n = ++n; q.part = pi; items.push(q); qs.push(q); return q; };
        if (P.type === 'cloze') P.qs.forEach((q) => add({ kind: 'ch', opts: q[0], a: q[1], ex: q[2] }));
        if (P.type === 'match') P.qs.forEach((q) => add({ kind: 'mt', q: q[0], a: q[1], ex: q[2] }));
        if (P.type === 'fill') P.form.forEach((f) => add({ kind: 'fl', label: f[0], ans: f[1], ex: f[2], pre: f[3] || '', suf: f[4] || '' }));
        if (P.type === 'mcq' && P.qs) P.qs.forEach((q, i) => { const m = mix(q[1], q[2], T.id + S.k + pi + i, P.fixed); add({ kind: 'ch', q: q[0], opts: m.opts, a: m.a, ex: q[3], para: q[4] }); });
        if (P.type === 'mcq' && P.items) P.items.forEach((it, i) => { const m = mix(it.opts, it.a, T.id + S.k + pi + i, P.fixed); add({ kind: 'ch', q: it.q, opts: m.opts, a: m.a, ex: it.ex, audio: it.audio, g: S.k + pi + '-' + i }); });
        if (P.type === 'mcq1') P.qs.forEach((q, i) => { const m = mix(q[1], q[2], T.id + S.k + pi + i, P.fixed); add({ kind: 'ch', q: q[0], opts: m.opts, a: m.a, ex: q[3] }); });
        if (P.type === 'sets') A.mockSets.build(P = Object.assign({}, P), add, mix, S.k + pi); /* đề TOEIC: views/mock-sets.js */
        if (P.type === 'qt') (P.qs || []).forEach((Q, i) => {
          const g = Q.audio ? { audio: Q.audio, g: S.k + pi + '-' + i } : {}, w = A.qt.raw(Q, null).n;
          if (!w) return list.push(Object.assign({ kind: 'sf', Q, n: 'x' + pi + '-' + i, part: pi }, g));
          const q = add(Object.assign({ kind: 'qt', Q, w, ex: Q.ex }, g)); q.m = n = q.n + w - 1; list.push(q);
        });
        return Object.assign({}, P, { items, list, raw: P.items, g: S.k + pi });
      });
      return Object.assign({}, S, { parts, qs });
    });
  }

  A.views.mockA2 = (T) => {
    const SX = build(T), KEY = 'itts-mock-' + T.id;
    const fresh = () => ({ fl: {}, sec: -1, left: SX.map((s) => s.mins * 60), ans: SX.map(() => ({})), played: {}, wb: [], wt: [], tab: 0, rev: 0 });
    let D; try { D = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { D = null; }
    if (!D || typeof D !== 'object' || !Number.isInteger(D.sec) || D.sec < -1 || D.sec > SX.length || !Array.isArray(D.left) || !Array.isArray(D.ans)) D = null;
    D = D || fresh(); D.fl = D.fl || {};
    if (A.PV && A.PV.mock && A.PV.mock.id === T.id) { D = fresh(); D.sec = A.PV.mock.sec; D.tab = A.PV.mock.tab || 0; }
    /* Mở lại bài đang làm: bản ghi âm chỉ sống trong lần mở trang trước, đồng hồ nói đang chạy thì về đầu */
    D.ans.forEach((a) => Object.values(a || {}).forEach((v) => { if (v && typeof v === 'object') { delete v.url; v.playing = false; if (v.ph && v.ph !== 'end') v.ph = ''; } }));
    let root, tick = null, playing = null, sure = false; const au = {}; /* tự phát câu kế tiếp (phần 'sets') */
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { /* bỏ qua */ } };
    let run = null;
    const stop = () => { A.ghi.stop(); if (run) run(); run = null; if (tick) clearInterval(tick); tick = null; A.mockSets.clear(au); A.tts.stop(); playing = null; if (spk && spk.t) clearInterval(spk.t); spk = null; A.qt.stop(); };
    const plays = (SX.find((s) => s.k === 'listening') || {}).plays || 2;
    const correct = (q, v) => q.kind === 'qt' ? !!v && A.qt.grade(q.Q, v) : v == null || v === '' ? false : q.kind === 'fl' ? okFill(v, q.ans) : v === q.a;
    /* Một câu chiếm w số thứ tự (dạng nhiều ý); got = số ý đúng (thi thử luôn chấm theo ý như đề thật, không theo công tắc Chấm từng phần), did = số ý đã trả lời */
    const w = (q) => q.w || 1, sum = (Q, f) => Q.reduce((t, q) => t + f(q), 0), tot = (si) => sum(SX[si].qs, w);
    const got = (q, v) => (q.kind === 'qt' ? A.qt.raw(q.Q, v || null).r : correct(q, v) ? w(q) : 0);
    const did = (q, v) => (q.kind === 'qt' ? A.qt.filled(q.Q, v) : v != null && v !== '' ? 1 : 0);
    const no = (q) => (q.m > q.n ? q.n + '–' + q.m : q.n);
    const score = (si) => sum(SX[si].qs, (q) => got(q, D.ans[si][q.n]));
    const isDone = () => D.sec >= SX.length;
    /* Nhãn đề: "APTIS B1" hoặc "A2"; các phần chấm tự động (có câu hỏi) */
    const LV = (A.examOf(T) === 'TOEIC' ? 'TOEIC' : (A.examOf(T) === 'APTIS' ? 'APTIS ' : '') + (T.level || 'A2')), AUTO = SX.map((x, i) => i).filter((i) => SX[i].qs.length);
    const autoNames = AUTO.map((i) => NAMES[SX[i].k]).join(', ').replace(/, ([^,]*)$/, ' và $1');
    const selfNames = SX.filter((x) => !x.qs.length).map((x) => NAMES[x.k]).join(' và ');
    let spk = null;
    const stopSpk = () => { if (spk && spk.t) clearInterval(spk.t); spk = null; };

    function bar() {
      const s = D.sec;
      const steps = SX.map((x, i) => `<span class="mk-step${i === s ? ' on' : i < s ? ' done' : ''}">${i < s ? icon.check(13) : i + 1} ${NAMES[x.k]}</span>`).join('<i class="mk-sep"></i>');
      const timer = s >= 0 && s < SX.length ? `<div class="timer ${D.left[s] <= 120 ? 'low' : ''}" role="timer">${icon.clock(20)} <span id="tleft">${A.fmt(D.left[s])}</span></div>` : isDone() ? '<span class="tag t-grn">Đã nộp bài</span>' : '';
      return `<header class="exam-bar"><div class="row" style="gap:12px"><a class="ib" href="#/thi-thu" aria-label="Thoát (bài làm được giữ lại)"${s >= 0 && s < SX.length ? ' data-guard="Bài làm được lưu, nhưng đồng hồ vẫn chạy như phòng thi thật. Hết giờ, phần đang làm sẽ tự nộp." data-guard-title="Bạn đang thi, thoát ra?"' : ''}>${icon.back()}</a><div><div class="eyebrow">Thi thử · ${esc(LV)}</div><b>${esc(T.title)}</b></div></div><div class="mk-steps">${steps}</div>${s >= 0 && s < SX.length && A.hintBtn && A.examHowOf ? A.hintBtn(A.examHowOf(SX[s].k, SX[s].parts[Math.min(D.tab || 0, SX[s].parts.length - 1)])) : ''}${timer}${A.reportBtn({ where: T.title, key: 'MOCKS', path: [A.MOCKS.indexOf(T)], ask: true }, 'bar')}</header>`;
    }
    const sel = (si, q) => D.ans[si][q.n];
    function choice(si, q, done) {
      const v = sel(si, q);
      return `<div class="opts a2-opts">${q.opts.map((o, k) => { let cl = ''; if (done && k === q.a) cl = 'good'; else if (done && v === k) cl = 'bad'; else if (!done && v === k) cl = 'sel'; return `<button class="opt ${cl}" data-a="${q.n}:${k}" ${done ? 'disabled' : ''}><span class="key">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`; }).join('')}</div>${done ? A.rl.explain(v === q.a, 'ABCD'[q.a], q.ex, v == null) : ''}`;
    }
    /* Thẻ câu: số câu + nút Đánh dấu (đang thi) hoặc nút đoạn liên quan (xem lại) */
    const KEY2 = (si) => 'a2:' + T.id + ':' + si + ':' + (D.tab || 0);
    const qa = (si, q, hl) => `${A.rl.q(KEY2(si), q.n, hl)}`;
    /* Hỏi Mentor câu này chỉ có ở màn xem lại sau khi nộp (đang thi thì không) */
    const askOf = (si, q, text) => { const v = sel(si, q); return A.askCtx({ where: `Thi thử · ${T.title} · ${SX[si] ? NAMES[SX[si].k] || '' : ''} câu ${q.n}`.replace(' ·  câu', ' · câu'), part: SX[si] ? SX[si].k : '', q: text || q.q || '', mine: v == null || v === '' ? 'Bỏ trống' : q.opts ? A.optTxt(q.opts, v) : String(v), right: q.opts ? A.optTxt(q.opts, q.a) : '', opts: q.opts }, 'sm'); };
    const qh = (si, q, text, done, hl) => `<div class="eq-h"><h4>${q.n}.${text ? ' ' + esc(text) : ''}</h4><div class="rl-acts">${done ? A.rl.chip(hl) + askOf(si, q, text) : A.rl.flagBtn(D.fl[si + ':' + q.n], `data-flag="${si}:${q.n}"`)}</div></div>`;
    /* Phần 'qt': một câu bất kỳ của qt.js. Đang thi không hiện gì về đúng sai; xem lại thì đáp án hiện ngay trong câu */
    function qtCard(si, q, done) {
      const Q = q.Q, v = sel(si, q) || A.qt.fresh(Q), sf = q.kind === 'sf', name = A.qt.name(Q.kind), ti = Q.p || Q.instr || '', g = sf ? 0 : got(q, v), blank = !sf && !did(q, v);
      const head = sf ? `<div class="eq-h"><h4>${esc(ti || name)}</h4></div>`
        : `<div class="eq-h"><h4>${no(q)}.${ti ? ' ' + esc(ti) : ''}</h4><div class="rl-acts">${done ? A.askCtx({ where: `Thi thử · ${T.title} · ${NAMES[SX[si].k]} câu ${no(q)}`, part: SX[si].k, q: ti || name, mine: blank ? 'Bỏ trống' : A.qt.userText(Q, v), right: A.qt.answerText(Q) }, 'sm') : A.rl.flagBtn(D.fl[si + ':' + q.n], `data-flag="${si}:${q.n}"`)}</div></div>`;
      const full = g === w(q), sam = sf && done && Q.sample ? `<details class="mk-tr"><summary>Xem câu trả lời mẫu</summary><div class="transcript">${esc(Q.sample)}</div></details>` : '';
      const res = done && !sf ? `<div class="fb ${full ? 'ok' : g ? 'some' : 'no'} qx"><div class="fbs-res">${full ? `${icon.check(18)} <span>Chính xác${w(q) > 1 ? `, đúng cả ${w(q)} ý` : ''}</span>` : `${g ? icon.info(18) : icon.x(18)} ${blank ? '<span>Bỏ trống. ' + (A.qt.EXT[Q.kind] && A.qt.EXT[Q.kind].partial ? esc((A.UI_TEXT || {}).qxFix || 'Đáp án đúng nằm ngay cạnh chỗ sai.') : 'Đáp án đúng: <b>' + esc(A.qt.answerText(Q)) + '</b>') + '</span>' : A.qt.noText(Q, v)}`}</div>${Q.ex ? `<div class="qx-say">${cam(full ? 'ok' : 'think', 36)}<p>${A.buddyName()}: ${esc(Q.ex)}</p></div>` : ''}</div>` : '';
      return `<article class="card eq" ${qa(si, q, null)}>${head}${q.audio ? audioBtn(q.g, q.audio, sf ? name : 'Câu ' + no(q), done) : ''}${Q.ctx ? `<div class="sent ctx">${esc(Q.ctx)}</div>` : ''}${Q.s && !A.qt.ownsS(Q.kind) ? `<div class="sent">${esc(Q.s)}</div>` : ''}${Q.img ? `<div class="pic pic-img"><img src="${esc(Q.img)}" alt="" loading="lazy"></div>` : ''}<div data-mq="${q.n}">${A.qt.body(Q, v, { checked: done, exam: !done, qi: '', n0: sf ? 0 : q.n - 1 /* số thứ tự từng ý theo đề */ })}</div>${res}${sam}</article>`;
    }
    function fillRow(si, q, done) {
      const v = sel(si, q) || '', ok = correct(q, v);
      return `<div class="a2-fill" ${qa(si, q, null)}><label for="f${q.n}"><b>${q.n}.</b> ${esc(q.label)}</label><span class="a2-in">${q.pre ? `<span>${esc(q.pre)}</span>` : ''}<input id="f${q.n}" data-fill="${q.n}" value="${esc(v)}" autocomplete="off" spellcheck="false" ${done ? `disabled class="${ok ? 'ok' : 'no'}"` : ''}>${q.suf ? `<span>${esc(q.suf)}</span>` : ''}</span>${done ? `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? '' : 'Đáp án: <b>' + esc(q.ans[0]) + '</b>. '}${esc(q.ex)}</div>` : ''}</div>`;
    }
    function audioBtn(g, text, label, done) {
      const used = D.played[g] || 0, on = playing === g, cut = !on && D.cut && g in D.cut, left = plays - used + (cut ? 1 : 0);
      if (done) return `<div class="mk-tr-audio"><div class="audio"><button class="play${on ? ' on' : ''}" data-play="${g}" aria-label="${on ? 'Dừng' : 'Nghe lại'} ${esc(label)}">${on ? icon.stop() : icon.play()}</button><div class="meta"><b>${esc(label)}</b>${on ? 'Đang phát…' : 'Nghe lại không giới hạn'}</div></div><details class="mk-tr"><summary>Xem lời thoại · ${esc(label)}</summary><div class="transcript">${esc(text)}</div></details></div>`;
      return `<div class="audio"><button class="play${on ? ' on' : ''}" data-play="${g}" ${left <= 0 && !on ? 'disabled' : ''} aria-label="Nghe ${esc(label)}">${on ? icon.stop() : icon.play()}</button><div class="meta"><b>${esc(label)}</b>${on ? 'Đang phát…' : cut ? esc(A.UI_TEXT.tsCut || 'Bài nghe bị ngắt, bấm để nghe tiếp') : left > 0 ? `Bấm để nghe. Còn ${left}/${plays} lượt nghe.` : `Đã nghe đủ ${plays} lượt.`}</div></div>`;
    }
    function form(si, P, done) {
      return `<div class="card pad a2-form"><div class="eyebrow">${esc(P.formTitle || 'Notes')}</div>${(P.given || []).map((g) => `<div class="a2-fill given"><label>${esc(g[0])}</label><span class="a2-in"><i>${esc(g[1])}</i></span></div>`).join('')}${P.items.map((q) => fillRow(si, q, done)).join('')}</div>`;
    }
    function part(si, P, done) {
      const S = SX[si];
      const head = `<div class="card pad a2-note"><b>${esc(P.title)}</b> · ${esc(P.note)}</div>`;
      if (P.type === 'qt') {
        const K = KEY2(si), au = P.audio ? `<div class="card pad">${audioBtn(P.g, P.audio, P.title, done)}</div>` : '', L = P.list.map((q) => qtCard(si, q, done)).join('');
        if (!(P.text && P.text.length)) return head + au + L;
        return `${head}${au}<div class="exam a2-two" ${A.rl.wrap(K)}>${A.rl.tabs(K, sum(P.items, (q) => did(q, sel(si, q))), sum(P.items, w))}<div class="sticky rl-col-p">${A.rl.passage({ key: K, paras: P.text })}</div><div class="stack rl-col-q">${L}</div></div>`;
      }
      if (P.type === 'sets') return head + A.mockSets.html(P, { done, plays, playing, au, played: D.played, cut: D.cut || {}, sel: (q) => sel(si, q), qa: (q) => qa(si, q, null), qh: (q, t) => qh(si, q, t, done, null) });
      if (P.type === 'cloze') {
        let t = esc(P.text);
        P.items.forEach((q, i) => { const v = sel(si, q); t = t.replace(`(${i + 1}) ___`, `<mark class="a2-gap${v != null ? ' on' : ''}">(${q.n}) ${v != null ? esc(q.opts[v]) : '______'}</mark>`); });
        return `${head}<div class="card pad passage a2-pass" tabindex="0"><p>${t}</p></div>${P.items.map((q) => `<article class="card eq a2-q" ${qa(si, q, null)}>${qh(si, q, '', done, null)}${choice(si, q, done)}</article>`).join('')}`;
      }
      if (P.type === 'match') {
        const L = P.notices.map((x) => x[0]);
        return `${head}<div class="a2-notices">${P.notices.map((x) => `<div class="a2-notice"><b>${x[0]}</b><span>${esc(x[1])}</span></div>`).join('')}</div>${P.items.map((q) => { const v = sel(si, q); return `<article class="card eq a2-q" ${qa(si, q, null)}>${qh(si, q, q.q, done, null)}<div class="a2-letters">${L.map((l) => { let cl = ''; if (done && l === q.a) cl = 'good'; else if (done && v === l) cl = 'bad'; else if (!done && v === l) cl = 'sel'; return `<button class="${cl}" data-m="${q.n}:${l}" ${done ? 'disabled' : ''}>${l}</button>`; }).join('')}</div>${done ? A.rl.explain(v === q.a, q.a, q.ex, v == null) : ''}</article>`; }).join('')}`;
      }
      if (P.type === 'fill' && P.docs) return `${head}<div class="a2-docs">${P.docs.map((d) => `<div class="card pad"><b>${esc(d.h)}</b><p>${esc(d.body)}</p></div>`).join('')}</div>${form(si, P, done)}`;
      if (P.type === 'fill') return `${head}<div class="card pad">${audioBtn(P.g, P.audio, P.title, done)}</div>${form(si, P, done)}`;
      if (P.type === 'mcq' && P.text) { const K = KEY2(si), did = P.items.filter((q) => sel(si, q) != null).length; return `${head}<div class="exam a2-two" ${A.rl.wrap(K)}>${A.rl.tabs(K, did, P.items.length)}<div class="sticky rl-col-p">${A.rl.passage({ key: K, paras: P.text })}</div><div class="stack rl-col-q">${P.items.map((q) => { const hl = done ? A.rl.paras(P.text, { para: q.para, q: q.q, ex: q.ex, ev: q.ev }) : null; return `<article class="card eq${A.rl.cur(K, q.n)}" ${qa(si, q, hl)}>${qh(si, q, q.q, done, hl)}${choice(si, q, done)}</article>`; }).join('')}</div></div>`; }
      if (P.type === 'mcq') return `${head}${P.items.map((q, i) => `<article class="card eq" ${qa(si, q, null)}>${qh(si, q, q.q, done, null)}${q.audio ? audioBtn(q.g, q.audio, 'Đoạn ' + q.n, done) : ''}${choice(si, q, done)}</article>`).join('')}`;
      if (P.type === 'mcq1') return `${head}<div class="card pad">${audioBtn(P.g, P.audio, P.title, done)}</div>${P.items.map((q) => `<article class="card eq" ${qa(si, q, null)}>${qh(si, q, q.q, done, null)}${choice(si, q, done)}</article>`).join('')}`;
      if (P.type === 'build') return `${head}<div class="card pad stack">${P.raw.map((it, i) => `<div class="a2-build"><div class="cue">${i + 1}. ${esc(it[0])}</div><input data-wb="${i}" value="${esc(D.wb[i] || '')}" placeholder="Viết câu hoàn chỉnh…" spellcheck="false" ${done ? 'disabled' : ''}>${done ? `<div class="fb ok">Câu mẫu: ${esc(it[1])}</div>` : ''}</div>`).join('')}</div>`;
      if (P.type === 'write') { const wi = S.parts.indexOf(P), t = D.wt[wi] || '', n = A.words(t); return `${head}<div class="exam a2-two ex-write"><div class="stack"><div class="card pad"><p style="font-size:17px;line-height:1.6;white-space:pre-line">${esc(P.prompt)}</p></div><textarea class="write" data-wt="${wi}" style="min-height:220px" placeholder="Bắt đầu viết…" ${done ? 'disabled' : ''}>${esc(t)}</textarea><span class="wc ${n >= P.min ? 'ok' : ''}" id="wc${wi}">${n} / ${P.min} từ</span></div><div class="stack sticky"><div class="card pad stack"><b>Tiêu chí</b><ul class="mk-ul">${P.checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>${done ? `<div class="card pad stack"><b>Bài mẫu</b><p style="white-space:pre-line;font-size:15px;line-height:1.7">${esc(P.sample)}</p></div>` : ''}</div></div>`; }
      if (P.type === 'speak') return `${head}${P.raw.map((it, i) => { const id = si + ':' + S.parts.indexOf(P) + ':' + i, on = spk && spk.id === id; return `<article class="card q-card"><div class="q-head"><span class="tag t-red">${esc(P.title)} · ${i + 1}</span><span class="muted" style="font-size:14px">Chuẩn bị ${it.prep ? A.fmt(it.prep) : 'không có'} · Nói ${A.fmt(it.lim)}</span></div>
        <div class="q-stage"><div class="ask"><span class="bub">${icon.chat()}</span><span class="who">Giám khảo hỏi</span><div class="say" style="white-space:pre-line">${esc(it.q)}</div></div></div>
        ${done ? '' : `<div class="rec"><button class="btn btn-sm ${on && spk.phase === 'speak' ? 'b-dark' : 'b-r'}" data-spk="${id}">${icon.mic()} ${on ? (spk.phase === 'prep' ? 'Bỏ qua chuẩn bị' : 'Dừng') : 'Bắt đầu'}</button><span class="hint">${on ? (spk.phase === 'prep' ? 'Đang chuẩn bị, ghi nhanh ý chính…' : 'Đang tính giờ nói…') : 'Bấm để bắt đầu, nói to câu trả lời.'}</span><span class="clock" id="spk-${id.replace(/:/g, '-')}">${A.fmt(on ? spk.time : it.prep || it.lim)}</span></div>`}${on ? '' : A.ghi.html('a|' + T.id + '|' + id)}
        ${done && it.sample ? `<details class="mk-tr"><summary>Xem câu trả lời mẫu</summary><div class="transcript">${esc(it.sample)}</div></details>` : ''}</article>`; }).join('')}`;
      return '';
    }
    function section(si, done) {
      const S = SX[si], t = Math.min(D.tab || 0, S.parts.length - 1);
      const tabs = `<div class="mk-tabs">${S.parts.map((P, i) => { const r = P.items.length ? ` (${P.items[0].n}–${P.items[P.items.length - 1].m || P.items[P.items.length - 1].n})` : ''; return `<button data-tab="${i}" aria-pressed="${t === i}">${esc(P.title)}${r}</button>`; }).join('')}</div>`;
      const nav = S.qs.length ? A.rl.nav((S.parts[t].type === 'sets' ? S.parts[t].items : S.qs).map((q) => { const v = D.ans[si][q.n], has = did(q, v) >= w(q), g = done ? got(q, v) : 0; return { n: no(q), w: w(q), did: did(q, v), got: g, attr: `data-go="${q.part}" data-gon="${q.n}" id="nq${q.n}"`, ans: has, fl: !done && D.fl[si + ':' + q.n], cur: q.part === t, res: done ? (g === w(q) ? 'good' : g ? 'some' : did(q, v) ? 'bad' : 'skip') : null }; }), { hint: done ? 'Bấm số câu để xem lại lời giải.' : 'Bấm số câu để nhảy tới câu đó.' }) : '';
      const n = sum(S.qs, (q) => did(q, D.ans[si][q.n]));
      const foot = done ? '' : `<div class="mk-foot"><span class="muted">${S.qs.length ? `Đã làm ${n}/${tot(si)} câu` : S.k === 'speaking' ? 'Phần Nói tự luyện theo đồng hồ, câu mẫu hiện sau khi nộp' : 'Phần Viết tự chấm theo tiêu chí và bài mẫu'}</span><button class="btn ${t < S.parts.length - 1 && !sure ? 'b-q' : 'b-r'}" data-act="submitsec">${sure ? (S.qs.length && tot(si) > n ? `Còn ${tot(si) - n} câu chưa làm. Bấm lần nữa để nộp` : 'Bấm lần nữa để nộp phần ' + NAMES[S.k]) : 'Nộp bài ' + NAMES[S.k]}</button>${t < S.parts.length - 1 ? `<button class="btn b-r" data-act="nexttab">${esc(S.parts[t + 1].title)} ›</button>` : ''}</div>`;
      return `<div class="stack a2-sec" ${A.rl.wrap(KEY2(si))}>${tabs}${nav}${part(si, S.parts[t], done)}${foot}</div>`;
    }
    function intro() {
      return `<div class="exam" style="grid-template-columns:minmax(0,760px);justify-content:center"><div class="card pad stack mk-intro">${cam('happy', 88)}<span class="tag t-grn">${esc(LV)}</span><h2>${esc(T.title)}</h2><p class="muted">Dạng đề ${esc(LV)}: ${SX.map((x) => NAMES[x.k]).join(' → ')}. Chủ đề: ${esc(T.theme)}.</p>
        <div class="mk-rows">${SX.map((s, i) => { const m = A.skMeta(s.k); return `<div><span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](18)}</span><b>${i + 1}. ${m.name}</b><span>${s.mins} phút · ${s.qs.length ? tot(i) + ' câu' : s.parts.length + ' phần'}</span></div>`; }).join('')}</div>
        <div class="eyebrow">Lưu ý khi thi</div><ul class="mk-ul"><li>Mỗi bài nghe được nghe ${plays} lần.</li>${SX.some((x) => x.parts.some((P) => P.type === 'fill')) ? '<li>Câu điền từ: viết không quá 3 từ và/hoặc một con số.</li>' : ''}${SX.some((x) => x.k === 'speaking') ? '<li>Phần Nói: đọc câu hỏi, bấm Bắt đầu rồi nói to theo đồng hồ; câu mẫu hiện sau khi nộp.</li>' : ''}<li>Phần đã nộp thì không quay lại được. Khi hết giờ, bài được tự nộp.</li><li>Đồng hồ chỉ chạy khi bạn bấm Bắt đầu thi. Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ nhưng đồng hồ vẫn chạy.</li><li>Bạn giữ nguyên giờ máy khi làm bài để đồng hồ tính đúng nhé.</li></ul>${A.examHow ? `<details class="mk-how"><summary>${esc(A.uiTx('mkHow'))}</summary>${A.examHow(T)}</details>` : ''}
        <div class="row clk-acts"><a class="btn b-o" href="#/thi-thu">Hủy</a><button class="btn b-r" data-act="start">Bắt đầu thi</button></div></div></div>`;
    }
    function result() {
      const ok = AUTO.reduce((t, si) => t + score(si), 0), all = AUTO.reduce((t, si) => t + tot(si), 0), pct = all ? Math.round(ok / all * 100) : 0;
      const box = (k, v, sub) => { const m = A.skMeta(k); return `<div class="mk-sc"><span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](18)}</span><small>${m.name}</small><b>${v}</b><small>${sub}</small></div>`; };
      const rv = Math.min(D.rev || 0, SX.length - 1), est = A.mockSets.score(T, (k) => { const i = SX.findIndex((x) => x.k === k); return i < 0 ? null : [score(i), tot(i)]; });
      const grp = {}; AUTO.forEach((si) => SX[si].qs.forEach((q) => { const lost = w(q) - got(q, D.ans[si][q.n]); if (lost) { const k = NAMES[SX[si].k] + ' ' + SX[si].parts[q.part].title; grp[k] = (grp[k] || 0) + lost; } }));
      const wk = Object.keys(grp).sort((x, y) => grp[y] - grp[x])[0], blank = AUTO.reduce((t, si) => t + sum(SX[si].qs, (q) => w(q) - did(q, D.ans[si][q.n])), 0);
      return `<div class="stack mk-res"><section class="card pad score rl-score"><div><div class="eyebrow">Kết quả thi thử ${esc(LV)}</div><div class="big">${ok}<small style="font-size:20px;color:var(--mute)">/${all}</small></div><p class="muted">Đúng ${pct}% phần ${autoNames}.${selfNames ? ` Phần ${selfNames} tự đối chiếu với bài mẫu.` : ''}</p>${A.rl.say({ right: ok, total: all, skip: blank, where: wk && grp[wk] > 1 ? wk : '' })}</div><div class="chips" style="margin-left:auto"><button class="btn b-o" data-act="again">Thi lại</button><a class="btn b-r" href="#/thi-thu">Đề khác</a></div></section>
        ${est ? A.mockSets.scoreHTML(est) : ''}${A.clk.note(A.clk.sum(D.clk))}<div class="mk-scores">${SX.map((x, si) => x.qs.length ? box(x.k, score(si) + '/' + tot(si), 'câu đúng') : box(x.k, x.parts.length + ' phần', x.k === 'speaking' ? 'xem câu mẫu bên dưới' : 'xem bài mẫu bên dưới')).join('')}</div>
        ${selfNames ? `<div class="mk-note-row"><p class="muted mk-note">Phần ${selfNames} hãy tự đối chiếu với bài mẫu, hoặc chọn gói Chấm, chữa đề thi thử 1-1 để Mentor chấm và chữa chi tiết.</p>${A.comboBtn()}</div>` : ''}
        ${A.wbook && A.wbook.count('m', T.id) ? `<div class="ws-res">${A.wbook.link('m', T.id)}<span class="muted">Ôn lại các câu làm sai của đề này, làm lại ngay trong sổ.</span></div>` : ''}
        <div class="mk-tabs">${SX.map((x, i) => `<button data-rev="${i}" aria-pressed="${rv === i}">Xem lại ${NAMES[x.k]}</button>`).join('')}</div>
        ${section(rv, true)}</div>`;
    }
    function body() { if (D.sec === -1) return intro(); if (isDone()) return result(); return section(D.sec, false); }
    function draw(keep) { if (!root) return; const y = scrollY; root.innerHTML = `<div class="lesson mock">${bar()}${body()}</div>`; if (keep !== false) scrollTo(0, y); }
    function startTimer() {
      if (run) run(); run = null;
      if (D.sec < 0 || isDone()) return;
      const s = D.sec; D.clk = D.clk || [];
      if (!D.clk[s]) D.clk[s] = A.clk.make(D.left[s]);
      else if (A.clk.resume(D.clk[s])) A.clk.warn(KEY);
      D.left[s] = A.clk.secs(D.clk[s]); save();
      const out = () => { D.left[s] = 0; A.toast('Hết giờ phần ' + NAMES[SX[s].k] + ', bài đã được nộp.'); nextSec(); };
      if (D.left[s] <= 0) return out();
      run = A.clk.run(D.clk[s], { save, end: out, flag: () => A.clk.warn(KEY), tick(L) {
        D.left[s] = L; const el = document.getElementById('tleft'); if (el) { el.textContent = A.fmt(L); el.parentElement.classList.toggle('low', L <= 120); }
      } });
    }
    function nextSec() {
      stop(); sure = false; D.sec++; D.tab = 0;
      if (isDone()) { D.rev = 0; const ok = AUTO.reduce((t, si) => t + score(si), 0), all = AUTO.reduce((t, si) => t + tot(si), 0) || 1; store.addTest({ id: T.id, title: 'Thi thử ' + LV + ' · ' + T.title + ' (' + autoNames + ')', skill: 'mock', score10: Math.round(ok / all * 20) / 2, ...(AUTO.reduce((t, si) => t + sum(SX[si].qs, (q) => did(q, D.ans[si][q.n])), 0) * 2 < all ? { phan: 1 } : {}), flags: A.clk.sum(D.clk) }); store.addXP(ok * A.xpRule('mockQ') + A.xpRule('mockDone')); wrongs(); }
      save(); draw(false); scrollTo({ top: 0 }); startTimer();
    }
    /* Sổ câu sai của Thi thử: ghi từng câu Đọc, Nghe (Viết tự chấm nên không đưa vào) */
    function wrongs() {
      if (!A.wbook) return;
      SX.forEach((S, si) => { if (!S.qs.length) return; S.parts.forEach((P, pi) => P.items.forEach((q) => {
        const v = D.ans[si][q.n], base = { src: T.id, src_t: T.title, src_o: A.MOCKS.indexOf(T), sk: NAMES[S.k], qn: no(q), ty: P.title, o: si * 100 + q.n, ex: q.ex, ctx: { k: 'a2', id: T.id, si, pi, set: q.set }, au: S.k === 'listening' ? (q.audio || P.audio || null) : null };
        if (!did(q, v)) return; /* câu để trống không vào sổ, cùng luật với buổi học, đề luyện */
        A.wbook.note('m', T.id + ':' + S.k[0].toUpperCase() + q.n, correct(q, v), () => {
          if (q.kind === 'qt') return Object.assign(A.wbSnap(q.Q, v), base);
          if (q.kind === 'fl') return Object.assign({ q: q.label + (q.pre || q.suf ? ` (${q.pre || ''}…${q.suf || ''})` : ''), ans: q.ans, u: v || '' }, base);
          if (q.kind === 'mt') { const L = P.notices.map((x) => x[0]); return Object.assign({ q: q.q, opts: P.notices.map((x) => x[0] + ' – ' + x[1].split('\n')[0]), letters: true, a: L.indexOf(q.a), u: v ? (P.notices.find((x) => x[0] === v) || [v])[0] : '' }, base); }
          return Object.assign({ q: q.q || q.wq || 'Chỗ trống (' + q.n + ') trong đoạn văn', pic: q.pic, opts: q.opts, a: q.a, u: v == null ? '' : q.opts[v] }, base);
        });
      })); });
      A.wbook.save();
    }
    function audioText(g) { for (const S of SX) for (const P of S.parts) { if (P.g === g) return P.audio; const it = P.items.concat(P.list).find((q) => q.g === g); if (it) return it.audio; } return ''; }
    /* Phát một đoạn nghe; đang thi mà phần là 'sets' thì hết đoạn tự chờ rồi phát đoạn kế. File không mở được: trả lại lượt nghe */
    function hear(g) {
      A.mockSets.clear(au); const at = D.sec;
      const done = () => { playing = null; const bad = A.tts.failed; if (bad && D.played[g] > 0 && nua == null) D.played[g]--; if (!bad || nua == null) delete C[g]; save(); draw(); if (!bad && root && !isDone() && D.sec === at) A.mockSets.ended(au, SX[at].parts, g, D.played, plays, (pi, s) => { if (!root || isDone() || D.sec !== at) return; const mv = pi !== D.tab; D.tab = pi; hear(s.g); draw(!mv); const el = root.querySelector(`[data-set="${s.g}"]`); if (el) el.scrollIntoView({ block: 'center', behavior: A.calm && A.calm() ? 'auto' : 'smooth' }); }); };
      const C = D.cut = D.cut || {}, nua = g in C && !isDone() ? C[g] : null;
      if (A.tts.play(audioText(g), done, A.tts.EXAM)) {
        playing = g; if (nua == null) D.played[g] = (D.played[g] || 0) + 1;
        /* File nghe đang chạy mà tải lại trang, rời trang: nhớ đang nghe tới đâu để nghe tiếp, không mất lượt */
        const el = A.tts._a; if (el && !isDone()) { C[g] = nua || 0; if (nua) el.currentTime = nua; el.ontimeupdate = () => { if (playing === g && g in C && el.currentTime - C[g] > 0.5) { C[g] = Math.floor(el.currentTime * 10) / 10; save(); } }; } save();
      } else A.toast('Trình duyệt này chưa hỗ trợ đọc to.');
    }
    const mark = (n, v) => { const el = document.getElementById('nq' + n); if (el) el.classList.toggle('ok', v != null && v !== ''); };
    return {
      title: T.title, full: true,
      edit: () => '#/soan/thi-thu/' + A.MOCKS.indexOf(T) + (D.sec >= 0 && D.sec < SX.length ? '/' + D.sec : ''),
      mount(el) { root = el; draw(); startTimer(); },
      unmount() { stop(); save(); },
      onClick(b) {
        const d = b.dataset, si = D.sec;
        if (d.tsact) { A.mockSets.click(au, d); return; }
        if (d.act === 'start') { D.sec = 0; save(); draw(false); scrollTo({ top: 0 }); startTimer(); return; }
        if (d.qa != null && d.qi != null) {
          /* Câu của phần 'qt' */
          const box = b.closest('[data-mq]'); if (!box || isDone()) return;
          const key = box.dataset.mq, q = SX[si].parts.reduce((f, P) => f || P.list.find((x) => String(x.n) === key), null); if (!q) return;
          const A0 = D.ans[si], s = A0[key] = A0[key] || A.qt.fresh(q.Q), dd = Object.assign({}, d); sure = false;
          if (d.qa === 'rrec' && playing) playing = null;
          A.qt.click(q.Q, s, d, () => { if (!isDone() && D.sec === si) { save(); draw(); } }); save(); draw(); A.qt.refocus(root.querySelector(`[data-mq="${key}"]`), dd); return;
        }
        if (d.a && !isDone()) { const [n, k] = d.a.split(':').map(Number); D.ans[si][n] = k; sure = false; save(); }
        else if (d.m && !isDone()) { const [n, l] = d.m.split(':'); D.ans[si][+n] = l; sure = false; save(); }
        else if (d.go != null) { if (+d.go !== D.tab) A.qt.stop(); D.tab = +d.go; save(); draw(); const w = root.querySelector('.a2-sec'); A.rl.jump(w, d.gon); return; }
        else if (d.flag) { if (D.fl[d.flag]) delete D.fl[d.flag]; else D.fl[d.flag] = 1; save(); }
        else if (d.tab != null) { A.qt.stop(); D.tab = +d.tab; sure = false; save(); draw(false); scrollTo({ top: 0 }); return; }
        else if (d.rev != null) { D.rev = +d.rev; D.tab = 0; save(); }
        else if (d.act === 'nexttab') { A.qt.stop(); D.tab = (D.tab || 0) + 1; save(); draw(false); scrollTo({ top: 0 }); return; }
        else if (d.play) {
          const g = d.play;
          if (playing === g) { A.tts.stop(); playing = null; }
          else if ((D.played[g] || 0) < plays || D.cut && g in D.cut || isDone()) { A.tts.stop(); hear(g); }
        }
        else if (d.spk && !isDone()) {
          const [a, b, c] = d.spk.split(':').map(Number), it = SX[a].parts[b].raw[c], el = () => document.getElementById('spk-' + d.spk.replace(/:/g, '-'));
          const gkey = 'a|' + T.id + '|' + d.spk, go = (phase, secs) => { if (phase === 'speak') A.ghi.start(gkey); else A.ghi.stop(); if (spk && spk.t) clearInterval(spk.t); spk = { id: d.spk, phase, time: secs, t: setInterval(() => { spk.time--; const e = el(); if (e) e.textContent = A.fmt(Math.max(0, spk.time)); if (spk.time <= 0) { if (spk.phase === 'prep') go('speak', it.lim); else { stopSpk(); A.ghi.stop(() => root && draw()); draw(); } } }, 1000) }; draw(); };
          if (spk && spk.id === d.spk) { if (spk.phase === 'prep') go('speak', it.lim); else { stopSpk(); A.ghi.stop(() => root && draw()); draw(); } return; }
          go(it.prep ? 'prep' : 'speak', it.prep || it.lim); return;
        }
        else if (d.act === 'submitsec') {
          const S = SX[si], miss = sum(S.qs, (q) => w(q) - did(q, D.ans[si][q.n]));
          if (!sure && miss > 0) { const sec0 = D.sec, ds = S.qs.filter((q) => w(q) - did(q, D.ans[si][q.n]) > 0).map((q) => q.n); A.hoiTrong(ds, A.uiTx('lsTrongNop')).then((v) => { if (v && root && D.sec === sec0) nextSec(); }); return; }
          if (!sure && !S.qs.length) { sure = true; draw(); return; }
          return nextSec();
        }
        else if (d.act === 'again') { stop(); D = fresh(); save(); draw(false); scrollTo({ top: 0 }); return; }
        else return;
        draw();
      },
      onInput(e) {
        const t = e.target, d = t.dataset;
        if (d.tsauto != null) { au.off = !t.checked; if (au.off) { A.mockSets.clear(au); draw(); } return; }
        if (isDone()) return;
        if (d.qin != null) {
          const box = t.closest('[data-mq]'); if (!box) return;
          const key = box.dataset.mq, q = SX[D.sec].parts.reduce((f, P) => f || P.list.find((x) => String(x.n) === key), null); if (!q) return;
          const A0 = D.ans[D.sec], s = A0[key] = A0[key] || A.qt.fresh(q.Q); A.qt.input(q.Q, s, t);
          if (q.kind === 'qt') { const nb = document.getElementById('nq' + q.n); if (nb) nb.classList.toggle('ok', did(q, s) >= w(q)); }
          sure = false; save();
          /* chọn trong danh sách thả xuống: vẽ lại để số câu đã làm khớp ngay, con trỏ về đúng ô vừa chọn */
          if (t.tagName === 'SELECT') { const qb = d.qb; draw(); const f = root.querySelector(`[data-mq="${key}"] select[data-qb="${qb}"]`); if (f) f.focus({ preventScroll: true }); }
          return;
        }
        if (d.fill) { D.ans[D.sec][+d.fill] = t.value; mark(+d.fill, t.value.trim()); }
        else if (d.wb != null) D.wb[+d.wb] = t.value;
        else if (d.wt != null) { const i = +d.wt; D.wt[i] = t.value; const P = SX[D.sec].parts[i], n = A.words(t.value), wc = document.getElementById('wc' + i); if (wc) { wc.textContent = n + ' / ' + P.min + ' từ'; wc.classList.toggle('ok', n >= P.min); } }
        else return;
        sure = false; save();
      }
    };
  };
})(window.App);
