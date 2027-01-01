/* =========================================================
   Dạng bài tập (Question Templates) theo "Tài liệu Đặc tả Dạng bài tập cho IT".
   Một chỗ duy nhất cho: tên dạng, chuyển nội dung cũ sang dạng mới, kiểm tra lỗi, chấm điểm,
   vẽ phần làm bài và xử lý thao tác. Dùng chung cho Buổi học (next/man/bai-hoc/), Luyện tập (next/man/luyen-tap/),
   trình soạn (studio.js), công cụ nhập (scripts/import-content.js) và kiểm tra (scripts/check-sessions.js).

   Mã dạng (question_type)  kind trong dữ liệu app   Tên hiện trên giao diện
   MULTIPLE_CHOICE          mc                        Trắc nghiệm
   MULTI_SELECT             ms                        Chọn nhiều đáp án
   TRUE_FALSE               tf                        Đúng / Sai
   FILL_BLANK               fill                      Điền vào chỗ trống
   MATCHING                 match                     Nối cặp
   REORDER                  order                     Sắp xếp câu
   OPEN_ENDED               open                      Tự luận ngắn
   PASSAGE                  passage                   Bài đọc / nghe (bài mẹ + câu hỏi con)
   DROPDOWN                 dd                        Chọn từ thả xuống
   HOT_TEXT                 hot                       Chạm chọn từ
   CATEGORIZE               cat                       Phân loại
   AUDIO_RESPONSE           ar                        Đọc to
   VIDEO_BRANCH             tvideo                    Video tương tác (views/tvideo.js: đường đi, trình phát, chấm)
   Dạng thêm theo hệ thống OLMS (tn, lm, tb, lb, seq, mw, pic, rd): qt-them.js, nối qua ext()
   Trang học không chấm theo đặc tả (giữ nguyên): cards (Flashcard), theory (Lý thuyết), dialogue (Lời thoại),
   speak (Luyện nói), write (Luyện viết).
   Định dạng từng dạng: docs/05-quy-trinh-nhap-tai-lieu.md, mục "Dạng bài tập". ========================================================= */
