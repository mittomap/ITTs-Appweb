/* Nhịp học: đo thời gian học viên thật sự thao tác trên mỗi trang/câu, để
   1) Lộ trình tự chỉnh thời lượng buổi học theo tốc độ thật,
   2) nhắc nhẹ khi làm vội mà sai nhiều, hoặc khi chậm ở một dạng (gợi ý mẹo, ôn lại, hỏi Mentor),
   3) trang quản trị xem dạng bài/hoạt động nào học viên chậm hoặc làm vội.
   Không bao giờ hiện đồng hồ hay số giây cho học viên.

   Cách đo (chỉ thời gian thao tác thật):
   - Đồng hồ chạy ngầm khi trang đang hiện. Rời tab, thu nhỏ: dừng.
   - Thời gian giữa hai thao tác (bấm, gõ, cuộn, rê chuột, đang phát audio/ghi âm) được cộng nếu không quá ngưỡng
     IDLE = 2 lần thời gian dự kiến, trong khoảng 90–300 giây. Khoảng lặng dài hơn: lần đo bị loại khỏi thống kê (x).
   - Tải lại trang hoặc rời đi rồi quay lại cùng trang trong 30 phút: cộng tiếp phần đã đo (lưu ở sessionStorage).
   - Mỗi trang ghi 2 số: t = thời gian đến lúc trả lời (dùng cho nhận xét tốc độ),
     d = tổng thời gian ở trang kể cả đọc giải thích (dùng để chỉnh lộ trình).
   Mẫu lưu ở store.pace.s (tối đa 500): { k, kd, sk, t, e, ok, at, d?, x?, dx?, rd?, rl? }
     k: mã hoạt động (l:buổi:phần:trang | q:đề:câu), kd: dạng (l.mc, q.main...), sk: phần/kỹ năng, e: thời gian dự kiến (giây),
     ok: đúng/sai/null (trang không chấm), rd: làm lại (đã thấy đáp án), rl: có tải lại trang giữa chừng.

   Ngưỡng kết luận: cần ≥ 15 lần đo hợp lệ mới tính nhịp chung, ≥ 5 lần cùng dạng mới nói về dạng đó,
   ≥ 3 phần học đo đủ mới chỉnh lộ trình. Chưa có máy chủ nên mốc so sánh là ước tính theo độ dài nội dung
   và trung vị của chính học viên, chưa so với học viên khác. */
