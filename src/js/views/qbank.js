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
  A.uiTx = A.uiTx || ((k, v) => String((A.UI_TEXT || {})[k] || '').replace(/\{(\w+)\}/g, (m, x) => (v && x in v ? v[x] : m)));
  const ST = () => { const s = store.get(); s.qstat = s.qstat || {}; s.qlog = s.qlog || {}; s.qseen = s.qseen || {}; s.daily = s.daily || {}; s.pvocab = s.pvocab || {}; return s; };

  /* Dạng câu: lấy t có sẵn, không có thì đoán từ nội dung câu hỏi */
  A.qtype = (T, q) => {
    if (q.t) return q.t;
    if (T.skill === 'listening') return /^(Man|Woman):/.test(q.script || q.audio) || /Phần 2/.test(T.desc) ? 'conv' : /Part 3|Phần 3/.test(T.desc) ? 'talk' : 'ann';
    const p = q.p.toLowerCase();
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
      if (m.ask) { html = html.slice(0, i) + `<u class="rl-ask">${html.slice(i, i + e.length)}</u>` + html.slice(i + e.length); return; }
      html = html.slice(0, i) + `<mark class="ev${m.on ? ' on' : ''}" data-evn="${m.k != null ? m.k : m.n}">${html.slice(i, i + e.length)}</mark>${m.n != null ? `<sup class="ev-n">${typeof m.n === 'string' ? m.n : m.n + 1}</sup>` : ''}` + html.slice(i + e.length);
    });
    return html;
  };
  A.passageHTML = (T, marks) => `<h4>${esc(T.passage.title)}</h4>${T.passage.text.map((p, i) => `<p><b>${i + 1}</b> ${A.markIn(p, marks.filter((m) => m.para === i))}</p>`).join('')}`;

  /* Câu Luyện tập dùng Question template khác Trắc nghiệm (Đúng/Sai, Chọn nhiều, Điền từ…): pick là trạng thái làm bài của qt.js */
  A.qIsT = (q) => !!(q && q.kind && q.kind !== 'mc' && A.qt && A.qt.owns(q.kind));
  A.qRight = (q, pick) => (A.qIsT(q) ? !!pick && A.qt.grade(q, pick) : pick === q.a);
  /* Điểm một câu / một bộ câu theo số ý đúng (A.qt.points, công tắc RULES.partial). Câu trắc nghiệm: 1 ý */
  A.qPts = (q, pick) => (A.qIsT(q) ? A.qt.points(q, pick) : { r: pick != null && pick === q.a ? 1 : 0, n: 1 });
  A.setPts = (Q, picks) => { const t = Q.reduce((s, q, i) => { const p = A.qPts(q, (picks || {})[i]); s.r += p.r; s.n += p.n; s.f += p.n ? p.r / p.n : 0; return s; }, { r: 0, n: 0, f: 0 }); t.u = t.n === Q.length ? 'câu' : 'ý'; return t; }; /* f: số câu quy đổi (để tính XP) */
  /* Bản chụp câu hỏi khác Trắc nghiệm để vào sổ câu sai và làm lại đúng dạng (views/wbook.js) */
  A.wbSnap = (q, pick) => { const p = A.qPts(q, pick); return Object.assign({ q: [q.p, q.ctx, q.s && String(q.s).replace(/\{\{[^}]*\}\}/g, '____').replace(/\[\[|\]\]/g, ''), !q.p && !q.s ? A.qt.name(q.kind) : ''].filter(Boolean).join(' · '), qx: q, opts: [A.qt.answerText(q)], a: 0, u: pick ? A.qt.userText(q, pick) : '' }, p.r > 0 && p.n > 1 ? { pr: [p.r, p.n] } : {}); };
  A.recordQ = (T, i, ok, pick) => {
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
  /* Thẻ đề dùng chung cho Luyện tập, Tổng hợp, Thi thử (anh 22/12/2026: "thiết kế thiếu cân đối quá"; docs/10 mục 9).
     Hàng 1: biểu tượng + loại đề, bên phải chỉ có trạng thái (đang làm, điểm cao nhất); tiêu đề; mô tả; một dòng số liệu; một nút.
     o = { cls, attr, ico, kind, st: 'on' | 'ok' | '', stTx, title, desc, facts: [], link, foot }. Mọi chữ là chữ thường, thẻ tự thoát HTML; ico, link, foot là HTML. */
  A.testCard = (o) => `<article class="test-card${o.cls ? ' ' + o.cls : ''}"${o.attr || ''}><div class="tc-top">${o.ico}<span class="tc-kind">${esc(o.kind)}</span>${o.id && A.nguonDe ? A.nguonDe(o.id) : ''}${o.stTx ? `<span class="tc-st ${o.st}">${esc(o.stTx)}</span>` : ''}</div><h3 title="${esc(o.title)}">${esc(o.title)}</h3>${o.desc ? `<p title="${esc(o.desc)}">${esc(o.desc)}</p>` : ''}<div class="tc-facts">${o.facts.filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join('')}${o.link || ''}</div>${o.foot}</article>`;
  A.testKinds = (ks) => { const n = ks.filter((k) => k !== 'core').length, c = ks.includes('core') ? 'Core, ' : ''; return n > 3 || ks.length > 4 ? c + A.uiTx('tcSkills', { n }) : ks.map((k) => A.skMeta(k).name).join(', '); };
  A.testSeen = (id) => { const r = A.lastResult && A.url.result && A.lastResult(id); return r ? `<a class="tc-see" href="${esc(A.url.result(id))}">${esc(A.uiTx('tcView'))}</a>` : ''; }; /* xem lại bài đã nộp */
  A.testBest = (b) => (b >= 0 ? A.uiTx('tcBest', { diem: b.toFixed(1).replace(/\.0$/, '').replace('.', ',') }) : '');
  A.diffTag = (level) => { const d = A.diff(level); return `<span class="dif ${d.key}"><b>${d.name}</b>${d.cefr ? `<small>≈ ${esc(d.cefr)}</small>` : ''}</span>`; };
  /* Hàng chọn độ khó bên trong module: chỉ hiện các mức có bài */
  A.diffChips = (items, getLv, cur) => { const cnt = { all: items.length }; items.forEach((x) => { const k = A.diff(getLv(x)).key; cnt[k] = (cnt[k] || 0) + 1; }); const opts = [['all', 'Tất cả']].concat(A.DIFFS.filter((d) => cnt[d[0]])); return opts.length > 2 ? `<div class="filters dif-f" role="group" aria-label="Độ khó">${opts.map((o) => `<button data-diff="${o[0]}" aria-pressed="${cur === o[0]}">${o[1]} <small>${cnt[o[0]]}</small></button>`).join('')}</div>` : ''; };
  A.diffOk = (cur, level) => cur === 'all' || A.diff(level).key === cur;

  /* Từ vựng trong bài: nghe + lưu vào sổ tay */
  A.vocabChips = (T) => {
    const V = T.passage && T.passage.vocab; if (!V) return '';
    const pv = ST().pvocab;
    return `<section class="card pad stack"><b>Từ vựng đáng nhớ trong bài</b><div class="pv-list">${V.map((w) => `<span class="pv${pv[w[0]] ? ' on' : ''}"><button class="pv-say" data-pvsay="${esc(w[0])}" aria-label="Nghe ${esc(w[0])}">${icon.ear(14)}</button><b>${esc(w[0])}</b><small>${esc(w[1])}</small><button class="pv-add" data-pvadd="${esc(w[0])}" data-pvm="${esc(w[1])}" data-pvt="${esc(T.title)}" aria-pressed="${!!pv[w[0]]}" aria-label="${pv[w[0]] ? 'Đã lưu' : 'Lưu vào sổ tay'}: ${esc(w[0])}">${pv[w[0]] ? icon.check(14) : '＋'}</button></span>`).join('')}</div><small class="muted">Từ đã lưu nằm trong Sổ tay của tôi.</small></section>`;
  };
  document.addEventListener('click', (e) => {
    const s = e.target.closest && e.target.closest('[data-pvsay]'); if (s) { e.stopPropagation(); A.tts.play(s.dataset.pvsay); return; }
    const b = e.target.closest && e.target.closest('[data-pvadd]'); if (!b) return;
    e.stopPropagation(); const P = ST().pvocab, w = b.dataset.pvadd;
    if (P[w]) delete P[w]; else { P[w] = [b.dataset.pvm, b.dataset.pvt]; A.toast('Đã lưu "' + w + '" vào sổ tay'); }
    store.save(); const on = !!P[w];
    b.setAttribute('aria-pressed', on); b.innerHTML = on ? icon.check(14) : '＋'; b.closest('.pv').classList.toggle('on', on);
  }, true);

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
    return `<section class="card pad mhw" data-tour-at="mhw"><div class="row"><b>${icon.user ? icon.user(16) : ''} ${esc(U('hwTitle'))}</b></div><ul class="mhw-l">${L.map((h) => { const late = !h.res && h.due && h.due < A.today();
      return `<li class="mhw-i${h.res ? ' done' : ''}"><div class="mhw-t"><b>${esc(U('hwItem', { dang: A.QTYPES[h.t].name, n: h.n }))}</b><small class="muted">${h.by ? esc(h.by) : 'Mentor'}${h.due ? ' · ' + (late ? '<span class="t-red">' : '') + esc(U(late ? 'hwLate' : 'hwDue', { ngay: ddmm(h.due) })) + (late ? '</span>' : '') : ''}</small>${h.msg ? `<p class="mhw-msg">${icon.chat ? icon.chat(14) : ''}<span>${esc(U('hwMsg', { loi: h.msg }))}</span></p>` : ''}${h.res ? `<p class="mhw-res">${icon.check(14)} ${esc(U('hwDone', { r: h.res.r, n: h.res.n }))}</p>` : ''}</div><a class="btn btn-sm ${h.res ? 'b-o' : 'b-r'}" href="#/luyen-tap/bai-mentor/${encodeURIComponent(h.k)}">${esc(U(h.res ? 'hwRedo' : 'hwGo'))}</a></li>`; }).join('')}</ul></section>`;
  };

  /* Điểm mạnh, yếu theo dạng câu (trang Tiến độ; 16/12/2026 chuyển từ Luyện tập sang để danh sách đề nằm sát thanh lọc).
     Mỗi dạng: % đúng kèm số câu; dưới RULES.typeMin câu thì thanh sọc xám, không hiện % (chưa đủ để đánh giá); chưa làm thì thanh trống */
  const wkSort = (W) => W.slice().sort((a, b) => (A.QTYPES[a.t].skill > A.QTYPES[b.t].skill ? -1 : A.QTYPES[a.t].skill < A.QTYPES[b.t].skill ? 1 : 0));
  const wkPick = (W) => { const seen = W.filter((x) => x.n), weakest = W.find((x) => x.ok && x.a < 0.8); return { weakest, tryT: !weakest && seen.length ? W.find((x) => !x.ok) : null }; };
  A.weakCard = () => {
    const W = A.weakTypes(), seen = W.filter((x) => x.n), U = A.uiTx;
    const bar = (x) => { const p = x.a == null ? 0 : Math.round(x.a * 100), M = A.QTYPES[x.t], sub = !x.n ? U('wkNone') : !x.ok ? U('wkFew', { n: x.n }) : U('wkCount', { r: A.ptTxt(x.r), n: x.n }); return `<a class="wk-row${x.ok ? '' : ' few'}" href="${A.url.drill(x.t)}"><span>${esc(M.name)}<small>${M.skill === 'reading' ? 'Đọc' : 'Nghe'} · ${esc(sub)}</small></span><span class="wk-bar"><i style="width:${x.ok ? p : x.n ? 100 : 0}%" class="${!x.ok ? 'few' : p >= 80 ? 'hi' : p >= 50 ? 'mid' : 'lo'}"></i></span><b>${x.ok ? p + '%' : '–'}</b></a>`; };
    const { weakest, tryT } = wkPick(W);
    return `<section class="card pad weak" data-tour-at="weak"><div class="row"><b>${esc(U('wkTitle'))}</b></div><p class="muted wk-note">${esc(seen.length ? U('wkHint', { n: Math.max(A.typeMin(), +(A.RULES || {}).typeRecent || 20), min: A.typeMin() }) : U('wkEmpty'))}</p>
        <div class="wk">${wkSort(W).map(bar).join('')}</div>
        ${weakest || tryT ? `<p class="wk-hint">${icon.bulb(14)} <a href="${A.url.drill((weakest || tryT).t)}">${esc(U(weakest ? 'wkTip' : 'wkTry', { dang: A.QTYPES[(weakest || tryT).t].name }))}</a></p>` : ''}</section>`;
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
    const hi = v35.filter((x) => A.diff(x.T.level).n <= Math.max(1, top)); /* chưa đủ câu A2 (tài khoản dùng thử) thì bù bằng câu dễ nhất đang mở */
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

  /* Luyện nhanh / luyện theo dạng: từng câu một, chấm ngay */
  A.views.drill = (kind, hwKey) => {
    const H = hwKey ? MHW()[hwKey] : null; if (hwKey && !H) return A.views.notFound(); if (H) kind = H.t;
    const daily = kind === 'daily';
    if (!daily && !A.QTYPES[kind]) return A.views.notFound();
    /* Bài Mentor giao: đủ số câu Mentor chọn, câu chưa làm hoặc làm sai trước */
    const make = () => daily ? pickDaily() : H ? (() => { const seen = ST().qseen, all = shuffle(A.allQs().filter((x) => x.t === kind)); return all.filter((x) => seen[x.k] !== 1).concat(all.filter((x) => seen[x.k] === 1)).slice(0, Math.max(1, +H.n || 10)); })() : shuffle(A.openQs().filter((x) => x.t === kind)).slice(0, 8);
    let Q = make();
    if (!Q.length && !H) { const x = A.allQs().find((y) => daily || y.t === kind); if (x) return A.testWall('Luyện tập', 'p', x.T.id, !daily); } /* dạng này chỉ có trong đề đang khóa */
    /* Bài đọc tự mở (16/12/2026, anh duyệt): mặc định khối Bài đọc trượt mở sẵn (RULES.passageOpen, tắt ở admin › Quy tắc học & điểm XP).
       showP = null là theo mặc định; học viên bấm Thu gọn/Xem bài đọc thì giữ lựa chọn đó cho các câu sau của lượt Chọn đáp án xong thì bài đọc luôn mở (không trượt, giữ đáp án vừa bấm đứng yên) để thấy chỗ tô bằng chứng; sau đó bấm Thu gọn chỉ áp cho câu đang xem (qOpen). pShown = bài đọc đang mở ở lần vẽ trước, để chỉ chạy hiệu ứng trượt khi bài đọc vừa mở ra (đổi bài hoặc bấm mở), không chạy lại khi chọn đáp án */
    let qi = 0, pick = null, sel = null, res = [], t0 = performance.now(), tEnd = 0, tick = null, root, showP = null, qOpen = null, pShown = null, pTog = false, playing = false;
    let combo = 0, best = 0, xp = 0, fx = false, started = true; /* đã bấm Bắt đầu ở trang trước thì vào thẳng câu 1, không bắt đọc nội quy (người duyệt 22/12/2026) */
    const left = () => Math.max(0, 300 - Math.floor((performance.now() - t0) / 1000));
    let run = Date.now().toString(36);
    /* Lượt đang dở giữ trên máy trong ngày: tải lại trang, điện thoại tắt tab, thoát ra rồi vào lại đều làm tiếp đúng câu đó */
    const SK = 'itts-exam-nhanh-' + (hwKey ? 'hw' : kind), keep = () => { try { if (qi >= Q.length || !res.length) localStorage.removeItem(SK); else localStorage.setItem(SK, JSON.stringify({ d: A.today(), h: hwKey || '', ks: Q.map((x) => x.k), qi, pick, res, combo, best, xp, run, s: Math.round((performance.now() - t0) / 1000) })); } catch (e) { /* đầy bộ nhớ: bỏ qua */ } };
    let resumed = false;
    { let v = null; try { v = JSON.parse(localStorage.getItem(SK) || 'null'); } catch (e) { v = null; }
      if (v && v.d === A.today() && v.h === (hwKey || '') && Array.isArray(v.ks) && Array.isArray(v.res) && v.qi < v.ks.length) { const L = v.ks.map((k) => { const [id, i] = [k.slice(0, k.lastIndexOf(':')), +k.slice(k.lastIndexOf(':') + 1)], T = A.PRACTICE.find((x) => x.id === id), q = T && (T.qs || [])[i]; return q ? { T, q, i, t: A.qtype(T, q), k } : null; });
        if (L.every(Boolean)) { Q = L; qi = v.qi; pick = v.pick; res = v.res; combo = v.combo || 0; best = v.best || 0; xp = v.xp || 0; run = v.run || run; t0 = performance.now() - (v.s || 0) * 1000; resumed = true; } } }
    /* Nhịp học: đo từ lúc câu hiện tới lúc chọn đáp án (chỉ thời gian thao tác thật) */
    const track = () => { if (!A.pace) return; if (!started || qi >= Q.length) return A.pace.leave(); if (pick == null) { const c = Q[qi]; A.pace.start('q:' + c.k + ':' + run + qi, { kd: 'q.' + c.t, sk: c.T.skill, e: A.pace.est.drill(c.T, c.q), rd: ST().qseen[c.k] != null }); } };
    /* Câu hỏi nói thẳng tới một đoạn ("What does notice 5 mean?"): khung bài đọc cuộn sẵn tới đoạn đó */
    const toPara = () => { if (pick != null || qi >= Q.length) return; const pv = root.querySelector('.dr .passage'), m = /\b(?:notice|text|paragraph|email|message|sign|advert|person|đoạn)\s*(\d+)\b/i.exec(Q[qi].q.p || ''); if (!pv || !m) return; const e = pv.querySelectorAll('p')[+m[1] - 1]; if (e) pv.scrollTop = Math.max(0, e.offsetTop - pv.offsetTop - 8); };
    const draw = () => { if (!root) return; root.innerHTML = qi >= Q.length ? end() : one(); fx = false; toPara(); track(); };
    /* Hàng chấm tiến độ: mỗi câu một chấm, đúng xanh, sai đỏ, câu đang làm viền màu bé */
    const dots = () => `<ol class="dr-dots" aria-label="Tiến độ ${Math.min(qi + 1, Q.length)}/${Q.length}">${Q.map((x, i) => { const st = res[i] === true ? 'ok' : res[i] === false ? 'no' : i === qi ? 'cur' : ''; return `<li class="${st}${fx && i === qi ? ' pop' : ''}" title="Câu ${i + 1}: ${esc(A.QTYPES[x.t].name)}"><span>${st === 'ok' ? icon.check(14) : st === 'no' ? icon.x(14) : i + 1}</span></li>`; }).join('')}</ol>`;
    function hero() {
      const ok = pick != null && pick === Q[qi].q.a, M = A.QTYPES[Q[qi].t];
      const mood = pick == null ? 'think' : ok ? (combo >= 3 ? 'combo' : 'ok') : 'sad';
      const say = pick == null ? A.line('think', qi) : ok ? (combo >= 3 ? A.line('combo', combo, combo) : A.line('ok', qi + res.length)) : A.line('no', qi);
      const L = left();
      return `<div class="dr-hero${fx ? ' fx' : ''}">
        <div class="dr-bd">${A.buddyArt(mood, 64)}</div>
        <div class="dr-say"><small>Câu ${qi + 1}/${Q.length} · <b>${esc(M.name)}</b> · ${M.skill === 'reading' ? 'Đọc' : 'Nghe'}</small><p>${say}</p></div>
        <div class="dr-pills">${daily ? `<span class="dr-pill tm${L < 60 ? ' low' : ''}" id="dr-t" aria-label="Thời gian còn lại">${icon.clock(15)} <span>${A.fmt(L)}</span></span>` : ''}
          <span class="dr-pill cb${combo >= 2 ? ' on' : ''}${fx && combo >= 2 ? ' pop' : ''}" title="Số câu đúng liên tiếp">${icon.flame(15)} x${combo}</span>
          <span class="dr-pill xp${fx && ok ? ' pop' : ''}" title="XP nhận trong lượt này">${icon.bolt(15)} ${xp} XP</span></div>
      </div>`;
    }
    function one() {
      const { T, q } = Q[qi], R = T.skill === 'reading', ev = pick != null ? A.qEvidence(T, q) : null, open = pick != null ? qOpen !== false : showP != null ? showP : A.rule('passageOpen') !== false;
      const slide = R && open && pShown !== T && (pick == null || pTog); pShown = R && open ? T : null; pTog = false;
      const ctx = R ? `<div class="dr-src"><span class="dr-src-k">Bài đọc</span><div class="dr-src-t"><b>${esc(T.passage.title)}</b><small>${T.passage.text.length} đoạn · ${esc(T.title)}</small></div><button class="btn btn-sm ${open || pick != null ? 'b-o' : 'b-r'}" data-act="ptoggle" aria-expanded="${open}" aria-controls="dr-pass">${open ? 'Thu gọn' : 'Xem bài đọc'}</button></div>${open ? `<div class="passage${slide ? ' p-in' : ''}" id="dr-pass" tabindex="0">${A.passageHTML(T, ev ? [Object.assign({ n: null, on: true }, ev)] : [])}</div>` : ''}`
        : `<div class="audio"><button class="play${playing ? ' on' : ''}" data-act="play" aria-label="Nghe đoạn">${playing ? icon.stop() : icon.play()}</button>${A.tts.ok ? A.tts.speedBtn() : ''}<div class="meta"><b>Bấm để nghe</b>${pick == null ? 'Khi luyện, bạn nghe lại được.' : ''}</div></div>${pick != null && A.qt.scriptOf(q) ? `<div class="transcript">${A.markIn(A.qt.scriptOf(q), ev ? [Object.assign({ n: null, on: true }, ev)] : [])}</div>` : ''}`;
      return `${hero()}${dots()}<section class="card pad dr">
        ${ctx}
        <div class="eq-h"><h4>${esc(q.p)}</h4><div class="rl-acts">${A.askCtx({ where: `Luyện nhanh · ${T.title} · Câu ${Q[qi].i + 1}`, part: R ? 'reading' : 'listen', q: q.p || '', mine: A.optTxt(q.opts, pick), right: pick != null ? A.optTxt(q.opts, q.a) : '', opts: q.opts, key: A.optTxt(q.opts, q.a) }, 'sm')}${A.reportBtn({ where: `${T.title} · Câu ${Q[qi].i + 1}`, key: 'PRACTICE', path: [A.PRACTICE.indexOf(T), 'qs', Q[qi].i] }, 'sm')}</div></div>
        <div class="opts">${q.opts.map((o, k) => { let cl = ''; if (pick != null && k === q.a) cl = 'good'; else if (pick === k) cl = 'bad'; else if (pick == null && sel === k) cl = 'sel'; const fly = fx && pick === k ? `<span class="xp-fly ${k === q.a ? 'ok' : ''}" aria-hidden="true">+${k === q.a ? 5 : 1} XP</span>` : ''; return `<button class="opt ${cl}" data-pk="${k}" ${pick != null ? 'disabled' : ''}><span class="key">${'ABCD'[k]}</span><span>${esc(o)}</span>${fly}</button>`; }).join('')}</div>
        ${pick != null ? A.qExplain(T, q, pick) + `<div class="chips dr-next"><button class="btn b-r" data-act="next">${qi + 1 < Q.length ? 'Câu tiếp' : 'Xem kết quả'} ${icon.next(16)}</button></div>` : `<div class="dr-chk"><button class="btn ${sel == null ? 'b-x' : 'b-g'}" data-act="check" ${sel == null ? 'disabled' : ''}>Kiểm tra</button></div>`}</section>`;
    }
    function end() {
      const r = res.filter(Boolean).length, n = Q.length, k = r >= n - 1 ? 'win' : r >= n * 0.7 ? 'ok' : r >= n / 2 ? 'mid' : 'meh';
      const sec = Math.round(((tEnd || performance.now()) - t0) / 1000);
      const conf = k === 'win' ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 5) * 0.12}s;--r:${(i * 53) % 360}deg"></i>`).join('')}</div>` : '';
      const tile = (v, l, c) => `<div class="dr-tile ${c}"><b>${v}</b><small>${l}</small></div>`;
      return `<section class="card dr-end">
        <div class="dr-end-hero">${conf}${A.buddyArt(k === 'win' ? 'win' : k === 'ok' ? 'ok' : k === 'mid' ? 'think' : 'sad', 104)}
          <div class="eyebrow">${daily ? 'Luyện nhanh 5 phút' : 'Luyện dạng ' + esc(A.QTYPES[kind].name)}</div>
          <h2>${k === 'win' ? 'Xuất sắc!' : k === 'ok' ? 'Làm tốt lắm!' : k === 'mid' ? esc(A.uiTx('drMidT', { r, n })) : 'Cố thêm chút nữa nhé!'}</h2>
          <p class="dr-end-say">${A.buddyName()}: ${k === 'mid' ? esc(A.uiTx('drMidS')) : A.line(k, r)}</p></div>
        <div class="dr-end-body">
          ${dots()}
          <div class="dr-tiles">${tile(`${r}/${n}`, 'Câu đúng', 'g')}${tile('+' + xp, 'XP nhận', 'x')}${tile('x' + best, 'Combo cao nhất', 'c')}${tile(A.fmt(sec), 'Thời gian', 't')}</div>
          ${daily ? `<p class="dr-streak">${icon.flame(16)} Đã giữ chuỗi ngày học hôm nay. Chuỗi hiện tại: <b>${store.streak()} ngày</b>.</p>` : ''}
          <div class="tb">${Q.map((x, i) => `<span class="${res[i] ? 'ok' : 'no'}">${i + 1}. ${esc(A.QTYPES[x.t].name)} ${res[i] ? icon.check(14) : icon.x(14)}</span>`).join('')}</div>
          <div class="chips">${A.wbook && res.some((x) => x === false) ? A.wbook.link('p', '') : ''}<a class="btn b-o" href="#/luyen-tap">Về Luyện tập</a><button class="btn b-r" data-act="again">${daily ? 'Thêm 5 câu' : 'Luyện tiếp dạng này'}</button></div></div></section>`;
    }
    return {
      title: daily ? 'Luyện nhanh 5 phút' : H ? A.uiTx('hwTitle') + ': ' + A.QTYPES[kind].name : 'Luyện dạng ' + A.QTYPES[kind].name, edit: () => (daily ? '#/soan/luyen-tap' : '#/dang-cau-hoi'),
      crumb: ['#/luyen-tap', 'Luyện tập'],
      html: () => `<div id="dr-root" class="stack dr-wrap"></div>`,
      mount() {
        root = document.getElementById('dr-root'); draw(); if (resumed) A.toast(A.uiTx('drGo'));
        if (daily) tick = setInterval(() => { if (!started) return; const el = document.getElementById('dr-t'); if (!el) return; const L = left(); el.lastElementChild.textContent = A.fmt(L); el.classList.toggle('low', L < 60); }, 1000);
      },
      guard: () => (started && qi < Q.length && (qi > 0 || pick != null) ? 'Bạn đang làm dở lượt luyện này. Nếu thoát ra, hôm nay vào lại là làm tiếp từ câu này.' : null),
      unmount() { if (tick) clearInterval(tick); A.tts.stop(); if (A.pace) A.pace.pause(); },
      onClick(b) {
        const d = b.dataset, cur = Q[qi];
        if (d.act === 'begin') { started = true; t0 = performance.now(); draw(); window.scrollTo({ top: 0 }); return; }
        if (d.pk != null && pick == null) { sel = +d.pk; const y = scrollY, pv = root.querySelector('.dr .passage'), py = pv ? pv.scrollTop : 0; draw(); window.scrollTo(0, y); const p2 = root.querySelector('.dr .passage'); if (p2) p2.scrollTop = py; return; } /* chọn trước, bấm Kiểm tra mới chấm: chạm nhầm không mất câu */
        if (d.act === 'check' && pick == null && sel != null) {
          b = root.querySelector(`[data-pk="${sel}"]`) || b; pick = sel; sel = null; A.tts.stop(); playing = false; const ok = pick === cur.q.a; res[qi] = ok; A.tieng(ok ? 'ok' : 'no');
          A.recordQ(cur.T, cur.i, ok, pick); store.addXP(ok ? A.xpRule('practiceQ') : A.xpRule('drillWrong'));
          if (A.pace) A.pace.after(A.pace.answer('q:' + cur.k + ':' + run + qi, ok)); xp += ok ? A.xpRule('practiceQ') : A.xpRule('drillWrong');
          /* Bài đọc đang thu gọn mà nay mở ra để thấy bằng chứng: giữ đáp án vừa bấm đứng yên trên màn (bù phần bài đọc cao thêm) */
          const y0 = b.getBoundingClientRect().top;
          combo = ok ? combo + 1 : 0; best = Math.max(best, combo); fx = true; keep(); draw();
          const nb = root.querySelector(`[data-pk="${pick}"]`); if (nb) window.scrollBy(0, nb.getBoundingClientRect().top - y0);
          if (qi + 1 >= Q.length) A.weakNudge();
          const m = root.querySelector('mark.ev'), pv = m && m.closest('.passage'); if (pv) pv.scrollTo({ top: Math.max(0, m.offsetTop - pv.offsetTop - 40), behavior: 'smooth' });
          return;
        }
        if (d.act === 'ptoggle') { const now = !root.querySelector('.dr .passage'); if (pick != null) qOpen = now; else showP = now; pTog = now; draw(); const t = root.querySelector('[data-act=ptoggle]'); if (t) t.focus({ preventScroll: true }); return; }
        if (d.act === 'play') { if (playing) { A.tts.stop(); playing = false; } else if (A.tts.play(cur.q.audio, () => { playing = false; draw(); })) playing = true; else A.toast('Trình duyệt này chưa hỗ trợ đọc to.'); draw(); return; }
        if (d.act === 'next') {
          qi++; pick = null; sel = null; qOpen = null; keep();
          if (qi >= Q.length && daily) { const s = ST(), r = res.filter(Boolean).length, p = s.daily[A.today()]; s.daily[A.today()] = { r: Math.max(r, p ? p.r : 0), n: Q.length }; store.addXP(A.xpRule('drillBonus')); xp += A.xpRule('drillBonus'); }
          if (qi >= Q.length) { tEnd = performance.now(); if (H) { H.res = { r: res.filter(Boolean).length, n: Q.length, at: Date.now() }; store.save(); } }
          draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); return;
        }
        if (d.act === 'again') { run = Date.now().toString(36); Q = make(); qi = 0; pick = null; sel = null; qOpen = null; showP = null; pShown = null; res = []; t0 = performance.now(); tEnd = 0; combo = 0; best = 0; xp = 0; draw(); window.scrollTo({ top: 0 }); }
      }
    };
  };
})(window.App);