(function (root) {
  const LIST = [
    { code: 'MULTIPLE_CHOICE', k: 'mc', name: 'Trắc nghiệm', phase: 1, desc: 'Một câu hỏi (chữ, đoạn nghe hoặc hình), 2–4 phương án, một đáp án đúng.' },
    { code: 'MULTI_SELECT', k: 'ms', name: 'Chọn nhiều đáp án', phase: 1, desc: 'Như trắc nghiệm nhưng có từ 2 đáp án đúng, học viên phải chọn đủ và không chọn thừa.' },
    { code: 'TRUE_FALSE', k: 'tf', name: 'Đúng / Sai', phase: 1, desc: 'Ngữ cảnh (câu hoặc đoạn nghe) và một mệnh đề. Học viên chọn True (Đúng) hoặc False (Sai).' },
    { code: 'FILL_BLANK', k: 'fill', name: 'Điền vào chỗ trống', phase: 1, desc: 'Câu có chỗ trống {{1}}. Có từ gây nhiễu thì học viên bấm chọn ô chữ, không có thì gõ.' },
    { code: 'MATCHING', k: 'match', name: 'Nối cặp', phase: 1, desc: '4–6 cặp vế trái – vế phải (chữ, hình hoặc đoạn nghe).' },
    { code: 'REORDER', k: 'order', name: 'Sắp xếp câu', phase: 1, desc: 'Các ô chữ theo đúng thứ tự, có thể thêm ô gây nhiễu.' },
    { code: 'OPEN_ENDED', k: 'open', name: 'Tự luận ngắn', phase: 1, desc: 'Học viên gõ câu trả lời (dịch câu, trả lời ngắn). Một đáp án chuẩn và các cách viết khác vẫn tính đúng.' },
    { code: 'PASSAGE', k: 'passage', name: 'Bài đọc / nghe', phase: 2, desc: 'Một đoạn văn hoặc đoạn nghe gốc kèm nhiều câu hỏi con (trắc nghiệm, đúng/sai, điền từ…), không phải nhập lại đề bài.' },
    { code: 'DROPDOWN', k: 'dd', name: 'Chọn từ thả xuống', phase: 2, desc: 'Câu có ô thả xuống {{1}}, mỗi ô một danh sách lựa chọn.' },
    { code: 'HOT_TEXT', k: 'hot', name: 'Chạm chọn từ', phase: 2, desc: 'Đoạn chữ, học viên chạm vào từ hoặc cụm từ đúng yêu cầu (ví dụ từ sai ngữ pháp).' },
    { code: 'CATEGORIZE', k: 'cat', name: 'Phân loại', phase: 2, desc: 'Các cột nhóm và thẻ từ. Học viên xếp mỗi thẻ vào đúng nhóm.' },
    { code: 'AUDIO_RESPONSE', k: 'ar', name: 'Đọc to', phase: 2, desc: 'Câu mẫu có giọng đọc mẫu. Học viên thu âm, app nhận giọng nói và chấm theo câu chuẩn.' },
    { code: 'VIDEO_BRANCH', k: 'tvideo', name: 'Video tương tác', phase: 2, desc: 'Video YouTube dừng ở các mốc, câu hỏi trượt lên, trả lời xong video chạy tiếp theo nhánh của câu trả lời.' }
  ];
  const PAGES = [
    { k: 'cards', name: 'Flashcard', desc: 'Thẻ từ: từ, nghĩa, câu ví dụ. Học viên lật thẻ xem nghĩa.' },
    { k: 'theory', name: 'Lý thuyết', desc: 'Bảng ngữ pháp/lỗi hay gặp, kèm câu kiểm tra nhanh.' },
    { k: 'dialogue', name: 'Lời thoại', desc: 'Đoạn hội thoại có nút nghe, kèm một câu hỏi.' },
    { k: 'speak', name: 'Luyện nói', desc: 'Câu hỏi giám khảo, đồng hồ, tự chấm, câu trả lời mẫu.' },
    { k: 'write', name: 'Luyện viết', desc: 'Đề viết, số từ, tự chấm, bài mẫu.' }
  ];
  const BY_K = {}, BY_CODE = {};
  LIST.forEach((t) => { BY_K[t.k] = t; BY_CODE[t.code] = t; });
  PAGES.forEach((t) => { BY_K[t.k] = t; });
  /* Dạng làm được bên trong Bài đọc / nghe và trong đề Luyện tập */
  const SUB = ['mc', 'ms', 'tf', 'fill', 'dd', 'open', 'hot'];
  /* Câu hỏi khi video dừng (Video tương tác): các dạng trả lời gọn ngay dưới video. Dạng viết dài, ghi âm, bài đọc nhiều câu, và match, order (do màn học vẽ) làm ở trang riêng */
  const ASK = SUB.concat('cat', 'tn', 'lm', 'tb', 'lb', 'seq');
  /* Dạng khai ở file khác (qt-them.js): EXT[kind] = { done, grade, answer, user, est, body, click, input, err, migrate, toSpec, fromSpec, partial, soft, sub } */
  const EXT = {};
  function ext(list) { list.forEach((t) => { EXT[t.k] = t; LIST.push(t); BY_K[t.k] = t; BY_CODE[t.code] = t; if (t.sub) SUB.push(t.k); }); }
  const X = (q) => (q && EXT[q.kind]) || null;
  const LET = 'ABCDEFGH';
  /* Video tương tác: xử lý ở views/tvideo.js (trong Node: tự nạp file đó) */
  /* Thời lượng video tương tác theo mạch trả lời đúng (giây). Để ở đây vì Trang chủ, Khóa học tính nhịp học khi mã video (gói 'hoc') chưa tải */
  const tvEst = (q) => {
    const S = (Array.isArray(q && q.segs) ? q.segs : []).filter((g) => g && typeof g === 'object'); let i = 0, n = 0, t = 0;
    while (i >= 0 && n++ < 60 && S[i]) {
      const g = S[i], k = g.ask, o = !k ? null : k.kind === 'mc' || k.kind === 'tn' ? k.a : k.kind === 'tf' ? (k.a ? 0 : 1) : null;
      t += Math.max(5, (+g.to || (+g.from || 0) + 60) - (+g.from || 0)) + (k ? 15 : 0);
      const d = (k && o != null && (Array.isArray(g.goBy) ? g.goBy : [])[o]) || (k ? g.goOk : '') || g.next || '';
      if (d === '@het') break; if (d === '@lai') continue;
      const j = d ? S.findIndex((x) => x.id === d) : -1; i = j >= 0 ? j : i + 1;
    }
    return t || 60;
  };
  const TV = () => (root.App && root.App.tv) || (typeof require === 'function' ? require('./views/tvideo.js') : null);

  const blank = (x) => x == null || !String(x).trim();
  /* 40,000 = 40.000 = 40000; 9:30 = 9.30 nhưng khác 930, 2.5 khác 25 */
  const norm = (x) => String(x == null ? '' : x).trim().toLowerCase().replace(/[’‘`´ʼ′]/g, "'").replace(/[“”]/g, '"').replace(/[‐‑‒–—−]/g, '-').replace(/([a-z])\s?-\s?(?=[a-z])/g, '$1 ').replace(/(\d)[.,](?=\d{3}(?!\d))/g, '$1').replace(/(\d)[.,:](?=\d)/g, '$1~').replace(/[.?!,;:"]/g, '').replace(/\s+/g, ' ').replace(/(\d) (?=[ap]m\b)/g, '$1').replace(/\b0(?=\d\/)/g, '').replace(/\/0(?=\d\b)/g, '/');
  const arr = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : [v]);
  const strs = (v) => arr(v).map((x) => String(x == null ? '' : x).trim()).filter(Boolean);
  /* Xáo trộn cố định theo nội dung: cùng câu thì cùng thứ tự trên mọi máy */
  const seeded = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; };
  const mix = (n, key) => { const r = seeded(String(key)), idx = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } if (n > 1 && idx.every((x, i) => x === i)) idx.push(idx.shift()); return idx; };

  /* ---------- Câu có chỗ trống: "She {{1}} to school." / "{{blank_1}}" ---------- */
  const GAP = /\{\{\s*([^}]*?)\s*\}\}/g;
  const gapCount = (s) => (String(s || '').match(GAP) || []).length;
  const pieces = (s) => String(s || '').split(GAP).filter((x, i) => i % 2 === 0);
  /* Chạm chọn từ: "They [[was]] very happy." — phần trong [[ ]] là đáp án, có thể là cụm nhiều chữ */
  function tokens(s) {
    const out = [];
    String(s || '').split(/(\[\[[\s\S]*?\]\])/).forEach((seg) => {
      const m = seg.match(/^\[\[([\s\S]*?)\]\]$/);
      if (m) { if (m[1].trim()) out.push({ t: m[1].trim(), ans: true }); return; }
      seg.split(/\s+/).filter(Boolean).forEach((w) => {
        /* dấu câu đứng riêng (sau cụm [[...]]) thì dính vào chữ trước */
        if (/^[.,;:!?)"”’]+$/.test(w) && out.length) { out[out.length - 1].tail = (out[out.length - 1].tail || '') + w; return; }
        out.push({ t: w, ans: false });
      });
    });
    return out;
  }

  /* ---------- Chuyển nội dung cũ sang dạng theo đặc tả (chạy khi nạp dữ liệu, làm nhiều lần vẫn vậy) ---------- */
  function migrate(q) {
    if (!q || typeof q !== 'object' || Array.isArray(q)) return q;
    if (q.question_type) return migrate(fromSpec(q));
    if (q.kind && BY_CODE[q.kind]) q.kind = BY_CODE[q.kind].k;
    const K = q.kind;
    /* Trắc nghiệm Đúng/Sai kiểu cũ (opts ["Đúng","Sai"]) → TRUE_FALSE */
    if (K === 'mc' && Array.isArray(q.opts) && q.opts.length === 2 && /^(đúng|true)/i.test(String(q.opts[0]).trim()) && /^(sai|false)/i.test(String(q.opts[1]).trim()) && !q.passage) {
      q.kind = 'tf'; q.a = q.a === 0 || q.a === true; delete q.opts; if (q.type === 'Đúng hay sai') delete q.type;
      return q;
    }
    /* Gõ đáp án kiểu cũ (kind "type", acc = các cách viết, a = đáp án hiện) → FILL_BLANK nếu có chỗ ____, còn lại OPEN_ENDED */
    if (K === 'type') {
      const acc = strs(q.acc), a = !blank(q.a) ? String(q.a).trim() : acc[0] || '';
      const RUN = /_{2,}(?:\s+_{2,})*/g;
      let s = q.s;
      if (blank(s) && RUN.test(String(q.p || ''))) { s = q.p; q.p = 'Hoàn thành câu'; }
      RUN.lastIndex = 0;
      const runs = (String(s || '').match(RUN) || []).length;
      if (runs === 1) {
        q.kind = 'fill'; q.s = String(s).replace(RUN, '{{1}}');
        q.blanks = [[a, acc.filter((x) => norm(x) !== norm(a)), []]];
        delete q.acc; delete q.a;
      } else {
        q.kind = 'open'; q.a = a; q.acc = acc.filter((x) => norm(x) !== norm(a));
        if (!blank(s)) q.s = s;
      }
      return q;
    }
    if (K === 'tf') { if (q.a === -1) q.a = null; /* nhập từ file mà không đọc được đáp án: để trống cho người soạn chọn */ else if (typeof q.a !== 'boolean' && q.a !== null) q.a = q.a === 0 || q.a === true || /^(t|true|đúng|dung|1)$/i.test(String(q.a)); delete q.opts; }
    if (K === 'ms') { q.a = [...new Set(arr(q.a).map(Number).filter((x) => Number.isInteger(x)))].sort((x, y) => x - y); }
    if (K === 'open') { q.acc = strs(q.acc).filter((x) => norm(x) !== norm(q.a)); if (q.a == null) q.a = ''; }
    if (K === 'fill') q.blanks = arr(q.blanks).map((b) => (Array.isArray(b) ? [String(b[0] == null ? '' : b[0]), strs(b[1]), strs(b[2])] : [String(b.a != null ? b.a : b.correct_answer || ''), strs(b.acc || b.accepted_answers), strs(b.dist || b.distractors)]));
    if (K === 'dd') q.blanks = arr(q.blanks).map((b) => {
      if (Array.isArray(b)) return [String(b[0] == null ? '' : b[0]), strs(b[1])];
      const opts = strs(b.opts || b.options), a = typeof b.a === 'number' ? opts[b.a] : b.a != null ? b.a : b.correct_answer;
      return [String(a || ''), opts.filter((x) => norm(x) !== norm(a))];
    });
    if (K === 'cat') q.groups = arr(q.groups).map((g) => (Array.isArray(g) ? [String(g[0] || ''), strs(g[1])] : [String(g.name || ''), strs(g.items)]));
    if (K === 'hot' && Array.isArray(q.a) && !/\[\[/.test(q.s || '')) {
      /* đặc tả: chỉ số các từ đúng trong câu (tách theo khoảng trắng) */
      const w = String(q.s || '').split(/\s+/).filter(Boolean), set = new Set(q.a.map(Number));
      q.s = w.map((x, i) => (set.has(i) ? '[[' + x.replace(/[.,;:!?]+$/, '') + ']]' + (x.match(/[.,;:!?]+$/) || [''])[0] : x)).join(' '); delete q.a;
    }
    if (K === 'order' && Array.isArray(q.items) && !q.bank) {
      const items = strs(q.items), dist = strs(q.dist), all = items.concat(dist);
      q.a = items.join(' '); q.bank = mix(all.length, all.join('|')).map((i) => all[i]); delete q.items;
    }
    if (K === 'order' && q.dist) { q.dist = strs(q.dist); const b = q.bank || (q.bank = []); q.dist.forEach((x) => { if (!b.includes(x)) b.push(x); }); }
    if (EXT[K] && EXT[K].migrate) EXT[K].migrate(q);
    if (K === 'tvideo') arr(q.segs).forEach((g) => { if (g && g.ask) { migrate(g.ask); if (!ASK.includes(g.ask.kind)) g.ask.kind = 'mc'; } });
    if (K === 'passage') { q.qs = arr(q.qs).map((c) => { migrate(c); if (!SUB.includes(c.kind)) c.kind = 'mc'; return c; }); if (q.text != null) q.text = arr(q.text); }
    return q;
  }
  const migratePages = (pages) => (Array.isArray(pages) ? pages.forEach(migrate) : null);
  function migrateSessions(list) { (Array.isArray(list) ? list : []).forEach((S) => { if (S && Array.isArray(S.parts)) S.parts.forEach((P) => { if (P) migratePages(P.pages); }); }); }
  /* Mọi chỗ có hoạt động/câu hỏi trong một bộ dữ liệu (App hoặc bản nháp, bản xuất bản của admin) */
  function migrateAll(W) {
    if (!W || typeof W !== 'object') return W;
    try {
      if (Array.isArray(W.VSTEP_SESSIONS)) migrateSessions(W.VSTEP_SESSIONS);
      if (Array.isArray(W.MOCKS)) W.MOCKS.forEach((M) => arr(M && M.secs).forEach((S) => arr(S && S.parts).forEach((P) => { if (P && P.type === 'qt') { P.qs = arr(P.qs).filter((q) => q && typeof q === 'object'); P.qs.forEach(migrate); } })));
      if (W.COURSE_SESSIONS && typeof W.COURSE_SESSIONS === 'object') Object.values(W.COURSE_SESSIONS).forEach(migrateSessions);
      if (Array.isArray(W.PRACTICE)) W.PRACTICE.forEach((P) => { if (P) [P].concat(Array.isArray(P.blocks) ? P.blocks : []).forEach((T) => { if (T && Array.isArray(T.qs)) T.qs.forEach((q) => { if (q && q.kind) migrate(q); }); }); });
    } catch (e) { /* dữ liệu lạ: để nguyên */ }
    return W;
  }

  /* ---------- Từ JSON theo đặc tả backend (question_type + payload) sang dữ liệu app, và ngược lại ---------- */
  function fromSpec(o) {
    const P = o.payload || {}, t = BY_CODE[String(o.question_type || '').toUpperCase()], k = t ? t.k : 'mc';
    const out = { kind: k, p: o.prompt_text || P.prompt_text || P.question || '' };
    if (o.id) out.id = String(o.id);
    if (o.audio_url || P.audio_text) out.audio = P.audio_text || o.audio_url;
    if (o.image_url) out.img = o.image_url;
    if (o.explanation) out.ex = o.explanation;
    const opt = (x) => (x && typeof x === 'object' ? x.text != null ? x.text : x.label : x);
    const oid = (x, i) => (x && typeof x === 'object' && x.id != null ? String(x.id) : String(i));
    const optsOf = () => arr(P.options || P.choices);
    const corr = () => { const L = optsOf(), ids = arr(P.correct_ids || P.correct_id || P.correct_option_id || P.correct_answer_id).map(String); if (ids.length) return L.map((x, i) => (ids.includes(oid(x, i)) ? i : -1)).filter((i) => i >= 0); return arr(P.correct_index != null ? P.correct_index : P.correct_indexes).map(Number); };
    if (k === 'mc' || k === 'ms') { out.opts = optsOf().map(opt); const c = corr(); out.a = k === 'ms' ? c : c[0] || 0; if (P.sentence) out.s = P.sentence; }
    if (k === 'tf') { out.s = P.statement || P.context || ''; if (P.context && P.statement) { out.s = P.statement; out.ctx = P.context; } out.a = P.correct_answer === true || /^(true|t|1)$/i.test(String(P.correct_answer)); }
    if (k === 'fill') { out.s = P.sentence || ''; out.blanks = arr(P.blanks).map((b) => [String(b.correct_answer || ''), strs(b.accepted_answers), strs(b.distractors)]); }
    if (k === 'dd') { out.s = P.sentence || ''; out.blanks = arr(P.blanks).map((b) => { const L = strs(b.options), a = typeof b.correct_answer === 'number' ? L[b.correct_answer] : b.correct_answer; return [String(a || ''), L.filter((x) => norm(x) !== norm(a))]; }); }
    if (k === 'match') { const L = arr(P.pairs).map((x) => [String(x.left || ''), String(x.right || '')]); out.pairs = L; out.ro = mix(L.length, JSON.stringify(L)); }
    if (k === 'order') { const it = arr(P.items).slice().sort((x, y) => ((x && x.order) || 0) - ((y && y.order) || 0)).map((x) => String(x && typeof x === 'object' ? x.text : x)); out.items = it; out.dist = strs(P.distractors); }
    if (k === 'open') { out.a = String(P.correct_answer || ''); out.acc = strs(P.accepted_answers); }
    if (k === 'hot') { out.s = P.text || ''; out.a = arr(P.answer_indexes || P.correct_indexes || P.answers).map(Number); }
    if (k === 'cat') out.groups = arr(P.buckets || P.groups).map((g) => [String(g.name || ''), strs(g.items)]);
    if (k === 'ar') { out.s = P.sentence || P.reference_text || ''; if (P.reference_text && P.reference_text !== out.s) out.ref = P.reference_text; if ((P.criteria || []).length) out.checks = P.criteria; if (P.note) out.note = P.note; }
    if (EXT[k]) EXT[k].fromSpec(P, out, o);
    if (k === 'tvideo') { out.src = P.src || ''; out.segs = arr(P.segments || P.segs); }
    if (k === 'passage') { const tx = P.text || P.content; if (tx) out.text = Array.isArray(tx) ? tx : String(tx).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean); if (P.title) out.title = P.title; out.qs = arr(P.children || P.questions).map((c) => migrate(fromSpec(c))); }
    return out;
  }
  /* Ghép danh sách câu theo đặc tả có parent_id: câu con gắn vào bài mẹ (PASSAGE) */
  function fromSpecList(list) {
    const L = arr(list), byId = {}, out = [];
    L.forEach((o) => { if (String(o.question_type || '').toUpperCase() === 'PASSAGE') { const p = migrate(fromSpec(o)); byId[String(o.id)] = p; } });
    L.forEach((o) => {
      if (o.parent_id != null && byId[String(o.parent_id)]) { byId[String(o.parent_id)].qs.push(migrate(fromSpec(o))); return; }
      if (String(o.question_type || '').toUpperCase() === 'PASSAGE') out.push(byId[String(o.id)]); else out.push(migrate(fromSpec(o)));
    });
    return out;
  }
  function toSpec(q, id, parent) {
    const t = BY_K[q.kind], o = { id: id || q.id || null, parent_id: parent || null, question_type: t && t.code ? t.code : String(q.kind || '').toUpperCase(), prompt_text: q.p || q.instr || '', audio_url: null, payload: {}, explanation: q.ex || '' };
    const P = o.payload;
    if (q.audio) P.audio_text = q.audio;
    if (q.img) o.image_url = q.img;
    if (q.kind === 'mc' || q.kind === 'ms' || q.kind === 'theory' || q.kind === 'dialogue') { P.options = (q.opts || []).map((x, i) => ({ id: LET[i], text: x })); const c = arr(q.a); P.correct_ids = c.map((i) => LET[i]); if (q.kind !== 'ms') P.correct_id = LET[q.a]; if (q.s) P.sentence = q.s; }
    if (q.kind === 'tf') { P.statement = q.s || ''; if (q.ctx) P.context = q.ctx; P.correct_answer = !!q.a; }
    if (q.kind === 'fill') { let n = 0; P.sentence = String(q.s || '').replace(GAP, () => '{{blank_' + ++n + '}}'); P.blanks = (q.blanks || []).map((b, i) => ({ id: 'blank_' + (i + 1), correct_answer: b[0], accepted_answers: b[1] || [], distractors: b[2] || [] })); }
    if (q.kind === 'dd') { let n = 0; P.sentence = String(q.s || '').replace(GAP, () => '{{blank_' + ++n + '}}'); P.blanks = (q.blanks || []).map((b, i) => ({ id: 'blank_' + (i + 1), options: ddOpts(q, i), correct_answer: b[0] })); }
    if (q.kind === 'match') P.pairs = (q.pairs || []).map((x) => ({ left: x[0], right: x[1] }));
    if (q.kind === 'order') { const ch = orderItems(q); P.items = ch.map((x, i) => ({ text: x, order: i + 1 })); P.distractors = q.dist || []; }
    if (q.kind === 'open') { P.correct_answer = q.a || ''; P.accepted_answers = q.acc || []; }
    if (q.kind === 'hot') { const T = tokens(q.s); P.text = T.map((x) => x.t + (x.tail || '')).join(' '); P.answer_indexes = T.map((x, i) => (x.ans ? i : -1)).filter((i) => i >= 0); }
    if (q.kind === 'cat') P.buckets = (q.groups || []).map((g) => ({ name: g[0], items: g[1] || [] }));
    if (q.kind === 'ar') { P.sentence = q.s || ''; P.reference_text = q.ref || q.s || ''; P.criteria = q.checks || []; P.note = q.note || ''; }
    if (q.kind === 'passage') { if (q.title) P.title = q.title; if (q.text) P.text = q.text.join('\n\n'); P.child_ids = (q.qs || []).map((c, i) => (o.id || 'q') + '_' + (i + 1)); }
    if (X(q)) X(q).toSpec(q, P, o);
    if (q.kind === 'tvideo') { P.src = q.src || ''; P.segments = q.segs || []; }
    if (q.kind === 'cards') P.cards = (q.items || []).map((w) => ({ word: w[0], meaning: w[1], example: w[2] || '', image: w[3] || '', ipa: w[4] || '' }));
    return o;
  }
  function toSpecList(pages, pre) {
    const out = [];
    arr(pages).forEach((q, i) => { const id = (pre || 'q') + '_' + (i + 1), o = toSpec(q, id); out.push(o); if (q.kind === 'passage') (q.qs || []).forEach((c, j) => out.push(toSpec(c, id + '_' + (j + 1), id))); });
    return out;
  }
  /* Ô chữ đúng thứ tự của bài Sắp xếp (bank + câu a) */
  function orderItems(q) {
    const bank = (q.bank || []).filter((b) => !(q.dist || []).includes(b)), a = String(q.a || '').trim(), out = []; let rest = a;
    const pool = bank.slice();
    while (rest && pool.length) { const i = pool.findIndex((b) => rest === b || rest.startsWith(b + ' ')); if (i < 0) break; out.push(pool[i]); rest = rest.slice(pool[i].length).trim(); pool.splice(i, 1); }
    return out.length && !rest ? out : a ? a.split(/\s+/) : [];
  }
  const ddOpts = (q, i) => { const b = (q.blanks || [])[i] || ['', []], all = [b[0]].concat(b[1] || []); return mix(all.length, all.join('|') + i).map((j) => all[j]); };
  const fillChips = (q) => { const all = []; (q.blanks || []).forEach((b) => { all.push(b[0]); (b[2] || []).forEach((d) => all.push(d)); }); return mix(all.length, all.join('|')).map((j) => all[j]); };
  const chipMode = (q) => (q.blanks || []).some((b) => (b[2] || []).length);
  const catItems = (q) => { const all = []; (q.groups || []).forEach((g, gi) => (g[1] || []).forEach((t) => all.push({ t, g: gi }))); return mix(all.length, JSON.stringify(q.groups)).map((j) => all[j]); };

  /* ---------- Kiểm tra lỗi (trình soạn, scripts/check-sessions.js, công cụ nhập) ---------- */
  function err(q, o = {}) {
    const e = [], K = q && q.kind;
    if (!q || !K) return ['chưa chọn dạng'];
    const choice = (multi) => {
      const op = q.opts || [];
      if (op.filter((x) => !blank(x)).length < 2) e.push('cần ít nhất 2 phương án');
      if (op.some(blank)) e.push('có phương án để trống');
      if (o.strict && op.length > (multi ? 6 : 4)) e.push(multi ? 'tối đa 6 phương án' : 'tối đa 4 phương án (A–D)');
      if (new Set(op.map((x) => String(x).trim())).size !== op.length && !op.some(blank)) /* so đúng chữ gốc: câu trọng âm AIR-port / air-PORT, câu viết hoa là phương án khác nhau */ e.push('có phương án trùng nhau');
      if (multi) { const a = arr(q.a); if (a.length < 2) e.push('chọn ít nhất 2 đáp án đúng'); if (a.some((x) => !(x >= 0 && x < op.length))) e.push('đáp án ngoài phạm vi'); }
      else if (!(Number.isInteger(q.a) && q.a >= 0 && q.a < op.length)) e.push('chưa chọn đáp án đúng');
    };
    const ask = () => { if (blank(q.p) && blank(q.s) && blank(q.audio)) e.push('chưa có câu hỏi'); };
    if (EXT[K]) EXT[K].err(q, e, o);
    else if (K === 'mc') { ask(); choice(false); }
    else if (K === 'ms') { ask(); choice(true); }
    else if (K === 'tf') { if (blank(q.s) && blank(q.p)) e.push('chưa có mệnh đề cần xét'); if (typeof q.a !== 'boolean') e.push('chưa chọn True hoặc False'); }
    else if (K === 'fill' || K === 'dd') {
      const n = gapCount(q.s), b = q.blanks || [];
      if (blank(q.s)) e.push('chưa có câu'); else if (!n) e.push('câu chưa có chỗ trống {{1}}');
      if (n && b.length !== n) e.push('câu có ' + n + ' chỗ trống nhưng có ' + b.length + ' đáp án');
      b.forEach((x, i) => { if (blank(x[0])) e.push('ô ' + (i + 1) + ' chưa có đáp án'); if (K === 'dd' && !(x[1] || []).length) e.push('ô ' + (i + 1) + ' cần thêm lựa chọn sai'); });
    }
    else if (K === 'open') { ask(); if (blank(q.a)) e.push('chưa có đáp án chuẩn'); }
    else if (K === 'hot') { const T = tokens(q.s); if (blank(q.s)) e.push('chưa có đoạn chữ'); else if (!T.some((x) => x.ans)) e.push('chưa đánh dấu từ đúng bằng [[ ]]'); if (blank(q.p)) e.push('chưa có yêu cầu'); }
    else if (K === 'cat') { const g = q.groups || []; if (g.length < 2) e.push('cần ít nhất 2 nhóm'); g.forEach((x, i) => { if (blank(x[0])) e.push('nhóm ' + (i + 1) + ' chưa có tên'); if (!(x[1] || []).length) e.push('nhóm ' + (i + 1) + ' chưa có thẻ'); }); }
    else if (K === 'ar') { if (blank(q.s)) e.push('chưa có câu mẫu'); }
    else if (K === 'match') { const p = q.pairs || []; if (p.length < 2) e.push('cần ít nhất 2 cặp'); p.forEach((x, i) => { if (blank(x[0]) || blank(x[1])) e.push('cặp ' + (i + 1) + ' còn trống'); }); }
    else if (K === 'order') { if ((q.bank || []).length < 2) e.push('cần ít nhất 2 ô chữ'); if (blank(q.a)) e.push('chưa có câu đúng'); }
    else if (K === 'tvideo') { if (TV()) e.push(...TV().err(q, o)); }
    else if (K === 'passage') {
      /* plain = bài giảng (được phép không có câu hỏi); không có đoạn văn, đoạn nghe = một bộ câu hỏi làm liền trên một trang */
      const src = (q.text || []).some((x) => !blank(x)) || !blank(q.audio) || !blank(q.img);
      if (!(q.qs || []).length) { if (!(q.plain && src)) e.push('chưa có câu hỏi con'); }
      if (!src && Array.isArray(q.text) && q.text.length) e.push('chưa có đoạn văn hoặc đoạn nghe');
      (q.qs || []).forEach((c, i) => err(c, o).forEach((x) => e.push('câu ' + (i + 1) + ': ' + x)));
    }
    if (o.strict && BY_CODE[(BY_K[K] || {}).code] && K !== 'passage' && K !== 'tvideo' && K !== 'ar' && !(EXT[K] && EXT[K].soft) && blank(q.ex)) e.push('thiếu giải thích');
    return e;
  }

  /* ---------- Chấm điểm ---------- */
  const fresh = (q) => (q && q.kind === 'tvideo' ? TV().fresh() : q && q.kind === 'passage' ? { sub: (q.qs || []).map(fresh) } : { pick: null, picks: [], vals: [], at: 0, text: '', sel: [], place: {}, cur: null, said: null, score: null, rec: false, err: '', ck: {} });
  /* Bài làm đang giữ có đúng khuôn của câu không. Câu vừa đổi dạng hay thêm câu con (người soạn sửa, xuất bản giữa lúc học viên làm dở) thì bài làm cũ lệch khuôn, đọc vào là trắng màn (01/01/2027) */
  const loai = (s) => (Array.isArray(s.sub) ? 'passage' : s.qs && !s.vals ? 'tvideo' : 'cau'), loaiQ = (q) => (q.kind === 'passage' || q.kind === 'tvideo' ? q.kind : 'cau');
  const khop = (q, s) => !!q && !!s && loai(s) === loaiQ(q) && (q.kind === 'tvideo' ? !!(s.ans && s.qs && s.order) : q.kind === 'passage' ? s.sub.length === (q.qs || []).length && q.qs.every((c, i) => khop(c, s.sub[i])) : !!(s.vals && s.picks && s.sel && s.place));
  /* Lệch khuôn thì sửa ngay trên bài làm đó: cùng loại mà thiếu trường thì chỉ bù trường thiếu; khác loại, hay nhóm đổi số câu con (không biết câu nào là câu nào) thì làm mới */
  const vua = (q, s) => { if (!q || !s || khop(q, s)) return s; const g = fresh(q);
    if (loai(s) !== loaiQ(q)) { Object.keys(s).forEach((k) => delete s[k]); return Object.assign(s, g); }
    if (q.kind === 'passage') { if (s.sub.length !== g.sub.length) s.sub = g.sub; else s.sub = s.sub.map((x, i) => (x ? vua(q.qs[i], x) : g.sub[i])); return s; }
    Object.keys(g).forEach((k) => { if (s[k] == null) s[k] = g[k]; }); return s; };
  const giuKhuon = (f) => (q, s, ...r) => f(q, vua(q, s), ...r);
  /* viết tắt hay viết đầy đủ (didn't / did not, it's / it is, let's / let us) đều được */
  const full = (x) => norm(x).replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/'re\b/g, ' are').replace(/'m\b/g, ' am').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/\b(it|he|she|that|there|what|where|who|here)'s\b/g, '$1 is').replace(/\blet's\b/g, 'let us'); /* 'd: có thể là would hoặc had */
  const fulls = (x) => { const t = full(x); return /\b(i|you|he|she|it|we|they|there|who)'d\b/.test(t) ? [t.replace(/'d\b/g, ' would'), t.replace(/'d\b/g, ' had')] : [t]; };
  /* tên riêng tiếng Việt gõ không dấu (Da Lat = Đà Lạt) cũng đúng */
  const khongDau = (x) => norm(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  /* Câu bắt viết tắt (câu gốc còn in dạng đầy đủ, đáp án là dạng viết tắt): chép lại dạng đầy đủ thì chưa tính là đúng */
  const batTat = (s, a) => { const g = (x) => ` ${full(x)} `; return /[’']/.test(a || '') && /[=→]/.test(s || '') && full(a) !== norm(a) && g(String(s).split(/[=→]/)[0]).includes(g(a).replace(/\s+/g, ' ')); };
  const okText = (v, a, acc) => !blank(v) && [a].concat(acc || []).some((x) => !blank(x) && (norm(x) === norm(v) || fulls(x).some((t) => fulls(v).includes(t) || fulls(v).some((u) => khongDau(u) === khongDau(t)))));
  /* Trả lời ngắn sau bài đọc, nghe (loose): viết đủ ý là đúng, không bắt đúng từng chữ (có từ 60% số từ của một đáp án) */
  const okO = (s, v, b) => (batTat(s, b[0]) ? !blank(v) && [b[0]].concat(b[1] || []).some((x) => norm(x) === norm(v)) : okText(v, b[0], b[1]));
  const okOpen = (q, s) => okText(s.text, q.a, q.acc) || (!!q.loose && !blank(s.text) && [q.a].concat(q.acc || []).some((x) => sayScore(x, s.text) >= 0.6));
  /* So câu đọc to với câu chuẩn: tỉ lệ từ của câu chuẩn có trong lời nhận được (đúng thứ tự gần đúng) */
  function sayScore(target, said) {
    const W = (x) => norm(x).replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean), T = W(target), S = W(said);
    if (!T.length) return 0;
    let j = 0, hit = 0;
    T.forEach((w) => { const k = S.indexOf(w, j); if (k >= 0) { hit++; j = k + 1; } });
    return hit / T.length;
  }
  const AR_PASS = 0.7;
  const AR_IM = 'Chưa nghe thấy gì, bấm Thu âm và đọc to hơn nhé.';
  const canSR = () => typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  function done(q, s) {
    if (!q || !s) return false;
    if (X(q)) return X(q).done(q, s);
    switch (q.kind) {
      case 'mc': return s.pick != null;
      case 'tf': return s.pick != null;
      case 'ms': return s.picks.length > 0;
      case 'fill': case 'dd': return (q.blanks || []).every((b, i) => !blank(s.vals[i]) || (q.kind === 'dd' && s.vals[i] != null && s.vals[i] !== ''));
      case 'open': return !blank(s.text);
      case 'hot': return s.sel.length > 0;
      case 'cat': return catItems(q).every((x, i) => s.place[i] != null);
      case 'ar': return s.said != null || s.self === true;
      case 'tvideo': return !!s.done;
      case 'passage': return (q.qs || []).every((c, i) => done(c, s.sub[i]));
      default: return false;
    }
  }
  function grade(q, s) {
    if (!q || !s) return false;
    if (X(q)) return X(q).grade(q, s);
    switch (q.kind) {
      case 'mc': return s.pick === q.a;
      case 'tf': return s.pick === !!q.a;
      case 'ms': { const a = arr(q.a).slice().sort(), p = s.picks.slice().sort(); return a.length === p.length && a.every((x, i) => x === p[i]); }
      case 'fill': return (q.blanks || []).every((b, i) => okO(q.s, s.vals[i], b));
      case 'dd': return (q.blanks || []).every((b, i) => norm(s.vals[i]) === norm(b[0]));
      case 'open': return okOpen(q, s);
      case 'hot': { const T = tokens(q.s), want = T.map((x, i) => (x.ans ? i : -1)).filter((i) => i >= 0); return want.length === s.sel.length && want.every((i) => s.sel.includes(i)); }
      case 'cat': return catItems(q).every((x, i) => s.place[i] === x.g);
      case 'ar': return s.said != null ? (s.score || 0) >= AR_PASS : true;
      case 'tvideo': return TV().grade(q, s);
      case 'passage': return (q.qs || []).every((c, i) => grade(c, s.sub[i]));
      default: return false;
    }
  }
  /* Bài đọc/nghe: số câu con đúng */
  const partial = (q, s) => (X(q) ? (X(q).partial ? X(q).partial(q, s) : null) : q.kind === 'tvideo' ? TV().partial(q, s) : q.kind === 'passage' ? { right: (q.qs || []).filter((c, i) => grade(c, s.sub[i])).length, total: (q.qs || []).length } : null);
  /* Chấm từng phần (docs/02 mục Chấm từng phần). raw: mỗi ý đúng một điểm, không phụ thuộc công tắc: { r: số ý đúng, n: tổng ý }.
     Chọn nhiều, tô từ: ý đúng trừ ý chọn thừa (không dưới 0); bấm hết mọi ô thì 0 điểm, kể cả khi đáp án đúng chiếm quá nửa. Dạng một đáp án: 1 ý. Câu tự chấm: n = 0.
     points: theo công tắc admin › Quy tắc học › Chấm từng phần (RULES.partial). Tắt thì cả câu là 1 điểm, đúng hết mới được. */
  function raw(q, s) {
    if (!q || soft(q, s)) return { r: 0, n: 0 };
    s = s || fresh(q);
    if (q.kind === 'passage') return (q.qs || []).reduce((t, c, i) => { const p = raw(c, (s.sub || [])[i]); return { r: t.r + p.r, n: t.n + p.n }; }, { r: 0, n: 0 });
    const L = (a, f) => ({ r: a.filter(f).length, n: a.length }), pick = (want, got, all) => { const r = got.filter((i) => want.includes(i)).length; return { r: got.length >= all && want.length < all ? 0 : Math.max(0, r - (got.length - r)), n: want.length }; };
    switch (q.kind) {
      case 'fill': return L(q.blanks || [], (b, i) => okO(q.s, s.vals[i], b));
      case 'dd': return L(q.blanks || [], (b, i) => norm(s.vals[i]) === norm(b[0]));
      case 'cat': return L(catItems(q), (x, i) => s.place[i] === x.g);
      case 'ms': return pick(arr(q.a), s.picks, (q.opts || []).length);
      case 'hot': return pick(tokens(q.s).map((x, i) => (x.ans ? i : -1)).filter((i) => i >= 0), s.sel, tokens(q.s).length);
      default: { const p = partial(q, s); return p && p.total ? { r: p.right, n: p.total } : { r: grade(q, s) ? 1 : 0, n: 1 }; }
    }
  }
  /* Số ý đã trả lời (thanh số câu, đếm câu bỏ trống khi thi) */
  function filled(q, s) {
    const n = raw(q, null).n; if (!s || !n) return 0; if (done(q, s)) return n;
    const k = q.kind; if (k === 'cat') return Object.keys(s.place || {}).filter((i) => s.place[i] != null).length;
    return Math.min(n, k === 'seq' ? s.sel.length : ['fill', 'dd', 'lm', 'tb', 'lb'].includes(k) ? (s.vals || []).filter((v) => !blank(v)).length : 0);
  }
  /* Dạng dùng được trong một phần thi thử (loại phần "Dạng câu khác", views/mock-a2.js): không gồm trang nhiều câu, video và Đọc to nhận giọng nói (cần mạng, trình duyệt hỗ trợ) */
  const mockKinds = () => SUB.concat('cat', Object.keys(EXT));
  const partOn = () => !root.App || !root.App.rule || root.App.rule('partial') !== false;
  const points = (q, s) => { const p = raw(q, s); return partOn() || !p.n ? p : { r: s && grade(q, s) ? 1 : 0, n: 1 }; };
  /* Không chấm đúng/sai (đọc to khi trình duyệt không nhận được giọng nói: học viên tự chấm) */
  const soft = (q, s) => (X(q) ? !!X(q).soft : q.kind === 'ar' && (!s || s.said == null));
  /* Lựa chọn ngắn: máy tính xếp cùng một hàng */
  const ngan = (o) => ((o || []).length > 1 && o.length < 5 && o.every((t) => String(t).length <= 24) ? ' ngan n' + o.length : '');
  /* Lời giải lấy từ OLMS hay chỉ có câu trích và số đoạn trong ngoặc vuông: hiện thành câu đọc được. np = số đoạn của bài */
  const loiGiai = (x, np) => { let t = String(x || '').replace(/(Đoạn|đoạn|Dòng|dòng|Câu|câu) \[(\d+)\]/g, '$1 $2'); if (/^["“][^"”]*["”]\.?$/.test(t.trim())) return 'Câu chứa đáp án: ' + t.trim(); const m = t.match(/^\[(\d+)\] ?/); if (m && +m[1] <= np && !/ · \[\d+\]/.test(t)) t = 'Đoạn ' + m[1] + ': ' + t.slice(m[0].length); return t; };
  const fillLine = (q, f) => { let i = 0; return String(q.s || '').replace(GAP, () => f(i++)); };
  function answerText(q) {
    if (X(q)) return X(q).answer(q);
    switch (q.kind) {
      case 'mc': case 'theory': case 'dialogue': return (q.opts || [])[q.a] || '';
      case 'ms': return arr(q.a).map((i) => (q.opts || [])[i]).join(' · ');
      case 'tf': return q.a ? 'True (Đúng)' : 'False (Sai)';
      case 'fill': case 'dd': return fillLine(q, (i) => ((q.blanks || [])[i] || [''])[0]);
      case 'open': return q.a || '';
      case 'hot': return tokens(q.s).filter((x) => x.ans).map((x) => x.t).join(', ');
      case 'cat': return (q.groups || []).map((g) => g[0] + ': ' + (g[1] || []).join(', ')).join(' · ');
      case 'ar': return q.ref || q.s || '';
      case 'match': return (q.pairs || []).map((x) => x[0] + ' – ' + x[1]).join(' · ');
      case 'order': return q.a || '';
      case 'tvideo': return TV().answerText(q);
      case 'passage': return (q.qs || []).map((c, i) => (i + 1) + '. ' + answerText(c)).join('\n');
      default: return q.a || '';
    }
  }
  function userText(q, s) {
    if (!s) return '';
    if (X(q)) return X(q).user(q, s);
    switch (q.kind) {
      case 'mc': return s.pick == null ? '' : (q.opts || [])[s.pick];
      case 'ms': return s.picks.map((i) => (q.opts || [])[i]).join(' · ');
      case 'tf': return s.pick == null ? '' : s.pick ? 'True (Đúng)' : 'False (Sai)';
      case 'fill': case 'dd': return fillLine(q, (i) => s.vals[i] || '…');
      case 'open': return s.text;
      case 'hot': { const T = tokens(q.s); return s.sel.map((i) => (T[i] || {}).t).join(', '); }
      case 'cat': { const I = catItems(q); return I.map((x, i) => x.t + ' → ' + ((q.groups[s.place[i]] || [])[0] || '?')).join(' · '); }
      case 'ar': return s.said || '';
      case 'tvideo': return TV().userText(q, s);
      case 'passage': { const w = (q.qs || []).map((c, i) => (grade(c, s.sub[i]) ? 0 : i + 1)).filter(Boolean); return 'Sai câu ' + w.join(', '); }
      default: return '';
    }
  }
  /* Thời gian dự kiến (giây), dùng cho Nhịp học */
  /* Đoạn nghe là file ghi âm (đường dẫn) hay lời đọc cho máy; lời thoại để hiện: script, không có thì chính lời đọc */
  const isUrl = (v) => /^(https?:)?\/\/|^assets\/|^~\/|^data:audio/i.test(String(v || '').trim());
  const scriptOf = (q) => (q && q.script) || (q && !isUrl(q.audio) ? q.audio : '') || '';
  function est(q) {
    const W = (t) => (t ? String(Array.isArray(t) ? t.join(' ') : t).trim().split(/\s+/).filter(Boolean).length : 0);
    const AU = (x) => (!x.audio ? 0 : isUrl(x.audio) ? (x.script ? W(x.script) / 2.3 : 45) + 5 : W(x.audio) / 2.3 + 5);
    let e = 8 + W([q.instr, q.p, q.s].filter(Boolean).join(' ')) / 2.5;
    if (X(q)) e += X(q).est(q);
    else switch (q.kind) {
      case 'ms': e += W(q.opts) / 2.5 + 4 * (q.opts || []).length + 5; break;
      case 'tf': e += 6 + AU(q); break;
      case 'fill': e += 8 + (q.blanks || []).length * (chipMode(q) ? 5 : 8) + AU(q); break;
      case 'dd': e += 6 + (q.blanks || []).length * 6 + AU(q); break;
      case 'open': e += 20 + AU(q); break;
      case 'hot': e += 8 + tokens(q.s).length * 0.6; break;
      case 'cat': e += catItems(q).length * 5; break;
      case 'ar': e += 25; break;
      case 'tvideo': e = tvEst(q); break;
      case 'passage': e += W(q.text) / (q.plain ? 3.2 : 2.5) + AU(q) + (q.qs || []).reduce((t, c) => t + est(c) - 8, 0); break;
      case 'mc': e += W(q.opts) / 2.5 + 3 * (q.opts || []).length + AU(q); break;
      default: e += 12;
    }
    return Math.round(Math.max(8, Math.min(1800, e)));
  }

  /* ---------- Vẽ phần làm bài (giao diện học viên) ----------
     o = { checked, qi: chỉ số câu con ('' nếu không có), main: true nếu là ô gõ chính của trang (id="ans"), key: khóa bài đọc } */
  function body(q, s, o = {}) {
    const A = root.App, { esc, icon } = A, c = !!o.checked, qi = o.qi == null ? '' : o.qi;
    const at = (a, v, extra) => `data-qa="${a}" data-qi="${qi}"${v != null ? ` data-qv="${esc(v)}"` : ''}${extra || ''}`;
    if (X(q)) return X(q).body(q, s, o, qi);
    if (q.kind === 'mc') return `<div class="opts${ngan(q.opts)}">${(q.opts || []).map((t, i) => { let k = ''; if (c && i === q.a) k = 'good'; else if (c && i === s.pick) k = 'bad'; else if (!c && i === s.pick) k = 'sel'; return `<button class="opt ${k}" ${at('pick', i)} ${c && !(o.loa && o.loa(t, o.qi)) ? 'disabled' : ''}><span class="key">${(q.chu || LET)[i]}</span><span>${esc(t)}</span>${o.loa ? o.loa(t, o.qi) : ''}</button>`; }).join('')}</div>`;
    if (q.kind === 'ms') {
      const A2 = arr(q.a);
      return `<p class="flex items-center gap-1.5 font-semibold text-15 text-ink2">${icon.check(14)} Chọn tất cả đáp án đúng${c ? '' : ` · đã chọn ${s.picks.length}`}</p><div class="opts">${(q.opts || []).map((t, i) => { const on = s.picks.includes(i), ok = A2.includes(i); let k = ''; if (c && ok) k = on ? 'good' : 'good miss'; else if (c && on) k = 'bad'; else if (!c && on) k = 'sel'; return `<button class="opt qt-multi ${k}" ${at('tog', i)} role="checkbox" aria-checked="${on}" ${c && !(o.loa && o.loa(t, o.qi)) ? 'disabled' : ''}><span class="key">${on || (c && ok) ? icon.check(16) : ''}</span><span>${esc(t)}</span>${o.loa ? o.loa(t, o.qi) : ''}${c && ok && !on ? '<em class="ml-auto not-italic text-12 font-bold text-grnI">Bỏ sót</em>' : ''}</button>`; }).join('')}</div>`;
    }
    if (q.kind === 'tf') {
      return `<div class="opts qt-tf">${[[true, 'True', 'Đúng'], [false, 'False', 'Sai']].map(([v, en, vi]) => { let k = ''; if (c && v === !!q.a) k = 'good'; else if (c && v === s.pick) k = 'bad'; else if (!c && v === s.pick) k = 'sel'; return `<button class="opt ${k}" ${at('tf', v ? 1 : 0)} ${c ? 'disabled' : ''}><span class="key">${v ? icon.check(16) : icon.x(16)}</span><span><b>${en}</b> (${vi})</span></button>`; }).join('')}</div>`;
    }
    if (q.kind === 'fill') {
      const chips = chipMode(q), P = pieces(q.s), B = q.blanks || [];
      const gap = (i) => {
        const b = B[i] || ['', [], []], v = s.vals[i] || '', ok = c && okO(q.s, v, b), cls = c ? (ok ? ' good' : ' bad') : '';
        const fix = c && !ok ? `<em class="qt-fix">${esc(b[0])}</em>` : '';
        if (chips) return `<button class="qt-slot${v ? ' on' : ''}${!c && s.at === i ? ' cur' : ''}${cls}" ${at('slot', i)} ${c ? 'disabled' : ''} aria-label="Chỗ trống ${i + 1}${v ? ': ' + esc(v) : ''}">${v ? esc(v) : '&nbsp;'}</button>${fix}`;
        const w = gapW(b[0], v);
        return `<input class="inp qt-gap${cls}"${o.main && i === 0 ? ' id="ans"' : ''} data-qin="fill" data-qi="${qi}" data-qb="${i}" style="--w:${w}ch" value="${esc(v)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Chỗ trống ${i + 1}" ${c ? 'disabled' : ''}>${fix}`;
      };
      const line = P.map((t, i) => esc(t) + (i < P.length - 1 ? gap(i) : '')).join('');
      const used = {}; B.forEach((b, i) => { const v = s.vals[i]; if (v) used[v] = (used[v] || 0) + 1; });
      const bank = chips ? `<div class="bank">${fillChips(q).map((t, i) => { const u = used[t] > 0; if (u) used[t]--; return `<button class="tile${u ? ' ghost' : ''}" ${at('chip', t)} ${u || c ? 'disabled' : ''}>${esc(t)}</button>`; }).join('')}</div>` : '';
      return `<div class="qt-line">${line}</div>${bank}`;
    }
    if (q.kind === 'dd') {
      const P = pieces(q.s), B = q.blanks || [];
      const sel = (i) => {
        const b = B[i] || ['', []], v = s.vals[i] == null ? '' : s.vals[i], ok = c && norm(v) === norm(b[0]);
        return `<span class="qt-ddw inline-flex items-center gap-1 max-w-full flex-wrap"><select class="qt-dd${c ? (ok ? ' good' : ' bad') : v ? ' on' : ''}" data-qin="dd" data-qi="${qi}" data-qb="${i}" aria-label="Ô chọn ${i + 1}" ${c ? 'disabled' : ''}><option value="">Chọn…</option>${ddOpts(q, i).map((t) => `<option${norm(t) === norm(v) && v !== '' ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>${c && !ok ? `<em class="qt-fix">${esc(b[0])}</em>` : ''}</span>`;
      };
      /* "Tranh 2 {{1}} · Tranh 3 {{2}} · ...": mỗi ý một ô riêng, nhãn không rời khỏi ô chọn của nó */
      const y = P.length > 4 && !blank(P[0]) && blank(P[P.length - 1]) && P.slice(1, -1).every((t) => /^\s*·\s*\S/.test(t));
      if (y) return `<div class="qt-line qt-luoi grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3 leading-[1.4]">${P.slice(0, -1).map((t, i) => `<span class="qt-o flex flex-col gap-1.5 min-w-0 [&_b]:text-14 [&_b]:font-semibold"><b>${esc(t.replace(/^\s*·\s*/, '').replace(/\s*(→|=|:|-)\s*$/, '').trim())}</b>${sel(i)}</span>`).join('')}</div>`;
      return `<div class="qt-line">${P.map((t, i) => esc(t) + (i < P.length - 1 ? sel(i) : '')).join('')}</div>`;
    }
    if (q.kind === 'open') {
      const ok = c && okOpen(q, s);
      return `<div class="qt-open"><input id="${o.main ? 'ans' : 'qo' + qi}" aria-label="Câu trả lời của bạn" class="inp ${c ? (ok ? 'good' : 'bad') : ''}" data-qin="open" data-qi="${qi}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Nhập câu trả lời…" value="${esc(s.text)}" ${c ? 'disabled' : ''}></div>`;
    }
    if (q.kind === 'hot') {
      const T = tokens(q.s);
      return `<div class="qt-hot text-19 leading-[2.4]" role="group" aria-label="Đoạn chữ, chạm để chọn">${T.map((x, i) => { const on = s.sel.includes(i); let k = ''; if (c && x.ans) k = on ? 'good' : 'good miss'; else if (c && on) k = 'bad'; else if (on) k = 'sel'; return `<button class="qt-tok ${k}" ${at('tok', i)} aria-pressed="${on}" ${c ? 'disabled' : ''}>${esc(x.t)}</button>${x.tail ? `<span class="-ml-1.5">${esc(x.tail)}</span>` : ''}`; }).join(' ')}</div>`;
    }
    if (q.kind === 'cat') {
      const I = catItems(q), G = q.groups || [];
      const tile = (x, i) => { const pl = s.place[i], k = c ? (pl === x.g ? 'good' : 'bad') : s.cur === i ? 'sel' : ''; return `<button class="tile ${k}" ${at(pl != null ? 'unplace' : 'item', i)} ${c ? 'disabled' : ''} aria-pressed="${s.cur === i}">${esc(x.t)}${c && pl !== x.g ? `<small class="text-12 font-bold">→ ${esc((G[x.g] || [])[0])}</small>` : ''}</button>`; };
      const pool = I.map((x, i) => (s.place[i] == null ? tile(x, i) : '')).join('');
      return `${!c ? `<div class="bank min-h-16">${pool || '<span class="muted" style="font-size:14px">Đã xếp hết thẻ. Bấm thẻ trong nhóm để đưa ra lại.</span>'}</div>` : ''}<div class="qt-cat" style="--n:${G.length}">${G.map((g, gi) => `<div class="qt-bucket${!c && s.cur != null ? ' ready' : ''}"><button class="qt-bh" ${at('grp', gi)} ${c ? 'disabled' : ''}>${esc(g[0])}${!c && s.cur != null ? ' <small>Đặt vào đây</small>' : ''}</button><div class="qt-bin flex flex-wrap gap-2 p-2.5 [align-content:flex-start]">${I.map((x, i) => (s.place[i] === gi ? tile(x, i) : '')).join('')}</div></div>`).join('')}</div>`;
    }
    if (q.kind === 'ar') {
      const sr = canSR(), cho = !!REC && REC.cho === s, pct = s.score == null ? null : Math.round(s.score * 100);
      return `<div class="flex flex-col gap-3"><div class="say text-22 font-semibold leading-[1.4] px-4.5 py-4 border-2 border-dashed border-line2 rounded-14">“${esc(q.s)}”</div>${(q.checks || []).length ? `<div class="qt-tc text-14 text-ink2 m-0"><b>${esc((A.UI_TEXT || {}).arChecks || 'Tự nghe lại theo từng ý')}</b><ul>${q.checks.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
        <div class="rec"><button class="btn btn-sm b-o" ${at('arplay')}>${s.playing ? icon.stop(16) : icon.play(16)} ${s.playing ? 'Dừng' : 'Nghe mẫu'}</button>${A.tts.ok ? A.tts.speedBtn() : ''}
        <button class="btn btn-sm ${s.rec ? 'b-dark' : 'b-r'}" ${at('ar')} ${c || cho ? 'disabled' : ''}>${icon.mic()} ${cho ? 'Đang chấm…' : s.rec ? 'Dừng thu' : s.said != null || s.self ? 'Thu lại' : 'Thu âm'}</button>
        <span class="qt-wave${s.rec ? ' on' : ''}" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="hint">${s.rec ? 'Đang nghe, đọc to câu trên…' : sr && s.err && !c ? 'Bạn thu lại, hoặc bấm “Tôi đã đọc xong”.' : sr ? 'Bạn bấm Thu âm rồi đọc to câu trên. App sẽ nghe và chấm theo câu chuẩn.' : 'Trình duyệt này chưa nhận được giọng nói. Bạn đọc to rồi bấm “Tôi đã đọc xong” nhé.'}</span></div>
        ${s.said != null ? `<div class="qt-said${c ? (s.score >= AR_PASS ? ' good' : ' bad') : ''}"><b>App nghe được:</b> ${esc(s.said || '(không nghe rõ)')} <span class="pill">${pct}% khớp</span></div>` : ''}
        ${(!sr || s.err) && !c && s.said == null ? `<button class="ck" ${at('arself')} aria-pressed="${!!s.self}">${s.self ? icon.check(16) : icon.circle(16)} Tôi đã đọc xong</button>` : ''}${s.err && !c ? `<p class="muted" style="font-size:13px">${esc(s.err)}</p>` : ''}${c && q.note ? `<p class="qt-tc text-14 text-ink2 m-0"><b>${esc((A.UI_TEXT || {}).arGuide || 'Cách đọc')}:</b> ${esc(q.note)}</p>` : ''}</div>`;
    }
    if (q.kind === 'passage') return passage(q, s, o);
    if (q.kind === 'tvideo') return TV().body(q, s, o);
    return '';
  }
  /* Dòng báo sai: dạng đã ghi đáp án ngay cạnh chỗ sai (EXT có partial) thì báo số câu đúng, khỏi lặp cả danh sách đáp án */
  function noText(q, s) {
    const { esc } = root.App, p = EXT[q.kind] && s && partial(q, s), w = s && !p && partOn() ? raw(q, s) : null;
    /* điền, chọn từ: đáp án đã nằm ngay cạnh ô nên không chép lại; trắc nghiệm: phương án đúng đã tô xanh, chỉ nhắc chữ cái */
    if (['fill', 'dd'].includes(q.kind)) return `<span>${w && w.r > 0 && w.n > 1 ? esc(root.App.uiTx('ptNo', { dung: w.r, tong: w.n })) + ' ' : ''}${esc(root.App.uiTx('qxNoGap'))}</span>`;
    if (w && w.r > 0 && w.n > 1) return `<span>${esc(root.App.uiTx('ptNo', { dung: w.r, tong: w.n }))} Đáp án đúng: <b>${esc(answerText(q))}</b></span>`;
    if (q.kind === 'mc' && LET[q.a]) return `<span>Đáp án đúng: <b>${(q.chu || LET)[q.a]}</b></span>`; /* q.chu: chữ của người viết trong bài đọc (A · Thu, C · Priya) */
    return p ? `<span>Bạn đúng <b>${p.right}/${p.total}</b> ý. ${esc((root.App.UI_TEXT || {}).qxFix || 'Đáp án đúng nằm ngay cạnh chỗ sai.')}</span>` : `<span>Đáp án đúng: <b>${esc((q.kind === 'dd' || q.kind === 'fill') && (q.blanks || []).length === 1 ? q.blanks[0][0] : answerText(q))}</b></span>`;
  }
  /* Lời giải không nhắc lại đáp án vừa ghi ở dòng trên: "go → went. Động từ bất quy tắc." chỉ còn "Động từ bất quy tắc." */
  function exText(q) {
    let ex = String((q && q.ex) || '').trim(); if (!ex || !['fill', 'dd', 'open', 'type', 'order'].includes(q.kind)) return ex;
    const k = (t) => String(t || '').toLowerCase().replace(/[“”"‘’'\s.,;:!?…→=–-]+/g, '');
    /* "Đáp án: cả câu đã điền" chỉ chép lại đáp án đã hiện cạnh ô: bỏ, giữ phần lý do nếu có */
    if (/^Đáp án:/.test(ex) && q.s) {
      const ca = k(String(q.s).replace(/\{\{(\d+)\}\}/g, (m, i) => ((q.blanks || [])[i - 1] || [''])[0])), m = /^Đáp án:\s*([\s\S]*?(?:[.!?…]+[”"]?(?=\s|$)|$))\s*([\s\S]*)$/.exec(ex), d = k(m[1]);
      if (d && ca.startsWith(d)) { ex = m[2].trim(); if (!ex) return ''; }
    }
    for (const a of [answerText(q), (q.kind === 'fill' || q.kind === 'dd') && (q.blanks || []).length === 1 ? q.blanks[0][0] : '']) {
      const A0 = k(a); if (!A0) continue; if (k(ex) === A0) return '';
      let i = 0, n = 0; while (i < ex.length && n < A0.length) { const c = k(ex[i]); if (c && c !== A0[n]) break; if (c) n++; i++; }
      const m = n === A0.length && /^[”"’']?\s*[.:]\s+(?=\S)/.exec(ex.slice(i)); if (m) { const r = ex.slice(i + m[0].length).trim(); return r.charAt(0).toUpperCase() + r.slice(1); }
    }
    return ex;
  }
  /* Vẽ lại xong thì trả con trỏ bàn phím về đúng nút (câu vừa dời đi theo vị trí mới, ô vừa dùng thì sang ô kế) */
  function refocus(box, d) {
    if (!box || !d || !d.qa || (document.activeElement && document.activeElement !== document.body)) return;
    const qi = d.qi == null ? '' : d.qi, all = (a) => [...box.querySelectorAll(`[data-qa="${a}"][data-qi="${qi}"]:not([disabled])`)];
    let f = null;
    if (d.qa === 'sqm') { const [i, g] = String(d.qv).split(':').map(Number), j = i + g; f = all('sqm').find((x) => x.dataset.qv === j + ':' + g) || all('sqm').find((x) => x.dataset.qv === j + ':' + -g); }
    else if (d.qa === 'sqa' || d.qa === 'chip') f = all(d.qa)[0] || all(d.qa === 'chip' ? 'slot' : 'sqm')[0];
    else if (d.qa === 'sqx') f = all('sqx')[Math.max(0, +d.qv - 1)] || all('sqa')[0];
    else f = all(d.qa).find((x) => (x.dataset.qv || '') === (d.qv || ''));
    if (f) f.focus({ preventScroll: true });
  }
  const khoaBtn = (A) => `<button type="button" class="btn btn-sm b-o sc-khoa" disabled title="${A.esc(A.uiTx('lsScLock'))}" aria-label="${A.esc(A.uiTx('lsScLock'))}">${A.icon.lock(14)} ${A.esc(A.uiTx('lsSc'))}</button>`;
  /* Lời dặn đứng trên bài đọc có tiêu đề thì gập lại, để bài đọc và câu hỏi hiện ngay màn đầu */
  function danBai(all) {
    const A = root.App, h = /^\*\*[^*]+\*\*$/.test(all[0].trim()) ? all[0].replace(/\*/g, '').trim() : '';
    if (h && all.length > 1) return `<details class="q-body qt-dan co-hd [&>summary]:cursor-pointer [&>summary]:font-semibold [&>summary]:min-h-7"><summary>${A.esc(h)}</summary><div class="theory-box rich">${A.rich(all.slice(1))}</div></details>`;
    return `<div class="q-body qt-dan"><div class="theory-box rich">${A.rich(all)}</div></div>`;
  }
  /* Thanh số câu của bài nhiều câu (Luyện tập, Thi thử; màn học luôn một câu nên không có) */
  const soCau = (Q) => { const LB = Q.map((x) => /^\(Câu (\d+)\)\s*/.exec(x.p || '')); return LB.length && LB.every(Boolean) ? LB.map((m) => +m[1]) : null; };
  function navCau(q, s, c) {
    const Q = q.qs || [], so = soCau(Q);
    return Q.length < 2 ? '' : root.App.rl.nav(Q.map((x, i) => ({ n: so ? so[i] : i + 1, attr: `data-rlnav="${i}"`, ans: done(x, s.sub[i]), res: c ? (grade(x, s.sub[i]) ? 'good' : done(x, s.sub[i]) ? 'bad' : 'skip') : null })), { hint: c ? 'Bấm số câu để xem lời giải.' : 'Bấm số câu để nhảy tới câu đó.' });
  }
  /* Trang chữ là đề bài (đề thi, thư cần sửa, quiz) thì gọi "Đề bài", còn lại là "Bài giảng" */
  const laDe = (q) => /^[^\p{L}\d]*(đề|thẻ đề|quiz|thư của|nhiệm vụ)(?=[\s:·])/iu.test(q.title || '');
  const tenGiang = (q) => { const U = root.App.UI_TEXT || {}; if (/^[^\p{L}]*Reading\b.{0,20}làm trong/iu.test((q.text || [])[0] || '')) return 'Bài đọc'; return laDe(q) ? U.lsDe || 'Đề bài' : U.lsTheory || 'Bài giảng'; };
  const laGiang = (q) => !!q.plain && !q.audio && (q.qs || []).length > 0 && (q.text || []).join('').length > (q._n ? 120 : 450); /* màn học một câu mỗi màn: bài giảng ngắn cũng sang thẻ riêng, để câu hỏi hiện ngay */
  /* Điện thoại chia hai thẻ (bài đọc hoặc bài giảng / câu hỏi)? */
  const haiThe = (q) => { const T = (q.text || []).filter((t) => String(t || '').trim()), n = (q.qs || []).length; return n > 0 && T.length > 0 && (!q.plain || laGiang(q) || (n > 1 && T.filter((t) => /^\[\d+\]\s+/.test(t)).length > 1)); };
  /* Bài đọc / nghe: đoạn gốc + câu hỏi con, bấm câu thì đoạn liên quan sáng lên, thanh số câu */
  /* Hình trang trí đứng đầu câu lệnh, câu hỏi (✏️, 🎯, 🧭…) không mang nghĩa: bỏ khi vẽ. Hình là nội dung câu hỏi (🍎 = ?) thì giữ */
  const boHinh = (t) => String(t || '').replace(/^(?:(?:✏️?|🎯|🧭|🎤|🃏|📘|📖|📝|⏱️?|🔍|🚨|🩺|🔊|👂|🚫✅|⚠️?|🙏|😤|🕘|🕙|◷|💡|📌|✅|🎧|💬|🗣️?|🛠️?|🏨|👯|🌧️?)\s*)+(?=[\p{L}\d“"(])/u, '');
  /* Tiêu đề hoạt động: mọi hình đứng đầu đều là trang trí (🔎 Đọc manh mối, 🪜 Bậc 1) */
  const boHinhT = (t) => boHinh(t).replace(/^(?:\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*\s*)+(?=[\p{L}\d“"(])/u, '');
  /* Lời giải của câu đang mở trong màn học (thanh kết quả nói hộ); lời thoại đã có nút Xem lời thoại thì không chép lại */
  function exCau(q) {
    const x = q.qs[0], [e, ...t] = exText(x).split(/\n\s*\nLời thoại:/), tail = t.join('');
    return loiGiai(!tail ? e : scriptOf(q) || scriptOf(x) ? e.trim() : e + '\n\nLời thoại:' + tail, (q.text || []).length);
  }
  /* Lời thoại (đã là HTML): tên người nói đứng đầu dòng in đậm */
  const thoai = (h) => h.split('\n').map((d) => d.replace(/^((?:<[^>]+>)*)([A-ZĐÀ-Ỹ][\p{L}\d.’' ()-]{0,28}):(?=\s|<|$)/u, '$1<b>$2:</b>')).join('\n');
  function passage(q, s, o) {
    const A = root.App, { esc, icon, rl } = A, c = !!o.checked, K = o.key || 'qt', all0 = (q.text || []).some((t) => String(t || '').trim()) ? q.text : [], plain = !!q.plain, sc = scriptOf(q), Q0 = q.qs || []; /* chỉ có đoạn nghe: không vẽ ô bài đọc trống; plain = bài giảng, vẽ bằng A.rich */
    /* Bài giảng có in cả bài đọc ("[1] …", "[2] …"): phần đó thành bài đọc thật (nút Đoạn, gạch chân từ được hỏi, tô câu chứa đáp án), lời dặn còn lại nằm trên đầu */
    const DN = /^\[\d+\]\s+/, dp = plain && Q0.length > 1 ? all0.map((t, i) => (DN.test(t) ? i : -1)).filter((i) => i >= 0) : [], doc = dp.length > 1, ti = doc && /^\*\*[^*]+\*\*$/.test(String(all0[dp[0] - 1] || '').trim()) ? dp[0] - 1 : -1;
    const paras = doc ? dp.map((i) => all0[i].replace(DN, '')) : plain ? [] : all0, all = doc ? all0.filter((t, i) => i !== ti && !dp.includes(i)) : all0, tua = doc ? (ti >= 0 ? all0[ti].replace(/\*/g, '').trim() : '') : q.title;
    const giang = plain && !doc && laGiang(q); /* bài giảng dài kèm nhiều câu: điện thoại chia hai thẻ như bài đọc, xem lại bảng không phải cuộn ngược */
    if ((paras.length || giang) && Q0.length && !c) rl.start(K, (q._gom ? Q0.some((x, i) => filled(x, (s.sub || [])[i] || {}) > 0) : q._o && (q._o[0] || filled(Q0[0], (s.sub || [])[0] || {}) > 0)) ? 'q' : 'p'); /* điện thoại: đọc bài trước, câu hỏi ở thẻ bên; vào lại giữa bài thì ở luôn thẻ câu hỏi */
    const khoa = (!c || o.khoaSc) && !!Q0.length && A.tts.ok && !(s.script && !isUrl(q.audio)); /* có câu hỏi thì làm xong mới đọc được lời thoại (o.khoaSc: màn học, còn câu khác của bài nghe này chưa làm); máy không phát được tiếng thì vẫn mở */
    const dai = !khoa && sc && s.script && (q._gom || sc.length > 700); /* lời thoại dài: máy tính để cột trái như bài đọc */
    /* Đề đánh số sẵn "(Câu 9)" thì dùng đúng số đó, không in thêm số thứ tự bên cạnh */
    const LB = (q.qs || []).map((x) => /^\(Câu (\d+)\)\s*/.exec(x.p || '')), so = LB.length && LB.every(Boolean) ? LB.map((m) => +m[1]) : null, noi = (i) => (so ? so[i] : q._st ? q._st[i] : q._stt || i + 1), cau = (x, i) => (so ? x.p.slice(LB[i][0].length) : x.p || '');
    if (c && o.cur != null) { /* giữ câu đang xem */ }
    const pre = (q.audio ? `<div class="audio"><button class="play${s.playing ? ' on' : ''}" data-qa="pplay" data-qi="" aria-label="${s.playing ? 'Dừng' : 'Nghe'}">${s.playing ? icon.stop() : icon.play()}</button>${A.tts.ok ? A.tts.speedBtn() : ''}<div class="meta"><b>${esc(q.title && !paras.length && !plain ? q.title : 'Đoạn nghe')}</b>${A.tts.ok ? esc((root.App.UI_TEXT || {}).lsNghe || 'Bấm để nghe, nghe lại được nhiều lần.') : 'Trình duyệt này chưa hỗ trợ đọc to, bạn bấm Xem lời thoại nhé.'}</div>${sc ? (khoa ? khoaBtn(A) : `<button class="btn btn-sm b-o" data-qa="pscript" data-qi="">${s.script ? 'Ẩn lời thoại' : 'Xem lời thoại'}</button>`) : ''}${A.tts.seekHTML ? A.tts.seekHTML(q.audio) : ''}</div>${sc && s.script && !khoa ? `<div class="transcript">${thoai(c ? A.markIn(sc, rl.marks([sc], Q0, noi, K)) : esc(sc))}</div>` : ''}` : '')
      + (plain && all.length && !doc ? `<div class="theory-box rich">${q.title && !o.noTitle ? `<h4>${esc(q.title)}</h4>` : ''}${A.rich(all)}</div>` : '')
      + (paras.length ? rl.passage({ key: K, title: (o.main || o.noTitle) && doc && norm(tua) === norm(q.title) ? '' : tua, paras, num: paras.length > 1, html: rl.html(rl.asked(paras, (q.qs || []).map((x) => x.p)), c ? rl.marks(paras, Q0, noi, K) : []) }) : '');
    const Q = q.qs || [], dn = Q.filter((x, i) => done(x, s.sub[i])).length;
    const nav = q._gom ? '' /* số câu đã có ở đầu trang */ : navCau(q, s, c), mot = Q.length > 1 && Q.every((x) => x.kind === Q[0].kind); /* cả bài cùng một dạng: tên dạng ghi một lần ở đầu */
    const daCo = {}, exSub = (x) => { const [e, ...t] = exText(x).split(/\n\s*\nLời thoại:/), tail = t.join(''); if (!tail) return e; if (sc || (x.audio && scriptOf(x)) || daCo[tail]) return e.trim(); daCo[tail] = 1; return e + '\n\nLời thoại:' + tail; }; /* lời thoại chung của cả bài chỉ in một lần */
    const items = Q.map((x, i) => {
      const say = c ? exSub(x) : '';
      const hl = paras.length ? rl.paras(paras, { para: x.para, q: x.p, ex: x.ex, ev: x.ev }) : null, ok = c && grade(x, s.sub[i]);
      const gy = ['fill', 'dd'].includes(x.kind) && x.s && /^\(.*\)$/s.test(cau(x, i).trim()) && !/^\(.*\).*\(.*\)$/s.test(cau(x, i).trim()) ? cau(x, i).trim().slice(1, -1) : ''; /* đề chỉ có gợi ý trong ngoặc: đưa xuống dưới ô điền */
      /* Gợi ý là một câu riêng trong ngoặc ở cuối đề ("… heart. (Đảo ngữ: cần trợ động từ does.)"): cũng xuống dưới ô điền, đề chỉ còn câu cần làm */
      const gc = !gy && ['fill', 'dd'].includes(x.kind) && x.s ? /^([\s\S]*[.?!”"])\s*\(((?!Ví dụ)[^()]*[à-ỹđ][^()]*)\)\.?$/i.exec(cau(x, i).trim()) : null, de = gc ? gc[1] : cau(x, i), goi = gc ? gc[2] : gy, trong = c && !ok && !done(x, s.sub[i]);
      const nm = BY_K[x.kind] ? BY_K[x.kind].name : '';
      /* Câu có đoạn nghe riêng: nút nghe đứng đầu câu, thanh tua hiện khi bắt đầu nghe; làm xong mới mở được lời thoại */
      const nghe = x.audio ? s.nghe === i : null, st = x.audio ? scriptOf(x) : '', mo = !!(st && s.sub[i].script && (c || !isUrl(x.audio)));
      const auN = x.audio ? `<button class="play${nghe ? ' on' : ''}" data-qa="pplay" data-qi="${i}" aria-label="${esc((nghe ? 'Dừng câu ' : 'Nghe câu ') + noi(i))}">${nghe ? icon.stop() : icon.play()}</button>` : '', auS = c && st ? `<button class="btn btn-sm b-o au-lt" data-qa="pscript" data-qi="${i}" aria-expanded="${mo}">${esc(A.uiTx(mo ? 'lsScAn' : 'lsScXem'))}</button>` : '';
      return `<article class="card eq${x.p && !gy && !q._len ? '' : ' no-p'}${rl.cur(K, i)}" ${rl.q(K, i, hl)}><div class="eq-h${x.audio ? ' audio au-cau' : ''}">${auN}<h4>${q._o ? (x.p || !pre || so ? (so ? noi(i) + '. ' : '') : esc('Câu ' + (q._o[0] + 1))) : Q.length < 2 && !so ? '' : noi(i) + '. '}${gy || q._len ? '' : esc(boHinh(de))}</h4>${(mot || q._o) && hl == null ? '' : `<div class="rl-acts">${mot || q._o || (i && Q[i - 1].kind === x.kind) ? '' : `<span class="tag t-gray">${esc(nm)}</span>${A.hintBtn ? A.hintBtn('kind:' + x.kind) : ''}`}${rl.chip(hl, paras)}</div>`}${auS}${x.audio && A.tts.seekHTML ? A.tts.seekHTML(x.audio) : ''}</div>${mo ? `<div class="transcript">${esc(st)}</div>` : ''}${rl.doan ? rl.doan(hl, paras) : ''}${x.ctx ? `<div class="sent ctx">${esc(x.ctx)}</div>` : ''}${x.s && !['fill', 'dd', 'hot'].includes(x.kind) ? `<div class="sent">${esc(x.s)}</div>` : ''}${body(x, s.sub[i], { checked: c, qi: i, loa: o.loa })}${goi ? `<p class="q-sub eq-gy">${esc(((A.UI_TEXT || {}).lsHintLine || 'Gợi ý: {x}').replace('{x}', () => goi))}</p>` : ''}${c && !o.gon ? `<div class="fb ${ok ? 'ok' : trong ? 'skip' : 'no'} qx"><div class="fbs-res">${ok ? icon.check(18) + ' Chính xác' : trong ? `<span>${esc((A.UI_TEXT || {}).lsSkip || 'Chưa làm')}</span>` + (['fill', 'dd'].includes(x.kind) ? '' : noText(x, s.sub[i])) : icon.x(18) + ' ' + noText(x, s.sub[i])}</div>${say ? `<div class="qx-say">${A.cam(ok ? 'ok' : 'think', 36)}<p>${A.buddyName()}: ${rl.so(esc(loiGiai(say, paras.length)))}</p></div>` : ''}</div>` : ''}</article>`;
    }).join('');
    const ktra = /nghe để kiểm tra/i.test([q.p, q.instr].join(' ')); /* đoạn nghe đọc luôn đáp án: nhắc làm trước, nghe sau */
    const auC = Q.some((x) => x.audio) ? `<div class="flex items-center justify-between gap-2.5 text-14 text-mute"><span>${esc(A.uiTx(ktra ? 'lsNgheKt' : 'lsNgheCau') + (!c && !ktra && Q.some((x) => x.audio && (scriptOf(x) || /Lời thoại:/.test(x.ex || ''))) ? ' ' + A.uiTx('lsNgheCauT') : ''))}</span>${A.tts.ok ? A.tts.speedBtn() : ''}</div>` : '';
    const side = pre && Q.length && (doc || !(plain && A.richWide(all))), dan = doc && all.length ? danBai(all) : '';
    return `${dan}<div class="q-body qt-pass${side ? ' has-side' : ''}${plain && !doc ? ' qt-plain' : ''}" ${rl.wrap(K)}>${paras.length || giang ? rl.tabs(K, dn, Q.length > 1 ? Q.length : 0, giang ? tenGiang(q) : q.audio ? 'Bài nghe, đọc' : 'Bài đọc') : ''}${pre ? `<div class="${plain && !doc ? 'stack ls-gi' : 'dinh-tren'}${q._gom ? ' gom-au' : ''}${!paras.length && !plain && q.audio && Q.length ? ' au-top' + (dai ? ' au-doc' : '') : ''}${paras.length || giang ? ' rl-col-p' : ''}">${pre}</div>` : ''}${Q.length ? `<div class="stack rl-col-q">${mot && (paras.length || plain) && !q._gom ? `<div class="flex items-center gap-1.5 min-901:mb-2.5 max-700:hidden"><span class="tag t-gray">${esc((BY_K[Q[0].kind] || {}).name || '')}</span>${A.hintBtn && paras.length ? A.hintBtn('kind:' + Q[0].kind) : ''}</div>` : ''}${auC}${nav}${items}</div>` : ''}</div>`;
  }

  /* ---------- Thao tác ---------- */
  const subOf = (q, s, qi) => (q.kind === 'passage' && qi !== '' && qi != null ? [q.qs[+qi], s.sub[+qi]] : [q, s]);
  let REC = null;
  function stopRec() { if (REC) { try { REC.abort(); } catch (e) { /* bỏ qua */ } REC = null; } }
  /* Bấm nút: d = dataset của nút. redraw() vẽ lại khi có kết quả không đồng bộ (nhận giọng nói, đọc xong). Trả về true nếu đã xử lý */
  function click(q0, s0, d, redraw) {
    if (!d || !d.qa) return false;
    const A = root.App;
    /* Câu con có đoạn nghe riêng: mỗi lúc chỉ phát một đoạn, bấm câu khác thì đoạn đang nghe dừng */
    if (d.qi !== '' && d.qi != null && q0.kind === 'passage' && (d.qa === 'pplay' || d.qa === 'pscript')) {
      const i = +d.qi, x = q0.qs[i], t = s0.sub[i]; if (!x || !t) return false;
      if (d.qa === 'pscript') { t.script = !t.script; return true; }
      if (s0.nghe === i) { A.tts.stop(); s0.nghe = null; return true; }
      s0.playing = false; s0.nghe = null; /* đặt trước khi phát: máy không phát được thì gọi xong ngay */
      if (A.tts.play(x.audio, () => { if (s0.nghe === i) s0.nghe = null; redraw && redraw(); })) s0.nghe = i;
      else if (!isUrl(x.audio)) { t.script = true; A.toast('Trình duyệt này chưa hỗ trợ đọc to nên app đã mở lời thoại cho bạn.'); }
      return true;
    }
    if (d.qa === 'pplay') s0.nghe = null;
    if (d.qa === 'pplay') { if (s0.playing) { A.tts.stop(); s0.playing = false; } else if (A.tts.play(q0.audio, () => { s0.playing = false; redraw && redraw(); })) s0.playing = true; else if (!isUrl(q0.audio)) { s0.script = true; A.toast('Trình duyệt này chưa hỗ trợ đọc to nên app đã mở lời thoại cho bạn.'); } return true; }
    if (d.qa === 'pscript') { s0.script = !s0.script; return true; }
    const [q, s] = subOf(q0, s0, d.qi); if (!q || !s) return false;
    if (X(q) && X(q).click && X(q).click(q, s, d, redraw)) return true;
    const v = d.qv;
    switch (d.qa) {
      case 'pick': s.pick = +v; break;
      case 'tf': s.pick = v === '1'; break;
      case 'tog': { const i = +v, k = s.picks.indexOf(i); if (k >= 0) s.picks.splice(k, 1); else s.picks.push(i); break; }
      case 'slot': { const i = +v; if (s.vals[i]) { s.vals[i] = ''; } s.at = i; break; }
      case 'chip': {
        const B = q.blanks || []; let i = s.at != null && !s.vals[s.at] ? s.at : B.findIndex((b, j) => !s.vals[j]);
        if (i < 0) i = s.at || 0;
        s.vals[i] = v; const nx = B.findIndex((b, j) => !s.vals[j]); s.at = nx < 0 ? i : nx; break;
      }
      case 'tok': { const i = +v, k = s.sel.indexOf(i); if (k >= 0) s.sel.splice(k, 1); else s.sel.push(i); break; }
      case 'item': s.cur = s.cur === +v ? null : +v; break;
      case 'unplace': delete s.place[+v]; s.cur = null; break;
      case 'grp': if (s.cur != null) { s.place[s.cur] = +v; s.cur = null; } else A.toast('Bấm chọn một thẻ trước, rồi bấm nhóm.'); break;
      case 'arplay': if (s.playing) { A.tts.stop(); s.playing = false; } else if (A.tts.play(q.audio || q.s, () => { s.playing = false; redraw && redraw(); })) s.playing = true; else A.toast('Trình duyệt này chưa hỗ trợ đọc to.'); break;
      case 'arself': s.self = !s.self; break;
      case 'ar': {
        if (s.rec) { s.rec = false; const r = REC; if (r) r.cho = s; try { r.stop(); } catch (e) { stopRec(); } /* dừng chứ không bỏ: câu vừa đọc vẫn được chấm */
          setTimeout(() => { if (REC === r && r) { stopRec(); if (s.said == null) s.err = s.err || AR_IM; redraw && redraw(); } }, 3000); break; } /* máy treo không trả lời: thôi chờ */
        const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
        if (!SR) { s.err = 'Trình duyệt này chưa nhận được giọng nói (nên dùng Chrome). Bạn đọc to rồi bấm “Tôi đã đọc xong” nhé.'; break; }
        A.tts.stop(); s.playing = false; stopRec(); s.err = '';
        const r = new SR(); REC = r; r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 3;
        r.onresult = (e) => { if (REC !== r) return; /* lượt thu cũ trả lời muộn: không đụng lượt đang thu */ const alts = Array.from(e.results[0] || []).map((x) => x.transcript); let best = alts[0] || '', bs = -1; alts.forEach((t) => { const sc = sayScore(q.ref || q.s, t); if (sc > bs) { bs = sc; best = t; } }); s.said = best; s.score = Math.max(0, bs); };
        r.onerror = (e) => { if (REC === r) s.err = e.error === 'not-allowed' ? 'App chưa được dùng micro. Bạn bấm biểu tượng ổ khóa trên thanh địa chỉ để cho phép rồi thu lại nhé.' : e.error === 'no-speech' ? AR_IM : 'Không nhận được giọng nói, thử thu lại nhé.'; };
        r.onend = () => { if (REC && REC !== r) return; s.rec = false; if (REC === r) { REC = null; if (s.said == null && !s.err) s.err = AR_IM; } /* máy im lặng kết thúc, không báo lỗi: vẫn mở nút Tôi đã đọc xong, kẻo kẹt ở câu này */ redraw && redraw(); };
        try { r.start(); s.rec = true; } catch (e) { s.err = 'Không mở được micro.'; }
        break;
      }
      default: return false;
    }
    return true;
  }
  /* Gõ / chọn trong ô: t = phần tử có data-qin */
  /* Bề ngang ô gõ (ch): ba cỡ, nở theo chữ đang gõ nếu dài hơn; CSS chặn ở bề ngang khung */
  const gapW = (a, v) => { const n = String(a || '').length; return Math.max(n < 3 ? 6 : n < 15 ? 14 : 24, Math.min(40, String(v || '').length + 3)); }; /* chỉ ba cỡ ô, để bề rộng không mách độ dài đáp án */
  function input(q0, s0, t) {
    const [q, s] = subOf(q0, s0, t.dataset.qi); if (!q || !s) return false;
    if (X(q) && X(q).input && X(q).input(q, s, t)) return true;
    if (t.dataset.qin === 'fill' || t.dataset.qin === 'dd') { s.vals[+t.dataset.qb] = t.value; if (t.classList && t.classList.contains('qt-gap') && t.value.length + 3 > (parseInt(t.style.getPropertyValue('--w'), 10) || 0)) t.style.setProperty('--w', gapW('', t.value) + 'ch'); /* gõ dài hơn đáp án: ô nở theo, không cắt chữ */ return true; }
    if (t.dataset.qin === 'open') { s.text = t.value; return true; }
    return false;
  }
  const stop = () => { stopRec(); if (qt.stopRun) qt.stopRun(); if (root.App && root.App.tv && root.App.tv.stop) root.App.tv.stop(); };

  const qt = {
    LIST, PAGES, SUB, ASK, EXT, ext, okText, BY_K, BY_CODE, AR_PASS,
    name: (k) => (BY_K[k] ? BY_K[k].name : k),
    code: (k) => (BY_K[k] && BY_K[k].code) || '',
    owns: (k) => !!EXT[k] || ['ms', 'tf', 'fill', 'dd', 'open', 'hot', 'cat', 'ar', 'passage', 'tvideo'].includes(k),
    /* Câu cho sẵn (s) đã nằm trong phần làm bài, không in thêm ở đầu thẻ */
    ownsS: (k) => k === 'rd' || ['fill', 'dd', 'hot', 'ar'].includes(k),
    migrate, migrateAll, migrateSessions, fromSpec, fromSpecList, toSpec, toSpecList,
    noText, exText, exCau, boHinh, boHinhT, laDe, khoaBtn, refocus, err, fresh, khop, done: giuKhuon(done), grade: giuKhuon(grade), partial: giuKhuon(partial), raw: giuKhuon(raw), points: giuKhuon(points), partOn, filled: giuKhuon(filled), gapW, mockKinds, soft: giuKhuon(soft), ngan, haiThe, tenGiang, isUrl, scriptOf, answerText, userText: giuKhuon(userText), est, body: giuKhuon(body), click: giuKhuon(click), input: giuKhuon(input), stop,
    tokens, gapCount, ddOpts, fillChips, catItems, orderItems, sayScore, mix, norm
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = qt; require('./qt-them.js')(qt); }
  if (root.App) root.App.qt = qt;
})(typeof window !== 'undefined' ? window : globalThis);
