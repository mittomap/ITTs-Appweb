/* =========================================================
   Trang quản trị nội dung The Tutors
   - Đọc toàn bộ dữ liệu nội dung của app (khóa, buổi học, đề, từ vựng, module, giá, lời các bé).
   - Sửa trên bản làm việc, bấm Lưu để ghi vào bản nháp (localStorage 'itts-admin-draft').
   - App trên cùng máy dùng bản nháp ngay khi bật xem trước. Xuất file content-data.js để áp cho mọi học viên.
   ========================================================= */
(function (A) {
  const esc = A.esc, icon = A.icon;
  const clone = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const DK = 'itts-admin-draft', LK = 'itts-admin-log', PK = 'itts-admin-preview';
  const KEYS = A.CONTENT_KEYS, DEF = A.CONTENT_DEFAULTS;
  /* Bản đã xuất bản: file content-data.js trên website, cộng mốc “đã xuất bản” ghi trên máy này */
  const PUB = Object.assign({}, (() => { try { return A.draftOpen(JSON.parse(localStorage.getItem('itts-admin-pub') || '{}')) || {}; } catch (e) { return {}; } })(), A.CONTENT_PUBLISHED || {});
  /* Trang admin độc lập (artifact riêng) đặt window.ITTS_APP_URL là link app học viên; chạy cạnh app thì dùng index.html. */
  const APP_URL = window.ITTS_APP_URL || '';
  /* Cổng Mentor (mentor.html): cùng mã trang quản trị nhưng chỉ còn các trang của Mentor */
  const PORTAL = window.ITTS_PORTAL === 'mentor';
  const appHref = (hash) => esc((APP_URL || 'index.html') + (APP_URL ? '' : hash));
  const appTarget = APP_URL ? ' target="_blank" rel="noopener"' : '';
  /* Đọc dữ liệu lưu trên máy, sai kiểu (dữ liệu cũ, bị sửa tay) thì dùng mặc định để trang không hỏng */
  const readJSON = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || ''); if (Array.isArray(d)) return Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : d; return v && typeof v === 'object' && !Array.isArray(v) ? v : d; } catch (e) { return d; } };
  let DRAFT = A.draftOpen(readJSON(DK, {})); /* bản nháp cất gọn: content.js, draftPack */
  /* Question template: bản nháp, bản xuất bản kiểu cũ được chuyển sang dạng theo đặc tả (giống app) để không báo “có thay đổi” giả */
  if (A.qt) { A.qt.migrateAll(DRAFT); A.qt.migrateAll(PUB); }
  const ok = (k, v) => !A.contentOK || A.contentOK(k, v);
  const fill = (k, v, src) => (A.contentFill ? A.contentFill(k, v, DEF[k], src && src._mv && src._mv[k]) : v);
  const base = (k) => (k in PUB && ok(k, PUB[k]) ? fill(k, PUB[k], PUB) : DEF[k]);
  const saved = (k) => (k in DRAFT && ok(k, DRAFT[k]) ? fill(k, DRAFT[k], DRAFT) : base(k));
  /* Trộn ba bản khi hai tab cùng sửa một khóa: o = bản lúc mở, a = tab này, b = tab kia. Chỗ nào chỉ một bên sửa thì lấy bên đó; cùng một ô thì lấy tab đang lưu */
  const merge3 = (o, a, b) => {
    if (same(a, b) || same(b, o)) return a; if (same(a, o)) return b;
    const T = [o, a, b], obj = (x) => x && typeof x === 'object' && !Array.isArray(x), ids = (x) => x.map((y) => obj(y) && y.id);
    if (T.every(obj)) { const r = {}; [...new Set(Object.keys(a).concat(Object.keys(b)))].forEach((k) => { const v = merge3(o[k], a[k], b[k]); if (v !== undefined) r[k] = v; }); return r; }
    if (!T.every(Array.isArray)) return a;
    if (T.every((x) => ids(x).every(Boolean) && new Set(ids(x)).size === x.length)) { const at = (x, id) => x.find((y) => y.id === id), r = []; a.forEach((x) => { if (at(b, x.id) || !at(o, x.id)) r.push(at(b, x.id) ? merge3(at(o, x.id), x, at(b, x.id)) : x); else if (!same(x, at(o, x.id))) r.push(x); }); b.forEach((x) => { if (!at(a, x.id) && !at(o, x.id)) r.push(x); }); return r; }
    /* Mảng không có id: chỉ ghép theo vị trí khi mỗi vị trí nhiều nhất một bên sửa; cùng sửa một chỗ (hoặc bên kia chèn, đổi thứ tự) thì giữ nguyên bản đang lưu, không lai câu này với đáp án câu kia */
    return a.length === b.length && a.length === o.length && a.every((x, i) => same(x, o[i]) || same(b[i], o[i]) || same(x, b[i])) ? a.map((x, i) => (same(x, o[i]) ? b[i] : x)) : a;
  };
  const readDraft = () => { const d = A.draftOpen(readJSON(DK, {})); if (A.qt) A.qt.migrateAll(d); return d; };
  /* Ghi bản nháp: đọc lại bản trên máy trước (tab khác, Sửa trực tiếp trên app có thể vừa lưu), chỉ thay các khóa đang sửa. Trả false nếu máy hết bộ nhớ */
  function putDraft(keys) {
    const cur = readDraft(), clean = KEYS.filter((k) => !keys.includes(k) && same(W[k], saved(k))), mv = Object.assign({}, cur._mv), next = {};
    keys.forEach((k) => { const o = k in DRAFT ? DRAFT[k] : undefined, t = k in cur ? cur[k] : undefined; if (!same(o, t)) next[k] = merge3(saved(k), W[k], t !== undefined && ok(k, t) ? fill(k, t, cur) : base(k)); });
    keys.forEach((k) => { const v = k in next ? next[k] : W[k]; if (same(v, base(k))) { delete cur[k]; delete mv[k]; } else { cur[k] = clone(v); if (A.contentStamp) mv[k] = A.contentStamp(k); } });
    cur._mv = mv;
    const ghi = () => localStorage.setItem(DK, JSON.stringify(A.draftPack(cur)));
    try { try { ghi(); } catch (e) { localStorage.removeItem('itts-admin-snap'); ghi(); } /* đầy bộ nhớ: bỏ các bản chụp cũ, ưu tiên bản nháp */ } catch (e) { A.toast('Chưa lưu được vì bộ nhớ trình duyệt đã đầy. Bạn thay ảnh tải lên bằng link ảnh, hoặc xuất bản rồi thử lại.', { type: 'err', sticky: true, key: 'draft-full' }); return false; }
    Object.keys(next).forEach((k) => { W[k] = clone(next[k]); }); const old = DRAFT; DRAFT = cur;
    clean.forEach((k) => { if (!same(old[k], cur[k])) W[k] = clone(saved(k)); });
    return true;
  }
  /* Tab khác vừa lưu bản nháp: nhận ngay phần tab này không sửa; phần đang sửa dở thì trộn lúc lưu */
  let cho = false; const nhanTab = () => {
    /* đang gõ trong ô: đợi rời ô, để trình soạn không gõ tiếp vào bản đã bị thay (lúc lưu vẫn trộn với bản trên máy) */
    const go = document.activeElement; if (go && /^(INPUT|TEXTAREA|SELECT)$/.test(go.tagName)) { if (!cho) { cho = true; go.addEventListener('blur', () => setTimeout(() => { cho = false; nhanTab(); }, 50), { once: true }); } return; }
    const cur = readDraft(), old = DRAFT, D = Object.assign({}, cur); let n = 0;
    KEYS.forEach((k) => { if (same(old[k], cur[k])) return; if (same(W[k], saved(k))) n++; else if (k in old) D[k] = old[k]; else delete D[k]; });
    const hit = KEYS.filter((k) => !same(old[k], D[k])); DRAFT = D; hit.forEach((k) => { W[k] = clone(saved(k)); });
    const f = document.activeElement; if (n && A.adm && !(f && /^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName))) A.adm.rerender();
  };
  window.addEventListener('storage', (e) => { if (e.key === DK) nhanTab(); });
  const W = {};
  KEYS.forEach((k) => { W[k] = clone(saved(k)); });
  /* Hướng dẫn trang quản trị chạy theo bản đang sửa (W): sửa lời, bấm Xem thử là thấy ngay, chưa cần lưu */
  Object.defineProperty(A, 'ADMIN_TOUR', { configurable: true, get: () => W.ADMIN_TOUR, set: (v) => { W.ADMIN_TOUR = v; } });
  if ('MENTOR_TOUR' in W) Object.defineProperty(A, 'MENTOR_TOUR', { configurable: true, get: () => W.MENTOR_TOUR, set: (v) => { W.MENTOR_TOUR = v; } });
  /* Khóa IELTS đã bỏ: bản nháp / xuất bản cũ còn giữ thì lọc khỏi chỗ soạn */
  if (Array.isArray(W.COURSES)) W.COURSES = W.COURSES.filter((c) => !(c && (/^ielts-/.test(c.id || '') || c.exam === 'IELTS')));
  ['SYLLABUS', 'COURSE_INFO', 'COURSE_SESSIONS'].forEach((k) => { const o = W[k]; if (o && typeof o === 'object' && !Array.isArray(o)) Object.keys(o).forEach((id) => { if (/^ielts-/.test(id)) delete o[id]; }); });
  const dirtyKeys = () => KEYS.filter((k) => !same(W[k], saved(k)));
  /* Phần sửa nội dung chưa bấm Lưu thay đổi: rời trang thì giữ trên máy (kèm dấu của bản đã lưu lúc đó), mở lại thì khôi phục, không hỏi "Tải lại trang?" (anh 17/12/2026).
     Chỉ khôi phục mục mà bản đã lưu chưa đổi từ lúc đó (không đè phần vừa lưu ở tab khác). Cổng Mentor, khung Sửa trang này không dùng */
  const ADM_RK = 'itts-admin-unsaved', ADM_ON = !PORTAL && !/[?&]embed=1\b/.test(location.search);
  const sig = (v) => { const t = JSON.stringify(v == null ? null : v); let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return t.length + ':' + h; };
  if (ADM_ON) try { const r = JSON.parse(localStorage.getItem(ADM_RK) || 'null'); if (r) r.v = A.draftOpen(r.v); if (r && r.v && Date.now() - (+r.at || 0) < 7 * 864e5) { const ks = Object.keys(r.v).filter((k) => KEYS.includes(k) && (r.b || {})[k] === sig(saved(k)) && !same(r.v[k], saved(k))); ks.forEach((k) => { W[k] = r.v[k]; }); if (ks.length) setTimeout(() => { try { markDirty(); A.toast('Đã khôi phục phần đang sửa chưa lưu. Bấm Lưu thay đổi để giữ, hoặc Hoàn tác', { long: true }); } catch (x) { /* bỏ qua */ } }, 600); } } catch (e) { /* bỏ qua */ }
  /* Ghi gộp: giữ phần tab khác đã cất (nếu bản đã lưu chưa đổi), thay phần tab này đang sửa; drop = các khóa vừa Hoàn tác thì bỏ khỏi chỗ cất */
  const admStash = (drop) => { if (!ADM_ON) return true; try { let r = null; try { r = JSON.parse(localStorage.getItem(ADM_RK) || 'null'); } catch (x) { r = null; } if (r) r.v = A.draftOpen(r.v); const v = {}, b = {}; if (r && r.v) Object.keys(r.v).forEach((k) => { if (KEYS.includes(k) && (r.b || {})[k] === sig(saved(k)) && !(drop || []).includes(k)) { v[k] = r.v[k]; b[k] = r.b[k]; } }); if (!drop) dirtyKeys().forEach((k) => { v[k] = W[k]; b[k] = sig(saved(k)); }); if (!Object.keys(v).length) localStorage.removeItem(ADM_RK); else localStorage.setItem(ADM_RK, JSON.stringify({ v: A.draftPack(v), b, at: Date.now() })); return true; } catch (x) { return false; } };
  const draftKeys = () => KEYS.filter((k) => k in DRAFT && !same(DRAFT[k], base(k)));

  /* ---------------- Cấu trúc menu ---------------- */
  const SVG = (d, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    video: SVG('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/>'),
    eye: SVG('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    eyeOff: SVG('<path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.6 3.5M6.6 6.6C3.8 8.3 2 12 2 12s3.5 7 10 7c1.8 0 3.4-.5 4.8-1.3"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/>'),
    dash: SVG('<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>'),
    course: SVG('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>'),
    test: SVG('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>'),
    vocab: SVG('<rect x="3" y="5" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>'),
    module: SVG('<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><path d="M17 13v8M13 17h8"/>'),
    price: SVG('<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>'),
    buddy: SVG('<circle cx="12" cy="13" r="8"/><path d="M9 12h.01M15 12h.01M9.5 16a3.5 3.5 0 0 0 5 0M12 5c0-2 1.5-3 3-3"/>'),
    sys: SVG('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    search: SVG('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', 16),
    plus: SVG('<path d="M12 5v14M5 12h14"/>', 16),
    copy: SVG('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>', 15),
    trash: SVG('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', 15),
    up: SVG('<path d="M12 19V5M6 11l6-6 6 6"/>', 15),
    down: SVG('<path d="M12 5v14M6 13l6 6 6-6"/>', 15),
    edit: SVG('<path d="M4 20h4L19 9l-4-4L4 16z"/>', 15),
    menu: SVG('<path d="M4 6h16M4 12h16M4 18h16"/>', 20),
    ext: SVG('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', 15),
    undo: SVG('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>', 15),
    chat: SVG('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
    chev: SVG('<path d="M9 6l6 6-6 6"/>', 15),
    flag: SVG('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    pace: SVG('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M10 2h4"/>'),
    guide: SVG('<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>'),
    help: SVG('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17.3h.01"/>'),
    reg: SVG('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/><path d="M15 17l1.5 1.5L19 16"/>'),
    inbox: SVG('<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5.5 5h13L21 13v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z"/>'),
    users: SVG('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>'),
    logout: SVG('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 16l-4-4 4-4M6 12h10"/>', 18),
    cal: SVG('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>')
  };
  /* Lời giới thiệu trang: chỉ hiện câu đầu, phần hướng dẫn dài gập vào “Xem cách dùng” để đầu trang gọn. */
  const descHtml = (t) => {
    t = String(t || ''); if (!t) return '';
    const m = t.length > 170 && t.slice(20).match(/\.\s/), cut = m ? 20 + m.index + 1 : 0;
    if (!cut || t.length - cut < 40) return `<p class="qtr-mute">${esc(t)}</p>`;
    return `<p class="qtr-mute">${esc(t.slice(0, cut))}</p><details class="qtr-desc"><summary>Xem cách dùng ${IC.chev}</summary><p class="qtr-mute">${esc(t.slice(cut).trim())}</p></details>`;
  };
  const SECTIONS = [
    { g: 'Hôm nay', ic: 'dash', items: [
      { id: 'dash', name: 'Tổng quan', ic: 'dash' },
      { id: 'moban', name: 'Sẵn sàng mở bán', ic: 'flag' }
    ] },
    { g: 'Việc cần xử lý', ic: 'inbox', items: [
      { id: 'orders', name: 'Đơn chuyển khoản', ic: 'price', desc: 'Các đơn học viên chuyển khoản qua QR. Bạn đối chiếu sao kê rồi bấm Xác nhận đã nhận tiền, tài khoản của học viên sẽ tự mở khóa.' },
      { id: 'consults', name: 'Yêu cầu tư vấn', ic: 'chat' },
      { id: 'baitap', name: 'Bài học viên nộp', ic: 'test', tabs: [['Bài nộp', 'baitap'], ['Chữ & thang điểm', 'HOMEWORK']] }, /* vẽ ở src/admin/homework.js */
      { id: 'HOMEWORK', hidden: true, name: 'Bài nộp: chữ & thang điểm', desc: 'Sửa chữ ở mục Bài tập và tài liệu cuối bài học, và thang điểm khi chấm. Muốn thêm tài liệu hay bài giao cho một bài học, bạn vào Khóa học rồi mở trang của bài đó.' },
      { id: 'assistq', hidden: true, name: 'Câu trợ lý chưa trả lời được' },
      { id: 'reports', name: 'Phản ánh của học viên', ic: 'flag' },
      { id: 'examregs', name: 'Hồ sơ đăng ký thi', ic: 'reg' },
      { id: 'mtiss', name: 'Sự cố Mentor báo', ic: 'flag' },
      { id: 'pace', name: 'Câu học viên hay vấp', ic: 'pace' }
    ] },
    { g: 'Nội dung học', ic: 'course', items: [
      { id: 'courses', name: 'Khóa học', ic: 'course', desc: 'Mỗi khóa có một trang riêng, gồm bài học, trang giới thiệu, đề và thông tin khóa.' },
      { id: 'soan-lt', name: 'Luyện tập', ic: 'test', href: '#/soan/luyen-tap' },
      { id: 'soan-tt', name: 'Thi thử', ic: 'test', href: '#/soan/thi-thu' },
      { id: 'modhub', name: 'Module', ic: 'module', desc: 'Mỗi module có một trang riêng, gồm nội dung, thông tin, giá và số bài dùng thử.' },
      { id: 'QTYPES', name: 'Dạng câu hỏi', ic: 'test', desc: 'Tên từng dạng câu và mẹo hiện cạnh lời giải thích. App cũng dùng các tên này để thống kê điểm yếu của học viên.', cols: ['name', 'skill', 'tip'], one: 'dạng câu' },
      /* Các trang con (ẩn khỏi menu): mở từ trang Khóa học, trang Module hoặc trình soạn. Giữ để link cũ và tìm kiếm vẫn chạy. */,
      { id: 'soan-kh', hidden: true, name: 'Soạn bài học', ic: 'course', href: '#/soan/khoa-hoc' },
      { id: 'COURSES', hidden: true, ic: 'course', name: 'Thông tin khóa', desc: 'Tên, mục tiêu và số bài của các khóa trên trang Khóa học. Giá khóa được sửa ở Bán hàng › Bảng giá.', cols: ['id', 'exam', 'targetName', 'sessions'], one: 'khóa học' },
      { id: 'COURSE_INFO', hidden: true, ic: 'course', name: 'Trang giới thiệu khóa', desc: 'Nội dung trang giới thiệu của từng khóa, như khóa dành cho ai, trọng tâm là gì, học xong làm được gì, tài liệu và mốc kiểm tra.', cols: ['name', 'from', 'to'], one: 'khóa' },
      { id: 'SYLLABUS', hidden: true, href: '#/soan/khoa-hoc', name: 'Lộ trình bài học', desc: 'Danh sách bài học của từng khóa, kể cả các bài đang được cập nhật nội dung.', one: 'lộ trình' },
      { id: 'VSTEP_SESSIONS', hidden: true, href: '#/soan/khoa-hoc', name: 'Nội dung bài học', desc: 'Nội dung chi tiết của từng bài học, gồm 5 phần, các hoạt động, đáp án, giải thích và phần tự đánh giá.', cols: ['no', 'title', 'sub', 'mins'], one: 'bài học' },
      { id: 'PRACTICE', hidden: true, href: '#/soan/luyen-tap', name: 'Đề luyện tập', desc: 'Các đề rút gọn theo kỹ năng ở mục Luyện tập, gồm bài đọc, lời nghe, câu hỏi, đáp án, giải thích và bài mẫu.', cols: ['id', 'skill', 'title', 'level', 'mins'], one: 'đề', disc: 'skill' },
      { id: 'MOCKS', hidden: true, href: '#/soan/thi-thu', name: 'Đề thi thử', desc: 'Đề thi thử đủ 4 kỹ năng ở mục Thi thử.', cols: ['id', 'no', 'title', 'theme'], one: 'đề thi thử' },
      { id: 'MODULES', hidden: true, name: 'Thông tin & giá module', desc: 'Tên, mô tả, giá và số bài dùng thử của từng module.', cols: ['price', 'trial', 'unit', 'desc'], one: 'module' },
      { id: 'VTOPICS', hidden: true, ic: 'vocab', name: 'Topic từ vựng', desc: 'Các topic trong module Bộ sưu tập từ vựng, gồm ảnh bìa, màu và danh sách từ đầy đủ.', cols: ['id', 'name', 'vi', 'level'], one: 'topic' },
      { id: 'VOCAB_TOPICS', hidden: true, ic: 'vocab', name: 'Từ cho Sổ tay', desc: 'Từ vựng theo chủ đề trong Sổ tay và bài chép.', one: 'chủ đề' },
      { id: 'flash', hidden: true, ic: 'vocab', name: 'Hình flashcard', desc: 'Hình cho từng từ trên flashcard. Nếu từ chưa có hình riêng, app dùng hình và màu của chủ đề.', keys: ['WORD_PIC', 'TOPIC_ART', 'POS'] },
      { id: 'PIC_SETS', hidden: true, name: 'Nhìn tranh: bộ hình và từ', desc: 'Các bộ hình và từ của module Nhìn tranh gõ từ vựng.', cols: ['id', 'name'], one: 'bộ từ' },
      { id: 'SHADOW', hidden: true, name: 'Shadowing: bài nói', desc: 'Các bài nói theo câu mẫu.', cols: ['id', 'name', 'lv'], one: 'bài' },
      { id: 'PHRASES', hidden: true, name: 'Câu mẫu Writing: nhóm câu', desc: 'Nhóm câu mẫu và bài ghép câu.', cols: ['id', 'name', 'use'], one: 'nhóm câu' },
      { id: 'COPY_EXTRA', hidden: true, name: 'Bài chép mẫu', desc: 'Đoạn mẫu bổ sung cho Luyện gõ nhanh và Nghe chép chính tả.', cols: ['lv', 'title'], one: 'bài chép' }
    ] },
    { g: 'Kỳ thi', ic: 'cal', items: [
      { id: 'examinfo', ic: 'cal', name: 'Thông tin kỳ thi', desc: 'Tên kỳ thi, lộ trình khóa, cấu trúc đề, bảng quy đổi điểm và màu theo trình độ. Khi bạn tắt công tắc của một kỳ thi, kỳ thi đó ẩn khỏi app và trang bán, nhưng người đã mua vẫn học được.', keys: ['EXAMS', 'PATHS', 'COURSE_MAP', 'VSTEP_FORMAT', 'APTIS_FORMAT', 'TOEIC_FORMAT', 'VSTEP_LEVELS', 'LEVEL_COLORS'] },
      { id: 'EXAM_CENTERS', name: 'Đơn vị tổ chức thi', desc: 'Các đơn vị tổ chức thi VSTEP, APTIS, kèm địa chỉ, lệ phí, yêu cầu hồ sơ và hạn nộp. Lịch thi hay thay đổi nên mỗi lần đối chiếu nguồn, bạn nhớ sửa mục “Ngày cập nhật”.', cols: ['id', 'exam', 'name', 'city', 'updated'], one: 'đơn vị', disc: 'exam' },
      { id: 'EXAM_SESSIONS', name: 'Lịch thi', desc: 'Các đợt thi học viên chọn khi đăng ký. Ngày được viết theo dạng năm-tháng-ngày, ví dụ 2027-01-16. Nếu đơn vị chưa công bố hạn nộp, bạn để trống ô “Hạn nộp”. Đợt đã qua ngày thi sẽ tự ẩn với học viên.', cols: ['center', 'date', 'date2', 'close', 'note'], one: 'đợt thi' }
    ] },
    { g: 'Bán hàng', ic: 'price', items: [
      { id: 'APP_PLANS', name: 'Bảng giá', desc: 'App đang bán theo tháng nên giá khóa được đặt ở Bán hàng › Trang chọn lộ trình › Bán theo tháng. Mục này dùng để sửa giá Mentor và module. Các gói Khóa lẻ và Trọn bộ ở đây chỉ dùng để đọc đơn cũ, hoặc khi bạn tắt Bán theo tháng. Khi tắt Bán theo tháng, người mua chọn Khóa lẻ (1 khóa) hoặc Trọn bộ (mọi khóa trong lộ trình của kỳ thi, dùng chung một thời hạn). Học viên đã có khóa lẻ chỉ trả phần chênh lệch khi mua Trọn bộ cùng kỳ thi. Nếu gói có kèm tháng Mentor, thời gian đó tính từ lúc học viên bấm Bắt đầu Mentor. App và website tự lấy giá từ đây nên bạn không cần sửa ở chỗ khác. Trong tên và mô tả, {kythi} là VSTEP, APTIS hoặc TOEIC, {n} là số khóa trong lộ trình. Trong dòng phụ, bạn dùng các số app tự tính, đừng gõ tay: {gia} là giá, {moiThang} là giá quy ra mỗi tháng, {tietKiem} là số tiết kiệm so với gói nhỏ, {goc} là giá gốc, {giam} là % giảm, {thang} là số tháng, {tangMentor} và {tangModule} là quà tặng, {thangMentor} là số tháng Mentor kèm theo, {hanMentor} là hạn dùng ngày Mentor.', cols: ['id', 'name', 'months', 'price'], one: 'gói', tabs: [['Gói khóa học', 'APP_PLANS'], ['Mentor', 'mentor'], ['Học 1-1', 'TUTOR'], ['Module', 'pricing']] },
      { id: 'CAMPS', name: 'Chiến dịch ưu đãi', desc: 'Ưu đãi học phí khóa app trong một khoảng ngày. Khách mua đúng số tháng ở các mốc thì trả số tháng nhân giá tháng đầu, rồi giảm theo % của chiến dịch. Mức này thay cho mức giảm mỗi tháng mua thêm. Các số tháng khác giữ giá thường. Người đang học gia hạn cũng được giá này nếu bật Áp cả khi gia hạn. Mã giới thiệu không dùng chung được, trừ khi bật Cho dùng chung với mã giới thiệu. Tới ngày thì app và website tự hiện, qua ngày kết thúc thì tự về giá thường. Đơn tạo trước giờ hết ưu đãi vẫn giữ giá trong thời gian giữ đơn. Không áp cho Mentor, học 1-1 và module.', cols: ['name', 'from', 'to', 'marks', 'pct', 'on'], one: 'chiến dịch' },
      { id: 'mentor', hidden: true, name: 'Giá Mentor', desc: 'Giá Mentor theo ngày, tuần, tháng và gói chấm, chữa đề.', keys: ['MENTOR_UNITS', 'MENTOR'] },
      { id: 'TUTOR', hidden: true, name: 'Học 1-1', desc: 'Khối Học 1-1 ở trang tư vấn và trang học phí. Khách bấm nút thì mở Zalo nhắn tư vấn viên, chưa thanh toán trong app. Muốn ẩn cả khối, bạn tắt “Đang dùng”.' },
      { id: 'pricing', hidden: true, name: 'Giá chung của module', desc: 'Giá mặc định của module, mức giảm khi mua từ 2 module và giá cả bộ.', keys: ['MODULE_PRICE', 'MODULE_OFF', 'MODULE_ALL'] },
      { id: 'EARLY', name: 'Early bird', desc: 'Ưu đãi chung cho mọi người trong một khung giờ. Bạn điền Giảm %, chọn giờ bắt đầu và số giờ diễn ra, bật Đang chạy rồi xuất bản. Đến giờ, app và website tự hiện dải Early bird có đồng hồ đếm ngược. Hết giờ, dải này tự ẩn và giá trở về như cũ. Khi bán theo tháng, ưu đãi áp cho mọi gói tháng, kể cả gia hạn; đúng mốc của Chiến dịch ưu đãi thì giữ giá chiến dịch, không giảm thêm. Mentor, học 1-1 và module giữ giá thường. Hai ô giá Khóa lẻ và Trọn bộ chỉ dùng khi tắt Bán theo tháng, để trống là giữ giá thường, điền 0 là miễn phí. Trong lời nhắn, {gia} là giá Khóa lẻ, {giatb} là giá Trọn bộ, {gio} là số giờ.' },
      { id: 'PROMOS', name: 'Mã giới thiệu', desc: 'Mã học viên nhập ở trang thanh toán, viết hoa hay viết thường đều được. “Giảm %” tính trên tổng đơn, nếu đặt 100 thì đơn thành 0đ và học viên không cần thanh toán. “Giảm thêm” là số tiền trừ thêm. Hạn dùng được viết theo dạng năm-tháng-ngày, để trống nghĩa là mã không hết hạn. Muốn ngừng một mã, bạn tắt “Đang nhận mã”.', cols: ['code', 'name', 'pct', 'amount', 'until', 'active'], one: 'mã' },
      { id: 'AFI', name: 'Tài trợ thành viên', desc: 'Câu lạc bộ, trưởng nhóm, đợt tài trợ và mã nay quản lý ở Quản trị web của thetutors.edu.vn, mục Tài trợ thành viên. Ở đây chỉ còn chữ của màn mở khóa trong app.' },
      { id: 'UPSELL', name: 'Gợi ý & nâng lên Trọn bộ (cách bán cũ)', desc: 'Mục này chỉ dùng khi tắt Bán theo tháng ở Bán hàng › Trang chọn lộ trình. Mục có hai phần. Phần gợi ý gắn nhãn cho khóa nên học tiếp, mặc định là các khóa còn lại trong lộ trình. Phần nâng lên Trọn bộ hiện một thẻ mời cho học viên có khóa lẻ còn hạn, giá bằng giá Trọn bộ trừ số tiền đã trả. Nếu muốn giảm thêm, bạn điền Giảm thêm và số giờ, thẻ sẽ có đồng hồ đếm ngược. Hết giờ, học viên vẫn nâng cấp được nhưng không còn phần giảm thêm. Trong lời nhắn, {khoa} là các khóa đã có, {tronbo} là tên Trọn bộ, {n} là số khóa, {thang} là số tháng, {gia} là giá phải trả.' },
      { id: 'GOAL', name: 'Trang chọn lộ trình', desc: 'Đây là tab Tư vấn đạt mục tiêu ở trang Khóa học của app. Học viên chọn kỳ thi, mức cần đạt, trình độ, ngày thi và giờ học, app sẽ tính thời gian học, khả năng đạt và gói nên chọn. Bạn sửa câu hỏi, giá theo tháng và cách tính ở đây. Khả năng đạt chỉ là ước tính.' },
      { id: 'CONSULT', name: 'Hỏi tư vấn trước', desc: 'Dành cho học viên muốn hỏi trước khi mua. Lựa chọn này nằm đầu tiên trong hộp Mua thêm. Khi học viên chọn, app soạn sẵn tin nhắn tóm tắt lựa chọn rồi mở Zalo của trung tâm. Mục Yêu cầu tư vấn cũng ghi lại lượt này. Muốn ẩn lựa chọn này, bạn tắt “Đang dùng”.' },
      { id: 'PAYMENT', name: 'Thanh toán', desc: 'Tài khoản nhận chuyển khoản, chữ đầu nội dung chuyển khoản, thời gian giữ đơn và các cách thanh toán. Muốn ẩn một cách thanh toán, bạn tắt “Đang dùng”.', cols: ['short', 'name', 'on'], one: 'cách thanh toán' }
    ] },
    { g: 'Mentor', ic: 'chat', items: [
      /* Gộp một mục (16/12/2026, anh: "gom cho gọn"): Đang trực (theo dõi, mời ra và khóa) | Tài khoản | Khung giờ & phòng.
         Mentor điều hành lượt ở Cổng Mentor (mentor.html), admin không điều hành lượt nữa */
      { id: 'mentorq', name: 'Mentor', ic: 'chat', tabs: [['Đang trực', 'mentorq'], ['Tài khoản', 'mteam'], ['Khung giờ & phòng', 'MENTOR_ROOM']] },
      { id: 'mteam', hidden: true, name: 'Tài khoản Mentor', ic: 'users' },
      { id: 'MENTOR_ROOM', hidden: true, name: 'Khung giờ & phòng', ic: 'pace', desc: 'Giờ và ngày trực, các phòng, thời lượng mỗi lượt, số lần gọi, số người chờ tối đa, số câu hỏi thử và toàn bộ chữ trên trang Hỏi Mentor. Phần kết nối máy chủ và Zoom cũng nằm ở đây.' }
    ] },
    { g: 'Trải nghiệm học viên', ic: 'buddy', items: [
      /* Trợ lý bé: trang vẽ ở src/admin/assist.js; thẻ Chữ & gợi ý là khóa dữ liệu ASSIST */
      { id: 'assist', name: 'Thư viện kiến thức trợ lý', ic: 'chat', tabs: [['Câu trả lời', 'assist'], ['Chưa trả lời được', 'assistq'], ['Chữ & gợi ý', 'ASSIST']] },
      { id: 'ASSIST', hidden: true, name: 'Trợ lý bé: chữ & gợi ý', desc: 'Công tắc bật, tắt trợ lý; chữ trong khung chat; câu gợi ý bấm nhanh theo loại người dùng và theo trang. Câu trả lời thêm, sửa ở thẻ Câu trả lời.' },
      { id: 'BUDDIES', name: 'Bạn đồng hành', desc: 'Tên, phong cách, màu và lời thoại của các bé. “Màu chính” dùng cho tên và thẻ của bé. “Màu nhấn toàn trang” dùng cho nút, mục đang chọn và liên kết khi học viên chọn bé đó. App tự chỉnh đậm nhạt để chữ dễ đọc, bạn xem màu thật ở ô xem trước.', cols: ['name', 'style', 'color', 'accent'], one: 'bé' },
      { id: 'BUBBLES', name: 'Lời nhắn theo ngữ cảnh', desc: 'Lời nhắn hiện ở bong bóng góc phải, tùy theo tình huống, trang đang mở và giờ trong ngày.', one: 'tình huống' },
      { id: 'COURSE_TITLES', name: 'Danh hiệu', desc: 'Danh hiệu học viên nhận được khi xong một bài, xong khóa hoặc đạt điểm thi thử. App hiện màn chúc mừng ngay sau bài học hoặc đề thi thử, và học viên xem lại ở Hồ sơ › Danh hiệu. Mỗi danh hiệu có tên, lời chúc, hình, màu nền, điều kiện và mốc. Nếu để trống “Chỉ tính khóa” hoặc “Chỉ tính kỳ thi”, app tính mọi khóa. Nếu để trống “Cách mở”, app tự viết theo điều kiện. Bạn không nên đổi mã vì app dùng mã để lưu danh hiệu đã nhận. Muốn ẩn một danh hiệu, bạn tắt “Đang dùng”.', cols: ['title', 'rule', 'exam', 'on'], one: 'danh hiệu', tabs: [['Sưu tầm', 'COURSE_TITLES'], ['Cuối phần', 'LESSON_RANKS']] },
      { id: 'LESSON_RANKS', hidden: true, name: 'Danh hiệu cuối phần', desc: 'Lời nhận xét ở màn cuối mỗi phần học, tùy theo tỷ lệ làm đúng. Lời này dùng cho mọi phần như từ vựng, ngữ pháp, nói nên cần hợp với mọi kỹ năng.', cols: ['min', 'title', 'desc'], one: 'danh hiệu' },
      { id: 'uitext', name: 'Chữ trên app', desc: 'Chữ ở trang chủ, trang mua hàng, màn chờ mở bài học, nhãn độ khó, lý do phản ánh và mục đích thi khi đăng ký thi.', keys: ['UI_TEXT', 'DIFFS', 'REPORT_REASONS', 'REG_PURPOSES'], tabs: [['Theo trang', 'uitext'], ['Đã sửa trực tiếp trên app', 'UI_EDITS']] },
      { id: 'UI_EDITS', hidden: true, name: 'Chữ & ảnh sửa trên app', desc: 'Chữ và ảnh đã được sửa trực tiếp trên app bằng nút Chọn chỗ để sửa. “Chữ gốc” là chữ cũ, “Chữ mới” sẽ thay vào mọi chỗ có đúng chữ gốc đó. Muốn trả về như cũ, bạn xóa dòng. Muốn xem chỗ đó trên app, bạn bấm vào ô rồi bấm Xem trên app.' }
    ] },
    /* Tách theo người đọc (anh chọn 16/12): phần học viên thấy trong app / phần cho nhân sự (quản trị, Mentor) */
    { g: 'Hướng dẫn học viên', ic: 'guide', items: [
      { id: 'TOUR', name: 'Tour học viên', desc: 'Các bước bé hướng dẫn học viên làm quen với app. Tour Trang chủ tự chạy lần đầu vào app và nên có khoảng 7–8 bước. Các trang khác có tour ngắn 2–3 bước, tự chạy lần đầu mở trang. Học viên xem lại bằng nút dấu hỏi trên thanh trên cùng. Mỗi bước có trang, chỗ chỉ vào, tiêu đề, lời ngắn (1–2 câu) và biểu cảm của bé. {be} là tên bé đang chọn, {pct} là mốc mở khóa bài sau. Nếu chỗ cần chỉ không có trên màn hình của học viên, bước đó tự bỏ qua. Muốn ẩn một bước, bạn tắt “Đang dùng”. Muốn chạy thử với bản nháp, bạn bấm “Xem thử”.', cols: ['title', 'page', 'at', 'on'], one: 'bước', tabs: [['Học viên', 'TOUR'], ['Cổng Mentor', 'MENTOR_TOUR'], ['Trang quản trị', 'ADMIN_TOUR']] },
      { id: 'HINTS', name: 'Mẹo lần đầu', desc: 'Lần đầu học viên gặp một dạng câu hoặc một loại phần học mới, bé sẽ chỉ cách làm ngay trên câu đó. Học viên xem lại bằng nút dấu hỏi cạnh tên dạng câu. Mã kind: là dạng câu, part: là loại phần học, de: là dạng câu trong đề thi thử. Mỗi mẹo nên dài 1–2 câu và nói rõ thao tác. Muốn xem như học viên mới, bạn bấm “Xem thử mẹo”.', cols: ['name', 'id', 'on'], one: 'mẹo' },
    ] },
    { g: 'Hướng dẫn nhân sự', ic: 'help', items: [
      { id: 'guide', name: 'Hướng dẫn sử dụng', ic: 'help', tabs: [['Các việc', 'guide'], ['Sửa sổ tay công việc', 'ADMIN_GUIDES']] },
      { id: 'ADMIN_GUIDES', hidden: true, name: 'Sổ tay công việc', desc: 'Các việc hiện ở trang Hướng dẫn sử dụng, gồm tên việc, khi nào cần làm, các bước (mỗi dòng một bước) và link mở trang. Muốn ẩn một việc, bạn tắt “Đang dùng”.', cols: ['group', 'title', 'tour', 'on'], one: 'việc' },
      { id: 'ADMIN_TOUR', name: 'Tour quản trị & Mentor', tabs: [['Trang quản trị', 'ADMIN_TOUR'], ['Cổng Mentor', 'MENTOR_TOUR']], desc: 'Hướng dẫn cho người mới dùng trang quản trị. Tour ở Tổng quan tự chạy lần đầu mở trang, các trang khác có hướng dẫn ngắn riêng. Bạn xem lại bằng nút dấu hỏi trên thanh trên cùng. Nếu chỗ cần chỉ không có trên màn hình, bước đó tự bỏ qua. Muốn ẩn một bước, bạn tắt “Đang dùng”. Muốn chạy thử ngay, bạn bấm “Xem thử”, không cần lưu trước.', cols: ['page', 'title', 'at', 'on'], one: 'bước' },
      { id: 'MENTOR_TOUR', hidden: true, name: 'Tour Cổng Mentor', desc: 'Hướng dẫn cho Mentor mới dùng Cổng Mentor. Tour ở Tổng quan tự chạy lần đầu đăng nhập, các trang còn lại có hướng dẫn ngắn riêng. Bạn sửa lời, tắt bước không cần, rồi bấm Xem thử để mở Cổng Mentor.' },
      { id: 'sotay', name: 'Sổ tay bằng ảnh', ic: 'guide', tabs: [['Xem sổ tay', 'sotay'], ['Sửa nội dung', 'GUIDEBOOK'], ['Tên các sổ tay', 'GUIDEBOOK_BOOKS']] },
      { id: 'GUIDEBOOK', hidden: true, name: 'Nội dung sổ tay', desc: 'Chữ trong Sổ tay bằng ảnh, mỗi dòng là một trang sổ tay. Mỗi số chú thích có tiêu đề, lời giải thích và mã chỗ chỉ trên ảnh, bạn không cần sửa phần mã. Học viên thấy lời mới sau khi bạn xuất bản. Khi cần thêm trang hoặc chụp lại ảnh, bạn nhờ người phụ trách kỹ thuật.', cols: ['book', 'chapter', 'title'], one: 'trang' },
      { id: 'GUIDEBOOK_BOOKS', hidden: true, name: 'Tên các sổ tay', desc: 'Tên, người đọc và lời mở đầu của hai cuốn sổ tay, một cuốn cho học viên và một cuốn cho quản trị.', cols: ['id', 'name', 'who'], one: 'cuốn' },
    ] },
    { g: 'Cài đặt', ic: 'sys', items: [
      { id: 'CONTACT', name: 'Thông tin trung tâm', desc: 'Tên công ty, hotline, Zalo, email, website, fanpage và các cơ sở. Thông tin này hiện ở mục Liên hệ trung tâm trong Hồ sơ, và ở bước chuyển khoản khi chưa có số tài khoản.' },
      { id: 'RULES', name: 'Quy tắc học & điểm XP', desc: 'Mốc mở khóa phần và bài học, số tim, mục tiêu XP, lượt giữ chuỗi, điểm XP của từng việc và cách Nhà tiên tri tính khả năng đạt. Tài khoản mẫu được bật, tắt ở Cài đặt › Tài khoản mẫu.' },
      { id: 'demo', name: 'Tài khoản mẫu', desc: 'Tài khoản dùng để xem thử app (đăng nhập demo / 12345). Dữ liệu mẫu tự làm mới mỗi ngày. Bạn chọn khóa hiện đầu tiên ở đây và nhớ tắt dữ liệu mẫu khi chạy thật.', keys: ['MAIN_COURSE'] },
      { id: 'DISPLAY', name: 'Cỡ hiển thị', desc: 'Cỡ chữ, nút và khoảng cách của app và trang quản trị trên máy tính. Điện thoại luôn giữ cỡ gốc để chữ không quá nhỏ. Lưu xong, bạn chuyển sang trang khác để thấy cỡ mới.' },
      { id: 'publish', name: 'Xuất bản & sao lưu', ic: 'sys' },
      { id: 'history', name: 'Lịch sử thay đổi', ic: 'sys' }
    ] }
  ];
  /* Cổng Mentor: thay toàn bộ menu bằng 5 trang của Mentor */
  if (PORTAL) SECTIONS.splice(0, SECTIONS.length, { g: 'Cổng Mentor', ic: 'chat', items: [{ id: 'mhome', name: 'Tổng quan', ic: 'dash' }, { id: 'mentorq', name: 'Điều hành buổi', ic: 'video' }, { id: 'baitap', name: 'Bài học viên nộp', ic: 'test' }, { id: 'mstud', name: 'Học viên đã gặp', ic: 'users' }, { id: 'missue', name: 'Báo sự cố', ic: 'flag' }] });
  const SEC = {}; SECTIONS.forEach((g) => g.items.forEach((s) => { SEC[s.id] = Object.assign({ g: g.g, ic: s.ic || g.ic }, s); }));
  const secOfKey = (k) => SEC[k] || Object.values(SEC).find((s) => s.keys && s.keys.includes(k));

  /* ---------------- Nhãn tiếng Việt ---------------- */
  const KEY_NAME = {
    COURSE_SESSIONS: 'Nội dung bài học các khóa khác', EXAMS: 'Kỳ thi', PATHS: 'Lộ trình khóa theo kỳ thi', COURSE_MAP: 'Thứ tự kỳ thi', VSTEP_FORMAT: 'Cấu trúc đề VSTEP', VSTEP_LEVELS: 'Quy đổi điểm VSTEP', LEVEL_COLORS: 'Màu theo trình độ',
    WORD_PIC: 'Hình riêng theo từ', TOPIC_ART: 'Hình & màu chủ đề', POS: 'Từ loại (viết tắt)',
    MENTOR: 'Gói chấm, chữa đề', MENTOR_UNITS: 'Mentor theo ngày, tuần, tháng', TUTOR: 'Học 1-1', CAMPS: 'Chiến dịch ưu đãi',
    MODULE_PRICE: 'Giá mặc định mỗi module', MODULE_OFF: 'Giảm khi mua từ 2 module', MODULE_ALL: 'Giá cả bộ module',
    MAIN_COURSE: 'Khóa chính của tài khoản mẫu', APTIS_FORMAT: 'Cấu trúc đề APTIS', TOEIC_FORMAT: 'Cấu trúc đề TOEIC',
    /* Mục menu gộp mang tên chung (Bảng giá, Danh hiệu, Tour hướng dẫn): khóa dữ liệu giữ tên riêng */
    APP_PLANS: 'Gói học trên app', COURSE_TITLES: 'Danh hiệu sưu tầm', TOUR: 'Tour học viên', ADMIN_TOUR: 'Tour trang quản trị', COURSES: 'Danh sách khóa',
    UI_TEXT: 'Trang chủ, mua hàng, mở bài học', DIFFS: 'Nhãn độ khó', REPORT_REASONS: 'Lý do phản ánh', REG_PURPOSES: 'Mục đích thi (đơn đăng ký thi)'
  };
  KEYS.forEach((k) => { if (!KEY_NAME[k] && SEC[k]) KEY_NAME[k] = SEC[k].name; });
  const KEY_HELP = {
    MODULE_PRICE: 'Giá gợi ý khi thêm module mới. Giá đang bán của từng module chỉnh ở Nội dung học › Module › (tên module) › Thông tin & giá.',
    MODULE_OFF: 'Tỉ lệ, ví dụ 0.1 là giảm 10% tổng tiền khi mua từ 2 module trở lên.',
    MODULE_ALL: 'Giá khi mua cùng lúc tất cả module (đồng). 0 = không bán cả bộ, chỉ giảm theo số lượng.',
    MAIN_COURSE: 'Khóa người xem thử thấy đầu tiên khi vào tài khoản mẫu.', WORD_PIC: 'Từ (viết thường) → emoji hiện trên flashcard.',
    TOPIC_ART: 'Tên chủ đề hoặc “Bài học n” → hình đại diện và 2 màu nền.', LEVEL_COLORS: 'Trình độ → màu huy hiệu.',
    VSTEP_LEVELS: 'Cột Thang điểm là mốc chấm thật: kết quả thi thử và luyện tập xếp bậc theo số nhỏ nhất ghi ở đây (vd. “6.0 – 8.0” là từ 6.0 trở lên đạt B2).',
    VSTEP_FORMAT: 'Cột Thời gian của Nghe, Đọc, Viết, Nói cũng là giờ làm bài thật của đề thi thử VSTEP (lấy số phút đầu tiên, vd. “~40 phút” là 40 phút).',
    DIFFS: 'Chỉ đổi tên hiển thị. Mã d1, d2, d3 là mã hệ thống, giữ nguyên.'
  };
  /* Nhãn riêng theo khóa dữ liệu (cùng tên trường nhưng nghĩa khác) */
  const KF = {
    EXAMS: { on: 'Đang hiện trên app và trang bán. Tắt để ẩn cả kỳ thi: khóa, giá, gợi ý, bài mẫu. Người đã mua vẫn học bình thường', full: 'Tên đầy đủ, giới thiệu ngắn', scored: 'Mục tiêu tính bằng điểm (như TOEIC), không theo bậc' },
    UI_EDITS: { text: 'Chữ đã đổi', img: 'Ảnh đã đổi', from: 'Chữ / ảnh gốc (đang hiện trên app)', to: 'Thay bằng', at: 'Trang đã sửa (link trong app)', attr: 'Loại chữ (placeholder = chữ gợi ý trong ô nhập)', on: 'Đang dùng' },
    RULES: {
      termOpenEx: 'Kỳ thi có khóa đang mở dần (vd TOEIC, cách nhau dấu phẩy): thời hạn tính từ ngày mở đủ bài của khóa, không trừ thời gian chờ. Để trống = mọi khóa tính từ ngày mua',
      lockExpBtn: 'Khóa hết hạn: nút gia hạn', lockPartTitle: 'Mở bài học của chặng chưa mua (đang học chặng khác cùng kỳ thi): tiêu đề', lockPartText: 'Mở bài học của chặng chưa mua: lời giải thích · {kythi} {khoa}', lockNoneBtn: 'Chưa mua khóa: nút sang trang chọn lộ trình', tvBrSecs: 'Video tương tác: câu trả lời có đoạn giải thích riêng thì sau mấy giây tự chuyển sang đoạn đó (0 = chờ bấm)', tvCueSecs: 'Video tương tác: báo trước điểm chạm mấy giây (0 = không báo)', tvBeat: 'Video tương tác: video dừng xong nghỉ mấy giây rồi câu hỏi mới trượt lên (0 = lên ngay)', tvBackSecs: 'Video tương tác: trả lời xong, video lùi lại mấy giây rồi chạy tiếp (0 = chạy đúng chỗ vừa dừng)', demoQ: 'Link câu mẫu (địa chỉ app thêm #/cau-mau, ai có link cũng xem được): mã bài học:phần:câu, vd vb2-8:11:2', spkDraft: 'Bài nói tự luyện: có chỗ soạn bài trước khi nói', spkWpm: 'Soạn bài trước khi nói: tốc độ nói dùng để ước lượng thời gian (từ mỗi phút)', partial: 'Chấm từng phần: câu nhiều ý (ghép, điền bảng, sắp xếp đoạn, chọn nhiều đáp án...) mỗi ý đúng được điểm riêng ở bài học, Luyện tập. Tắt thì sai một ý là cả câu sai. Thi thử luôn tính từng ý như đề thật', ansSound: 'Tiếng báo đúng, sai khi chấm từng câu (tắt thì cả app không kêu; học viên cũng tự tắt được)', ansVol: 'Tiếng báo đúng, sai: to nhỏ (0 đến 100)', partialKeep: 'Chấm từng phần, bài học: đúng từ bao nhiêu % số ý thì không mất tim và có XP theo phần', setPass: 'Bài học: bài có nhiều câu trên một trang (bài đọc, bài nghe, bộ câu hỏi) đúng từ bao nhiêu % thì cả bài được tính trọn điểm, thấp hơn thì tính theo số câu đúng. Để bằng mốc mở phần sau thì học viên không bị hai mốc khác nhau. Câu sai vẫn vào Sổ câu sai', tvPass: 'Video tương tác (TOEIC): đúng từ bao nhiêu % câu (tính lần trả lời đầu, không tính câu trong đoạn giảng lại) thì video được ghi là đạt', tvOkSecs: 'Video tương tác: trả lời đúng thì sau bao nhiêu giây video tự chạy tiếp (0 = chờ học viên bấm Xem tiếp)', tvNoSecs: 'Video tương tác: trả lời sai thì sau bao nhiêu giây video tự chạy tiếp (0 = chờ học viên đọc giải thích rồi bấm)', tvLoop: 'Video tương tác: xem lại một đoạn tối đa mấy lần vì trả lời sai, quá số này thì video đi tiếp', offline: 'Mất mạng giữa bài: máy giữ phần đã tải để tải lại vẫn học tiếp (tắt thì mất mạng là không mở được trang)', passageOpen: 'Luyện nhanh, Luyện dạng câu, bài Mentor giao, làm lại câu ở Sổ câu sai: mở sẵn bài đọc ở câu Đọc (tắt thì học viên tự bấm Xem bài đọc)', typeMin: 'Điểm mạnh, yếu theo dạng câu: số câu tối thiểu để đánh giá một dạng (ít hơn thì ghi Chưa đủ dữ liệu)', typeRecent: 'Điểm mạnh, yếu theo dạng câu: chỉ tính bấy nhiêu câu gần nhất mỗi dạng', unlockPct: 'Mốc mở khóa (% hoạt động đúng)', trialSes: 'Số bài học thử khi chưa mua hoặc khóa đã hết hạn', guestPractice: 'Khách (chưa đăng nhập): số đề Luyện tập làm thử của mỗi kỳ thi (mỗi đề một kỹ năng khác nhau; còn lại hiện ổ khóa)', guestMocks: 'Khách (chưa đăng nhập): số đề Thi thử làm thử mỗi kỳ thi', lockNoneTitle: 'Chưa mua khóa: tiêu đề trang khóa bài', lockNoneText: 'Chưa mua khóa: lời nhắn · {khoa} = tên khóa, {n} = số bài học thử', lockExpTitle: 'Khóa hết hạn: tiêu đề trang khóa bài', lockExpText: 'Khóa hết hạn: lời nhắn · {khoa} = tên khóa, {ngay} = ngày hết hạn', hearts: 'Số tim mỗi phần', dailyGoal: 'Mục tiêu XP mặc định mỗi ngày', goalOptions: 'Lựa chọn mục tiêu XP (Hồ sơ)', planMins: 'Lựa chọn số phút học mỗi ngày (Lộ trình)',
      streakShields: 'Lượt giữ chuỗi tặng học viên mới',
      skipBadge: 'Mở trước: nhãn trên thẻ bài học chưa tới lượt · {prev} = bài học nên học trước', skipBtn: 'Mở trước: chữ trên nút cạnh thẻ bài học · {s} = bài đó', skipTitle: 'Mở trước: tiêu đề hộp hỏi · {s} = bài học/phần định mở',
      skipAsk: 'Mở trước: lời bé nhắc trong hộp hỏi · {s} = bài học/phần định mở, {prev} = bài học nên học trước, {pct} = mốc gợi ý, {be} = tên bé', skipOk: 'Mở trước: nút đồng ý mở · {s} = bài học/phần định mở', skipBack: 'Mở trước: nút học theo gợi ý · {prev}', skipAll: 'Mở trước: lựa chọn mở toàn bộ khóa', selfYes: 'Tự đánh giá cuối bài học: chữ nút “đã nắm được”', selfNo: 'Tự đánh giá cuối bài học: chữ nút “chưa nắm được”', selfTip: 'Tự đánh giá cuối bài học: nhãn trước gợi ý ôn lại', titleHint: 'Mốc nhắc danh hiệu (%) · học từ bao nhiêu % số bài của khóa thì thẻ khóa nhắc “còn n bài nữa là nhận danh hiệu”', ownExamsOnly: 'Luyện tập, Thi thử chỉ hiện kỳ thi của khóa đã mua (chưa mua khóa nào thì hiện mọi kỳ thi)', demoAccount: 'Bật dữ liệu mẫu cho tài khoản demo và admin (đăng nhập demo / 12345 hoặc admin / 12345; tự làm mới mỗi ngày). Khách và tài khoản mới không bao giờ thấy dữ liệu mẫu. Tắt khi chạy thật', demoAll: 'Tài khoản admin, Dùng thử có đủ mọi kỳ thi (VSTEP, APTIS, TOEIC), mọi chặng, còn hạn. Tắt để xem như học viên chỉ có gói VSTEP và APTIS. Tài khoản demo không theo công tắc này: tự chọn khóa trong popup sau khi đăng nhập, đổi trong Hồ sơ', demoNames: 'Tên học viên mẫu: mỗi máy bốc ngẫu nhiên một tên và giữ cố định trên máy đó (cách nhau bằng dấu phẩy)', xp: 'Điểm XP từng việc',
      right: 'Bài học: mỗi câu đúng', combo: 'Bài học: thưởng combo (từ 3 câu đúng liền)', session: 'Xong bài học', practiceQ: 'Luyện Đọc, Nghe: mỗi câu đúng', practiceSubmit: 'Luyện Viết, Nói: nộp bài', sub: 'Bài học: mỗi câu đúng trong bài đọc, bài nghe nhiều câu',
      drillWrong: 'Luyện theo dạng câu: câu sai vẫn được', drillBonus: 'Luyện nhanh 5 phút: thưởng khi xong', mockQ: 'Thi thử: mỗi câu đúng', mockDone: 'Thi thử: thưởng khi nộp đủ',
      odds: 'Nhà tiên tri: dự đoán khả năng đạt (Trang chủ)', wScore: 'Trọng số: điểm các bài gần đây so với mốc mục tiêu', wProgress: 'Trọng số: tiến độ khóa', wHabit: 'Trọng số: học đều theo lịch (14 ngày gần nhất)', wTime: 'Trọng số: lộ trình kịp trước ngày thi',
      minTests: 'Số bài có chấm điểm tối thiểu để bé dự đoán', recent: 'Lấy bao nhiêu bài gần nhất để tính điểm', lv1: 'Mốc 1 (%) · từ đây đổi sang câu thoại mức trung bình', lv2: 'Mốc 2 (%) · câu thoại mức khá', lv3: 'Mốc 3 (%) · câu thoại mức cao' },
    MENTOR_UNITS: { day: 'Theo ngày', week: 'Theo tuần', month: 'Theo tháng', on: 'Đang bán', price: 'Giá ngày (tuần, tháng) đầu tiên (đồng)', step: 'Mức giảm cho mỗi ngày (tuần, tháng) mua thêm, tính trên cả tổng (%)', maxOff: 'Giảm tối đa (%)', max: 'Mua nhiều nhất', tam: 'Giá tạm (gắn nhãn Giá tạm). Có giá chính thức thì tắt', name: 'Tên gói, {n} = số lượng', sub: 'Dòng giải thích dưới tên · {hanMentor} = hạn dùng ngày Mentor (tháng)' },
    MODULES: { desc: 'Mô tả ngắn: thẻ module, dòng dưới tên ở chỗ mua', tips: 'Popup khi bấm nút chữ i ở chỗ mua: mỗi dòng một ý ({n} = tổng số bài)' },
    TUTOR: { on: 'Đang dùng', tam: 'Giá tạm (gắn nhãn Giá tạm). Có giá chính thức thì tắt', mins: 'Mỗi buổi bao nhiêu phút', mentorDays: 'Quyền lợi: số ngày hỏi Mentor ngoài giờ học (0 = không có)', appMonths: 'Quyền lợi: tặng app bao nhiêu tháng (0 = không tặng)', title: 'Tiêu đề khối', sub: 'Dòng giải thích', row: 'Dòng dưới từng đầu ra · {buoi} số buổi, {phut} số phút', gifts: 'Các quyền lợi · {ngay} số ngày Mentor, {app} thời gian tặng app', btn: 'Chữ trên nút', ask: 'Câu mở đầu tin nhắn Zalo · {kythi}, {dau}', goals: 'Giá theo từng đầu ra', exam: 'Kỳ thi', goal: 'Đầu ra', sessions: 'Số bài', price: 'Học phí (đồng)' },
    CAMPS: { name: 'Tên chiến dịch', on: 'Đang bật', from: 'Từ ngày', to: 'Đến hết ngày', marks: 'Mốc số tháng (cách nhau dấu phẩy)', pct: 'Giảm % (trên số tháng × giá tháng đầu)', exams: 'Chỉ áp cho kỳ thi (vd. VSTEP, APTIS; để trống = mọi kỳ thi)', renew: 'Áp cả khi gia hạn', promo: 'Cho dùng chung với mã giới thiệu', text: 'Câu trên dải báo · {moc} các mốc tháng, {gia} giá mỗi tháng' },
    GOAL: { tabName: 'Tên tab ở trang Khóa học', mHpdCap: 'Mức giờ học cao nhất mỗi ngày: học viên không chọn được quá số này, app không khuyên quá số này', noMock: 'Kỳ thi chưa có đề Thi thử trên app (không tính luyện đề, không hứa)', title: 'Tiêu đề trang', intro: 'Dòng giới thiệu đầu trang', q: 'Câu hỏi (chữ)', hint: 'Dòng gợi ý dưới câu hỏi · {ngay} = số ngày học mỗi tuần', mOn: 'Bán theo tháng (tắt thì quay về gói Khóa lẻ / Trọn bộ)', mPrice: 'Giá 1 tháng theo kỳ thi (đồng)', mStep: 'Mức giảm cho mỗi tháng mua thêm (%)', mMaxOff: 'Giảm tối đa (%)', mMax: 'Số tháng tối đa được chọn', mMarks: 'Các mốc ghi số dưới thanh trượt tháng (cách nhau dấu phẩy)', mStart: 'Số tháng đặt sẵn trên thanh trượt khi học viên chưa tư vấn lộ trình (có lộ trình thì đặt theo số tháng gợi ý)', mPacks: 'Kỳ thi chung một học phí (cách nhau dấu phẩy; người đã mua được mở thêm ngay khi bạn thêm kỳ thi)', mName: 'Tên gói tháng · {goi}, {thang}', mSub: 'Dòng phụ của gói tháng · {goi}, {thang}', whenWeeks: 'Khi nào thi: các nút mốc, tính bằng số tuần (4 = 1 tháng, 13 = 3 tháng). App tự thêm nút Chọn ngày và Chưa có lịch', whenDate: 'Khi nào thi: chữ nút chọn đúng ngày', whenNone: 'Khi nào thi: chữ nút chưa có lịch', hpdOptions: 'Thời gian mỗi ngày: các nút mốc, tính bằng giờ (1.5 = 1 giờ 30)', paceOptions: 'Tốc độ học: [mã mid|fast|rush, chữ, dòng phụ]. {buoi} = số bài, {tuan} = số tuần. App chỉ hiện tốc độ đã có khóa cho chặng đó', paceNeed: 'Đầu vào riêng của khóa Nhanh, Cấp tốc (theo mã khóa). Có điền thì app hỏi học viên đã có điểm chưa', focusOptions: 'Cách học: [mã app|addon, chữ, dòng phụ]', ladders: 'Thang trình độ hiện tại theo kỳ thi: [mã, tên, mức đầu chặng]. Mức đầu chặng (vd. TOEIC "250") hiện ở chặng đầu tiên: "chặng 250 → 450"; trống thì theo điểm đầu của khóa', goals: 'Đầu ra chọn được theo kỳ thi: [mã, dòng phụ]', hoursPerSession: 'Giờ mỗi bài học (bài trên app + bài tập)', hoursPerMock: 'Giờ mỗi đề thi thử (làm + xem lỗi)', mocksB1: 'Số đề thi thử khi đầu ra B1', mocksB2: 'Số đề thi thử khi đầu ra B2', mocksOther: 'Số đề thi thử với đầu ra khác (vd. TOEIC)', daysPerWeek: 'Số ngày học mỗi tuần', bufferWeeks: 'Số tuần chừa ôn trước ngày thi', classes: 'Lớp có giáo viên: mã khóa, phút tự học mỗi ngày, học phí lớp (đồng)', classPerWeek: 'Số buổi lớp mỗi tuần', odds: 'Khả năng đạt: base gốc, min/max chặn, jump trừ mỗi bậc thêm, shortK trừ khi thiếu giờ, extraK/extraMax cộng khi dư giờ, classBonus, noDate', addons: 'Cách tăng khả năng đạt: tên ({n} = số ngày, tuần, tháng), mô tả, cách mua (buy: unit = day, week, month; tên, dòng lợi ích và giá Mentor lấy ở mục Giá Mentor), giá (khi không có buy), gain (% cộng), cut (phần giờ tự học giảm), grp (cùng nhóm = chỉ chọn được một), per (đủ số ngày, tuần, tháng này thì tính trọn gain, cut), soon (sắp có: chưa hiện trên trang), tips (các dòng trong popup khi bấm nút chữ i, app và web dùng chung · {phut} phút mỗi lượt gọi, {han} tháng dùng ngày Mentor), tipT (tên gói trong popup), notFor (các kỳ thi không áp dụng, vd TOEIC)', order: 'Thứ tự gợi ý theo cách học (mã addon)', auto: 'Số mục app tự tích sẵn theo cách học', askUpPct: 'Thanh tư vấn ở trang Khóa học: học xong từ mức % này mới hỏi học tiếp lên mức cao hơn', autoTo: 'App ngừng tự tích khi khả năng đạt tới (%)', text: 'Chữ kết quả, câu gợi ý tốc độ và câu chưa kịp (adv…, lateMin, hoursApp; hoursRate, hoursDe là phần chen vào hoursLeft; advMock khi chỉ còn thiếu giờ làm đề; oddsLateMine khi còn bài chưa kịp nên chưa đoán được; oddsMine dưới Khả năng đạt khi đã có số Nhà tiên tri; hoursLeft khi học viên đã học dở, {hoc} bài đã học: {co} giờ đang chọn, {toithieu} giờ ít nhất, {con} tuần còn lại, {tong} tổng số giờ, {thang} tháng nên thi) (total: dòng khả năng đạt ở khối Cách tăng, {pct} {goc}; optBtn / optOn / optUndo: nút Theo gợi ý tối ưu, chữ khi đang theo gợi ý, nút Hoàn tác; waitT, waitNow, waitGoal, waitBoth: ô kết quả lúc chưa chọn đủ; planTitle, addTitle: tên hai câu chọn cuối (số tháng, phần thêm); gainNote: câu giải thích số %; tipBtn, tipTitle, tipNote, tipOk: nút chữ i và popup giải thích gói mua thêm ({gio} = giờ Mentor nhận gọi); buyMo: chữ dưới số tháng cạnh tổng tiền; resBig, resSub, resPace, resSay: các dòng đầu kết quả ({buoi} số bài, {tong} tổng số giờ, {tu} {den} trình độ, {ten} tốc độ); resDu, resDu0: câu còn mấy tuần ôn; paceT: tên khối 3 thẻ tốc độ; fit…: nhãn kịp hay chưa trên thẻ ({gio} số giờ cần); hoursApp: dòng chương trình cố định ({kem} = hoursMock, {de} số đề); renewNote: câu khi chặng đã có sắp hết hạn ({chang}, {ngay}); resSayLeft: câu ngày xong khi đã học dở; fitLegs: nhãn khi lộ trình đi liền nhiều chặng; fitOpen, openNote: kỳ thi đang mở dần bài; noFast, noClass, noClassHere {chang}: lý do trong thẻ không chọn được) · {can} giờ khuyến nghị, {co} giờ tối đa, {tuan} tuần cần, {con} tuần tới ngày thi, {du} tuần dư, {pct} %, {thang} tháng/năm, {lop} buổi lớp/tuần, {phut} phút tự học, {hb} giờ/bài học, {hd} giờ/đề', test: 'Bài kiểm tra đầu vào: bật, số phút, tiêu đề, lời đầu ({n} số câu của đề, {phut} phút), chữ cạnh bài (máy tính / điện thoại), cardT, cardS: hai dòng của thẻ mời làm bài dưới câu trình độ, tiêu đề kết quả ({muc} = bậc), nút, nhãn đề ({so}/{tong}), mốc xếp bậc; sets = các đề (exam: VSTEP / APTIS / TOEIC, trống = mọi kỳ thi; name; questions: q câu hỏi, o lựa chọn, a = vị trí đáp án đúng tính từ 0). Mỗi lần làm, app lấy ngẫu nhiên một đề của kỳ thi' },
    ASSIST: { on: 'Đang hiện trợ lý (tắt thì bấm bé mở Hỏi Mentor như trước, khách không thấy bé)', text: 'Chữ trong khung chat · {be} = tên bé', more: 'Cách hỏi thêm cho mục tự động (sửa ở thẻ Câu trả lời)', block: 'Cụm từ luôn chuyển tư vấn viên (mỗi dòng một cụm)', out: 'Khi hỏi chuyện ngoài lề', tooLong: 'Khi hỏi số tháng quá dài · {thangMax} = số tháng tối đa', guide: 'Cách hỏi về từng trang của app, ngăn bằng dấu | (mã trang Sổ tay hướng dẫn)', chipsGuest: 'Gợi ý cho khách (dễ nhất: mở một câu ở thẻ Câu trả lời rồi đánh dấu chọn)', chipsNew: 'Gợi ý cho học viên chưa mua (cách chọn như trên)', chipsOwn: 'Gợi ý cho học viên đang học (cách chọn như trên)', chipsAt: 'Gợi ý theo trang đang mở', chipsExam: 'Gợi ý khi đang làm đề', faq: 'Câu trả lời (sửa ở thẻ Câu trả lời)', title: 'Tên khung', sub: 'Dòng dưới tên', hiGuest: 'Lời chào khách', hi: 'Lời chào học viên', ph: 'Gợi ý trong ô gõ', send: 'Nút gửi', human: 'Nút gặp người thật', note: 'Ghi chú dưới ô gõ', maybe: 'Khi đưa vài câu để chọn', maybeNo: 'Nút không câu nào đúng', unsure: 'Khi không chắc', care: 'Khi cần người thật xem giúp', lesson: 'Khi hỏi về bài học', lessonGuest: 'Khi khách hỏi về bài học', exam: 'Khi đang làm đề', bad: 'Nút báo trả lời chưa đúng', badDone: 'Lời cảm ơn sau khi báo', again: 'Nút xóa đoạn chat', askExam: 'Khi chưa rõ hỏi về kỳ thi nào', btn: 'Chữ trên nút dưới câu trả lời · {ky} = kỳ thi đang nói tới, {chang} = tên chặng', open: 'Câu bé báo sau khi mở trang giúp · {trang} = tên trang', pages: 'Tên trang trong câu bé báo · {ky} = kỳ thi, {chang} = tên chặng', next: 'Câu gợi ý hỏi tiếp sau khi mở trang (mã câu hỏi, {ky} = kỳ thi viết thường, hiện 2 câu)', cam: 'Bé Cam báo', dao: 'Bé Đào báo', dau: 'Bé Dâu báo', here: 'Khi đang ở sẵn trang đó', fail: 'Khi chưa mở được trang', gia: 'Học phí', giaHv: 'Học phí, với học viên đã đăng nhập', 'lo-trinh-mt': 'Chọn lộ trình', 'hoc-thu': 'Học thử', chang: 'Một chặng', 'luyen-tap': 'Luyện tập', 'thi-thu': 'Thi thử', home: 'Trang chủ', login: 'Đăng nhập', huongDan: 'Mở Sổ tay hướng dẫn', trang: 'Mở trang đang được hỏi', hello: 'Khi được chào', bye: 'Khi được cảm ơn' },
    HOMEWORK: { dong: 'Nút đóng hộp xem điểm (khi khóa đã hết hạn)', againLock: 'Khóa đã hết hạn mà thầy nhờ nộp lại: câu báo trong hộp xem điểm', on: 'Đang hiện ở trang cuối bài học (tắt thì ẩn cả tài liệu và bài giao)', sample: 'Mẫu bài đã chấm cho khách xem: dòng bấm mở', sampleText: 'Mẫu: bài làm (để trống thì ẩn mẫu)', sampleScore: 'Mẫu: điểm', sampleNote: 'Mẫu: nhận xét', sampleBy: 'Mẫu: người chấm', docNote: 'Dòng báo trước: mở tài liệu là giáo viên biết bạn đã nhận', max: 'Thang điểm khi chấm (vd. 10)', text: 'Chữ trên thẻ · dùng được {n} {t} {ten} {diem} {max} {ai} {luc}', title: 'Tên mục cuối bài học khi có cả bài giao và tài liệu', titleT: 'Tên mục khi bài học chỉ có bài giao', titleD: 'Tên mục khi bài học chỉ có tài liệu', sub: 'Câu đầu thẻ', subDocs: 'Câu đầu thẻ khi bài học chỉ có tài liệu', imgOld: 'Số ảnh đã nộp', eSame: 'Lỗi: nộp lại mà chưa sửa gì', eLost: 'Báo khi thầy chấm đúng lúc học viên đang sửa', lostOk: 'Nút đóng lời báo đó', eLong: 'Lỗi: ảnh quá dài', docs: 'Tên phần tài liệu', tasks: 'Tên phần bài giao', docOpen: 'Nút mở tài liệu', docGot: 'Nhãn đã nhận tài liệu', docTodo: 'Nhãn chưa nhận tài liệu', docBtn: 'Nút đánh dấu đã nhận (tài liệu không có link)', stTodo: 'Nhãn chưa nộp', stSent: 'Nhãn đã nộp', stDone: 'Nhãn đã chấm', stAgain: 'Nhãn cần nộp lại', fText: 'Ô bài làm: nhãn', fTextPh: 'Ô bài làm: gợi ý', fLink: 'Ô link: nhãn', fLinkPh: 'Ô link: gợi ý', fPick: 'Nút chọn ảnh', fPickNote: 'Lưu ý cạnh nút chọn ảnh', send: 'Nút nộp bài', resend: 'Nút nộp lại', edit: 'Nút sửa bài đã nộp', cancel: 'Nút thôi sửa', openTask: 'Nút mở đề bài', seeMine: 'Dòng xem bài đã nộp', privacy: 'Câu báo ai xem được bài', sentAt: 'Dòng đã nộp lúc', gradedBy: 'Dòng ai chấm', score: 'Điểm', noteOf: 'Chữ trước nhận xét', oldTry: 'Điểm lần trước', sentOk: 'Thông báo nộp xong', gradedNew: 'Thông báo bài vừa được chấm', againNew: 'Thông báo cần nộp lại', view: 'Nút xem trong thông báo', guest: 'Câu cho khách chưa đăng nhập', eEmpty: 'Lỗi: bài trống', eLink: 'Lỗi: link sai', eNet: 'Lỗi: mất kết nối khi nộp', eOld: 'Lỗi: máy chủ chưa sẵn sàng', eImg: 'Lỗi: ảnh không đọc được', eDoc: 'Lỗi: chưa ghi được Đã nhận', navTodo: 'Mục lục bài học: số bài chưa nộp', navAgainN: 'Mục lục bài học: số bài cần nộp lại', navSent: 'Mục lục bài học: đã nộp hết, chờ chấm', navDone: 'Mục lục bài học: đã chấm hết', navDocsN: 'Mục lục bài học: số tài liệu chưa mở', navGuest: 'Mục lục bài học: khách chưa đăng nhập thấy số bài giao', navGot: 'Mục lục bài học: đã nhận đủ tài liệu', left: 'Xong bài học mà còn bài: câu nhắc ({x} = chữ trạng thái ở mục lục)', leftGo: 'Nút cạnh câu nhắc' },
    AFI: { on: 'Đang mở trang (tắt thì trang báo tạm nghỉ)', demo: 'Nút điền mã nhanh dưới ô nhập (mã của trường demo Văn Hiến). Tắt trước khi mở bán', web: 'Địa chỉ web giữ danh sách mã (đổi khi web đổi tên miền)', text: 'Chữ trên trang · dùng được {clb} {ct} {khoa} {thang} {giam} {han} {ma} {duoi} {tk} {kythi}', veNote: 'Từ web sang, chưa tạo tài khoản: nhắc voucher giữ cho số nào', stPhone: 'Bước: nhập số điện thoại', webGo: 'Khi đang chuyển sang trang nhận mã', leadGo: 'Khi đang chuyển sang trang trưởng nhóm', webBtn: 'Nút mở trang trên web', ltName: 'Tên gọi cả lộ trình một kỳ thi', stMem: 'Các bước (thành viên): tiêu đề', stCode: 'Bước: nhập mã', stAcc: 'Bước: tạo tài khoản', stPay: 'Bước: thanh toán (mã giảm dưới 100%)', stGo: 'Bước: vào học', backApp: 'Ô nhập mã, khi đang đăng nhập: link về app', mineTitle: 'Ô nhập mã: chữ trước mã đã nhận mà chưa thanh toán', swapAcc: 'Nút đổi tài khoản', pickErr: 'Lỗi: chưa chọn phần muốn học', guestHave: 'Nút khi đã có tài khoản', extNote: 'Báo cộng thêm tháng khi đang còn hạn', payLeft: 'Nhãn số tiền còn phải trả', signErrTok: 'Hộp Tạo tài khoản: nhập nhầm mã trưởng nhóm', usedTitle: 'Mã đã có người dùng: tiêu đề', usedNoteIn: 'Mã đã có người dùng: khi đang đăng nhập số khác', needHelp: 'Câu trước nút Zalo trung tâm', demoMem: 'Nút điền nhanh, trang thành viên: nhãn', demoMemBtn: 'Nút điền nhanh, trang thành viên: chữ trên nút', demoNone: 'Nút điền nhanh: báo hết mã', pickGone: 'Lỗi: phần đã chọn không còn được tặng', outTitle: 'Mã của kỳ thi không còn tặng: tiêu đề · {kt} kỳ thi', errOut: 'Mã của kỳ thi không còn tặng: giải thích', title: 'Trang kích hoạt: tiêu đề', sub: 'Trang kích hoạt: câu dưới tiêu đề', codeLabel: 'Ô nhập mã: nhãn', codePh: 'Ô nhập mã: gợi ý', codeBtn: 'Ô nhập mã: nút', giftBy: 'Suất tài trợ: ai tài trợ', pickAsk: 'Chọn khóa: tiêu đề', pickNote: 'Chọn khóa: lưu ý', phoneLabel: 'Ô điện thoại (tài khoản chưa có số): nhãn', phoneHint: 'Ô điện thoại: gợi ý', actBtn: 'Nút kích hoạt (tài trợ 100%)', claimBtn: 'Nút nhận mức tài trợ (dưới 100%)', guestBtn: 'Nút khi chưa đăng nhập', doneTitle: 'Kích hoạt xong: tiêu đề', doneExt: 'Kích hoạt xong khi khóa đang còn hạn: tiêu đề', claimTitle: 'Đã nhận mức tài trợ: tiêu đề', payBtn: 'Nút thanh toán phần còn lại', errCode: 'Lỗi: mã không đúng', errOff: 'Lỗi: suất đã thu hồi', errExp: 'Lỗi: mã quá hạn', errPhone: 'Lỗi: số điện thoại không khớp', errDevs: 'Lỗi: đủ số máy', errNet: 'Lỗi: mất kết nối', errOld: 'Lỗi: máy chủ đang cập nhật', offTitle: 'Trang tạm nghỉ: tiêu đề', offSub: 'Trang tạm nghỉ: lời giải thích', vcFree: 'Voucher: quyền lợi khi mã 100%', vcOff: 'Voucher: quyền lợi khi mã giảm dưới 100%', vcHan: 'Voucher: hạn dùng', profLink: 'Hồ sơ: nút sang trang nhập mã', signErrLen: 'Hộp Tạo tài khoản: mã sai khuôn', signErrRef: 'Hộp Tạo tài khoản: nhập nhầm mã giới thiệu', usedBtn: 'Nút khi mã đã có người dùng', otherBtn: 'Nút nhập mã khác', sampleNote: 'Báo khi đang dùng tài khoản mẫu', sampleBtn: 'Nút đăng xuất tài khoản mẫu', signLabel: 'Hộp Tạo tài khoản: nhãn ô mã', signNote2: 'Hộp Tạo tài khoản, từ web sang: báo voucher sẽ mở', hasAcc: 'Hộp Tạo tài khoản: số đã có tài khoản', signNote: 'Hộp Đăng nhập: báo mã sẽ được dùng', accNote: 'Dưới nút kích hoạt: đang dùng cho tài khoản nào', usedNote: 'Mã đã dùng cho tài khoản khác', seeNote: 'Ai thấy thông tin của người dùng mã', goneOff: 'Thông báo khi suất bị thu hồi', goneMoved: 'Thông báo khi suất chuyển sang máy khác', planName: 'Tên gói ở trang thanh toán', planSub: 'Dòng phụ của gói ở trang thanh toán' },
    EARLY: { moPct: 'Bán theo tháng: % giảm cho gói tháng (trống hoặc 0 = không có Early bird; ô giá Khóa lẻ, Trọn bộ không dùng khi bán theo tháng)', textMo: 'Bán theo tháng: chữ dải Early bird ({pt} = % giảm, {gio} = số giờ)', btnMo: 'Bán theo tháng: chữ nút trên dải (mở trang chọn lộ trình)', on: 'Đang chạy (tắt để dừng ngay, dù chưa hết giờ)', start: 'Bắt đầu lúc (giờ Việt Nam)', hours: 'Số giờ diễn ra', price: 'Giá Khóa lẻ (để trống = giữ giá thường, 0 = miễn phí)', priceFull: 'Giá Trọn bộ (để trống = giữ giá thường, 0 = miễn phí)', label: 'Nhãn ngắn (vd. Early bird)', title: 'Tiêu đề · {gia} = giá Khóa lẻ, {giatb} = giá Trọn bộ, {gio} = số giờ', text: 'Câu giải thích · {gia} = giá Khóa lẻ, {giatb} = giá Trọn bộ, {gio} = số giờ', btn: 'Chữ trên nút' },
    COURSE_MAP: { examOrder: 'Thứ tự kỳ thi, cách nhau dấu phẩy (trang chọn lộ trình, Hồ sơ, Luyện tập)' },
    UPSELL: { on: 'Đang mời nâng cấp (tắt để ẩn thẻ)', off: 'Giảm thêm khi nâng cấp (0 = không giảm thêm, không đếm ngược)', hours: 'Số giờ đếm ngược · tính từ lần đầu học viên thấy thẻ, hết giờ là hết phần giảm thêm', until: 'Hoặc ngày kết thúc chung · có ngày này thì dùng thay cho số giờ', label: 'Nhãn trên thẻ', text: 'Lời mời · {khoa} = các khóa đã có, {tronbo} = tên Trọn bộ, {n} = số khóa, {thang} = số tháng, {gia} = giá phải trả', textEarly: 'Lời mời khi đang Early bird · nâng cấp cùng giá người mới · {khoa} = các khóa đã có, {tronbo} = tên Trọn bộ, {n} = số khóa, {thang} = số tháng, {gia} = giá phải trả', btn: 'Chữ trên nút', recoOn: 'Gợi ý khóa (nhãn trên sơ đồ lộ trình, lý do ở thẻ nâng cấp)', reco: 'Khóa gợi ý do trung tâm chọn · bấm để chọn hoặc bỏ; không chọn khóa nào = tự gợi ý các khóa còn lại trong lộ trình', recoMax: 'Gợi ý tối đa bao nhiêu khóa', recoLabel: 'Nhãn khóa gợi ý', recoWhy: 'Lý do khi tự gợi ý theo lộ trình · {kythi} = tên kỳ thi', recoWhyPick: 'Lý do khi trung tâm tự chọn khóa' },
    PAYMENT: { bankName: 'Ngân hàng', bankCode: 'Mã ngân hàng cho QR (VietQR: MB, VCB, TCB, ACB, BIDV...)', qrLive: 'Nhận tiền thật. Khi có đủ mã ngân hàng và số tài khoản, học viên quét được QR và đơn hiện ở Việc cần xử lý › Đơn chuyển khoản. Nếu tắt, thanh toán chỉ là mô phỏng.', accountNo: 'Số tài khoản', accountName: 'Chủ tài khoản', refPrefix: 'Tiền tố nội dung chuyển khoản', holdMins: 'Giữ đơn (phút)', methods: 'Cách thanh toán',
      on: 'Đang dùng', short: 'Tên ngắn (nút chọn)', name: 'Tên đầy đủ', sub: 'Hướng dẫn dưới nút', ic: 'Biểu tượng (bank, wallet, card)', id: 'Mã hệ thống (không đổi)' },
    LESSON_RANKS: { min: 'Từ % đúng', title: 'Danh hiệu', desc: 'Lời nhận xét' },
    COURSE_TITLES: { id: 'Mã', title: 'Tên danh hiệu', desc: 'Lời chúc khi nhận', pic: 'Hình (emoji)', color: 'Màu nền huy hiệu', rule: 'Điều kiện', n: 'Mốc (số bài, %, số khóa hoặc điểm tùy điều kiện)', course: 'Chỉ tính khóa', exam: 'Chỉ tính kỳ thi', how: 'Cách mở (để trống: app tự viết theo điều kiện)', on: 'Đang dùng' },
    MENTOR_ROOM: { slots: 'Khung giờ trực mỗi ngày', from: 'Từ (giờ:phút, vd. 09:00)', to: 'Đến (giờ:phút, vd. 12:00)', days: 'Ngày trực trong tuần',
      rooms: 'Phòng (mỗi phòng một Mentor)', askSkill: 'Cho học viên chọn kỹ năng khi hỏi (tắt cho gọn: chỉ một ô câu hỏi)', skills: 'Kỹ năng học viên chọn khi hỏi (khi bật mục trên)', intro: 'Giới thiệu ngắn',
      api: 'Máy chủ chạy thử: địa chỉ Apps Script (đuôi /exec), đã điền sẵn link Sheet đăng ký. Để trống thì dùng lại link này; gõ "demo" để chạy bản demo trong trình duyệt. Máy chủ chưa có mã Hỏi Mentor thì app tự chạy như bản demo', zoomVer: 'Phiên bản Zoom Meeting SDK (vd. 6.10.5)', zoomW: 'Khung video Zoom rộng tối đa (px, vd. 640). Khung chính là người kia, hình của mình là ô nhỏ', zoomTrim: 'Thanh công cụ Zoom gọn: chỉ giữ nút mic và camera, ẩn chia sẻ màn hình, chat, phụ đề, phản ứng, ghi hình, AI và các nút đổi bố cục', hvVoice: 'Giọng câu gọi học viên ("Đến lượt bạn rồi. Mời bạn sẵn sàng."). Câu gọi Mentor chọn Thầy/Cô và giọng trên thẻ từng Mentor ở Tài khoản Mentor', autoAV: 'Tự bật, tắt mic và camera: Mentor tự tắt khi phòng không có học viên, tự bật khi có học viên được gọi hoặc vào phòng; học viên vào phòng là tự bật', turnMins: 'Thời lượng mỗi lượt (phút)', lastMins: 'Nhận lượt cuối: chỉ nhận thêm người vào hàng chờ khi còn kịp bắt đầu lượt trước giờ hết khung trực ít nhất ngần này phút (mặc định bằng thời lượng một lượt)', warnMins: 'Báo sắp hết lượt trước (phút)',
      callSecs: 'Thời gian chờ học viên bấm Vào phòng (giây)', ringSecs: 'Nhắc lại tiếng chuông gọi học viên sau mỗi (giây, ít nhất 6)', breakSecs: 'Tạm nghỉ giữa các lượt (giây), hết giờ app tự mời người kế tiếp', endWarnMins: 'Báo Mentor trước khi hết giờ trực (phút, 0 = không báo)', idleEndMins: 'Hết giờ trực mà phòng rảnh, không ai chờ: tự kết thúc ca sau (phút, 0 = không tự kết thúc)', maxCalls: 'Số lần gọi, quá thì chuyển người kế tiếp', maxQueue: 'Số người tối đa trong hàng chờ (0 = không giới hạn)', callSound: 'Câu ghi âm gọi thầy khi có học viên chờ', turnSound: 'Câu ghi âm báo học viên khi tới lượt', lastSound: 'Câu ghi âm báo học viên ở lần gọi cuối', histPer: 'Trang Hỏi Mentor: số mục mỗi trang ở Câu hỏi và các lượt của bạn', freeAsks: 'Số tin nhắn hỏi Mentor dùng thử cho học viên chưa có gói Mentor trả phí, tính cả câu Hỏi thêm (0 = không cho)', validMonths: 'Ngày Mentor (kể cả ngày được tặng kèm Trọn bộ) dùng trong bao nhiêu tháng kể từ ngày mua', text: 'Chữ trên trang Hỏi Mentor', qBtn: 'Chữ trên nút hỏi trong bài học', qPh: 'Gợi ý trong ô hỏi nhanh từ bài học', qBuy: 'Lời mời mua gói trong ô hỏi nhanh (học viên chưa có gói)', autoNext: 'Tự mời người kế tiếp khi phòng trống (tắt = mentor bấm mời)', autoAdmit: 'Tự cho học viên đang tới lượt vào phòng (chỉ khi tên trong Zoom có đúng mã lượt; người khác không bao giờ tự vào)', autoKick: 'Tự mời người lạ ra khỏi phòng Zoom (người không khớp học viên đang tới lượt, sau 20 giây; Mentor bấm Đúng học viên để giữ lại)', speak: 'Phát câu báo ghi âm (học viên khi tới lượt, Mentor khi có người chờ). Tắt thì chỉ có tiếng chuông', rateLabels: 'Đánh giá nhanh sau lượt: tên 5 mức (1 đến 5)', noteTags: 'Nhãn bấm nhanh khi Mentor ghi chú lượt', noteTpl: 'Mẫu lời dặn: Mentor bấm để chèn nhanh vào lời dặn gửi học viên', docLib: 'Thư viện tài liệu: Mentor chọn nhanh để gửi học viên sau lượt', issueKinds: 'Loại sự cố Mentor chọn khi báo quản trị', portalUrl: 'Link Cổng Mentor (gửi cho Mentor cùng mã đăng nhập)',
      id: 'Mã (không đổi)', name: 'Tên', img: 'Ảnh ở góc thẻ phòng (trang Hỏi Mentor)', on: 'Đang dùng', offText: 'Lời giải thích khi chưa có phòng nào mở', askPh: 'Gợi ý trong ô câu hỏi' },
    DISPLAY: { uiZoom: 'Cỡ chữ và khoảng cách trên máy tính (%) · 90 = gọn như khi thu nhỏ trình duyệt 90%, 100 = cỡ gốc, chọn từ 70 đến 110', greetPhone: 'Điện thoại: bạn đồng hành tự hiện lời chào khi mở trang · tắt thì lời chào không che nội dung, bé chỉ nói khi người học vừa làm bài' , perPage: 'Số mục mỗi trang ở danh sách dài của app học viên (lịch sử mua, sổ câu sai, sổ tay từ vựng…) · từ 3 đến 200', perPageAdmin: 'Số dòng mỗi trang ở bảng dài của trang quản trị và Cổng Mentor · từ 3 đến 200', toastSecs: 'Thông báo nổi thường: hiện ít nhất bao nhiêu giây (câu dài tự hiện lâu hơn), từ 2 đến 30', toastLongSecs: 'Thông báo nổi quan trọng (sắp hết lượt Mentor, các phòng đã đủ Mentor, lỗi máy chủ, Mentor gửi lời dặn): hiện bao nhiêu giây. Rê chuột hoặc chạm vào thì dừng đếm, từ 2 đến 60', toastNearSecs: 'Bong bóng nhỏ cạnh con trỏ chuột (điện thoại: ngay trên nút vừa chạm) báo kết quả sau khi bấm, vd. Đã lưu, Đã mời: hiện ít nhất bao nhiêu giây, câu dài tự hiện lâu hơn (phần cộng thêm tối đa tới 12 giây), từ 2 đến 30' },
    CONSULT: { on: 'Đang dùng (tắt để ẩn lựa chọn tư vấn trong hộp Mua thêm)', title: 'Tên lựa chọn', sub: 'Dòng phụ dưới tên', intro: 'Lời mời phía trên ô họ tên, số điện thoại', notePh: 'Gợi ý trong ô câu hỏi', ok: 'Chữ trên nút gửi', doneTitle: 'Tiêu đề khi gửi xong', doneText: 'Lời báo khi gửi xong', mode: 'Cách tư vấn: zalo = mọi nút tư vấn mở Zalo trung tâm, chép sẵn tóm tắt lựa chọn của học viên; form = hộp để lại số điện thoại', zalo: 'Số Zalo nhận tư vấn (trống = số Zalo ở Thông tin trung tâm)', zaloHi: 'Tin Zalo viết sẵn: lời chào', zaloAsk: 'Tin Zalo viết sẵn: câu hỏi chính, nối sau lời chào ({chude} = việc cần hỏi)', zaloEnd: 'Tin Zalo viết sẵn: câu nhờ ở cuối', zaloIntro: 'Zalo: lời mời trong hộp Mua thêm', zaloBtn: 'Zalo: chữ trên nút', zaloToast: 'Zalo: thông báo nhỏ khi đã chép tóm tắt', zaloTitle: 'Zalo: tiêu đề khung tóm tắt (hiện trước khi mở Zalo)', zaloHowPc: 'Zalo: hướng dẫn dán trên máy tính ({phim} = Ctrl + V hoặc ⌘ + V)', zaloHowMb: 'Zalo: hướng dẫn dán trên điện thoại', zaloOpen: 'Zalo: chữ nút mở Zalo', zaloCopy: 'Zalo: chữ nút chép lại' },
    CONTACT: { techWho: 'Người phụ trách kỹ thuật: giữ mật khẩu máy chủ, nhận file xuất bản (tên và chỗ làm việc). File nội dung app ai cũng tải được, đừng ghi mật khẩu hay số riêng ở đây', company: 'Tên công ty', brand: 'Tên thương hiệu', hotline: 'Hotline', zalo: 'Zalo (số điện thoại)', hours: 'Giờ nhân viên xác nhận đơn (hiện ở thẻ đơn chờ, trống thì không ghi giờ)', email: 'Email', website: 'Website', facebook: 'Fanpage IELTS The Tutors', facebook2: 'Fanpage The Tutors Education', branches: 'Các cơ sở' },
    UI_TEXT: { kpMkPhan: 'Tiến độ: ô thi thử khi lần gần nhất làm chưa tới nửa đề', kpMk0: 'Tiến độ: ô thi thử khi chưa thi lần nào', offWait: 'Đăng nhập, tạo tài khoản lúc mất mạng: dòng báo', oddsSoBo: 'Nhà tiên tri: dòng nhắc khi chưa có đề thi thử đủ phần', tourMoi: 'Trang chủ: lời mời xem hướng dẫn (hiện một lần)', tourMoiB: 'Trang chủ: nút xem hướng dẫn', ordOff: 'Thanh toán QR: đơn đã bị hủy, dòng giải thích', ordOffK: 'Thanh toán QR: đơn đã hủy, khi trung tâm đã nhận tiền ({ma})', ordOffGot: 'Thanh toán QR: đơn đã hủy, số tiền sẽ hoàn ({tien})', rdoLeft: 'Làm lại câu sai: còn mấy câu ({n})', rdoAll: 'Làm lại câu sai: đã sửa hết', histPhan: 'Lịch sử bài làm: đề làm chưa tới nửa', boQuaT: 'Bấm Bỏ qua khi đã chọn đáp án: câu hỏi', boQuaX: 'Bấm Bỏ qua khi đã chọn đáp án: dòng giải thích', boQuaCham: 'Bấm Bỏ qua khi đã chọn đáp án: nút chấm', boQuaBo: 'Bấm Bỏ qua khi đã chọn đáp án: nút bỏ qua', coGonDoi: 'Thanh toán gói Mentor: nút đổi gói', hanCon: 'Trang chủ: hạn học còn mấy ngày ({n})', ordOffBtn: 'Thanh toán QR: đơn đã bị hủy, nút đặt lại', ordPaidHold: 'Thanh toán QR: báo đã nhận tiền khi học viên đang làm bài', plTight: 'Lộ trình đến ngày thi: đủ giờ nhưng chưa có tuần ôn', plShort: 'Lộ trình: đủ giờ học bài, thiếu giờ làm đề thi thử ({gio})', plLateS: 'Dựa vào gì, dòng ngày thi: chưa kịp bài học', plShortS: 'Dựa vào gì, dòng ngày thi: thiếu giờ làm đề', plTightS: 'Dựa vào gì, dòng ngày thi: vừa kịp', plOkS: 'Dựa vào gì, dòng ngày thi: kịp', plOverUpS: 'Lộ trình: học {gio} thì hết bài, thiếu giờ làm đề', plOkAll: 'Lộ trình: kịp ({gio}, {ngay})', plOkTight: 'Lộ trình: vừa kịp, không có mức cao hơn để mời', modPageT: 'Trang Module khác: dòng lớn đầu trang', plSave: 'Lộ trình đến ngày thi: nút lưu', plNoDate: 'Lộ trình đến ngày thi: nhắc chọn ngày thi', plNoGoal: 'Lộ trình đến ngày thi: nhắc chọn mục tiêu', plFromAsk: 'Lộ trình đến ngày thi: ghi chú ngày thi lấy từ lúc tư vấn', hzBack: 'Trang chủ: quay lại sau 3 ngày trở lên ({n} ngày)', hzBack5: 'Trang chủ: quay lại, nút việc ngắn', hzExpSay: 'Bé nói khi đã hết hạn', exAskT: 'Qua ngày thi: câu hỏi kết quả', exAskS: 'Qua ngày thi: dòng phụ', exOk: 'Qua ngày thi: nút Đạt', exNo: 'Qua ngày thi: nút Chưa đạt', exOkT: 'Trả lời Đạt: tiêu đề', exOkS: 'Trả lời Đạt: dòng phụ', exNoT: 'Trả lời Chưa đạt: tiêu đề', exNoS: 'Trả lời Chưa đạt: dòng phụ', rdDone: 'Đường bài học: trạng thái đã học', rdDoing: 'Đường bài học: trạng thái đang học dở', rdNext: 'Đường bài học: bài tiếp theo', rdNew: 'Đường bài học: chưa học', rdOpen: 'Đường bài học: nút mở bài học', rdMore: 'Đường bài học: ô mở thêm, {n} = số bài còn lại', rdMoreT: 'Đường bài học: chữ khi rê vào ô mở thêm, {n} = tổng số bài', rdFold: 'Đường bài học: nút thu về một hàng', fxG: 'Khung thông tin bài: chữ thay cho G', fxV: 'Khung thông tin bài: chữ thay cho V', drMidT: 'Luyện nhanh: đúng khoảng một nửa, tiêu đề ({r}/{n})', drMidS: 'Luyện nhanh: đúng khoảng một nửa, lời nhắn', drGo: 'Luyện nhanh: báo làm tiếp lượt dở', plExp: 'Lộ trình: khóa đã hết hạn, {khoa} = tên khóa', plExpBtn: 'Lộ trình: nút gia hạn', saveFull: 'Báo khi máy hết bộ nhớ, tiến độ chưa lưu được',
      capGot: 'Báo khi trung tâm cấp khóa, ngày Mentor từ Đơn chuyển khoản ({gi} = hai dòng dưới)', capApp: 'Cấp khóa: phần tháng học ({thang}, {goi})', capMt: 'Cấp ngày Mentor: tên ({ngay})', capLine: 'Cấp khóa: tên dòng trong Lịch sử mua ({thang})',
      moFitOk: 'Câu dưới thanh trượt số tháng khi chọn đúng số tháng gợi ý ({thang}, {tuan} = số tuần lộ trình, {gio} = giờ mỗi ngày học viên chọn)', moFitOkHave: 'Như trên khi học viên còn hạn ({ngay} = số ngày còn)', moFitShort: 'Câu khi chọn ít tháng hơn gợi ý ({thang}, {tuan})', moFitLong: 'Câu khi chọn nhiều tháng hơn gợi ý ({thang}, {du} = số tháng dư)', moTier: 'Câu dưới thanh trượt khi học viên chưa tư vấn lộ trình', moFitEnough: 'Câu khi hạn đang có đã đủ cho lộ trình và đã có mọi chặng ({ngay}, {tuan}, {thang})', moFitUnlock: 'Câu khi hạn đang có đủ thời gian nhưng còn chặng chưa có, chọn đúng số tháng gợi ý', moFitLateHave: 'Như trên, khi học viên còn hạn ({ngay} ngày)', moFitLate: 'Câu khi lộ trình dài hơn thời gian tới ngày thi ({thang}, {tuan})', moFitLongHave: 'Như câu dài hơn, khi học viên còn hạn ({ngay})', moFitExam: 'Câu thêm khi gói hết hạn trước ngày thi từ 1 tháng ({truoc} = số tháng)', gxMoBack: 'Khách › Học phí: nút đưa thanh tháng về số gợi ý', erSent: 'Đăng ký thi: nhãn sau khi mở Zalo', erSentD: 'Đăng ký thi: dòng sau khi mở Zalo', erZalo2: 'Đăng ký thi: nút nhắn Zalo lần nữa', erZaloIn: 'Đăng ký thi: câu mở đầu tin Zalo, {ky} = kỳ thi', rpTitle: 'Phản ánh: tiêu đề khung gửi Zalo', rpIntro: 'Phản ánh: câu mở đầu tin Zalo', wbSee: 'Sổ câu sai: nút xem đáp án', wbOk: 'Sổ câu sai: báo khi làm lại đúng', passShow: 'Đổi mật khẩu: ô hiện mật khẩu', erSub: 'Đăng ký thi: dòng giới thiệu', erEmpty: 'Đăng ký thi: khi chưa có hồ sơ', erPriv: 'Đăng ký thi: dòng về dữ liệu riêng', erZalo: 'Đăng ký thi: nút nhắn Zalo', erZaloT: 'Đăng ký thi: chủ đề tin Zalo, {ky} = kỳ thi', erZaloDoc: 'Đăng ký thi: dòng cuối tin Zalo', erSaved: 'Đăng ký thi: báo sau khi lưu', rpNote: 'Phản ánh: dòng giải thích', rpNoteLocal: 'Phản ánh: dòng giải thích khi chưa có số Zalo', rpSend: 'Phản ánh: nút gửi', rpSent: 'Phản ánh: báo khi đã gửi xong', rpTopic: 'Phản ánh: chủ đề tin Zalo', rpSaved: 'Phản ánh: báo khi chưa có số Zalo', hbHelpBe: 'Hộp Trợ giúp: hỏi bé · {be} = tên bé', hbHelpBeS: 'Hộp Trợ giúp: dòng nhỏ dưới Hỏi bé', ordWaitTitle: 'Thẻ đơn đang chờ chuyển khoản (Trang chủ, Hồ sơ): tiêu đề', ordWaitSub: 'Thẻ đơn đang chờ: dòng phụ ({ma} = mã đơn, {tien} = số tiền)', ordWaitBtn: 'Thẻ đơn đang chờ: chữ nút mở lại mã QR', ownGoalChg: 'Thẻ lộ trình đang học: chữ link đổi mục tiêu', ownCur: 'Thẻ lộ trình đang học: nhãn chặng đang học', ptTitle: 'Đúng một phần, bài học: tiêu đề · {dung} = số ý đúng, {tong} = tổng ý', ptKeep: 'Đúng một phần, bài học: câu nhắc khi không mất tim · {con} = số ý chưa đúng', ptLost: 'Đúng một phần, bài học: câu nhắc khi mất tim · {moc} = mốc % số ý, {con} = số ý chưa đúng', ptEach: 'Đúng một phần, bài nhiều câu: nhắc xem lời giải', ptNo: 'Đúng một phần, Luyện tập, Thi thử, sổ câu sai: báo số ý đúng · {dung}, {tong}', ptBook: 'Sổ câu sai: nhãn số ý đúng · {dung}, {tong}', ptEnd: 'Màn hết phần: số câu đúng một phần ({n})', signupDemo: 'Hộp Tạo tài khoản: nhãn dòng điền thử (ẩn khi ô loginHint trống)', signupDemoInfo: 'Hộp Tạo tài khoản: nút điền thông tin thử', signupDemoCode: 'Hộp Tạo tài khoản: nút điền mã kích hoạt thử', coCode: 'Trang thanh toán: nhãn ô mã', testTryExp: 'Dòng khóa hết hạn ở Luyện tập, Thi thử, {luyen}, {thithu}, {ky}', prIntroMix: 'Luyện tập: giới thiệu khi kỳ thi mới có đề Tổng hợp (TOEIC)', mixLeadNoMock: 'Luyện tập: dòng dưới giới thiệu khi kỳ thi chưa có đề thi thử', testNoTry: 'Luyện tập, Thi thử: khi kỳ thi không mở đề làm thử nào, {ky}', auShared: 'Bài nghe: nhãn đoạn nghe dùng chung cho nhiều câu, {tu} và {den} = số câu', mixNoteOwn: 'Đề Tổng hợp: câu thêm khi đề có phần Viết, Nói', guestTryNoteP: 'Dòng đang dùng thử khi kỳ thi chưa có đề thi thử, {luyen} = số đề luyện, {ky} = kỳ thi', testTryExpP: 'Dòng khóa hết hạn khi kỳ thi chưa có đề thi thử, {luyen}, {ky}', testEmptyXP: 'Thi thử: câu giải thích khi chưa có đề thi thử mà đã có đề luyện, {kythi}', tcStart: 'Thẻ đề: nút khi chưa làm', tcAgain: 'Thẻ đề: nút khi đã có điểm', tcSee: 'Thẻ đề Tổng hợp: nút khi đã làm xong', tcMock: 'Thẻ đề thi thử: nút khi chưa thi', tcGo: 'Thẻ đề thi thử: nút khi đang làm dở, {phan} = phần đang làm', tcGoing: 'Thẻ đề thi thử: trạng thái đang làm dở', tcBest: 'Thẻ đề: điểm cao nhất, {diem} = điểm', tcMins: 'Thẻ đề: thời lượng, {phut} = số phút', tcAbout: 'Thẻ đề Tổng hợp: thời lượng ước chừng, {phut} = số phút', tcFull: 'Thẻ đề thi thử đủ bài: thời lượng', tcTheme: 'Thẻ đề thi thử: chủ đề, {chude} = tên chủ đề', tcSkills: 'Thẻ đề: số kỹ năng, {n} = số', tcView: 'Thẻ đề: link xem lại bài đã nộp', /* lối đi chung (views/hub.js) */ expRenewBtn: 'Trang khóa: nút khi khóa đã hết hạn', limBuy: 'Trang chủ › Thời hạn của bạn: nút gia hạn, mua thêm', nfT: 'Mở link sai: tiêu đề', nfS: 'Mở link sai: lời giải thích', nfOwn: 'Mở link riêng của tài khoản khác (đơn hàng, bài Mentor giao): lời giải thích', nfUp: 'Mở link sai: nút về khu vừa mở, {trang} = tên khu', pfData: 'Hồ sơ: dòng Dữ liệu (làm mới, xóa tiến độ, xóa tài khoản)', pfMore: 'Hồ sơ: tiêu đề nhóm cài đặt, hỗ trợ', pfTitles: 'Hồ sơ: dòng Danh hiệu', pfTitlesN: 'Hồ sơ › Danh hiệu: dòng phụ, {n}/{tong}', pfBuddy: 'Hồ sơ: dòng Bạn đồng hành', pfLook: 'Hồ sơ: dòng Giao diện', pfContact: 'Hồ sơ: dòng Liên hệ trung tâm', limModNo: 'Tài khoản của bạn: ô Module khi đã mua module mà chưa mua khóa nào', modNoCourse: 'Trang module đã mua mà chưa có khóa: dòng giải thích', accMore: 'Hồ sơ › Tài khoản của tôi: dòng mở chi tiết từng gói', passT: 'Hồ sơ: dòng Đổi mật khẩu, tiêu đề hộp', passOld: 'Hộp Đổi mật khẩu: ô mật khẩu hiện tại', passNew: 'Hộp Đổi mật khẩu: ô mật khẩu mới', passBtn: 'Hộp Đổi mật khẩu: nút', passOk: 'Hộp Đổi mật khẩu: lời báo khi xong', cuonTiep: 'Bài đọc, hộp thoại dài hơn màn hình: dòng báo còn nội dung bên dưới', hbMore: 'Thanh dưới điện thoại: nút Thêm, tiêu đề hộp Thêm', hbHelpT: 'Nút ? ở đầu trang: tên nút, tiêu đề hộp Trợ giúp', hbHelpS: 'Hộp Thêm › Trợ giúp: dòng phụ', hbHelpTour: 'Hộp Trợ giúp: chạy tour của trang đang mở', hbHelpTourA: 'Hộp Trợ giúp: chạy tour chính, ở trang chưa có tour riêng', hbHelpTourS: 'Hộp Trợ giúp: dòng phụ của tour', hbHelpBook: 'Hộp Trợ giúp: mở Sổ tay', hbHelpBookS: 'Hộp Trợ giúp: dòng phụ của Sổ tay', hbHelpMentor: 'Hộp Trợ giúp, hộp Thêm: mở Hỏi Mentor', hbHelpMentorS: 'Hộp Trợ giúp, hộp Thêm: dòng phụ của Hỏi Mentor', hbZalo: 'Hộp Trợ giúp: nhắn Zalo (số lấy ở Thông tin trung tâm)', hbCall: 'Hộp Trợ giúp: gọi hotline (số lấy ở Thông tin trung tâm)', hbZaloTopic: 'Hộp Trợ giúp › Zalo: chủ đề trong tin gửi kèm', hbZaloPage: 'Hộp Trợ giúp › Zalo: dòng cho biết trang đang mở, {trang} = tên trang', hbProg: 'Hộp Thêm: Tiến độ', hbProgS: 'Hộp Thêm: dòng phụ của Tiến độ', hbMod: 'Hộp Thêm: Module', hbModS: 'Hộp Thêm: dòng phụ của Module', hbReg: 'Hộp Thêm: Đăng ký thi', hbRegS: 'Hộp Thêm: dòng phụ của Đăng ký thi', hbProf: 'Hộp Thêm: Hồ sơ', hbProfS: 'Hộp Thêm: dòng phụ của Hồ sơ', hbWrongT: 'Trang chủ, hộp Thêm: tên lối vào Sổ câu sai', hbWrongS: 'Hộp Thêm: dòng phụ của Sổ câu sai', hbWrongN: 'Trang chủ › ô Sổ câu sai: dòng phụ, {n} = số câu', hbWrongAria: 'Sổ câu sai: tên thanh chọn sổ (trình đọc màn hình)', hbWrongL: 'Sổ câu sai: tên sổ của bài học', hbWrongP: 'Sổ câu sai: tên sổ của Luyện tập', hbWrongM: 'Sổ câu sai: tên sổ của Thi thử', hbHwT: 'Trang Bài thầy giao: tên trang, ô ở Trang chủ, hộp Thêm', hbHwS: 'Trang Bài thầy giao: dòng giới thiệu', hbHwTodo: 'Trang Bài thầy giao: nhóm bài chưa nộp, cần nộp lại', hbHwSent: 'Trang Bài thầy giao: nhóm bài đã nộp', hbHwDone: 'Trang Bài thầy giao: nhóm bài đã chấm', hbHwNone: 'Trang Bài thầy giao: khi trống', hbHwNew: 'Trang chủ: ô báo bài vừa được chấm ({ai} = người chấm)', hbHwBack: 'Trang chủ: ô báo bài cần nộp lại', hbHwAgain: 'Ô Bài thầy giao: có bài cần nộp lại, {n} = số bài', hbHwN: 'Ô Bài thầy giao: {n} = số bài chưa nộp', hbHwWait: 'Ô Bài thầy giao: {n} = số bài chờ chấm', hbHwAll: 'Ô Bài thầy giao: khi mọi bài đã chấm', hbHwDocs: 'Ô Bài thầy giao: khi chỉ có tài liệu', sesNext: 'Trang khóa: nhãn ở bài học nên học tiếp', sesShowAll: 'Trang khóa: nút mở hết danh sách bài học, {n} = tổng số bài',
      heroDone: 'Trang chủ: đã học xong khóa', heroDoneBtn: 'Trang chủ: học xong khóa, nút', heroDoneSide: 'Thanh bên: học xong khóa', heroWait: 'Trang chủ: học xong các bài đang mở', heroWaitBtn: 'Trang chủ: chờ bài mới, nút', heroWaitSide: 'Thanh bên: chờ bài mới',
    vdMentor: 'Video hướng dẫn: nút ở trang Hỏi Mentor (gõ dấu - để ẩn nút)', vdDung: 'Video hướng dẫn: nút dừng', vdChay: 'Video hướng dẫn: nút chạy tiếp', vdLai: 'Video hướng dẫn: nút xem lại', vdNote: 'Video hướng dẫn: dòng dưới video', vdErr: 'Video hướng dẫn: báo khi không mở được', vdGoc: 'Video hướng dẫn: địa chỉ kho video trên web (video tự quay lại mỗi đêm)',
      tcQs: 'Thẻ đề thi thử: số câu, {n} = số câu', tsNghe: 'Đề TOEIC: tên đoạn nghe một câu, {cau} = số câu', tsNghe2: 'Đề TOEIC: tên đoạn nghe nhiều câu, {cau} = 32–34', tsCau: 'Đề TOEIC: tiêu đề bài đọc có một câu', tsCau2: 'Đề TOEIC: tiêu đề bài đọc nhiều câu, {cau} = 147–148', tsPlay: 'Đề TOEIC: dưới nút nghe, {n} = số lượt còn', tsHeard: 'Đề TOEIC: đoạn đã nghe hết lượt', tsCut: 'Đề thi thử: bài nghe bị ngắt giữa chừng (tải lại trang)', tsQ1: 'Đề TOEIC: câu Part 1 trong Sổ câu sai', tsQ2: 'Đề TOEIC: câu Part 2 trong Sổ câu sai', tsAuto: 'Đề TOEIC: ô tự phát câu kế', tsWait: 'Đề TOEIC: đang chờ phát câu kế, {cau}, {giay}', tsNow: 'Đề TOEIC: nút phát ngay', tsHold: 'Đề TOEIC: nút tạm dừng tự phát', tsEst: 'Kết quả TOEIC: tên ô điểm ước lượng', tsEstLR: 'Kết quả TOEIC: điểm từng phần, {nghe}, {doc}', tsEstNote: 'Kết quả TOEIC: dòng nhắc điểm chỉ là ước lượng', tsScaleL: 'Bảng quy điểm Nghe: số câu đúng trên 100:điểm, cách nhau dấu phẩy', tsScaleR: 'Bảng quy điểm Đọc: số câu đúng trên 100:điểm, cách nhau dấu phẩy', mkNoteToeic: 'Trang Thi thử: dòng cuối trang của TOEIC', sesOpen: 'Trang khóa học: nhãn bài học đã có bài', sesOpenNote: 'Trang khóa học: dòng cạnh Lộ trình khi khóa mới mở vài bài học ({n})', sesSoonT: 'Mở link bài đang soạn: tiêu đề ({n} số bài)', sesSoonGo: 'Mở link bài đang soạn: nút về khóa', sesTry: 'Trang khóa học: nhãn bài học thử (chưa mua)', sesTryNote: 'Trang khóa học: dòng cạnh Lộ trình, khách chưa đăng nhập ({n} số bài học thử)', sesTryNote2: 'Trang khóa học: dòng cạnh Lộ trình, đã đăng nhập, chưa mua ({n} số bài học thử)', tvSkipT: 'Video tương tác: hỏi khi bấm Bỏ qua, tiêu đề', tvSkipX: 'Video tương tác: hỏi khi bấm Bỏ qua, giải thích', tvSkipBack: 'Video tương tác: hỏi khi bấm Bỏ qua, nút xem tiếp', tvSkipGo: 'Video tương tác: hỏi khi bấm Bỏ qua, nút vẫn bỏ qua', tvLeftT: 'Video tương tác: cuối phần mà chưa xem hết, tiêu đề', tvLeftX: 'Video tương tác: cuối phần mà chưa xem hết, giải thích', tvLeftGo: 'Video tương tác: cuối phần mà chưa xem hết, nút', lsTrongT: 'Bài học: hộp hỏi khi chấm mà còn câu trống ({n} số câu)', lsTrongX: 'Bài học: câu giải thích trong hộp đó ({ds} số các câu trống)', lsTrongNo: 'Bài học: nút quay lại làm nốt trong hộp đó', lsLamLai: 'Bài học: nút làm lại một hoạt động đã chấm', lsCanLat: 'Bài học: dòng cạnh nút khi còn thẻ chưa lật ({n} số thẻ)', lsCanViet: 'Bài học: dòng cạnh nút khi bài viết còn ngắn ({n} số từ tối thiểu)', lsCanNoi: 'Bài học: dòng cạnh nút khi chưa nói', lsCanLam: 'Bài học: dòng cạnh nút khi chưa làm xong', lsSangCau: 'Bài học, điện thoại: nút sang thẻ Câu hỏi', lsAnsAll: 'Bài học, thẻ đáp án: tên của bài có nhiều câu', lsProgAria: 'Bài học, điện thoại: lời đọc của nút số hoạt động ({i} đang làm, {n} tổng)', qxNoGap: 'Câu điền, chọn từ: lời báo khi làm sai (đáp án đã ghi cạnh ô)',
      lsSo: 'Trang học: số câu đúng ({dung}, {tong})', lsFbQ: 'Trang học, điện thoại: dòng kết quả thu gọn của bài nhiều câu ({dung}, {tong})', lsFbOk: 'Trang học, điện thoại: dòng kết quả thu gọn khi đúng', lsFbNo: 'Trang học, điện thoại: dòng kết quả thu gọn khi sai', lsFbDone: 'Trang học, điện thoại: dòng kết quả thu gọn của bài tự chấm', lsFbMore: 'Trang học, điện thoại: chạm vào dòng kết quả thu gọn (trình đọc màn hình)', lsSc: 'Trang học: nút lời thoại khi còn khóa', lsNgheCau: 'Trang học: dòng nhắc trên bộ câu mà mỗi câu có đoạn nghe riêng', lsNgheKt: 'Dòng nhắc đó khi đoạn nghe đọc luôn đáp án (đề ghi “nghe để kiểm tra”)', lsNgheCauT: 'Câu nối thêm vào dòng nhắc đó khi các câu có lời thoại', lsScXem: 'Bộ câu có đoạn nghe riêng: nút mở lời thoại từng câu', lsScAn: 'Bộ câu có đoạn nghe riêng: nút ẩn lời thoại', lsScLock: 'Trang học: vì sao lời thoại còn khóa',
      ansSndL: 'Công tắc tiếng báo đúng, sai (mục lục bài học, Hồ sơ)',
      lsEndK: 'Mục cuối bài học: chữ nhỏ phía trên tên', lsSelf: 'Mục cuối bài học: tên khi bài học không có bài giao, tài liệu; cũng là tiêu đề phần tự đánh giá', lsEndSelf: 'Mục cuối bài học: đã nộp bài, còn phần tự đánh giá', lsEndDone: 'Mục cuối bài học: đã xong', lsEndNew: 'Mục cuối bài học: chưa làm', lsSkipN: 'Mục lục: số câu chưa làm trong một phần ({n})',
      classWaitWeeks: 'Chừa mấy tuần chờ khai giảng (ngày thi gần hơn thì app không gợi ý lớp)', advMaxH: 'App gợi ý thoải mái tới mấy giờ mỗi ngày (trên mức này app nói rõ là nặng và nêu tháng nên dời ngày thi)', advMinWeeks: 'Một chặng cần ít nhất mấy tuần (còn ít hơn thì app khuyên dời ngày thi, không gợi ý tốc độ nào)', advRushWeeks: 'Còn bao nhiêu tuần trở xuống thì gọi là gần ngày thi: lớp cấp tốc còn kịp (thời gian lớp cộng tuần chờ khai giảng) thì nhãn App gợi ý nằm ở Cấp tốc (0 = không tự gợi ý)', paceWhy: 'Mỗi tốc độ hợp với nhu cầu nào (mid = Bình thường, fast = Nhanh, rush = Cấp tốc). Hiện ở app, web, trợ lý bé', curOnly: 'Hộp chương trình học: tốc độ chưa chọn được vì khác trình độ, {muc}', curBtn: 'Hộp chương trình học: nút mở ở từng chặng ({n} số bài)', curCmp: 'Hộp chương trình học: nút so sánh khi chặng có từ 2 tốc độ', curT: 'Hộp chương trình học: tiêu đề', curSum: 'Hộp chương trình học: số bài, số tuần', curSum0: 'Hộp chương trình học: số bài, khi chưa tính được số tuần', curHpd: 'Hộp chương trình học: cách tính số tuần', curClass: 'Hộp chương trình học: tốc độ là lớp có giáo viên', curLearn: 'Hộp chương trình học: số bài học mới', curReview: 'Hộp chương trình học: số bài ôn', curTest: 'Hộp chương trình học: số bài kiểm tra', curStage: 'Hộp chương trình học: tên giai đoạn', curPick: 'Hộp chương trình học: nút chọn tốc độ đang xem', lsTodo: 'Cuối phần: còn hoạt động chưa làm ({n})', lsPhanN: 'Màn học: số phần đã xong ({a} đã xong, {b} tổng)', lsPrevAria: 'Màn học: nút câu trước (chữ cho máy đọc)', lsNextAria: 'Màn học: nút câu tiếp theo (chữ cho máy đọc)', ownGo: 'Thẻ mục tiêu: nút vào học', ownMore: 'Thẻ mục tiêu: nút gia hạn thêm tháng', ownUp: 'Thẻ mục tiêu: liên kết chọn mục tiêu cao hơn', coWait: 'Thanh toán chuyển khoản: lời dặn khi đang chờ trung tâm xác nhận', coPaidBtn: 'Thanh toán chuyển khoản: nút Tôi đã chuyển khoản', coSaid: 'Chuyển khoản: chữ sau khi bấm Tôi đã chuyển khoản', coHomeBtn: 'Chuyển khoản: nút về Trang chủ sau khi đã báo chuyển khoản', coPaidLess: 'Thanh toán chuyển khoản: báo khi số tiền xác nhận không khớp đơn ({ma})', lsSesDone: 'Cuối bài học: đã hoàn thành ({n} = số bài)', lsHome: 'Cuối bài học: nút về Trang chủ', lsToCourse: 'Cuối bài học: nút khi không còn bài sau để học',
      logoutDone: 'Đăng xuất: dòng báo ở trang chủ sau khi đăng xuất', demoOwnT: 'Tài khoản demo: tiêu đề popup chọn khóa đang sở hữu (hiện sau khi đăng nhập demo)', demoOwnS: 'Tài khoản demo: dòng giải thích dưới tiêu đề popup', demoOwnVSTEP: 'Tài khoản demo: thẻ VSTEP, sẽ thấy gì', demoOwnAPTIS: 'Tài khoản demo: thẻ APTIS, sẽ thấy gì', demoOwnTOEIC: 'Tài khoản demo: thẻ TOEIC, sẽ thấy gì', demoOwnGo: 'Tài khoản demo: nút vào app', demoOwnMoiT: 'Tài khoản demo: tên thẻ học viên chưa mua khóa', demoOwnMoi: 'Tài khoản demo: thẻ chưa mua khóa, sẽ thấy gì', demoOwnOut: 'Tài khoản demo: nút Đăng xuất trong khung chọn khóa', demoOwnS2: 'Tài khoản demo: dòng giải thích khi mở khung từ Hồ sơ', demoOwnRow: 'Hồ sơ (tài khoản demo): tên dòng khóa, Mentor, module đang có', demoOwnNone: 'Hồ sơ (tài khoản demo): khi chưa có khóa', demoOwnEdit: 'Hồ sơ (tài khoản demo): nút đổi', modAll: 'Trang Module, Mua thêm: khi học viên đã có đủ module, {n} = số module', demoCotT: 'Tài khoản demo: tên cột chọn khóa', demoAddT: 'Tài khoản demo: tên cột chọn Mentor, module', demoAddMt: 'Tài khoản demo: tên nhóm Mentor', demoAddMd: 'Tài khoản demo: tên nhóm module', demoAddN: 'Hồ sơ (tài khoản demo): số module đang có, {n} = số', demoAdd_day: 'Tài khoản demo: Mentor mua theo ngày (mẫu 5 ngày)', demoAdd_week: 'Tài khoản demo: Mentor mua theo tuần (mẫu 1 tuần)', demoAdd_month: 'Tài khoản demo: Mentor mua theo tháng (mẫu 1 tháng)', demoAddAll: 'Tài khoản demo: nút chọn mọi module, {n} = số module', demoAddNone: 'Tài khoản demo: nút bỏ chọn mọi module', demoAddNo: 'Tài khoản demo: vì sao chưa mua khóa thì không chọn được module', ownGoalX: 'Khóa học, học viên có từ 2 kỳ thi: dòng cạnh nhãn tên kỳ thi, {daura} = mục tiêu', hwLate: 'Bài Mentor giao: dòng hạn khi đã quá hạn ({ngay})', zsExamNo: 'Tin Zalo viết sẵn: mình chưa biết nên thi gì', zsExam: 'Tin Zalo viết sẵn: mình muốn thi {v}', zsWhen: 'Tin Zalo viết sẵn: cần có chứng chỉ trong {v}', zsWhenNo: 'Tin Zalo viết sẵn: chưa có ngày thi', zsNow: 'Tin Zalo viết sẵn: hiện mình {v}', zsTest: 'Tin Zalo viết sẵn: (bài kiểm tra trên app đúng {d} câu)', zmTopic: 'Tin Zalo viết sẵn: khóa học trên app', zmMod: 'Tin Zalo viết sẵn: các module luyện thêm', zmAsk: 'Tin Zalo viết sẵn: cho mình hỏi (từ khung chat với bé)', zmAnswer: 'Tin Zalo viết sẵn: Trung tâm trả lời giúp mình nhé.', zmCheck: 'Tin Zalo viết sẵn: Trung tâm kiểm tra giúp mình nhé.', zmSee: 'Tin Zalo viết sẵn: mình đang xem {khoa}', zmLearn: 'Tin Zalo viết sẵn: mình đang học {ky}', zmLeft: 'Tin Zalo viết sẵn: gói của mình còn {ngay} ngày', zmEnded: 'Tin Zalo viết sẵn: gói của mình đã hết hạn', zmTested: 'Tin Zalo viết sẵn: (theo bài kiểm tra trên app)', zmDay: 'Tin Zalo viết sẵn: thi ngày {ngay}', zmWeeks: 'Tin Zalo viết sẵn: còn khoảng {tuan} tuần nữa là thi', zmFocus: 'Tin Zalo viết sẵn: mình muốn {cach}', zmPace: 'Tin Zalo viết sẵn: mình muốn học với tốc độ {nhip}', zmToeic: 'Tin Zalo viết sẵn: đơn vị sau mức điểm TOEIC', zmFee: 'Tin Zalo viết sẵn: học phí app báo là {gia}', zmPct: 'Tin Zalo viết sẵn: khả năng đạt ước tính {pt}%', zmPlan: 'Tin Zalo viết sẵn: gói {thang} tháng', zmPrice: 'Tin Zalo viết sẵn: giá {gia}', zmCls: 'Tin Zalo viết sẵn: mình đang xem lớp cấp tốc {lop}', zmClsAsk: 'Tin Zalo viết sẵn: mình muốn đăng ký lớp cấp tốc {lop}', zmAdd: 'Tin Zalo viết sẵn: thêm {them}', zmTotal: 'Tin Zalo viết sẵn: tổng khoảng {gia}', zoSaid: 'Tin Zalo viết sẵn: mình đã chuyển khoản {tien} cho đơn {ma} lúc {gio}', zoSaid0: 'Tin Zalo viết sẵn: mình đã chuyển khoản cho đơn {ma} lúc {gio}', zoWhat: 'Tin Zalo viết sẵn: đơn này mình mua {goi}', zoTot: 'Tin Zalo viết sẵn: số tiền {tien}', zoGot: 'Tin Zalo viết sẵn: app báo trung tâm mới nhận {tien}', zoOff: 'Tin Zalo viết sẵn: app báo đơn đã hủy', zoAcc: 'Tin Zalo viết sẵn: tài khoản của mình tên {ten}, số điện thoại {sdt}', zoAccN: 'Tin Zalo viết sẵn: tài khoản của mình tên {ten}', zoAcc0: 'Tin Zalo viết sẵn: mình tên {ten}, số điện thoại {sdt}', zoMeN: 'Tin Zalo viết sẵn: mình tên {ten}', zoMeP: 'Tin Zalo viết sẵn: số điện thoại của mình là {sdt}', zoBuy: 'Tin Zalo viết sẵn: mình muốn đặt mua {goi}', zoSum: 'Tin Zalo viết sẵn: tổng tiền trên app là {tien}', zoBuyEnd: 'Tin Zalo viết sẵn: Trung tâm hướng dẫn mình thanh toán nhé.', forgotAsk: 'Tin Zalo viết sẵn: mình quên mật khẩu đăng nhập app', forgotNo: 'Tin Zalo viết sẵn: mình gửi số điện thoại tài khoản ngay sau tin này', forgotEnd: 'Tin Zalo viết sẵn: Trung tâm đặt lại giúp mình nhé.', mqLateAsk: 'Tin Zalo viết sẵn: mình gửi câu hỏi cho Mentor mà chưa thấy trả lời', hbZaloEnd: 'Tin Zalo viết sẵn: Trung tâm hướng dẫn giúp mình nhé.', rpZaloAt: 'Tin Zalo viết sẵn: lỗi ở {cho}', rpZaloEnd: 'Tin Zalo viết sẵn: Trung tâm xem giúp mình nhé.', erZaloTest: 'Tin Zalo viết sẵn: mình thi bài {bai}', erZaloAt: 'Tin Zalo viết sẵn: thi ở {noi}', erZaloDay: 'Tin Zalo viết sẵn: mình chọn ngày {ngay}', erZaloNext: 'Tin Zalo viết sẵn: mình muốn thi đợt gần nhất', erZaloCa: 'Tin Zalo viết sẵn: ca {ca}', zsCat: 'Tin Zalo viết sẵn: học phí {kythi}', zsHpd: 'Tin Zalo viết sẵn: mỗi ngày học được khoảng {v}', zsCls: 'Tin Zalo viết sẵn: mình muốn hỏi lịch lớp cấp tốc {lop}', zsLegs: 'Tin Zalo viết sẵn: app gợi ý mình học chặng {chang}', zsWeeks: 'Tin Zalo viết sẵn: khoảng {tuan} tuần', zsMo: 'Tin Zalo viết sẵn: mình đang xem gói {thang} tháng, giá {gia}',
      lsSkip: 'Bài học: nhãn câu bỏ trống sau khi chấm', nopT: 'Thi thử: hộp hỏi trước khi nộp phần Viết, Nói ({ten} tên phần)', nopX: 'Thi thử: dòng nhắc trong hộp đó', nopViet: 'Hộp đó: bài viết chưa đủ từ ({ten} tên bài, {n}, {min} số từ)', nopNoi: 'Hộp đó: còn {n} câu chưa nói', nopNo: 'Hộp đó: nút ở lại làm tiếp', lsCanDien: 'Bài học: còn {n} ô chưa điền (cạnh nút Kiểm tra)', ownShort: 'Thẻ mục tiêu: nhắc khi hạn còn lại không đủ học hết lộ trình, {con} = số ngày còn, {can} = số ngày cần', ownAlt: 'Khóa học: nhãn chặng học nhanh, không tính vào tổng số bài', passTamT: 'Đăng nhập bằng mật khẩu tạm: tiêu đề hộp đặt mật khẩu mới', passTam: 'Hộp đó: nhãn ô mật khẩu tạm', ordLockT: 'Mở bài còn khóa khi đơn đang chờ xác nhận: tiêu đề', ordLockP: 'Mở bài còn khóa khi đơn đang chờ xác nhận: dòng giải thích', picLoi: 'Bài học: báo khi tranh của câu hỏi không tải được', picTai: 'Bài học: nút tải lại tranh', mkFmtRut: 'Thi thử APTIS: tiêu đề bảng cấu trúc đề', lsNghe: 'Bài học: dòng dặn cạnh nút nghe', lsLamNot: 'Bài học: nút làm nốt câu bỏ trống', lsCanXep: 'Bài học: còn mảnh chưa xếp', lsReadDe: 'Bài học: câu báo sau khi đọc đề', lsSpeakDone: 'Bài học: câu báo sau khi nói xong', lsSampleT: 'Bài học: tên khung bài mẫu dưới ô viết', lsSqT: 'Bài học: nhãn trước dãy số hoạt động (máy tính)', lsTip: 'Trang học: tên khối mẹo nằm trên câu hỏi', hbPlan: 'Hộp Thêm: mục Lộ trình', hbPlanS: 'Hộp Thêm: dòng dưới mục Lộ trình', accT: 'Trang chủ, Hồ sơ: tên khối gói đã mua', accAll: 'Trang chủ: link xem đủ các gói', noGoal: 'Hồ sơ: khi chưa đặt mục tiêu', goalNone: 'Hồ sơ, Lộ trình: ô mục tiêu khi chưa chọn', histRaw: 'Tiến độ, lịch sử: số câu đúng ({dung}, {tong})', wbBtnP: 'Luyện tập: nút mở sổ câu sai', wbBtnM: 'Thi thử: nút mở sổ câu sai', tkPull: 'Báo khi lấy được bài học ở máy khác', forgotBtn: 'Đăng nhập: nút quên mật khẩu', forgotTopic: 'Quên mật khẩu: chủ đề trong tin Zalo', forgotLine: 'Quên mật khẩu: dòng số điện thoại trong tin Zalo ({sdt})', signupLead: 'Tạo tài khoản: dòng dưới tiêu đề', plOverOne: 'Lộ trình không kịp, chỉ còn cách dời ngày thi', plApp: 'Lộ trình: ghi chú giờ học tính những gì', oddsLate: 'Nhà tiên tri khi lộ trình chưa kịp ({n} số bài)', oddsLateGo: 'Nhà tiên tri khi lộ trình chưa kịp: link', paceHalf: 'Tiến độ, nhịp học: mới đo được thời lượng bài học ({phut}, {n})', stageSoon: 'Nhãn chặng chưa có bài', heroPlan: 'Trang chủ, chưa mua, đã tư vấn ({chang}, {kythi}, {dau})', heroTry: 'Trang chủ, chưa mua, đang học thử ({kythi}, {chang})', heroPend: 'Trang chủ, đơn chờ xác nhận ({chang})', heroPendDone: 'Trang chủ, đơn chờ xác nhận, đã học thử xong', durWk: 'Trang chặng, thời lượng ({buoi}, {tuan})', durWkSub: 'Trang chặng, thời lượng: nhịp học ({gio}, {ngay})', durWkApp: 'Trang chặng, thời lượng: giờ học trên app ({phut}, {tong})', ordSaidAt: 'Đơn chờ xác nhận: lúc báo chuyển ({gio}, {ngay})', ordSaidS: 'Đơn chờ xác nhận: câu giải thích', ordLateT: 'Đơn chờ quá một ngày: tiêu đề', ordLateS: 'Đơn chờ quá một ngày: việc cần làm', ordHours: 'Đơn chờ xác nhận: giờ làm việc ({gio})', ordNo: 'Đơn chờ xác nhận: mã đơn ({ma})', ordSee: 'Đơn chờ xác nhận: nút xem đơn (cả ở trang chặng, thay nút mua)', hzGoalDone: 'Khóa học › Mục tiêu của tôi: đã học hết mọi chặng ({muc})', ownTill: 'Khóa học › Mục tiêu của tôi: hạn của từng chặng ({ngay})', ownLeft: 'Khóa học › Mục tiêu của tôi: sắp hết hạn ({n} ngày)', ownNextLeg: 'Khóa học › Mục tiêu của tôi: dưới cờ, mức kế tiếp ({muc})', oddsNeed: 'Nhà tiên tri khi chưa đủ bài ({n} số bài còn thiếu, {dich} mục tiêu)', cpLocked: 'Luyện gõ, Nghe chép: dòng gập các bài đang khóa ({n})', ohShow: 'Hồ sơ: dòng mở lịch sử mua ({n})', hzBuddy: 'Trang chủ: link đổi bé đồng hành cạnh lời bé', hzSoon: 'App học: chữ sau tên bài học chưa có bài trên con đường bài học', hzExam: 'App học: ngày thi dưới cờ đích ({ngay})', hzSkill: 'App học: Tiến độ, tiêu đề phần kỹ năng', cpEar: 'App học: thẻ bài Nghe chép', wsRedo: 'App học: Sổ câu sai, nút chính ({n} số câu, {b} số bài)', wsKey: 'App học: Sổ câu sai, mở đáp án', mkHow: 'App học: Thi thử, dòng mở cách làm', hzLesson: 'Khối mở đầu trang: tên bài ({n} số bài)', hzStart: 'Khối mở đầu trang: nút chính khi chưa làm', hzGoOn: 'Khối mở đầu trang: nút chính khi đang làm dở', hzNoScore: 'Tiến độ: kỹ năng chưa có điểm', hzTry1: 'Tiến độ: link làm bài đầu tiên của kỹ năng', erS1: 'Đăng ký thi: bước 1', erS2: 'Đăng ký thi: bước 2', erS3: 'Đăng ký thi: bước 3', hzExpired: 'Khối mở đầu trang: câu to khi khóa hết hạn', hzExpiredS: 'Khối mở đầu trang: dòng phụ khi khóa hết hạn', hzAllDone: 'Khối mở đầu trang: câu to khi học xong', hzAllSes: 'Khối mở đầu trang: nút xem danh sách bài học', hzNextT: 'Khối mở đầu trang: tiêu đề hàng các bài kế tiếp', hzSes: 'Khối mở đầu trang: chữ sau con số ở Tiến độ', hzNextIs: 'Khối mở đầu trang: dòng phụ ở Tiến độ ({n}, {ten})', hzStreak: 'Khối mở đầu trang: nút chuỗi ngày học ({n})', hzNoData: 'Khối mở đầu trang: Tiến độ, khi chưa có bài chấm điểm', hzNoDataS: 'Khối mở đầu trang: Tiến độ, dòng phụ khi chưa có điểm', hzFirst: 'Khối mở đầu trang: Tiến độ khi chưa mua khóa, chưa làm bài', hzPrac: 'Khối mở đầu trang: Tiến độ, nút sang Luyện tập', hzDaily: 'Khối mở đầu trang: Luyện tập, dòng nhỏ', hzDailyT: 'Khối mở đầu trang: Luyện tập, câu to', hzDailyT0: 'Khối mở đầu trang: Luyện tập, câu to khi chưa biết dạng yếu', hzDailyDone: 'Khối mở đầu trang: Luyện tập, câu to khi đã làm ({r}, {n})', hzDailyMore: 'Khối mở đầu trang: Luyện tập, nút khi đã làm', hzTestK: 'Khối mở đầu trang: đề được gợi ý, dòng nhỏ', hzTestGo: 'Khối mở đầu trang: đề đang làm dở, dòng nhỏ', gxOpenLeadM: 'Khách › Màn mở đầu: câu dẫn ngắn (điện thoại, một dòng)', gxTeamH: 'Khách › Màn mở đầu: tiêu đề khối giáo viên', gxTeamS: 'Khách › Màn mở đầu: dòng dưới tiêu đề khối giáo viên', gxGv1N: 'Khách › Khối giáo viên: người 1, họ tên', gxGv1I: 'Khách › Khối giáo viên: người 1, vai trò', gxGv1F: 'Khách › Khối giáo viên: người 1, thành tích nổi bật', gxGv2N: 'Khách › Khối giáo viên: người 2, họ tên', gxGv2I: 'Khách › Khối giáo viên: người 2, vai trò', gxGv2F: 'Khách › Khối giáo viên: người 2, thành tích nổi bật', gxGv3N: 'Khách › Khối giáo viên: người 3, họ tên', gxGv3I: 'Khách › Khối giáo viên: người 3, vai trò', gxGv3F: 'Khách › Khối giáo viên: người 3, thành tích nổi bật', gxGv4N: 'Khách › Khối giáo viên: người 4, họ tên', gxGv4I: 'Khách › Khối giáo viên: người 4, vai trò', gxGv4F: 'Khách › Khối giáo viên: người 4, thành tích nổi bật', gxExRange: 'Khách › Màn mở đầu: dòng dưới tên kỳ thi khi nhiều mức ({a}, {b})', gxRowEx: 'Khách › Màn mở đầu: nhãn hàng kỳ thi đã chọn', gxRowGoal: 'Khách › Màn mở đầu: nhãn hàng mức cần đạt đã chọn', gxRowNow: 'Khách › Màn mở đầu: nhãn hàng mức đang có đã chọn', gxOpenGoalQ: 'Khách › Màn mở đầu: câu hỏi đầu ra', gxOpenNowQ: 'Khách › Màn mở đầu: câu hỏi mức đang có', gxOpenLead: 'Khách › Màn mở đầu: dòng dưới tiêu đề lớn', gxCap: 'Khách › Màn mở đầu: dòng dưới khung clip (chưa chọn kỳ thi)', gxShowH: 'Khách › Màn mở đầu: tiêu đề mục Mở app ra là thấy gì', gxShow1T: 'Khách › Màn mở đầu: ô clip 1 (có TOEIC), tên', gxShow1S: 'Khách › Màn mở đầu: ô clip 1 (có TOEIC), mô tả', gxShow1bT: 'Khách › Màn mở đầu: ô clip lộ trình (không TOEIC), tên', gxShow1bS: 'Khách › Màn mở đầu: ô clip 1 (không TOEIC), mô tả', gxShow2T: 'Khách › Màn mở đầu: ô clip chấm điểm thi thử, tên', gxShow2S: 'Khách › Màn mở đầu: ô clip thi thử, mô tả', gxShow3T: 'Khách › Màn mở đầu: ô clip Sổ câu sai, tên', gxShow3S: 'Khách › Màn mở đầu: ô clip Sổ câu sai, mô tả', tryOpenS: 'Khách › Màn mở đầu: dải Xem app của một bạn đang học, dòng phụ', gxGet1T: 'Khách › Học phí: dòng Học phí gồm 1, tên ({kythi})', gxGet1S: 'Khách › Học phí: dòng Học phí gồm 1, mô tả ({so} = số chặng, {tu}, {den} = mức đầu, mức cuối)', gxSelfX: 'Khách › Học phí: nút thu gọn thanh trượt', gxMoSum: 'Khách › Học phí: nhãn trên tổng tiền khi tự chọn ({thang})', gxGetH: 'Khách › Học phí: tên khối Học phí gồm', gxGetOpen: 'Khách › Học phí: kỳ thi đang mở dần bài ({n} = số bài học đang có)', gxSelf: 'Khách › Học phí: nút mở thanh trượt khi chưa tư vấn', gxFeeTry: 'Khách › Học phí: lối sang Học thử', gxGet2T: 'Khách › Học phí: dòng Học phí gồm 2, tên', gxGet2S: 'Khách › Học phí: dòng Học phí gồm 2, mô tả', gxGet3T: 'Khách › Học phí: dòng Học phí gồm 3, tên', gxGet3S: 'Khách › Học phí: dòng Học phí gồm 3, mô tả', gxGet4T: 'Khách › Học phí: dòng Học phí gồm 4, tên', gxGet4S: 'Khách › Học phí: dòng Học phí gồm 4, mô tả', gxTvCap: 'Khách › Tư vấn lộ trình: dòng dưới khung clip lộ trình', gxSay_be1: 'Khách › Lời bé theo cảnh clip: chọn đáp án, câu 1', gxSay_be2: 'Khách › Lời bé theo cảnh clip: chọn đáp án, câu 2', gxSay_vh1: 'Khách › Lời bé theo cảnh clip: video dừng lại hỏi, câu 1', gxSay_vh2: 'Khách › Lời bé theo cảnh clip: video dừng lại hỏi, câu 2', gxSay_vh3: 'Khách › Lời bé theo cảnh clip: video dừng lại hỏi, câu 3', gxSay_lt1: 'Khách › Lời bé theo cảnh clip: lộ trình, câu 1', gxSay_lt2: 'Khách › Lời bé theo cảnh clip: lộ trình, câu 2', gxSay_tt1: 'Khách › Lời bé theo cảnh clip: chấm điểm thi thử, câu 1', gxSay_tt2: 'Khách › Lời bé theo cảnh clip: chấm điểm thi thử, câu 2', gxSay_sc1: 'Khách › Lời bé theo cảnh clip: sổ câu sai, câu 1', gxSay_sc2: 'Khách › Lời bé theo cảnh clip: sổ câu sai, câu 2', gxCapLt: 'Khách › Màn mở đầu: dòng dưới khung cảnh khi đã ra lộ trình', gxHello: 'Khách › Tư vấn lộ trình: lời chào trên câu đầu', gxMixT: 'Khách › Trải nghiệm: ô Đề Tổng hợp, tên', gxMixV: 'Khách › Trải nghiệm: ô Đề Tổng hợp, mô tả', gxPracV: 'Khách › Trải nghiệm: ô Luyện tập, mô tả ({n} số đề, {kythi})', gxMockV: 'Khách › Trải nghiệm: ô Thi thử, mô tả ({n} số đề, {kythi})', gxInclP: 'Khách › Học phí: học thử gồm gì (kỳ thi chưa có đề thi thử)', gtT1bP: 'Khách › Ba mức: số đề thử (kỳ thi chưa có đề thi thử)', gxImg_tong_hop: 'Khách › Ảnh app: Đề Tổng hợp', gxPickEdit: 'Khách › Tư vấn lộ trình: gợi ý khi rê chuột lên lựa chọn đã chọn', gxProgGo: 'Khách › Tư vấn lộ trình: thanh tiến độ, Về câu {i}', gxExit: 'Khách › Tư vấn lộ trình: nút Về trang chủ', gxOpenTop: 'Khách › Màn mở đầu: nhãn trên tiêu đề ({ds} = các kỳ thi)', gxOpenEb0: 'Khách › Màn mở đầu: nhãn câu hỏi khi kỳ thi chưa có bài học', gxOpenNoBe_cam: 'Khách › Màn mở đầu: Bé Cam khi trả lời chưa đúng', gxOpenNoBe_dao: 'Khách › Màn mở đầu: Bé Đào khi trả lời chưa đúng', gxOpenNoBe_dau: 'Khách › Màn mở đầu: Bé Dâu khi trả lời chưa đúng', gxOpenRes: 'Khách › Màn mở đầu: nút xem lại lộ trình (đã trả lời đủ)', gxOpenCont: 'Khách › Màn mở đầu: nút xem tiếp (đã trả lời dở)', gxOpenH: 'Khách › Màn mở đầu: tiêu đề lớn', gxOpenEb: 'Khách › Màn mở đầu: nhãn trên câu hỏi', gxOpenOk: 'Khách › Màn mở đầu: trả lời đúng', gxOpenNo: 'Khách › Màn mở đầu: trả lời chưa đúng', gxOpenGo: 'Khách › Màn mở đầu: nút chính sau khi trả lời', gxOpenFind: 'Khách › Màn mở đầu: nút phụ sau khi trả lời', gxOpenAgain: 'Khách › Màn mở đầu: làm lại câu', gxOpenFast: 'Khách › Màn mở đầu: lối đi thẳng, câu dẫn', gxOpenFastFind: 'Khách › Màn mở đầu: lối đi thẳng, Tìm lộ trình', gxBe_exam: 'Khách › Tư vấn lộ trình: lời bé ở câu 1', gxBe_goal: 'Khách › Tư vấn lộ trình: lời bé ở câu 2', gxBe_when: 'Khách › Tư vấn lộ trình: lời bé ở câu 3', gxBe_now: 'Khách › Tư vấn lộ trình: lời bé ở câu 4', gxBe_hpd: 'Khách › Tư vấn lộ trình: lời bé ở câu cuối', gxOpenQ_VSTEP: 'Khách › Màn mở đầu: câu hỏi VSTEP', gxOpenO_VSTEP: 'Khách › Màn mở đầu: 4 đáp án VSTEP (cách nhau bằng |)', gxOpenA_VSTEP: 'Khách › Màn mở đầu: đáp án đúng VSTEP (0 là đáp án đầu)', gxOpenWhy_VSTEP: 'Khách › Màn mở đầu: giải thích VSTEP', gxOpenQ_APTIS: 'Khách › Màn mở đầu: câu hỏi APTIS', gxOpenO_APTIS: 'Khách › Màn mở đầu: 4 đáp án APTIS (cách nhau bằng |)', gxOpenA_APTIS: 'Khách › Màn mở đầu: đáp án đúng APTIS (0 là đáp án đầu)', gxOpenWhy_APTIS: 'Khách › Màn mở đầu: giải thích APTIS', gxOpenQ_TOEIC: 'Khách › Màn mở đầu: câu hỏi TOEIC', gxOpenO_TOEIC: 'Khách › Màn mở đầu: 4 đáp án TOEIC (cách nhau bằng |)', gxOpenA_TOEIC: 'Khách › Màn mở đầu: đáp án đúng TOEIC (0 là đáp án đầu)', gxOpenWhy_TOEIC: 'Khách › Màn mở đầu: giải thích TOEIC', gxHello: 'Khách › Tư vấn lộ trình: lời chào trên câu đầu', gxMixT: 'Khách › Trải nghiệm: ô Đề Tổng hợp, tên', gxMixV: 'Khách › Trải nghiệm: ô Đề Tổng hợp, mô tả', gxPracV: 'Khách › Trải nghiệm: ô Luyện tập, mô tả ({n} số đề, {kythi})', gxMockV: 'Khách › Trải nghiệm: ô Thi thử, mô tả ({n} số đề, {kythi})', gxInclP: 'Khách › Học phí: học thử gồm gì (kỳ thi chưa có đề thi thử)', gtT1bP: 'Khách › Ba mức: số đề thử (kỳ thi chưa có đề thi thử)', gxImg_tong_hop: 'Khách › Ảnh app: Đề Tổng hợp', gxPickEdit: 'Khách › Tư vấn lộ trình: gợi ý khi rê chuột lên lựa chọn đã chọn', gxProgGo: 'Khách › Tư vấn lộ trình: thanh tiến độ, Về câu {i}', gxGoalQ: 'Khách › Tư vấn lộ trình: câu 2 (mức cần đạt)', gxSug: 'Khách › Tư vấn lộ trình: Gợi ý: {v}', gxSkLeg: 'Khách › Tư vấn lộ trình: Chặng ? → ?', gxS4: 'Khách › Trải nghiệm: Sổ câu sai', gxS4v: 'Khách › Trải nghiệm: Câu làm sai tự gom lại để bạn ôn', gxModsS: 'Khách › Trải nghiệm: Bạn làm thử ngay trong thẻ, chưa cần tài khoản.', gxModsMore: 'Khách › Trải nghiệm: Xem thêm {n} module', gxIncl: 'Khách › Học phí: Trước khi mua, bạn học thử miễn phí Bài 1 mỗi chặ…', gxH1s: 'Khách › Tư vấn lộ trình: Vừa đi làm, vừa học', gxH15s: 'Khách › Tư vấn lộ trình: Nhiều bạn chọn mức này', gxH2s: 'Khách › Tư vấn lộ trình: Muốn xong sớm hơn', gxH3s: 'Khách › Tư vấn lộ trình: Cần gấp, có nhiều thời gian', gxHpdV: 'Khách › Tư vấn lộ trình: {gio} mỗi ngày', gxPicksL: 'Khách › Tư vấn lộ trình: Bạn đã chọn, bấm để sửa', gxBackEx: 'Khách › Tư vấn lộ trình: Chọn lại kỳ thi', gxExV: 'Khách › Tư vấn lộ trình: Bậc 3, bậc 4 cho tốt nghiệp, công chức, thạc sĩ', gxExA: 'Khách › Tư vấn lộ trình: Của British Council, cần B1 hoặc B2', gxExT: 'Khách › Tư vấn lộ trình: Cho đi làm, từ 450 tới 750 điểm', gxExU: 'Khách › Tư vấn lộ trình: Bạn kể mục đích, app gợi ý kỳ thi', gxTestT: 'Khách › Tư vấn lộ trình: Làm bài {n} câu, khoảng {phut} phút', gxTestDone: 'Khách › Tư vấn lộ trình: Lần trước bạn đúng {s} câu. Đề mới khác đề cũ.', gxTestS: 'Khách › Tư vấn lộ trình: Nên làm nếu bạn chưa chắc. App ước lượng trình độ …', gxOr: 'Khách › Tư vấn lộ trình: Hoặc bạn tự chọn', gfHpdQ2: 'Khách › Tư vấn lộ trình: Mỗi ngày bạn học được bao lâu?', gxPvT: 'Khách › Tư vấn lộ trình: Lộ trình của bạn sẽ hiện ở đây', gxPvS: 'Khách › Tư vấn lộ trình: Bạn trả lời tới đâu, các chặng, số tuần và học phí…', gxShotAlt: 'Khách › Tư vấn lộ trình: Một bài học trên app', gxPvBub: 'Khách › Tư vấn lộ trình: Mình đi cùng bạn trong mỗi bài học nha!', gxPvLv: 'Khách › Tư vấn lộ trình: Chặng bắt đầu tùy vào trình độ của bạn.', gxPvWk: 'Khách › Tư vấn lộ trình: Tổng cộng khoảng {tuan} tuần nếu bạn học {gio} mỗi ngày.', gxPvHpd: 'Khách › Tư vấn lộ trình: Số tuần sẽ hiện khi bạn chọn giờ học mỗi ngày.', gxMoEnd: 'Khách › Học phí: Bạn học được mọi chặng {kythi} tới hết ngày {ngay}…', gxMoT: 'Khách › Học phí: Chọn số tháng học', gxMoLess: 'Khách › Học phí: Bớt một tháng', gxMoMore: 'Khách › Học phí: Thêm một tháng', gxBuy: 'Khách › Học phí: Mua {thang} tháng', gxPickGoal: 'Khách › Tư vấn lộ trình: Chọn mục tiêu khác', gxTrial: 'Khách › Tư vấn lộ trình: Học thử Bài 1 chặng {ten}', gxTrialS: 'Khách › Tư vấn lộ trình: Miễn phí, chưa cần tài khoản.', gxFeeT: 'Khách › Học phí: Học phí', gxFeeNote: 'Khách › Học phí: Chưa gồm lệ phí thi. Thanh toán bằng chuyển khoản,…', gxZalo: 'Khách › Tư vấn lộ trình: Hỏi thêm tư vấn viên qua Zalo', gxAfterTry: 'Khách › Tư vấn lộ trình: Thử thêm đề luyện, thi thử, module', gxAfterTryS: 'Khách › Tư vấn lộ trình: Vẫn chưa cần tài khoản', gxRealT: 'Khách › Tư vấn lộ trình › Ảnh giờ học thật: Một giờ học trên app diễn ra thế nào?', gxRealS: 'Khách › Tư vấn lộ trình › Ảnh giờ học thật: Ảnh chụp từ app thật. Bạn học thử Bài 1 miễn phí,…', gxSeeRes: 'Khách › Tư vấn lộ trình: Xem lộ trình', gxProg: 'Khách › Tư vấn lộ trình: Câu {i} trên {n}', gxQ1Eb: 'Khách › Tư vấn lộ trình: dòng nhỏ trên câu đầu', gxQEb: 'Khách › Tư vấn lộ trình: Câu {i}/{n}', gxSkip: 'Khách › Tư vấn lộ trình: Muốn xem trước?', gxSkipTry: 'Khách › Tư vấn lộ trình: Vào Trải nghiệm', gxSkipFee: 'Khách › Tư vấn lộ trình: Xem học phí', gxHomeWk: 'Trang chủ (vừa đăng nhập) › Thẻ lộ trình: khoảng {tuan} tuần', gxHomeBuy: 'Trang chủ (vừa đăng nhập) › Thẻ lộ trình: Xem học phí lộ trình', gxTryTitle: 'Khách › Trải nghiệm: Trải nghiệm', gxTryFind: 'Khách › Trải nghiệm: Tìm chặng hợp với bạn', gxTryEb: 'Khách › Trải nghiệm: Học thử miễn phí, chưa cần tài khoản', gxTryH: 'Khách › Trải nghiệm: Thử một câu trong bài học thật', gxTryS: 'Khách › Trải nghiệm: Đây là kiểu câu bạn gặp trong Bài 1. Bé đồng hành…', gtHubFindT: 'Khách › Trải nghiệm: Muốn biết mình cần học gì?', gtHubFindS: 'Khách › Trải nghiệm: Bạn trả lời 5 câu, có thể làm bài 10 câu. App gợi …', gxFitFor: 'Khách › Học phí: Hợp với: {v}', gxTry1: 'Khách › Trải nghiệm: Học thử Bài 1', gxSoon1: 'Khách › Học phí: Đang soạn bài', gxFeeEb: 'Khách › Học phí: Học phí theo tháng', gxFeeH: 'Khách › Học phí: Một gói cho mọi chặng {kythi}', gxFeeS: 'Khách › Học phí: dòng dưới tiêu đề', gxFeeNoT: 'Khách › Học phí: Chưa biết cần mấy tháng?', gxFeeNoS: 'Khách › Học phí: câu sau Chưa biết cần mấy tháng?', gxImg_buoi_hoc: 'Khách › Ảnh app thật (đường dẫn ảnh): buoi hoc', gxImg_toeic_video: 'Khách › Ảnh app thật (đường dẫn ảnh): toeic video', gxImg_hoi_mentor: 'Khách › Ảnh app thật (đường dẫn ảnh): hoi mentor', gxImg_thi_thu_vstep: 'Khách › Ảnh app thật (đường dẫn ảnh): thi thu vstep', gxImg_thi_thu_aptis: 'Khách › Ảnh app thật (đường dẫn ảnh): thi thu aptis', gxImg_luyen_tap_vstep: 'Khách › Ảnh app thật (đường dẫn ảnh): luyen tap vstep', gxImg_luyen_tap_aptis: 'Khách › Ảnh app thật (đường dẫn ảnh): luyen tap aptis', gxImg_so_cau_sai: 'Khách › Ảnh app thật (đường dẫn ảnh): so cau sai', gxImg_toeic_khoa: 'Khách › Ảnh app thật (đường dẫn ảnh): toeic khoa', stageOpen: 'Nhãn chặng đang còn hạn trên thẻ khóa', tvSkimN: 'Video tương tác: tua tới cuối mà còn câu chưa làm, tiêu đề', tvSkimGoN: 'Video tương tác: nút khi còn câu chưa làm', tvBrTagA: 'Video tương tác: nhãn khi đang ở đoạn giải thích riêng, {a} là đáp án đã chọn', homeMine: 'Trang chủ: tiêu đề phần các chặng đã mua', grpNow: 'Luyện tập, Thi thử: nhãn nhóm đề của chặng đang học khi thấp hơn mục tiêu', grpGoal: 'Luyện tập, Thi thử: tên nhóm đề · {kythi} = kỳ thi, {dich} = đầu ra', grpAll: 'Luyện tập, Thi thử: tên nhóm đề chưa gắn đầu ra', progFresh: 'Tiến độ: khi chưa có số liệu', progFreshLes: 'Tiến độ: khi chưa có số liệu, kỳ thi chưa có đề luyện (TOEIC)', progNoHist: 'Tiến độ: khi chưa làm đề nào', expNone: 'Thời hạn của bạn: khi chưa mua gì', stageName: 'Tên khóa con trên app · {kythi} = kỳ thi, {chang} = đầu vào - đầu ra (sửa ở Khóa học › Trang giới thiệu); để trống thì dùng tên khóa', stageFast: 'Chữ thêm vào tên chặng của bài đi nhanh', mixSkipped: 'Đề Tổng hợp: dòng nhắc ở màn kết quả khi có phần Viết, Nói để trống, {n} = số phần', mixLast: 'Đề Tổng hợp: nhắc kết quả đã ghi khi đang làm lại, {diem} = điểm thang 10', spkSkip: 'Đề Tổng hợp: tiêu đề khi xong phần Nói mà chưa bấm nói', lsSome: 'Bài học: lời khi đạt mốc nhưng còn câu sai, {n} = số hoạt động', audioFail: 'Ô nghe: báo khi không mở được file nghe', lsRich: 'Bài học: nhãn của bài đọc có bảng, nhiều câu hỏi', lsTheory: 'Bài học: nhãn của trang bài giảng dạng chữ', lsDe: 'Bài học: nhãn của trang chữ là đề bài, thư cần sửa', lsClock: 'Bài học: nút bấm giờ khi lời dặn có số phút ({n})', lsClockLeft: 'Bài học: đồng hồ đang chạy ({x}: giờ còn lại)', lsClockEnd: 'Bài học: đồng hồ đã hết giờ', lsClockStop: 'Bài học: nút dừng đồng hồ (đọc cho trình đọc màn hình)', lsClockSay: 'Bài học: lời báo khi hết giờ', lsHeartT: 'Bài học: bấm vào tim, tiêu đề ({x})', lsHeart: 'Bài học: bấm vào tim, luật mất tim ({p})', lsHeartFull: 'Bài học: tim tự đầy lại', rlDoan: 'Bài đọc trên điện thoại: mở đoạn đang hỏi ({doan})', lsTrongNop: 'Đề luyện: nút nộp khi còn câu trống', lsTrongXem: 'Đề luyện không bấm giờ: nút xem kết quả khi còn câu trống', lsBoDung: 'Bài học: đúng hết câu đã làm, còn câu trống ({n})', lsRedoN: 'Cuối phần: nút làm lại câu sai ({n})', lsRedoBo: 'Cuối phần: nút làm nốt câu trống ({n})', lsRedoCa: 'Cuối phần: nút khi có cả câu sai và câu trống ({n})', lsRank: 'Cuối phần: chữ trước tên xếp loại', lsDau: 'Kiểm tra đầu khóa: lời nhận xét', lsDauYeu: 'Kiểm tra đầu khóa: đúng dưới một nửa ({khoa} chặng dưới)', lsDauYeu0: 'Kiểm tra đầu khóa: dưới một nửa, không có chặng dưới', lsDau1: 'Kiểm tra đầu khóa: điểm lần đầu ({a}, {b})', lsDauXem: 'Kiểm tra đầu khóa: link xem chặng dưới ({khoa})', lsSetAsk: 'Bài học: đề bài khi bộ câu hỏi chưa có đề', lsReadAsk: 'Bài học: đề bài khi bài đọc chưa có đề', lsRead: 'Bài học: nút ở trang bài giảng không có câu hỏi', lsReadDone: 'Bài học: lời báo sau khi đọc xong bài giảng', lsHints: 'Bài học: tiêu đề khung gợi ý của bài nói', lsNoSample: 'Bài học: lời nhắc khi bài nói chưa có bài mẫu', lsWritePh: 'Bài học: chữ mờ trong ô viết bài', lsExit: 'Bài học › nút X trên thẻ câu hỏi: nhãn đọc, chú thích khi rê chuột (thoát về trang khóa học)', lsExitShort: 'Bài học › nút X trên thẻ câu hỏi: chữ ngắn cạnh dấu X (máy tính)', lsExit: 'Bài học › nút X trên thẻ câu hỏi: nhãn đọc, chú thích khi rê chuột (thoát về trang khóa học)', lsExitShort: 'Bài học › nút X trên thẻ câu hỏi: chữ ngắn cạnh dấu X (máy tính)', lsExit: 'Bài học › nút X trên thẻ câu hỏi: nhãn đọc, chú thích khi rê chuột (thoát về trang khóa học)', lsExitShort: 'Bài học › nút X trên thẻ câu hỏi: chữ ngắn cạnh dấu X (máy tính)', lsBtn: 'Tìm lộ trình (Trang chủ khách): Hỏi lịch lớp qua Zalo', lsExit: 'Bài học › nút X trên thẻ câu hỏi: nhãn đọc, chú thích khi rê chuột (thoát về trang khóa học)', lsExitShort: 'Bài học › nút X trên thẻ câu hỏi: chữ ngắn cạnh dấu X (máy tính)', lsBtn: 'Tìm lộ trình (Trang chủ khách): Hỏi lịch lớp qua Zalo', lsExit: 'Bài học › nút X trên thẻ câu hỏi: nhãn đọc, chú thích khi rê chuột (thoát về trang khóa học)', lsExitShort: 'Bài học › nút X trên thẻ câu hỏi: chữ ngắn cạnh dấu X (máy tính)', gfLegW: 'Tìm lộ trình: số tuần của một chặng', gfMockLeg: 'Tìm lộ trình: dòng luyện đề trước thi', gCcDurMo: 'Học phí khách: thời lượng chặng (bán theo tháng)', gCcWkNote: 'Học phí khách: ghi chú số tuần tính theo giờ học mỗi ngày', qxReuse: 'Dạng câu hỏi thêm: Ghép với danh sách, dòng báo mục dùng lại được', qxFirst: 'Dạng câu hỏi thêm: Sắp xếp đoạn văn, nhãn câu cho sẵn', qxNext: 'Dạng câu hỏi thêm: Sắp xếp đoạn văn, chỗ chờ câu tiếp theo', qxSample: 'Dạng câu hỏi thêm: Viết nhiều ô, nhãn bài mẫu', qxPicN: 'Dạng câu hỏi thêm: Tả tranh, tên từng tranh ({n})', qxWc: 'Dạng câu hỏi thêm: Viết nhiều ô, số từ ({n} đã viết, {a} tối thiểu, {b} tối đa)', qxWcMin: 'Dạng câu hỏi thêm: Viết nhiều ô, số từ khi không có mức tối đa', qxMwDone: 'Dạng câu hỏi thêm: Viết nhiều ô, lời sau khi nộp', qxRdDone: 'Dạng câu hỏi thêm: Đọc đoạn văn, lời sau khi xong', qxFix: 'Dạng câu hỏi thêm: lời chỉ chỗ xem đáp án khi làm sai', snOpen: 'Soạn bài nói: dòng mời bấm để mở', snOpenX: 'Soạn bài nói: chữ nhỏ dưới dòng mời', snTitle: 'Soạn bài nói: tiêu đề ô viết', snMine: 'Soạn bài nói: tiêu đề khi đang nói và khi đã xong', snPh: 'Soạn bài nói: chữ mờ trong ô viết', snHints: 'Soạn bài nói: nút chèn gợi ý', snShut: 'Soạn bài nói: nút thu gọn', snFree: 'Soạn bài nói: chữ dưới ô khi chưa viết', snCount: 'Soạn bài nói: số từ và thời gian nói ước lượng · {n} từ, {phut}, {gioihan}', snLong: 'Soạn bài nói: bài viết dài hơn thời gian nói · {n} từ, {phut}, {gioihan}', snMore: 'Soạn bài nói: còn thiếu bao nhiêu từ khi chỉ viết · {n} từ', snHide: 'Soạn bài nói: nút ẩn bài lúc đang nói', snShow: 'Soạn bài nói: nút hiện lại bài', snDone: 'Soạn bài nói: nút xong khi chỉ viết, có bài mẫu', snDone0: 'Soạn bài nói: nút xong khi chỉ viết, không có bài mẫu', snWrote: 'Soạn bài nói: lời khen khi chỉ viết', snWroteX: 'Soạn bài nói: lời nhắc nói khi chỉ viết', qxStart: 'Dạng câu hỏi thêm: nói, nút bắt đầu', qxAsk: 'Dạng câu hỏi thêm: nói, nút khi chờ micro', qxSkip: 'Dạng câu hỏi thêm: nói, nút bỏ qua chuẩn bị', qxStop: 'Dạng câu hỏi thêm: nói, nút dừng', qxAgain: 'Dạng câu hỏi thêm: nói, nút làm lại', qxIdle: 'Dạng câu hỏi thêm: nói, dòng giờ nói ({b})', qxIdleP: 'Dạng câu hỏi thêm: nói, dòng giờ chuẩn bị ({a}) và giờ nói ({b})', qxAskX: 'Dạng câu hỏi thêm: nói, dòng xin quyền micro', qxPrepX: 'Dạng câu hỏi thêm: nói, dòng khi đang chuẩn bị', qxGoX: 'Dạng câu hỏi thêm: nói, dòng khi đang ghi âm', qxEndX: 'Dạng câu hỏi thêm: nói, dòng khi nói xong', qxGoN: 'Dạng câu hỏi thêm: nói, dòng khi đang nói mà không ghi âm được', qxShort: 'Dạng câu hỏi thêm: nói, dòng khi dừng quá sớm', qxEndN: 'Dạng câu hỏi thêm: nói, dòng khi nói xong mà không có bản ghi', qxNoMic: 'Dạng câu hỏi thêm: nói, dòng khi máy không ghi âm được', gfTestT: 'Tìm lộ trình (Trang chủ khách): Kiểm tra trình độ', gfTestN: 'Tìm lộ trình (Trang chủ khách): Câu {i}/{n}', gfPrev: 'Tìm lộ trình (Trang chủ khách): Câu trước', gfQuit: 'Tìm lộ trình (Trang chủ khách): Thoát để tự chọn trình độ', gfTestNote: 'Tìm lộ trình (Trang chủ khách): Câu hỏi đi từ dễ đến khó. Câu nào không biết, bạn chọn…', gfPurposes: 'Tìm lộ trình: các mục đích khi khách chọn Chưa rõ, viết dạng "Mục đích = KỲTHI ĐẦURA", cách nhau bằng |', gfWhyQ: 'Tìm lộ trình (Trang chủ khách): Bạn cần chứng chỉ để làm gì?', gfWhyHint: 'Tìm lộ trình (Trang chủ khách): Mỗi trường, mỗi nơi tuyển dụng có yêu cầu riêng. Bạn nên…', gfStart: 'Tìm lộ trình (Trang chủ khách): Trình độ ước lượng: {muc}', gfRetest: 'Tìm lộ trình (Trang chủ khách): Làm đề khác', gfTestBtn: 'Tìm lộ trình (Trang chủ khách): Chưa chắc? Làm bài kiểm tra {phut} phút', gfWhenQ: 'Tìm lộ trình (Trang chủ khách): Bạn cần có chứng chỉ trong bao lâu nữa?', gfNowQ: 'Tìm lộ trình (Trang chủ khách): Hiện bạn đang ở trình độ nào?', gfWaitT: 'Tìm lộ trình (Trang chủ khách): Lộ trình của bạn sẽ hiện ở đây', gfWait: 'Tìm lộ trình (Trang chủ khách): Bạn trả lời {n} câu nữa là xem được lộ trình. Bạn…', gfHaveT: 'Tìm lộ trình (Trang chủ khách): Bạn đã đạt mức này', gfHave: 'Tìm lộ trình (Trang chủ khách): Trình độ hiện tại của bạn đã bằng mức bạn chọn. Bạn có…', gfVFree: 'Tìm lộ trình (Trang chủ khách): Chưa gấp, bạn cứ học vừa sức', gfVLate: 'Tìm lộ trình (Trang chủ khách): Chưa kịp trong {han}', gfVTight: 'Tìm lộ trình (Trang chủ khách): Kịp trong {han} nhưng khá sát', gfVOk: 'Tìm lộ trình (Trang chủ khách): Kịp trong {han} nếu bạn học đều', gfFeeCls: 'Tìm lộ trình (Trang chủ khách): Tư vấn viên sẽ báo bạn học phí và lịch lớp.', gfFee: 'Tìm lộ trình (Trang chủ khách): Gói gợi ý là {thang} tháng, giá {gia}', gfFix: 'Tìm lộ trình (Trang chủ khách): Để kịp ngày bạn cần, bạn có thể tăng giờ học mỗi ngày ở…', gfZalo: 'Tìm lộ trình (Trang chủ khách): Nhờ tư vấn viên xem giúp qua Zalo', gfResT: 'Tìm lộ trình (Trang chủ khách): Lộ trình {kythi} {dau} của bạn', gfWeeks: 'Tìm lộ trình (Trang chủ khách): tuần', gfWeeksS: 'Tìm lộ trình (Trang chủ khách): dự kiến, học {gio} giờ mỗi ngày', gfFeeS: 'Tìm lộ trình (Trang chủ khách): cho gói {thang} tháng, học được cả lộ trình. Tính ra mỗi…', gfSoon: 'Tìm lộ trình (Trang chủ khách): Lộ trình này có chặng đang soạn bài và sẽ mở dần theo…', gfTrial: 'Tìm lộ trình (Trang chủ khách): Học thử Bài 1 miễn phí', gfBuy: 'Tìm lộ trình (Trang chủ khách): Mua theo gợi ý', gfMore: 'Tìm lộ trình (Trang chủ khách): Chỉnh giờ học, tốc độ và cách học', gfReset: 'Tìm lộ trình (Trang chủ khách): Làm lại từ đầu', gfTitle: 'Tìm lộ trình (Trang chủ khách): Tìm lộ trình', gfHeadT: 'Tìm lộ trình (Trang chủ khách): Bạn nên học gì và bắt đầu từ đâu?', gfHeadS: 'Tìm lộ trình (Trang chủ khách): Bạn trả lời 4 câu, app sẽ gợi ý lộ trình, thời gian học…', gfShort: 'Tìm lộ trình (Trang chủ khách): Đã biết mình cần học chặng nào? Xem học phí tại đây', gfQsL: 'Tìm lộ trình (Trang chủ khách): Câu hỏi tìm lộ trình', gfTryT: 'Tìm lộ trình (Trang chủ khách): Học thử miễn phí', gfTryS: 'Tìm lộ trình (Trang chủ khách): Bạn thử được Bài 1, đề luyện, đề thi thử và module mà…', gfFeeT: 'Tìm lộ trình (Trang chủ khách): Các chặng và học phí', gfFeeS2: 'Tìm lộ trình (Trang chủ khách): Xem từng chặng và giá theo số tháng học.', gtSesT: 'Học thử miễn phí (khách): Bài học thử theo chặng', gtSesDone: 'Học thử miễn phí (khách): Đã học thử Bài 1', gtSes1: 'Học thử miễn phí (khách): Bài 1: {ten}', gtHubS: 'Học thử miễn phí (khách): Bạn cứ học thử trước rồi hãy chọn lộ trình, chưa cần tài…', gtHubFind: 'Học thử miễn phí (khách): Chưa biết nên học gì? Tìm lộ trình', gNavFind: 'Menu khách: Tìm lộ trình', gNavTry: 'Menu khách: Học thử', gNavFee: 'Menu khách: Học phí', gCatSub: 'Khóa học và học phí (khách): Chưa biết nên học gì?', gCatFind: 'Khóa học và học phí (khách): Tìm lộ trình hợp với bạn', gCatTitle: 'Khóa học và học phí (khách): Các chặng và học phí', gfScore: 'Tìm lộ trình (Trang chủ khách): đúng {s} câu', gfRetest1: 'Tìm lộ trình (Trang chủ khách): Làm lại', gfErrT: 'Tìm lộ trình (Trang chủ khách): Chưa tính được lộ trình', gfErr: 'Tìm lộ trình (Trang chủ khách): App chưa có chặng học cho kỳ thi hoặc mức này. Bạn chọn…', gfBelow: 'Tìm lộ trình (Trang chủ khách): Chặng đầu tiên dành cho người ở mức {muc}. Bạn vẫn học…', gfClsT: 'Tìm lộ trình: tên lớp ở tốc độ Cấp tốc', gfSave: 'Tìm lộ trình (Trang chủ khách): Tạo tài khoản để lưu lộ trình', gfClsBtn: 'Tìm lộ trình (Trang chủ khách): Hỏi lịch lớp qua Zalo', gfTried: 'Tìm lộ trình (Trang chủ khách): Bạn đã học thử Bài 1', gfTryMore: 'Tìm lộ trình (Trang chủ khách): Thử thêm đề luyện và module', gfSaveHint: 'Tìm lộ trình (Trang chủ khách): Bạn muốn lưu lộ trình và phần đã học thử?', gfSaveLink: 'Tìm lộ trình (Trang chủ khách): Tạo tài khoản miễn phí', gtTestT: 'Học thử miễn phí (khách): Đề luyện và thi thử', gtS2: 'Học thử miễn phí (khách): Luyện tập', gtS2v: 'Học thử miễn phí (khách): {n} đề mỗi kỳ thi', gtS3: 'Học thử miễn phí (khách): Thi thử', gtS3v: 'Học thử miễn phí (khách): {n} đề đủ 4 kỹ năng', gtS4: 'Học thử miễn phí (khách): Module', gtS4v: 'Học thử miễn phí (khách): Bài đầu của {n} module', gtFit: 'Học thử miễn phí (khách): Trong lộ trình của bạn', gfWhyZalo: 'Tìm lộ trình (Trang chủ khách): Hỏi tư vấn viên qua Zalo', gfLeg: 'Tìm lộ trình (Trang chủ khách): Chặng {ten}', gModsTry: 'Học phí khách: Thử ngay module luyện thêm', gModsSub2: 'Học phí khách: Bạn thử được ngay tại đây mà chưa cần tài khoản. Giá…', gMoPer: 'Học phí khách: khoảng {gia} mỗi tháng', stAskT: 'Đã có khóa, chưa rõ trình độ: câu hỏi chặng bắt đầu · {kythi}', stAskTest: 'Câu hỏi chặng bắt đầu: link làm bài kiểm tra', stAskDone: 'Câu hỏi chặng bắt đầu: báo đã chọn · {chang}', endWait: 'Trước khi mua, kỳ thi đang mở bài dần: hạn học, chưa có ngày mở đủ · {thang}, {kythi}', endOpen: 'Trước khi mua, kỳ thi đang mở bài dần: hạn học, đã có ngày mở đủ · {thang}, {ngay}, {kythi}', coAskBtn: 'Thanh toán: nút khi đang bán thật mà chưa có tài khoản nhận tiền', gMoEnd: 'Học phí khách: Bạn học được mọi chặng {kythi} đến hết ngày {ngay}', gMoBuy: 'Học phí khách: Mua {thang} tháng · {gia}', gMoPick: 'Học phí khách: Kéo để chọn số tháng', gMoNote2: 'Học phí khách: Bạn chưa biết nên học mấy tháng?', gMoFind: 'Học phí khách: Trả lời 4 câu để app gợi ý', gCcMoreMo: 'Học phí khách (bán theo tháng): link xem chi tiết chặng', gCcTitleMo: 'Học phí khách (bán theo tháng): tiêu đề các chặng', gfEnd: 'Tìm lộ trình (Trang chủ khách): Xem kết quả', gfTestHint: 'Tìm lộ trình (Trang chủ khách): Bài này chỉ kiểm tra ngữ pháp, từ vựng và đọc hiểu, chưa…', gfHpdQ: 'Tìm lộ trình (Trang chủ khách): Mỗi ngày bạn học được khoảng bao lâu?', gxWhenD: 'Khách › Tư vấn lộ trình: ngày thi đã chọn', gxDateL: 'Khách › Tư vấn lộ trình: tên ô ngày thi (trình đọc màn hình)', gxDateB: 'Khách › Tư vấn lộ trình: nút nhận ngày thi', gxDateBad: 'Khách › Tư vấn lộ trình: báo khi ngày thi trống hoặc đã qua', gxH05s: 'Khách › Tư vấn lộ trình: dòng phụ dưới 30 phút', gfLateZalo: 'Tìm lộ trình (Trang chủ khách): Nhờ tư vấn viên xem giúp', gtWhich: 'Học thử miễn phí (khách): Chưa biết bắt đầu từ chặng nào?', gtWhichA: 'Học thử miễn phí (khách): Trả lời 4 câu để app gợi ý', gMoMine: 'Học phí khách: Theo lộ trình của bạn', gtaBub: 'Học thử miễn phí (khách): Nhìn hình, gõ từ tiếng Anh với mình nhé!', zaloTopic: 'Nhắn Zalo tư vấn: chủ đề khi khách bấm từ Tìm lộ trình', tvNextQ: 'Video tương tác: nút nhảy tới câu chưa làm kế tiếp, lúc bật bấm nhanh', tvSkim: 'Video tương tác: tua tới cuối mà chưa làm câu nào, tiêu đề', tvSkimX: 'Video tương tác: tua tới cuối mà chưa làm câu nào, câu giải thích', tvSkimGo: 'Video tương tác: nút khi chưa làm câu nào', tvSkipN: 'Video tương tác: kết quả khi có câu bị tua qua, {n} là số câu', tvFast: 'Video tương tác: ô tích cho tua, chỉ hiện ở bài đã bật trong trang soạn', tvFastX: 'Video tương tác: câu giải thích cạnh ô Cho phép bấm nhanh', tvSeek: 'Video tương tác: tên thanh tua (trình đọc màn hình)', tvMarkTo: 'Video tương tác: gợi ý khi rê chuột vào chấm chưa trả lời, lúc bật bấm nhanh', tvLoad: 'Video tương tác: chữ khi đang mở bài giảng', tvTitle: 'Video tương tác: dòng nhỏ ở góc khung, {buoi} {phan} là số; dòng dưới là tên phần đặt trong trang soạn', prIntro: 'Trang Luyện tập: câu giới thiệu (VSTEP)', prIntroAptis: 'Trang Luyện tập: câu giới thiệu (APTIS)', mixNote: 'Đề Tổng hợp: câu nói rõ đây là đề luyện, khác thi thử', mixLead: 'Trang Luyện tập: dòng ghi chú khi đang lọc Tổng hợp', mixAbout: 'Đề Tổng hợp: thời lượng, {phut} = số phút', mixSkip: 'Đề Tổng hợp: nhãn phần Viết, Nói để trống', mixWeak: 'Đề Tổng hợp: gợi ý phần đúng thấp nhất ở màn kết quả, {phan} = tên phần', mixRedoPartAsk: 'Đề Tổng hợp: câu hỏi khi làm lại một phần', mixRedoPartText: 'Đề Tổng hợp: lời giải thích khi làm lại một phần', spkDone: 'Luyện tập Nói: lời nhắc khi xong phần Nói', mixParts: 'Đề Tổng hợp: số phần trên thẻ đề, {n} = số phần', mixGoing: 'Đề Tổng hợp: nhãn đang làm dở trên thẻ, {n}/{tong} = phần đã xong / tất cả', mixStart: 'Đề Tổng hợp: nút bắt đầu, {phan} = phần đầu tiên', mixGo: 'Đề Tổng hợp: nút làm tiếp trên thẻ', mixGoPart: 'Đề Tổng hợp: nút làm tiếp trong đề, {phan} = phần kế tiếp', mixPartNo: 'Đề Tổng hợp: tên phần, {n} = thứ tự, {tong} = tổng số phần', mixTodo: 'Đề Tổng hợp: nhãn phần chưa làm', mixDoing: 'Đề Tổng hợp: nhãn phần đang làm', mixOkOf: 'Đề Tổng hợp: nhãn phần đã chấm, {dung}/{tong} câu', mixSelf: 'Đề Tổng hợp: nhãn phần Viết, Nói đã xong', mixPartDone: 'Đề Tổng hợp: nút xong một phần', mixNext: 'Đề Tổng hợp: nút sang phần kế tiếp, {phan} = tên phần', mixEnd: 'Đề Tổng hợp: nút xem kết quả cả đề', mixBack: 'Đề Tổng hợp: nút quay về danh sách phần', mixRedoPart: 'Đề Tổng hợp: nút làm lại một phần', mixRedoAll: 'Đề Tổng hợp: nút làm lại cả đề', mixOther: 'Đề Tổng hợp: nút về danh sách đề', mixSample: 'Đề Tổng hợp: lời nhắc bài mẫu ở phần Viết', mixShort: 'Đề Tổng hợp: nhắc chưa đủ số từ, {n}/{min} từ', mixResult: 'Đề Tổng hợp: dòng dưới điểm cả đề, {tong} = số câu app chấm', mixAll: 'Đề Tổng hợp: tiêu đề khi làm xong cả đề', mixPlan: 'Đề Tổng hợp: ghi chú trong Lộ trình', mixRedoAsk: 'Đề Tổng hợp: câu hỏi khi làm lại cả đề', mixRedoText: 'Đề Tổng hợp: lời giải thích khi làm lại cả đề', tvBrTime: 'Video tương tác: giờ của đoạn giải thích riêng, {a} đang ở, {b} cả đoạn', tvTapF: 'Video tương tác: chữ trên khung khi máy chưa tự phát video của app', tvBr: 'Video tương tác: trả lời sai, sắp chuyển sang đoạn giải thích riêng, {a} là đáp án học viên chọn', tvBrX: 'Video tương tác: trả lời sai (điền từ, tự viết...), sắp chuyển sang đoạn giải thích riêng', tvBrOk: 'Video tương tác: trả lời đúng, sắp chuyển sang đoạn nói vì sao đúng', tvBrGo: 'Video tương tác: nút sang đoạn giải thích riêng', tvBrTag: 'Video tương tác: nhãn khi đang ở đoạn giải thích riêng', tvDesc: 'Video tương tác: câu mô tả dưới tên bài (dùng khi ô Hướng dẫn của bài để trống), {n} là số điểm tương tác, tự đếm', coCode: 'Trang thanh toán: nhãn ô mã', tvStart: 'Video tương tác: nút bắt đầu', tvResume: 'Video tương tác: nút khi đã xem dở', tvLen: 'Video tương tác: dòng dưới nút Bắt đầu xem, {n} = số câu hỏi, {phut} = số phút ước tính', tvPaused: 'Video tương tác: chữ khi video dừng để hỏi', tvTap: 'Video tương tác: nhắc khi trình duyệt chưa tự phát', tvSeg: 'Video tương tác: tên đoạn chưa đặt tên, {n} là số thứ tự', tvCue: 'Video tương tác: dòng báo sắp tới điểm chạm, {n} là số câu', tvCueStop: 'Video tương tác: dòng hiện lúc video vừa dừng, {n} là số câu', tvCueX: 'Video tương tác: báo trước câu hỏi trong đoạn giảng lại', tvQx: 'Video tương tác: tên câu hỏi trong đoạn giảng lại (không tính điểm)', tvHome: 'Video tương tác: nút quay về sau khi bấm chấm xem lại đoạn cũ', tvCnt: 'Video tương tác: số câu đã trả lời, {n} trên {t} câu', tvMark: 'Video tương tác: tên chấm trên thanh hành trình, {n} là số câu, {t} là phút', tvMarkGo: 'Video tương tác: lời nhắc ở chấm đã trả lời', tvQ: 'Video tương tác: số thứ tự câu hỏi', tvAskL: 'Video tương tác: tên vùng câu hỏi (trình đọc màn hình)', tvSend: 'Video tương tác: nút gửi câu trả lời', tvReplay: 'Video tương tác: nút xem lại đoạn trước khi trả lời', tvOk: 'Video tương tác: trả lời đúng', tvNo: 'Video tương tác: trả lời sai', tvAns: 'Video tương tác: dòng đáp án', tvYou: 'Video tương tác: dòng học viên đã chọn', tvNext: 'Video tương tác: nút đi tiếp', tvAgain: 'Video tương tác: nút khi phải xem lại đoạn', tvToEnd: 'Video tương tác: nút ở câu cuối', tvNextIs: 'Video tương tác: dòng báo đoạn tiếp theo, {ten} là tên đoạn', tvHint: 'Video tương tác: lời nhắc khi trả lời sai và được xem lại đoạn', tvAnsLock: 'Video tương tác: ô Đáp án khi chưa xem xong', tvSkip: 'Video tương tác: nút đi tiếp, không xem lại đoạn', tvRv: 'Video tương tác: xem lại để ôn xong, tiêu đề', tvRvX: 'Video tương tác: xem lại để ôn xong, giải thích', tvHold: 'Video tương tác: nút dừng đếm giây để đọc giải thích', tvFoot: 'Video tương tác: chữ ở chân bài', tvNoAsk: 'Video tương tác: xem xong bài không có câu hỏi', tvWatchAgain: 'Video tương tác: nút xem lại cả video', tvPlay: 'Video tương tác: nút phát', tvPause: 'Video tương tác: nút tạm dừng', tvBack: 'Video tương tác: nút lùi 10 giây', tvRate: 'Video tương tác: nút tốc độ', tvNoneT: 'Video tương tác: chưa có video, tiêu đề', tvNoneX: 'Video tương tác: chưa có video, giải thích', tvErrGone: 'Video tương tác: video bị gỡ, tiêu đề', tvErrGoneX: 'Video tương tác: video bị gỡ, giải thích', tvErrNet: 'Video tương tác: không tải được YouTube, tiêu đề', tvErrNetX: 'Video tương tác: không tải được YouTube, giải thích', tvOpenYt: 'Video tương tác: nút mở trên YouTube', tvNoVid: 'Video tương tác: nút làm câu hỏi không cần video', tvRetry: 'Video tương tác: nút thử lại', tvNoNote: 'Video tương tác: đoạn chưa có ghi chú khi không xem được video', tvCourse: 'Video tương tác: dòng giới thiệu cách học ở trang khóa TOEIC', loginTitle: 'Đăng nhập: tiêu đề hộp, nút trên thanh trên cùng của khách', loginTab: 'Đăng nhập: tên thẻ Đăng nhập', signupTab: 'Đăng nhập: tên thẻ Tạo tài khoản', signupTitle: 'Tạo tài khoản: tiêu đề hộp', loginBtn: 'Nút Đăng nhập', signupBtn: 'Nút Tạo tài khoản', loginLead: 'Đăng nhập: dòng giải thích chung', loginUser: 'Đăng nhập: nhãn ô tài khoản', loginPass: 'Đăng nhập: nhãn ô mật khẩu', loginWhy_buy: 'Đăng nhập: lời giải thích khi khách bấm thanh toán', loginWhy_afi: 'Tạo tài khoản: lời giải thích khi khách kích hoạt suất tài trợ', loginWhy_mentor: 'Đăng nhập: lời giải thích khi khách hỏi Mentor', loginWhy_more: 'Đăng nhập: lời giải thích khi khách mở đề ngoài phần làm thử', loginWhy_page: 'Đăng nhập: lời giải thích ở trang cần tài khoản (Tiến độ, Hồ sơ, Đăng ký thi, Lộ trình)', loginWhy_module: 'Đăng nhập: lời giải thích khi khách mở một module', signupName: 'Tạo tài khoản: nhãn ô họ tên', signupPhone: 'Tạo tài khoản: nhãn ô số điện thoại', signupPass: 'Tạo tài khoản: nhãn ô mật khẩu', signupNote: 'Tạo tài khoản: dòng nhỏ dưới nút', loginHint: 'Dòng gợi ý tài khoản demo dưới khung đăng nhập của app (chỉ tài khoản học viên; gợi ý admin để ở ô riêng của trang quản trị; để trống = ẩn)', logoutTitle: 'Đăng xuất: tiêu đề hộp hỏi', logoutText: 'Đăng xuất: lời trong hộp hỏi', logoutBtn: 'Nút Đăng xuất', acctTitle: 'Hồ sơ: chữ trước tên tài khoản ở thẻ đầu trang', profEditBtn: 'Hồ sơ: nút mở form thông tin', profEditDone: 'Hồ sơ: nút đóng form thông tin', profEditNote: 'Hồ sơ: dòng dưới tiêu đề Thông tin học tập', logoutDraft: 'Đăng xuất: lời nhắc thêm khi còn bài luyện tập làm dở', guestWallTitle: 'Trang cần tài khoản: tiêu đề', guestLockBtn: 'Đề khóa với khách: chữ trên nút', guestLockTag: 'Đề khóa với khách: nhãn', coLoginBtn: 'Thanh toán: nút của khách (chưa đăng nhập)', gEyebrow: 'Trang chủ khách: dòng nhỏ trên tiêu đề', gHeroTitle: 'Trang chủ khách: tiêu đề', gExamQ: 'Trang chủ khách: câu hỏi kỳ thi', gUnsure: 'Trang chủ khách: lựa chọn chưa rõ kỳ thi', gPick: 'Trang chủ khách: lời khi chưa chọn kỳ thi', gHeroText: 'Trang chủ khách: lời mời học thử, {khoa} = khóa học thử', gHeroDone: 'Trang chủ khách: khi đã học thử xong, {khoa}', hmMT: 'Trang chủ › dòng Mentor: tiêu đề', hmMOnT: 'Trang chủ › dòng Mentor: tiêu đề khi có phòng đang mở và còn nhận người mới', hmMOn: 'Trang chủ › dòng Mentor: dòng phụ khi đang trực', hmMOnGift: 'Trang chủ › dòng Mentor: dòng phụ khi đang trực, chỉ còn ngày được tặng (không có phần nhắn hỏi)', hmMText: 'Trang chủ › dòng Mentor: câu thêm khi chưa có phòng mở mà gói có phần nhắn hỏi (không hiện với ngày được tặng)', hmMWait: 'Trang chủ › dòng Mentor: có phòng mở nhưng hàng chờ đã đủ người', hmMExpT: 'Trang chủ › dòng Mentor: tiêu đề khi gói Mentor đã hết hạn hoặc dùng hết', hmMExp: 'Trang chủ › dòng Mentor: dòng phụ khi gói Mentor đã hết', hmMFree: 'Trang chủ › dòng Mentor: chưa có gói, còn câu hỏi thử ({n} = số câu)', hmMNone: 'Trang chủ › dòng Mentor: chưa có gói, đã hết câu hỏi thử', gAdvTitle: 'Trang chủ khách: tiêu đề lớn (khi bật trang chọn lộ trình)', gAdvGoalQ: 'Trang chủ khách: câu hỏi đầu ra', gAdvPick: 'Trang chủ khách: dòng khi chưa chọn đầu ra', gAdvFor: 'Trang chủ khách: dòng nhỏ trên gợi ý ({dau} = đầu ra, {mota} = mô tả đầu ra)', gAdvInfo: 'Trang chủ khách: số tuần, học phí của gợi ý', gAdvCls: 'Trang chủ khách: gợi ý là lớp có giáo viên', gAdvSoon: 'Trang chủ khách: thêm khi lộ trình có khóa đang soạn bài', gAdvNone: 'Trang chủ khách: đã chọn đầu ra nhưng trình độ đang tính đã đạt', gAdvNow: 'Trang chủ khách: trình độ hiện tại dùng để tính ({muc})', gAdvTest: 'Trang chủ khách: link bài kiểm tra đầu vào', gAdvTrial: 'Trang chủ khách: nút học thử khóa gợi ý', gAdvFull: 'Trang chủ khách: nút sang trang chọn lộ trình', gAdvCcTitle: 'Trang chủ khách: tiêu đề khối khóa khi đã chọn đầu ra', gAdvAll: 'Trang chủ khách: nút mở tất cả khóa của kỳ thi', gTrialBtn: 'Trang chủ khách: nút học thử', gCoursesBtn: 'Trang chủ khách: nút xem các khóa', gUnsureText: 'Trang chủ khách: lời khi chọn Chưa rõ', gUnsureBtn: 'Trang chủ khách: nút làm đề thi thử', gBundleTitle: 'Trang chủ khách: tiêu đề khối Trọn bộ ({kythi})', gPlTotal: 'Trang chủ khách, thẻ Trọn bộ: nhãn Tổng', gPlTotalV: 'Thẻ Trọn bộ: tổng số bài ({buoi})', gPlTerm: 'Thẻ Trọn bộ: nhãn Hạn dùng', gPlTermV: 'Thẻ Trọn bộ: hạn ({thang})', gPlCmp: 'Thẻ Trọn bộ: so với mua lẻ ({n}, {gia} tự tính từ giá Khóa lẻ rẻ nhất, {thang})', gPlanBtn: 'Trang chủ khách: nút trên thẻ gói', gPlansNote: 'Trang chủ khách: dòng dưới các gói', gTrialIncl: 'Trang chủ khách: học thử gồm gì, {thithu} {luyen} số đề làm thử', gAsk: 'Trang chủ khách: link hỏi tư vấn viên qua Zalo', gHaveAcc: 'Trang chủ khách: câu trước nút Đăng nhập', gBuddy: 'Trang chủ khách: lời bé', gNoAcc: 'Trang chủ khách: chữ trước nút Tạo tài khoản ở cuối trang', gCcTitle: 'Trang chủ khách: tiêu đề các khóa ({kythi})', gCcSub: 'Trang chủ khách: câu hỏi cạnh tiêu đề các khóa', gCcUnsure: 'Trang chủ khách: link làm đề thi thử cạnh tiêu đề các khóa', gFastTitle: 'Trang chủ khách: tiêu đề nhóm khóa cấp tốc', gFastSub: 'Trang chủ khách: dòng phụ nhóm khóa cấp tốc', gCcNoBundle: 'Trang chủ khách: câu nhóm cấp tốc không thuộc Trọn bộ', gSeeExam: 'Trang chủ khách (Chưa rõ): nút xem khóa ({kythi})', signupPrivacy: 'Tạo tài khoản: dòng báo dùng dữ liệu để làm gì (trước nút Tạo tài khoản)', privacyLink: 'Tạo tài khoản: chữ link chính sách bảo mật', privacyUrl: 'Tạo tài khoản: địa chỉ trang chính sách bảo mật', acctDel: 'Hồ sơ: tiêu đề Xóa tài khoản', acctDelNote: 'Hồ sơ: giải thích Xóa tài khoản', acctDelBtn: 'Hồ sơ: nút Xóa tài khoản', acctDelSure: 'Hồ sơ: nút xác nhận xóa tài khoản', gBuddyUnsure: 'Trang chủ khách (Chưa rõ): lời Bé ở đầu trang', gPlMentorCmp: 'Thẻ Trọn bộ + Mentor: so với Trọn bộ ({gia} tự tính, {thang})', gPlTermM: 'Thẻ Trọn bộ + Mentor: hạn ({thang} khóa, {mentor} Mentor)', gCcStep: 'Thẻ khóa của khách: bước trong lộ trình ({n})', gCcFast: 'Thẻ khóa của khách: khóa đi nhanh ({khoa} = khóa nó thay)', gCcTrial: 'Thẻ khóa của khách: link học thử Bài 1', gCcSoonTx: 'Thẻ khóa của khách: nhãn khóa chưa có bài', gCcWho: 'Thẻ khóa của khách: nhãn Hợp với', gCcMonth: 'Thẻ khóa của khách: chữ tháng sau giá', gCcDur: 'Thẻ khóa của khách: thời lượng ({buoi}, {tuan})', gCcMore: 'Thẻ khóa của khách: link xem trang chi tiết khóa', gCmpOut: 'Thẻ khóa của khách: nhãn Đầu ra', gCmpLen: 'Thẻ khóa của khách: nhãn Thời lượng', gModTrial: 'Trang chủ khách: dòng số bài dùng thử của module ({n} số bài, {don} vd "bài đầu", "topic đầu")', gSignupFree: 'Trang chủ khách: nút Tạo tài khoản ở cuối trang', guestTryNote: 'Luyện tập, Thi thử của khách: dòng nói số đề dùng thử ({luyen} {thithu})', guestLockLine: 'Khách: dòng ổ khóa trên thẻ chưa mở (cần tài khoản)', guestLockPaid: 'Khách: dòng ổ khóa trên bài, module cần mua', guestMore: 'Khách: dòng gộp mục bị khóa ({n} số mục, {dv} đề/bài học/module)', guestMorePaid: 'Khách: dòng gộp bài học cần mua khóa ({n} số bài, {dv} bài)', guestLessonSub: 'Khách: dòng dưới tên khóa ở cột trái trang học', guestFmt: 'Khách: tiêu đề bảng cấu trúc đề thu gọn ở trang Thi thử', admLoginHint: 'Trang quản trị: dòng gợi ý dưới khung đăng nhập (để trống = ẩn)', durHead: 'Trang khóa › Thời lượng: dòng chính, {buoi} số bài, {gio} tổng giờ, {tuan} số tuần', durSub: 'Trang khóa › Thời lượng: dòng phụ, {moiBuoi} thời lượng một bài, {soBuoi} số bài mỗi tuần', wkTitle: 'Tiến độ › Điểm mạnh, yếu theo dạng câu: tiêu đề', wkHint: 'Tiến độ › Điểm mạnh, yếu: dòng giải thích, {n} = số câu gần nhất được tính, {min} = số câu tối thiểu', wkEmpty: 'Tiến độ › Điểm mạnh, yếu: khi chưa làm câu nào', wkCount: 'Tiến độ › Điểm mạnh, yếu: số câu dưới mỗi dạng, {r} đúng / {n} câu', wkFew: 'Tiến độ › Điểm mạnh, yếu: dạng chưa đủ câu, {n} = số câu đã làm', wkNone: 'Tiến độ › Điểm mạnh, yếu: dạng chưa làm câu nào', wkTip: 'Gợi ý dạng nên luyện (Luyện tập, Tiến độ), {dang} = tên dạng', wkMore: 'Luyện tập: chữ mở bảng điểm mạnh, yếu ở trang Tiến độ (cạnh dòng gợi ý)', wkTry: 'Gợi ý (Luyện tập, Tiến độ): khi chưa dạng nào đủ câu, {dang} = dạng nên thử', hwTitle: 'Bài Mentor giao: tiêu đề khối (Luyện tập, trang chủ)', hwItem: 'Bài Mentor giao: một bài, {dang} = dạng câu, {n} = số câu', hwDue: 'Bài Mentor giao: hạn, {ngay} = ngày', hwMsg: 'Bài Mentor giao: lời dặn kèm bài, {loi} = lời Mentor viết', hwGo: 'Bài Mentor giao: nút làm bài', hwDone: 'Bài Mentor giao: đã làm, {r}/{n} câu đúng', hwRedo: 'Bài Mentor giao: nút làm lại', hwBadge: 'Bài Mentor giao: chú thích số đỏ trên menu Luyện tập, {n} = số bài chưa làm', heroTitle: 'Tiêu đề lời chào', heroMine: 'Trang chủ: dòng khóa đang học, {khoa} = tên khóa', heroDays: 'Trang chủ: đoạn nối số ngày đến ngày thi, {n} = số ngày', heroSoon: 'Trang chủ: khi khóa đã mua chưa có bài trên app, {khoa} = tên khóa', heroSoonBtn: 'Trang chủ: nút khi khóa chưa có bài (mở trang khóa)', heroSoonSide: 'Thanh bên: dòng phụ khi khóa chưa có bài', heroExp: 'Trang chủ: khi khóa đã hết hạn, {khoa} = tên khóa', heroExpBtn: 'Trang chủ: nút gia hạn khi khóa hết hạn', heroNone: 'Trang chủ: khi học viên chưa mua khóa nào, {khoa} = khóa chính cho học thử', heroNoneBtn: 'Trang chủ: nút học thử, {n} = số bài', heroNoneSide: 'Thanh bên: nhãn khi chưa mua khóa (học thử)', heroTrialDone: 'Trang chủ: chưa mua khóa và đã học thử xong', heroNoCourse: 'Trang chủ: chưa mua khóa, khóa chính chưa có bài học thử', heroPickBtn: 'Trang chủ: nút mở danh sách khóa', dailyGuest: 'Luyện tập của khách: dòng dưới Luyện nhanh 5 phút (khách không có chuỗi ngày học)', sideDoneS: 'Thanh bên: nhãn nhỏ khi chưa mua và đã học thử xong', sideDoneB: 'Thanh bên: lời mời chọn khóa khi đã học thử xong', sideTopic: 'Thanh bên: chữ trước tên bài (Chủ đề: …)', fHomeT: 'Trang chủ tài khoản chưa mua: tiêu đề khối phần đã mở', fHomeA: 'Trang chủ tài khoản chưa mua: dòng 1 (đề luyện)', fHomeB: 'Trang chủ tài khoản chưa mua: dòng 2 (thi thử)', fHomeTExp: 'Trang chủ khi hết hạn: tên khối những thứ vẫn làm được', fHomeE: 'Khối đó: ô học lại Bài 1', fHomeE0: 'Trang chủ hết hạn: ô Bài 1 khi chưa học bài nào', fHomeAExp: 'Khối đó: ô đề luyện tập', fHomeBExp: 'Khối đó: ô đề thi thử', gmRowAll: 'Trang chủ, hàng module gọn (chưa mua, hết hạn): link xem tất cả', gmRowTry: 'Hàng module gọn: phần thử được ({n}, {don} đơn vị)', homeMineExp: 'Trang chủ khi hết hạn: tên khối các chặng', homeMineExp0: 'Trang chủ hết hạn: tiêu đề khối chặng khi chưa học bài nào', ccGo: 'Thẻ chặng: nút khi còn hạn', ccSeeExp: 'Thẻ chặng: nút khi đã hết hạn', mineModsHan: 'Trang chủ › module, khóa còn không quá 30 ngày ({gia}, {ngay})', plLockT: 'Lộ trình đến ngày thi khi chưa có khóa còn hạn: tiêu đề', plLockS: 'Trang đó: chưa mua', plLockOrd: 'Trang đó: đơn đang chờ xác nhận', plLockExp: 'Trang đó: đã hết hạn', plSoon: 'Lộ trình đến ngày thi: khóa còn bài chưa mở', erNoT: 'Đăng ký thi khi chỉ học TOEIC: tiêu đề', erNoS: 'Trang đó: giải thích', erNoGo: 'Trang đó: nút vẫn muốn đăng ký', ohCodeT: 'Hồ sơ, chưa mua gì: dòng nhập mã kích hoạt', heroNoneBtnKy: 'Trang chủ chưa mua: nút học thử ({n}, {ky} kỳ thi)', hmMNot: 'Trang chủ › dòng Mentor: chưa có phòng nào mở', fHomeD: 'Trang chủ tài khoản chưa mua: dòng 4 (Hỏi Mentor) ({n} = số câu hỏi thử còn lại)', fHomeEmpty: 'Trang chủ: khung Khóa học của bạn khi chưa mua khóa nào', mineMods: 'Trang chủ (đã đăng nhập): tiêu đề khối module chưa mua', mineModsSub: 'Trang chủ (đã đăng nhập): dòng dưới tiêu đề khối module ({gia})', sideMine: 'Thanh bên: nhãn thẻ bài học tiếp', sideMineC: 'Thanh bên: nhãn khi khóa chưa có bài hoặc hết hạn', grpMine: 'Luyện tập, Thi thử: nhãn nhóm đề của khóa đang học', topVstep: 'Luyện tập: nhãn nhỏ trên Luyện nhanh khi đang xem kỳ thi khác VSTEP', heroNoteFixed: 'Dòng giới thiệu dưới tiêu đề khi khóa tính cố định thời lượng bài học (vd 2 giờ): {thoiluong} = thời lượng bài học của khóa, {tuhoc} = thời lượng phần học trên app', profProgT: 'Hồ sơ › thẻ vào trang Tiến độ (chỉ trên điện thoại): tiêu đề', profProgS: 'Hồ sơ › thẻ vào trang Tiến độ: dòng phụ', appPart: 'Lộ trình: ghi chú cạnh số phút một bài học, ở chặng có bài trên app ngắn hơn giờ của bài học', heroNote: 'Dòng giới thiệu dưới tiêu đề, {thoiluong} = thời lượng một bài của khóa đang học (vd 2 giờ), {phut} = số phút', lessonLoading: 'Màn chờ khi mở bài học của khóa chưa tải xong', lessonLoadFail: 'Báo khi chưa tải được bài học (mất mạng)', toastClose: 'Nút đóng (X) trên thông báo nổi: chữ chú thích khi rê chuột, trình đọc màn hình đọc', lessonLoadRetry: 'Nút thử lại khi chưa tải được bài học', modOwned: 'Trang Module: chữ thay giá khi đã sở hữu module', ownedNext: 'Thẻ khóa đã sở hữu: nhãn bài học tiếp (đang học dở)', ownedStart: 'Thẻ khóa đã sở hữu: nhãn bài đầu khi chưa học bài nào', ownedAllDone: 'Thẻ khóa đã sở hữu: khi đã học xong mọi bài học', ownedDone: 'Thẻ khóa đã sở hữu: dòng tiến độ, {n} = bài đã học xong, {tong} = tổng số bài', modPaused: 'Trang Module: module đã mua nhưng chưa có khóa còn hạn', practiceMore: 'Trang Luyện tập: nút mở hết đề của một nhóm, {n} = số đề', practiceLess: 'Trang Luyện tập: nút thu gọn nhóm đề', bestLabel: 'Nhãn gói nên chọn (trang mua, gia hạn)', tabOwned: 'Trang Khóa học: tên tab khóa đã mua (chỉ hiện khi đã có khóa)', tabsAria: 'Trang Khóa học: tên thanh tab cho trình đọc màn hình', mapSelf: 'Thẻ khóa: thời lượng khóa tự học, {buoi} = số bài', cdGoal: 'Trang một khóa chưa mua: dòng mời sang Chọn lộ trình', shopNoCourse: 'Hộp Mua thêm: chữ khi chưa có khóa nào', shopGoalBtn: 'Hộp Mua thêm: nút sang Chọn lộ trình', gMoTitle: 'Trang chủ khách (bán theo tháng): tiêu đề bảng giá tháng ({goi})', packT: 'Gói chung: tên gói ({goi})', packSub: 'Gói chung: gói gồm gì, ở danh sách đã mua', packNote: 'Gói chung: câu gói gồm nhiều kỳ thi', packNote1: 'Gói chung: câu gói chỉ một kỳ thi', packOther: 'Gói chung: kỳ thi mua riêng ({kythi})', packMore: 'Khóa học: kỳ thi có trong gói mà học viên chưa theo', packMoreBtn: 'Khóa học: nút xem lộ trình kỳ thi đó', gMoBase: 'Trang chủ khách: chữ dưới giá 1 tháng', gMoBtn: 'Trang chủ khách: nút tới trang chọn lộ trình', gMoNote: 'Trang chủ khách: ghi chú dưới bảng giá tháng', gtT3m: 'Trang chủ khách, cột Khi mua khóa (bán theo tháng): giá ({gia})', tabMine: 'Trang Khóa học (bán theo tháng): tên tab khóa của tôi', ownGoal: 'Thẻ mục tiêu: tiêu đề ({kythi} {daura})', ownOn: 'Thẻ mục tiêu: nhãn đang học', ownTerm: 'Thẻ mục tiêu: nhãn hạn', ownAll: 'Thẻ mục tiêu: nhãn số bài cả lộ trình', ownProg: 'Thẻ mục tiêu: nhãn tiến độ', ownStage: 'Thẻ mục tiêu: tên từng chặng ({chang})', ownGo: 'Thẻ mục tiêu: nút vào học', ownMore: 'Thẻ mục tiêu: nút gia hạn thêm tháng', ownUp: 'Thẻ mục tiêu: liên kết chọn mục tiêu cao hơn', coWait: 'Thanh toán chuyển khoản: lời dặn khi đang chờ trung tâm xác nhận', coPaidBtn: 'Thanh toán chuyển khoản: nút Tôi đã chuyển khoản', coSaid: 'Chuyển khoản: chữ sau khi bấm Tôi đã chuyển khoản', coHomeBtn: 'Chuyển khoản: nút về Trang chủ sau khi đã báo chuyển khoản', coPaidLess: 'Thanh toán chuyển khoản: báo khi số tiền xác nhận không khớp đơn ({ma})', moOne: 'Giá theo tháng: chữ sau giá 1 tháng (cho 1 tháng)', cdMonthBtn: 'Nút Chọn lộ trình (thẻ khóa, trang khóa, trang chủ khách)', cdMonthK: 'Trang khóa (bán theo tháng): dòng trên giá ({kythi})', gtT3mo: 'Trang chủ khách, tiêu đề cột thứ 3 (bán theo tháng)', shopMoPer: 'Mua thêm, bán theo tháng: giá mỗi tháng dưới thanh số tháng ({gia})', shopMoNote: 'Mua thêm (bán theo tháng): ghi chú dưới các gói tháng', shopGoalUp: 'Hộp Mua thêm, tab Gói app: câu mời học lên', shopGoalLink: 'Hộp Mua thêm: chữ liên kết sang Chọn lộ trình', cIndexT: 'Trang Khóa học: tiêu đề danh sách Xem thông tin từng khóa', cIndexS: 'Trang Khóa học: dòng phụ của danh sách đó', mapExp: 'Thẻ khóa: khóa đã mua nhưng hết hạn', mapRenew: 'Sơ đồ lộ trình: nút gia hạn khóa hết hạn (cả thẻ ở tab Đã sở hữu)', priceLe: 'Chữ nhỏ sau giá khóa lẻ (thẻ khóa), {thang} = số tháng học. Ghi rõ là giá một khóa, trả một lần', priceLeOr: 'Thẻ khóa chưa mua: dòng giá gói dài hơn dưới giá khóa lẻ, {gia} = giá, {thang} = số tháng', priceGoi: 'Chữ nhỏ sau giá Trọn bộ (thẻ Trọn bộ ở trang Khóa học), {thang} = số tháng học', priceUp: 'Chữ nhỏ sau giá ở thẻ nâng cấp lên Trọn bộ (giá đã trừ tiền đã trả), {thang} = số tháng', cartFee: 'Giỏ hàng trống (khách): nút sang Học phí', cartEmptyTitle: 'Giỏ hàng trống: tiêu đề', cartEmptyText: 'Giỏ hàng trống: lời nhắn', swapNote: 'Câu dưới nút mua: hoàn, đổi (trang Học phí, thanh toán)', inBundle: 'Giỏ hàng: khóa đã nằm trong Trọn bộ cùng đơn', noRefund: 'Câu không hoàn tiền (gia hạn, nâng cấp)', upEarly: 'Nâng cấp trong Early bird: chữ ở dòng đơn hàng, {label} = nhãn', upEarlyCard: 'Nâng cấp trong Early bird: chữ dưới giá ở thẻ nâng cấp, {label} = nhãn', bundleInc: 'Trọn bộ: chữ trước danh sách khóa (trang thanh toán)', mkScoreNote: 'Kết quả thi thử: ghi chú dưới bảng điểm (cách quy đổi, cách chấm Viết và Nói)', limMtName: 'Ô thời hạn (Trang chủ, Hồ sơ, Hỏi Mentor): tên ô Mentor theo ngày (chip ở trang Hỏi Mentor bỏ chữ "Mentor " ở đầu)', limMtUsed: 'Ô Mentor theo ngày: dòng phụ, {n} = ngày đã dùng, {tong} = tổng ngày đã mua, gồm cả ngày cộng bù', limMtNone: 'Ô Mentor theo ngày khi chưa mua ngày nào: dòng chính', limMtNoneSub: 'Ô Mentor theo ngày khi chưa mua ngày nào: dòng phụ', giaTam: 'Nhãn cạnh gói đang để giá tạm (ô Giá tạm ở Giá Mentor, Học 1-1)', mtHow: 'Mua Mentor: tên nhóm nút chọn cách mua (cho máy đọc màn hình)', mtDay: 'Mua Mentor: nút theo ngày', mtDayU: 'Mua Mentor: chữ ngày trên thanh kéo', mtWeek: 'Mua Mentor: nút theo tuần', mtWeekU: 'Mua Mentor: chữ tuần trên thanh kéo', mtMonth: 'Mua Mentor: nút theo tháng', mtMix: 'Tên gói Mentor khi học viên mua cả tuần lẫn tháng', mtMonthU: 'Mua Mentor: chữ tháng trên thanh kéo', mtQty: 'Mua Mentor: tên thanh kéo, {dv} = ngày, tuần, tháng', mtLeft: 'Mua thêm Mentor: dòng số ngày đang còn, {n} = số ngày', campEnd: 'Chiến dịch ưu đãi: chữ ngày hết, {ngay}', campOr: 'Chiến dịch ưu đãi: chữ nối trước mốc cuối (3, 6 hoặc 12)', campBetter: 'Chiến dịch ưu đãi: câu dưới thanh trượt khi mốc dài hơn lại ít tiền hơn, {moc} {gia} {thang}', campPick: 'Chiến dịch ưu đãi: nút chuyển sang mốc, {moc}', campNeed: 'Chiến dịch ưu đãi: lý do app gợi ý mốc dài hơn số tháng cần học, {thang} {gia} {moc} {giaMoc}', campIdle: 'Chiến dịch ưu đãi: câu dưới thanh trượt ở các số tháng khác, {moc} {het}', coPriceNew: 'Thanh toán: báo khi ưu đãi bắt đầu hoặc hết lúc trang đang mở, {gia} = học phí mới', campUntil: 'Chiến dịch ưu đãi: dòng thời hạn trên dải báo, {het}', campBtn: 'Chiến dịch ưu đãi: nút trên dải báo', whyPromoCamp: 'Lý do giảm: đơn đang có giá ưu đãi nên mã không giảm thêm, {ma} = mã', bundleTerm: 'Trọn bộ: dòng thời hạn, {thang} = số tháng', whyEarly: 'Lý do giảm: Early bird, {label} = nhãn, {con} = đồng hồ đếm ngược', whyPromo: 'Lý do giảm: mã giới thiệu, {ma} = mã, {tien} = số tiền giảm', whyPromoNone: 'Lý do giảm: mã không giảm thêm (đơn đã 0đ), {ma} = mã', whyLocked: 'Lý do giảm khi Early bird vừa hết mà đơn đã giữ giá, {label} = nhãn', holdExpired: 'Thanh toán: báo đơn hết thời gian giữ', bundleSwap: 'Giỏ hàng: báo khi chọn 2 Trọn bộ cùng kỳ thi, {kythi} = kỳ thi, {goi} = gói giữ lại', pgPrev: 'Thanh chia trang (dưới danh sách dài, mọi trang): nút trang trước', pgNext: 'Thanh chia trang: nút trang sau', pgPage: 'Thanh chia trang: số trang, {p} = trang đang xem, {n} = số trang', pgRange: 'Thanh chia trang: đang xem mục nào, {a}–{b} = từ mục đến mục, {n} = tổng số mục', pgRangeOrders: 'Thanh chia trang ở Lịch sử mua (Hồ sơ): đếm theo đơn', pgPrevAria: 'Thanh chia trang: tên nút trang trước cho trình đọc màn hình', pgNextAria: 'Thanh chia trang: tên nút trang sau cho trình đọc màn hình', pgAria: 'Thanh chia trang: tên vùng cho trình đọc màn hình', sqPrevAria: 'Bài học › dãy số hoạt động: nhãn đọc cho trình đọc màn hình của nút … bên trái (hiện các số trước)', sqNextAria: 'Bài học › dãy số hoạt động: nhãn đọc của nút … bên phải (hiện các số sau)', sqShown: 'Bài học › dãy số hoạt động: câu đọc cho trình đọc màn hình khi dãy bị rút gọn, {a}–{b} = số đang hiện, {n} = tổng', sqTally: 'Bài học › dãy số hoạt động: câu đọc tóm tắt cả phần, {ok} đúng, {no} sai, {todo} chưa làm', lsExit: 'Bài học › nút X trên thẻ câu hỏi: nhãn đọc, chú thích khi rê chuột (thoát về trang khóa học)', lsExitShort: 'Bài học › nút X trên thẻ câu hỏi: chữ ngắn cạnh dấu X (máy tính)', rsTitle: 'Bài học › Làm lại cả phần: tiêu đề hộp hỏi', rsBody: 'Bài học › Làm lại cả phần: lời giải thích trong hộp hỏi, {ok} = số đúng đang ghi nhận, {n} = số hoạt động', rsBodyAgain: 'Bài học › Làm lại cả phần: lời giải thích khi bấm làm lại lúc đang làm lại dở', rsOk: 'Bài học › Làm lại cả phần: nút đồng ý', rsCancel: 'Bài học › Làm lại cả phần: nút giữ nguyên', rsToast: 'Bài học › Làm lại cả phần: thông báo sau khi bắt đầu lượt mới', rsSide: 'Bài học › Làm lại cả phần: dòng dưới phần ở mục lục khi đang làm lại, {ok}/{n} = kết quả cũ đang ghi nhận', rsPick: 'Bài học › Làm lại cả phần: câu hỏi ở màn cuối lượt làm lại', rsPrev: 'Bài học › Làm lại cả phần: nhãn ô điểm lần trước', rsNow: 'Bài học › Làm lại cả phần: nhãn ô điểm lần này', rsPickHint: 'Bài học › Làm lại cả phần: dòng giải thích dưới hai ô điểm', rsKeepOld: 'Bài học › Làm lại cả phần: nút giữ kết quả cũ, {old}/{n}', rsUseNew: 'Bài học › Làm lại cả phần: nút dùng kết quả mới, {new}/{n}', rsKeptOld: 'Bài học › Làm lại cả phần: thông báo sau khi giữ kết quả cũ', rsKeptNew: 'Bài học › Làm lại cả phần: thông báo sau khi dùng kết quả mới', rsDoneTitle: 'Bài học › Làm lại cả phần: tiêu đề màn cuối khi làm xong lượt làm lại', rsPickLock: 'Bài học › Làm lại cả phần: cảnh báo khi lần trước đạt mốc mà lần này chưa, {need}/{n} = mốc gợi ý', rsLeftHead: 'Bài học › Làm lại cả phần: tiêu đề màn cuối khi lượt làm lại còn sót hoạt động', rsLeftTitle: 'Bài học › Làm lại cả phần: tiêu đề ô khi lượt làm lại chưa xong', rsLeft: 'Bài học › Làm lại cả phần: lời giải thích khi còn sót, {left} = số hoạt động chưa làm, {old}/{n} = kết quả cũ', rsGo: 'Bài học › Làm lại cả phần: nút làm tiếp hoạt động còn sót', rsQuit: 'Bài học › Làm lại cả phần: nút bỏ lượt làm lại (cả ở màn hết tim)', gxOpenSay2: 'Khách › Màn mở đầu: lời bé khi chặng chưa có bài học thử', gxOpenMock: 'Khách › Màn mở đầu: dòng chặng luyện đề', gxOpenHpd: 'Khách › Màn mở đầu: nhãn chọn giờ học mỗi ngày', gxOpenHpdS: 'Khách › Màn mở đầu: dòng dưới giờ học khi khách chưa tự chọn', gxOpenWait: 'Khách › Màn mở đầu: dòng chờ khi chưa chọn đủ', gxOpenAsk1: 'Khách › Màn mở đầu: lời bé hỏi kỳ thi', gxOpenAsk2: 'Khách › Màn mở đầu: lời bé hỏi đầu ra ({kythi})', gxOpenAsk3: 'Khách › Màn mở đầu: lời bé hỏi mức đang có', gxOpenAsk4: 'Khách › Màn mở đầu: lời bé khi không ra lộ trình', gxOpenLate: 'Khách › Màn mở đầu: dòng chưa kịp ngày thi ({w}, {gio})', gxOpenCardT: 'Khách › Màn mở đầu: tên thẻ lộ trình', gxOpenGoal: 'Khách › Màn mở đầu: nhãn chọn đầu ra', gxOpenNow: 'Khách › Màn mở đầu: nhãn chọn mức đang có', gxOpenWk: 'Khách › Màn mở đầu: số tuần ({tuan})', gxOpenWkS: 'Khách › Màn mở đầu: dòng cạnh số tuần ({gio})', gxOpenFee: 'Khách › Màn mở đầu: nhãn học phí ({thang})', gxOpenMore: 'Khách › Màn mở đầu: nút sang Tư vấn', gxOpenSay: 'Khách › Màn mở đầu: lời bé nói lộ trình ({co}, {dau}, {tuan})', gxOpenNoRoute: 'Khách › Màn mở đầu: khi không tính được lộ trình', gxOpenCls: 'Khách › Màn mở đầu: mức cần học lớp', tryBuyT: 'Dùng thử: hỏi khi bấm mua, tiêu đề', tryBuyS: 'Dùng thử: hỏi khi bấm mua, dòng phụ', tryBuyOk: 'Dùng thử: hỏi khi bấm mua, nút đồng ý', tryBuyNo: 'Dùng thử: hỏi khi bấm mua, nút ở lại', tryPill: 'Dùng thử: nút nổi góc dưới, chữ', tryPillX: 'Dùng thử: nút nổi góc dưới, nút thoát', tryOpenLink: 'Khách › Màn mở đầu: link vào Dùng thử như học viên', tryCardT: 'Khách › Trải nghiệm: thẻ Dùng thử, tiêu đề', tryCardS: 'Khách › Trải nghiệm: thẻ Dùng thử, mô tả', tryCardBtn: 'Khách › Trải nghiệm: thẻ Dùng thử, nút', tryBarT: 'Dùng thử: thanh trên, chữ đậm', tryBarS: 'Dùng thử: thanh trên, chữ thường', trySignup: 'Dùng thử: nút Tạo tài khoản', tryExit: 'Dùng thử: nút Thoát', tryStops: 'Dùng thử: nhãn trước 3 chỗ nên xem', tryStop1: 'Dùng thử: chỗ nên xem 1, tên', tryStop1S: 'Dùng thử: chỗ nên xem 1, gợi ý', tryStop2: 'Dùng thử: chỗ nên xem 2, tên', tryStop2S: 'Dùng thử: chỗ nên xem 2, gợi ý', tryStop3: 'Dùng thử: chỗ nên xem 3, tên', tryStop3S: 'Dùng thử: chỗ nên xem 3, gợi ý', tryLockT: 'Dùng thử: bài học chưa mở, tiêu đề', tryLockS: 'Dùng thử: bài học chưa mở, mô tả', tryLockFind: 'Dùng thử: bài học chưa mở, nút chính', tryLockFee: 'Dùng thử: bài học chưa mở, nút phụ', tryLeftBuy: 'Dùng thử: thông báo khi bấm mua', sesDemoNote: 'Trang chặng: dòng đầu danh sách khi có bài học demo, {demo} = số bài học demo, {hoc} = số bài học thử', gfFeeCls1: 'Tìm lộ trình (Trang chủ khách): học phí lớp cấp tốc ({gia})', gxImg_tong_hop_aptis: 'Khách › Ảnh app: Đề Tổng hợp APTIS', gxImg_tong_hop_toeic: 'Khách › Ảnh app: Đề Tổng hợp TOEIC', gxImg_luyen_tap_toeic: 'Khách › Ảnh app: Luyện tập TOEIC', gxImg_thi_thu_toeic: 'Khách › Ảnh app: Thi thử TOEIC', stAskEx: 'Gói chung VSTEP và APTIS, chưa học kỳ thi nào: câu hỏi chọn kỳ thi',
      goalNewT: 'Khóa học (đã có khóa): tiêu đề khối Tư vấn trên cùng (điện thoại chỉ hiện câu hỏi)', goalNewBtn: 'Khóa học: nút mở bộ tư vấn', goalAskUp: 'Khóa học, thanh tư vấn: câu hỏi khi còn đầu ra cao hơn, {daura} = đầu ra kế tiếp', goalAskEx: 'Thanh tư vấn: câu hỏi khi đã học xong đầu ra cao nhất, {kythi} = kỳ thi khác', goalAskAny: 'Thanh tư vấn: câu hỏi khi không có đầu ra kế tiếp để mời', goalAskBtn: 'Thanh tư vấn: nút khi câu hỏi có sẵn đầu ra', goalBack: 'Khóa học: nút quay về khóa đang học (khi đang ở bộ tư vấn)', goalBackN: 'Như trên, khi có từ 2 kỳ thi', ckTitle: 'Trang khóa: tên trang ({kythi})', ckTab: 'Trang khóa: thẻ danh sách các chặng', ckSum: 'Trang khóa, chưa mua: số chặng, số bài ({n}, {bai})', ckRange: 'Trang khóa, chưa mua: từ trình độ nào đến trình độ nào ({tu}, {den})', ckLook: 'Trang khóa, chưa mua: dòng mời mở từng chặng', ckDone: 'Trang khóa: nhãn chặng đã học xong', ckInfo: 'Trang khóa: nút xem thông tin chặng', ckBack: 'Trang khóa: nút về danh sách bài', ckTry: 'Trang khóa: nút học thử ({n} = số bài)', ckPrev: 'Trang khóa: nút hiện các bài đã học phía trên ({n})', khTitle: 'Khóa học (đã có khóa): tiêu đề hàng các khóa của bạn', khTitle0: 'Khóa học (chưa mua, đã học thử hay đã tư vấn): tiêu đề hàng khóa', khGo: 'Khóa học: chữ mời bấm trên thẻ khóa', khNew: 'Khóa học: nhãn khóa chưa học bài nào', khTry: 'Khóa học: nhãn khóa đang học thử, chưa mua', ckAt: 'Màn học, cột bài: dòng nhỏ khi thu gọn chặng đang học', ckNavAll: 'Trong bài học, cột danh sách bài: link mở cả chặng khác', ownPast: 'Thẻ mục tiêu: chặng đã có nhưng sau đích, {daura} = đích', ownPre: 'Thẻ mục tiêu: chặng đã có nhưng trước chặng bắt đầu',
    lsHintLine: 'Bài học: dòng gợi ý dưới ô điền ({x} = nội dung gợi ý)', lsMatchBtn: 'Bài học, nối cặp: chữ trên nút khi chưa nối đủ, {n} = số cặp còn lại', lsMatchA: 'Bài học, nối câu dài: nhãn nhóm thứ nhất', lsMatchB: 'Bài học, nối câu dài: nhãn nhóm thứ hai', lsWriteTag: 'Bài học: nhãn dạng viết nhiều ô', qxWcDu: 'Viết nhiều ô: dòng đếm khi viết quá số từ ({n}, {a}, {b})', lsNote: 'Bài học: nhãn lời dặn kèm bài mẫu, bộ thẻ từ', arChecks: 'Đọc to: tiêu đề các ý tự nghe lại', arGuide: 'Đọc to: nhãn cách đọc hiện sau khi đọc xong',
      tcLv: 'Thẻ đề thi thử VSTEP: đề xếp bậc nào', histTrang: 'Lịch sử bài làm: nộp mà chưa làm câu nào', lsSoBo: 'Cuối phần, còn câu trống: {dung} đúng, {lam} đã làm, {con} chưa làm', durMock: 'Trang chặng: số tuần luyện đề cộng thêm ({tuan})', heroPart: 'Trang chủ: đang dở phần nào ({i}, {n}, {ten})', heroWrong: 'Trang chủ: số câu sai chờ làm lại ({n})', plAskT: 'Trang chủ, chưa đặt ngày thi mà đã trả lời tư vấn: tiêu đề ({ngay})', plAskS: 'Trang chủ, chưa đặt ngày thi mà đã trả lời tư vấn: dòng phụ', plAskBtn: 'Trang chủ, chưa đặt ngày thi mà đã trả lời tư vấn: nút', heroNewT: 'Trang chủ, tài khoản chưa chọn lộ trình: tiêu đề', ordLackK: 'Màn chuyển khoản, đơn thiếu tiền: tên ô số tiền', ordOffWhy: 'Đơn đã hủy: lý do ({lydo} = nhân viên ghi)', ordOffBack: 'Đơn đã hủy: đã hoàn tiền ({tien})', ordLackT: 'Thẻ đơn thiếu tiền: tiêu đề ({tien} = còn thiếu)', ordMoreBtn: 'Màn chuyển khoản còn thiếu: nút báo đã chuyển thêm ({tien} = số còn thiếu)', ordLackGo: 'Thẻ đơn thiếu tiền: nút mở mã QR', ordLackS: 'Thẻ đơn thiếu tiền: dòng phụ ({co} = đã nhận)', ordOffT: 'Thẻ đơn đã hủy: tiêu đề', ordOffS: 'Thẻ đơn đã hủy: dòng phụ', ordOffX: 'Thẻ đơn đã hủy: nút đóng', coHowM: 'Chuyển khoản trên điện thoại: lời hướng dẫn', coMentTurn: 'Màn mua, khối Mentor: mỗi lượt bao lâu ({n} = phút)', partRange: 'Trang chặng: số phần mỗi bài khi khác nhau ({a} đến {b})', cdParts: 'Trang chặng: mỗi bài có mấy phần ({n})', buyMo: 'Khóa học, trang chặng: nút Mua N tháng ({thang}, {gia})', modKeep: 'Module: quy tắc dùng, dưới dòng Cả bộ module và trong đơn hàng', modTipBtn: 'Nút chữ i cuối dòng module: chữ khi rê chuột ({ten})', modTipBtnAll: 'Nút chữ i cuối dòng Cả bộ module: chữ khi rê chuột', modTipN: 'Popup nút chữ i cả bộ: số bài sau tên module ({n}, {dv})', modTipAll: 'Popup nút chữ i: tiêu đề khi xem cả bộ ({n})', modTipTry: 'Popup nút chữ i của module: link học thử ({n}, {dv})', modTipTryAll: 'Popup nút chữ i cả bộ module: link học thử', modTipOk: 'Popup nút chữ i của module: nút đóng', shopMoNoteX: 'Gia hạn khi đã hết hạn: ghi chú dưới các gói tháng', moFitShortHave: 'Gói tháng: chưa đủ dù đã cộng hạn đang có ({thang}, {ngay}, {tuan})', hmMAnsT: 'Trang chủ: Mentor đã trả lời, tiêu đề', hmMAnsS: 'Trang chủ: Mentor đã trả lời, dòng phụ ({n} = số câu)', hmMLateT: 'Trang chủ: câu hỏi Mentor bị trễ, tiêu đề', hmMLateS: 'Trang chủ: câu hỏi Mentor bị trễ, dòng phụ', mqLate: 'Hỏi Mentor: câu trả lời trễ', mqLateZ: 'Hỏi Mentor: chủ đề tin Zalo khi trả lời trễ', gtWrong: 'Kiểm tra trình độ: nút xem câu sai ({n})', gtPicked: 'Kiểm tra trình độ: trước đáp án đã chọn', gtRight: 'Kiểm tra trình độ: trước đáp án đúng',
      ordWaitZalo: 'Thẻ đơn đang chờ và màn chuyển khoản: nút nhắn Zalo kèm mã đơn', coDraftT: 'Giỏ hàng: tiêu đề khi có đơn đang chọn dở', coDraftGo: 'Giỏ hàng: nút làm tiếp đơn đang chọn dở', coDraftX: 'Giỏ hàng: nút bỏ đơn đang chọn dở', coQrSave: 'Màn chuyển khoản: nút lưu ảnh QR', coQrSaved: 'Màn chuyển khoản: báo sau khi lưu ảnh QR', gxTestResT: 'Khách › Tư vấn: tiêu đề kết quả bài kiểm tra trình độ ({s} = số câu đúng)', gxTestRes: 'Khách › Tư vấn: dòng dưới kết quả bài kiểm tra ({muc} = mức app xếp)', gxTestGo: 'Khách › Tư vấn: nút đi tiếp sau kết quả bài kiểm tra', gxTestDiff: 'Khách › Tư vấn: kết quả bài kiểm tra khác mức tự chọn ({tu} mức tự chọn, {muc} mức bài kiểm tra)', gxTestNeed: 'Khách › Tư vấn: cần đúng bao nhiêu câu để lên mức trên ({can}, {tren})', gxTestWhy: 'Khách › Tư vấn: vì sao số tuần, học phí đổi theo mức', gxTestUse: 'Khách › Tư vấn: nút theo mức bài kiểm tra ({muc})', gxTestKeep: 'Khách › Tư vấn: nút giữ mức tự chọn ({tu})' }, lsMatchFix: 'Bài học, nối cặp: nhãn trước cặp đúng khi nối sai', lsMatchNo: 'Bài học, nối cặp: lời báo khi sai hết', lsRecGo: 'Bài học, bài nói: nút nói tiếp sau khi dừng', lsRecFirst: 'Bài học, bài nói: nút khi chưa nói, có bài mẫu', lsRecFirst0: 'Bài học, bài nói: nút khi chưa nói, không có bài mẫu', prNote: 'Luyện tập: dòng hướng dẫn trên danh sách đề (chữ trong ** ** in đậm)', 
    GUIDEBOOK: { book: 'Cuốn', chapter: 'Chương', id: 'Mã trang (dùng cho link và ảnh, hạn chế đổi)', title: 'Tên trang', lead: 'Câu mở đầu', items: 'Các số chú thích', tip: 'Mẹo cuối trang', open: 'Link mở màn hình (#/... của app, của trang quản trị với cuốn quản trị)', on: 'Đang dùng' },
    GUIDEBOOK_BOOKS: { id: 'Mã cuốn (không đổi)', name: 'Tên cuốn', who: 'Dành cho ai', intro: 'Lời mở đầu' },
    ADMIN_GUIDES: { group: 'Nhóm', title: 'Tên việc', when: 'Khi nào cần', steps: 'Các bước', open: 'Link mở trang', tour: 'Hướng dẫn chạy khi bấm Chỉ tôi làm', on: 'Đang dùng' },
    ADMIN_TOUR: { page: 'Trang', sel: 'Bộ chọn (chỗ cụ thể, không cần sửa)', at: 'Chỉ vào', title: 'Tiêu đề', text: 'Lời hướng dẫn', mood: 'Biểu cảm của bé', on: 'Đang dùng' },
    MENTOR_TOUR: { page: 'Trang', sel: 'Bộ chọn (chỗ cụ thể, không cần sửa)', at: 'Chỉ vào', title: 'Tiêu đề', text: 'Lời hướng dẫn', mood: 'Biểu cảm của bé', on: 'Đang dùng' },
    TOUR: { page: 'Trang', sel: 'Chỗ chọn trên app (tự điền khi dùng Thêm bước tour, không cần sửa)', at: 'Chỉ vào', title: 'Tiêu đề', text: 'Lời hướng dẫn', mood: 'Biểu cảm của bé', on: 'Đang dùng' },
    HINTS: { id: 'Mã (kind:dạng câu, part:loại phần, de:dạng câu trong đề thi thử)', name: 'Tên dạng', text: 'Lời hướng dẫn', on: 'Đang dùng' }
  };
  const F = {
    code: 'Mã học viên nhập', pct: 'Giảm % tổng đơn', amount: 'Giảm thêm (đồng)', until: 'Hạn dùng (năm-tháng-ngày)', active: 'Đang nhận mã', id: 'Mã', no: 'Số thứ tự', name: 'Tên', title: 'Tiêu đề', sub: 'Dòng phụ', desc: 'Mô tả', short: 'Mô tả ngắn', exam: 'Kỳ thi', target: 'Mục tiêu',
    openDate: 'Ngày mở đủ bài (năm-tháng-ngày; trống = chưa đủ, thời hạn của học viên chưa tính). Chỉ dùng cho kỳ thi ghi ở Quy tắc học, ô tính hạn từ ngày mở đủ bài', targetName: 'Tên mục tiêu', band: 'Thang điểm', altOf: 'Lộ trình rút gọn thay cho khóa (mã khóa; để trống = nằm trên lộ trình chính)', speed: 'Tốc độ của khóa rút gọn (fast = Nhanh, rush = Cấp tốc; để trống = tự nhận)', draft: 'Đang soạn, học viên chưa thấy', why: 'Tốc độ này hợp với nhu cầu nào (để trống = câu chung ở Trang chọn lộ trình)', out: 'Đầu ra trên sơ đồ lộ trình (để trống = mục tiêu · thang điểm)', fit: 'Hợp với ai, một dòng ngắn trên thẻ khóa của khách (Trang chủ khi chưa đăng nhập); để trống = câu đầu của Dành cho', way: 'Cách học, một dòng ngắn trên trang Khóa học (khác gì khóa cùng đầu ra: có học nền không, tự học, thi thử, chấm bài)', owned: 'Đã sở hữu (tài khoản mẫu)', content: 'Đã có nội dung bài học', sessions: 'Số bài', mins: 'Thời lượng (phút)', perWeek: 'Số bài mỗi tuần',
    price: 'Giá (đồng)', skill: 'Kỹ năng', level: 'Trình độ', passage: 'Bài đọc', para: 'Đoạn liên quan', ev: 'Câu chứa đáp án', text: 'Nội dung', vocab: 'Từ vựng trong bài', qs: 'Câu hỏi', p: 'Câu hỏi',
    opts: 'Phương án', a: 'Đáp án đúng', ex: 'Giải thích', audio: 'Lời đọc (phần nghe)', min: 'Số từ tối thiểu', prompt: 'Đề bài', checks: 'Tiêu chí tự chấm',
    sample: 'Bài mẫu', stages: 'Các phần thi', part: 'Phần', q: 'Câu hỏi', prep: 'Chuẩn bị (giây)', lim: 'Thời gian nói (giây)', theme: 'Chủ đề', L: 'Nghe', R: 'Đọc',
    W: 'Viết', S: 'Nói', p1: 'Phần 1', p2: 'Phần 2', p3: 'Phần 3', task: 'Nhiệm vụ', focus: 'Trọng tâm', parts: 'Các phần', key: 'Mã phần', tips: 'Mẹo', pages: 'Câu',
    self: 'Tự đánh giá', kind: 'Dạng câu', instr: 'Hướng dẫn', items: 'Thẻ từ', pic: 'Hình', s: 'Câu', pairs: 'Cặp nối', ro: 'Thứ tự hiển thị vế phải',
    acc: 'Cách viết khác vẫn đúng', blanks: 'Chỗ trống', groups: 'Nhóm', dist: 'Từ gây nhiễu', ctx: 'Ngữ cảnh', img: 'Ảnh', ref: 'Câu chuẩn để chấm', lines: 'Lời thoại', head: 'Tiêu đề cột', rows: 'Hàng', note: 'Ghi chú', bank: 'Ô chữ', type: 'Dạng', from: 'Từ trình độ', to: 'Đến trình độ',
    who: 'Dành cho', can: 'Học xong làm được', books: 'Tài liệu', booksHead: 'Tiêu đề ô Học liệu (để trống = Sách gốc và tài liệu của trung tâm)', next: 'Bước tiếp theo', style: 'Phong cách', pitch: 'Câu tự giới thiệu (màn chọn bé lần đầu vào app)', color: 'Màu chính', accent: 'Màu nhấn toàn trang',
    tint: 'Màu nền', unit: 'Đơn vị bài', href: 'Đường dẫn trong app', trial: 'Số bài dùng thử', use: 'Dùng cho', lv: 'Mức', words: 'Từ vựng', vi: 'Tên tiếng Việt',
    cover: 'Ảnh bìa', thumb: 'Ảnh nhỏ vuông (trang Khóa học; để trống = hình bậc thang tự vẽ)', c1: 'Màu nền 1', c2: 'Màu nền 2', art: 'Hình bìa', months: 'Số tháng', rate: 'Tỉ lệ', mentorMonths: 'Tháng Mentor kèm theo (bắt đầu khi học viên bấm)', priceBy: 'Giá riêng theo kỳ thi (đồng). Kỳ thi không có ở đây thì bán theo ô Giá ở trên', TOEIC: 'TOEIC', scored: 'Mục tiêu tính bằng điểm (như TOEIC 450, 550), không phải bậc B1, B2', format: 'Dạng bài học: video = video tương tác, để trống = bài học thường', best: 'Đánh dấu nổi bật', weeks: 'Số tuần được dùng', tam: 'Giá tạm (app, web gắn nhãn Giá tạm). Có giá chính thức thì tắt', hero: 'Gói chính', bundle: 'Trọn bộ: mở cả lộ trình kỳ thi, dùng chung một thời hạn', giftMentor: 'Quà: số ngày Mentor định hướng', giftModule: 'Quà: số module tự chọn',
    qty: 'Tính theo số buổi', full: 'Tên đầy đủ', time: 'Thời gian', what: 'Nội dung thi', tip: 'Mẹo', secs: 'Các phần thi', k: 'Kỹ năng', formTitle: 'Tiêu đề biểu mẫu',
    form: 'Biểu mẫu', docs: 'Yêu cầu hồ sơ', city: 'Thành phố', addr: 'Địa chỉ', fee: 'Lệ phí (đồng, 0 = theo thông báo)', tests: 'Bài thi', deadline: 'Hạn nộp hồ sơ', src: 'Link nguồn lịch', srcName: 'Tên nguồn', updated: 'Ngày cập nhật', center: 'Mã đơn vị', date: 'Ngày thi', date2: 'Ngày thi thứ hai (nếu thi 2 ngày)', open: 'Mở nhận hồ sơ', close: 'Hạn nộp hồ sơ', notices: 'Thông báo', module: 'Khi mua module', combo: 'Khi mua combo', course: 'Khi mua khóa'
  };
  const LINE_KIND = {
    hi: 'Lời chào', think: 'Khi đang làm bài', ok: 'Khi trả lời đúng', combo: 'Khi đạt combo', no: 'Khi trả lời sai', tease: 'Nhắc nhở sau câu sai', cry: 'Khi hết tim',
    win: 'Khi hoàn thành tốt', meh: 'Khi chưa đạt',
    odds0: 'Nhà tiên tri: khả năng đạt thấp (dưới mốc 1) · {n} = tỷ lệ', odds1: 'Nhà tiên tri: khả năng đạt trung bình (mốc 1 đến dưới mốc 2) · {n} = tỷ lệ', odds2: 'Nhà tiên tri: khả năng đạt khá (mốc 2 đến dưới mốc 3) · {n} = tỷ lệ', odds3: 'Nhà tiên tri: khả năng đạt cao (từ mốc 3) · {n} = tỷ lệ', oddsWait: 'Nhà tiên tri: chưa đủ dữ liệu · {n} = số bài cần làm thêm', write: 'Sau bài luyện gõ', tutor: 'Mời hỏi Tutor',
    wrongStreak: 'Vừa sai 2 câu liền', rush: 'Làm vội mà sai nhiều (3/6 câu gần nhất)', slowWrong: 'Chậm và còn sai ở một dạng · {t} = tên dạng', slowOk: 'Đúng nhưng chậm ở một dạng · {t} = tên dạng', lowHeart: 'Còn 1 tim', sessionDone: 'Vừa xong bài học', weak: 'Dạng câu đang yếu · {t} = tên dạng', expiry: 'Khóa sắp hết hạn · {c} = khóa, {d} = số ngày',
    back: 'Lâu rồi chưa học', streak: 'Đang giữ chuỗi ngày · {n} = số ngày', home: 'Ở Trang chủ', practice: 'Ở Luyện tập', mock: 'Ở Thi thử', modules: 'Ở các module', notebook: 'Ở Sổ tay',
    progress: 'Ở Tiến độ', course: 'Ở trang khóa học', profile: 'Ở Hồ sơ', morning: 'Buổi sáng (5–11 giờ)', noon: 'Buổi trưa (11–14 giờ)', afternoon: 'Buổi chiều (14–18 giờ)',
    evening: 'Buổi tối (18–23 giờ)', late: 'Đêm khuya (23–5 giờ)', general: 'Câu chung (khi không có ngữ cảnh)'
  };
  const SKILL = { reading: 'Đọc', listening: 'Nghe', writing: 'Viết', speaking: 'Nói' };
  const KIND = { cards: 'Flashcard', match: 'Nối cặp', mc: 'Trắc nghiệm', type: 'Gõ đáp án', dialogue: 'Hội thoại', theory: 'Lý thuyết', order: 'Sắp xếp câu', speak: 'Luyện nói', write: 'Luyện viết' };
  const ENUM = { skill: Object.keys(SKILL), exam: Object.keys(A.EXAMS || {}), lv: null, center: (A.EXAM_CENTERS || []).map((c) => c.id) };
  /* Ô chọn có tên hiển thị riêng cho từng giá trị (tour hướng dẫn: chỗ chỉ vào, biểu cảm của bé) */
  const ENUM_NAME = { at: Object.fromEntries(Object.entries(A.TOUR_AT || {}).map(([k, v]) => [k, v.name])), mood: A.TOUR_MOODS || {}, page: Object.fromEntries(Object.entries(A.TOUR_PAGES || {}).map(([k, v]) => [k, v.name])) };
  /* Hướng dẫn trang quản trị: chỗ chỉ và trang riêng (src/js/data/admin-tour.js) */
  const ENUM_ADM = { at: Object.fromEntries(Object.entries(A.ADMIN_TOUR_AT || {}).map(([k, v]) => [k, v.name])), page: Object.fromEntries(Object.entries(A.ADMIN_TOUR_PAGES || {}).map(([k, v]) => [k, v.name])) };
  ENUM_ADM.tour = Object.assign({ '': '(không có)' }, ENUM_ADM.page);
  const ENUM_MPT = { at: Object.fromEntries(Object.entries(A.MENTOR_TOUR_AT || {}).map(([k, v]) => [k, v.name])), page: Object.fromEntries(Object.entries(A.MENTOR_TOUR_PAGES || {}).map(([k, v]) => [k, v.name])) };
  /* Bộ sưu tập danh hiệu: điều kiện, khóa, kỳ thi (giá trị rỗng = mọi khóa) */
  const ENUM_TT = { rule: A.TITLE_RULES || {}, course: Object.assign({ '': 'Mọi khóa' }, Object.fromEntries((A.COURSES || []).map((c) => [c.id, A.courseName(c)]))), exam: Object.assign({ '': 'Mọi kỳ thi' }, Object.fromEntries(Object.keys(A.EXAMS || {}).map((e) => [e, e]))) };
  const ENUM_UP = {};
  const ENUM_GB = { book: { 'hoc-vien': 'Sổ tay học viên', 'quan-tri': 'Sổ tay quản trị' } };
  const ENUM_MC = Object.fromEntries((A.COURSES || []).map((c) => [c.id, A.courseName(c)]));
  const ENUM_VOICE = { nu: 'Giọng nữ', nam: 'Giọng nam' };
  const enumOf = (key, k) => (key === 'MENTOR_ROOM' && k === 'hvVoice' ? [Object.keys(ENUM_VOICE), ENUM_VOICE] : key === 'MAIN_COURSE' ? [Object.keys(ENUM_MC), ENUM_MC] : key === 'GUIDEBOOK' && ENUM_GB[k] ? [Object.keys(ENUM_GB[k]), ENUM_GB[k]] : key === 'UPSELL' && ENUM_UP[k] ? [Object.keys(ENUM_UP[k]), ENUM_UP[k]] : (key === 'ADMIN_TOUR' || (key === 'ADMIN_GUIDES' && k === 'tour')) && ENUM_ADM[k] ? [Object.keys(ENUM_ADM[k]), ENUM_ADM[k]] : key === 'MENTOR_TOUR' && ENUM_MPT[k] ? [Object.keys(ENUM_MPT[k]), ENUM_MPT[k]] : key === 'COURSE_TITLES' && ENUM_TT[k] ? [Object.keys(ENUM_TT[k]), ENUM_TT[k]] : [ENUM[k], ENUM_NAME[k]]);
  const TOURISH = (key) => key === 'UPSELL' || key === 'TOUR' || key === 'ADMIN_TOUR' || key === 'MENTOR_TOUR' || key === 'ADMIN_GUIDES' || key === 'COURSE_TITLES';
  ENUM.at = Object.keys(ENUM_NAME.at); ENUM.mood = Object.keys(ENUM_NAME.mood); ENUM.page = Object.keys(ENUM_NAME.page);
  const LONG = ['text', 'sample', 'desc', 'prompt', 'ex', 'note', 'who', 'short', 'full', 'tip', 'audio', 'q', 'what', 'books', 'next', 'instr', 'focus'];
  /* Nhãn cho các bộ giá trị dạng hàng (mảng), theo vị trí trong dữ liệu */
  const QT = ['Câu hỏi', 'Phương án', 'Đáp án đúng', 'Giải thích'];
  const TUPLES = [
    ['SYLLABUS.*.*', ['Bài học', 'Chủ đề', 'Mục tiêu', 'Loại bài học']],
    ['MOCKS.*.L.p1.*', ['Lời đọc', 'Câu hỏi', 'Phương án', 'Đáp án đúng', 'Giải thích']],
    ['MOCKS.*.L.*.*.qs.*', QT], ['MOCKS.*.R.*.qs.*', QT.concat('Đoạn liên quan')],
    ['VSTEP_SESSIONS.*.focus.*', ['Ký hiệu', 'Nội dung']], ['VSTEP_SESSIONS.*.self.*', ['Tiêu chí', 'Gợi ý ôn lại']],
    ['VSTEP_SESSIONS.*.parts.*.pages.*.items.*', ['Từ', 'Nghĩa', 'Câu ví dụ']], ['VSTEP_SESSIONS.*.parts.*.pages.*.pairs.*', ['Vế trái', 'Vế phải']],
    ['VSTEP_SESSIONS.*.parts.*.pages.*.lines.*', ['Người nói', 'Lời']],
    ['COURSE_INFO.*.checks.*', ['Mốc', 'Nội dung']],
    ['GUIDEBOOK.*.items.*', ['Tiêu đề', 'Lời giải thích', 'Chỗ chỉ trên ảnh (mã kỹ thuật, không cần sửa)']],
    ['VTOPICS.*.words.*', ['Từ', 'Từ loại', 'Phiên âm', 'Hình', 'Nghĩa tiếng Anh', 'Nghĩa tiếng Việt', 'Cấp độ', 'Trái nghĩa', 'Đồng nghĩa', 'Ví dụ']],
    ['VTOPICS.*.art', ['Hình 1', 'Hình 2', 'Hình 3']],
    ['PIC_SETS.*.words.*', ['Hình', 'Từ', 'Nghĩa']],
    ['VOCAB_TOPICS.*', ['Chủ đề', 'Danh sách từ']], ['VOCAB_TOPICS.*.1.*', ['Từ', 'Nghĩa', 'Câu ví dụ']],
    ['TOPIC_ART.*', ['Hình', 'Màu nền 1', 'Màu nền 2']],
    ['PRACTICE.*.passage.vocab.*', ['Từ', 'Nghĩa']], ['PRACTICE.*.blocks.*.passage.vocab.*', ['Từ', 'Nghĩa']],
    ['PHRASES.*.p.*', ['Câu mẫu', 'Nghĩa', 'Sắc thái']],
    ['DIFFS.*', ['Mã hệ thống', 'Tên hiển thị']]
  ];
  const pat = (key, path) => [key].concat(path.map((x) => (typeof x === 'number' ? '*' : x))).join('.');
  const match = (p, q) => { const a = p.split('.'), b = q.split('.'); return a.length === b.length && a.every((x, i) => x === '*' ? true : x === b[i]); };
  const tupleLabels = (key, path) => { const t = TUPLES.find((x) => match(x[0], pat(key, path)) || match(x[0].replace(/\.\*$/, '.*'), pat(key, path))); return t ? t[1] : null; };
  /* Ô dữ liệu là map (khóa do người dùng đặt) */
  const MAPS = ['COURSE_INFO', 'SYLLABUS', 'EXAMS', 'PATHS', 'LEVEL_COLORS', 'QTYPES', 'WORD_PIC', 'TOPIC_ART', 'POS', 'MODULES', 'BUDDIES', 'BUBBLES', 'BUBBLES.*', 'BUDDIES.*.lines'];
  const FIXED_KEYS = ['MODULES', 'BUDDIES', 'BUBBLES', 'BUBBLES.*', 'BUDDIES.*.lines', 'QTYPES'];
  const isMap = (key, path) => MAPS.some((m) => match(m, pat(key, path)));
  const fixedKeys = (key, path) => FIXED_KEYS.some((m) => match(m, pat(key, path)));
  const keyLabel = (key, path, k) => {
    const p = pat(key, path);
    if (match('BUDDIES.*.lines', p) || match('BUBBLES.*', p)) return LINE_KIND[k] || k;
    if ((key === 'BUBBLES' || key === 'BUDDIES') && !path.length) return (W.BUDDIES[k] && W.BUDDIES[k].name) || k;
    if ((key === 'COURSE_INFO' || key === 'SYLLABUS') && !path.length) { const c = (W.COURSES || []).find((x) => x.id === k); return c ? (c.title || c.exam + ' ' + c.target) + ' · ' + k : k; }
    if (key === 'MODULES' && !path.length) return (W.MODULES[k] && W.MODULES[k].name) || k;
    return F[k] || k;
  };
  const fieldLabel = (key, path, k) => {
    if (KF[key] && KF[key][k]) return KF[key][k];
    if (key === 'PHRASES' && k === 'p') return 'Câu mẫu';
    if (key === 'SHADOW' && k === 's') return 'Các câu nói mẫu';
    if (key === 'PATHS') return k;
    if (key === 'MENTOR_ROOM' && path[path.length - 1] === 'text') { const r = (A.MQ_TEXT || []).find((x) => x[0] === k); return r ? r[1] : k; }
    if (key === 'UI_TEXT' && !F[k]) { /* câu chưa có nhãn riêng: ghi nơi dùng + chữ gốc, không để lộ mã (plLack, tkBad...) */
      const g = UI_WHERE.find((x) => x[0].test(k)), t = String((DEF.UI_TEXT || {})[k] || '').replace(/\s+/g, ' '); return `${g ? g[1] : 'Chữ trên app'}: “${t.length > 44 ? t.slice(0, 42).trim() + '…' : t}”`; }
    if (key === 'GOAL' && path[path.length - 1] === 'auto') return { app: 'Tự học trên app', addon: 'Học app, có người kèm thêm', class: 'Học lớp' }[k] || k;
    return isMap(key, path) ? keyLabel(key, path, k) : (F[k] || k);
  };
  const UI_WHERE = [[/^pl[A-Z]/, 'Lộ trình'], [/^tk[A-Z]/, 'Tài khoản'], [/^ghi[A-Z]/, 'Ghi âm'], [/^gt[A-Z]/, 'Trang học thử'], [/^st[A-Z]/, 'Chọn chặng bắt đầu'], [/^(test|lock)[A-Z]/, 'Đề đang khóa'], [/^mod[A-Z]/, 'Module'], [/^term[A-Z]/, 'Thời hạn khóa'], [/^ses[A-Z]/, 'Thẻ bài học'], [/^guest[A-Z]/, 'Trang khách'], [/^co[A-Z]/, 'Thanh toán'], [/^early/, 'Early bird'], [/^hz[A-Z]/, 'Khối mở đầu trang'], [/^(po|odds)/, 'Dự đoán đạt mục tiêu']];

  /* ---------------- Truy cập dữ liệu theo đường dẫn ---------------- */
  const get = (key, path) => path.reduce((v, s) => (v == null ? v : v[s]), W[key]);
  const set = (key, path, val) => { if (!path.length) { W[key] = val; return; } const par = get(key, path.slice(0, -1)); par[path[path.length - 1]] = val; };
  const isScalar = (v) => v === null || ['string', 'number', 'boolean'].includes(typeof v);
  const titleOf = (v, i) => {
    if (v === undefined) return '#' + (i + 1);
    if (isScalar(v)) return String(v).slice(0, 60);
    if (Array.isArray(v)) { const s = v.find((x) => typeof x === 'string' && x.trim()); return s ? s.slice(0, 60) : '#' + (i + 1); }
    const t = v.title || v.name || v.p || v.q || v.task || v.part || v.id || v.instr || (typeof v.from === "string" && v.to != null ? v.from + " → " + v.to : null);
    const pre = v.no != null && v.parts ? 'Bài ' + v.no + ' · ' : v.kind ? (KIND[v.kind] || v.kind) + ' · ' : '';
    return (pre + (t != null ? String(t) : '#' + (i + 1))).slice(0, 70);
  };
  const crumbLabel = (key, path, i) => { const par = get(key, path.slice(0, i)), s = path[i]; return typeof s === 'number' ? titleOf(par[s], s) : fieldLabel(key, path.slice(0, i), s); };
  /* ---------------- Sơ đồ URL trang quản trị ----------------
     #/<mục>                      trang của một mục (slug tiếng Việt không dấu, xem SLUG)
     #/<mục>/<đường dẫn>          sửa một phần nội dung: số là vị trí trong danh sách, ~tên là khóa (vd. #/noi-dung-buoi/0/parts/2)
     #/<nhóm>/<khóa>/<đường dẫn>  mục gồm nhiều khóa dữ liệu (vd. #/thong-tin-ky-thi/vstep-format)
     #/ho-so-thi/<mã>             một hồ sơ đăng ký thi
     Link cũ #/s/... và #/e/... tự chuyển sang link mới. Bên trong vẫn dùng dạng 's/<id>' và 'e/<KHÓA>/...' (biến route). */
  const SLUG = { assist: 'thu-vien-tro-ly', assistq: 'tro-ly-chua-tra-loi', ASSIST: 'tro-ly-chu', baitap: 'bai-nop', HOMEWORK: 'bai-nop-chu', orders: 'don-chuyen-khoan', moban: 'mo-ban', AFI: 'tai-tro', mteam: 'mentor-phan-ca', mhome: 'trang-chinh', mstud: 'hoc-vien-da-gap', missue: 'bao-su-co', UI_EDITS: 'chu-anh-tren-app', dash: 'tong-quan', reports: 'phan-anh', courses: 'khoa-hoc', COURSES: 'thong-tin-khoa', modhub: 'module', mtiss: 'su-co-mentor', COURSE_INFO: 'gioi-thieu-khoa', SYLLABUS: 'lo-trinh-buoi', VSTEP_SESSIONS: 'noi-dung-buoi', examinfo: 'thong-tin-ky-thi',
    PRACTICE: 'de-luyen-tap', MOCKS: 'de-thi-thu', QTYPES: 'dang-cau-hoi', VTOPICS: 'bo-tu-vung', VOCAB_TOPICS: 'tu-theo-chu-de', flash: 'hinh-flashcard',
    GOAL: 'chon-lo-trinh', MODULES: 'thong-tin-module', MENTOR_TOUR: 'tour-mentor', PIC_SETS: 'nhin-tranh', SHADOW: 'shadowing', PHRASES: 'cau-mau', COPY_EXTRA: 'bai-chep', APP_PLANS: 'goi-app', PROMOS: 'ma-gioi-thieu', UPSELL: 'uu-dai-khoa-them', EARLY: 'early-bird', CAMPS: 'chien-dich', TUTOR: 'hoc-1-1', CONSULT: 'tu-van-truoc', consults: 'yeu-cau-tu-van', mentor: 'mentor', mentorq: 'hang-cho-mentor', mqhost: 'dieu-hanh-mentor', MENTOR_ROOM: 'khung-gio-mentor', pricing: 'gia-uu-dai',
    CONTACT: 'thong-tin-trung-tam', RULES: 'quy-tac-hoc', DISPLAY: 'co-hien-thi', PAYMENT: 'thanh-toan', LESSON_RANKS: 'danh-hieu', COURSE_TITLES: 'danh-hieu-suu-tam', demo: 'tai-khoan-mau', uitext: 'chu-giao-dien',
    examregs: 'ho-so-thi', pace: 'noi-dung-can-xem-lai', EXAM_CENTERS: 'don-vi-thi', EXAM_SESSIONS: 'lich-thi', BUDDIES: 'ban-dong-hanh', BUBBLES: 'loi-nhan', TOUR: 'tour-huong-dan', ADMIN_TOUR: 'huong-dan-quan-tri', ADMIN_GUIDES: 'so-tay-cong-viec', guide: 'huong-dan', sotay: 'so-tay', GUIDEBOOK: 'noi-dung-so-tay', GUIDEBOOK_BOOKS: 'ten-so-tay', HINTS: 'meo-lan-dau', publish: 'xuat-ban', history: 'lich-su' };
  const UNSLUG = {}; Object.keys(SLUG).forEach((k) => { UNSLUG[SLUG[k]] = k; });
  /* link cũ: gán sau để không bị slug khác ghi đè (Điều hành phiên Mentor đã gộp vào Điều hành buổi) */
  Object.assign(UNSLUG, { 'tai-tro-truong-nhom': 'AFI', 'tai-tro-chuong-trinh': 'AFI', 'tai-tro-dot-nay': 'AFI', 'tai-tro-hoa-hong': 'AFI', 'tai-tro-duong-dan': 'AFI', 'toc-do-hoc': 'pace', 'dieu-hanh-mentor': 'mentorq' });
  const slugOf = (id) => SLUG[id] || String(id).toLowerCase().replace(/_/g, '-');
  const keySlug = (k) => k.toLowerCase().replace(/_/g, '-');
  const secHref = (id, sub) => (SEC[id] && SEC[id].href) || '#/' + slugOf(id) + (sub ? '/' + encodeURIComponent(sub) : '');
  const encPath = (path) => path.map((s) => '/' + (typeof s === 'number' ? s : '~' + encodeURIComponent(s))).join('');
  const enc = (key, path) => { const sec = secOfKey(key); return (sec && sec.keys ? '#/' + slugOf(sec.id) + '/' + keySlug(key) : SEC[key] ? '#/' + slugOf(key) : '#/du-lieu/' + key) + encPath(path); };
  /* Link (mới hoặc cũ) → dạng bên trong 's/<id>' hoặc 'e/<KHÓA>/...' */
  const toInternal = (hash) => {
    const h = (hash || '').replace(/^#\/?/, '').replace(/\/+$/, '');
    if (!h) return 's/dash';
    if (/^[se]\//.test(h)) return h;
    const seg = h.split('/'), id = UNSLUG[seg[0]], rest = seg.slice(1);
    if (seg[0] === 'du-lieu') return 'e/' + rest.join('/');
    if (!id || !SEC[id]) return 's/?';
    if (seg[0] === 'tai-tro-chuong-trinh') return 'e/AFI'; /* trang cũ, nay ở Quản trị web */
    if (id === 'examregs') return 's/examregs' + (rest[0] ? '/' + decodeURIComponent(rest[0]) : '');
    if (id === 'sotay') return 's/sotay' + rest.map((x) => '/' + decodeURIComponent(x)).join('');
    /* link cũ trỏ vào một ô: #/khoa-hoc/<số>/<đường dẫn> (trang Danh sách khóa), #/module/~<mã>[/...] (trang Danh sách module) */
    if (id === 'courses' && /^\d+$/.test(rest[0] || '') && rest.length > 1) return ['e', 'COURSES'].concat(rest).join('/');
    if (id === 'modhub' && /^~/.test(rest[0] || '')) return ['e', 'MODULES'].concat(rest).join('/');
    if (id === 'courses' || id === 'modhub') { const r0 = rest[0] ? decodeURIComponent(rest[0]).replace(/^~/, '') : ''; if (id === 'courses' && /^\d+$/.test(r0) && courseList()[+r0]) return 's/courses/' + courseList()[+r0].id; /* link cũ #/khoa-hoc/<số> (trang Danh sách khóa) */ return 's/' + id + (r0 ? '/' + encodeURIComponent(r0) + (rest[1] ? '/' + rest[1] : '') : ''); }
    if (!SEC[id].keys && KEYS.includes(id)) return ['e', id].concat(rest).join('/');
    const k = rest[0] && SEC[id].keys && SEC[id].keys.find((x) => keySlug(x) === rest[0]);
    return k ? ['e', k].concat(rest.slice(1)).join('/') : 's/' + id;
  };
  /* Dạng bên trong → link mới (dùng để đổi link cũ) */
  const toHash = (r) => {
    if (r.startsWith('e/')) { const p = r.slice(2).split('/'); return KEYS.includes(p[0]) ? enc(p[0], dec(p.slice(1))) : '#/' + slugOf('dash'); }
    const p = r.slice(2).split('/'); return SEC[p[0]] ? secHref(p[0], p[1]) : '#/' + slugOf('dash');
  };
  const dec = (parts) => parts.map((s) => (s[0] === '~' ? decodeURIComponent(s.slice(1)) : +s));

  /* Bản rỗng để thêm mục mới, giữ khung dữ liệu và các trường phân loại */
  const KEEP = ['kind', 'skill', 'type', 'key', 'exam', 'unit', 'k'];
  const blank = (v, k) => {
    if (Array.isArray(v)) { if (!v.length) return []; return isScalar(v[0]) ? v.slice(0, 4).map((x) => blank(x)) : [blank(v[0])]; }
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach((x) => { o[x] = KEEP.includes(x) ? v[x] : blank(v[x], x); }); return o; }
    if (typeof v === 'number') return k === 'a' ? 0 : 0;
    if (typeof v === 'boolean') return false;
    return '';
  };
  const uniqId = (arr, id) => { let n = 2, x = (id || 'moi') + '-' + n; const has = (y) => arr.some((o) => o && o.id === y); if (!has(id + '-moi')) return id + '-moi'; while (has(x)) x = id + '-' + (++n); return x; };

  /* ---------------- Khung trang ---------------- */
  const root = document.getElementById('admin');
  let route = '', q = '', filt = {};
  /* Menu gọn: mỗi nhóm thu gọn được, mặc định chỉ mở nhóm đang dùng (và nhóm vừa bấm mở). Nhóm đang đóng vẫn báo số việc mới (số đỏ)
     và chấm vàng nếu có mục chưa xuất bản. Nhóm đầu (Bảng điều khiển) không có tiêu đề. navOpen: nhóm người dùng mở; navShut: nhóm đang dùng mà người dùng đóng lại. */
  let navOpen = sessionStorage.getItem('itts-adm-nav') || '', navShut = '';
  /* Khóa dữ liệu của một mục menu (để báo chấm vàng chưa xuất bản): mục có thẻ tính cả các thẻ */
  const navKeys = (s) => s.id === 'modhub' ? ['MODULES'].concat(...Object.values(MOD_TABS).flat().map(([, t]) => (SEC[t] && SEC[t].keys) || [t])) : s.id === 'courses' ? ['COURSES', 'COURSE_INFO', 'SYLLABUS', 'VSTEP_SESSIONS', 'COURSE_SESSIONS'] : s.tabs ? [].concat(...s.tabs.map(([, t]) => (SEC[t] && SEC[t].keys) || [t])) : s.keys || [s.id];
  const navOn = (s) => { const cx = ctxOf(route.startsWith('e/') ? route : 's/' + route); return cx ? cx.menu === s.id : route === s.id || route.split('/')[0] === s.id || (route.startsWith('e/') && secOfKey(route.split('/')[1]) === SEC[s.id]); };
  const navGroup = (g) => g.items.some(navOn);
  const navOpenG = (g) => (navGroup(g) && navShut !== g.g) || navOpen === g.g;
  /* Người phụ trách kỹ thuật (Thông tin trung tâm › techWho): giữ mật khẩu máy chủ, nhận file xuất bản. Chưa điền thì mời hỏi người quản lý, kèm Zalo trung tâm */
  const techWho = () => String(((W.CONTACT || {}).techWho) || '').trim();
  /* Phản ánh đọc từ máy chủ (phần Phản ánh của học viên bên dưới) */
  const RP = { list: null, at: 0, busy: false, err: '' };
  /* Nhập mật khẩu máy chủ ngay tại chỗ (Tổng quan, Phản ánh): cùng form với trang Đơn chuyển khoản, src/admin/orders.js lưu và tải lại */
  const keyForm = () => `<form data-odaform="key" class="qtr-ra qtr-keyf"><label class="vh" for="oda-key">Mật khẩu máy chủ</label>${pwBox('<input id="oda-key" class="qtr-in" type="password" autocomplete="off" placeholder="Mật khẩu máy chủ">')}<button class="qtr-btn pri">Lưu mật khẩu</button></form>`;
  /* Đóng kết quả tìm: bấm một kết quả nằm đúng ở trang đang mở thì địa chỉ không đổi, phải tự vẽ lại trang */
  const searchOff = () => { q = ''; const i = document.getElementById('qtr-q'); if (i) { i.value = ''; i.blur(); } setTimeout(() => { if (document.querySelector('.qtr-res')) { rerender(); scrollTo(0, 0); } }, 0); };
  const keyWhy = () => 'Phần này có tên, số điện thoại và tiền của học viên nên cần thêm mật khẩu máy chủ, khác mật khẩu bạn vừa đăng nhập. Bạn nhập một lần, máy này nhớ cho mọi mục.';
  const keyAsk = () => { const w = techWho(), z = A.zaloNum ? A.zaloNum() : ''; return w ? `Chưa có mật khẩu thì hỏi <b>${esc(w)}</b>.` : `Chưa có mật khẩu thì hỏi người quản lý trung tâm${z ? ` hoặc <a href="https://zalo.me/${esc(z)}" target="_blank" rel="noopener">nhắn Zalo trung tâm</a>` : ''}. Quản lý ghi tên người giữ mật khẩu ở <a href="${secHref('CONTACT')}">Thông tin trung tâm</a> để lần sau ai cũng biết.`; };
  /* Số việc đang chờ của từng mục (số đỏ ở menu, khối Đang chờ xử lý ở Tổng quan) */
  const TODO = { orders: () => (A.ordAdmin ? A.ordAdmin.waiting() : 0), refund: () => (A.ordAdmin ? A.ordAdmin.refunds().length : 0), consults: () => A.consults().filter((r) => r.status === 'new').length, baitap: () => (A.hwAdmin ? A.hwAdmin.waiting() : 0), reports: () => rpAll().filter((r) => r.status === 'new').length,
    examregs: () => A.examRegs.all().filter((r) => ['new', 'received'].includes(r.status)).length, mtiss: () => (typeof TEAMISS !== 'undefined' ? TEAMISS.filter((x) => x.st !== 'done').length : 0) };
  /* Hàng chờ gặp Mentor và tin nhắn hỏi Mentor: đọc từ máy chủ, chỉ khi máy này đã nhập mật khẩu máy chủ */
  const mqN = (k) => { if (PORTAL || !A.mq || !A.mq.api() || !localStorage.getItem(A.mq.AKEY)) return 0; const d = A.mq.read(false); return k === 'ask' ? d.asks.filter((x) => x.status === 'new').length : d.list.filter((x) => x.status === 'wait' || x.status === 'call').length; };
  const TODO_N = { mqWait: 'Học viên đang chờ gặp Mentor', mqAsk: 'Tin nhắn hỏi Mentor chưa trả lời', orders: 'Đơn chưa xác nhận tiền, đơn cần hoàn tiền', refund: 'Đơn hủy cần hoàn tiền', consults: 'Yêu cầu tư vấn mới', baitap: 'Bài đang chờ chấm', reports: 'Phản ánh mới', examregs: 'Đăng ký thi mới', mtiss: 'Sự cố Mentor báo chưa xử lý' };
  /* Bán theo tháng thì mục gợi ý, nâng cấp khóa lẻ không có tác dụng nên không hiện ở menu; tắt bán theo tháng là hiện lại */
  const shown = (s) => !s.hidden && !(s.id === 'UPSELL' && (W.GOAL || {}).mOn !== false && !navOn(s));
  const nav = () => { const dk = dirtyKeys(), drk = draftKeys(); return SECTIONS.filter((g) => !g.hidden).map((g, gi) => { let nrSum = 0, chSum = 0; const items = g.items.filter(shown).map((s) => {
    const mn = s.id === 'mentorq' && PORTAL && A.mq ? mpNavN() : null, nr = TODO[s.id] ? TODO[s.id]() + (s.id === 'orders' ? TODO.refund() : 0) : mn ? mn.w : 0;
    const ch = ['orders', 'moban', 'baitap', 'dash', 'publish', 'history', 'reports', 'consults', 'examregs', 'pace', 'mentorq', 'mteam', 'mtiss', 'mhome', 'mstud', 'missue'].includes(s.id) ? 0 : navKeys(s).filter((k) => drk.includes(k) || dk.includes(k)).length;
    const on = navOn(s) && !(s.id === 'mentorq' && mqMsg());
    nrSum += nr; chSum += ch;
    return `<a href="${secHref(s.id)}" data-tour-at="m-${s.id}" class="qtr-ni${on ? ' on' : ''}"${on ? ' aria-current="page"' : ''}>${IC[s.ic || g.ic] || ''}<span>${s.name}</span>${ch ? '<i class="qtr-dot" title="Có thay đổi chưa xuất bản"></i>' : ''}${nr ? `<b class="qtr-badge" title="${esc(mn ? mn.t : TODO_N[s.id] || '')}">${nr}</b>` : ''}</a>${mn ? `<a href="${secHref('mentorq', 'tin-nhan')}" data-tour-at="m-asks" class="qtr-ni${mqMsg() ? ' on' : ''}"${mqMsg() ? ' aria-current="page"' : ''}>${A.icon && A.icon.chat ? A.icon.chat(18) : ''}<span>Tin nhắn hỏi</span>${mn.a ? `<b class="qtr-badge" title="${esc(mn.t)}">${mn.a}</b>` : ''}</a>` : ''}`;
  }).join('');
    if (!gi || g.items.filter(shown).length === 1) return `<div class="qtr-g qtr-g0">${items}</div>`; /* nhóm chỉ còn một mục: hiện thẳng mục đó, không cần tiêu đề nhóm */
    const open = navOpenG(g);
    return `<div class="qtr-g${open ? ' open' : ''}"><button type="button" class="qtr-gh" data-a="navg" data-g="${esc(g.g)}" aria-expanded="${open}" data-tour-at="g-${gi}">${IC[g.ic] || ''}<span>${esc(g.g)}</span>${!open && nrSum ? `<b class="qtr-badge">${nrSum}</b>` : ''}${!open && chSum ? '<i class="qtr-dot" title="Có thay đổi chưa xuất bản"></i>' : ''}${IC.chev}</button><div class="qtr-gi">${items}</div></div>`; }).join(''); };
  /* Số đỏ trên mục Điều hành buổi của Cổng Mentor (anh hỏi 17/12/2026 "kiểm lại con số 2 này"): trước đây đọc kho thử trên máy (localStorage), nên khi chạy máy chủ thật
     số lấy từ dữ liệu cũ, không khớp hàng chờ. Nay đọc cùng nguồn với trang (A.mq.read): học viên đang chờ phòng bạn (hoặc chưa chọn phòng) + tin nhắn chưa trả lời; rê chuột thấy tách từng loại */
  function mpNavN() { try { const d = A.mq.read(false), mr = A.mq.rooms().find((x) => { const L = A.mq.liveBy(x.id); return L && L.mine; }); const w = (d.list || []).filter((e) => e.status === 'wait' && (!mr || A.mq.fits(e, mr))).length, a = (d.asks || []).filter((x) => x.status === 'new').length; return { n: w + a, w, a, t: A.mq.tx('mpNavBadge', { w, a }) }; } catch (e) { return { n: 0, w: 0, a: 0, t: '' }; } }
  /* Cổng Mentor: menu Tin nhắn hỏi là một màn riêng (địa chỉ có đuôi /tin-nhan), không phải cuộn xuống cuối trang Điều hành buổi */
  const mqMsg = () => PORTAL && /^#\/[\w-]+\/tin-nhan\/?$/.test(A.loc.hash);
  const navRedraw = () => { const el = document.querySelector('#qtr-side nav'); if (el) { if (A.morph) A.morph(el, nav()); else el.innerHTML = nav(); } }; /* morph: chỉ sửa chỗ đổi (số đỏ), không mất ô đang chọn bằng bàn phím */
  /* Hướng dẫn chỉ vào một mục trong nhóm đang đóng: mở nhóm đó trước (src/js/tour.js gọi) */
  A.admReveal = (at) => { if (!/^m-/.test(at || '')) return; const g = SECTIONS.find((x) => x.items.some((s) => 'm-' + s.id === at)); if (g && !navOpenG(g)) { navOpen = g.g; navShut = ''; navRedraw(); } };
  /* Mở trong ngăn "Sửa trang này" của app (admin.html?embed=1#/...): bỏ menu và thanh trên, sửa đến đâu tự lưu nháp
     và báo app vẽ lại đến đó (giống trình soạn trực quan) */
  const EMBED = /[?&]embed=1\b/.test(location.search) && window.parent !== window;
  if (EMBED) document.body.classList.add('qtr-embed');
  let embT = null, embSt = '', embAt = 0;
  /* Dòng trạng thái nháp: đang lưu, đã lưu lúc mấy giờ, chưa lưu được; chưa sửa gì thì nói chưa sửa */
  const embTx = () => (embSt === 'wait' ? 'Đang lưu…' : embSt === 'fail' ? 'Chưa lưu được' : embSt === 'ok' ? 'Đã lưu nháp lúc ' + A.mq.hm(embAt) : 'Sửa tới đâu app lưu nháp tới đó');
  const embCls = () => 'qtr-tag' + (embSt === 'ok' ? ' grn' : embSt === 'fail' ? ' amb' : '');
  const embSay = (k) => { embSt = k; const st = document.getElementById('qtr-emb-st'); if (st) { st.textContent = embTx(); st.className = embCls(); } };
  const embedSave = () => { clearTimeout(embT); embT = setTimeout(() => {
    const dk = dirtyKeys(); if (!dk.length) return embSay(embAt ? 'ok' : '');
    if (!putDraft(dk)) return embSay('fail');
    embAt = Date.now();
    if (Date.now() - (embedSave.logAt || 0) > 60000) { embedSave.logAt = Date.now(); log('Sửa trên giao diện: ' + dk.map((k) => KEY_NAME[k] || k).join(', ')); }
    const o = {}; dk.forEach((k) => { o[k] = W[k]; });
    try { window.parent.postMessage({ type: 'itts-draft', keys: o }, location.origin); } catch (e) { /* bỏ qua */ }
    embSay('ok');
  }, 400); embSay('wait'); };
  function shell(main) {
    if (PORTAL) return portalShell(main);
    if (EMBED) return `<div class="qtr-main"><main class="qtr-content" id="qtr-content"><div class="qtr-embh"><span id="qtr-emb-st" role="status" class="${embCls()}">${embTx()}</span></div>${main}</main></div>`;
    const dk = dirtyKeys();
    return `<aside class="qtr-side" id="qtr-side" data-tour-at="nav"><a class="qtr-brand" href="${secHref('dash')}"><img src="assets/logo.png" alt="The Tutors, về Tổng quan" width="320" height="164"></a><nav aria-label="Mục quản trị">${nav()}</nav>${A.auth && A.auth.isAdmin ? `<button class="qtr-ni qtr-out-m" data-a="admlogout">${IC.logout}<span>Đăng xuất</span></button>` : ''}</aside>
      <div class="qtr-scrim" data-a="menu"></div>
      <div class="qtr-main"><header class="qtr-top"><button class="qtr-ib qtr-menu" data-a="menu" data-tour-at="nav" aria-label="Mở menu">${IC.menu}</button>
        <label class="qtr-search" data-tour-at="search">${IC.search}<input id="qtr-q" type="search" placeholder="Tìm học viên, đơn, trang, nội dung…" value="${esc(q)}" autocomplete="off" aria-label="Tìm học viên, đơn, trang, nội dung"></label>
        ${APP_URL ? '' : `<label class="qtr-prev" data-tour-at="preview" title="Bật để app trên máy này dùng bản nháp"><input type="checkbox" data-a="preview" ${localStorage.getItem(PK) !== '0' ? 'checked' : ''}><span>Xem trước bản nháp</span><span class="qtr-s-m">Bản nháp</span></label>`}
        ${draftKeys().length ? `<a class="qtr-btn pri" href="${secHref('publish')}" title="Nội dung đã lưu nháp, học viên chưa thấy. Bấm để xem các bước đưa lên app"><span>Bản nháp</span> <small>${draftKeys().length}</small></a>` : ''}<a class="qtr-btn ghost" data-tour-at="openapp" href="${appHref('')}"${appTarget}>${IC.ext} Mở app</a>${A.admTourBtn ? A.admTourBtn() : ''}${A.auth && A.auth.isAdmin ? `<button class="qtr-btn ghost qtr-out" data-a="admlogout" title="Đăng xuất tài khoản quản trị trên tab này" aria-label="Đăng xuất">${IC.logout} Đăng xuất</button>` : ''}</header>
        <main class="qtr-content" id="qtr-content">${/^e\//.test(route) ? A.rpPin() : ''}${main}</main>
        ${dk.length ? `<div class="qtr-save" data-tour-at="savebar" role="region" aria-label="Thay đổi chưa lưu"><span><b>${dk.length}</b> mục có thay đổi chưa lưu: ${dk.map((k) => esc(KEY_NAME[k] || k)).join(', ')}</span><div><button class="qtr-btn ghost" data-a="revert">${IC.undo} Hoàn tác</button><button class="qtr-btn pri" data-a="save">Lưu thay đổi</button></div></div>` : ''}
      </div>`;
  }

  /* ---------------- Các ô nhập ---------------- */
  const fid = (key, path) => key + ':' + JSON.stringify(path);
  /* Xem trước màu nhấn của bé: nút chính, nhãn trên nền nhạt, kèm tỉ lệ tương phản */
  const accPrev = (c) => { const S = A.accentSet(c); return `<div class="qtr-acc" data-accprev><span class="qtr-acc-b" style="background:${S.ac};box-shadow:0 3px 0 ${S.acD}">Học tiếp</span><span class="qtr-acc-t" style="background:${S.acT};color:${S.acI}">Đang chọn</span><small>Tương phản ${S.ratio}:1 (đạt AA)${S.adjusted ? `. Màu gốc quá nhạt, app dùng ${S.ac}` : ''}</small></div>`; };
  const OPTNUM = { 'EARLY.price': 'Trống: giữ giá thường', 'EARLY.priceFull': 'Trống: giữ giá thường' };
  /* Dòng nhỏ dưới ô giá Early bird: trống = giữ giá thường; 0 = MIỄN PHÍ (chữ đỏ); thấp hơn 10% giá thường (thường do gõ nhầm, vd. 1.99) cũng nhắc đỏ */
  const ebHint = (key, k, n) => { const base = k === 'priceFull' ? (A.bundlePlans().find((p) => !p.mentorMonths) || {}).price : (A.coursePlans()[0] || {}).price;
    const bad = n != null && (n === 0 || (base && n < base * 0.1)), t = n == null ? '' : n === 0 ? '0đ = MIỄN PHÍ cho học viên mua trong giờ này' : A.money(n) + (bad ? ', thấp hơn 10% giá thường ' + A.money(base) + ', kiểm tra lại' : base ? ' (giá thường ' + A.money(base) + ')' : '');
    return `<small class="qtr-hint${bad ? ' qtr-bad' : ''}" data-money>${esc(t)}</small>`; };
  function input(key, path, v, k, label) {
    const id = 'f' + Math.random().toString(36).slice(2, 9), al = esc(String(label || k || 'Giá trị')), d = `data-p='${esc(fid(key, path))}' aria-label="${al}"`;
    if (typeof v === 'boolean') return `<label class="qtr-sw"><input type="checkbox" ${d} ${v ? 'checked' : ''}><i></i><span>${esc(label || '')}</span></label>`;
    /* Ô số được để trống (trống ≠ 0): Giá Early bird. Trước đây ô số không xóa trống được, nên giá mặc định 0 thành "tặng miễn phí" mà không gỡ ra được */
    if (OPTNUM[key + '.' + k] && (v === '' || v == null || typeof v === 'number' || typeof v === 'string')) { const n = A.ebNum(v);
      return `<input id="${id}" class="qtr-in num" type="text" inputmode="numeric" ${d} value="${n == null ? '' : n}" placeholder="${esc(OPTNUM[key + '.' + k])}">${ebHint(key, k, n)}`; }
    if (typeof v === 'number') {
      const help = /price|PRICE|Giá/.test(String(k) + (label || '')) ? `<small class="qtr-hint" data-money>${A.money ? esc(A.money(v)) : ''}</small>` : (k === 'rate' || /OFF|DISCOUNT/.test(key) && !path.length) ? `<small class="qtr-hint" data-pct>${Math.round(v * 100)}%</small>` : '';
      return `<input id="${id}" class="qtr-in num" type="number" step="any" ${d} value="${v}">${help}`;
    }
    const s = v == null ? '' : String(v);
    if (k === 'accent' && A.accentSet && (!s || /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(s))) return `<span class="qtr-color"><input type="color" ${d.replace(/aria-label="([^"]*)"/, 'aria-label="$1 (chọn màu)"')} data-c value="${A.accentSet(s).ac}"><input class="qtr-in" ${d} value="${esc(s)}" spellcheck="false" placeholder="Trống: dùng Màu chính"></span>${accPrev(s)}`;
    if (/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(s)) return `<span class="qtr-color"><input type="color" ${d.replace(/aria-label="([^"]*)"/, 'aria-label="$1 (chọn màu)"')} data-c value="${s.length === 4 ? '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3] : s}"><input class="qtr-in" ${d} value="${esc(s)}" spellcheck="false"></span>`;
    if (k === 'img' && key === 'MENTOR_ROOM') return `<div class="qtr-cover qtr-cv-sq" data-sq="1"><div class="qtr-cv-prev">${s ? `<img src="${esc(s)}" alt="Ảnh phòng hiện tại">` : '<span>Chưa có ảnh: hiện số phòng</span>'}</div><div class="qtr-cv-ctl"><input class="qtr-in" ${d} value="${esc(s.startsWith('data:') ? '' : s)}" placeholder="Dán link ảnh (https://…)" spellcheck="false"><label class="qtr-btn ghost sm">Tải ảnh lên<input type="file" accept="image/*" data-cover hidden></label>${s ? '<button type="button" class="qtr-btn ghost sm" data-a="cvclear">Bỏ ảnh</button>' : ''}</div><small class="qtr-hint">Bạn nên dùng ảnh vuông, tốt nhất là ảnh chân dung đã tách nền. App tự thu ảnh còn 320×320.</small></div>`;
    /* Câu gọi thầy (file ghi âm): dán link hoặc tải file lên (lưu thẳng trong nội dung, tối đa 300 KB), Nghe thử, Dùng giọng mặc định */
    if (['callSound', 'turnSound', 'lastSound'].includes(k) && key === 'MENTOR_ROOM') return `<div class="qtr-cover qtr-snd" data-src="${esc(s)}" data-def="assets/mentor/${({ callSound: 'goi-thay', turnSound: 'toi-luot', lastSound: 'goi-cuoi' })[k]}.mp3"><div class="qtr-cv-ctl"><input class="qtr-in" ${d} value="${esc(s.startsWith('data:') ? '' : s)}" placeholder="${s.startsWith('data:') ? 'Đang dùng file đã tải lên' : 'Trống: dùng giọng mặc định'}" spellcheck="false"><label class="qtr-btn ghost sm">Tải file lên<input type="file" accept="audio/*" data-snd hidden></label><button type="button" class="qtr-btn ghost sm" data-a="sndtry">Nghe thử</button>${s ? '<button type="button" class="qtr-btn ghost sm" data-a="sndclear">Dùng giọng mặc định</button>' : ''}</div><small class="qtr-hint">${({ callSound: 'Trang Mentor: phát một lần khi có học viên chờ mà Mentor chưa vào phòng hoặc đang giải lao.', turnSound: 'App học viên: phát một lần khi tới lượt học viên vào phòng.', lastSound: 'App học viên: phát một lần ở lần gọi cuối, khi học viên chưa bấm Vào phòng ở lần trước. Hết lần này, lượt chuyển cho người kế tiếp.' })[k]} Các lần nhắc sau chỉ có tiếng chuông. Bạn nên dùng câu ngắn khoảng 3 đến 5 giây, file mp3 dưới 300 KB.</small></div>`;
    if (k === 'cover') return `<div class="qtr-cover"><div class="qtr-cv-prev">${s ? `<img src="${esc(s)}" alt="Ảnh bìa hiện tại">` : '<span>Đang dùng bìa mặc định theo màu khóa</span>'}</div><div class="qtr-cv-ctl"><input class="qtr-in" ${d} value="${esc(s.startsWith('data:') ? '' : s)}" placeholder="Dán link ảnh (https://…)" spellcheck="false"><label class="qtr-btn ghost sm">Tải ảnh lên<input type="file" accept="image/*" data-cover hidden></label>${s ? '<button type="button" class="qtr-btn ghost sm" data-a="cvclear">Dùng bìa mặc định</button>' : ''}</div><small class="qtr-hint">Tỉ lệ khoảng 3:1, ví dụ 1200×400. Ảnh tải lên được thu nhỏ còn 900×300.</small></div>`;
    { const [EL, EN] = enumOf(key, k);
      if (EL && (EL.includes(s) || (TOURISH(key) && EN))) return `<select class="qtr-in" ${d}>${EL.includes(s) ? '' : '<option value="" selected>Chọn…</option>'}${EL.map((o) => `<option value="${o}" ${o === s ? 'selected' : ''}>${esc(k === 'skill' ? SKILL[o] + ' (' + o + ')' : EN && EN[o] ? EN[o] : o)}</option>`).join('')}</select>`; }
    if (k === 'kind' && KIND[s]) return `<span class="qtr-ro">${esc(KIND[s])}</span>`;
    /* Ngày giờ: bộ chọn của trình duyệt, vẫn lưu dạng năm-tháng-ngày giờ:phút như cũ */
    if (/^\d{4}-\d{2}-\d{2}[ T]\d{1,2}:\d{2}$/.test(s) || (!s && /giờ Việt Nam|năm-tháng-ngày giờ/.test(label || ''))) return `<input type="datetime-local" class="qtr-in qtr-dt" ${d} value="${esc(s.replace(' ', 'T').replace(/T(\d):/, 'T0$1:'))}">`;
    if (/^\d{4}-\d{2}-\d{2}$/.test(s) || (!s && (/năm-tháng-ngày/.test(label || '') || DATEK.includes(key + '.' + path.join('.'))))) return `<input type="date" class="qtr-in qtr-dt" ${d} value="${esc(s)}">`;
    if (s.length > 70 || s.includes('\n') || LONG.includes(k)) return `<textarea class="qtr-in qtr-ta" rows="${Math.min(12, Math.max(2, Math.ceil(s.length / 90) + (s.split('\n').length - 1)))}" ${d}>${esc(s)}</textarea>`;
    return `<input class="qtr-in${k === 'id' ? ' mono' : ''}" ${d} value="${esc(s)}"${k === 'id' ? ' spellcheck="false"' : ''}>`;
  }
  const WIDE = ['p', 'q', 's', 'title', 'name', 'sub', 'band', 'targetName'];
  /* Chuẩn ô nhập (16/12/2026): nhãn ngắn ở trên, phần giải thích trong ngoặc hoặc sau “·” thành chữ gợi ý nhỏ dưới ô,
     các biến {x} = … thành nút bấm chèn vào ô. Chữ nhãn vẫn viết một dòng trong KF/F như cũ. */
  /* Ngày giờ ở trang quản trị viết một kiểu: "15:09 hôm nay", "15:09 14/12", năm khác thì thêm năm; giờ Việt Nam */
  const dtx = (t) => { if (!t) return ''; const w = A.mq.when(t), y = A.mq.vday(t).slice(0, 4); return w.length < 6 ? w + ' hôm nay' : y === A.mq.today().slice(0, 4) ? w : w + '/' + y; };
  const splitLabel = (l) => {
    let s = String(l == null ? '' : l); const vars = [];
    s = s.replace(/\s*[·,;]?\s*\{(\w+)\}\s*=\s*((?:[^,;·{}()]|\([^)]*\))+?)(?=\s*(?:[,;·]\s*\{|[;·]|$))/g, (m, c, d) => { vars.push([c, d.trim()]); return ''; }).trim().replace(/[\s·,;]+$/, '');
    let name = s, hint = '';
    const dot = s.indexOf(' · ');
    if (dot > 0) { name = s.slice(0, dot); hint = s.slice(dot + 3); }
    else { const m = s.match(/^(.{3,}?)\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*$/); if (m) { name = m[1]; hint = m[2]; } }
    if (/^(\{\w+\}[,\s]*)+$/.test(hint)) { hint.replace(/\{(\w+)\}/g, (m, c) => vars.push([c, '{' + c + '}'])); hint = ''; }
    return { name: name.trim(), hint: /^\p{Ll}+[\s,;.]/u.test(hint) ? hint.charAt(0).toUpperCase() + hint.slice(1) : hint, vars };
  };
  const varChips = (vars) => vars.length ? `<div class="qtr-chips qtr-vars"><span>Chèn:</span>${vars.map(([c, d]) => `<button type="button" class="qtr-chip sm qtr-var" data-a="insvar" data-v="{${esc(c)}}" title="Chèn {${esc(c)}}: ${esc(d)}">${esc(d)}</button>`).join('')}</div>` : '';
  /* Nhóm ô trên các trang dài: [tiêu đề nhóm, các ô, lời ngắn dưới tiêu đề] */
  /* Ô của một khóa dữ liệu nhưng sửa ở trang khác (cho đúng chỗ người dùng tìm): ẩn ở trang gốc */
  const MOVED = { RULES: ['selling', 'googleOn', 'demoAccount', 'demoAll', 'demoNames'] };
  const FGROUPS = {
    UPSELL: [['Nâng lên Trọn bộ', ['on', 'off', 'hours', 'until', 'label', 'text', 'textEarly', 'btn'], 'Đây là thẻ mời ở trang Khóa học cho học viên có khóa lẻ còn hạn. Giá bằng giá Trọn bộ trừ số tiền đã trả.'], ['Gợi ý khóa học tiếp', ['recoOn', 'reco', 'recoMax', 'recoLabel', 'recoWhy', 'recoWhyPick'], 'Khóa gợi ý có nhãn trên sơ đồ lộ trình (trang Khóa học, tab kỳ thi).']],
    GOAL: [['Bán theo tháng', ['mOn', 'mPacks', 'mPrice', 'mStep', 'mMaxOff', 'mMax', 'mMarks', 'mStart', 'mHpdCap', 'mName', 'mSub'], 'App lấy giá 1 tháng nhân với số tháng, rồi giảm dần theo mỗi tháng thêm cho tới mức tối đa và làm tròn tới nghìn đồng. Ví dụ, với giá 199.000đ và mức giảm 4% mỗi tháng thêm, 3 tháng là 549.000đ, 6 tháng là 955.000đ, 12 tháng là 1.337.000đ. Ưu đãi theo đợt thì đặt ở mục Chiến dịch ưu đãi. Ô Kỳ thi chung một học phí quyết định mua một gói thì học được những kỳ thi nào: đang là VSTEP, APTIS. Muốn gộp TOEIC thì thêm TOEIC vào ô này. Giá lấy theo kỳ thi đứng đầu.'], ['Chữ đầu trang', ['tabName', 'title', 'intro'], 'Trang Khóa học chỉ bán theo mục tiêu nên tab Tư vấn đạt mục tiêu luôn hiện.'], ['Câu hỏi', ['q', 'hint', 'whenWeeks', 'whenDate', 'whenNone', 'hpdOptions', 'paceOptions', 'paceWhy', 'paceNeed', 'focusOptions', 'ladders', 'goals', 'askUpPct'], 'Các mức trình độ và đầu ra của từng kỳ thi. Mã phải trùng với ô Trình độ (target) của khóa. Nếu bạn không điền cho một kỳ thi, app tự lấy từ lộ trình.'], ['Cách tính giờ', ['hoursPerSession', 'hoursPerMock', 'mocksB1', 'mocksB2', 'mocksOther', 'daysPerWeek', 'bufferWeeks', 'advMaxH', 'advMinWeeks', 'advRushWeeks', 'noMock'], 'Số giờ cần bằng số bài × giờ mỗi bài, cộng với số đề × giờ mỗi đề. Số tuần bằng số giờ cần chia cho số giờ học mỗi tuần.'], ['Lớp có giáo viên (Cấp tốc)', ['classes', 'classPerWeek', 'classWaitWeeks'], 'Học phí lớp tính bằng đồng; 0 = hiện "Được tư vấn".'], ['Khả năng đạt', ['odds'], 'Đây là ước tính, không phải cam kết. Mức gốc (base) tính cho người tự học trên app, học đủ số giờ app gợi ý và lên 1 bậc.'], ['Cách rút ngắn (addon)', ['addons', 'order', 'auto', 'autoTo'], 'Mỗi mục: gain = % cộng thêm, cut = phần giờ tự học giảm (0.05 = 5%), soon = chưa có trên app.'], ['Chữ kết quả', ['text']], ['Bài kiểm tra đầu vào', ['test'], 'Học viên làm bài kiểm tra ngay trong trang. Mỗi kỳ thi nên có từ 2 đề để học viên làm lại không bị trùng. Ô cut là các mốc % câu đúng, dưới mốc 1 là bậc 1, dưới mốc 2 là bậc 2, còn lại là bậc 3.']],
    EARLY: [['Thời gian', ['on', 'start', 'hours'], 'Đến giờ bắt đầu, dải ưu đãi tự hiện trong app và trên website. Hết giờ, dải này tự ẩn.'], ['Bán theo tháng', ['moPct', 'textMo', 'btnMo'], 'Khi đang bán theo tháng, Early bird là % giảm cho mọi gói tháng. Hai ô giá Khóa lẻ và Trọn bộ bên dưới không dùng tới.'], ['Giá ưu đãi (bán theo khóa cũ)', ['price', 'priceFull'], 'Chỉ áp khi mua mới. Không áp cho gói có Mentor, gia hạn, nâng cấp.'], ['Chữ trên dải ưu đãi', ['label', 'title', 'text', 'btn']]]
  };
  /* Xem trước ngay trên trang sửa: vẽ đúng thành phần của app với nội dung đang sửa */
  const pvNote = (t) => `<p class="qtr-help qtr-camp-w">${icon.bell(16)} <span>${t}</span></p>`, laNgay = (x) => { const t = String(x || '').trim(), d = new Date(t + 'T00:00:00Z'); return /^\d{4}-\d{2}-\d{2}$/.test(t) && !isNaN(d) && d.toISOString().slice(0, 10) === t; }, ngay = (x) => String(x).trim().split('-').reverse().join('/');
  /* Bảng giá từng số tháng khi chiến dịch đang chạy, cạnh giá thường; kèm lời nhắc khi nhập sai hoặc ưu đãi không thấp hơn giá thường */
  const campPv = (c, i) => { const G = W.GOAL || {}, C0 = A.CAMPS, mx = A.goalMonthMax(G), out = [], hn = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10), okD = laNgay(c.from) && laNgay(c.to) && c.from.trim() <= c.to.trim();
    if (!okD) out.push(pvNote('Ngày bắt đầu hoặc kết thúc chưa đúng nên chiến dịch này không chạy. Bạn viết theo dạng năm-tháng-ngày, ví dụ 2027-01-01, ngày kết thúc không sớm hơn ngày bắt đầu.'));
    const mk = A.campMarks(c); if (!mk.length) out.push(pvNote('Chưa có mốc số tháng nào.')); if (mk.some((m) => m > mx)) out.push(pvNote(`Khách chỉ chọn được tới ${mx} tháng nên mốc dài hơn không dùng tới.`));
    if (+c.pct > 90) out.push(pvNote('App chỉ giảm tới 90%.'));
    const EX = A.examList().filter((e) => (G.mPrice || {})[e] && (!String(c.exams || '').trim() || String(c.exams).toUpperCase().split(/[\s,;]+/).includes(e.toUpperCase()))); let tb = '';
    if (!EX.length) out.push(pvNote('Không có kỳ thi nào khớp ô kỳ thi.'));
    try { A.CAMPS = [Object.assign({}, c, { on: true, from: '2000-01-01', to: '2099-12-31' })];
      const R = Array.from({ length: mx }, (_, k) => k + 1), q = (n, e) => A.goalMonthPrice(G, n, e), kho = EX.map((e) => [e, mk.filter((m) => m <= mx && !q(m, e).camp)]).filter((x) => x[1].length && +c.pct > 0);
      if (!(+c.pct > 0)) out.push(pvNote('Ô giảm % còn trống nên chưa có ưu đãi.'));
      kho.forEach((x) => out.push(pvNote(`${esc(x[0])}: mốc ${x[1].join(', ')} tháng tính ra không thấp hơn giá thường nên app giữ giá thường.`)));
      const nang = EX.filter((e) => mk.some((m) => m <= mx && q(m, e).camp && q(m, e).price < q(m, e).was * 0.5)); if (nang.length) out.push(pvNote(`${esc(nang.join(', '))}: có mốc giảm quá 50% so với giá đang bán. Quy định khuyến mại giới hạn ở 50%, bạn kiểm lại trước khi bật.`));
      if (EX.length) tb = `<div class="qtr-tbl-wrap"><table class="qtr-tbl"><thead><tr><th>Số tháng</th>${EX.map((e) => `<th>${esc(e)}</th>`).join('')}</tr></thead><tbody>${R.map((n) => `<tr><td>${n} tháng</td>${EX.map((e) => { const p = q(n, e); return `<td>${p.camp ? `<s class="qtr-mute">${A.money(p.was)}</s> <b>${A.money(p.price)}</b> <span class="tag er-t-red">Ưu đãi</span>` : A.money(p.price)}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`;
    } finally { A.CAMPS = C0; }
    const st = !okD ? '' : c.on === false ? 'Đang tắt' : hn < c.from.trim() ? 'Sẽ tự chạy từ ' + ngay(c.from) : hn > c.to.trim() ? 'Đã hết hạn' : 'Đang trong thời gian chạy';
    return `<div class="qtr-camp"><h4>${esc(c.name || 'Chiến dịch ' + (i + 1))}${st ? ` <span class="tag ${st[0] === 'Đ' && /chạy/.test(st) ? 'er-t-grn' : 't-gray'}">${esc(st)}</span>` : ''}</h4>${okD ? `<p class="qtr-mute">Từ 0:00 ngày ${ngay(c.from)} tới hết ngày ${ngay(c.to)}, giờ Việt Nam.</p>` : ''}${out.join('')}${tb}</div>`; };
  const FPREVIEW = {
    CAMPS: () => { const L = (W.CAMPS || []).filter(Boolean); return L.length ? L.map(campPv).join('') : '<p class="qtr-mute">Chưa có chiến dịch nào. Bấm Thêm chiến dịch để bắt đầu.</p>'; },
    MENTOR_UNITS: () => { const U0 = W.MENTOR_UNITS || {}, K = [['day', 'ngày'], ['week', 'tuần'], ['month', 'tháng']].filter((k) => U0[k[0]] && U0[k[0]].on !== false && +U0[k[0]].price > 0);
      return K.length ? `<div class="qtr-stats">${K.map(([k, t]) => { const X = U0[k], mx = A.unitMax(X), N = [...new Set([1, 2, 3, 5, mx])].filter((n) => n <= mx); return `<div class="qtr-stat"><small>Theo ${t}${X.tam ? ', giá tạm' : ''}</small>${N.map((n) => `<span>${n} ${t}: <b>${A.money(A.unitPrice(X, n))}</b></span>`).join('<br>')}</div>`; }).join('')}</div>` : '<p class="qtr-mute">Chưa bật cách mua nào nên học viên không thấy Mentor để mua.</p>'; },
    EARLY: () => { if (!A.earlyBanner || !A.earlyStart) return ''; const E0 = A.EARLY, P0 = A.priceAt, t0 = A.earlyStart((W.EARLY || {}).start);
      try { A.EARLY = Object.assign({}, W.EARLY, { on: true }); A.priceAt = isNaN(t0) ? Date.now() : t0 + 1000; if (isNaN(t0)) A.EARLY.start = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 16).replace('T', ' '); const h = A.earlyBanner(), W0 = W.EARLY || {}, pr = A.ebNum(W0.price), pf = A.ebNum(W0.priceFull), zero = [[pr, 'Khóa lẻ'], [pf, 'Trọn bộ']].filter((x) => x[0] === 0).map((x) => x[1]);
        /* Giá 0 = tặng miễn phí: nhắc rõ ngay trên khung xem trước để không vô tình xuất bản 0đ */
        const note = (t) => `<div class="exp-note bad" role="alert"><span class="exp-ic" aria-hidden="true">${icon.bell(20)}</span><p>${t}</p></div>`;
        const warn = zero.length ? note(`Đang để giá ${zero.join(' và ')} là 0đ nên học viên sẽ nhận khóa miễn phí trong khung giờ này. Nếu không muốn giảm, bạn bấm Giữ giá thường.`) : '';
        if (A.monthsOn()) { if (!(+W0.moPct > 0)) return (W0.on ? note('Early bird đang bật nhưng ô Giảm % còn trống nên gói tháng chưa có ưu đãi và dải Early bird chưa hiện.') : '') + '<p class="qtr-mute">Điền giờ bắt đầu, số giờ và ô Giảm % để xem trước.</p>'; return h ? h.replace(/data-admat="[^"]*"/g, '') : '<p class="qtr-mute">Điền giờ bắt đầu và số giờ để xem trước.</p>'; }
        if (pr == null && pf == null) return (W0.on ? note('Đang bật nhưng chưa điền giá nào: không có ưu đãi, dải Early bird không hiện.') : '') + '<p class="qtr-mute">Điền giờ bắt đầu, số giờ và ít nhất một ô giá để xem trước.</p>';
        return h ? warn + h.replace(/data-admat="[^"]*"/g, '') : '<p class="qtr-mute">Điền giờ bắt đầu và số giờ để xem trước.</p>'; }
      finally { A.EARLY = E0; A.priceAt = P0; } }
  };
  const DATEK = ['UPSELL.until'];
  /* Chọn nhanh số giờ cho các ô thời lượng */
  const QUICK = { 'DISPLAY.uiZoom': [[90, 'Gọn (90%)'], [100, 'Cỡ gốc (100%)']], 'EARLY.hours': [[24, '1 ngày'], [48, '2 ngày'], [72, '3 ngày']], 'EARLY.price': [['', 'Giữ giá thường']], 'EARLY.priceFull': [['', 'Giữ giá thường']], 'UPSELL.hours': [[24, '1 ngày'], [48, '2 ngày'], [72, '3 ngày']] };
  /* Ô danh sách mã khóa (cách nhau dấu phẩy): bấm chip tên khóa để chọn/bỏ, ô chữ vẫn sửa tay được */
  const CODES = { 'UPSELL.reco': () => (A.COURSES || []).map((c) => [c.id, A.courseName(c)]) };
  const codePick = (key, path, v) => { const f = CODES[key + '.' + path.join('.')]; if (!f) return ''; const on = String(v || '').split(',').map((x) => x.trim()).filter(Boolean);
    return `<div class="qtr-chips qtr-vars">${f().map(([c, n]) => `<button type="button" class="qtr-chip sm qtr-var" data-a="togcode" data-c="${esc(c)}" aria-pressed="${on.includes(c)}">${esc(n)}</button>`).join('')}</div>`; };
  const quick = (key, path, v) => { const Q = QUICK[key + '.' + path.join('.')]; return Q ? `<div class="qtr-chips qtr-vars">${Q.map(([n, t]) => `<button type="button" class="qtr-chip sm qtr-var" data-a="setnum" data-n="${n}" aria-pressed="${String(v == null ? '' : v) === String(n)}">${t}</button>`).join('')}</div>` : ''; };
  const field = (key, path, k, v, label) => { const L = typeof v === 'boolean' ? { name: label, hint: '', vars: [] } : splitLabel(label);
    return `<div class="qtr-f${typeof v === 'boolean' ? ' sw' : ''}${typeof v === 'string' && ((WIDE.includes(k) && v.length > 36) || L.vars.length || CODES[key + '.' + path.join('.')]) ? ' wide' : ''}"><label>${typeof v === 'boolean' ? '' : esc(L.name)}</label>${input(key, path, v, k, label)}${quick(key, path, v)}${codePick(key, path, v)}${L.hint ? `<small class="qtr-hint">${esc(L.hint)}</small>` : ''}${varChips(L.vars)}${k === 'id' ? `<small class="qtr-hint">${/^GUIDEBOOK/.test(key) ? 'App dùng mã này cho link và tên ảnh chụp nên bạn không nên đổi.' : 'App dùng mã này để lưu tiến độ của học viên nên bạn không nên đổi.'}</small>` : ''}</div>`; };

  /* Danh sách giá trị đơn (mỗi dòng một mục) */
  function scalarList(key, path, arr, label) {
    const ap = esc(JSON.stringify(path)), ty = typeof (arr[0] == null ? '' : arr[0]);
    return `<div class="qtr-list" data-key="${key}" data-path='${ap}'>${arr.map((v, i) => `<div class="qtr-li"><span class="qtr-n">${i + 1}</span>${input(key, path.concat(i), v, '', label)}<span class="qtr-acts">${rowActs(i, arr.length)}</span></div>`).join('')}
      <button class="qtr-btn ghost sm" data-a="add" data-t="${ty}">${IC.plus} Thêm dòng</button></div>`;
  }
  const rowActs = (i, n) => `<button class="qtr-ib" data-a="up" data-i="${i}" ${i ? '' : 'disabled'} aria-label="Lên">${IC.up}</button><button class="qtr-ib" data-a="down" data-i="${i}" ${i < n - 1 ? '' : 'disabled'} aria-label="Xuống">${IC.down}</button><button class="qtr-ib" data-a="dup" data-i="${i}" aria-label="Nhân bản">${IC.copy}</button><button class="qtr-ib danger" data-a="del" data-i="${i}" aria-label="Xóa">${IC.trash}</button>`;

  /* Phương án + đáp án đúng (dạng câu trắc nghiệm) */
  function answers(key, path, opts, aPath, a) {
    return `<div class="qtr-f wide"><label>Phương án <small>· chọn ô tròn ở phương án đúng</small></label><div class="qtr-list qtr-opts" data-key="${key}" data-path='${esc(JSON.stringify(path))}'>${opts.map((o, i) => `<div class="qtr-li"><label class="qtr-rad" title="Đáp án đúng"><input type="radio" name="r${esc(JSON.stringify(aPath))}" data-ans='${esc(fid(key, aPath))}' value="${i}" ${a === i ? 'checked' : ''}><span>${'ABCDEFGH'[i]}</span></label>${input(key, path.concat(i), o, '', '')}<span class="qtr-acts">${rowActs(i, opts.length)}</span></div>`).join('')}<button class="qtr-btn ghost sm" data-a="add" data-t="string">${IC.plus} Thêm phương án</button></div></div>`;
  }

  /* Bảng các mục con (mảng đối tượng / bộ giá trị) */
  function table(key, path, arr, opt = {}) {
    const lab = arr.length && Array.isArray(arr[0]) ? tupleLabels(key, path.concat(0)) : null;
    const inlineTuple = arr.length && Array.isArray(arr[0]) && arr.every((r) => Array.isArray(r) && r.every(isScalar)) && arr[0].length <= 4;
    const sec = !path.length ? SEC[key] : null;
    let cols = opt.cols || (sec && sec.cols);
    const objs = arr.length && !Array.isArray(arr[0]) && typeof arr[0] === 'object';
    if (!cols && objs) cols = Object.keys(arr[0]).filter((k) => isScalar(arr[0][k])).slice(0, 4);
    if (cols && objs && /^(id|key|code|k)$/.test(cols[0])) { const nm = cols.find((c) => /^(name|title|short)$/.test(c)); if (nm) cols = [nm].concat(cols.filter((c) => c !== nm && c !== cols[0]), cols[0]); } /* tên đọc được đứng đầu, mã máy xuống cuối */
    const ap = esc(JSON.stringify(path)), fq = (filt[fid(key, path)] || '').toLowerCase();
    const rows = arr.map((r, i) => [r, i]).filter(([r]) => !fq || JSON.stringify(r).toLowerCase().includes(fq)), P = A.pager(fid(key, path), rows, { admin: true, key: fq });
    const discs = sec && sec.disc ? [...new Set(arr.map((r) => r[sec.disc]))] : (objs && arr[0].kind ? [...new Set(arr.map((r) => r.kind))] : null);
    const head = inlineTuple ? (lab || arr[0].map((x, i) => 'Cột ' + (i + 1))).slice(0, arr[0].length) : objs ? cols.map((c) => fieldLabel(key, path.concat(0), c)) : [lab ? lab[0] : 'Nội dung'];
    const addBtn = discs && discs.length > 1 ? `<div class="qtr-add"><span>Thêm:</span>${discs.map((d) => `<button class="qtr-btn ghost sm" data-a="add" data-from="${esc(d)}">${IC.plus} ${esc((sec && sec.disc === 'skill' ? SKILL[d] : KIND[d]) || d)}</button>`).join('')}</div>` : `<button class="qtr-btn ghost sm" data-a="add">${IC.plus} Thêm ${esc(opt.one || (sec && sec.one) || 'mục')}</button>`;
    const searchBox = arr.length > 8 ? `<label class="qtr-tsearch">${IC.search}<input data-filt='${esc(fid(key, path))}' placeholder="Lọc ${arr.length} mục…" value="${esc(filt[fid(key, path)] || '')}"></label>` : '';
    const cell = (r, c) => { const v = r[c]; if (c === 'skill') return SKILL[v] || v; if (c === 'kind') return KIND[v] || v; if (TOURISH(key) && enumOf(key, c)[1]) return enumOf(key, c)[1][v] || v; if (typeof v === 'boolean') return v ? SVG('<path d="M5 12l5 5L20 7"/>', 16) : '–'; if (typeof v === 'number' && /price/i.test(c)) return A.money(v) + (key === 'APP_PLANS' && r.priceBy ? Object.keys(r.priceBy).filter((e) => r.priceBy[e] !== '' && r.priceBy[e] != null).map((e) => ' · ' + e + ' ' + A.money(+r.priceBy[e])).join('') : ''); if (c === 'a' && typeof v === 'number') return 'ABCDEFGH'[v] || v; return v == null ? '' : String(v).slice(0, 80); };
    return `<div class="qtr-tbl-wrap" data-key="${key}" data-path='${ap}' data-pgl="${esc(fid(key, path))}"><div class="qtr-tbar"${path.length ? '' : ' data-tour-at="ed-add"'}>${searchBox}<span class="qtr-cnt">${rows.length}${fq ? '/' + arr.length : ''} mục</span>${addBtn}</div>
      <div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl"><thead><tr><th class="n">#</th>${head.map((h) => `<th>${esc(h)}</th>`).join('')}<th class="act"><span class="vh">Thao tác</span></th></tr></thead><tbody>
      ${P.rows.map(([r, i], ri) => {
        const link = enc(key, path.concat(i));
        const cells = inlineTuple ? r.map((v, j) => `<td>${input(key, path.concat(i, j), v, '', head[j])}</td>`).join('') : objs ? cols.map((c, j) => `<td>${j === 0 ? `<a href="${link}">${esc(cell(r, c)) || '<i class="qtr-mute">(trống)</i>'}</a>` : typeof r[c] === 'boolean' ? cell(r, c) : esc(cell(r, c))}</td>`).join('') : `<td><a href="${link}">${esc(titleOf(r, i))}</a></td>`;
        return `<tr${!ri && !path.length ? ' data-tour-at="ed-row"' : ''}><td class="n">${i + 1}</td>${cells}<td class="act">${inlineTuple ? '' : `<a class="qtr-ib" href="${link}" aria-label="Sửa">${IC.edit}</a>`}${rowActs(i, arr.length)}</td></tr>`;
      }).join('') || `<tr><td colspan="${head.length + 2}" class="qtr-empty">${fq ? 'Không có mục nào khớp chữ lọc.' : 'Chưa có mục nào.'}</td></tr>`}</tbody></table></div>${P.html}</div>`;
  }

  /* Map: khóa → giá trị */
  function mapView(key, path, obj) {
    const ks = Object.keys(obj), vals = Object.values(obj), fixed = fixedKeys(key, path), ap = esc(JSON.stringify(path));
    const scal = vals.every(isScalar), strList = vals.every((v) => Array.isArray(v) && v.every((x) => typeof x === 'string'));
    const addK = fixed ? '' : `<div class="qtr-addkey"><input class="qtr-in" placeholder="Khóa mới" data-newkey aria-label="Khóa mới"><button class="qtr-btn ghost sm" data-a="addkey">${IC.plus} Thêm</button></div>`;
    if (scal) return `<div class="qtr-tbl-wrap" data-key="${key}" data-path='${ap}'><div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl"><thead><tr><th>Khóa</th><th>Giá trị</th><th class="act"></th></tr></thead><tbody>${ks.map((k) => `<tr><td><b>${esc(keyLabel(key, path, k))}</b></td><td>${input(key, path.concat(k), obj[k], k, k)}</td><td class="act">${fixed ? '' : `<button class="qtr-ib danger" data-a="delkey" data-k="${esc(k)}" aria-label="Xóa">${IC.trash}</button>`}</td></tr>`).join('')}</tbody></table></div>${addK}</div>`;
    if (strList && (match('BUDDIES.*.lines', pat(key, path)) || match('BUBBLES.*', pat(key, path)))) return `<div class="qtr-groups">${ks.map((k) => `<details class="qtr-grp" ${ks.length < 4 ? 'open' : ''}><summary><b>${esc(keyLabel(key, path, k))}</b><span class="qtr-cnt">${obj[k].length} câu</span></summary>${scalarList(key, path.concat(k), obj[k], '')}</details>`).join('')}</div>`;
    const cols = vals[0] && typeof vals[0] === 'object' && !Array.isArray(vals[0]) ? Object.keys(vals[0]).filter((c) => isScalar(vals[0][c])).slice(0, 3) : [];
    const sec = !path.length ? SEC[key] : null; const C = (sec && sec.cols) || cols;
    return `<div class="qtr-tbl-wrap" data-key="${key}" data-path='${ap}'><div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl"><thead><tr><th>Mục</th>${C.map((c) => `<th>${esc(key === 'EXAMS' && c === 'on' ? 'Hiện trên app, trang bán' : F[c] || c)}</th>`).join('')}${C.length ? '' : '<th>Tóm tắt</th>'}<th class="act"></th></tr></thead><tbody>${ks.map((k) => { const v = obj[k], link = enc(key, path.concat(k)); return `<tr><td><a href="${link}"><b>${esc(keyLabel(key, path, k))}</b></a></td>${C.length ? C.map((c) => `<td>${typeof v[c] === 'boolean' ? input(key, path.concat(k, c), v[c], c, '').replace(/aria-label="[^"]*"/, `aria-label="${esc(keyLabel(key, path, k) + ': ' + (key === 'EXAMS' ? 'đang hiện trên app và trang bán' : F[c] || c))}"`) : /^#[0-9a-f]{6}$/i.test(v[c]) ? `<span class="qtr-sw-c" style="--c:${esc(v[c])}" title="${esc(v[c])}"></span>` : esc(c === 'price' ? A.money(v[c]) : v[c] == null ? '' : String(v[c]).slice(0, 80))}</td>`).join('') : `<td class="qtr-mute">${Array.isArray(v) ? v.length + ' mục' : esc(titleOf(v, 0))}</td>`}<td class="act"><a class="qtr-ib" href="${link}" aria-label="Sửa">${IC.edit}</a>${fixed ? '' : `<button class="qtr-ib danger" data-a="delkey" data-k="${esc(k)}" aria-label="Xóa">${IC.trash}</button>`}</td></tr>`; }).join('')}</tbody></table></div>${addK}</div>`;
  }

  /* Form cho một đối tượng hoặc bộ giá trị */
  function form(key, path, v) {
    const tuple = Array.isArray(v), lab = tuple ? tupleLabels(key, path) : null;
    const entries = (tuple ? v.map((x, i) => [i, x, (lab && lab[i]) || 'Mục ' + (i + 1)]) : Object.keys(v).map((k) => [k, v[k], fieldLabel(key, path, k)])).filter((e) => !(MOVED[key + (path.length ? '.' + path.join('.') : '')] || []).includes(e[0]));
    const optE = entries.find((e) => Array.isArray(e[1]) && e[1].every((x) => typeof x === 'string') && (e[0] === 'opts' || e[2] === 'Phương án'));
    const ansE = optE && entries.find((e) => typeof e[1] === 'number' && (e[0] === 'a' || e[2] === 'Đáp án đúng'));
    const simple = [], complex = [];
    entries.forEach((e) => { if (e === ansE) return; if (e === optE) complex.unshift(['__ans', e]); else if (isScalar(e[1])) simple.push(e); else complex.push(e); });
    /* Trang có chia nhóm (FGROUPS): mỗi nhóm một thẻ có tiêu đề, ô còn lại vào thẻ cuối */
    if (!path.length && FGROUPS[key]) {
      const used = new Set(); let g = '';
      FGROUPS[key].forEach(([t, ks, note]) => { const L = ks.map((k) => simple.find((e) => e[0] === k)).filter(Boolean); L.forEach((e) => used.add(e[0]));
        /* bộ giá trị nhỏ (vd Giá 1 tháng từng kỳ thi) ghi trong nhóm thì hiện ngay đầu thẻ, không để rơi xuống cuối trang */
        const sub = ks.map((k) => { const i = complex.findIndex((e) => e[0] === k && e[1] && !Array.isArray(e[1]) && Object.values(e[1]).every(isScalar)); return i < 0 ? null : complex.splice(i, 1)[0]; }).filter(Boolean).map(([k, x, l]) => `<p class="qtr-help" style="margin:4px 0 8px"><b>${esc(l)}</b></p><div class="qtr-grid" style="margin-bottom:18px">${Object.keys(x).map((kk) => field(key, path.concat(k, kk), kk, x[kk], fieldLabel(key, path.concat(k), kk))).join('')}</div>`).join('');
        if (L.length) g += `<section class="qtr-card qtr-fg"><h3>${esc(t)}</h3>${note ? `<p class="qtr-help">${esc(note)}</p>` : ''}${sub}<div class="qtr-grid">${L.map(([k, x, l]) => field(key, path.concat(k), k, x, l)).join('')}</div></section>`; });
      const rest = simple.filter((e) => !used.has(e[0])); simple.length = 0; simple.push(...rest);
      if (FPREVIEW[key]) g += `<section class="qtr-card qtr-fg"><h3>Xem trước</h3><div class="qtr-fpv" data-fpv="${key}">${FPREVIEW[key]()}</div></section>`;
      complex.unshift(['__pre', g]);
    }
    let tech = '';
    if (key === 'MENTOR_ROOM' && !path.length) { /* việc hay sửa (giờ, ngày, phòng) lên đầu; địa chỉ máy chủ, Zoom xuống mục Kỹ thuật gập sẵn */
      const TK = ['api', 'zoomVer', 'zoomW', 'zoomTrim', 'autoAV', 'autoAdmit'], tl = simple.filter((e) => TK.includes(e[0])), rest = simple.filter((e) => !TK.includes(e[0])); simple.length = 0; simple.push(...rest);
      if (tl.length) tech = `<details class="qtr-card qtr-mqtext"><summary><h3 style="display:inline">Kỹ thuật: máy chủ và Zoom</h3> <span class="qtr-mute">(người cài đặt mới cần sửa)</span></summary><div class="qtr-grid">${tl.map(([k, x, l]) => field(key, path.concat(k), k, x, l)).join('')}</div></details>`;
      const up = ['slots', 'days', 'rooms'], U = complex.filter((e) => up.includes(e[0])), D = complex.filter((e) => !up.includes(e[0])); complex.length = 0; complex.push(...U.sort((a, b) => up.indexOf(a[0]) - up.indexOf(b[0])), ['__simple'], ...D);
    }
    let h = '', simpleH = simple.length ? `<section class="qtr-card"${key === 'MENTOR_ROOM' && !path.length ? ' data-tour-at="mq-cfg"' : ''}><div class="qtr-grid">${simple.map(([k, x, l]) => field(key, path.concat(k), k, x, l)).join('')}</div></section>` : '';
    if (!complex.some((e) => e[0] === '__simple')) h = simpleH;
    if (complex[0] && complex[0][0] === '__pre') h = complex.shift()[1] + h;
    complex.forEach((e) => {
      if (e[0] === '__simple') { h += simpleH; return; }
      if (e[0] === '__ans') { const [k, x] = e[1]; h += `<section class="qtr-card">${answers(key, path.concat(k), x, path.concat(ansE[0]), ansE[1])}</section>`; return; }
      const [k, x, l] = e, p2 = path.concat(k);
      /* Ngày trực Mentor: ô tích Thứ 2 … Chủ nhật thay cho nhập số 0–6 */
      if (key === 'MENTOR_ROOM' && !path.length && k === 'days' && Array.isArray(x)) { const on = x.map(Number); h += `<section class="qtr-card" data-tour-at="mq-days"><h3>Ngày trực trong tuần</h3><div class="qtr-days" role="group" aria-label="Ngày trực trong tuần">${[1, 2, 3, 4, 5, 6, 0].map((n) => `<label class="qtr-day"><input type="checkbox" data-mqday="${n}" ${on.includes(n) ? 'checked' : ''}><span>${n ? 'Thứ ' + (n + 1) : 'Chủ nhật'}</span></label>`).join('')}</div><p class="qtr-mute">Bỏ tích hết = trực mọi ngày.</p></section>`; return; }
      if ((key === 'MENTOR_ROOM' || key === 'AFI') && !path.length && k === 'text' && x && typeof x === 'object') { h += `<details class="qtr-card qtr-mqtext" data-tour-at="mq-text"><summary><h3 style="display:inline">${key === 'AFI' ? 'Chữ trên trang' : esc(l)}</h3> <span class="qtr-mute">(${Object.keys(x).length} dòng chữ ${key === 'AFI' ? 'thành viên thấy; {clb}, {thang}, {han}... là chỗ app tự điền' : 'trên trang Hỏi Mentor, hộp hỏi nhanh và thanh báo đến lượt; {n}, {time}, {room}... là chỗ app tự điền'})</span></summary><div class="qtr-grid">${Object.keys(x).map((kk) => field(key, p2.concat(kk), kk, x[kk], fieldLabel(key, p2, kk))).join('')}</div></details>`; return; }
      if (Array.isArray(x) && (!x.length || x.every(isScalar))) h += `<section class="qtr-card"><h3>${esc(l)}</h3>${scalarList(key, p2, x, l)}</section>`;
      else if (Array.isArray(x)) h += `<section class="qtr-card"><h3>${esc(l)}</h3>${table(key, p2, x)}</section>`;
      else if (isMap(key, p2)) h += `<section class="qtr-card"><h3>${esc(l)}</h3>${mapView(key, p2, x)}</section>`;
      else if (Object.values(x).every(isScalar)) h += `<section class="qtr-card"><h3>${esc(l)}</h3><div class="qtr-grid">${Object.keys(x).map((kk) => field(key, p2.concat(kk), kk, x[kk], fieldLabel(key, p2, kk))).join('')}</div></section>`;
      else h += `<a class="qtr-card qtr-link" href="${enc(key, p2)}"><div><h3>${esc(l)}</h3><p class="qtr-mute">${esc(summary(x))}</p></div>${IC.chev}</a>`;
    });
    return h + tech;
  }
  const summary = (x) => Object.keys(x).map((k) => (F[k] || k) + (Array.isArray(x[k]) ? ' (' + x[k].length + ')' : '')).join(' · ');

  /* Một nút dữ liệu bất kỳ */
  function node(key, path) {
    const v = get(key, path);
    if (v === undefined) return `<section class="qtr-card"><p>Không tìm thấy mục này. Có thể nó vừa bị xóa.</p><a class="qtr-btn ghost" href="${enc(key, [])}">Về danh sách</a></section>`;
    if (isScalar(v)) return `<section class="qtr-card"><div class="qtr-grid one">${field(key, path, path.length ? path[path.length - 1] : key, v, path.length ? fieldLabel(key, path.slice(0, -1), path[path.length - 1]) : (KEY_NAME[key] || key))}</div>${KEY_HELP[key] ? `<p class="qtr-help">${esc(KEY_HELP[key])}</p>` : ''}</section>`;
    if (Array.isArray(v) && (!v.length || v.every(isScalar))) return `<section class="qtr-card">${scalarList(key, path, v, '')}</section>`;
    if (Array.isArray(v) && !(path.length && typeof path[path.length - 1] === 'number' && tupleLabels(key, path))) return `<section class="qtr-card flush">${table(key, path, v)}</section>`;
    if (isMap(key, path)) return `<section class="qtr-card flush">${mapView(key, path, v)}</section>`;
    return form(key, path, v);
  }

  function crumbs(key, path) {
    const sec = secOfKey(key), cx = ctxOf();
    let items, from = 0;
    if (cx) { /* trang con của khóa / module / trang gộp: đường dẫn đi qua mục đó, rồi thẻ đang mở */
      items = [[SEC[cx.menu] ? SEC[cx.menu].g : cx.g, null]].concat(cx.chain);
      if (cx.tabs && cx.act >= 0) items.push([cx.tabs[cx.act][0], cx.tabs[cx.act][1]]);
      if (key === 'COURSE_INFO' || key === 'COURSES' || key === 'MODULES') from = 1; /* bước đầu (khóa / module) đã có ở trên */
      if (sec && sec.keys && !(cx.tabs && cx.tabs[cx.act] && cx.tabs[cx.act][2] === key)) items.push([KEY_NAME[key] || key, enc(key, [])]);
    } else {
      items = [[sec ? sec.g : '', null], [sec && sec.keys ? sec.name : KEY_NAME[key] || key, sec && sec.keys ? secHref(sec.id) : enc(key, [])]];
      if (sec && sec.keys) items.push([KEY_NAME[key] || key, enc(key, [])]);
    }
    path.forEach((s, i) => { if (i >= from) items.push([crumbLabel(key, path, i), enc(key, path.slice(0, i + 1))]); });
    return crumbHtml(items);
  }
  function editPage(key, path) {
    const sec = secOfKey(key), v = get(key, path), last = path[path.length - 1], par = path.length ? get(key, path.slice(0, -1)) : null;
    const isItem = typeof last === 'number' && Array.isArray(par);
    const title = path.length ? crumbLabel(key, path, path.length - 1) : KEY_NAME[key] || key;
    const st = draftKeys().includes(key) ? '<span class="qtr-tag amb">Bản nháp</span>' : key in PUB ? '<span class="qtr-tag grn">Đã xuất bản</span>' : '<span class="qtr-tag">Nội dung gốc</span>';
    const sib = isItem ? `<div class="qtr-sib">${last > 0 ? `<a class="qtr-btn ghost sm" href="${enc(key, path.slice(0, -1).concat(last - 1))}">‹ Trước</a>` : ''}<span class="qtr-mute">${last + 1}/${par.length}</span>${last < par.length - 1 ? `<a class="qtr-btn ghost sm" href="${enc(key, path.slice(0, -1).concat(last + 1))}">Sau ›</a>` : ''}</div>` : '';
    const acts = isItem ? `<div class="qtr-acts2" data-key="${key}" data-path='${esc(JSON.stringify(path.slice(0, -1)))}'><button class="qtr-btn ghost sm" data-a="dup" data-i="${last}" data-go="1">${IC.copy} Nhân bản</button><button class="qtr-btn ghost sm danger" data-a="del" data-i="${last}" data-go="1">${IC.trash} Xóa</button></div>`
      : !path.length && !isScalar(v) && (key in DRAFT || key in PUB || !same(W[key], DEF[key])) ? `<div class="qtr-acts2"><button class="qtr-btn ghost sm" data-a="reset" data-k="${key}">${IC.undo} Về nội dung gốc</button></div>` : '';
    /* Tour hướng dẫn, mẹo lần đầu: nút xem thử mở app ở trang tương ứng và chạy ngay (bản nháp trên máy này) */
    const PV = (window.ITTS_PREVIEW_URL || 'index.html');
    const tourPv = !path.length && key === 'TOUR' ? `<details class="qtr-pvs"><summary class="qtr-btn ghost sm">${IC.ext} Xem thử tour ở trang…</summary><div class="qtr-acts2">${Object.entries(A.TOUR_PAGES || {}).map(([pg, P]) => `<a class="qtr-btn ghost sm" target="_blank" rel="noopener" href="${esc(PV + '?tour=' + pg + P.go())}">${esc(P.name.replace(/ \(.*\)/, ''))}</a>`).join('')}</div></details>`
      : !path.length && key === 'MENTOR_TOUR' ? `<details class="qtr-pvs"><summary class="qtr-btn ghost sm">${IC.ext} Xem thử tour ở trang…</summary><div class="qtr-acts2">${Object.entries(A.MENTOR_TOUR_PAGES || {}).map(([pg, P]) => `<a class="qtr-btn ghost sm" href="mentor.html${P.go()}" target="_blank" rel="noopener">${esc(P.name.replace(/ \(.*\)/, ''))}</a>`).join('')}</div><p class="qtr-mute">Cổng Mentor mở ở thẻ mới. Nếu máy này đã xem tour rồi, bạn bấm nút dấu hỏi trong cổng để chạy lại.</p></details>`
      : !path.length && key === 'ADMIN_TOUR' ? `<details class="qtr-pvs"><summary class="qtr-btn ghost sm">${IC.ext} Xem thử tour ở trang…</summary><div class="qtr-acts2">${Object.entries(A.ADMIN_TOUR_PAGES || {}).map(([pg, P]) => `<button type="button" class="qtr-btn ghost sm" data-a="admtour" data-pg="${esc(pg)}">${esc(P.name.replace(/ \(.*\)/, ''))}</button>`).join('')}</div></details>`
      : !path.length && key === 'HINTS' ? `<div class="qtr-acts2"><a class="qtr-btn ghost sm" target="_blank" rel="noopener" href="${esc(PV + '?hints=lai&tour=0#/khoa-hoc/' + (A.MAIN_COURSE || 'vstep-b1') + '/buoi-1/phan-1')}">${IC.ext} Xem thử mẹo</a></div>` : '';
    const stu = { VSTEP_SESSIONS: '#/soan/khoa-hoc', SYLLABUS: '#/soan/khoa-hoc', PRACTICE: '#/soan/luyen-tap', MOCKS: '#/soan/thi-thu' }[key];
    const stuBar = stu ? `<a class="qtr-card qtr-link st-promo" href="${stu}"><div><h3>${IC.edit} Mở trình soạn trực quan</h3><p class="qtr-mute">Bạn thêm nội dung bằng nút +, kéo thả để đổi thứ tự và xem trước như học viên ngay bên cạnh.</p></div>${IC.chev}</a>` : '';
    return `${crumbs(key, path)}${stuBar}<div class="qtr-ph"><div><h1>${esc(title)} ${!path.length ? `<span data-tour-at="ed-status">${st}</span>` : ''}</h1>${!path.length && sec && !sec.keys && sec.desc ? descHtml(sec.desc) : ''}${!path.length && KEY_HELP[key] ? `<p class="qtr-mute">${esc(KEY_HELP[key])}</p>` : ''}${tourPv}</div>${sib}${acts}</div>${key === 'APP_PLANS' && !path.length ? moPrice() : ''}<div data-tour-at="ed-form">${key === 'APP_PLANS' && !path.length && moPrice() ? `<details class="qtr-pvs qtr-old"><summary>Các gói theo cách bán cũ (đang tắt)</summary>${node(key, path)}</details>` : node(key, path)}</div>${key === 'CAMPS' ? `<section class="qtr-card qtr-fg"><h3>Xem trước giá</h3><div class="qtr-fpv" data-fpv="CAMPS">${FPREVIEW.CAMPS()}</div></section>` : ''}`;
  }
  /* Bảng giá: đang bán theo tháng thì giá thật nằm ở Trang chọn lộ trình; hiện ngay giá đang bán và nút tới đúng ô */
  /* Việc hay gặp của nhân viên: [tên việc, đường dẫn, nằm ở đâu, các cách gọi khác]. Dùng ở Tổng quan và ô tìm */
  const VIEC = () => [['Học viên quên mật khẩu', secHref('orders'), 'Đơn chuyển khoản, cuối trang', ['Cấp mật khẩu tạm']], ['Cấp khóa cho học viên học 1-1', secHref('orders'), 'Đơn chuyển khoản, cuối trang', ['cấp ngày Mentor', 'học bổng', 'đền bù', 'tặng khóa']], ['Xác nhận đơn chuyển khoản', secHref('orders'), 'Bán hàng', ['đã nhận tiền', 'mở khóa cho học viên']],
    ['Sửa giá', enc('GOAL', ['mPrice']), 'Giá theo tháng', ['đổi giá', 'học phí', 'bảng giá']], ['Đặt chiến dịch ưu đãi', secHref('CAMPS'), 'Bán hàng', ['khuyến mãi', 'giảm giá', 'ưu đãi 3, 6, 12 tháng']], ['Sửa giá Mentor', secHref('mentor'), 'Bảng giá', ['giá mentor theo ngày, tuần, tháng']], ['Sửa giá học 1-1', secHref('TUTOR'), 'Bảng giá', ['cam kết đầu ra', 'lớp 1-1']], ['Sửa chữ trên app', secHref('uitext'), 'Trải nghiệm học viên', ['sửa chữ', 'đổi chữ', 'sửa câu chữ']],
    ['Xem ai đã sửa gì', secHref('history'), 'Lịch sử thay đổi', ['quay về bản trước', 'hoàn tác', 'lịch sử']], ['Đưa bản nháp lên app', secHref('publish'), 'Xuất bản', ['xuất bản', 'đăng lên app']]];
  const moPrice = () => { const G = W.GOAL || {}, P = G.mPrice || {}; if (G.mOn === false || !Object.keys(P).length) return '';
    return `<section class="qtr-card"><div class="qtr-ch"><h2>${same(P, (base('GOAL') || {}).mPrice) ? 'Giá đang bán: theo tháng' : 'Giá theo tháng'}</h2><a class="qtr-btn pri" href="${enc('GOAL', ['mPrice'])}">Sửa giá theo tháng</a></div><div class="qtr-stats">${Object.keys(P).map((e) => `<div class="qtr-stat"><small>${esc(e)}, 1 tháng</small><b>${A.money(A.goalMonthPrice(G, 1, e, null, 0).price)}</b>${A.goalPack(G, e)[0] !== e ? `<small>Chung gói ${esc(A.goalPack(G, e)[0])}</small>` : ''}${+((base('GOAL') || {}).mPrice || {})[e] !== +P[e] ? `<small>Bản nháp. Học viên đang thấy ${A.money(+((base('GOAL') || {}).mPrice || {})[e] || 0)}</small>` : ''}</div>`).join('')}</div><p class="qtr-help">Mỗi tháng mua thêm được giảm ${esc(String(G.mStep || 0))}%, tối đa ${esc(String(G.mMaxOff || 0))}%.</p></section>`; };
  function multiPage(sec) {
    const extra = sec.id === 'demo' ? `<section class="qtr-card"><div class="qtr-ch"><h2>Bật tài khoản mẫu</h2></div><div class="qtr-grid one">${field('RULES', ['demoAccount'], 'demoAccount', (W.RULES || {}).demoAccount, fieldLabel('RULES', [], 'demoAccount'))}${field('RULES', ['demoAll'], 'demoAll', (W.RULES || {}).demoAll, fieldLabel('RULES', [], 'demoAll'))}${field('RULES', ['demoNames'], 'demoNames', (W.RULES || {}).demoNames, fieldLabel('RULES', [], 'demoNames'))}</div></section>`
      : sec.id === 'pricing' ? `<section class="qtr-card flush"><div class="qtr-ch"><h2>Giá bán từng module</h2></div><p class="qtr-help">Đây là giá đang bán của từng module. Module nào để trống thì dùng giá mặc định bên dưới. Bạn bấm Sửa để đổi giá và số bài dùng thử.</p><ul class="qtr-ul in">${modIds().map((mid) => { const m = (W.MODULES || {})[mid] || {}; return `<li><span>${esc(modName(mid))}</span><span class="qtr-mute">${m.price ? esc(A.money(m.price)) : 'Giá mặc định'}</span><a class="qtr-btn ghost sm" href="${enc('MODULES', [mid])}">${IC.edit} Sửa</a></li>`; }).join('')}</ul></section>` : '';
    return `<nav class="qtr-crumb"><span>${esc(sec.g)}</span>${IC.chev}<span aria-current="page">${esc(sec.name)}</span></nav><div class="qtr-ph"><div><h1>${esc(sec.name)}</h1>${descHtml(sec.desc)}</div></div>${sec.id === 'uitext' ? `<label class="qtr-search qtr-loc">${IC.search}<input type="search" id="qtr-loc" placeholder="Tìm chữ trong trang này" aria-label="Tìm chữ trong trang này" autocomplete="off"></label><p class="qtr-mute" id="qtr-loc-0" hidden>Không có chữ nào khớp. Bạn thử một từ ngắn hơn nhé.</p>` : ''}${extra}
      ${sec.keys.map((k) => { const v = W[k], sc = isScalar(v), flat = !sc && !Array.isArray(v) && !isMap(k, []) && Object.values(v).every(isScalar); if (k === 'MENTOR_UNITS') return ['day', 'week', 'month'].filter((u) => v[u]).map((u) => `<section class="qtr-card"><div class="qtr-ch"><h2>Mentor ${esc(fieldLabel(k, [], u).toLowerCase())}</h2>${draftKeys().includes(k) ? '<span class="qtr-tag amb">Bản nháp</span>' : ''}</div><div class="qtr-grid">${Object.keys(v[u]).map((kk) => field(k, [u, kk], kk, v[u][kk], fieldLabel(k, [u], kk))).join('')}</div></section>`).join('') + `<section class="qtr-card qtr-fg"><h3>Xem trước giá</h3><div class="qtr-fpv" data-fpv="MENTOR_UNITS">${FPREVIEW.MENTOR_UNITS()}</div></section>`; return `<section class="qtr-card${sc || flat ? '' : ' flush'}"><div class="qtr-ch"><h2>${esc(KEY_NAME[k] || k)}</h2>${draftKeys().includes(k) ? '<span class="qtr-tag amb">Bản nháp</span>' : ''}${sc || flat ? '' : `<a class="qtr-btn ghost sm" href="${enc(k, [])}">Mở riêng ${IC.chev}</a>`}</div>${KEY_HELP[k] ? `<p class="qtr-help">${esc(KEY_HELP[k])}</p>` : ''}${sc ? `<div class="qtr-grid one">${field(k, [], k, v, '')}</div>` : Array.isArray(v) && v.every(isScalar) ? scalarList(k, [], v, '') : Array.isArray(v) ? table(k, [], v) : isMap(k, []) ? mapView(k, [], v) : `<div class="qtr-grid">${Object.keys(v).map((kk) => isScalar(v[kk]) ? field(k, [kk], kk, v[kk], fieldLabel(k, [], kk)) : '').join('')}</div>`}</section>`; }).join('')}`;
  }

  /* ---------------- Trang có thẻ: Khóa học, Module và các trang gộp ----------------
     Menu chỉ hiện một mục cho mỗi việc. Khóa học và Module: danh sách, rồi trang riêng từng khóa / module chia thẻ.
     Các trang gộp khác (Bảng giá, Danh hiệu, Chữ trên app, Tour quản trị & Mentor, Sổ tay bằng ảnh, Hướng dẫn sử dụng): mục menu có tabs,
     mỗi thẻ là một trang sẵn có (mục ẩn trong cùng nhóm). Link cũ của từng trang con vẫn mở đúng chỗ, kèm thanh thẻ. */
  const MOD_TABS = {
    vocab: [['Topic', 'VTOPICS'], ['Từ cho Sổ tay', 'VOCAB_TOPICS'], ['Hình flashcard', 'flash']],
    type: [['Bài chép mẫu', 'COPY_EXTRA']], dict: [['Bài chép mẫu', 'COPY_EXTRA']],
    pic: [['Bộ hình và từ', 'PIC_SETS']], shadow: [['Bài nói', 'SHADOW']], phrase: [['Nhóm câu', 'PHRASES']]
  };
  const MOD_NOTE = { COPY_EXTRA: 'Luyện gõ nhanh và Nghe chép chính tả dùng chung một kho bài chép. Khi bạn sửa ở đây, cả hai module cùng đổi.' };
  let lastMod = sessionStorage.getItem('itts-adm-mod') || '';
  const modIds = () => Object.keys(W.MODULES || {});
  const modName = (id) => ((W.MODULES || {})[id] || {}).name || id;
  const modTabs = (mid) => (MOD_TABS[mid] || []).map(([l, t]) => [l, secHref(t), t]).concat([['Thông tin & giá', enc('MODULES', [mid]), 'info']]);
  const courseList = () => (Array.isArray(W.COURSES) ? W.COURSES : []);
  const cName0 = (c) => ((c.exam || '') + ' ' + (c.target || '') + (c.targetName ? ' · ' + c.targetName : '')).trim();
  /* Hai khóa cùng mục tiêu (bản thường, bản cấp tốc): thêm tên riêng của khóa để phân biệt */
  /* Tên chặng như học viên thấy (A.courseName, mẫu chữ UI_TEXT.stageName) */
  const cSeen = (c) => { try { return A.courseName(c) || cName0(c); } catch (e) { return cName0(c); } };
  const courseName = (c) => (c ? cSeen(c) + (courseList().some((x) => x.id !== c.id && cSeen(x) === cSeen(c)) ? ' (' + (c.title || c.id) + ')' : '') : '');
  const courseTabs = (cid) => { const i = courseList().findIndex((c) => c.id === cid); return [['Bài học', '#/khoa-hoc/' + encodeURIComponent(cid), 'ses'], ['Trang giới thiệu', enc('COURSE_INFO', [cid]), 'info'], ['Đề của khóa', '#/khoa-hoc/' + encodeURIComponent(cid) + '/de', 'tests'], ['Thông tin', i >= 0 ? enc('COURSES', [i]) : enc('COURSES', []), 'meta']]; };
  const TAB_OF = {}; SECTIONS.forEach((g) => g.items.forEach((s) => (s.tabs || []).forEach(([l, t]) => { TAB_OF[t] = s; })));
  /* Trang đang mở thuộc mục menu nào, có thanh thẻ không. Trả null nếu là trang thường. */
  function ctxOf(r) {
    r = r || route; const sp = r.split('/'), isE = sp[0] === 'e', id = sp[1], deep = sp.length > 2;
    const sec = isE ? secOfKey(id) : SEC[id];
    if (!sec && !(isE && id === 'MODULES')) return null;
    const hub = (mid, label) => ({ menu: mid === 'm' ? 'modhub' : 'courses', g: 'Nội dung học', chain: [[label, secHref(mid === 'm' ? 'modhub' : 'courses')]] });
    /* Module */
    if (!isE && id === 'modhub') return Object.assign(hub('m', 'Module'), { top: !deep });
    const modOfSec = (sid) => { const L = modIds().filter((m) => (MOD_TABS[m] || []).some((t) => t[1] === sid)); return L.includes(lastMod) ? lastMod : L[0]; };
    let mid = null, act = null;
    if (isE && id === 'MODULES' && sp[2]) { mid = dec([sp[2]])[0]; act = 'info'; }
    else if (sec && modOfSec(sec.id)) { mid = modOfSec(sec.id); act = sec.id; }
    else if (isE && id === 'MODULES') return Object.assign(hub('m', 'Module'), { top: false });
    if (mid != null) {
      const tabs = modTabs(mid), top = isE ? (id === 'MODULES' ? sp.length === 3 : !deep && SEC[id] === sec) : !deep;
      const x = hub('m', 'Module'); x.chain.push([modName(mid), tabs[0][1]]); return Object.assign(x, { tabs, act: tabs.findIndex((t) => t[2] === act), top, mid });
    }
    /* Khóa học */
    if (!isE && id === 'courses') {
      const cid = sp[2] && decodeURIComponent(sp[2]), c = courseList().find((x) => x.id === cid), x = hub('k', 'Khóa học');
      if (!c) return Object.assign(x, { top: true });
      const tabs = courseTabs(cid); x.chain.push([courseName(c), tabs[0][1]]); return Object.assign(x, { tabs, act: sp[3] === 'de' ? 2 : 0, top: true, cid });
    }
    if (isE && (id === 'COURSE_INFO' || id === 'COURSES')) {
      const x = hub('k', 'Khóa học'), p = dec(sp.slice(2, 3));
      const c = id === 'COURSE_INFO' ? courseList().find((k) => k.id === p[0]) : courseList()[p[0]];
      if (!c) return Object.assign(x, { top: false });
      const tabs = courseTabs(c.id); x.chain.push([courseName(c), tabs[0][1]]); return Object.assign(x, { tabs, act: id === 'COURSE_INFO' ? 1 : 3, top: sp.length === 3, cid: c.id });
    }
    /* Trang gộp khác */
    const par = sec && TAB_OF[sec.id];
    if (par) { const tabs = par.tabs.map(([l, t]) => [l, secHref(t), t]); return { menu: par.id, g: par.g || sec.g, chain: [[par.name, tabs[0][1]]], tabs, act: tabs.findIndex((t) => t[2] === sec.id), top: isE ? !deep && SEC[id] === sec : true }; }
    return null;
  }
  const crumbHtml = (items) => `<nav class="qtr-crumb" aria-label="Đường dẫn">${items.map((x, i) => i === items.length - 1 || !x[1] ? `<span${i === items.length - 1 ? ' aria-current="page"' : ''}>${esc(x[0])}</span>` : `<a href="${x[1]}">${esc(x[0])}</a>`).join(IC.chev)}</nav>`;
  /* Đầu trang có thẻ: đường dẫn tới khóa / module / trang gộp, rồi thanh thẻ (cùng kiểu thanh 3 khu của trình soạn) */
  function tabHead(cx) {
    const items = [[SEC[cx.menu] ? SEC[cx.menu].g : cx.g, null]].concat(cx.chain);
    if (items[1] && items[0][0] === items[1][0]) items.shift(); /* nhóm trùng tên mục (Mentor › Mentor) */
    return `${crumbHtml(items)}${cx.tabs ? `<nav class="st-tabs qtr-tabs" data-tour-at="tabs" aria-label="Các phần của ${esc(cx.chain[cx.chain.length - 1][0])}">${cx.tabs.map(([l, h], i) => `<a href="${h}" class="${i === cx.act ? 'on' : ''}"${i === cx.act ? ' aria-current="page"' : ''}>${esc(l)}</a>`).join('')}</nav>` : ''}`;
  }
  /* Danh sách module: mỗi module một thẻ, bấm vào là trang riêng của module đó */
  function modHub() {
    const M = W.MODULES || {};
    const cnt = (sid) => { const s = SEC[sid]; if (!s) return ''; const v = s.keys ? W[s.keys[0]] : W[sid]; const n = Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.keys(v).length : 0; return n ? n + ' ' + (s.one || 'mục') : ''; };
    return `<div class="qtr-ph"><div><h1>Module</h1>${descHtml(SEC.modhub.desc + ' Mức giảm khi mua từ 2 module và giá cả bộ được sửa ở Bán hàng › Bảng giá › Module.')}</div></div>
      <div class="qtr-mods" data-tour-at="mod-list">${modIds().map((id) => { const m = M[id] || {}, t = MOD_TABS[id] || [];
        return `<a class="qtr-card qtr-link qtr-mod" href="${modTabs(id)[0][1]}"><div><h3>${esc(m.name || id)}</h3><p class="qtr-mute">${esc(String(m.desc || '').slice(0, 110))}${String(m.desc || '').length > 110 ? '…' : ''}</p>
          <p class="qtr-mod-meta"><span>${m.price != null ? esc(A.money ? A.money(m.price) : m.price) : ''}</span><span>Dùng thử ${esc(m.trial != null ? m.trial : 0)} ${esc(m.unit || 'bài')}</span>${t.map(([l, s]) => cnt(s) ? `<span>${esc(l)}: ${esc(cnt(s))}</span>` : '').join('')}</p></div>${IC.chev}</a>`; }).join('')}</div>
      <p class="qtr-help">Bạn tự sửa được nội dung, giá và số bài dùng thử ở trang của từng module. Khi cần thêm module mới, bạn nhờ người phụ trách kỹ thuật.</p>`;
  }
  /* Danh sách khóa và trang riêng từng khóa (thẻ Buổi học, Đề của khóa vẽ ở đây; Trang giới thiệu và Thông tin là trang sửa sẵn có) */
  function coursesHub() {
    const st = (cid) => (A.studio && A.studio.course ? A.studio.course(cid) : null);
    const ex = [...new Set(courseList().map((c) => c.exam || 'Khác'))];
    return `<div class="qtr-ph"><div><h1>Khóa học</h1>${descHtml(SEC.courses.desc + ' Học phí theo tháng, sửa ở Bán hàng › Trang chọn lộ trình › Bán theo tháng.')}</div><div class="qtr-ra"><a class="qtr-btn ghost" href="${enc('COURSES', [])}">${IC.plus} Thêm hoặc xếp lại khóa</a></div></div>
      ${ex.map((x) => `<section class="qtr-card flush"><div class="qtr-ch"><h2>${esc(x)}</h2></div><div class="qtr-mods in" data-tour-at="${x === ex[0] ? 'course-list' : ''}">${courseList().filter((c) => (c.exam || 'Khác') === x).map((c) => { const s = st(c.id);
        /* Thẻ khóa: bấm thẻ mở trang khóa; nút Soạn buổi học vào thẳng trình soạn (việc làm nhiều nhất, giữ 1 cú bấm như menu cũ) */
        return `<div class="qtr-card qtr-mod qtr-mod-c"><a class="qtr-link" href="#/khoa-hoc/${encodeURIComponent(c.id)}"><div><h3>${esc(courseName(c))}</h3><p class="qtr-mod-meta">${s ? `<span>${s.done}/${s.total || c.sessions || 0} bài có nội dung</span><span>${s.practice.length} đề luyện</span><span>${s.mocks.length} đề thi thử</span>` : `<span>${esc(c.sessions || 0)} bài</span>`}</p></div>${IC.chev}</a><div class="qtr-mod-acts"><a class="qtr-btn ghost sm" href="${s ? s.href : '#/soan/khoa-hoc/' + encodeURIComponent(c.id)}">${IC.edit} Soạn bài học</a></div></div>`; }).join('')}</div></section>`).join('')}`;
  }
  function coursePage(cid, sub) {
    const c = courseList().find((x) => x.id === cid); if (!c) return coursesHub();
    const s = A.studio && A.studio.course ? A.studio.course(cid) : { total: c.sessions || 0, done: 0, href: '#/soan/khoa-hoc/' + cid, practice: [], mocks: [] };
    if (sub === 'de') {
      const list = (L, one) => L.length ? `<ul class="qtr-ul">${L.map((t) => `<li><a href="${t.href}">${esc(t.title)}</a><span class="qtr-mute">${esc(t.skill || one)}</span></li>`).join('')}</ul>` : `<p class="qtr-mute">Chưa có ${one} nào gắn với khóa này.</p>`;
      return `<div class="qtr-ph"><div><h1>Đề của khóa</h1><p class="qtr-mute">Đề luyện tập và thi thử gắn với ${esc(courseName(c))}. Bạn bấm tên đề để mở trình soạn. Muốn xem đề “Dùng chung” và đề của khóa khác, bạn vào Luyện tập hoặc Thi thử trên menu.</p></div></div>
        <div class="qtr-cols"><section class="qtr-card"><div class="qtr-ch"><h2>Đề luyện tập</h2><a class="qtr-btn ghost sm" href="#/soan/luyen-tap">Mở Luyện tập ${IC.chev}</a></div>${list(s.practice, 'đề luyện tập')}</section>
        <section class="qtr-card"><div class="qtr-ch"><h2>Đề thi thử</h2><a class="qtr-btn ghost sm" href="#/soan/thi-thu">Mở Thi thử ${IC.chev}</a></div>${list(s.mocks, 'đề thi thử')}</section></div>`;
    }
    const miss = Math.max(0, (s.total || 0) - s.done);
    return `<div class="qtr-ph"><div><h1>Bài học</h1><p class="qtr-mute">Bạn soạn lộ trình và nội dung từng bài học trong trình soạn, và xem trước như học viên ngay bên cạnh.</p></div></div>
      <div class="qtr-stats"><div class="qtr-stat"><small>Bài học trong lộ trình</small><b>${esc(s.total || 0)}</b></div><div class="qtr-stat"><small>Bài đã có nội dung</small><b>${esc(s.done)}</b></div><div class="qtr-stat"><small>Bài học chưa có nội dung</small><b>${esc(miss)}</b></div></div>
      <a class="qtr-card qtr-link st-promo" data-tour-at="course-soan" href="${s.href}"><div><h3>${IC.edit} Mở trình soạn bài học</h3><p class="qtr-mute">Bạn chọn bài, chọn phần rồi sửa từng câu. Nút Nhập nhiều câu giúp bạn dán nhanh từ handout Word hoặc Excel.</p></div>${IC.chev}</a>
      ${(s.list || []).length ? `<section class="qtr-card flush"><div class="qtr-ch"><h2>Chọn bài để soạn</h2></div><ul class="qtr-ul in">${s.list.map((x) => `<li><a href="${x.href}">Bài ${esc(x.no)}: ${esc(x.title)}</a>${x.done ? '' : '<span class="qtr-tag amb">Chưa có nội dung</span>'}</li>`).join('')}</ul></section>` : ''}`;
  }
  /* Việc cần xử lý › Sự cố Mentor báo (trước đây nằm trong trang Tài khoản Mentor) */
  function mtIssues() {
    teamLoad();
    const open = TEAMISS.filter((x) => x.st !== 'done'), done = TEAMISS.filter((x) => x.st === 'done'), PD = A.pager('mt-done', done.slice().reverse(), { admin: true });
    return `<div class="qtr-ph"><div><h1>Sự cố Mentor báo</h1><p class="qtr-mute">Đây là các sự cố Mentor báo từ Cổng Mentor, như video lỗi, mạng yếu hay học viên vào nhầm phòng. Xử lý xong, bạn bấm Đã xử lý. Số đỏ trên menu là số sự cố chưa xử lý, tự cập nhật mỗi phút. Sự cố đã xử lý nằm ở cuối trang.</p></div></div>
      ${open.length ? `<section class="qtr-card mt-iss" data-tour-at="mt-issues"><h3>Chưa xử lý <span class="tag er-t-red">${open.length}</span></h3><table class="qtr-tbl"><tbody>${open.slice().reverse().map((x) => `<tr><td class="qtr-nowrap">${mqTime(x.at)}</td><td><b>${esc(x.by)}</b>${x.room ? '<br><span class="qtr-mute">' + esc(mpRoomName(x.room)) + '</span>' : ''}</td><td><span class="tag">${esc(x.kind)}</span> ${esc(x.text)}</td><td class="act"><button class="qtr-btn sm" data-a="mtissdone" data-id="${esc(x.id)}">Đã xử lý</button></td></tr>`).join('')}</tbody></table></section>`
        : `<section class="qtr-card mt-iss" data-tour-at="mt-issues"><p class="qtr-mute">Chưa có sự cố nào cần xử lý. Mentor báo ở Cổng Mentor thì hiện ở đây kèm số đỏ trên menu.</p></section>`}
      ${done.length ? `<details class="qtr-card" data-pgl="mt-done"${PD.used || !open.length ? ' open' : ''}><summary>Sự cố đã xử lý (${done.length})</summary><table class="qtr-tbl"><tbody>${PD.rows.map((x) => `<tr><td class="qtr-nowrap">${mqTime(x.at)}</td><td>${esc(x.by)}</td><td><span class="tag">${esc(x.kind)}</span> ${esc(x.text)}</td><td class="qtr-mute">${x.doneAt ? 'Xử lý xong ' + esc(dtx(x.doneAt)) : 'Đã xử lý'}${x.doneBy && x.doneBy !== 'Mentor' ? '<br>Người xử lý: ' + esc(x.doneBy) : ''}</td><td class="act"><button class="qtr-btn ghost sm" data-a="mtissdone" data-undo="1" data-id="${esc(x.id)}">Mở lại</button></td></tr>`).join('')}</tbody></table>${PD.html}</details>` : ''}`;
  }

  /* ---------------- Bảng điều khiển ---------------- */
  const count = (f) => { try { return f(); } catch (e) { return 0; } };
  /* Tổng quan mở đầu bằng việc đang chờ người xử lý; mục nào không có việc thì không hiện */
  /* Vài việc mới nhất nêu rõ tên, số tiền, nội dung để làm ngay; đơn chờ lâu nhất đứng trước */
  const todoRows = () => {
    const row = (t, sub, href, btn, attr) => `<li><span><b>${esc(t)}</b><br><span class="qtr-mute">${esc(sub)}</span></span><a class="qtr-btn ghost sm" href="${href}"${attr || ''}>${btn}</a></li>`, cut = (t) => { t = String(t || '').trim(); return t.length > 90 ? t.slice(0, 88) + '…' : t; };
    const od = ((A.ordAdmin && A.ordAdmin.list()) || []).filter((o) => o.st === 'wait').sort((a, b) => (b.said ? 1 : 0) - (a.said ? 1 : 0) || a.at - b.at).slice(0, 3).map((o) => row(o.name + ' · ' + A.money(o.total), o.said ? 'Học viên báo đã chuyển ' + (o.more ? 'nốt phần thiếu ' : '') + 'lúc ' + dtx(o.said) : 'Đặt đơn lúc ' + dtx(o.at) + ', chưa báo đã chuyển', secHref('orders'), 'Xem đơn', ` data-ordq="${esc(o.ref || o.id)}"`));
    const is = TEAMISS.filter((x) => x.st !== 'done').slice(-3).reverse().map((x) => row('Sự cố: ' + x.kind, x.by + ' báo lúc ' + dtx(x.at) + '. ' + cut(x.text), secHref('mtiss'), 'Xử lý'));
    const rp = rpAll().filter((r) => r.status === 'new').slice(-3).reverse().map((r) => row('Phản ánh: ' + r.reason, dtx(r.at) + ' · ' + cut(r.where + (r.text ? '. ' + r.text : '')), secHref('reports'), 'Xử lý'));
    const rf = (A.ordAdmin ? A.ordAdmin.refunds() : []).slice(0, 3).map((o) => row('Hoàn ' + A.money(A.ordAdmin.gotOf(o)) + ' cho ' + o.name, 'Đơn ' + (o.ref || o.id) + ' đã hủy' + (o.doneAt ? ' lúc ' + dtx(o.doneAt) : ''), secHref('orders'), 'Xem đơn', ` data-ordq="${esc(o.ref || o.id)}"`));
    const L = is.concat(rf, od, rp); return L.length ? `<ul class="qtr-ul mb-ul qtr-now">${L.join('')}</ul>` : '';
  };
  const todoCard = () => { const HR = { mqWait: 'mentorq', mqAsk: 'mentorq', refund: 'orders' }, L = [['mqWait', mqN('wait')]].concat(['orders', 'refund', 'mtiss', 'reports'].map((id) => [id, TODO[id]()]), [['mqAsk', mqN('ask')]], ['consults', 'baitap', 'examregs'].map((id) => [id, TODO[id]()])).filter((x) => x[1]);
    /* Số từ máy chủ: mở trang là tải; chưa có số mới thì không được nói "không có việc" */
    const O = A.ordAdmin ? (A.ordAdmin.fresh(), A.ordAdmin.state()) : {}, mqW = !!(A.mq && A.mq.api() && localStorage.getItem(A.mq.AKEY) && A.mq.srv() === 'wait'), busy = O.busy || mqW;
    const upd = O.need || (!O.at && !busy) ? '' : `<span class="qtr-mute" role="status">${busy ? 'Đang cập nhật…' : 'Cập nhật lúc ' + A.mq.when(O.at).slice(0, 5)}</span><button type="button" class="qtr-btn ghost sm" data-oda="reload"${busy ? ' disabled' : ''}>Tải lại</button>`;
    return `<section class="qtr-card" data-tour-at="dash-todo"><div class="qtr-ch"><h2>Đang chờ xử lý</h2>${upd ? `<div class="qtr-ra">${upd}</div>` : ''}</div>${O.err ? `<p class="mq-err" role="alert">Chưa đọc được đơn chuyển khoản. ${esc(O.err)}</p>` : ''}${L.length ? `<div class="qtr-stats qtr-todo">${L.map(([id, n]) => `<a class="qtr-stat" href="${secHref(HR[id] || id)}"${id === 'refund' ? ' data-ordf="due"' : id === 'orders' ? ' data-ordf="wait"' : ''}><small>${esc(TODO_N[id])}</small><b>${n}</b></a>`).join('')}</div>${todoRows()}` : busy ? qtrBusy('Đang tải việc cần làm…') : O.need ? '<p class="qtr-mute">Không có việc nào trong phần máy này đọc được.</p>' : O.err ? '' : '<p class="qtr-mute">Không có việc nào đang chờ.</p>'}${!O.need && RP.err && A.zaloNum && A.zaloNum() ? '<p class="qtr-help">Chưa đọc được phản ánh trên máy chủ. Phản ánh gửi qua Zalo thì bạn xem ở Zalo của trung tâm.</p>' : ''}${O.need ? `<div class="exp-note warn qtr-need"><span class="exp-ic" aria-hidden="true">${A.icon && A.icon.info ? A.icon.info(18) : ''}</span><p>${O.bad ? '<b>Mật khẩu máy chủ chưa đúng, bạn nhập lại nhé.</b> ' : ''}Nhập mật khẩu máy chủ để máy này thấy đơn chuyển khoản, phản ánh, bài nộp và câu hỏi Mentor. ${keyAsk()}</p>${keyForm()}</div>` : ''}</section>`; };
  function dash() {
    const SC = A.studio && A.studio.course ? courseList().map((c) => A.studio.course(c.id)) : []; /* đếm cả mọi khóa, khớp trang Khóa học (trước đây chỉ đếm VSTEP B1 cạnh ô "Khóa học 13") */
    const S = [
      ['Khóa học', W.COURSES.length, secHref('courses')], ['Bài học có nội dung', SC.length ? SC.reduce((n, x) => n + x.done, 0) + ' / ' + SC.reduce((n, x) => n + (x.total || 0), 0) : '…', secHref('courses')],
      ['Câu trong bài học', count(() => [W.VSTEP_SESSIONS].concat(Object.values(W.COURSE_SESSIONS || {})).reduce((n, L) => n + (Array.isArray(L) ? L : []).filter((x) => x && x.parts).reduce((t, x) => t + x.parts.reduce((u, p) => u + (p.pages || []).length, 0), 0), 0)), secHref('courses')],
      ['Đề luyện tập', W.PRACTICE.length, 'PRACTICE'], ['Câu hỏi luyện tập', count(() => W.PRACTICE.reduce((t, x) => t + [x].concat(x.blocks || []).reduce((m, y) => m + (y.qs ? y.qs.length : 0), 0), 0)), 'PRACTICE'],
      ['Đề thi thử', W.MOCKS.length, 'MOCKS'], ['Từ trong Bộ sưu tập', count(() => W.VTOPICS.reduce((t, x) => t + x.words.length, 0)), 'VTOPICS'],
      ['Module', Object.keys(W.MODULES).length, secHref('modhub')], ['Câu thoại của các bé', count(() => Object.values(W.BUDDIES).reduce((t, b) => t + Object.values(b.lines).flat().length, 0) + Object.values(W.BUBBLES).reduce((t, b) => t + Object.values(b).flat().length, 0)), 'BUDDIES']
    ];
    const dr = draftKeys(), log = readJSON(LK, []).slice(-5).reverse();
    return `<div class="qtr-ph"><div><h1>Tổng quan</h1></div></div>
      ${todoCard()}
      <div class="qtr-cols"><section class="qtr-card" data-tour-at="dash-draft"><div class="qtr-ch"><h2>Thay đổi chưa xuất bản</h2>${dr.length ? `<span class="qtr-tag amb">Học viên chưa thấy</span><a class="qtr-btn pri sm" href="${secHref('publish')}">Xem các bước xuất bản</a>` : ''}</div>
        ${dr.length ? `<ul class="qtr-ul">${dr.map((k) => `<li><a href="${enc(k, [])}">${esc(drName(k))}</a><span class="qtr-mute">${esc((secOfKey(k) || {}).g || '')}</span></li>`).join('')}</ul><p class="qtr-help">Bản nháp chỉ lưu trên máy này. ${localStorage.getItem(PK) !== '0' ? 'App trên máy này đang hiển thị bản nháp.' : 'Bạn bật “Xem trước bản nháp” để xem trong app.'}</p>` : '<p class="qtr-mute">Máy này không có bản nháp nào chờ xuất bản. Bản nháp ở máy khác không hiện ở đây.</p>'}</section>
        <section class="qtr-card"><div class="qtr-ch"><h2>Hoạt động gần đây</h2><a class="qtr-btn ghost sm" href="${secHref('history')}">Xem tất cả</a></div>${log.length ? `<ul class="qtr-ul">${log.map((x) => `<li><span>${esc(x.what)}</span><span class="qtr-mute">${esc(dtx(x.at))}</span></li>`).join('')}</ul>` : '<p class="qtr-mute">Chưa có thay đổi nào.</p>'}</section></div>
      <div class="qtr-stats" data-tour-at="dash-stats">${S.map((s) => `<a class="qtr-stat" href="${s[2][0] === '#' ? s[2] : STUDIO_KEYS.includes(s[2]) ? studioHash(s[2], []) : enc(s[2], [])}"><small>${s[0]}</small><b>${s[1]}</b></a>`).join('')}</div>
      <section class="qtr-card" data-tour-at="dash-quick"><h2>Đi nhanh tới</h2><div class="qtr-quick"><div><h3>${IC.edit} Việc hay gặp</h3>${VIEC().map((v) => `<a href="${v[1]}">${v[0]}</a>`).join('')}</div>${SECTIONS.slice(1, -1).filter((g) => !g.hidden).map((g) => `<div><h3>${IC[g.ic]} ${g.g}</h3>${g.items.filter(shown).map((s) => `<a href="${secHref(s.id)}">${s.name}</a>`).join('')}</div>`).join('')}</div></section>`;
  }

  /* ---------------- Hướng dẫn sử dụng (sổ tay công việc cho người quản trị) ----------------
     Việc lấy từ W.ADMIN_GUIDES (src/js/data/admin-tour.js), sửa ở Hướng dẫn nhân sự › Hướng dẫn sử dụng › thẻ Sửa sổ tay công việc.
     “Chỉ tôi làm” mở trang và chạy hướng dẫn của trang đó (A.ADMIN_TOUR, bộ máy tour.js). */
  function guides() {
    const L = (Array.isArray(W.ADMIN_GUIDES) ? W.ADMIN_GUIDES : []).filter((t) => t && t.on !== false && t.title);
    const P = A.ADMIN_TOUR_PAGES || {}, st = readJSON('itts-admtour-state', {}), seen = (pg) => !!((st.pages || {})[pg] || {}).done;
    const groups = [...new Set(L.map((t) => t.group || 'Khác'))];
    const task = (t) => `<details class="qtr-grp"><summary><b>${esc(t.title)}</b>${t.tour && seen(t.tour) ? '<span class="qtr-tag grn">Đã xem hướng dẫn</span>' : ''}<span class="qtr-cnt">${(t.steps || []).length} bước</span></summary><div class="qtr-gbody">
      ${t.when ? `<p class="qtr-mute">${esc(t.when)}</p>` : ''}<ol class="qtr-ol">${(t.steps || []).filter(Boolean).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      <div class="qtr-row">${t.tour && P[t.tour] && A.tour ? `<button type="button" class="qtr-btn pri sm" data-a="admtour" data-pg="${esc(t.tour)}">Chỉ tôi làm</button>` : ''}${t.open ? `<a class="qtr-btn ghost sm" href="${esc(t.open)}">Mở trang ${IC.chev}</a>` : ''}</div></div></details>`;
    return `<div class="qtr-ph"><div><h1>Hướng dẫn sử dụng</h1><p class="qtr-mute">Đây là những việc bạn hay làm, mỗi việc có các bước cụ thể. Nút “Chỉ tôi làm” mở đúng trang và hướng dẫn từng bước ngay trên đó. Muốn xem lại hướng dẫn của trang đang mở, bạn bấm nút Hướng dẫn trên thanh trên cùng.</p></div>
        <div class="qtr-ra" data-tour-at="gd-start">${A.tour ? '<button type="button" class="qtr-btn ghost" data-a="admtour" data-pg="main">Xem lại tour chính</button>' : ''}<button type="button" class="qtr-btn ghost" data-a="admtourreset">Hiện lại mọi hướng dẫn</button></div></div>
      <section class="qtr-card er-alert" data-tour-at="gd-limits"><h2>Giới hạn hiện tại của bản này</h2><ul class="qtr-ol">
        <li>Trang quản trị chưa có máy chủ riêng nên bản nháp và lịch sử thay đổi nằm trong trình duyệt đang dùng. Dữ liệu này sẽ mất nếu bạn xóa dữ liệu duyệt web hoặc đổi máy, nên <a href="${secHref('publish')}">tải bản sao lưu</a> sau mỗi buổi làm việc.</li>
        <li>Bạn chưa tự đưa nội dung lên app bằng một nút. Bạn tải file rồi gửi người phụ trách kỹ thuật.</li>
        <li>Ở mục Phản ánh, Hồ sơ đăng ký thi và Câu học viên hay vấp, bạn chỉ thấy những gì gửi từ trình duyệt này${APP_URL ? ' (trang quản trị chạy riêng không thấy dữ liệu của app)' : ''}.</li>
        <li>Đoạn nghe dùng giọng đọc của máy nếu chưa dán link file ghi âm.</li></ul></section>
      <div data-tour-at="gd-tasks">${groups.map((g) => `<section class="qtr-card flush"><div class="qtr-ch"><h2>${esc(g)}</h2></div>${L.filter((t) => (t.group || 'Khác') === g).map(task).join('')}</section>`).join('') || '<section class="qtr-card"><p class="qtr-mute">Chưa có việc nào. Thêm ở thẻ Sửa sổ tay công việc.</p></section>'}</div>`;
  }

  /* ---------------- Sổ tay bằng ảnh (đọc): cùng bộ dựng với app (src/js/guidebook.js), xem được cả hai cuốn ---------------- */
  function sotay(book, page) {
    const PV = window.ITTS_PREVIEW_URL || 'index.html';
    A.gbHref = (b, p) => '#/so-tay/' + b + (p ? '/' + encodeURIComponent(p) : '');
    const L = Array.isArray(W.GUIDEBOOK) ? W.GUIDEBOOK : [], i = L.findIndex((x) => x && x.id === page);
    return `<div class="qtr-ph"><div><h1>Sổ tay bằng ảnh</h1><p class="qtr-mute">Có hai cuốn sổ tay với ảnh chụp từng màn hình. Cuốn học viên hiện ở menu Sổ tay hướng dẫn của app, cuốn quản trị dành cho nhân sự. Bạn sửa chữ ở thẻ Sửa nội dung.</p></div>
      <div class="qtr-ra"><a class="qtr-btn ghost" href="${i >= 0 ? enc('GUIDEBOOK', [i]) : enc('GUIDEBOOK', [])}">${IC.edit} Sửa ${i >= 0 ? 'trang này' : 'nội dung'}</a></div></div>
      ${A.gbHtml ? A.gbHtml({ books: ['quan-tri', 'hoc-vien'], book: book || 'quan-tri', page, q: A.gbQ || '', href: A.gbHref, open: (p) => (p.book === 'quan-tri' ? p.open : p.open ? PV + p.open : ''), print: (b) => 'huong-dan/index.html#' + b }) : ''}`;
  }

  /* ---------------- Xuất bản & sao lưu ---------------- */
  const merged = () => { const o = {}; KEYS.forEach((k) => { const v = saved(k); if (!same(v, DEF[k])) { o[k] = v; if (A.contentStamp) (o._mv = o._mv || {})[k] = A.contentStamp(k); } }); return o; };
  const nKeys = (m) => Object.keys(m).filter((k) => KEYS.includes(k)).length;
  /* Tên mục nháp: buổi học thì nêu đúng khóa đã sửa, không gọi chung "các khóa khác" */
  function drName(k) {
    const nm = (id) => { const c = courseList().find((x) => x.id === id); return c ? courseName(c) : id; };
    if (k === 'VSTEP_SESSIONS') return 'Bài học ' + nm(A.MAIN_COURSE || 'vstep-b1');
    if (k === 'COURSE_SESSIONS' || k === 'SYLLABUS' || k === 'COURSE_INFO') { const a = saved(k) || {}, b = (k in PUB ? PUB[k] : DEF[k]) || {}, L = [...new Set(Object.keys(a).concat(Object.keys(b)))].filter((id) => !same(a[id], b[id])).map(nm);
      if (L.length) return (k === 'COURSE_SESSIONS' ? 'Bài học ' : k === 'SYLLABUS' ? 'Lộ trình ' : 'Trang giới thiệu ') + L.slice(0, 3).join(', ') + (L.length > 3 ? ` và ${L.length - 3} khóa nữa` : ''); }
    return KEY_NAME[k] || k;
  }
  function publish() {
    const dr = draftKeys(), m = merged();
    return `<div class="qtr-ph"><div><h1>Xuất bản & sao lưu</h1><p class="qtr-mute">Nội dung bạn lưu mới là bản nháp trên máy này. Học viên thấy sau khi ${techWho() ? '<b>' + esc(techWho()) + '</b>' : 'người phụ trách kỹ thuật'} đưa file lên app.</p></div></div>
      ${dr.length ? `<div class="exp-note warn" role="status"><span class="exp-ic" aria-hidden="true">${A.icon.info(18)}</span><p><b>Học viên chưa thấy ${dr.length} mục bạn đã sửa:</b> ${esc(dr.map(drName).join(', '))}. Các mục này chỉ có trên máy này, máy khác không thấy.</p></div>` : `<div class="exp-note" role="status"><span class="exp-ic" aria-hidden="true">${A.icon.check(18)}</span><p>Không còn mục nào chờ xuất bản.</p></div>`}
      <section class="qtr-card" data-tour-at="pub-preview"><h2>1. Xem trước</h2><p>Bạn bật “Xem trước bản nháp” ở thanh trên rồi bấm “Mở app”. Chỉ app trên máy này dùng bản nháp, học viên khác chưa bị ảnh hưởng.</p></section>
      <section class="qtr-card" data-tour-at="pub-file"><h2>2. Tải file và nhờ đưa lên app</h2>
        <ol class="qtr-ol"><li>Tải file nội dung bên dưới. File có mọi thứ bạn đã sửa trên máy này.</li><li>Gửi file cho ${techWho() ? `<b>${esc(techWho())}</b>` : `người quản lý trung tâm${A.zaloNum && A.zaloNum() ? ` (<a href="https://zalo.me/${esc(A.zaloNum())}" target="_blank" rel="noopener">nhắn Zalo</a>)` : ''}`}, kèm lời nhắn “Nhờ đưa file này lên app”.${techWho() ? '' : ` Quản lý ghi tên người đưa file lên app ở <a href="${secHref('CONTACT')}">Thông tin trung tâm</a> để lần sau gửi thẳng.`}</li><li>Khoảng 10 phút sau khi file được đưa lên, học viên mở app là thấy.</li></ol>
        <div class="qtr-row"><button class="qtr-btn pri" data-a="dlpub">Tải file xuất bản</button><button class="qtr-btn ghost" data-a="markpub">Đánh dấu đã xuất bản</button></div>
        <p class="qtr-help">Chỉ khi app đã được đăng lại, bạn mới bấm “Đánh dấu đã xuất bản”. Nút này chỉ tắt lời nhắc ở trang quản trị, không đưa nội dung tới học viên.</p></section>
      <section class="qtr-card" data-tour-at="pub-backup"><h2>3. Sao lưu và khôi phục</h2><div class="qtr-row"><button class="qtr-btn ghost" data-a="backup">Tải bản sao lưu (.json)</button><label class="qtr-btn ghost">Nhập từ file sao lưu<input type="file" accept=".json,application/json" data-a="import" hidden></label><button class="qtr-btn ghost danger" data-a="dropdraft">Bỏ toàn bộ bản nháp</button></div>
        <p class="qtr-help">Bản sao lưu có mọi nội dung bạn đã sửa so với nội dung gốc. Khi bạn nhập file, nội dung được đưa vào bản nháp để xem lại trước khi xuất bản. Chỉ muốn bỏ một lần lưu thì vào <a href="${secHref('history')}">Lịch sử thay đổi</a>.</p></section>`;
  }
  function history() {
    const SN = snaps().map((x) => x.at), log = readJSON(LK, []).slice().reverse(), P = A.pager('log', log, { admin: true });
    return `<div class="qtr-ph"><div><h1>Lịch sử thay đổi</h1><p class="qtr-mute">50 thao tác gần nhất trên máy này. Bấm Quay về bản trước để bỏ một lần lưu và mọi sửa đổi sau đó ở cùng mục.</p></div></div><section class="qtr-card flush" data-pgl="log"><div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl"><thead><tr><th>Thời gian</th><th>Thay đổi</th><th></th></tr></thead><tbody>${P.rows.map((x) => `<tr><td class="qtr-nowrap">${esc(dtx(x.at))}</td><td>${esc(x.what)}${x.by ? `<br><span class="qtr-mute">${esc(x.by)}</span>` : ''}</td><td class="act">${x.snap && SN.includes(x.snap) ? `<button type="button" class="qtr-btn ghost sm" data-a="backto" data-at="${x.snap}">Quay về bản trước</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="2" class="qtr-empty">Chưa có lần lưu nào trên trình duyệt này. Mỗi lần bấm Lưu khi sửa nội dung sẽ được ghi lại ở đây.</td></tr>'}</tbody></table></div>${P.html}</section>`;
  }

  /* ---------------- Phản ánh của học viên ---------------- */
  const RST = [['new', 'Mới', 'red'], ['doing', 'Đang xử lý', 'amb'], ['pub', 'Đã sửa, chờ xuất bản', 'amb'], ['fixed', 'Đã sửa', 'grn'], ['skip', 'Bỏ qua', '']];
  let rpFilter = 'new';
  /* Phản ánh nằm ở máy chủ (hoi.gs, rplist) nên mọi máy quản trị thấy chung danh sách và trạng thái. Bản ghi chỉ có trên máy này (chưa gửi lên được, bản demo) thì gộp thêm vào */
  const rpKey = () => localStorage.getItem((A.mq && A.mq.AKEY) || 'itts-mq-key') || '', rpApi = () => (A.afi && A.afi.api ? A.afi.api() : '');
  const rpSend = (act, p) => fetch(rpApi(), { method: 'POST', body: new URLSearchParams(Object.assign({ action: 'mentor_hoi_' + act, key: rpKey() }, p)) }).then((r) => r.json()).catch(() => ({ ok: false, error: 'net' }));
  function rpAll() { if (!RP.list) return A.reports(); const ids = {}; RP.list.forEach((r) => { ids[r.id] = 1; }); return A.reports().filter((r) => !r.srv && !ids[r.id]).concat(RP.list.map((r) => Object.assign({ _s: 1 }, r))).sort((a, b) => a.at - b.at); }
  function rpLoad(force) {
    if (PORTAL || EMBED || RP.busy || !rpApi() || !rpKey() || (!force && Date.now() - RP.at < 30000)) return;
    RP.busy = true; rpSend('rplist').then((r) => { const s0 = JSON.stringify(RP.list) + RP.err; RP.busy = false; RP.at = Date.now(); if (r && r.ok) { RP.list = r.list || []; RP.err = ''; } else RP.err = (r && r.error) || 'net';
      if (JSON.stringify(RP.list) + RP.err === s0 && route !== 'reports') return; navRedraw(); if ((route === 'reports' || route === 'dash') && !/INPUT|SELECT|TEXTAREA/.test((document.activeElement || {}).tagName || '') && !document.querySelector('.dlg-back')) rerender(); });
  }
  function rpSet(id, st) {
    const r = rpAll().find((x) => x.id === id); if (!r) return Promise.resolve(false);
    const say = () => log('Phản ánh “' + r.where + '” → ' + RST.find((x) => x[0] === st)[1]);
    if (!r._s) { const L = A.reports(), x = L.find((y) => y.id === id); x.status = st; A.saveReports(L); say(); navRedraw(); return Promise.resolve(true); }
    return rpSend('rpset', { id, st, by: localStorage.getItem('itts-adm-ten') || '' }).then((z) => { if (!z.ok && st === 'pub' && z.error === 'data') return rpSet(id, 'fixed'); /* máy chủ bản cũ chưa có trạng thái này */ if (!z.ok) { A.toast('Chưa lưu được trạng thái lên máy chủ. Bạn thử lại nhé.', { type: 'warn' }); return false; } const x = RP.list.find((y) => y.id === id); if (x) Object.assign(x, z.r); say(); navRedraw(); return true; });
  }
  /* Phản ánh đang sửa: ghim lời học viên ở đầu trình soạn, sửa xong bấm Đã sửa ngay tại đó. Nhớ theo tab; chỉ hiện khi còn ở đúng buổi, đề đó */
  const PIN = 'itts-rp-pin', pinAt = (h) => String(h || '').split('/').slice(0, 4).join('/');
  A.rpPin = () => { let p = null; try { p = JSON.parse(sessionStorage.getItem(PIN) || 'null'); } catch (e) { p = null; } if (!p || EMBED || pinAt(A.loc.hash) !== p.at) return ''; const r = rpAll().find((x) => x.id === p.id) || p.r; if (!r) return '';
    return `<section class="qtr-pin" role="note" aria-label="Phản ánh đang sửa"><span class="qtr-pin-i" aria-hidden="true">${A.icon.info(18)}</span><div><b>${esc(r.name || 'Học viên')} phản ánh: ${esc(r.reason)}</b><p>${esc(r.where)}${r.q ? ' · Câu ' + esc(r.q) : ''}</p>${r.text ? `<p class="qtr-pin-t" title="${esc(r.text)}">“${esc(r.text)}”</p>` : '<p class="qtr-mute">Học viên không ghi thêm mô tả.</p>'}</div><div class="qtr-ra">${/^(fixed|pub)$/.test(r.status) ? `<span class="tag er-t-${r.status === 'pub' ? 'amb' : 'grn'}">${RST.find((x) => x[0] === r.status)[1]}</span>` : `<button type="button" class="qtr-btn pri sm" data-rpfix="${esc(r.id)}">Đã sửa</button>`}<a class="qtr-btn ghost sm" href="${secHref('reports')}">Về danh sách</a><button type="button" class="qtr-btn ghost sm" data-rpunpin>Ẩn</button></div></section>`; };
  document.addEventListener('click', (e) => { const t = e.target.closest && e.target.closest('[data-rpgo],[data-rpfix],[data-rpunpin]'); if (!t) return;
    if (t.dataset.rpgo) { rpMk = ''; if (!e.ctrlKey && !e.metaKey && !e.button) { /* trình soạn mở mất một hai giây: báo ngay ở nút rồi mới chuyển trang */ e.preventDefault(); e.stopPropagation(); const go = t.getAttribute('href'); if (t.dataset.di) return; t.dataset.di = '1'; t._busySpin = true; A.busyMark(t, true); setTimeout(() => { A.loc.hash = go; }, 60); } sessionStorage.setItem(PIN, JSON.stringify({ id: t.dataset.rpgo, at: pinAt(t.getAttribute('href')), r: rpAll().find((x) => x.id === t.dataset.rpgo) })); return; }
    if ('rpunpin' in t.dataset) { sessionStorage.removeItem(PIN); t.closest('.qtr-pin').remove(); return; }
    const r1 = rpAll().find((x) => x.id === t.dataset.rpfix) || {}; if (r1.key && !draftKeys().includes(r1.key) && t.dataset.chac !== '1') { A.dialog({ title: 'Bạn chưa sửa gì ở nội dung này', html: '<p class="muted">Ghi là đã sửa thì phản ánh rời khỏi danh sách cần làm.</p>', ok: 'Để tôi sửa', cancel: 'Đã sửa từ trước', cancelV: 'co', cls: 'dlg-sm' }).then((v) => { if (v === 'co' && t.isConnected) { t.dataset.chac = '1'; t.click(); } }); return; }
    const cho = r1.key ? draftKeys().includes(r1.key) : draftKeys().length > 0; /* còn nằm trong bản nháp: học viên chưa thấy */
    A.busyBtn(rpSet(t.dataset.rpfix, cho ? 'pub' : 'fixed').then((ok) => { if (!ok) return; const box = document.querySelector('.qtr-pin'); if (box) { box.outerHTML = A.rpPin(); } A.toast(cho ? `Đã ghi. Học viên thấy bản sửa sau khi ${techWho() || 'người phụ trách kỹ thuật'} đưa file xuất bản lên app.` : 'Đã ghi là đã sửa.', 'ok'); }), t); }, true);
  /* Câu nhỏ học viên báo (r.q): tô nền và cuộn tới đúng câu một lần khi mở trình soạn */
  let rpMk = '';
  A.rpMark = (main) => { let p = null; try { p = JSON.parse(sessionStorage.getItem(PIN) || 'null'); } catch (e) { p = null; } if (!p || !main.querySelector('.qtr-pin')) return; const r = rpAll().find((x) => x.id === p.id) || p.r || {}, el = +r.q > 0 && main.querySelectorAll('.st-child')[+r.q - 1]; if (!el || (r.ed && A.loc.hash !== rpEdit(r))) return;
    el.classList.add('rp-mark'); if (rpMk === p.id) return; rpMk = p.id; setTimeout(() => { const pin = main.querySelector('.qtr-pin'); if (el.isConnected) main.scrollTop += el.getBoundingClientRect().top - main.getBoundingClientRect().top - (pin ? pin.offsetHeight + 20 : 12); }, 60); };
  /* Phản ánh → đúng chỗ trong trình soạn: vị trí trang lúc gửi (r.ed) + số câu học viên ghi (r.q) */
  function rpEdit(r) {
    const n = parseInt(String(r.q || '').replace(/\D+/g, ' ').trim().split(' ')[0], 10);
    /* Hoạt động đã bị xóa hay đổi thứ tự thì lùi về phần, buổi gần nhất còn đó */
    if (r.key && KEYS.includes(r.key) && Array.isArray(r.path)) { let p = r.path.slice(); while (p.length > 1 && get(r.key, p) === undefined) p = p.slice(0, -1); if (p.length !== r.path.length) r = Object.assign({}, r, { path: p }); }
    let h = r.ed && /^#\/soan\//.test(r.ed) ? r.ed : r.key && KEYS.includes(r.key) && Array.isArray(r.path) && get(r.key, r.path) !== undefined ? (STUDIO_KEYS.includes(r.key) ? studioHash(r.key, r.path) : enc(r.key, r.path)) : '';
    if (!h || !(n > 0)) return h;
    const seg = h.replace('#/soan/', '').split('/');
    if (seg[0] === 'luyen-tap' && seg[1] === 'mixed' && seg.length === 4) { const B = ((W.PRACTICE[+seg[2]] || {}).blocks || [])[+seg[3]]; if (B && B.qs && n <= B.qs.length) return h + '/' + (n - 1); }
    if (seg[0] === 'luyen-tap' && seg.length === 3) { const T = W.PRACTICE[+seg[2]]; if (T && T.qs && n <= T.qs.length) return h + '/' + (n - 1); }
    if (seg[0] === 'thi-thu' && seg.length >= 3) {
      const T = W.MOCKS[+seg[1]], sec = +seg[2], i = n - 1; if (!T) return h;
      if (T.secs) { const S = T.secs[sec]; if (!S) return h; let k = i; for (let p = 0; p < S.parts.length; p++) { const P = S.parts[p]; if (P.type === 'qt') { /* một câu chiếm số thứ tự bằng số ý */ let hit = -1; (P.qs || []).forEach((q, j) => { const w = A.qt.raw(q, null).n; if (hit < 0 && k < w) hit = j; else if (hit < 0) k -= w; }); if (hit >= 0) return '#/soan/thi-thu/' + seg[1] + '/' + sec + '/' + p + '/' + hit; continue; } const c = (P.qs || P.items || P.form || []).length; if (k < c) return '#/soan/thi-thu/' + seg[1] + '/' + sec + '/' + p + '/' + k; k -= c; } return h; }
      if (sec === 0) { if (i < T.L.p1.length) return '#/soan/thi-thu/' + seg[1] + '/0/0/' + i; let k = i - T.L.p1.length; for (const [x, key] of [[1, 'p2'], [2, 'p3']]) for (let g = 0; g < T.L[key].length; g++) { const c = T.L[key][g].qs.length; if (k < c) return '#/soan/thi-thu/' + seg[1] + '/0/' + x + '/' + g + '/' + k; k -= c; } }
      if (sec === 1) { let k = i; for (let p = 0; p < T.R.length; p++) { const c = T.R[p].qs.length; if (k < c) return '#/soan/thi-thu/' + seg[1] + '/1/' + p + '/' + k; k -= c; } }
    }
    return h;
  }
  /* Phản ánh thuộc khóa nào: đọc từ vị trí nội dung */
  const rpCourse = (r) => { const p = r.path || [], cid = r.key === 'VSTEP_SESSIONS' ? A.MAIN_COURSE || 'vstep-b1' : r.key === 'COURSE_SESSIONS' ? p[0] : r.key === 'PRACTICE' ? (W.PRACTICE[p[0]] || {}).course : r.key === 'MOCKS' ? (W.MOCKS[p[0]] || {}).course : '', c = cid && courseList().find((x) => x.id === cid); return c ? courseName(c) : ''; };
  const rpNote = () => { if (RP.list && !RP.err) return ''; const S = A.ordAdmin ? A.ordAdmin.state() : {};
    if (S.need) return `<div class="exp-note warn qtr-need"><span class="exp-ic" aria-hidden="true">${A.icon.info(18)}</span><p>${S.bad ? '<b>Mật khẩu máy chủ chưa đúng, bạn nhập lại nhé.</b> ' : ''}Danh sách bên dưới mới chỉ có phản ánh trên máy này. Nhập mật khẩu máy chủ để thấy phản ánh học viên gửi từ máy của họ. ${keyAsk()}</p>${keyForm()}</div>`;
    if (!rpApi() || !RP.err) return RP.busy ? qtrBusy('Đang tải phản ánh…') : '';
    return `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${A.icon.info(18)}</span><p>${/^(key|action)$/.test(RP.err) ? 'Máy chủ bản cũ chưa nhận phản ánh. Danh sách và trạng thái bên dưới chỉ có trên máy này, phản ánh khác nằm ở Zalo của trung tâm.' : 'Chưa tải được phản ánh từ máy chủ. App tự thử lại sau ít phút.'}</p></div>`; };
  function reports() {
    rpLoad(); const all = rpAll().reverse(), cnt = (k) => all.filter((r) => r.status === k).length;
    const list = rpFilter === 'all' ? all : all.filter((r) => r.status === rpFilter), P = A.pager('reports', list, { admin: true, key: rpFilter });
    return `<div class="qtr-ph"><div><h1>Phản ánh của học viên</h1><p class="qtr-mute">Đây là phản ánh học viên gửi từ từng câu, hoạt động hoặc bài thi. Bạn bấm Sửa câu này để mở đúng chỗ. ${RP.list ? 'Danh sách và trạng thái dùng chung cho mọi máy quản trị' + (all.some((r) => !r._s) ? ', trừ phản ánh ghi “Chỉ trên máy này”.' : '.') : ''}</p></div>${rpApi() && rpKey() ? `<div class="qtr-ra"><span class="qtr-mute" role="status">${RP.busy ? 'Đang cập nhật…' : RP.at ? 'Cập nhật lúc ' + dtx(RP.at) : ''}</span><button type="button" class="qtr-btn ghost" data-a="rpreload"${RP.busy ? ' disabled' : ''}>Tải lại</button></div>` : ''}</div>${rpNote()}
      <div class="qtr-chips" data-tour-at="rp-filter" role="group" aria-label="Lọc theo trạng thái">${[['all', 'Tất cả', all.length]].concat(RST.map((x) => [x[0], x[1], cnt(x[0])])).map((x) => `<button class="qtr-chip" data-a="rpf" data-f="${x[0]}" aria-pressed="${rpFilter === x[0]}">${x[1]} <small>${x[2]}</small></button>`).join('')}</div>
      ${rpFilter !== 'all' && all.length > list.length ? `<p class="qtr-mute" role="status">Đang lọc: <b>${RST.find((x) => x[0] === rpFilter)[1]}</b> · ${list.length} trong ${all.length} phản ánh. <button type="button" class="qtr-btn ghost sm" data-a="rpf" data-f="all">Xem tất cả</button></p>` : ''}
      <section class="qtr-card flush" data-pgl="reports"><div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl xep qtr-rp" data-tour-at="rp-table"><thead><tr><th>Thời gian</th><th>Vị trí</th><th>Loại</th><th>Mô tả của học viên</th><th>Trạng thái</th><th class="act"><span class="vh">Thao tác</span></th></tr></thead><tbody>
      ${P.rows.map((r) => `<tr><td class="qtr-nowrap">${esc(dtx(r.at))}</td>
        <td>${rpCourse(r) ? `<small class="qtr-mute">${esc(rpCourse(r))}</small><br>` : ''}<b>${esc(r.where)}</b>${r.q ? `<br><small class="qtr-mute">Câu ${esc(r.q)}</small>` : ''}</td><td>${esc(r.reason)}</td><td>${r.text ? esc(r.text) : '<span class="qtr-mute">(không có)</span>'}${r.name || r.phone ? `<br><small class="qtr-mute">${esc(r.name || 'Học viên')} gửi${r.phone ? ` · <a href="https://zalo.me/${esc(r.phone)}" target="_blank" rel="noopener" title="Nhắn Zalo">${esc(r.phone)}</a>` : ''}</small>` : ''}</td>
        <td><select class="qtr-in qtr-st" data-rp="${esc(r.id)}" aria-label="Trạng thái">${RST.map((x) => `<option value="${x[0]}" ${r.status === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select>${r.by && r.status !== 'new' ? `<br><small class="qtr-mute">${esc(r.by)}</small>` : ''}${RP.list && !r._s ? '<br><small class="qtr-mute">Chỉ trên máy này</small>' : ''}</td>
        <td class="act"><div class="qtr-ra">${rpEdit(r) ? `<a class="qtr-btn ghost sm" data-rpgo="${esc(r.id)}" href="${esc(rpEdit(r))}">${IC.edit} Sửa câu này</a>` : ''}<a class="qtr-btn ghost sm" href="${esc(appHref(r.link || ''))}"${appTarget}>${IC.ext} Xem trong app</a><button class="qtr-btn ghost sm danger" data-a="rpdel" data-id="${esc(r.id)}">${IC.trash} Xóa</button></div></td></tr>`).join('') || `<tr><td colspan="6" class="qtr-empty">${all.length ? (rpFilter === 'new' ? 'Không có phản ánh mới. Các phản ánh đã xử lý nằm ở bộ lọc khác.' : 'Không có phản ánh nào ở trạng thái này.') : 'Chưa có phản ánh nào. Khi học viên bấm nút “Phản ánh” ở một câu trong app, phản ánh sẽ hiện ở đây.'}</td></tr>`}</tbody></table></div>${P.html}</section>`;
  }

  /* ---------------- Nội dung cần xem lại (trước đây "Tốc độ học"; số liệu đo ở app, xem src/js/pace.js) ----------------
     Dành cho người soạn nội dung: hoạt động nào học viên làm lâu bất thường hoặc hay sai, để sửa đề, thêm gợi ý.
     Chưa đủ lượt làm thật (bản demo không có máy chủ) thì hiện số liệu mẫu, có nhãn rõ ràng. */
  function paceSample() {
    let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const out = [], t0 = Date.now() - 3 * 864e5;
    /* hồ sơ: [chậm gấp, tỉ lệ đúng, khả năng làm vội khi sai] */
    const add = (k, kd, e, prof, n) => { for (let i = 0; i < n; i++) { const ok = prof[1] == null ? null : rnd() < prof[1], rushed = ok === false && rnd() < prof[2];
      out.push({ k: k + (k[0] === 'q' ? ':s' + i : ''), kd, e, t: Math.max(2, Math.round(e * (rushed ? 0.22 : prof[0] * (0.8 + rnd() * 0.4)))), ok, at: t0 + out.length * 9e4 }); } };
    const L = []; (W.VSTEP_SESSIONS || []).slice(0, 3).forEach((ses) => (ses.parts || []).forEach((pt, pi) => (pt.pages || []).forEach((q, gi) => L.push({ k: `l:${ses.id}:${pi}:${gi}`, kd: 'l.' + q.kind, e: A.pace.est.lesson(q), soft: ['theory', 'cards', 'dialogue'].includes(q.kind) }))));
    const graded = L.filter((x) => !x.soft), soft = L.filter((x) => x.soft);
    const PROF = [[2.1, 0.45, 0.2], [1.9, 0.85, 0], [1.05, 0.5, 0.8], [1, 0.9, 0], [0.95, 0.8, 0.1], [1.1, 0.75, 0.1]];
    graded.filter((x, i) => i % 3 === 0).slice(0, 12).forEach((x, i) => add(x.k, x.kd, x.e, PROF[i % PROF.length], 6 + (i % 4)));
    soft.slice(0, 4).forEach((x, i) => add(x.k, x.kd, x.e, [i ? 1 : 1.8, null, 0], 6));
    const Q = A.allQs ? A.allQs() : [];
    Q.filter((x, i) => i % 5 === 0).slice(0, 8).forEach((c, i) => add('q:' + c.k, 'q.' + c.t, A.pace.est.drill(c.T, c.q), PROF[(i + 2) % PROF.length], 7));
    return out;
  }
  function paceReport() {
    const P = A.pace, real = ((A.store.get().pace || {}).s) || [], realS = P.stats();
    const sample = realS.R == null, raw = sample ? paceSample() : real, S = sample ? P.stats(raw) : realS, V = P.valid(raw);
    const med = (L) => { const a = L.slice().sort((x, y) => x - y), m = a.length >> 1; return a.length ? (a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2) : 0; };
    const x = (v) => v == null ? '–' : 'gấp ' + v.toFixed(1).replace('.', ',');
    const pct = (v) => v == null ? '<span class="qtr-mute">không chấm</span>' : Math.round(v * 100) + '%';
    const sec = (v) => v >= 60 ? A.fmt(Math.round(v)) : Math.round(v) + ' giây';
    const src = (kd) => kd[0] === 'l' ? 'Bài học' : 'Luyện tập';
    /* Nhận xét cho người soạn: nói thẳng nên làm gì */
    const look = (o) => o.slow && o.acc != null && o.acc < 0.7 ? ['amb', 'Lâu và hay sai', 'Đề có thể khó hiểu hoặc đáp án gây tranh cãi. Đọc lại đề, đáp án, thêm giải thích.']
      : o.rushy ? ['amb', 'Hay làm vội', 'Học viên chọn nhanh rồi sai. Cân nhắc thêm gợi ý hoặc nhắc đọc kỹ.']
      : o.acc != null && o.acc < 0.6 ? ['amb', 'Hay sai', 'Kiểm tra đáp án đúng, câu nhiễu có quá giống đáp án không.']
      : o.slow ? ['amb', 'Lâu hơn dự kiến', 'Nội dung dài hoặc hướng dẫn chưa rõ. Cân nhắc rút gọn, chia nhỏ.']
      : ['grn', 'Ổn', ''];
    const tag = (o) => { const l = look(o); return `<span class="qtr-tag ${l[0]}"${l[2] ? ` title="${esc(l[2])}"` : ''}>${l[1]}</span>`; };
    const kinds = S.kinds.filter((k) => k.enough).sort((a, b) => (b.Rk || 0) - (a.Rk || 0));
    const kindRows = kinds.map((k) => { const L = V.filter((s) => s.kd === k.kd); return `<tr><td><b>${esc(k.name)}</b></td><td>${src(k.kd)}</td><td>${k.n}</td><td>${sec(med(L.map((s) => s.t)))}</td><td>${x(k.Rk)}</td><td>${pct(k.acc)}</td><td class="qtr-nowrap">${tag(k)}</td></tr>`; }).join('');
    /* Từng hoạt động: gộp theo mã hoạt động (bỏ mã lượt của Luyện dạng) */
    const where = (k) => {
      const p = k.split(':');
      if (p[0] === 'l') { const si = W.VSTEP_SESSIONS.findIndex((x) => x.id === p[1]), ses = W.VSTEP_SESSIONS[si]; return ses ? { w: `Bài ${ses.no} · Phần ${+p[2] + 1} · ${A.sttMan && ses.parts[p[2]] ? 'Câu ' + A.sttMan(ses.parts[p[2]], parseInt(p[3], 10), +p[3].split('.')[1] || 0) : ''}`, ed: `#/soan/khoa-hoc/${A.MAIN_COURSE || 'vstep-b1'}/${si}/${p[2]}/${parseInt(p[3], 10)}`, app: A.url.lesson(p[1], +p[2]) } : null; }
      if (p[0] === 'q') { const mb = /^(.*)~(\d+)$/.exec(p[1]), ti = W.PRACTICE.findIndex((x) => x.id === (mb ? mb[1] : p[1])), T = W.PRACTICE[ti]; if (T && mb) return { w: `${T.title} · Phần ${+mb[2] + 1} · Câu ${+p[2] + 1}`, ed: enc('PRACTICE', [ti, 'blocks', +mb[2], 'qs', +p[2]]), app: A.url.exam(mb[1]) }; return T ? { w: `${T.title} · Câu ${+p[2] + 1}`, ed: enc('PRACTICE', [ti, 'qs', +p[2]]), app: A.url.exam(p[1]) } : null; }
      return null;
    };
    const slowAt = Math.max(1.3, 1.6 * (S.R || 1));
    const by = {}; V.forEach((s) => { const id = s.k.split(':').slice(0, s.k[0] === 'q' ? 3 : 4).join(':'); (by[id] = by[id] || []).push(s); });
    const acts = Object.keys(by).map((id) => { const L = by[id], g = L.filter((s) => s.ok != null), r = med(L.map((s) => s.t / s.e)), acc = g.length ? g.filter((s) => s.ok).length / g.length : null, rush = L.filter(P.rushed).length;
      const o = { id, L, w: where(id), kd: L[0].kd, t: med(L.map((s) => s.t)), r, acc, rush, slow: L.length >= 3 && r >= slowAt, rushy: rush >= 3 };
      o.score = (o.slow ? 2 : 0) + (acc != null && acc < 0.7 ? 2 : 0) + (o.rushy ? 1 : 0) + r / 10; return o; })
      .filter((a) => a.w).sort((a, b) => b.score - a.score).slice(0, 12);
    const flagged = acts.filter((a) => look(a)[1] !== 'Ổn').length;
    const actRows = acts.map((a) => `<tr><td style="min-width:220px"><b>${esc(a.w.w)}</b><br><small class="qtr-mute">${esc(P.label(a.kd))}</small></td><td>${a.L.length}</td><td>${sec(a.t)}</td><td>${x(a.r)}</td><td>${pct(a.acc)}</td><td style="min-width:220px">${tag(a)}${look(a)[2] ? `<br><small class="qtr-mute">${esc(look(a)[2])}</small>` : ''}</td>
      <td class="act"><div class="qtr-ra"><a class="qtr-btn ghost sm" href="${esc(a.w.ed)}">${IC.edit} Sửa nội dung</a><a class="qtr-ib" href="${appHref(a.w.app)}"${appTarget} aria-label="Xem trong app">${IC.ext}</a></div></td></tr>`).join('');
    const tbl = (head, rows, empty) => `<div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl"><thead><tr>${head.map((h) => `<th${h === '' ? ' class="act"' : ''}>${h || '<span class="vh">Thao tác</span>'}</th>`).join('')}</tr></thead><tbody>${rows || `<tr><td colspan="${head.length}" class="qtr-empty">${empty}</td></tr>`}</tbody></table></div>`;
    const tiles = [['Lượt làm đã ghi nhận', V.length], ['Câu nên xem lại', flagged], ['Dạng câu học viên làm lâu', kinds.filter((k) => k.slow).length]];
    const banner = sample ? `<section class="qtr-card er-alert"><span class="qtr-tag amb">Số liệu mẫu</span> Vì chưa đủ lượt làm thật, bảng dưới đang dùng số liệu mẫu để bạn làm quen. Nút Sửa nội dung vẫn mở đúng câu thật. ${realS.need < 15 ? `Trên máy này đã có ${15 - realS.need}/15 lượt làm thật.` : ''} Khi app có máy chủ, số liệu của mọi học viên sẽ thay vào đây.</section>` : '';
    const tech = `<details class="qtr-card qtr-grp"><summary><b>Cách tính số liệu (dành cho kỹ thuật)</b></summary><div class="qtr-help">
      <p>App đo thời gian học viên thật sự thao tác trên mỗi trang bài học và mỗi câu Luyện nhanh, Luyện dạng (không tính lúc rời tab, đứng yên quá lâu; tải lại trang thì cộng tiếp). “So với dự kiến” = thời gian thật chia thời gian ước theo độ dài nội dung. Học viên không thấy đồng hồ, chỉ nhận gợi ý bằng lời.</p>
      <p>“Lâu hơn dự kiến”: trung vị chậm hơn 1,6 lần nhịp chung (và hơn 1,3 lần dự kiến). Cần ít nhất 15 lượt chung và 5 lượt cùng dạng. “Làm vội”: trả lời dưới 1/3 thời gian dự kiến mà sai, từ 3 lần trở lên.</p>
      <p>Bản demo chưa có máy chủ nên chỉ đọc được số liệu của trình duyệt này${APP_URL ? ' (trang quản trị chạy riêng không thấy số liệu của app)' : ''}. Cần backend: gửi lượt đo về máy chủ, gộp nhiều học viên, lấy trung vị của mọi học viên làm mốc cho từng câu. Xem docs/02-ghi-chu-tinh-nang.md, mục Nhịp học.</p></div></details>`;
    return `<div class="qtr-ph"><div><h1>Câu học viên hay vấp</h1><p class="qtr-mute">Đây là những câu học viên làm lâu bất thường hoặc hay sai. Bạn dựa vào đó để sửa đề, thêm gợi ý hoặc giải thích rõ hơn.</p></div></div>
      ${banner}
      <div class="qtr-stats">${tiles.map((t) => `<div class="qtr-stat"><small>${t[0]}</small><b>${t[1]}</b></div>`).join('')}</div>
      <section class="qtr-card flush"><div class="qtr-ch"><h2>Câu nên xem lại trước</h2></div><p class="qtr-help">Xếp từ đáng xem nhất, kèm gợi ý nên sửa gì.</p>
        ${tbl(['Vị trí', 'Lượt làm', 'Thời gian thường mất', 'So với dự kiến', 'Tỉ lệ đúng', 'Nhận xét', ''], actRows, 'Chưa có lượt làm nào.')}</section>
      <section class="qtr-card flush"><div class="qtr-ch"><h2>Theo dạng câu</h2></div><p class="qtr-help">Dạng câu nào cả lớp làm lâu hoặc hay sai, để xem lại cách ra đề của cả template.</p>
        ${tbl(['Dạng câu', 'Ở đâu', 'Lượt làm', 'Thời gian thường mất', 'So với dự kiến', 'Tỉ lệ đúng', 'Nhận xét'], kindRows, 'Chưa dạng câu nào đủ 5 lượt làm.')}</section>
      ${tech}`;
  }

  /* ---------------- Hồ sơ đăng ký thi ---------------- */
  let erFilter = 'open', erShowId = false;
  const ERS = () => A.REG_STATUS;
  const erTag = (id) => { const s = ERS().find((x) => x.id === id) || { name: id, tone: 'gray' }; return `<span class="tag er-t-${s.tone}">${esc(s.name)}</span>`; };
  const erDays = (d) => d ? Math.round((new Date(d + 'T00:00:00') - new Date(A.today() + 'T00:00:00')) / 864e5) : null;
  /* ---------------- Yêu cầu tư vấn (lựa chọn “Được tư vấn trước” trong hộp Mua thêm của app) ---------------- */
  const CST = [['new', 'Mới', 'red'], ['called', 'Đã liên hệ', 'amb'], ['won', 'Đã mua', 'grn'], ['lost', 'Chưa mua', '']];
  let csFilter = 'new';
  function consults() {
    const all = A.consults().slice().reverse(), cnt = (k) => all.filter((r) => r.status === k).length;
    const list = csFilter === 'all' ? all : all.filter((r) => r.status === csFilter), P = A.pager('consults', list, { admin: true, key: csFilter });
    return `<div class="qtr-ph"><div><h1>Yêu cầu tư vấn</h1><p class="qtr-mute">Khi học viên chọn “${esc((W.CONSULT || {}).title || 'Hỏi tư vấn trước')}” trong app, yêu cầu sẽ hiện ở đây. Dòng ghi "Qua Zalo" là học viên đã mở Zalo của trung tâm để nhắn trực tiếp. Dòng có số điện thoại là học viên chờ trung tâm gọi lại. Liên hệ xong, bạn đổi trạng thái để dễ theo dõi. Bản demo chưa có máy chủ nên bạn chỉ thấy yêu cầu gửi từ trình duyệt này${APP_URL ? ' (trang quản trị chạy riêng không thấy dữ liệu của app)' : ''}.</p></div><div class="qtr-ra"><a class="qtr-btn ghost" href="${secHref('CONSULT')}">${IC.edit} Sửa chữ, bật tắt</a></div></div>
      <div class="qtr-chips" data-tour-at="cs-filter" role="group" aria-label="Lọc theo trạng thái">${[['all', 'Tất cả', all.length]].concat(CST.map((x) => [x[0], x[1], cnt(x[0])])).map((x) => `<button class="qtr-chip" data-a="csf" data-f="${x[0]}" aria-pressed="${csFilter === x[0]}">${x[1]} <small>${x[2]}</small></button>`).join('')}</div>
      <section class="qtr-card flush" data-pgl="consults"><div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl" data-tour-at="cs-table"><thead><tr><th>Gửi lúc</th><th>Học viên</th><th>Đang xem</th><th>Muốn hỏi</th><th>Trạng thái</th><th class="act"><span class="vh">Thao tác</span></th></tr></thead><tbody>
      ${P.rows.map((r) => `<tr><td class="qtr-nowrap">${esc(dtx(r.at))}</td>
        <td><b>${esc(r.name || '')}</b>${r.via === 'zalo' ? `${r.name ? '<br>' : ''}<span class="qtr-mute">Qua Zalo</span>` : ''}${r.phone ? `<br><a class="qtr-mute" href="tel:${esc(r.phone)}">${esc(r.phone)}</a>` : ''}</td><td>${esc(r.topic || '')}</td><td style="white-space:pre-line">${r.note ? esc(r.note) : '<span class="qtr-mute">(không ghi)</span>'}</td>
        <td><select class="qtr-in qtr-st" data-cs="${esc(r.id)}" aria-label="Trạng thái">${CST.map((x) => `<option value="${x[0]}" ${r.status === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></td>
        <td class="act"><div class="qtr-ra"><button class="qtr-ib danger" data-a="csdel" data-id="${esc(r.id)}" aria-label="Xóa yêu cầu">${IC.trash}</button></div></td></tr>`).join('') || `<tr><td colspan="6" class="qtr-empty">${all.length ? (csFilter === 'new' ? 'Không có yêu cầu mới. Các yêu cầu đã liên hệ nằm ở bộ lọc khác.' : 'Không có yêu cầu nào ở trạng thái này.') : 'Chưa có yêu cầu tư vấn nào. Khi học viên chọn “' + esc((W.CONSULT || {}).title || 'Hỏi tư vấn trước') + '” trong app, yêu cầu sẽ hiện ở đây.'}</td></tr>`}</tbody></table></div>${P.html}</section>`;
  }
  /* ---------------- Điều hành buổi (Hỏi Mentor qua Zoom, src/js/mentorq.js) ----------------
     Mentor xem ai đang trong phòng, ai đang chờ, mời người kế tiếp, trả lời tin nhắn hỏi Mentor. Dùng cài đặt đang sửa (W.MENTOR_ROOM). */
  A.mqCfg = () => W.MENTOR_ROOM;
  let mqAsk = 'new';
  /* Chọn lại học viên đã gặp hôm nay (anh chọn phương án A, 16/12/2026): mqSel = id lượt đã xong đang xem lại ('' = lượt hiện tại);
     mqNTab = thẻ đang mở của ô soạn (note Ghi chú riêng, tip Lời dặn học viên) */
  let mqSel = '', mqNTab = 'note', mqQOpen = false;
  const mqTHint0 = (() => { try { return !!localStorage.getItem('itts-mq-thint'); } catch (er) { return true; } })();
  const mqTime = (t) => A.mq.when(t); /* "15:09" hôm nay, "15:09 14/12" ngày khác, theo giờ VN (giống trang Hỏi Mentor) */
  const mqFiles = (L) => (L && L.length ? '<br>' + L.map((f) => `<span class="tag">${esc(f.name)}</span>`).join(' ') : '');
  /* Máy chủ chạy thử (Apps Script): mật khẩu máy chủ lưu trên máy này; cài đặt hàng chờ gửi lên máy chủ khi đổi */
  const MQ_CFG_KEYS = ['on', 'slots', 'days', 'rooms', 'turnMins', 'lastMins', 'callSecs', 'breakSecs', 'maxCalls', 'maxQueue', 'autoNext'];
  const mqCfgSync = () => {
    if (PORTAL || !A.mq || !A.mq.api() || !localStorage.getItem(A.mq.AKEY)) return; /* Cổng Mentor không gửi cài đặt (việc của quản trị) */
    const C = A.mq.cfg(), o = {}; MQ_CFG_KEYS.forEach((k) => { if (C[k] != null) o[k] = C[k]; });
    const j = JSON.stringify(o), sent = A.mq.api() + j;
    if (localStorage.getItem('itts-mq-cfgsent') === sent) return;
    A.mq.send('cfg', { cfg: j }).then((r) => { if (r && r.ok) localStorage.setItem('itts-mq-cfgsent', sent); });
  };
  const mqServer = () => {
    const SV = A.mq.srv();
    if (SV === 'wait') return `<section class="qtr-card" data-tour-at="mq-server">${qtrBusy(A.mq.tx('mpSrvWait'))}</section>`;
    if (SV === 'no') return `<section class="qtr-card" data-tour-at="mq-server"><p><span class="tag er-t-amb">Máy chủ chưa có mã Hỏi Mentor</span></p><p class="qtr-mute">Đã điền địa chỉ máy chủ ở thẻ <a href="${secHref('MENTOR_ROOM')}">Khung giờ & phòng</a> nhưng máy chủ chưa trả lời như máy chủ Hỏi Mentor: dự án Apps Script chưa thêm file mentor.gs, chưa thay file nhận đăng ký bản mới, hoặc chưa triển khai Phiên bản mới. Trong lúc đó app vẫn chạy như bản demo và không gửi gì lên máy chủ. Làm xong các bước trong hướng dẫn "Nối Zoom chạy thử" (docs/08) rồi bấm Kiểm tra lại.</p><div class="qtr-ra" style="justify-content:flex-start"><button class="qtr-btn ghost" data-a="mqping">Kiểm tra lại</button></div></section>`;
    if (!SV) return `<section class="qtr-card" data-tour-at="mq-server"><p class="qtr-mute"><b>Bản demo:</b> chưa nối máy chủ, hàng chờ chỉ nằm trong trình duyệt này. Để chạy thử với học viên thật và phòng Zoom thật, làm theo hướng dẫn "Nối Zoom chạy thử" (docs/08) rồi điền địa chỉ Apps Script ở thẻ <a href="${secHref('MENTOR_ROOM')}">Khung giờ & phòng</a>.</p></section>`;
    const N = A.mq.net(), key = localStorage.getItem(A.mq.AKEY) || '';
    const st = N.net === false ? '<span class="tag er-t-red">Không kết nối được máy chủ</span>' : N.err === 'key' ? '<span class="tag er-t-red">Sai mật khẩu máy chủ</span>' : N.at ? '<span class="tag er-t-grn">Đã nối máy chủ</span> <span class="qtr-mute">cập nhật ' + A.mq.hm(N.at) + '</span>' : '<span class="tag">Đang kết nối…</span>';
    const open = !key || N.err === 'key' || N.net === false;
    return `<details class="qtr-card mqc-srv" data-tour-at="mq-server"${open ? ' open' : ''}><summary>${st}${N.zoom === false ? ' <span class="tag er-t-amb">Máy chủ chưa có khóa Zoom</span>' : N.zoom ? ' <span class="tag er-t-grn">Zoom sẵn sàng</span>' : ''}<span class="qtr-mute mqc-srv-m">Mật khẩu, kết nối</span></summary>${A.mq.roomsOff().length && A.mq.api() ? `<p>${A.mq.roomsOff().map((r) => '<b>' + esc(r.name || r.id) + '</b>').join(', ')} chưa nối phòng Zoom nên học viên chưa thấy. <span class="qtr-ra" style="display:inline-flex;justify-content:flex-start">${A.mq.roomsOff().map((r) => `<button class="qtr-btn sm" data-a="mqroomset" data-room="${esc(r.id)}">Nối phòng Zoom cho ${esc(r.name || r.id)}</button>`).join('')}</span></p>` : ''}
      <div class="qtr-ra" style="justify-content:flex-start;flex-wrap:wrap"><label class="vh" for="mq-key">Mật khẩu máy chủ</label>${pwBox(`<input id="mq-key" class="qtr-in" type="password" autocomplete="off" placeholder="Mật khẩu máy chủ" value="${esc(key)}">`, 'max-width:260px')}<button class="qtr-btn ghost" data-a="mqkey">${key ? 'Đổi mật khẩu' : 'Lưu mật khẩu'}</button><button class="qtr-btn ghost" data-a="mqping">Kiểm tra máy chủ</button></div>
      <p class="qtr-mute">Mật khẩu này do người phụ trách kỹ thuật đặt ở máy chủ, chỉ lưu trên máy này để xem các phòng, mời Mentor ra và khóa, lưu tài khoản Mentor, cộng bù. Cài đặt khung giờ, phòng, thời lượng lượt tự gửi lên máy chủ khi mở trang này.</p></details>`;
  };
  let mqCredBy = (A.mq && localStorage.getItem(A.mq.BYK)) || '';
  /* Lượt đã gặp (hôm nay và gần đây) + cộng bù: ghi nhận sai sót (Zoom lỗi, mentor vắng, trừ nhầm), cộng lại buổi cho học viên, ghi lý do, người cộng, giờ */
  const mqAnsD = {}; /* Tin nhắn hỏi Mentor: câu trả lời đang gõ dở theo mã câu hỏi */
  const MQ_WHY = { time: 'hết giờ lượt', self: 'học viên rời phòng', mentor: 'mentor kết thúc', nocall: 'gọi không vào', closed: 'hết ca', gone: 'học viên vắng quá lâu' };
  const mqTurns = (d) => {
    const T = d.list.concat(d.hist).filter((e) => ['done', 'skip'].includes(e.status) || (e.status === 'left' && e.endWhy === 'closed')).sort((a, b) => (b.endAt || b.at) - (a.endAt || a.at)), C = d.cred || [], P = A.pager('mq-turns', T, { admin: true });
    const credOf = (id) => C.filter((c) => c.entry === id);
    return `<h2 class="qtr-h2">${PORTAL ? 'Lượt đã gặp gần đây' : 'Lượt đã gặp và cộng bù'}</h2>
      <section class="qtr-card flush" data-pgl="mq-turns"><div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl" data-tour-at="mq-turns"><thead><tr><th>Lúc</th><th>Học viên</th><th>Phòng</th><th>Kết quả</th><th>Cộng bù</th>${PORTAL ? '' : '<th class="act"><span class="vh">Thao tác</span></th>'}</tr></thead><tbody>
      ${P.rows.map((e) => { const cr = credOf(e.id), r = A.mq.rooms().find((x) => x.id === e.room); return `<tr><td class="qtr-nowrap">${mqTime(e.inAt || e.endAt || e.at)}</td><td><b>${esc(e.name || '')}</b></td><td>${r ? esc(A.mq.roomName(r)) : ''}</td>
        <td>${e.status === 'done' ? 'Đã gặp' : e.status === 'left' ? 'Chưa gặp được' : 'Lỡ lượt'}${e.status === 'left' ? ' <span class="qtr-mute">(' + (e.missed || e.calls ? 'đã gọi thì hết ca' : 'chờ tới hết ca') + ')</span>' : e.status === 'skip' ? ' <span class="qtr-mute">(' + esc(A.mq.skipTx(e).toLowerCase()) + ')</span>' : e.endWhy ? ' <span class="qtr-mute">(' + esc(MQ_WHY[e.endWhy] || e.endWhy) + ')</span>' : ''}${e.usedSession ? '<br><span class="tag">trừ 1 ngày (lượt đầu trong ngày)</span>' : ''}</td>
        <td>${cr.map((c) => `<span class="tag er-t-grn">+${+c.n || 1} buổi</span> ${esc(c.why || '')}<br><span class="qtr-mute">${esc(c.by || '')}${c.by ? ' · ' : ''}${mqTime(c.at)}</span>`).join('<br>') || '<span class="qtr-mute">Chưa</span>'}</td>
        ${PORTAL ? '' : `<td class="act"><div class="qtr-ra"><button class="qtr-btn ghost sm" data-a="mqcred" data-id="${esc(e.id)}">Cộng bù</button></div></td>`}</tr>`; }).join('') || `<tr><td colspan="${PORTAL ? 5 : 6}" class="qtr-empty">${PORTAL ? 'Chưa có lượt nào. Lượt học viên đã vào phòng hoặc bị lỡ sẽ hiện ở đây.' : 'Chưa có lượt nào. Lượt học viên đã vào phòng hoặc bị lỡ hiện ở đây để trung tâm ghi nhận sai sót và cộng bù.'}</td></tr>`}</tbody></table></div>${P.html}</section>`;
  };
  /* ---------------- Ca trực trong Điều hành buổi: Zoom ngay trong trang (vai chủ trì khi máy chủ có app Server-to-Server OAuth), người đang trong phòng, đồng hồ lượt, mời / xong lượt / cộng bù ---------------- */
  let mqHostRoom = '', mqHostPicked = false, mqZ = { st: '' }, mqSig = '', mqAdm = {}, mqOddSeen = '', mqSeenW = null;
  /* Bíp ngắn khi có người lạ vào phòng chờ Zoom */
  /* Âm thanh gọi thầy: một AudioContext dùng chung, mở khóa bằng lần bấm Vào trực (trình duyệt chỉ cho phát tiếng sau khi người dùng bấm).
     mqSnd: '' chưa thử, 'ok' kêu được, 'block' trình duyệt đang chặn (hiện nút Bật âm thanh) */
  let mqAC = null, mqSnd = '';
  const mqAudio = () => { try { if (!mqAC) mqAC = new (window.AudioContext || window.webkitAudioContext)(); if (mqAC.state === 'suspended') mqAC.resume().catch(() => {}); } catch (e) { mqAC = null; } return mqAC; };
  const mqTone = (c, f, at, len, vol) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + len); o.connect(g); g.connect(c.destination); o.start(at); o.stop(at + len + 0.05); };
  const mqBeep = (ring) => { const c = mqAudio(); if (!c || c.state !== 'running') { if (mqSnd !== 'block') { mqSnd = 'block'; setTimeout(rerender, 0); } return false; } const t = c.currentTime + 0.02; if (ring) [0, 0.45, 1.2, 1.65].forEach((d, i) => mqTone(c, i % 2 ? 660 : 880, t + d, 0.35, 0.18)); else mqTone(c, 880, t, 0.35, 0.1); return true; };
  /* Gọi trong lúc bấm (Vào trực, Bật âm thanh): mở khóa âm thanh và giọng đọc, phát một tiếng ngắn rồi kiểm xem có kêu thật không */
  /* Gọi thầy bằng file ghi âm (giọng người đọc tự nhiên, 16/12/2026) thay cho giọng máy đọc chữ: lần đầu có học viên chờ phát câu gọi
     (mặc định assets/mentor/goi-thay.mp3, admin › Mentor › Khung giờ & phòng tải file khác lên được), các lần nhắc sau chỉ phát tiếng chuông */
  const MQ_CHIME = 'assets/mentor/chuong.mp3', mqClip = {}; let mqOn = [], mqTieng = 0;
  /* Câu gọi Mentor theo thẻ tài khoản (16/12/2026): Thầy/Cô, giọng nữ/nam. File: goi-thay, goi-co (+ -nam). callSound ở Cài đặt Mentor (nếu có) dùng chung cho mọi Mentor */
  const mqVoiceFile = (m) => 'assets/mentor/goi-' + (m && m.xung === 'cô' ? 'co' : 'thay') + (m && m.voice === 'nam' ? '-nam' : '') + '.mp3';
  const mqCallUrl = () => String(A.mq.cfg().callSound || '').trim() || mqVoiceFile(PORTAL ? ME : null);
  const mqLoad = (url) => { const c = mqAudio(); if (!c) return Promise.reject(new Error('audio')); if (!mqClip[url]) mqClip[url] = fetch(url).then((r) => { if (!r.ok) throw new Error('http'); return r.arrayBuffer(); }).then((a) => new Promise((ok, no) => c.decodeAudioData(a, ok, no))).catch((e) => { delete mqClip[url]; throw e; }); return mqClip[url]; };
  const mqPlay = (url) => { const c = mqAudio(); if (!c || c.state !== 'running') { if (mqSnd !== 'block') { mqSnd = 'block'; setTimeout(rerender, 0); } return false; } const T = mqTieng; mqLoad(url).then((b) => { if (T !== mqTieng) return; const s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(); mqOn.push(s); s.onended = () => { mqOn = mqOn.filter((x) => x !== s); }; }).catch(() => mqBeep(true)); return true; };
  /* Phòng Mentor đã mở, hoặc Mentor bấm Vào phòng: tắt câu gọi đang đọc dở, không để lọt vào mic của phòng (24/12/2026) */
  const mqHush = () => { mqTieng++; mqOn.splice(0).forEach((x) => { try { x.stop(); } catch (e) { /* bỏ qua */ } }); };
  const mqUnlock = () => { const c = mqAudio(); mqLoad(mqCallUrl()).catch(() => {}); mqLoad(MQ_CHIME).catch(() => {}); if (c) { try { mqTone(c, 880, c.currentTime + 0.02, 0.2, 0.08); } catch (e) { /* bỏ qua */ } } setTimeout(() => { const v = mqAC && mqAC.state === 'running' ? 'ok' : 'block'; if (v !== mqSnd) { mqSnd = v; rerender(); } }, 400); };
  /* Chuông lặp lại gọi thầy: có học viên chờ mà thầy chưa vào phòng Mentor hoặc đang giải lao. Kêu ngay rồi mỗi 20 giây tới khi thầy thao tác */
  const MQ_BOOT = Date.now();
  let mqRing = null, mqRingAt = 0, mqRingN = 0, mqRingOff = 0, mqAutoZ = 0, mqIdleAt = 0;
  /* Khối báo hết ca trong thanh ca trực (khối Ca trực gần mqGoLive tính trạng thái mỗi 5 giây) */
  let mqShSt = null, mqShIdle = 0, mqIdleCd = 0;
  function mqShKeep() { mqSS('keep', String(Date.now() + 30 * 60000)); mqShIdle = 0; mqIdleCd = 0; } /* Vẫn trực: 30 phút sau mới hỏi lại */
  function mqShiftBox() {
    const st = mqShSt; if (!st) return '';
    const left = st.cd ? Math.max(0, Math.ceil((st.cd - Date.now()) / 1000)) : 0;
    const tx = st.k === 'idle' ? esc(A.mq.tx('mIdleEnd', { s: '\u0001' })).split('\u0001').join(`<span data-mqshcd="${st.cd}">${left}</span>`) : esc(st.txt);
    const ic = A.icon && A.icon.clock ? A.icon.clock(18) : '';
    return `<div class="mqs-gone mqs-shift${st.tone === 'wait' ? ' wait' : ''}" role="${st.k === 'idle' ? 'alert' : 'status'}"><span class="mqs-gone-ic" aria-hidden="true">${ic}</span><span class="mqs-gone-tx"><b>${tx}</b></span><span class="mqs-gone-acts">${st.keep ? `<button class="qtr-btn ghost sm" data-a="mqshkeep">${esc(A.mq.tx('mIdleKeep'))}</button>` : ''}${st.end ? `<button class="qtr-btn sm" data-a="mqshend">${esc(A.mq.tx('mEndBtn'))}</button>` : ''}</span></div>`;
  }
  /* Không còn hỏi "Tải lại trang?" khi đang trực (anh 17/12/2026): tải lại thì app tự vào lại phòng Mentor, ghi chú và câu trả lời gõ dở tự lưu nháp trên máy */
  /* Mentor đã bấm Vào phòng (Zoom đang mở) thì thôi đổ chuông nhắc, mở lỗi thì chuông nhắc lại (anh yêu cầu 17/12/2026) */
  /* Mở Cổng Mentor ở hai tab: tab đang mở phòng báo nhịp, tab kia không đổ chuông và không tự mở thêm phòng thứ hai (hai Zoom một máy thì vọng tiếng) */
  setInterval(() => { A.mq.tabSet('phong', mqZ.st ? 'm' : ''); }, 1000);
  setInterval(() => { if (!mqRing || !document.querySelector('.mqc-ring')) { if (mqRing) mqRingOff = Date.now(); mqRing = null; return; } if (A.mq.tabOther('phong')) { mqHush(); return; } if (mqZ.st) { mqRingAt = Date.now() - 15000; return; } if (Date.now() - mqRingAt >= 20000) { mqRingAt = Date.now(); mqPlay(mqRingN++ || A.mq.cfg().speak === false ? MQ_CHIME : mqCallUrl()); if (document.hidden) { try { if (window.Notification && Notification.permission === 'granted') new Notification('Điều hành buổi', { body: mqRing, tag: 'ring', renotify: true }); } catch (e) { /* bỏ qua */ } } } }, 1000);
  const mqZAttach = () => setTimeout(() => { const s = document.getElementById('mq-zslot'); if (s && mqZ.el && mqZ.el.parentNode !== s) s.appendChild(mqZ.el); }, 0);
  /* Báo Mentor chắc chắn (trang có thể đang ở tab khác): chữ, bíp, nháy tiêu đề tab, thông báo trình duyệt */
  let mqFlashT = 0, mqTitle0 = '';
  /* Báo máy chủ: thầy đã vào phòng Mentor (zk: chỉ khi đó máy chủ mới gọi học viên), lượt nào đang thấy trong Zoom (zin), và danh sách có tin được không
     (zr: chủ trì + Zoom đang nối; nối lại / không chủ trì thì máy chủ không tính vắng theo Zoom). Gọi ở mỗi lần vẽ VÀ vòng 1 giây, nên hộp thoại đang mở
     (không vẽ lại) vẫn báo đúng ai còn trong phòng (QA 17/12/2026) */
  const mqZkSync = (roomId, cur) => {
    const ppl = mqZ.st === 'on' && mqZ.host ? A.mq.zoom.people() : [];
    const cm = cur ? (cur.zc && A.mq.zoom.byCode(cur.zc, ppl)) || A.mq.zoom.match(cur.name, ppl) || ppl.find((u) => mqOkU[u.id] === cur.id) || null : null;
    const cn = A.mq.zoom.conn ? A.mq.zoom.conn() : 'Connected', trust = mqZ.st === 'on' && mqZ.ok && mqZ.host && (!cn || cn === 'Connected');
    A.mq.zxSet(mqZ.err ? roomId : ''); /* phòng mở lỗi: học viên đang chờ thấy Mentor đang sửa phòng */
    A.mq.zkSet(mqZ.st === 'on' && mqZ.ok ? roomId : '', mqZ.host && cm && !cm.hold && cur ? [cur.id] : [], trust);
    return { ppl, cm };
  };
  const mqAlert = (t, opt) => {
    let r = null; if (!(opt && opt.noCard)) r = A.toast(t, { type: (opt && opt.type) || 'info', long: !!(opt && opt.long), sticky: !!(opt && opt.sticky), action: (opt && opt.action) || undefined, fixed: true, key: opt && opt.key ? opt.key : opt && opt.tag ? 'mq-' + opt.tag + '-' + t : undefined }); mqBeep(); /* không đọc tên bằng giọng máy: chỉ tiếng bíp và chữ */
    if (document.hidden) {
      try { if (window.Notification && Notification.permission === 'granted') new Notification('Điều hành buổi', { body: t, tag: (opt && opt.tag) || 'mq', renotify: true }); } catch (e) { /* bỏ qua */ }
      if (!mqFlashT) { mqTitle0 = document.title; let k = 0; mqFlashT = setInterval(() => { document.title = k++ % 2 ? mqTitle0 : '(!) ' + t; if (!document.hidden) { clearInterval(mqFlashT); mqFlashT = 0; document.title = mqTitle0; } }, 1000); }
    }
    return r;
  };
  let mqNewT = '', mqNewIds = [], mqInSeen = null, mqOddT = {}, mqOkU = (() => { try { return JSON.parse(sessionStorage.getItem('itts-mq-oku') || '{}') || {}; } catch (e) { return {}; } })(), /* Đúng học viên (tên Zoom không khớp): giữ qua F5 */ mqLastIn = null, mqPrevSt = '', mqGoneTm = 0;
  /* Đã bíp vắng 30 giây / đã bấm Chờ thêm cho lượt nào: giữ qua F5 (sessionStorage), không bíp lại, khối không bung lại (QA 17/12/2026) */
  const mqSS = (k, v) => { try { if (v === undefined) return sessionStorage.getItem('itts-mq-' + k) || ''; if (v) sessionStorage.setItem('itts-mq-' + k, v); else sessionStorage.removeItem('itts-mq-' + k); } catch (e) { /* bỏ qua */ } return v || ''; };
  let mqGoneWarned = mqSS('gwarn'), mqGoneWait = mqSS('gwait');
  const mqGoneWarn = 30000; /* vắng bao lâu (tính từ lúc đã rời phòng) thì bật thẻ cảnh báo: bằng khoảng app học viên tự vào lại sau F5 */
  const mqNm = (s) => String(s || '').replace(/\s*\(\d{3,8}\)\s*$/, ''); /* tên hiển thị trong Zoom kèm mã lượt "(8641)": chữ báo Mentor bỏ mã */
  /* Trạng thái lượt hiện tại cho mentor (16/12/2026, anh hỏi): call = đang gọi, conn = học viên đã bấm Vào phòng / đang ở phòng chờ Zoom,
     in = trong phòng, left = học viên đã rời Zoom (bấm Kết thúc hoặc thoát) mà máy chủ chưa báo xong lượt. mqWasIn: lượt nào đã từng thấy trong Zoom; mqCall0: callAt lúc mới gọi */
  let mqPzLast = -1, mqPzManual = false, mqCurSt = '', mqCurId = '', mqWasIn = {}, mqCall0 = {}, mqLeftPoll = '', mqGoneAt = 0, mqFrz = null;
  /* Trang Điều hành buổi. Chưa vào ca: một màn gọn với nút Vào trực (app tự vào phòng trống theo thứ tự). Đang trực: thanh trên (phòng, đồng hồ lượt, kết nối, nút lượt), hàng chờ bên trái, Zoom ở giữa, hồ sơ học viên bên phải */
  /* Mở phòng Zoom vai chủ trì ngay trong trang (bấm Mở phòng Zoom, hoặc tự mở sau khi Vào trực) */
  function mqZOpen(auto) {
      const room = mqHostRoom, rr = A.mq.rooms().find((x) => x.id === room); mqZ = { st: 'joining', auto: auto === true }; rerender();
      /* Kiểm mic, camera của Mentor trước (trình duyệt hỏi quyền ngay lúc bấm); mic bị chặn thì dừng và chỉ cách bật lại */
      A.mq.devCheck().then((D) => (D.mic === 'block' ? null : A.mq.host(room))).then((res) => {
        if (res === null && A.mq.dev().mic === 'block') { mqZ = { st: '', err: 'Mic đang bị chặn nên học viên không nghe được bạn. ' + A.mq.tx(A.mq.devHelp()) }; return rerender(); }
        if (!res || !res.zoom) { mqZ = { st: '', err: (res && res.error && res.error !== 'key' ? res.error : res && res.error === 'key' ? 'Sai mật khẩu máy chủ.' : 'Máy chủ chưa phản hồi.') }; return rerender(); }
        const el = document.createElement('div'); el.className = 'mqh-zhost'; el.setAttribute('data-keep', ''); mqZ = { st: 'on', el, host: !!res.zoom.zak, why: res.hostWhy || '', wr: res.wr || '', auto: !!mqZ.auto }; rerender();
        setTimeout(() => A.mq.zoom.join(el, res.zoom, A.mq.myName(), () => { if (mqZ.el === el) { mqZ = { st: '' }; rerender(); } }, { img: (rr && rr.img) || '', mentor: A.mq.myName() })
          .then(() => { if (mqZ.el === el) { mqZ.ok = true; rerender(); A.mq.poll(true); } })
          .catch((err) => { const z = A.mq.zoom.why(err); el.remove(); mqZ = { st: '', err: (z.kind === 'notStarted' ? 'Máy chủ chưa vào được vai chủ trì, báo quản trị kiểm tra khóa Zoom API.' : z.kind === 'load' ? 'Máy này chưa tải được Zoom. Bạn kiểm tra mạng, tắt tiện ích chặn quảng cáo rồi bấm Thử lại.' : z.kind === 'sig' ? 'Zoom không nhận khóa của phòng. Bạn báo quản trị kiểm tra khóa Zoom.' : 'Zoom chưa mở được phòng. Bạn bấm Thử lại, vẫn lỗi thì báo sự cố.') + (z.code && z.kind !== 'load' ? ' (mã ' + z.code + ')' : '') }; rerender(); }), 60);
      });
  }
  function mqHostBlock(d) {
    const C = A.mq.cfg(), now = Date.now(), R = A.mq.rooms();
    const mineR = R.find((x) => { const L = A.mq.liveBy(x.id); return L && L.mine; });
    if (mineR) { mqHostRoom = mineR.id; if (!A.mq.hb()) A.mq.hbSet(mineR.id); } else mqHostRoom = '';
    if (mineR) mqShiftSeen(mineR.id);
    const live = A.mq.srv() === 'ok', key = localStorage.getItem(A.mq.AKEY) || '', demo = !A.mq.api();
    const myBy = localStorage.getItem(A.mq.BYK) || '', nm = PORTAL ? (ME ? ME.name : myBy) : myBy;
    const wait = d.list.filter((e) => e.status === 'wait').sort((a, b) => a.at - b.at);
    /* Mic, camera, thông báo: dùng chung thành phần với trang học viên (A.mq.devBox trong mentorq.js), cùng kiểu dáng và trạng thái */
    const devLine = `<div class="mqc-dev">${A.mq.devBox({ tour: 'mqh-dev', need: 'dNeedM', act: (k) => (k === 'noti' ? 'data-a="mqnoti"' : 'data-a="mqdev"') })}</div>`;
    const roomRow = (y) => { const Ly = A.mq.liveBy(y.id), xy = d.list.find((e) => e.room === y.id && ['in', 'call'].includes(e.status)); return `<li class="${Ly ? 'on' : ''}"><span class="mqc-dot" aria-hidden="true"></span><span class="mqc-rn"><b>${esc(A.mq.roomLabel(y))}</b><small>${Ly ? esc(Ly.by) + (Ly.mine ? ' (bạn)' : '') + (xy ? ' · ' + esc(xy.name) + (xy.status === 'in' ? ' trong phòng' : ' đang được gọi') : Ly.pause ? ' · đang giải lao' : ' · chưa có học viên') : 'Chưa có Mentor'}</small></span>${!PORTAL && Ly && !Ly.mine ? `<button class="qtr-btn ghost sm danger" data-a="mqkick" data-room="${esc(y.id)}" data-by="${esc(Ly.by)}">Mời ra và khóa</button>` : ''}</li>`; };
    const roomsList = `<ul class="mqc-rooms" data-tour-at="mqh-rooms">${R.map(roomRow).join('')}</ul>`;
    if (!mineR) {
      A.mq.zkSet('', []); A.mq.zxSet('');
      mqGoneWarned = mqSS('gwarn', ''); mqGoneWait = mqSS('gwait', ''); mqLastIn = null; mqPrevSt = ''; clearTimeout(mqGoneTm); /* Kết thúc ca: không để thẻ vắng kẹt lại, không báo muộn cho lượt cũ */
      const free = R.filter((y) => !A.mq.liveBy(y.id)), can = !!free.length && (demo || (live && key));
      return `<section class="qtr-card mqc-lobby" data-tour-at="mqh-shift">
        <span class="mp-av mqc-av" aria-hidden="true">${esc(mpInit(nm || 'M'))}</span>
        <h2>${nm ? 'Sẵn sàng vào trực, ' + esc(nm) + '?' : 'Sẵn sàng vào trực?'}</h2>
        <p class="mqc-sub">${wait.length ? `<b>${wait.length}</b> học viên đang chờ` : 'Chưa có học viên chờ'} · ${free.length ? `còn ${free.length}/${R.length} phòng trống` : R.length ? 'các phòng đều đã có Mentor' : 'chưa có phòng nào nối Zoom'}</p>
        ${PORTAL ? '' : `<label class="mqc-name"><span>Tên học viên thấy</span><input id="mq-by" class="qtr-in" maxlength="60" placeholder="Thầy Danh" value="${esc(myBy)}"></label>`}
        <button class="qtr-btn pri mqc-go" data-a="mqgo" ${can ? '' : 'disabled'}>${A.icon && A.icon.video ? A.icon.video(20) : ''} Vào trực</button>
        ${mqShiftNote()}${mqOffNote()}
        <p class="qtr-mute mqc-hint">${!R.length ? esc(A.mq.tx(PORTAL ? 'mpNoZoom' : 'mpNoZoomQt')) : !free.length ? esc(A.mq.tx('mpFullShort')) : !demo && !live ? (A.mq.srv() === 'off' ? 'Chưa nối được máy chủ Mentor. Trang tự thử lại.' : 'Đang kết nối máy chủ…') : !demo && !key ? 'Nhập mật khẩu máy chủ ở trên để vào trực.' : 'App tự vào phòng còn trống và mở phòng Mentor ngay trong trang.'}</p>
        ${roomsList}${devLine}</section>`;
    }
    const r = mineR, L = A.mq.liveBy(r.id), next = wait.filter((e) => A.mq.fits(e, r)); /* gồm cả người chọn phòng vừa hết ca: trước đây bị bỏ sót nên phòng còn lại không đổ chuông, không mở, học viên chờ mãi (22/12/2026) */
    /* Tạm nghỉ (anh chốt 16/12/2026): chỉ breakSecs giây (mặc định 30), hết giờ máy chủ tự nhận lại. pz = số giây còn lại; -1 = đang nhận */
    const pzLeft = L.pause ? A.mq.breakMs() - (now - L.pause) : 0, pz = pzLeft > 0 ? Math.ceil(pzLeft / 1000) : -1, bS = Math.round(A.mq.breakMs() / 1000);
    /* Hết tạm nghỉ (tự hết giờ, không phải bấm Nhận lại ngay): chuông nhẹ + thông báo để thầy biết app đã nhận lại (anh góp ý 16/12/2026) */
    if (mqPzLast >= 0 && pz < 0 && !mqPzManual) { setTimeout(() => { mqPlay(MQ_CHIME); A.toast(A.mq.tx('tBreakEnd'), { type: 'info', fixed: true }); }, 0); }
    if (pz < 0) mqPzManual = false; mqPzLast = pz;
    const cur = d.list.find((e) => e.room === r.id && ['in', 'call'].includes(e.status));
    const last = d.list.concat(d.hist).filter((e) => e.room === r.id && ['done', 'skip'].includes(e.status)).sort((a, b) => (b.endAt || b.at) - (a.endAt || a.at))[0];
    /* Học viên vừa vào phòng: báo chắc chắn */
    const inNow = d.list.filter((e) => e.room === r.id && e.status === 'in').map((e) => e.id);
    if (mqInSeen) inNow.filter((id) => !mqInSeen.includes(id)).forEach((id) => { const e = d.list.find((z) => z.id === id); if (e) setTimeout(() => mqAlert(A.mq.tx('sayIn', { name: e.name }), { tag: 'in' }), 0); });
    mqInSeen = inNow;
    /* Khung video kiểu màn gọi (16/12/2026, anh: "chưa ra dáng nền cuộc gọi"): nền tối dịu theo tông bé, ảnh tròn lớn ở giữa,
       vòng sóng lan khi đang kết nối, tên + dòng trạng thái, thanh thông tin nổi ở đáy. Lúc trống: bé làm ảnh tròn, đứng yên */
    const zIni = (n) => String(n || '').trim().split(/\s+/).slice(-2).map((w) => w[0]).join('').toUpperCase();
    const zBe = (e, t, sub, wait) => `<div class="mqh-zcall${wait ? ' wait' : ''}"${wait ? ' role="status"' : ''}><div class="mqh-zc-av">${wait ? '<i class="mqh-zc-ring"></i><i class="mqh-zc-ring"></i><i class="mqh-zc-ring"></i>' : ''}<span class="mqh-zc-pic${e ? '' : ' be'}">${e ? esc(zIni(e.name)) : A.buddyArt ? A.buddyArt('hi', 76) : ''}</span>${e && A.buddyArt ? `<span class="mqh-zc-bd" aria-hidden="true">${A.buddyArt('think', 30)}</span>` : ''}</div><b>${t}</b><small>${sub}${wait ? '<span class="mqh-zc-dots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>' : ''}</small><div class="mqh-zc-bar">${A.icon && A.icon.video ? A.icon.video(15) : ''} ${esc(A.mq.roomLabel ? A.mq.roomLabel(r) : r.name || 'Phòng Mentor')}${demo ? ' · bản demo' : ''}</div></div>`;
    const zoom = demo && mqZ.st !== 'on' ? `<div class="mqh-zslot mqh-zdemo">${cur ? (cur.status === 'in' ? zBe(cur, esc(cur.name), 'Đang trong phòng') : zBe(cur, esc(cur.name), 'Đang gọi vào phòng', 1)) : zBe(null, 'Chưa có học viên trong phòng', pz >= 0 ? esc(A.mq.tx('hBreak', { s: bS })) : 'Có học viên vào hàng, app đổ chuông và mở video ở đây')}</div>`
      : mqZ.st === 'on' ? `<div id="mq-zslot" class="mqh-zslot${mqZ.ok ? ' ok' : ''}">${mqZ.ok ? '' : zBe(cur || null, cur ? esc(cur.name) : 'Phòng Mentor', 'Đang mở video', 1)}</div><div class="mqc-zrow">${mqZ.host ? '<span class="tag er-t-grn">Bạn là chủ trì</span>' : `<span class="tag er-t-amb">Bạn đang vào như người tham gia</span> <span class="qtr-mute">${PORTAL ? 'Báo quản trị kiểm tra kết nối phòng Mentor.' : mqZ.why === 'noapi' ? 'Máy chủ chưa vào được vai chủ trì, kiểm tra khóa Zoom API.' : esc(mqZ.why || '')}</span>`}<button class="qtr-btn ghost sm" data-a="mqzleave">Rời phòng Mentor</button></div>${mqZ.wr && mqZ.wr !== 'off' ? (PORTAL
        /* Mentor chỉ cần biết việc phải làm; lỗi kỹ thuật (mã Zoom, quyền thiếu) chỉ hiện ở trang quản trị */
        ? `<p class="qtr-mute mqh-hold-tip">Học viên có thể phải chờ bạn cho vào. Khi thấy tên học viên ở phòng chờ, bạn bấm Người tham gia › Thừa nhận.</p>`
        : `<p class="qtr-mute mqh-hold-tip">Phòng chờ Zoom còn bật nên học viên phải chờ Mentor bấm Thừa nhận. ${/scope/i.test(mqZ.wr) ? 'App Zoom API (Server-to-Server OAuth) còn thiếu quyền <b>meeting:update:meeting:admin</b>: thêm quyền này trong Zoom Marketplace › app › Scopes rồi bấm vào phòng lại.' : 'Quản trị bỏ tích Waiting Room của phòng này trên zoom.us để học viên vào thẳng.'}${/^fail ./.test(mqZ.wr) ? `<br><small>Zoom báo: ${esc(mqZ.wr.replace(/^fail /, ''))}</small>` : mqZ.wr === 'noapi' ? '<br><small>Máy chủ chưa có khóa Zoom API nên chưa tự tắt được.</small>' : ''}</p>`) : ''}`
      /* Chưa vào phòng Mentor / đang mở / lỗi: cùng kiểu màn gọi (ảnh Mentor tròn, trạng thái, nút ngay trong khung); mic, camera để ngay dưới khung */
      : `<section class="mqh-zslot mqh-zoff${pz >= 0 ? ' pz' : ''}${mqZ.err ? ' err' : ''}"><div class="mqh-zcall${mqZ.st === 'joining' ? ' wait' : ''}"${mqZ.st === 'joining' ? ' role="status"' : ''}><div class="mqh-zc-av">${mqZ.st === 'joining' ? '<i class="mqh-zc-ring"></i><i class="mqh-zc-ring"></i><i class="mqh-zc-ring"></i>' : ''}<span class="mqh-zc-pic mqh-zart"><img src="${esc(r.img || 'assets/mentor/mentor-1.png')}" alt=""></span></div><b>${mqZ.err ? 'Chưa mở được phòng Mentor' : mqZ.st === 'joining' ? 'Đang mở phòng Mentor' : 'Phòng Mentor'}</b><small>${mqZ.err ? esc(mqZ.err) : mqZ.st === 'joining' ? 'Chờ một chút nhé' : pz >= 0 ? esc(A.mq.tx('hBreak', { s: bS })) : next.length ? 'Có học viên đang chờ, app đang mở phòng cho bạn.' : 'Có học viên vào hàng, app đổ chuông và tự mở phòng.'}</small>${mqZ.st !== 'joining' ? `<div class="mqh-zrow">${mqZ.err ? `<button class="qtr-btn pri" data-a="mqzopen">${A.icon && A.icon.video ? A.icon.video(18) : ''} Thử lại</button>${PORTAL ? `<a class="qtr-btn ghost" href="${secHref('missue')}">Báo sự cố</a>` : ''}` : ''}</div>` : ''}<div class="mqh-zc-bar">${A.icon && A.icon.video ? A.icon.video(15) : ''} ${esc(A.mq.roomLabel ? A.mq.roomLabel(r) : r.name || 'Phòng Mentor')}</div></div></section><div class="mqh-zdev">${devLine}</div>`;
    if (mqZ.st === 'on') mqZAttach();
    /* Dải Hàng chờ dính ngay dưới thanh điều khiển: đo chiều cao thanh (máy tính một dòng, điện thoại nhiều dòng) */
    setTimeout(() => { const bb = document.querySelector('.mqc-bar'); if (bb) document.documentElement.style.setProperty('--mqbh', bb.offsetHeight + 'px'); mqDock(); }, 0);
    /* Người trong Zoom (Mentor là chủ trì): khớp học viên đúng lượt theo mã lượt trong tên, hoặc theo tên.
       Báo máy chủ ai đang trong phòng để đồng hồ chỉ chạy khi cả hai cùng có mặt. Người lạ (không khớp lượt nào) quá 20 giây thì tự mời ra và báo Mentor */
    const { ppl, cm } = mqZkSync(r.id, cur);
    if ((cur ? cur.id : '') !== mqCurId) { mqWasIn = {}; mqCall0 = {}; mqGoneAt = 0; mqLeftPoll = ''; } /* đổi lượt: bỏ dấu của lượt cũ */
    if (cur && cm && !cm.hold && cur.status === 'in') mqWasIn[cur.id] = 1;
    if (cur && cur.status === 'call') { const ck = cur.id + ':' + cur.calls; if (!mqCall0[ck]) mqCall0[ck] = +cur.callAt || 1; }
    mqCurId = cur ? cur.id : '';
    /* Rời phòng: vắng trong Zoom từ 5 giây (Zoom của thầy nối lại hay danh sách trống thoáng qua thì không báo nhầm). conn: máy chủ dời callAt khi học viên bấm Vào phòng (ticket) và mỗi 8 giây lúc đang nối / ở phòng chờ Zoom (hold) */
    const zCn = !A.mq.zoom.conn || ['', 'Connected'].includes(A.mq.zoom.conn()); /* Zoom của Mentor đang nối lại: danh sách trống không có nghĩa học viên rời */
    const gone = !!(cur && cur.status === 'in' && mqZ.host && zCn && mqWasIn[cur.id] && !cm);
    /* Zoom của chính Mentor chưa nối / đang nối lại: không biết học viên có trong phòng không, giữ nguyên trạng thái vắng như lần trước (người duyệt 17/12/2026) */
    const zOk = mqZ.st === 'on' && mqZ.host && zCn, keepLeft = !zOk && cur && cur.status === 'in' && mqPrevSt === 'left' && mqLastIn && mqLastIn.id === cur.id;
    /* MỘT nguồn trạng thái vắng (anh 17/12/2026: F5 trang Mentor thì khối vàng mất, thanh trên và Hôm nay báo trái nhau). Học viên vắng = Zoom của Mentor không thấy
       (nhanh, sau 5 giây) HOẶC máy chủ báo vắng (cur.pz 's', mốc cur.sGone: còn nguyên sau F5); Zoom của Mentor đang thấy học viên trong phòng thì luôn là trong phòng.
       Mốc vắng lấy cái sớm hơn, nên F5 không làm đếm lại 30 giây. Thanh trên, khối vàng, Hôm nay, hồ sơ, chấm ảnh đại diện đều đọc mqCurSt / mqGoneAt này */
    const zSees = !!(zOk && cm && !cm.hold), wasIn = !!(cur && (mqWasIn[cur.id] || +cur.zSeen > 0)), srvAway = !!(cur && cur.status === 'in' && cur.pz === 's' && +cur.sGone > 0);
    const away = !!(cur && cur.status === 'in' && !zSees && (gone || keepLeft || (srvAway && wasIn)));
    if (away) { const t0 = Math.min(mqGoneAt || now, srvAway ? +cur.sGone : now); if (!mqGoneAt) setTimeout(rerender, Math.max(300, 5200 - (now - t0))); mqGoneAt = t0; } else mqGoneAt = 0;
    mqCurSt = !cur ? '' : cur.status === 'call' ? (cm || +cur.ackAt > 0 || (+cur.callAt > mqCall0[cur.id + ':' + cur.calls] + 5000) ? 'conn' : 'call') /* ackAt: máy chủ ghi lúc học viên bấm Vào phòng. Máy chủ bản cũ chưa có: callAt dời hơn 5 giây mới tính, vì giờ máy này và giờ máy chủ lệch nhau vài trăm mili giây */ : away && (now - mqGoneAt >= 5000 || srvAway || keepLeft) ? 'left' : 'in';
    /* Học viên rời phòng (anh duyệt 17/12/2026, docs/10 mục 24): thẻ cố định + bíp, thông báo máy khi ở tab khác.
       (1) tự bấm Rời phòng, xong lượt; (2) rời Zoom mà lượt còn (mất mạng, đóng app): cảnh báo ở tới khi xử lý, có nút Xong lượt; (3) vào lại: báo, đóng cảnh báo */
    if (mqLastIn && (!cur || cur.id !== mqLastIn.id)) {
      const x = d.list.concat(d.hist).find((z) => z.id === mqLastIn.id); if (mqGoneWait === mqLastIn.id) mqGoneWait = mqSS('gwait', '');
      if (x && (x.endWhy === 'self' || x.endWhy === 'gone')) { const nm = mqNm(x.name), k = x.endWhy === 'gone' ? 'sayGoneEnd' : 'sayEnd'; setTimeout(() => mqAlert(A.mq.tx(k, { name: nm }), { tag: 'end' }), 0); } /* gone: máy chủ tự đóng lượt vì học viên vắng quá lâu */
      if (mqGoneWarned === mqLastIn.id) mqGoneWarned = mqSS('gwarn', '');
      mqLastIn = null;
    }
    if (cur && cur.status === 'in') mqLastIn = { id: cur.id, name: cur.name };
    /* F5 / mạng chập chờn: app học viên tự vào lại trong khoảng 30 giây đầu, nên vắng ngắn chỉ hiện chữ trên thanh ("đã rời phòng", đồng hồ dừng), không bíp.
       Vắng quá mqGoneWarn giây mới bật thẻ cảnh báo */
    if (cur && mqCurSt === 'left' && mqGoneAt && now - mqGoneAt >= mqGoneWarn && mqGoneWarned !== cur.id) { mqGoneWarned = mqSS('gwarn', cur.id); const nm = mqNm(cur.name); setTimeout(() => mqAlert(A.mq.tx('sayGone', { name: nm }), { noCard: true, tag: 'gone' }), 0); } /* vắng quá 30 giây: khối vàng ngay tại thanh lượt (goneBox, anh 17/12/2026), ở đây chỉ bíp + thông báo máy khi ở tab khác */
    clearTimeout(mqGoneTm); if (cur && mqCurSt === 'left' && mqGoneAt && (mqGoneWarned !== cur.id || now - mqGoneAt < mqGoneWarn)) mqGoneTm = setTimeout(rerender, Math.max(500, mqGoneWarn - (now - mqGoneAt) + 200)); /* vẽ lại đúng lúc hết hạn để bật khối vàng (một hẹn giờ). Kể cả khi đã bíp trước F5 (mqGoneWarned giữ qua F5): nếu không, sau F5 khối vàng không bao giờ hiện (bộ kiểm mentor-e2e bắt được) */
    if (cur && mqPrevSt === 'left' && mqCurSt === 'in' && cm && !cm.hold) { /* thấy thật trong phòng, không phải còn ở phòng chờ Zoom */ if (mqGoneWait === cur.id) mqGoneWait = mqSS('gwait', ''); if (mqGoneWarned === cur.id) { mqGoneWarned = mqSS('gwarn', ''); const nm = mqNm(cur.name); setTimeout(() => mqAlert(A.mq.tx('sayBack', { name: nm }), { tag: 'back' }), 0); } } /* vào lại sau khi đã cảnh báo mới báo; F5 nhanh thì im */
    mqPrevSt = cur ? mqCurSt : '';
    if (mqCurSt === 'left' && mqLeftPoll !== cur.id) { mqLeftPoll = cur.id; A.mq.poll(true); } else if (mqCurSt === 'in') mqLeftPoll = ''; /* học viên rời Zoom: hỏi máy chủ ngay, nếu học viên bấm Kết thúc thì lượt đóng luôn */
    const sure = cur && cur.zc ? A.mq.zoom.byCode(cur.zc, ppl) : null;
    if (sure && sure.hold && A.MENTOR_ROOM.autoAdmit !== false && mqAdm[sure.id] !== cur.id) { mqAdm[sure.id] = cur.id; A.mq.zoom.admit(sure.id).then(() => setTimeout(rerender, 600)).catch(() => { delete mqAdm[sure.id]; }); }
    /* Học viên vừa xong lượt ở phòng này (2 phút) còn nán lại trong Zoom hoặc bị Zoom đẩy về phòng chờ: không phải người lạ, không báo "không có trong hàng chờ"
       (anh báo 17/12/2026). App học viên tự rời phòng; còn ở lại thì mqdone tự mời ra sau 30 giây */
    /* Chỉ lượt đã xong thật (đã vào phòng), khớp theo mã lượt khi có mã (tên dễ trùng); lượt không có mã mới khớp theo tên */
    const mqJust = A.mq.read(false).list.concat(A.mq.read(false).hist || []).filter((x) => x.room === mqHostRoom && x.status === 'done' && x.endAt && now - x.endAt < 120000);
    const justDone = (u) => mqJust.some((x) => (x.zc ? A.mq.zoom.byCode(x.zc, [u]) : A.mq.zoom.match(x.name, [u])));
    /* Mọi người khớp lượt hiện tại (học viên F5 / Thử lại có thể hiện hai bản trong Zoom), không chỉ một */
    const isCur = (u) => !!(cur && ((cm && cm.id === u.id) || (cur.zc && A.mq.zoom.byCode(cur.zc, [u])) || mqOkU[u.id] === cur.id));
    const odd = ppl.filter((u) => !u.host && !isCur(u) && !justDone(u));
    Object.keys(mqOddT).forEach((k) => { const id = k.replace(/x$/, ''); if (!odd.some((u) => String(u.id) === id)) delete mqOddT[k]; }); /* hết là người lạ thì đếm lại 20 giây từ đầu lần sau */
    if (mqZ.st === 'on' && mqZ.host && A.MENTOR_ROOM.autoKick !== false) {
      odd.forEach((u) => { mqOddT[u.id] = mqOddT[u.id] || now; if (now - mqOddT[u.id] > 20000 && !mqOddT[u.id + 'x']) { mqOddT[u.id + 'x'] = 1; A.mq.zoom.expel(u.id).then(() => mqAlert(A.mq.tx('sayKick', { name: mqNm(u.name) }), { tag: 'odd', type: 'warn' })).catch(() => { delete mqOddT[u.id + 'x']; }); } });
    }
    const nwOdd = odd.filter((u) => !mqOddSeen.split(',').includes(String(u.id)));
    if (nwOdd.length) mqAlert(A.mq.tx('sayOdd', { name: nwOdd.map((u) => mqNm(u.name)).join(', '), where: A.mq.tx(nwOdd.every((u) => u.hold) ? 'whereHold' : 'whereIn') }), { tag: 'odd', type: 'warn', long: true });
    mqOddSeen = odd.map((u) => u.id).join();
    const pBtns = (u) => u.hold ? `<button class="qtr-btn sm" data-a="mqzadmit" data-uid="${u.id}">Cho vào phòng</button>` : `${u.muted ? '' : `<button class="qtr-btn ghost sm" data-a="mqzmute" data-uid="${u.id}">Tắt mic</button>`}<button class="qtr-btn ghost sm" data-a="mqzexpel" data-uid="${u.id}" data-name="${esc(u.name)}">Mời ra</button>`;
    /* Thẻ Trong Zoom chỉ hiện khi cần thao tác (người lạ, người ở phòng chờ, chưa thấy học viên đúng lượt); 1-1 bình thường thì ẩn (16/12/2026) */
    const ctl = mqZ.st !== 'on' || !mqZ.host || !(odd.length || ppl.some((u) => u.hold) || (cur && cur.status === 'in' && !cm)) ? '' : `<section class="qtr-card mqh-ctl" data-tour-at="mqh-ctl"><div class="mp-h"><h3>Trong Zoom <span class="tag">${ppl.length}</span></h3><button class="qtr-btn ghost sm" data-a="mqzmuteall">Tắt mic tất cả</button></div>
        ${odd.length ? `<p class="mqh-odd" role="alert"><b>${odd.map((u) => esc(u.name)).join(', ')}</b> không khớp lượt nào${A.MENTOR_ROOM.autoKick !== false ? ', app sẽ tự mời ra sau 20 giây' : ''}. Nếu là học viên vào bằng tên khác, bấm Đúng học viên.</p>` : ''}
        ${cur && !cm ? `<p class="qtr-mute">Chưa thấy <b>${esc(cur.name)}</b> trong Zoom.</p>` : ''}
        ${ppl.length ? `<ul class="mqh-ppl">${ppl.map((u) => `<li><b>${esc(u.name)}</b>${u.hold ? ' <span class="tag er-t-amb">phòng chờ</span>' : cm && cm.id === u.id ? ' <span class="tag er-t-grn">đúng lượt</span>' : ''}${u.muted ? ' <span class="tag">tắt mic</span>' : ''}<span class="qtr-ra">${odd.includes(u) && cur ? `<button class="qtr-btn ghost sm" data-a="mqzok" data-uid="${u.id}">Đúng học viên</button>` : ''}${pBtns(u)}</span></li>`).join('')}</ul>` : '<p class="qtr-mute">Chưa có ai khác trong cuộc họp.</p>'}</section>`;
    /* Thanh trên: phòng, người trực, kết nối, đồng hồ lượt, nút lượt */
    const N = A.mq.net(), ok = demo || N.net !== false;
    /* Học viên vắng: đồng hồ đứng yên ở mốc vắng (máy chủ có thể chưa kịp dừng; trước đây số trừ dần rồi nhảy ngược khi máy chủ dừng, QA 17/12/2026) */
    const ps = cur && A.mq.paused(cur); let left = cur && cur.status === 'in' ? A.mq.turnLeft(cur) + (mqGoneAt ? (!A.mq.api() ? now - mqGoneAt : cur.run ? Math.max(0, now - Math.max(mqGoneAt, +cur._rx || now)) : 0) : 0) : 0;
    /* Đang vắng: giữ nguyên con số lúc bắt đầu vắng tới khi học viên vào lại (máy chủ còn cộng thêm vài giây sau lần thấy cuối, không để số nhảy; bộ kiểm 17/12/2026) */
    if (cur && cur.status === 'in' && mqGoneAt) { if (!mqFrz || mqFrz.id !== cur.id || mqFrz.at !== mqGoneAt) mqFrz = { id: cur.id, at: mqGoneAt, v: left }; left = mqFrz.v; } else mqFrz = null;
    /* Học viên vắng quá 30 giây, lượt còn giữ: khối vàng ngay tại thanh lượt, một chỗ báo duy nhất (anh 17/12/2026). Chờ thêm: thu gọn, không hỏi lại; Xong lượt: chỉ đóng lượt này, không mời ai */
    const goneLong = !!(cur && mqCurSt === 'left' && mqGoneAt && now - mqGoneAt >= mqGoneWarn), gW = goneLong && mqGoneWait === cur.id;
    const goneBox = goneLong ? `<div class="mqs-gone${gW ? ' wait' : ''}" role="${gW ? 'status' : 'alert'}"><span class="mqs-gone-ic" aria-hidden="true">${A.icon && A.icon[gW ? 'timer' : 'alert'] ? A.icon[gW ? 'timer' : 'alert'](18) : '!'}</span><span class="mqs-gone-tx"><b>${esc(A.mq.tx(gW ? 'goneWaitT' : 'goneT', { name: mqNm(cur.name) }))}</b><small>${esc(A.mq.tx('goneS'))} · ${esc(A.mq.tx('goneAway'))} <span data-mqaway="${mqGoneAt}">${mqClock(now - mqGoneAt)}</span></small></span><span class="mqs-gone-acts">${gW ? '' : `<button class="qtr-btn ghost sm" data-a="mqgwait" data-id="${esc(cur.id)}">${esc(A.mq.tx('goneWaitBtn'))}</button>`}<button class="qtr-btn sm" data-a="mqgend" data-room="${esc(r.id)}" data-id="${esc(cur.id)}">${esc(A.mq.tx('sayGoneBtn'))}</button></span></div>` : '';
    const timer = !cur ? `<div class="mqs-clock idle"><small>Lượt hiện tại</small><b>Chưa có ai</b></div>`
      : mqCurSt === 'conn' ? `<div class="mqs-clock call conn" role="status"><small>${esc(A.mq.tx('hConn', { name: cur.name }))}</small><b>${esc(A.mq.tx('hConnB'))}<span class="mqh-zc-dots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span></b></div>`
      : mqCurSt === 'left' ? `<div class="mqs-clock pause" role="status"><small>${esc(A.mq.tx(goneLong ? 'hLeftLong' : 'hLeft', { name: mqNm(cur.name) }))}</small><b>${mqClock(left)}</b></div>`
      : cur.status === 'call' ? `<div class="mqs-clock call"><small>Đang gọi ${esc(cur.name)}${cur.calls > 1 ? ` (lần ${cur.calls}/${+C.maxCalls || 2})` : ''}, còn</small><b><span data-mqcd="${cur.callAt}">${Math.max(0, Math.ceil(((+C.callSecs || 30) * 1000 - (now - cur.callAt)) / 1000))}</span> giây</b></div>`
      : ps ? `<div class="mqs-clock pause"><small>${esc(cur.name)} · ${cur.pz === 's' ? 'chưa ở trong phòng, đồng hồ dừng' : 'đang chờ bạn kết nối lại'}</small><b>${mqClock(left)}</b></div>`
      : `<div class="mqs-clock${left < 0 ? ' over' : left < (+C.warnMins || 1) * 6e4 ? ' warn' : ''}"><small>${esc(cur.name)} trong phòng</small><b data-mqleft="${esc(cur.id)}">${mqClock(left)}</b></div>`;
    /* Thầy chưa vào phòng Mentor (Zoom trong trang chưa mở xong) thì app không gọi học viên. Có người chờ mà chưa vào phòng hoặc đang giải lao: chuông lặp lại + đọc to */
    const zIn = demo || (mqZ.st === 'on' && !!mqZ.ok), need = !cur && next.length && !zIn && pz < 0 ? A.mq.tx('sayOpenRoom', { n: next.length }) : ''; /* tạm nghỉ 30s: không chuông, không dải báo; thanh trên đếm ngược là đủ (anh báo 16/12/2026) */
    if (need) { if (!mqRing && now - mqRingOff > 60000) { mqRingN = 0; mqRingAt = 0; } mqRing = need; /* thêm người vào hàng thì chỉ đổi chữ, không kêu lại từ đầu */ } else { if (mqRing) { mqRingOff = now; mqHush(); } mqRing = null; }
    /* Hàng chờ có người mà chưa vào phòng Mentor: app tự vào phòng cho thầy (thử lại mỗi phút nếu lỗi). Học viên chỉ được gọi khi phòng đã mở xong,
       nên thời gian chờ thầy vào phòng không tính vào lượt. Hàng trống quá 3 phút sau lượt cuối thì tự rời phòng Mentor, vẫn giữ trạng thái trực */
    /* Tải lại trang (F5) khi đang có học viên trong phòng hoặc đang gọi: tự vào lại phòng Mentor luôn (anh yêu cầu 17/12/2026), chỉ trong 30 giây đầu sau khi tải trang để Mentor tự rời phòng thì không bị mở lại */
    if (!demo && ((cur && now - MQ_BOOT < 30000) || (!cur && next.length && pz < 0)) && !mqZ.st && !A.mq.tabOther('phong') && now - mqAutoZ > 60000 && A.mq.dev().mic !== 'block') { mqAutoZ = now; setTimeout(() => mqZOpen(!cur), 0); }
    /* Phòng do app tự mở vì có người vào hàng mà người đó rời hàng trước khi được gọi (anh 17/12/2026): không giữ phòng Mentor mở 3 phút cho không ai.
       Đang mở dở thì mở xong rời ngay; đã mở thì rời sau 5 giây (phòng khi người khác vừa vào). Có học viên vào phòng rồi thì thôi coi là tự mở */
    if (cur && mqZ.auto) mqZ.auto = false;
    if (!demo && mqZ.auto && !cur && !next.length) { if (mqZ.st === 'on' && mqZ.ok) { if (!mqZ.emptyAt) { mqZ.emptyAt = now; setTimeout(() => { if (mqZ.auto && mqZ.emptyAt) rerender(); }, 5300); } else if (now - mqZ.emptyAt > 5000) setTimeout(() => { if (!mqZ.auto || mqZ.st !== 'on') return; A.mq.zoom.leave(); if (mqZ.el) mqZ.el.remove(); mqZ = { st: '', idle: 1 }; mqAutoZ = 0; A.toast(A.mq.tx('sayAutoLeave'), { type: 'info', key: 'mq-autoleave' }); rerender(); }, 0); } } else if (mqZ.emptyAt) mqZ.emptyAt = 0;
    if (!demo && zIn && !cur && !next.length) { if (!mqIdleAt) mqIdleAt = now; else if (now - mqIdleAt > 3 * 6e4) { mqIdleAt = 0; setTimeout(() => { A.mq.zoom.leave(); if (mqZ.el) mqZ.el.remove(); mqZ = { st: '', idle: 1 }; rerender(); }, 0); } } else mqIdleAt = 0;
    const ring = need ? `<div class="mqc-ring" role="alert">${A.icon && A.icon.bell ? A.icon.bell(20) : ''}<span><b>${next.length} học viên đang chờ.</b> ${mqZ.err ? 'Phòng Mentor chưa mở được nên app chưa mời ai.' : 'App đang mở phòng Mentor cho bạn.'}</span><button class="qtr-btn pri" data-a="mqzopen" ${mqZ.st ? 'disabled' : ''}>${mqZ.st ? 'Đang mở…' : mqZ.err ? 'Thử lại' : 'Vào phòng Mentor'}</button></div>` : '';
    const snd = !demo && mqSnd === 'block' ? `<div class="mqc-ring snd" role="alert">${A.icon && A.icon.bell ? A.icon.bell(20) : ''}<span><b>Trình duyệt đang tắt tiếng của trang.</b> App chưa gọi bạn bằng âm thanh được khi có học viên.</span><button class="qtr-btn pri" data-a="mqsnd">Bật âm thanh</button></div>` : '';
    /* Thứ bậc nút: nút chính (đỏ thương hiệu) là việc nên làm tiếp; Bắt đầu tự động nhận màu xanh (an toàn, không phải nút nguy hiểm);
       nút phụ viền; Kết thúc ca tách riêng bên phải, chữ đỏ nhạt (16/12/2026) */
    const pauseBtn = pz >= 0 ? `<button class="qtr-btn ok" data-a="mqpause" data-room="${esc(r.id)}" data-on="">${A.icon && A.icon.check ? A.icon.check(17) : ''} ${esc(A.mq.tx('bResume'))}</button>` : `<button class="qtr-btn ghost" data-a="mqpause" data-room="${esc(r.id)}" data-on="1" title="${esc(A.mq.tx('hBreak', { s: bS }))}">${A.icon && A.icon.timer ? A.icon.timer(17) : ''} ${esc(A.mq.tx('bBreak', { s: bS }))}</button>`;
    const turnBtns = !cur ? (pz >= 0 ? '' : `<button class="qtr-btn ${next.length && zIn ? 'pri' : ''}" data-a="mqnext" data-room="${esc(r.id)}" ${next.length && zIn ? '' : 'disabled'}${zIn ? '' : ' title="Chờ phòng Mentor mở xong rồi mới mời được"'}>Mời người kế tiếp${next.length ? ' (' + next.length + ')' : ''}</button>${next.length && !zIn ? '<span class="qtr-mute">Phòng mở xong mới mời được</span>' : ''}`)
      : cur.status === 'call' ? (mqCurSt === 'conn' ? '' : `<button class="qtr-btn ghost" data-a="mqskip" data-id="${esc(cur.id)}">Bỏ lượt, mời người kế tiếp</button>`) /* học viên đã nhận lời, đang vào: không cho bỏ lượt nhầm */
      /* Hai nút Xong lượt (anh chốt 16/12/2026): Xong lượt, mời tiếp (nút chính, mời ngay người kế) và Xong lượt, giải lao (nút nhẹ: kết thúc lượt rồi ngưng nhận học viên).
         Chữ sửa ở admin › Hỏi Mentor › Chữ (bDoneNext, bDoneBreak) */
      : `<button class="qtr-btn pri" data-a="mqdone" data-room="${esc(r.id)}" data-next="1">${esc(A.mq.tx('bDoneNext'))}</button><button class="qtr-btn ghost" data-a="mqdone" data-room="${esc(r.id)}" data-brk="1">${A.icon && A.icon.timer ? A.icon.timer(17) : ''} ${esc(A.mq.tx('bDoneBreak', { s: bS }))}</button>`.replace(pz >= 0 ? /<button class="qtr-btn ghost" data-a="mqdone"[\s\S]*$/ : /$^/, '');
    const bar = `<section class="mqc-bar" data-tour-at="mqh-room"><div class="mqc-id"><span class="mp-av" aria-hidden="true">${esc(mpInit(L.by))}</span><span class="mqc-rn"><b>${esc(A.mq.roomLabel(r))}</b><small><i class="mqc-dot${ok ? ' ok' : ' bad'}" aria-hidden="true"></i>${esc(L.by)} · ${ok ? (pz >= 0 ? 'đang tạm nghỉ' : 'đang trực') : 'mất kết nối, đang thử lại'}</small></span></div>
      ${!cur && pz >= 0 ? `<div class="mqs-clock pause"><small>${esc(A.mq.tx('hBreakC'))}</small><b><span data-mqbrk="${L.pause}">${pz}</span> giây</b></div>` : timer}<div class="mqc-acts" data-tour-at="mqh-shift">${turnBtns}${cur && pz < 0 ? '' : pauseBtn}<span class="mqc-sep" aria-hidden="true"></span><button class="qtr-btn ghost danger" data-a="mqlive" data-on="">Kết thúc ca</button></div>${goneBox}${mqShiftBox()}</section>`;
    const dk = A.dayKey(new Date());
    const today = d.list.concat(d.hist).filter((e) => e.room === r.id && ['done', 'skip'].includes(e.status) && A.dayKey(new Date(e.endAt || e.at)) === dk).sort((a, b) => (b.endAt || b.at) - (a.endAt || a.at));
    const pick = mqSel ? today.find((e) => e.id === mqSel) : null; if (!pick) mqSel = '';
    const sx = pick || cur || (last && last.status === 'done' && now - (last.endAt || 0) < 30 * 6e4 ? last : null);
    /* Lượt đang xem có một "dấu nhận diện" chung ở dòng Hôm nay, đầu hồ sơ và đầu thẻ ghi chú: xanh lá = đang trong phòng, xanh dương nhạt = lượt đã xong */
    const vk = sx ? (cur && sx.id === cur.id ? (mqCurSt === 'left' ? 'live left' : 'live') : 'past') : ''; /* left: học viên đã rời Zoom, lượt còn giữ: màu vàng nhạt, chấm xám (không còn trực tuyến) */
    const mqStLabel = (e, callTx) => (mqCurId === e.id && mqCurSt === 'left' ? A.mq.tx('hLeftS') : mqCurId === e.id && mqCurSt === 'conn' ? A.mq.tx('hConnB') : e.status === 'in' ? 'Đang trong phòng' : callTx);
    const vSt = (e) => (cur && e.id === cur.id ? mqStLabel(e, 'Đang gọi vào phòng') : (pick ? 'Lượt đã xong lúc ' : 'Lượt vừa xong lúc ') + mqTime(e.endAt || e.at));
    const idh = (e, withBack) => `<div class="mqs-idh"><span class="mp-av sm${vk === 'live' ? ' live' : vk === 'live left' ? ' off' : ''}" aria-hidden="true">${esc(mpInit(e.name))}</span><span class="mqs-idt"><b>${esc(e.name)}</b><small>${vSt(e)}${withBack && pick && cur ? ` · <b>${esc(cur.name)}</b> ${mqCurSt === 'left' ? esc(A.mq.tx('hLeftS').toLowerCase()) : 'vẫn đang trong phòng'}` : ''}</small></span>${withBack && pick ? `<button class="qtr-btn ghost sm" data-a="mqsel" data-id="">${cur ? 'Về ' + esc(cur.name) : 'Đóng'}</button>` : ''}</div>`;
    /* Gọn lại (anh: trùng và rối, 16/12/2026): tên + trạng thái chỉ ở đầu thẻ Ghi chú dưới video; thẻ bên phải là hồ sơ để đọc */
    const scol = `<section class="qtr-card mqs-st" data-tour-at="mqh-student">${sx ? mqStudent(sx, '', 'info', `<h3 class="mqs-sh">Hồ sơ học viên</h3>`) : '<h3>Học viên</h3><p class="qtr-mute">Chưa có học viên trong phòng.</p>'}</section>`;
    /* Danh sách Hôm nay: các lượt đã xong (lượt đang diễn ra nằm ở thẻ Hàng chờ); bấm để xem lại hồ sơ, sửa ghi chú, giao bài */
    const todayRow = (e, live) => { const lf = live && mqCurId === e.id && mqCurSt === 'left'; return `<li><button class="mqs-trow${live ? ' live' : ''}${lf ? ' left' : ''}${sx && sx.id === e.id ? ' on' : ''}" data-a="mqsel" data-id="${live ? '' : esc(e.id)}"${sx && sx.id === e.id ? ' aria-current="true"' : ''}><span class="mp-av sm${lf ? ' off' : live ? ' live' : ''}" aria-hidden="true">${esc(mpInit(e.name))}</span><span class="mqs-tx"><b>${esc(e.name)}</b><small>${live ? mqStLabel(e, 'Đang gọi') : mqTime(e.endAt || e.at) + (e.status === 'skip' ? ' · ' + esc(A.mq.skipTx(e).toLowerCase()) : (() => { const u = e.used != null ? +e.used : e.inAt && e.endAt ? e.endAt - e.inAt : 0; return u > 0 ? ' · gặp ' + mqClock(u) : ''; })()) /* lượt đã gặp: ghi thời lượng gặp để phân biệt với lượt bỏ (anh hỏi 17/12/2026) */}${live || e.status === 'skip' ? '' : e.noteAt ? (e.hw ? ' · <span class="mqs-ok">đã ghi chú, giao bài</span>' : ' · <span class="mqs-ok">đã ghi chú</span>') : ' · <span class="mqs-todo">chưa ghi chú</span>'}${e.rate ? ' · <span class="mqs-star">' + mqStars(e.rate) + '</span>' : ''}</small><i class="mqs-tq">${A.mq.qHTML(e.text, 90)}</i></span><span class="mqs-tgo" aria-hidden="true">${A.icon && A.icon.next ? A.icon.next(16) : ''}</span></button></li>`; };
    const tHint = today.length && !mqTHint0; /* đọc một lần khi mở trang: bấm xong vẫn giữ dòng gợi ý tới lần mở sau, để danh sách không xê dịch */
    const todayList = today.length ? `${tHint ? `<p class="mqs-thint"><span class="mqs-thint-i" aria-hidden="true">${A.icon && A.icon.next ? A.icon.next(16) : ''}</span>Bấm một lượt để xem lại hồ sơ và ghi chú</p>` : ''}<ul class="mqs-today">${today.map((e) => todayRow(e)).join('')}</ul>` : '<p class="qtr-mute">Chưa có lượt nào hôm nay. Học viên bạn gặp sẽ hiện ở đây để mở lại ghi chú, giao bài.</p>';
    /* Phòng khác: dòng nhỏ trong dải Hàng chờ (anh bỏ thẻ Các phòng 16/12/2026); admin có nút Mời ra và khóa ngay trên dòng (anh 18/12/2026: quản trị kết thúc ca của Mentor nghĩa là chặn luôn, gộp nút Kết thúc phòng vào Mời ra và khóa) */
    const oRoom = (y) => { const Ly = A.mq.liveBy(y.id), xy = d.list.find((e) => e.room === y.id && ['in', 'call'].includes(e.status)); return `<li class="${Ly ? 'on' : ''}"><span class="mqc-dot" aria-hidden="true"></span><span><b>${esc(A.mq.roomLabel(y))}:</b> ${Ly ? esc(Ly.by) + ' đang trực' + (xy ? ' · ' + esc(xy.name) + (xy.status === 'in' ? ' trong phòng' : ' đang được gọi') : Ly.pause ? ' · giải lao' : '') : 'chưa có Mentor'}</span>${!PORTAL && Ly && !Ly.mine ? `<button class="qtr-btn ghost sm danger" data-a="mqkick" data-room="${esc(y.id)}" data-by="${esc(Ly.by)}">Mời ra và khóa</button>` : ''}</li>`; };
    const others = R.filter((y) => y.id !== r.id), oRooms = others.length ? `<ul class="mqs-orooms" data-tour-at="mqh-rooms">${others.map(oRoom).join('')}</ul>` : '';
    /* Hàng chờ thành dải gọn neo ngay trên video (anh chốt 16/12/2026): số người chờ, vài ảnh tròn đầu hàng, người kế tiếp, dòng nhỏ phòng khác;
       bấm Xem hết để mở đủ danh sách ngay trong dải. Sidebar và vùng dưới video chỉ dành cho học viên đang chăm sóc */
    const asksN = (d.asks || []).filter((a) => a.status === 'new').length; /* số đỏ trên menu = người chờ phòng này + câu hỏi chữ chưa trả lời: dải phải cho thấy đủ cả hai */
    const nx0 = next[0], oShort = others.map((y) => { const Ly = A.mq.liveBy(y.id), n = wait.filter((e) => e.want === y.id).length; return `${esc(A.mq.roomLabel(y))}: ${Ly ? esc(Ly.by) : 'chưa có Mentor'}${n ? ' · ' + n + ' chờ' : ''}`; }).join(' · ');
    const qstrip = `<section class="mqs-qs${mqQOpen ? ' open' : ''}${next.length ? ' has' : ''}" data-tour-at="mqh-next"><div class="mqs-qs-h">${next.length || cur ? '' : `<span class="mqs-qs-n"><b>Hàng chờ</b> <span class="tag">0</span></span>`}${next.length ? `${PORTAL ? '' : `<span class="mqs-qs-av" aria-hidden="true">${next.slice(0, 4).map((e, i) => `<span class="mp-av sm${i ? '' : ' first'}" data-id="${esc(e.id)}">${esc(String(e.name || '').trim().split(/\s+/).slice(-2).map((w) => w[0]).join('').toUpperCase())}</span>`).join('')}${next.length > 4 ? `<span class="mp-av sm mqs-qs-more">+${next.length - 4}</span>` : ''}</span>`}<span class="mqs-qs-t">Tiếp theo: <b>${esc(nx0.name)}</b> · chờ ${Math.floor((now - nx0.at) / 6e4)} phút</span>` : '<span class="mqs-qs-t qtr-mute">Chưa có ai chờ</span>'}${oShort && !mqQOpen ? `<span class="mqs-qs-o qtr-mute" data-tour-at="mqh-rooms">${oShort}</span>` : ''}${asksN ? `<button class="mqs-qs-ask" data-a="mqasks">${asksN} tin nhắn hỏi chờ trả lời</button>` : ''}${others.length && !PORTAL ? `<button class="qtr-btn ghost sm mqs-qs-btn" data-a="mqqopen" aria-expanded="${mqQOpen}">${mqQOpen ? 'Thu gọn' : 'Các phòng'}</button>` : ''}</div>${mqQOpen && others.length && !PORTAL ? `<div class="mqs-qs-b">${oRooms}</div>` : ''}</section>`;
    /* Thẻ Hàng chờ ở cột phải (anh 17/12/2026): có người chờ thì thẻ này lên đầu cột, Hôm nay xuống cuối; hàng trống thì Hôm nay trở lại đầu cột.
       Cùng kiểu dòng với Hôm nay (avatar, tên, dòng phụ, câu hỏi) */
    const qRow = (e, i) => `<li><div class="mqs-trow mqs-wrow"><span class="mp-av sm" aria-hidden="true">${esc(mpInit(e.name))}</span><span class="mqs-tx"><b>${esc(e.name)}</b><small>${i === 0 ? 'Tiếp theo · ' : ''}chờ ${Math.floor((now - e.at) / 6e4)} phút${A.mq.turnsOf(e).length ? ' · đã gặp ' + A.mq.turnsOf(e).filter((t) => t.status === 'done').length + ' lần' : ' · lần đầu'}${e.back ? ' · <span class="mqs-todo">giữ chỗ</span>' : ''}${e.skill && e.skill !== 'Chung' ? ' · ' + esc(e.skill) : ''}</small><i class="mqs-tq">${A.mq.qHTML(e.text, 90)}</i></span></div></li>`;
    /* Anh 17/12/2026 ("chỗ hôm nay phải là phòng chờ, vẫn chọn học viên đang gặp để xem, khi nào không còn học viên nào thì mới là Hôm nay"):
       có học viên trong phòng / đang được gọi hoặc có người chờ thì thẻ này đứng đầu cột phải: dòng đầu là học viên đang gặp (bấm để về hồ sơ người đó),
       dưới là người đang chờ. Hôm nay chỉ còn các lượt đã xong, xuống cuối; không còn ai thì Hôm nay trở lại đầu cột */
    const wcol = cur || next.length ? `<section class="qtr-card mqs-q mqs-wq" data-tour-at="mqh-queue"><h3 class="mqs-th">Hàng chờ${next.length ? ` <span class="tag er-t-amb" title="Số người đang chờ">${next.length}</span>` : ''}</h3><ul class="mqs-today">${cur ? todayRow(cur, 1) : ''}${next.slice(0, 20).map(qRow).join('')}</ul>${next.length > 20 ? `<p class="qtr-mute mqs-wq-0">${esc(A.mq.tx('wqMore', { n: next.length - 20 }))}</p>` : ''}${!next.length ? `<p class="qtr-mute mqs-wq-0">${esc(A.mq.tx('wqEmpty'))}</p>` : ''}</section>` : '';
    const qcol = `<section class="qtr-card mqs-q" data-tour-at="mqh-today"><h3 class="mqs-th">Hôm nay <span class="tag">${today.length}</span></h3>${todayList}</section>`;
    /* 2 cột: Zoom to bên trái (dính theo khi cuộn), sidebar bên phải kéo dãn được (núm .l-grip dùng chung với mục lục buổi học) */
    const grip = `<div class="l-grip" data-grip="mq" role="separator" aria-orientation="vertical" tabindex="0" aria-label="Bấm để thu gọn hoặc mở cột bên phải, kéo để đổi độ rộng" title="Bấm để thu gọn/mở · kéo để đổi độ rộng"><i></i></div>`;
    /* Đang trực mà chưa ở trong phòng Mentor (hàng trống): luôn nhắc thầy cứ để trang mở */
    const idle = !demo && !cur && !next.length && !zIn ? (pz >= 0
      ? `<div class="mqc-ring idle pz" role="status">${A.icon && A.icon.timer ? A.icon.timer(20) : ''}<span>${esc(A.mq.tx('hBreak', { s: bS }))}</span></div>`
      : `<div class="mqc-ring idle" role="status">${A.icon && A.icon.check ? A.icon.check(20) : ''}<span><b>Bạn đang trực.</b> ${esc(A.mq.tx('mOnDuty'))}</span></div>`) : '';
    return `${bar}${snd}${ring}${idle}<div class="mqs-grid2"><div class="mqs-main"><div class="mqh-z" data-tour-at="mqh-zoom">${qstrip}${zoom}${ctl}</div>${sx ? `<section class="qtr-card mqs-notec mqs-v mqs-v-${vk}" data-tour-at="mqh-note">${idh(sx, 1)}${mqStudent(sx, '', 'form')}</section>` : ''}</div><aside class="mqs-side">${grip}${wcol ? wcol + (sx ? scol : '') + qcol : qcol + (sx ? scol : '')}</aside></div>`;
  }
  /* Cột phải Điều hành buổi đổi thứ tự thẻ (Hàng chờ lên đầu khi có người, Hôm nay xuống cuối; anh 17/12/2026): thẻ trượt về chỗ mới thay vì nhảy (FLIP),
     thẻ mới hiện dần. Đo theo data-tour-at vì A.morph giữ nút theo vị trí. Người dùng chọn giảm chuyển động thì đổi chỗ ngay */
  const mqFlip = (fn) => {
    const Q = () => [...document.querySelectorAll('.mqs-side > section[data-tour-at]')], R0 = {}, K0 = new Map();
    Q().forEach((x) => { R0[x.dataset.tourAt] = x.getBoundingClientRect().top; K0.set(x, x.dataset.tourAt); });
    fn();
    /* A.morph giữ nút theo vị trí: thẻ ở chỗ cũ đổi sang thẻ khác thì danh sách bên trong về đầu, không mang vị trí cuộn của thẻ trước */
    Q().forEach((x) => { if (K0.has(x) && K0.get(x) !== x.dataset.tourAt) x.querySelectorAll('.mqs-today').forEach((u) => { u.scrollTop = 0; }); });
    if (!Object.keys(R0).length || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    Q().forEach((x) => { if (!x.animate) return; const t0 = R0[x.dataset.tourAt], t1 = x.getBoundingClientRect().top;
      try { if (t0 == null) x.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); else if (Math.abs(t0 - t1) > 2) x.animate([{ transform: `translateY(${t0 - t1}px)` }, { transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.2,.7,.2,1)' }); } catch (e) { /* bỏ qua */ } });
  };
  /* Đồng hồ lượt mm:ss (âm = quá giờ) */
  const mqClock = (ms) => { const s = ms >= 0 ? Math.ceil(ms / 1000) : Math.floor(-ms / 1000); /* làm tròn lên như đồng hồ học viên (mmss): hai bên cùng một số */ return (ms < 0 ? '+' : '') + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  /* Bản nháp ghi chú theo lượt (giữ khi trang vẽ lại) */
  const mqND = {}, mqPzWarn = {};
  /* Nháp gõ dở của Mentor (ghi chú, lời dặn, tài liệu của lượt; câu trả lời tin nhắn): ghi ngay vào máy này mỗi lần gõ, mỗi mục một khóa riêng
     (nhiều tab không xóa nháp của nhau). Tải lại trang thì hiện lại, nhưng chỉ khi bản trên máy chủ chưa đổi kể từ lúc bắt đầu gõ (base), để nháp cũ
     không đè ghi chú đã lưu ở máy khác. Lượt đang diễn ra: ghi chú còn tự gửi lên máy chủ như cũ (mqAutoSave). Gửi, lưu xong thì xóa nháp. docs/10 mục 25 "Tự lưu nháp" */
  const MQ_DK = 'itts-mqd:', mqDkOk = {};
  /* Mốc của nháp: nội dung ghi chú, lời dặn, mức hiểu đang có trên máy chủ (không dùng giờ lưu, vì mỗi lần tự lưu giờ đổi) */
  const mqNb = (x) => String(x.note || '').trim() + '\u0001' + String(x.tip || '').trim() + '\u0001' + (+x.rate || 0);
  /* Đăng xuất / mã bị thu hồi: xóa mọi nháp trên máy, Mentor sau dùng chung máy không thấy nháp của người trước */
  const mqDkClear = () => { try { Object.keys(localStorage).forEach((k) => { if (k.startsWith(MQ_DK)) localStorage.removeItem(k); }); } catch (x) { /* bỏ qua */ } [mqND, mqAnsD, mqDkOk].forEach((o) => Object.keys(o).forEach((k) => delete o[k])); };
  const dkGet = (k) => { try { return JSON.parse(localStorage.getItem(MQ_DK + k) || 'null'); } catch (e) { return null; } };
  const dkSet = (k, o) => { try { if (o) localStorage.setItem(MQ_DK + k, JSON.stringify(Object.assign(o, { at: Date.now() }))); else localStorage.removeItem(MQ_DK + k); mqDkOk[k] = !!o; return true; } catch (e) { mqDkOk[k] = false; return false; } };
  try { Object.keys(localStorage).forEach((k) => { if (!k.startsWith(MQ_DK)) return; let o = null; try { o = JSON.parse(localStorage.getItem(k)); } catch (e) { o = null; } if (!o || Date.now() - (+o.at || 0) > 3 * 864e5) localStorage.removeItem(k); }); } catch (e) { /* bỏ qua */ }
  const mqNdKeep = () => Object.keys(mqND).forEach((id) => { const D = mqND[id]; if (!D || typeof D !== 'object' || !('note' in D)) return; const k = 'n:' + id; if (D.dirty) dkSet(k, { d: { note: D.note, tip: D.tip, rate: D.rate, tags: D.tags, docs: D.docs, hw: D.hw }, base: D.base }); else if (mqDkOk[k]) { dkSet(k, null); delete mqDkOk[k]; } });
  const mqAnsBase = (a) => String((A.mq.cur(a) || {}).answer || '') + '|' + (a.status || '');
  const mqAnsGet = (a) => { if (mqAnsD[a.id] == null) { const o = dkGet('a:' + a.id); if (o && o.base === mqAnsBase(a) && a.status !== 'off') { mqAnsD[a.id] = o.v; mqDkOk['a:' + a.id] = true; } else if (o) dkSet('a:' + a.id, null); } return mqAnsD[a.id] != null ? mqAnsD[a.id] : (A.mq.cur(a) || {}).answer || ''; };
  addEventListener('pagehide', () => mqNdKeep());
  document.addEventListener('visibilitychange', () => { if (document.hidden) mqNdKeep(); });
  const mqDraft = (e) => {
    if (mqND[e.id]) return mqND[e.id];
    const D = mqND[e.id] = { note: e.note || '', tip: e.tip || '', rate: e.rate || 0, tags: (e.tags || []).slice(), docs: (e.docs || []).map((z) => Object.assign({}, z)), hw: e.hw ? Object.assign({}, e.hw) : null, dirty: false, base: mqNb(e) };
    /* Nháp còn trên máy (tải lại trang giữa chừng) và máy chủ chưa có bản mới hơn: hiện lại; lượt đang diễn ra thì gửi lên như khi đang gõ */
    const o = dkGet('n:' + e.id);
    if (o && o.d && o.base === D.base && !same(o.d, { note: D.note, tip: D.tip, rate: D.rate, tags: D.tags, docs: D.docs, hw: D.hw })) { Object.assign(D, o.d, { dirty: true }); mqDkOk['n:' + e.id] = true; if (mqLive(e)) setTimeout(() => mqAutoSave(e), 0); } else if (o) dkSet('n:' + e.id, null);
    return D;
  };
  /* auto: tự lưu, không đụng bài luyện chưa bấm Giao bài / Lưu bài đã sửa; link sai thì báo ở dòng trạng thái, không bật thông báo */
  const mqNoteSave = (e, say, auto) => {
    const D = mqDraft(e), docs = D.docs.map((z) => ({ t: String(z.t || '').trim(), u: String(z.u || '').trim() })).filter((z) => z.u);
    const bad = docs.find((z) => !/^https:\/\//.test(z.u)); if (bad) { if (auto) D.bad = 1; else A.toast('Link tài liệu phải bắt đầu bằng https://'); return false; } D.bad = 0;
    const hw = auto ? undefined : D.hw ? { t: D.hw.t, n: Math.max(1, Math.min(30, +D.hw.n || 10)), due: D.hw.due || '', msg: String(D.hw.msg || '').trim().slice(0, 300), b: D.hw.b == null ? null : D.hw.b, at: D.hw.at || Date.now() } : e.hw ? '' : undefined;
    const base0 = D.base; A.mq.turnNote(e.id, Object.assign({ note: D.note.trim(), tip: D.tip.trim(), rate: D.rate || '', tags: D.tags, docs }, hw !== undefined ? { hw } : {}));
    D.dirty = false; D.docs = docs; D.sent = (D.sent || 0) + 1; D.fail = 0; const nth = D.sent; D.wait = 1;
    /* Máy chủ chưa nhận: giữ nháp trên máy, báo rõ, tự gửi lại sau 5 giây (lượt đã xong thì nút Lưu đỏ trở lại) */
    A.mq.sent().then((ok) => { if (mqND[e.id] !== D || nth !== D.sent) return; D.wait = 0; if (ok) { mqNdKeep(); mqNoteSt(e, D); return; } D.dirty = true; D.fail = 1; D.base = base0; mqNdKeep(); mqNoteSt(e, D); A.toast('Chưa lưu được ghi chú của ' + (e.name || 'học viên') + '. Nháp vẫn giữ trên máy này.', { type: 'warn', key: 'mq-note' }); const x = A.mq.read(false).list.find((z) => z.id === e.id); if (x && mqLive(x)) setTimeout(() => { if (D.fail) mqAutoSave(x, true); }, 5000); else rerender(); });
    D.base = mqNb(D); /* mốc mới = bản vừa gửi, nháp gõ tiếp sau đó vẫn hiện lại khi tải trang */
    log('Ghi chú lượt Mentor của ' + (e.name || e.id)); if (say) A.toast(D.hw ? 'Đã lưu. Học viên thấy bài luyện được giao trong app' : D.tip || docs.length ? 'Đã lưu. Học viên thấy lời dặn và tài liệu trong app' : 'Đã lưu ghi chú'); return true;
  };
  /* Nút Lưu đổi theo trạng thái: chưa lưu = nút chính đỏ "Lưu"; đã lưu, chưa sửa gì = nút viền mờ "Đã lưu" (không còn nhãn đã lưu cạnh nút Lưu đỏ) */
  /* Tự lưu (16/12/2026, anh: bớt nút): bấm mức hiểu, nhãn là lưu ngay; gõ ghi chú, lời dặn thì lưu sau 1,5 giây ngừng gõ. Chỉ còn dòng trạng thái nhỏ */
  const mqLive = (e) => e.status === 'in' || e.status === 'call';
  const mqNoteSt = (e, D) => { const st = document.querySelector(`.mqs-note[data-mqnid="${CSS.escape(e.id)}"] .mqs-autos`); if (st && mqLive(e)) st.innerHTML = D.fail ? 'Chưa lưu được, đang thử lại…' : D.dirty || D.wait ? 'Đang lưu…' : `${A.icon && A.icon.check ? A.icon.check(14) : ''} Đã lưu lúc ${mqTime(Date.now())}`; };
  const mqSaveBtn = (e, D) => (!mqLive(e) ? (D.dirty || !e.noteAt ? `${D.dirty && mqDkOk['n:' + e.id] ? `<span class="mqs-autos qtr-mute">${esc(A.mq.tx('mpDraft'))}</span>` : ''}<button class="qtr-btn ${D.dirty ? 'pri' : 'ghost'} sm" data-a="mqnsave" data-id="${esc(e.id)}">Lưu</button>` : `<span class="mqs-autos qtr-mute">${A.icon && A.icon.check ? A.icon.check(14) : ''} Đã lưu</span>`)
    : `<span class="mqs-autos qtr-mute" role="status">${D.bad ? 'Chưa lưu: link tài liệu phải bắt đầu bằng https://' : D.fail ? 'Chưa lưu được, đang thử lại…' : D.dirty || D.wait ? 'Đang lưu…' : e.noteAt ? `${A.icon && A.icon.check ? A.icon.check(14) : ''} Đã lưu lúc ${mqTime(e.noteAt)}` : 'Tự lưu khi bạn ghi'}</span>`);
  let mqAutoT = 0;
  const mqAutoSave = (e, now) => { if (!mqLive(e)) return; /* lượt đã xong: chỉ lưu khi bấm Lưu */ clearTimeout(mqAutoT); const go = () => { const D = mqDraft(e); const st0 = document.querySelector(`.mqs-note[data-mqnid="${CSS.escape(e.id)}"] .mqs-autos`); if (D.dirty && !mqNoteSave(e, false, true)) { if (st0 && D.bad) st0.textContent = 'Chưa lưu: link tài liệu phải bắt đầu bằng https://'; return; } if (!D.dirty) mqNoteSt(e, D); }; if (now) go(); else mqAutoT = setTimeout(go, 1500); };
  const mqStars = (n) => (n ? '★'.repeat(n) + '☆'.repeat(5 - n) : '');
  /* Điểm mạnh, yếu theo dạng câu của học viên (gửi kèm lượt, P.wt = [[dạng, đúng, số câu gần đây, đủ dữ liệu]]) và gợi ý cho Mentor */
  // Ô mật khẩu/mã có nút con mắt để xem lại (dùng chung cho admin và Cổng Mentor)
  const pwBox = (input, st) => `<span class="pw-box"${st ? ` style="${st}"` : ''}>${input}<button type="button" class="pw-eye" aria-label="Hiện mật khẩu" title="Hiện mật khẩu">${IC.eye}</button></span>`;
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest && ev.target.closest('.pw-eye'); if (!b) return;
    const i = b.parentNode.querySelector('input'); if (!i) return;
    const show = i.type === 'password'; i.type = show ? 'text' : 'password';
    const lb = show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'; b.innerHTML = show ? IC.eyeOff : IC.eye; b.setAttribute('aria-label', lb); b.title = lb; b.classList.toggle('on', show); i.focus();
  });
  const MQT = () => A.QTYPES || {};
  const mqTypeAvail = (t) => (A.allQs ? A.allQs().filter((x) => x.t === t).length : 0);
  const mqWeakest = (P) => { const L = (P && P.wt) || []; return L.filter((w) => w[3] && w[2] && w[1] / w[2] < 0.8).sort((a, b) => a[1] / a[2] - b[1] / b[2])[0] || null; };
  /* Gọn (16/12/2026): chỉ hiện các dạng đủ dữ liệu, yếu nhất trước, tối đa 4; các dạng chưa đủ gộp một dòng.
     Gợi ý chỉ là chữ (nút giao bài nằm một chỗ ở thẻ Ghi chú, mục Gửi kèm) */
  const mqTypesHTML = (P) => {
    const L = (P && P.wt) || []; if (!L.length) return (P && (P.weak || []).length) ? `<div class="mqp-weak">${(P.weak || []).map((w) => `<span class="tag">${esc(w)}</span>`).join('')}</div>` : '<p class="qtr-mute">Chưa làm câu Đọc, Nghe nào trong Luyện tập nên chưa có số liệu.</p>';
    const ok = L.filter((w) => w[3] && w[2]).sort((a, b) => a[1] / a[2] - b[1] / b[2]), few = L.length - ok.length, tm = (A.typeMin && A.typeMin()) || 5;
    const row = (w) => { const M = MQT()[w[0]] || { name: w[0] }, p = Math.round(w[1] / w[2] * 100), cls = p >= 80 ? 'hi' : p >= 50 ? 'mid' : 'lo';
      return `<div class="mqw-row"><span>${esc(M.name)}<small>${M.skill === 'listening' ? 'Nghe' : 'Đọc'} · đúng ${w[1]}/${w[2]} câu</small></span><span class="mqw-bar"><i class="${cls}" style="width:${p}%"></i></span><b>${p}%</b></div>`; };
    const W = mqWeakest(P), M = W && MQT()[W[0]], hw = (P.hw || [])[0];
    const sug = W && M && M.tip ? `<p class="mqw-sug"><b>Mẹo nên nhắc (${esc(M.name)}):</b> ${esc(M.tip)}</p>` : '';
    const hwH = hw ? `<p class="mqw-hw"><b>Bài giao gần nhất:</b> ${esc((MQT()[hw.t] || {}).name || hw.t)} ${hw.n} câu · ${hw.res ? `đã làm, đúng ${hw.res.r}/${hw.res.n}${hw.b != null ? ` (trước ${hw.b}%)` : ''}` : hw.due && hw.due < A.dayKey(new Date()) ? '<span class="tag er-t-red">quá hạn</span>' : '<span class="tag er-t-amb">chưa làm</span>'}</p>` : '';
    return `${ok.length ? `<div class="mqw">${ok.slice(0, 4).map(row).join('')}</div>` : ''}${ok.length > 4 ? `<p class="qtr-mute mqw-note">Còn ${ok.length - 4} dạng tốt hơn.</p>` : ''}${few ? `<p class="qtr-mute mqw-note">${few} dạng chưa đủ ${tm} câu để đánh giá.</p>` : ''}${sug}${hwH}`;
  };
  /* Giao bài luyện (gọn cho lúc đang gọi, 16/12/2026): chưa giao thì 1 chạm vào dạng yếu là giao luôn (lưu ngay, học viên thấy ngay);
     đã giao thì chỉ một dòng tóm tắt kèm Sửa, Bỏ; bấm Sửa mới hiện các ô chọn dạng, số câu, hạn, lời dặn */
  const mqHwForm = (e, D) => {
    const T = Object.keys(MQT()), h = D.hw, nm = (t) => (MQT()[t] || {}).name || t, dm = (d) => (d ? d.slice(8, 10) + '/' + d.slice(5, 7) : '');
    const lab = '<span class="mqs-sl">Bài luyện</span>';
    if (!h) {
      const W = ((e.prof || {}).wt || []).filter((w) => w[2] && w[3] && w[1] / w[2] < 0.8).sort((a, b) => a[1] / a[2] - b[1] / b[2]).slice(0, 1);
      return `<div class="qtr-f mqs-hw mqs-hwr">${lab}<div class="qtr-chips mqs-hwq">${W.map((w) => `<button class="qtr-chip" data-a="mqhwgo" data-id="${esc(e.id)}" data-t="${esc(w[0])}" title="Dạng yếu nhất. Bấm là giao luôn, hạn 3 ngày; muốn đổi số câu, hạn thì bấm Sửa sau khi giao">${IC.plus} Giao ${Math.min(10, mqTypeAvail(w[0]) || 10)} câu ${esc(nm(w[0]))} <small>${Math.round(w[1] / w[2] * 100)}%</small></button>`).join('')}<button class="qtr-btn ghost sm" data-a="mqhw" data-id="${esc(e.id)}" data-t="">${W.length ? 'Dạng khác' : IC.plus + ' Giao bài luyện'}</button></div></div>`;
    }
    const sv = e.hw && !D.hwEdit && e.hw.t === h.t && +e.hw.n === +h.n && (e.hw.due || '') === (h.due || '') && (e.hw.msg || '') === (h.msg || '');
    if (sv) return `<div class="qtr-f mqs-hw mqs-hwr">${lab}<div class="mqs-hwdone">${A.icon && A.icon.check ? A.icon.check(18) : ''}<span><b>Đã giao ${+h.n} câu ${esc(nm(h.t))}</b>${h.due ? ' · hạn ' + dm(h.due) : ''}${h.msg ? `<br><small class="qtr-mute">“${esc(h.msg)}”</small>` : ''}</span><button class="qtr-btn ghost sm" data-a="mqhwedit" data-id="${esc(e.id)}">Sửa</button><button class="qtr-btn ghost sm danger" data-a="mqhwx" data-id="${esc(e.id)}">Bỏ</button></div></div>`;
    const av = mqTypeAvail(h.t);
    return `<div class="qtr-f mqs-hw">${lab}
      <div class="mqs-hw-g"><label><small>Dạng câu</small><select class="qtr-in" data-mqhw="t" data-id="${esc(e.id)}">${T.map((t) => `<option value="${esc(t)}"${t === h.t ? ' selected' : ''}>${esc(MQT()[t].name)} (${MQT()[t].skill === 'listening' ? 'Nghe' : 'Đọc'})</option>`).join('')}</select></label>
      <label><small>Số câu${av ? ' (kho có ' + av + ')' : ''}</small><input class="qtr-in" type="number" min="1" max="30" data-mqhw="n" data-id="${esc(e.id)}" value="${+h.n || 10}"></label>
      <label><small>Hạn làm</small><input class="qtr-in" type="date" data-mqhw="due" data-id="${esc(e.id)}" value="${esc(h.due || '')}"></label></div>
      <input class="qtr-in" data-mqhw="msg" data-id="${esc(e.id)}" maxlength="300" value="${esc(h.msg || '')}" placeholder="Lời dặn kèm bài (không bắt buộc), vd. Nghe hết lượt nói thứ hai rồi mới chọn">
      ${av && +h.n > av ? `<p class="qtr-mute">Kho câu dạng này có ${av} câu, học viên sẽ làm đủ ${av} câu (câu chưa làm trước).</p>` : ''}
      <div class="qtr-ra" style="justify-content:flex-start"><button class="qtr-btn pri sm" data-a="mqhwgo" data-id="${esc(e.id)}">${e.hw ? 'Lưu bài đã sửa' : 'Giao bài'}</button><button class="qtr-btn ghost sm" data-a="mqhwx" data-id="${esc(e.id)}">${e.hw ? 'Bỏ bài luyện' : 'Thôi'}</button></div></div>`;
  };
  /* Hồ sơ học viên: tên bài làm gọn cho Mentor đọc lướt. "Reading mini test 2 (có bộ đếm)" → Đọc · Mini test 2; "Thi thử · Đề 1 (Nghe + Đọc)" → Thi thử · Đề 1 (Nghe + Đọc) */
  const MQ_SK = { reading: 'Đọc', listening: 'Nghe', writing: 'Viết', speaking: 'Nói', mock: 'Thi thử' };
  const mqTestLabel = (t) => {
    let n = String(t.n || '').replace(/\s*\(có (?:bộ đếm|bấm giờ)\)/i, '').trim(), k = MQ_SK[t.k] || '';
    const m = n.match(/^(thi thử[^·]*)·\s*/i); if (m) { k = m[1].trim().replace(/^thi thử/i, 'Thi thử'); n = n.slice(m[0].length); } /* giữ bậc: "Thi thử A2" */
    const w = n.match(/^(reading|listening|writing|speaking)\s+/i); if (w) { k = k || MQ_SK[w[1].toLowerCase()]; n = n.slice(w[0].length); }
    n = n.replace(/^thi thử\s*/i, '') || n; if (!k && /thi thử/i.test(String(t.n))) k = 'Thi thử';
    return { k: k || 'Bài làm', n: n ? n[0].toUpperCase() + n.slice(1) : '' };
  };
  /* Câu hỏi học viên: có câu hỏi, tệp hay ngữ cảnh thì đóng khung; không ghi gì thì một dòng chữ phụ, không để ô trống chiếm chỗ.
     Kỹ năng mặc định ("Câu hỏi") không nói thêm gì nên không hiện nhãn */
  const mqQBox = (e) => {
    const q = A.mq.qHTML(e.text), real = q.indexOf('mq-noq') < 0, ctx = A.mq.ctxHTML(e.ctx, 'qtr'), fl = mqFiles(e.files);
    const sk = e.skill && e.skill !== A.mq.tx('skillAny') && e.skill !== 'Câu hỏi' ? `<span class="tag">${esc(e.skill)}</span> ` : '';
    if (!real && !ctx && !fl) return `<p class="mqs-noq">${sk}${q}</p>`;
    return `<div class="mqs-qbox">${sk}${q}${fl}${ctx}</div>`;
  };
  /* mode 'info': hồ sơ học viên (cột phải); mode 'form': ghi chú, giao bài, lời dặn, tài liệu (dưới khung video, anh chọn 16/12/2026) */
  function mqStudent(e, label, mode, head) {
    const C = A.mq.cfg(), P = e.prof || null, prev = A.mq.turnsOf(e).filter((t) => ['done', 'skip'].includes(t.status)), asks = A.mq.asksOf(e), D = mqDraft(e);
    const RL = C.rateLabels || [], TG = C.noteTags || [];
    /* Hồ sơ đọc lướt (anh: rối, 17/12/2026): khóa + thanh tiến độ, buổi gần nhất chữ phụ; tỷ lệ đậu và chuỗi ngày thành 2 ô nhỏ;
       điểm gần đây mỗi bài một hàng: kỹ năng, tên đề rút gọn (chữ phụ), điểm canh phải. Thiếu gì thì nói rõ, không ẩn cả mục */
    const X = A.mq.tx;
    const prof = P ? (() => {
      const pg = Math.max(0, Math.min(100, +P.prog || 0));
      const m = P.muc, muc = m && m.ex ? `<div class="mqp-goal"><b>${esc(m.g ? X('pGoal', { s: m.ex + ' ' + m.g }) : X('pGoal0', { s: m.ex }))}</b><small>${esc([m.d ? X('pExam', { d: m.d.slice(8, 10) + '/' + m.d.slice(5, 7), n: Math.max(0, Math.round((Date.parse(m.d) - Date.parse(A.mq.vday())) / 864e5)) }) : X('pExam0'), m.sp ? X('pPace', { s: String(m.sp).toLowerCase() }) : ''].filter(Boolean).join(' · '))}</small></div>` : ''; /* hồ sơ gửi từ bản cũ chưa có mục tiêu: bỏ dòng này */
      const crs = P.course ? `<div class="mqp-crs"><div class="mqp-crs-h"><b>${esc(P.course)}</b>${pg ? `<span>${pg}%</span>` : ''}</div>${pg ? `<span class="mqw-bar" aria-hidden="true"><i style="width:${pg}%"></i></span>` : ''}<small>${P.last ? esc(X('pLast', { s: P.last })) : esc(X('pNoLesson'))}</small></div>` : `<p class="qtr-mute mqp-e">${esc(X('pNoCourse'))}</p>`;
      /* Tỷ lệ đậu chỉ tính cho VSTEP: học viên không có khóa VSTEP (vs = 0) thì bỏ ô, chuỗi ngày chiếm cả hàng. Hồ sơ cũ chưa có vs thì vẫn hiện */
      const oddsOn = P.odds || P.vs !== 0;
      const tile = (l, v) => `<div><small>${esc(l)}</small><b>${v}</b></div>`;
      const tiles = `<div class="mqp-tiles${oddsOn ? '' : ' one'}">${oddsOn ? tile(X('pOdds'), P.odds ? esc(P.odds) : `<span class="qtr-mute">${esc(P.ow ? X('pOddsWait', { n: P.ow }) : X('pOddsNone'))}</span>`) : ''}${tile(X('pStreak'), P.streak ? esc(X('pStreakN', { n: +P.streak })) : `<span class="qtr-mute">${esc(X('pStreak0'))}</span>`)}</div>`;
      const T = P.tests || [], f1 = (v) => (Number.isFinite(+v) ? (+v).toFixed(1) : String(v));
      const tests = T.length ? `<ul class="mqp-tests">${T.map((t) => { const x = mqTestLabel(t), dd = t.d ? String(t.d).slice(8, 10) + '/' + String(t.d).slice(5, 7) : ''; return `<li><span class="mqp-tk">${esc(x.k)}</span><span class="mqp-tn" title="${esc(t.n || '')}">${esc(x.n)}${dd ? ` · ${dd}` : ''}</span><span class="mqp-sc"><b>${esc(f1(t.s))}</b><small>/10</small></span></li>`; }).join('')}</ul>` : `<p class="qtr-mute mqp-e">${esc(X('pNoTests'))}</p>`;
      return `${muc}${crs}${tiles}<h4 class="mqp-h">${esc(X('pTests'))}</h4>${tests}`;
    })() : `<p class="qtr-mute mqp-e">${esc(X('pOld'))}</p>`;
    /* Lượt trước gọn: giờ, mức hiểu, nhãn; câu hỏi chỉ hiện khi học viên có ghi; chưa ghi chú thì nói một lần (16/12/2026) */
    const prevH = prev.length ? `<ul class="mqs-prev">${prev.slice(0, 3).map((t) => { const q = A.mq.qHTML(t.text, 90), real = q.indexOf('mq-noq') < 0; return `<li><span class="qtr-mute">${mqTime(t.endAt || t.at)}</span>${t.rate ? ` <span class="mqs-star" title="${esc(RL[t.rate - 1] || '')}">${mqStars(t.rate)}</span>` : ''}${(t.tags || []).map((g) => ` <span class="tag">${esc(g)}</span>`).join('')}${real ? `<br>${q}` : ''}${t.note ? `<br><b>Ghi chú:</b> ${esc(t.note)}` : ''}${t.tip ? `<br><b>Đã dặn:</b> ${esc(t.tip)}` : ''}${!real && !t.note && !t.tip && !t.rate ? ' <span class="qtr-mute">· chưa ghi chú</span>' : ''}</li>`; }).join('')}</ul>${prev.length > 3 ? `<p class="qtr-mute mqw-note">Và ${prev.length - 3} lượt trước nữa.</p>` : ''}` : `<p class="qtr-mute">${esc(A.mq.tx('pFirst'))}</p>`;
    const asksH = asks.length ? `<p class="qtr-mute">${asks.length} tin nhắn hỏi Mentor, gần nhất: “${esc(String(asks[0].text || '').slice(0, 100))}”${asks[0].status === 'new' ? ' <span class="tag er-t-amb">chờ trả lời</span>' : ''}</p>` : '';
    /* Ghi chú lượt gọn (16/12/2026): đánh giá + nhãn thành 2 hàng chip nhỏ; một ô soạn có 2 thẻ Ghi chú riêng / Lời dặn học viên (như ô Reply/Note của Intercom);
       bài luyện và tài liệu gom vào "Gửi kèm cho học viên"; nút Lưu ở đầu thẻ */
    const nt = mqNTab === 'tip' ? 'tip' : 'note';
    const form = `<div class="mqs-note" data-mqnid="${esc(e.id)}"><div class="mqs-nh"><h4>Ghi chú lượt</h4>${mqSaveBtn(e, D)}</div>
        <div class="mqs-nrow"><span class="mqs-nl">Mức hiểu bài</span><div class="seg mqs-seg" role="group" aria-label="Mức hiểu bài">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-a="mqnrate" data-id="${esc(e.id)}" data-n="${n}" aria-pressed="${D.rate === n}" title="${esc(RL[n - 1] || '')}">${esc(RL[n - 1] || String(n))}</button>`).join('')}</div></div>
        ${TG.length ? `<div class="mqs-nrow"><span class="mqs-nl">Nhãn</span><div class="qtr-chips" role="group" aria-label="Nhãn">${TG.map((g) => `<button class="qtr-chip sm" data-a="mqntag" data-id="${esc(e.id)}" data-tag="${esc(g)}" aria-pressed="${D.tags.includes(g)}">${esc(g)}</button>`).join('')}</div></div>` : ''}
        <div class="mqs-comp"><div class="mqs-ctabs" role="tablist">${[['note', 'Ghi chú riêng', 'chỉ Mentor thấy'], ['tip', 'Lời dặn học viên', 'hiện trong app']].map((x) => `<button role="tab" data-a="mqntab" data-t="${x[0]}" aria-selected="${nt === x[0]}">${x[1]}${D[x[0]] && nt !== x[0] ? ' <i class="mqs-has" aria-label="đã có nội dung"></i>' : ''}<small>${x[2]}</small></button>`).join('')}</div>
          <textarea class="qtr-in" rows="3" data-mqn="${nt}" data-id="${esc(e.id)}" aria-label="${nt === 'note' ? 'Ghi chú riêng' : 'Lời dặn gửi học viên'}" placeholder="${nt === 'note' ? 'Bạn ấy hỏi gì, đã hướng dẫn gì, cần theo dõi gì' : 'Ví dụ: luyện 2 bài Part 3 mỗi ngày, ghi từ khóa'}">${esc(D[nt])}</textarea>
          ${nt === 'tip' && (C.noteTpl || []).length ? `<div class="mqs-cfoot"><select class="qtr-in mqs-pick" data-mqntpl data-id="${esc(e.id)}" aria-label="Chèn mẫu lời dặn"><option value="">Chèn mẫu lời dặn…</option>${C.noteTpl.map((t, i) => `<option value="${i}">${esc(String(t).slice(0, 90))}</option>`).join('')}</select></div>` : ''}</div>
        <div class="mqs-send"><span class="mqs-nl">Gửi kèm cho học viên</span>
          ${mqHwForm(e, D)}
          ${D.docs.map((z, i) => `<div class="qtr-ra mqs-doc"><input class="qtr-in" data-mqn="doc-t" data-i="${i}" data-id="${esc(e.id)}" value="${esc(z.t)}" placeholder="Tên tài liệu" aria-label="Tên tài liệu"><input class="qtr-in" data-mqn="doc-u" data-i="${i}" data-id="${esc(e.id)}" value="${esc(z.u)}" placeholder="https://…" aria-label="Link tài liệu"><button class="qtr-ib danger" data-a="mqndocrm" data-id="${esc(e.id)}" data-i="${i}" aria-label="Bỏ tài liệu">${IC.trash}</button></div>`).join('')}
          <div class="qtr-ra mqs-sacts">${(C.docLib || []).length ? `<select class="qtr-in mqs-pick" data-mqnlib data-id="${esc(e.id)}" aria-label="Gửi tài liệu"><option value="">${IC.plus ? '+ ' : ''}Gửi tài liệu…</option>${C.docLib.map((z, i) => `<option value="${i}">${esc(z.t || z.u)}</option>`).join('')}<option value="link">Dán link khác…</option></select>` : `<button class="qtr-btn ghost sm" data-a="mqndoc" data-id="${esc(e.id)}">${IC.plus || '+'} Gửi tài liệu (link)</button>`}</div></div></div>`;
    if (mode === 'form') return form;
    return `${head || `<h3>${label ? `<span class="qtr-mute">${label}:</span> ` : ''}${esc(e.name)}${e.status === 'in' ? (mqCurId === e.id && mqCurSt === 'left' ? ` <span class="tag">${esc(A.mq.tx('hLeftS'))}</span>` : ` <span class="tag er-t-grn">Trong phòng</span>`) : e.status === 'call' ? (mqCurId === e.id && mqCurSt === 'conn' ? ` <span class="tag er-t-amb">${esc(A.mq.tx('hConnB'))}</span>` : ' <span class="tag er-t-amb">Đang gọi</span>') : ''}</h3>`}
      ${mqQBox(e)}
      <section class="mqp-sec">${prof}</section>
      <section class="mqp-sec"><h4 class="mqp-h">${esc(A.mq.tx('pTypes'))}</h4>${mqTypesHTML(P || {})}</section>
      ${prev.length ? `<details class="mqp-sec mqp-more" open><summary class="mqp-h">${esc(A.mq.tx('pPrev'))} <small>${prev.length}</small>${IC.chev}</summary>${prevH}${asksH}</details>` : `<section class="mqp-sec"><h4 class="mqp-h">${esc(A.mq.tx('pPrev'))}</h4>${prevH}${asksH}</section>`}
      ${mode === 'info' ? '' : form}`;
  }
  /* ================= Cổng Mentor (mentor.html, window.ITTS_PORTAL = 'mentor') và Tài khoản Mentor (admin) =================
     Cổng Mentor: mỗi Mentor đăng nhập bằng mã riêng do quản trị tạo (máy chủ chỉ lưu bản băm) hoặc mã dùng thử, chỉ thấy việc của mình:
     Tổng quan, Điều hành buổi, Học viên đã gặp, Báo sự cố. Không có mật khẩu quản trị, nối Zoom, cài đặt, cộng bù. */
  const WD = ['CN', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'], WEEK = [1, 2, 3, 4, 5, 6, 0];
  const vnDay = (t) => new Date((t || Date.now()) + 7 * 3600e3).toISOString().slice(0, 10);
  let ME = null, MESTAT = null, MEISS = [], MEERR = '', mpBusy = false, mpQ = '', mpEdit = '', mpKind = '', mpAt = 0;
  const DEMO_ME = { id: 'demo', name: 'Mentor mẫu', demo: true, rooms: [], shifts: [] };
  /* Demo chỉ khi không có địa chỉ máy chủ hoặc máy chủ chưa có mã Hỏi Mentor; đang dò máy chủ thì chờ, không vội vào tài khoản mẫu */
  const MP_T0 = Date.now(); let mpSlowT = 0;
  const mpWait = () => !!(A.mq && A.mq.srv() === 'wait');
  const mpDemo = () => !A.mq || !A.mq.url() || A.mq.srv() === 'no';
  const canRoomP = () => true;
  const mpInit = (n) => String(n || 'M').trim().split(/\s+/).slice(-2).map((w) => w[0]).join('').toUpperCase();
  const mpStars = (n) => (n ? `<span class="mqs-star" aria-label="${n}/5">${'★'.repeat(n)}${'☆'.repeat(5 - n)}</span>` : '');
  /* Tải tài khoản, thống kê, sự cố của Mentor đang đăng nhập (cổng) */
  /* Bị quản trị Mời ra và khóa (hoặc đổi mã) giữa ca: máy chủ trả lỗi key, rời Zoom ngay và về màn đăng nhập kèm lời báo rõ */
  /* Số đỏ trên menu tự cập nhật ở mọi trang của Cổng Mentor (dữ liệu vẫn được hỏi máy chủ mỗi giây), không chỉ khi đang mở Điều hành buổi */
  if (PORTAL && A.mq) { let mpNavLast = ''; const f = () => { if (!ME) return; const x = mpNavN(), k = x.n + '|' + x.t; if (k !== mpNavLast) { mpNavLast = k; navRedraw(); } }; A.mq.onSync(f); setInterval(f, 2000); }
  if (PORTAL && A.mq) A.mq.onLocked = () => { if (!ME || ME.demo) return; try { A.mq.zoom.leave(); } catch (e) { /* bỏ qua */ } if (mqZ.el) mqZ.el.remove(); mqZ = { st: '' }; mqHostRoom = ''; mqShiftClear(); localStorage.removeItem(A.mq.AKEY); ME = null; MEERR = A.mq.tx('mpTokLocked'); render(); };
  const mpLoad = (force) => {
    if (ME && ME.demo && !mpDemo() && !mpWait()) { ME = null; mpAt = 0; } /* máy chủ vừa trả lời: bỏ tài khoản mẫu */
    if (mpBusy || (!force && Date.now() - mpAt < 60000 && ME)) return false;
    if (mpWait()) return false;
    /* Bản demo (chưa nối máy chủ): cũng qua thẻ nhập token như thật (anh 18/12/2026), nhận token dùng thử đặt ở admin › Tài khoản Mentor trên máy này */
    if (mpDemo()) { const k = localStorage.getItem(A.mq.AKEY); if (!ME && k) { if (mpTok() && k === mpTok()) { ME = DEMO_ME; if (!localStorage.getItem(A.mq.BYK)) localStorage.setItem(A.mq.BYK, ME.name); } else { localStorage.removeItem(A.mq.AKEY); MEERR = A.mq.tx('mpTokBad'); } } return false; }
    if (!localStorage.getItem(A.mq.AKEY)) return false;
    mpBusy = true;
    A.mq.send('me').then((r) => {
      mpBusy = false; mpAt = Date.now();
      if (r && r.ok && r.me) { ME = r.me; MESTAT = r.stats || null; MEISS = r.issues || []; MEERR = ''; localStorage.setItem(A.mq.BYK, ME.name); }
      else if (r && r.error === 'key') { localStorage.removeItem(A.mq.AKEY); mqDkClear(); ME = null; MEERR = A.mq.tx('mpTokBad'); }
      else if (!ME) MEERR = 'Chưa kết nối được máy chủ. Kiểm tra mạng rồi thử lại.';
      const was = document.querySelector('.mp-login, .mp-boot'); render(); if (was && ME && A.tourCheck) setTimeout(A.tourCheck, 200); /* vừa đăng nhập: chạy tour lần đầu */
    });
  };
  /* Lượt của Mentor này (cổng) hoặc mọi lượt (bản demo) */
  const mpTurns = () => { const d = A.mq.read(false); return d.list.concat(d.hist).filter((e) => ['done', 'skip'].includes(e.status) && (!ME || ME.demo || e.mt === ME.id)).sort((a, b) => (b.endAt || b.at) - (a.endAt || a.at)); };
  const mpStatsNow = () => {
    let S = MESTAT;
    if (!S || (ME && ME.demo)) { S = { n: 0, m: 0, d: {}, rs: 0, rn: 0 }; mpTurns().filter((e) => e.status === 'done').forEach((e) => { S.n++; S.m += Math.round(((e.endAt || 0) - (e.inAt || e.endAt || 0)) / 6e4); const k = vnDay(e.endAt || e.at); S.d[k] = (S.d[k] || 0) + 1; if (e.rate) { S.rs += e.rate; S.rn++; } }); }
    const sum = (n) => { let t = 0; for (let i = 0; i < n; i++) t += (S.d || {})[vnDay(Date.now() - i * 864e5)] || 0; return t; };
    return { today: sum(1), w: sum(7), m30: sum(30), n: S.n || 0, mins: S.m || 0, avg: S.rn ? Math.round((S.rs / S.rn) * 10) / 10 : 0, rn: S.rn || 0 };
  };
  const mpRoomName = (id) => { const r = A.mq.rooms().concat(A.mq.roomsAll ? A.mq.roomsAll() : []).find((x) => x.id === id); return r ? A.mq.roomName(r) : id || 'Phòng nào cũng được'; };
  const mpMyLive = () => A.mq.rooms().find((r) => { const L = A.mq.liveBy(r.id); return L && L.mine; });
  const mpDemoNote = () => (ME && ME.demo ? `<details class="qtr-card mp-demo"><summary><b>Bản demo:</b> tài khoản và hàng chờ mẫu</summary><p class="qtr-mute">Chưa nối máy chủ nên cổng dùng dữ liệu của trình duyệt này. Khi trung tâm nối máy chủ, mỗi Mentor đăng nhập bằng mã riêng do quản trị tạo ở admin › Tài khoản Mentor.</p></details>` : '');

  /* Chỉ báo đang tải dùng chung (cùng kiểu vòng quay co-spin của app: thanh toán, kiểm tra mic) thay cho nhãn chữ trơ (anh 17/12/2026: "thiết kế chưa đẹp") */
  function qtrBusy(t) { return `<div class="co-busy qtr-busy" role="status"><span class="co-spin" aria-hidden="true"></span><span>${esc(t)}</span></div>`; }
  /* Màn đăng nhập của cổng */
  /* Khung đăng nhập trang quản trị: cùng kiểu thẻ đăng nhập Cổng Mentor */
  let ADMERR = '';
  function admLogin() {
    const T = A.UI_TEXT || {};
    return `<div class="mp-login"><form class="mp-login-card" data-admform novalidate><img src="assets/logo.png" alt="The Tutors" class="mp-logo" width="320" height="164"><div class="eyebrow">Dành cho nhân sự trung tâm</div><h1>Trang quản trị</h1>
      <p class="qtr-mute">Đăng nhập tài khoản quản trị để sửa nội dung, giá, Mentor và theo dõi học viên.</p>
      <label class="qtr-f"><span>Tài khoản</span><input id="adm-u" class="qtr-in" autocomplete="username" spellcheck="false"></label>
      <label class="qtr-f"><span>Mật khẩu</span>${pwBox('<input id="adm-p" class="qtr-in" type="password" autocomplete="current-password">')}</label>
      ${ADMERR ? `<p class="mq-err" role="alert">${esc(ADMERR)}</p>` : ''}<button class="qtr-btn pri mp-go" type="submit">Đăng nhập</button>
      ${T.admLoginHint && !A.auth.adminSafe() ? A.demoHint(T.admLoginHint, ['#adm-u', '#adm-p']) || `<p class="qtr-mute mp-small">${esc(T.admLoginHint)}</p>` : ''}</form></div>`;
  }
  root.addEventListener('submit', (e) => { const f = e.target.closest && e.target.closest('[data-admform]'); if (!f) return; e.preventDefault(); const v = (id) => (root.querySelector('#' + id) || {}).value || ''; const u0 = v('adm-u').trim().toLowerCase(), pw = v('adm-p').trim();
    /* Đang bán thật: hỏi máy chủ, đúng thì máy này dùng luôn mật khẩu đó cho đơn, bài nộp, câu hỏi */
    if (u0 === 'admin' && pw && A.auth.adminSafe()) { A.busyBtn(fetch(A.afi.api(), { method: 'POST', body: new URLSearchParams({ action: 'mentor_ord_list', key: pw }) }).then((r) => r.json()).catch(() => ({ error: 'net' })).then((r) => { /* mất mạng, hoặc địa chỉ máy chủ bị gõ sai: máy đã lưu đúng mật khẩu này vẫn vào được để sửa */ if (r.error === 'net' && pw === localStorage.getItem((A.mq && A.mq.AKEY) || 'itts-mq-key')) { A.auth.enterAdmin(); return; } if (r.ok) { localStorage.setItem((A.mq && A.mq.AKEY) || 'itts-mq-key', pw); A.auth.enterAdmin(); return; } ADMERR = r.error === 'key' ? 'Mật khẩu chưa đúng. App đang bán thật nên trang này dùng mật khẩu máy chủ.' : 'Chưa kết nối được máy chủ. Bạn thử lại nhé.'; render(); const i = root.querySelector('#adm-u'); if (i) i.value = u0; }), f.querySelector('button[type=submit], .qtr-btn')); return; }
    const m = A.auth.login(v('adm-u'), v('adm-p'), { adminOnly: true }); if (m) { const u = v('adm-u'); ADMERR = m; render(); const i = root.querySelector('#adm-u'); if (i) i.value = u; const p = root.querySelector(/Mật khẩu/.test(m) ? '#adm-p' : '#adm-u'); if (p) p.focus(); } });
  /* Màn đăng nhập Cổng Mentor (anh 18/12/2026): chỉ nhập token, thẻ đăng nhập riêng cùng kiểu trang quản trị; dòng gợi ý token dùng thử dưới nút
     (token lấy từ máy chủ qua ping, quản trị đặt ở admin › Tài khoản Mentor; chữ ở Cài đặt Mentor › Chữ, mpTok*) */
  function mpLogin() {
    /* Chờ máy chủ tối đa 6 giây (Apps Script khởi động chậm); quá thì vẫn hiện ô token, bấm Vào cổng là thử lại.
       Máy chủ đã trả lời mà chưa biết mã dùng thử thì chờ thêm tối đa 4 giây: không hiện thẻ rồi mới chen dòng gợi ý vào */
    const srvSt = A.mq ? A.mq.srv() : '', tokKnown = srvSt !== 'ok' || typeof (A.mq.net() || {}).tok === 'string';
    if (srvSt === 'ok' && !mpSrvOkAt) mpSrvOkAt = Date.now();
    const slow = Date.now() - MP_T0 > 6000 && (srvSt !== 'ok' || Date.now() - mpSrvOkAt > 4000), loading = !slow && (srvSt === 'wait' || !tokKnown || (mpBusy && !MEERR));
    if (loading && !mpSlowT) mpSlowT = setTimeout(() => { mpSlowT = 0; if (document.querySelector('.mp-login, .mp-boot')) render(); }, 1000);
    /* Đã đăng nhập trên máy này: lúc chờ máy chủ vẽ luôn khung cổng (menu trái, thanh trên) với vòng quay ở giữa, không chớp thẻ đăng nhập rồi mới vào cổng (anh báo 17/12/2026) */
    if (loading && localStorage.getItem(A.mq.AKEY)) return portalShell(`<div class="mp-boot">${qtrBusy(A.mq.tx('mpLoading'))}</div>`, true);
    /* Vừa kết thúc ca: màn tổng kết ngắn trước, bấm nút mới về ô nhập mã */
    if (mqBye) return `<div class="mp-login"><section class="mp-login-card mp-bye" role="status"><img src="assets/logo.png" alt="The Tutors" class="mp-logo" width="320" height="164"><h1>${esc(A.mq.tx('mByeT', { time: A.mq.hm(mqBye.at) }))}</h1><ul class="mp-bye-l">${mqBye.L.map((t) => `<li>${A.icon.check(18)}<span>${esc(t)}</span></li>`).join('')}</ul><p class="qtr-mute">${esc(A.mq.tx('mByeOut'))}</p><button type="button" class="qtr-btn pri mp-go" data-a="mpbye">${esc(A.mq.tx('mByeBtn'))}</button></section></div>`;
    const hint = mpHintHTML();
    return `<div class="mp-login"><form class="mp-login-card" data-mpform novalidate data-tour-at="mp-login"><img src="assets/logo.png" alt="The Tutors" class="mp-logo" width="320" height="164"><div class="eyebrow">Dành cho Mentor</div><h1>Cổng Mentor</h1>
      <p class="qtr-mute">Gọi video với học viên, trả lời tin nhắn hỏi và chấm bài học viên nộp.</p>${loading ? '' : mqShiftNote()}
      ${loading ? `<div class="mp-wait" aria-busy="true">${qtrBusy(A.mq.tx('mpLoading'))}<span class="mp-sk ln"></span><span class="mp-sk"></span><span class="mp-sk"></span></div>` /* khung xương đúng chỗ ô token và nút: thẻ không nhảy khi ô hiện ra */ : `<label class="qtr-f"><span>${esc(A.mq.tx('mpTokLabel'))}</span>${pwBox(`<input id="mp-code" name="mp-tok" class="qtr-in" type="password" autocomplete="off" data-lpignore="true" spellcheck="false" placeholder="${esc(A.mq.tx('mpTokPh'))}">`)}</label>
      ${MEERR ? `<p class="mq-err" role="alert">${esc(MEERR)}</p>` : ''}<button class="qtr-btn pri mp-go" type="submit">${esc(A.mq.tx('mpTokBtn'))}</button>
      <p class="qtr-mute mp-small">${esc(A.mq.tx('mpTokNote'))}</p><div class="mp-hint">${hint}</div>`}</form></div>`;
  }
  /* Token dùng thử: máy chủ trả qua ping; bản demo lấy bản đặt trên máy này. Bấm token là tự điền ô (gõ trên điện thoại dễ sai dấu -) */
  const mpTok = () => (mpDemo() ? String(TEAMDEMO.tok || '') : String((A.mq.net() || {}).tok || ''));
  const mpHintHTML = () => { const tok = mpTok(), t = tok ? A.mq.tx('mpTokHint', { token: '\u0000' }) : ''; if (!t) return ''; const [a, b2] = t.split('\u0000'); return `<p class="qtr-mute mp-small">${esc(a)}${b2 != null ? `<button type="button" class="mp-tokfill mono" data-a="mptokfill" title="Bấm để điền vào ô">${esc(tok)}</button>${esc(b2)}` : ''}</p>`; };
  root.addEventListener('submit', (e) => { const f = e.target.closest && e.target.closest('[data-mpform]'); if (!f) return; e.preventDefault(); mpTokGo(); });
  const mpTokGo = () => { const v = String((root.querySelector('#mp-code') || {}).value || '').trim(); if (v.length < 8) { MEERR = A.mq.tx('mpTokShort'); render(); const i = root.querySelector('#mp-code'); if (i) { i.value = v; i.focus(); } return; } localStorage.setItem(A.mq.AKEY, v); MEERR = ''; mpLoad(true); render(); };

  /* Tổng quan của Mentor: trạng thái lúc này, ca tới, số liệu, học viên gần đây, việc cần làm */
  function mpHome() {
    const st = mpStatsNow(), lv = mpMyLive(), d = A.mq.read(false), wait = d.list.filter((e) => e.status === 'wait');
    const T = mpTurns(), recent = T.filter((e) => e.status === 'done').slice(0, 5), unnoted = T.filter((e) => e.status === 'done' && !e.noteAt && Date.now() - (e.endAt || 0) < 7 * 864e5);
    const asksNew = d.asks.filter((a) => a.status === 'new').length, myIss = (ME && ME.demo ? readJSON('itts-mp-issues', []) : MEISS).filter((x) => x.st !== 'done').length;
    const hr = new Date(Date.now() + 7 * 3600e3).getUTCHours(), hi = hr < 11 ? 'Chào buổi sáng' : hr < 14 ? 'Chào buổi trưa' : hr < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
    const live = A.mq.rooms().map((r) => { const L = A.mq.liveBy(r.id); return `<li><span class="mp-dot${L ? ' on' : ''}"></span><b>${esc(A.mq.roomLabel(r))}</b> <span class="qtr-mute">${L ? esc(L.by) + (L.mine ? ' (bạn)' : '') + ' đang trực' : 'chưa có Mentor trực'}</span></li>`; }).join('');
    const free = A.mq.rooms().filter((r) => !A.mq.liveBy(r.id)).length;
    const hero = lv ? `<div class="mp-hero-tx"><span class="tag er-t-grn">Đang trực</span><h2>Bạn đang trực ${esc(A.mq.roomLabel(lv))}</h2><p class="qtr-mute">${wait.length} học viên đang chờ.</p></div><a class="qtr-btn pri" href="${secHref('mentorq')}">Mở Điều hành buổi</a>`
      : `<div class="mp-hero-tx"><h2>${free ? 'Sẵn sàng vào trực?' : A.mq.rooms().length ? 'Các phòng đều đã có Mentor trực' : 'Chưa có phòng nào nối Zoom'}</h2><p class="qtr-mute">${free ? `Còn ${free} phòng trống · ${wait.length} học viên đang chờ.` : !A.mq.rooms().length ? esc(A.mq.tx('mpNoZoom')) : 'Bạn thử lại sau khi có phòng trống nhé.'}</p></div><a class="qtr-btn ${free ? 'pri' : 'ghost'}" href="${secHref('mentorq')}"${free ? ' data-a="mpgo"' : ''}>${free ? 'Vào trực' : 'Mở Điều hành buổi'}</a>`;
    const todo = [asksNew ? `<li><a href="${secHref('mentorq', 'tin-nhan')}">${asksNew} tin nhắn hỏi chờ trả lời</a></li>` : '', unnoted.length ? `<li><a href="${secHref('mstud')}">${unnoted.length} lượt trong 7 ngày qua chưa ghi chú</a></li>` : '', myIss ? `<li><a href="${secHref('missue')}">${myIss} sự cố bạn báo đang chờ quản trị xử lý</a></li>` : ''].filter(Boolean).join('');
    return `<div class="qtr-ph"><div><h1>${hi}, ${esc(ME.name)}</h1><p class="qtr-mute">${esc(WD[new Date(Date.now() + 7 * 3600e3).getUTCDay()])}, ${new Date().toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })} · Giờ trực chung hôm nay: ${esc(A.mq.todaySlots().join(', ') || 'chưa có')}</p></div></div>
      ${mpDemoNote()}
      ${lv ? '' : mqShiftNote() + mqOffNote()}<div class="mp-grid"><section class="qtr-card mp-hero" data-tour-at="mp-now">${hero}</section>
          <section class="qtr-card" data-tour-at="mp-todo"><h3>Việc cần làm</h3>${todo ? `<ul class="mp-todo">${todo}</ul>` : '<p class="qtr-mute">Không có việc tồn. Tốt lắm!</p>'}</section>
      </div>
      <div class="mp-grid">
        <section class="qtr-card" data-tour-at="mp-recent"><div class="mp-h"><h3>Học viên gặp gần đây</h3><a href="${secHref('mstud')}">Xem tất cả</a></div>${recent.length ? `<ul class="mp-list">${recent.map((e) => `<li><span class="mp-av sm">${esc(mpInit(e.name))}</span><div><b>${esc(e.name)}</b> ${mpStars(e.rate)}<br><span class="qtr-mute">${mqTime(e.endAt || e.at)} · ${A.mq.qHTML(e.text, 70)}</span></div>${e.noteAt ? '' : '<span class="tag er-t-amb">chưa ghi chú</span>'}</li>`).join('')}</ul>` : '<p class="qtr-mute">Chưa có lượt nào. Học viên bạn gặp trong phòng Mentor sẽ hiện ở đây kèm ghi chú và đánh giá.</p>'}</section>
        <div class="mp-col">
          <section class="qtr-card"><h3>Phòng lúc này</h3><ul class="mp-live">${live || '<li class="qtr-mute">Chưa có phòng nào.</li>'}</ul></section>
        </div>
      </div>
      <div class="qtr-stats mp-stats" data-tour-at="mp-stats">
        <div class="qtr-stat"><small>Lượt hôm nay</small><b>${st.today}</b></div>
        <div class="qtr-stat"><small>7 ngày qua</small><b>${st.w}</b></div>
        <div class="qtr-stat"><small>30 ngày qua</small><b>${st.m30}</b></div>
        <div class="qtr-stat"><small>Tổng lượt · phút</small><b>${st.n} <span class="mp-unit">· ${st.mins} phút</span></b></div>
        <div class="qtr-stat"><small>Mức hiểu bài trung bình</small><b>${st.avg ? st.avg + '<span class="mp-unit">/5</span>' : '–'}</b><span class="qtr-mute mp-small">${st.rn ? 'theo ' + st.rn + ' lượt bạn đã chấm' : 'chấm nhanh sau mỗi lượt để có số này'}</span></div>
      </div>`;
  }
  /* Học viên đã gặp: gom theo học viên, các lượt kèm đánh giá, ghi chú, lời dặn; sửa ghi chú tại chỗ */
  function mpStud() {
    const T = mpTurns(), key = (x) => (x.sid ? 's' + x.sid : 'n' + String(x.name || '').trim().toLowerCase()), G = {};
    T.forEach((e) => { const k = key(e); (G[k] = G[k] || []).push(e); });
    const q = mpQ.trim().toLowerCase(), list = Object.values(G).filter((L) => !q || L.some((e) => [e.name, e.text, e.note, e.tip, (e.tags || []).join(' ')].join(' ').toLowerCase().includes(q)));
    const P = A.pager('mp-stud', list, { admin: true, out: true, key: q, prev: A.mq.tx('hPrev'), next: A.mq.tx('hNext') }); /* xếp theo lượt gần nhất: nút Mới hơn / Cũ hơn (chữ chung với lịch sử Hỏi Mentor) */
    const card = (L) => { const e0 = L[0], rated = L.filter((e) => e.rate), avg = rated.length ? Math.round(rated.reduce((t, e) => t + e.rate, 0) / rated.length) : 0, tags = [...new Set(L.flatMap((e) => e.tags || []))];
      return `<details class="qtr-card mp-st"${mpEdit && L.some((e) => e.id === mpEdit) ? ' open' : ''}><summary><span class="mp-av">${esc(mpInit(e0.name))}</span><div class="mp-st-h"><b>${esc(e0.name)}</b><span class="qtr-mute">${L.length} lượt · gần nhất ${mqTime(e0.endAt || e0.at)}</span></div><div class="mp-st-r">${mpStars(avg)}${tags.slice(0, 3).map((g) => `<span class="tag">${esc(g)}</span>`).join('')}${L.some((e) => e.status === 'done' && !e.noteAt) ? '<span class="tag er-t-amb">có lượt chưa ghi chú</span>' : ''}</div></summary>
        <ol class="mp-turns">${L.map((e) => `<li><div class="mp-h"><span><b>${mqTime(e.endAt || e.at)}</b> ${e.status === 'done' ? '' : `<span class="tag">${esc(A.mq.skipTx(e))}</span>`} ${mpStars(e.rate)} ${(e.tags || []).map((g) => `<span class="tag">${esc(g)}</span>`).join(' ')}</span>${e.status === 'done' ? `<button class="qtr-btn ghost sm" data-a="mpedit" data-id="${esc(e.id)}">${mpEdit === e.id ? 'Đóng' : e.noteAt ? 'Sửa ghi chú' : 'Ghi chú lượt này'}</button>` : ''}</div>
          <p>${e.skill ? `<span class="tag">${esc(e.skill)}</span> ` : ''}${A.mq.qHTML(e.text)}</p>${e.note ? `<p><b>Ghi chú:</b> ${esc(e.note)}</p>` : ''}${e.tip ? `<p><b>Đã dặn:</b> ${esc(e.tip)}</p>` : ''}${(e.docs || []).length ? `<p><b>Tài liệu:</b> ${e.docs.map((z) => `<a href="${esc(z.u)}" target="_blank" rel="noopener">${esc(z.t || z.u)}</a>`).join(', ')}</p>` : ''}
          ${mpEdit === e.id ? `<div class="mp-edit">${mqStudent(e, 'Ghi chú lượt')}</div>` : ''}</li>`).join('')}</ol></details>`; };
    return `<div class="qtr-ph"><div><h1>Học viên đã gặp</h1><p class="qtr-mute">Mỗi học viên có một thẻ, ghi các lượt bạn đã gặp, mức hiểu bài, ghi chú riêng và lời dặn đã gửi. Muốn bổ sung sau buổi, bạn bấm Ghi chú lượt này.</p></div></div>
      ${mpDemoNote()}
      <div class="qtr-tbar"><label class="qtr-tsearch">${IC.search}<input data-mpq placeholder="Tìm tên, câu hỏi, nhãn, ghi chú…" value="${esc(mpQ)}" aria-label="Tìm học viên"></label><span class="qtr-cnt">${list.length} học viên · ${T.length} lượt</span></div>
      <div class="mp-studs" data-tour-at="mp-stud" data-pgl="mp-stud">${P.rows.map(card).join('') || `<section class="qtr-card"><p class="qtr-mute">${q ? 'Không có học viên nào khớp.' : 'Chưa có lượt nào. Sau mỗi lượt, học viên hiện ở đây cùng ghi chú và đánh giá của bạn.'}</p></section>`}</div>
      ${P.html}`;
  }
  /* Báo sự cố cho quản trị */
  function mpIssue() {
    const K = A.mq.cfg().issueKinds || ['Khác'], L = (ME && ME.demo ? readJSON('itts-mp-issues', []) : MEISS).slice().reverse(), R = A.mq.rooms().filter((r) => canRoomP(r.id)), P = A.pager('mp-iss', L, { admin: true });
    if (!mpKind || !K.includes(mpKind)) mpKind = K[0] || 'Khác';
    return `<div class="qtr-ph"><div><h1>Báo sự cố</h1><p class="qtr-mute">Khi Zoom lỗi, mạng yếu hay học viên vào nhầm phòng, bạn báo ở đây. Quản trị thấy sau khoảng 1 phút, xử lý xong sẽ báo lại bạn.</p></div></div>
      ${mpDemoNote()}
      <section class="qtr-card mp-form" data-tour-at="mp-issue"><h3>Báo sự cố mới</h3>
        <div class="qtr-chips" role="group" aria-label="Loại sự cố">${K.map((k) => `<button class="qtr-chip" data-a="mpkind" data-k="${esc(k)}" aria-pressed="${k === mpKind}">${esc(k)}</button>`).join('')}</div>
        <label class="qtr-f"><span>Phòng</span><select id="mp-iroom" class="qtr-in"><option value="">Không gắn phòng</option>${R.map((r) => `<option value="${esc(r.id)}"${mpMyLive() && mpMyLive().id === r.id ? ' selected' : ''}>${esc(A.mq.roomLabel(r))}</option>`).join('')}</select></label>
        <label class="qtr-f"><span>Chuyện gì xảy ra?</span><textarea id="mp-itext" class="qtr-in" rows="4" maxlength="800" placeholder="Ví dụ: 15:20 Zoom báo lỗi 3113 khi mở phòng, đã thử tải lại trang 2 lần"></textarea></label>
        <div class="qtr-ra" style="justify-content:flex-start"><button class="qtr-btn pri" data-a="mpissue">Gửi cho quản trị</button></div></section>
      <h2 class="qtr-h2">Sự cố bạn đã báo</h2>
      <section class="qtr-card flush" data-pgl="mp-iss"><div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl xep"><thead><tr><th>Lúc</th><th>Loại</th><th>Phòng</th><th>Nội dung</th><th>Trạng thái</th></tr></thead><tbody>
      ${P.rows.map((x) => `<tr><td class="qtr-nowrap">${mqTime(x.at)}</td><td>${esc(x.kind)}</td><td>${x.room ? esc(mpRoomName(x.room)) : ''}</td><td>${esc(x.text)}</td><td>${x.st === 'done' ? `<span class="tag er-t-grn">Đã xử lý</span>${x.doneBy ? '<br><span class="qtr-mute">' + esc(x.doneBy) + '</span>' : ''}` : '<span class="tag er-t-amb">Chờ xử lý</span>'}</td></tr>`).join('') || '<tr><td colspan="5" class="qtr-empty">Chưa báo sự cố nào.</td></tr>'}</tbody></table></div>${P.html}</section>`;
  }
  /* Đường kết nối gọn cho Điều hành buổi trong cổng (thay ô máy chủ, mật khẩu của admin) */
  const mpConn = () => {
    if (ME && ME.demo) return mpDemoNote();
    const N = A.mq.net();
    if (N.net !== false) return ''; /* bình thường: trạng thái kết nối nằm ở thanh trên khi đang trực */
    return `<section class="qtr-card mp-conn" data-tour-at="mq-server"><p>${N.net === false ? '<span class="tag er-t-red">Mất kết nối máy chủ, đang thử lại</span>' : N.at ? '<span class="tag er-t-grn">Đã kết nối</span> <span class="qtr-mute">cập nhật ' + A.mq.hm(N.at) + '</span>' : '<span class="tag">Đang kết nối…</span>'}${N.zoom === false ? ' <span class="tag er-t-amb">Phòng Mentor chưa sẵn sàng, báo quản trị</span>' : ''} <span class="qtr-mute">· Bạn trực với tên <b>${esc(ME.name)}</b></span></p></section>`;
  };

  /* ---------------- Admin › Tài khoản Mentor ---------------- */
  /* Token dùng thử của Cổng Mentor (anh 18/12/2026): một token cố định hiện ở dòng gợi ý dưới khung đăng nhập cổng, vào cổng với tên Mentor chọn ở đây.
     Máy chủ giữ (MENTOR_DEMO, mentor.gs); bản demo giữ trên máy này. Mặc định mentor-12345 = MQ_DEMO_TOK của mentor.gs */
  const TEAMDEMO0 = { tok: 'mentor-12345', id: '' };
  let TEAMDEMO = Object.assign({}, TEAMDEMO0, readJSON('itts-mq-demo', null) || {}), demoDirty = false;
  const mtTokErr = () => (TEAMDEMO.tok && TEAMDEMO.tok.length < 8 ? 'Mã cần ít nhất 8 ký tự.' : '');
  let TEAM = null, teamSrc = '', TEAMISS = [], TEAMADM = null, teamDirty = false, teamCodes = {}, teamBusy = false, teamAt = 0;
  const teamLive = () => A.mq && A.mq.api() && A.mq.srv() === 'ok' && !!localStorage.getItem(A.mq.AKEY);
  const teamSeed = (L) => { if (!Array.isArray(L) || L.length) return L; const S = ((A.MENTOR_ROOM || {}).team) || []; if (!S.length) return L; teamDirty = true; return S.map((m, i) => ({ id: 'm' + Date.now().toString(36) + i, name: m.name, on: true, rooms: [], shifts: [], hasCode: false })); };
  const teamLoad = (force, soft) => { /* soft: tải ngầm mỗi phút, không vẽ lại trang đang gõ dở */
    if (!A.mq) return;
    if (!teamLive()) { if (!TEAM) { teamSrc = 'demo'; TEAM = teamSeed(readJSON('itts-mq-team', [])); TEAMISS = readJSON('itts-mp-issues', []); navRedraw(); } return; }
    if (teamSrc === 'demo') { TEAM = null; teamDirty = false; teamCodes = {}; teamSrc = ''; } /* máy chủ vừa sẵn sàng: bỏ danh sách demo */
    if (teamBusy || (!force && TEAM && Date.now() - teamAt < 120000)) return;
    teamBusy = true; A.mq.send('team').then((r) => { teamBusy = false; teamAt = Date.now(); if (r && r.ok && r.team) { if (!teamDirty) { teamSrc = 'srv'; TEAM = teamSeed(r.team); if (r.demo) TEAMDEMO = { tok: String(r.demo.tok || ''), id: String(r.demo.id || '') }; } TEAMISS = r.issues || []; TEAMADM = r.adminStats; } navRedraw(); if (soft && (route !== 'mtiss' && route !== 'dash' || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '') || document.querySelector('.dlg-back'))) return; if (route === 'mteam' || route === 'mentorq' || route === 'mtiss' || route === 'dash' || route === 'moban') rerender(); });
  };
  const teamSave = () => {
    if (mtTokErr()) { A.toast(mtTokErr(), 'warn'); const i = root.querySelector('.mt-tok'); if (i) i.focus(); return Promise.resolve(false); }
    if (!teamLive()) { TEAM.forEach((m) => { if (teamCodes[m.id]) m.hasCode = true; }); localStorage.setItem('itts-mq-team', JSON.stringify(TEAM)); localStorage.setItem('itts-mq-demo', JSON.stringify(TEAMDEMO)); teamDirty = false; demoDirty = false; teamCodes = {}; A.toast('Đã lưu trên máy này (bản demo)'); return Promise.resolve(true); }
    const codes = teamCodes; return A.mq.send('teamset', Object.assign({ team: JSON.stringify(TEAM.map((m) => ({ id: m.id, name: m.name, on: m.on, k: m.k || 0, xung: m.xung || 'thầy', voice: m.voice || 'nu', rooms: [], shifts: [] }))), codes: JSON.stringify(codes) }, demoDirty ? { demo: JSON.stringify(TEAMDEMO) } : {})).then((r) => {
      if (r && r.ok && r.team) { TEAM = r.team; demoDirty = false; if (r.demo) TEAMDEMO = { tok: String(r.demo.tok || ''), id: String(r.demo.id || '') }; TEAMISS = r.issues || TEAMISS; teamDirty = false; teamCodes = {}; log('Tài khoản Mentor: lưu danh sách Mentor'); A.toast('Đã lưu danh sách Mentor'); rerender(); return true; }
      A.toast((r && r.error) || 'Chưa lưu được, thử lại'); return false; });
  };
  const newCode = () => { const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', b = new Uint8Array(12); crypto.getRandomValues(b); const s = [...b].map((x) => a[x % a.length]).join(''); return 'MT-' + s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8); };
  const portalUrl = () => A.mq.cfg().portalUrl || (A.loc.clean ? A.loc.root + 'mentor/' : location.href.replace(/[^/]*([?#].*)?$/, '') + 'mentor.html');
  /* Thẻ Token dùng thử: ô token + chọn tên Mentor; token trống = tắt (cổng ẩn dòng gợi ý) */
  const teamDemoCard = (L) => { const act = L.filter((m) => m.on !== false && String(m.name || '').trim()), D = TEAMDEMO, sel = D.id ? act.find((m) => m.id === D.id) : act[0], lost = D.id && !sel && TEAM;
    return `<section class="qtr-card mt-demo" data-tour-at="mt-demo"><div class="mt-top"><b class="mt-dh">Mã dùng thử</b><label class="qtr-sw"><input type="checkbox" data-mtd="on" ${D.tok ? 'checked' : ''}><i></i><span>${D.tok ? 'Đang bật' : 'Đang tắt'}</span></label></div>
      ${D.tok ? `<div class="mt-voice"><input class="qtr-in mono mt-tok" data-mtd="tok" value="${esc(D.tok)}" aria-label="Mã dùng thử" spellcheck="false" autocomplete="off"><select class="qtr-in mt-sel" data-mtd="id" aria-label="Vào cổng với tên"><option value="">Vào với tên Mentor đầu tiên đang dùng</option>${act.map((m) => `<option value="${esc(m.id)}"${D.id === m.id ? ' selected' : ''}>Vào với tên ${esc(m.name)}</option>`).join('')}</select></div><p class="mq-err mt-tokerr" role="alert">${esc(mtTokErr())}</p>
      <div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${A.icon && A.icon.info ? A.icon.info(18) : ''}</span><p>${lost ? 'Mentor được chọn đã bị xóa hoặc tạm khóa nên mã này đang không vào được. Chọn lại tên rồi Lưu.' : `Mã hiện ở dòng gợi ý dưới khung đăng nhập Cổng Mentor: ai mở link cổng cũng vào được với tên <b>${esc(sel ? sel.name : 'Mentor đầu tiên đang dùng')}</b>, thấy học viên trong hàng chờ. Tắt khi chạy thật.`}</p></div>`
      : '<p class="qtr-mute">Cổng không hiện dòng gợi ý, Mentor chỉ vào bằng mã riêng. Bật để có mã cố định cho người xem thử.</p>'}</section>`; };
  function mentorTeam() {
    teamLoad();
    const R = A.mq.rooms().length ? A.mq.rooms() : (A.mq.roomsAll ? A.mq.roomsAll() : []), L = TEAM || [], open = TEAMISS.filter((x) => x.st !== 'done');
    const stat = (s) => { if (!s) return ''; let w = 0; for (let i = 0; i < 30; i++) w += (s.d || {})[vnDay(Date.now() - i * 864e5)] || 0; return `<span class="qtr-mute">30 ngày: <b>${w}</b> lượt · tổng ${s.n || 0} lượt${s.rn ? ' · hiểu bài TB ' + Math.round((s.rs / s.rn) * 10) / 10 + '/5' : ''}</span>`; };
    const card = (m, i) => `<section class="qtr-card mt-card${m.on === false ? ' off' : ''}"><div class="mt-top"><span class="mp-av">${esc(mpInit(m.name))}</span><input class="qtr-in mt-name" data-mt="name" data-i="${i}" value="${esc(m.name)}" placeholder="Tên hiển thị, vd. Thầy Danh" aria-label="Tên Mentor"><label class="qtr-sw"><input type="checkbox" data-mt="on" data-i="${i}" ${m.on !== false ? 'checked' : ''}><i></i><span>${m.on !== false ? 'Đang dùng' : 'Tạm khóa'}</span></label><button class="qtr-ib danger" data-a="mtdel" data-i="${i}" aria-label="Xóa Mentor ${esc(m.name)}">${IC.trash}</button></div>
      <div class="mt-row"><span class="mt-lb">Mã đăng nhập</span><span>${teamCodes[m.id] ? '<span class="tag er-t-amb">mã mới, bấm Lưu để dùng</span>' : m.hasCode ? '<span class="tag er-t-grn">Đã có mã</span>' : '<span class="tag">Chưa có mã</span>'} <button class="qtr-btn ghost sm" data-a="mtcode" data-i="${i}" data-tour-at="${i ? '' : 'mt-code'}">${m.hasCode ? 'Tạo mã mới (mã cũ hết dùng)' : 'Tạo mã đăng nhập'}</button></span></div>
      <div class="mt-row"><span class="mt-lb">Câu gọi</span><div class="mt-voice"><select class="qtr-in mt-sel" data-mt="xung" data-i="${i}" aria-label="Cách gọi Mentor"><option value="thầy"${m.xung !== 'cô' ? ' selected' : ''}>Thầy</option><option value="cô"${m.xung === 'cô' ? ' selected' : ''}>Cô</option></select><select class="qtr-in mt-sel" data-mt="voice" data-i="${i}" aria-label="Giọng đọc câu gọi"><option value="nu"${m.voice !== 'nam' ? ' selected' : ''}>Giọng nữ</option><option value="nam"${m.voice === 'nam' ? ' selected' : ''}>Giọng nam</option></select><button type="button" class="qtr-btn ghost sm" data-a="mtvoice" data-i="${i}">${A.icon.play ? A.icon.play(14) : ''}Nghe thử</button><span class="qtr-mute">Chuông báo có học viên chờ đọc "Mời ${esc(m.xung === 'cô' ? 'cô' : 'thầy')} chuẩn bị"</span></div></div>
      <div class="mt-row"><span class="mt-lb">Thống kê</span>${stat(m.stats) || '<span class="qtr-mute">Chưa có lượt nào.</span>'}</div></section>`;
    return `<div class="qtr-ph"><div><h1>Tài khoản Mentor</h1><p class="qtr-mute">Mỗi Mentor đăng nhập Cổng Mentor bằng một mã riêng. Bạn gửi mã kèm link cổng qua Zalo hoặc email, nếu Mentor quên thì tạo mã mới. Kết thúc ca mà không còn tin nhắn chờ thì cổng tự đăng xuất. Mentor đang bị tạm khóa sẽ không vào trực được.</p></div><div class="qtr-ra"><button class="qtr-btn ghost" data-a="mtadd">${IC.plus} Thêm Mentor</button><button class="qtr-btn pri" data-a="mtsave" ${teamDirty || Object.keys(teamCodes).length ? '' : 'disabled'}>Lưu thay đổi</button></div></div>
      ${teamLive() ? '' : `<section class="qtr-card"><p class="qtr-mute"><b>${A.mq.api() && A.mq.srv() === 'ok' ? 'Chưa nhập mật khẩu máy chủ:' : 'Bản demo:'}</b> ${A.mq.api() && A.mq.srv() === 'ok' ? 'nhập mật khẩu máy chủ ở ô máy chủ thẻ <a href="' + secHref('mentorq') + '">Đang trực</a> để lưu danh sách Mentor lên máy chủ.' : 'chưa nối máy chủ nên danh sách chỉ lưu trên máy này để thử. Mã tạo ở bản demo không đăng nhập được Cổng Mentor thật.'}</p></section>`}
      ${open.length ? `<a class="qtr-card qtr-link" href="${secHref('mtiss')}"><div><h3>${open.length} sự cố Mentor báo chưa xử lý</h3><p class="qtr-mute">Xem và xử lý ở Việc cần xử lý › Sự cố Mentor báo.</p></div>${IC.chev}</a>` : ''}
      <div class="mt-list" data-tour-at="mt-list">${L.map(card).join('') || `<section class="qtr-card"><p class="qtr-mute">${TEAM ? 'Chưa có Mentor nào. Bấm Thêm Mentor, nhập tên, tạo mã đăng nhập rồi Lưu.' : 'Đang tải danh sách Mentor…'}</p></section>`}</div>
      <section class="qtr-card mt-link" data-tour-at="mt-link"><div><b>Link Cổng Mentor</b><br><span class="qtr-mute mono">${esc(portalUrl())}</span></div><div class="qtr-ra"><button class="qtr-btn ghost sm" data-a="mtcopy" data-v="${esc(portalUrl())}">${IC.copy} Chép link</button><a class="qtr-btn ghost sm" href="${esc(APP_URL ? portalUrl() : 'mentor.html')}" target="_blank" rel="noopener">${IC.ext} Mở thử cổng</a></div></section>
      ${teamDemoCard(L)}
      `;
  }

  /* Khung trang của Cổng Mentor: menu 5 trang, thẻ người dùng (tên, trạng thái, đăng xuất), thanh trên gọn */
  function portalShell(main, boot) {
    const lv = !boot && A.mq && mpMyLive(), st = lv ? 'Đang trực ' + A.mq.roomLabel(lv) : boot ? '' : 'Chưa vào trực';
    return `<aside class="qtr-side mp-side" id="qtr-side" data-tour-at="nav"><a class="qtr-brand" href="${secHref('mhome')}"><img src="assets/logo.png" alt="The Tutors" width="320" height="164"><span>Cổng Mentor</span></a><nav aria-label="Cổng Mentor">${nav()}</nav>
      ${ME ? `<div class="mp-user" data-tour-at="mp-user"><span class="mp-av${lv ? ' live' : ''}">${esc(mpInit(ME.name))}</span><div><b title="${esc(ME.name)}">${esc(ME.name)}</b><small title="${esc(st)}">${esc(st)}</small></div>${`<button class="qtr-ib" data-a="mplogout" aria-label="Đăng xuất" title="Đăng xuất">${IC.logout}</button>`}</div>` : ''}</aside>
      <div class="qtr-scrim" data-a="menu"></div>
      <div class="qtr-main"><header class="qtr-top mp-top"><button class="qtr-ib qtr-menu" data-a="menu" aria-label="Mở menu">${IC.menu}</button><span class="mp-crumb">${esc(mqMsg() ? 'Tin nhắn hỏi' : (SEC[route] || {}).name || '')}</span>${st ? `<span class="mp-state ${lv ? 'on' : ''}">${lv ? '<i></i>' : ''}${esc(st)}</span>` : ''}${A.admTourBtn ? A.admTourBtn() : ''}</header>
        <main class="qtr-content" id="qtr-content">${main}</main></div>`;
  }
  let mpSrvSeen = '', mpSrvOkAt = 0;
  /* Hỏi máy chủ token dùng thử (dòng gợi ý dưới khung đăng nhập); lần đầu xong thì vẽ lại màn đăng nhập (không xóa token đang gõ) */
  const mpPing = () => { const NN = A.mq.net(), first = typeof NN.tok !== 'string'; NN.pinging = true; NN.pingAt = Date.now();
    A.mq.send('ping').then(() => { const N2 = A.mq.net(); N2.pinging = false; if (typeof N2.tok !== 'string') N2.tok = ''; if (first && !ME) { const h = root.querySelector('.mp-hint'); if (h) h.innerHTML = mpHintHTML(); else if (document.querySelector('.mp-login, .mp-boot') && !(document.activeElement && document.activeElement.id === 'mp-code')) render(); } }); };
  setInterval(() => { if (!PORTAL && A.mq && route === 'mteam' && teamSrc === 'demo' && teamLive()) rerender(); }, 1500); /* admin › Tài khoản Mentor: máy chủ trả lời sau lần vẽ đầu */
  setInterval(() => { if (!PORTAL || !A.mq) return; const s = A.mq.srv() + (ME ? 1 : 0); if (s !== mpSrvSeen) { mpSrvSeen = s; if (!(document.activeElement && document.activeElement.id === 'mp-code')) { mpLoad(); render(); } } if (ME && route === 'mhome' && !document.querySelector('.dlg-back')) { A.mq.poll(); }
    /* Màn đăng nhập: hỏi máy chủ token dùng thử một lần (30 giây/lần nếu chưa được) */
    const lg = !ME && document.querySelector('.mp-login, .mp-boot'), NN = A.mq.net();
    if (NN.pinging && Date.now() - (NN.pingAt || 0) > 15000) NN.pinging = false; /* lần hỏi treo (mạng) thì cho hỏi lại */
    if (lg && A.mq.api() && typeof NN.tok !== 'string' && Date.now() - (NN.pingAt || 0) > 30000 && !NN.pinging) mpPing(); }, 1500);
  /* Admin › Mentor › Đang trực (16/12/2026, anh: "đã có trang mentor rồi, trang này chỉ cần 1 quyền là kick giảng viên ra không cho vào lại"):
     chỉ theo dõi các phòng; Mentor điều hành lượt, ghi chú, trả lời tin nhắn hỏi ở Cổng Mentor. Một thao tác: Mời ra và khóa
     (máy chủ act kick: đóng phòng, học viên đang gặp về đầu hàng chờ, tài khoản Mentor chuyển Tạm khóa). Giữ bảng Cộng bù vì chỉ quản trị làm */
  let mqKicked = null;
  function mqWatch() {
    if (A.mq.api()) { A.mq.poll(); mqCfgSync(); }
    teamLoad();
    const d = A.mq.read(false), now = Date.now(), R = A.mq.rooms();
    mqSig = mqSigNow();
    const nW = d.list.filter((e) => e.status === 'wait').length, nA = d.asks.filter((a) => a.status === 'new').length, iss = TEAMISS.filter((x) => x.st !== 'done').length;
    const row = (r) => {
      const L = A.mq.liveBy(r.id), e = d.list.find((x) => x.room === r.id && ['in', 'call'].includes(x.status)), brk = L && L.pause && now - L.pause < A.mq.breakMs();
      const st = !L ? '<span class="tag">Chưa có Mentor trực</span>'
        : e && e.status === 'in' ? `<span class="tag er-t-grn">Đang gặp học viên</span> <span class="qtr-mute">${esc(e.name)}</span>`
          : e ? `<span class="tag er-t-amb">Đang mời học viên</span> <span class="qtr-mute">${esc(e.name)}</span>`
            : brk ? `<span class="tag">Tạm nghỉ</span> <span class="qtr-mute">còn <span data-mqbrk="${L.pause}">${Math.ceil((A.mq.breakMs() - (now - L.pause)) / 1000)}</span> giây</span>` : '<span class="tag">Đang trực, chưa có học viên</span>';
      return `<tr><td><b>${esc(A.mq.roomLabel(r))}</b></td><td>${L ? esc(L.by) : '<span class="qtr-mute">Không có</span>'}</td><td>${st}</td>
        <td class="act">${L ? `<button class="qtr-btn ghost sm danger" data-a="mqkick" data-room="${esc(r.id)}" data-by="${esc(L.by)}">Mời ra và khóa</button>` : ''}</td></tr>`;
    };
    return `<div class="qtr-ph"><div><h1>Mentor đang trực</h1><p class="qtr-mute">Mentor gặp học viên ở Cổng Mentor, còn trang này để bạn theo dõi. Nếu Mentor làm sai quy định, bạn bấm Mời ra và khóa.</p></div></div>
      ${mqServer()}${iss ? `<section class="qtr-card mqh-held" role="status"><p><b>${iss} sự cố Mentor báo chưa xử lý.</b> <a href="${secHref('mtiss')}">Xem ở Sự cố Mentor báo</a></p></section>` : ''}
      <p class="qtr-mute" data-tour-at="mq-sum">Hàng chờ (mọi phòng): <b>${nW}</b> học viên · Tin nhắn hỏi chờ Mentor trả lời: <b>${nA}</b>${mqKicked && now - mqKicked.at < 6e5 ? `<br>Vừa khóa ${esc(mqKicked.by)} lúc ${A.mq.hm(mqKicked.at)}. Mở lại ở thẻ <a href="${secHref('mteam')}">Tài khoản</a>.` : ''}</p>
      <section class="qtr-card flush"><div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl" data-tour-at="mq-rooms"><colgroup><col style="width:16%"><col style="width:22%"><col><col style="width:170px"></colgroup><thead><tr><th>Phòng</th><th>Mentor trực</th><th>Tình trạng</th><th class="act"><span class="vh">Thao tác</span></th></tr></thead><tbody>
      ${R.map(row).join('') || `<tr><td colspan="4" class="qtr-empty">Chưa có phòng nào. Thêm phòng ở thẻ <a href="${secHref('MENTOR_ROOM')}">Khung giờ & phòng</a>.</td></tr>`}</tbody></table></div></section>
      ${mqTurns(d)}`;
  }
  function mentorQ() {
    if (!A.mq) return '<p>Thiếu src/js/mentorq.js</p>';
    if (!PORTAL) return mqWatch();
    if (A.mq.api()) { A.mq.poll(); mqCfgSync(); }
    const d = A.mq.read(false), C = A.mq.cfg(), S = A.mq.nowSlot(), N = A.mq.nextSlot(), T = A.mq.turnMs(), now = Date.now();
    const wait = d.list.filter((e) => e.status === 'wait').sort((a, b) => a.at - b.at), asks = d.asks.slice().reverse(), nNew = asks.filter((a) => a.status === 'new').length;
    const PW = A.pager('mq-wait', wait, { admin: true }); /* anh chốt 17/12: hàng chờ cũng chia trang (học viên vào tuần tự); tự làm mới vẫn giữ trang đang xem */
    const PA = A.pager('mq-asks', asks.filter((a) => mqAsk === 'all' || a.status === mqAsk), { admin: true, key: mqAsk });
    mqSig = mqSigNow();
    /* Báo Mentor đang trực khi có học viên mới vào hàng chờ (chữ + tiếng bíp) */
    if (A.mq.hb() && mqSeenW) { const nw = wait.filter((e) => !mqSeenW.includes(e.id)); if (nw.length) { const t = A.mq.tx('sayNew', { name: nw.map((e) => e.name).join(', ') }); mqNewT = t; mqNewIds = nw.map((e) => e.id); setTimeout(() => mqAlert(t, { tag: 'new' }), 0); } }
    /* Học viên tự rời hàng chờ (anh 17/12/2026: "học viên bấm vào hàng chờ, xong rời, cũng vô tình kích hoạt bên Mentor"): báo nhẹ, thay chỗ thông báo "có học viên mới", không bíp */
    if (A.mq.hb() && mqSeenW) { const gone = d.list.filter((e) => mqSeenW.includes(e.id) && e.status === 'left' && e.endWhy === 'self'); if (gone.length) { const t = A.mq.tx('sayLeftQ', { name: gone.map((e) => e.name).join(', ') }); setTimeout(() => { if (mqNewT && mqNewIds.every((id) => gone.some((g) => g.id === id)) && A.toastClose) { A.toastClose('mq-new-' + mqNewT); mqNewT = ''; } A.toast(t, { type: 'info', key: 'mq-leftq' }); }, 0); } }
    mqSeenW = wait.map((e) => e.id);
    if (!PORTAL && A.mq.api() && A.mq.srv() === 'ok') teamLoad(); /* số sự cố Mentor báo */
    const host = mqHostBlock(d);
    if (PORTAL) mpLoad();
    const iss = !PORTAL ? TEAMISS.filter((x) => x.st !== 'done').length : 0;
    return `<div class="mq-all${mqMsg() ? ' msg' + (A.mq.hb() ? ' duty' : '') : ''}"><div class="qtr-ph mqc-ph"><div><h1>${mqMsg() ? 'Tin nhắn hỏi' : 'Điều hành buổi'}</h1>${mqMsg() ? '<p class="qtr-mute">Câu hỏi học viên nhắn. Bạn trả lời xong, học viên thấy ngay trong app.</p>' : ''}</div></div>
      ${PORTAL ? mpConn() : mqServer()}${iss ? `<section class="qtr-card mqh-held" role="status"><p><b>${iss} sự cố Mentor báo chưa xử lý.</b> <a href="${secHref('mtiss')}">Xem ở Sự cố Mentor báo</a></p></section>` : ''}
      <div class="mqh-wrap">${host}</div>
      <div class="mq-askg"><h2 class="qtr-h2 mq-asks-h">Tin nhắn hỏi Mentor</h2>
      <div class="qtr-chips" role="group" aria-label="Lọc câu hỏi">${[['new', 'Chờ trả lời', nNew], ['ans', 'Đã trả lời', asks.filter((a) => a.status === 'ans').length], ['all', 'Tất cả', asks.length]].map((x) => `<button class="qtr-chip" data-a="mqaf" data-f="${x[0]}" aria-pressed="${mqAsk === x[0]}">${x[1]} <small>${x[2]}</small></button>`).join('')}</div>
      <section class="qtr-card flush" data-pgl="mq-asks"><div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl" data-tour-at="mq-asks"><thead><tr><th>Gửi lúc</th><th>Học viên</th><th>Câu hỏi</th><th>Trả lời</th></tr></thead><tbody>
      ${PA.rows.map((a) => `<tr><td class="qtr-nowrap">${mqTime(a.at)}${a.from === 'queue' ? '<br><span class="qtr-mute">từ hàng chờ khi hết ca</span>' : a.from === 'lesson' ? '<br><span class="qtr-mute">từ nút Hỏi Mentor trong bài</span>' : a.from === 'note' ? '<br><span class="qtr-mute">từ sổ hỏi giáo viên cũ</span>' : ''}${a.trial ? '<br><span class="tag">hỏi thử miễn phí</span>' : ''}</td><td><b>${esc(a.name)}</b></td><td><span class="tag">${esc(a.skill || '')}</span> ${A.mq.qHTML(a.text)}${mqFiles(a.files)}${A.mq.ctxHTML(a.ctx, 'qtr')}${A.mq.threadHTML(a, true)}${a.status === 'off' ? '<br><span class="tag">Học viên đã rút lại</span>' : ''}</td>
        <td class="mq-ansc"><textarea class="qtr-in" rows="5" data-mqans="${esc(a.id)}" aria-label="Câu trả lời cho ${esc(a.name)}" placeholder="Gõ câu trả lời, học viên thấy ngay trong app"${a.status === 'off' ? ' disabled' : ''}>${esc(mqAnsGet(a))}</textarea>${mqDkOk['a:' + a.id] ? `<small class="qtr-hint">${esc(A.mq.tx('mpDraft'))}</small>` : ''}<div class="qtr-ra" style="justify-content:space-between;margin-top:6px"><span class="qtr-mute">${A.mq.cur(a).ansAt ? 'Đã trả lời ' + mqTime(A.mq.cur(a).ansAt) + (A.mq.cur(a).ansBy ? ' · ' + esc(A.mq.cur(a).ansBy) : '') : a.more && a.more.length ? 'Trả lời câu hỏi thêm' : ''}</span>${a.status === 'off' ? '' : `<button class="qtr-btn pri sm" data-a="mqans" data-id="${esc(a.id)}">${A.mq.cur(a).answer ? 'Sửa trả lời' : 'Gửi trả lời'}</button>`}</div></td></tr>`).join('') || `<tr><td colspan="4" class="qtr-empty">${mqAsk === 'new' ? 'Không có câu hỏi nào chờ trả lời.' : 'Chưa có câu hỏi nào.'}</td></tr>`}</tbody></table></div>${PA.html}</section>
      </div><h2 class="qtr-h2">${A.mq.hb() ? 'Mời hoặc bỏ từng người đang chờ' : 'Hàng chờ (' + wait.length + ')'}</h2>
      <section class="qtr-card flush" data-pgl="mq-wait"><div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl" data-tour-at="mq-wait"><thead><tr><th>Thứ tự</th><th>Học viên</th><th>Câu hỏi</th><th>Phòng chọn</th><th>Đã chờ</th><th class="act"><span class="vh">Thao tác</span></th></tr></thead><tbody>
      ${PW.rows.map((e, i) => `<tr><td><b>${PW.page * A.pagerPer(true) + i + 1}</b></td><td><b>${esc(e.name)}</b>${e.me ? ' <span class="tag">trên máy này</span>' : ''}<br><span class="qtr-mute">xếp lúc ${A.mq.hm(e.at)}</span></td><td><span class="tag">${esc(e.skill)}</span> ${A.mq.qHTML(e.text)}${mqFiles(e.files)}${A.mq.ctxHTML(e.ctx, 'qtr')}</td><td>${e.want ? esc(A.mq.roomName(A.mq.rooms().find((r) => r.id === e.want))) : '<span class="qtr-mute">Mentor nào rảnh trước</span>'}${e.moved ? '<br><span class="qtr-mute">đã đổi phòng</span>' : ''}</td><td class="qtr-nowrap">${Math.floor((now - e.at) / 6e4)} phút</td>
        <td class="act"><div class="qtr-ra">${A.mq.rooms().filter((r) => A.mq.roomOpen(r) && A.mq.fits(e, r) && !d.list.some((x) => x.room === r.id && ['in', 'call'].includes(x.status))).filter((r) => canRoomP(r.id)).map((r) => `<button class="qtr-btn ghost sm" data-a="mqto" data-id="${esc(e.id)}" data-room="${esc(r.id)}"${A.mq.api() && r.id === mqHostRoom && !(mqZ.st === 'on' && mqZ.ok) ? ' disabled title="Phòng Mentor mở xong rồi mới mời được"' : ''}>Mời vào ${esc(A.mq.roomName(r))}</button>`).join('')}<button class="qtr-ib danger" data-a="mqrm" data-id="${esc(e.id)}" aria-label="Bỏ khỏi hàng chờ">${IC.trash}</button></div></td></tr>`).join('') || `<tr><td colspan="6" class="qtr-empty">${S ? 'Chưa có ai chờ.' : 'Chưa có Mentor trực nên hàng chờ đang đóng. Bấm Vào trực để mở hàng chờ.'}</td></tr>`}</tbody></table></div>${PW.html}</section>
      ${mqTurns(d)}</div>`;
  }
  function examRegs(id) {
    const all = A.examRegs.all().slice().reverse();
    const note = `<p class="qtr-mute">Học viên lưu hồ sơ trong app rồi nhắn Zalo để trung tâm đăng ký thi giúp. Khi bạn cập nhật trạng thái, lời nhắn, số báo danh hay điểm, học viên thấy ngay. Ở bản demo, bạn chỉ thấy hồ sơ lưu từ trình duyệt này${APP_URL ? ' (trang quản trị chạy riêng không thấy hồ sơ của app; mở admin.html trong app để thử)' : ''}.</p>`;
    if (id) return examRegOne(A.examRegs.find(id));
    const open = (r) => !['cert', 'cancelled'].includes(r.status);
    const list = erFilter === 'all' ? all : erFilter === 'open' ? all.filter(open) : all.filter((r) => r.status === erFilter), P = A.pager('examregs', list, { admin: true, key: erFilter });
    const chips = [['open', 'Đang xử lý', all.filter(open).length], ['all', 'Tất cả', all.length]].concat(ERS().map((s) => [s.id, s.name, all.filter((r) => r.status === s.id).length]));
    const near = all.filter((r) => ['registered'].includes(r.status) && erDays(r.date) != null && erDays(r.date) >= 0 && erDays(r.date) <= 7);
    return `<div class="qtr-ph"><div><h1>Hồ sơ đăng ký thi</h1>${note}</div><div class="qtr-ra" data-tour-at="er-links"><a class="qtr-btn ghost" href="${secHref('EXAM_SESSIONS')}">Sửa lịch thi</a><a class="qtr-btn ghost" href="${secHref('EXAM_CENTERS')}">Đơn vị tổ chức</a></div></div>
      ${near.length ? `<section class="qtr-card er-alert"><b>${near.length} hồ sơ thi trong 7 ngày tới chưa được nhắc:</b> ${near.map((r) => `<a href="${esc(secHref('examregs', r.id))}">${esc((r.info || {}).fullName || r.id)} (${esc(A.regDmy(r.date))})</a>`).join(', ')}. Mở hồ sơ, chọn “Nhắc ngày thi” để học viên thấy lời nhắc.</section>` : ''}
      <div class="qtr-chips" data-tour-at="er-filter" role="group" aria-label="Lọc theo trạng thái">${chips.map((x) => `<button class="qtr-chip" data-a="erf" data-f="${x[0]}" aria-pressed="${erFilter === x[0]}">${esc(x[1])} <small>${x[2]}</small></button>`).join('')}</div>
      <section class="qtr-card flush" data-pgl="examregs"><div class="qtr-scroll" tabindex="0" role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table class="qtr-tbl"><thead><tr><th>Gửi lúc</th><th>Thí sinh</th><th>Kỳ thi, đơn vị</th><th>Ngày thi</th><th>Lệ phí</th><th>Trạng thái</th><th class="act"><span class="vh">Thao tác</span></th></tr></thead><tbody>
      ${P.rows.map((r) => { const i = r.info || {}, c = (A.EXAM_CENTERS || []).find((x) => x.id === r.center) || {}, d = erDays(r.date); return `<tr><td class="qtr-nowrap">${esc(dtx(r.at))}</td>
        <td><b>${esc(i.fullName || '')}</b><br><small class="qtr-mute">${esc(i.phone || '')} · ${esc(i.email || '')}</small></td><td>${esc(r.exam)} · ${esc(r.test || '')}<br><small class="qtr-mute">${esc(c.name || r.centerName || '')}</small></td>
        <td class="qtr-nowrap">${r.date ? esc(A.regDmy(r.date)) + (d != null && d >= 0 ? `<br><small class="qtr-mute">còn ${d} ngày</small>` : '') : '<span class="qtr-mute">Đợt tiếp theo</span>'}</td><td>${r.paid ? '<span class="tag t-grn">Đã thu</span>' : '<span class="tag t-gray">Chưa</span>'}</td>
        <td><select class="qtr-in qtr-st" data-ers="${esc(r.id)}" aria-label="Trạng thái">${ERS().map((s) => `<option value="${s.id}" ${r.status === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></td>
        <td class="act"><a class="qtr-btn ghost sm" href="${esc(secHref('examregs', r.id))}">${IC.edit} Mở hồ sơ</a></td></tr>`; }).join('') || `<tr><td colspan="7" class="qtr-empty">${all.length ? 'Không có hồ sơ nào ở trạng thái này.' : 'Chưa có hồ sơ nào. Hồ sơ xuất hiện khi học viên gửi ở mục Đăng ký thi trong app.'}</td></tr>`}</tbody></table></div>${P.html}</section>`;
  }
  function examRegOne(r) {
    if (!r) return '<div class="qtr-ph"><div><h1>Không tìm thấy hồ sơ</h1><p><a href="' + secHref('examregs') + '">Về danh sách</a></p></div></div>';
    const i = r.info || {}, c = (A.EXAM_CENTERS || []).find((x) => x.id === r.center) || {}, s = (A.EXAM_SESSIONS || []).find((x) => x.id === r.session);
    const kv = (k, v) => v ? `<div><span>${k}</span><b>${v}</b></div>` : '';
    const cur = ERS().findIndex((x) => x.id === r.status), next = ERS()[cur + 1] && !ERS()[cur + 1].side ? ERS()[cur + 1] : null;
    const inp = (k, label, ph) => `<label class="qtr-f"><span>${label}</span><input class="qtr-in" data-erf="${k}" value="${esc(r[k] || '')}" placeholder="${esc(ph || '')}"></label>`;
    return `<div class="qtr-ph"><div><p><a href="${secHref('examregs')}">‹ Hồ sơ đăng ký thi</a></p><h1>${esc(i.fullName || r.id)} ${erTag(r.status)}</h1><p class="qtr-mute">${esc(r.exam)} · ${esc(r.test || '')} · ${esc(c.name || '')} · ${s ? esc(A.regSessDate(s)) : 'Đợt tiếp theo'}${r.shift ? ' · ca ' + esc(r.shift.toLowerCase()) : ''}</p></div><div class="qtr-ra"><button class="qtr-ib danger" data-a="erdel" data-id="${esc(r.id)}" aria-label="Xóa hồ sơ">${IC.trash}</button></div></div>
      <div class="er-qtr-grid"><section class="qtr-card" data-tour-at="er-update"><h2>Cập nhật cho học viên</h2>
        <label class="qtr-f"><span>Trạng thái</span><select class="qtr-in" data-erf="status">${ERS().map((x) => `<option value="${x.id}" ${r.status === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>
        <label class="qtr-f"><span>Lời nhắn cho học viên</span><textarea class="qtr-in" data-erf="msg" rows="3" placeholder="Ví dụ: Ảnh CCCD bị lóa, bạn chụp lại giúp trung tâm.">${esc(r.msg || '')}</textarea></label>
        <div class="er-qtr-2">${inp('sbd', 'Số báo danh')}${inp('room', 'Phòng thi, giờ thi', 'P.302, 7h30')}</div>${inp('venue', 'Địa điểm thi cụ thể', c.addr)}
        <div class="er-qtr-2">${inp('score', 'Điểm thi', r.exam === 'APTIS' ? 'Ví dụ: 152/200' : 'Ví dụ: L 6.5 R 7 W 6 S 6.5, TB 6.5')}${inp('level', 'Kết quả', r.exam === 'APTIS' ? 'Ví dụ: B2' : 'Ví dụ: Bậc 4 (B2)')}</div>
        <label class="qtr-f qtr-chk"><input type="checkbox" data-erf="paid" ${r.paid ? 'checked' : ''}><span>Đã thu lệ phí (${esc(c.fee ? A.money(c.fee) : 'theo thông báo')})</span></label>
        <label class="qtr-f"><span>Ghi chú lần cập nhật (hiện trong lịch sử)</span><input class="qtr-in" data-erf="hnote" placeholder="Ví dụ: Đã nộp hồ sơ lên cổng của trường"></label>
        <div class="qtr-ra">${next ? `<button class="qtr-btn ghost" data-a="erstep" data-s="${next.id}">Chuyển sang “${esc(next.name)}”</button>` : ''}<button class="qtr-btn pri" data-a="ersave">Lưu cập nhật</button></div></section>
      <section class="qtr-card"><h2>Thông tin thí sinh</h2><div class="er-kv">
        ${kv('Họ và tên', esc(i.fullName))}${r.exam === 'APTIS' ? kv('Tên không dấu', esc(A.regLatin(i.fullName))) : ''}${kv('Ngày sinh', esc(A.regDmy(i.dob)))}${kv('Giới tính', esc(i.gender))}${kv('Nơi sinh', esc(i.birthPlace))}${kv('Quốc tịch', esc(i.nationality))}
        ${kv(esc(i.idType || 'CCCD'), `${esc(erShowId ? i.idNo : A.regMask(i.idNo))} <button class="qtr-btn ghost sm" data-a="erid">${erShowId ? 'Ẩn' : 'Hiện'}</button>`)}${kv('Ngày cấp', esc(A.regDmy(i.idIssue)))}${kv('Nơi cấp', esc(i.idPlace))}${kv('Hết hạn', esc(A.regDmy(i.idExpiry)))}
        ${kv('Điện thoại', esc(i.phone))}${kv('Email', esc(i.email))}${kv('Trường, cơ quan', esc(i.org))}${kv('Mục đích', esc(i.purpose))}${kv('Nhận chứng chỉ', i.pickup === 'center' ? 'Trung tâm nhận hộ' : 'Tự nhận')}${i.special ? kv('Hỗ trợ đặc biệt', esc(i.specialNote || 'Có')) : ''}</div>
        <div class="er-docs">${[['photo', 'Ảnh chân dung'], ['idFront', 'Mặt trước'], ['idBack', 'Mặt sau']].map(([k, t]) => r[k] ? `<button class="er-img" data-a="erimg" data-t="${t}"><img src="${r[k]}" alt="${t}"><small>${t}</small></button>` : `<span class="er-noimg">${t}: chưa có</span>`).join('')}</div></section></div>
      <section class="qtr-card flush"><table class="qtr-tbl"><thead><tr><th>Thời gian</th><th>Trạng thái</th><th>Ghi chú</th></tr></thead><tbody>${(r.hist || []).slice().reverse().map((h) => `<tr><td class="qtr-nowrap">${esc(dtx(h.at))}</td><td>${erTag(h.s)}</td><td>${esc(h.note || '')}</td></tr>`).join('')}</tbody></table></section>`;
  }
  function erSave(b) {
    const id = (toInternal(A.loc.hash).split('/')[2] || ''), L = A.examRegs.all(), r = L.find((x) => x.id === id); if (!r) return;
    const v = {}; document.querySelectorAll('[data-erf]').forEach((el) => { v[el.dataset.erf] = el.type === 'checkbox' ? el.checked : el.value.trim(); });
    if (b.dataset.s) v.status = b.dataset.s;
    if (v.status === 'remind' && !v.msg) v.msg = 'Sắp đến ngày thi rồi. Bạn nhớ mang CCCD bản gốc và đến sớm 30 phút nhé.';
    const changed = v.status !== r.status;
    ['status', 'msg', 'sbd', 'room', 'venue', 'score', 'level', 'paid'].forEach((k) => { r[k] = v[k]; });
    r.hist = r.hist || []; if (changed || v.hnote) r.hist.push({ s: r.status, at: Date.now(), note: v.hnote || 'Trung tâm cập nhật' });
    if (!A.examRegs.saveAll(L)) return;
    log('Hồ sơ thi “' + ((r.info || {}).fullName || r.id) + '”: ' + A.REG_STATUS.find((x) => x.id === r.status).name);
    A.toast('Đã lưu. Học viên thấy cập nhật khi mở app trên trình duyệt này.'); rerender();
  }

  /* ---------------- Tìm kiếm toàn bộ ---------------- */
  /* Tên trang cũ (trước khi sắp lại menu theo việc, 16/12/2026) → trang mới, để người quen tên cũ vẫn tìm ra */
  const OLD_NAMES = { 'Bảng điều khiển': 'dash', 'Tour hướng dẫn': 'TOUR', 'Tour trang quản trị': 'ADMIN_TOUR', 'Hướng dẫn': 'guide', 'Nội dung cần xem lại': 'pace', 'Điều hành Mentor': 'mentorq', 'Điều hành buổi': 'mentorq', 'Mentor đang trực': 'mentorq', 'Giá Mentor': 'mentor', 'Giá module': 'pricing', 'Danh sách khóa': 'courses', 'Soạn khóa học': 'courses', 'Khóa học & đề': 'courses', 'Danh sách module': 'modhub', 'Thông tin module': 'MODULES', 'Gói học trên app': 'APP_PLANS', 'Chữ trên giao diện': 'uitext', 'Chữ & ảnh sửa trên app': 'UI_EDITS', 'Cài đặt Mentor': 'MENTOR_ROOM', 'Trợ giúp': 'guide', 'Tour Cổng Mentor': 'MENTOR_TOUR', 'Tên và lời mở đầu sổ tay': 'GUIDEBOOK_BOOKS', 'Danh hiệu cuối phần': 'LESSON_RANKS', 'Báo sự cố của Mentor': 'mtiss' };
  const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  function search() {
    const nq = norm(q.trim()), out = [], dup = {};
    const walk = (key, path, v) => {
      if (out.length >= 80) return;
      if (isScalar(v)) { if (v != null && norm(v).includes(nq)) out.push([key, path, String(v)]); return; }
      if (Array.isArray(v)) v.forEach((x, i) => walk(key, path.concat(i), x)); else Object.keys(v).forEach((k) => { if (norm(k).includes(nq) && isScalar(v[k]) === false) out.push([key, path.concat(k), k]); walk(key, path.concat(k), v[k]); });
    };
    KEYS.forEach((k) => walk(k, [], W[k]));
    const target = (key, path) => { let p = path.slice(0, -1); while (p.length) { const par = get(key, p.slice(0, -1)), v = get(key, p); if (!isScalar(v) && !(Array.isArray(v) && v.every(isScalar)) && !(Array.isArray(v) && Array.isArray(par) && v.every(isScalar) && v.length <= 4)) break; p = p.slice(0, -1); } return p; };
    const hl = (s) => { const n = norm(s), i = n.indexOf(nq); if (i < 0) return esc(s.slice(0, 140)); const a = Math.max(0, i - 50); return (a ? '…' : '') + esc(s.slice(a, i)) + '<mark>' + esc(s.slice(i, i + nq.length)) + '</mark>' + esc(s.slice(i + nq.length, i + nq.length + 80)) + (s.length > i + nq.length + 80 ? '…' : ''); };
    /* Tìm trang theo tên (cả mục ẩn dưới thẻ, tên module và tên cũ trước khi sắp lại menu 16/12) */
    const pages = [], seen = {};
    const addPg = (id, label, old) => { const sc = SEC[id]; if (!sc || seen[id]) return; seen[id] = 1; const par = TAB_OF[id] && TAB_OF[id].id !== id ? TAB_OF[id] : null; pages.push({ href: secHref(id), where: [sc.g].concat(par && par.name !== sc.g ? [par.name] : []).join(' › '), name: sc.name, old }); };
    Object.keys(SEC).forEach((id) => { const sc = SEC[id]; if (norm(sc.name).includes(nq) || norm(KEY_NAME[id] || '').includes(nq)) addPg(id, ''); (sc.tabs || []).forEach(([l, t]) => { if (norm(l).includes(nq)) addPg(t, l); }); });
    Object.keys(OLD_NAMES).forEach((n) => { if (norm(n).includes(nq)) addPg(OLD_NAMES[n], n, n); });
    if (!PORTAL) VIEC().filter((v) => [v[0]].concat(v[3]).some((n) => norm(n).includes(nq) || (nq.length > 4 && nq.includes(norm(n))))).reverse().forEach((v) => pages.unshift({ href: v[1], where: v[2], name: v[0] }));
    modIds().forEach((mid) => { if (norm(modName(mid)).includes(nq)) pages.push({ href: '#/module/' + encodeURIComponent(mid), where: 'Nội dung học › Module', name: modName(mid) }); });
    /* Người: tìm theo tên, số điện thoại, email, mã đơn trong mọi việc đang có (đơn, tư vấn, đăng ký thi, phản ánh) */
    const dg = q.replace(/\D/g, ''), hit = (t) => norm(t).includes(nq) || (dg.length >= 4 && String(t).replace(/\D/g, '').includes(dg)), ppl = [];
    if (!PORTAL) {
      ((A.ordAdmin && A.ordAdmin.list()) || []).forEach((o) => { const t = [o.name, o.phone, o.email, o.ref || o.id].filter(Boolean).join(' · '); if (hit(t) || (nq.replace(/[^a-z0-9]/g, '').length > 3 && A.ordAdmin.hit(o, nq))) ppl.push(['orders', t, o.what, o.ref || o.id]); });
      A.consults().forEach((r) => { const t = [r.name, r.phone, r.email].filter(Boolean).join(' · '); if (hit(t)) ppl.push(['consults', t, r.topic || r.want || '']); });
      A.examRegs.all().forEach((r) => { const o = r.info || {}, t = [o.fullName, o.phone, o.email, r.id].filter(Boolean).join(' · '); if (hit(t)) ppl.push(['examregs', t, r.exam || '']); });
      rpAll().forEach((r) => { const t = [r.name, r.phone, r.email].filter(Boolean).join(' · '); if (t && hit(t)) ppl.push(['reports', t, r.note || r.text || '']); });
    }
    const pplHtml = ppl.length ? `<section class="qtr-card flush"><h3 class="qtr-res-h">Học viên, đơn</h3><ul class="qtr-res">${ppl.slice(0, 20).map((x) => `<li><a href="${secHref(x[0])}"${x[3] ? ` data-ordq="${esc(x[3])}"` : ''}><small>${esc(SEC[x[0]].name)}</small><span>${hl(x[1])}${x[2] ? ' <small>' + esc(String(x[2]).slice(0, 80)) + '</small>' : ''}</span></a></li>`).join('')}</ul></section>` : '';
    const pgHtml = pages.length && !PORTAL ? `<section class="qtr-card flush"><h3 class="qtr-res-h">Trang</h3><ul class="qtr-res">${pages.slice(0, 12).map((x) => `<li><a href="${x.href}"><small>${esc(x.where)}</small><span>${hl(x.name)}${x.old ? ' <small>(tên cũ: ' + hl(x.old) + ')</small>' : ''}</span></a></li>`).join('')}</ul></section>` : '';
    return `<div class="qtr-ph"><div><h1>Kết quả tìm “${esc(q)}”</h1><p class="qtr-mute">${A.ordAdmin && A.ordAdmin.state().need && !PORTAL ? `Chưa tìm trong đơn chuyển khoản vì máy này chưa nhập mật khẩu máy chủ. <a href="${secHref('orders')}">Nhập mật khẩu</a><br>` : ''}${ppl.length ? ppl.length + ' học viên, đơn; ' : ''}${pages.length ? pages.length + ' trang, ' : ''}${out.length >= 80 ? 'hơn 80' : out.length} kết quả trong nội dung.</p></div></div>${pplHtml}${pgHtml}<section class="qtr-card flush"><ul class="qtr-res">${out.map(([k, p, s]) => { const t = target(k, p), hs = [STUDIO_KEYS.includes(k) ? studioHash(k, p) : enc(k, t), s].join('|'); if (dup[hs]) return ''; dup[hs] = 1; return `<li><a href="${STUDIO_KEYS.includes(k) ? studioHash(k, p) : enc(k, t)}" data-hl="${esc(q)}"><small>${esc(KEY_NAME[k] || k)}${t.map((x, i) => ' › ' + esc(crumbLabel(k, t, i))).join('')}</small><span>${hl(s)}</span></a></li>`; }).join('') || '<li class="qtr-empty">Không có trong nội dung bài.</li>'}</ul></section>`;
  }

  /* ---------------- Vẽ và điều hướng ---------------- */
  let hlText = '';
  /* Nội dung soạn ở trình soạn trực quan: link cũ (#/noi-dung-buoi/0/parts/2/pages/3, #/de-luyen-tap/4/qs/1...) mở đúng chỗ trong trình soạn */
  const STUDIO_KEYS = ['SYLLABUS', 'VSTEP_SESSIONS', 'COURSE_SESSIONS', 'PRACTICE', 'MOCKS'];
  function studioHash(key, path) {
    const n = (i) => (typeof path[i] === 'number' ? path[i] : null), MAIN = A.MAIN_COURSE || 'vstep-b1';
    const tail = (...xs) => xs.filter((x) => x != null).map((x) => '/' + x).join('');
    if (key === 'VSTEP_SESSIONS') return '#/soan/khoa-hoc/' + MAIN + (n(0) != null ? tail(n(0), path[1] === 'parts' ? n(2) : null, path[1] === 'parts' && path[3] === 'pages' && n(2) != null ? n(4) : null) : '');
    if (key === 'COURSE_SESSIONS') { const cid = path[0], S = cid != null && n(1) != null && (W.COURSE_SESSIONS[cid] || [])[n(1)], si = S ? (W.SYLLABUS[cid] || []).findIndex((r) => String(r[0]) === String(S.no)) : -1;
      return '#/soan/khoa-hoc' + (cid != null ? '/' + encodeURIComponent(cid) + (si >= 0 ? tail(si, path[2] === 'parts' ? n(3) : null, path[2] === 'parts' && path[4] === 'pages' && n(3) != null ? n(5) : null) : '') : ''); }
    if (key === 'SYLLABUS') return '#/soan/khoa-hoc' + (path[0] != null ? '/' + encodeURIComponent(path[0]) + (n(1) != null ? '/' + n(1) : '') : '');
    if (key === 'PRACTICE') { const t = n(0) != null && W.PRACTICE[n(0)]; return '#/soan/luyen-tap' + (t ? '/' + t.skill + '/' + n(0) + (path[1] === 'blocks' && n(2) != null ? '/' + n(2) + (path[3] === 'qs' && n(4) != null ? '/' + n(4) : '') : path[1] === 'qs' && n(2) != null ? '/' + n(2) : '') : ''); }
    const mi = n(0), T = mi != null && W.MOCKS[mi]; if (!T) return '#/soan/thi-thu';
    const b = '#/soan/thi-thu/' + mi, at = (i) => path[i];
    if (T.secs) return b + (at(1) === 'secs' && n(2) != null ? '/' + n(2) + (at(3) === 'parts' && n(4) != null ? '/' + n(4) + (/^(qs|items|form)$/.test(at(5)) && n(6) != null ? '/' + n(6) : '') : '') : '');
    if (at(1) === 'L') { if (at(2) === 'p1') return b + '/0/0' + (n(3) != null ? '/' + n(3) : ''); if (at(2) === 'p2' || at(2) === 'p3') return b + '/0/' + (at(2) === 'p2' ? 1 : 2) + (n(3) != null ? '/' + n(3) + (at(4) === 'qs' && n(5) != null ? '/' + n(5) : '') : ''); return b + '/0'; }
    if (at(1) === 'R') return b + '/1' + (n(2) != null ? '/' + n(2) + (at(3) === 'qs' && n(4) != null ? '/' + n(4) : '') : '');
    if (at(1) === 'W') return b + '/2' + (n(2) != null ? '/' + n(2) : '');
    if (at(1) === 'S') return b + '/3' + (n(2) != null ? '/' + n(2) : '');
    return b;
  }
  function render() {
    if (A.applyUiZoom) A.applyUiZoom(); /* cỡ hiển thị trên máy tính, như app (Cài đặt › Cỡ hiển thị) */
    if (/^#\/soan(\/|$)/.test(A.loc.hash) && A.studio) { A.studio.render(root); return 0; }
    document.body.classList.remove('st-on');
    const h = toInternal(A.loc.hash);
    /* Cổng Mentor: chỉ 5 trang; chưa đăng nhập thì hiện màn đăng nhập */
    if (PORTAL) {
      const id0 = h.startsWith('s/') ? h.slice(2).split('/')[0] : '';
      if (!SEC[id0]) { A.loc.replace(secHref('mhome')); return 0; }
      const mq0 = route === 'mentorq' && !!root.querySelector('.mq-all'); route = id0; mpLoad();
      const y0 = scrollY, fid0 = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.mpq != null;
      const html0 = ME ? shell(id0 === 'mhome' ? mpHome() : id0 === 'mentorq' ? mentorQ() : id0 === 'mstud' ? mpStud() : id0 === 'baitap' ? (A.hwAdmin ? A.hwAdmin.page() : '') : mpIssue()) : mpLogin();
      if ((mqSoft || mq0) && id0 === 'mentorq' && A.morph && root.firstChild) mqFlip(() => A.morph(root, html0)); else root.innerHTML = html0;
      document.title = (ME ? (mqMsg() ? 'Tin nhắn hỏi' : SEC[id0].name) + ' · ' : '') + 'Cổng Mentor · The Tutors';
      if (fid0) { const i = root.querySelector('[data-mpq]'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
      return y0;
    }
    /* Trang quản trị bắt đăng nhập tài khoản quản trị (anh 18/12/2026, bản demo: src/js/auth.js, admin / 12345). Phiên theo từng tab */
    if (A.auth && !A.auth.isAdmin) { root.innerHTML = admLogin(); document.title = 'Đăng nhập quản trị · The Tutors'; const f = root.querySelector('#adm-u'); if (f && !document.activeElement.closest('.mp-login')) f.focus(); return 0; }
    if (/^#\/([se]\/|khoa-hoc\/\d+\/|module\/~|dieu-hanh-mentor|toc-do-hoc)/.test(A.loc.hash)) window.history.replaceState(null, '', toHash(h)); /* link cũ → link mới */
    let main;
    if (q.trim().length >= 2 && document.activeElement && document.activeElement.id === 'qtr-q') main = search();
    else if (h.startsWith('e/') && STUDIO_KEYS.includes(h.slice(2).split('/')[0])) { const parts = h.slice(2).split('/'); A.loc.replace(studioHash(parts[0], dec(parts.slice(1)))); return 0; }
    else if (h.startsWith('s/') && STUDIO_KEYS.includes(h.slice(2))) { A.loc.replace(SEC[h.slice(2)].href); return 0; }
    else if (h.startsWith('e/')) { const parts = h.slice(2).split('/'), key = parts[0]; route = h; main = KEYS.includes(key) ? editPage(key, dec(parts.slice(1))) : '<p>Không có mục này.</p>'; }
    else if (/^s\/modhub\/./.test(h)) { const mid = decodeURIComponent(h.split('/')[2]); const t = MOD_TABS[mid] ? modTabs(mid)[0][1] : secHref('modhub'); lastMod = mid; sessionStorage.setItem('itts-adm-mod', mid); A.loc.replace(t); return 0; }
    else { const id = h.startsWith('s/') ? h.slice(2) : 'dash'; route = id; const s = SEC[id]; main = id === 'publish' ? publish() : id === 'modhub' ? modHub() : id.split('/')[0] === 'courses' ? (id.split('/')[1] ? coursePage(decodeURIComponent(id.split('/')[1]), id.split('/')[2]) : coursesHub()) : id === 'mtiss' ? mtIssues() : id === 'guide' ? guides() : id.split('/')[0] === 'sotay' ? sotay(id.split('/')[1], id.split('/')[2]) : id === 'history' ? history() : id === 'reports' ? reports() : id === 'consults' ? consults() : id === 'mentorq' ? mentorQ() : id === 'mteam' ? mentorTeam() : id === 'baitap' ? (A.hwAdmin ? A.hwAdmin.page() : '') : A.admPages && A.admPages[id] ? A.admPages[id]() /* trang vẽ ở file riêng: src/admin/orders.js */ : /^afi(prog|com)?(\/|$)/.test(id) ? '' : id === 'pace' ? paceReport() : id.split('/')[0] === 'examregs' ? examRegs(id.split('/')[1]) : s && s.keys ? multiPage(s) : dash(); }
    /* Trang thuộc khóa / module / trang gộp: thay đường dẫn đầu trang bằng đường dẫn mới và thanh thẻ */
    const cx = !main || /Kết quả tìm/.test(main.slice(0, 300)) ? null : ctxOf(h);
    if (cx && cx.mid && MOD_TABS[cx.mid]) { lastMod = cx.mid; sessionStorage.setItem('itts-adm-mod', cx.mid); }
    if (cx && cx.top) main = tabHead(cx) + main.replace(/^\s*<nav class="qtr-crumb"[\s\S]*?<\/nav>/, '') + (cx.tabs && cx.tabs[cx.act] && MOD_NOTE[cx.tabs[cx.act][2]] ? `<p class="qtr-help">${esc(MOD_NOTE[cx.tabs[cx.act][2]])}</p>` : '');
    const y = scrollY, focusId = document.activeElement && document.activeElement.id;
    if (mqSoft && route === 'mentorq' && A.morph && root.firstChild) mqFlip(() => A.morph(root, shell(main))); else root.innerHTML = shell(main);
    /* Thanh thẻ hẹp (điện thoại): cuộn thẻ đang mở vào khung, làm mờ mép phải khi còn thẻ phía sau */
    const tb = root.querySelector('.qtr-tabs');
    if (tb) { const fit = () => { if (tb.scrollWidth <= tb.clientWidth + 2) return tb.classList.remove('more'); const on = tb.querySelector('.on'); if (on) tb.scrollLeft = Math.max(0, on.offsetLeft - tb.offsetLeft - 24); edge(); }, edge = () => tb.classList.toggle('more', tb.scrollLeft + tb.clientWidth < tb.scrollWidth - 4); fit(); setTimeout(fit, 400); /* chữ tải xong thì thẻ rộng ra */ tb.addEventListener('scroll', edge, { passive: true }); }
    /* Tiêu đề tab theo trang đang mở */
    const tk = h.startsWith('e/') ? h.split('/')[1] : null, ts = tk ? null : SEC[h.slice(2).split('/')[0]];
    const tName = main && /Kết quả tìm/.test(main.slice(0, 300)) ? 'Tìm kiếm' : tk ? KEY_NAME[tk] || (secOfKey(tk) || {}).name || tk : ts ? ts.name : '';
    document.title = (tName ? tName + ' · ' : '') + 'Quản trị · The Tutors';
    if (focusId === 'qtr-q') { const i = document.getElementById('qtr-q'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
    if (EMBED) embedSave();
    return y;
  }
  /* Trang Điều hành buổi: vẽ lại kiểu "chỉ sửa chỗ đổi" (A.morph) để khung Zoom và cả trang không nháy khi hàng chờ, lượt, ghi chú đổi */
  let mqSoft = false;
  const rerender = () => { const y = scrollY; mqSoft = route === 'mentorq'; try { render(); } finally { mqSoft = false; } if (Math.abs(scrollY - y) > 1) scrollTo(0, y); };
  /* Vào trực: máy chủ chọn phòng trống đầu tiên theo thứ tự; dùng cho nút Vào trực */
  /* Video treo theo khi cuộn (anh nhắc 17/12/2026, mất từ lần thiết kế màn gọi video 16/12): đang trong phòng mà cuộn khiến khung video
     ra khỏi màn (xuống ghi chú lượt, hồ sơ, hàng chờ), video thu nhỏ nổi ở góc phải dưới; bấm vào thì cuộn về khung. Chỗ cũ giữ nguyên chiều cao để trang không nhảy.
     Không đổi chỗ phần tử Zoom (chỉ đổi kiểu hiển thị), nên cuộc gọi không gián đoạn */
  /* Bản thử (Cổng Mentor demo): gắn một khung video giả để kiểm tra tự động việc khung nổi khi cuộn; tài khoản thật không gọi được. */
  if (PORTAL) A.mqDemoHost = () => { if (!ME || !ME.demo || mqZ.st) return false; const el = document.createElement('div'); el.className = 'mqh-zhost'; el.setAttribute('data-keep', ''); el.innerHTML = '<div style="width:100%;aspect-ratio:16/9;background:#2A2D36"></div>'; mqZ = { st: 'on', el }; rerender(); mqZAttach(); return true; };
  let mqDockRaf = 0, mqDockH = 0, mqDockBar = null;
  /* Cỡ và chỗ của khung nổi do Mentor kéo (anh 17/12/2026: "cho phép kéo để zoom", mặc định to tới mép trái cột hồ sơ), nhớ trên máy này */
  const MQDK = 'itts-mq-dock', mqDK = () => readJSON(MQDK, {});
  /* Đặt cỡ, chỗ cho khung nổi: W bề ngang hiển thị (mặc định: máy tính rộng tới mép trái cột phải, điện thoại 62% màn), r/b cách mép phải/dưới.
     Thanh kéo (mqDockBar) dính ngay trên khung, cùng bề ngang; các tay nắm góc, cạnh phủ đúng chỗ khung */
  const mqDkBarH = () => (innerWidth > 900 ? 36 : 44);
  function mqDockFit(el, o) {
    const w0 = parseFloat(el.style.width) || el.offsetWidth || 640, h0 = el.offsetHeight || 360, D = Object.assign(mqDK(), o || {}), wide = innerWidth > 900;
    /* Trang quản trị thu cỡ cả giao diện (Cỡ hiển thị, vd. 90%): đổi số đo trên màn sang đơn vị CSS của trang */
    const sb = document.body.getBoundingClientRect(), z = document.body.offsetWidth && sb.width ? sb.width / document.body.offsetWidth : 1, vw = innerWidth / z, vh = innerHeight / z;
    const side = wide && document.querySelector('.mqs-side'), sl = side ? side.getBoundingClientRect().left / z : 0;
    const def = wide ? (sl > 200 ? vw - sl - 20 : 480) : vw * 0.62, barH = mqDkBarH();
    const k = Math.max(0.2, Math.min(1.5, Math.max(200, Math.min(vw - 16, D.w || def)) / w0, (vh * (wide ? 0.8 : 0.6)) / h0, (vh - barH - 16) / h0));
    const W = w0 * k, H = h0 * k, r = Math.max(8, Math.min(vw - W - 8, D.r != null ? D.r : wide ? 20 : 12)), b = Math.max(8, Math.min(vh - H - barH - 8, D.b != null ? D.b : wide ? 20 : 12));
    el.style.setProperty('--dk', k.toFixed(3)); el.style.right = r + 'px'; el.style.bottom = b + 'px';
    if (mqDockBar) Object.assign(mqDockBar.style, { right: r + 'px', bottom: b + 'px', width: Math.round(W) + 'px', height: Math.round(H + barH) + 'px' });
    /* Chừa chỗ dưới nội dung (không đệm vào body: thanh menu trái dính theo khung trang, đệm body làm menu hụt giữa chừng khi cuộn tới cuối) */
    const de = document.documentElement; de.classList.add('mq-docked'); de.style.setProperty('--mqdkpad', Math.round(H + b + barH + 24) + 'px');
    return { W, H, r, b, w0, vw, vh, barH };
  }
  /* Khung nổi (anh 17/12/2026: "thường người ta chỉ cần để ở góc hoặc cạnh của video"): kéo thanh trên để di chuyển, kéo góc hoặc cạnh để đổi cỡ (giữ tỉ lệ),
     điện thoại chụm hai ngón để đổi cỡ; nút Về khung trên thanh. Thanh và tay nắm nằm ngoài phần tử Zoom, đè lên trên nên Zoom không nuốt mất thao tác kéo */
  const MQDH = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];
  const mqDkSave = (o) => { if (o) try { localStorage.setItem(MQDK, JSON.stringify(Object.assign(mqDK(), o))); } catch (er) { /* bỏ qua */ } };
  /* Đổi cỡ từ tay nắm h (n, s, e, w hoặc góc) với độ dời dx, dy tính từ lúc bấm (st): giữ nguyên cạnh đối diện */
  function mqDkSize(st, h, dx, dy) {
    const ar = st.H / st.W, c = [];
    if (h.includes('e')) c.push(st.W + dx); if (h.includes('w')) c.push(st.W - dx);
    if (h.includes('s')) c.push((st.H + dy) / ar); if (h.includes('n')) c.push((st.H - dy) / ar);
    const w = Math.max(200, c.reduce((m, x) => (Math.abs(x - st.W) > Math.abs(m - st.W) ? x : m), st.W)), H2 = w * ar, o = { w };
    o.r = h.includes('e') ? st.r - (w - st.W) : st.r;
    o.b = h.includes('s') ? st.b - (H2 - st.H) : st.b;
    return o;
  }
  function mqDockUi(on) {
    if (!on) { if (mqDockBar) { mqDockBar.remove(); mqDockBar = null; } return; }
    if (mqDockBar) return;
    const I = A.icon || {}, T = (k) => esc(A.mq.tx(k)), rr = A.mq.rooms().find((x) => x.id === mqHostRoom);
    mqDockBar = document.createElement('div'); mqDockBar.className = 'mq-dock-ui';
    mqDockBar.innerHTML = `<div class="mq-dk-top" data-dk="move" tabindex="0" role="group" title="${T('mqDockMove')}" aria-label="${T('mqDockMove')}">${I.move ? I.move(15) : ''}<span class="mq-dk-t">${esc(rr ? A.mq.roomName(rr) : '')}</span><button type="button" class="mq-dk-b" data-dk="back" title="${T('mqDockBack')}">${I.video ? I.video(16) : ''}<span>${T('mqDockBackS')}</span></button></div>`
      + MQDH.map((h) => `<span class="mq-dk-h ${h}" data-h="${h}" title="${T('mqDockSize')}" aria-hidden="true"></span>`).join('');
    document.body.appendChild(mqDockBar);
    mqDockBar.addEventListener('click', (e) => { if (!e.target.closest('[data-dk="back"]')) return; const s = document.getElementById('mq-zslot'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    mqDockBar.addEventListener('pointerdown', (e) => {
      if (e.button || e.target.closest('[data-dk="back"]')) return;
      const hd = e.target.closest('[data-h]'), mv = !hd && e.target.closest('[data-dk="move"]'), el = mqZ.el; if ((!hd && !mv) || !el) return;
      e.preventDefault(); const tg = hd || mv; tg.setPointerCapture && tg.setPointerCapture(e.pointerId);
      const st = mqDockFit(el), x0 = e.clientX, y0 = e.clientY, z = st.vw ? innerWidth / st.vw : 1; let last = null;
      document.documentElement.classList.add('mq-dk-drag'); document.documentElement.style.setProperty('--mqdkcur', getComputedStyle(tg).cursor);
      const move = (ev) => { const dx = (ev.clientX - x0) / z, dy = (ev.clientY - y0) / z;
        const f = mqDockFit(el, hd ? mqDkSize(st, hd.dataset.h, dx, dy) : { r: st.r - dx, b: st.b - dy });
        last = hd ? { w: Math.round(f.W), r: f.r, b: f.b } : { r: f.r, b: f.b }; };
      const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); document.documentElement.classList.remove('mq-dk-drag'); mqDkSave(last); };
      addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
    /* Bàn phím trên thanh: mũi tên di chuyển, + / - đổi cỡ (Shift: bước lớn) */
    mqDockBar.addEventListener('keydown', (e) => { const el = mqZ.el; if (!el || !e.target.closest('[data-dk="move"]') || e.target.closest('button')) return; const st = mqDockFit(el), d = e.shiftKey ? 40 : 12;
      const o = ({ ArrowLeft: { r: st.r + d }, ArrowRight: { r: st.r - d }, ArrowUp: { b: st.b + d }, ArrowDown: { b: st.b - d }, '+': { w: st.W + d }, '=': { w: st.W + d }, '-': { w: st.W - d } })[e.key];
      if (!o) return; e.preventDefault(); const f = mqDockFit(el, o); mqDkSave('w' in o ? { w: Math.round(f.W) } : { r: f.r, b: f.b }); });
  }
  /* Điện thoại, bàn di: chụm hoặc mở hai ngón trên khung nổi để đổi cỡ (giữ góc phải dưới) */
  let mqPinch = null;
  const mqInDock = (t) => t && t.closest && t.closest('.mq-dock,.mq-dock-ui');
  const mqTDist = (ts) => Math.hypot(ts[0].clientX - ts[1].clientX, ts[0].clientY - ts[1].clientY);
  /* Một ngón trên video vẫn cuộn trang, vuốt trong Zoom như thường; chỉ khi hai ngón thật sự chụm/mở (lệch hơn 8px) mới chặn và đổi cỡ khung */
  document.addEventListener('touchstart', (e) => { if (e.touches.length !== 2 || !mqZ.el || !mqZ.el.classList.contains('mq-dock') || ![...e.touches].every((t) => mqInDock(t.target))) return; const st = mqDockFit(mqZ.el); mqPinch = { d0: mqTDist(e.touches), st, last: null, on: false }; }, { capture: true, passive: true });
  document.addEventListener('touchmove', (e) => { if (!mqPinch || e.touches.length !== 2 || !mqZ.el) return; if (!mqPinch.on && Math.abs(mqTDist(e.touches) - mqPinch.d0) < 8) return; mqPinch.on = true; e.preventDefault(); e.stopPropagation(); const f = mqDockFit(mqZ.el, { w: Math.max(200, mqPinch.st.W * (mqTDist(e.touches) / mqPinch.d0)) }); mqPinch.last = { w: Math.round(f.W) }; }, { capture: true, passive: false });
  const mqPinchEnd = (e) => { if (!mqPinch || e.touches.length >= 2) return; if (mqPinch.on) mqDkSave(mqPinch.last); mqPinch = null; };
  document.addEventListener('touchend', mqPinchEnd, true); document.addEventListener('touchcancel', mqPinchEnd, true);
  /* Lần làm mới trang (A.morph) xóa style của khung gốc, nên chiều cao giữ chỗ lưu ở mqDockH và đặt lại mỗi lần gọi */
  const mqDkUnpad = () => { const de = document.documentElement; de.classList.remove('mq-docked'); de.style.removeProperty('--mqdkpad'); };
  function mqDock(force) {
    const el = mqZ.el, s = document.getElementById('mq-zslot'); if (!el || !el.isConnected) { if (mqDockH || document.documentElement.classList.contains('mq-docked')) { mqDkUnpad(); mqDockH = 0; } mqDockUi(false); return; }
    const was = el.classList.contains('mq-dock');
    let on = false;
    if (mqZ.st === 'on' && s && el.parentNode === s && route === 'mentorq') { const r = s.getBoundingClientRect(), bb = document.querySelector('.mqc-bar'), top = bb ? Math.max(0, bb.getBoundingClientRect().bottom) : 0; on = r.bottom < top + (was ? 140 : 100); }
    if (on && !was) { mqDockH = s.offsetHeight; el.style.width = el.offsetWidth + 'px'; }
    if (on && s.style.minHeight !== mqDockH + 'px') s.style.minHeight = mqDockH + 'px';
    if (on === was) { if (on && force) mqDockFit(el); return; }
    if (!on) { if (s) s.style.minHeight = ''; ['width', 'right', 'bottom'].forEach((k) => el.style.removeProperty(k)); mqDkUnpad(); mqDockH = 0; }
    el.classList.toggle('mq-dock', on); mqDockUi(on); if (on) mqDockFit(el);
    if (on) { el.title = A.mq.tx('mqDockBack'); el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', A.mq.tx('mqDockBack')); }
    else { el.removeAttribute('title'); el.removeAttribute('role'); el.removeAttribute('tabindex'); el.removeAttribute('aria-label'); }
  }
  addEventListener('scroll', () => { if (!mqDockRaf) mqDockRaf = requestAnimationFrame(() => { mqDockRaf = 0; mqDock(); }); }, { passive: true });
  addEventListener('resize', () => mqDock(true));
  setInterval(() => { if (mqZ.el || mqDockH || mqDockBar || document.documentElement.classList.contains('mq-docked')) mqDock(); }, 1000);
  const mqDockGo = (e) => { const d = e.target.closest && e.target.closest('.mq-dock'); if (!d) return; const ui = e.target.closest('button,a,input,select,textarea,[role=button],[role=menuitem],[role=menu],[role=dialog],li'); if (ui && ui !== d) return; const s = document.getElementById('mq-zslot'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  document.addEventListener('click', mqDockGo, true);
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('mq-dock')) { e.preventDefault(); mqDockGo(e); } });
  /* Ca trực (anh hỏi 18/12/2026, chuyên gia vận hành góp ý): báo trước khi hết giờ, báo lúc hết giờ, tự kết thúc ca khi hết giờ mà phòng rảnh,
     và lần mở lại sau khi máy chủ tự tắt phòng (đóng tab, máy ngủ, mất mạng quá 3 phút, MQ_LIVE_MS trong mentor.gs) thì nói rõ ca đã kết thúc.
     itts-mq-was: lần cuối thấy mình đang trực; itts-mq-autoend: ca tự kết thúc vì lý do gì. Ngưỡng sửa ở admin › Khung giờ & phòng (endWarnMins, idleEndMins) */
  let mqAutoWhy = '';
  const mqShut = (t) => { try { if (t && t.close) t.close(); } catch (e) { /* bỏ qua */ } return null; };
  /* Khóa riêng cho Cổng Mentor và trang quản trị (cùng máy không lẫn); lưu tên Mentor để máy chung không báo nhầm người */
  const MQK = (k) => 'itts-mq-' + k + (PORTAL ? '-p' : '');
  function mqLS(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v) localStorage.setItem(k, JSON.stringify(v)); else localStorage.removeItem(k); } catch (e) { /* bỏ qua */ } return null; }
  function mqShiftSeen(room) { if (mqLS(MQK('autoend'))) mqLS(MQK('autoend'), null); const w = mqLS(MQK('was')); if (!w || Date.now() - w.at > 15000) mqLS(MQK('was'), { room, at: Date.now(), by: A.mq.myName() }); }
  function mqShiftMark(v) { mqLS(MQK('was'), null); mqLS(MQK('autoend'), v ? Object.assign({ by: A.mq.myName() }, v) : null); }
  function mqShiftClear() { mqLS(MQK('was'), null); mqLS(MQK('autoend'), null); }
  /* Dòng báo ca trước tự kết thúc: màn đăng nhập cổng (ghi tên Mentor), Tổng quan và màn Vào trực (chỉ của đúng tài khoản). Khai báo function để gọi được cả lúc vẽ lần đầu */
  /* Chưa tới giờ trực chung: vẫn vào trực được, nhưng nói rõ để Mentor không ngồi chờ nhầm giờ */
  function mqOffNote() {
    if (!A.mq || A.mq.hoursNow() || !A.mq.rooms().length) return ''; const t = A.mq.tx('mOffHrs', { next: A.mq.nextTxt() }); if (!t) return '';
    return `<div class="exp-note mqc-autoend" role="note"><span class="exp-ic" aria-hidden="true">${A.icon && A.icon.clock ? A.icon.clock(18) : ''}</span><p>${esc(t)}</p></div>`;
  }
  function mqShiftNote() {
    const a = mqLS(MQK('autoend')), w = mqLS(MQK('was')), now = Date.now(), L = A.mq.liveMs ? A.mq.liveMs() : 3 * 60000;
    const v = a && now - a.at < 12 * 36e5 ? { k: a.why === 'idle' ? 'mAutoIdle' : 'mAutoConn', at: a.at, by: a.by } : w && now - w.at > L && now - w.at < 12 * 36e5 ? { k: 'mAutoConn', at: w.at + L, by: w.by } : null; /* máy chủ tắt phòng khoảng 3 phút sau lần cuối trang báo còn trực */
    if (!v) return '';
    const me = PORTAL ? ME && ME.name : A.mq.myName();
    if (me && v.by && v.by !== me) return ''; /* máy chung: không báo ca của Mentor khác */
    const who = me || !v.by ? A.mq.tx('mAutoYou') : v.by;
    return `<div class="exp-note warn mqc-autoend" role="status"><span class="exp-ic" aria-hidden="true">${A.icon && A.icon.clock ? A.icon.clock(18) : ''}</span><p>${esc(A.mq.tx(v.k, { time: A.mq.hm(v.at), who }))}</p></div>`;
  }
  /* Kết thúc ca ở Cổng Mentor (anh 18/12/2026): đăng xuất ngay, về thẻ đăng nhập token (máy chung không giữ phiên). Bản demo (chưa nối máy chủ) giữ tài khoản mẫu */
  const mqOtOut = () => { if (!PORTAL || !ME) return false;
    /* Còn tin nhắn hỏi chờ trả lời: ở lại để trả lời nốt, không bắt nhập mã lại */
    const nA = A.mq.read(false).asks.filter((x) => x.status === 'new').length; if (nA) { A.toast(`Đã hết ca. Còn ${nA} tin nhắn chờ trả lời, trả lời xong bạn nhớ Đăng xuất.`, { type: 'info', long: true }); return false; }
    localStorage.removeItem(A.mq.AKEY); mqDkClear(); ME = null; MESTAT = null; MEISS = []; MEERR = ''; if (mqByeN) { mqBye = Object.assign({ at: Date.now() }, mqByeN); mqByeN = null; } else A.toast(A.mq.tx('mpShiftOut'), 'ok'); render(); return true; };
  /* Tổng kết ca: đếm ngay trước khi tắt phòng (tắt xong hàng chờ đã đổi) */
  const mqByeSum = () => { if (!PORTAL || !ME) return; const d = A.mq.read(false), id = mqHostRoom || A.mq.hb(), r = A.mq.rooms().find((x) => x.id === id), dk = A.dayKey(new Date());
    const met = mpTurns().filter((e) => e.status === 'done' && A.dayKey(new Date(e.endAt || e.at)) === dk).length + (d.list.some((e) => e.room === id && e.status === 'in') ? 1 : 0), W0 = r ? d.list.filter((e) => (e.status === 'wait' && A.mq.fits(e, r)) || (e.room === id && ['in', 'call'].includes(e.status))) : [] /* người đang trong lượt về lại hàng chờ */, no = W0.filter((e) => A.mq.noQ(e.text)).length, other = A.mq.liveNow().some((x) => x !== id);
    mqByeN = { L: [met ? A.mq.tx('mByeMet', { n: met }) : A.mq.tx('mByeMet0')].concat(other ? (W0.length ? [A.mq.tx('mByeKeep', { n: W0.length })] : []) : [W0.length - no ? A.mq.tx('mByeAsk', { n: W0.length - no }) : '', no ? A.mq.tx('mByeInv', { n: no }) : '']).filter(Boolean) }; };
  /* Bấm Kết thúc ca khi còn người chờ hoặc đang trong lượt: hỏi lại, nêu số người và họ sẽ ra sao (22/12/2026). Không còn ai cũng hỏi một câu: kết thúc ca là đăng xuất, bấm nhầm phải nhập lại mã (vòng chấm 10) */
  let mqBye = null, mqByeN = null;
  const mqEndAsk = () => {
    const d = A.mq.read(false), id = mqHostRoom || A.mq.hb(), r = A.mq.rooms().find((x) => x.id === id); if (!r) return '';
    const W0 = d.list.filter((e) => e.status === 'wait' && A.mq.fits(e, r)), n = W0.length, no = W0.filter((e) => A.mq.noQ(e.text)).length, cur = d.list.find((e) => e.room === id && ['in', 'call'].includes(e.status)), other = A.mq.liveNow().filter((x) => x !== id).length;
    if (!n && !cur) return `<p>${esc(A.mq.tx('mEndAsk0'))}</p>`;
    return [cur ? A.mq.tx('mEndAskIn', { name: mqNm(cur.name) }) : '', n ? A.mq.tx('mEndAskN', { n }) : '', n || other ? A.mq.tx(other ? 'mEndAskOther' : !no ? 'mEndAskMsg' : no === n ? 'mEndAskNo' : 'mEndAskMix') : ''].filter(Boolean).map((t) => `<p>${esc(t)}</p>`).join('');
  };
  const mqEndTry = () => { const h = mqEndAsk(); if (!h) return mqEndGo(); A.dialog({ title: A.mq.tx('mEndAskT'), html: h, ok: esc(A.mq.tx('mEndBtn')), cancel: esc(A.mq.tx('mEndStay')), cls: 'dlg-sm' }).then((ok) => { if (ok) mqEndGo(); }); };
  const mqEndGo = () => { const b = root.querySelector('[data-a="mqlive"]:not([data-on="1"])'); if (b) { b.dataset.sure = '1'; b.click(); } else mqEndShift(''); };
  const mqEndShift = (why) => {
    const lk = +localStorage.getItem('itts-mq-ending') || 0; if (Date.now() - lk < 10000) return; localStorage.setItem('itts-mq-ending', String(Date.now())); /* hai tab cùng máy: chỉ một tab kết thúc */
    const b = root.querySelector('[data-a="mqlive"]:not([data-on="1"])'); mqAutoWhy = why || '';
    if (b) return b.click();
    /* đang ở trang khác của cổng: tắt phòng thẳng, không cần nút */
    const w0 = mqAutoWhy; mqShiftMark(w0 ? { why: w0, at: Date.now() } : null); mqAutoWhy = '';
    if (mqZ.st === 'on') { A.mq.zoom.leave(); if (mqZ.el) mqZ.el.remove(); mqZ = { st: '' }; }
    mqByeSum(); A.mq.setLive(mqHostRoom || A.mq.hb(), false).then((res) => { if (res.ok && w0) mqAlert(A.mq.tx('mAutoIdle', { time: A.mq.hm(Date.now()), who: A.mq.tx('mAutoYou') }), { long: true, key: 'mq-autoend' }); else A.toast(res.ok ? 'Đã kết thúc ca: phòng tắt với học viên' : res.error || 'Chưa gửi được lên máy chủ, thử lại', res.ok ? 'ok' : { type: 'err', long: true }); if (res.ok && mqOtOut()) return; rerender(); });
  };
  /* Giờ hết ca: nối các khung giờ liền nhau hoặc cách nhau tối đa 15 phút thành một ca (ca 9-12 nối 12-15 không báo hết giờ lúc 12:00) */
  const mqShiftEnd = (end) => { for (let i = 0; i < 12; i++) { let nx = 0; for (const g of [0, 5, 10, 15]) { const h2 = A.mq.hoursNow(end + g * 60000); if (h2 && h2.end > end) { nx = h2.end; break; } } if (!nx) break; end = nx; } return end; };
  const mqMin = (v, d) => (v == null || v === '' || isNaN(+v) ? d : Math.max(0, +v)); /* 0 = tắt */
  /* Báo hết ca nằm NGAY TRONG thanh ca trực của trang Điều hành (anh 18/12/2026: "mấy ai liếc lên góc đó để xem thông báo"), cùng kiểu khối vàng học viên vắng (.mqs-gone).
     Đang ở trang Điều hành: chỉ bíp (và thông báo của máy khi tab ẩn), không thẻ góc. Đang ở trang khác của cổng: thẻ góc có nút, để không lỡ */
  let mqHbBoot = false, mqEndK = '', mqShSig = '', mqShT = null;
  const mqShSay = (t, act) => { mqShT = mqShut(mqShT); if (route === 'mentorq') mqAlert(t, { noCard: true }); else mqShT = mqAlert(t, { sticky: true, key: 'mq-shift', action: act }); };
  const mqShSet = (st) => {
    const sg = JSON.stringify(st); mqShSt = st; if (sg === mqShSig || route !== 'mentorq') { if (route !== 'mentorq') mqShSig = ''; return; }
    /* đang mở hộp thoại hoặc đang gõ: chưa vẽ lại (giữ con trỏ), lần sau thử tiếp */
    if (document.querySelector('.dlg-back') || (document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName))) return;
    mqShSig = sg; rerender();
  };
  setInterval(() => {
    if (!A.mq) return;
    /* F5 hoặc mở cổng ở trang khác khi đang trực: nhận lại phòng của máy này một lần lúc máy chủ trả lời đầu tiên, để vẫn gửi nhịp (không thì phòng tự tắt sau 3 phút) */
    if (!mqHbBoot && (!A.mq.api() || A.mq.srv() === 'ok') && (!PORTAL || ME)) { mqHbBoot = true; if (!A.mq.hb()) { const r0 = A.mq.rooms().find((x) => { const L = A.mq.liveBy(x.id); return L && L.mine; }); if (r0) A.mq.hbSet(r0.id); } }
    if (route === 'mentorq') mqShT = mqShut(mqShT); /* đã ở trang Điều hành: khối trong thanh thay cho thẻ góc */
    if (!A.mq.hb()) { mqShT = mqShut(mqShT); mqShIdle = 0; mqIdleCd = 0; mqEndK = ''; mqShSet(null); return; }
    const C = A.mq.cfg(), now = Date.now(), H = A.mq.hoursNow(now), d = A.mq.read(false), room = A.mq.hb();
    mqShiftSeen(room);
    const waitN = d.list.filter((e) => e.status === 'wait' && (!e.want || e.want === room || !A.mq.liveOn(e.want))).length;
    const inTurn = d.list.some((e) => e.room === room && ['call', 'in'].includes(e.status)), busy = inTurn || waitN > 0;
    const W = (n) => (n ? A.mq.tx('mEndWait', { n }) : '');
    const endAct = { label: A.mq.tx('mEndBtn'), fn: () => mqEndTry() };
    if (H) {
      const end = mqShiftEnd(H.end), wm = mqMin(C.endWarnMins, 10), cut = end - Math.max(0, C.lastMins == null ? +C.turnMins || 5 : +C.lastMins) * 60000;
      mqSS('hend', String(end)); mqShIdle = 0; mqEndK = '';
      if (!(wm && end - now <= wm * 60000 && end > now)) return mqShSet(null);
      const o = { n: Math.max(1, Math.ceil((end - now) / 60000)), time: A.mq.hm(end), cut: A.mq.hm(cut), wait: W(waitN) }, txt = A.mq.tx(cut > now ? 'mEndSoon' : 'mEndSoonX', o);
      if (mqSS('end10') !== String(end)) { mqSS('end10', String(end)); mqShSay(txt); }
      return mqShSet({ k: 'soon', txt, tone: 'wait' });
    }
    const hend = +mqSS('hend'); if (!hend || now < hend || now - hend > 6 * 36e5) return mqShSet(null); /* chỉ sau khi vừa hết một khung giờ trực hôm nay */
    const im = mqMin(C.idleEndMins, 5), CD = 60;
    /* Hết giờ: khối đổi theo tình hình (đang trong lượt: không có nút; còn người chờ; rảnh) */
    const kind = inTurn ? 'mEndInTurn' : waitN ? 'mEndNow' : im ? 'mEndEmpty' : 'mEndEmpty0', txt = A.mq.tx(kind, { time: A.mq.hm(hend), n: waitN, m: im });
    if (mqEndK !== kind) { mqEndK = kind; mqShSay(txt, inTurn ? undefined : endAct); }
    if (busy || !im || now < (+mqSS('keep') || 0)) { mqShIdle = 0; mqIdleCd = 0; return mqShSet({ k: kind, txt, tone: 'amb' }); } /* nút Kết thúc ca đã có ngay trên thanh: khối không lặp nút */
    if (!mqShIdle) mqShIdle = now;
    if (!mqIdleCd && now - mqShIdle >= im * 60000) { mqIdleCd = now + CD * 1000; mqShSay(A.mq.tx('mIdleEnd', { s: CD }), { label: A.mq.tx('mIdleKeep'), fn: mqShKeep }); }
    if (mqIdleCd && now >= mqIdleCd) { mqIdleCd = 0; mqShIdle = 0; mqShT = mqShut(mqShT); mqShSet(null); return mqEndShift('idle'); }
    mqShSet(mqIdleCd ? { k: 'idle', cd: mqIdleCd, keep: true, end: true, tone: 'amb' } : { k: kind, txt, tone: 'amb' });
  }, 1000); /* mỗi giây: đếm ngược tới 0 là kết thúc ngay */
  function mqGoLive(b) {
    if (!A.mq.hoursNow()) mqSS('hend', ''); /* chủ động trực ngoài giờ: không tự kết thúc vì rảnh */
    const nm = PORTAL ? (ME && ME.name) : (document.getElementById('mq-by') || {}).value, v = String(nm || '').trim();
    if (!v) { A.toast('Nhập tên học viên thấy trước, vd. Thầy Danh', 'warn'); const f = document.getElementById('mq-by'); if (f) f.focus(); return; }
    localStorage.setItem(A.mq.BYK, v.slice(0, 60));
    try { if (window.Notification && Notification.permission === 'default') Notification.requestPermission(); } catch (e) { /* bỏ qua */ }
    mqUnlock(); /* mở khóa âm thanh, giọng đọc bằng lần bấm này và kiểm có kêu thật không */
    if (b) b.disabled = true;
    A.mq.setLive('auto', true).then((res) => {
      if (!res.ok) { A.toast(/đều đã có Mentor/.test(res.error || '') ? A.mq.tx('mpFullShort') : res.error || 'Chưa gửi được lên máy chủ, thử lại', { type: /đều đã có Mentor/.test(res.error || '') ? 'warn' : 'err', long: true }); return rerender(); }
      mqShiftMark(null); /* vào trực được rồi: bỏ dòng báo ca trước tự kết thúc */
      mqHostRoom = res.room; mqInSeen = null; const rr = A.mq.rooms().find((x) => x.id === res.room);
      A.toast('Bạn đang trực ' + (rr ? A.mq.roomLabel(rr) : res.room) + '. Học viên vào hàng được rồi', 'ok'); rerender();
      /* Không mở phòng Mentor ngay: chỉ cần để trang mở. Có học viên vào hàng thì app đổ chuông và tự vào phòng Mentor. Hỏi quyền mic, camera ngay bây giờ cho lần mở sau nhanh */
      if (A.mq.api()) A.mq.devCheck().then(() => rerender());
    });
  }
  /* Điều hành buổi: chạy luật mỗi giây (gọi lại, hết lượt), đếm giây tại chỗ; vẽ lại khi hàng chờ đổi mà người dùng không đang gõ */
  /* Dấu trạng thái trang Điều hành buổi: đổi thì vẽ lại (tính cả lúc vẽ, để kết quả hỏi máy chủ về trước khi đồng hồ chạy vẫn được vẽ) */
  let mqPres = '';
  function mqPresSig() { const d = A.mq.read(false); return JSON.stringify([mqZ.st === 'on' ? A.mq.zoom.people().map((u) => u.id + (u.hold ? 'h' : '')) : mqZ.st, d.list.filter((e) => e.status === 'in' || e.status === 'call').map((e) => e.id + e.status)]); }
  /* Dấu để biết khi nào vẽ lại: phải có MỌI trường máy chủ mà thanh lượt đọc (run, pz, sGone của lượt đang trong phòng). Thiếu run/pz thì học viên vào lại mà thanh Mentor vẫn kẹt "chưa ở trong phòng, đồng hồ dừng" (bộ kiểm mentor-e2e bắt được 17/12/2026) */
  function mqSigNow() { const N = A.mq.net(), d = A.mq.read(false); return JSON.stringify([A.mq.liveNow().map((id) => { const L = A.mq.liveBy(id) || {}; return id + (L.by || '') + (L.pause || ''); }).join(), d.list.map((e) => e.id + e.status + e.calls + (e.want || '') + (e.zc || '') + (e.noteAt || '') + (e.status === 'call' ? ':' + e.callAt : '') + (e.status === 'in' ? ':' + (e.run ? 1 : 0) + (e.pz || '') + (+e.sGone ? 'g' : '') : '')), (d.hist || []).map((e) => e.noteAt || 0).join(), d.asks.map((a) => a.status + (a.more || []).length + (a.adds || []).length), (d.cred || []).length, (d.hist || []).length, A.mq.nowSlot() ? 1 : 0, A.mq.srv(), mqZ.st === 'on' ? JSON.stringify(A.mq.zoom.people()) : mqZ.st, N.net, N.err, N.zoom, JSON.stringify(N.rooms || {})]); }
  setInterval(() => {
    if (!A.mq) return;
    /* Đang trực mà mở trang khác của cổng / admin: vẫn gửi nhịp cho máy chủ, không thì phòng tự tắt sau 3 phút (MQ_LIVE_MS) */
    if (route !== 'mentorq') { if (A.mq.hb()) { A.mq.poll(); A.mq.liveBeat(); } return; }
    if (mqHostRoom && mqZ.st === 'on') mqZkSync(mqHostRoom, A.mq.read(false).list.find((e) => e.room === mqHostRoom && ['in', 'call'].includes(e.status)));
    A.mq.poll(); A.mq.liveBeat();
    const sg = mqSigNow();
    const typing = document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName);
    /* Đang gõ ghi chú: vẫn vẽ lại khi người trong Zoom / trạng thái lượt đổi (học viên vào lại, rời phòng). Trước đây chờ gõ xong nên trang kẹt "đã rời phòng" và máy chủ không biết học viên đã vào lại (đồng hồ hai bên lệch; anh báo 17/12/2026). A.morph giữ nguyên ô đang gõ */
    const pres = mqPresSig();
    if (mqSig && sg !== mqSig && (!typing || pres !== mqPres) && !document.querySelector('.dlg-back')) { mqSig = sg; mqPres = pres; rerender(); return; }
    mqPres = pres;
    mqSig = sg; const now = Date.now(), cs = +(A.mq.cfg().callSecs) || 30;
    root.querySelectorAll('[data-mqbrk]').forEach((x) => { const l = A.mq.breakMs() - (now - +x.dataset.mqbrk); if (l <= 0) { x.removeAttribute('data-mqbrk'); setTimeout(rerender, 0); } else x.textContent = Math.ceil(l / 1000); });
    root.querySelectorAll('[data-mqshcd]').forEach((x) => { x.textContent = Math.max(0, Math.ceil((+x.dataset.mqshcd - now) / 1000)); });
    root.querySelectorAll('[data-mqaway]').forEach((x) => { x.textContent = mqClock(now - +x.dataset.mqaway); });
    root.querySelectorAll('[data-mqcd]').forEach((x) => { x.textContent = Math.max(0, Math.ceil((cs * 1000 - (now - +x.dataset.mqcd)) / 1000)); });
    root.querySelectorAll('[data-mqleft]').forEach((x) => { const e0 = A.mq.read(false).list.find((z) => z.id === x.dataset.mqleft); if (!e0 || (mqGoneAt && e0.id === mqCurId)) return; /* đang vắng: đồng hồ đứng, chỉ lần vẽ lại mới đổi */ const lf = A.mq.turnLeft(e0); x.textContent = mqClock(lf); const w = x.closest('.mqs-clock'); if (w) { w.classList.toggle('over', lf < 0); w.classList.toggle('warn', lf >= 0 && lf < (+A.mq.cfg().warnMins || 1) * 6e4); } });
  }, 1000);
  /* Chuyển mục: menu trái giữ chỗ đang cuộn, vùng nội dung hiện dần như app (A.pageIn, util.js; 18/12/2026); đổi thẻ trong cùng khóa / module (thanh thẻ .qtr-tabs) thì không, để thanh thẻ đứng yên */
  window.addEventListener('hashchange', () => { document.body.classList.remove('qtr-open'); if (document.activeElement && document.activeElement.id === 'qtr-q') document.activeElement.blur(); q = ''; /* sang trang khác: ô tìm trống lại */ const sd = document.getElementById('qtr-side'), sdY = sd ? sd.scrollTop : 0, r0 = root.firstElementChild, tabs0 = !!root.querySelector('.qtr-tabs'); render(); scrollTo(0, 0); const sd2 = document.getElementById('qtr-side'); if (sd2 && sdY) sd2.scrollTop = sdY; if (A.pageIn && r0 && r0 !== root.firstElementChild && !(tabs0 && root.querySelector('.qtr-tabs'))) A.pageIn(document.getElementById('qtr-content'), !!hlText); if (hlText) { const t = norm(hlText); const el = [...document.querySelectorAll('.qtr-content input, .qtr-content textarea')].find((x) => norm(x.value).includes(t)); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('qtr-flash'); el.focus({ preventScroll: true }); } hlText = ''; } });

  const parseP = (s) => { const i = s.indexOf(':'); return [s.slice(0, i), JSON.parse(s.slice(i + 1))]; };
  const ctx = (el) => { const w = el.closest('[data-key]'); return w ? [w.dataset.key, JSON.parse(w.dataset.path)] : null; };
  const markDirty = () => { if (EMBED) return embedSave(); const bar = document.querySelector('.qtr-save'), n = dirtyKeys().length; if (!!bar !== !!n) { const y = scrollY; const a = document.activeElement, id = a && a.dataset && a.dataset.p, pos = a && a.selectionStart; render(); scrollTo(0, y); if (id) { const el = [...document.querySelectorAll('[data-p]')].find((x) => x.dataset.p === id); if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) { /* ô số */ } } } } else if (bar) bar.querySelector('b').textContent = n; };

  /* Ô tìm trong trang gộp nhiều bảng chữ: ẩn dòng không khớp, thẻ không còn dòng nào thì ẩn luôn */
  const locFind = (v) => { const n = norm(v.trim()), box = document.getElementById('qtr-content'); let any = false;
    box.querySelectorAll('.qtr-card').forEach((c) => { let hit = 0; c.querySelectorAll('.qtr-f, tbody tr, .qtr-li').forEach((r) => { const ok = !n || norm(r.textContent + ' ' + [...r.querySelectorAll('input,textarea')].map((i) => i.value).join(' ')).includes(n); r.hidden = !ok; if (ok) hit++; }); c.hidden = !!n && !hit; if (hit) any = true; });
    const z = document.getElementById('qtr-loc-0'); if (z) z.hidden = any; };
  root.addEventListener('input', (e) => {
    if (e.target.id === 'qtr-loc') { locFind(e.target.value); return; }
    if (e.target.dataset && e.target.dataset.mqans != null) mqAnsD[e.target.dataset.mqans] = e.target.value; /* câu trả lời gõ dở: giữ khi chuyển trang, vẽ lại */
    if (e.target.dataset && e.target.dataset.mqans != null) { const id = e.target.dataset.mqans, a = (A.mq.read(false).asks || []).find((x) => x.id === id); if (a) dkSet('a:' + id, String(e.target.value).trim() && String(e.target.value).trim() !== String((A.mq.cur(a) || {}).answer || '').trim() ? { v: e.target.value, base: mqAnsBase(a) } : null); }
    if (e.target.dataset && (e.target.dataset.mqn || e.target.dataset.mqhw)) setTimeout(mqNdKeep, 0);
    const t = e.target;
    if (t.id === 'qtr-q') { q = t.value; render(); return; }
    if (t.dataset.mpq != null) { mpQ = t.value; render(); return; } /* đổi chữ tìm thì A.pager tự về trang 1 */
    if (t.dataset.mtd === 'tok') { TEAMDEMO.tok = t.value.trim(); demoDirty = true; const w = root.querySelector('.mt-tokerr'); if (w) w.textContent = mtTokErr(); if (!teamDirty) { teamDirty = true; const sv = root.querySelector('[data-a="mtsave"]'); if (sv) sv.disabled = false; } return; }
    if (t.dataset.mt === 'name' && TEAM && TEAM[+t.dataset.i]) { TEAM[+t.dataset.i].name = t.value; if (!teamDirty) { teamDirty = true; const sv = root.querySelector('[data-a="mtsave"]'); if (sv) sv.disabled = false; } return; }
    if (t.dataset.mqhw && A.mq) { const e = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === t.dataset.id); if (!e) return; const D = mqDraft(e); if (!D.hw) return; const k = t.dataset.mqhw; D.hw[k] = k === 'n' ? Math.max(1, Math.min(30, +t.value || 1)) : t.value; if (k === 't') { const w = ((e.prof || {}).wt || []).find((x) => x[0] === t.value); D.hw.b = w && w[3] && w[2] ? Math.round(w[1] / w[2] * 100) : null; } D.dirty = true; if (k === 't' || t.type === 'date') rerender(); return; }
    if (t.dataset.mqn && A.mq) { const e = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === t.dataset.id); if (!e) return; const D = mqDraft(e), k = t.dataset.mqn; if (k === 'note' || k === 'tip') D[k] = t.value; else { const z = D.docs[+t.dataset.i]; if (z) z[k === 'doc-t' ? 't' : 'u'] = t.value; } if (!D.dirty) { D.dirty = true; const h = t.closest('.mqs-note'), sb = h && h.querySelector('.mqs-autos, [data-a="mqnsave"]'); if (sb) sb.outerHTML = mqSaveBtn(e, D); } if (k === 'note') mqAutoSave(e); return; } /* Lời dặn, link: lưu khi rời ô (change), để học viên không thấy chữ đang gõ dở */
    if (t.dataset.filt != null) { filt[t.dataset.filt] = t.value; const pos = t.selectionStart, id = t.dataset.filt; rerender(); const el = [...document.querySelectorAll('[data-filt]')].find((x) => x.dataset.filt === id); if (el) { el.focus(); el.setSelectionRange(pos, pos); } return; }
    if (!t.dataset.p) return;
    const [key, path] = parseP(t.dataset.p), old = get(key, path);
    let v = t.type === 'checkbox' ? t.checked : t.type === 'datetime-local' ? t.value.replace('T', ' ') : t.value;
    const opt = path.length === 1 && OPTNUM[key + '.' + path[0]];
    if (opt) { const n = A.ebNum(t.value); v = n == null ? '' : n; const m = t.parentElement.querySelector('[data-money]'); if (m) m.outerHTML = ebHint(key, path[0], n); }
    else if (typeof old === 'number') { if (t.value === '' || isNaN(+t.value)) return; v = old < 0 ? +t.value : Math.max(0, +t.value); if (v !== +t.value) { t.value = v; A.toast('Ô này không nhận số âm.', 'warn'); } const m = t.parentElement.querySelector('[data-money]'), pc = t.parentElement.querySelector('[data-pct]'); if (m) m.textContent = A.money(v); if (pc) pc.textContent = Math.round(v * 100) + '%'; }
    set(key, path, v);
    { const pv = t.closest('.qtr-color') && t.closest('.qtr-color').nextElementSibling; if (pv && pv.matches('[data-accprev]')) pv.outerHTML = accPrev(v); }
    if (t.dataset.c != null) { const tx = t.parentElement.querySelector('.qtr-in'); if (tx) tx.value = v; } else if (t.parentElement.classList.contains('qtr-color')) { const c = t.parentElement.querySelector('[data-c]'); if (c && /^#[0-9a-f]{6}$/i.test(v)) c.value = v; }
    if (t.tagName === 'TEXTAREA') { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; }
    markDirty();
    { const pv = document.querySelector(`[data-fpv="${key}"]`); if (pv && FPREVIEW[key]) pv.innerHTML = FPREVIEW[key](); }
  });
  /* Nhớ chỗ con trỏ để nút Chèn biến chèn đúng chỗ đang gõ */
  root.addEventListener('focusout', (e) => { const t = e.target; if (t.matches && t.matches('.qtr-in[data-p]') && t.selectionStart != null) { t.dataset.caret = t.selectionStart; t.dataset.caretEnd = t.selectionEnd; } });
  root.addEventListener('change', (e) => {
    { const t = e.target; if (t && t.dataset && t.dataset.mqn && A.mq) { const ev = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === t.dataset.id); if (ev) mqAutoSave(ev, true); } }
    const t = e.target;
    /* Ghi chú lượt: chèn mẫu lời dặn, thêm tài liệu từ thư viện */
    if ((t.dataset.mqntpl != null || t.dataset.mqnlib != null) && A.mq && t.value !== '') { const ev = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === t.dataset.id); if (!ev) return; const D = mqDraft(ev), C = A.mq.cfg(); if (t.dataset.mqntpl != null) { const s = String((C.noteTpl || [])[+t.value] || ''); D.tip = D.tip ? D.tip.replace(/\s+$/, '') + '\n' + s : s; } else if (t.value === 'link') D.docs.push({ t: '', u: '' }); else { const z = (C.docLib || [])[+t.value]; if (z && !D.docs.some((x) => x.u === z.u)) D.docs.push({ t: z.t || '', u: z.u || '' }); } D.dirty = true; if (t.value !== 'link') mqAutoSave(ev); return rerender(); }
    /* Tài khoản Mentor */
    if (t.dataset.mtd === 'on') { TEAMDEMO.tok = t.checked ? TEAMDEMO0.tok : ''; teamDirty = true; demoDirty = true; return rerender(); }
    if (t.dataset.mtd === 'id') { TEAMDEMO.id = t.value; teamDirty = true; demoDirty = true; return rerender(); }
    if (t.dataset.mt && TEAM) { const m = TEAM[+t.dataset.i]; if (!m) return; const k = t.dataset.mt; if (k === 'on') m.on = t.checked; else if (k === 'name') { m.name = t.value; return; } /* đã ghi lúc gõ; vẽ lại ở đây làm mất cú bấm nút ngay sau khi gõ tên */ else if (k === 'xung') m.xung = t.value === 'cô' ? 'cô' : 'thầy'; else if (k === 'voice') m.voice = t.value === 'nam' ? 'nam' : 'nu'; teamDirty = true; return rerender(); }
    if (t.dataset.mqday != null) { const n = +t.dataset.mqday, D = (Array.isArray(W.MENTOR_ROOM.days) ? W.MENTOR_ROOM.days : []).map(Number).filter((x) => x !== n); if (t.checked) D.push(n); W.MENTOR_ROOM.days = [1, 2, 3, 4, 5, 6, 0].filter((x) => D.includes(x)); markDirty(); return; }
    if (t.dataset.ers) { const L = A.examRegs.all(), r = L.find((x) => x.id === t.dataset.ers); if (r) { r.status = t.value; r.hist = r.hist || []; r.hist.push({ s: t.value, at: Date.now(), note: 'Trung tâm cập nhật' }); A.examRegs.saveAll(L); log('Hồ sơ thi “' + ((r.info || {}).fullName || r.id) + '” → ' + A.REG_STATUS.find((x) => x.id === t.value).name); rerender(); } return; }
    if (t.dataset.cs) { const L = A.consults(), r = L.find((x) => x.id === t.dataset.cs); if (r) { r.status = t.value; A.saveConsults(L); log('Yêu cầu tư vấn của ' + (r.name || r.phone) + ' → ' + CST.find((x) => x[0] === t.value)[1]); rerender(); } return; }
    if (t.dataset.rp) { t.disabled = true; rpSet(t.dataset.rp, t.value).then(() => rerender()); return; }
    if (t.dataset.snd != null && t.files && t.files[0]) {
      const f = t.files[0], inp = t.closest('.qtr-cover').querySelector('[data-p]'), [key, path] = parseP(inp.dataset.p);
      if (f.size > 300 * 1024) { A.toast('File quá lớn (tối đa 300 KB). Cắt ngắn câu gọi hoặc lưu mp3 chất lượng thấp hơn.'); return; }
      const r = new FileReader(); r.onload = () => { set(key, path, String(r.result)); markDirty(); rerender(); A.toast('Đã đặt file ghi âm, bấm Nghe thử rồi Lưu để giữ'); }; r.onerror = () => A.toast('Không đọc được file này'); r.readAsDataURL(f); return;
    }
    if (t.dataset.cover != null && t.files && t.files[0]) {
      const box = t.closest('.qtr-cover'), inp = box.querySelector('[data-p]'), [key, path] = parseP(inp.dataset.p), img = new Image(), url = URL.createObjectURL(t.files[0]);
      const sq = box.dataset.sq === '1';
      img.onload = () => { const W2 = sq ? 320 : 900, H2 = sq ? 320 : 300, cv = document.createElement('canvas'); cv.width = W2; cv.height = H2; const r = Math.max(W2 / img.width, H2 / img.height), w = img.width * r, h = img.height * r; cv.getContext('2d').drawImage(img, (W2 - w) / 2, (H2 - h) / 2, w, h); URL.revokeObjectURL(url); set(key, path, sq ? cv.toDataURL('image/webp', 0.86) : cv.toDataURL('image/jpeg', 0.78)); markDirty(); rerender(); A.toast(sq ? 'Đã đặt ảnh phòng, bấm Lưu để giữ' : 'Đã đặt ảnh bìa, bấm Lưu để giữ'); };
      img.onerror = () => A.toast('Không đọc được ảnh này'); img.src = url; return;
    }
    if (t.dataset.ans) { const [key, path] = parseP(t.dataset.ans); set(key, path, +t.value); markDirty(); return; }
    if (t.dataset.a === 'preview') { localStorage.setItem(PK, t.checked ? '1' : '0'); A.toast(t.checked ? 'App trên máy này sẽ dùng bản nháp' : 'App trên máy này dùng bản đã xuất bản'); return; }
    if (t.dataset.a === 'import' && t.files[0]) {
      const r = new FileReader();
      r.onload = () => { try { const o = JSON.parse(r.result), C = o.content || o, all = Object.keys(C).filter((k) => KEYS.includes(k)), ks = all.filter((k) => ok(k, C[k])), bad = all.filter((k) => !ks.includes(k)); if (!ks.length) throw new Error('empty'); ks.forEach((k) => { W[k] = clone(fill(k, C[k], C)); }); A.toast('Đã nạp ' + ks.length + ' mục. ' + (bad.length ? 'Bỏ qua mục hỏng: ' + bad.map((k) => KEY_NAME[k] || k).join(', ') + '. ' : '') + 'Kiểm tra rồi bấm Lưu thay đổi.', bad.length ? { type: 'warn', long: true } : 'ok'); markDirty(); rerender(); } catch (x) { A.toast('File không đúng định dạng sao lưu.'); } };
      r.readAsText(t.files[0]);
    }
  });
  const dl = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); };
  const log = (what, snapAt) => { const L = readJSON(LK, []), by = String(localStorage.getItem('itts-adm-ten') || '').trim(); L.push(Object.assign({ at: Date.now(), what }, by ? { by } : {}, snapAt ? { snap: snapAt } : {})); try { localStorage.setItem(LK, JSON.stringify(L.slice(-50))); } catch (e) { /* đầy: bỏ dòng nhật ký */ } };
  /* Bản chụp trước mỗi lần lưu, để Lịch sử thay đổi có nút quay về (vòng chấm 7). Giữ 12 bản gần nhất, máy đầy thì bỏ bản cũ trước. Trình soạn buổi học tự lưu liên tục nên 10 phút mới chụp một bản cho cùng các mục */
  /* Chỉ cất phần khác bản đang chạy (pk), dựng lại bằng un: buổi học nặng hơn 1 MB, cất nguyên bản thì đầy bộ nhớ máy */
  const kv = (x) => x && typeof x === 'object', pk = (b, v) => (same(b, v) ? 0 : kv(b) && kv(v) && Array.isArray(b) === Array.isArray(v) && (!Array.isArray(v) || b.length === v.length)
    ? { k: Object.keys(v).reduce((o, i) => { const d = i in b ? pk(b[i], v[i]) : { v: v[i] }; if (d) o[i] = d; return o; }, {}), x: Object.keys(b).filter((i) => !(i in v)) } : { v });
  const un = (b, d) => { if (!d) return clone(b); if ('v' in d) return clone(d.v); const o = clone(b); Object.keys(d.k).forEach((i) => { o[i] = un((b || {})[i], d.k[i]); }); d.x.forEach((i) => { delete o[i]; }); return o; };
  const SK = 'itts-admin-snap', snaps = () => readJSON(SK, []);
  const snap = (ks, what, gap) => { let L = snaps(), id = ks.slice().sort().join('+'); if (gap && L.some((x) => x.id === id && Date.now() - x.at < gap)) return;
    const o = {}; ks.forEach((k) => { o[k] = pk(base(k), saved(k)); }); const at = Date.now(); L = L.concat({ at, id, o }).slice(-12); while (L.length && JSON.stringify(L).length > 8e5) L.shift(); /* chừa chỗ cho chính bản nháp */
    while (L.length) { try { localStorage.setItem(SK, JSON.stringify(L)); break; } catch (e) { L.shift(); } }
    log(what, L.length ? at : 0); return L.length ? at : 0; };
  /* Dòng "đổi gì" trong lịch sử: tối đa 3 ô, giá trị cũ thành giá trị mới */
  const doi = (ks) => { const o = []; let n = 0; const s1 = (v) => { const t = kv(v) ? (Array.isArray(v) ? v.length + ' mục' : 'một mục') : v === '' || v == null ? 'trống' : v === true ? 'bật' : v === false ? 'tắt' : typeof v === 'number' ? v.toLocaleString('vi-VN') : String(v).replace(/<[^>]*>/g, ''); return t.length > 40 ? t.slice(0, 40) + '…' : t; };
    const di = (a, b, d) => { if (same(a, b) || d > 8) return; if (kv(a) && kv(b) && Array.isArray(a) === Array.isArray(b) && (!Array.isArray(a) || a.length === b.length)) { new Set(Object.keys(a).concat(Object.keys(b))).forEach((k) => di(a[k], b[k], d + 1)); return; } n++; if (o.length < 3) o.push('“' + s1(a) + '” thành “' + s1(b) + '”'); };
    ks.forEach((k) => di(saved(k), W[k], 0)); return o.length ? ': ' + o.join(', ') + (n > 3 ? ' và ' + (n - 3) + ' chỗ khác' : '') : ''; };
  function backTo(at) { const x = snaps().find((y) => y.at === at); if (!x) { A.toast('Bản này đã cũ nên máy không còn giữ.', 'warn'); return; }
    if (dirtyKeys().length) { A.toast('Bạn lưu hoặc hoàn tác phần đang sửa trước đã.', 'warn'); return; }
    const ks = Object.keys(x.o).filter((k) => KEYS.includes(k)), ten = ks.map(drName).join(', ');
    A.dialog({ title: 'Quay về bản trước lần lưu này?', html: `<p class="muted">${esc(ten)} trở lại như lúc trước ${esc(dtx(at))}. Những gì sửa ở mục này sau đó cũng mất theo. Đổi ý thì quay về được lần nữa.</p>`, ok: 'Quay về', cancel: 'Giữ nguyên', cls: 'dlg-sm' }).then((ok) => { if (!ok) return;
      const now = {}; ks.forEach((k) => { now[k] = clone(saved(k)); W[k] = un(base(k), x.o[k]); }); snap(ks, 'Quay về bản trước: ' + ten);
      if (!putDraft(ks)) { ks.forEach((k) => { W[k] = now[k]; }); return; } A.toast('Đã quay về bản trước. Học viên thấy sau khi xuất bản.', 'ok'); rerender(); }); }
  /* Giá sửa lệch hơn 30% so với bản đã lưu (thường là gõ thiếu, thừa một số 0): hỏi lại trước khi lưu */
  function giaLech(ks) { const o = [], di = (a, b, ten, k) => { if (a && b && typeof a === 'object' && typeof b === 'object') { Object.keys(b).forEach((x) => di(a[x], b[x], /price/i.test(ten) ? ten : x, x)); return; }
      if (/price/i.test(ten) && +a > 0 && +a !== +b && Math.abs(+b - +a) / +a > 0.3) o.push((k !== ten && isNaN(+k) ? k + ': ' : '') + A.money(+a) + ' thành ' + (+b > 0 ? A.money(+b) : 'trống')); };
    ks.forEach((k) => di(saved(k), W[k], k, k)); return o; }
  function save(chac) {
    const dk = dirtyKeys(); if (!dk.length) return;
    const gl = chac === true ? [] : giaLech(dk); if (gl.length) { A.dialog({ title: 'Giá đổi nhiều, bạn xem lại nhé', html: `<p class="muted">${gl.slice(0, 5).map(esc).join('<br>')}${gl.length > 5 ? '<br>và ' + (gl.length - 5) + ' giá khác' : ''}</p>`, ok: 'Để tôi sửa', cancel: 'Đúng giá này, lưu', cancelV: 'luu', cls: 'dlg-sm' }).then((v) => { if (v === 'luu') save(true); }); return; }
    const ids = []; dk.forEach((k) => { const v = W[k]; if (Array.isArray(v) && v.length && v[0] && v[0].id !== undefined) { const seen = new Set(); v.forEach((o) => { if (seen.has(o.id)) ids.push(KEY_NAME[k] + ': ' + o.id); seen.add(o.id); }); } });
    if (ids.length) { A.dialog({ title: 'Có mã bị trùng', html: `<p class="muted">Mỗi mục cần một mã riêng. Hãy sửa: ${esc(ids.join(', '))}</p>`, ok: 'Để tôi sửa', cls: 'dlg-sm' }); return; }
    const sn = snap(dk, 'Lưu ' + dk.map(drName).join(', ') + doi(dk));
    if (!putDraft(dk)) return;
    A.toast('Đã lưu nháp lúc ' + A.mq.hm(Date.now()) + '. Học viên chưa thấy, bạn xuất bản thì mới hiện.', { type: 'ok', ms: 10000, key: 'luu-nhap', action: sn ? { label: 'Quay về bản trước', fn: () => backTo(sn) } : undefined });
    rerender();
  }
  /* Cho trình soạn trực quan (studio.js): dùng chung bản làm việc W, tự lưu nháp các khóa nó sửa */
  A.adm = {
    W, KEYS, IC, esc, log, rerender: () => render(),
    saveKeys(keys) { const ch = keys.filter((k) => !same(W[k], saved(k))); if (ch.length) snap(ch, 'Sửa ' + ch.map(drName).join(', '), 6e5); return ch.length && !putDraft(ch) ? -1 : ch.length; }, /* -1: chưa lưu được */
    isDraft: (k) => draftKeys().includes(k),
    appUrl: APP_URL,
    /* trang vẽ ở file riêng (orders.js, homework.js, assist.js...) */
    navRedraw, secHref, pwBox, dtx, searchOff, keyIn: () => { teamLoad(true); rpLoad(true); }, demoTok: () => (teamSrc === 'srv' ? TEAMDEMO.tok : null), /* mã dùng thử của Cổng Mentor trên máy chủ; null: chưa đọc được */ get keyHint() { return keyWhy() + ' ' + keyAsk(); }, techWho: () => techWho(), busy: qtrBusy, route: () => route
  };
  /* Mục đang mở không còn (vừa hoàn tác hoặc xóa) thì lùi về mục cha gần nhất */
  const goExisting = () => { const h = toInternal(A.loc.hash); if (h.startsWith('e/')) { const parts = h.slice(2).split('/'), key = parts[0]; let path = dec(parts.slice(1)); while (path.length && get(key, path) === undefined) path = path.slice(0, -1); const to = enc(key, path); if (to !== A.loc.hash) { A.loc.hash = to; return; } } rerender(); };
  root.addEventListener('click', (e) => {
    { const g = e.target.closest('[data-pgr]'); if (g && !g.disabled) { const id = A.pagerGo(g), dir = g.dataset.pgd; rerender(); A.pagerTop(id, dir); return; } } /* thanh chia trang dùng chung (A.pager) */
    const b = e.target.closest('[data-a]'); if (!b || b.tagName === 'INPUT') return;
    const a = b.dataset.a;
    if (a === 'menu') { document.body.classList.toggle('qtr-open'); return; }
    if (a === 'navg') { const g = SECTIONS.find((x) => x.g === b.dataset.g); if (!g) return; if (navOpenG(g)) { if (navOpen === g.g) navOpen = ''; if (navGroup(g)) navShut = g.g; } else { navOpen = g.g; navShut = ''; } try { sessionStorage.setItem('itts-adm-nav', navOpen); } catch (x) { /* riêng tư */ } navRedraw(); return; }
    if (a === 'save') return save();
    if (a === 'admtourreset') { localStorage.removeItem('itts-admtour-state'); A.toast('Đã đặt lại. Mỗi trang sẽ hiện hướng dẫn như lần đầu mở.'); rerender(); return; }
    if (a === 'admtour') { const pg = b.dataset.pg, P = (A.ADMIN_TOUR_PAGES || {})[pg]; if (!P || !A.tour) return; A.loc.hash = P.go(); setTimeout(() => A.tour(pg), 400); return; }
    /* Tên người trong Zoom (bỏ mã lượt) cho chữ xác nhận cạnh nút vừa bấm */
    const zNm = () => { if (b.dataset.name) return mqNm(b.dataset.name); const u = A.mq.zoom.people().find((x) => String(x.id) === String(b.dataset.uid)); return u ? mqNm(u.name) : ''; };
    if (a === 'mqzadmit' && b.dataset.odd) { A.dialog({ title: 'Cho ' + esc(mqNm(b.dataset.name) || 'người này') + ' vào phòng?', html: '<p class="qtr-mute">Người này không có trong hàng chờ (tên không có mã lượt). Chỉ cho vào khi bạn chắc là học viên đang tới lượt.</p>', ok: 'Cho vào', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (ok) A.mq.zoom.admit(+b.dataset.uid).then(() => { A.toast(A.mq.tx('zAdmitted', { name: zNm() }), 'ok'); setTimeout(rerender, 600); }).catch(() => A.toast('Chưa cho vào được', 'err')); }); return; }
    if (a === 'mqzadmit') { A.mq.zoom.admit(+b.dataset.uid).then(() => { A.toast(A.mq.tx('zAdmitted', { name: zNm() }), 'ok'); setTimeout(rerender, 600); }).catch(() => A.toast('Chưa cho vào được', 'err')); return; }
    if (a === 'mqzmute') { A.mq.zoom.mute(+b.dataset.uid).then(() => { A.toast(A.mq.tx('zMuted', { name: zNm() }), 'ok'); setTimeout(rerender, 600); }).catch(() => A.toast('Chưa tắt được mic', 'err')); return; }
    if (a === 'mqzmuteall') { A.mq.zoom.muteAll().then(() => { A.toast(A.mq.tx('zMutedAll'), 'ok'); setTimeout(rerender, 600); }).catch(() => A.toast('Chưa tắt được mic', 'err')); return; }
    if (a === 'mqzexpel') { A.dialog({ title: 'Mời ' + esc(mqNm(b.dataset.name) || 'người này') + ' ra khỏi cuộc họp?', html: '<p class="qtr-mute">Người này rời phòng ngay. Muốn kết thúc lượt trong hàng chờ thì bấm Xong lượt ở thẻ phòng.</p>', ok: 'Mời ra', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (ok) A.mq.zoom.expel(+b.dataset.uid).then(() => { A.toast(A.mq.tx('zExpelled', { name: zNm() }), 'ok'); setTimeout(rerender, 600); }).catch(() => A.toast('Chưa mời ra được', 'err')); }); return; }
    if (a === 'mqzleave') { A.mq.zoom.leave(); if (mqZ.el) mqZ.el.remove(); mqZ = { st: '' }; return rerender(); }
    if (a === 'mpbye') { mqBye = null; render(); const i = root.querySelector('#mp-code'); if (i) i.focus(); return; }
    if (a === 'mqshend') return mqEndTry();
    if (a === 'mqshkeep') { mqShKeep(); mqShSet(null); A.toast(A.mq.tx('mKeepDone'), 'ok'); return; }
    if (a === 'mqlive') {
      if (b.dataset.on !== '1' && !mqAutoWhy && !b.dataset.sure && mqEndAsk()) return mqEndTry();
      const on = b.dataset.on === '1', room = mqHostRoom, nm = PORTAL ? (ME && ME.name) : (document.getElementById('mq-by') || {}).value;
      if (on) { const v = String(nm || '').trim(); if (!v) { A.toast('Nhập tên hiển thị của bạn trước, vd. Thầy Danh', 'warn'); const f = document.getElementById('mq-by'); if (f) f.focus(); return; } localStorage.setItem(A.mq.BYK, v.slice(0, 60)); }
      const why = on ? '' : mqAutoWhy; if (!on) mqShiftMark(why ? { why, at: Date.now() } : null);
      mqAutoWhy = '';
      if (!on) { if (mqZ.st === 'on') { A.mq.zoom.leave(); if (mqZ.el) mqZ.el.remove(); mqZ = { st: '' }; } }
      if (!on) mqByeSum(); A.mq.setLive(room, on).then((res) => { if (res.ok && why) mqAlert(A.mq.tx('mAutoIdle', { time: A.mq.hm(Date.now()), who: A.mq.tx('mAutoYou') }), { long: true, key: 'mq-autoend' }); /* tự kết thúc: báo cả khi đang ở tab khác */ else A.toast(res.ok ? (on ? 'Đã vào trực: phòng mở với học viên' : 'Đã kết thúc ca: phòng tắt với học viên') : res.error || 'Chưa gửi được lên máy chủ, thử lại', res.ok ? 'ok' : { type: 'err', long: true }); if (res.ok && !on && mqOtOut()) return; /* Cổng Mentor: xong ca là đăng xuất, về thẻ nhập mã */ rerender(); });
      return;
    }
    if (a === 'mqzopen') { mqHush(); mqUnlock(); mqZOpen(false); return; }
    if (a === 'mqsnd') { mqUnlock(); setTimeout(() => { if (mqSnd === 'ok') { A.toast('Đã bật âm thanh. App sẽ đổ chuông khi có học viên'); mqPlay(MQ_CHIME); } else A.toast('Trình duyệt vẫn chặn tiếng. Bấm biểu tượng cạnh địa chỉ trang, cho phép Âm thanh rồi thử lại'); }, 600); return; }
    /* Vào trực: máy chủ chọn phòng trống đầu tiên; xin quyền thông báo (để báo khi đang ở tab khác) và tự mở Zoom */
    if (a === 'mqgo') { mqGoLive(b); return; }
    if (a === 'mpgo') { A.loc.hash = b.getAttribute('href').split('#').pop(); mqGoLive(null); return; } /* Tổng quan của Mentor: bấm một lần là vào trực, không phải bấm lại ở trang sau */

    if (a === 'mqkick') {
      const room = b.dataset.room, by = b.dataset.by || 'Mentor', rr = A.mq.rooms().find((x) => x.id === room);
      A.dialog({ title: 'Mời ' + esc(by) + ' ra và khóa tài khoản?', html: `<p class="qtr-mute">${esc(by)} rời ${esc(rr ? A.mq.roomLabel(rr) : room)} ngay và không vào trực lại được. Học viên đang gặp về lại đầu hàng chờ, giữ nguyên thời gian còn lại.</p><p class="qtr-mute">Mã đăng nhập của ${esc(by)} hết vào được ngay, Cổng Mentor của người này tự đăng xuất. Nếu người này đang vào bằng mã dùng thử thì mã dùng thử cũng bị tắt. Mở lại sau: thẻ Tài khoản, bật Đang dùng cho ${esc(by)}; nghi lộ mã thì tạo mã mới.</p>`, ok: 'Mời ra và khóa', cancel: 'Thôi', cls: 'dlg-sm' }).then((ok) => {
        if (!ok) return;
        A.mq.kick(room).then((res) => {
          if (!res || res.ok === false) { A.toast((res && res.error) || 'Chưa gửi được lên máy chủ, thử lại', 'err'); return; }
          if (res.demo) { teamLoad(); const m = (TEAM || []).find((x) => x.name === by); if (m) { m.on = false; localStorage.setItem('itts-mq-team', JSON.stringify(TEAM)); } }
          else teamLoad(true);
          mqKicked = { by, at: Date.now() };
          log('Mentor: mời ' + by + ' ra khỏi ' + (rr ? A.mq.roomLabel(rr) : room) + ' và khóa tài khoản');
          if (!res.demo && !res.locked) mqKicked = null;
          A.toast(res.demo || res.locked ? 'Đã mời ' + by + ' ra và khóa tài khoản' : res.byKey ? 'Đã đóng phòng. Người này vào bằng mật khẩu máy chủ nên không khóa được; muốn chặn thì nhờ người phụ trách kỹ thuật đổi mật khẩu đó' : 'Đã đóng phòng. ' + by + ' không có trong danh sách Tài khoản nên chưa khóa được'); rerender();
        });
      });
      return;
    }
    if (a === 'mqzok') { const u = b.dataset.uid, c0 = A.mq.read(false).list.find((e) => e.room === mqHostRoom && ['in', 'call'].includes(e.status)); if (c0) { mqOkU[u] = c0.id; try { sessionStorage.setItem('itts-mq-oku', JSON.stringify(mqOkU)); } catch (e) { /* bỏ qua */ } } mqOddT[u + 'x'] = 1; A.toast('Đã đánh dấu là học viên, app không mời ra'); return rerender(); }
    if (a === 'mqnext') { const e = A.mq.callNext(b.dataset.room); if (e) A.toast(A.mq.tx('tInvited', { next: mqNm(e.name) }), 'ok'); return rerender(); }
    if (a === 'mqto') { const e = A.mq.callTo(b.dataset.id, b.dataset.room); if (e) A.toast(A.mq.tx('tInvited', { next: mqNm(e.name) }), 'ok'); return rerender(); }
    if (a === 'mqdone') { const xs = A.mq.read(false).list.find((e) => e.room === b.dataset.room && e.status === 'in'); if (xs && mqND[xs.id] && mqND[xs.id].dirty) mqNoteSave(xs, false); }
    if (a === 'mqdone') { if (mqZ.st === 'on' && mqZ.host) { const x0 = A.mq.read(false).list.find((e) => e.room === b.dataset.room && e.status === 'in'), fx = (L) => (x0.zc && A.mq.zoom.byCode(x0.zc, L)) || A.mq.zoom.match(x0.name, L), u0 = x0 ? fx(A.mq.zoom.people()) : null; /* Không mời ra ngay (Zoom sẽ báo học viên bị đuổi): app của học viên tự rời phòng và hiện popup kết thúc lượt. Sau 30 giây vẫn còn trong Zoom (vd. vào bằng app Zoom trên điện thoại) thì mới mời ra */ if (u0) { const uid0 = u0.id; setTimeout(() => { /* chỉ đúng người cũ theo id Zoom ghi lúc bấm (không tìm lại theo tên: dễ trúng người kế tiếp trùng tên), kể cả khi bị Zoom đẩy về phòng chờ; không bao giờ mời ra người đang khớp lượt hiện tại */ const u1 = A.mq.zoom.people().find((u) => u.id === uid0), c1 = A.mq.read(false).list.find((x) => x.room === b.dataset.room && ['in', 'call'].includes(x.status)); if (u1 && !(c1 && ((c1.zc && A.mq.zoom.byCode(c1.zc, [u1])) || mqOkU[u1.id] === c1.id))) A.mq.zoom.expel(u1.id).catch(() => {}); }, 30000); } } const xd = A.mq.read(false).list.find((x) => x.room === b.dataset.room && x.status === 'in'); const e = A.mq.finishRoom(b.dataset.room, !!b.dataset.next, !!b.dataset.brk, !!(xd && mqCurId === xd.id && mqCurSt === 'left')); /* lost: đóng lượt lúc học viên đang vắng, app học viên mở lại sẽ báo lượt gặp sự cố, mời xếp hàng lại */ /* xác nhận cạnh nút vừa bấm: xong lượt của ai, mời ai tiếp */ if (!b.dataset.brk && (xd || (b.dataset.next && e && e.name))) A.toast(A.mq.tx(b.dataset.next && e && e.name ? (xd ? 'tDoneNext' : 'tInvited') : 'tDone', { name: xd ? mqNm(xd.name) : '', next: e && e.name ? mqNm(e.name) : '' }), 'ok'); if (b.dataset.brk) A.toast(A.mq.tx('tBreak', { s: Math.round(A.mq.breakMs() / 1000) }), 'info'); return rerender(); }
    if (a === 'mqgwait') { mqGoneWait = mqSS('gwait', b.dataset.id || ''); return rerender(); }
    if (a === 'mqgend') { /* khối vắng: chỉ đóng đúng lượt này (lượt có thể đã đổi), không mời người kế tiếp; lưu ghi chú đang sửa dở */ const x1 = A.mq.read(false).list.find((z) => z.id === b.dataset.id && z.status === 'in'); if (x1) { if (mqND[x1.id] && mqND[x1.id].dirty) mqNoteSave(x1, false); A.mq.finishRoom(b.dataset.room, false, false, true); A.toast(A.mq.tx('tDone', { name: mqNm(x1.name) }), 'ok'); } mqGoneWait = mqSS('gwait', ''); return rerender(); }
    if (a === 'mqskip') { const id = b.dataset.id, d0 = A.mq.read(false), x = d0.list.find((e) => e.id === id); A.mq.remove(id); if (x) A.mq.callNext(x.room); return rerender(); }
    if (a === 'mqrm') { A.dialog({ title: 'Bỏ học viên khỏi hàng chờ?', html: '<p class="muted">Học viên thấy thông báo lượt đã bị bỏ và có thể xếp hàng lại.</p>', ok: 'Bỏ khỏi hàng', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (ok) { A.mq.remove(b.dataset.id); rerender(); } }); return; }
    if (a === 'mqaf') { mqAsk = b.dataset.f; return rerender(); }
    if (a === 'mqsel') { /* đổi học viên đang xem: ghi chú đang sửa dở của người trước được lưu luôn, không mất */
      const nid = (root.querySelector('.mqs-note') || {}).dataset, d0 = A.mq.read(false), e0 = nid && d0.list.concat(d0.hist).find((z) => z.id === nid.mqnid);
      const saved = !!(e0 && mqND[e0.id] && mqND[e0.id].dirty && mqNoteSave(e0, false));
      /* Bấm một lượt: giữ nguyên chỗ dòng vừa bấm trên màn (trước đây thẻ hồ sơ, thẻ ghi chú đổi cỡ làm danh sách nhảy đi chỗ khác); lần đầu bấm thì tắt dòng gợi ý */
      /* Neo: bấm dòng Hôm nay thì neo thẻ Hôm nay (giữ cả vị trí cuộn bên trong danh sách); bấm Về/Đóng thì neo khung video */
      const rid = b.dataset.id || '', inList = b.classList.contains('mqs-trow');
      const anc = () => root.querySelector(inList ? '.mqs-today' : '.mqh-z'), a0 = anc(), y0 = a0 ? a0.getBoundingClientRect().top : 0, ls0 = inList && a0 ? a0.scrollTop : 0;
      try { localStorage.setItem('itts-mq-thint', '1'); } catch (er) { /* bỏ qua */ }
      const same = rid === mqSel; mqSel = rid; rerender();
      const a1 = anc();
      if (a0 && a1) { if (inList) a1.scrollTop = ls0; let sc = a1.parentElement; while (sc && !(/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight)) sc = sc.parentElement; (sc || document.scrollingElement).scrollTop += a1.getBoundingClientRect().top - y0; }
      /* Bấm một lượt ở Hôm nay (anh 17/12/2026): bong bóng cạnh chỗ bấm "Xem hồ sơ bên dưới" + thẻ Hồ sơ nháy nền nhạt một lần cho thấy đã đổi.
         Nháy bằng Element.animate (không đổi class, nên lần vẽ lại kế tiếp không cắt ngang) */
      const sel = rid && A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === rid), selN = mqNm(sel ? sel.name : (root.querySelector('.mqs-trow.on b') || {}).textContent);
      if (saved) A.toast(A.mq.tx('hSavedSee', { name: mqNm(e0.name), to: selN }), 'ok'); else if (inList && !same) A.toast(A.mq.tx('hSeeBelow', { name: selN }), 'info');
      const st = inList && !same && root.querySelector('.mqs-st'), row = st && root.querySelector('.mqs-trow.on');
      /* Một cột (điện thoại, máy hẹp): thẻ Hồ sơ nằm dưới, thường ngoài màn hình: cuộn tới rồi mới nháy */
      if (st && st.getBoundingClientRect().top > innerHeight - 80) st.scrollIntoView({ block: 'start', behavior: window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (st && st.animate && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { const tint = (row && getComputedStyle(row).getPropertyValue('--vt').trim()) || '#E8F1FD'; try { st.animate([{ backgroundColor: tint }, { backgroundColor: getComputedStyle(st).backgroundColor }], { duration: 1400, easing: 'ease-out' }); } catch (er) { /* bỏ qua */ } }
      return; }
    if (a === 'mqqopen') { mqQOpen = !mqQOpen; return rerender(); }
    if (a === 'mqasks') { const t = document.querySelector('[data-tour-at="mq-asks"]'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (a === 'mqntab') { mqNTab = b.dataset.t; return rerender(); }
    /* Cổng Mentor */
    if (a === 'admlogout') { if (!dirtyKeys().length) { A.auth.logout(); return; } A.dialog({ title: 'Đăng xuất?', html: '<p class="muted">Còn thay đổi chưa lưu. Đăng xuất là mất các thay đổi này.</p>', ok: 'Vẫn đăng xuất', cancel: 'Ở lại', cls: 'dlg-sm' }).then((ok) => { if (ok) A.auth.logout(); }); return; }
    if (a === 'mqpause') { const on = b.dataset.on === '1'; if (!on) mqPzManual = true; b.disabled = true; A.mq.setPause(b.dataset.room, on).then((res) => { A.toast(res.ok ? A.mq.tx(on ? 'tBreak' : 'tResume', { s: Math.round(A.mq.breakMs() / 1000) }) : res.error || 'Chưa gửi được, thử lại', res.ok ? 'info' : 'err'); rerender(); }); return; }
    if (a === 'mqdev') { b.disabled = true; A.mq.devCheck().then(() => rerender()); return; }
    if (a === 'mtvoice') { const m = TEAM && TEAM[+b.dataset.i]; if (m) { try { new Audio(mqVoiceFile(m)).play().catch(() => {}); } catch (e) { /* bỏ qua */ } } return; }
    if (a === 'mqnoti') { b.disabled = true; A.mq.devNoti().then(() => rerender()); return; }
    if (a === 'mptokfill') { const i = root.querySelector('#mp-code'); if (i) { i.value = mpTok(); i.focus(); } return; }
    if (a === 'mplogout') { if (A.mq.hb()) { A.toast('Bạn đang trực. Kết thúc ca rồi mới đăng xuất được.', { type: 'warn', action: { label: 'Tới nút Kết thúc ca', fn: () => { A.loc.hash = secHref('mentorq'); } } }); return; } mqShiftClear(); localStorage.removeItem(A.mq.AKEY); mqDkClear(); ME = null; MESTAT = null; MEISS = []; return render(); }
    if (a === 'mpedit') { mpEdit = mpEdit === b.dataset.id ? '' : b.dataset.id; return rerender(); }
    if (a === 'mpkind') { mpKind = b.dataset.k; return rerender(); }
    if (a === 'mpissue') {
      const text = String((root.querySelector('#mp-itext') || {}).value || '').trim(), room = (root.querySelector('#mp-iroom') || {}).value || '';
      if (text.length < 5) { A.toast('Ghi rõ chuyện gì xảy ra giúp quản trị nhé'); return; }
      if (ME && ME.demo) { const L = readJSON('itts-mp-issues', []); L.push({ id: 'i' + Date.now().toString(36), at: Date.now(), by: ME.name, tid: 'demo', room, kind: mpKind, text, st: 'new' }); localStorage.setItem('itts-mp-issues', JSON.stringify(L.slice(-60))); A.toast('Đã gửi cho quản trị (bản demo)'); return rerender(); }
      b.disabled = true; A.mq.send('issue', { kind: mpKind, room, text }).then((r) => { if (r && r.ok) { A.toast('Đã gửi cho quản trị'); mpLoad(true); } else { b.disabled = false; A.toast((r && r.error) || 'Chưa gửi được, thử lại', 'err'); } }); return;
    }
    /* Admin › Tài khoản Mentor */
    if (/^mt(add|del|code|room|shadd|shdel|save|copy|issdone)$/.test(a)) {
      if (a === 'mtcopy') { (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.v) : Promise.reject()).then(() => A.toast('Đã chép'), () => A.toast('Chép không được, bôi đen để chép')); return; }
      if (a === 'mtissdone') { const id = b.dataset.id, undo = !!b.dataset.undo, by0 = localStorage.getItem('itts-adm-ten') || ''; if (!undo && !by0 && !b.dataset.sure && A.ordAdmin) { A.ordAdmin.askMe('Đã xử lý sự cố này?', 'Sự cố chuyển xuống mục Sự cố đã xử lý, kèm giờ và tên bạn.', 'Đã xử lý').then((ok) => { if (ok) { b.dataset.sure = '1'; b.click(); } }); return; } if (!teamLive()) { TEAMISS.forEach((x) => { if (x.id === id) { x.st = undo ? 'new' : 'done'; x.doneBy = by0 || 'Quản trị'; x.doneAt = Date.now(); } }); localStorage.setItem('itts-mp-issues', JSON.stringify(TEAMISS)); navRedraw(); return rerender(); } A.mq.send('issuedone', Object.assign({ id, by: by0 || 'Quản trị' }, undo ? { undo: '1' } : {})).then((r) => { if (r && r.ok) { log(undo ? 'Mở lại sự cố Mentor báo' : 'Đánh dấu đã xử lý sự cố Mentor báo'); A.toast(undo ? 'Đã mở lại sự cố' : 'Đã xử lý. Xem lại ở mục Sự cố đã xử lý', 'ok'); teamLoad(true); } else A.toast((r && r.error) || 'Chưa lưu được'); }); return; }
      if (!TEAM) return;
      const i = +b.dataset.i, m = TEAM[i];
      if (a === 'mtadd') { TEAM.push({ id: 'm' + Date.now().toString(36), name: '', on: true, rooms: [], shifts: [], hasCode: false }); teamDirty = true; rerender(); const ins = root.querySelectorAll('.mt-name'); if (ins.length) ins[ins.length - 1].focus(); return; }
      if (a === 'mtsave') { if (TEAM.some((x) => !String(x.name || '').trim())) { A.toast('Nhập tên cho mọi Mentor trước khi lưu'); return; } teamSave(); return; }
      if (!m) return;
      if (a === 'mtdel') { A.dialog({ title: 'Xóa Mentor ' + esc(m.name || '') + '?', html: '<p class="qtr-mute">Mã đăng nhập của Mentor này hết dùng ngay sau khi Lưu. Lịch sử lượt và ghi chú vẫn giữ.</p>', ok: 'Xóa', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (ok) { TEAM.splice(i, 1); delete teamCodes[m.id]; teamDirty = true; rerender(); } }); return; }
      if (a === 'mtcode') {
        if (!String(m.name || '').trim()) { A.toast('Nhập tên Mentor trước'); return; }
        const c = newCode(); teamCodes[m.id] = c; teamDirty = true;
        teamSave().then((ok) => { if (!ok) return; const msg = 'Cổng Mentor: ' + portalUrl() + '\nMã đăng nhập: ' + c;
          A.dialog({ title: 'Mã đăng nhập của ' + esc(m.name), html: `<p class="qtr-mute">Bạn gửi riêng cho ${esc(m.name)} qua Zalo hoặc email. Mã chỉ hiện một lần, nếu quên thì bạn tạo mã mới.</p><pre class="mt-code">${esc(msg)}</pre>`, ok: 'Chép và đóng', cancel: 'Đóng', cls: 'dlg-sm' }).then((cp) => { if (cp && navigator.clipboard) navigator.clipboard.writeText(msg).then(() => A.toast('Đã chép mã và link')); }); });
        return;
      }
    }
    if (a === 'mqkey') { const v = (root.querySelector('#mq-key') || {}).value || ''; if (v.length < 8) { A.toast('Mật khẩu máy chủ cần ít nhất 8 ký tự'); return; } localStorage.setItem(A.mq.AKEY, v); localStorage.removeItem('itts-mq-cfgsent'); A.mq.send('admin').then((r) => { A.toast(r && r.ok ? 'Đã lưu, máy chủ nhận mật khẩu' : 'Máy chủ chưa nhận mật khẩu này, kiểm tra lại MENTOR_KEY'); mqCfgSync(); rerender(); }); return; }
    if (a === 'mqping') { A.mq.send('ping').then((r) => { A.toast(!r || !('zoom' in r) ? 'Máy chủ chưa trả lời như máy chủ Hỏi Mentor. Kiểm tra địa chỉ /exec, quyền truy cập "Bất kỳ ai", file mentor.gs và đã triển khai Phiên bản mới chưa' : 'Máy chủ trả lời. Zoom: ' + (r.zoom ? 'đã có khóa' : 'chưa có khóa') + ' · Mật khẩu máy chủ: ' + (r.key ? 'đã đặt' : 'chưa đặt') + (r.rooms ? ' · Phòng Zoom: ' + Object.keys(r.rooms).length : '')); rerender(); }); return; }
    /* Ghi chú lượt: đánh giá nhanh, nhãn, tài liệu, lưu */
    if (a === 'mqhw' || a === 'mqhwx') { /* Giao bài luyện theo dạng câu: mở khối với dạng yếu nhất (hoặc dạng bấm ở gợi ý), hạn 3 ngày */
      const id = b.dataset.id, e = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === id); if (!e) return;
      const D = mqDraft(e);
      if (a === 'mqhwx') { D.hw = null; D.hwEdit = false; if (e.hw) { mqNoteSave(e, false); A.toast('Đã bỏ bài luyện'); } rerender(); return; }
      else { const W = mqWeakest(e.prof), t = b.dataset.t || (W && W[0]) || Object.keys(MQT())[0], w = ((e.prof || {}).wt || []).find((x) => x[0] === t), due = A.dayKey(new Date(Date.now() + 3 * 864e5));
        D.hw = Object.assign({ n: Math.min(10, mqTypeAvail(t) || 10), due, msg: '' }, D.hw || {}, { t, b: w && w[3] && w[2] ? Math.round(w[1] / w[2] * 100) : null }); }
      D.dirty = true; D.hwEdit = true; rerender(); return; /* không tự cuộn trang: thầy đang nhìn video */
    }
    /* Giao luôn (1 chạm từ dạng yếu, hoặc nút Giao bài / Lưu bài đã sửa): lưu ngay, học viên thấy ngay trong app */
    if (a === 'mqhwgo' || a === 'mqhwedit') {
      const id = b.dataset.id, e = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === id); if (!e) return;
      const D = mqDraft(e);
      if (a === 'mqhwedit') { D.hwEdit = true; rerender(); return; }
      if (b.dataset.t) { const t = b.dataset.t, w = ((e.prof || {}).wt || []).find((x) => x[0] === t); D.hw = { t, n: Math.min(10, mqTypeAvail(t) || 10), due: A.dayKey(new Date(Date.now() + 3 * 864e5)), msg: '', b: w && w[3] && w[2] ? Math.round(w[1] / w[2] * 100) : null }; }
      if (!D.hw) return;
      D.hwEdit = false; if (mqNoteSave(e, false)) A.toast('Đã giao ' + (+D.hw.n) + ' câu ' + ((MQT()[D.hw.t] || {}).name || D.hw.t) + '. Học viên thấy ngay trong app'); rerender(); return;
    }
    if (/^mqn(rate|tag|doc|docrm|save)$/.test(a)) setTimeout(mqNdKeep, 0);
    if (/^mqn(rate|tag|doc|docrm|save)$/.test(a)) {
      const id = b.dataset.id, e = A.mq.read(false).list.concat(A.mq.read(false).hist).find((z) => z.id === id); if (!e) return;
      const D = mqDraft(e);
      if (a === 'mqnrate') { D.rate = D.rate === +b.dataset.n ? 0 : +b.dataset.n; D.dirty = true; }
      if (a === 'mqntag') { const g = b.dataset.tag; D.tags = D.tags.includes(g) ? D.tags.filter((z) => z !== g) : D.tags.concat(g); D.dirty = true; }
      if (a === 'mqndoc') { D.docs.push({ t: '', u: '' }); D.dirty = true; }
      if (a === 'mqndocrm') { D.docs.splice(+b.dataset.i, 1); D.dirty = true; }
      if (a === 'mqnsave') mqNoteSave(e, true);
      if (a === 'mqnrate' || a === 'mqntag' || a === 'mqndocrm') mqAutoSave(e, true);
      return rerender();
    }
    if (a === 'mqroomset') {
      const rid = b.dataset.room, r = A.mq.roomsAll ? A.mq.roomsAll().find((x) => x.id === rid) : null, V = { 'mqr-num': '', 'mqr-pw': '', 'mqr-url': '' };
      const onIn = (ev) => { if (ev.target.id in V) V[ev.target.id] = ev.target.value; }; document.addEventListener('input', onIn);
      A.dialog({ title: 'Nối phòng Zoom cho ' + esc((r && r.name) || rid), cls: 'dlg-sm', ok: 'Lưu', cancel: 'Hủy',
        html: `<p class="muted">Chép từ cuộc họp Zoom của phòng này (tạo trong tài khoản Zoom của trung tâm). Lưu xong học viên thấy phòng ngay, không cần sửa Apps Script.</p>
          <div class="stack" style="gap:10px;text-align:left"><label class="qtr-f"><span>Số phòng họp (Meeting ID)</span><input id="mqr-num" class="qtr-in" inputmode="numeric" placeholder="Ví dụ: 812 3456 7890"></label>
          <label class="qtr-f"><span>Mật mã (Passcode)</span><input id="mqr-pw" class="qtr-in" autocomplete="off"></label>
          <label class="qtr-f"><span>Link mời</span><input id="mqr-url" class="qtr-in" placeholder="https://us06web.zoom.us/j/..."></label></div>` })
        .then((ok) => {
          document.removeEventListener('input', onIn); if (!ok) return;
          A.mq.roomSet(rid, { num: V['mqr-num'], pw: V['mqr-pw'], url: V['mqr-url'].trim() }).then((res) => {
            if (!res || !res.ok) { A.toast((res && res.error) || 'Chưa lưu được, thử lại sau', 'err'); return; }
            log('Nối phòng Zoom cho ' + rid); A.mq.poll(true);
            A.toast(res.room && res.room.acct === 'other' ? 'Đã lưu. Lưu ý: phòng này không thuộc tài khoản Zoom của trung tâm nên Mentor chưa vào được vai chủ trì trong trang.' : 'Đã nối phòng Zoom, học viên thấy phòng này ngay');
            setTimeout(rerender, 800);
          });
        });
      return;
    }
    if (a === 'mqcred') {
      const id = b.dataset.id, e = A.mq.read(false).list.concat(A.mq.read(false).hist).find((x) => x.id === id) || {}, V = { 'mqc-n': '1', 'mqc-why': '', 'mqc-by': mqCredBy };
      const onIn = (ev) => { if (ev.target.id in V) V[ev.target.id] = ev.target.value; }; document.addEventListener('input', onIn);
      A.dialog({ title: 'Cộng bù ngày Mentor cho ' + esc(e.name || 'học viên') + '?', cls: 'dlg-sm', ok: 'Cộng bù', cancel: 'Hủy',
        html: `<p class="muted">Ghi nhận sai sót của lượt này (Zoom lỗi, mentor vắng, trừ nhầm...). Học viên được cộng lại ngày và thấy lý do trong trang Hỏi Mentor.</p>
          <div class="stack" style="gap:10px;text-align:left"><label class="qtr-f"><span>Số buổi cộng</span><input id="mqc-n" class="qtr-in" type="number" min="1" max="10" value="1"></label>
          <label class="qtr-f"><span>Lý do</span><textarea id="mqc-why" class="qtr-in" rows="2" placeholder="Ví dụ: Zoom rớt mạng, học viên chưa hỏi xong"></textarea></label>
          <label class="qtr-f"><span>Người cộng</span><input id="mqc-by" class="qtr-in" value="${esc(mqCredBy)}" placeholder="Tên của bạn"></label></div>` })
        .then((ok) => {
          document.removeEventListener('input', onIn); const g = (k) => V[k] || '';
          if (!ok) return; const why = g('mqc-why').trim(), by = g('mqc-by').trim();
          if (!why || !by) { A.toast('Ghi lý do và người cộng để học viên và trung tâm đối chiếu', 'warn'); return; }
          mqCredBy = by; localStorage.setItem(A.mq.BYK, by);
          A.mq.credit(id, +g('mqc-n') || 1, why, by); log('Cộng bù ngày Mentor cho ' + (e.name || id)); A.toast('Đã cộng bù, học viên thấy trong trang Hỏi Mentor'); rerender();
        });
      return;
    }
    if (a === 'mqans') { const t = root.querySelector(`[data-mqans="${CSS.escape(b.dataset.id)}"]`), v = t ? t.value.trim() : ''; if (!v) { A.toast('Gõ câu trả lời trước khi gửi', 'warn'); return; } delete mqAnsD[b.dataset.id]; dkSet('a:' + b.dataset.id, null); A.mq.answer(b.dataset.id, v, 'Mentor'); log('Trả lời câu hỏi Mentor'); (A.mq.api() ? A.mq.sent() : Promise.resolve(true)).then((ok) => { A.toast(ok ? 'Đã gửi trả lời, học viên thấy ngay trong app' : 'Câu này chưa gửi được: có thể Mentor khác vừa trả lời rồi. Bạn xem lại danh sách nhé.', ok ? 'ok' : 'warn'); }); return rerender(); }
    if (a === 'csf') { csFilter = b.dataset.f; return rerender(); }
    if (a === 'csdel') { A.dialog({ title: 'Xóa yêu cầu này?', html: '<p class="muted">Không hoàn tác được.</p>', ok: 'Xóa', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (ok) { A.saveConsults(A.consults().filter((x) => x.id !== b.dataset.id)); rerender(); } }); return; }
    if (a === 'rpreload') { rpLoad(true); return rerender(); }
    if (a === 'rpf') { rpFilter = b.dataset.f; return rerender(); }
    if (a === 'erf') { erFilter = b.dataset.f; return rerender(); }
    if (a === 'erid') { erShowId = !erShowId; return rerender(); }
    if (a === 'erimg') { A.dialog({ title: b.dataset.t, html: `<img src="${b.querySelector('img').src}" alt="" style="max-width:100%;border-radius:10px">`, ok: 'Đóng', cls: 'dlg-md' }); return; }
    if (a === 'ersave' || a === 'erstep') { erSave(b); return; }
    if (a === 'erdel') { A.dialog({ title: 'Xóa hồ sơ này?', html: '<p class="muted">Xóa toàn bộ thông tin và ảnh giấy tờ của hồ sơ khỏi trình duyệt. Không hoàn tác được.</p>', ok: 'Xóa', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (ok) { A.examRegs.saveAll(A.examRegs.all().filter((x) => x.id !== b.dataset.id)); log('Xóa hồ sơ thi ' + b.dataset.id); A.loc.hash = secHref('examregs'); } }); return; }
    if (a === 'togcode') { const inp = b.closest('.qtr-f').querySelector('.qtr-in[data-p]'); if (!inp) return; let L = inp.value.split(',').map((x) => x.trim()).filter(Boolean); const c = b.dataset.c; L = L.includes(c) ? L.filter((x) => x !== c) : L.concat(c); inp.value = L.join(', '); b.setAttribute('aria-pressed', L.includes(c)); inp.dispatchEvent(new Event('input', { bubbles: true })); return; }
    if (a === 'insvar' || a === 'setnum') { const inp = b.closest('.qtr-f').querySelector('.qtr-in[data-p]'); if (!inp) return;
      if (a === 'setnum') { inp.value = b.dataset.n; b.parentElement.querySelectorAll('.qtr-var').forEach((x) => { const on = x === b; x.setAttribute('aria-pressed', on); }); }
      else { const v = b.dataset.v, st = inp.dataset.caret != null ? Math.min(+inp.dataset.caret, inp.value.length) : inp.value.length, en = inp.dataset.caretEnd != null ? Math.min(+inp.dataset.caretEnd, inp.value.length) : st; inp.value = inp.value.slice(0, st) + v + inp.value.slice(en); inp.focus(); inp.setSelectionRange(st + v.length, st + v.length); }
      inp.dispatchEvent(new Event('input', { bubbles: true })); return; }
    if (a === 'sndtry') { const box = b.closest('.qtr-cover'), v = box.querySelector('[data-p]').value.trim() || box.dataset.src || box.dataset.def; try { const au = new Audio(v); au.play().catch(() => A.toast('Không phát được file này. Kiểm tra lại link hoặc tải file mp3 khác.')); } catch (e) { A.toast('Không phát được file này'); } return; }
    if (a === 'sndclear') { const inp = b.closest('.qtr-cover').querySelector('[data-p]'), [key, path] = parseP(inp.dataset.p); set(key, path, ''); markDirty(); rerender(); return; }
    if (a === 'cvclear') { const inp = b.closest('.qtr-cover').querySelector('[data-p]'), [key, path] = parseP(inp.dataset.p); set(key, path, ''); markDirty(); rerender(); return; }
    if (a === 'rpdel') { A.dialog({ title: 'Xóa phản ánh này?', html: '<p class="muted">Không hoàn tác được.</p>', ok: 'Xóa', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; const id = b.dataset.id, r = rpAll().find((x) => x.id === id), loc = () => { A.saveReports(A.reports().filter((x) => x.id !== id)); navRedraw(); rerender(); }; if (!r || !r._s) return loc(); rpSend('rpdel', { id }).then((z) => { if (!z.ok && z.error !== 'id') { A.toast('Chưa xóa được trên máy chủ. Bạn thử lại nhé.', { type: 'warn' }); return; } RP.list = RP.list.filter((x) => x.id !== id); loc(); }); }); return; }
    if (a === 'revert') { const dk0 = dirtyKeys(); dk0.forEach((k) => { W[k] = clone(saved(k)); }); admStash(dk0); A.toast('Đã hoàn tác các thay đổi chưa lưu'); return goExisting(); }
    if (a === 'reset') { A.dialog({ title: 'Đưa về nội dung gốc?', html: `<p class="muted">${esc(KEY_NAME[b.dataset.k])} sẽ quay về nội dung gốc trong code. Bạn vẫn cần bấm Lưu thay đổi.</p>`, ok: 'Đưa về gốc', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (ok) { W[b.dataset.k] = clone(DEF[b.dataset.k]); rerender(); } }); return; }
    if (a === 'dlpub' && A.studio && A.studio.errors().length && !b.dataset.force) { A.studio.blockPublish(b); return; }
    if (a === 'dlpub') { const m = merged(); dl('content-data.js', '/* Nội dung đã xuất bản từ trang quản trị The Tutors · ' + new Date().toLocaleString('vi-VN') + ' */\nwindow.ITTS_CONTENT = ' + JSON.stringify(m) + ';\n', 'text/javascript'); log('Tải file xuất bản (cả ' + nKeys(m) + ' mục khác bản gốc)'); A.toast('Đã tải file content-data.js về máy. Học viên chưa thấy cho tới khi file được đưa lên app.', { type: 'info', long: true }); return; }
    if (a === 'markpub') { A.dialog({ title: 'Đánh dấu đã xuất bản?', html: '<p class="muted">Chỉ bấm khi file nội dung đã được đưa lên app. Nút này không tự gửi nội dung cho học viên, chỉ tắt lời nhắc bản nháp trên máy này.</p>', ok: 'File đã lên app', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; Object.assign(PUB, merged()); localStorage.setItem('itts-admin-pub', JSON.stringify(A.draftPack(PUB))); DRAFT = {}; localStorage.setItem(DK, '{}'); log('Đánh dấu đã xuất bản'); rpAll().filter((r) => r.status === 'pub').reduce((p, r) => p.then(() => rpSet(r.id, 'fixed')), Promise.resolve()); /* bản sửa đã tới học viên */ A.toast('Đã ghi nhận. Khoảng 10 phút sau khi app được đăng lại, học viên mở app là thấy.', { type: 'ok', long: true }); rerender(); }); return; }
    if (a === 'backup') { dl('the-tutors-noi-dung-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify({ app: 'the-tutors', at: new Date().toISOString(), content: merged() }, null, 1), 'application/json'); return; }
    if (a === 'backto') { backTo(+b.dataset.at); return; }
    if (a === 'dropdraft') { A.dialog({ title: 'Bỏ toàn bộ bản nháp?', html: '<p class="muted">Mọi thay đổi chưa xuất bản sẽ mất. Không hoàn tác được.</p>', ok: 'Bỏ bản nháp', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; DRAFT = {}; localStorage.setItem(DK, '{}'); KEYS.forEach((k) => { W[k] = clone(saved(k)); }); log('Bỏ toàn bộ bản nháp'); rerender(); }); return; }
    const c = ctx(b); if (!c) return;
    const [key, path] = c, arr = get(key, path);
    const i = +b.dataset.i;
    if (a === 'add') {
      if (Array.isArray(arr)) {
        let item;
        if (b.dataset.t) item = b.dataset.t === 'number' ? 0 : '';
        else { const from = b.dataset.from != null ? arr.find((r) => r && (r.kind === b.dataset.from || r.skill === b.dataset.from)) : arr[0]; item = from !== undefined ? blank(from) : ''; if (item && item.id !== undefined) item.id = uniqId(arr, (from && from.id) || 'moi'); if (item && item.no !== undefined && typeof item.no === 'number') item.no = arr.length + 1; }
        delete filt[fid(key, path)]; arr.push(item); A.pagerSet(fid(key, path), 1e9); rerender(); /* bảng chia trang: mở trang cuối để thấy mục vừa thêm */
        if (!isScalar(item) && !(Array.isArray(item) && item.every(isScalar) && item.length <= 4)) A.loc.hash = enc(key, path.concat(arr.length - 1));
        else { const li = document.querySelectorAll(`[data-key="${key}"] .qtr-li .qtr-in, [data-key="${key}"] tbody tr:last-child .qtr-in`); const last = li[li.length - 1]; if (last) last.focus(); }
      }
      return;
    }
    if (a === 'up' || a === 'down') { const j = a === 'up' ? i - 1 : i + 1; [arr[i], arr[j]] = [arr[j], arr[i]]; if (!filt[fid(key, path)]) A.pagerSet(fid(key, path), Math.floor(j / A.pagerPer(true))); return rerender(); } /* dời qua mép trang thì theo mục sang trang kia */
    if (a === 'dup') { const cp = clone(arr[i]); if (cp && cp.id !== undefined) cp.id = uniqId(arr, cp.id); arr.splice(i + 1, 0, cp); if (b.dataset.go) A.loc.hash = enc(key, path.concat(i + 1)); else rerender(); return; }
    if (a === 'del') {
      const name = titleOf(arr[i], i);
      A.dialog({ title: 'Xóa mục này?', html: `<p class="muted">“${esc(name)}” sẽ bị xóa khỏi bản làm việc. Bạn vẫn có thể bấm Hoàn tác trước khi lưu.</p>`, ok: 'Xóa', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; arr.splice(i, 1); if (b.dataset.go) A.loc.hash = enc(key, path); else rerender(); });
      return;
    }
    if (a === 'delkey') { const k = b.dataset.k; A.dialog({ title: 'Xóa mục này?', html: `<p class="muted">“${esc(keyLabel(key, path, k))}” sẽ bị xóa khỏi bản làm việc.</p>`, ok: 'Xóa', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (ok) { delete arr[k]; rerender(); } }); return; }
    if (a === 'addkey') {
      const inp = b.parentElement.querySelector('[data-newkey]'), k = (inp.value || '').trim();
      if (!k) { inp.focus(); return; } if (k in arr) { A.toast('Khóa này đã có'); return; }
      const vals = Object.values(arr); arr[k] = vals.length ? blank(vals[0]) : ''; rerender();
    }
  });
  root.addEventListener('click', (e) => { const a = e.target.closest('a[data-hl]'); if (a) { hlText = a.dataset.hl; q = ''; if (/^#\/(noi-dung-buoi|lo-trinh-buoi|de-luyen-tap|de-thi-thu|soan)/.test(a.getAttribute('href') || '')) try { sessionStorage.setItem('st-find', a.dataset.hl); } catch (er) { /* bỏ qua */ } } }, true);
  /* Phần sửa chưa bấm Lưu: không hỏi "Tải lại trang?" nữa (anh 17/12/2026), tự giữ trên máy rồi khôi phục khi mở lại; chỉ hỏi khi máy hết chỗ lưu */
  window.addEventListener('beforeunload', (e) => { if (!admStash() || (!ADM_ON && dirtyKeys().length && !EMBED)) { e.preventDefault(); e.returnValue = ''; } });
  addEventListener('pagehide', admStash); /* iPhone, iPad không có beforeunload */
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); save(); } if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName)) { e.preventDefault(); const i = document.getElementById('qtr-q'); if (i) i.focus(); } });
  /* ---------------- Nối hai chiều với app (Sửa trực tiếp tại giao diện, liveedit.js) ----------------
     - App bấm "Chọn chỗ để sửa" → ngăn soạn mở mục, nhận itts-adm-focus { p: 'KHÓA:[đường dẫn]', text } → tới đúng ô, tô sáng.
     - Bấm chữ trên app khi ngăn đang mở (itts-pv-click) → tìm ô có chữ đó.
     - Focus một ô trong ngăn → app tô sáng chỗ hiện chữ đó (itts-pv-hl).
     - Trang quản trị đầy đủ: ô đang focus có nút "Xem trên app" mở app đúng trang và tô sáng chữ đó (?hl=). */
  const nrm2 = (t) => String(t || '').toLowerCase().replace(/[*_`]+/g, ' ').replace(/\s+/g, ' ').trim();
  const lit2 = (t) => String(t || '').split(/\{[\w.]+\}/).map((x) => x.trim()).sort((a, b) => b.length - a.length)[0] || '';
  const FIELDS = '.qtr-content input[data-p]:not([type=checkbox]):not([type=radio]):not([type=color]):not([type=file]), .qtr-content textarea[data-p], .qtr-content select[data-p]';
  function goTo(el) {
    let h = el.closest('[hidden]'); while (h) { h.hidden = false; h = h.parentElement && h.parentElement.closest('[hidden]'); }
    let d = el.closest('details'); while (d) { d.open = true; d = d.parentElement && d.parentElement.closest('details'); }
    el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.focus({ preventScroll: true });
    const box = el.closest('.qtr-f, .qtr-li') || el; box.classList.remove('qtr-flash'); void box.offsetWidth; box.classList.add('qtr-flash');
  }
  function fieldByText(texts) {
    const F = [...document.querySelectorAll(FIELDS)].map((el) => ({ el, v: nrm2(el.value) })).filter((f) => f.v.length >= 2);
    for (const raw of texts) {
      const c = nrm2(raw); if (c.length < 2) continue;
      let f = F.find((x) => x.v === c); if (f) return f.el;
      f = F.filter((x) => x.v.length >= 4 && c.includes(x.v)).sort((a, b) => b.v.length - a.v.length)[0]; if (f && f.v.length >= c.length * 0.5) return f.el;
      f = F.filter((x) => c.length >= 4 && x.v.includes(c)).sort((a, b) => a.v.length - b.v.length)[0]; if (f) return f.el;
      const L = nrm2(lit2(raw)); if (L.length >= 6) { f = F.find((x) => x.v.includes(L)); if (f) return f.el; }
    }
    return null;
  }
  window.addEventListener('message', (e) => {
    if (!EMBED || e.origin !== location.origin || e.source !== window.parent || document.body.classList.contains('st-on')) return;
    const m = e.data || {};
    if (m.type === 'itts-adm-focus') { const t = () => { const el = (m.p && [...document.querySelectorAll('[data-p]')].find((x) => x.dataset.p === m.p && !x.matches('[type=color]'))) || fieldByText([m.text]); if (el) goTo(el); return !!el; }; if (!t()) setTimeout(t, 400); }
    if (m.type === 'itts-pv-click' && Array.isArray(m.texts)) { const el = fieldByText(m.texts); if (el) goTo(el); }
  });
  /* Nút Mở app: mở đúng màn của mục đang sửa (ô vừa bấm, không thì ô đầu trang); trang không sửa nội dung thì mở Trang chủ */
  const openHref = (from) => { const el = (from && from.closest && from.closest('#qtr-content [data-p]')) || document.querySelector('#qtr-content [data-p]'); if (!A.editRoute) return ''; const R = route.split('/');
    if (!el) return R[0] === 'courses' && R[1] ? '#/khoa-hoc/' + R[1] : R[0] === 'modhub' && R[1] ? A.editRoute('MODULES', [R[1]]) : R[0] === 'e' && !(A.EDIT_NOAPP || []).includes(R[1]) ? A.editRoute(R[1], dec(R.slice(2))) : '';
    const [key, path] = parseP(el.dataset.p); return (A.EDIT_NOAPP || []).includes(key) ? '' : A.editRoute(key, path, null); };
  if (!APP_URL) ['pointerdown', 'focusin'].forEach((ev) => document.addEventListener(ev, (e) => { const a = e.target.closest && e.target.closest('a[data-tour-at="openapp"]'); if (a) a.href = 'index.html' + openHref(ev === 'focusin' ? e.relatedTarget : document.activeElement); }, true));
  let hlT2 = null;
  document.addEventListener('focusin', (e) => {
    const el = e.target; if (!el.matches || !el.matches(FIELDS)) return;
    if (EMBED) { clearTimeout(hlT2); hlT2 = setTimeout(() => { try { window.parent.postMessage({ type: 'itts-pv-hl', text: el.tagName === 'SELECT' ? '' : el.value }, location.origin); } catch (er) { /* bỏ qua */ } }, 60); return; }
    const box = el.closest('.qtr-f, .qtr-li'); if (!box || box.querySelector('.qtr-seeapp') || !A.editRoute) return;
    document.querySelectorAll('.qtr-seeapp').forEach((x) => x.remove());
    const [key, path] = parseP(el.dataset.p); if ((A.EDIT_NOAPP || []).includes(key)) return;
    const item = key === 'UI_EDITS' && path.length > 1 ? get(key, path.slice(0, 2)) : null;
    const a = document.createElement('a'); a.className = 'qtr-btn ghost sm qtr-seeapp'; a.target = '_blank'; a.rel = 'noopener';
    a.title = 'Mở app ở trang có chỗ này và tô sáng chữ đang sửa'; a.innerHTML = IC.ext + ' Xem trên app';
    a.addEventListener('mousedown', () => { const v = item && item.to ? item.to : el.tagName === 'SELECT' ? '' : el.value, base = APP_URL || window.ITTS_PREVIEW_URL || 'index.html'; a.href = base + (v && !/^data:/.test(v) && v.length < 400 ? (base.includes('?') ? '&' : '?') + 'hl=' + encodeURIComponent(v) : '') + (APP_URL ? '' : A.editRoute(key, path, item)); });
    a.href = (APP_URL || 'index.html') + (APP_URL ? '' : A.editRoute(key, path, item));
    box.appendChild(a);
  });
  render();
  /* Tổng quan tự cập nhật người chờ Mentor, tin nhắn, sự cố khi đang mở */
  /* Số đỏ trên menu tự cập nhật mỗi phút: sự cố Mentor báo, phản ánh (đơn chuyển khoản tự tải ở orders.js, hàng chờ Mentor theo nhịp máy chủ) */
  if (!PORTAL && !EMBED) { setTimeout(() => { teamLoad(); rpLoad(); }, 1500); setInterval(() => { if (document.hidden || (A.auth && !A.auth.isAdmin)) return; teamLoad(true, true); rpLoad(true); navRedraw(); }, 60000); }
  root.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.qtr-res a, .qtr-ph a') && q) searchOff(); });
  if (!PORTAL && A.mq) { let k0 = ''; A.mq.onSync(() => { const k = mqN('wait') + '|' + mqN('ask'); if (k !== k0) { k0 = k; if (route === 'dash') rerender(); } }); setInterval(() => { if (route === 'dash' && !document.hidden) teamLoad(); }, 30000); }
  if (!PORTAL) setTimeout(() => teamLoad(), 300); /* số đỏ Sự cố Mentor báo hiện ngay trên menu, không cần mở trang Mentor trước */
})(window.App);
