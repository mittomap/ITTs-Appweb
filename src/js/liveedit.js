/* Sửa trực tiếp mọi chữ, mọi ảnh trên app (mở rộng của adminmode.js, 15/12/2026).
   1) Chữ & ảnh sửa trên app (A.UI_EDITS, admin › Trải nghiệm học viên › Chữ trên app › thẻ Đã sửa trực tiếp trên app): chữ, ảnh nằm trong code giao diện
      (menu, tên trang, nút, nhãn, lời trong hộp thoại...) được thay theo danh sách này cho MỌI học viên sau khi xuất bản.
      Mỗi dòng { from, to, at, attr }: from = chữ gốc đang hiện, to = chữ mới, at = trang đã sửa (để admin bấm "Xem trên app"),
      attr = 'placeholder' nếu là chữ gợi ý trong ô nhập. Ảnh: { from: link ảnh gốc, to: link ảnh mới hoặc ảnh tải lên, at }.
   2) Nút "Chọn chỗ để sửa" (khi bật Sửa trực tiếp tại giao diện): bấm vào bất kỳ chữ hay ảnh nào trên mọi trang, hộp thoại, thông báo.
      - Chữ có trong nội dung admin (khóa, buổi, lời các bé, giá, cài đặt...): mở ngăn soạn đúng mục và đúng ô chứa chữ đó.
      - Chữ trong code giao diện: sửa ngay tại chỗ, lưu vào bản nháp admin (khóa UI_EDITS), giống mọi chỗ sửa trực tiếp khác.
   3) Hai chiều: trang quản trị có nút "Xem trên app" cạnh ô đang sửa, mở app ở đúng trang với ?hl=<chữ> → app tô sáng chỗ đó. */