(function (A) {
  const { store, esc, icon } = A;
  const CK = 'itts-pace-cur', MAXS = 500;
  const MIN_ALL = 15, MIN_KIND = 5, MIN_PARTS = 3, WIN_ALL = 60, WIN_KIND = 8;
  const SLOW = 1.6, SLOW_ABS = 1.3, RUSH = 1 / 3, RUSH_MIN_E = 12;
  const RUSH_GAP = 15 * 60e3, KIND_GAP = 3 * 864e5;
  const FMIN = 0.7, FMAX = 1.6;

  const P = () => { const s = store.get(); s.pace = s.pace || {}; s.pace.s = s.pace.s || []; s.pace.nudge = s.pace.nudge || {}; return s.pace; };
  const W = (t) => (t ? A.words(Array.isArray(t) ? t.join(' ') : String(t)) : 0);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const median = (L) => { if (!L.length) return null; const a = L.slice().sort((x, y) => x - y), m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };

  /* ---------- Thời gian dự kiến theo độ dài nội dung (giây) ---------- */
  const READ = 2.5, LISTEN = 2.3; /* từ mỗi giây: đọc kỹ khoảng 150 từ/phút, giọng đọc khoảng 140 từ/phút */
  const est = {
    lesson(q) {
      if (A.qt && A.qt.owns(q.kind)) return A.qt.est(q);
      let e = 8 + W([q.instr, q.p, q.s, q.q].filter(Boolean)) / READ;
      const o = q.opts ? W(q.opts) / READ + 3 * q.opts.length : 0;
      switch (q.kind) {
        case 'mc': e += o + (q.passage ? W(q.passage.text) / READ : 0) + (q.audio ? W(q.audio) / LISTEN + 5 : 0); break;
        case 'theory': e += o + W((q.head || []).concat(...(q.rows || []))) / 3; break;
        case 'dialogue': e += o + W((q.lines || []).map((l) => l[1])) / LISTEN + 5; break;
        case 'order': e += 10 + (q.bank || []).length * 3; break;
        case 'type': e += 12; break;
        case 'match': e += (q.pairs || []).length * 7; break;
        case 'cards': e = 6 + (q.items || []).length * 8; break;
        case 'speak': e += (q.lim || 30) + 25; break;
        case 'write': e += (q.min || 40) * 6 + 30; break;
        default: e += 15;
      }
      return Math.round(clamp(e, 8, 1800));
    },
    drill(T, q) {
      let e = 12 + W([q.p].concat(q.opts || [])) / READ + 3 * (q.opts || []).length;
      if (T.skill === 'listening') e += W(q.audio) / LISTEN + 5;
      else if (T.passage) e += W(T.passage.text) / 4; /* dò tìm trong bài, không đọc từng chữ */
      return Math.round(clamp(e, 10, 600));
    }
  };

  /* ---------- Bộ đo ---------- */
  let cur = null, lastMove = 0;
  const now = () => performance.now();
  const persist = () => { try { if (cur) sessionStorage.setItem(CK, JSON.stringify({ k: cur.k, acc: cur.acc, t: cur.t, x: cur.x, dx: cur.dx, sat: cur.sat, rl: cur.rl, at: Date.now() })); } catch (e) { /* bỏ qua */ } };
  function tick() {
    if (!cur || cur.last == null) return;
    const n = now(), g = (n - cur.last) / 1000;
    if (g > cur.idle) { cur.acc += cur.idle; if (cur.t == null) cur.x = 1; else cur.dx = 1; } else cur.acc += g;
    cur.last = n;
  }
  const act = () => { if (!cur || document.hidden) return; tick(); if (cur.last == null) cur.last = now(); persist(); };
  ['pointerdown', 'keydown', 'wheel', 'touchstart', 'input', 'scroll'].forEach((ev) => window.addEventListener(ev, act, { passive: true, capture: true }));
  window.addEventListener('pointermove', () => { const n = now(); if (n - lastMove > 1000) { lastMove = n; act(); } }, { passive: true, capture: true });
  document.addEventListener('visibilitychange', () => { if (!cur) return; if (document.hidden) { tick(); cur.last = null; persist(); } else cur.last = now(); });
  window.addEventListener('pagehide', () => { if (cur) { tick(); persist(); } });
  /* Đang phát audio hoặc đang ghi âm: coi là đang học dù không bấm gì */
  setInterval(() => { if (cur && !document.hidden && ((A.tts && A.tts.speaking) || (cur.busy && cur.busy()))) act(); }, 5000);

  let fMemo = {};
  const pace = {
    est,
    /* Bắt đầu (hoặc tiếp tục) đo một hoạt động. Gọi lại với cùng k thì không làm gì. */
    start(k, meta) {
      if (cur && cur.k === k) return;
      if (cur) pace.leave();
      let saved = null; try { saved = JSON.parse(sessionStorage.getItem(CK) || 'null'); } catch (e) { /* bỏ qua */ }
      const e = meta.e || 30;
      cur = Object.assign({ k, acc: 0, t: null, x: 0, dx: 0, sat: 0, rl: 0, idle: clamp(2 * e, 90, 300) }, meta, { last: document.hidden ? null : now() });
      if (saved && saved.k === k && Date.now() - saved.at < 30 * 60e3) Object.assign(cur, { acc: saved.acc || 0, t: saved.t, x: saved.x, dx: saved.dx, sat: saved.sat, rl: 1 });
      persist();
    },
    /* Học viên vừa trả lời: ghi mẫu với t = thời gian tới lúc trả lời. Đồng hồ vẫn chạy để đo thời gian đọc giải thích. */
    answer(k, ok) {
      if (!cur || cur.k !== k || cur.t != null) return null;
      tick(); cur.t = Math.round(cur.acc * 10) / 10;
      const s = { k, kd: cur.kd, sk: cur.sk, t: cur.t, e: cur.e, ok: ok == null ? null : !!ok, at: Date.now() };
      if (cur.x) s.x = 1; if (cur.rd) s.rd = 1; if (cur.rl) s.rl = 1;
      cur.sat = s.at;
      const p = P(); if (s.t >= 1) { p.s.push(s); if (p.s.length > MAXS) p.s.splice(0, p.s.length - MAXS); }
      store.save(); persist();
      return s.t >= 1 ? s : null;
    },
    /* Rời trang: nếu đã trả lời thì ghi thêm d = tổng thời gian ở trang. Chưa trả lời (bỏ qua) thì không ghi gì. */
    leave() {
      if (!cur) return;
      tick();
      if (cur.t != null && cur.sat) {
        const s = P().s.slice().reverse().find((x) => x.k === cur.k && x.at === cur.sat);
        if (s) { if (cur.dx) s.dx = 1; else s.d = Math.round(cur.acc); store.save(); }
      }
      cur = null; try { sessionStorage.removeItem(CK); } catch (e) { /* bỏ qua */ }
    },
    /* Tạm dừng khi thoát màn hình (giữ phần đã đo để quay lại cộng tiếp) */
    pause() { if (!cur) return; tick(); persist(); cur = null; },

    /* ---------- Phân tích ---------- */
    valid: (L) => L.filter((s) => !s.x && !s.rd && s.t >= 1 && s.e > 0),
    /* list: danh sách mẫu khác (vd. số liệu mẫu ở trang quản trị); bỏ trống = mẫu đo trên máy này */
    stats(list) {
      const src = list || P().s, all = pace.valid(src), last = all.slice(-WIN_ALL);
      const R = last.length >= MIN_ALL ? median(last.map((s) => s.t / s.e)) : null;
      const by = {};
      all.forEach((s) => { (by[s.kd] = by[s.kd] || []).push(s); });
      const kinds = Object.keys(by).map((kd) => {
        const L = by[kd].slice(-WIN_KIND), graded = L.filter((s) => s.ok != null);
        const Rk = median(L.map((s) => s.t / s.e)), rush = L.filter(pace.rushed).length;
        const acc = graded.length ? graded.filter((s) => s.ok).length / graded.length : null;
        const enough = L.length >= MIN_KIND && R != null;
        return { kd, name: pace.label(kd), n: by[kd].length, Rk, acc, rush, enough,
          slow: enough && Rk >= Math.max(SLOW_ABS, SLOW * R), rushy: enough && rush >= 3 };
      });
      return { n: all.length, need: Math.max(0, MIN_ALL - last.length), R, kinds, factor: list ? 1 : pace.factor(), excluded: src.filter((s) => s.x).length };
    },
    rushed: (s) => s.ok === false && s.e >= RUSH_MIN_E && s.t < s.e * RUSH,
    /* Hệ số thời lượng buổi học: thời gian thật ở các phần học đã đo đủ (≥ 80% số trang) so với thời lượng chuẩn của phần.
       Cần ≥ 3 phần; lấy trung vị, giới hạn 0,7–1,6. Chưa đủ dữ liệu: 1. */
    factor() {
      /* Lộ trình gọi hàm này hàng trăm lần trong một lượt vẽ: chỉ tính lại khi có câu trả lời mới */
      const S0 = P().s, k0 = S0.length + '|' + ((S0[S0.length - 1] || {}).at || '') + '|' + (A.auth ? A.auth.who : ''); if (fMemo.k === k0 && Date.now() - fMemo.t < 5000) return fMemo.v;
      const v = pace._factor(); fMemo = { k: k0, t: Date.now(), v }; return v;
    },
    _factor() {
      const S = P().s.filter((s) => /^l:/.test(s.k) && !s.rd && s.d != null && !s.dx), parts = {};
      /* Bài nhiều câu đo từng câu ("hoạt động.câu"): cộng lại thành một hoạt động, đo đủ các câu mới tính */
      S.forEach((s) => { const [, sid, pi, g] = s.k.split(':'), [gi, si] = g.split('.'), key = sid + ':' + pi, h = (parts[key] = parts[key] || {}), x = h[gi] = h[gi] || { d: 0, c: {} }; if (si == null) x.d = s.d; else { x.d += s.d - (x.c[si] || 0); x.c[si] = s.d; } });
      const ratios = [];
      Object.keys(parts).forEach((key) => {
        const [sid, pi] = key.split(':'), ses = A.findSession && A.findSession(sid), part = ses && ses.parts[+pi];
        if (!part || !part.mins) return;
        const pages = part.pages, got = parts[key], idx = Object.keys(got).map(Number).filter((i) => i < pages.length && (!Object.keys(got[i].c).length || Object.keys(got[i].c).length >= A.soMan(pages[i], part)));
        if (idx.length < Math.ceil(pages.length * 0.8)) return;
        const eAll = pages.reduce((t, q) => t + est.lesson(q), 0), eGot = idx.reduce((t, i) => t + est.lesson(pages[i]), 0);
        const d = idx.reduce((t, i) => t + got[i].d, 0) * (eAll / eGot); /* bù phần trang chưa đo theo tỉ lệ thời gian dự kiến */
        ratios.push(d / (part.mins * 60));
      });
      return ratios.length >= MIN_PARTS ? Math.round(clamp(median(ratios), FMIN, FMAX) * 20) / 20 : 1;
    },
    /* Số phút điều chỉnh (làm tròn 5 phút) */
    mins: (m) => Math.max(10, Math.round(m * pace.factor() / 5) * 5),

    /* Sau mỗi lần trả lời: chọn tối đa một lời nhắc, đúng lúc, không lặp */
    after(s) {
      if (!s || s.x || s.rd || !A.buddyEvent) return;
      /* Không đè lên sự kiện bé vừa nói (sai 2 câu liền, combo...) */
      if (Date.now() - (A.buddyEventAt || 0) < 3000) return;
      const p = P(), N = p.nudge, t = Date.now();
      if (pace.rushed(s) && t - (N.rush || 0) > RUSH_GAP) {
        const recent = pace.valid(p.s).filter((x) => t - x.at < 20 * 60e3).slice(-6);
        if (recent.filter(pace.rushed).length >= 3) { N.rush = t; store.save(); A.buddyEvent('rush'); return; }
      }
      const K = pace.stats().kinds.find((x) => x.kd === s.kd);
      N.kind = N.kind || {};
      if (K && K.slow && t - (N.kind[s.kd] || 0) > KIND_GAP) {
        N.kind[s.kd] = t; store.save();
        A.buddyEvent(K.acc != null && K.acc < 0.7 ? 'slowWrong' : 'slowOk', { t: K.name });
      }
    },

    /* Tên dạng hoạt động */
    LESSON_KIND: { mc: 'Trắc nghiệm', order: 'Sắp xếp câu', match: 'Nối cặp', type: 'Gõ đáp án', cards: 'Flashcard', theory: 'Lý thuyết', dialogue: 'Lời thoại', speak: 'Speaking', write: 'Writing',
      ms: 'Chọn nhiều đáp án', tf: 'Đúng / Sai', fill: 'Điền vào chỗ trống', open: 'Tự luận ngắn', passage: 'Bài đọc / nghe', dd: 'Chọn từ thả xuống', hot: 'Chạm chọn từ', cat: 'Phân loại', ar: 'Đọc to' },
    label(kd) {
      const [src, k] = String(kd).split('.');
      if (src === 'l') return pace.LESSON_KIND[k] || k;
      if (src === 'q') return ((A.QTYPES || {})[k] || {}).name || k;
      return k || kd;
    },
    /* Gợi ý theo dạng cho trang Tiến độ */
    advice(K) {
      const [src, k] = K.kd.split('.');
      if (K.rushy) return `Bạn hay chọn nhanh rồi sai ở dạng này. Bạn đọc hết câu hỏi và các đáp án rồi hãy chọn nhé.`;
      if (src === 'q') {
        const tip = ((A.QTYPES || {})[k] || {}).tip || '';
        return (K.acc != null && K.acc < 0.7 ? 'Còn sai khá nhiều, ' : '') + esc(tip) + ` <a href="${A.url.drill(k)}">Luyện riêng dạng này</a>`;
      }
      if (K.acc != null && K.acc < 0.7) return 'Còn sai khá nhiều. Bạn xem lại phần Grammar, Vocabulary của bài học và đọc kỹ giải thích. Nếu vẫn chưa hiểu, bạn bấm Hỏi Mentor câu này ngay trên câu đó.';
      return { match: 'Bạn đọc lướt cả 2 cột trước, nối những cặp chắc chắn rồi mới xét các cặp còn phân vân.', order: 'Bạn tìm chủ ngữ và động từ trước, rồi ghép các phần còn lại vào.', type: 'Bạn đọc cả câu để đoán từ loại cần điền trước khi gõ.', fill: 'Bạn đọc cả câu để đoán từ loại cần điền trước khi gõ hoặc chọn.', dd: 'Bạn đọc cả câu rồi mới mở ô chọn, và loại các lựa chọn sai ngữ pháp trước.',
        ms: 'Bạn xét từng phương án là đúng hay sai, đừng dừng lại khi vừa thấy phương án đúng đầu tiên.', passage: 'Bạn đọc câu hỏi trước, bấm vào câu để thấy đoạn liên quan rồi mới đọc kỹ đoạn đó.', cat: 'Bạn xếp các thẻ chắc chắn trước, còn thẻ phân vân thì để cuối.', hot: 'Bạn đọc cả câu một lượt rồi xét từng từ theo yêu cầu.',
        write: 'Bạn lập dàn ý nhanh trong 1–2 phút rồi viết liền mạch, sửa câu để cuối cùng.', speak: 'Bạn nghĩ nhanh 2–3 ý chính trước khi bấm ghi âm.', cards: 'Bạn đọc to từ và câu ví dụ, không cần nhớ hết ngay lần đầu.' }[k]
        || 'Bạn đọc câu hỏi trước, gạch từ khóa rồi mới tìm thông tin.';
    },

    /* ---------- Thẻ "Nhịp học" ở trang Tiến độ: chỉ có lời, không có số giây ---------- */
    card() {
      const S = pace.stats(), f = S.factor;
      const head = `<section class="card pad stack pc-card"><h3 style="font-size:16px;margin:0">Nhịp học của bạn</h3>`;
      const foot = `<p class="muted" style="font-size:13px;margin:0">App chỉ tính lúc bạn đang học, không tính khi bạn mở tab khác.</p></section>`;
      if (S.R == null) {
        const done = MIN_ALL - S.need;
        /* Thời lượng buổi đo xong trước (đủ 3 phần), so từng dạng câu cần nhiều bài hơn: nói đúng cái nào đã có */
        if (f !== 1) return `${head}<p class="muted" style="font-size:14px;margin:0">${esc(A.uiTx('paceHalf', { phut: pace.mins(A.sesMins(A.myCourse() || A.MAIN_COURSE)), n: S.need }))} <a href="${A.url.plan()}">Xem lộ trình</a></p>${foot}`;
        return `${head}<p class="muted" style="font-size:14px;margin:0">App đang tìm hiểu tốc độ học của bạn. Khi bạn làm thêm khoảng ${S.need} hoạt động trong bài học${A.testGroups && A.PRACTICE.some((t) => A.myExams(A.examList()).includes(A.examOf(t))) ? ' hoặc Luyện tập' : ''}, app sẽ chỉnh lộ trình và gợi ý cho hợp với bạn.</p>
          <div class="bar" role="img" aria-label="Đã có ${done}/${MIN_ALL} hoạt động"><i style="width:${Math.round(done / MIN_ALL * 100)}%"></i></div>${foot}`;
      }
      const tips = [];
      tips.push(S.R <= 0.8 ? 'Bạn làm bài nhanh hơn dự kiến. Bạn dùng thời gian còn lại để đọc kỹ giải thích và làm lại câu sai nhé.'
        : S.R <= 1.25 ? f === 1 ? 'Tốc độ làm bài của bạn đúng như dự kiến, bạn cứ giữ đều như vậy nhé.' : 'Bạn làm bài đều tay, gần sát dự kiến.'
        : 'Bạn cần nhiều thời gian hơn dự kiến một chút. Không sao cả, lộ trình đã tính thêm thời gian cho bạn.');
      if (f !== 1) tips.push(`Lộ trình đã được chỉnh theo tốc độ học thật của bạn, mỗi bài khoảng <b>${pace.mins(A.sesMins ? A.sesMins(A.myCourse() || A.MAIN_COURSE) : 120)} phút</b> thay vì ${A.sesMins ? A.sesMins(A.myCourse() || A.MAIN_COURSE) : 120} phút. <a href="${A.url.plan()}">Xem lộ trình</a>`);
      const slow = S.kinds.filter((k) => k.slow).sort((a, b) => b.Rk - a.Rk).slice(0, 2), rushy = S.kinds.filter((k) => k.rushy && !k.slow).slice(0, 1);
      slow.forEach((k) => tips.push(`Dạng <b>${esc(k.name)}</b> đang cần nhiều thời gian hơn các dạng khác. ${pace.advice(k)}`));
      rushy.forEach((k) => tips.push(`Dạng <b>${esc(k.name)}</b>: ${pace.advice(k)}`));
      if (!slow.length && !rushy.length && S.kinds.some((k) => k.enough)) tips.push('Bạn làm đều tay ở mọi dạng câu. Tốt lắm!');
      return `${head}<ul class="tm-tips [list-style:none] m-0 p-0 flex flex-col gap-2 [&_svg]:flex-none [&_svg]:mt-0.75 [&_svg]:text-amb [&_li]:text-15">${tips.map((t) => `<li>${icon.bulb(15)}<span>${t}</span></li>`).join('')}</ul>${foot}`;
    }
  };
  A.pace = pace;
})(window.App);
