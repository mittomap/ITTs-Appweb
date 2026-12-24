/* =========================================================
   Trình soạn nội dung trực quan (#/soan/...)
   - 3 khu: Khóa học (khóa › buổi › phần › hoạt động), Luyện tập (kỹ năng › đề › câu),
     Thi thử (đề › kỹ năng › phần › bài › câu).
   - Trái: cây nội dung. Giữa: dải mục giống app (bấm số để sửa, kéo để đổi thứ tự, + để thêm từ mẫu) và form theo đúng dạng.
     Phải: xem trước bằng chính app học viên (khung ?pv=1), cập nhật ngay khi gõ.
   - Tự lưu nháp (localStorage 'itts-admin-draft'), Hoàn tác nhiều bước, kiểm tra lỗi (chặn xuất bản khi còn lỗi),
     dán nhanh và nhập từ file Word / Excel / CSV / TXT.
   - Ghi đúng định dạng dữ liệu app đang đọc: app học viên không phải đổi gì.
   - ?embed=1: chỉ hiện phần form (dùng trong ngăn "Sửa trang này" của app khi bật quyền admin).
   ========================================================= */
(function (A) {
  const M = A.adm; if (!M) return;
  const { W, esc, IC } = M;
  const EMBED = /[?&]embed=1\b/.test(location.search);
  const PV_URL = window.ITTS_PREVIEW_URL || 'index.html';
  const SKEYS = ['COURSES', 'COURSE_INFO', 'GOAL', 'SYLLABUS', 'VSTEP_SESSIONS', 'COURSE_SESSIONS', 'PRACTICE', 'MOCKS'];
  const J = JSON.stringify, clone = (v) => (v === undefined ? undefined : JSON.parse(J(v)));
  const gv = (p) => p.reduce((v, k) => (v == null ? v : v[k]), W);
  const sv = (p, v) => { const par = gv(p.slice(0, -1)); if (par != null) par[p[p.length - 1]] = v; };
  const PA = (p) => esc(J(p));
  const S = (p, d = '') => (v => (v == null ? d : v))(gv(p));
  const SV = (s) => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`;
  const I = {
    plus: SV('<path d="M12 5v14M5 12h14"/>'), copy: SV('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
    trash: SV('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'), left: SV('<path d="M15 18l-6-6 6-6"/>'), right: SV('<path d="M9 6l6 6-6 6"/>'),
    up: SV('<path d="M12 19V5M6 11l6-6 6 6"/>'), down: SV('<path d="M12 5v14M6 13l6 6 6-6"/>'), grip: SV('<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>'),
    undo: SV('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'), redo: SV('<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'),
    warn: SV('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>'), ok: SV('<path d="M5 12l5 5L20 7"/>'), x: SV('<path d="M18 6L6 18M6 6l12 12"/>'),
    phone: SV('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'), desk: SV('<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    eye: SV('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'), side: SV('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'),
    move: SV('<path d="M5 12h14M13 6l6 6-6 6"/>'), file: SV('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 18v-6M9 15l3-3 3 3"/>'),
    paste: SV('<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6"/>'), reload: SV('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'),
    pin: SV('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>'),
    back: SV('<path d="M15 18l-6-6 6-6"/>'), chev: SV('<path d="M9 6l6 6-6 6"/>'), chevd: SV('<path d="M6 9l6 6 6-6"/>'), dl: SV('<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>')
  };

  /* ---------------- Question template trong buổi học (theo tài liệu đặc tả, src/js/qt.js) ---------------- */
  const QL = A.qt ? A.qt.LIST : [], QP = A.qt ? A.qt.PAGES : [];
  const KINDS = QL.map((t) => [t.k, t.name, t.desc, t.phase]).concat(QP.map((t) => [t.k, t.name, t.desc, 0]));
  const KN = {}; KINDS.forEach((k) => { KN[k[0]] = k[1]; }); KN.type = 'Gõ đáp án';
  const kindOf = (pg) => (pg ? pg.kind : '');
  /* Menu "+ Thêm": nhóm theo giai đoạn của đặc tả, cuối cùng là trang học không chấm điểm */
  const KGROUPS = [[1, 'Dạng câu · Giai đoạn 1'], [2, 'Dạng câu · Giai đoạn 2 (nâng cao)'], [3, 'Dạng câu · Thêm theo OLMS'], [0, 'Trang học (không chấm điểm)']];
  const kindAdds = () => [].concat(...KGROUPS.map(([ph, h]) => [['', h]].concat(KINDS.filter((x) => x[3] === ph).map((x) => [x[0], x[1], x[2]]))));
  const SUBK = A.qt ? A.qt.SUB : ['mc'];
  const TPL = {
    cards: () => ({ kind: 'cards', instr: 'Đọc câu ví dụ, đoán nghĩa của từ in đậm rồi bấm vào thẻ để xem nghĩa.', items: [['', '', '']] }),
    match: () => ({ kind: 'match', p: 'Nối từ với nghĩa tiếng Việt', pairs: [['', ''], ['', ''], ['', ''], ['', '']], ro: [2, 0, 3, 1], ex: '' }),
    mc: () => ({ kind: 'mc', instr: 'Chọn đáp án đúng.', p: '', opts: ['', '', '', ''], a: 0, ex: '' }),
    ms: () => ({ kind: 'ms', instr: 'Chọn tất cả đáp án đúng.', p: '', opts: ['', '', '', ''], a: [0, 1], ex: '' }),
    tf: () => ({ kind: 'tf', instr: 'Đúng hay sai?', p: 'Đúng hay sai?', s: '', a: true, ex: '' }),
    fill: () => ({ kind: 'fill', instr: 'Điền vào chỗ trống.', p: 'Hoàn thành câu', s: '', blanks: [], ex: '' }),
    open: () => ({ kind: 'open', instr: 'Gõ câu trả lời.', p: '', a: '', acc: [], ex: '' }),
    order: () => ({ kind: 'order', instr: 'Bấm các ô chữ theo đúng thứ tự để tạo câu.', p: 'Sắp xếp thành câu đúng', bank: [], a: '', dist: [], ex: '' }),
    passage: () => ({ kind: 'passage', instr: 'Bạn đọc bài rồi trả lời các câu hỏi.', p: 'Đọc bài rồi trả lời các câu hỏi', title: '', text: [''], qs: [{ kind: 'mc', p: '', opts: ['', '', ''], a: 0, ex: '' }], ex: '' }),
    dd: () => ({ kind: 'dd', instr: 'Chọn từ đúng cho mỗi ô.', p: 'Hoàn thành câu', s: '', blanks: [], ex: '' }),
    hot: () => ({ kind: 'hot', instr: 'Chạm vào từ đúng yêu cầu.', p: 'Chạm vào từ sai ngữ pháp', s: '', ex: '' }),
    cat: () => ({ kind: 'cat', instr: 'Bấm thẻ rồi bấm nhóm để xếp.', p: 'Xếp mỗi từ vào đúng nhóm', groups: [['', []], ['', []]], ex: '' }),
    ar: () => ({ kind: 'ar', instr: 'Nghe mẫu, rồi bấm Thu âm và đọc to.', p: 'Đọc to câu sau', s: '', ex: '' }),
    dialogue: () => ({ kind: 'dialogue', instr: 'Nghe hoặc đọc lời thoại.', lines: [['A', ''], ['B', '']], p: '', opts: ['', '', ''], a: 0, ex: '' }),
    theory: () => ({ kind: 'theory', instr: 'Đọc bảng, rồi trả lời câu kiểm tra ở dưới.', title: '', head: ['Cấu trúc', 'Ví dụ'], rows: [['', '']], note: '', p: '', opts: ['', ''], a: 0, ex: '' }),
    speak: () => ({ kind: 'speak', instr: 'Trả lời câu hỏi của giám khảo.', q: '', lim: 45, checks: ['Trả lời đúng câu hỏi', 'Có lý do hoặc ví dụ'], sample: '' }),
    write: () => ({ kind: 'write', instr: 'Viết email khoảng 120 từ.', prompt: '', min: 120, lim: 1200, checks: ['Đủ các ý đề yêu cầu', 'Đúng bố cục email'], sample: '' })
  };
  /* Bài đọc, bài nghe là một mục ở đây nhưng học viên làm từng câu: ghi thêm số câu học viên thấy, cùng cách đếm với màn học */
  const cauHV = (P) => P.pages.reduce((t, q) => t + A.soMan(q), 0), soCau = (P) => (cauHV(P) === P.pages.length ? P.pages.length + ' câu' : `${P.pages.length} mục, học viên thấy ${cauHV(P)} câu`);
  const tenMuc = (P) => (cauHV(P) === P.pages.length ? 'Câu' : 'Mục'); /* có bài đọc, bài nghe nhiều câu thì gọi là mục, khỏi lẫn với số câu học viên thấy */
  const thayCau = (P, gi) => { const q = P.pages[gi]; if (!q || cauHV(P) === P.pages.length) return ''; const a = A.sttMan(P, gi, 0), n = A.soMan(q); return ` · học viên thấy câu ${a}${n > 1 ? '–' + (a + n - 1) : ''}`; };
  const SUBTPL = (k) => { const o = TPL[k](); delete o.instr; if (o.p === 'Hoàn thành câu' || o.p === 'Đúng hay sai?') o.p = ''; return o; };
  /* Video tương tác (TOEIC): form riêng ở src/admin/toeic.js */
  const TV = A.tvStudio ? A.tvStudio({ esc, gv, sv, PA, I, J, fid: () => fid(), text: (...a) => text(...a), card: (...a) => card(...a), qtFields: (...a) => qtFields(...a), exF: (p) => exF(p), modal: (...a) => modal(...a), SUBK: A.qt ? A.qt.ASK : ['mc'], KN, SUBTPL, snap: () => snap(), changed: (f) => changed(f), paint: () => paintAll(), fixPage: (g) => fixPage(g), toast: (t) => A.toast(t) }) : null;
  if (TV) TPL.tvideo = TV.tpl;
  /* Dạng thêm theo OLMS: form riêng ở src/admin/qt-them.js */
  const QXS = A.qxStudio ? A.qxStudio({ esc, gv, sv, PA, I, J, text: (...a) => text(...a), num: (...a) => num(...a), sel: (...a) => sel(...a), list: (...a) => list(...a), grid: (...a) => grid(...a), addon: (...a) => addon(...a), audioF: (...a) => audioF(...a), ttsBar: (...a) => ttsBar(...a), exF: (p) => exF(p), snap: () => snap(), changed: (f) => changed(f) }) : null;
  if (QXS) Object.assign(TPL, QXS.tpl);
  /* Khóa học bằng video (COURSES[].format = 'video', vd. TOEIC): khung buổi có phần Video và phần Bài luyện */
  const isVid = (c) => !!(TV && c && c.format === 'video');
  const PARTSV = [['video', 'Video', 'tvideo'], ['practice', 'Bài luyện', 'mc']];
  const PARTS5 = [['vocab', 'Vocabulary'], ['notice', 'Noticing'], ['grammar', 'Grammar'], ['practice', 'Practice'], ['exam', 'VSTEP']];
  const SKILLS = [['core', 'Core'], ['reading', 'Đọc'], ['listening', 'Nghe'], ['writing', 'Viết'], ['speaking', 'Nói'], ['mixed', 'Tổng hợp']];
  /* Core (ngữ pháp & từ vựng) chỉ có ở khóa APTIS */
  const exOfG = (g) => ((W.COURSES.find((c) => c.id === g) || {}).exam || 'VSTEP');
  const skillsOf = (g) => SKILLS.filter(([k]) => k !== 'core' || exOfG(g) === 'APTIS');
  const SKN = {}; SKILLS.forEach((s) => { SKN[s[0]] = s[1]; });
  const SKSLUG = { core: 'core', mixed: 'tong-hop', reading: 'doc', listening: 'nghe', writing: 'viet', speaking: 'noi' };

  /* ---------------- Trạng thái ---------------- */
  const UK = 'itts-studio-ui';
  let ui = { tree: true, pv: 'phone' }; try { ui = Object.assign(ui, JSON.parse(localStorage.getItem(UK) || '{}')); } catch (e) { /* mặc định */ }
  const saveUI = () => localStorage.setItem(UK, J(ui));
  const fold = new Set(); let lastHash = '';
  /* Màn hình hẹp (điện thoại, máy tính bảng dọc): cây nội dung là lớp phủ, mặc định đóng, tự đóng khi chọn mục */
  const NARROW = () => matchMedia('(max-width:900px)').matches; let mobTree = false;
  const treeOn = () => (NARROW() ? mobTree : ui.tree);
  let R = {}, undo = [], redo = [], lastIn = 0, saveT = null, pvT = null, errT = null, savedAt = 0, status = 'saved', root = null, pvFrame = null, pvReady = false;

  /* ---------------- Định tuyến #/soan/... ---------------- */
  const H = {
    k: (...a) => '#/soan/khoa-hoc' + a.filter((x) => x != null && x !== '').map((x) => '/' + x).join(''),
    l: (...a) => '#/soan/luyen-tap' + a.filter((x) => x != null && x !== '').map((x) => '/' + x).join(''),
    t: (...a) => '#/soan/thi-thu' + a.filter((x) => x != null && x !== '').map((x) => '/' + x).join('')
  };
  function parse() {
    const seg = A.loc.hash.replace(/^#\/soan\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    const area = ['khoa-hoc', 'luyen-tap', 'thi-thu'].includes(seg[0]) ? seg[0] : 'khoa-hoc';
    const n = (x) => (x == null || x === '' || isNaN(+x) ? null : +x);
    if (area === 'khoa-hoc') return { area, cid: seg[1] || null, si: n(seg[2]), pi: n(seg[3]), gi: n(seg[4]) };
    if (area === 'luyen-tap') return { area, sk: SKN[seg[1]] ? seg[1] : null, ti: n(seg[2]), bi: seg[1] === 'mixed' ? n(seg[3]) : null, qi: n(seg[seg[1] === 'mixed' ? 4 : 3]) };
    return { area, mi: n(seg[1]), sec: n(seg[2]), part: n(seg[3]), grp: n(seg[4]), q: n(seg[5]) };
  }
  const MAIN = () => W.MAIN_COURSE || 'vstep-b1';
  /* Nội dung buổi: khóa chính ở VSTEP_SESSIONS (theo thứ tự buổi); khóa khác ở COURSE_SESSIONS[khóa], gắn với dòng lộ trình qua số buổi */
  const CSO = () => { const v = W.COURSE_SESSIONS; if (!v || typeof v !== 'object' || Array.isArray(v)) W.COURSE_SESSIONS = {}; return W.COURSE_SESSIONS; };
  function sesAt(cid, si) {
    if (si == null || !cid) return { S0: null, sp: null };
    if (cid === MAIN()) return W.VSTEP_SESSIONS[si] ? { S0: W.VSTEP_SESSIONS[si], sp: ['VSTEP_SESSIONS', si] } : { S0: null, sp: null };
    const row = (W.SYLLABUS[cid] || [])[si], arr = CSO()[cid] || [];
    const j = row ? arr.findIndex((x) => x && typeof x === 'object' && Array.isArray(x.parts) && String(x.no) === String(row[0])) : -1;
    return j < 0 ? { S0: null, sp: null } : { S0: arr[j], sp: ['COURSE_SESSIONS', cid, j] };
  }
  /* Mảng buổi theo vị trí dòng lộ trình (khóa khác: ô trống nếu dòng đó chưa có nội dung) */
  const sessionsOf = (cid) => (cid === MAIN() ? W.VSTEP_SESSIONS : (W.SYLLABUS[cid] || []).map((_, i) => sesAt(cid, i).S0));
  const allSesIds = () => W.VSTEP_SESSIONS.map((x) => x.id).concat(...Object.values(CSO()).map((a) => (Array.isArray(a) ? a.map((x) => x && x.id) : [])));
  const syl = (cid) => (W.SYLLABUS[cid] = W.SYLLABUS[cid] || []);
  const courseName = (c) => { if (!c) return ''; let n = ''; try { n = c.exam ? A.courseName(c) : ''; } catch (e) { /* khóa mới thiếu ô */ } return n || (c.exam + ' ' + (c.target || '') + (c.targetName ? ' · ' + c.targetName : '')).trim(); }; /* như học viên thấy */
  /* Đề luyện tập / thi thử thuộc khóa nào: trường course; không có thì suy theo kỳ thi + trình độ (VSTEP B1 nếu thiếu); không suy được thì "Dùng chung" ('') */
  function courseOfT(T) {
    if (!T || typeof T !== 'object') return '';
    if (T.course && W.COURSES.some((c) => c.id === T.course)) return T.course;
    const ex = String(T.exam || 'VSTEP').toLowerCase(), lv = String(T.level || (ex === 'vstep' ? 'B1' : '')).toLowerCase();
    const id = ex + '-' + lv; if (W.COURSES.some((c) => c.id === id)) return id;
    return ex === 'vstep' && W.COURSES.some((c) => c.id === MAIN()) ? MAIN() : '';
  }
  const cshort = (cid) => { const c = W.COURSES.find((x) => x.id === cid); return c ? (c.title || (c.exam + ' ' + (c.target || ''))).trim() : 'Dùng chung'; };
  /* Các nhóm khóa hiện ở cây (mọi khóa, thêm "Dùng chung" nếu có đề không thuộc khóa nào) */
  const groupsOf = (arr) => W.COURSES.map((c) => c.id).concat(arr.some((t) => courseOfT(t) === '') ? [''] : []);
  const curGroup = (kind) => { const r = R; if (kind === 'p' && r.ti != null && W.PRACTICE[r.ti]) return courseOfT(W.PRACTICE[r.ti]); if (kind === 'm' && r.mi != null && W.MOCKS[r.mi]) return courseOfT(W.MOCKS[r.mi]); const v = ui[kind + 'c']; return v != null && (v === '' || W.COURSES.some((c) => c.id === v)) ? v : MAIN(); };
  const courseOpts = () => [['', 'Tự theo trình độ']].concat(W.COURSES.map((c) => [c.id, courseName(c)]));

  /* ---------------- Tiện ích dữ liệu ---------------- */
  const seeded = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; };
  const shuffled = (n, key) => { const r = seeded(key), idx = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } if (n > 1 && idx.every((x, i) => x === i)) idx.push(idx.shift()); return idx; };
  /* Ô chữ của bài sắp xếp: suy ra thứ tự đúng từ câu đáp án */
  const orderChunks = (pg) => {
    const bank = (pg.bank || []).filter((b) => !(pg.dist || []).includes(b)), a = (pg.a || '').trim(), out = []; let rest = a;
    while (rest && bank.length) { const i = bank.findIndex((b) => rest === b || rest.startsWith(b + ' ')); if (i < 0) break; out.push(bank[i]); rest = rest.slice(bank[i].length).trim(); bank.splice(i, 1); }
    return out.length && !rest && !bank.length ? out : a ? a.split(/\s+/) : [];
  };
  /* Sửa xong một hoạt động: tự tính các trường phụ để học viên không thấy dữ liệu lệch */
  function fixPage(pg) {
    if (!pg || typeof pg !== 'object') return;
    if (pg.kind === 'type') { pg.acc = (pg.acc || []).filter((x, i) => i === 0 || String(x).trim()); pg.a = pg.acc[0] || ''; }
    if (pg.kind === 'match') { const n = (pg.pairs || []).length, ro = pg.ro || []; if (ro.length !== n || [...ro].sort((x, y) => x - y).some((x, i) => x !== i)) pg.ro = shuffled(n, J(pg.pairs)); }
    if (pg.kind === 'mc' || pg.kind === 'dialogue' || pg.kind === 'theory') { if (pg.a >= (pg.opts || []).length) pg.a = -1; } /* xóa mất phương án đúng: để trống cho người soạn chọn lại, không tự nhận phương án A */
    if (pg.kind === 'ms') pg.a = (Array.isArray(pg.a) ? pg.a : []).filter((x) => x < (pg.opts || []).length);
    /* Số ô đáp án luôn bằng số chỗ trống {{1}} trong câu */
    if (pg.kind === 'fill' || pg.kind === 'dd') { const n = A.qt.gapCount(pg.s), b = pg.blanks = Array.isArray(pg.blanks) ? pg.blanks : []; while (b.length < n) b.push(pg.kind === 'fill' ? ['', [], []] : ['', []]); if (b.length > n) b.length = n; }
    if (pg.kind === 'order' && Array.isArray(pg.dist)) { const ch = orderChunks(Object.assign({}, pg, { bank: (pg.bank || []).filter((x) => !pg.dist.includes(x)) })), all = ch.concat(pg.dist.filter(Boolean)); pg.bank = shuffled(all.length, all.join('|')).map((i) => all[i]); }
    if (pg.kind === 'passage') (pg.qs || []).forEach(fixPage);
    if (pg.kind === 'tvideo' && TV) TV.fix(pg);
    if (QXS && A.qt.EXT[pg.kind]) QXS.fix(pg);
  }
  const uniq = (arr, pre) => { let n = 1 + Math.max(0, ...arr.map((x) => { const m = String(x.id || '').match(new RegExp('^' + pre + '-(\\d+)$')); return m ? +m[1] : 0; })); while (arr.some((x) => x.id === pre + '-' + n)) n++; return pre + '-' + n; };

  /* ---------------- Lưu, hoàn tác, xem trước ---------------- */
  const pick = () => { const o = {}; SKEYS.forEach((k) => { o[k] = W[k]; }); return o; };
  function snap() { undo.push(J(pick())); if (undo.length > 60) undo.shift(); redo = []; }
  function restore(from, to) { if (!from.length) return; to.push(J(pick())); const o = JSON.parse(from.pop()); SKEYS.forEach((k) => { W[k] = o[k]; }); changed(true); }
  const stTx = () => (status === 'saving' ? 'Đang lưu…' : status === 'fail' ? 'Chưa lưu được' : savedAt ? 'Đã lưu nháp lúc ' + A.mq.hm(savedAt) : SKEYS.some((k) => M.isDraft(k)) ? 'Có bản nháp, học viên chưa thấy' : 'Chưa sửa gì');
  function setStatus(s) { if (s === 'saved') savedAt = Date.now(); status = s; const el = document.getElementById('st-status'); if (el) { el.className = 'st-status ' + s; el.textContent = stTx(); } }
  function changed(full) {
    W.COURSES.forEach((c) => { if (c && c.altOf && Array.isArray(W.SYLLABUS[c.id])) c.sessions = W.SYLLABUS[c.id].length; }); /* khóa tốc độ: số buổi luôn bằng danh sách buổi */
    setStatus('saving');
    clearTimeout(saveT); saveT = setTimeout(() => {
      const n = M.saveKeys(SKEYS); setStatus(n < 0 ? 'fail' : 'saved');
      if (n > 0 && Date.now() - (changed.logAt || 0) > 60000) { changed.logAt = Date.now(); M.log('Trình soạn: sửa nội dung ' + titleNow()); }
      if (EMBED && window.parent !== window) window.parent.postMessage({ type: 'itts-draft', keys: pick() }, location.origin);
    }, 450);
    clearTimeout(pvT); pvT = setTimeout(pvSend, full ? 60 : 380);
    clearTimeout(errT); errT = setTimeout(paintErr, 250);
    if (full) paintAll();
  }
  /* Đường dẫn trang app cho khung xem trước, theo mục đang soạn */
  function goNow() {
    const r = R;
    if (r.area === 'khoa-hoc') {
      if (!r.cid) return { hash: '#/khoa-hoc' };
      const ss = sessionsOf(r.cid), S0 = r.si != null ? ss[r.si] : null;
      if (!S0) return { hash: '#/khoa-hoc/' + r.cid };
      const base = '#/khoa-hoc/' + r.cid + '/buoi-' + S0.no;
      if (r.pi == null) return { hash: base + '/phan-1', lesson: { sid: S0.id, pi: 0, gi: 0 } };
      if (r.pi >= S0.parts.length) return { hash: base + '/tu-danh-gia', lesson: { sid: S0.id, pi: S0.parts.length, gi: 0 } };
      return { hash: base + '/phan-' + (r.pi + 1), lesson: { sid: S0.id, pi: r.pi, gi: r.gi || 0 } };
    }
    if (r.area === 'luyen-tap') {
      const T = r.ti != null ? W.PRACTICE[r.ti] : null;
      if (!T) return { hash: '#/luyen-tap' };
      const de = T.id.indexOf(T.skill + '-') === 0 && /^\d+$/.test(T.id.slice(T.skill.length + 1)) ? 'de-' + T.id.slice(T.skill.length + 1) : encodeURIComponent(T.id);
      return { hash: '#/luyen-tap/' + SKSLUG[T.skill] + '/' + de + '/khong-bam-gio', exam: T.id, mix: T.skill === 'mixed' ? r.bi : null, scroll: r.qi != null && (T.skill === 'mixed' ? r.bi != null && ((T.blocks || [])[r.bi] || {}).qs : T.qs) ? { sel: '.card.eq', i: r.qi } : null };
    }
    const T = r.mi != null ? W.MOCKS[r.mi] : null;
    if (!T) return { hash: '#/thi-thu' };
    const hash = '#/thi-thu/' + (/^mock-\d+$/.test(T.id) ? 'de-' + T.id.slice(5) : encodeURIComponent(T.id));
    if (r.sec == null) return { hash, mock: { id: T.id, sec: -1 } };
    if (T.secs) return { hash, mock: { id: T.id, sec: r.sec, tab: r.part || 0 }, scroll: r.grp != null ? { sel: '.card.eq', i: r.grp } : null };
    const tab = r.sec < 2 ? r.part || 0 : 0, st = r.sec === 3 ? r.part || 0 : 0;
    return { hash, mock: { id: T.id, sec: r.sec, tab, st }, scroll: r.sec < 2 && (r.grp != null) ? { sel: '.card.eq', i: r.grp } : null };
  }
  function pvSend() {
    if (!pvFrame || !pvReady || !pvFrame.contentWindow) return;
    try { pvFrame.contentWindow.postMessage({ type: 'itts-pv', keys: pick(), go: goNow(), hl: hlNow() }, location.origin); } catch (e) { /* khung chưa sẵn sàng */ }
  }
  /* ---------------- Liên kết hai chiều form ↔ khung xem trước ---------------- */
  /* Ô đang sửa → chữ để khung xem trước tìm và tô sáng */
  const isField = (el) => el && el.matches && el.matches('#st-main input[data-sp]:not([type=radio]):not([type=checkbox]):not([type=number]), #st-main textarea[data-sp], #st-main input[data-ord]');
  const hlNow = () => { const el = document.activeElement; return isField(el) ? el.value : ''; };
  const pvPost = (m) => { const w = EMBED ? (parent !== window ? parent : null) : pvFrame && pvReady ? pvFrame.contentWindow : null; if (w) try { w.postMessage(m, location.origin); } catch (e) { /* bỏ qua */ } };
  let hlT = null, skipGo = false;
  const sendHl = () => { clearTimeout(hlT); hlT = setTimeout(() => pvPost({ type: 'itts-pv-hl', text: hlNow() }), 60); };
  /* Bấm trong khung xem trước → mở đúng ô trong form */
  const nrm = (t) => String(t || '').toLowerCase().replace(/[*_`]+/g, ' ').replace(/\s+/g, ' ').trim();
  function matchField(texts) {
    const fields = [...document.querySelectorAll('#st-main input[data-sp]:not([type=radio]):not([type=checkbox]):not([type=number]), #st-main textarea[data-sp]')].map((el) => ({ el, v: nrm(el.value) })).filter((f) => f.v.length >= 2);
    for (const raw of texts) {
      const c = nrm(raw); if (c.length < 2) continue;
      let f = fields.find((x) => x.v === c); if (f) return f.el;
      f = fields.filter((x) => x.v.length >= 4 && c.includes(x.v)).sort((a, b) => b.v.length - a.v.length)[0]; if (f && f.v.length >= c.length * 0.5) return f.el;
      f = fields.filter((x) => c.length >= 4 && x.v.includes(c)).sort((a, b) => a.v.length - b.v.length)[0]; if (f) return f.el;
    }
    return null;
  }
  /* Mở từ kết quả tìm (trong trình soạn hoặc ô tìm của trang quản trị): tới đúng ô chứa chữ đó */
  function findNow() {
    let f = null; try { f = sessionStorage.getItem('st-find'); sessionStorage.removeItem('st-find'); } catch (e) { /* bỏ qua */ }
    if (!f) return; const q = fold1(f).trim();
    const el = [...document.querySelectorAll('#st-main input[data-sp], #st-main textarea[data-sp]')].find((x) => fold1(x.value).includes(q)) || matchField([f]);
    if (el) jumpTo(el);
  }
  function jumpTo(el) {
    let h = el.closest('[hidden]'); while (h) { h.hidden = false; h = h.parentElement && h.parentElement.closest('[hidden]'); }
    el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.focus({ preventScroll: true });
    const box = el.closest('.st-f, .st-opt, .st-row, td') || el; box.classList.remove('st-flash'); void box.offsetWidth; box.classList.add('st-flash'); setTimeout(() => box.classList.remove('st-flash'), 1600);
  }
  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.source !== (EMBED ? parent : pvFrame && pvFrame.contentWindow)) return;
    const m = e.data || {};
    if (m.type === 'itts-pv-at' && m.user && m.hash && m.hash !== A.loc.hash && !A.loc.hash.startsWith(m.hash + '/')) { skipGo = true; A.loc.hash = m.hash; }
    if (m.type === 'itts-pv-click' && Array.isArray(m.texts)) {
      const tryIt = () => { const el = matchField(m.texts); if (el) jumpTo(el); return !!el; };
      setTimeout(() => { if (!tryIt()) setTimeout(tryIt, 500); }, 120);
    }
  });
  document.addEventListener('focusin', (e) => { if (isField(e.target)) sendHl(); });
  document.addEventListener('focusout', (e) => { if (isField(e.target)) setTimeout(() => { if (!isField(document.activeElement)) sendHl(); }, 120); });

  /* ---------------- Kiểm tra lỗi ---------------- */
  const blankS = (x) => x == null || !String(x).trim();
  function pageErr(pg) {
    const e = [];
    if (!pg || !pg.kind) return ['Câu chưa chọn dạng câu'];
    if (A.qt && (A.qt.BY_K[pg.kind] || {}).code && pg.kind !== 'mc') return A.qt.err(pg);
    const choice = () => { const o = pg.opts || []; if (o.filter((x) => !blankS(x)).length < 2) e.push('cần ít nhất 2 phương án'); if (o.some(blankS)) e.push('có phương án để trống'); if (!(pg.a >= 0 && pg.a < o.length)) e.push('chưa chọn đáp án đúng'); };
    if (pg.kind === 'cards') { if (!(pg.items || []).length) e.push('chưa có thẻ nào'); (pg.items || []).forEach((w, i) => { if (blankS(w[0]) || blankS(w[1])) e.push('thẻ ' + (i + 1) + ' thiếu từ hoặc nghĩa'); }); }
    if (pg.kind === 'match') { if ((pg.pairs || []).length < 2) e.push('cần ít nhất 2 cặp'); (pg.pairs || []).forEach((p, i) => { if (blankS(p[0]) || blankS(p[1])) e.push('cặp ' + (i + 1) + ' còn trống'); }); }
    if (pg.kind === 'mc') { if (blankS(pg.p)) e.push('chưa có câu hỏi'); choice(); }
    if (pg.kind === 'dialogue') { if (!(pg.lines || []).some((l) => !blankS(l[1]))) e.push('chưa có lời thoại'); if (blankS(pg.p)) e.push('chưa có câu hỏi'); choice(); }
    if (pg.kind === 'theory') { if (!(pg.rows || []).length) e.push('bảng chưa có dòng'); if (blankS(pg.p)) e.push('chưa có câu kiểm tra'); choice(); }
    if (pg.kind === 'type') { if (blankS(pg.p) && blankS(pg.s)) e.push('chưa có câu hỏi'); if (blankS(pg.a)) e.push('chưa có đáp án'); }
    if (pg.kind === 'order') { if ((pg.bank || []).length < 2) e.push('cần ít nhất 2 ô chữ'); }
    if (pg.kind === 'speak') { if (blankS(pg.q)) e.push('chưa có câu hỏi'); }
    if (pg.kind === 'write') { if (blankS(pg.prompt)) e.push('chưa có đề bài'); }
    return e;
  }
  /* Câu trắc nghiệm dạng bộ giá trị [câu, phương án, đáp án, giải thích] hoặc đối tượng {p/q, opts, a} */
  function qErr(q, o) {
    const e = [], opts = o ? q[o.opts] : q.opts, a = o ? q[o.a] : q.a, text = o ? (o.q != null ? q[o.q] : 'x') : q.p != null ? q.p : q.q;
    if (blankS(text)) e.push('chưa có câu hỏi');
    if (!Array.isArray(opts) || opts.filter((x) => !blankS(x)).length < 2) e.push('cần ít nhất 2 phương án');
    else if (opts.some(blankS)) e.push('có phương án để trống');
    if (Array.isArray(opts) && !(a >= 0 && a < opts.length)) e.push('chưa chọn đáp án đúng');
    return e;
  }
  const TQ = { q: 0, opts: 1, a: 2, ex: 3 }, TQ1 = { q: 1, opts: 2, a: 3, ex: 4 }, CZ = { opts: 0, a: 1, ex: 2 };
  function errors() {
    const out = [], add = (href, where, list) => list.forEach((m) => out.push({ href, where, m }));
    W.COURSES.forEach((co) => { const mc = co.id; sessionsOf(mc).forEach((S0, si) => {
      if (!S0) return;
      if (!S0.parts || !S0.parts.length) add(H.k(mc, si), 'Bài ' + S0.no, ['chưa có phần nào']);
      (S0.parts || []).forEach((P, pi) => {
        if (!(P.pages || []).length) add(H.k(mc, si, pi), `Bài ${S0.no} · Phần ${pi + 1}`, ['chưa có câu nào']);
        (P.pages || []).forEach((pg, gi) => add(H.k(mc, si, pi, gi), `Bài ${S0.no} · Phần ${pi + 1} · HĐ ${gi + 1}`, pageErr(pg)));
      });
    }); });
    const ids = {};
    W.PRACTICE.forEach((T, ti) => {
      const w = `${SKN[T.skill] || T.skill} · ${T.title || T.id}`;
      if (ids[T.id]) add(H.l(T.skill, ti), w, ['mã đề “' + T.id + '” bị trùng']); ids[T.id] = 1;
      if (blankS(T.title)) add(H.l(T.skill, ti), w, ['chưa có tên đề']);
      if (T.skill === 'mixed') {
        if (!(T.blocks || []).length) add(H.l('mixed', ti), w, ['chưa có phần nào']);
        (T.blocks || []).forEach((B, bi) => chkBody(B, w + ' · Phần ' + (bi + 1), (i) => H.l('mixed', ti, bi, i)));
      } else chkBody(T, w, (i) => H.l(T.skill, ti, i));
    });
    function chkBody(T, w, go) {
      if (T.qs) { if (!T.qs.length) add(go(), w, ['chưa có câu hỏi']); T.qs.forEach((q, qi) => add(go(qi), w + ' · Câu ' + (qi + 1), (q && q.kind && q.kind !== 'mc' ? pageErr(q) : qErr(q)).concat(T.skill === 'listening' && blankS(q.audio) ? ['chưa có lời đọc'] : []))); }
      if (T.skill === 'writing' && blankS(T.prompt)) add(go(), w, ['chưa có đề bài']);
      if (T.skill === 'speaking') (T.stages || []).forEach((s, i) => { if (blankS(s.q)) add(go(i), w + ' · Câu ' + (i + 1), ['chưa có câu hỏi']); });
    }
    const mids = {};
    W.MOCKS.forEach((T, mi) => {
      const w = T.title || T.id;
      if (mids[T.id]) add(H.t(mi), w, ['mã đề “' + T.id + '” bị trùng']); mids[T.id] = 1;
      if (T.secs) {
        T.secs.forEach((Sx, si) => Sx.parts.forEach((P, pi) => {
          const at = (g) => H.t(mi, si, pi, g), wp = `${w} · ${SKN[Sx.k] || Sx.k} · ${P.title || 'Phần ' + (pi + 1)}`;
          if (P.type === 'cloze') P.qs.forEach((q, i) => add(at(i), wp + ' · Câu ' + (i + 1), qErr(q, CZ)));
          if ((P.type === 'mcq' || P.type === 'mcq1') && P.qs) P.qs.forEach((q, i) => add(at(i), wp + ' · Câu ' + (i + 1), qErr(q, TQ)));
          if (P.type === 'mcq' && P.items) P.items.forEach((q, i) => add(at(i), wp + ' · Câu ' + (i + 1), qErr(q).concat(blankS(q.audio) ? ['chưa có lời đọc'] : [])));
          if (P.type === 'match') P.qs.forEach((q, i) => { if (blankS(q[0]) || blankS(q[1])) add(at(i), wp + ' · Câu ' + (i + 1), ['thiếu câu hoặc đáp án']); });
          if (P.type === 'fill') (P.form || []).forEach((f, i) => { if (blankS(f[0]) || !(f[1] || []).some((x) => !blankS(x))) add(at(), wp, ['dòng ' + (i + 1) + ' thiếu nhãn hoặc đáp án']); });
          if (P.type === 'write' && blankS(P.prompt)) add(at(), wp, ['chưa có đề bài']);
          if (P.type === 'qt') { if (!(P.qs || []).length) add(at(), wp, ['chưa có câu hỏi']); (P.qs || []).forEach((q, i) => add(at(i), wp + ' · Câu ' + (i + 1), pageErr(q).concat(A.qt.mockKinds().includes(q.kind) ? [] : ['dạng này chưa dùng được trong Thi thử']))); }
        }));
        return;
      }
      (T.L.p1 || []).forEach((q, i) => add(H.t(mi, 0, 0, i), `${w} · Nghe · Phần 1 · Câu ${i + 1}`, qErr(q, TQ1).concat(blankS(q[0]) ? ['chưa có lời đọc'] : [])));
      ['p2', 'p3'].forEach((pk, k) => (T.L[pk] || []).forEach((g, gi) => {
        if (blankS(g.audio)) add(H.t(mi, 0, k + 1, gi), `${w} · Nghe · Phần ${k + 2} · ${g.title || 'Bài ' + (gi + 1)}`, ['chưa có lời đọc']);
        g.qs.forEach((q, qi) => add(H.t(mi, 0, k + 1, gi, qi), `${w} · Nghe · Phần ${k + 2} · Bài ${gi + 1} · Câu ${qi + 1}`, qErr(q, TQ)));
      }));
      (T.R || []).forEach((P, pi) => { if (!(P.text || []).some((x) => !blankS(x))) add(H.t(mi, 1, pi), `${w} · Đọc · Bài ${pi + 1}`, ['chưa có bài đọc']); P.qs.forEach((q, qi) => add(H.t(mi, 1, pi, qi), `${w} · Đọc · Bài ${pi + 1} · Câu ${qi + 1}`, qErr(q, TQ))); });
      (T.W || []).forEach((t, i) => { if (blankS(t.prompt)) add(H.t(mi, 2, i), `${w} · Viết · Bài ${i + 1}`, ['chưa có đề bài']); });
      (T.S || []).forEach((t, i) => { if (blankS(t.q)) add(H.t(mi, 3, i), `${w} · Nói · Câu ${i + 1}`, ['chưa có câu hỏi']); });
    });
    return out;
  }
  const errAt = (prefix) => { const L = errors(); return L.filter((e) => e.href === prefix || e.href.startsWith(prefix + '/')).length; };

  /* ---------------- Ô nhập ---------------- */
  const fid = () => 'sf' + Math.random().toString(36).slice(2, 8);
  function text(p, label, o = {}) {
    const raw = S(p), arr = Array.isArray(raw), v = arr ? raw.join('\n') : raw, id = fid(); if (arr) o = Object.assign({}, o, { area: true });
    const inp = o.area ? `<textarea id="${id}" class="st-in st-ta" rows="${o.rows || Math.min(10, Math.max(2, Math.ceil(String(v).length / 80) + String(v).split('\n').length - 1))}" data-sp="${PA(p)}" placeholder="${esc(o.ph || (arr ? 'Mỗi dòng một đoạn' : ''))}"${arr ? ' data-ty="lines"' : ''}>${esc(v)}</textarea>`
      : `<input id="${id}" class="st-in${o.mono ? ' mono' : ''}" data-sp="${PA(p)}" value="${esc(v)}" placeholder="${esc(o.ph || '')}"${o.mono ? ' spellcheck="false"' : ''}>`;
    return `<div class="st-f${o.wide ? ' wide' : ''}${o.cls ? ' ' + o.cls : ''}"><label for="${id}">${esc(label)}${o.opt ? ' <small>(không bắt buộc)</small>' : ''}</label>${inp}${o.hint ? `<small class="st-hint">${o.hint}</small>` : ''}${o.drop ? `<button type="button" class="st-drop" data-sa="unset" data-sp="${PA(p)}" title="Bỏ mục này">${I.x}</button>` : ''}</div>`;
  }
  function num(p, label, o = {}) { const id = fid(); return `<div class="st-f sm"><label for="${id}">${esc(label)}</label><span class="st-num"><input id="${id}" type="number" class="st-in" data-sp="${PA(p)}" data-ty="n" value="${esc(S(p, 0))}" min="0" step="${o.step || 1}">${o.suf ? `<i>${esc(o.suf)}</i>` : ''}</span>${o.hint ? `<small class="st-hint">${o.hint}</small>` : ''}</div>`; }
  function sel(p, label, opts, o = {}) { const v = S(p), id = fid(); return `<div class="st-f${o.sm ? ' sm' : ''}"><label for="${id}">${esc(label)}</label><select id="${id}" class="st-in" data-sp="${PA(p)}"${o.ty ? ` data-ty="${o.ty}"` : ''}>${opts.map(([k, t]) => `<option value="${esc(k)}"${String(k) === String(v) ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>${o.hint ? `<small class="st-hint">${o.hint}</small>` : ''}</div>`; }
  /* Đoạn liên quan của câu Đọc (trường para): học viên bấm câu hỏi thì đoạn này sáng lên. Để trống = app tự nhận theo câu hỏi, giải thích */
  function paraSel(p, paras, q, ex) {
    if (!Array.isArray(paras) || paras.length < 2) return '';
    const auto = A.rl ? A.rl.guess(paras, q, ex) : null;
    return sel(p, 'Đoạn liên quan', [['', 'Tự nhận: ' + (auto == null ? 'chưa nhận ra, nên chọn' : A.rl.label(auto, paras).replace(/^(Đoạn|Cả)/, (w) => w.toLowerCase()))], ['0', 'Cả bài']].concat(paras.map((x, i) => [String(i + 1), A.rl.label([i], paras) + ' · ' + String(x || '').slice(0, 36) + (String(x || '').length > 36 ? '…' : '')])), { hint: 'Học viên bấm vào câu hỏi (lúc làm không bấm giờ hoặc khi xem lại bài) thì đoạn này sáng lên. Để Tự nhận nếu câu hỏi hay giải thích đã nêu rõ đoạn.' });
  }
  /* Danh sách chữ (mỗi dòng một mục), kéo để đổi thứ tự */
  function list(p, label, o = {}) {
    const arr = gv(p) || [];
    return `<div class="st-f wide"><label>${esc(label)}${o.help ? ` <small>${esc(o.help)}</small>` : ''}</label><div class="st-list" data-dnd="${PA(p)}">${arr.map((v, i) => `<div class="st-li" data-di="${i}"><span class="st-grip" draggable="true" title="Kéo để đổi thứ tự">${I.grip}</span><span class="st-n">${o.letters ? 'ABCDEFGH'[i] : i + 1}</span>${o.area ? `<textarea class="st-in st-ta" rows="${Math.min(8, Math.max(2, Math.ceil(String(v).length / 90)))}" data-sp="${PA(p.concat(i))}" placeholder="${esc(o.ph || '')}">${esc(v)}</textarea>` : `<input class="st-in" data-sp="${PA(p.concat(i))}" value="${esc(v)}" placeholder="${esc(o.ph || '')}">`}<button type="button" class="st-ib" data-sa="rm" data-sp="${PA(p)}" data-i="${i}" aria-label="Xóa dòng ${i + 1}">${I.x}</button></div>`).join('')}
      <div class="st-row-add"><button type="button" class="st-btn ghost sm" data-sa="addrow" data-sp="${PA(p)}" data-blank='""'>${I.plus} ${esc(o.add || 'Thêm dòng')}</button><button type="button" class="st-btn ghost sm" data-sa="pastelines" data-sp="${PA(p)}">${I.paste} Dán nhiều dòng</button></div></div></div>`;
  }
  /* Bảng nhiều cột (mảng các bộ giá trị); cột kiểu 'bar' là danh sách nối bằng | */
  function grid(p, label, cols, o = {}) {
    const arr = gv(p) || [];
    const cell = (r, i, j, c) => { const v = r[j], pp = PA(p.concat(i, j)); if (c.bar) return `<input class="st-in" data-sp="${pp}" data-ty="bar" value="${esc((v || []).join(' | '))}" placeholder="${esc(c.ph || 'cách 1 | cách 2')}">`; return c.area ? `<textarea class="st-in st-ta" rows="${Math.min(6, Math.max(1, Math.ceil(String(v || '').length / 60)))}" data-sp="${pp}" placeholder="${esc(c.ph || '')}">${esc(v == null ? '' : v)}</textarea>` : `<input class="st-in" data-sp="${pp}" value="${esc(v == null ? '' : v)}" placeholder="${esc(c.ph || '')}">`; };
    const tpl = J(cols.map((c) => (c.bar ? [''] : '')));
    return `<div class="st-f wide"><label>${esc(label)} <small>· ${arr.length} dòng</small></label><div class="st-grid" style="--cols:${cols.map((c) => c.w || '1fr').join(' ')}" data-dnd="${PA(p)}">
      <div class="st-gh"><span></span>${cols.map((c) => `<span>${esc(c.label)}</span>`).join('')}<span></span></div>
      ${arr.map((r, i) => `<div class="st-gr" data-di="${i}"><span class="st-grip" draggable="true" title="Kéo để đổi thứ tự">${I.grip}</span>${cols.map((c, j) => cell(r, i, j, c)).join('')}<button type="button" class="st-ib" data-sa="rm" data-sp="${PA(p)}" data-i="${i}" aria-label="Xóa dòng ${i + 1}">${I.x}</button></div>`).join('') || '<p class="st-empty">Chưa có dòng nào.</p>'}
      <div class="st-row-add"><button type="button" class="st-btn ghost sm" data-sa="addrow" data-sp="${PA(p)}" data-blank='${esc(tpl)}'>${I.plus} ${esc(o.add || 'Thêm dòng')}</button><button type="button" class="st-btn ghost sm" data-sa="pastegrid" data-sp="${PA(p)}" data-cols='${esc(J(cols.map((c) => (c.bar ? 'bar' : ''))))}'>${I.paste} Dán từ Excel / nhiều dòng</button></div></div></div>`;
  }
  /* Phương án + đáp án đúng */
  function choice(op, ap, label = 'Phương án') {
    const opts = gv(op) || [], a = gv(ap), nm = 'r' + Math.random().toString(36).slice(2, 7);
    return `<div class="st-f wide"><label>${esc(label)} <small>· bấm chữ cái để chọn đáp án đúng</small></label><div class="st-opts" data-dnd="${PA(op)}" data-sans="${PA(ap)}">${opts.map((o, i) => `<div class="st-opt${a === i ? ' ok' : ''}" data-di="${i}"><span class="st-grip" draggable="true" title="Kéo để đổi thứ tự">${I.grip}</span><label class="st-rad" title="Đáp án đúng"><input type="radio" name="${nm}" data-sans="${PA(ap)}" value="${i}"${a === i ? ' checked' : ''}><span>${'ABCDEFGH'[i]}</span></label><input class="st-in" data-sp="${PA(op.concat(i))}" value="${esc(o)}" placeholder="Phương án ${'ABCDEFGH'[i]}"><button type="button" class="st-ib" data-sa="rmopt" data-sp="${PA(op)}" data-ap="${PA(ap)}" data-i="${i}" aria-label="Xóa phương án ${'ABCDEFGH'[i]}">${I.x}</button></div>`).join('')}
      ${opts.length < 6 ? `<button type="button" class="st-btn ghost sm" data-sa="addrow" data-sp="${PA(op)}" data-blank='""'>${I.plus} Thêm phương án</button>` : ''}</div></div>`;
  }
  const card = (title, body, o = {}) => `<section class="st-card${o.cls ? ' ' + o.cls : ''}"${o.at ? ` data-tour-at="${o.at}"` : ''}>${title ? `<div class="st-ch"><h3>${title}</h3>${o.acts || ''}</div>` : ''}<div class="st-fields">${body}</div></section>`;
  const addon = (p, field, label, val) => (gv(p.concat(field)) === undefined ? `<button type="button" class="st-chip" data-sa="set" data-sp="${PA(p.concat(field))}" data-val='${esc(J(val))}'>${I.plus} ${esc(label)}</button>` : '');

  /* ---------------- Dải mục (giống ô số của app) ---------------- */
  /* items: [{n, sub, err, href}]; o.adds: [[giá trị, nhãn, mô tả]] cho menu thêm; o.go: link mẫu có {i} */
  function strip(p, items, cur, o = {}) {
    const many = o.adds && o.adds.length > 1;
    const add = o.noAdd ? '' : many ? `<div class="st-add"><button type="button" class="st-tile st-new" data-menu aria-haspopup="true" title="Thêm">${I.plus}<small>Thêm</small></button><div class="st-menu" role="menu"> ${o.adds.map((x) => x[0] === '' ? `<div class="st-mh" role="presentation">${esc(x[1])}</div>` : `<button type="button" role="menuitem" data-sa="add" data-sp="${PA(p)}" data-tpl="${esc(x[0])}" data-go="${esc(o.go)}"><b>${esc(x[1])}</b>${x[2] ? `<small>${esc(x[2])}</small>` : ''}</button>`).join('')}</div></div>`
      : `<button type="button" class="st-tile st-new" data-sa="add" data-sp="${PA(p)}" data-tpl="${esc(o.adds ? o.adds[0][0] : '')}" data-go="${esc(o.go)}" title="Thêm ${esc(o.one || 'mục')}">${I.plus}<small>Thêm</small></button>`;
    const n = items.length, acts = cur != null && cur < n ? `<div class="st-sacts" data-sp="${PA(p)}" data-i="${cur}" data-go="${esc(o.go)}">
        <button type="button" class="st-ib" data-sa="mv" data-d="-1" ${cur ? '' : 'disabled'} title="Dời sang trái" aria-label="Dời sang trái">${I.left}</button><button type="button" class="st-ib" data-sa="mv" data-d="1" ${cur < n - 1 ? '' : 'disabled'} title="Dời sang phải" aria-label="Dời sang phải">${I.right}</button>
        <button type="button" class="st-btn ghost sm" data-sa="dup">${I.copy} Nhân bản</button>${o.moveTo ? `<button type="button" class="st-btn ghost sm" data-sa="moveto">${I.move} Chuyển…</button>` : ''}${o.imp ? `<button type="button" class="st-btn ghost sm" data-sa="import" data-tour-at="st-import" data-imp="${o.imp}">${I.file} Nhập nhiều câu</button>` : ''}
        <button type="button" class="st-btn ghost sm danger" data-sa="del" data-one="${esc(o.one || 'mục')}">${I.trash} Xóa</button></div>`
      : o.imp ? `<div class="st-sacts" data-sp="${PA(p)}" data-go="${esc(o.go)}"><button type="button" class="st-btn ghost sm" data-sa="import" data-tour-at="st-import" data-imp="${o.imp}">${I.file} Nhập nhiều câu</button></div>` : '';
    return `<div class="st-stripw" data-tour-at="st-strip"><div class="st-strip" data-dnd="${PA(p)}" data-go="${esc(o.go)}" role="list" aria-label="${esc(o.label || 'Danh sách')}">${items.map((it, i) => `<a role="listitem" class="st-tile${i === cur ? ' on' : ''}${it.err ? ' err' : ''}" data-di="${i}" draggable="true" href="${it.href}" title="${esc((it.title || it.sub || '') + (it.err ? ' · còn ' + it.err + ' lỗi' : '') + ' · kéo để đổi thứ tự')}"${i === cur ? ' aria-current="true"' : ''}><b>${it.n != null ? esc(it.n) : i + 1}</b><small>${esc(it.sub || '')}</small></a>`).join('')}${add}</div>${acts}</div>`;
  }

  /* =========================================================
     KHÓA HỌC
     ========================================================= */
  /* Nút đọc thử bằng giọng máy (TTS) cho trường lời đọc; "Lấy chữ từ câu" tự điền lời đọc từ câu đã soạn */
  const ttsBar = (ap, from) => `<div class="st-addons wide st-tts"><button type="button" class="st-chip" data-sa="ttsplay" data-sp="${PA(ap)}">${I.eye} Nghe thử giọng máy</button>${from ? `<button type="button" class="st-chip" data-sa="ttsfill" data-sp="${PA(ap)}" data-from="${PA(from)}">${I.copy} Tạo lời đọc từ câu</button>` : ''}<small class="st-hint">App đọc lời này bằng giọng máy. Dán đường dẫn https://….mp3 nếu có file ghi âm thật.</small></div>`;
  const audioF = (p, label, from) => text(p.concat('audio'), label || 'Đoạn nghe (lời đọc)', { wide: true, area: true, drop: true }) + ttsBar(p.concat('audio'), from);
  /* Phương án có thể chọn nhiều đáp án đúng (MULTI_SELECT) */
  function choiceMulti(op, ap) {
    const opts = gv(op) || [], a = gv(ap) || [];
    return `<div class="st-f wide"><label>Phương án <small>· tích mọi đáp án đúng (ít nhất 2)</small></label><div class="st-opts" data-dnd="${PA(op)}">${opts.map((o, i) => `<div class="st-opt${a.includes(i) ? ' ok' : ''}" data-di="${i}"><span class="st-grip" draggable="true" title="Kéo để đổi thứ tự">${I.grip}</span><label class="st-rad" title="Đáp án đúng"><input type="checkbox" data-smulti="${PA(ap)}" value="${i}"${a.includes(i) ? ' checked' : ''}><span>${'ABCDEFGH'[i]}</span></label><input class="st-in" data-sp="${PA(op.concat(i))}" value="${esc(o)}" placeholder="Phương án ${'ABCDEFGH'[i]}"><button type="button" class="st-ib" data-sa="rmopt" data-sp="${PA(op)}" data-ap="${PA(ap)}" data-i="${i}" aria-label="Xóa phương án ${'ABCDEFGH'[i]}">${I.x}</button></div>`).join('')}
      ${opts.length < 6 ? `<button type="button" class="st-btn ghost sm" data-sa="addrow" data-sp="${PA(op)}" data-blank='""'>${I.plus} Thêm phương án</button>` : ''}</div></div>`;
  }
  const exF = (p) => text(p.concat('ex'), 'Giải thích (explanation, hiện sau khi học viên trả lời)', { wide: true, area: true, rows: 2, ph: 'Vì sao đáp án này đúng.' });
  /* Trường riêng của từng Question template theo đặc tả (dùng cho cả câu con trong Bài đọc / nghe) */
  function qtFields(p, pg, k, sub) {
    if (QXS && A.qt.EXT[k]) return QXS.form(p, pg, k, sub);
    const has = (f) => gv(p.concat(f)) !== undefined;
    const ask = text(p.concat('p'), sub ? 'Câu hỏi' : 'Đề bài', { wide: true });
    const media = (sub ? (has('audio') ? audioF(p, 'Đoạn nghe riêng của câu này (link mp3 hoặc lời để máy đọc)') + text(p.concat('script'), 'Lời thoại của câu này (khi đoạn nghe là file)', { wide: true, area: true, rows: 2, opt: true }) : `<div class="st-addons wide">${addon(p, 'audio', 'Đoạn nghe riêng', '')}</div>`) : (has('audio') ? audioF(p, 'Đoạn nghe (link mp3 hoặc lời để máy đọc)', p.concat(k === 'tf' ? 's' : 'p')) : '') + (has('img') ? text(p.concat('img'), 'Ảnh kèm đề (đường dẫn https://…)', { wide: true, drop: true }) : ''))
      + (sub ? '' : `<div class="st-addons wide">${addon(p, 'audio', 'Đoạn nghe', '')}${addon(p, 'img', 'Ảnh', '')}</div>`);
    if (k === 'mc') return ask + (has('s') ? text(p.concat('s'), 'Câu cho sẵn', { wide: true, drop: true }) : '') + media + (sub ? '' : `<div class="st-addons wide">${addon(p, 's', 'Câu cho sẵn', '')}${addon(p, 'pic', 'Hình minh họa', Object.keys(A.art || { home: 1 })[0])}${addon(p, 'passage', 'Bài đọc', { title: '', text: [''] })}</div>`) + choice(p.concat('opts'), p.concat('a')) + exF(p);
    if (k === 'ms') return ask + (has('s') ? text(p.concat('s'), 'Câu cho sẵn', { wide: true, drop: true }) : '') + media + choiceMulti(p.concat('opts'), p.concat('a')) + exF(p);
    if (k === 'tf') return text(p.concat('p'), 'Câu hỏi (thường để “Đúng hay sai?”)', { wide: true }) + (has('ctx') ? text(p.concat('ctx'), 'Ngữ cảnh (đoạn ngắn cho sẵn)', { wide: true, area: true, rows: 2, drop: true }) : '') + text(p.concat('s'), 'Mệnh đề cần xét đúng/sai', { wide: true, area: true, rows: 2 }) + media + (sub ? '' : `<div class="st-addons wide">${addon(p, 'ctx', 'Ngữ cảnh', '')}</div>`)
      + `<div class="st-f wide"><label>Đáp án đúng</label><div class="st-seg">${[[true, 'True (Đúng)'], [false, 'False (Sai)']].map(([v, t]) => `<label><input type="radio" name="tf${p.join('')}" data-sbool="${PA(p.concat('a'))}" value="${v ? 1 : 0}"${pg.a === v ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></div>` + exF(p);
    if (k === 'fill' || k === 'dd') {
      const B = pg.blanks || [], cols = k === 'fill' ? [{ label: 'Đáp án chuẩn' }, { label: 'Cách viết khác vẫn đúng', bar: true, ph: 'Goes | goes' }, { label: 'Từ gây nhiễu (có thì học viên bấm chọn ô chữ)', bar: true, ph: 'go | going | went' }] : [{ label: 'Đáp án đúng' }, { label: 'Lựa chọn sai trong ô thả xuống', bar: true, ph: 'for | in | from' }];
      const prev = A.qt ? `<div class="st-f wide"><label>Học viên sẽ thấy</label><div class="st-bank st-qtprev">${esc(String(pg.s || '').replace(/\{\{[^}]*\}\}/g, k === 'fill' ? ' ____ ' : ' [▾] '))}${k === 'fill' && A.qt.fillChips(pg).length && B.some((b) => (b[2] || []).length) ? ' · Ô chữ: ' + esc(A.qt.fillChips(pg).join(', ')) : ''}</div></div>` : '';
      return ask + text(p.concat('s'), 'Câu có chỗ trống, đánh dấu bằng {{1}}, {{2}}…', { wide: true, area: true, rows: 2, hint: 'Ví dụ: She {{1}} to school every day. Mỗi {{số}} là một chỗ trống; bảng đáp án bên dưới tự thêm dòng theo số chỗ trống.' })
        + (B.length ? `<div class="st-f wide st-nogrid-add">${grid(p.concat('blanks'), 'Đáp án từng chỗ trống (dòng 1 = {{1}})', cols, { add: 'Thêm chỗ trống' })}</div>` : '<p class="st-hint wide">Thêm {{1}} vào câu để tạo chỗ trống.</p>') + prev + media + exF(p);
    }
    if (k === 'open') return ask + (has('s') ? text(p.concat('s'), 'Câu cho sẵn', { wide: true, drop: true }) : '') + media + (sub ? '' : `<div class="st-addons wide">${addon(p, 's', 'Câu cho sẵn', '')}</div>`) + text(p.concat('a'), 'Đáp án chuẩn nhất', { wide: true }) + `<div class="st-f wide"><label>Cách chấm</label><div class="st-seg">${[[false, 'Đúng từng chữ'], [true, 'Đủ ý là đúng']].map(([v, t]) => `<label><input type="radio" name="lo${p.join('')}" data-sbool="${PA(p.concat('loose'))}" value="${v ? 1 : 0}"${!!pg.loose === v ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></div>` + list(p.concat('acc'), 'Đáp án phụ chấp nhận được (accepted_answers)', { help: '· mỗi dòng một cách viết khác vẫn tính đúng. Không phân biệt hoa thường, dấu câu cuối.', add: 'Thêm cách viết' }) + exF(p);
    if (k === 'hot') {
      const T = A.qt.tokens(pg.s);
      return ask + text(p.concat('s'), 'Đoạn chữ, đặt từ/cụm từ đúng trong [[ ]]', { wide: true, area: true, rows: 3, hint: 'Ví dụ: They [[was]] very happy yesterday. Học viên chạm đúng các từ trong [[ ]] mới được tính đúng.' })
        + `<div class="st-f wide"><label>Học viên sẽ thấy <small>· ô xanh là đáp án</small></label><div class="st-bank">${T.map((x) => `<span class="${x.ans ? 'st-tokok' : ''}">${esc(x.t)}</span>`).join('') || '<i class="st-mute">Chưa có</i>'}</div></div>` + media + exF(p);
    }
    return '';
  }
  function pageForm(p) {
    const has = (f) => gv(p.concat(f)) !== undefined;
    const pg = gv(p), k = kindOf(pg), out = [];
    const opt = (x) => `<option value="${x[0]}"${x[0] === k ? ' selected' : ''}>${esc(x[1])}</option>`;
    const kindSel = `<div class="st-kind"><label for="st-kind">Dạng câu</label><select id="st-kind" class="st-in" data-kind="${PA(p)}">${KGROUPS.map(([ph, h]) => `<optgroup label="${esc(h)}">${KINDS.filter((x) => x[3] === ph).map(opt).join('')}</optgroup>`).join('')}${KN[k] && !KINDS.some((x) => x[0] === k) ? opt([k, KN[k]]) : ''}</select><small class="st-hint">${esc((KINDS.find((x) => x[0] === k) || [])[2] || '')}</small></div>`;
    out.push(card('', kindSel + text(p.concat('instr'), 'Hướng dẫn cho học viên', { wide: true, ph: 'Ví dụ: Chọn đáp án đúng.' }), { cls: 'st-kcard' }));
    const ex = exF(p);
    if (k === 'mc') {
      const extra = gv(p.concat('passage')) !== undefined ? `<div class="st-sub wide"><div class="st-subh"><b>Bài đọc</b><button type="button" class="st-btn ghost sm" data-sa="unset" data-sp="${PA(p.concat('passage'))}">${I.x} Bỏ bài đọc</button></div>${text(p.concat('passage', 'title'), 'Tiêu đề bài đọc', { wide: true })}${list(p.concat('passage', 'text'), 'Các đoạn', { area: true, add: 'Thêm đoạn' })}</div>` + paraSel(p.concat('para'), pg.passage.text, pg.p, pg.ex) : '';
      const pic = gv(p.concat('pic')) !== undefined ? `<div class="st-f"><label>Hình minh họa</label><div class="st-pics">${Object.keys(A.art || {}).map((key) => `<button type="button" class="st-pic${gv(p.concat('pic')) === key ? ' on' : ''}" data-sa="setv" data-sp="${PA(p.concat('pic'))}" data-val='${esc(J(key))}' title="${esc(key)}">${A.art[key]()}</button>`).join('')}</div><button type="button" class="st-drop" data-sa="unset" data-sp="${PA(p.concat('pic'))}" title="Bỏ hình">${I.x}</button></div>` : '';
      out.push(card('Câu hỏi', pic + extra + qtFields(p, pg, k)));
    }
    else if (['ms', 'tf', 'fill', 'dd', 'open', 'hot'].includes(k)) out.push(card('Câu hỏi', qtFields(p, pg, k)));
    if (k === 'tvideo' && TV) out.push(TV.form(p, pg));
    if (QXS && A.qt.EXT[k]) out.push(card(esc(KN[k]), QXS.form(p, pg, k)));
    if (k === 'cat') out.push(card('Phân loại', text(p.concat('p'), 'Đề bài', { wide: true }) + grid(p.concat('groups'), 'Các nhóm (bucket) và thẻ thuộc từng nhóm', [{ label: 'Tên nhóm', w: '200px' }, { label: 'Thẻ từ thuộc nhóm (cách nhau bằng |)', bar: true, ph: 'cat | table | book' }], { add: 'Thêm nhóm' }) + `<p class="st-hint wide">Học viên thấy mọi thẻ xáo trộn, bấm thẻ rồi bấm nhóm để xếp. Đúng khi mọi thẻ nằm đúng nhóm.</p>` + ex));
    if (k === 'ar') out.push(card('Đọc to', text(p.concat('p'), 'Đề bài', { wide: true }) + text(p.concat('s'), 'Câu mẫu hiển thị', { wide: true, area: true, rows: 2 }) + (has('checks') ? list(p.concat('checks'), 'Tự nghe lại và chấm (hiện dưới câu mẫu)', { add: 'Thêm tiêu chí' }) : '') + (has('note') ? text(p.concat('note'), 'Lưu ý kèm bài đọc', { wide: true, area: true, rows: 2 }) : '') + (gv(p.concat('audio')) !== undefined ? audioF(p, 'Audio đọc mẫu (để trống = giọng máy đọc câu mẫu)', p.concat('s')) : ttsBar(p.concat('s')) + `<div class="st-addons wide">${addon(p, 'audio', 'Audio đọc mẫu riêng', '')}</div>`)
      + (gv(p.concat('ref')) !== undefined ? text(p.concat('ref'), 'Văn bản chuẩn để chấm (nếu khác câu mẫu)', { wide: true, drop: true }) : `<div class="st-addons wide">${addon(p, 'ref', 'Văn bản chuẩn để chấm riêng', '')}</div>`)
      + `<p class="st-hint wide">App nhận giọng nói (Chrome, Edge) và tính tỉ lệ từ khớp với câu chuẩn; từ ${Math.round((A.qt ? A.qt.AR_PASS : 0.7) * 100)}% trở lên là đạt. Trình duyệt không nhận được giọng nói thì học viên tự xác nhận đã đọc, không trừ tim.</p>` + ex));
    if (k === 'order') {
      const ch = orderChunks(pg).join(' / ');
      out.push(card('Câu cần sắp xếp', text(p.concat('p'), 'Đề bài', { wide: true })
        + `<div class="st-f wide"><label for="st-ord">Câu đúng, tách các ô chữ bằng dấu /</label><input id="st-ord" class="st-in" data-ord="${PA(p)}" value="${esc(ch)}" placeholder="Where / does / your sister / work"><small class="st-hint">Ô chữ sẽ tự xáo khi hiện cho học viên. Không có dấu / thì mỗi từ là một ô.</small></div>`
        + list(p.concat('dist'), 'Ô chữ gây nhiễu', { help: '· thêm vào cùng các ô chữ, học viên không được dùng', add: 'Thêm ô gây nhiễu' })
        + `<div class="st-f wide"><label>Ô chữ học viên sẽ thấy</label><div class="st-bank">${(pg.bank || []).map((b) => `<span class="${(pg.dist || []).includes(b) ? 'st-tokno' : ''}">${esc(b)}</span>`).join('') || '<i class="st-mute">Chưa có</i>'}</div></div>` + ex));
    }
    if (k === 'passage') {
      const Q = pg.qs || [];
      out.push(card('Đoạn văn / đoạn nghe', text(p.concat('p'), 'Đề bài', { wide: true }) + text(p.concat('title'), 'Tiêu đề', { wide: true, opt: true })
        + (has('text') ? `<div class="st-f wide"><label>Kiểu nội dung</label><div class="st-seg">${[[false, 'Bài đọc (đánh số đoạn)'], [true, 'Bài giảng (bảng, gạch đầu dòng)']].map(([v, t]) => `<label><input type="radio" name="pl${p.join('')}" data-sbool="${PA(p.concat('plain'))}" value="${v ? 1 : 0}"${!!pg.plain === v ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></div>` + list(p.concat('text'), pg.plain ? 'Nội dung bài giảng (mỗi ô một đoạn: “## ” tiêu đề nhỏ, “- ” gạch đầu dòng, “| cột 1 | cột 2 |” bảng, **chữ** in đậm, {-chữ-} chữ đỏ cho chỗ sai, {+chữ+} chữ xanh cho chỗ đúng)' : 'Đoạn văn (mỗi ô một đoạn, học viên bấm câu hỏi thì đoạn liên quan sáng lên)', { area: true, add: 'Thêm đoạn' }) : '')
        + (has('img') ? text(p.concat('img'), 'Ảnh (đường dẫn https://…)', { wide: true, drop: true }) : '')
        + (has('audio') ? audioF(p, 'Đoạn nghe (lời đọc, hoặc đường dẫn file https://…)') + text(p.concat('script'), 'Lời thoại để hiện cho học viên (khi đoạn nghe là file)', { wide: true, area: true, rows: 3, opt: true }) : '')
        + `<div class="st-addons wide">${addon(p, 'text', 'Đoạn văn', [''])}${addon(p, 'audio', 'Đoạn nghe', '')}${addon(p, 'img', 'Ảnh', '')}</div>`));
      out.push(`<section class="st-card"><div class="st-ch"><h3>Câu hỏi con <small class="st-mute">· ${Q.length} câu${(pg.text || []).length || pg.audio ? ', cùng dùng đoạn gốc ở trên' : ''}${/_SESSIONS$/.test(p[0]) ? '. Học viên làm từng câu, mỗi màn một câu' : ''}</small></h3></div><div class="st-fields">${Q.map((c, ci) => {
        const cp = p.concat('qs', ci), e = pageErr(c);
        return `<div class="st-sub wide st-child"><div class="st-subh"><b>Câu nhỏ ${ci + 1}</b><span class="st-row-add"><select class="st-in st-sm" data-subkind="${PA(cp)}" aria-label="Dạng câu của câu ${ci + 1}">${SUBK.map((x) => `<option value="${x}"${x === c.kind ? ' selected' : ''}>${esc(KN[x])}</option>`).join('')}</select><button type="button" class="st-ib" data-sa="mvsub" data-sp="${PA(p.concat('qs'))}" data-i="${ci}" data-d="-1" ${ci ? '' : 'disabled'} aria-label="Đưa lên">${I.up}</button><button type="button" class="st-ib" data-sa="mvsub" data-sp="${PA(p.concat('qs'))}" data-i="${ci}" data-d="1" ${ci < Q.length - 1 ? '' : 'disabled'} aria-label="Đưa xuống">${I.down}</button><button type="button" class="st-ib" data-sa="rm" data-sp="${PA(p.concat('qs'))}" data-i="${ci}" aria-label="Xóa câu ${ci + 1}">${I.x}</button></span></div>${e.length ? `<span class="st-errs wide">${I.warn} ${esc(e.join(' · '))}</span>` : ''}
          ${qtFields(cp, c, c.kind, true)}${Array.isArray(pg.text) && pg.text.length > 1 ? paraSel(cp.concat('para'), pg.text, c.p, c.ex) + text(cp.concat('ev'), 'Câu chứa đáp án (chép đúng trong bài, tô sáng sau khi kiểm tra)', { wide: true, area: true, rows: 2 }) : ''}</div>`;
      }).join('')}<div class="st-addons wide">${SUBK.map((x) => `<button type="button" class="st-chip" data-sa="addsub" data-sp="${PA(p.concat('qs'))}" data-k="${x}">${I.plus} ${esc(KN[x])}</button>`).join('')}</div></div></section>`);
      out.push(card('', text(p.concat('ex'), 'Giải thích chung cho cả bài (không bắt buộc)', { wide: true, area: true, rows: 2 })));
    }
    if (k === 'cards') out.push(card('Thẻ từ', grid(p.concat('items'), 'Mỗi dòng một thẻ', [{ label: 'Từ / cụm từ', w: '1fr' }, { label: 'Nghĩa', w: '1fr' }, { label: 'Câu ví dụ', w: '1.6fr', area: true }, { label: 'Ảnh (https://…, không bắt buộc)', w: '1fr' }, { label: 'Phiên âm (không bắt buộc)', w: '.8fr' }], { add: 'Thêm thẻ' }) + (has('note') ? text(p.concat('note'), 'Lưu ý trên bộ thẻ', { wide: true, area: true, rows: 2 }) : `<div class="st-addons wide">${addon(p, 'note', 'Lưu ý trên bộ thẻ', '')}</div>`)));
    if (k === 'match') out.push(card('Câu hỏi', text(p.concat('p'), 'Đề bài', { wide: true }) + grid(p.concat('pairs'), 'Các cặp (vế phải sẽ tự xáo khi hiện cho học viên)', [{ label: 'Vế trái' }, { label: 'Vế phải' }], { add: 'Thêm cặp' }) + ex));
    if (k === 'dialogue') out.push(card('Lời thoại', grid(p.concat('lines'), 'Các lượt nói', [{ label: 'Người nói', w: '140px' }, { label: 'Lời', area: true }], { add: 'Thêm lượt' })) + card('Câu hỏi sau lời thoại', text(p.concat('p'), 'Câu hỏi', { wide: true }) + choice(p.concat('opts'), p.concat('a')) + ex));
    if (k === 'theory') {
      const head = pg.head || [];
      out.push(card('Bảng lý thuyết', text(p.concat('title'), 'Tiêu đề bảng', { wide: true })
        + `<div class="st-f wide"><label>Bảng <small>· ${head.length} cột, ${(pg.rows || []).length} dòng</small></label><div class="st-tbl" style="--cols:${head.map(() => '1fr').join(' ')}">
          <div class="st-tr st-th"><span></span>${head.map((h, j) => `<span class="st-thc"><input class="st-in" data-sp="${PA(p.concat('head', j))}" value="${esc(h)}" placeholder="Tên cột"><button type="button" class="st-ib" data-sa="delcol" data-sp="${PA(p)}" data-i="${j}" ${head.length > 1 ? '' : 'disabled'} aria-label="Xóa cột ${j + 1}">${I.x}</button></span>`).join('')}<button type="button" class="st-ib" data-sa="addcol" data-sp="${PA(p)}" title="Thêm cột" aria-label="Thêm cột">${I.plus}</button></div>
          <div data-dnd="${PA(p.concat('rows'))}">${(pg.rows || []).map((r, i) => `<div class="st-tr" data-di="${i}"><span class="st-grip" draggable="true">${I.grip}</span>${head.map((h, j) => `<input class="st-in" data-sp="${PA(p.concat('rows', i, j))}" value="${esc(r[j] == null ? '' : r[j])}">`).join('')}<button type="button" class="st-ib" data-sa="rm" data-sp="${PA(p.concat('rows'))}" data-i="${i}" aria-label="Xóa dòng">${I.x}</button></div>`).join('')}</div>
          <button type="button" class="st-btn ghost sm" data-sa="addrow" data-sp="${PA(p.concat('rows'))}" data-blank='${esc(J(head.map(() => '')))}'>${I.plus} Thêm dòng</button></div></div>`
        + text(p.concat('note'), 'Ghi chú dưới bảng', { wide: true, area: true, rows: 2, opt: true })));
      out.push(card('Câu kiểm tra nhanh', text(p.concat('p'), 'Câu hỏi', { wide: true }) + choice(p.concat('opts'), p.concat('a')) + ex));
    }
    if (k === 'speak') out.push(card('Luyện nói', text(p.concat('q'), 'Câu hỏi của giám khảo', { wide: true, area: true, rows: 2 }) + num(p.concat('lim'), 'Thời gian nói', { suf: 'giây' }) + (has('audio') ? text(p.concat('audio'), 'File nghe câu hỏi (https://…)', { wide: true, drop: true }) : '') + (has('img') ? text(p.concat('img'), 'Ảnh kèm đề (https://…)', { wide: true, drop: true }) : '') + (has('hints') ? list(p.concat('hints'), 'Gợi ý triển khai', { add: 'Thêm ý' }) : '') + `<div class="st-addons wide">${addon(p, 'audio', 'File nghe câu hỏi', '')}${addon(p, 'img', 'Ảnh', '')}${addon(p, 'hints', 'Gợi ý triển khai', [''])}</div>` + list(p.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' }) + text(p.concat('sample'), 'Câu trả lời mẫu', { wide: true, area: true, rows: 4 }) + (has('note') ? text(p.concat('note'), 'Lưu ý kèm bài mẫu', { wide: true, area: true, rows: 2 }) : `<div class="st-addons wide">${addon(p, 'note', 'Lưu ý kèm bài mẫu', '')}</div>`)));
    if (k === 'write') out.push(card('Luyện viết', text(p.concat('prompt'), 'Đề bài', { wide: true, area: true, rows: 4 }) + num(p.concat('min'), 'Số từ yêu cầu', { suf: 'từ' }) + num(p.concat('lim'), 'Thời gian', { suf: 'giây', hint: '1200 giây = 20 phút' }) + list(p.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' }) + text(p.concat('sample'), 'Bài mẫu', { wide: true, area: true, rows: 6 }) + (has('note') ? text(p.concat('note'), 'Lưu ý kèm bài mẫu', { wide: true, area: true, rows: 2 }) : `<div class="st-addons wide">${addon(p, 'note', 'Lưu ý kèm bài mẫu', '')}</div>`)));
    return out.join('');
  }
  /* ---------------- Chương trình theo tốc độ (anh chốt 23/12/2026): mỗi tốc độ một khóa riêng, khóa Nhanh / Cấp tốc có altOf + speed; draft = học viên chưa thấy. Phía học viên: src/js/toc-do.js ---------------- */
  const SPS = ['mid', 'fast', 'rush'], spName = (sp) => (((W.GOAL || {}).paceOptions || []).find((x) => x[0] === sp) || [sp, sp])[1];
  const spOf = (c) => (!c.altOf ? 'mid' : ['fast', 'rush'].includes(c.speed) ? c.speed : ((W.GOAL || {}).classes || []).some((x) => x && x.cid === c.id) ? 'rush' : 'fast');
  const curN = (c) => (W.SYLLABUS[c.id] || []).filter((x) => x && x[1]).length;
  const curState = (c) => { const n = curN(c), mo = c.altOf && (W.SYLLABUS[c.id] || []).some((x) => x && (!x[1] || /^(?:Buổi|Bài) mới$/.test(x[1]))); return !n ? ['', 'Chưa nhập bài nào'] : mo ? ['', `${n} bài, còn bài chưa đặt tên nên học viên chưa thấy`] : c.draft ? ['', `${n} bài, đang soạn, học viên chưa thấy`] : c.altOf && !((W.GOAL || {}).classes || []).some((x) => x && x.cid === c.id) && !sessionsOf(c.id).some(Boolean) ? ['', `${n} bài học, chưa có bài học nên học viên chưa chọn được`] : ['ok', `${n} bài, học viên đang thấy`]; };
  function curTable() {
    const bases = Object.keys(W.PATHS || {}).flatMap((ex) => (W.PATHS[ex] || []).map((id) => W.COURSES.find((c) => c && c.id === id)).filter((c) => c && !c.altOf));
    return card('Chương trình theo tốc độ', `<p class="st-hint wide">Mỗi tốc độ có số bài và nội dung từng bài học riêng. Học viên chọn được một tốc độ khi đã nhập đủ bài học, đã có bài học trong app (lớp có giáo viên thì không cần) và đã bấm Cho học viên chọn.</p><div class="st-cur wide"><div class="st-curh"><span>Chặng</span>${SPS.map((s) => `<span>${esc(spName(s))}</span>`).join('')}</div>${bases.map((b) => `<div class="st-curr"><b>${esc(courseName(b))}</b>${SPS.map((s) => { const c = s === 'mid' ? b : W.COURSES.find((x) => x && x.altOf === b.id && spOf(x) === s), st = c && curState(c);
      return c ? `<a class="st-curc ${st[0]}" href="${H.k(c.id)}"><small class="st-curs">${esc(spName(s))}</small><i class="st-curd"></i><span>${esc(st[1])}</span></a>` : `<button type="button" class="st-curc new" data-sa="curnew" data-cid="${esc(b.id)}" data-sp1="${s}"><small class="st-curs">${esc(spName(s))}</small>${I.plus}<span>Tạo chương trình</span></button>`; }).join('')}</div>`).join('')}</div>`, { at: 'st-toc-do' });
  }
  function curCard(c, ci) {
    const st = curState(c), b = W.COURSES.find((x) => x && x.id === c.altOf), CL = (W.GOAL || {}).classes || [], k = CL.findIndex((x) => x && x.cid === c.id);
    return card('Tốc độ học', `<p class="st-hint wide">Khóa này là một tốc độ khác của ${esc(b ? courseName(b) : c.altOf)}. ${esc(st[1])}.</p>`
      + sel(['COURSES', ci, 'speed'], 'Tốc độ', [['', 'Tự nhận']].concat(SPS.slice(1).map((s) => [s, spName(s)])), { sm: true })
      + `<div class="st-f"><label>Cách học</label><div class="st-cacts st-curw"><button type="button" class="st-btn sm${k < 0 ? ' pri' : ''}" aria-pressed="${k < 0}" data-sa="curcls" data-cid="${esc(c.id)}" data-on="">Tự học trên app</button><button type="button" class="st-btn sm${k < 0 ? '' : ' pri'}" aria-pressed="${k >= 0}" data-sa="curcls" data-cid="${esc(c.id)}" data-on="1">Lớp có giáo viên</button></div></div>`
      + (k < 0 ? '' : num(['GOAL', 'classes', k, 'selfMin'], 'Tự học thêm mỗi ngày', { suf: 'phút' }) + num(['GOAL', 'classes', k, 'fee'], 'Học phí lớp', { suf: 'đồng', step: 1000 }))
      + text(['COURSES', ci, 'why'], 'Hợp với nhu cầu nào', { wide: true, ph: ((W.GOAL || {}).paceWhy || {})[spOf(c)] || '', hint: 'Để trống thì dùng câu chung của tốc độ. Chỉ điền khi chương trình khóa này khác câu chung.' })
      + text(['GOAL', 'paceNeed', c.id], 'Đầu vào cần có', { wide: true, ph: 'Ví dụ: Core từ 35/50, không kỹ năng nào dưới A2', hint: 'App hỏi học viên đã đủ mức này chưa trước khi nhận tốc độ. Để trống thì không hỏi.' }),
      { acts: `<div class="st-cacts"><button type="button" class="st-btn sm" data-sa="curshow" data-cid="${esc(c.id)}">${c.draft ? 'Cho học viên chọn' : 'Ẩn khỏi học viên'}</button></div>` });
  }
  /* Bảng dán từ Excel, Google Sheet. Có dòng tiêu đề thì tìm cột theo tên (Buổi, Chủ đề, Mục tiêu, Loại; cột khác bỏ qua), không có thì theo thứ tự đó.
     Trả { L: các buổi, warn: các dòng cần sửa } ; còn warn thì chưa cho thay danh sách */
  function curParse(t) {
    const T = String(t || '').replace(/\r\n?/g, '\n'), tab = T.includes('\t'), raw = []; let row = [''], q = false;
    for (let i = 0; i < T.length; i++) { const ch = T[i];
      if (q) { if (ch === '"') { if (T[i + 1] === '"') { row[row.length - 1] += '"'; i++; } else q = false; } else row[row.length - 1] += ch; }
      else if (ch === '"' && tab && row[row.length - 1] === '') q = true;
      else if (ch === (tab ? '\t' : '|')) row.push('');
      else if (ch === '\n') { raw.push(row); row = ['']; } else row[row.length - 1] += ch; }
    raw.push(row);
    const R = raw.map((r) => r.map((x) => x.replace(/\s*\n\s*/g, ' ').trim())).filter((r) => r.some(Boolean)), warn = [], L = [];
    const isNo = (x) => { const m = String(x || '').match(/^(?:buổi|bài)?\s*0*(\d+)\s*[.:)]?$/i); return m ? +m[1] : 0; };
    const HD = [['no', /^(stt|tt|số|số buổi|buổi|buổi số|buổi học|số bài|bài|bài số|bài học|bài học số|#|no\.?)$/i], ['ti', /^(chủ đề|tên buổi|nội dung|bài học|chủ điểm|tên bài)/i], ['go', /^(mục tiêu|đầu ra|kết quả)/i], ['ki', /^(loại|kiểu|hình thức)/i]];
    let col = null; const h = R.findIndex((r) => HD.slice(1).filter(([, re]) => r.some((x) => re.test(x))).length >= 1 && !r.some(isNo));
    if (h >= 0 && h < 4) { col = {}; HD.forEach(([k, re]) => { const i = R[h].findIndex((x, j) => re.test(x) && !Object.values(col).includes(j)); if (i >= 0) col[k] = i; }); if (col.ti == null) col = null; R.splice(0, h + 1); }
    if (!col) { const n0 = R.length && R.filter((r) => isNo(r[0])).length >= R.length / 2; col = n0 ? { no: 0, ti: 1, go: 2, ki: 3 } : { ti: 0, go: 1, ki: 2 }; if (!n0 && R.length && R.every((r) => !r[0])) col = { ti: 1, go: 2, ki: 3 }; }
    const kind = (k, ti) => { const x = String(k || '').toLowerCase(); if (!x) return /^(mini[- ]?test|full mock|mock|kiểm tra|thi thử|luyện đề)/i.test(ti) ? 'test' : /^(ôn|chữa)\s/i.test(ti) ? 'review' : 'learn'; return /kiểm|test|mock|thi|luyện đề/.test(x) ? 'test' : /ôn|chữa/.test(x) ? 'review' : /học|bài mới|mới|lý thuyết|learn/.test(x) ? 'learn' : ''; };
    R.forEach((r) => { const ti = r[col.ti] || '', no = col.no == null ? 0 : isNo(r[col.no]); if (r.some((x) => /^(tổng|tổng cộng|cộng)\b/i.test(x)) && !no) return; /* dòng tổng */
      if (r.filter(Boolean).length === 1 && !no && (col.no != null || /^(giai đoạn|phần|tuần|chặng)/i.test(ti))) return; /* dòng gộp tên giai đoạn */
      if (!ti) { if (no) warn.push(`Bài ${no} chưa có chủ đề`); return; }
      if (isNo(ti)) { warn.push(`Dòng "${r.filter(Boolean).join(', ').slice(0, 60)}": chủ đề chỉ có số, có thể thừa một cột phía trước`); return; }
      let k = kind(r[col.ki], ti); if (!k) { warn.push(`"${ti.slice(0, 40)}": chưa hiểu loại bài học "${r[col.ki]}", bạn ghi Học, Ôn hoặc Kiểm tra`); k = 'learn'; }
      L.push([no, ti, r[col.go] || '', k]); });
    if (L.some((x) => x[0]) && L.some((x, i) => !x[0] || L.findIndex((y) => y[0] === x[0]) !== i)) warn.push('Có bài học thiếu số hoặc trùng số');
    else if (L.some((x) => !x[0])) L.forEach((x, i) => { x[0] = i + 1; });
    return { L, warn };
  }
  function curPaste(cid) {
    const c = W.COURSES.find((x) => x.id === cid), KT = { learn: 'học mới', review: 'ôn', test: 'kiểm tra' }; let L = [], warn = [];
    A.dialog({ title: 'Dán chương trình từ bảng', cls: 'dlg-hub st-curdlg', ok: 'Thay danh sách bài học', cancel: 'Hủy', html: `<p class="muted">Chép cả dòng tiêu đề trong Excel hoặc Google Sheet. App cần các cột Bài, Chủ đề, Mục tiêu, Loại (Học, Ôn, Kiểm tra), cột khác app bỏ qua. Danh sách bài học hiện có sẽ được thay bằng bảng này.</p><textarea id="st-curx" class="st-in st-ta" rows="9" aria-label="Bảng chương trình"></textarea><div id="st-curn" class="st-curn" aria-live="polite">Chưa có bài nào</div>` }).then((y) => {
      if (!y) return; if (warn.length) { A.toast('Bảng còn dòng cần sửa nên app giữ danh sách cũ'); return; } if (!L.length) { A.toast('Chưa nhận được bài nào nên app giữ danh sách cũ'); return; }
      snap(); W.SYLLABUS[cid] = L; c.sessions = L.length; changed(true); A.toast('Đã nhập ' + L.length + ' bài học', 'ok');
    });
    const ta = document.getElementById('st-curx'), n = document.getElementById('st-curn');
    ta.addEventListener('input', () => { ({ L, warn } = curParse(ta.value)); const okb = document.querySelector('.st-curdlg [data-dlg="1"]'); if (okb) okb.disabled = !!warn.length; const old = new Set((CSO()[cid] || []).map((s) => String(s && s.no))), mat = [...old].filter((no) => !L.some((x) => String(x[0]) === no)).length;
      n.innerHTML = (warn.length ? `<div class="st-curw2"><b>Bạn sửa ${warn.length} chỗ này rồi dán lại nhé</b><ul>${warn.slice(0, 6).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '') + (L.length ? `<b>Nhận được ${L.length} bài: ${['learn', 'review', 'test'].map((k) => L.filter((x) => x[3] === k).length + ' ' + KT[k]).join(', ')}</b>${old.size ? `<p>Khóa đã có bài học theo số bài học. Nội dung các bài cùng số vẫn giữ${mat ? `, ${mat} bài không còn bài học tương ứng sẽ không hiện trong danh sách` : ''}.</p>` : ''}<ol>${L.map((x) => `<li value="${x[0]}">${esc(x[1])}${x[3] !== 'learn' ? ` <small>(${KT[x[3]]})</small>` : ''}</li>`).join('')}</ol>` : 'Chưa có bài nào'); });
    setTimeout(() => ta.focus(), 30);
  }
  const pageSub = (pg) => (pg && pg.type ? pg.type : KN[kindOf(pg)] || '?');
  function courseMain() {
    const r = R, mc = MAIN();
    if (!r.cid) {
      return head('Khóa học', 'Chọn một khóa ở cây bên trái. Mỗi khóa gồm các bài, mỗi bài có các phần, mỗi phần là một dải câu, mỗi câu theo một dạng câu.')
        + `<div class="st-cards">${W.COURSES.map((c) => `<a class="st-ccard" href="${H.k(c.id)}"><span class="st-pill">${esc(c.exam)}</span><b>${esc(courseName(c))}</b><small>${(W.SYLLABUS[c.id] || []).length} bài trong lộ trình · ${sessionsOf(c.id).filter(Boolean).length} bài có nội dung</small></a>`).join('')}</div>` + curTable();
    }
    const ci = W.COURSES.findIndex((c) => c.id === r.cid), c = W.COURSES[ci];
    if (!c) return head('Không tìm thấy khóa', '') + `<a class="st-btn" href="${H.k()}">Về danh sách khóa</a>`;
    const rows = syl(r.cid), ss = sessionsOf(r.cid);
    if (r.si == null) {
      return head(courseName(c), 'Bấm một bài để soạn các phần và câu hỏi. Bài học có nội dung được học viên học từng trang; bài học chưa có nội dung hiện “Đang cập nhật”.', `<span class="st-pill">${esc(c.exam)}</span>`)
        + card('Thông tin khóa', text(['COURSES', ci, 'targetName'], 'Tên mục tiêu', { wide: true }) + text(['COURSES', ci, 'band'], 'Thang điểm / mô tả ngắn', { wide: true }) + (c.altOf ? '' : num(['COURSES', ci, 'sessions'], 'Số bài (hiện trên thẻ khóa)', { suf: 'bài học' })) + num(['COURSES', ci, 'hours'], 'Tổng số giờ thiết kế', { suf: 'giờ', hint: 'Số giờ học viên cần để học hết khóa này, chưa gồm đề thi thử. Form tư vấn chia số này cho số ngày để ra số giờ cần mỗi ngày. Để trống thì lấy số bài nhân số giờ mỗi bài.' }) + num(['COURSES', ci, 'perDay'], 'Nhịp chương trình khuyên', { suf: 'giờ mỗi ngày', step: 0.25, hint: 'Hiện trong form tư vấn. Để trống thì không nói số.' }) + text(['COURSES', ci, 'short'], 'Giới thiệu ngắn', { wide: true, area: true, rows: 2 }) + `<p class="st-hint wide">Ảnh bìa, kỳ thi và các trường khác của khóa: <a href="#/khoa-hoc/${ci}">Thông tin khóa</a>. Trang giới thiệu (dành cho ai, trọng tâm, mốc kiểm tra): <a href="#/gioi-thieu-khoa/~${encodeURIComponent(c.id)}">Giới thiệu khóa</a>.</p>`, { acts: `<div class="st-cacts"><button type="button" class="st-btn ghost sm danger" data-sa="delcourse" data-cid="${esc(r.cid)}">${I.trash} Xóa khóa</button></div>` })
        + (c.altOf ? curCard(c, ci) : '')
        + card('Các bài trong lộ trình', `<div class="st-sess" data-dnd="${PA(['SYLLABUS', r.cid])}">${rows.map((row, i) => { const has = !!ss[i], e = has ? errAt(H.k(r.cid, i)) : 0; return `<a class="st-ses${has ? ' has' : ''}" href="${H.k(r.cid, i)}" data-di="${i}"${has && r.cid === mc ? '' : ' draggable="true"'}><b>${has ? ss[i].no : row[0]}</b><span>${esc((has ? ss[i].title : row[1]) || 'Bài mới')}<small>${has ? ss[i].parts.reduce((t, p) => t + p.pages.length, 0) + ' hoạt động' : 'Chưa có nội dung'}${has && A.nguonBai ? ' ' + A.nguonBai(r.cid, ss[i]) : ''}</small></span>${e ? `<i class="st-e">${e}</i>` : ''}</a>`; }).join('')}
          <button type="button" class="st-ses st-new" data-sa="addses" data-cid="${esc(r.cid)}">${I.plus}<span>Thêm bài học</span></button></div>`, { acts: `<div class="st-cacts">${r.cid === mc ? '' /* khóa chính: bài gắn theo thứ tự dòng, thay cả bảng sẽ lệch bài */ : `<button type="button" class="st-btn ghost sm" data-sa="curpaste" data-cid="${esc(r.cid)}" data-tour-at="st-cur-paste">${I.paste} Dán từ Excel</button>`}${rows.length ? `<button type="button" class="st-btn ghost sm danger" data-sa="clrses" data-cid="${esc(r.cid)}">${I.trash} Xóa toàn bộ bài học</button>` : ''}</div>` });
    }
    const row = rows[r.si], S0 = ss[r.si], sp = S0 ? sesAt(r.cid, r.si).sp : null;
    if (!row && !S0) return head('Không tìm thấy bài này', '') + `<a class="st-btn" href="${H.k(r.cid)}">Về khóa</a>`;
    const rp = ['SYLLABUS', r.cid, r.si];
    const outline = row ? card('Trên trang Lộ trình (đến ngày thi)', text(rp.concat(1), 'Chủ đề bài học', { wide: true }) + text(rp.concat(2), 'Mục tiêu bài học', { wide: true, area: true, rows: 2 }) + sel(rp.concat(3), 'Loại bài học', [['learn', 'Học bài mới'], ['review', 'Ôn tập'], ['test', 'Kiểm tra']], { sm: true })) : '';
    if (!S0) {
      const main = r.cid === mc, next = !main || r.si === ss.length;
      return head('Bài học ' + (row[0] || r.si + 1) + ' · ' + (row[1] || 'Bài mới'), next ? 'Bài này chưa có nội dung bài học. Thêm phần để bắt đầu soạn.' : 'Soạn các bài theo thứ tự: soạn xong Bài ' + ss.length + ' rồi mới tới bài này.')
        + (next ? `<section class="st-card st-cta"><div><h3>Thêm phần cho bài này</h3><p class="st-mute">Mỗi bài gồm các phần, mỗi phần là một dải câu theo các dạng câu (trắc nghiệm, điền từ, nối, nghe, nói, viết…). ${isVid(c) ? 'Khóa này học bằng video tương tác: tạo khung gồm phần Video (dán link YouTube, đặt chỗ dừng, câu hỏi) và phần Bài luyện.' : `Bắt đầu với một phần trống, hoặc tạo sẵn khung 5 phần Vocabulary · Noticing · Grammar · Practice · ${esc(c.exam || 'VSTEP')} như khóa B1.`} Thêm, bớt, đổi tên phần tùy ý.</p></div><div class="st-ctas">${isVid(c) ? `<button type="button" class="st-btn pri" data-sa="mkses" data-m="5" data-cid="${esc(r.cid)}" data-i="${r.si}">${I.plus} Tạo khung Video + Bài luyện</button><button type="button" class="st-btn" data-sa="mkses" data-m="1" data-cid="${esc(r.cid)}" data-i="${r.si}">${I.plus} Chỉ phần Video</button>` : `<button type="button" class="st-btn pri" data-sa="mkses" data-m="1" data-cid="${esc(r.cid)}" data-i="${r.si}">${I.plus} Thêm phần</button><button type="button" class="st-btn" data-sa="mkses" data-m="5" data-cid="${esc(r.cid)}" data-i="${r.si}">${I.plus} Tạo khung 5 phần</button>`}</div></section>` : '')
        + outline + `<div class="st-dz"><button type="button" class="st-btn ghost sm danger" data-sa="delrow" data-cid="${esc(r.cid)}" data-i="${r.si}">${I.trash} Xóa bài học khỏi lộ trình</button></div>`;
    }
    const NP = S0.parts.length;
    const partItems = S0.parts.map((P, pi) => ({ n: pi + 1, sub: P.name || 'Phần', title: (P.title || '') + ' · ' + soCau(P), err: errAt(H.k(r.cid, r.si, pi)), href: H.k(r.cid, r.si, pi) }));
    if (r.pi == null || r.pi >= NP) {
      return head(`Bài ${S0.no} · ${S0.title || 'Chưa đặt tên'}`, 'Bấm một phần để soạn các câu. Kéo để đổi thứ tự phần, nút + để thêm phần.', `<span class="st-pill">${esc(courseName(c))}</span>`)
        + card('Các phần của bài học', strip(sp.concat('parts'), partItems, null, { go: H.k(r.cid, r.si, '{i}'), adds: [['part', 'Phần mới']], one: 'phần', label: 'Các phần' }), { acts: NP ? `<div class="st-cacts"><button type="button" class="st-btn ghost sm danger" data-sa="clrparts" data-p="${PA(sp.concat('parts'))}" data-go="${esc(H.k(r.cid, r.si))}">${I.trash} Xóa toàn bộ phần</button></div>` : '' })
        + card('Thông tin bài', text(sp.concat('title'), 'Tên bài', { wide: true }) + text(sp.concat('sub'), 'Dòng phụ', { wide: true }) + num(sp.concat('mins'), 'Thời lượng', { suf: 'phút' }) + sel(sp.concat('free'), 'Ai được học', [['', 'Người đã mua khóa'], ['1', 'Mọi người (bài học mẫu)']]) + text(sp.concat('id'), 'Mã bài học', { mono: true, hint: 'Dùng để lưu tiến độ học viên, hạn chế đổi.' }))
        + card('Trọng tâm bài học', grid(sp.concat('focus'), 'Hiện ở đầu bài học', [{ label: 'Ký hiệu', w: '110px' }, { label: 'Nội dung', area: true }], { add: 'Thêm trọng tâm' }))
        + card('Tự đánh giá cuối bài học', grid(sp.concat('self'), 'Học viên tự chấm từng tiêu chí', [{ label: 'Tiêu chí', area: true }, { label: 'Gợi ý ôn lại', area: true }], { add: 'Thêm tiêu chí' }))
        + (A.hwAdmin ? A.hwAdmin.edit(sp, { gv, card, text, PA, I }) : '')
        + outline;
    }
    const pp = sp.concat('parts', r.pi), P = gv(pp), gi = Math.min(r.gi || 0, Math.max(0, P.pages.length - 1));
    const pageItems = P.pages.map((pg, i) => ({ n: i + 1, sub: pageSub(pg), title: pg.p || pg.instr || '', err: pageErr(pg).length, href: H.k(r.cid, r.si, r.pi, i) }));
    const partHead = `<section class="st-card st-phead"><div class="st-phrow"><span class="st-pill">BÀI ${S0.no} · PHẦN ${r.pi + 1}</span><input class="st-in st-pname" data-sp="${PA(pp.concat('name'))}" value="${esc(P.name || '')}" aria-label="Tên phần" placeholder="Tên phần (Vocabulary...)"><span class="st-mute">${soCau(P)} ·</span><span class="st-mins"><input type="number" class="st-in" data-sp="${PA(pp.concat('mins'))}" data-ty="n" value="${esc(P.mins || 0)}" aria-label="Thời lượng phần (phút)"> phút</span>
        <button type="button" class="st-btn ghost sm" data-tog="st-pmore">Mẹo &amp; việc khác ${I.chevd}</button></div>
      <input class="st-in st-ptitle" data-sp="${PA(pp.concat('title'))}" value="${esc(P.title || '')}" aria-label="Tiêu đề phần" placeholder="Tiêu đề phần, ví dụ Daily routines">
      <div id="st-pmore" class="st-more" hidden>${list(pp.concat('tips'), 'Mẹo của phần', { area: true, add: 'Thêm mẹo' })}${P.pages.length ? `<div class="st-danger"><button type="button" class="st-btn ghost sm danger" data-sa="clrpages" data-p="${PA(pp.concat('pages'))}" data-go="${esc(H.k(r.cid, r.si, r.pi))}">${I.trash} Xóa toàn bộ hoạt động của phần</button></div>` : ''}</div>
      ${strip(pp.concat('pages'), pageItems, gi, { go: H.k(r.cid, r.si, r.pi, '{i}'), adds: kindAdds(), one: tenMuc(P).toLowerCase(), moveTo: true, imp: 'page', label: tenMuc(P) === 'Câu' ? 'Các câu' : 'Các mục' })}</section>`;
    return `<nav class="st-ptabs" aria-label="Các phần của bài học">${S0.parts.map((x, i) => `<a href="${H.k(r.cid, r.si, i)}" class="${i === r.pi ? 'on' : ''}"${i === r.pi ? ' aria-current="page"' : ''}>${i + 1}. ${esc(x.name || 'Phần')}${errAt(H.k(r.cid, r.si, i)) ? '<i class="st-dot"></i>' : ''}</a>`).join('')}<a href="${H.k(r.cid, r.si)}" class="st-ptab-s">Thông tin bài</a></nav>`
      + partHead + (P.pages.length ? `<div class="st-pageh" data-tour-at="st-form"><h2>${tenMuc(P)} ${gi + 1} <small class="st-mute">· ${esc(KN[P.pages[gi] && P.pages[gi].kind] || '')}${thayCau(P, gi)}</small></h2>${(() => { const e = pageErr(P.pages[gi]); return e.length ? `<span class="st-errs">${I.warn} ${esc(e.join(' · '))}</span>` : `<span class="st-oks">${I.ok} Đủ thông tin</span>`; })()}</div>` + pageForm(pp.concat('pages', gi)) : `<section class="st-card st-cta"><div><h3>Phần này chưa có câu nào</h3><p class="st-mute">Bấm ô + ở dải trên để thêm từ mẫu có sẵn, hoặc nhập nhanh từ file.</p></div></section>`);
  }

  /* =========================================================
     LUYỆN TẬP
     ========================================================= */
  const PTPL = {
    reading: () => ({ skill: 'reading', title: 'Đề đọc mới', mins: 15, level: 'B1', desc: '', passage: { title: '', text: [''], vocab: [] }, qs: [{ p: '', opts: ['', '', '', ''], a: 0, ex: '' }] }),
    listening: () => ({ skill: 'listening', title: 'Đề nghe mới', mins: 10, level: 'B1', desc: '', qs: [{ audio: '', p: '', opts: ['', '', '', ''], a: 0, ex: '' }] }),
    writing: () => ({ skill: 'writing', title: 'Đề viết mới', mins: 20, level: 'B1', min: 120, desc: '', prompt: '', checks: ['Đủ các ý đề yêu cầu'], sample: '' }),
    core: () => ({ skill: 'core', exam: 'APTIS', title: 'Đề Core mới', mins: 15, level: 'B1', desc: '', qs: [{ p: '', opts: ['', '', ''], a: 0, ex: '' }] }),
    speaking: () => ({ skill: 'speaking', title: 'Đề nói mới', mins: 12, level: 'B1', desc: '', stages: [{ part: 'Part 1 – Social interaction', q: '', prep: 0, lim: 45 }] }),
    mixed: () => ({ skill: 'mixed', title: 'Đề tổng hợp mới', mins: 30, level: 'B1', desc: '', blocks: ['listening', 'reading', 'writing', 'speaking'].map(mixBlock) })
  };
  const mixBlock = (k) => { const t = PTPL[k](); ['mins', 'level', 'desc', 'exam'].forEach((x) => delete t[x]); return Object.assign(t, { title: '', note: '' }); };
  /* Phần nội dung của một đề một kỹ năng (T ở đường dẫn tp); đề Tổng hợp dùng lại cho từng phần. go(i) = link tới câu i */
  function testBody(T, tp, r, go) {
    let body = '';
    if (T.qs) {
      const qi = Math.min(r.qi || 0, Math.max(0, T.qs.length - 1)), qp = tp.concat('qs', qi);
      const isT = (q) => q && q.kind && q.kind !== 'mc';
      const items = T.qs.map((q, i) => ({ n: i + 1, sub: isT(q) ? KN[q.kind] : 'Câu', title: q.p, err: (isT(q) ? pageErr(q) : qErr(q)).length + (T.skill === 'listening' && blankS(q.audio) ? 1 : 0), href: go(i) }));
      if (T.skill === 'reading') body += card('Bài đọc', text(tp.concat('passage', 'title'), 'Tiêu đề', { wide: true }) + list(tp.concat('passage', 'text'), 'Các đoạn', { area: true, add: 'Thêm đoạn' }) + grid(tp.concat('passage', 'vocab'), 'Từ vựng trong bài', [{ label: 'Từ' }, { label: 'Nghĩa' }], { add: 'Thêm từ' }));
      body += `<section class="st-card"><div class="st-ch"><h3>Câu hỏi</h3></div>${strip(tp.concat('qs'), items, T.qs.length ? qi : null, { go: go('{i}'), adds: [['pq', 'Câu hỏi']], one: 'câu', imp: T.skill === 'listening' ? 'pql' : 'pq', label: 'Các câu' })}</section>`;
      const Q = T.qs[qi], qk = Q && Q.kind ? Q.kind : 'mc';
      const qsel = `<div class="st-kind"><label>Dạng câu</label><select class="st-in" data-subkind="${PA(qp)}">${SUBK.map((x) => `<option value="${x}"${x === qk ? ' selected' : ''}>${esc(KN[x])}</option>`).join('')}</select><small class="st-hint">Đề thi thật chỉ có Trắc nghiệm. Dạng khác hợp với đề luyện ôn kiến thức.</small></div>`;
      if (T.qs.length) body += `<div class="st-pageh"><h2>Câu ${qi + 1}</h2></div>` + card('', qsel + (T.skill === 'listening' ? text(qp.concat('audio'), 'Lời đọc (đoạn nghe)', { wide: true, area: true }) + ttsBar(qp.concat('audio')) : '') + (isT(Q) ? qtFields(qp, Q, qk, true) : text(qp.concat('p'), 'Câu hỏi', { wide: true }) + choice(qp.concat('opts'), qp.concat('a')) + text(qp.concat('ex'), 'Giải thích', { wide: true, area: true, rows: 2 })) + (T.skill === 'reading' && T.passage ? paraSel(qp.concat('para'), T.passage.text, Q.p, Q.ex) : ''));
    } else if (T.skill === 'writing') {
      body = card('Đề viết', text(tp.concat('prompt'), 'Đề bài', { wide: true, area: true, rows: 5 }) + num(tp.concat('min'), 'Số từ yêu cầu', { suf: 'từ' }) + list(tp.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' }) + text(tp.concat('sample'), 'Bài mẫu', { wide: true, area: true, rows: 8 }));
    } else if (T.stages) {
      const qi = Math.min(r.qi || 0, Math.max(0, T.stages.length - 1)), sp2 = tp.concat('stages', qi);
      body = `<section class="st-card"><div class="st-ch"><h3>Các phần nói</h3></div>${strip(tp.concat('stages'), T.stages.map((s, i) => ({ n: i + 1, sub: (s.part || '').split('–')[0].trim() || 'Phần', title: s.q, err: blankS(s.q) ? 1 : 0, href: go(i) })), T.stages.length ? qi : null, { go: go('{i}'), adds: [['stage', 'Phần nói']], one: 'phần' })}</section>`
        + (T.stages.length ? card('Phần ' + (qi + 1), text(sp2.concat('part'), 'Tên phần', { wide: true }) + text(sp2.concat('q'), 'Câu hỏi / tình huống', { wide: true, area: true, rows: 3 }) + num(sp2.concat('prep'), 'Chuẩn bị', { suf: 'giây' }) + num(sp2.concat('lim'), 'Thời gian nói', { suf: 'giây' })) : '');
    }
    return body;
  }
  /* Đề Tổng hợp: dải các phần, mỗi phần chọn kỹ năng khi thêm, rồi soạn như đề một kỹ năng */
  const mixAdds = () => skillsOf(curGroup('p')).filter(([k]) => k !== 'mixed').map(([k, n]) => ['mix:' + k, 'Phần ' + n]);
  function mixBody(T, tp, r) {
    const L = T.blocks || (T.blocks = []), bi = Math.min(r.bi || 0, Math.max(0, L.length - 1)), B = L[bi], bp = tp.concat('blocks', bi);
    return `<section class="st-card"><div class="st-ch"><h3>Các phần của đề <small>· mỗi phần một dạng bài, học viên làm phần nào trước cũng được</small></h3></div>${strip(tp.concat('blocks'), L.map((b, i) => ({ n: i + 1, sub: SKN[b.skill] || 'Phần', title: b.title, err: errAt(H.l('mixed', r.ti, i)), href: H.l('mixed', r.ti, i) })), L.length ? bi : null, { go: H.l('mixed', r.ti, '{i}'), adds: mixAdds(), one: 'phần', label: 'Các phần' })}</section>`
      + (B ? `<div class="st-pageh"><h2>Phần ${bi + 1} <small class="st-mute">· ${esc(SKN[B.skill] || '')}</small></h2></div>` + card('', text(bp.concat('title'), 'Dạng bài', { wide: true, hint: 'Ví dụ: Thông báo ngắn, Hội thoại, Viết đoạn email.' }) + text(bp.concat('note'), 'Gợi ý cách làm', { wide: true, hint: 'Một câu ngắn, hiện dưới tên phần.' })) + testBody(B, bp, r, (i) => H.l('mixed', r.ti, bi, i)) : '');
  }
  function practiceMain() {
    const r = R;
    const cg = curGroup('p'), inG = (t) => courseOfT(t) === cg;
    if (!r.sk) return head('Luyện tập · ' + cshort(cg), 'Đề luyện của khóa này theo từng kỹ năng, và đề Tổng hợp trộn nhiều dạng bài. Chọn khóa khác ở cây bên trái; mỗi đề đổi được khóa ở mục Thuộc khóa.') + `<div class="st-cards">${skillsOf(cg).map(([k, n]) => `<a class="st-ccard" href="${H.l(k)}" data-pc="${esc(cg)}"><span class="st-pill">${n}</span><b>${W.PRACTICE.filter((t) => t.skill === k && inG(t)).length} đề</b><small>${W.PRACTICE.filter((t) => t.skill === k).length} đề ở mọi khóa</small></a>`).join('')}</div>`;
    const list0 = W.PRACTICE.map((t, i) => [t, i]).filter(([t]) => t.skill === r.sk && inG(t));
    const T = r.ti != null ? W.PRACTICE[r.ti] : null;
    if (!T || T.skill !== r.sk) {
      return head('Luyện tập · ' + cshort(cg) + ' · ' + SKN[r.sk], 'Bấm một đề để soạn. Thêm đề mới bằng nút +, đề mới thuộc khóa đang chọn.')
        + card('Các đề ' + SKN[r.sk], `<div class="st-sess">${list0.map(([t, i]) => { const e = errAt(H.l(r.sk, i)); return `<a class="st-ses has" href="${H.l(r.sk, i)}"><b>${esc(t.level || '')}</b><span>${esc(t.title || t.id)}<small>${t.blocks ? t.blocks.length + ' phần' : t.qs ? t.qs.length + ' câu' : t.stages ? t.stages.length + ' phần' : 'Bài viết'} · ${t.blocks ? 'khoảng ' : ''}${t.mins || 0} phút${A.nguonDe ? ' ' + A.nguonDe(t.id) : ''}</small></span>${e ? `<i class="st-e">${e}</i>` : ''}</a>`; }).join('')}<button type="button" class="st-ses st-new" data-sa="addtest" data-sk="${r.sk}" data-cid="${esc(cg)}">${I.plus}<span>Thêm đề ${SKN[r.sk].toLowerCase()}</span></button></div>`);
    }
    const tp = ['PRACTICE', r.ti];
    const meta = card('Thông tin đề', text(tp.concat('title'), 'Tên đề', { wide: true }) + text(tp.concat('level'), 'Trình độ', { cls: 'sm' }) + sel(tp.concat('course'), 'Thuộc khóa', courseOpts()) + num(tp.concat('mins'), 'Thời gian', { suf: 'phút' }) + sel(tp.concat('free'), 'Ai được làm', [['', 'Theo khóa'], ['1', 'Mọi người (làm thử)']]) + text(tp.concat('id'), 'Mã đề', { mono: true, hint: 'Dùng để lưu kết quả học viên, hạn chế đổi.' }) + text(tp.concat('desc'), 'Mô tả ngắn', { wide: true, area: true, rows: 2 }), { at: 'st-meta', acts: `<div class="st-cacts"><button type="button" class="st-btn ghost sm" data-sa="duptest" data-i="${r.ti}">${I.copy} Nhân bản đề</button><button type="button" class="st-btn ghost sm danger" data-sa="deltest" data-i="${r.ti}">${I.trash} Xóa đề</button></div>` });
    if (T.skill === 'mixed') return head(T.title || 'Đề mới', 'Tổng hợp · ' + (T.blocks || []).length + ' phần', `<span class="st-pill">Tổng hợp</span>`) + meta + mixBody(T, tp, r);
    const body = testBody(T, tp, r, (i) => H.l(r.sk, r.ti, i));
    return head(T.title || 'Đề mới', SKN[T.skill] + ' · ' + (T.qs ? T.qs.length + ' câu' : T.stages ? T.stages.length + ' phần' : 'bài viết'), `<span class="st-pill">${SKN[T.skill]}</span>`) + meta + body;
  }

  /* =========================================================
     THI THỬ
     ========================================================= */
  const VSEC = [['L', 'Nghe'], ['R', 'Đọc'], ['W', 'Viết'], ['S', 'Nói']];
  const MTPL = () => ({ id: '', no: 0, title: 'Đề thi thử mới', theme: '', L: { p1: [['', '', ['', '', '', ''], 0, '']], p2: [{ title: 'Conversation 1', audio: '', qs: [['', ['', '', '', ''], 0, '']] }], p3: [{ title: 'Talk 1', audio: '', qs: [['', ['', '', '', ''], 0, '']] }] }, R: [{ title: 'Passage 1', text: [''], qs: [['', ['', '', '', ''], 0, '']] }], W: [{ task: 'Task 1', min: 120, mins: 20, prompt: '', checks: [''], sample: '' }, { task: 'Task 2', min: 250, mins: 40, prompt: '', checks: [''], sample: '' }], S: [{ part: 'Part 1 – Social interaction', q: '', prep: 0, lim: 45 }] });
  const A2SET = () => ({ audio: '', tr: '', qs: [['', ['', '', '', ''], 0, '']] }); /* một bộ câu của phần 'sets' (đề TOEIC) */
  const A2PT = [['mcq', 'Trắc nghiệm có bài đọc', () => ({ type: 'mcq', title: 'Part', note: '', text: [], qs: [['', ['', '', ''], 0, '']] })],
    ['mcqa', 'Trắc nghiệm nghe (mỗi câu một đoạn)', () => ({ type: 'mcq', title: 'Part', note: '', items: [{ audio: '', q: '', opts: ['', '', ''], a: 0, ex: '' }] })],
    ['mcq1', 'Trắc nghiệm nghe (một đoạn dài)', () => ({ type: 'mcq1', title: 'Part', note: '', audio: '', qs: [['', ['', '', ''], 0, '']] })],
    ['cloze', 'Điền vào đoạn văn (chọn từ)', () => ({ type: 'cloze', title: 'Part', note: '', text: '', qs: [[['', '', ''], 0, '']] })],
    ['match', 'Ghép thông báo', () => ({ type: 'match', title: 'Part', note: '', notices: [['A', ''], ['B', ''], ['C', '']], qs: [['', 'A', '']] })],
    ['fill', 'Điền thông tin vào form', () => ({ type: 'fill', title: 'Part', note: '', docs: [{ h: '', body: '' }], formTitle: '', form: [['', [''], '', '', '']] })],
    ['build', 'Viết câu từ gợi ý', () => ({ type: 'build', title: 'Part', note: '', items: [['', '']] })],
    ['write', 'Viết đoạn / email', () => ({ type: 'write', title: 'Part', min: 35, prompt: '', checks: [''], sample: '' })],
    ['speak', 'Nói theo câu hỏi (tự luyện)', () => ({ type: 'speak', title: 'Part', note: '', items: [{ q: '', prep: 0, lim: 30, sample: '' }] })],
    ['sets', 'Bộ câu TOEIC (tranh, đoạn nghe, bài đọc, nhiều câu)', () => ({ type: 'sets', title: 'Part', note: '', sets: [A2SET()] })],
    ['qt', 'Dạng câu khác (ghép, sắp xếp, điền bảng, tả tranh...)', () => ({ type: 'qt', title: 'Part', note: '', qs: [TPL.lm()] })]];
  /* Dạng câu KHÔNG có trong đề thật của từng kỳ thi và lý do (đối chiếu: docs/05). Chỉ để nhắc người soạn, không chặn */
  const FIT = {
    APTIS: { tn: 'Đọc APTIS không hỏi Đúng / Sai / Không có thông tin, đó là dạng của IELTS', tb: 'APTIS không có phần điền bảng', lb: 'APTIS không có phần điền sơ đồ, đó là dạng của IELTS', rd: 'Nói APTIS không có phần đọc to, đó là dạng của TOEIC Speaking' },
    VSTEP: { tn: 'Đọc VSTEP chỉ hỏi trắc nghiệm 4 đáp án', lm: 'Đọc, Nghe VSTEP bậc 3–5 chỉ hỏi trắc nghiệm 4 đáp án', seq: 'VSTEP không có phần sắp xếp đoạn', tb: 'VSTEP bậc 3–5 chỉ hỏi trắc nghiệm 4 đáp án; đề A2 có điền thông tin, dùng loại phần “Điền thông tin vào form”', lb: 'VSTEP không có phần điền sơ đồ', mw: 'Viết VSTEP là viết thư và viết luận, dùng loại phần “Viết đoạn / email”', rd: 'Nói VSTEP không có phần đọc to', pic: 'Nói VSTEP không có phần tả tranh' },
    TOEIC: { tn: 'Đọc TOEIC chỉ hỏi trắc nghiệm', lm: 'Nghe, Đọc TOEIC chỉ hỏi trắc nghiệm', seq: 'TOEIC không có phần sắp xếp đoạn', tb: 'TOEIC không có phần điền bảng', lb: 'TOEIC không có phần điền sơ đồ', mw: 'Bài thi TOEIC không có phần trả lời nhiều ô ngắn' }
  };
  const fitNote = (T, k) => { const ex = String(T.exam || 'VSTEP').toUpperCase(), L = FIT[ex]; return !L || !L[k] ? '' : `${L[k]}. Nên để “${KN[k] || k}” ở Luyện tập hoặc bài học; thêm vào đây thì đề sẽ khác đề thật.`; };
  const qTuple = (p, o, label) => {
    const q = gv(p);
    return (o.q != null ? text(p.concat(o.q), label || 'Câu hỏi', { wide: true }) : '') + choice(p.concat(o.opts), p.concat(o.a)) + text(p.concat(o.ex), 'Giải thích', { wide: true, area: true, rows: 2 }) + (q ? '' : '');
  };
  function mockMain() {
    const r = R;
    if (r.mi == null || !W.MOCKS[r.mi]) {
      const cg = curGroup('m');
      return head('Thi thử · ' + cshort(cg), 'Mỗi đề gồm các kỹ năng, mỗi kỹ năng có các phần, bài và câu. Chọn khóa khác ở cây bên trái; mỗi đề đổi được khóa ở mục Thuộc khóa.')
        + card('Các đề thi thử', `<div class="st-sess">${W.MOCKS.map((T, i) => [T, i]).filter(([T]) => courseOfT(T) === cg).map(([T, i]) => { const e = errAt(H.t(i)); return `<a class="st-ses has" href="${H.t(i)}"><b>${T.no || i + 1}</b><span>${esc(T.title || T.id)}<small>${T.secs ? (T.level || 'A2') + ' · ' + T.secs.length + ' kỹ năng' : '4 kỹ năng · ' + mockCount(T) + ' câu trắc nghiệm'}${A.nguonDe ? ' ' + A.nguonDe(T.id) : ''}</small></span>${e ? `<i class="st-e">${e}</i>` : ''}</a>`; }).join('')}
          <div class="st-add st-add-ses"><button type="button" class="st-ses st-new" data-menu aria-haspopup="true">${I.plus}<span>Thêm đề</span></button><div class="st-menu" role="menu"><button type="button" role="menuitem" data-sa="addmock" data-k="vstep" data-cid="${esc(cg)}"><b>Đề VSTEP 4 kỹ năng</b><small>Nghe, Đọc, Viết, Nói; bắt đầu với 1 câu mỗi phần</small></button><button type="button" role="menuitem" data-sa="addmock" data-k="a2" data-cid="${esc(cg)}"><b>Đề A2</b><small>Đọc, Nghe, Viết; mỗi phần chọn dạng riêng</small></button></div></div></div>`);
    }
    const T = W.MOCKS[r.mi], mp = ['MOCKS', r.mi];
    const meta = card('Thông tin đề', text(mp.concat('title'), 'Tên đề', { wide: true }) + num(mp.concat('no'), 'Số thứ tự') + text(mp.concat('theme'), 'Chủ đề') + (T.secs ? text(mp.concat('level'), 'Trình độ', { cls: 'sm' }) : '') + sel(mp.concat('course'), 'Thuộc khóa', courseOpts()) + text(mp.concat('id'), 'Mã đề', { mono: true, hint: 'Dùng để lưu kết quả học viên, hạn chế đổi.' }), { at: 'st-meta', acts: `<div class="st-cacts"><button type="button" class="st-btn ghost sm" data-sa="dupmock" data-i="${r.mi}">${I.copy} Nhân bản đề</button><button type="button" class="st-btn ghost sm danger" data-sa="delmock" data-i="${r.mi}">${I.trash} Xóa đề</button></div>` });
    const skillTabs = (T.secs ? T.secs.map((Sx, i) => [i, SKN[Sx.k] || Sx.k, Sx.parts.length + ' phần']) : VSEC.map(([k, n], i) => [i, n, k === 'L' ? (T.L.p1.length + T.L.p2.reduce((t, g) => t + g.qs.length, 0) + T.L.p3.reduce((t, g) => t + g.qs.length, 0)) + ' câu' : k === 'R' ? T.R.reduce((t, p) => t + p.qs.length, 0) + ' câu · ' + T.R.length + ' bài' : k === 'W' ? T.W.length + ' bài' : T.S.length + ' câu']))
      .map(([i, n, sub]) => `<a class="st-sk${r.sec === i ? ' on' : ''}" href="${H.t(r.mi, i)}"><b>${esc(n)}</b><small>${esc(sub)}</small>${errAt(H.t(r.mi, i)) ? `<i class="st-e">${errAt(H.t(r.mi, i))}</i>` : ''}</a>`).join('');
    const top = head(T.title || 'Đề thi thử', T.secs ? (A.examOf(T) === 'TOEIC' ? 'Đề TOEIC' : String(T.exam || '').toUpperCase() === 'APTIS' ? 'Đề APTIS ' + (T.level || '') : 'Đề A2') + ' · ' + T.secs.length + ' kỹ năng' : 'Đề VSTEP · Nghe, Đọc, Viết, Nói', `<span class="st-pill">ĐỀ ${T.no || r.mi + 1}</span>`) + `<div class="st-sks" data-tour-at="st-skills">${skillTabs}${T.secs && T.secs.length < (String(T.exam || '').toUpperCase() === 'APTIS' ? 5 : 3) ? `<button type="button" class="st-sk st-new" data-sa="adda2sec" data-i="${r.mi}">${I.plus}<small>Thêm kỹ năng</small></button>` : ''}</div>`;
    if (r.sec == null) return top + meta;
    return top + (T.secs ? a2Sec(T, mp, r) : vstepSec(T, mp, r));
  }
  const mockCount = (T) => T.L.p1.length + T.L.p2.reduce((t, g) => t + g.qs.length, 0) + T.L.p3.reduce((t, g) => t + g.qs.length, 0) + T.R.reduce((t, p) => t + p.qs.length, 0);
  function vstepSec(T, mp, r) {
    const sec = r.sec, go = (...a) => H.t(r.mi, sec, ...a);
    if (sec === 0) {
      const part = Math.min(r.part || 0, 2);
      const tabs = `<nav class="st-ptabs">${['Phần 1 · Thông báo ngắn', 'Phần 2 · Hội thoại', 'Phần 3 · Bài nói'].map((t, i) => `<a href="${go(i)}" class="${i === part ? 'on' : ''}">${t}${errAt(go(i)) ? '<i class="st-dot"></i>' : ''}</a>`).join('')}</nav>`;
      if (part === 0) {
        const L1 = T.L.p1, qi = Math.min(r.grp || 0, Math.max(0, L1.length - 1)), qp = mp.concat('L', 'p1', qi);
        return tabs + `<section class="st-card"><div class="st-ch"><h3>Câu trong phần 1 <small>· mỗi câu một đoạn nghe</small></h3></div>${strip(mp.concat('L', 'p1'), L1.map((q, i) => ({ n: i + 1, sub: 'Câu', title: q[1], err: qErr(q, TQ1).length + (blankS(q[0]) ? 1 : 0), href: go(0, i) })), L1.length ? qi : null, { go: go(0, '{i}'), adds: [['p1', 'Câu']], one: 'câu', imp: 'p1' })}</section>`
          + (L1.length ? card('Câu ' + (qi + 1), text(qp.concat(0), 'Lời đọc (đoạn nghe)', { wide: true, area: true }) + qTuple(qp, TQ1)) : '');
      }
      const pk = 'p' + (part + 1), G = T.L[pk], gi = Math.min(r.grp || 0, Math.max(0, G.length - 1)), gp = mp.concat('L', pk, gi), g = G[gi];
      let h = tabs + `<section class="st-card"><div class="st-ch"><h3>Các bài nghe <small>· mỗi bài một đoạn nghe, nhiều câu</small></h3></div>${strip(mp.concat('L', pk), G.map((x, i) => ({ n: i + 1, sub: x.qs.length + ' câu', title: x.title, err: errAt(go(part, i)), href: go(part, i) })), G.length ? gi : null, { go: go(part, '{i}'), adds: [['lgrp', 'Bài nghe']], one: 'bài nghe' })}</section>`;
      if (g) {
        const qi = Math.min(r.q || 0, Math.max(0, g.qs.length - 1)), qp = gp.concat('qs', qi);
        h += card('Bài nghe ' + (gi + 1), text(gp.concat('title'), 'Tên bài', { wide: true }) + text(gp.concat('audio'), 'Lời đọc (đoạn nghe)', { wide: true, area: true, rows: 5 }))
          + `<section class="st-card"><div class="st-ch"><h3>Câu hỏi của bài ${gi + 1}</h3></div>${strip(gp.concat('qs'), g.qs.map((q, i) => ({ n: i + 1, sub: 'Câu', title: q[0], err: qErr(q, TQ).length, href: go(part, gi, i) })), g.qs.length ? qi : null, { go: go(part, gi, '{i}'), adds: [['tq', 'Câu']], one: 'câu', imp: 'tq' })}</section>`
          + (g.qs.length ? card('Câu ' + (qi + 1), qTuple(qp, TQ)) : '');
      }
      return h;
    }
    if (sec === 1) {
      const pi = Math.min(r.part || 0, Math.max(0, T.R.length - 1)), P = T.R[pi], pp = mp.concat('R', pi);
      let h = `<section class="st-card"><div class="st-ch"><h3>Các bài đọc</h3></div>${strip(mp.concat('R'), T.R.map((x, i) => ({ n: i + 1, sub: x.qs.length + ' câu', title: x.title, err: errAt(go(i)), href: go(i) })), T.R.length ? pi : null, { go: go('{i}'), adds: [['rpass', 'Bài đọc']], one: 'bài đọc' })}</section>`;
      if (P) {
        const qi = Math.min(r.grp || 0, Math.max(0, P.qs.length - 1)), qp = pp.concat('qs', qi);
        h += `<div class="st-split">${card('Bài đọc ' + (pi + 1), text(pp.concat('title'), 'Tiêu đề', { wide: true }) + list(pp.concat('text'), 'Các đoạn', { area: true, add: 'Thêm đoạn' }))}<div>`
          + `<section class="st-card"><div class="st-ch"><h3>Câu hỏi</h3></div>${strip(pp.concat('qs'), P.qs.map((q, i) => ({ n: i + 1, sub: 'Câu', title: q[0], err: qErr(q, TQ).length, href: go(pi, i) })), P.qs.length ? qi : null, { go: go(pi, '{i}'), adds: [['tq', 'Câu']], one: 'câu', imp: 'tq' })}</section>`
          + (P.qs.length ? card('Câu ' + (qi + 1), qTuple(qp, TQ) + paraSel(qp.concat(4), P.text, P.qs[qi][0], P.qs[qi][3])) : '') + '</div></div>';
      }
      return h;
    }
    if (sec === 2) {
      const ti = Math.min(r.part || 0, Math.max(0, T.W.length - 1)), tp = mp.concat('W', ti);
      return `<section class="st-card"><div class="st-ch"><h3>Các bài viết</h3></div>${strip(mp.concat('W'), T.W.map((x, i) => ({ n: i + 1, sub: x.task || 'Task', title: x.prompt, err: blankS(x.prompt) ? 1 : 0, href: go(i) })), T.W.length ? ti : null, { go: go('{i}'), adds: [['wtask', 'Bài viết']], one: 'bài viết' })}</section>`
        + (T.W[ti] ? card('Bài viết ' + (ti + 1), text(tp.concat('task'), 'Tên bài') + num(tp.concat('min'), 'Số từ tối thiểu', { suf: 'từ' }) + num(tp.concat('mins'), 'Thời gian gợi ý', { suf: 'phút' }) + text(tp.concat('prompt'), 'Đề bài', { wide: true, area: true, rows: 6 }) + list(tp.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' }) + text(tp.concat('sample'), 'Bài mẫu', { wide: true, area: true, rows: 8 })) : '');
    }
    const si = Math.min(r.part || 0, Math.max(0, T.S.length - 1)), sp = mp.concat('S', si);
    return `<section class="st-card"><div class="st-ch"><h3>Các câu nói <small>· nhóm theo tên phần</small></h3></div>${strip(mp.concat('S'), T.S.map((x, i) => ({ n: i + 1, sub: ((x.part || '').match(/Part \d/) || ['Câu'])[0], title: x.q, err: blankS(x.q) ? 1 : 0, href: go(i) })), T.S.length ? si : null, { go: go('{i}'), adds: [['scard', 'Câu nói']], one: 'câu nói' })}</section>`
      + (T.S[si] ? card('Câu ' + (si + 1), text(sp.concat('part'), 'Phần (câu cùng tên phần sẽ hiện chung)', { wide: true }) + text(sp.concat('q'), 'Câu hỏi / tình huống', { wide: true, area: true, rows: 4 }) + num(sp.concat('prep'), 'Chuẩn bị', { suf: 'giây' }) + num(sp.concat('lim'), 'Thời gian nói', { suf: 'giây' })) : '');
  }
  function a2Sec(T, mp, r) {
    const Sx = T.secs[r.sec]; if (!Sx) return '';
    const sp = mp.concat('secs', r.sec), go = (...a) => H.t(r.mi, r.sec, ...a);
    const pi = Math.min(r.part || 0, Math.max(0, Sx.parts.length - 1)), P = Sx.parts[pi], pp = sp.concat('parts', pi);
    const ptName = (x) => ((A2PT.find((t) => t[0] === (x.type === 'mcq' && x.items ? 'mcqa' : x.type)) || [])[1] || x.type);
    let h = card('Kỹ năng ' + esc(SKN[Sx.k] || Sx.k), sel(sp.concat('k'), 'Kỹ năng', String(T.exam || '').toUpperCase() === 'APTIS' ? SKILLS : SKILLS.filter(([k]) => ['reading', 'listening', 'writing'].includes(k)), { sm: true }) + num(sp.concat('mins'), 'Thời gian', { suf: 'phút' }) + (Sx.k === 'listening' ? num(sp.concat('plays'), 'Số lần nghe', { suf: 'lần' }) : ''), { acts: `<button type="button" class="st-btn ghost sm danger" data-sa="dela2sec" data-i="${r.sec}">${I.trash} Xóa kỹ năng</button>` })
      + `<section class="st-card"><div class="st-ch"><h3>Các phần</h3></div>${strip(sp.concat('parts'), Sx.parts.map((x, i) => ({ n: i + 1, sub: ptName(x).split(' ')[0] === 'Trắc' ? 'Trắc nghiệm' : ptName(x).split('(')[0].trim().slice(0, 14), title: (x.title || '') + ' · ' + ptName(x), err: errAt(go(i)), href: go(i) })), Sx.parts.length ? pi : null, { go: go('{i}'), adds: A2PT.map((t) => [t[0], t[1]]), one: 'phần' })}</section>`;
    if (!P) return h;
    let f = text(pp.concat('title'), 'Tên phần') + `<div class="st-f"><label>Dạng</label><div class="st-ro">${esc(ptName(P))}</div></div>` + text(pp.concat('note'), 'Hướng dẫn', { wide: true, area: true, rows: 2 });
    if (P.type === 'qt') f += (P.text !== undefined ? list(pp.concat('text'), 'Bài đọc dùng chung (mỗi ô một đoạn)', { area: true, add: 'Thêm đoạn' }) : '') + `<div class="st-addons wide">${addon(pp, 'text', 'Bài đọc dùng chung', [''])}${addon(pp, 'audio', 'Đoạn nghe dùng chung', '')}</div>`;
    else if (P.text !== undefined) f += text(pp.concat('text'), P.type === 'cloze' ? 'Đoạn văn (đánh số chỗ trống, ví dụ (1) ...)' : 'Bài đọc', { wide: true, area: true, rows: 6 });
    if (P.audio !== undefined) f += text(pp.concat('audio'), 'Lời đọc (đoạn nghe)', { wide: true, area: true, rows: 5 });
    if (P.min !== undefined) f += num(pp.concat('min'), 'Số từ tối thiểu', { suf: 'từ' });
    if (P.prompt !== undefined) f += text(pp.concat('prompt'), 'Đề bài', { wide: true, area: true, rows: 4 }) + list(pp.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' }) + text(pp.concat('sample'), 'Bài mẫu', { wide: true, area: true, rows: 6 });
    if (P.notices) f += grid(pp.concat('notices'), 'Các thông báo', [{ label: 'Mã', w: '70px' }, { label: 'Nội dung', area: true }], { add: 'Thêm thông báo' });
    if (P.docs) f += `<div class="st-f wide"><label>Tài liệu đọc</label>${P.docs.map((d, i) => `<div class="st-sub">${text(pp.concat('docs', i, 'h'), 'Tiêu đề', { wide: true })}${text(pp.concat('docs', i, 'body'), 'Nội dung', { wide: true, area: true, rows: 4 })}<button type="button" class="st-btn ghost sm danger" data-sa="rm" data-sp="${PA(pp.concat('docs'))}" data-i="${i}">${I.trash} Bỏ tài liệu</button></div>`).join('')}<button type="button" class="st-btn ghost sm" data-sa="addrow" data-sp="${PA(pp.concat('docs'))}" data-blank='{"h":"","body":""}'>${I.plus} Thêm tài liệu</button></div>`;
    if (P.formTitle !== undefined) f += text(pp.concat('formTitle'), 'Tên form', { wide: true });
    if (P.given) f += grid(pp.concat('given'), 'Dòng cho sẵn', [{ label: 'Nhãn' }, { label: 'Giá trị' }]);
    if (P.form) f += grid(pp.concat('form'), 'Các ô cần điền', [{ label: 'Nhãn' }, { label: 'Đáp án chấp nhận', bar: true, w: '1.4fr' }, { label: 'Giải thích' }, { label: 'Chữ trước', w: '90px' }, { label: 'Chữ sau', w: '90px' }], { add: 'Thêm ô' });
    if (P.type === 'speak') f += `<div class="st-f wide"><label>Các câu hỏi nói</label>${(P.items || []).map((it, i) => `<div class="st-sub">${text(pp.concat('items', i, 'q'), 'Câu ' + (i + 1), { wide: true, area: true, rows: 2 })}${num(pp.concat('items', i, 'prep'), 'Chuẩn bị', { suf: 'giây' })}${num(pp.concat('items', i, 'lim'), 'Thời gian nói', { suf: 'giây' })}${text(pp.concat('items', i, 'sample'), 'Câu mẫu', { wide: true, area: true, rows: 3 })}</div>`).join('')}</div>`;
    if (P.type === 'sets') f += sel(pp.concat('fixed'), 'Phương án', [['', 'In trên đề'], ['1', 'Chỉ đọc trong đoạn nghe (Part 1, Part 2)']], { sm: true }) + num(pp.concat('gap'), 'Chờ mỗi câu (0 = mặc định)', { suf: 'giây' });
    if (P.type === 'build') f += grid(pp.concat('items'), 'Các câu', [{ label: 'Gợi ý (từ/ từ/ ...)', area: true }, { label: 'Câu đúng', area: true }], { add: 'Thêm câu' });
    h += card('Phần ' + (pi + 1), f);
    if (P.type === 'sets') return h + setsForm(P, pp, pi, r, go);
    if (P.type === 'qt') {
      const L = P.qs || [], qi = Math.min(r.grp || 0, Math.max(0, L.length - 1)), OK = A.qt.mockKinds(), adds = kindAdds().filter((x) => x[0] === '' || OK.includes(x[0])).filter((x, i, a) => x[0] !== '' || (a[i + 1] && a[i + 1][0] !== ''));
      const note = L[qi] ? fitNote(T, L[qi].kind) : '';
      h += `<section class="st-card"><div class="st-ch"><h3>Câu hỏi <small>· câu nhiều ý chiếm nhiều số thứ tự, mỗi ý một điểm</small></h3></div>${strip(pp.concat('qs'), L.map((q, i) => ({ n: i + 1, sub: pageSub(q), title: q.p || q.q || '', err: pageErr(q).length, href: go(pi, i) })), L.length ? qi : null, { go: go(pi, '{i}'), adds, one: 'câu', label: 'Các câu' })}</section>`;
      if (L[qi]) h += (note ? `<p class="st-hint st-fit">${I.warn} ${esc(note)}</p>` : '') + pageForm(pp.concat('qs', qi));
      return h;
    }
    const qsArr = P.type === 'mcq' && P.items ? P.items : ['mcq', 'mcq1', 'cloze', 'match'].includes(P.type) ? P.qs : null;
    if (qsArr) {
      const key = P.items ? 'items' : 'qs', qi = Math.min(r.grp || 0, Math.max(0, qsArr.length - 1)), qp = pp.concat(key, qi);
      const tplK = P.type === 'cloze' ? 'czq' : P.type === 'match' ? 'mtq' : P.items ? 'a2item' : 'a2q';
      h += `<section class="st-card"><div class="st-ch"><h3>Câu hỏi</h3></div>${strip(pp.concat(key), qsArr.map((q, i) => ({ n: i + 1, sub: 'Câu', err: P.type === 'cloze' ? qErr(q, CZ).length : P.type === 'match' ? (blankS(q[0]) ? 1 : 0) : P.items ? qErr(q).length : qErr(q, TQ).length, href: go(pi, i) })), qsArr.length ? qi : null, { go: go(pi, '{i}'), adds: [[tplK, 'Câu']], one: 'câu', imp: P.type === 'mcq' || P.type === 'mcq1' ? (P.items ? 'a2item' : 'tq') : '' })}</section>`;
      if (qsArr.length) {
        if (P.type === 'cloze') h += card('Chỗ trống ' + (qi + 1), qTuple(qp, CZ));
        else if (P.type === 'match') h += card('Câu ' + (qi + 1), text(qp.concat(0), 'Câu mô tả', { wide: true }) + sel(qp.concat(1), 'Thông báo đúng', (P.notices || []).map((n) => [n[0], n[0] + ' · ' + String(n[1]).split('\n')[0].slice(0, 40)]), { sm: false }) + text(qp.concat(2), 'Giải thích', { wide: true, area: true, rows: 2 }));
        else if (P.items) h += card('Câu ' + (qi + 1), text(qp.concat('audio'), 'Lời đọc', { wide: true, area: true }) + text(qp.concat('q'), 'Câu hỏi', { wide: true }) + choice(qp.concat('opts'), qp.concat('a')) + text(qp.concat('ex'), 'Giải thích', { wide: true, area: true, rows: 2 }));
        else h += card('Câu ' + (qi + 1), qTuple(qp, TQ) + (P.type === 'mcq' && Array.isArray(P.text) ? paraSel(qp.concat(4), P.text, qsArr[qi][0], qsArr[qi][3]) : ''));
      }
    }
    return h;
  }

  /* Phần 'sets' của đề TOEIC (views/mock-sets.js): chọn một bộ rồi sửa tranh, đoạn nghe, bảng, bài đọc, các câu của bộ đó */
  function setsForm(P, pp, pi, r, go) {
    const L = P.sets || [], i = Math.min(r.grp || 0, Math.max(0, L.length - 1)), s = L[i], sp = pp.concat('sets', i), arts = [['', 'Không có']].concat(Object.keys(A.art || {}).filter((k) => /^to[A-Z]/.test(k)).map((k) => [k, k.slice(2)]));
    let n = 0; const no = L.map((x) => { const a = n + 1; n += (x.qs || []).length; return n > a ? a + '–' + n : String(a); }), err = (x) => (x.qs || []).reduce((t, q) => t + (P.fixed ? (blankS(q[3]) ? 1 : 0) : qErr(P.docs || x.docs ? ['?'].concat(q.slice(1)) : q, TQ).length), 0);
    let h = `<section class="st-card"><div class="st-ch"><h3>Các bộ câu <small>· số ghi là số câu trong phần</small></h3></div>${strip(pp.concat('sets'), L.map((x, k) => ({ n: k + 1, sub: 'Câu ' + no[k], title: (x.docs && x.docs[0] && x.docs[0].h) || String(x.tr || '').slice(0, 60), err: err(x), href: go(pi, k) })), L.length ? i : null, { go: go(pi, '{i}'), adds: [['a2set', 'Bộ câu']], one: 'bộ', label: 'Các bộ câu' })}</section>`;
    if (!s) return h;
    let f = text(sp.concat('audio'), 'File nghe (link mp3; để trống thì máy đọc lời thoại)', { wide: true }) + text(sp.concat('tr'), 'Lời thoại (mỗi lượt bắt đầu bằng Man: hoặc Woman:, hiện sau khi nộp bài)', { wide: true, area: true, rows: 4 })
      + sel(sp.concat('pic'), 'Tranh có sẵn', arts, { sm: true }) + text(sp.concat('img'), 'Hoặc link ảnh', { wide: true });
    if (s.table) f += text(sp.concat('table', 'title'), 'Tên bảng (Look at the graphic)', { wide: true }) + grid(sp.concat('table', 'rows'), 'Bảng, dòng đầu là tên cột', (s.table.rows[0] || ['', '']).map((x, k) => ({ label: 'Cột ' + (k + 1) })), { add: 'Thêm dòng' });
    if (s.docs) f += `<div class="st-f wide"><label>Bài đọc</label>${s.docs.map((d, k) => `<div class="st-sub">${text(sp.concat('docs', k, 'h'), 'Tiêu đề', { wide: true })}${list(sp.concat('docs', k, 'text'), 'Các đoạn (Part 6: viết ((1)), ((2)) ở chỗ trống)', { area: true, add: 'Thêm đoạn' })}<button type="button" class="st-btn ghost sm danger" data-sa="rm" data-sp="${PA(sp.concat('docs'))}" data-i="${k}">${I.trash} Bỏ bài đọc</button></div>`).join('')}<button type="button" class="st-btn ghost sm" data-sa="addrow" data-sp="${PA(sp.concat('docs'))}" data-blank='{"h":"","text":[""]}'>${I.plus} Thêm bài đọc</button></div>`;
    f += `<div class="st-addons wide">${addon(sp, 'table', 'Bảng', { title: '', rows: [['', ''], ['', '']] })}${addon(sp, 'docs', 'Bài đọc', [{ h: '', text: [''] }])}</div>`;
    h += card('Bộ ' + (i + 1), f);
    h += (s.qs || []).map((q, k) => card('Câu ' + (+no[i].split('–')[0] + k), qTuple(sp.concat('qs', k), TQ), { acts: `<button type="button" class="st-btn ghost sm danger" data-sa="rm" data-sp="${PA(sp.concat('qs'))}" data-i="${k}">${I.trash} Xóa câu</button>` })).join('');
    return h + `<p><button type="button" class="st-btn" data-sa="addrow" data-sp="${PA(sp.concat('qs'))}" data-blank='["",["","","",""],0,""]'>${I.plus} Thêm câu vào bộ này</button></p>`;
  }

  /* ---------------- Mẫu khi thêm ---------------- */
  function make(tpl, p) {
    /* Phần của đề A2 (MOCKS[..].secs[..].parts) dùng mẫu A2PT, không lẫn với mẫu hoạt động cùng tên (match, fill, write...) */
    if (p && p[0] === 'MOCKS' && p[p.length - 1] === 'parts') { const t = A2PT.find((x) => x[0] === tpl); if (t) return t[2](); }
    if (TPL[tpl]) return TPL[tpl]();
    if (/^mix:/.test(tpl)) return mixBlock(tpl.slice(4));
    const Q4 = () => ['', '', '', ''];
    switch (tpl) {
      case 'part': return { key: 'part', name: 'Phần mới', title: '', mins: 15, tips: [], pages: [TPL.mc()] };
      case 'pq': { const T = gv(p.slice(0, -1)); return T && T.skill === 'listening' ? { audio: '', p: '', opts: Q4(), a: 0, ex: '' } : { p: '', opts: Q4(), a: 0, ex: '' }; }
      case 'stage': return { part: 'Part 1 – Social interaction', q: '', prep: 0, lim: 45 };
      case 'p1': return ['', '', Q4(), 0, ''];
      case 'tq': return ['', Q4(), 0, ''];
      case 'lgrp': return { title: 'Bài nghe mới', audio: '', qs: [['', Q4(), 0, '']] };
      case 'rpass': return { title: 'Bài đọc mới', text: [''], qs: [['', Q4(), 0, '']] };
      case 'wtask': return { task: 'Task', min: 120, mins: 20, prompt: '', checks: [''], sample: '' };
      case 'scard': return { part: 'Part 1 – Social interaction', q: '', prep: 0, lim: 45 };
      case 'czq': return [['', '', ''], 0, ''];
      case 'mtq': return ['', 'A', ''];
      case 'a2set': return A2SET();
      case 'a2q': return ['', ['', '', ''], 0, ''];
      case 'a2item': return { audio: '', q: '', opts: ['', '', ''], a: 0, ex: '' };
      default: { const t = A2PT.find((x) => x[0] === tpl); return t ? t[2]() : ''; }
    }
  }

  /* ---------------- Khung trang ---------------- */
  function head(title, sub, pre) { return `<div class="st-head"><div>${pre ? pre + ' ' : ''}<h1>${esc(title)}</h1>${sub ? `<p class="st-mute">${esc(sub)}</p>` : ''}</div></div>`; }
  function titleNow() {
    const r = R;
    if (r.area === 'khoa-hoc') { const S0 = sesAt(r.cid, r.si).S0; return S0 ? 'Bài ' + S0.no : 'Khóa học'; }
    if (r.area === 'luyen-tap') { const T = r.ti != null ? W.PRACTICE[r.ti] : null; return T ? T.title : 'Luyện tập'; }
    const T = r.mi != null ? W.MOCKS[r.mi] : null; return T ? T.title : 'Thi thử';
  }
  function crumbs() {
    const r = R, c = [];
    if (r.area === 'khoa-hoc') {
      c.push(['Khóa học', H.k()]);
      const co = W.COURSES.find((x) => x.id === r.cid); if (co) c.push([courseName(co), H.k(r.cid)]);
      if (co && r.si != null) { const row = syl(r.cid)[r.si], S0 = sesAt(r.cid, r.si).S0; c.push(['Bài ' + (S0 ? S0.no : row ? row[0] : r.si + 1), H.k(r.cid, r.si)]); if (S0 && r.pi != null && S0.parts[r.pi]) { c.push(['Phần ' + (r.pi + 1), H.k(r.cid, r.si, r.pi)]); c.push(['Hoạt động ' + ((r.gi || 0) + 1), null]); } }
    } else if (r.area === 'luyen-tap') {
      c.push(['Luyện tập', H.l()]); if (r.sk) c.push([SKN[r.sk], H.l(r.sk)]);
      const T = r.ti != null ? W.PRACTICE[r.ti] : null; if (T) c.push([T.title || T.id, H.l(r.sk, r.ti)]); if (T && r.bi != null) c.push(['Phần ' + (r.bi + 1), H.l(r.sk, r.ti, r.bi)]); if (T && r.qi != null) c.push(['Câu ' + (r.qi + 1), null]);
    } else {
      c.push(['Thi thử', H.t()]); const T = r.mi != null ? W.MOCKS[r.mi] : null;
      if (T) { c.push([T.title || T.id, H.t(r.mi)]); if (r.sec != null) c.push([T.secs ? SKN[(T.secs[r.sec] || {}).k] || '' : (VSEC[r.sec] || [])[1], H.t(r.mi, r.sec)]); }
    }
    return c.map((x, i) => (x[1] && i < c.length - 1 ? `<a href="${x[1]}">${esc(x[0])}</a>` : `<span>${esc(x[0])}</span>`)).join(I.chev);
  }
  /* ---------------- Tìm nhanh trong toàn bộ nội dung soạn được ---------------- */
  let findQ = '';
  const flat = (v) => (v == null ? '' : typeof v === 'object' ? Object.keys(v).filter((k) => !/^(a|id|kind|key|ro|pic|lim|min|mins|prep|type)$/.test(k) || isNaN(+k) === false).map((k) => flat(v[k])).join(' \n ') : typeof v === 'string' ? v : '');
  function findIndex() {
    const out = [], MAINC = MAIN(), add = (label, hash, v) => out.push({ label, hash, t: flat(v) });
    W.COURSES.forEach((co) => { const cid = co.id, pre = cid === MAINC ? '' : (co.exam + ' ' + (co.target || '')).trim() + ' · ';
      sessionsOf(cid).forEach((S0, si) => { if (!S0) return; add(pre + 'Bài ' + S0.no + ' · thông tin', H.k(cid, si), { title: S0.title, sub: S0.sub, focus: S0.focus, self: S0.self });
        (S0.parts || []).forEach((P, pi) => (P.pages || []).forEach((g, gi) => add(pre + 'Bài ' + S0.no + ' · Phần ' + (pi + 1) + ' · Hoạt động ' + (gi + 1) + ' · ' + (KN[g.type === 'Đúng hay sai' ? 'tf' : g.kind] || g.kind), H.k(cid, si, pi, gi), g))); }); });
    Object.keys(W.SYLLABUS || {}).forEach((cid) => (W.SYLLABUS[cid] || []).forEach((row, i) => add(courseName(W.COURSES.find((c) => c.id === cid) || { id: cid }) + ' · Bài ' + row[0], H.k(cid, i), row.slice(1, 3))));
    W.PRACTICE.forEach((T, ti) => { (T.blocks || []).forEach((B, bi) => add(T.title + ' · Phần ' + (bi + 1), H.l('mixed', ti, bi), B)); add(T.title + ' · đề', H.l(T.skill, ti), { title: T.title, passage: T.passage, prompt: T.prompt, sample: T.sample });
      (T.qs || T.stages || []).forEach((q, qi) => add(T.title + ' · Câu ' + (qi + 1), H.l(T.skill, ti, qi), q)); });
    W.MOCKS.forEach((T, mi) => { const nm = 'Đề ' + (T.no || mi + 1);
      if (T.secs) T.secs.forEach((S0, si) => S0.parts.forEach((P, pi) => add(nm + ' · ' + (SKN[S0.k] || S0.k) + ' · ' + (P.title || 'Phần ' + (pi + 1)), H.t(mi, si, pi), P)));
      else {
        T.L.p1.forEach((q, i) => add(nm + ' · Nghe phần 1 · Câu ' + (i + 1), H.t(mi, 0, 0, i), q));
        ['p2', 'p3'].forEach((k, x) => T.L[k].forEach((G, gi) => add(nm + ' · Nghe phần ' + (x + 2) + ' · ' + (G.title || 'Bài ' + (gi + 1)), H.t(mi, 0, x + 1, gi), G)));
        T.R.forEach((P, pi) => { add(nm + ' · Đọc bài ' + (pi + 1), H.t(mi, 1, pi), { title: P.title, text: P.text }); P.qs.forEach((q, qi) => add(nm + ' · Đọc bài ' + (pi + 1) + ' · Câu ' + (qi + 1), H.t(mi, 1, pi, qi), q)); });
        T.W.forEach((x, i) => add(nm + ' · Viết bài ' + (i + 1), H.t(mi, 2, i), x)); T.S.forEach((x, i) => add(nm + ' · Nói phần ' + (i + 1), H.t(mi, 3, i), x));
      } });
    return out;
  }
  const fold1 = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  function findHTML() {
    const q = fold1(findQ).trim(); if (q.length < 2) return '<p class="st-mute st-findn">Gõ ít nhất 2 chữ.</p>';
    const hits = []; findIndex().some((it) => { const f = fold1(it.t), i = f.indexOf(q); if (i >= 0) { const raw = it.t.replace(/\s*\n\s*/g, ' · '), j = fold1(raw).indexOf(q); hits.push({ ...it, snip: (j > 30 ? '…' : '') + raw.slice(Math.max(0, j - 30), j + q.length + 50) }); } return hits.length >= 60; });
    if (!hits.length) return `<p class="st-mute st-findn">Không thấy “${esc(findQ)}”.</p>`;
    return `<p class="st-mute st-findn">${hits.length >= 60 ? 'Hơn 60' : hits.length} kết quả · bấm để mở đúng chỗ</p>` + hits.map((h) => `<a class="st-hit" href="${h.hash}" data-find="${esc(findQ)}"><b>${esc(h.label)}</b><small>${esc(h.snip)}</small></a>`).join('');
  }
  function treeHTML() {
    const r = R, mc = MAIN(), li = (href, label, o = {}) => `<a class="st-tn${o.on ? ' on' : ''}${o.dim ? ' dim' : ''}" style="--lv:${o.lv || 0}" href="${href}"${o.on ? ' aria-current="page"' : ''}${o.fk ? ` data-fold="${esc(o.fk)}" aria-expanded="${!!o.tw}"` : ''}${o.pc != null ? ` data-pc="${esc(o.pc)}"` : ''}>${o.tw != null ? `<i class="st-tw">${o.tw ? I.chevd : I.chev}</i>` : '<i class="st-tw"></i>'}<span>${esc(label)}</span>${o.e ? `<i class="st-e">${o.e}</i>` : o.n != null ? `<small>${o.n}</small>` : ''}</a>`;
    let h = '';
    /* Nút nhóm khóa ở cây Luyện tập / Thi thử: bấm để chọn khóa và mở/thu nhóm */
    const gnode = (g, kind, n, open, gk, on) => `<a class="st-tn st-grp${on ? ' on' : ''}" style="--lv:0" href="${kind === 'p' ? H.l() : H.t()}" data-grp="${esc(g)}" data-gk="${esc(gk)}" data-kind="${kind}" aria-expanded="${open}"${on ? ' aria-current="page"' : ''}><i class="st-tw">${open ? I.chevd : I.chev}</i><span>${esc(g ? cshort(g) : 'Dùng chung')}</span><small>${n}</small></a>`;
    if (r.area === 'khoa-hoc') {
      W.COURSES.forEach((c) => {
        const inr = c.id === r.cid, open = inr && !fold.has(H.k(c.id)), rows = W.SYLLABUS[c.id] || [], ss = sessionsOf(c.id);
        h += li(H.k(c.id), courseName(c), { tw: open, fk: inr ? H.k(c.id) : '', on: inr && r.si == null, n: rows.length || '' });
        if (!open) return;
        rows.forEach((row, i) => {
          const S0 = ss[i], on = r.si === i, ex = on && !fold.has(H.k(c.id, i));
          h += li(H.k(c.id, i), 'Bài ' + (S0 ? S0.no : row[0]) + ' · ' + ((S0 ? S0.title : row[1]) || ''), { lv: 1, tw: S0 ? ex : null, fk: S0 && on ? H.k(c.id, i) : '', on: on && (r.pi == null || !S0), dim: !S0, e: S0 ? errAt(H.k(c.id, i)) : 0 });
          if (S0 && ex) S0.parts.forEach((P, pi) => { h += li(H.k(c.id, i, pi), (pi + 1) + ' ' + (P.name || 'Phần'), { lv: 2, on: r.pi === pi, n: P.pages.length, e: errAt(H.k(c.id, i, pi)) }); });
        });
        h += `<button type="button" class="st-tn st-tadd" style="--lv:1" data-sa="addses" data-cid="${esc(c.id)}"><i class="st-tw">${I.plus}</i><span>Thêm bài học</span></button>`;
      });
    } else if (r.area === 'luyen-tap') {
      const cg = curGroup('p');
      groupsOf(W.PRACTICE).forEach((g) => {
        const all = W.PRACTICE.map((t, i) => [t, i]).filter(([t]) => courseOfT(t) === g), gk = 'pg:' + g, gopen = g === cg && !fold.has(gk);
        h += gnode(g, 'p', all.length, gopen, gk, g === cg && r.sk == null);
        if (!gopen) return;
        skillsOf(g).forEach(([k, n]) => {
          const inr = r.sk === k, open = inr && !fold.has(H.l(k)), L = all.filter(([t]) => t.skill === k);
          h += li(H.l(k), n, { lv: 1, tw: open, fk: inr ? H.l(k) : '', on: inr && r.ti == null, n: L.length, pc: g });
          if (open) { L.forEach(([t, i]) => { h += li(H.l(k, i), t.title || t.id, { lv: 2, on: r.ti === i, e: errAt(H.l(k, i)), n: t.blocks ? t.blocks.length : t.qs ? t.qs.length : '' }); }); h += `<button type="button" class="st-tn st-tadd" style="--lv:2" data-sa="addtest" data-sk="${k}" data-cid="${esc(g)}"><i class="st-tw">${I.plus}</i><span>Thêm đề</span></button>`; }
        });
      });
    } else {
      const cg = curGroup('m');
      groupsOf(W.MOCKS).forEach((g) => {
      const all = W.MOCKS.map((t, i) => [t, i]).filter(([t]) => courseOfT(t) === g), gk = 'mg:' + g, gopen = g === cg && !fold.has(gk);
      h += gnode(g, 'm', all.length, gopen, gk, g === cg && r.mi == null);
      if (!gopen) return;
      all.forEach(([T, mi]) => {
        const inr = r.mi === mi, open = inr && !fold.has(H.t(mi));
        h += li(H.t(mi), 'Đề ' + (T.no || mi + 1) + (T.theme ? ' · ' + T.theme : T.level ? ' · ' + T.level : ''), { lv: 1, tw: open, fk: inr ? H.t(mi) : '', on: inr && r.sec == null, e: open ? 0 : errAt(H.t(mi)) });
        if (!open) return;
        const secs = T.secs ? T.secs.map((s) => SKN[s.k] || s.k) : VSEC.map((x) => x[1]);
        secs.forEach((n, si) => {
          const sub = T.secs || si < 2, sex = r.sec === si && !fold.has(H.t(mi, si));
          h += li(H.t(mi, si), n, { lv: 2, tw: sub ? sex : null, fk: sub && r.sec === si ? H.t(mi, si) : '', on: r.sec === si && (T.secs || si > 1), e: errAt(H.t(mi, si)) });
          if (!sex) return;
          if (T.secs) T.secs[si].parts.forEach((P, pi) => { h += li(H.t(mi, si, pi), P.title || 'Phần ' + (pi + 1), { lv: 3, on: r.part === pi, e: errAt(H.t(mi, si, pi)) }); });
          else if (si === 0) ['Phần 1', 'Phần 2', 'Phần 3'].forEach((x, pi) => { h += li(H.t(mi, 0, pi), x, { lv: 3, on: (r.part || 0) === pi, e: errAt(H.t(mi, 0, pi)) }); });
          else if (si === 1) T.R.forEach((P, pi) => { h += li(H.t(mi, 1, pi), 'Bài ' + (pi + 1) + ' · ' + (P.title || ''), { lv: 3, on: (r.part || 0) === pi, e: errAt(H.t(mi, 1, pi)) }); });
        });
      });
      h += `<button type="button" class="st-tn st-tadd" style="--lv:1" data-sa="addmock" data-k="${g === 'vstep-a2' ? 'a2' : 'vstep'}" data-cid="${esc(g)}"><i class="st-tw">${I.plus}</i><span>Thêm đề</span></button>`;
      });
    }
    return h;
  }
  function mainHTML() { return R.area === 'khoa-hoc' ? courseMain() : R.area === 'luyen-tap' ? practiceMain() : mockMain(); }
  function topHTML() {
    const n = errors().length, tabs = [['khoa-hoc', 'Khóa học', H.k()], ['luyen-tap', 'Luyện tập', H.l()], ['thi-thu', 'Thi thử', H.t()]];
    return `<a class="st-brand" href="${R.area === 'khoa-hoc' && R.cid ? '#/khoa-hoc/' + encodeURIComponent(R.cid) : R.area === 'khoa-hoc' ? '#/khoa-hoc' : '#/tong-quan'}" title="${R.area === 'khoa-hoc' ? 'Về trang Khóa học' : 'Về trang quản trị'}">${I.back}<img src="assets/logo.png" alt="The Tutors"><span>Soạn nội dung</span></a>
      <nav class="st-tabs" data-tour-at="st-tabs" aria-label="Khu soạn">${tabs.map(([k, t, h]) => `<a href="${h}" class="${R.area === k ? 'on' : ''}"${R.area === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      <nav class="st-crumb" aria-label="Đường dẫn">${crumbs()}</nav>
      <span id="st-status" data-tour-at="st-status" class="st-status ${status}">${stTx()}</span>
      <button type="button" class="st-ib" data-sa="undo" ${undo.length ? '' : 'disabled'} title="Hoàn tác (Ctrl+Z)" aria-label="Hoàn tác">${I.undo}</button><button type="button" class="st-ib" data-sa="redo" ${redo.length ? '' : 'disabled'} title="Làm lại (Ctrl+Shift+Z)" aria-label="Làm lại">${I.redo}</button>
      <button type="button" class="st-btn ${n ? 'warn' : 'okb'}" data-sa="errs" data-tour-at="st-errs" id="st-errb" aria-haspopup="dialog">${n ? I.warn + ' ' + n + '<span class="st-bl"> lỗi</span>' : I.ok + '<span class="st-bl"> Không có lỗi</span>'}</button>
      ${ui.pv === 'off' ? `<button type="button" class="st-btn ghost" data-sa="pv" data-v="phone">${I.eye} Xem trước</button>` : ''}
      <a class="st-btn pri" data-tour-at="st-publish" href="#/xuat-ban">Xuất bản</a>${A.admTourBtn ? A.admTourBtn(true) : ''}`;
  }
  function pvHTML() {
    return `<div class="st-pvh"><b>Xem trước như học viên</b><span class="st-seg2"><button type="button" data-sa="pv" data-v="phone" class="${ui.pv === 'phone' ? 'on' : ''}" title="Điện thoại" aria-label="Xem trên điện thoại">${I.phone}</button><button type="button" data-sa="pv" data-v="desk" class="${ui.pv === 'desk' ? 'on' : ''}" title="Máy tính" aria-label="Xem trên máy tính">${I.desk}</button></span><button type="button" class="st-ib" data-sa="pvreload" title="Tải lại xem trước" aria-label="Tải lại xem trước">${I.reload}</button><button type="button" class="st-ib" data-sa="pv" data-v="off" title="Ẩn xem trước" aria-label="Ẩn xem trước">${I.x}</button></div>
      <div class="st-pvbox ${ui.pv}" id="st-pvbox"><iframe id="st-pvf" title="Xem trước như học viên" src="${esc(PV_URL)}?pv=1${esc(goNow().hash)}"></iframe></div><p class="st-pvnote">Bấm vào ô bên trái thì khung này tô sáng chỗ đó; bấm chữ trong khung thì mở đúng ô để sửa. Làm thử thoải mái, không ảnh hưởng tiến độ thật.</p>`;
  }
  /* Thanh kéo đổi độ rộng cột: kéo chuột, phím mũi tên, bấm đúp để về mặc định. Nhớ trên máy này. */
  const RZ = { tree: { k: 'tw', v: '--tw', def: 268, min: 200, max: 440, el: 'st-tree-w', dir: 1 }, pv: { k: 'pw', v: '--pw', def: 430, min: 320, max: 1100, el: 'st-pv', dir: -1 } };
  const rz = (w, label) => `<div class="st-rz st-rz-${w}" data-rz="${w}" role="separator" aria-orientation="vertical" tabindex="0" aria-label="${label}" title="${label} · bấm đúp để về mặc định"><i></i></div>`;
  function rzMax(w) {
    const st = document.getElementById('st'), other = w === 'tree' ? (document.getElementById('st-pv') || {}).offsetWidth || 0 : (ui.tree ? (document.getElementById('st-tree-w') || {}).offsetWidth || 0 : 0);
    return Math.max(RZ[w].min, Math.min(RZ[w].max, (st ? st.clientWidth : innerWidth) - other - 540));
  }
  function rzSet(w, px) {
    const c = RZ[w], st = document.getElementById('st'); if (!st) return;
    if (px == null) { delete ui[c.k]; st.style.removeProperty(c.v); } else { ui[c.k] = Math.round(Math.max(c.min, Math.min(rzMax(w), px))); st.style.setProperty(c.v, ui[c.k] + 'px'); }
    const h = st.querySelector(`[data-rz="${w}"]`); if (h) h.setAttribute('aria-valuenow', ui[c.k] || c.def);
    fitPv();
  }
  function rzDown(e) {
    const h = e.target.closest && e.target.closest('[data-rz]'); if (!h || e.button) return;
    e.preventDefault(); const w = h.dataset.rz, c = RZ[w], box = document.getElementById(c.el); if (!box) return;
    const x0 = e.clientX, w0 = box.offsetWidth; document.body.classList.add('st-rzing'); h.classList.add('on'); h.setPointerCapture(e.pointerId);
    const mv = (ev) => rzSet(w, w0 + c.dir * (ev.clientX - x0) / (A.zf ? A.zf() : 1));
    const up = () => { h.removeEventListener('pointermove', mv); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up); document.body.classList.remove('st-rzing'); h.classList.remove('on'); saveUI(); };
    h.addEventListener('pointermove', mv); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
  }
  function rzKey(e) {
    const h = e.target.closest && e.target.closest('[data-rz]'); if (!h || !/^Arrow(Left|Right)$|^Home$/.test(e.key)) return false;
    e.preventDefault(); const w = h.dataset.rz, c = RZ[w], box = document.getElementById(c.el);
    if (e.key === 'Home') rzSet(w, null); else rzSet(w, (box ? box.offsetWidth : c.def) + c.dir * (e.key === 'ArrowRight' ? 1 : -1) * (e.shiftKey ? 64 : 16));
    saveUI(); return true;
  }
  function fitPv() {
    const box = document.getElementById('st-pvbox'), f = pvFrame; if (!box || !f) return;
    if (ui.pv === 'desk') { const w = 1280, s = box.clientWidth / w; f.style.width = w + 'px'; f.style.height = (box.clientHeight / s) + 'px'; f.style.transform = `scale(${s})`; }
    else { f.style.width = ''; f.style.height = ''; f.style.transform = ''; }
  }

  /* ---------------- Vẽ ---------------- */
  let built = false;
  function build() {
    document.body.classList.add('st-on');
    if (EMBED) document.body.classList.add('st-embed');
    root.innerHTML = `<div class="st${treeOn() ? '' : ' no-tree'}${ui.pv === 'off' || EMBED ? ' no-pv' : ''}" id="st" style="${ui.tw ? '--tw:' + ui.tw + 'px;' : ''}${ui.pw ? '--pw:' + ui.pw + 'px' : ''}">
      ${EMBED ? '' : '<header class="st-top" id="st-top"></header>'}
      <div class="st-body">${EMBED ? '' : `<aside class="st-tree" data-tour-at="st-tree" id="st-tree-w" aria-label="Cây nội dung"><div class="st-treeh"><b>Nội dung</b><button type="button" class="st-ib" data-sa="tree" title="Thu gọn cây" aria-label="Thu gọn cây">${I.side}</button></div><div class="st-find"><input id="st-q" class="st-in" type="search" placeholder="Tìm câu, từ, đề… (phím /)" aria-label="Tìm trong nội dung" autocomplete="off"></div><nav id="st-tree"></nav></aside><button type="button" class="st-treeopen" data-sa="tree" title="Mở cây nội dung" aria-label="Mở cây nội dung">${I.side}</button>${rz('tree', 'Kéo để đổi độ rộng cây nội dung')}`}
        <main class="st-main" id="st-main"></main>
        ${EMBED || ui.pv === 'off' ? '' : `${rz('pv', 'Kéo để đổi độ rộng khung xem trước')}<aside class="st-pv" data-tour-at="st-pv" id="st-pv">${pvHTML()}</aside>`}</div></div>`;
    pvFrame = document.getElementById('st-pvf'); pvReady = false;
    if (pvFrame) { pvFrame.addEventListener('load', () => { pvReady = true; fitPv(); pvSend(); }); fitPv(); }
    built = true;
  }
  function paintAll() {
    if (!built || !document.getElementById('st')) build();
    const main = document.getElementById('st-main'), y = main.scrollTop;
    const top = document.getElementById('st-top'); if (top) top.innerHTML = topHTML();
    const tree = document.getElementById('st-tree'); if (tree) tree.innerHTML = findQ ? findHTML() : treeHTML();
    main.innerHTML = (EMBED ? `<div class="st-embedh"><nav class="st-crumb">${crumbs()}</nav><span id="st-status" class="st-status ${status}">${stTx()}</span><button type="button" class="st-ib" data-sa="undo" ${undo.length ? '' : 'disabled'} title="Hoàn tác" aria-label="Hoàn tác">${I.undo}</button></div>` : '') + (A.rpPin ? A.rpPin() : '') + mainHTML();
    main.scrollTop = y; if (A.rpMark) A.rpMark(main);
    if (sessionStorage.getItem('itts-st-hw')) { const h = [...main.querySelectorAll('.st-card h3')].find((x) => /Bài thầy giao/.test(x.textContent)); if (h) { sessionStorage.removeItem('itts-st-hw'); setTimeout(() => { if (h.isConnected) main.scrollTop += h.getBoundingClientRect().top - main.getBoundingClientRect().top - 24; }, 60); } } /* từ Bài học viên nộp bấm link: tới thẳng thẻ */
    main.querySelectorAll('textarea.st-in').forEach((t) => { if (t.scrollHeight > t.clientHeight + 2) t.style.height = t.scrollHeight + 2 + 'px'; });
    document.title = titleNow() + ' · Soạn nội dung · The Tutors';
  }
  function paintErr() {
    const b = document.getElementById('st-errb'); if (!b) return; const n = errors().length;
    b.className = 'st-btn ' + (n ? 'warn' : 'okb'); b.innerHTML = n ? I.warn + ' ' + n + ' lỗi' : I.ok + ' Không có lỗi';
  }
  let lastArea = null;
  function render(el) {
    root = el; const prev = R; R = parse();
    const hh = A.loc.hash; if (hh !== lastHash && NARROW() && mobTree) { mobTree = false; const st0 = document.getElementById('st'); if (st0) st0.classList.add('no-tree'); }
    if (hh !== lastHash) { lastHash = hh; [...fold].forEach((k) => { if (hh === k || hh.startsWith(k + '/')) fold.delete(k); }); }
    if (!built || !document.getElementById('st')) build();
    const scrollTop = prev.area !== R.area || J(prev) === J(R);
    paintAll();
    if (!scrollTop || lastArea !== R.area) document.getElementById('st-main').scrollTop = 0;
    lastArea = R.area;
    setTimeout(findNow, 40);
    clearTimeout(pvT); if (skipGo) skipGo = false; else pvT = setTimeout(pvSend, 30);
  }

  /* ---------------- Hộp thoại nhập ---------------- */
  function modal(title, html, ok) {
    return new Promise((done) => {
      const el = document.createElement('div'); el.className = 'st-modalb';
      el.innerHTML = `<section class="st-modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header><h2>${esc(title)}</h2><button type="button" class="st-ib" data-m="0" aria-label="Đóng">${I.x}</button></header><div class="st-mbody">${html}</div><footer><button type="button" class="st-btn ghost" data-m="0">Hủy</button>${ok ? `<button type="button" class="st-btn pri" data-m="1">${esc(ok)}</button>` : ''}</footer></section>`;
      const end = (v) => { const data = v ? el : null; done(data ? { el: data, close: () => el.remove() } : null); if (!v) el.remove(); document.removeEventListener('keydown', key, true); };
      const key = (e) => { if (e.key === 'Escape') { e.stopPropagation(); end(false); } };
      el.addEventListener('click', (e) => { if (e.target === el) return end(false); const b = e.target.closest('[data-m]'); if (b) end(b.dataset.m === '1'); });
      document.addEventListener('keydown', key, true);
      document.body.appendChild(el);
      const f = el.querySelector('textarea, input, [data-m="1"]'); if (f) f.focus();
      el._refresh = null;
    });
  }

  /* ---------------- Nhập từ file / dán nhanh ---------------- */
  /* Tách văn bản / bảng thành câu hỏi: src/admin/import-parse.js (dùng chung với scripts/import-content.js) */
  const { csvRows, parseText, rowsToItems, convert, docxText, xlsxRows, TEMPLATE_CSV } = window.ITTS_PARSE;
  const TN = { card: 'Flashcard', type: 'Gõ đáp án', mc: 'Trắc nghiệm' };
  const tName = (t) => KN[t] || TN[t] || t;
  const describe = (it) => {
    if (it.t === 'card') return `<b>Flashcard</b> ${esc(it.w)} – ${esc(it.m)}`;
    if (it.spec) return `<b>${esc(tName(it.spec.kind))}</b> ${esc(it.spec.p || it.spec.s || it.spec.title || '(chưa có câu hỏi)')}${it.spec.kind === 'passage' ? ` <small>· ${(it.spec.qs || []).length} câu con</small>` : ''}`;
    const opts = (it.t === 'mc' || it.t === 'ms' || it.t === 'tf') && it.opts ? `<span class="st-iopts">${it.opts.map((o, i) => `<i class="${i === it.a || (Array.isArray(it.a) && it.a.includes(i)) ? 'ok' : ''}">${'ABCDEFGH'[i]}. ${esc(o)}</i>`).join('')}</span>` : (it.acc || []).length ? `<span class="st-iopts"><i class="ok">${esc(it.acc.join(' / '))}</i></span>` : '';
    return `<b>${esc(tName(it.t === 'tf' ? 'tf' : it.t))}</b> ${esc(it.p || it.s || '(chưa có câu hỏi)')}${it.t === 'passage' ? ` <small>· ${(it.qs || []).length} câu con</small>` : ''}${opts}`;
  };
  const warnOf = (it, imp) => {
    if (it.t === 'card') return !it.w || !it.m ? 'thiếu từ hoặc nghĩa' : '';
    if (imp !== 'page' && it.t !== 'mc') return 'chỗ này chỉ nhận câu trắc nghiệm';
    if (imp === 'page' || it.spec) { const pg = it.spec || convert(it, 'page'); const e = pageErr(pg); return e.length ? e.join(' · ') + (it.t === 'mc' && it.a < 0 ? ' (thêm * sau phương án đúng)' : '') : ''; }
    if (it.opts.length < 2) return 'cần ít nhất 2 phương án'; if (it.a < 0) return 'chưa đánh dấu đáp án đúng (thêm * sau phương án đúng)'; if ((imp === 'p1' || imp === 'pql' || imp === 'a2item') && !it.audio) return 'chưa có lời đọc'; return '';
  };
  /* Tải file mẫu CSV (mở bằng Excel / Google Sheet), BOM để Excel đọc đúng tiếng Việt */
  const dlTemplate = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + TEMPLATE_CSV], { type: 'text/csv;charset=utf-8' })); a.download = 'mau-nhap-question-template.csv'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); };
  function importDlg(p, imp, at, go) {
    const sample = `1. My sister ___ in a bank since 2019.\nA. works\nB. has worked *\nC. is working\nD. worked\nGiải thích: since + mốc thời gian → hiện tại hoàn thành.\n\n2. I usually ___ (take) the bus to work.\nĐáp án: take`;
    let items = [];
    const page = imp === 'page';
    modal('Nhập nhiều câu', `<div class="st-imp"><div><div class="st-imph"><b>Dán nội dung hoặc chọn file</b><span class="st-mute">Word, Excel, CSV, TXT${page ? ', JSON theo đặc tả' : ''}</span></div>
        <div class="st-addons"><label class="st-btn ghost sm st-file">${I.file} Chọn file…<input type="file" id="st-impf" accept=".docx,.xlsx,.csv,.tsv,.txt${page ? ',.json' : ''}" hidden></label>${page ? `<button type="button" class="st-btn ghost sm" id="st-impt">${I.dl} Tải file mẫu (CSV)</button>` : ''}</div>
        <textarea id="st-impx" class="st-in st-ta mono" rows="14" placeholder="${esc(sample)}"></textarea>
        <p class="st-hint">Văn bản: mỗi câu bắt đầu bằng số (1. 2. …), phương án A. B. C. D., đánh dấu * sau phương án đúng. Dòng “Đáp án:” cho câu gõ, “Giải thích:”, “Lời đọc:” cho câu nghe, “Câu:” cho câu cho sẵn.${page ? ' Bảng (Excel, Google Sheet): dòng đầu là tên cột như file mẫu, cột Dạng câu ghi tên dạng như Trắc nghiệm, Đúng / Sai, Điền từ. Câu thuộc một bài đọc hay bài nghe thì ghi mã của bài đó ở cột Bài mẹ. File JSON từ hệ thống khác cũng nhập được.' : ' Bảng: dòng đầu là tên cột (Câu hỏi, A, B, C, D, Đáp án, Giải thích, Lời đọc).'}</p></div>
      <div><div class="st-imph"><b id="st-impn">Chưa có câu nào</b></div><div id="st-impl" class="st-impl"></div></div></div>`, 'Thêm vào').then((res) => {
      if (!res) return;
      const ok = items.filter((it) => it.spec || it.t === 'card' || page || it.t === 'mc');
      if (!ok.length) { res.close(); return; }
      res.close(); snap();
      const arr = gv(p);
      let add = ok.map((it) => (it.spec ? it.spec : convert(it, imp)));
      /* Nhiều thẻ từ liền nhau thì gộp thành một trang Flashcard */
      if (page) { const merged = []; add.forEach((x) => { const last = merged[merged.length - 1]; if (x.kind === 'cards' && last && last.kind === 'cards') last.items.push(x.items[0]); else merged.push(x); }); add = merged; add.forEach(fixPage); }
      arr.splice(at, 0, ...add); A.toast('Đã thêm ' + add.length + ' câu');
      changed(false); A.loc.hash = go.replace('{i}', at);
    });
    const ta = document.getElementById('st-impx'), list0 = document.getElementById('st-impl'), cnt = document.getElementById('st-impn');
    const show = () => { cnt.textContent = items.length ? 'Tách được ' + items.length + ' câu · soát lại rồi bấm Thêm vào' : 'Chưa có câu nào'; list0.innerHTML = items.map((it, i) => { const w = warnOf(it, imp); return `<div class="st-iit${w ? ' w' : ''}"><span class="st-n">${i + 1}</span><div>${describe(it)}${w ? `<small>${I.warn} ${esc(w)}</small>` : ''}</div></div>`; }).join(''); };
    const fromSpecJSON = (t) => { try { const j = JSON.parse(t), L = Array.isArray(j) ? j : j.questions || [j]; if (!L.length || !L[0].question_type) return null; return A.qt.fromSpecList(L).map((x) => ({ spec: x, t: x.kind })); } catch (e) { return null; } };
    const fromText = (t) => { const js = page && /^\s*[[{]/.test(t) ? fromSpecJSON(t) : null; if (js) { items = js; return show(); } const rows = t.includes('\t') || /^[^\n]*(question template|dạng câu|câu hỏi)[^\n]*,/i.test(t) ? csvRows(t) : null, viaRows = rows && rows.length > 1 ? rowsToItems(rows) : null; items = viaRows || parseText(t); show(); };
    ta.addEventListener('input', () => fromText(ta.value));
    const tb = document.getElementById('st-impt'); if (tb) tb.addEventListener('click', dlTemplate);
    document.getElementById('st-impf').addEventListener('change', async (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      try {
        const ext = (f.name.split('.').pop() || '').toLowerCase(), buf = await f.arrayBuffer();
        if (ext === 'docx') { const t = await docxText(buf); ta.value = t; items = parseText(t); }
        else if (ext === 'xlsx') { const rows = await xlsxRows(buf); const it = rowsToItems(rows); if (!it) throw new Error('Dòng đầu trang tính cần tên cột như file mẫu'); items = it; ta.value = rows.map((r) => r.join('\t')).join('\n'); }
        else { const t = new TextDecoder().decode(buf).replace(/^\ufeff/, ''); ta.value = t; return fromText(t); }
        show();
      } catch (er) { A.toast('Không đọc được file: ' + (er.message || er)); }
    });
  }

  /* ---------------- Sự kiện ---------------- */
  const pj = (s) => JSON.parse(s);
  const goTo = (tpl, i) => { if (tpl) A.loc.hash = tpl.replace('{i}', i); else changed(true); };
  function onInput(e) {
    if (e.target && e.target.id === 'st-q') { findQ = e.target.value; const tree = document.getElementById('st-tree'); if (tree) tree.innerHTML = findQ ? findHTML() : treeHTML(); return; }
    const t = e.target;
    if (!t.closest || !t.closest('#st')) return;
    if (t.dataset.ord) {
      const p = pj(t.dataset.ord), pg = gv(p), raw = t.value.trim();
      const same0 = (raw.includes('/') ? raw.split('/').map((x) => x.trim()).filter(Boolean) : raw.split(/\s+/).filter(Boolean)).join(' ') === String(pg.a || '').trim(); if (same0) return;
      if (Date.now() - lastIn > 1200) snap(); lastIn = Date.now();
      const ch = raw ? (raw.includes('/') ? raw.split('/').map((x) => x.trim()).filter(Boolean) : raw.split(/\s+/)) : [];
      pg.a = ch.join(' '); const ix = shuffled(ch.length, pg.a); pg.bank = ix.map((i) => ch[i]);
      const bank = t.closest('.st-fields').querySelector('.st-bank'); if (bank) bank.innerHTML = pg.bank.map((b) => `<span>${esc(b)}</span>`).join('') || '<i class="st-mute">Chưa có</i>';
      return changed(false);
    }
    if (!t.dataset.sp) return;
    const p = pj(t.dataset.sp), ty = t.dataset.ty;
    let v = t.value;
    if (ty === 'n') { if (v === '' || isNaN(+v)) return; v = +v; }
    if (gv(p) === undefined && (v === '' || (ty === 'n' && v === 0))) return;
    if (ty === 'lines') v = v.split('\n').map((x) => x.trim()).filter(Boolean);
    if (ty === 'bar') v = v.split('|').map((x) => x.trim()).filter((x, i, a) => x || a.length === 1);
    if (t.tagName === 'SELECT' && typeof gv(p) === 'number') v = +v;
    if (Date.now() - lastIn > 1200) snap(); lastIn = Date.now();
    sv(p, v);
    if (QXS) QXS.typing(true); fixAround(p); if (QXS) QXS.typing(false);
    if (t.tagName === 'TEXTAREA') { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; }
    changed(t.tagName === 'SELECT');
  }
  function onChange(e) {
    const t = e.target;
    if (!t.closest || !t.closest('#st')) return;
    if (t.dataset.sans && t.type === 'radio') { snap(); sv(pj(t.dataset.sans), +t.value); return changed(true); }
    /* Rời ô câu có chỗ trống / đoạn chạm chọn từ / ô gây nhiễu: vẽ lại bảng đáp án và phần xem trước */
    if (t.dataset.sp && t.tagName !== 'SELECT') { const pth = pj(t.dataset.sp), last = pth[pth.length - 1], par = gv(pth.slice(0, -1)); if ((last === 's' && par && ['fill', 'dd', 'hot'].includes(par.kind)) || pth[pth.length - 2] === 'dist') return changed(true); if (QXS && QXS.redraw(pth)) { fixAround(pth); return changed(true); } }
    if (t.dataset.sbool) { snap(); sv(pj(t.dataset.sbool), t.value === '1'); return changed(true); }
    if (t.dataset.smulti) { snap(); const ap = pj(t.dataset.smulti), cur = (gv(ap) || []).filter((x) => x !== +t.value); if (t.checked) cur.push(+t.value); sv(ap, cur.sort((x, y) => x - y)); return changed(true); }
    if (t.dataset.subkind) {
      const cp = pj(t.dataset.subkind), old = gv(cp), nw = SUBTPL(t.value); snap();
      ['p', 'ex', 'para', 'audio'].forEach((f) => { if (old[f] !== undefined) nw[f] = old[f]; });
      if (old.s !== undefined && nw.s !== undefined) nw.s = old.s;
      if (Array.isArray(old.opts) && Array.isArray(nw.opts)) { nw.opts = old.opts; nw.a = t.value === 'ms' ? [typeof old.a === 'number' ? old.a : 0] : typeof old.a === 'number' ? old.a : 0; }
      const lost = Array.isArray(old.opts) && !Array.isArray(nw.opts) && old.opts.some((x) => String(x).trim()) || (!blankS(old.s) && nw.s === undefined) || (typeof old.a === 'string' && !blankS(old.a) && typeof nw.a !== 'string');
      if (cp[cp.length - 1] === 'ask') delete gv(cp.slice(0, -1)).goBy; /* video tương tác: đường rẽ theo phương án cũ không còn đúng */
      fixPage(nw); sv(cp, nw); changed(true); if (lost) A.toast('Đã đổi sang ' + KN[t.value] + ', phương án và đáp án cũ không dùng được nữa. Bấm Hoàn tác nếu muốn lấy lại.'); return;
    }
    if (t.dataset.kind) {
      const p = pj(t.dataset.kind), old = gv(p), nk = t.value, nw = make(nk);
      const keep = ['instr', 'p', 's', 'ex', 'opts', 'a', 'pic', 'audio', 'img', 'passage', 'para', 'acc', 'blanks', 'dist'].filter((k) => old[k] !== undefined && nw[k] !== undefined && !(k === 'a' && (typeof old.a !== typeof nw.a || Array.isArray(old.a) !== Array.isArray(nw.a))) && !(k === 'blanks' && old.kind !== nk) && !(k === 'instr' && TPL[old.kind] && old.instr === TPL[old.kind]().instr));
      if (nk === 'ms' && typeof old.a === 'number' && Array.isArray(old.opts)) nw.a = [old.a];
      if (nk === 'mc' && Array.isArray(old.a)) nw.a = old.a[0] || 0;
      if (nk === 'passage' && ['mc', 'ms', 'tf', 'fill', 'dd', 'open', 'hot'].includes(old.kind)) { const c = clone(old); delete c.instr; nw.qs = [c]; }
      const lost = Object.keys(old).filter((k) => !['kind', 'type', 'ro', 'a'].includes(k) && !keep.includes(k) && J(old[k]) !== J(TPL[kindOf(old)] ? TPL[kindOf(old)]()[k] : undefined) && String(old[k]).trim());
      const go = () => { snap(); keep.forEach((k) => { nw[k] = old[k]; }); if (nk === 'tf' && !nw.s && old.p && old.p !== 'Đúng hay sai?') { nw.s = old.p; nw.p = 'Đúng hay sai?'; } if (nk === 'tf' && Array.isArray(old.opts) && typeof old.a === 'number') nw.a = old.a === 0; fixPage(nw); sv(p, nw); changed(true); A.toast('Đã đổi sang ' + KN[nk] + '. Bấm Hoàn tác nếu muốn quay lại.'); };
      if (!lost.length) return go();
      A.dialog({ title: 'Đổi sang ' + KN[nk] + '?', html: `<p class="muted">Giữ lại: ${esc(keep.map((k) => ({ instr: 'hướng dẫn', p: 'câu hỏi', s: 'câu cho sẵn', ex: 'giải thích', opts: 'phương án', a: 'đáp án', pic: 'hình', audio: 'đoạn ghi âm', passage: 'bài đọc' }[k])).join(', ') || 'không có')}.<br>Bỏ đi: ${esc(lost.map((k) => ({ items: 'thẻ từ', pairs: 'các cặp', lines: 'lời thoại', rows: 'bảng', head: 'tên cột', title: 'tiêu đề bảng', note: 'ghi chú', acc: 'đáp án chấp nhận', bank: 'ô chữ', q: 'câu hỏi nói', sample: 'bài mẫu', checks: 'tiêu chí', prompt: 'đề viết', opts: 'phương án', p: 'câu hỏi', s: 'câu cho sẵn' }[k] || k)).join(', '))}.<br>Có thể bấm Hoàn tác sau khi đổi.</p>`, ok: 'Đổi dạng', cancel: 'Giữ nguyên', cls: 'dlg-sm' }).then((ok) => { if (ok) go(); else t.value = kindOf(old); });
    }
  }
  /* Menu "+ Thêm": đặt cố định theo nút, luôn nằm trọn trong cột soạn (không đè khung xem trước), không vượt mép màn hình */
  function placeMenu(btn, m) {
    if (!m) return;
    /* Đo theo px trang (chia A.zf() khi trang thu cỡ hiển thị bằng zoom) để ghi vào style */
    const z = A.zf ? A.zf() : 1, px = (b) => ({ left: b.left / z, right: b.right / z, top: b.top / z, bottom: b.bottom / z }), innerWidth = window.innerWidth / z, innerHeight = window.innerHeight / z;
    const r = px(btn.getBoundingClientRect()), col = px((btn.closest('.st-card, .st-cardw, section') || document.body).getBoundingClientRect()), pad = 8;
    const left0 = Math.max(col.left, pad), right0 = Math.min(col.right, innerWidth - pad), w = Math.min(360, right0 - left0);
    m.style.position = 'fixed'; m.style.width = w + 'px';
    m.style.left = Math.max(left0, Math.min(r.left, right0 - w)) + 'px';
    const below = innerHeight - r.bottom - pad - 6, above = r.top - pad - 6, up = below < 260 && above > below;
    m.style.maxHeight = Math.max(180, Math.min(480, up ? above : below)) + 'px';
    m.style.top = up ? 'auto' : r.bottom + 6 + 'px'; m.style.bottom = up ? innerHeight - r.top + 6 + 'px' : 'auto';
  }
  /* Cuộn hay đổi cỡ cửa sổ thì đóng menu để không lơ lửng sai chỗ */
  ['scroll', 'resize'].forEach((ev) => addEventListener(ev, (e) => { if (e.target && e.target.closest && e.target.closest('.st-menu')) return; document.querySelectorAll('.st-add.open').forEach((x) => x.classList.remove('open')); }, true));
  function onClick(e) {
    if (!e.target.closest || !e.target.closest('#st, .st-modalb')) return;
    if (NARROW() && mobTree && !e.target.closest('.st-tree, [data-sa=tree]')) { mobTree = false; document.getElementById('st').classList.add('no-tree'); }
    const hit = e.target.closest('a.st-hit[data-find]'); if (hit) { try { sessionStorage.setItem('st-find', hit.dataset.find); } catch (er) { /* bỏ qua */ } if (hit.getAttribute('href') === A.loc.hash) { e.preventDefault(); findNow(); } if (NARROW()) { mobTree = false; document.getElementById('st').classList.add('no-tree'); } return; }
    const gn = e.target.closest('.st-tn[data-grp]');
    if (gn) {
      e.preventDefault(); const g = gn.dataset.grp, kind = gn.dataset.kind, gk = gn.dataset.gk, was = curGroup(kind);
      if (was === g && (e.target.closest('.st-tw') || A.loc.hash === gn.getAttribute('href'))) { if (fold.has(gk)) fold.delete(gk); else fold.add(gk); }
      else fold.delete(gk);
      ui[kind + 'c'] = g; saveUI();
      if (A.loc.hash !== gn.getAttribute('href')) A.loc.hash = gn.getAttribute('href'); else render(root);
      return;
    }
    const pcl = e.target.closest('[data-pc]'); if (pcl) { ui.pc = pcl.dataset.pc; saveUI(); }
    const fn = e.target.closest('.st-tn[data-fold]');
    if (fn && (e.target.closest('.st-tw') || fn.getAttribute('href') === A.loc.hash)) {
      e.preventDefault(); const k = fn.dataset.fold; if (fold.has(k)) fold.delete(k); else fold.add(k);
      const tree = document.getElementById('st-tree'); if (tree) { tree.innerHTML = treeHTML(); const f = tree.querySelector(`[data-fold="${k}"]`); if (f) f.focus(); } return;
    }
    const tog = e.target.closest('[data-tog]'); if (tog) { const el = document.getElementById(tog.dataset.tog); if (el) el.hidden = !el.hidden; return; }
    const menu = e.target.closest('[data-menu]'); document.querySelectorAll('.st-add.open').forEach((x) => { if (!menu || x !== menu.parentElement) x.classList.remove('open'); });
    if (menu) { const w = menu.parentElement; w.classList.toggle('open'); if (w.classList.contains('open')) placeMenu(menu, w.querySelector('.st-menu')); return; }
    const b = e.target.closest('[data-sa]'); if (!b || b.disabled) return;
    const a = b.dataset.sa, box = b.closest('.st-sacts'), d = Object.assign({}, box ? box.dataset : {}, b.dataset);
    const p = d.sp ? pj(d.sp) : null, i = d.i != null ? +d.i : null;
    if (a === 'undo') return restore(undo, redo);
    if (a === 'redo') return restore(redo, undo);
    if (a === 'tree') { if (NARROW()) mobTree = !treeOn(); else { ui.tree = !ui.tree; saveUI(); } document.getElementById('st').classList.toggle('no-tree', !treeOn()); return setTimeout(fitPv, 260); }
    if (a === 'pv') { ui.pv = d.v; saveUI(); built = false; return render(root); }
    if (a === 'pvreload') { if (pvFrame) { pvReady = false; pvFrame.src = PV_URL + '?pv=1&r=' + Date.now() + goNow().hash; } return; }
    if (a === 'errs') return showErrs();
    if (a === 'set') { snap(); sv(p, pj(d.val)); return changed(true); }
    if (a === 'ttsplay') { const t = gv(p); if (!t || !String(t).trim()) return A.toast('Chưa có chữ để đọc.'); if (A.tts.speaking) { A.tts.stop(); return; } if (!A.tts.play(String(t))) A.toast('Trình duyệt này chưa hỗ trợ đọc to.'); return; }
    if (a === 'ttsfill') { const src = String(gv(pj(d.from)) || '').replace(/\{\{[^}]*\}\}/g, '…').replace(/\[\[|\]\]/g, '').trim(); if (!src) return A.toast('Câu đang trống, soạn câu trước rồi bấm lại.'); snap(); sv(p, src); changed(true); A.tts.play(src); return; }
    if (a === 'addsub') { snap(); const arr = gv(p); arr.push(SUBTPL(d.k)); return changed(true); }
    if (a === 'mvsub') { const arr = gv(p), j = i + +d.d; if (j < 0 || j >= arr.length) return; snap(); [arr[i], arr[j]] = [arr[j], arr[i]]; return changed(true); }
    if (a === 'setv') { snap(); sv(p, pj(d.val)); return changed(true); }
    if (a === 'unset') { snap(); const par = gv(p.slice(0, -1)); delete par[p[p.length - 1]]; return changed(true); }
    if (a === 'addrow') { snap(); const arr = gv(p); arr.push(pj(d.blank)); fixAround(p); changed(true); const ins = document.querySelectorAll(`[data-dnd='${CSS.escape(J(p))}'] .st-in`); return; }
    if (a === 'rm') { snap(); gv(p).splice(i, 1); if (QXS) QXS.moved(p, i, -1); fixAround(p); return changed(true); }
    if (a === 'rmopt') { snap(); const arr = gv(p), ap = pj(d.ap), cur = gv(ap); arr.splice(i, 1); if (TV) TV.opts(p, i); if (cur === i) sv(ap, 0); else if (cur > i) sv(ap, cur - 1); return changed(true); }
    if (a === 'addcol') { snap(); const pg = gv(p); { const w = Math.max(pg.head.length, ...pg.rows.map((r) => r.length)) + 1; while (pg.head.length < w) pg.head.push(''); pg.rows.forEach((r) => { while (r.length < w) r.push(''); }); } return changed(true); }
    if (a === 'delcol') { snap(); const pg = gv(p); pg.head.splice(i, 1); pg.rows.forEach((r) => r.splice(i, 1)); fixAround(p); return changed(true); }
    if (a === 'pastelines' || a === 'pastegrid') {
      const cols = d.cols ? pj(d.cols) : null;
      modal(a === 'pastegrid' ? 'Dán nhiều dòng' : 'Dán nhiều dòng', `<p class="st-hint">${cols ? 'Mỗi dòng một mục. Các cột cách nhau bằng phím Tab (dán thẳng từ Excel/Google Sheet) hoặc dấu |. Ví dụ: <code>get up | thức dậy | I get up at 6.</code>' : 'Mỗi dòng một mục.'}</p><textarea id="st-pastex" class="st-in st-ta mono" rows="12"></textarea>`, 'Thêm vào').then((res) => {
        if (!res) return; const v = res.el.querySelector('#st-pastex').value; res.close();
        const lines = v.replace(/\r/g, '').split('\n').filter((x) => x.trim()); if (!lines.length) return;
        snap(); const arr = gv(p);
        lines.forEach((l) => { if (!cols) arr.push(l.trim()); else { const cells = l.includes('\t') ? l.split('\t') : l.split('|'); arr.push(cols.map((c, j) => (c === 'bar' ? String(cells[j] || '').split('/').map((x) => x.trim()).filter(Boolean) : String(cells[j] || '').trim()))); } });
        fixAround(p); changed(true); A.toast('Đã thêm ' + lines.length + ' dòng');
      });
      return;
    }
    if (a === 'add') { snap(); const arr = gv(p), item = make(d.tpl, p); if (item && typeof item === 'object' && !Array.isArray(item)) fixPage(item); arr.push(item); changed(false); b.closest('.st-add') && b.closest('.st-add').classList.remove('open'); return goTo(d.go, arr.length - 1); }
    if (a === 'dup') { snap(); const arr = gv(p), cp = clone(arr[i]); if (cp && cp.id !== undefined) cp.id = cp.id + '-ban-sao'; arr.splice(i + 1, 0, cp); changed(false); return goTo(d.go, i + 1); }
    if (a === 'mv') { const j = i + +d.d, arr = gv(p); if (j < 0 || j >= arr.length) return; snap(); [arr[i], arr[j]] = [arr[j], arr[i]]; changed(false); return goTo(d.go, j); }
    if (a === 'del') {
      const arr = gv(p);
      return A.dialog({ title: 'Xóa ' + (d.one || 'mục') + ' ' + (i + 1) + '?', html: '<p class="muted">Có thể bấm Hoàn tác ngay sau khi xóa.</p>', ok: 'Xóa', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; snap(); arr.splice(i, 1); changed(false); goTo(d.go, Math.max(0, Math.min(i, arr.length - 1))); });
    }
    if (a === 'moveto') return moveTo(p, i);
    if (a === 'import') { const arr = gv(p); return importDlg(p, d.imp, i != null ? i + 1 : arr.length, d.go); }
    /* Xóa hàng loạt: hộp xác nhận ghi rõ số mục, xóa xong vẫn bấm Hoàn tác được */
    const bulk = (title, html, ok, run) => A.dialog({ title, html: html + '<p class="muted">Có thể bấm Hoàn tác ngay sau khi xóa.</p>', ok, cancel: 'Hủy', cls: 'dlg-sm' }).then((y) => { if (!y) return; snap(); run(); changed(true); });
    const pgN = (S0) => (S0 && S0.parts ? S0.parts.reduce((t, P) => t + ((P && P.pages) || []).length, 0) : 0);
    if (a === 'clrpages') { const arr = gv(JSON.parse(d.p)); if (!Array.isArray(arr) || !arr.length) return; return bulk('Xóa toàn bộ ' + arr.length + ' hoạt động của phần này?', '<p>Phần vẫn giữ lại, chỉ trống hoạt động.</p>', 'Xóa ' + arr.length + ' hoạt động', () => { arr.splice(0); A.loc.hash = d.go; }); }
    if (a === 'clrparts') { const arr = gv(JSON.parse(d.p)); if (!Array.isArray(arr) || !arr.length) return; const n = arr.reduce((t, P) => t + ((P && P.pages) || []).length, 0); return bulk('Xóa toàn bộ ' + arr.length + ' phần của bài này?', '<p>Gồm ' + n + ' hoạt động. Thông tin bài (tên, trọng tâm, tự đánh giá) vẫn giữ.</p>', 'Xóa ' + arr.length + ' phần', () => { arr.splice(0); A.loc.hash = d.go; }); }
    if (a === 'curpaste') return curPaste(d.cid);
    if (a === 'curshow') { const c = W.COURSES.find((x) => x.id === d.cid); if (!c) return; if (c.draft && !curN(c)) return A.toast('Bạn nhập các bài trước nhé.');
      snap(); if (c.draft) delete c.draft; else c.draft = true; changed(true); const st = curState(c); return A.toast(c.draft ? 'Đã ẩn. Bấm Xuất bản để áp dụng trên app' : st[0] ? 'Đã bật. Bấm Xuất bản để học viên thấy' : 'Đã bật, nhưng ' + st[1].replace(/^\d+ bài(?: học)?, /, ''), 'ok'); }
    if (a === 'curcls') { const CL = W.GOAL.classes = W.GOAL.classes || [], i0 = CL.findIndex((x) => x && x.cid === d.cid); if ((i0 >= 0) === !!d.on) return; snap(); if (d.on) CL.push({ cid: d.cid, selfMin: 45, fee: 0 }); else CL.splice(i0, 1); changed(true); return; }
    if (a === 'curnew') { const b0 = W.COURSES.find((x) => x.id === d.cid); if (!b0) return; let id = b0.id + (d.sp1 === 'rush' ? '-captoc' : '-nhanh'); while (W.COURSES.some((x) => x.id === id)) id += '2';
      snap(); const c = Object.assign(clone(b0), { id, altOf: b0.id, speed: d.sp1, draft: true, lvlLabel: spName(d.sp1), title: (b0.title || b0.exam + ' ' + b0.target) + ' ' + spName(d.sp1).toLowerCase(), sessions: 0, owned: false, content: false }); ['openDate', 'way', 'fit', 'short', 'why'].forEach((k) => { c[k] = ''; });
      W.COURSES.splice(W.COURSES.indexOf(b0) + 1, 0, c); W.SYLLABUS[id] = []; if (W.COURSE_INFO && W.COURSE_INFO[b0.id]) W.COURSE_INFO[id] = clone(W.COURSE_INFO[b0.id]); changed(false); A.loc.hash = H.k(id); return; }
    if (a === 'clrses') {
      const cid = d.cid, rows = syl(cid), main = cid === MAIN(), ss = main ? W.VSTEP_SESSIONS : (Array.isArray(CSO()[cid]) ? CSO()[cid] : []), n = ss.reduce((t, S0) => t + pgN(S0), 0);
      return bulk('Xóa toàn bộ ' + rows.length + ' bài học của khóa ' + esc(cshort(cid)) + '?', '<p>Xóa cả lộ trình ' + rows.length + ' bài học và nội dung ' + ss.length + ' bài đã soạn (' + n + ' hoạt động). Khóa vẫn giữ lại.</p>', 'Xóa ' + rows.length + ' bài học', () => { rows.splice(0); ss.splice(0); A.loc.hash = H.k(cid); });
    }
    if (a === 'delcourse') {
      const cid = d.cid, ci = W.COURSES.findIndex((c) => c.id === cid); if (ci < 0) return;
      if (cid === MAIN()) return A.dialog({ title: 'Không xóa được khóa chính', html: '<p>' + esc(cshort(cid)) + ' là khóa chính của app (học viên vào học mặc định). Muốn xóa, hãy đổi khóa chính sang khóa khác trước ở Thông tin khóa &amp; kỳ thi.</p>', ok: 'Đã hiểu', cls: 'dlg-sm' });
      const rows = syl(cid), ss = Array.isArray(CSO()[cid]) ? CSO()[cid] : [], n = ss.reduce((t, S0) => t + pgN(S0), 0);
      const tn = W.PRACTICE.filter((t) => t && t.course === cid).length + W.MOCKS.filter((t) => t && t.course === cid).length;
      return bulk('Xóa khóa ' + esc(cshort(cid)) + '?', '<p>Khóa biến mất khỏi app và trình soạn, cùng lộ trình ' + rows.length + ' bài học và nội dung ' + ss.length + ' bài đã soạn (' + n + ' hoạt động).' + (tn ? ' ' + tn + ' đề luyện tập / thi thử gắn khóa này vẫn giữ, chuyển về nhóm theo trình độ.' : '') + '</p>', 'Xóa khóa', () => {
        W.COURSES.splice(ci, 1); delete W.SYLLABUS[cid]; delete CSO()[cid];
        [W.PRACTICE, W.MOCKS].forEach((arr) => arr.forEach((t) => { if (t && t.course === cid) delete t.course; }));
        A.loc.hash = H.k();
      });
    }
    if (a === 'addses') {
      snap(); const rows = syl(d.cid), no = rows.length ? Math.max(...rows.map((x) => +x[0] || 0)) + 1 : 1;
      rows.push([no, 'Bài mới', '', 'learn']); changed(false); A.loc.hash = H.k(d.cid, rows.length - 1); return;
    }
    if (a === 'mkses') {
      const rows = syl(d.cid), row = rows[i]; if (!row) return; snap();
      const main = d.cid === MAIN(), ids = allSesIds(), co = W.COURSES.find((x) => x.id === d.cid) || {};
      let id = main ? 'v' + row[0] : d.cid + '-' + row[0]; while (ids.includes(id)) id += 'b';
      const P5 = PARTS5.map(([key, name]) => [key, key === 'exam' ? (co.exam || name) : name]);
      const parts = (d.m === '1' && !main ? [isVid(co) ? PARTSV[0] : ['part', 'Phần 1']] : isVid(co) ? PARTSV : P5).map(([key, name, k]) => ({ key, name, title: '', mins: 15, tips: [], pages: [TPL[k || 'mc']()] }));
      const S1 = { id, no: row[0], title: row[1] || 'Bài mới', sub: '', mins: 90, focus: [], parts, self: [] };
      if (main) { W.VSTEP_SESSIONS.push(S1); changed(false); A.loc.hash = H.k(d.cid, W.VSTEP_SESSIONS.length - 1, 0, 0); return; }
      const C = CSO(), arr = (C[d.cid] = Array.isArray(C[d.cid]) ? C[d.cid] : []);
      let at = arr.findIndex((x) => x && +x.no > +row[0]); if (at < 0) at = arr.length; arr.splice(at, 0, S1);
      changed(false); A.loc.hash = H.k(d.cid, i, 0, 0); return;
    }
    if (a === 'delrow') {
      const own = d.cid !== MAIN() && sesAt(d.cid, i).sp;
      return A.dialog({ title: 'Xóa bài học khỏi lộ trình?', html: '<p class="muted">' + (own ? 'Nội dung của bài này cũng bị xóa. ' : '') + 'Có thể bấm Hoàn tác ngay sau khi xóa.</p>', ok: 'Xóa', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; snap(); if (own) CSO()[d.cid].splice(own[2], 1); syl(d.cid).splice(i, 1); changed(false); A.loc.hash = H.k(d.cid); });
    }
    if (a === 'addtest') { snap(); const t = PTPL[d.sk](); const cg = d.cid != null ? d.cid : curGroup('p'); if (cg) { t.course = cg; const co = W.COURSES.find((c) => c.id === cg); if (co && /^(A2|B1|B2|C1)$/.test(co.target)) t.level = co.target; } t.id = uniq(W.PRACTICE, d.sk); W.PRACTICE.push(t); changed(false); A.loc.hash = H.l(d.sk, W.PRACTICE.length - 1); return; }
    if (a === 'duptest') { snap(); const t = clone(W.PRACTICE[i]); t.id = uniq(W.PRACTICE, t.skill); t.title += ' (bản sao)'; W.PRACTICE.splice(i + 1, 0, t); changed(false); A.loc.hash = H.l(t.skill, i + 1); return; }
    if (a === 'deltest') { const t = W.PRACTICE[i]; return A.dialog({ title: 'Xóa đề “' + esc(t.title) + '”?', html: '<p class="muted">Có thể bấm Hoàn tác ngay sau khi xóa.</p>', ok: 'Xóa đề', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; snap(); W.PRACTICE.splice(i, 1); changed(false); A.loc.hash = H.l(t.skill); }); }
    if (a === 'addmock') { snap(); const t = d.k === 'a2' ? { id: '', no: 0, level: 'A2', title: 'Đề A2 mới', theme: '', secs: [{ k: 'reading', mins: 40, parts: [A2PT[0][2]()] }, { k: 'listening', mins: 25, plays: 2, parts: [A2PT[1][2]()] }, { k: 'writing', mins: 35, parts: [A2PT[7][2]()] }] } : MTPL(); t.id = uniq(W.MOCKS, 'mock'); t.no = W.MOCKS.length + 1; { const cg = d.cid != null ? d.cid : curGroup('m'); if (cg) t.course = cg; } W.MOCKS.push(t); changed(false); A.loc.hash = H.t(W.MOCKS.length - 1); return; }
    if (a === 'dupmock') { snap(); const t = clone(W.MOCKS[i]); t.id = uniq(W.MOCKS, 'mock'); t.no = W.MOCKS.length + 1; t.title += ' (bản sao)'; W.MOCKS.push(t); changed(false); A.loc.hash = H.t(W.MOCKS.length - 1); return; }
    if (a === 'delmock') { const t = W.MOCKS[i]; return A.dialog({ title: 'Xóa “' + esc(t.title) + '”?', html: '<p class="muted">Có thể bấm Hoàn tác ngay sau khi xóa.</p>', ok: 'Xóa đề', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; snap(); W.MOCKS.splice(i, 1); changed(false); A.loc.hash = H.t(); }); }
    if (a === 'adda2sec') { const T = W.MOCKS[i], have = T.secs.map((s) => s.k), apt = String(T.exam || '').toUpperCase() === 'APTIS', k = (apt ? ['core', 'reading', 'listening', 'writing', 'speaking'] : ['reading', 'listening', 'writing']).find((x) => !have.includes(x)); if (!k) return A.toast(apt ? 'Đề APTIS đã đủ 5 phần' : 'Đề A2 đã đủ Đọc, Nghe, Viết'); snap(); T.secs.push({ k, mins: 30, parts: [k === 'writing' ? A2PT[7][2]() : k === 'speaking' ? A2PT[8][2]() : k === 'listening' ? A2PT[1][2]() : k === 'core' ? Object.assign(A2PT[0][2](), { text: undefined }) : A2PT[0][2]()] }); changed(false); A.loc.hash = H.t(i, T.secs.length - 1); return; }
    if (a === 'dela2sec') { const T = W.MOCKS[R.mi]; return A.dialog({ title: 'Xóa kỹ năng này khỏi đề?', html: '<p class="muted">Có thể bấm Hoàn tác ngay sau khi xóa.</p>', ok: 'Xóa', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; snap(); T.secs.splice(i, 1); changed(false); A.loc.hash = H.t(R.mi); }); }
  }
  function fixAround(p) { const pgi = p.indexOf('pages'), qi = p[0] === 'PRACTICE' || (p[0] === 'MOCKS' && p.includes('parts')) ? p.indexOf('qs') : -1; if (pgi > 0) fixPage(gv(p.slice(0, pgi + 2))); else if (qi > 0 && p.length > qi + 1) { const q = gv(p.slice(0, qi + 2)); if (q && q.kind) fixPage(q); } }
  /* Chuyển hoạt động sang phần/buổi khác */
  function moveTo(p, i) {
    const r = R; if (r.area !== 'khoa-hoc') return;
    const opts = []; sessionsOf(r.cid).forEach((S0, si) => S0 && S0.parts.forEach((P, pi) => { if (si === r.si && pi === r.pi) return; opts.push([si, pi, `Bài ${S0.no} · Phần ${pi + 1} · ${P.name || ''} (${soCau(P)})`, S0]); }));
    if (!opts.length) return A.toast('Chưa có phần nào khác để chuyển tới.');
    modal('Chuyển ' + tenMuc({ pages: gv(p) }).toLowerCase() + ' ' + (i + 1) + ' sang…', `<div class="st-mvl">${opts.map((o, k) => `<label class="st-mvo"><input type="radio" name="st-mv" value="${k}"${k === 0 ? ' checked' : ''}><span>${esc(o[2])}</span></label>`).join('')}</div><p class="st-hint">Câu được thêm vào cuối phần đích.</p>`, 'Chuyển').then((res) => {
      if (!res) return; const k = +(res.el.querySelector('input[name=st-mv]:checked') || {}).value; res.close(); const o = opts[k]; if (!o) return;
      snap(); const pg = gv(p).splice(i, 1)[0], dst = o[3].parts[o[1]].pages; dst.push(pg); changed(false);
      A.toast('Đã chuyển sang Bài học ' + o[3].no + ' · Phần ' + (o[1] + 1)); A.loc.hash = H.k(r.cid, o[0], o[1], dst.length - 1);
    });
  }
  function showErrs() {
    const L = errors();
    modal(L.length ? L.length + ' lỗi cần sửa' : 'Không có lỗi', L.length ? `<p class="st-hint">Nháp vẫn được lưu bình thường. Hết lỗi mới xuất bản được cho học viên.</p><ul class="st-errl">${L.slice(0, 200).map((e) => `<li><a href="${e.href}" data-m="0"><b>${esc(e.where)}</b><span>${esc(e.m)}</span>${I.chev}</a></li>`).join('')}</ul>` : `<p class="st-hint">${I.ok} Mọi hoạt động, câu hỏi đều đủ thông tin. Có thể xuất bản.</p>`, null);
  }
  /* Kéo thả để đổi thứ tự trong dải, danh sách, bảng */
  let drag = null;
  function onDragStart(e) {
    const it = e.target.closest && e.target.closest('[data-di]'); const box = it && it.parentElement.closest('[data-dnd]');
    if (!it || !box || !e.target.closest('#st')) return;
    if (!it.matches('a.st-tile, a.st-ses') && !e.target.closest('.st-grip')) return;
    drag = { box, path: box.dataset.dnd, from: +it.dataset.di };
    e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', 'x'); } catch (err) { /* bỏ qua */ }
    it.classList.add('st-dragging');
  }
  function onDragOver(e) { if (!drag) return; const it = e.target.closest && e.target.closest('[data-di]'); if (!it || it.parentElement.closest('[data-dnd]') !== drag.box) return; e.preventDefault(); document.querySelectorAll('.st-over').forEach((x) => x.classList.remove('st-over')); it.classList.add('st-over'); }
  function onDrop(e) {
    if (!drag) return; const it = e.target.closest && e.target.closest('[data-di]');
    document.querySelectorAll('.st-over,.st-dragging').forEach((x) => x.classList.remove('st-over', 'st-dragging'));
    const dg = drag; drag = null;
    if (!it || it.parentElement.closest('[data-dnd]') !== dg.box) return; e.preventDefault();
    const to = +it.dataset.di; if (to === dg.from) return;
    const p = pj(dg.path), arr = gv(p); snap();
    const [x] = arr.splice(dg.from, 1); arr.splice(to, 0, x); if (TV) TV.opts(p, dg.from, to); if (QXS) QXS.moved(p, dg.from, to);
    /* Đáp án đúng đi theo phương án khi kéo đổi thứ tự */
    const ans = dg.box.dataset.sans; if (ans) { const ap = pj(ans), cur = gv(ap); if (cur === dg.from) sv(ap, to); else if (dg.from < cur && to >= cur) sv(ap, cur - 1); else if (dg.from > cur && to <= cur) sv(ap, cur + 1); }
    fixAround(p);
    const go = dg.box.dataset.go; changed(!go);
    if (go) { const cur = A.loc.hash, sel = R.area === 'khoa-hoc' ? R.gi : null; A.loc.hash = go.replace('{i}', to); if (cur === A.loc.hash || sel == null) changed(true); }
  }
  function onDragEnd() { drag = null; document.querySelectorAll('.st-over,.st-dragging').forEach((x) => x.classList.remove('st-over', 'st-dragging')); }
  function onKey(e) {
    if (!document.body.classList.contains('st-on')) return;
    const inField = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName);
    if (e.key === '/' && !inField && !EMBED) { const qi = document.getElementById('st-q'); if (qi) { e.preventDefault(); if (NARROW()) { mobTree = true; document.getElementById('st').classList.remove('no-tree'); } else if (!ui.tree) { ui.tree = true; saveUI(); document.getElementById('st').classList.remove('no-tree'); } qi.focus(); qi.select(); } return; }
    if (e.key === 'Escape' && document.activeElement && document.activeElement.id === 'st-q') { const qi = document.activeElement; qi.value = ''; findQ = ''; const tree = document.getElementById('st-tree'); if (tree) tree.innerHTML = treeHTML(); qi.blur(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !inField) { e.preventDefault(); return e.shiftKey ? restore(redo, undo) : restore(undo, redo); }
  }

  let wired = false;
  function wire() {
    if (wired) return; wired = true;
    document.addEventListener('input', onInput);
    document.addEventListener('change', onChange);
    document.addEventListener('click', onClick);
    document.addEventListener('dragstart', onDragStart);
    document.addEventListener('dragover', onDragOver);
    document.addEventListener('drop', onDrop);
    document.addEventListener('dragend', onDragEnd);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', fitPv);
    document.addEventListener('pointerdown', rzDown);
    document.addEventListener('dblclick', (e) => { const h = e.target.closest && e.target.closest('[data-rz]'); if (h) { rzSet(h.dataset.rz, null); saveUI(); } });
    document.addEventListener('keydown', (e) => { if (rzKey(e)) e.stopPropagation(); }, true);
  }

  A.studio = {
    render(el) { wire(); if (el !== root) built = false; render(el); },
    errors,
    /* Cho trang Khóa học của admin (admin.js › coursePage): số buổi có nội dung, đề gắn với khóa, link mở trình soạn */
    course(cid) {
      const ses = sessionsOf(cid) || [], rows = (W.SYLLABUS[cid] || []);
      const pr = (W.PRACTICE || []).map((t, i) => [t, i]).filter(([t]) => courseOfT(t) === cid), mk = (W.MOCKS || []).map((t, i) => [t, i]).filter(([t]) => courseOfT(t) === cid);
      return { list: Array.from({ length: Math.max(rows.length, ses.length) }, (_, i) => ({ no: (rows[i] || [])[0] || (ses[i] || {}).no || i + 1, title: (rows[i] || [])[1] || (ses[i] || {}).title || '', done: !!ses[i], href: H.k(cid, i) })), total: Math.max(rows.length, ses.length), done: ses.filter(Boolean).length, href: H.k(cid), practice: pr.map(([t, i]) => ({ title: t.title || t.id || 'Đề ' + (i + 1), skill: SKN[t.skill] || t.skill || '', href: H.l(t.skill, i) })), mocks: mk.map(([t, i]) => ({ title: t.title || 'Đề ' + (t.no || i + 1), href: H.t(i) })) };
    },
    blockPublish(btn) {
      const L = errors();
      A.dialog({ title: 'Còn ' + L.length + ' lỗi trong nội dung', html: `<p class="muted">Sửa hết lỗi trước khi xuất bản để học viên không gặp câu thiếu đáp án hay phần trống.</p><ul class="st-errl">${L.slice(0, 8).map((x) => `<li><a href="${x.href}"><b>${esc(x.where)}</b><span>${esc(x.m)}</span></a></li>`).join('')}</ul>${L.length > 8 ? `<p class="muted">… và ${L.length - 8} lỗi khác.</p>` : ''}`, ok: 'Đi sửa lỗi', cancel: 'Đóng', cls: 'dlg-md' }).then((ok) => { if (ok) A.loc.hash = L[0].href; });
    }
  };
  if (/^#\/soan(\/|$)/.test(A.loc.hash) || (EMBED && !/^#\/./.test(A.loc.hash))) { if (EMBED && !/^#\/./.test(A.loc.hash)) A.loc.hash = '#/soan/khoa-hoc'; M.rerender(); }
  else if (M.route && /^(dash|courses)/.test(M.route() || '')) M.rerender(); /* admin.js vẽ lần đầu trước khi file này chạy: trang khóa ghi "0 buổi đã có nội dung" dù đã soạn đủ */
})(window.App);
