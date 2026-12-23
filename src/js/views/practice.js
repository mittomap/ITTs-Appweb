/* Luyện tập theo kỹ năng và Tổng hợp: danh sách đề + màn làm một đề một kỹ năng (đề Tổng hợp: mix.js) */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.views = A.views || {};

  /* Bộ đếm: mặc định không tích, chỉ nhớ riêng từng đề */
  const timerMap = () => { try { return JSON.parse(localStorage.getItem('itts-timer-per') || '{}'); } catch (e) { return {}; } };
  /* Kỳ thi mặc định: kỳ thi của khóa đang học */
  const mainExam = () => A.pickExam();
  let keep = null; /* mở đề Tổng hợp rồi quay lại: giữ bộ lọc đang chọn (một lần) */
  A.views.practice = () => {
    let filter = keep ? keep.filter : 'all', ex = keep ? keep.ex : mainExam(); keep = null; const openG = new Set(); /* khóa đang mở hết đề */
    /* Mỗi đề một ô tích riêng; lựa chọn gần nhất chỉ làm mặc định ban đầu cho các đề chưa chạm tới */
    const per = timerMap();
    const tOn = (id) => per[id] === 1;
    return {
      title: 'Luyện tập', edit: () => '#/soan/luyen-tap',
      html() {
        const exams = A.testExams(A.PRACTICE);
        if (!exams.includes(ex)) ex = exams[0] || 'VSTEP';
        /* Khối trên (Bài Mentor giao, Luyện nhanh, gợi ý dạng nên luyện) không đổi theo kỳ thi hay kỹ năng đang lọc, để bấm lọc trang không nhảy. Ngân hàng câu theo dạng hiện là VSTEP nên khối này có khi học viên có VSTEP */
        const topOn = exams.includes('VSTEP') && (ex === 'VSTEP' || (A.COURSES || []).some((c) => c && c.owned)); /* chưa mua gì: chỉ hiện ở tab VSTEP */
        const inEx = A.PRACTICE.filter((t) => A.examOf(t) === ex);
        const onlyMix = inEx.length > 0 && inEx.every((t) => t.skill === 'mixed'); /* kỳ thi mới có đề Tổng hợp (TOEIC): không hiện hàng lọc kỹ năng, không nói tới bộ đếm */
        const sks = (ex === 'APTIS' ? ['core'] : []).concat(Object.keys(A.skillMeta), 'mixed').filter((k) => inEx.some((t) => t.skill === k));
        if (filter !== 'all' && !sks.includes(filter)) filter = 'all';
        const dft = (t) => (t.skill === 'mixed' || tOn(t.id) ? null : A.practiceDraft(t)), going = (t) => (t.skill === 'mixed' ? A.mixState(t).on : dft(t)) ? 0 : 1; /* đề đang làm dở lên đầu nhóm */
        const list = inEx.filter((t) => filter === 'all' || t.skill === filter).sort((a, b) => going(a) - going(b));
        const best = (id) => store.get().tests.filter((x) => x.id === id && x.score10 != null).reduce((m, x) => Math.max(m, x.score10), -1);
        /* Nhóm theo đầu ra, mục tiêu của học viên lên đầu (A.testGroups, pages.js) */
        const GRP = A.testGroups(list, ex);
        const card = (t) => {
          const m = A.skMeta(t.skill), b = best(t.id), lk = !A.guestCan('p', t.id) && !A.testDone('p', t.id), mx = t.skill === 'mixed' ? A.mixState(t) : null, dr = lk ? null : dft(t), on = !!(mx ? mx.on : dr), fin = !!(mx && mx.tot && mx.n >= mx.tot), tx = A.uiTx;
          const sk = mx ? [...new Set((t.blocks || []).map((x) => x.skill))] : [];
          const timer = mx || (A.auth && A.auth.guest) ? '' : `<label class="tc-timer" data-tour-at="timer" title="Tích để tính giờ ${t.mins} phút, nộp bài mới xem đáp án"><input type="checkbox" data-timer="${t.id}" ${tOn(t.id) ? 'checked' : ''}><span>Bấm giờ</span></label>`;
          return A.testCard({
            cls: lk ? 'g-locked' : '', attr: lk ? A.guestLockAttr('more', ex) : '',
            ico: `<span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](18)}</span>`,
            kind: mx ? A.testKinds(sk) : m.name,
            st: on ? 'on' : 'ok', stTx: on ? (dr && !dr.tot ? tx('tcGoing') : tx('mixGoing', dr ? { n: dr.n, tong: dr.tot } : { n: mx.n, tong: mx.tot })) : A.testBest(b) || (fin ? tx('mixSelf') : ''),
            title: t.title, desc: t.desc,
            facts: [tx(mx ? 'tcAbout' : 'tcMins', { phut: t.mins }), mx && tx('mixParts', { n: mx.tot }), on && b >= 0 ? A.testBest(b) : A.diff(t.level).name], link: mx || lk ? '' : A.testSeen(t.id),
            foot: lk ? A.guestLockLine(0, ex) : `<div class="tc-acts"><button class="btn btn-sm ${on ? 'b-r' : 'b-o'}" data-start="${t.id}">${esc(tx(on ? 'mixGo' : fin ? 'tcSee' : b >= 0 ? 'tcAgain' : 'tcStart'))}</button>${timer}</div>`
          });
        };
        /* Xem Tất cả: mỗi đầu ra hiện vài đề đầu (điện thoại 3, máy tính 6), bấm Xem đủ để mở hết, giống danh sách buổi ở trang khóa học */
        const cap = matchMedia('(max-width: 700px)').matches ? 3 : 6;
        const group = (title, sub, L, gid) => { const gt = A.guestTrim(L, (t) => A.guestCan('p', t.id) || A.testDone('p', t.id)), G = gt.show !== L, all = G || filter !== 'all' || openG.has(gid) || L.length <= cap + 1, S = G ? gt.show : all ? L : L.slice(0, cap); /* chưa có khóa còn hạn của kỳ thi (khách, chưa mua, hết hạn): mục mở + 2 mục khóa + dòng +N (login.js) */
          return `<section class="stack" style="--n:${Math.max(1, Math.min(L.length, 3))}"><div class="sec-h"><h2>${esc(title)}</h2><span class="muted" style="font-size:14px">${sub && L.length === 1 ? sub.replace(/ · $/, '') : sub + L.length + ' đề'}</span></div>${S.length ? `<div class="grid g-auto">${S.map(card).join('')}</div>` : ''}${G ? A.guestMore(gt.more, '', '', ex, !S.length) : ''}${!G && filter === 'all' && L.length > cap + 1 ? `<button class="btn b-o btn-sm" data-allg="${esc(gid)}" style="align-self:center">${esc(all ? (A.UI_TEXT || {}).practiceLess || 'Thu gọn' : ((A.UI_TEXT || {}).practiceMore || 'Xem đủ {n} đề').replace('{n}', L.length))}</button>` : ''}</section>`; };
        /* Đầu trang gọn (docs/10 mục 7): 1 dòng giới thiệu + 1 dòng cách bấm giờ (người duyệt 16/12: học viên mới cần biết ngay, title của ô Bộ đếm không hiện trên điện thoại). Không có bé vì khối Luyện nhanh ngay dưới đã có bé */
        if (!inEx.length) return `${A.pageHead({ lead: '', title: `Luyện tập ${esc(ex)}` })}
        ${exams.length > 1 ? `<div class="pr-ex"><div class="filters" role="group" aria-label="Chọn kỳ thi" data-nosnap>${exams.map((e) => `<button data-ex="${e}" aria-pressed="${ex === e}">${e} <small>${A.PRACTICE.filter((t) => A.examOf(t) === e).length}</small></button>`).join('')}</div></div>` : ''}
        ${topOn ? A.practiceTop(ex) : A.mhwCard ? A.mhwCard() : ''}
        ${A.testEmpty(ex, 'luyện tập')}`;
        /* Mở đầu: có ngân hàng câu theo dạng (VSTEP) thì mời Luyện nhanh; kỳ thi khác thì mời đúng một đề nên làm trước (đang làm dở, không thì đề đầu chưa làm của mục tiêu) */
        const all = GRP.reduce((a, g) => a.concat(g.list), []).filter((t) => A.guestCan('p', t.id)), rec = all.find((t) => !going(t)) || all.find((t) => !A.testDone('p', t.id)) || all[0];
        const note = onlyMix ? esc(A.uiTx('mixLead' + (A.MOCKS.some((x) => A.examOf(x) === ex) ? '' : 'NoMock'))) : filter === 'mixed' ? esc(A.uiTx('mixLead')) : esc(A.uiTx('prNote')).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
        const recHero = () => (rec ? `${A.mhwCard ? A.mhwCard() : ''}${A.hz({ mood: 'hi', k: `<span>${esc(A.uiTx(going(rec) ? 'hzTestK' : 'hzTestGo'))}</span>`, t: esc(rec.title), s: esc([A.skMeta(rec.skill).name, A.uiTx(rec.skill === 'mixed' ? 'tcAbout' : 'tcMins', { phut: rec.mins })].join(' · ')), cta: `<button class="btn b-r" data-start="${rec.id}">${esc(A.uiTx(going(rec) ? 'hzStart' : 'mixGo'))} ${icon.next(18)}</button>` })}` : A.mhwCard ? A.mhwCard() : '');
        /* Chọn kỳ thi đứng trên cùng: mọi thứ bên dưới đổi theo, và thanh chọn không nhảy khi bấm */
        return `${exams.length > 1 ? `<div class="pr-ex"><div class="filters" role="group" aria-label="Chọn kỳ thi" data-nosnap>${exams.map((e) => `<button data-ex="${e}" aria-pressed="${ex === e}">${e} <small>${A.PRACTICE.filter((t) => A.examOf(t) === e).length}</small></button>`).join('')}</div></div>` : ''}
        ${topOn ? A.practiceTop(ex) : recHero()}
        ${A.testNote(ex)}
        <div class="pr-filters"><div class="row c-tabs" id="pr-filter" data-nosnap><div class="filters pr-sk" role="group" aria-label="Lọc theo kỹ năng">${(onlyMix ? [] : [['all', 'Tất cả']]).concat(onlyMix ? [] : sks.map((k) => [k, A.skMeta(k).name])).map((f) => `<button data-filter="${f[0]}"${f[0] === 'mixed' ? ' data-tour-at="mix"' : ''} aria-pressed="${filter === f[0]}">${f[0] !== 'all' ? icon[A.skMeta(f[0]).icon](15) : ''}${f[1]} <small>${inEx.filter((t) => f[0] === 'all' || t.skill === f[0]).length}</small></button>`).join('')}</div>${A.wbook && !(A.auth && A.auth.guest) ? (A.wbook.exam('p', ex), `<a class="btn btn-sm b-o ws-link" href="${A.url.practiceWrong()}">${icon.redo(15)} ${A.esc(A.uiTx('wbBtnP'))}${A.wbook.count('p', '', ex) ? ` <i>${A.wbook.count('p', '', ex)}</i>` : ''}</a>`) : ''}</div>
        <p class="muted pr-how">${note}</p></div>
        <div class="grp-flow${GRP.every((g) => g.list.length < 2) ? ' g1' : ''}">${GRP.map((g) => group(g.title, g.sub, g.list, g.id)).join('')}</div>
        ${!list.length ? `<div class="card empty">${cam('think', 72)}<p>Chưa có đề ${esc(ex)} cho kỹ năng này.</p></div>` : ''}`;
      },
      onClick(b) { if (b.dataset.allg) { const g = b.dataset.allg; if (openG.has(g)) openG.delete(g); else openG.add(g); return true; } if (b.dataset.ex) { ex = b.dataset.ex; A.pickExam(ex); return true; } if (b.dataset.filter) { filter = b.dataset.filter; return true; } if (b.dataset.start) { const T0 = A.PRACTICE.find((x) => x.id === b.dataset.start); if (T0 && T0.skill === 'mixed') keep = { filter, ex }; A.loc.hash = A.url.exam(b.dataset.start, !tOn(b.dataset.start)); } },
      onChange(e) { const id = e.target.dataset && e.target.dataset.timer; if (id) { if (e.target.checked) per[id] = 1; else delete per[id]; localStorage.setItem('itts-timer-per', JSON.stringify(per)); } }
    };
  };

  A.views.exam = (id, mode) => {
    const T1 = A.PRACTICE.find((x) => x.id === id); if (T1 && A.examOff && A.examOff(A.examOf(T1))) return A.views.notFound(); /* kỳ thi đang ẩn */
    if (!A.guestCan('p', id) && !A.testDone('p', id)) return A.testWall('Luyện tập', 'p', id); /* chưa có khóa còn hạn của kỳ thi: chỉ bộ đề thử; đề đã nộp vẫn mở để xem lại */
    const T = A.PRACTICE.find((x) => x.id === id);
    if (!T) return A.views.notFound();
    if (mode === 'xem') { const R = A.lastResult(id); if (!R) return A.views.exam(id, 'luyen'); return A.examRun(T, !!R.pm, null, R); }
    return T.skill === 'mixed' ? A.views.mix(T) : A.examRun(T, mode === 'luyen');
  };

  /* Bài luyện đã nộp gần nhất của từng đề (store.last), để học viên xem lại đáp án, giải thích: link A.url.result(id) trên thẻ đề và ở Lịch sử (Tiến độ).
     Giữ 40 đề mới nhất. Đề sửa trong admin làm đổi số câu, hay phần Nói (không lưu câu trả lời) thì không có gì để xem: trả null */
  const lastMap = () => { const s = store.get(); return s.last && typeof s.last === 'object' ? s.last : (s.last = {}); };
  A.lastResult = (id) => { const R = (store.get().last || {})[id], T = R && A.PRACTICE.find((x) => x.id === id); return T && T.skill !== 'mixed' && T.skill !== 'speaking' && (R.n || 0) === (T.qs || []).length ? R : null; };
  const saveLast = (T, o) => { const M = lastMap(); M[T.id] = JSON.parse(JSON.stringify(Object.assign({ at: Date.now(), n: (T.qs || []).length }, o))); Object.keys(M).sort((a, b) => M[b].at - M[a].at).slice(40).forEach((k) => delete M[k]); };

  /* Màn làm một đề một kỹ năng. host (views/mix.js): đang làm một phần của đề Tổng hợp, màn này không tự vẽ thanh trên, không tự lưu kết quả đề mà báo lại cho host */
  /* Bài không bấm giờ đang làm dở: { n, tot } (tot = 0: bài Viết) hoặc null */
  A.practiceDraft = (t) => { let D = null; try { D = JSON.parse(localStorage.getItem('itts-exam-' + t.id + '-l') || 'null'); } catch (e) { D = null; } if (!D) return null;
    const n = Object.keys(D.picks || {}).filter((k) => D.picks[k] != null && D.picks[k] !== '').length; return n || String(D.text || '').trim() ? { n, tot: (t.qs || []).length } : null; };
  A.examRun = (T, pm, host, last) => { /* last: xem lại bài đã nộp (A.lastResult) */
    const id = T.id; let evOn = null;
    const m = A.skMeta(T.skill), EX = A.examOf(T), v35 = A.isV35(T);
    let left = T.mins * 60, clk = null, run = null, tick = null, done = false, picks = {}, chk = {}, text = '', checks = {}, playing = null, stage = 0, sp = null, root, tmr = A.tm.blank(), fl = {}, only = 'all', said = false;
    const K = 'p:' + id + (pm ? ':l' : ''); A.rl.reset(K);
    const stop = () => { if (run) run(); run = null; if (tick) clearInterval(tick); tick = null; A.tts.stop(); A.ghi.stop(); if (sp && sp.t) clearInterval(sp.t); };
    /* Giữ bài đang làm khi tải lại trang (F5) */
    /* Không bấm giờ: nháp ở localStorage, đóng tab hay hôm sau vẫn làm tiếp. Có bộ đếm: chỉ giữ trong tab vì đồng hồ vẫn chạy */
    const DK = 'itts-exam-' + id + (pm ? '-l' : ''), DS = pm ? localStorage : sessionStorage;
    const saveDraft = () => { if (host) return host.save({ picks, chk, text, checks, fl, stage, done, said }); if (done) return; try { DS.setItem(DK, JSON.stringify({ left, clk, picks, chk, text, checks, tmr, fl })); } catch (e) { /* bỏ qua */ } };
    if (host) { const D = host.load(); if (D) { picks = D.picks || {}; chk = D.chk || {}; text = D.text || ''; checks = D.checks || {}; fl = D.fl || {}; stage = D.stage || 0; done = !!D.done; said = !!D.said; } }
    else if (last) { done = true; left = last.left; clk = last.clk || null; picks = last.picks || {}; text = last.text || ''; checks = last.checks || {}; tmr = last.tmr || tmr; }
    else try { const D = JSON.parse(DS.getItem(DK) || 'null'); if (D) { left = D.left; clk = D.clk || null; picks = D.picks || {}; chk = D.chk || {}; text = D.text || ''; checks = D.checks || {}; tmr = D.tmr || tmr; fl = D.fl || {}; } } catch (e) { /* bỏ qua */ }

    /* Đường dẫn dữ liệu của đề (đề Tổng hợp: thêm phần) cho nút Phản ánh, trang quản trị */
    const PATH = T.mixOf ? [A.PRACTICE.indexOf(T.mixOf), 'blocks', T.bi] : [A.PRACTICE.indexOf(T)];
    const doneL = host ? A.uiTx('mixPartDone') : pm ? 'Xem kết quả' : 'Nộp bài';
    /* Soạn bài trước khi nói (soan-noi.js): chỉ khi không có Bộ đếm (đi thi thì không có chỗ soạn) */
    const gk = (i) => 'p|' + T.id + '|' + i; /* khóa bản ghi âm của từng câu Nói */
    const SN = () => { const s = T.stages && pm && T.stages[stage]; return s ? snOf(s, { run: !!sp && sp.phase === 'speak' }) : null; };
    const mine = (s) => pm && !!A.sn.html(snOf(s, { done: true }));
    const prep = (s) => (SN() && A.sn.text(SN().key).trim() ? 0 : s.prep); /* đã soạn bài thì nói luôn, khỏi chờ giờ chuẩn bị */
    const snOf = (s, o) => Object.assign({ key: A.sn.key(T.mixOf ? T.mixOf.id : T.id, s.q), lim: s.lim, hints: s.mind }, o);
    function bar() {
      if (host) return host.bar();
      return `<header class="exam-bar"><div class="row" style="gap:12px"><a class="ib" href="#/luyen-tap" aria-label="Thoát bài luyện"${!done && !pm ? ' data-guard="Bài làm dở được giữ trong tab này nhưng đồng hồ vẫn chạy khi bạn thoát. Khi hết giờ, bài tự nộp."' : ''}>${icon.back()}</a><div><div class="eyebrow">${m.name} · ${esc(EX)}</div><b>${esc(T.title)}</b></div></div>
        ${done ? '<span class="tag t-grn">Đã nộp bài</span>' : pm ? '<span class="tag mode-l">Không bấm giờ</span>' : T.skill === 'speaking' ? `<span class="tag t-red">${stage + 1}/${T.stages.length}</span>` : `<div class="timer ${left <= 60 ? 'low' : ''}" role="timer">${icon.clock(20)} <span id="tleft">${A.fmt(left)}</span></div>`}${A.reportBtn({ where: T.title, key: 'PRACTICE', path: [A.PRACTICE.indexOf(T)], ask: !!T.qs }, 'bar')}</header>`;
    }
    /* Đoạn liên quan: chỉ gợi ý khi không bấm giờ hoặc đã nộp bài */
    const paraOf = (q) => (T.passage ? A.rl.paras(T.passage.text, { para: q.para, q: q.p, ex: q.ex, ev: q.ev }) : null);
    /* Question template khác Trắc nghiệm (Đúng/Sai, Chọn nhiều, Điền từ…): picks[i] là trạng thái làm bài của qt.js, chk[i] = đã bấm Kiểm tra (luyện không bấm giờ) */
    const isT = (q) => A.qIsT(q);
    const ans = (q, i) => (isT(q) ? !!picks[i] && A.qt.done(q, picks[i]) : picks[i] != null);
    const ok = (q, i) => A.qRight(q, picks[i]);
    const pts = () => A.setPts(T.qs, picks); /* điểm theo ý đúng (chấm từng phần) */
    const nAns = () => T.qs.filter(ans).length;
    const shown = (q, i) => !!chk[i]; /* chọn xong bấm Kiểm tra mới chấm, cùng một cách với buổi học */
    const resOf = (q, i) => (done ? (!ans(q, i) && !A.qPts(q, picks[i]).r ? 'skip' : grOf(q, i)) : pm && shown(q, i) && ans(q, i) ? grOf(q, i) : null);
    const grOf = (q, i) => (ok(q, i) ? 'good' : A.qPts(q, picks[i]).r > 0 ? 'some' : 'bad');
    /* Các câu chung một đoạn nghe (TOEIC Part 3, 4...): ô nghe ghi rõ dùng chung, lời thoại chỉ hiện khi đã làm hết nhóm để không lộ đáp án câu sau */
    const same = (q) => T.qs.map((x, k) => (x.audio === q.audio ? k : -1)).filter((k) => k >= 0);
    const auName = (q, i) => { const g = same(q); return g.length > 1 ? A.uiTx('auShared', { tu: g[0] + 1, den: g[g.length - 1] + 1 }) : `Đoạn ${i + 1}`; };
    const heard = (q) => done || same(q).every((k) => shown(T.qs[k], k));
    function mcq(q, i) {
      const c = done || (pm && shown(q, i)), ev = c ? A.qEvidence(T, q) : null, hl = (pm || done) && T.passage ? paraOf(q) : null;
      if (done && only === 'bad' && ok(q, i)) return '';
      if (isT(q)) {
        const st = picks[i] || A.qt.fresh(q);
        return `<article class="card eq${A.rl.cur(K, i)}" ${A.rl.q(K, i, hl)}><div class="eq-h"><h4>${i + 1}. ${esc(q.p || '')}</h4><div class="rl-acts"><span class="tag t-gray">${esc(A.qt.name(q.kind))}</span>${A.rl.chip(hl, (T.passage || {}).text)}${done ? '' : A.rl.flagBtn(fl[i], `data-flag="${i}"`)}${A.askCtx({ where: `Luyện tập · ${T.title} · Câu ${i + 1}`, part: T.skill === 'listening' ? 'listen' : T.skill, q: q.p || '', mine: c && A.qt.userText ? A.qt.userText(q, st) : '', opts: q.opts, key: A.qt.answerText ? A.qt.answerText(q) : '' }, 'sm')}${A.reportBtn({ where: `${T.title} · Câu ${i + 1}`, key: 'PRACTICE', path: PATH.concat('qs', i) }, 'sm')}</div></div>${q.audio ? `<div class="audio"><button class="play${playing === i ? ' on' : ''}" data-play="${i}" aria-label="Nghe đoạn ${i + 1}">${playing === i ? icon.stop() : icon.play()}</button>${A.tts.ok ? A.tts.speedBtn() : ''}<div class="meta"><b>${esc(auName(q, i))}</b>Bấm để nghe.</div></div>${c && heard(q) && A.qt.scriptOf(q) ? `<div class="transcript"><small>Lời thoại</small>${esc(A.qt.scriptOf(q))}</div>` : ''}` : ''}${q.s && !A.qt.ownsS(q.kind) ? `<div class="sent">${esc(q.s)}</div>` : ''}
          ${q.ctx ? `<div class="sent ctx">${esc(q.ctx)}</div>` : ''}${A.rl.doan(hl, (T.passage || {}).text)}<div data-pq="${i}">${A.qt.body(q, st, { checked: c, qi: '' })}</div>${c ? A.qExplain(T, q, picks[i], '') : pm ? `<button class="btn btn-sm ${ans(q, i) ? 'b-g' : 'b-x'}" data-pchk="${i}" ${ans(q, i) ? '' : 'disabled'}>Kiểm tra</button>` : ''}</article>`;
      }
      return `<article class="card eq${A.rl.cur(K, i)}" ${A.rl.q(K, i, hl)}><div class="eq-h"><h4>${i + 1}. ${esc(q.p)}</h4><div class="rl-acts">${A.rl.chip(hl, (T.passage || {}).text)}${done ? '' : A.rl.flagBtn(fl[i], `data-flag="${i}"`)}${A.askCtx({ where: `Luyện tập · ${T.title} · Câu ${i + 1}`, part: T.skill === 'listening' ? 'listen' : T.skill, q: q.p || '', mine: A.optTxt(q.opts, picks[i]), right: c ? A.optTxt(q.opts, q.a) : '', opts: q.opts, key: A.optTxt(q.opts, q.a) }, 'sm')}${A.reportBtn({ where: `${T.title} · Câu ${i + 1}`, key: 'PRACTICE', path: PATH.concat('qs', i) }, 'sm')}</div></div>${q.audio ? `<div class="audio"><button class="play${playing === i ? ' on' : ''}" data-play="${i}" aria-label="Nghe đoạn ${i + 1}">${playing === i ? icon.stop() : icon.play()}</button>${A.tts.ok ? A.tts.speedBtn() : ''}<div class="meta"><b>${esc(auName(q, i))}</b>Bấm để nghe${c || pm ? '' : A.examOf(T) === 'APTIS' ? ', đi thi được nghe hai lần' : ', đi thi chỉ được nghe một lần'}.</div></div>${c && heard(q) && A.qt.scriptOf(q) ? `<div class="transcript"><small>Lời thoại</small>${A.markIn(A.qt.scriptOf(q), ev ? [Object.assign({ n: null, on: true }, ev)] : [])}</div>` : ''}` : ''}
        ${q.pic && A.art[q.pic] ? `<div class="pic"><div>${A.art[q.pic]()}</div></div>` : ''}${A.rl.doan(hl, (T.passage || {}).text)}<div class="opts">${q.opts.map((o, k) => { let cl = ''; if (c && k === q.a) cl = 'good'; else if (c && picks[i] === k) cl = 'bad'; else if (!c && picks[i] === k) cl = 'sel'; return `<button class="opt ${cl}" data-q="${i}:${k}" ${c ? 'disabled' : ''}><span class="key">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`; }).join('')}</div>
        ${c ? A.qExplain(T, q, picks[i], T.passage && ev ? `<button class="btn btn-sm b-o ev-btn" data-ev="${i}">${icon.book ? icon.book(15) : ''} Xem trong bài</button>` : '') : pm ? `<button class="btn btn-sm ${ans(q, i) ? 'b-g' : 'b-x'}" data-pchk="${i}" ${ans(q, i) ? '' : 'disabled'}>Kiểm tra</button>` : ''}</article>`;
    }
    /* Thanh số câu: đã làm / chưa làm / đánh dấu; sau khi nộp: đúng / sai / bỏ trống */
    function qnav() {
      const nBad = done ? T.qs.filter((q, i) => !ok(q, i)).length : 0;
      const extra = done && nBad ? `<div class="filters rl-only" role="group" aria-label="Lọc câu"><button data-only="all" aria-pressed="${only === 'all'}">Tất cả <small>${T.qs.length}</small></button><button data-only="bad" aria-pressed="${only === 'bad'}">Câu sai, chưa làm <small>${nBad}</small></button></div>` : '';
      return A.rl.nav(T.qs.map((q, i) => ({ n: i + 1, attr: `data-rlnav="${i}"`, ans: ans(q, i), fl: !done && fl[i], res: resOf(q, i) })), { sticky: true, hint: done ? 'Bấm số câu để xem lại lời giải.' : pm ? '' : 'Bấm số câu để nhảy tới câu đó.', extra });
    }
    function result() {
      if (!done || !T.qs) return '';
      const { r: right, n: total, u } = pts(), skip = T.qs.reduce((t, q, i) => t + (u === 'ý' && isT(q) ? A.qt.raw(q, null).n - A.qt.filled(q, picks[i]) : ans(q, i) ? 0 : 1), 0), s10 = Math.round(right / (total || 1) * 20) / 2;
      const g = {}; T.qs.forEach((q, i) => { if (!ok(q, i) && ans(q, i)) { const t = A.qtype(T, q); g[t] = (g[t] || 0) + 1; } }); const wk = Object.keys(g).sort((x, y) => g[y] - g[x])[0];
      if (host) return host.result({ right, total, u, say: A.rl.say({ right, total, u, skip }) });
      const say = A.rl.say({ right, total, u, skip, weak: v35 && wk && g[wk] > 1 && A.QTYPES[wk] ? A.QTYPES[wk].name : '' });
      return A.clk.note(A.clk.sum([clk])) + `<section class="card pad score rl-score"><div><div class="eyebrow">Kết quả</div><div class="big">${A.num1(s10)}<small style="font-size:20px;color:var(--mute)">/10</small></div><p class="muted">Đúng ${right}/${total} ${u}${v35 ? ` · ${/^Chưa/.test(A.vstepLevel(s10)) ? A.vstepLevel(s10).replace(/^C/, 'c') : 'ước tính ' + A.vstepLevel(s10)} (đề rút gọn chỉ mang tính tham khảo)` : ' (đề rút gọn, điểm quy về thang 10 chỉ để theo dõi tiến bộ)'}</p>${v35 ? A.typeBreak(T, picks) : ''}${say}</div><div class="chips" style="margin-left:auto">${A.wbook ? A.wbook.link('p', T.id) : ''}<button class="btn b-o" data-act="again">Làm lại</button><a class="btn b-r" href="#/luyen-tap">Đề khác</a></div></section>` + (pm ? '' : A.tm.practice(T, tmr, picks, left));
    }
    function body() {
      if (T.skill === 'reading' && T.passage) {
        const marks = T.qs.map((q, i) => (done || (pm && shown(q, i))) ? Object.assign({ n: i, on: evOn === i }, A.qEvidence(T, q) || { para: -1 }) : null).filter((x) => x && x.text);
        if (!done) A.rl.start(K, 'p');
        return `<div class="exam rl-exam" ${A.rl.wrap(K)}>${A.rl.tabs(K, nAns(), T.qs.length)}<div class="sticky rl-col-p">${A.rl.passage({ key: K, title: T.passage.title, paras: T.passage.text, html: A.rl.html(A.rl.asked(T.passage.text, T.qs.map((q) => q.p)), marks) })}</div>
          <div class="stack rl-col-q">${result()}${qnav()}${T.qs.map(mcq).join('')}${done ? A.vocabChips(T) + (host ? host.foot() : '') : `<button class="btn b-r" data-act="submit">${doneL}</button>`}</div></div>`;
      }
      if (T.qs) {
        return `<div class="exam" style="grid-template-columns:minmax(0,820px);justify-content:center" ${A.rl.wrap(K)}><div class="stack">${result()}${qnav()}${T.qs.map(mcq).join('')}${done ? (host ? host.foot() : '') : `<button class="btn b-r" data-act="submit">${doneL}</button>`}</div></div>`;
      }
      if (T.skill === 'writing') {
        const n = A.words(text);
        return `${done && !pm ? `<div class="tm-wrap">${A.tm.practice(T, tmr, picks, left, text)}</div>` : ''}<div class="exam ex-write"><div class="stack"><div class="card pad stack"><div class="eyebrow">Đề bài</div><p style="font-size:17px;line-height:1.6;white-space:pre-line">${esc(T.prompt)}</p></div>
          <label for="essay" class="vh">Bài viết</label><textarea id="essay" class="write" style="min-height:${host ? 220 : 360}px" placeholder="Bắt đầu viết…" ${done ? 'disabled' : ''}>${esc(text)}</textarea>
          <div class="row"><span class="wc ${n >= T.min ? 'ok' : ''}" id="wc">${n} / ${T.min} từ</span>${done ? '' : `<button class="btn b-r" data-act="submit">${host ? doneL : 'Nộp bài'}</button>`}</div>${done && host ? host.foot() : ''}</div>
          <div class="stack sticky"><div class="card pad stack"><b>Tiêu chí tự chấm</b><div class="checks">${T.checks.map((c, i) => `<button class="ck" data-ck="${i}" aria-pressed="${!!checks[i]}">${checks[i] ? icon.check(16) : icon.circle(16)} ${esc(c)}</button>`).join('')}</div></div>
          ${done || (pm && !host) ? `<div class="card pad stack"><b>Bài mẫu / dàn ý</b><p style="white-space:pre-line;font-size:15px;line-height:1.7">${esc(T.sample)}</p>${done && !host ? '<button class="btn b-o" data-act="again">Viết lại</button>' : ''}</div>` : `<div class="card pad muted" style="font-size:14px">${host ? esc(A.uiTx('mixSample')) : 'Bài mẫu sẽ hiện sau khi bạn nộp bài. Nếu muốn xem trước, bạn bỏ tích ô Bấm giờ nhé.'}</div>`}</div></div>`;
      }
      // speaking
      if (stage >= T.stages.length) {
        return `<div class="exam" style="grid-template-columns:minmax(0,720px);justify-content:center"><div class="card end">${cam(host && !said ? 'think' : 'happy', 72)}<h3>${esc(host && !said ? A.uiTx('spkSkip') : 'Hoàn thành phần Nói!')}</h3>${T.stages.some((s, i) => s.sample || mine(s) || A.ghi.has(gk(i))) ? `${T.stages.some((s) => s.sample) ? `<p class="muted">${esc(A.uiTx('spkDone'))}</p>` : ''}<div class="spk-rv">${T.stages.map((s, i) => !s.sample && !mine(s) && !A.ghi.has(gk(i)) ? '' : `<details class="mk-tr"><summary>${i + 1}. ${esc(s.q)}</summary>${A.ghi.html(gk(i))}${s.sample ? `<div class="transcript">${esc(s.sample)}</div>` : ''}${pm ? A.sn.html(snOf(s, { done: true, open: true })) : ''}</details>`).join('')}</div>` : ''}${host ? host.foot() + '</div></div>' : `<div class="chips"><button class="btn b-o" data-act="again">Làm lại</button><a class="btn b-r" href="#/luyen-tap">Đề khác</a></div></div></div>`}`;
      }
      const s = T.stages[stage], pr = prep(s), ph = sp ? sp.phase : (pr ? 'prep' : 'ready'), tm = sp ? sp.time : (pr || s.lim);
      return `<div class="exam" style="grid-template-columns:minmax(0,820px);justify-content:center"><div class="card q-card">
        <div class="q-head"><span class="tag t-red">${esc(s.part)}</span><span class="muted" style="font-size:14px">${s.prep ? 'Chuẩn bị ' + A.fmt(s.prep) : 'Trả lời ngay'} · Nói ${A.fmt(s.lim)}</span></div>
        <div class="q-stage"><div class="ask"><span class="bub">${icon.chat()}</span><span class="who">${s.mind ? 'Chủ đề' : s.options ? 'Tình huống' : 'Giám khảo hỏi'}</span><div class="say">“${esc(s.q)}”</div>
          ${s.options ? `<div class="options3">${s.options.map((o, i) => `<div><b>${i + 1}.</b> ${esc(o)}</div>`).join('')}</div><p class="muted" style="font-size:14px">Bạn chọn giải pháp tốt nhất, giải thích lý do chọn và lý do không chọn hai giải pháp còn lại.</p>` : ''}
          ${s.mind ? `<div class="mind"><div class="mind-h">Gợi ý triển khai</div>${s.mind.map((x, i) => `<div class="n"><span>${i + 1}</span>${esc(x)}</div>`).join('')}</div>` : ''}</div></div>
        ${SN() ? A.sn.html(SN()) : ''}
        <div class="rec"><button class="btn btn-sm ${ph === 'speak' ? 'b-dark' : 'b-r'}" data-act="spk">${icon.mic()} ${ph === 'prep' && !sp ? 'Bắt đầu chuẩn bị' : ph === 'prep' ? 'Bỏ qua chuẩn bị' : ph === 'speak' ? 'Dừng' : ph === 'end' ? 'Nói lại' : 'Bắt đầu nói'}</button>
          <span class="hint">${ph === 'prep' && sp ? 'Đang chuẩn bị, ghi nhanh ý chính…' : ph === 'speak' ? 'Đang tính giờ nói…' : ph === 'end' ? (sp.cut ? 'Đã dừng. Bạn bấm Tiếp để sang câu sau.' : 'Hết giờ rồi! Bạn bấm Tiếp để sang câu sau.') : 'Bấm để bắt đầu.'}</span>
          <span class="clock ${tm <= 5 && sp ? 'low' : ''}" id="sclock">${A.fmt(tm)}</span></div>${ph === 'end' ? A.ghi.html(gk(stage)) : ''}
        ${s.sample ? `<details class="mk-tr"><summary>Xem câu trả lời mẫu</summary><div class="transcript">${esc(s.sample)}</div></details>` : ''}
        <div class="q-foot"><button class="btn b-o" data-act="sprev" ${stage === 0 ? 'disabled' : ''}>‹ Câu trước</button><span class="mid">${stage + 1}/${T.stages.length}</span><button class="btn b-r" data-act="snext">${stage === T.stages.length - 1 ? 'Hoàn thành' : 'Tiếp →'}</button></div></div></div>`;
    }
    /* Bài có bộ đếm: chờ học viên bấm Bắt đầu rồi mới hiện đề và chạy giờ */
    let started = T.skill === 'speaking' || pm || !!clk || !!last;
    const intro = () => A.clk.intro({ title: T.title, cancel: '#/luyen-tap', tag: `<span class="tag ${m.tag}">${m.name}</span>`,
      sub: `${T.qs ? T.qs.length + ' câu' : 'Viết tối thiểu ' + T.min + ' từ'} · ${T.mins} phút`,
      rules: ['Đồng hồ chỉ chạy khi bạn bấm Bắt đầu. Khi hết giờ, bài sẽ tự nộp.', 'Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ trong tab này nhưng đồng hồ vẫn chạy.', 'Nếu chưa muốn làm, bạn bấm Hủy để quay lại. Bài này sẽ không được tính.'] });
    function draw() { if (root) { const y = scrollY; root.innerHTML = started ? `<div class="lesson">${bar()}${host ? host.head() : ''}${body()}</div>` : `<div class="lesson">${intro()}</div>`; scrollTo(0, y); A.sn.after(root); if (host) host.drawn(); } }
    function startTimer() {
      if (T.skill === 'speaking' || pm || done || !started) return;
      if (run) run(); run = null;
      if (!clk) clk = A.clk.make(left);
      else if (A.clk.resume(clk)) A.clk.warn(DK);
      left = A.clk.secs(clk); saveDraft();
      if (left <= 0) return submit(true);
      run = A.clk.run(clk, { save: saveDraft, end: () => { left = 0; submit(true); }, flag: () => A.clk.warn(DK), tick(L) {
        left = L; const el = document.getElementById('tleft'); if (el) { el.textContent = A.fmt(L); el.parentElement.classList.toggle('low', L <= 60); }
      } });
    }
    function submit(auto) {
      stop(); done = true; if (host) saveDraft(); else DS.removeItem(DK);
      if (T.qs) { const { r: right, n: total, f } = pts(), s10 = Math.round(right / (total || 1) * 20) / 2, trang = !T.qs.some((q, i) => ans(q, i) || (isT(q) && picks[i] && A.qt.filled(q, picks[i]))); /* nộp mà chưa làm câu nào: không có điểm, không kéo điểm trung bình xuống */ T.qs.forEach((q, i) => { if (!ans(q, i) && !(isT(q) && picks[i] && A.qt.filled(q, picks[i]))) return; /* câu chưa làm không vào Sổ câu sai */ if (!pm || (!chk[i] && ans(q, i))) A.recordQ(T, i, ok(q, i), picks[i]); }); /* không bấm giờ: câu đã ghi lúc bấm Kiểm tra; quên bấm thì ghi lúc nộp */ if (!host) A.weakNudge(); if (host) host.done(); else store.addTest({ id: T.id, title: T.title + (pm ? '' : ' (có bấm giờ)'), skill: T.skill, ...(trang ? { trang: 1 } : { score10: s10 }), ...(!trang && T.qs.filter((q, i) => ans(q, i) || (isT(q) && picks[i] && A.qt.filled(q, picks[i]))).length * 2 < T.qs.length ? { phan: 1 } : {}) /* làm chưa tới nửa đề: ghi lịch sử, không tính vào điểm trung bình */, r: right, n: total, flags: A.clk.sum([clk]) }); store.addXP(Math.floor(f * A.xpRule('practiceQ') + 1e-6)); }
      else { if (host) host.done(); else store.addTest({ id: T.id, title: T.title, skill: T.skill, words: A.words(text), flags: A.clk.sum([clk]) }); store.addXP(A.xpRule('practiceSubmit')); }
      if (!host && T.skill !== 'speaking') { saveLast(T, { pm: pm ? 1 : 0, left, clk, picks, text, checks, tmr }); store.save(); }
      if (auto) A.toast('Hết giờ, bài đã được nộp.');
      draw(); window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    /* Làm lại từ đầu (đề Tổng hợp hỏi trước: host.askAgain) */
    function again() { if (last) { A.loc.hash = A.url.exam(T.id, !!pm); return; } stop(); DS.removeItem(DK); left = T.mins * 60; clk = null; tmr = A.tm.blank(); done = false; picks = {}; chk = {}; fl = {}; only = 'all'; A.rl.reset(K); evOn = null; checks = {}; stage = 0; sp = null; said = false; if (T.skill === 'writing') text = ''; if (host) saveDraft(); draw(); startTimer(); }
    function spk() {
      const s = T.stages[stage];
      const run = (phase, secs) => {
        if (sp && sp.t) clearInterval(sp.t);
        if (phase === 'speak') A.ghi.start(gk(stage)); else A.ghi.stop();
        sp = { phase, time: secs, t: setInterval(() => {
          sp.time--; const el = document.getElementById('sclock');
          if (sp.time <= 0) { clearInterval(sp.t); if (sp.phase === 'prep') run('speak', s.lim); else { sp = { phase: 'end', time: 0 }; A.ghi.stop(() => root && draw()); } draw(); return; }
          if (el) { el.textContent = A.fmt(sp.time); el.classList.toggle('low', sp.time <= 5); }
        }, 1000) };
        draw();
      };
      if (!sp) return run(prep(s) ? 'prep' : 'speak', prep(s) || s.lim);
      if (sp.phase === 'prep') return run('speak', s.lim);
      if (sp.phase === 'speak') { clearInterval(sp.t); sp = { phase: 'end', time: sp.time, cut: 1 }; A.ghi.stop(() => root && draw()); return draw(); }
      run('speak', s.lim);
    }
    return {
      title: T.title, full: true,
      edit: () => '#/soan/luyen-tap/' + T.skill + '/' + A.PRACTICE.indexOf(T),
      mount(el) { root = el; draw(); startTimer();
        /* Làm tiếp bài dở: tới câu chưa làm đầu tiên */
        const n = pm && !host && !done && T.qs ? T.qs.findIndex((q, i) => !ans(q, i)) : 0; if (n > 0) setTimeout(() => A.rl.jump(el.querySelector('[data-rlwrap]'), n), 350); },
      unmount() { stop(); A.sn.flush(); saveDraft(); },
      onClick(b) {
        const d = b.dataset;
        if (d.sn && SN()) { A.sn.click(d, SN()); return draw(); }
        if (d.act === 'begin') { started = true; draw(); scrollTo({ top: 0 }); startTimer(); return; }
        if (d.flag != null && !done) { const i = +d.flag; if (fl[i]) delete fl[i]; else fl[i] = 1; saveDraft(); draw(); return; }
        if (d.only) { only = d.only; draw(); return; }
        /* Question template khác Trắc nghiệm */
        if (d.qa != null && d.qi != null) { const box = b.closest('[data-pq]'); if (box && !done) { const i = +box.dataset.pq, q = T.qs[i]; if (pm && chk[i]) return; picks[i] = picks[i] || A.qt.fresh(q); const dd = Object.assign({}, d); A.qt.click(q, picks[i], d, draw); saveDraft(); draw(); A.qt.refocus(root.querySelector(`[data-pq="${i}"]`), dd); } return; }
        if (d.pchk != null && !done) { const i = +d.pchk; chk[i] = 1; { const r = ok(T.qs[i], i), z = !r && isT(T.qs[i]) && A.qPts(T.qs[i], picks[i]); A.tieng(r ? 'ok' : z && z.r > 0 && z.n > 1 ? 'some' : 'no'); } A.recordQ(T, i, ok(T.qs[i], i), picks[i]); if (!isT(T.qs[i])) { evOn = i; A.tts.stop(); playing = null; } saveDraft(); draw(); const mk = root.querySelector(`mark[data-evn="${i}"]`); if (mk && innerWidth > 900) mk.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
        if (d.q && !done) { const [i, k] = d.q.split(':').map(Number); if (pm && chk[i]) return; if (!pm) A.tm.pick(tmr, i, k, picks[i], T.mins * 60 - left); picks[i] = k; saveDraft(); }
        else if (d.ev != null) { const y0 = scrollY; evOn = +d.ev; draw(); const mk = root.querySelector(`mark[data-evn="${evOn}"]`); if (mk) A.rl.moBai(mk.closest('[data-rlwrap]'), y0); if (mk) mk.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
        else if (d.play != null) { const i = +d.play; if (playing === i) { A.tts.stop(); playing = null; } else if (A.tts.play(T.qs[i].audio, () => { playing = null; draw(); })) playing = i; else A.toast('Trình duyệt này chưa hỗ trợ đọc to.'); }
        else if (d.ck != null) { checks[+d.ck] = !checks[+d.ck]; saveDraft(); }
        else if (d.act === 'submit' && host && T.skill === 'writing' && A.words(text) < T.min && !d.sure) { b.dataset.sure = '1'; b.textContent = A.uiTx('mixShort', { n: A.words(text), min: T.min }); return; }
        else if (d.act === 'submit') { const tr = T.qs ? T.qs.map((q, i) => (ans(q, i) ? -1 : i)).filter((i) => i >= 0) : [];
          if (tr.length && !d.sure) { /* cùng hộp hỏi với buổi học (lesson.js hoiCham) */ A.hoiTrong(tr.map((i) => i + 1), pm ? A.uiTx('lsTrongXem') : A.uiTx('lsTrongNop')).then((v) => { if (!root) return; if (v) submit(false); else A.rl.jump(root.querySelector('[data-rlwrap]'), tr[0]); }); return; } return submit(false); }
        else if (d.act === 'again') { if (host) host.askAgain(again); else again(); return; }
        else if (d.act === 'spk') { said = true; if (host) saveDraft(); return spk(); }
        else if (d.act === 'snext' || d.act === 'sprev') { A.ghi.stop(); if (sp && sp.t) clearInterval(sp.t); sp = null; stage += d.act === 'snext' ? 1 : -1; if (stage >= T.stages.length) { done = true; if (host) { saveDraft(); host.done(); } else store.addTest({ id: T.id, title: T.title, skill: 'speaking', words: 0 }); store.addXP(20); } if (host) saveDraft(); }
        else return;
        draw();
      },
      onInput(e) {
        const t = e.target;
        if (t.id === 'sn-t' && SN()) { A.sn.input(t, SN()); const s = T.stages[stage], bt = root.querySelector('[data-act=spk]'), ck = document.getElementById('sclock'); if (s.prep && !sp && bt) { bt.lastChild.textContent = prep(s) ? ' Bắt đầu chuẩn bị' : ' Bắt đầu nói'; if (ck) ck.textContent = A.fmt(prep(s) || s.lim); } if (!said && A.sn.enough(SN())) { said = true; if (host) saveDraft(); } return; /* chỉ viết cũng tính là đã làm câu này */ }
        if (t.dataset && t.dataset.qin != null && !done) { const box = t.closest('[data-pq]'); if (!box) return; const i = +box.dataset.pq, q = T.qs[i]; if (pm && chk[i]) return; const was = ans(q, i); picks[i] = picks[i] || A.qt.fresh(q); A.qt.input(q, picks[i], t); saveDraft(); if (was !== ans(q, i)) { const k = root.querySelector(`[data-pchk="${i}"]`); if (k) { k.disabled = !ans(q, i); k.className = 'btn btn-sm ' + (ans(q, i) ? 'b-g' : 'b-x'); } const nb = root.querySelector(`[data-rlnav="${i}"]`); if (nb) nb.classList.toggle('ok', ans(q, i)); } return; }
        if (e.target.id === 'essay') { text = e.target.value; saveDraft(); const n = A.words(text), wc = document.getElementById('wc'); if (wc) { wc.textContent = n + ' / ' + T.min + ' từ'; wc.classList.toggle('ok', n >= T.min); } }
      }
    };
  };
})(window.App);
