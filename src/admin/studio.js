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
  const Q = A.qtrMan; /* phần vẽ: next/man/quan-tri */
  const { W, esc } = M;
  const EMBED = /[?&]embed=1\b/.test(location.search);
  const PV_URL = window.ITTS_PREVIEW_URL || 'index.html';
  const SKEYS = ['COURSES', 'COURSE_INFO', 'GOAL', 'SYLLABUS', 'VSTEP_SESSIONS', 'COURSE_SESSIONS', 'PRACTICE', 'MOCKS'];
  const J = JSON.stringify, clone = (v) => (v === undefined ? undefined : JSON.parse(J(v)));
  const gv = (p) => p.reduce((v, k) => (v == null ? v : v[k]), W);
  const sv = (p, v) => { const par = gv(p.slice(0, -1)); if (par != null) par[p[p.length - 1]] = v; };
  /* Danh sách để thêm dòng vào; câu chưa có danh sách đó thì tạo, không thì bấm Thêm không ăn */
  const dsO = (p) => { if (!Array.isArray(gv(p))) sv(p, []); return gv(p) || []; };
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
    speak: () => ({ kind: 'speak', instr: 'Trả lời câu hỏi của giám khảo.', q: '', lim: 45, checks: ['Trả lời đúng câu hỏi', 'Có lý do hoặc ví dụ'], sample: '', sampleAudio: '' }),
    write: () => ({ kind: 'write', instr: 'Viết bài theo đề dưới đây.', prompt: '', min: 120, lim: 1200, checks: ['Đủ các ý đề yêu cầu', 'Đúng bố cục email'], sample: '' })
  };
  /* Bài đọc, bài nghe là một mục ở đây nhưng học viên làm từng câu: ghi thêm số câu học viên thấy, cùng cách đếm với màn học */
  const cauHV = (P) => P.pages.reduce((t, q) => t + A.soMan(q, P), 0), soCau = (P) => (cauHV(P) === P.pages.length ? P.pages.length + ' câu' : `${P.pages.length} mục, học viên thấy ${cauHV(P)} câu`);
  const tenMuc = (P) => (cauHV(P) === P.pages.length ? 'Câu' : 'Mục'); /* có bài đọc, bài nghe nhiều câu thì gọi là mục, khỏi lẫn với số câu học viên thấy */
  const thayCau = (P, gi) => { const q = P.pages[gi]; if (!q || cauHV(P) === P.pages.length) return ''; const a = A.sttMan(P, gi, 0), n = A.soMan(q, P); return ` · học viên thấy câu ${a}${n > 1 ? '–' + (a + n - 1) : ''}`; };
  const SUBTPL = (k) => { const o = TPL[k](); delete o.instr; if (o.p === 'Hoàn thành câu' || o.p === 'Đúng hay sai?') o.p = ''; return o; };
  /* Video tương tác (TOEIC): form riêng ở src/admin/toeic.js */
  const TV = A.tvStudio ? A.tvStudio({ gv, sv, J, modal: (...a) => modal(...a), SUBTPL, snap: () => snap(), changed: (f) => changed(f), paint: () => paintAll(), fixPage: (g) => fixPage(g), toast: (t) => A.toast(t) }) : null;
  if (TV) TPL.tvideo = TV.tpl;
  /* Dạng thêm theo OLMS: form riêng ở src/admin/qt-them.js */
  const QXS = A.qxStudio ? A.qxStudio({ gv, sv, J, snap: () => snap(), changed: (f) => changed(f) }) : null;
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
  const NARROW = () => A.khopMan('(max-width:900px)'); let mobTree = false;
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
  const MAIN = () => W.MAIN_COURSE || 'vstep-b1ft';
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
  /* Đề phải thuộc một kỳ thi: database mỗi kỳ thi một bảng. Đề cũ chưa ghi thì hiện Chưa chọn; đề bốn kỹ năng kiểu VSTEP chỉ có VSTEP */
  const examOpts = (T, vstep) => (/^(VSTEP|APTIS|TOEIC)$/.test(T.exam) ? [] : [[T.exam || '', 'Chưa chọn']]).concat((vstep ? ['VSTEP'] : ['VSTEP', 'APTIS', 'TOEIC']).map((x) => [x, x]));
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
  /* Bước hoàn tác: cất theo từng bài, từng đề. Bài không đổi thì dùng chung chuỗi với bước trước, không chép lại: 60 bước vẫn nhẹ bằng một bản kho bài */
  let chup0 = {};
  const goi1 = (v, cu) => (Array.isArray(v) ? v.map((x, i) => { const t = J(x === undefined ? null : x); return cu && cu[i] === t ? cu[i] : t; }) : null);
  const chup = () => { const o = {}; SKEYS.forEach((k) => { const v = W[k], c = chup0[k] || {}; if (k === 'COURSE_SESSIONS' && v) { o[k] = { theo: {} }; Object.keys(v).forEach((id) => { const ds = goi1(v[id], c.theo && c.theo[id]); o[k].theo[id] = ds || J(v[id]); }); } else { const ds = goi1(v, c.ds); o[k] = ds ? { ds } : { t: J(v) }; } }); return (chup0 = o); };
  const moLai = (c) => { const ds = (x) => (Array.isArray(x) ? x.map((t) => JSON.parse(t)) : x === undefined ? undefined : JSON.parse(x)); if (c.theo) { const o = {}; Object.keys(c.theo).forEach((id) => { const v = ds(c.theo[id]); if (v !== undefined) o[id] = v; }); return o; } return ds(c.ds || c.t); };
  function snap() { undo.push(chup()); if (undo.length > 60) undo.shift(); redo = []; }
  function restore(from, to) { if (!from.length) return; to.push(chup()); const o = from.pop(); SKEYS.forEach((k) => { W[k] = moLai(o[k]); }); changed(true); }
  /* Bản Next.js: nháp bài học, đề nằm chung trên máy chủ (next/khach/kho.ts) */
  const KHO = window.ITTS_KHO, khoTx = () => (status !== 'saved' || !savedAt || KHO.st === 'xong' ? '' : KHO.st === 'gui' ? 'Đang lưu lên máy chủ…' : KHO.st === 'khoa' ? 'Nháp chỉ ở máy này, cần đăng nhập bằng tài khoản quản trị' : KHO.st === 'loi' ? 'Chưa gửi lên máy chủ, nháp còn ở máy này' : '');
  if (KHO) KHO.nghe.push(() => lai('luu'));
  const stTx = () => (KHO && khoTx() ? khoTx() : status === 'saving' ? 'Đang lưu…' : status === 'fail' ? 'Chưa lưu được' : savedAt ? 'Đã lưu nháp lúc ' + A.mq.hm(savedAt) : SKEYS.some((k) => M.isDraft(k)) ? 'Có bản nháp, học viên chưa thấy' : 'Chưa sửa gì');
  function setStatus(s) { if (s === 'saved') savedAt = Date.now(); status = s; lai('luu'); }
  function changed(full) {
    loiNho = null;
    W.COURSES.forEach((c) => { if (c && c.altOf && Array.isArray(W.SYLLABUS[c.id])) c.sessions = W.SYLLABUS[c.id].length; }); /* khóa tốc độ: số buổi luôn bằng danh sách buổi */
    setStatus('saving');
    clearTimeout(saveT); saveT = setTimeout(() => {
      const n = M.saveKeys(SKEYS); setStatus(n < 0 ? 'fail' : 'saved');
      if (n > 0 && Date.now() - (changed.logAt || 0) > 60000) { changed.logAt = Date.now(); M.log('Trình soạn: sửa nội dung ' + titleNow()); }
      if (EMBED && window.parent !== window) window.parent.postMessage({ type: 'itts-draft', keys: pick() }, location.origin);
    }, 450);
    clearTimeout(pvT); pvT = setTimeout(pvSend, full ? 60 : 380);
    clearTimeout(errT); errT = setTimeout(() => lai('loi'), 250);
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
  /* Một lần vẽ hỏi số lỗi của từng bài, từng đề (mấy chục lần): soát cả kho bài một lần rồi dùng lại tới hết lần vẽ đó */
  let loiNho = null;
  const errors = () => { if (!loiNho) { loiNho = soatLoi(); Promise.resolve().then(() => { loiNho = null; }); } return loiNho; };
  function soatLoi() {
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
  let soO = 0; const fid = () => 'sf' + (++soO);
  /* Đoạn liên quan của câu Đọc (trường para): học viên bấm câu hỏi thì đoạn này sáng lên. Để trống = app tự nhận theo câu hỏi, giải thích */
  /* Danh sách chữ (mỗi dòng một mục), kéo để đổi thứ tự */
  /* Bảng nhiều cột (mảng các bộ giá trị); cột kiểu 'bar' là danh sách nối bằng | */
  /* Phương án + đáp án đúng */

  /* ---------------- Dải mục (giống ô số của app) ---------------- */
  /* items: [{n, sub, err, href}]; o.adds: [[giá trị, nhãn, mô tả]] cho menu thêm; o.go: link mẫu có {i} */

  /* =========================================================
     KHÓA HỌC
     ========================================================= */
  /* Nút đọc thử bằng giọng máy (TTS) cho trường lời đọc; "Lấy chữ từ câu" tự điền lời đọc từ câu đã soạn */
  /* Phương án có thể chọn nhiều đáp án đúng (MULTI_SELECT) */
  /* Trường riêng của từng Question template theo đặc tả (dùng cho cả câu con trong Bài đọc / nghe) */
  /* ---------------- Chương trình theo tốc độ (anh chốt 23/12/2026): mỗi tốc độ một khóa riêng, khóa Nhanh / Cấp tốc có altOf + speed; draft = học viên chưa thấy. Phía học viên: src/js/toc-do.js ---------------- */
  const SPS = ['mid', 'fast', 'rush'], spName = (sp) => (((W.GOAL || {}).paceOptions || []).find((x) => x[0] === sp) || [sp, sp])[1];
  const spOf = (c) => (!c.altOf ? 'mid' : ['fast', 'rush'].includes(c.speed) ? c.speed : ((W.GOAL || {}).classes || []).some((x) => x && x.cid === c.id) ? 'rush' : 'fast');
  const curN = (c) => (W.SYLLABUS[c.id] || []).filter((x) => x && x[1]).length;
  const curState = (c) => { const n = curN(c), mo = c.altOf && (W.SYLLABUS[c.id] || []).some((x) => x && (!x[1] || /^(?:Buổi|Bài) mới$/.test(x[1]))); return !n ? ['', 'Chưa nhập bài nào'] : mo ? ['', `${n} bài, còn bài chưa đặt tên nên học viên chưa thấy`] : c.draft ? ['', `${n} bài, đang soạn, học viên chưa thấy`] : c.altOf && !((W.GOAL || {}).classes || []).some((x) => x && x.cid === c.id) && !sessionsOf(c.id).some(Boolean) ? ['', `${n} bài học, chưa có bài học nên học viên chưa chọn được`] : ['ok', `${n} bài, học viên đang thấy`]; };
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
    const c = W.COURSES.find((x) => x.id === cid); let L = [], warn = [];
    A.dialog({ title: 'Dán chương trình từ bảng', cls: 'dlg-hub st-curdlg', ok: 'Thay danh sách bài học', cancel: 'Hủy', html: `<p class="muted">Chép cả dòng tiêu đề trong Excel hoặc Google Sheet. App cần các cột Bài, Chủ đề, Mục tiêu, Loại (Học, Ôn, Kiểm tra), cột khác app bỏ qua. Danh sách bài học hiện có sẽ được thay bằng bảng này.</p><textarea id="st-curx" class="st-in st-ta" rows="9" aria-label="Bảng chương trình"></textarea><div id="st-curn" class="st-curn" aria-live="polite">Chưa có bài nào</div>` }).then((y) => {
      if (n) A.qtrGan(n, null); if (!y) return; if (warn.length) { A.toast('Bảng còn dòng cần sửa nên app giữ danh sách cũ'); return; } if (!L.length) { A.toast('Chưa nhận được bài nào nên app giữ danh sách cũ'); return; }
      snap(); W.SYLLABUS[cid] = L; c.sessions = L.length; changed(true); A.toast('Đã nhập ' + L.length + ' bài học', 'ok');
    });
    const ta = document.getElementById('st-curx'), n = document.getElementById('st-curn');
    ta.addEventListener('input', () => { ({ L, warn } = curParse(ta.value)); const okb = document.querySelector('.st-curdlg [data-dlg="1"]'); if (okb) okb.disabled = !!warn.length; const old = new Set((CSO()[cid] || []).map((s) => String(s && s.no))), mat = [...old].filter((no) => !L.some((x) => String(x[0]) === no)).length;
      A.qtrGan(n, Q.soanBang(L, warn, old.size > 0, mat)); });
    setTimeout(() => ta.focus(), 30);
  }
  const pageSub = (pg) => (pg && pg.type ? pg.type : KN[kindOf(pg)] || '?');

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
  /* Đề Tổng hợp: dải các phần, mỗi phần chọn kỹ năng khi thêm, rồi soạn như đề một kỹ năng */
  const mixAdds = () => skillsOf(curGroup('p')).filter(([k]) => k !== 'mixed').map(([k, n]) => ['mix:' + k, 'Phần ' + n]);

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
  const mockCount = (T) => T.L.p1.length + T.L.p2.reduce((t, g) => t + g.qs.length, 0) + T.L.p3.reduce((t, g) => t + g.qs.length, 0) + T.R.reduce((t, p) => t + p.qs.length, 0);

  /* Phần 'sets' của đề TOEIC (views/mock-sets.js): chọn một bộ rồi sửa tranh, đoạn nghe, bảng, bài đọc, các câu của bộ đó */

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
  function titleNow() {
    const r = R;
    if (r.area === 'khoa-hoc') { const S0 = sesAt(r.cid, r.si).S0; return S0 ? 'Bài ' + S0.no : 'Khóa học'; }
    if (r.area === 'luyen-tap') { const T = r.ti != null ? W.PRACTICE[r.ti] : null; return T ? T.title : 'Luyện tập'; }
    const T = r.mi != null ? W.MOCKS[r.mi] : null; return T ? T.title : 'Thi thử';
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
  /* Thanh kéo đổi độ rộng cột: kéo chuột, phím mũi tên, bấm đúp để về mặc định. Nhớ trên máy này. */
  const RZ = { tree: { k: 'tw', v: '--tw', def: 268, min: 200, max: 440, el: 'st-tree-w', dir: 1 }, pv: { k: 'pw', v: '--pw', def: 430, min: 320, max: 1100, el: 'st-pv', dir: -1 } };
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

  /* ---------------- Vẽ (next/man/quan-tri/soan*.tsx, React) ---------------- */
  /* Vẽ lại riêng một mảnh: 'luu' dòng trạng thái lưu, 'loi' số lỗi và nút hoàn tác, 'cay' cây nội dung, 'oChu' ô chữ của câu sắp xếp, 'nhap' các câu tách được, 'link', 'doan' của video, 'ghim' thẻ phản ánh */
  const lai = (ten) => dispatchEvent(new Event('st:' + ten));
  /* Khung xem trước chỉ dựng lại khi đổi điện thoại, máy tính, ẩn; dựng lại thì đợi nó tải xong */
  function noiPv() {
    const f = document.getElementById('st-pvf'); if (f === pvFrame) return;
    pvFrame = f; pvReady = false;
    if (f) f.addEventListener('load', () => { pvReady = true; fitPv(); pvSend(); });
  }
  function paintAll() {
    if (!root) return;
    document.body.classList.add('st-on'); if (EMBED) document.body.classList.add('st-embed');
    const cu = document.getElementById('st-main'), y = cu ? cu.scrollTop : 0;
    document.querySelectorAll('#st .st-add.open').forEach((x) => x.classList.remove('open'));
    soO = 0; A.qtrVe(root, Q.soan()); noiPv(); fitPv();
    const main = document.getElementById('st-main'); main.scrollTop = y; if (A.rpMark) A.rpMark(main);
    if (sessionStorage.getItem('itts-st-hw')) { const h = [...main.querySelectorAll('.st-card h3')].find((x) => /Bài thầy giao/.test(A.ngat.bo(x.textContent))); if (h) { sessionStorage.removeItem('itts-st-hw'); setTimeout(() => { if (h.isConnected) main.scrollTop += h.getBoundingClientRect().top - main.getBoundingClientRect().top - 24; }, 60); } } /* từ Bài học viên nộp bấm link: tới thẳng thẻ */
    main.querySelectorAll('textarea.st-in').forEach((t) => { t.style.height = ''; if (t.scrollHeight > t.clientHeight + 2) t.style.height = t.scrollHeight + 2 + 'px'; });
    document.title = titleNow() + ' · Soạn nội dung · The Tutors';
  }
  let lastArea = null;
  function render(el) {
    root = el; const prev = R; R = parse();
    const hh = A.loc.hash; if (hh !== lastHash && NARROW() && mobTree) { mobTree = false; const st0 = document.getElementById('st'); if (st0) st0.classList.add('no-tree'); }
    if (hh !== lastHash) { lastHash = hh; [...fold].forEach((k) => { if (hh === k || hh.startsWith(k + '/')) fold.delete(k); }); }
    const scrollTop = prev.area !== R.area || J(prev) === J(R);
    paintAll();
    if (!scrollTop || lastArea !== R.area) document.getElementById('st-main').scrollTop = 0;
    lastArea = R.area;
    setTimeout(findNow, 40);
    clearTimeout(pvT); if (skipGo) skipGo = false; else pvT = setTimeout(pvSend, 30);
  }

  /* ---------------- Hộp thoại nhập ---------------- */
  function modal(title, than, ok) {
    return new Promise((done) => {
      const el = document.createElement('div'); el.className = 'st-modalb';
      A.qtrGan(el, Q.soanHop(title, than, ok)); const dong = () => { A.qtrGan(el, null); el.remove(); };
      const end = (v) => { const data = v ? el : null; done(data ? { el: data, close: dong } : null); if (!v) dong(); document.removeEventListener('keydown', key, true); };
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
  const warnOf = (it, imp) => {
    if (it.t === 'card') return !it.w || !it.m ? 'thiếu từ hoặc nghĩa' : '';
    if (imp !== 'page' && it.t !== 'mc') return 'chỗ này chỉ nhận câu trắc nghiệm';
    if (imp === 'page' || it.spec) { const pg = it.spec || convert(it, 'page'); const e = pageErr(pg); return e.length ? e.join(' · ') + (it.t === 'mc' && it.a < 0 ? ' (thêm * sau phương án đúng)' : '') : ''; }
    if (it.opts.length < 2) return 'cần ít nhất 2 phương án'; if (it.a < 0) return 'chưa đánh dấu đáp án đúng (thêm * sau phương án đúng)'; if ((imp === 'p1' || imp === 'pql' || imp === 'a2item') && !it.audio) return 'chưa có lời đọc'; return '';
  };
  /* Tải file mẫu CSV (mở bằng Excel / Google Sheet), BOM để Excel đọc đúng tiếng Việt */
  const dlTemplate = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + TEMPLATE_CSV], { type: 'text/csv;charset=utf-8' })); a.download = 'mau-nhap-question-template.csv'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); };
  function importDlg(p, imp, at, go) {
    let items = [];
    const page = imp === 'page';
    modal('Nhập nhiều câu', Q.soanNhap(page, () => items, (it) => warnOf(it, imp)), 'Thêm vào').then((res) => {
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
    const ta = document.getElementById('st-impx');
    const show = () => lai('nhap');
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
    if (e.target && e.target.id === 'st-q') { findQ = e.target.value; return lai('cay'); }
    const t = e.target;
    if (!t.closest || !t.closest('#st')) return;
    if (t.dataset.ord) {
      const p = pj(t.dataset.ord), pg = gv(p), raw = t.value.trim();
      const same0 = (raw.includes('/') ? raw.split('/').map((x) => x.trim()).filter(Boolean) : raw.split(/\s+/).filter(Boolean)).join(' ') === String(pg.a || '').trim(); if (same0) return;
      if (Date.now() - lastIn > 1200) snap(); lastIn = Date.now();
      const ch = raw ? (raw.includes('/') ? raw.split('/').map((x) => x.trim()).filter(Boolean) : raw.split(/\s+/)) : [];
      pg.a = ch.join(' '); const ix = shuffled(ch.length, pg.a); pg.bank = ix.map((i) => ch[i]);
      lai('oChu');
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
    sv(p, v); if (t.dataset.tvlink != null) lai('link');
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
  ['scroll', 'resize'].forEach((ev) => addEventListener(ev, (e) => { if (e.target && e.target.closest && e.target.closest('.st-menu')) return; document.querySelectorAll('.st-add.open').forEach((x) => { const n = x.querySelector('[data-menu]'); /* sự kiện cuộn tới muộn mà nút chưa rời chỗ thì để nguyên bảng vừa mở */ if (ev === 'resize' || !n || Math.abs(n.getBoundingClientRect().top - (+x.dataset.y || 0)) > 3) x.classList.remove('open'); }); }, true));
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
      return lai('cay');
    }
    const tog = e.target.closest('[data-tog]'); if (tog) { const el = document.getElementById(tog.dataset.tog); if (el) el.hidden = !el.hidden; return; }
    const menu = e.target.closest('[data-menu]'); document.querySelectorAll('.st-add.open').forEach((x) => { if (!menu || x !== menu.parentElement) x.classList.remove('open'); });
    if (menu) { const w = menu.parentElement; w.classList.toggle('open'); if (w.classList.contains('open')) w.dataset.y = menu.getBoundingClientRect().top, placeMenu(menu, w.querySelector('.st-menu')); return; }
    const b = e.target.closest('[data-sa]'); if (!b || b.disabled) return;
    const a = b.dataset.sa, box = b.closest('.st-sacts'), d = Object.assign({}, box ? box.dataset : {}, b.dataset);
    const p = d.sp ? pj(d.sp) : null, i = d.i != null ? +d.i : null;
    if (a === 'undo') return restore(undo, redo);
    if (a === 'redo') return restore(redo, undo);
    if (a === 'tree') { if (NARROW()) mobTree = !treeOn(); else { ui.tree = !ui.tree; saveUI(); } document.getElementById('st').classList.toggle('no-tree', !treeOn()); return setTimeout(fitPv, 260); }
    if (a === 'pv') { ui.pv = d.v; saveUI(); return render(root); }
    if (a === 'pvreload') { if (pvFrame) { pvReady = false; pvFrame.src = PV_URL + '?pv=1&r=' + Date.now() + goNow().hash; } return; }
    if (a === 'errs') return showErrs();
    if (a === 'set') { snap(); sv(p, pj(d.val)); return changed(true); }
    if (a === 'ttsplay') { const t = gv(p); if (!t || !String(t).trim()) return A.toast('Chưa có chữ để đọc.'); if (A.tts.speaking) { A.tts.stop(); return; } if (!A.tts.play(String(t))) A.toast('Trình duyệt này chưa hỗ trợ đọc to.'); return; }
    if (a === 'ttsfill') { const src = String(gv(pj(d.from)) || '').replace(/\{\{[^}]*\}\}/g, '…').replace(/\[\[|\]\]/g, '').trim(); if (!src) return A.toast('Câu đang trống, soạn câu trước rồi bấm lại.'); snap(); sv(p, src); changed(true); A.tts.play(src); return; }
    if (a === 'addsub') { snap(); const arr = gv(p); arr.push(SUBTPL(d.k)); return changed(true); }
    if (a === 'mvsub') { const arr = gv(p), j = i + +d.d; if (j < 0 || j >= arr.length) return; snap(); [arr[i], arr[j]] = [arr[j], arr[i]]; return changed(true); }
    if (a === 'setv') { snap(); sv(p, pj(d.val)); return changed(true); }
    if (a === 'unset') { snap(); const par = gv(p.slice(0, -1)); delete par[p[p.length - 1]]; return changed(true); }
    if (a === 'addrow') { if (gv(p.slice(0, -1)) == null) return; snap(); const arr = dsO(p); arr.push(pj(d.blank)); fixAround(p); changed(true); return; }
    if (a === 'rm') { snap(); gv(p).splice(i, 1); if (QXS) QXS.moved(p, i, -1); fixAround(p); return changed(true); }
    if (a === 'rmopt') { snap(); const arr = gv(p), ap = pj(d.ap), cur = gv(ap); arr.splice(i, 1); if (TV) TV.opts(p, i); if (Array.isArray(cur)) sv(ap, cur.filter((x) => x !== i).map((x) => (x > i ? x - 1 : x))); else if (cur === i) sv(ap, -1); /* như fixPage: không tự nhận phương án A */ else if (cur > i) sv(ap, cur - 1); return changed(true); }
    if (a === 'addcol') { snap(); const pg = gv(p); { const w = Math.max(pg.head.length, ...pg.rows.map((r) => r.length)) + 1; while (pg.head.length < w) pg.head.push(''); pg.rows.forEach((r) => { while (r.length < w) r.push(''); }); } return changed(true); }
    if (a === 'delcol') { snap(); const pg = gv(p); pg.head.splice(i, 1); pg.rows.forEach((r) => r.splice(i, 1)); fixAround(p); return changed(true); }
    if (a === 'pastelines' || a === 'pastegrid') {
      const cols = d.cols ? pj(d.cols) : null;
      modal('Dán nhiều dòng', Q.soanDan(!!cols), 'Thêm vào').then((res) => {
        if (!res) return; const v = res.el.querySelector('#st-pastex').value; res.close();
        const lines = v.replace(/\r/g, '').split('\n').filter((x) => x.trim()); if (!lines.length) return;
        snap(); const arr = dsO(p);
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
    if (a === 'addtest') { snap(); const t = PTPL[d.sk](); const cg = d.cid != null ? d.cid : curGroup('p'); if (cg) { t.course = cg; const co = W.COURSES.find((c) => c.id === cg); if (co && /^(A2|B1|B2|C1)$/.test(co.target)) t.level = co.target; } if (cg || !t.exam) t.exam = exOfG(cg); t.id = uniq(W.PRACTICE, d.sk); W.PRACTICE.push(t); changed(false); A.loc.hash = H.l(d.sk, W.PRACTICE.length - 1); return; }
    if (a === 'duptest') { snap(); const t = clone(W.PRACTICE[i]); t.id = uniq(W.PRACTICE, t.skill); t.title += ' (bản sao)'; W.PRACTICE.splice(i + 1, 0, t); changed(false); A.loc.hash = H.l(t.skill, i + 1); return; }
    if (a === 'deltest') { const t = W.PRACTICE[i]; return A.dialog({ title: 'Xóa đề “' + esc(t.title) + '”?', html: '<p class="muted">Có thể bấm Hoàn tác ngay sau khi xóa.</p>', ok: 'Xóa đề', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; snap(); W.PRACTICE.splice(i, 1); changed(false); A.loc.hash = H.l(t.skill); }); }
    if (a === 'addmock') { snap(); const t = d.k === 'a2' ? { id: '', no: 0, level: 'A2', title: 'Đề A2 mới', theme: '', secs: [{ k: 'reading', mins: 40, parts: [A2PT[0][2]()] }, { k: 'listening', mins: 25, plays: 2, parts: [A2PT[1][2]()] }, { k: 'writing', mins: 35, parts: [A2PT[7][2]()] }] } : MTPL(); t.id = uniq(W.MOCKS, 'mock'); t.no = W.MOCKS.length + 1; { const cg = d.cid != null ? d.cid : curGroup('m'); if (cg) t.course = cg; t.exam = t.secs ? exOfG(cg) : 'VSTEP'; } W.MOCKS.push(t); changed(false); A.loc.hash = H.t(W.MOCKS.length - 1); return; }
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
    modal('Chuyển ' + tenMuc({ pages: gv(p) }).toLowerCase() + ' ' + (i + 1) + ' sang…', Q.soanChuyen(opts.map((o) => o[2])), 'Chuyển').then((res) => {
      if (!res) return; const k = +(res.el.querySelector('input[name=st-mv]:checked') || {}).value; res.close(); const o = opts[k]; if (!o) return;
      snap(); const pg = gv(p).splice(i, 1)[0], dst = o[3].parts[o[1]].pages; dst.push(pg); changed(false);
      A.toast('Đã chuyển sang Bài học ' + o[3].no + ' · Phần ' + (o[1] + 1)); A.loc.hash = H.k(r.cid, o[0], o[1], dst.length - 1);
    });
  }
  function showErrs() {
    const L = errors();
    modal(L.length ? L.length + ' lỗi cần sửa' : 'Không có lỗi', Q.soanLoi(L), null);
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
    const ans = dg.box.dataset.sans; if (ans) { const ap = pj(ans), cur = gv(ap), theo = (c) => (c === dg.from ? to : dg.from < c && to >= c ? c - 1 : dg.from > c && to <= c ? c + 1 : c); if (Array.isArray(cur)) sv(ap, cur.map(theo).sort((x, y) => x - y)); else if (typeof cur === 'number') sv(ap, theo(cur)); }
    fixAround(p);
    const go = dg.box.dataset.go; changed(!go);
    if (go) { const cur = A.loc.hash, sel = R.area === 'khoa-hoc' ? R.gi : null; A.loc.hash = go.replace('{i}', to); if (cur === A.loc.hash || sel == null) changed(true); }
  }
  function onDragEnd() { drag = null; document.querySelectorAll('.st-over,.st-dragging').forEach((x) => x.classList.remove('st-over', 'st-dragging')); }
  function onKey(e) {
    if (!document.body.classList.contains('st-on')) return;
    const inField = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName);
    if (e.key === '/' && !inField && !EMBED) { const qi = document.getElementById('st-q'); if (qi) { e.preventDefault(); if (NARROW()) { mobTree = true; document.getElementById('st').classList.remove('no-tree'); } else if (!ui.tree) { ui.tree = true; saveUI(); document.getElementById('st').classList.remove('no-tree'); } qi.focus(); qi.select(); } return; }
    if (e.key === 'Escape' && document.activeElement && document.activeElement.id === 'st-q') { const qi = document.activeElement; qi.value = ''; findQ = ''; lai('cay'); qi.blur(); return; }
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

  /* Phần vẽ ở next/man/quan-tri/soan*.tsx đọc dữ liệu qua đây */
  A.soan = {
    A2PT, CZ, EMBED, H, I, KGROUPS, KINDS, KN, MAIN, PV_URL, QXS, S, SKILLS, SKN, SPS, SUBK, SUBTPL, TQ, TQ1, TV, VSEC, blankS, courseName, courseOfT,
    courseOpts, examOpts, cshort, curGroup, curState, errAt, errors, fid, findIndex, fitNote, fold, fold1, goNow, groupsOf, gv, isVid, kindAdds, kindOf, mixAdds,
    mockCount, orderChunks, pageErr, pageSub, qErr, sesAt, sessionsOf, skillsOf, soCau, spName, spOf, stTx, syl, tName, tenMuc, thayCau, treeOn, ui,
    get R() { return R; }, get undo() { return undo; }, get redo() { return redo; }, get status() { return status; }, get findQ() { return findQ; }
  };
  A.studio = {
    render(el) { wire(); render(el); },
    errors,
    /* Cho trang Khóa học của admin (admin.js › coursePage): số buổi có nội dung, đề gắn với khóa, link mở trình soạn */
    course(cid) {
      const ses = sessionsOf(cid) || [], rows = (W.SYLLABUS[cid] || []);
      const pr = (W.PRACTICE || []).map((t, i) => [t, i]).filter(([t]) => courseOfT(t) === cid), mk = (W.MOCKS || []).map((t, i) => [t, i]).filter(([t]) => courseOfT(t) === cid);
      return { list: Array.from({ length: Math.max(rows.length, ses.length) }, (_, i) => ({ no: (rows[i] || [])[0] || (ses[i] || {}).no || i + 1, title: (rows[i] || [])[1] || (ses[i] || {}).title || '', done: !!ses[i], href: H.k(cid, i) })), total: Math.max(rows.length, ses.length), done: ses.filter(Boolean).length, href: H.k(cid), practice: pr.map(([t, i]) => ({ title: t.title || t.id || 'Đề ' + (i + 1), skill: SKN[t.skill] || t.skill || '', href: H.l(t.skill, i) })), mocks: mk.map(([t, i]) => ({ title: t.title || 'Đề ' + (t.no || i + 1), href: H.t(i) })) };
    },
    blockPublish(btn) {
      const L = errors();
      A.dialog({ title: 'Còn ' + L.length + ' lỗi trong nội dung', html: `<p class="muted">Sửa hết lỗi trước khi xuất bản để học viên không gặp câu thiếu đáp án hay phần trống.</p><ul class="st-errl [list-style:none] p-0 mx-0 mt-2 mb-0 flex flex-col gap-1 [&_a:hover]:[outline:1.5px_solid_var(--amb)]">${L.slice(0, 8).map((x) => `<li><a href="${x.href}"><b>${esc(x.where)}</b><span>${esc(x.m)}</span></a></li>`).join('')}</ul>${L.length > 8 ? `<p class="muted">… và ${L.length - 8} lỗi khác.</p>` : ''}`, ok: 'Đi sửa lỗi', cancel: 'Đóng', cls: 'dlg-md' }).then((ok) => { if (ok) A.loc.hash = L[0].href; });
    }
  };
  if (/^#\/soan(\/|$)/.test(A.loc.hash) || (EMBED && !/^#\/./.test(A.loc.hash))) { if (EMBED && !/^#\/./.test(A.loc.hash)) A.loc.hash = '#/soan/khoa-hoc'; M.rerender(); }
  else if (M.route && /^(dash|courses)/.test(M.route() || '')) M.rerender(); /* admin.js vẽ lần đầu trước khi file này chạy: trang khóa ghi "0 buổi đã có nội dung" dù đã soạn đủ */
})(window.App);