(function (A) {
  /* ---------- Trang app nên mở để thấy một mục nội dung (dùng cho nút "Xem trên app" của admin) ---------- */
  const MAIN = () => A.MAIN_COURSE || 'vstep-b1ft';
  /* Buổi học: ô nằm trong một phần thì mở thẳng phần đó */
  const phan = (p, i) => (p[i] === 'parts' && typeof p[i + 1] === 'number' ? '/phan-' + (p[i + 1] + 1) : '');
  const byId = (list, p, url) => { const x = p[0] != null && (A[list] || [])[p[0]]; return x && x.id ? url(x.id) : url(); };
  /* Chữ trên app: đoán màn theo đầu mã của ô; không nằm trong bảng thì mở Trang chủ */
  const UI_AT = [[/^(tvBtn|tvT|tvS|tvPick|tvShopT|tvNone|tvCourses|tvAsk0?|tvEnd)$/, '#/thanh-toan'], [/^tv_/, (k) => A.editRoute('UI_TEXT', [k.slice(3)])], [/^ndM/, '#/hoc-cung-mentor'], [/^ndG/, '#/giao-vien-1-1'], [/^(gx|g[A-Z]|gt[A-Z]|guest[A-Z]|zalo|zs[A-Z])/, '#/tu-van'], [/^(gf|st[A-Z]|moFit|moTier)/, '#/chon-lo-trinh'], [/^(own|cIndex|tabs?[A-Z]|gCc|shop|cd[A-Z]|exp[A-Z]|dur|map|stage|price|bundle|plExp)/, '#/khoa-hoc'],
    [/^(tv|ls[A-Z]|lesson|qx|sn[A-Z]|pt[A-Z]|hw|cuon|au[A-Z])/, () => '#/khoa-hoc/' + MAIN() + '/buoi-1/phan-1'], [/^(wb|sesS|sesN|ck[A-Z])/, () => '#/khoa-hoc/' + MAIN()], [/^(mix|pr[IA]|practice|daily|grp|wkMore|spk|test|rp[A-Z])/, '#/luyen-tap'], [/^(tc|mk)/, '#/thi-thu'],
    [/^(pf|prof|acct|pass|logout|ohShow)/, '#/ho-so'], [/^(prog|wk|odds|po[A-Z]|hzNoScore|hzTry1)/, '#/tien-do'], [/^er[A-Z]/, '#/dang-ky-thi'], [/^mod[A-Z]/, '#/module'], [/^nc[A-Z]/, '#/module/nghe-chep'], [/^vt[A-Z]/, '#/module/tu-vung'], [/^hbHw/, '#/bai-giao'], [/^(cart|inBundle)/, '#/gio-hang'], [/^(co[A-Z]|ord|why|noRefund|swapNote|pgRangeOrders)/, '#/thanh-toan'], [/^cp[A-Z]/, '#/module/luyen-go']];
  A.EDIT_ROUTES = {
    GOAL: '#/chon-lo-trinh', COURSE_MAP: '#/khoa-hoc',
    COURSES: (p) => '#/khoa-hoc' + (p[0] != null && A.COURSES && A.COURSES[p[0]] ? '/' + A.COURSES[p[0]].id : ''),
    AFI: () => (A.afi ? '#/' + A.afi.slug() : '#/'), COURSE_INFO: (p) => '#/khoa-hoc' + (p[0] ? '/' + p[0] : ''), SYLLABUS: (p) => '#/khoa-hoc/' + (p[0] || MAIN()),
    VSTEP_SESSIONS: (p) => '#/khoa-hoc/' + MAIN() + (p[0] != null ? '/buoi-' + (((A.VSTEP_SESSIONS || [])[p[0]] || {}).no || p[0] + 1) + phan(p, 1) : ''),
    COURSE_SESSIONS: (p) => { const S = p[0] && A.COURSE_SESSIONS && (A.COURSE_SESSIONS[p[0]] || [])[p[1]]; return '#/khoa-hoc/' + (p[0] || MAIN()) + (S ? '/buoi-' + S.no + phan(p, 2) : ''); },
    EXAMS: '#/khoa-hoc', PATHS: '#/khoa-hoc', VSTEP_FORMAT: '#/thi-thu', APTIS_FORMAT: '#/thi-thu', TOEIC_FORMAT: '#/thi-thu', VSTEP_LEVELS: '#/thi-thu', LEVEL_COLORS: '#/khoa-hoc',
    PRACTICE: (p) => byId('PRACTICE', p, (id) => (id ? A.url.exam(id) : '#/luyen-tap')), MOCKS: (p) => byId('MOCKS', p, (id) => (id ? A.url.mock(id) : '#/thi-thu')), QTYPES: '#/luyen-tap', HINTS: '#/luyen-tap', DIFFS: '#/luyen-tap',
    VTOPICS: '#/module/tu-vung', VOCAB_TOPICS: '#/module/tu-vung/so-tay', WORD_PIC: '#/module/tu-vung', TOPIC_ART: '#/module/tu-vung', POS: '#/module/tu-vung/so-tay',
    MODULES: (p) => ((A.MODULES || {})[p[0]] || {}).href || '#/module', PIC_SETS: '#/module/nhin-tranh', SHADOW: '#/module/shadowing', PHRASES: '#/module/cau-mau', COPY_EXTRA: '#/module/luyen-go', CHEP: (p) => (p.length && (A.CHEP || [])[p[0]] ? A.url.write('dict', A.CHEP[p[0]].id) : '#/module/nghe-chep'),
    APP_PLANS: '#/gio-hang', PROMOS: '#/thanh-toan', UPSELL: '#/khoa-hoc', EARLY: '#/', HOMEWORK: '#/khoa-hoc/toeic-450/buoi-1/tu-danh-gia', ASSIST: '#/', CONSULT: '#/khoa-hoc', MENTOR_ROOM: '#/hoi-mentor', MENTOR: '#/hoi-mentor', MENTOR_UNITS: '#/hoi-mentor', TUTOR: '#/khoa-hoc', CAMPS: '#/khoa-hoc',
    MAIN_COURSE: '#/', BUDDIES: '#/ho-so/ban-dong-hanh', BUBBLES: '#/',
    EXAM_REG: '#/dang-ky-thi/moi', REG_PURPOSES: '#/dang-ky-thi/moi', RULES: '#/tien-do', DISPLAY: '#/ho-so', PAYMENT: '#/thanh-toan',
    LESSON_RANKS: () => '#/khoa-hoc/' + MAIN(), COURSE_TITLES: '#/ho-so/danh-hieu', UI_TEXT: (p) => { const r = UI_AT.find((x) => x[0].test(p[0] || '')); return !r ? '#/' : typeof r[1] === 'function' ? r[1](p[0] || '') : r[1]; },
    TOUR: (p) => { const s = p[0] != null && (A.TOUR || [])[p[0]], g = s && (A.TOUR_PAGES || {})[s.page]; return g ? g.go() : '#/'; }, REPORT_REASONS: '#/luyen-tap', CONTACT: '#/ho-so',
    UI_EDITS: (p, v) => (v && v.at) || '#/'
  };
  A.editRoute = (key, path, item) => { const r = A.EDIT_ROUTES[key]; try { return typeof r === 'function' ? r(path || [], item) : r || '#/'; } catch (e) { return '#/'; } };
  /* Mục chỉ có ở trang quản trị, Cổng Mentor: không có màn nào trên app để xem */
  A.EDIT_NOAPP = ['ADMIN_TOUR', 'MENTOR_TOUR', 'ADMIN_GUIDES', 'NHAN_SU'];
  /* Tên ngắn của từng nhóm nội dung (hiện trong hộp chọn khi một chữ có ở nhiều chỗ) */
  A.KEY_LABEL = { ASSIST: 'Trợ lý bé', GOAL: 'Trang chọn lộ trình', COURSES: 'Khóa học', COURSE_INFO: 'Giới thiệu khóa', SYLLABUS: 'Lộ trình bài học', VSTEP_SESSIONS: 'Nội dung bài học', COURSE_SESSIONS: 'Nội dung bài học', EXAMS: 'Kỳ thi', PATHS: 'Lộ trình theo kỳ thi',
    VSTEP_FORMAT: 'Cấu trúc đề VSTEP', APTIS_FORMAT: 'Cấu trúc đề APTIS', TOEIC_FORMAT: 'Cấu trúc đề TOEIC', VSTEP_LEVELS: 'Quy đổi điểm VSTEP', PRACTICE: 'Đề luyện tập', MOCKS: 'Đề thi thử', QTYPES: 'Dạng câu hỏi', VTOPICS: 'Bộ sưu tập từ vựng', VOCAB_TOPICS: 'Từ theo chủ đề',
    MODULES: 'Thông tin module', PIC_SETS: 'Nhìn tranh gõ từ', SHADOW: 'Shadowing', PHRASES: 'Câu mẫu Writing', COPY_EXTRA: 'Bài chép mẫu', CHEP: 'Bài nghe chép', APP_PLANS: 'Bảng giá: gói khóa học', PROMOS: 'Mã giới thiệu', UPSELL: 'Gợi ý & nâng lên Trọn bộ (cách bán cũ)',
    EARLY: 'Early bird', AFI: 'Tài trợ thành viên: đường dẫn & chữ', HOMEWORK: 'Bài học viên nộp: chữ & thang điểm', CONSULT: 'Hỏi tư vấn trước', MENTOR_ROOM: 'Khung giờ & phòng Mentor', MENTOR: 'Gói lẻ của Mentor', MENTOR_UNITS: 'Mentor theo ngày, tuần, tháng', TUTOR: 'Mentor 1-1, Giáo viên 1-1', CAMPS: 'Chiến dịch ưu đãi', BUDDIES: 'Bạn đồng hành', BUBBLES: 'Lời nhắn theo ngữ cảnh',
    EXAM_CENTERS: 'Đơn vị tổ chức thi', EXAM_REG: 'Đơn đăng ký thi', RULES: 'Quy tắc học', DISPLAY: 'Cỡ hiển thị', PAYMENT: 'Thanh toán', LESSON_RANKS: 'Danh hiệu cuối phần', COURSE_TITLES: 'Danh hiệu sưu tầm', UI_TEXT: 'Trang chủ',
    TOUR: 'Tour học viên', HINTS: 'Mẹo lần đầu', DIFFS: 'Nhãn độ khó', REPORT_REASONS: 'Lý do phản ánh', REG_PURPOSES: 'Mục đích thi', CONTACT: 'Thông tin trung tâm', UI_EDITS: 'Chữ & ảnh sửa trên app',
    COURSE_MAP: 'Sơ đồ lộ trình', LEVEL_COLORS: 'Màu trình độ', WORD_PIC: 'Hình từ vựng', TOPIC_ART: 'Hình chủ đề', POS: 'Loại từ', MAIN_COURSE: 'Khóa chính',
    ADMIN_TOUR: 'Tour quản trị', MENTOR_TOUR: 'Tour Cổng Mentor', ADMIN_GUIDES: 'Sổ tay công việc', NHAN_SU: 'Mô tả chức danh' };

  if (window.ITTS_ADMIN) return;
  const norm = (t) => String(t == null ? '' : t).toLowerCase().replace(/[*_`]+/g, ' ').replace(/\s+/g, ' ').trim();
  const isO = (v) => v && typeof v === 'object' && !Array.isArray(v);

  /* ---------- 1. Áp Chữ & ảnh sửa trên app (mọi học viên) ---------- */
  let TX = null, AT = null, IM = null, REF;
  const build = () => {
    REF = A.UI_EDITS; const U = isO(A.UI_EDITS) ? A.UI_EDITS : {};
    TX = new Map(); AT = new Map(); IM = new Map();
    (Array.isArray(U.text) ? U.text : []).forEach((r) => { if (!r || typeof r.from !== 'string' || !r.from.trim() || r.to == null || r.on === false) return; (r.attr ? AT : TX).set(r.attr ? r.attr + '\u0000' + r.from.trim() : r.from.trim(), String(r.to)); });
    (Array.isArray(U.img) ? U.img : []).forEach((r) => { if (r && r.from && r.to && r.on !== false) IM.set(String(r.from), String(r.to)); });
  };
  /* Giữ chữ gốc trên phần tử đã thay để lần chọn sau vẫn nhận ra (và để sửa tiếp chữ đã sửa) */
  const ORIG = new WeakMap(), DONE = new WeakMap();
  function applyIn(root) {
    if (!TX || REF !== A.UI_EDITS) build();
    if (!TX.size && !AT.size && !IM.size) return;
    if (TX.size) {
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && n.parentElement.closest('script,style,textarea,#adm-drawer,.le-pop') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        const raw = A.ngat.bo(n.nodeValue), t = raw.trim(); /* bỏ dấu cách dính (ngat-dong.js) trước khi so */ if (!t || DONE.get(n) === t) continue;
        const to = TX.get(t); if (to == null || to === t) continue;
        ORIG.set(n, t); DONE.set(n, to.trim()); n.nodeValue = raw.replace(t, to);
      }
    }
    if (AT.size && root.querySelectorAll) root.querySelectorAll('[placeholder],[aria-label],[title]').forEach((el) => ['placeholder', 'aria-label', 'title'].forEach((a) => { const v = el.getAttribute(a); if (v == null) return; const to = AT.get(a + '\u0000' + v.trim()); if (to != null && to !== v) { if (a === 'placeholder') el.dataset.leAttr = v; el.setAttribute(a, to); } }));
    if (IM.size && root.querySelectorAll) root.querySelectorAll('img[src]').forEach((im) => { const s = im.getAttribute('src'), to = IM.get(s); if (to && to !== s) { im.dataset.leFrom = s; im.setAttribute('src', to); } });
  }
  A.uiEditsRefresh = () => { build(); applyIn(document.body); };
  let pend = false;
  const flush = () => { pend = false; applyIn(document.body); };
  const mo = new MutationObserver(() => { if (pend || (!TX && !A.UI_EDITS)) return; pend = true; requestAnimationFrame(flush); });
  const start = () => { build(); applyIn(document.body); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);

  /* ---------- 3. ?hl=<chữ> (từ nút "Xem trên app" của trang quản trị): tô sáng chỗ hiện chữ đó ---------- */
  const literal = (t) => String(t || '').split(/\{[\w.]+\}/).map((x) => x.trim()).sort((a, b) => b.length - a.length)[0] || '';
  A.leFind = (t) => {
    const n = norm(literal(t)).slice(0, 70); if (n.length < 2) return null;
    let best = null, bl = 1e9;
    document.querySelectorAll('body *').forEach((el) => {
      if (el.closest('svg,script,style,#adm-drawer,#adm-fab,.le-bar')) return;
      const tx = norm(el.tagName === 'IMG' ? el.getAttribute('src') : el.textContent || el.getAttribute('placeholder'));
      if (tx.length < n.length || tx.indexOf(n) < 0 || !el.getClientRects().length) return;
      if (tx.length < bl) { best = el; bl = tx.length; }
    });
    return best;
  };
  let giuHl = 0;
  A.leShow = (t, quiet) => {
    document.querySelectorAll('.itts-pv-hl').forEach((x) => x.classList.remove('itts-pv-hl'));
    let el = A.leFind(t);
    if (!el) { if (!quiet && A.toast) A.toast('Chữ này không hiện ở trang đang mở. Có thể nó chỉ hiện trong hộp thoại, thông báo hoặc theo tình huống.'); return false; }
    el.classList.add('itts-pv-hl'); el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    /* Màn vẽ lại trong lúc đang tô (dữ liệu vừa tải xong, thẻ khác vừa ghi) thì tô lại đúng chữ đó */
    clearInterval(giuHl); const het = Date.now() + 6000;
    giuHl = setInterval(() => { if (Date.now() > het) { clearInterval(giuHl); el.classList.remove('itts-pv-hl'); } else if (!el.isConnected) { const m = A.leFind(t); if (m) { el = m; el.classList.add('itts-pv-hl'); } } }, 200);
    return true;
  };
  {
    const sp = new URLSearchParams(location.search), hl = sp.get('hl');
    if (hl) {
      sp.delete('hl'); history.replaceState(null, '', location.pathname + (sp.toString() ? '?' + sp : '') + A.loc.hash);
      if (!document.getElementById('itts-link-css')) { const css = document.createElement('style'); css.id = 'itts-link-css'; css.textContent = '.itts-pv-hl{outline:3px solid #2563EB!important;outline-offset:3px;border-radius:6px;background-color:rgba(37,99,235,.08)!important}'; document.head.appendChild(css); }
      let k = 0; const tick = () => { if (A.leFind(hl) || ++k > 40) return A.leShow(hl); setTimeout(tick, 250); };
      /* Đợi trang tải xong mới tô: máy chậm mà tô sớm thì hết 6 giây trước khi người xem thấy trang (30/12/2026). Tải quá 15 giây thì tô luôn */
      let da = 0; const chay = () => { if (!da++) setTimeout(tick, 400); }; if (document.readyState === 'complete') chay(); else { addEventListener('load', chay, { once: true }); setTimeout(chay, 15000); }
    }
  }

  if (window.ITTS_PV) return; /* khung xem trước của trình soạn: chỉ cần áp chữ, không có nút chọn */

  /* ---------- 2. Chọn chỗ để sửa ---------- */
  const SKIP = ['UI_EDITS', 'ADMIN_TOUR', 'ADMIN_GUIDES', 'NHAN_SU'];
  /* Mọi chữ trong nội dung admin: { key, path, v } */
  function leaves() {
    const out = [];
    (A.CONTENT_KEYS || []).forEach((key) => {
      if (SKIP.includes(key)) return;
      const walk = (v, path) => {
        if (typeof v === 'string') { if (v.trim().length >= 2) out.push({ key, path, v }); return; }
        if (Array.isArray(v)) v.forEach((x, i) => walk(x, path.concat(i)));
        else if (isO(v)) Object.keys(v).forEach((k) => walk(v[k], path.concat(k)));
      };
      walk(A[key], []);
    });
    return out;
  }
  const tplRe = (v) => { const parts = norm(v).split(/\{[\w.]+\}/); if (parts.length < 2) return null; const lit = parts.join('').replace(/\s/g, ''); if (lit.length < 6) return null; try { return new RegExp('^' + parts.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.{0,60}?') + '$'); } catch (e) { return null; } };
  /* Tìm nguồn của chữ vừa chọn: khớp đúng cả chữ, khớp mẫu có {biến}, rồi tới chữ dài nằm trong khối */
  /* Chữ ngắn trùng với nội dung của trang khác (vd. "Luyện tập" vừa là tên menu vừa là tên nhóm trong tour) thì không tính là nguồn */
  const here = (l) => { const r = A.editRoute(l.key, l.path), h = (A.loc.hash || '#/').split('?')[0]; return r === '#/' || l.key === 'UI_TEXT' || l.key === 'GOAL' || h === r || h.startsWith(r + '/') || r.startsWith(h + '/') || !['TOUR', 'VSTEP_SESSIONS', 'COURSE_SESSIONS', 'PRACTICE', 'MOCKS', 'VOCAB_TOPICS', 'VTOPICS', 'SYLLABUS', 'COPY_EXTRA', 'SHADOW', 'PHRASES', 'PIC_SETS', 'EXAM_CENTERS', 'EXAM_SESSIONS'].includes(l.key); };
  function sources(texts, img) {
    const L = leaves(), found = [], seen = new Set();
    const add = (l, how) => { const id = l.key + JSON.stringify(l.path); if (seen.has(id) || (norm(l.v).length < 30 && !here(l))) return; seen.add(id); found.push(Object.assign({ how }, l)); };
    if (img) { L.forEach((l) => { if (l.v === img || (img.length > 30 && l.v.endsWith(img.split('/').pop()) && !/^data:/.test(img))) add(l, 'img'); }); return found; }
    const N = L.map((l) => ({ l, n: norm(l.v) }));
    for (const raw of texts) {
      const c = norm(raw); if (c.length < 2) continue;
      N.forEach((x) => { if (x.n === c) add(x.l, 'exact'); });
      if (found.length) return found;
      N.forEach((x) => { if (x.n.includes('{')) { const re = tplRe(x.l.v); if (re && re.test(c)) add(x.l, 'tpl'); } });
      if (found.length) return found;
    }
    const c = norm(texts[texts.length - 1] || '');
    N.filter((x) => x.n.length >= 12 && c.includes(x.n)).sort((a, b) => b.n.length - a.n.length).slice(0, 4).forEach((x) => add(x.l, 'part'));
    return found;
  }
  const encPath = (path) => path.map((s) => '/' + (typeof s === 'number' ? s : '~' + encodeURIComponent(s))).join('');
  /* Đường dẫn trang quản trị: mở mục ở tầng phần tử danh sách gần nhất (cả nhóm), ô chính xác được focus sau khi ngăn tải xong */
  const adminHash = (key, path) => '#/du-lieu/' + key + encPath(['VSTEP_SESSIONS', 'COURSE_SESSIONS', 'PRACTICE', 'MOCKS', 'SYLLABUS'].includes(key) ? path : path.slice(0, -1));
  const where = (s) => [A.KEY_LABEL[s.key] || s.key].concat(s.path.map((x) => (typeof x === 'number' ? 'mục ' + (x + 1) : x))).join(' › ');
  function openSource(s) {
    A.adminEdit(adminHash(s.key, s.path), { p: s.key + ':' + JSON.stringify(s.path), text: s.v });
  }

  /* Bản nháp admin: đọc, ghi Chữ & ảnh sửa trên app */
  const draftGet = () => { try { const d = JSON.parse(localStorage.getItem('itts-admin-draft') || '{}'); return isO(d) ? d : {}; } catch (e) { return {}; } };
  function saveUi(kind, row) {
    const cur = isO(A.UI_EDITS) ? JSON.parse(JSON.stringify(A.UI_EDITS)) : {};
    const list = Array.isArray(cur[kind]) ? cur[kind] : (cur[kind] = []);
    if (kind === 'text' && !Array.isArray(cur.img)) cur.img = []; if (kind === 'img' && !Array.isArray(cur.text)) cur.text = [];
    const i = list.findIndex((r) => r && r.from === row.from && (r.attr || '') === (row.attr || ''));
    if (row.to == null || row.to === row.from) { if (i >= 0) list.splice(i, 1); } else if (i >= 0) Object.assign(list[i], row); else list.push(row);
    const d = draftGet(); d.UI_EDITS = cur; try { localStorage.setItem('itts-admin-draft', JSON.stringify(d)); } catch (err) { A.toast('Chưa lưu được vì bộ nhớ trình duyệt đã đầy. Bạn dùng link ảnh thay cho tải ảnh lên nhé.', { type: 'err', long: true }); return false; }
    A.applyContent({ UI_EDITS: cur });
    /* Chữ đã thay về lại chữ gốc trước khi áp danh sách mới (để bỏ sửa hoặc sửa lần hai đều đúng) */
    if (kind === 'text') { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) { const o = ORIG.get(n); if (o === row.from) { n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), o); ORIG.delete(n); DONE.delete(n); } } }
    if (kind === 'img') document.querySelectorAll('img[data-le-from]').forEach((im) => { if (im.dataset.leFrom === row.from) { im.setAttribute('src', row.from); delete im.dataset.leFrom; } });
    if (kind === 'text' && row.attr) document.querySelectorAll(`[${row.attr}]`).forEach((el) => { if (el.dataset.leAttr === row.from) el.setAttribute(row.attr, row.from); });
    A.uiEditsRefresh();
  }

  /* Ảnh tải lên: thu nhỏ còn tối đa 1200px để file nội dung không quá nặng */
  const shrink = (file) => new Promise((ok, no) => { const url = URL.createObjectURL(file), im = new Image(); im.onload = () => { const k = Math.min(1, 1200 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL(/png|svg|gif/.test(file.type) ? 'image/png' : 'image/jpeg', 0.85)); }; im.onerror = no; im.src = url; });

  /* Hộp sửa tại chỗ (dùng lại khung .dlg và ô .tpk-in của "Thêm bước tour") */
  function popup(o) {
    const back = document.createElement('div'); back.className = 'dlg-back le-pop';
    const srcList = o.srcs.length ? `<div class="le-srcs flex flex-col gap-2 w-full"><p class="muted">${o.srcs.length > 1 ? 'Chữ này có trong nội dung ở ' + o.srcs.length + ' chỗ. Chọn chỗ muốn sửa:' : 'Chữ này lấy từ nội dung soạn trong trang quản trị:'}</p>${o.srcs.slice(0, 6).map((s, i) => `<button type="button" class="le-src" data-le="src" data-i="${i}"><b>${A.esc(where(s))}</b><span>${A.esc(s.v.length > 90 ? s.v.slice(0, 90) + '…' : s.v)}</span></button>`).join('')}</div>` : '';
    const editor = o.img
      ? `<div class="le-img flex flex-col gap-2.5 w-full"><img src="${A.esc(o.cur)}" alt=""><label>Link ảnh mới<input class="tpk-in" id="le-url" placeholder="https://… hoặc tải ảnh lên" value="${A.esc(o.to && !/^data:/.test(o.to) ? o.to : '')}" spellcheck="false"></label><label class="btn btn-sm b-o self-start cursor-pointer">Tải ảnh lên<input type="file" accept="image/*" id="le-file" hidden></label></div>`
      : `<label>${o.attr ? 'Chữ gợi ý trong ô' : 'Chữ mới'}<textarea class="tpk-in" id="le-to" rows="${Math.min(6, Math.max(2, Math.ceil(o.cur.length / 50)))}">${A.esc(o.to != null ? o.to : o.cur)}</textarea></label>`;
    const uiNote = o.srcs.length ? '<p class="muted mx-0 mt-1 mb-0">Hoặc chỉ đổi chữ hiển thị ở chỗ này (không đổi nội dung gốc):</p>' : `<p class="muted">${o.img ? 'Ảnh này nằm trong giao diện app.' : 'Chữ này nằm trong giao diện app (nút, nhãn, tiêu đề).'} Đổi ở đây thì mọi chỗ đang hiện ${o.img ? 'đúng ảnh này' : 'đúng chữ này'} đổi theo, lưu vào Chữ & ảnh sửa trên app trong trang quản trị.</p>`;
    back.innerHTML = `<section class="dlg tpk-form text-left items-stretch max-w-[520px]" role="dialog" aria-modal="true" aria-labelledby="le-t"><button class="dlg-x" data-le="x" aria-label="Đóng">×</button>
      <h2 id="le-t">${o.img ? 'Sửa ảnh' : 'Sửa chữ'}</h2>${o.from !== o.cur ? `<p class="muted le-was [&_b]:text-ink">Chữ gốc: <b>${A.esc(o.from)}</b></p>` : ''}${srcList}${uiNote}${editor}
      <div class="dlg-acts">${o.had ? '<button class="btn b-o" data-le="undo">Về chữ gốc</button>' : ''}<button class="btn b-o" data-le="x">Hủy</button><button class="btn b-r" data-le="ok">Lưu vào bản nháp</button></div></section>`;
    document.body.appendChild(back);
    const f = back.querySelector('#le-to, #le-url'); if (f && !o.srcs.length) { f.focus(); if (f.select) f.select(); }
    const close = () => { back.remove(); if (o.el) o.el.classList.remove('tpk-picked'); };
    let upData = null;
    back.addEventListener('change', async (e) => { if (e.target.id === 'le-file' && e.target.files[0]) { try { upData = await shrink(e.target.files[0]); back.querySelector('.le-img img').src = upData; back.querySelector('#le-url').value = ''; } catch (er) { A.toast('Không đọc được ảnh này'); } } });
    back.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
    back.addEventListener('click', (e) => {
      const b = e.target.closest('[data-le]'); if (!b) { if (e.target === back) close(); return; }
      const a = b.dataset.le;
      if (a === 'x') return close();
      if (a === 'src') { close(); openSource(o.srcs[+b.dataset.i]); return; }
      const at = A.loc.hash || '#/';
      if (a === 'undo') { saveUi(o.img ? 'img' : 'text', { from: o.from, attr: o.attr || undefined, to: null }); close(); A.toast('Đã trả về như gốc (trong bản nháp)'); return; }
      if (o.img) { const to = upData || back.querySelector('#le-url').value.trim(); if (!to) return; if (saveUi('img', { from: o.from, to, at }) === false) return; }
      else { const to = back.querySelector('#le-to').value.replace(/\s+$/, ''); if (!to.trim()) { back.querySelector('#le-to').focus(); return; } const row = { from: o.from, to, at }; if (o.attr) row.attr = o.attr; if (saveUi('text', row) === false) return; }
      close(); A.toast('Đã lưu vào bản nháp. Xuất bản trong trang quản trị để học viên thấy.');
    });
  }

  /* Chữ đúng chỗ con trỏ: lấy nút chữ (text node) dưới điểm bấm, rồi các khung bao ngoài để tìm nguồn */
  const textAt = (x, y) => {
    let r = null;
    try { if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); r = p && p.offsetNode; } else if (document.caretRangeFromPoint) { const p = document.caretRangeFromPoint(x, y); r = p && p.startContainer; } } catch (e) { r = null; }
    return r && r.nodeType === 3 && r.nodeValue.trim() ? r : null;
  };
  let picking = false;
  A.lePick = () => {
    if (picking) return; picking = true;
    const box = document.createElement('div'); box.className = 'tpk-box';
    const bar = document.createElement('div'); bar.className = 'tpk-bar le-bar'; bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>Bấm vào chữ hoặc ảnh muốn sửa</span><button type="button" class="btn btn-sm b-o" data-lpk="x">Xong</button>';
    document.body.append(box, bar); document.body.classList.add('tpk-on');
    let cur = null;
    const ok = (el) => el && !el.closest('.tpk-bar,#adm-fab,#adm-drawer,.le-pop,.adm-menu') && el !== document.body && el !== document.documentElement && !/^(app|full)$/.test(el.id);
    const show = (el) => { cur = el; if (!el) { box.style.display = 'none'; return; } const b = el.getBoundingClientRect(), z = A.zf ? A.zf() : 1; Object.assign(box.style, { display: 'block', left: b.left / z - 4 + 'px', top: b.top / z - 4 + 'px', width: b.width / z + 8 + 'px', height: b.height / z + 8 + 'px' }); };
    const target = (e) => { const tn = textAt(e.clientX, e.clientY), el = document.elementFromPoint(e.clientX, e.clientY); return { tn, el: tn && ok(tn.parentElement) && tn.parentElement.contains(el) ? tn.parentElement : el }; };
    const move = (e) => { const t = target(e); show(ok(t.el) ? t.el : null); };
    const end = () => { picking = false; box.remove(); bar.remove(); document.body.classList.remove('tpk-on'); removeEventListener('pointermove', move, true); removeEventListener('click', click, true); removeEventListener('keydown', key, true); removeEventListener('scroll', rs, true); };
    const rs = () => cur && show(cur);
    const key = (e) => { if (e.key === 'Escape') { e.preventDefault(); end(); } };
    const click = (e) => {
      if (e.target.closest('[data-lpk="x"]')) { e.preventDefault(); e.stopPropagation(); end(); return; }
      if (e.target.closest('.le-pop')) return;
      const t = target(e); if (!ok(t.el)) return;
      e.preventDefault(); e.stopPropagation(); end(); pickAt(t.el, t.tn);
    };
    addEventListener('pointermove', move, true); addEventListener('click', click, true); addEventListener('keydown', key, true); addEventListener('scroll', rs, true);
  };
  function pickAt(el, tn) {
    el.classList.add('tpk-picked');
    const img = el.tagName === 'IMG' ? el : (!tn && el.querySelector && el.querySelectorAll('img').length === 1 && !norm(el.textContent) ? el.querySelector('img') : null);
    if (img) {
      const from = img.dataset.leFrom || img.getAttribute('src');
      const row = ((A.UI_EDITS || {}).img || []).find((r) => r && r.from === from);
      return popup({ el, img: true, from, cur: img.getAttribute('src'), to: row && row.to, had: !!row, srcs: sources([], from) });
    }
    if (!tn && el.closest('svg')) { el.classList.remove('tpk-picked'); A.toast('Đây là biểu tượng trong bộ icon chung, không sửa riêng từng chỗ. Hình các bé sửa ở Bạn đồng hành.'); return; }
    const field = /^(INPUT|TEXTAREA)$/.test(el.tagName) && el.getAttribute('placeholder') ? el : null;
    if (field) {
      const from = field.dataset.leAttr || field.getAttribute('placeholder');
      const row = ((A.UI_EDITS || {}).text || []).find((r) => r && r.attr === 'placeholder' && r.from === from);
      return popup({ el, attr: 'placeholder', from, cur: field.getAttribute('placeholder'), to: row && row.to, had: !!row, srcs: sources([from]) });
    }
    if (!tn) { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) if (n.nodeValue.trim()) { tn = n; break; } }
    if (!tn) { el.classList.remove('tpk-picked'); A.toast('Chỗ này không có chữ để sửa. Bấm đúng vào chữ hoặc ảnh.'); return; }
    const curT = A.ngat.bo(tn.nodeValue).trim(), from = ORIG.get(tn) || curT;
    /* Chữ để tìm nguồn: chữ gốc của nút chữ, rồi chữ của các khung bao ngoài (đoạn văn, thẻ) */
    const texts = [from]; for (let e = tn.parentElement, i = 0; e && i < 4 && !/^(app|full)$/.test(e.id); e = e.parentElement, i++) { const x = A.ngat.bo(e.textContent).trim(); if (x && x.length <= 600 && !texts.includes(x)) texts.push(x); }
    const row = ((A.UI_EDITS || {}).text || []).find((r) => r && !r.attr && r.from === from);
    popup({ el, from, cur: curT, to: row && row.to, had: !!row, srcs: row ? [] : sources(texts) });
  }
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-lepick]'); if (b) { e.preventDefault(); e.stopPropagation(); A.lePick(); } }, true);
})(window.App);
