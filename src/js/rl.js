/* Đọc – Nghe sinh động, dùng chung cho Luyện tập, Thi thử và Buổi học (giữ đúng bố cục đề thật):
   - A.rl.paras(...)   câu hỏi liên quan đoạn nào: trường `para` trong dữ liệu, chưa có thì tự nhận
   - A.rl.passage(...) bài đọc đánh số đoạn; bấm vào câu hỏi thì đoạn liên quan sáng lên
   - A.rl.q / chip     thuộc tính cho thẻ câu hỏi, nút "Đoạn 2" (chuyển sang bài đọc trên điện thoại)
   - A.rl.tabs(...)    điện thoại: chuyển Bài đọc / Câu hỏi
   - A.rl.nav(...)     thanh số câu: đã làm, chưa làm, đánh dấu; sau khi nộp: đúng, sai
   - A.rl.flagBtn      nút Đánh dấu xem lại
   - A.rl.say / explain  bé đồng hành nhận xét kết quả và giải thích từng câu
   Chế độ bấm giờ và thi thử đang làm bài: không truyền danh sách đoạn → không có gợi ý. */
(function (A) {
  const { esc, icon } = A;
  const ST = {};
  const st = (k) => (ST[k] = ST[k] || { q: null, p: [], tab: 'q' });
  const NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7 };
  const norm = (s) => String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
  const rl = A.rl = {};

  /* Trường para: 2 (đoạn 2), "2,3" hoặc [2,3]; 0 = cả bài. Trả về chỉ số từ 0; [] = cả bài; null = chưa có */
  rl.parse = (v, n) => {
    if (v == null || v === '') return null;
    const a = (Array.isArray(v) ? v : String(v).split(/[^\d]+/)).filter((x) => x !== '').map(Number).filter(Number.isInteger);
    if (!a.length) return null;
    if (a.includes(0)) return [];
    const out = [...new Set(a.filter((x) => x >= 1 && x <= n).map((x) => x - 1))].sort((x, y) => x - y);
    return out.length ? out : null;
  };
  /* Tự nhận: 1) câu hỏi nhắc "paragraph 2", "the last paragraph", "đoạn 2"; 2) câu hỏi về cả bài; 3) câu trích trong giải thích (hoặc từ được hỏi) nằm ở đoạn nào */
  rl.guess = (paras, qt, ex, ev) => {
    const n = (paras || []).length; if (!n) return null;
    const q = norm(qt), out = [], N0 = nhan(paras), so = (x) => (N0 && N0[0][2] === 'Paragraph' ? N0.findIndex((m) => +m[3] === +x) + 1 : +x), add = (k) => { if (k >= 1 && k <= n && !out.includes(k - 1)) out.push(k - 1); };
    let m; const w = (x) => so(/^\d+$/.test(x) ? x : NUM[x]);
    const r1 = /paragraphs?\s+(\d+|one|two|three|four|five|six|seven)(?:\s*(?:and|&|,|or|-|–)\s*(\d+|one|two|three|four|five|six|seven))?/g;
    while ((m = r1.exec(q))) { add(w(m[1])); if (m[2]) add(w(m[2])); }
    const r2 = /\b(first|second|third|fourth|fifth|sixth|seventh|last|final|opening|closing|concluding)\s+paragraph/g;
    while ((m = r2.exec(q))) add(/last|final|closing|concluding/.test(m[1]) ? n : m[1] === 'opening' ? 1 : NUM[m[1]]);
    const r3 = /đoạn\s+(\d+)/g; while ((m = r3.exec(q))) add(so(m[1]));
    const T = rl.ten(paras); if (T) { const r5 = /(?:đoạn|paragraph)\s+([a-h])(?![\p{L}])/gu; while ((m = r5.exec(q))) add(T.indexOf(m[1].toUpperCase()) + 1); }
    if (out.length) return out.sort((x, y) => x - y);
    if (/mainly (about|discuss)|main (idea|point|topic|purpose|aim)|best title|title for the passage|passage as a whole|whole passage|the passage (is|was) (mostly|mainly)|primary purpose|purpose of the passage|writer'?s? (main )?purpose|author'?s? (main )?purpose|summar|overall (attitude|tone|opinion|view|position)|main conclusion|(writer|author)'?s? (overall |general )?(attitude|view|position|opinion|conclusion)/.test(q)) return [];
    /* Giải thích ghi rõ "đoạn 2", "đoạn cuối", "đoạn đầu" */
    const e = norm(ex); const r4 = /đoạn\s+(\d+|đầu|cuối)/g;
    while ((m = r4.exec(e))) add(m[1] === 'đầu' ? 1 : m[1] === 'cuối' ? n : so(m[1]));
    if (out.length) return out.sort((x, y) => x - y);
    const P = paras.map(norm);
    const find = (s) => { s = norm(s).replace(/^[\s.,;:"']+|[\s.,;:"'!?]+$/g, ''); if (s.length < 3) return -1; return P.findIndex((p) => p.includes(s)); };
    const quotes = (t) => { const r = [], re = /"([^"]{3,})"/g; let x; t = norm(t); while ((x = re.exec(t))) x[1].split(/\s*(?:…|\.\.\.)\s*/).forEach((y) => { if (y.trim().length >= 3) r.push(y); }); return r; };
    [].concat(ev ? [ev] : [], quotes(ex)).forEach((s) => { const i = find(s); if (i >= 0 && !out.includes(i)) out.push(i); });
    if (out.length) return out.sort((x, y) => x - y);
    quotes(qt).forEach((s) => { const i = find(s); if (i >= 0 && !out.includes(i)) out.push(i); });
    return out.length ? out.sort((x, y) => x - y) : null;
  };
  /* o: { para, q (chữ câu hỏi), ex, ev } */
  rl.paras = (paras, o) => { const n = (paras || []).length; if (!n) return null; const v = rl.parse(o.para, n); return v != null ? v : rl.guess(paras, o.q, o.ex, o.ev); };
  /* Câu chứa đáp án trong lời thoại (bài nghe): trường ev, không có thì lấy câu trích trong giải thích */
  rl.evText = (text, ex, ev) => { const t = norm(text), c = [].concat(ev ? [ev] : [], (norm(ex).match(/"([^"]{4,})"/g) || []).map((x) => x.slice(1, -1).split(/\s*(?:…|\.\.\.)\s*/)[0])); for (const x of c) { const y = norm(x).replace(/[\s.,;:!?]+$/, ''); const i = t.indexOf(y); if (y.length >= 4 && i >= 0) { const r = String(text).replace(/\s+/g, ' ').trim(); return r.length === t.length ? r.slice(i, i + y.length) : y; } } return null; };
  /* Bài đã ghi sẵn chữ đầu đoạn "[A] …", "B …": gọi đoạn theo chữ đó, không đánh thêm số để khỏi thành hai tên (câu hỏi ghi "đoạn B") */
  const CHU = /^\s*\[?([A-H])[\]).]?\s+/;
  /* Đoạn tự ghi tên "Paragraph 0: …", "Person A: …" (APTIS): gọi đúng tên đó, không đánh thêm số bên cạnh (đoạn ví dụ là số 0 nên đánh thêm sẽ lệch một) */
  const NHAN = /^\s*((Paragraph|Person)\s+(\d+|[A-H]))\s*[:.]\s*/, nhan = (paras) => { const L = (paras || []).map((t) => NHAN.exec(String(t || ''))); return L.length > 1 && L.every(Boolean) ? L : null; };
  rl.ten = (paras) => { const N = nhan(paras); if (N) return N.map((m) => m[3]); const L = (paras || []).map((t) => (CHU.exec(String(t || '')) || [])[1]); return L.length > 1 && L[0] === 'A' && L[1] === 'B' ? L.map((x, i) => (x === String.fromCharCode(65 + i) ? x : '')) : null; };
  rl.label = (list, paras) => { const T = rl.ten(paras), N = nhan(paras); return list == null ? '' : list.length ? (N && N[0][2] === 'Person' ? 'Person ' : 'Đoạn ') + list.map((x) => (T && T[x]) || x + 1).join(', ') : 'Cả bài'; };

  /* Từ, cụm từ được hỏi (“The word “dense” in paragraph 4…”): chỗ của nó trong bài, để gạch chân sẵn cho dễ tìm.
     Câu hỏi có kèm ngữ cảnh trong ngoặc thì tìm theo ngữ cảnh; từ lặp lại nhiều lần mà không có ngữ cảnh thì không đoán. */
  rl.asked = (paras, qs) => {
    const out = [], P = (paras || []).map((t) => String(t || '').replace(/[’‘]/g, "'"));
    (qs || []).forEach((q) => {
      const s = String(q || '').replace(/[’‘]/g, "'"), m = /\b(?:words?|phrase|expression|pronoun)\s+[“"]([^”"]{1,40})[”"]/i.exec(s); if (!m) return;
      const w = m[1].trim(), rx = (x) => new RegExp('(^|[^\\w])(' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![\\w])', 'gi');
      const n = /paragraph (\d+)/i.exec(s), last = /last paragraph/i.test(s), only = n ? +n[1] - 1 : last ? P.length - 1 : /first paragraph/i.test(s) ? 0 : null;
      const c = /[”"][^“"(]*\([“"]([^”"]+)[”"]\)/.exec(s), ctx = c ? c[1].replace(/\s*(…|\.\.\.)\s*$/, '').trim() : '';
      const hits = [];
      P.forEach((t, i) => { if (only != null && i !== only) return;
        if (ctx) { const j = t.toLowerCase().indexOf(ctx.toLowerCase()); if (j < 0) return; const k = rx(w).exec(ctx); if (k) hits.push({ para: i, at: j + k.index + k[1].length, text: t.substr(j + k.index, w.length) }); return; }
        for (const k of t.matchAll(rx(w))) hits.push({ para: i, at: k.index + k[1].length, text: k[2] }); });
      if (hits.length === 1 && !out.some((x) => x.para === hits[0].para && x.at < hits[0].at + w.length && hits[0].at < x.at + x.text.length)) out.push({ ask: true, para: hits[0].para, at: hits[0].at, text: String(paras[hits[0].para]).substr(hits[0].at, w.length) });
    });
    return out;
  };
  /* Câu chứa đáp án có sẵn từ được hỏi bên trong thì chỉ tô cả câu. Đoạn văn i đã gạch chân từ được hỏi và tô câu chứa đáp án (marks: [{ para, text, n, on }]). Từ được hỏi đặt trước, từ cuối đoạn lên đầu đoạn để vị trí không xê dịch */
  /* Chỗ chứa đáp án của từng câu hỏi: trường ev, câu trích trong giải thích, không có thì chính chữ của đáp án đúng nếu nó nằm đúng một chỗ trong bài.
     texts: các đoạn (hoặc [lời thoại]); so(i): số câu hiện trên màn. Một chỗ dùng cho nhiều câu thì mang đủ các số */
  rl.marks = (texts, qs, so, key) => {
    const M = [];
    (qs || []).forEach((x, i) => {
      let k = -1, t = null; texts.some((y, j) => { t = rl.evText(y, x.ex, x.ev); if (t) k = j; return t; });
      if (!t && x.kind === 'mc' && x.opts && !/^(true|false|not given|both|neither|man|woman)\b/i.test(x.opts[x.a] || '')) { const o = norm(x.opts[x.a]).replace(/[.!?]+$/, ''); if (o.length >= 4) { const co = []; texts.forEach((y, j) => { const s = ' ' + norm(y).replace(/[^\p{L}\p{N}'-]+/gu, ' ') + ' ', w = ' ' + o.replace(/[^\p{L}\p{N}'-]+/gu, ' ') + ' '; const n = s.split(w).length - 1; for (let z = 0; z < n; z++) co.push(j); }); if (co.length === 1) { const y = String(texts[co[0]]), z = y.toLowerCase().replace(/[’‘`]/g, "'").indexOf(o); if (z >= 0) { k = co[0]; t = y.slice(z, z + o.length); } } } }
      if (!t) return;
      const cu = M.find((m) => m.para === k && (m.text.toLowerCase().includes(t.toLowerCase()) || t.toLowerCase().includes(m.text.toLowerCase())));
      if (cu) { if (t.length > cu.text.length) cu.text = t; cu.k += ' ' + i; cu.n = cu.n + ', ' + so(i); cu.on = cu.on || rl.on(key, i); } else M.push({ para: k, text: t, k: String(i), n: String(so(i)), on: rl.on(key, i) });
    });
    return M;
  };
  rl.html = (asked, marks) => (t, i) => A.markIn(t, (asked || []).filter((m) => m.para === i && !(marks || []).some((x) => x.para === i && x.text.includes(m.text))).sort((a, b) => b.at - a.at).concat((marks || []).filter((m) => m.para === i)));

  /* Bài đọc: o = { key, title, paras, num (mặc định có số đoạn), html(text, i) để tô câu trích } */
  /* Số câu khoanh tròn ①…⑳ trong bài: vẽ cùng một cỡ (nhiều phông chỉ có tới ⑨, từ ⑩ nhỏ hẳn) */
  rl.so = (h) => String(h).replace(/[\u2460-\u2473]/g, (x) => `<span class="rl-so inline-grid place-items-center min-w-[1.55em] h-[1.55em] px-[.2em] py-0 border border-current [border-radius:99px] [font-size:.72em] leading-none font-semibold [vertical-align:.12em]">${x.charCodeAt(0) - 0x245F}</span>`);
  rl.passage = (o) => {
    const s = st(o.key), N = nhan(o.paras), T = N ? N.map((m) => m[1]) : rl.ten(o.paras), chu = (h, i) => (T && T[i] ? h.replace(N ? NHAN : CHU, '') : h);
    return `<div class="passage rl-pass${o.cls ? ' ' + o.cls : ''}" tabindex="0" data-rlpass aria-label="Bài đọc">${o.title ? `<h4>${esc(o.title)}</h4>` : ''}${o.paras.map((t, i) => `<p data-para="${i}"${s.p.includes(i) ? ' class="rl-hi"' : ''}>${T ? (T[i] ? `<b>${T[i]}</b> ` : '') : o.num === false ? '' : `<b>${i + 1}</b> `}${rl.so(chu(o.html ? o.html(t, i) : esc(t), i))}</p>`).join('')}</div>`;
  };
  /* Thẻ câu hỏi: thêm vào thẻ article. list = đoạn liên quan (null: không gợi ý) */
  rl.q = (key, i, list) => `data-rlq="${i}"${list ? ` data-rlp="${list.join(',')}"` : ''} tabindex="-1"`;
  rl.start = (key, tab) => { if (!ST[key]) st(key).tab = tab; }; /* thẻ mở đầu trên điện thoại (bài giảng: đọc trước) */
  rl.dang = (key) => st(key).tab; /* điện thoại đang ở thẻ nào: 'p' bài đọc, 'q' câu hỏi */
  rl.on = (key, i) => String(st(key).q) === String(i);
  rl.cur = (key, i) => (String(st(key).q) === String(i) ? ' rl-cur' : '');
  rl.chip = (list, paras) => (list == null ? '' : `<button type="button" class="rl-chip" data-rlgo title="Xem ${esc(rl.label(list, paras).replace(/^(Đoạn|Cả)/, (x) => x.toLowerCase()))} trong bài đọc">${icon.read(14)} ${esc(rl.label(list, paras))}</button>`);
  /* Điện thoại: câu hỏi về đúng một đoạn thì mở đoạn đó tại chỗ, khỏi lật thẻ */
  rl.doan = (list, paras) => (list && list.length === 1 && paras && paras.length > 1 && paras[list[0]] ? `<details class="eq-doan"><summary>${icon.read(15)} ${esc(A.uiTx('rlDoan', { doan: rl.label(list, paras).replace(/^Đoạn/, 'đoạn') }))}</summary><p>${esc(String(paras[list[0]]).replace(/\*\*/g, ''))}</p></details>` : '');
  /* Khung chứa bài + câu hỏi; trên điện thoại hiện một trong hai theo tab */
  rl.wrap = (key) => `data-rlwrap="${esc(key)}" data-rlt="${st(key).tab}"`;
  rl.tabs = (key, done, total, pLabel, qLabel) => { const t = st(key).tab; return `<div class="mk-tabs rl-tabs" role="group" aria-label="Chọn phần đang xem"><button type="button" data-rltab="p" aria-pressed="${t === 'p'}">${icon.read(15)} ${esc(pLabel || 'Bài đọc')}</button><button type="button" data-rltab="q" aria-pressed="${t === 'q'}">${icon.test(15)} ${esc(qLabel || 'Câu hỏi')}${total ? ` <small>${done}/${total}</small>` : ''}</button></div>`; };
  rl.tab = (key, tab) => { st(key).tab = tab; };
  rl.reset = (key) => { delete ST[key]; };
  rl.set = (key, q, list) => { const s = st(key); s.q = String(q); s.p = list || []; };

  /* Thanh số câu. cells: [{ n, attr, ans, fl, res: 'good'|'bad'|'skip', cur }] */
  rl.nav = (cells, o = {}) => {
    /* Ô đại diện nhiều số câu (vd 6–10) mang thêm w = tổng ý, did = số ý đã trả lời, got = số ý đúng: chú giải đếm theo từng ý cho khớp điểm */
    const cnt = (f, g) => cells.reduce((t, c) => t + (c.w > 1 && g ? g(c) : f(c) ? 1 : 0), 0), part = cells.some((c) => c.res === 'some');
    const say = (c) => `Câu ${c.n}: ${c.res === 'good' ? 'đúng' : c.res === 'bad' ? 'sai' : c.res === 'some' ? 'đúng một phần' : c.res === 'skip' ? 'chưa làm' : c.ans ? 'đã làm' : 'chưa làm'}${c.fl ? ', đã đánh dấu' : ''}`;
    const leg = [['good', 'Đúng', cnt((c) => c.res === 'good', (c) => (c.res ? c.got : 0))], ['some', 'Đúng một phần', part ? (cells.some((c) => c.w > 1) ? ' ' : cnt((c) => c.res === 'some')) : 0], ['bad', 'Sai', cnt((c) => c.res === 'bad', (c) => (c.res ? c.did - c.got : 0))], ['skip', 'Chưa làm', cnt((c) => c.res === 'skip', (c) => (c.res ? c.w - c.did : 0))], ['ok', 'Đã làm', cnt((c) => c.ans && !c.res, (c) => (c.res ? 0 : c.did))], ['', 'Chưa làm', cnt((c) => !c.ans && !c.res, (c) => (c.res ? 0 : c.w - c.did))], ['fl', 'Đánh dấu', cnt((c) => c.fl)]]
      .filter((x) => x[2]).map((x) => `<span><i class="mk-q ${x[0]}"></i>${x[1]} ${x[2]}</span>`).join('');
    return `<div class="rl-navw"><div class="mk-nav flex flex-wrap gap-1.25" role="group" aria-label="Bảng câu hỏi">${cells.map((c) => `<button type="button" class="mk-q${c.ans ? ' ok' : ''}${c.fl ? ' fl' : ''}${c.res ? ' ' + c.res : ''}${c.cur ? ' cur' : ''}" ${c.attr} aria-label="${say(c)}" title="${say(c)}">${c.n}</button>`).join('')}</div><div class="rl-leg flex gap-3 flex-wrap items-center text-[12.5px] text-mute [&_span]:inline-flex [&_span]:items-center [&_span]:gap-1.25 [&_em]:not-italic [&_em]:text-faint">${leg}${o.hint ? `<em>${esc(o.hint)}</em>` : ''}</div>${o.extra || ''}</div>`;
  };
  rl.flagBtn = (on, attr) => `<button type="button" class="rp-btn rl-flag" ${attr} aria-pressed="${!!on}" title="Đánh dấu để xem lại trước khi nộp">${icon.mark(14)}<span>${on ? 'Đã đánh dấu' : 'Đánh dấu'}</span></button>`;

  /* Bé đồng hành nhận xét kết quả. o = { right, total, weak: tên dạng câu sai nhiều nhất, skip: số câu bỏ trống } */
  rl.say = (o) => {
    const u = o.u || 'câu', p = o.total ? o.right / o.total : 0, wrong = o.total - o.right;
    const mood = p >= 0.9 ? 'win' : p >= 0.7 ? 'happy' : p >= 0.5 ? 'think' : 'sad';
    const head = p >= 0.9 ? `Xuất sắc! Đúng ${o.right}/${o.total} ${u}.` : p >= 0.7 ? `Làm tốt lắm, đúng ${o.right}/${o.total} ${u}.` : p >= 0.5 ? `Đúng ${o.right}/${o.total} ${u}, gần tới rồi.` : `Mới đúng ${o.right}/${o.total} ${u}, mình cùng xem lại nha.`;
    const tail = !wrong ? `Không sai ${u} nào, giữ phong độ này nhé!`
      : (o.skip ? `Có ${o.skip} ${u} chưa làm, lần sau bạn làm hết nhé. ` : '') + (o.weak ? `Câu sai nhiều nhất ở dạng ${o.weak}. ` : o.where ? `Sai nhiều nhất ở ${o.where}. ` : '') + 'Bạn bấm số câu màu đỏ trên thanh để xem giải thích và đoạn chứa đáp án.';
    return `<div class="bd-say rl-say mx-0 my-0.5">${A.cam(mood, 56)}<p>${A.buddyName()}: <b>${esc(head)}</b> ${esc(tail)}</p></div>`;
  };
  /* Giải thích từng câu (thi thử): cùng kiểu với lời giải ở Luyện tập */
  rl.explain = (ok, letter, ex, blank, extra) => `<div class="fb ${ok ? 'ok' : 'no'} qx"><div class="fbs-res">${ok ? `${icon.check(18)} Chính xác: <b>${esc(letter)}</b>` : `${icon.x(18)} ${blank ? 'Chưa làm. ' : ''}Đáp án đúng: <b>${esc(letter)}</b>`}</div>${ex ? `<div class="qx-say">${A.cam(ok ? 'ok' : 'think', 36)}<p>${A.buddyName()}: ${esc(ex)}</p></div>` : ''}${extra || ''}</div>`;

  /* ---------- Tương tác (dùng chung, không cần màn hình tự xử lý) ---------- */
  const mobile = (w) => { const t = w && w.querySelector('.rl-tabs'); return t ? getComputedStyle(t).display !== 'none' : A.rongMan() <= 900; }; /* đang hiện một trong hai cột (thẻ Bài đọc / Câu hỏi) */
  function apply(wrap) {
    const s = st(wrap.dataset.rlwrap);
    wrap.querySelectorAll('[data-rlpass] [data-para]').forEach((p) => p.classList.toggle('rl-hi', s.p.includes(+p.dataset.para)));
    wrap.querySelectorAll('[data-rlq]').forEach((el) => el.classList.toggle('rl-cur', String(s.q) === el.dataset.rlq));
    wrap.querySelectorAll('mark[data-evn]:not([data-evn="null"])').forEach((m) => m.classList.toggle('on', m.dataset.evn.split(' ').includes(String(s.q))));
  }
  function scrollPass(wrap, smooth) {
    const s = st(wrap.dataset.rlwrap), p = s.p.length && wrap.querySelector(`[data-rlpass] [data-para="${s.p[0]}"]`); if (!p) return;
    const box = p.closest('[data-rlpass]');
    if (mobile(wrap)) { p.scrollIntoView({ block: 'center', behavior: smooth ? 'smooth' : 'auto' }); return; }
    if (box.scrollHeight > box.clientHeight + 4) { const d = (p.getBoundingClientRect().top - box.getBoundingClientRect().top) / (A.zf ? A.zf() : 1) - 12; box.scrollBy({ top: d, behavior: smooth ? 'smooth' : 'auto' }); }
  }
  /* gap: đang nhảy tới câu (rl.jump). Hai khung cùng cuộn mượt thì trình duyệt bỏ dở một cái, nên khung bài cuộn ngay, chỉ trang cuộn mượt */
  function pick(el, gap) {
    const wrap = el.closest('[data-rlwrap]'); if (!wrap) return null;
    const s = st(wrap.dataset.rlwrap), same = String(s.q) === el.dataset.rlq;
    s.q = el.dataset.rlq; s.p = el.dataset.rlp != null ? (el.dataset.rlp ? el.dataset.rlp.split(',').map(Number) : []) : [];
    apply(wrap); if (!same && !mobile(wrap)) scrollPass(wrap, !gap);
    /* Bài nghe đã chấm: lời thoại cuộn tới câu chứa đáp án của câu vừa bấm */
    const mk = wrap.querySelector('.transcript mark.on'), tr = mk && mk.closest('.transcript');
    if (tr && (gap || !same) && tr.scrollHeight > tr.clientHeight + 4) tr.scrollBy({ top: (mk.getBoundingClientRect().top - tr.getBoundingClientRect().top) / (A.zf ? A.zf() : 1) - tr.clientHeight / 3, behavior: gap ? 'auto' : 'smooth' });
    return wrap;
  }
  function setTab(wrap, t) {
    st(wrap.dataset.rlwrap).tab = t; wrap.dataset.rlt = t;
    wrap.querySelectorAll('[data-rltab]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.rltab === t));
  }
  rl.veCau = (wrap) => { if (wrap && st(wrap.dataset.rlwrap).tab === 'p') setTab(wrap, 'q'); }; /* nộp xong: điểm nằm ở thẻ Câu hỏi, điện thoại đang mở Bài đọc thì lật sang */
  /* Điện thoại đang ở thẻ Câu hỏi: nút "Xem trong bài" phải mở thẻ Bài đọc rồi mới cuộn tới câu chứa đáp án; nhớ chỗ đang đứng để quay lại */
  rl.moBai = (wrap, y) => { if (!wrap || !mobile(wrap)) return; st(wrap.dataset.rlwrap).y = y; setTab(wrap, 'p'); };
  rl.jump = (wrap, i) => {
    const el = wrap && wrap.querySelector(`[data-rlq="${i}"]`); if (!el) return;
    if (mobile(wrap)) setTab(wrap, 'q');
    pick(el, true);
    /* Đầu câu nằm ngay dưới thanh đang dính (thanh số câu, thẻ Bài đọc / Câu hỏi, thanh nghe), không bị che */
    let y = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rl-top')) || 65;
    const R = el.getBoundingClientRect(); /* thanh ở cột bên cạnh (lời thoại dài) thì không che */
    document.querySelectorAll('.mk-ghim,.rl-navw,.rl-tabs,.au-top,.kd-nghe,#ts-auto').forEach((b) => { const c = getComputedStyle(b), q = b.getBoundingClientRect(); if (c.position === 'sticky' && b.offsetHeight && q.left < R.right - 1 && q.right > R.left + 1) y = Math.max(y, (parseFloat(c.top) || 0) + b.offsetHeight); });
    el.style.scrollMarginTop = Math.round(y + 14) + 'px'; toi = String(i);
    el.scrollIntoView({ block: 'start', behavior: 'smooth' }); el.focus({ preventScroll: true });
  };
  /* Thanh số câu, tab Bài đọc / Câu hỏi dính ngay dưới thanh đầu bài (cao thấp tùy màn hình) */
  let raf = 0, dangDo = null, dangGhim = null, toi = null; const topVar = () => { raf = 0; caoGhim(); rl.soi(); const b = document.querySelector('.exam-bar') || document.querySelector('.l-top'); if (!b) return; document.documentElement.style.setProperty('--rl-top', b.offsetHeight + 'px'); if (doi && b !== dangDo) { if (dangDo) doi.unobserve(dangDo); doi.observe(dangDo = b); } };
  const doi = window.ResizeObserver ? new ResizeObserver(() => { if (!raf) raf = requestAnimationFrame(topVar); }) : null; /* thanh đổi chiều cao sau khi vẽ (phông chữ vừa tải xong nên tên bài xuống dòng): đo lại, không đợi tới lúc cuộn */
  /* Thanh phần thi, số câu (next/man/nen/thanh-ghim.tsx): --ghim là chiều cao nó chiếm, để bài đọc, thẻ Bài đọc / Câu hỏi, ô tự phát đứng ngay dưới. Thanh nằm trong cột câu hỏi (Luyện tập, Đọc) thì không đẩy bài đọc */
  function caoGhim() {
    const g = document.querySelector('.mk-ghim'), v = g && !g.closest('.rl-col-q') ? g.offsetHeight + 'px' : '0px', S = document.documentElement.style;
    if (S.getPropertyValue('--ghim') !== v) S.setProperty('--ghim', v);
    if (doi && g && g !== dangGhim) { if (dangGhim) doi.unobserve(dangGhim); doi.observe(dangGhim = g); }
  }
  /* Câu đang đọc: câu cuối cùng có đầu đã lên tới 1/3 màn. Vừa bấm một số thì giữ đúng số đó tới khi người dùng tự cuộn (câu cuối đề không lên tới đầu màn được). ep: vừa vẽ lại, đo lại dãy số */
  rl.soi = (ep) => {
    const g = document.querySelector('.mk-ghim'), box = g && g.querySelector('[data-sqfit]'); if (!box) return;
    const its = [...box.querySelectorAll('[data-cq]')], w = g.closest('[data-rlwrap]') || (g.parentElement && (g.parentElement.querySelector('[data-rlwrap]') || g.parentElement)), cu = its.find((b) => b.getAttribute('aria-current') === 'step');
    let c = toi != null ? its.find((b) => b.dataset.cq === toi) : null;
    if (!c && w) { /* Gần cuối trang thì mốc trượt dần xuống đáy màn, để câu cuối (không lên tới đầu màn được) cũng tới lượt */
      const S = document.documentElement, dai = S.scrollHeight - innerHeight, xa = Math.min(dai, innerHeight * 2 / 3), con = dai - scrollY, m = g.getBoundingClientRect().bottom + innerHeight / 3 + (xa > 40 && con < xa ? (1 - Math.max(0, con) / xa) * innerHeight * 2 / 3 : 0); let k = null; w.querySelectorAll('[data-rlq]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.height && (k == null || r.top <= m)) k = e.dataset.rlq; }); if (k != null) c = its.find((b) => b.dataset.cq === k); }
    c = c || cu || its[0]; if (!c) return; if (w) w.querySelectorAll('[data-rlq]').forEach((e) => { if (e.dataset.rlq === c.dataset.cq) e.dataset.nay = 1; else delete e.dataset.nay; }); /* Nghe: câu mà bảng nghe đang chỉ tới có nền nhạt */ if (rl.nay !== c.dataset.cq) { rl.nay = c.dataset.cq; document.dispatchEvent(new Event('rl-cau')); }
    if (c === cu && !ep) return;
    its.forEach((b) => { if (b === c) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); A.sqFit(g);
  };
  /* Đưa thanh phần thi về ngay dưới thanh đầu bài: đầu phần vừa mở nằm trên cùng */
  rl.dauPhan = () => { const g = document.querySelector('.mk-ghim'), b = document.querySelector('.exam-bar'); if (!g || !g.parentElement) return false; toi = null; scrollTo({ top: scrollY + g.parentElement.getBoundingClientRect().top - (b ? b.getBoundingClientRect().height : 0) }); return true; };
  ['wheel', 'touchmove'].forEach((ev) => addEventListener(ev, () => { toi = null; }, { passive: true }));
  addEventListener('pointerdown', (e) => { const t = e.target.closest && e.target; if (!t || t.closest('.mk-ghim,.kd-nghe,.kd-chan')) return; const q = t.closest('.kd-chinh [data-rlq]'); toi = q ? q.dataset.rlq : null; if (q) setTimeout(() => rl.soi(), 250); }, { passive: true }); /* kéo thanh cuộn bằng chuột */
  addEventListener('keydown', (e) => { if (/^(Arrow|Page|Home|End| |Tab)/.test(e.key)) toi = null; });
  A.rlTop = topVar; /* màn học gọi ngay khi vẽ xong: gói màn tải chậm thì mốc 60ms bên dưới chạy trước khi có thanh đầu bài */
  ['scroll', 'resize'].forEach((ev) => addEventListener(ev, () => { if (!raf) raf = requestAnimationFrame(topVar); }, { passive: true }));
  addEventListener('hashchange', () => setTimeout(topVar, 60)); setTimeout(topVar, 300);
  document.addEventListener('focusin', (e) => { const el = e.target.closest && e.target.closest('[data-rlq]'); if (el) pick(el); });
  /* Nghe trước mọi chỗ khác (capture): màn làm bài vẽ lại xong thì nút vừa bấm có thể không còn trên trang */
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('[data-rltab],[data-rlgo],[data-rlnav],[data-rlq]'); if (!t) return;
    const wrap = t.closest('[data-rlwrap]'); if (!wrap) return;
    topVar();
    if (t.dataset.rltab) { const s = st(wrap.dataset.rlwrap), to = t.dataset.rltab; if (to === s.tab) return; const y = s.tab === 'q' ? s.y2 : s.y; s[s.tab === 'q' ? 'y' : 'y2'] = scrollY; const troi = wrap.getBoundingClientRect().top < 0; setTab(wrap, to); if (y != null) { const bar = wrap.querySelector('.rl-tabs'), dau = scrollY + wrap.getBoundingClientRect().top - (bar ? parseFloat(getComputedStyle(bar).top) || 0 : 0); scrollTo(0, troi ? Math.max(y, dau) : y); return; } /* đang cuộn sâu thì hai thẻ vẫn dính trên đầu, không văng về đầu trang */ /* mỗi thẻ nhớ chỗ đang xem, mở bài đọc rồi quay lại đúng câu đang làm */ const top = wrap.getBoundingClientRect().top; if (top < 0) wrap.scrollIntoView({ block: 'start' }); return; }
    if (t.dataset.rlnav != null) { rl.jump(wrap, t.dataset.rlnav); return; }
    if (t.dataset.rlgo != null) { const q = t.closest('[data-rlq]'); if (q) pick(q); if (mobile(wrap)) { const s = st(wrap.dataset.rlwrap); s.y = scrollY; setTab(wrap, 'p'); } scrollPass(wrap, true); return; }
    pick(t);
  }, true);
})(window.App);
