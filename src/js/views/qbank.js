/* Ngân hàng câu Đọc/Nghe: dạng câu hỏi, thống kê điểm yếu, tô sáng chỗ chứa đáp án, luyện nhanh 5 phút và luyện theo dạng */
(function (A) {
  const { esc, icon, cam, store } = A;

  A.QTYPES = {
    main: { name: 'Ý chính', skill: 'reading', tip: 'Bạn đọc câu đầu mỗi đoạn trước. Đáp án đúng phải nói được ý của cả bài chứ không chỉ một đoạn.' },
    detail: { name: 'Chi tiết', skill: 'reading', tip: 'Bạn gạch từ khóa trong câu hỏi, tìm từ đó (hoặc từ đồng nghĩa) trong bài rồi đọc kỹ câu chứa nó.' },
    vocab: { name: 'Từ trong ngữ cảnh', skill: 'reading', tip: 'Bạn thay từng đáp án vào chỗ từ gốc rồi đọc lại cả câu. Đáp án làm câu vẫn hợp nghĩa là đáp án đúng.' },
    infer: { name: 'Suy luận', skill: 'reading', tip: 'Đáp án không nằm nguyên văn trong bài. Bạn tìm câu liên quan rồi tự hỏi điều gì chắc chắn đúng dựa vào câu đó.' },
    purpose: { name: 'Mục đích & quan điểm', skill: 'reading', tip: 'Bạn để ý các từ chỉ thái độ (however, yet, in the writer’s view) và câu cuối đoạn.' },
    ann: { name: 'Thông báo ngắn', skill: 'listening', tip: 'Bạn đọc trước câu hỏi và đoán loại thông tin cần nghe (số, giờ, địa điểm). Cẩn thận với các bẫy “instead of”, “no longer”.' },
    conv: { name: 'Hội thoại', skill: 'listening', tip: 'Bạn nghe đến hết lượt nói thứ hai, vì người nói hay đổi ý (but, actually, how about…).' },
    talk: { name: 'Bài nói dài', skill: 'listening', tip: 'Bạn chú ý các từ báo hiệu ý chính như the most important, first, finally, my conclusion is…' }
  };
  /* Chữ sửa được ở admin › Trải nghiệm học viên › Chữ trên app (A.UI_TEXT), {x} là chỗ app tự điền */
  A.uiTx = A.uiTx || ((k, v) => A.dien((A.UI_TEXT || {})[k], v));
  const ST = () => { const s = store.get(); s.qstat = s.qstat || {}; s.qlog = s.qlog || {}; s.qseen = s.qseen || {}; s.daily = s.daily || {}; s.pvocab = s.pvocab || {}; return s; };

  /* Dạng câu: lấy t có sẵn, không có thì đoán từ nội dung câu hỏi */
  A.qtype = (T, q) => {
    if (q.t) return q.t;
    if (T.skill === 'listening') return /^(Man|Woman):/.test(q.script || q.audio) || /Phần 2/.test(T.desc) ? 'conv' : /Part 3|Phần 3/.test(T.desc) ? 'talk' : 'ann';
    const p = String(q.p || '').toLowerCase();
    if (/mainly about|main idea|best title/.test(p)) return 'main';
    if (/closest in meaning|refers to/.test(p)) return 'vocab';
    if (/infer|imply|suggest/.test(p)) return 'infer';
    if (/purpose|opinion|view|attitude|worry|recommend/.test(p)) return 'purpose';
    return 'detail';
  };
  const quote = (s) => { const m = /“([^”]{4,})”/.exec(s || ''); return m ? m[1].replace(/[.,]$/, '').split(/\s*(?:…|\.\.\.)\s*/)[0].trim() : null; };
  /* Chỗ chứa đáp án: { para, text } cho bài đọc, { text } cho bài nghe */
  A.qEvidence = (T, q) => {
    if (T.skill === 'listening') { const s = q.ev || quote(q.ex); return s && A.qt.scriptOf(q).toLowerCase().includes(s.toLowerCase()) ? { text: s } : null; }
    if (!T.passage) return null;
    let s = q.ev || quote(q.ex);
    if (!s || A.qtype(T, q) === 'vocab') { const w = /“([^”]+)”/.exec(q.p); if (w) s = w[1]; }
    if (!s) return null;
    const para = T.passage.text.findIndex((x) => x.toLowerCase().includes(s.toLowerCase()));
    return para < 0 ? null : { para, text: s };
  };
  /* Tô sáng một đoạn chữ (đã escape) */
  A.markIn = (raw, marks) => {
    let html = esc(raw);
    marks.forEach((m) => {
      /* at = đúng vị trí trong đoạn gốc (từ được hỏi); bỏ qua chỗ rơi vào trong thẻ HTML của dấu đã đặt trước */
      const e = esc(m.text), low = html.toLowerCase(); let i = m.at != null ? esc(raw.slice(0, m.at)).length : low.indexOf(e.toLowerCase());
      while (i >= 0 && m.at == null && html.lastIndexOf('<', i) > html.lastIndexOf('>', i)) i = low.indexOf(e.toLowerCase(), i + 1);
      if (i < 0) return;
      if (m.ask) { html = html.slice(0, i) + `<u class="rl-ask font-bold underline [text-decoration-thickness:2px] [text-underline-offset:3px]">${html.slice(i, i + e.length)}</u>` + html.slice(i + e.length); return; }
      html = html.slice(0, i) + `<mark class="ev${m.on ? ' on' : ''}" data-evn="${m.k != null ? m.k : m.n}">${html.slice(i, i + e.length)}</mark>${m.n != null ? `<sup class="text-12 font-extrabold text-[#B45309] ml-0.25">${typeof m.n === 'string' ? m.n : m.n + 1}</sup>` : ''}` + html.slice(i + e.length);
    });
    return html;
  };
  A.passageHTML = (T, marks) => `<h4>${esc(T.passage.title)}</h4>${T.passage.text.map((p, i) => `<p><b>${i + 1}</b> ${A.markIn(p, marks.filter((m) => m.para === i))}</p>`).join('')}`;

  /* Câu Luyện tập dùng Question template khác Trắc nghiệm (Đúng/Sai, Chọn nhiều, Điền từ…): pick là trạng thái làm bài của qt.js */
  /* Số câu của một đề như tờ đề thật: ghép 7 tiêu đề, điền 5 từ... là 7, 5 câu, dù trên màn chỉ là một khung */
  A.soYDe = (Q) => Q.reduce((t, q) => t + ((A.qIsT(q) && A.qt.raw(q, null).n) || 1), 0);
  A.qIsT = (q) => !!(q && q.kind && q.kind !== 'mc' && A.qt && A.qt.owns(q.kind));
  A.qRight = (q, pick) => (A.qIsT(q) ? !!pick && A.qt.grade(q, pick) : pick === q.a);
  /* Điểm một câu / một bộ câu theo số ý đúng (A.qt.points, công tắc RULES.partial). Câu trắc nghiệm: 1 ý */
  A.qPts = (q, pick) => (A.qIsT(q) ? A.qt.points(q, pick) : { r: pick != null && pick === q.a ? 1 : 0, n: 1 });
  A.setPts = (Q, picks) => { const t = Q.reduce((s, q, i) => { const p = A.qPts(q, (picks || {})[i]); s.r += p.r; s.n += p.n; s.f += p.n ? p.r / p.n : 0; return s; }, { r: 0, n: 0, f: 0 }); t.u = t.n === Q.length ? 'câu' : 'ý'; return t; };
  /* Bản chụp câu hỏi khác Trắc nghiệm để vào sổ câu sai và làm lại đúng dạng (views/wbook.js) */
  A.wbSnap = (q, pick) => { const p = A.qPts(q, pick); return Object.assign({ q: [q.p, q.ctx, q.s && String(q.s).replace(/\{\{[^}]*\}\}/g, '____').replace(/\[\[|\]\]/g, ''), !q.p && !q.s ? A.qt.name(q.kind) : ''].filter(Boolean).join(' · '), qx: q, opts: [A.qt.answerText(q)], a: 0, u: pick ? A.qt.userText(q, pick) : '' }, p.r > 0 && p.n > 1 ? { pr: [p.r, p.n] } : {}); };
  A.recordQ = (T, i, ok, pick) => {
    if (A.qIsT(T.qs[i]) && A.qt.soft(T.qs[i], pick)) return; /* câu tự chấm (Viết): không có đúng sai để ghi */
    const s = ST(), q = T.qs[i], P = A.qPts(q, pick), fr = ok ? 1 : P.n ? P.r / P.n : 0, t = A.qtype(T, q), k = T.id + ':' + i;
    /* Thống kê theo dạng câu chỉ tính đề VSTEP bậc 3-5 (các dạng câu ở Luyện dạng) */
    if (A.isV35(T)) { const r = s.qstat[t] = s.qstat[t] || { r: 0, n: 0 }; r.n++; r.r += fr; const L = s.qlog[t] = s.qlog[t] || []; L.push(ok ? 1 : Math.round(fr * 100) / 100); if (L.length > 40) L.splice(0, L.length - 40); } /* qlog: 40 câu gần nhất mỗi dạng, để tính theo lần làm gần đây */
    s.qseen[k] = ok ? 1 : 0;
    /* Sổ câu sai của Luyện tập */
    if (A.wbook) A.wbook.note('p', k, ok, () => Object.assign(A.qIsT(q) ? A.wbSnap(q, pick) : { q: q.p, opts: q.opts, a: q.a, u: pick == null ? '' : q.opts[pick] }, { ex: q.ex, ctx: T.passage ? { k: 'pp', id: T.id } : null, au: q.audio || null,
      src: T.mixOf ? T.mixOf.id : T.id, src_t: (T.mixOf || T).title, pt: T.part || '', src_o: A.PRACTICE.indexOf(T.mixOf || T), o: (T.bi || 0) * 100 + i, sk: A.skMeta(T.skill).name, qn: i + 1, ty: (A.QTYPES[t] || {}).name }));
    store.save();
  };
  /* Câu của đề đang mở với người này (Luyện nhanh, luyện theo dạng): đề thuộc khóa còn hạn, hoặc bộ đề thử. Bài Mentor giao vẫn lấy từ mọi đề */
  A.openQs = () => A.allQs().filter((x) => A.guestCan('p', x.T.id));
  A.allQs = () => { const out = []; A.PRACTICE.filter(A.isV35).forEach((T) => (T.qs || []).forEach((q, i) => !A.qIsT(q) && out.push({ T, q, i, t: A.qtype(T, q), k: T.id + ':' + i }))); return out; };
  /* Điểm theo dạng câu: tính trên tối đa RULES.typeRecent câu gần nhất (qlog); máy chưa có qlog (dữ liệu cũ) thì dùng tổng qstat.
     Dưới RULES.typeMin câu thì chưa đánh giá (ok = false): không xếp vào mạnh, yếu, không gợi ý luyện dựa trên nó. */
  A.typeMin = () => Math.max(1, +(A.RULES || {}).typeMin || 5);
  const typeStat = (t) => {
    const s = ST(), L = s.qlog[t] || [], Q = s.qstat[t] || { r: 0, n: 0 }, W = Math.max(A.typeMin(), +(A.RULES || {}).typeRecent || 20);
    const use = L.length ? L.slice(-W) : null, n = use ? use.length : Q.n, r = use ? use.reduce((x, y) => x + y, 0) : Q.r;
    return { t, n, r, tot: Math.max(Q.n, L.length), a: n ? r / n : null, ok: n >= A.typeMin() };
  };
  A.typeStat = typeStat;
  A.weakTypes = () => Object.keys(A.QTYPES).map(typeStat).sort((x, y) => (y.ok - x.ok) || (x.ok ? x.a - y.a : 0) || (x.n - y.n));

  /* Báo bé dạng câu yếu nhất (đã làm từ 3 câu, đúng dưới 70%) */
  A.weakNudge = () => { const w = A.weakTypes().find((x) => x.ok && x.a < 0.7); if (w && A.buddyEvent) A.buddyEvent('weak', { t: A.QTYPES[w.t].name }); };

  /* Lời giải thích kiểu bé đồng hành + mẹo theo dạng câu */
  A.qExplain = (T, q, pick, evBtn) => {
    const ok = A.qRight(q, pick), t = A.QTYPES[A.qtype(T, q)], L = A.qIsT(q) ? A.qt.answerText(q) : 'ABCD'[q.a];
    const pp = ok ? null : A.qPts(q, pick), some = pp && pp.r > 0;
    return `<div class="fb ${ok ? 'ok' : some ? 'some' : 'no'} qx"><div class="fbs-res">${ok ? `${icon.check(18)} Chính xác${A.qIsT(q) ? '' : `: <b>${L}</b>`}` : `${some ? icon.info(18) : icon.x(18)} ${A.qIsT(q) ? A.qt.noText(q, pick) : `<span>Đáp án đúng: <b>${esc(L)}</b></span>`}`}</div><div class="qx-say">${cam(ok ? 'ok' : 'think', 36)}<p>${A.buddyName()}: ${esc(q.ex)}</p></div>
      ${A.isV35(T) && t ? `<div class="qx-tip"><span class="tag t-gray">${esc(t.name)}</span><span>${icon.bulb(14)} ${esc(t.tip)}</span></div>` : ''}${evBtn || ''}</div>`;
  };

  /* Độ khó: một mức duy nhất, kèm trình độ tương đương (lấy mức cao của khoảng) */
  A.DIFFS = [['d1', 'Cơ bản'], ['d2', 'Trung bình'], ['d3', 'Nâng cao']];
  A.diff = (level) => { const top = String(level || '').split(/[–-]/).pop().trim(), n = /^\d+$/.test(top) ? (+top >= 750 ? 3 : +top >= 650 ? 2 : 1) /* TOEIC tính bằng điểm */ : /C/.test(top) ? 3 : top === 'B2' ? 2 : 1; return { n, key: 'd' + n, name: A.DIFFS[n - 1][1], cefr: top }; };
  /* Chữ trên thẻ đề (next/man/luyen-tap/the-de.tsx) */
  A.testKinds = (ks) => { const n = ks.filter((k) => k !== 'core').length, c = ks.includes('core') ? 'Core, ' : ''; return n > 3 || ks.length > 4 ? c + A.uiTx('tcSkills', { n }) : ks.map((k) => A.skMeta(k).name).join(', '); };
  A.testBest = (b) => (b >= 0 ? A.uiTx('tcBest', { diem: b.toFixed(1).replace(/\.0$/, '').replace('.', ',') }) : '');
  A.diffTag = (level) => { const d = A.diff(level); return `<span class="dif ${d.key}"><b>${d.name}</b>${d.cefr ? `<small>≈ ${esc(d.cefr)}</small>` : ''}</span>`; };
  /* Hàng chọn độ khó bên trong module: chỉ hiện các mức có bài */
  A.diffOk = (cur, level) => cur === 'all' || A.diff(level).key === cur;

  /* Kết quả theo dạng câu của một bài */
  A.typeBreak = (T, picks) => {
    const g = {}; T.qs.forEach((q, i) => { const t = A.qtype(T, q); g[t] = g[t] || [0, 0]; const p = A.qPts(q, picks[i]); g[t][1] += p.n; g[t][0] += p.r; });
    return `<div class="tb">${Object.keys(g).map((t) => `<span class="${g[t][0] === g[t][1] ? 'ok' : g[t][0] ? '' : 'no'}">${esc(A.QTYPES[t].name)} <b>${g[t][0]}/${g[t][1]}</b></span>`).join('')}</div>`;
  };

  /* Bài luyện Mentor giao (store.mhw): lấy từ các lượt của mình trên máy chủ, giữ lại trên máy để còn thấy sau khi hết ngày.
     Khóa = mã lượt + giờ giao. res = { r, n, at } khi làm xong ở #/luyen-tap/bai-mentor/<khóa>. */
  const MHW = () => { const s = store.get(); s.mhw = s.mhw || {}; return s.mhw; };
  A.mhwList = () => Object.entries(MHW()).map(([k, h]) => Object.assign({ k }, h)).filter((h) => A.QTYPES[h.t]).sort((a, b) => (b.at || 0) - (a.at || 0));
  A.mhwSync = (L, onNew) => {
    const M = MHW(); let ch = false;
    L.forEach((x) => { const h = x.hw, k = String(x.id) + '-' + (h.at || 0); const o = M[k];
      if (!o) { M[k] = { t: h.t, n: +h.n || 10, due: h.due || '', msg: h.msg || '', b: h.b == null ? null : h.b, by: x.noteBy || '', at: h.at || Date.now() }; ch = true; if (onNew && Object.keys(M).length && (Date.now() - (h.at || 0)) < 864e5) onNew(h, x); }
      else if (o.t !== h.t || o.n !== +h.n || o.due !== (h.due || '') || o.msg !== (h.msg || '')) { Object.assign(o, { t: h.t, n: +h.n || 10, due: h.due || '', msg: h.msg || '' }); ch = true; } });
    if (ch) store.save();
  };
  const ddmm = (s) => (s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '');
  /* Khối Bài Mentor giao ở đầu Luyện tập: bài chưa làm, và bài vừa làm trong 3 ngày (kèm kết quả) */
  A.mhwCard = () => {
    const U = A.uiTx, L = A.mhwList().filter((h) => !h.res || Date.now() - h.res.at < 3 * 864e5).slice(0, 3);
    if (!L.length) return '';
    return `<section class="card pad mhw" data-tour-at="mhw"><div class="row"><b>${icon.user ? icon.user(16) : ''} ${esc(U('hwTitle'))}</b></div><ul class="mhw-l [list-style:none] mx-0 mt-2 mb-0 p-0 flex flex-col gap-2">${L.map((h) => { const late = !h.res && h.due && h.due < A.today();
      return `<li class="mhw-i${h.res ? ' done' : ''}"><div class="min-w-0 flex-[1_1_auto]"><b>${esc(U('hwItem', { dang: A.QTYPES[h.t].name, n: h.n }))}</b><small class="muted">${h.by ? esc(h.by) : 'Mentor'}${h.due ? ' · ' + (late ? '<span class="t-red">' : '') + esc(U(late ? 'hwLate' : 'hwDue', { ngay: ddmm(h.due) })) + (late ? '</span>' : '') : ''}</small>${h.msg ? `<p class="mhw-msg flex items-start gap-1.5 text-ink2">${icon.chat ? icon.chat(14) : ''}<span>${esc(U('hwMsg', { loi: h.msg }))}</span></p>` : ''}${h.res ? `<p class="text-[color:var(--grnI,#15803d)]">${icon.check(14)} ${esc(U('hwDone', { r: h.res.r, n: h.res.n }))}</p>` : ''}</div><a class="btn btn-sm ${h.res ? 'b-o' : 'b-r'}" href="#/luyen-tap/bai-mentor/${encodeURIComponent(h.k)}">${esc(U(h.res ? 'hwRedo' : 'hwGo'))}</a></li>`; }).join('')}</ul></section>`;
  };

  /* Điểm mạnh, yếu theo dạng câu (trang Tiến độ; 16/12/2026 chuyển từ Luyện tập sang để danh sách đề nằm sát thanh lọc).
     Mỗi dạng: % đúng kèm số câu; dưới RULES.typeMin câu thì thanh sọc xám, không hiện % (chưa đủ để đánh giá); chưa làm thì thanh trống */
  const wkSort = (W) => W.slice().sort((a, b) => (A.QTYPES[a.t].skill > A.QTYPES[b.t].skill ? -1 : A.QTYPES[a.t].skill < A.QTYPES[b.t].skill ? 1 : 0));
  const wkPick = (W) => { const seen = W.filter((x) => x.n), weakest = W.find((x) => x.ok && x.a < 0.8); return { weakest, tryT: !weakest && seen.length ? W.find((x) => !x.ok) : null }; };
  A.weakCard = () => {
    const W = A.weakTypes(), seen = W.filter((x) => x.n), U = A.uiTx;
    const bar = (x) => { const p = x.a == null ? 0 : Math.round(x.a * 100), M = A.QTYPES[x.t], sub = !x.n ? U('wkNone') : !x.ok ? U('wkFew', { n: x.n }) : U('wkCount', { r: A.ptTxt(x.r), n: x.n }); return `<a class="wk-row${x.ok ? '' : ' few'}" href="${A.url.drill(x.t)}"><span>${esc(M.name)}<small>${M.skill === 'reading' ? 'Đọc' : 'Nghe'} · ${esc(sub)}</small></span><span class="wk-bar h-2 rounded-full bg-soft overflow-hidden [&_i]:block [&_i]:h-full [&_i]:rounded-full [&_i]:bg-line2"><i style="width:${x.ok ? p : x.n ? 100 : 0}%" class="${!x.ok ? 'few' : p >= 80 ? 'hi' : p >= 50 ? 'mid' : 'lo'}"></i></span><b>${x.ok ? p + '%' : '–'}</b></a>`; };
    const { weakest, tryT } = wkPick(W);
    return `<section class="card pad weak" data-tour-at="weak"><div class="row"><b>${esc(U('wkTitle'))}</b></div><p class="muted mx-0 mt-0.5 mb-2 text-[12.5px]">${esc(seen.length ? U('wkHint', { n: Math.max(A.typeMin(), +(A.RULES || {}).typeRecent || 20), min: A.typeMin() }) : U('wkEmpty'))}</p>
        <div class="wk grid grid-cols-[repeat(2,minmax(0,1fr))] gap-y-1 gap-x-4.5 mt-2.5 max-560:grid-cols-[1fr]">${wkSort(W).map(bar).join('')}</div>
        ${weakest || tryT ? `<p class="wk-hint mx-0 mt-2 mb-0 relative [width:fit-content] max-w-full pr-3.5 pl-10 py-2.5 rounded-12 bg-ambT text-ink text-15 leading-[1.5] [&_a]:font-semibold [&_a:not(.muted)]:text-acI">${icon.bulb(14)} <a href="${A.url.drill((weakest || tryT).t)}">${esc(U(weakest ? 'wkTip' : 'wkTry', { dang: A.QTYPES[(weakest || tryT).t].name }))}</a></p>` : ''}</section>`;
  };

  /* Khối đầu trang Luyện tập (gọn, 16/12/2026): Bài Mentor giao + Luyện nhanh 5 phút cùng một hàng, dưới là một dòng gợi ý dạng nên luyện
     (không đổi theo kỹ năng hay kỳ thi đang lọc để trang không nhảy), bấm là luyện ngay. Bảng điểm mạnh, yếu đầy đủ ở trang Tiến độ. ex: kỳ thi đang xem, khác VSTEP thì Luyện nhanh ghi rõ là câu VSTEP */
  A.practiceTop = (ex) => {
    const d = ST().daily[A.today()], U = A.uiTx, hwC = A.mhwCard ? A.mhwCard() : '';
    const { weakest, tryT } = wkPick(A.weakTypes()), tip = weakest || tryT;
    return `<div class="pr-top${hwC ? ' has-hw' : ''}">${hwC}
      ${A.hz({ tour: 'daily', cls: d ? 'hz-done' : '', mood: d ? 'win' : 'hi', k: `<span>${esc(U('hzDaily'))}${ex && ex !== 'VSTEP' ? ' · ' + esc(U('topVstep')) : ''}</span>`, t: d ? esc(U('hzDailyDone', { r: d.r, n: d.n })) : esc(U(tip ? 'hzDailyT' : 'hzDailyT0')), s: tip && !(A.auth && A.auth.guest) ? '' : A.auth && A.auth.guest ? esc(U('dailyGuest')) : '',
        cta: `<a class="btn ${d ? 'b-o' : 'b-r'}" href="#/luyen-tap/luyen-nhanh">${esc(U(d ? 'hzDailyMore' : 'hzStart'))} ${icon.next(18)}</a>`, more: tip ? `<a class="hz-tip" data-tour-at="pr-tip" href="${A.url.drill(tip.t)}">${icon.bulb(15)} ${esc(U(weakest ? 'wkTip' : 'wkTry', { dang: A.QTYPES[tip.t].name }))}</a>` : '' })}</div>`;
  };

  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* Mức câu của Luyện nhanh theo chặng đang học (chưa có khóa: theo trình độ trả lời lúc tư vấn): A1, A2 chỉ gặp câu A2; mới vào chặng B1 thì phần lớn là câu A2, rồi tới B1; không đưa câu cao hơn chặng */
  function dailyPool() {
    const st = A.stageOf('VSTEP'), S = A.goalState ? A.goalState.saved() : {}, now = S.exam === 'VSTEP' ? String(S.tested || S.now || '') : '', c = st && A.findCourse(A.myCourse()), lv = st || (/^(0|A1|A2)$/.test(now) ? (now === 'A2' ? 'B1' : 'A2') : '');
    const early = lv === 'B1' && (st ? A.courseDoneN(c) < A.courseTotalN(c) / 3 && (!now || /^(0|A)/.test(now)) : true), v35 = A.openQs(), top = { A2: 0, B1: 1, B2: 2 }[lv] ?? 3;
    const a2 = lv === 'A2' || early ? [].concat(...A.PRACTICE.filter((T) => A.examOf(T) === 'VSTEP' && !A.isV35(T) && A.courseOfT(T) === 'vstep-a2' && A.guestCan('p', T.id) && /^(reading|listening)$/.test(T.skill)).map((T) => (T.qs || []).map((q, i) => ({ T, q, i, t: A.qtype(T, q), k: T.id + ':' + i })))).filter((x) => !A.qIsT(x.q) && x.q.p && x.q.opts && (x.T.skill === 'reading' ? x.T.passage && Array.isArray(x.T.passage.text) : x.q.audio)) : [];
    /* Kho OLMS chưa có đề VSTEP A2: người mới lấy phần dễ nhất của đề, là Nghe Part 1 (thông báo ngắn) và bài đọc số 1. Có đề A2 (vstep-a2) thì câu đó được ưu tiên */
    const de = v35.filter((x) => x.T._ol === 'VTb' || (x.T._ol === 'VDoc' && /-1$/.test(x.T.id)));
    if (a2.length < 5 && de.length >= 5) a2.push(...de);
    const hi = v35.filter((x) => A.diff(x.T.level).n <= Math.max(1, top)); /* chưa đủ câu dễ (tài khoản dùng thử) thì bù bằng câu dễ nhất đang mở */
    return a2.length >= 5 && lv === 'A2' ? { all: a2, easy: [] } : { all: hi.length ? hi : v35, easy: early || lv === 'A2' ? a2 : [] };
  }
  function pickDaily() {
    const { all, easy } = dailyPool(), seen = ST().qseen, W = A.weakTypes().map((x) => x.t);
    const fresh = (x) => seen[x.k] !== 1;
    const out = shuffle(easy.filter(fresh)).slice(0, 3);
    [W[0], W[1], W[0], W[2], W[1]].forEach((t) => { const c = shuffle(all.filter((x) => x.t === t && fresh(x) && !out.includes(x))); if (c[0] && out.length < 5) out.push(c[0]); });
    shuffle(all.filter((x) => !out.includes(x))).forEach((x) => { if (out.length < 5) out.push(x); });
    return out;
  }

  /* Luyện nhanh, luyện theo dạng: chọn câu. Màn làm bài: next/man/luyen-tap/LuyenNhanh.tsx.
     Bài Mentor giao: đủ số câu Mentor chọn, câu chưa làm hoặc làm sai trước */
  A.luyenNhanh = {
    chon(kind, bai) {
      if (kind === 'daily') return pickDaily();
      if (!bai) return shuffle(A.openQs().filter((x) => x.t === kind)).slice(0, 8);
      const seen = ST().qseen, all = shuffle(A.allQs().filter((x) => x.t === kind));
      return all.filter((x) => seen[x.k] !== 1).concat(all.filter((x) => seen[x.k] === 1)).slice(0, Math.max(1, +bai.n || 10));
    },
    /* Lượt đang dở lưu theo khóa "<đề>:<số>" */
    lai(k) { const id = k.slice(0, k.lastIndexOf(':')), i = +k.slice(k.lastIndexOf(':') + 1), T = A.PRACTICE.find((x) => x.id === id), q = T && (T.qs || [])[i]; return q ? { T, q, i, t: A.qtype(T, q), k } : null; },
    /* Dạng này chỉ có trong đề đang khóa: trả mã đề để hiện lời mời */
    coDe(kind) { const x = A.allQs().find((y) => kind === 'daily' || y.t === kind); return x ? x.T.id : null; },
    bai: (k) => (k && MHW()[k]) || null,
    ghiNgay(r, n) { const s = ST(), p = s.daily[A.today()]; s.daily[A.today()] = { r: Math.max(r, p ? p.r : 0), n }; store.save(); },
    daGap: (k) => ST().qseen[k] != null
  };
})(window.App);
