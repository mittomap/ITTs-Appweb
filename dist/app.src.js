
;/* src/js/util.js */
/* Tiện ích dùng chung: escape, icon, linh vật, đọc to (Text-to-Speech) */
window.App = window.App || {};
(function (A) {
  /* Lối vào trang quản trị trên giao diện học viên, chỉ để test. Khi phát hành: đặt false (hoặc thêm window.ITTS_HIDE_ADMIN=true trong content-data.js). */
  A.SHOW_ADMIN_LINK = !window.ITTS_HIDE_ADMIN && true;
  A.esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  A.norm = (x) => String(x).trim().toLowerCase().replace(/[’']/g, "'").replace(/[.?!,]/g, '').replace(/\s+/g, ' ');
  A.fmt = (n) => Math.floor(n / 60) + ':' + String(Math.max(0, n) % 60).padStart(2, '0');
  A.words = (t) => (String(t).trim().match(/[A-Za-zÀ-ỹ0-9’'-]+/g) || []).length;
  /* Ngày theo giờ máy của học viên (không dùng giờ UTC, kẻo ở Việt Nam 0h–7h sáng vẫn bị tính là hôm trước) */
  A.dayKey = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  A.today = () => A.dayKey(new Date());

  const svg = (d, s = 20, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  A.icon = {
    home: (s) => svg('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>', s),
    book: (s) => svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>', s),
    test: (s) => svg('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>', s),
    chart: (s) => svg('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', s),
    user: (s) => svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', s),
    back: (s = 16) => svg('<path d="M19 12H5M12 19l-7-7 7-7"/>', s),
    next: (s = 18) => svg('<path d="M9 18l6-6-6-6"/>', s),
    grid: (s = 20) => svg('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M17.5 14v7M14 17.5h7"/>', s),
    cart: (s = 18) => svg('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L22 8H6.2"/>', s),
    timer: (s = 18) => svg('<circle cx="12" cy="14" r="8"/><path d="M12 10v4l2.5 2M9 2h6M12 2v4M19 7l1.5-1.5"/>', s),
    clock: (s = 18) => svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', s),
    ear: (s) => svg('<path d="M6 8.5a6 6 0 1 1 12 0c0 3.5-3 4.5-3 7.5a3 3 0 0 1-6 0"/><path d="M9 9a3 3 0 0 1 6 0"/>', s),
    read: (s) => svg('<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>', s),
    cards: (s) => svg('<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>', s),
    pen: (s) => svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', s),
    mic: (s = 18) => svg('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>', s),
    chat: (s = 24) => svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', s),
    bulb: (s = 18) => svg('<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>', s),
    check: (s = 18) => svg('<path d="M5 12l5 5L20 7"/>', s),
    redo: (s = 18) => svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', s),
    circle: (s = 18) => svg('<circle cx="12" cy="12" r="8"/>', s),
    x: (s = 18) => svg('<path d="M18 6L6 18M6 6l12 12"/>', s),
    plus: (s = 18) => svg('<path d="M12 5v14M5 12h14"/>', s),
    mentor: (s = 18) => svg('<circle cx="8" cy="7" r="3"/><path d="M2 20c.8-3.5 3.2-5.5 6-5.5s5.2 2 6 5.5"/><path d="M13 4h8v8h-5"/>', s),
    shield: (s = 18) => svg('<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>', s),
    sparkle: (s = 18) => svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>', s),
    keyboard: (s = 18) => svg('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>', s),
    headphones: (s = 18) => svg('<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>', s),
    image: (s = 18) => svg('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>', s),
    reg: (s = 20) => svg('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h3"/><path d="M13.5 16.5l1.8 1.8 3.2-3.3"/>', s),
    cap: (s = 18) => svg('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>', s),
    flameO: (s = 18) => svg('<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5.5 1-8.5z"/>', s),
    boltO: (s = 18) => svg('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', s),
    quote: (s = 18) => svg('<path d="M4 7h6v6H6a2 2 0 0 1-2-2zM14 7h6v6h-4a2 2 0 0 1-2-2z"/><path d="M10 13c0 3-1.5 4.5-4 5M20 13c0 3-1.5 4.5-4 5"/>', s),
    play: (s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>`,
    stop: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
    gear: (s = 18) => svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>', s),
    lock: (s = 16) => svg('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', s),
    flame: (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z"/></svg>`,
    bolt: (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>`
  };

  A.skillMeta = {
    listening: { name: 'Nghe', en: 'Listening', icon: 'ear', tag: 't-blu', color: '#1D4ED8', tint: 'var(--bluT)' },
    reading: { name: 'Đọc', en: 'Reading', icon: 'read', tag: 't-pur', color: '#5B2DB3', tint: 'var(--purT)' },
    writing: { name: 'Viết', en: 'Writing', icon: 'pen', tag: 't-amb', color: '#B26A00', tint: 'var(--ambT)' },
    speaking: { name: 'Nói', en: 'Speaking', icon: 'mic', tag: 't-red', color: '#E11D2A', tint: 'var(--redT)' }
  };

  /* Linh vật quả cam (giữ từ thiết kế gốc) */
  A.cam = (mood, sz = 56) => `<svg class="mascot" width="${sz}" height="${sz}" viewBox="0 0 56 56" aria-hidden="true" style="flex:none"><ellipse cx="28" cy="31" rx="24" ry="22" fill="#FF8A3D"/><path d="M20 10c2-6 8-7 9-2" fill="none" stroke="#2F9E44" stroke-width="3" stroke-linecap="round"/>` +
    (mood === 'happy'
      ? `<path d="M15 27c2-3 6-3 8 0M33 27c2-3 6-3 8 0" fill="none" stroke="#1F2430" stroke-width="2.6" stroke-linecap="round"/><path d="M18 35c4 8 16 8 20 0z" fill="#1F2430"/><path d="M23 39c3 2 7 2 10 0" fill="none" stroke="#FF5C5C" stroke-width="3" stroke-linecap="round"/><circle cx="13" cy="34" r="3" fill="#FFB38A"/><circle cx="43" cy="34" r="3" fill="#FFB38A"/>`
      : `<circle cx="19" cy="28" r="3.2" fill="#1F2430"/><circle cx="37" cy="28" r="3.2" fill="#1F2430"/><path d="M14 22l8 2M42 22l-8 2" stroke="#1F2430" stroke-width="2.4" stroke-linecap="round"/><path d="M19 42c3-3 5 1 9-2s6 1 9-1" fill="none" stroke="#1F2430" stroke-width="2.6" stroke-linecap="round"/><path d="M44 14c-3 5-3 8 0 9 3-1 3-4 0-9z" fill="#4DABF7"/>`) + `</svg>`;

  /* Đọc to đoạn nghe bằng giọng tiếng Anh của trình duyệt (bản demo chưa có file audio) */
  A.tts = {
    ok: 'speechSynthesis' in window,
    speaking: false,
    play(text, onEnd, rate) {
      if (!this.ok) { onEnd && onEnd(); return false; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB'; u.rate = rate || 0.92;
      const v = speechSynthesis.getVoices().find((x) => /^en(-|_)(GB|US)/i.test(x.lang));
      if (v) u.voice = v;
      u.onend = u.onerror = () => { this.speaking = false; onEnd && onEnd(); };
      this.speaking = true;
      speechSynthesis.speak(u);
      return true;
    },
    stop() { if (this.ok) speechSynthesis.cancel(); this.speaking = false; }
  };

  A.toast = (msg) => {
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    const t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  };
})(window.App);

;/* src/js/examclock.js */
/* Đồng hồ làm bài chống gian lận cơ bản (chưa có máy chủ nên không chặn tuyệt đối):
   - Lưu HẠN CHÓT (giờ máy) chứ không lưu "thời gian còn lại": tải lại trang, thoát ra rồi vào lại không làm reset hay kéo dài giờ.
   - Khi trang đang mở, thời gian trôi được đo bằng đồng hồ đơn điệu performance.now (không đổi theo giờ máy),
     đối chiếu với Date.now: nếu giờ máy bị lùi thì vẫn trừ đúng thời gian thật và ghi nhận.
   - Khi mở lại trang: giờ máy sớm hơn lần cuối app thấy → giờ máy đã bị lùi, giữ nguyên thời gian còn lại lúc đó, ghi nhận.
   - Dữ liệu đồng hồ có chữ ký; sửa tay trong bộ nhớ trình duyệt → ghi nhận.
   - Đếm số lần và tổng thời gian rời khỏi trang (chuyển tab, thu nhỏ) để giáo viên tham khảo, không phạt.
   Bản ghi c = { dl: hạn chót ms, left: giây còn lại, seen: lần cuối thấy (ms), back, edit, awayN, away, h } */
(function (A) {
  const SKEW = 4000; // lệch quá 4 giây mới tính là chỉnh giờ
  const sig = (c) => { const s = 'itts·clk·' + [c.dl, Math.round(c.left * 10), c.seen, c.back || 0, c.edit || 0].join('|'); let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  const sign = (c) => { c.h = sig(c); return c; };
  const warned = {};

  A.clk = {
    make(secs) { const now = Date.now(); return sign({ dl: now + secs * 1000, left: secs, seen: now, back: 0, edit: 0, awayN: 0, away: 0 }); },
    /* Gọi khi vào lại trang có bài đang làm. Trả về loại bất thường mới phát hiện (hoặc null). */
    resume(c) {
      const now = Date.now(); let fl = null;
      if (c.h !== sig(c)) { c.edit = (c.edit || 0) + 1; fl = 'edit'; c.left = Math.min(+c.left || 0, Math.max(0, (+c.dl - now) / 1000) || 0); }
      else if (now < c.seen - SKEW) { c.back = (c.back || 0) + 1; fl = 'back'; }
      else c.left = Math.max(0, Math.min(c.left, (c.dl - now) / 1000));
      if (!(c.left >= 0)) c.left = 0;
      c.seen = now; c.dl = now + c.left * 1000; sign(c);
      return fl;
    },
    /* Chạy đồng hồ: o.tick(giây còn lại), o.end(), o.save(), o.flag(loại). Trả về hàm dừng. */
    run(c, o) {
      let lm = performance.now(), lw = Date.now(), hid = document.hidden ? lm : 0, n = 0, over = false;
      const step = () => {
        if (over) return;
        const m = performance.now(), w = Date.now(), dm = m - lm, dw = w - lw; lm = m; lw = w;
        let el = Math.max(dm, dw);
        if (dw < dm - SKEW) { el = dm; c.back = (c.back || 0) + 1; o.flag && o.flag('back'); }
        c.left = Math.max(0, c.left - el / 1000); c.seen = w; c.dl = w + c.left * 1000; sign(c);
        if (c.left <= 0) { over = true; stop(); o.save && o.save(); o.end(); return; }
        if (++n % 5 === 0) o.save && o.save();
        o.tick && o.tick(Math.ceil(c.left));
      };
      const vis = () => {
        if (document.hidden) { hid = performance.now(); o.save && o.save(); }
        else if (hid) { const s = (performance.now() - hid) / 1000; hid = 0; if (s >= 2) { c.awayN = (c.awayN || 0) + 1; c.away = Math.round((c.away || 0) + s); sign(c); } step(); }
      };
      const t = setInterval(step, 500);
      document.addEventListener('visibilitychange', vis);
      window.addEventListener('pagehide', vis);
      function stop() { clearInterval(t); document.removeEventListener('visibilitychange', vis); window.removeEventListener('pagehide', vis); }
      return () => { if (!over) step(); over = true; stop(); };
    },
    secs: (c) => Math.ceil(c.left),
    /* Tổng hợp dấu hiệu bất thường của nhiều phần thi (để lưu vào kết quả); null nếu không có gì */
    sum(list) {
      const r = { back: 0, edit: 0, awayN: 0, away: 0 };
      (list || []).filter(Boolean).forEach((c) => { r.back += c.back || 0; r.edit += c.edit || 0; r.awayN += c.awayN || 0; r.away += c.away || 0; });
      return r.back || r.edit || r.awayN >= 3 || r.away >= 60 ? r : null;
    },
    /* Mô tả ngắn cho trang kết quả / lịch sử */
    text(r) {
      if (!r) return '';
      const p = [];
      if (r.back) p.push('chỉnh lùi giờ máy ' + r.back + ' lần');
      if (r.edit) p.push('sửa dữ liệu bài làm');
      if (r.awayN) p.push('rời trang ' + r.awayN + ' lần, tổng ' + A.fmt(r.away));
      return p.join(' · ');
    },
    cheated: (r) => !!(r && (r.back || r.edit)),
    /* Thông báo cho học viên khi phát hiện can thiệp (mỗi bài một lần trong phiên) */
    warn(key) {
      if (warned[key]) return; warned[key] = 1;
      const show = () => A.dialog ? A.dialog({ title: 'Bạn đã can thiệp vào trình tự làm bài', cls: 'dlg-sm', ok: 'Tôi hiểu',
        html: '<p class="muted">Hãy tuân thủ quy định để kết quả học tập thể hiện đúng năng lực của bạn. Thời gian làm bài vẫn được tính theo đồng hồ của app, và lần can thiệp này được ghi lại trong kết quả.</p>' }) : alert('Bạn đã can thiệp vào trình tự làm bài. Hãy tuân thủ quy định để kết quả học tập thể hiện đúng năng lực của bạn.');
      setTimeout(show, 50);
    },
    /* Dòng cảnh báo trong trang kết quả */
    note(r) {
      if (!r) return '';
      return `<p class="clk-note${A.clk.cheated(r) ? ' bad' : ''}" role="note"><b>${A.clk.cheated(r) ? 'Ghi nhận can thiệp khi làm bài' : 'Ghi nhận khi làm bài'}:</b> ${A.clk.text(r)}.${A.clk.cheated(r) ? ' Kết quả này có thể không phản ánh đúng năng lực của bạn.' : ''}</p>`;
    }
  };
})(window.App);

;/* src/js/store.js */
/* Lưu tiến độ học trên trình duyệt (localStorage). Bản demo chưa có máy chủ. */
(function (A) {
  const KEY = 'itts-app-v1';
  const blank = () => ({
    profile: { name: '', target: 'B2', examDate: '', dailyGoal: 50, theme: 'light' },
    course: 'vstep-b1',
    xp: 0,
    activity: {},
    lessons: {},
    tests: [],
    lastLesson: null
  });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = blank(); }
  S.profile = Object.assign(blank().profile, S.profile || {});
  if (!S.mig2) { S.unlockAll = false; S.mig2 = 1; delete S.mig1; } /* mặc định khóa: học theo thứ tự 90% */

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* bộ nhớ đầy hoặc bị chặn */ } };

  A.store = {
    get: () => S,
    save,
    reset() { S = blank(); save(); },
    addXP(n) {
      if (!n) return;
      S.xp += n;
      const d = A.today();
      S.activity[d] = (S.activity[d] || 0) + n;
      save();
    },
    lesson(id) {
      if (!S.lessons[id]) S.lessons[id] = { picks: {}, typed: {}, spoken: {}, checks: {}, writing: {}, idx: 0, done: false };
      return S.lessons[id];
    },
    todayXP: () => S.activity[A.today()] || 0,
    streak() {
      let n = 0; const d = new Date();
      if (!S.activity[A.today()]) d.setDate(d.getDate() - 1);
      for (;;) {
        const k = A.dayKey(d);
        if (!S.activity[k]) break;
        n++; d.setDate(d.getDate() - 1);
      }
      return n;
    },
    addTest(r) { S.tests.unshift(Object.assign({ date: new Date().toISOString() }, r)); S.tests = S.tests.slice(0, 50); save(); }
  };

  A.applyTheme = () => {
    const t = S.profile.theme;
    const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  };
})(window.App);

;/* src/js/buddy.js */
/* Bạn đồng hành: Bé Cam (nhây), Bé Đào (ngọt ngào), Bé Dâu (đanh đá).
   Mỗi bé có bộ biểu cảm SVG theo tình huống và bộ câu thoại riêng. Lựa chọn lưu trong store (giữ khi F5). */
(function (A) {
  const { store } = A;
  const INK = '#1F2430';

  /* ---------- Thân hình từng bé (viewBox 56×56) ---------- */
  const BODY = {
    cam: '<ellipse cx="28" cy="31" rx="24" ry="22" fill="#FF8A3D"/><ellipse cx="20" cy="20" rx="7" ry="4" fill="#FFB27A" opacity=".7"/><path d="M20 10c2-6 8-7 9-2" fill="none" stroke="#2F9E44" stroke-width="3" stroke-linecap="round"/><path d="M29 9c4-5 10-5 12-2-3 4-8 4-12 2z" fill="#43A047"/>',
    dao: '<path d="M28 10C12 10 4 21 4 32c0 13 11 22 24 22s24-9 24-22C52 21 44 10 28 10z" fill="#FFB199"/><path d="M28 10c-3 4-4 7-3 11" fill="none" stroke="#F08A70" stroke-width="2" stroke-linecap="round"/><ellipse cx="17" cy="21" rx="7" ry="4" fill="#FFD3C4" opacity=".8"/><path d="M29 10c3-7 12-8 15-4-4 5-10 6-15 4z" fill="#43A047"/>',
    dau: '<path d="M7 21c0-8 10-10 21-8 11-2 21 0 21 8 0 15-10 28-21 33C17 49 7 36 7 21z" fill="#E5384A"/><g fill="#FFE08A"><ellipse cx="13" cy="21" rx="1.3" ry="2"/><ellipse cx="43" cy="21" rx="1.3" ry="2"/><ellipse cx="11" cy="32" rx="1.3" ry="2"/><ellipse cx="45" cy="32" rx="1.3" ry="2"/><ellipse cx="19" cy="46" rx="1.3" ry="2"/><ellipse cx="37" cy="46" rx="1.3" ry="2"/><ellipse cx="28" cy="50" rx="1.3" ry="2"/></g><path d="M15 14l6-8 4 6 3-8 3 8 4-6 6 8c-7 4-19 4-26 0z" fill="#2F9E44"/>'
  };
  /* ---------- Bộ phận khuôn mặt ---------- */
  const P = {
    eyesOpen: `<circle cx="19" cy="27" r="3.2" fill="${INK}"/><circle cx="37" cy="27" r="3.2" fill="${INK}"/><circle cx="20" cy="26" r="1" fill="#fff"/><circle cx="38" cy="26" r="1" fill="#fff"/>`,
    eyesUp: `<circle cx="19" cy="25.5" r="3.2" fill="${INK}"/><circle cx="37" cy="25.5" r="3.2" fill="${INK}"/><circle cx="20" cy="24" r="1" fill="#fff"/><circle cx="38" cy="24" r="1" fill="#fff"/>`,
    eyesArc: `<path d="M15 27c2-3 6-3 8 0M33 27c2-3 6-3 8 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    eyesClosedSad: `<path d="M15 26c2 2 6 2 8 0M33 26c2 2 6 2 8 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    wink: `<path d="M15 27c2-3 6-3 8 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><circle cx="37" cy="27" r="3.2" fill="${INK}"/><circle cx="38" cy="26" r="1" fill="#fff"/>`,
    starEyes: '<path d="M19 22l1.6 3.4 3.7.4-2.8 2.5.8 3.7-3.3-1.9-3.3 1.9.8-3.7-2.8-2.5 3.7-.4z" fill="#FFD43B" stroke="#B26A00" stroke-width=".8"/><path d="M37 22l1.6 3.4 3.7.4-2.8 2.5.8 3.7-3.3-1.9-3.3 1.9.8-3.7-2.8-2.5 3.7-.4z" fill="#FFD43B" stroke="#B26A00" stroke-width=".8"/>',
    heartEyes: '<path d="M19 31c-5-3-6-6-4-8 1.5-1.5 3.3-.8 4 .6.7-1.4 2.5-2.1 4-.6 2 2 1 5-4 8z" fill="#E64980"/><path d="M37 31c-5-3-6-6-4-8 1.5-1.5 3.3-.8 4 .6.7-1.4 2.5-2.1 4-.6 2 2 1 5-4 8z" fill="#E64980"/>',
    shades: `<path d="M12 24h32" stroke="${INK}" stroke-width="2"/><rect x="12.5" y="23.5" width="12" height="7" rx="3" fill="${INK}"/><rect x="31.5" y="23.5" width="12" height="7" rx="3" fill="${INK}"/><path d="M15 25.5l3 0" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>`,
    halfEyes: `<path d="M15 27h8M33 27h8" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M16 28a3 2.5 0 0 0 6 0M34 28a3 2.5 0 0 0 6 0" fill="${INK}"/>`,
    browsWorry: `<path d="M14 21l7 2M42 21l-7 2" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,
    browsAngry: `<path d="M14 20l8 3.5M42 20l-8 3.5" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    browUp: `<path d="M33 20c2-2 6-2 8 0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,
    bigSmile: `<path d="M18 35c4 8 16 8 20 0z" fill="${INK}"/><path d="M23 39c3 2 7 2 10 0" fill="none" stroke="#FF5C5C" stroke-width="3" stroke-linecap="round"/>`,
    smile: `<path d="M21 36c3 3.5 11 3.5 14 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    tongue: `<path d="M20 35c4 4 12 4 16 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M29 37.5c0 4 5 4 5 0" fill="#FF6B81" stroke="${INK}" stroke-width="1.4"/>`,
    smirk: `<path d="M22 38c4 1.5 9 .5 12-3" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    oMouth: `<ellipse cx="28" cy="38" rx="2.6" ry="3" fill="${INK}"/>`,
    flat: `<path d="M23 38h10" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    frown: `<path d="M21 41c3-4 11-4 14 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    wobbly: `<path d="M19 41c3-3 5 1 9-2s6 1 9-1" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    bawl: `<path d="M20 42c2-6 14-6 16 0z" fill="${INK}"/>`,
    cheeks: '<circle cx="13" cy="34" r="3" fill="#FF8FA3" opacity=".7"/><circle cx="43" cy="34" r="3" fill="#FF8FA3" opacity=".7"/>',
    sweat: '<path d="M46 13c-3 5-3 8 0 9 3-1 3-4 0-9z" fill="#4DABF7"/>',
    tears: '<path d="M17 30c-1 5-2 9 0 13M39 30c1 5 2 9 0 13" fill="none" stroke="#4DABF7" stroke-width="2.4" stroke-linecap="round"/>',
    tearDrop: '<path d="M17 31c-2 3-2 5 0 6 2-1 2-3 0-6z" fill="#4DABF7"/>',
    anger: '<path d="M44 6v4M44 14v4M40 12h-4M52 12h-4" stroke="#C92A2A" stroke-width="2.4" stroke-linecap="round"/>',
    dots: `<g fill="${INK}" opacity=".55"><circle cx="45" cy="9" r="1.8"/><circle cx="50" cy="5" r="1.4"/><circle cx="53" cy="1.8" r="1"/></g>`,
    sparkle: '<path d="M48 8l1.2 3.3 3.3 1.2-3.3 1.2-1.2 3.3-1.2-3.3-3.3-1.2 3.3-1.2zM8 40l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z" fill="#FFD43B"/>',
    hearts: '<path d="M47 12c-3-2-4-4-2.6-5.3 1-1 2.2-.5 2.6.4.4-.9 1.6-1.4 2.6-.4C51 8 50 10 47 12z" fill="#E64980"/><path d="M9 16c-2-1.4-2.6-2.7-1.7-3.5.7-.6 1.5-.3 1.7.3.3-.6 1-.9 1.7-.3.9.8.3 2.1-1.7 3.5z" fill="#E64980"/>',
    flame: '<path d="M48 4c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 2 2 2 0-2-1-4 0-6z" fill="#FF6B00"/>',
    medal: '<path d="M39 44l-3 10 4-2 3 3 1-9z" fill="#1D4ED8"/><circle cx="43" cy="44" r="5.5" fill="#FFD43B" stroke="#B26A00" stroke-width="1.2"/><path d="M43 41.5v5" stroke="#B26A00" stroke-width="1.4" stroke-linecap="round"/>'
  };
  /* Biểu cảm theo tình huống: hi (chào), think (đang làm), ok (đúng), combo, sad (sai), cry (hết tim), win (hoàn thành) */
  const FACE = {
    cam: {
      hi: ['wink', 'bigSmile', 'cheeks'], think: ['eyesUp', 'oMouth', 'dots'], ok: ['eyesArc', 'tongue', 'cheeks'],
      combo: ['starEyes', 'bigSmile', 'flame', 'sparkle'], sad: ['eyesOpen', 'browsWorry', 'wobbly', 'sweat'],
      cry: ['eyesClosedSad', 'tears', 'bawl'], win: ['shades', 'bigSmile', 'medal', 'sparkle']
    },
    dao: {
      hi: ['eyesArc', 'smile', 'cheeks', 'hearts'], think: ['eyesUp', 'smile', 'cheeks', 'dots'], ok: ['eyesArc', 'bigSmile', 'cheeks', 'hearts'],
      combo: ['heartEyes', 'bigSmile', 'cheeks', 'sparkle'], sad: ['eyesOpen', 'browsWorry', 'frown', 'cheeks', 'tearDrop'],
      cry: ['eyesClosedSad', 'tears', 'wobbly', 'cheeks'], win: ['heartEyes', 'bigSmile', 'cheeks', 'medal']
    },
    dau: {
      hi: ['eyesOpen', 'browUp', 'smirk'], think: ['halfEyes', 'browUp', 'flat', 'dots'], ok: ['eyesOpen', 'browUp', 'smirk', 'sparkle'],
      combo: ['starEyes', 'smirk', 'flame'], sad: ['eyesOpen', 'browsAngry', 'frown', 'anger'],
      cry: ['eyesClosedSad', 'browsAngry', 'tears', 'wobbly', 'anger'], win: ['eyesArc', 'smirk', 'medal', 'sparkle']
    }
  };
  const ALIAS = { happy: 'ok', neutral: 'think' };

  /* ---------- Thông tin & câu thoại ---------- */
  A.BUDDIES = {
    cam: {
      name: 'Bé Cam', style: 'nhây', color: '#C2410C', tint: '#FFF0E3',
      desc: 'Lầy lội, hay chọc cười. Sai cũng được an ủi bằng một câu đùa.',
      lines: {
        hi: ['Hế lô! Cam đây, học xíu rồi đi ăn vặt nha!', 'Ủa bạn tới rồi hả? Cam chờ nãy giờ mỏi cả cuống!'],
        think: ['Câu này dễ như ăn cam, làm liền!', 'Suy nghĩ kỹ nha, đừng chọn bừa như chọn người yêu.', 'Cam tin bạn, nhưng Cam vẫn hơi run.', 'Đọc kỹ đề, đừng để đề nó lừa nha.', 'Làm đúng câu này Cam thưởng một múi!'],
        ok: ['Đỉnh nóc, kịch trần!', 'Chuẩn không cần chỉnh!', 'Ghê chưa, ghê chưa!', 'Đúng rồi, thưởng bạn một múi cam!', 'Não hôm nay chạy bằng vitamin C hả?'],
        combo: ['Combo x{n}! Đang cháy, ai cản nổi!', 'Combo x{n}! Cam phải đeo kính râm vì bạn chói quá!'],
        no: ['Ối dồi ôi, trật lất!', 'Toang nhẹ rồi bạn ơi', 'Sai mà vẫn duyên ghê', 'Não vừa đi uống trà sữa', 'Suýt đúng… xa lắm'],
        tease: ['Học xong bài này thì crush mới thấy bạn tỏa sáng.', 'Không sao, Cam cũng từng sai… hôm qua.', 'Sai một lần cho nhớ, sai hai lần là Cam chọc đó.', 'Bình tĩnh, câu sau gỡ lại liền.', 'Ghi chú cái này vô, thi hay ra lắm đó.'],
        cry: ['Hết sạch tim rồi! Cam khóc thành nước cam ép luôn. Hồi tim rồi làm tiếp nha.'],
        win: ['Bạn làm Cam tự hào muốn lăn tròn luôn!', 'Xuất sắc! Cam đeo kính râm ăn mừng cái đã.'],
        meh: ['Chưa đủ 90% đâu nha, làm lại phát nữa là ngon!'],
        write: ['Tay gõ nhanh hơn Cam lăn nữa!', 'Gõ chuẩn ghê, Cam nể!'],
        tutor: ['Cần Tutor? nhắn Cam nha!']
      }
    },
    dao: {
      name: 'Bé Đào', style: 'ngọt ngào', color: '#D6336C', tint: '#FFF0F3',
      desc: 'Dịu dàng, luôn khen và động viên. Hợp với ai mới học hoặc dễ nản.',
      lines: {
        hi: ['Chào bạn yêu! Hôm nay mình học cùng nhau nha.', 'Đào nhớ bạn quá, vào học thôi nè!'],
        think: ['Bình tĩnh nha, Đào tin bạn làm được mà.', 'Từ từ đọc kỹ nhé, không cần vội đâu.', 'Câu này bạn học rồi đó, nhớ lại xíu nha.', 'Cố lên, Đào ở đây cổ vũ bạn nè.', 'Làm sai cũng không sao, cứ thử nhé.'],
        ok: ['Đúng rồi, cho bạn một bông hoa!', 'Giỏi quá đi, Đào thương ghê!', 'Bạn làm Đào vui cả ngày luôn.', 'Chuẩn rồi nè, tuyệt vời!', 'Đúng rồi, bạn tiến bộ quá trời!'],
        combo: ['Combo x{n}! Đào muốn xỉu vì bạn giỏi quá', 'Combo x{n}! Bạn là ngôi sao sáng nhất lớp luôn!'],
        no: ['Không sao đâu, mình cùng xem lại nha', 'Sai một chút thôi, đừng buồn nhé', 'Tiếc ghê, suýt nữa là đúng rồi', 'Không sao, sai mới nhớ lâu nè', 'Lần sau chắc chắn đúng, Đào tin bạn'],
        tease: ['Sai là để học, bạn đang làm rất tốt rồi.', 'Đọc lại giải thích nha, lần sau là nhớ liền.', 'Mỗi lỗi sai là một bước tiến đó bạn.', 'Hít thở sâu, mình làm câu tiếp nhé.', 'Đào vẫn tin bạn nhiều lắm.'],
        cry: ['Hết tim rồi, nghỉ một xíu uống nước nha. Hồi tim rồi mình làm tiếp, Đào vẫn ở đây với bạn.'],
        win: ['Bạn giỏi quá, Đào tặng bạn cả vườn hoa luôn!', 'Hoàn thành rồi nè, Đào tự hào về bạn lắm!'],
        meh: ['Mình gần tới rồi, làm lại một lần nữa là đạt nha.'],
        write: ['Chữ bạn gõ đẹp như hoa luôn!', 'Gõ đều tay ghê, giỏi quá!'],
        tutor: ['Cần Tutor? nhắn Đào nha!']
      }
    },
    dau: {
      name: 'Bé Dâu', style: 'đanh đá', color: '#C92A2A', tint: '#FFF0F0',
      desc: 'Khó tính, nói thẳng, chê thì cay. Hợp với ai cần bị "ép" mới chịu học.',
      lines: {
        hi: ['Tới rồi đó hả? Vô học lẹ, đừng lướt điện thoại nữa.', 'Hôm qua bỏ học đúng không? Dâu biết hết đó.'],
        think: ['Câu này dễ, đừng làm Dâu thất vọng.', 'Đọc kỹ vào, Dâu đang nhìn đó.', 'Chọn bừa là Dâu biết liền nha.', 'Câu này mà sai thì Dâu giận.', 'Tập trung! Điện thoại để xuống.'],
        ok: ['Được đấy, không tệ chút nào!', 'Đúng rồi! Thấy chưa, chịu khó là làm được.', 'Ờ, giỏi đó. Giữ phong độ nha.', 'Chuẩn luôn! Dâu biết bạn làm được mà.', 'Đúng rồi đó, Dâu hơi bất ngờ nha!'],
        combo: ['Combo x{n}! Thôi được, Dâu công nhận bạn giỏi.', 'Combo x{n}! Ờ… cũng ra gì đó.'],
        no: ['Ôi drama, ôi trái tim mong manh', 'Sai nữa hả? Dâu xỉu ngang', 'Câu này mà cũng sai được luôn', 'Đọc đề bằng mắt hay bằng niềm tin vậy?', 'Thôi xong, mất tim rồi đó'],
        tease: ['Muốn crush để ý thì làm 10 điểm đi rồi nói.', 'Lần sau sai nữa là Dâu không thèm nói chuyện đâu.', 'Đọc giải thích cho kỹ vào, đừng lướt.', 'Học bài kiểu này thì thi rớt là cái chắc.', 'Ghi vô sổ đi, đừng để Dâu nhắc lần hai.'],
        cry: ['Hết tim rồi đó, vừa lòng chưa? Hồi tim rồi làm lại cho đàng hoàng vào.'],
        win: ['Được lắm. Lần này Dâu công nhận, nhưng đừng có kiêu.', 'Xong rồi à? Cũng nhanh đó. Mai học tiếp.'],
        meh: ['Chưa tới 90% mà đòi qua bài hả? Làm lại!'],
        write: ['Gõ chuẩn ghê! Nhanh thêm chút nữa là Dâu phục luôn.', 'Đúng hết luôn! Giỏi đó, mai giữ phong độ nha.'],
        tutor: ['Không hiểu thì hỏi Tutor đi, đừng đoán bừa!']
      }
    }
  };

  /* Tên riêng do học viên đặt (bản demo lưu trên máy này, khi có tài khoản sẽ lưu theo tài khoản) */
  A.bName = (id) => { id = id || A.buddy(); const n = ((store.get().buddyNames || {})[id] || '').trim(); return n || A.BUDDIES[id].name; };
  const short = (n) => n.replace(/^Bé\s+/i, '');
  A.buddy = () => { const b = store.get().buddy; return A.BUDDIES[b] ? b : 'cam'; };
  /* Màu thẻ (Flashcard…) theo bé đang chọn: CSS đọc html[data-buddy] */
  try { document.documentElement.dataset.bd = A.buddy(); } catch (e) { /* chưa có store */ }
  A.buddyInfo = (id) => A.BUDDIES[id || A.buddy()];
  A.buddyArt = (mood = 'hi', sz = 56, fixed) => {
    const id = fixed || A.buddy(); mood = ALIAS[mood] || mood; if (!FACE[id][mood]) mood = 'hi';
    return `<svg class="mascot" data-mood="${mood}"${fixed ? ` data-fixed="${id}"` : ''} width="${sz}" height="${sz}" viewBox="0 0 56 56" aria-hidden="true" style="flex:none">${BODY[id]}${FACE[id][mood].map((k) => P[k]).join('')}</svg>`;
  };
  /* Giữ tên A.cam cho mọi chỗ cũ: tự dùng bé đang chọn */
  A.cam = (mood, sz) => A.buddyArt(mood, sz);
  const pick = (arr, seed) => arr[seed == null ? Math.floor(Math.random() * arr.length) : Math.abs(seed) % arr.length];
  A.lineText = (kind, seed, n, id) => { id = id || A.buddy(); const B = A.BUDDIES[id], me = short(A.bName(id)), def = short(B.name); let t = String(pick(B.lines[kind] || B.lines.ok, seed)).replace('{n}', n == null ? '' : n); if (me !== def) t = t.split(def).join(me); return t; };
  /* Câu thoại có gắn nhãn để đổi bé là đổi chữ ngay, không cần tải lại */
  A.line = (kind, seed = 0, n) => `<span data-line="${kind}" data-seed="${seed}"${n != null ? ` data-n="${n}"` : ''}>${A.esc(A.lineText(kind, seed, n))}</span>`;
  A.buddyName = () => `<b data-bname style="--bc:${A.buddyInfo().color}">${A.esc(A.bName())}</b>`;
  /* Bong bóng thoại của bé trong bài */
  A.buddySay = (kind, seed = 0, mood) => `<div class="bd-say">${A.buddyArt(mood || (kind === 'hi' ? 'hi' : kind === 'think' ? 'think' : kind), 40)}<p>${A.buddyName()}: ${A.line(kind, seed)}</p></div>`;
  /* Phản hồi sau mỗi câu: dòng kết quả trung tính trước, câu của bé (có hình + tên) sau */
  A.fbSay = (ok, result, kind, seed = 0, extra) => `<div class="fb ${ok ? 'ok' : 'no'} fbs"><div class="fbs-res">${ok ? A.icon.check(18) : A.icon.x(18)} ${result}</div><div class="fbs-say">${A.buddyArt(ok ? 'ok' : 'sad', 32)}<p>${A.buddyName()}: ${extra != null ? extra : A.line(kind || (ok ? 'ok' : 'no'), seed)}</p></div></div>`;
  /* Hàng chip chọn nhanh */
  A.buddyChips = () => `<div class="bd-row" role="radiogroup" aria-label="Bạn đồng hành"><span class="muted">Bạn đồng hành:</span>${Object.keys(A.BUDDIES).map((id) => { const B = A.BUDDIES[id]; return `<button class="bd-chip" role="radio" data-buddy="${id}" aria-checked="${A.buddy() === id}" title="${A.esc(B.desc)}" style="--bc:${B.color};--bt:${B.tint}">${A.buddyArt('hi', 26, id)}<b data-bname-of="${id}">${A.esc(A.bName(id))}</b><small>(${B.style})</small></button>`; }).join('')}</div>`;
  /* Thẻ chọn đầy đủ, có câu ví dụ để hiểu phong cách */
  A.buddyCards = () => `<div class="bd-cards">${Object.keys(A.BUDDIES).map((id) => { const B = A.BUDDIES[id], on = A.buddy() === id, ex = (k, m, label) => `<div class="bd-ex">${A.buddyArt(m, 30, id)}<div><small>${label}</small><span>${A.esc(A.lineText(k, 0, 5, id))}</span></div></div>`; return `<article class="bd-card${on ? ' on' : ''}" style="--bc:${B.color};--bt:${B.tint}" data-bcard="${id}"><div class="bd-top">${A.buddyArt('hi', 64, id)}<div><h3>${A.esc(A.bName(id))}</h3><span class="bd-tag">${B.style}</span></div></div><label class="bd-rename"><span>Đặt tên riêng</span><input data-brename="${id}" value="${A.esc((store.get().buddyNames || {})[id] || '')}" maxlength="16" placeholder="${B.name}" autocomplete="off"></label><p class="muted">${A.esc(B.desc)}</p>${ex('ok', 'ok', 'Khi bạn làm đúng')}${ex('no', 'sad', 'Khi bạn làm sai')}${ex('think', 'think', 'Khi đang làm bài')}<div class="bd-moods" aria-label="Bộ biểu cảm">${['hi', 'think', 'ok', 'combo', 'sad', 'cry', 'win'].map((m) => `<span title="${{ hi: 'Chào', think: 'Đang nghĩ', ok: 'Đúng', combo: 'Combo', sad: 'Sai', cry: 'Hết tim', win: 'Hoàn thành' }[m]}">${A.buddyArt(m, 34, id)}</span>`).join('')}</div><button class="btn btn-sm ${on ? 'b-g' : 'b-o'}" data-buddy="${id}">${on ? A.icon.check(16) + ' Đang đồng hành' : 'Chọn ' + A.esc(A.bName(id))}</button></article>`; }).join('')}</div>`;

  /* Đổi bé: cập nhật ngay mọi mascot, câu thoại, chip, thẻ trên trang */
  A.buddyRefresh = (cards) => {
    document.querySelectorAll('svg.mascot[data-mood]:not([data-fixed])').forEach((el) => { el.outerHTML = A.buddyArt(el.dataset.mood, +el.getAttribute('width')); });
    document.querySelectorAll('[data-line]').forEach((el) => { el.textContent = A.lineText(el.dataset.line, +el.dataset.seed, el.dataset.n); });
    document.querySelectorAll('[data-bname]').forEach((el) => { el.textContent = A.bName(); el.style.setProperty('--bc', A.buddyInfo().color); });
    document.querySelectorAll('[data-bname-of]').forEach((el) => { el.textContent = A.bName(el.dataset.bnameOf); });
    document.querySelectorAll('.bd-chip').forEach((el) => el.setAttribute('aria-checked', el.dataset.buddy === A.buddy()));
    const c = document.querySelector('.bd-cards'); if (c && cards) c.outerHTML = A.buddyCards();
    document.documentElement.dataset.bd = A.buddy();
    window.dispatchEvent(new CustomEvent('buddy:change'));
  };
  A.setBuddy = (id) => {
    if (!A.BUDDIES[id] || A.buddy() === id) return;
    store.get().buddy = id; store.save();
    A.buddyRefresh(true);
    A.toast && A.toast(A.bName() + ': ' + A.lineText('hi', 0));
  };
  A.renameBuddy = (id, name) => {
    const N = store.get().buddyNames = store.get().buddyNames || {};
    name = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 16);
    if (!name || name === A.BUDDIES[id].name) delete N[id]; else N[id] = name;
    store.save(); A.buddyRefresh(true);
    A.toast && A.toast('Đã đổi tên thành ' + A.bName(id));
  };
  document.addEventListener('change', (e) => { const t = e.target; if (t.dataset && t.dataset.brename) A.renameBuddy(t.dataset.brename, t.value); }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.brename) e.target.blur(); }, true);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-buddy]'); if (b) { e.preventDefault(); A.setBuddy(b.dataset.buddy); } }, true);
})(window.App);

;/* src/js/bubble.js */
/* Bong bóng lời bé ở góc phải: kho câu riêng cho từng bé, chọn theo ngữ cảnh.
   Ưu tiên: sự kiện vừa xảy ra (sai liên tiếp, combo, sắp hết tim, xong buổi, điểm yếu)
   → tình trạng (khóa sắp hết hạn, lâu chưa học, streak) → trang đang mở → giờ trong ngày → câu chung.
   Không lặp lại các câu vừa hiện. {n} {t} {c} {d} được thay bằng số liệu thật. */
(function (A) {
  const { store } = A;
  const B = {
    cam: {
      wrongStreak: ['Sai 2 câu liền rồi, chậm lại xíu, đọc kỹ đề là ổn liền.', 'Cam cũng sai hoài nè, mình đọc lại giải thích rồi làm tiếp nha.', 'Hít sâu một cái, câu sau Cam cá là bạn làm được.'],
      lowHeart: ['Còn 1 tim thôi! Câu này làm chắc ăn nha.', 'Tim còn 1, Cam run quá nè. Đọc kỹ từng đáp án nha.', 'Giữ tim cuối giùm Cam với, nhắm kỹ rồi hẵng bấm.'],
      combo: ['Combo x{n}! Tay này là tay vàng rồi.', 'x{n} câu đúng liền! Cam xin chữ ký trước nha.', 'Đúng {n} câu liền, đỉnh nóc kịch trần luôn!'],
      sessionDone: ['Xong buổi rồi! Thưởng một ly trà sữa đi, Cam cho phép.', 'Một buổi nữa xong, bạn đang đi đúng hướng đó.', 'Học xong rồi thì nghỉ xíu, mai mình học tiếp nha.'],
      weak: ['Dạng “{t}” đang hơi đuối nè. Thử Luyện nhanh dạng này 5 phút nha.', 'Cam soi thấy dạng “{t}” hay sai. Luyện riêng vài câu là lên liền.'],
      expiry: ['Khóa {c} còn {d} ngày thôi đó. Gia hạn sớm cho khỏi đứt mạch nha.', 'Psst, khóa {c} sắp hết hạn ({d} ngày). Cam nhắc trước kẻo quên.'],
      back: ['Lâu quá không gặp! Cam tưởng bạn quên Cam rồi.', 'Bạn về rồi! Làm 5 phút cho nóng máy lại nha.', 'Cam ngồi đợi mấy hôm nay đó. Học lại nhẹ nhàng thôi nè.'],
      streak: ['Chuỗi {n} ngày rồi! Giữ lửa giùm Cam nha.', '{n} ngày liền không nghỉ, bạn là chiến thần đó.', 'Streak {n} ngày, đừng để nó tắt nha.'],
      home: ['Hôm nay học gì đây? Cam đề xuất học tiếp buổi đang dở.', 'Mở app là đã thắng một nửa rồi đó.', 'Làm 1 buổi thôi cũng được, miễn là đều nha.'],
      practice: ['Không cần bấm giờ đâu, cứ luyện thoải mái trước đã.', 'Đề nào chưa làm thì làm thử, sai đâu Cam giải thích đó.', 'Luyện nhanh 5 phút mỗi ngày là đủ lên tay rồi.'],
      mock: ['Thi thử thì nhớ ngồi chỗ yên tĩnh nha.', 'Làm đủ 4 kỹ năng mới biết mình đang ở đâu đó.', 'Thi thử xong nhớ đọc lại câu sai nha, chỗ đó mới lên điểm.'],
      modules: ['Module này mà luyện đều là nhớ lâu lắm đó.', 'Mỗi ngày một bài nhỏ thôi, đừng ôm hết một lúc.', 'Cam thích module này nhất nè, thử đi!'],
      notebook: ['Sổ tay dày lên rồi đó! Ôn lại vài từ nha.', 'Thử chế độ Flashcard đi, đoán nghĩa trước rồi lật.', 'Từ nào thuộc rồi thì đánh dấu để ôn từ còn lại nha.'],
      progress: ['Nhìn biểu đồ lên đều mà Cam vui ghê.', 'Chỗ nào thấp thì luyện thêm chỗ đó, dễ mà.'],
      course: ['Đi từng buổi một, đừng nhảy cóc nha.', 'Buổi nào xong 90% là mở buổi tiếp đó.'],
      profile: ['Đặt mục tiêu XP mỗi ngày vừa sức thôi nha.', 'Muốn đổi bạn đồng hành hả? Cam buồn xíu thôi.'],
      morning: ['Chào buổi sáng! Học 10 phút trước giờ làm là tuyệt.', 'Sáng sớm đầu óc tỉnh nhất đó, học liền đi.'],
      noon: ['Nghỉ trưa học vài câu cho tỉnh ngủ nha.', 'Ăn trưa xong làm 5 phút Luyện nhanh nè.'],
      afternoon: ['Chiều rồi, làm vài câu cho đỡ buồn ngủ nha.', 'Giờ này làm một bài nghe là hợp nè.'],
      evening: ['Tối rồi, học xíu rồi đi chơi nha.', 'Buổi tối học từ vựng là nhớ lâu nhất đó.'],
      late: ['Khuya rồi đó! Học xong bài này đi ngủ nha.', 'Thức khuya hại da lắm, Cam nói thiệt.'],
      general: ['Cần Tutor? nhắn Cam nha!', 'Có câu nào chưa hiểu thì bấm vào Cam, gửi cho Tutor.', 'Cam ở đây nè, cần gì cứ gọi.']
    },
    dao: {
      wrongStreak: ['Không sao đâu, sai để nhớ lâu hơn mà. Đào ở đây nè.', 'Mình chậm lại chút nha, đọc giải thích rồi làm tiếp.', 'Sai liên tiếp là dấu hiệu nên nghỉ 1 phút đó, uống nước đã nha.'],
      lowHeart: ['Còn 1 tim, mình bình tĩnh làm từng câu nha.', 'Đào tin bạn giữ được tim cuối này.', 'Đọc kỹ đề thêm một lần nữa nha, không cần vội.'],
      combo: ['Combo x{n}! Đào tự hào về bạn lắm.', '{n} câu đúng liền, giỏi quá đi!', 'x{n} rồi đó, bạn tiến bộ thấy rõ luôn.'],
      sessionDone: ['Xong một buổi rồi, bạn làm tốt lắm.', 'Hôm nay bạn đã cố gắng nhiều rồi, nghỉ ngơi nha.', 'Mỗi buổi xong là một bước gần mục tiêu hơn đó.'],
      weak: ['Dạng “{t}” mình luyện thêm chút là ổn ngay, Đào đi cùng bạn.', 'Thử Luyện nhanh dạng “{t}” nha, đọc kỹ mẹo trước khi làm.'],
      expiry: ['Khóa {c} còn {d} ngày nữa nha. Gia hạn sớm để học liền mạch.', 'Đào nhắc nhẹ: khóa {c} sắp hết hạn trong {d} ngày.'],
      back: ['Chào mừng bạn quay lại! Mình bắt đầu nhẹ nhàng thôi nha.', 'Đào nhớ bạn lắm đó. Làm vài câu khởi động nha.', 'Không sao đâu, quay lại là quý rồi.'],
      streak: ['{n} ngày liên tiếp rồi, bạn kiên trì quá.', 'Chuỗi {n} ngày, Đào thấy bạn giỏi lắm.', 'Giữ nhịp {n} ngày này nha, đều đặn là thắng.'],
      home: ['Hôm nay mình học tiếp buổi đang dở nha.', 'Chỉ cần 15 phút thôi là đủ cho hôm nay rồi.', 'Bạn đã sẵn sàng chưa? Đào sẵn sàng rồi nè.'],
      practice: ['Luyện không bấm giờ trước, quen rồi mới bấm giờ nha.', 'Sai câu nào thì đọc kỹ giải thích, Đào ghi mẹo sẵn rồi.', 'Mỗi ngày một đề nhỏ là đủ tiến bộ rồi.'],
      mock: ['Làm thi thử như thi thật, sẽ đỡ hồi hộp hơn đó.', 'Thi thử xong mình cùng xem lại điểm từng phần nha.'],
      modules: ['Luyện từng chút mỗi ngày là nhớ lâu lắm.', 'Module này rất hợp để ôn nhẹ nhàng nè.', 'Làm một bài thôi cũng tốt rồi.'],
      notebook: ['Ôn lại sổ tay một chút nha, từ cũ dễ quên lắm.', 'Thử chế độ Flashcard nhé, nhìn hình đoán từ vui lắm.', 'Mỗi ngày ôn 10 từ là đủ rồi đó.'],
      progress: ['Bạn tiến bộ từng ngày đó, nhìn nè.', 'Kỹ năng nào thấp mình luyện thêm từ từ nha.'],
      course: ['Học theo thứ tự từng buổi sẽ dễ hiểu hơn nha.', 'Buổi nào chưa chắc thì học lại, không sao đâu.'],
      profile: ['Mục tiêu nhỏ mà đều quan trọng hơn mục tiêu lớn đó.', 'Bạn có thể đặt tên riêng cho Đào nữa đó.'],
      morning: ['Chào buổi sáng! Một ngày học vui nha.', 'Sáng nay học vài từ mới nhé.'],
      noon: ['Nghỉ trưa thư giãn với vài câu nhẹ nhàng nha.', 'Trưa rồi, nhớ ăn uống đầy đủ rồi học tiếp nha.'],
      afternoon: ['Buổi chiều vui vẻ! Học một chút nha.', 'Chiều rồi, mình ôn lại bài sáng nay nhé.'],
      evening: ['Buổi tối yên tĩnh, học vào lắm đó.', 'Tối nay mình học một buổi nhỏ nha.'],
      late: ['Khuya rồi, học xong bài này nghỉ sớm nha.', 'Ngủ đủ giấc cũng giúp nhớ từ đó, đi ngủ sớm nha.'],
      general: ['Cần Tutor? nhắn Đào nha!', 'Có gì chưa hiểu cứ bấm vào Đào để hỏi Tutor nha.', 'Đào luôn ở đây cổ vũ bạn.']
    },
    dau: {
      wrongStreak: ['Sai 2 câu liền rồi đó. Chậm lại, đọc kỹ đề giùm Dâu.', 'Đừng bấm vội nữa. Đọc giải thích xong làm lại là được.', 'Bình tĩnh! Bạn làm được, chỉ là đang hơi vội thôi.'],
      lowHeart: ['Còn đúng 1 tim. Câu này mà ẩu là Dâu giận thật đó.', 'Tim cuối rồi, tập trung cho Dâu xem nào.', 'Đọc kỹ từng đáp án đi, đừng đoán.'],
      combo: ['Combo x{n}! Được đó, Dâu công nhận.', 'x{n} câu liền? Ờ, giỏi thật đó.', 'Đúng {n} câu liền. Thấy chưa, chịu khó là làm được.'],
      sessionDone: ['Xong buổi rồi. Làm tốt lắm, mai học tiếp đúng giờ nha.', 'Hoàn thành rồi đó. Dâu khen đó, nhớ giữ phong độ.', 'Một buổi nữa xong. Cứ đều vậy là đạt mục tiêu.'],
      weak: ['Dạng “{t}” đang yếu nhất đó. Luyện riêng nó đi, Dâu theo dõi.', 'Dâu thấy hết rồi nha, dạng “{t}” hay sai. Luyện nhanh 5 phút đi.'],
      expiry: ['Khóa {c} còn {d} ngày. Gia hạn sớm đi, đừng để sát nút.', 'Nhắc lần này thôi nha: khóa {c} sắp hết hạn, còn {d} ngày.'],
      back: ['Mấy hôm nay đi đâu vậy? Thôi, vô học lại liền nè.', 'Về rồi hả? Làm 5 phút cho Dâu xem nào.', 'Không học mấy hôm là quên đó. Ôn lại liền đi.'],
      streak: ['{n} ngày liền rồi. Được, nhưng đừng để đứt đó.', 'Chuỗi {n} ngày, Dâu ấn tượng đó nha.', 'Giữ {n} ngày này cho Dâu, nghỉ một hôm là tiếc lắm.'],
      home: ['Vô học đi, buổi đang dở đang chờ đó.', 'Hôm nay chưa học hả? Làm liền một buổi đi.', 'Mục tiêu hôm nay đó, đừng để Dâu nhắc lần hai.'],
      practice: ['Luyện không bấm giờ cho quen tay, rồi bấm giờ cho thật.', 'Sai câu nào đọc giải thích câu đó, đừng lướt.', 'Một đề mỗi ngày thôi, nhưng làm cho đàng hoàng.'],
      mock: ['Thi thử thì làm nghiêm túc như thi thật nha.', 'Làm xong nhớ xem lại phần thấp điểm nhất.'],
      modules: ['Module này luyện đều là lên tay thấy rõ đó.', 'Làm một bài cho đàng hoàng, hơn làm năm bài qua loa.'],
      notebook: ['Sổ tay để ôn chứ không phải để ngắm đâu nha.', 'Mở Flashcard ra ôn đi, đoán nghĩa trước khi lật.', 'Từ nào thuộc thật rồi mới đánh dấu nha.'],
      progress: ['Kỹ năng nào thấp thì luyện kỹ năng đó, đơn giản vậy thôi.', 'Biểu đồ đẹp đó, giữ cho nó đẹp tiếp nha.'],
      course: ['Học theo thứ tự, đừng nhảy cóc.', 'Buổi nào dưới 90% thì học lại cho chắc.'],
      profile: ['Mục tiêu XP đặt rồi thì làm cho đủ nha.', 'Đổi bạn đồng hành hả? Dâu không giận đâu… chắc vậy.'],
      morning: ['Dậy rồi thì học 10 phút đi, sáng là tỉnh nhất.', 'Buổi sáng mà học là cả ngày nhẹ đầu.'],
      noon: ['Trưa rồi, làm vài câu rồi nghỉ.', 'Nghỉ trưa mà lướt điện thoại thì học vài câu đi.'],
      afternoon: ['Chiều rồi, làm một bài nghe cho tỉnh nha.', 'Còn sức thì luyện thêm một đề nhỏ.'],
      evening: ['Tối rồi, học xong một buổi hẵng xem phim.', 'Buổi tối là giờ vàng để ôn từ đó.'],
      late: ['Khuya rồi! Xong bài này là đi ngủ, nghe chưa.', 'Học khuya quá mai mệt đó, nghỉ sớm đi.'],
      general: ['Không hiểu thì hỏi Tutor đi, đừng đoán bừa!', 'Bấm vào Dâu để gửi câu hỏi cho Tutor nè.', 'Dâu đang theo dõi tiến độ đó nha.']
    }
  };
  A.BUBBLES = B;

  const RK = 'itts-bub-recent', EK = 'itts-bub-ev';
  const recent = () => { try { return JSON.parse(sessionStorage.getItem(RK) || '[]'); } catch (e) { return []; } };
  const short = (n) => n.replace(/^Bé\s+/i, '');
  const page = (h) => {
    h = h || location.hash || '#/';
    if (/^#\/?$/.test(h)) return 'home';
    if (/^#\/(practice|exam|drill)/.test(h)) return 'practice';
    if (/^#\/mock/.test(h)) return 'mock';
    if (/^#\/vocab\/mine/.test(h)) return 'notebook';
    if (/^#\/(more|vocab|write|pic|shadow|phrases)/.test(h)) return 'modules';
    if (/^#\/progress/.test(h)) return 'progress';
    if (/^#\/(course|courses)/.test(h)) return 'course';
    if (/^#\/profile/.test(h)) return 'profile';
    return null;
  };
  const tod = () => { const h = new Date().getHours(); return h >= 23 || h < 5 ? 'late' : h < 11 ? 'morning' : h < 14 ? 'noon' : h < 18 ? 'afternoon' : 'evening'; };
  const daysIdle = () => { const k = Object.keys(store.get().activity || {}).sort().pop(); return k ? Math.floor((Date.now() - new Date(k + 'T00:00:00').getTime()) / 864e5) : null; };

  /* Báo sự kiện cho bé: kind = wrongStreak | lowHeart | combo | sessionDone | weak */
  A.buddyEvent = (kind, data) => {
    sessionStorage.setItem(EK, JSON.stringify({ kind, data: data || {}, at: Date.now() }));
    if (kind !== 'sessionDone') window.dispatchEvent(new CustomEvent('buddy:event'));
  };
  const takeEvent = () => {
    let e = null; try { e = JSON.parse(sessionStorage.getItem(EK) || 'null'); } catch (x) { /* bỏ qua */ }
    if (!e) return null;
    /* Xong buổi được giữ tới trang kế tiếp; các sự kiện khác chỉ còn ý nghĩa trong 20 giây */
    if (e.kind === 'sessionDone' && /^#\/learn\//.test(location.hash)) return null;
    sessionStorage.removeItem(EK);
    return e.kind === 'sessionDone' || Date.now() - e.at < 20000 ? e : null;
  };

  /* Chọn câu: trả về { text, ctx } */
  A.bubbleLine = (h) => {
    const id = A.buddy(), bank = B[id] || B.cam, def = short(A.BUDDIES[id].name), me = short(A.bName(id));
    const ev = takeEvent(), vars = {};
    let ctx = null;
    if (ev && bank[ev.kind]) { ctx = ev.kind; Object.assign(vars, ev.data); }
    const seen = JSON.parse(sessionStorage.getItem('itts-bub-once') || '{}'), pg = page(h);
    if (!ctx && A.account && ['home', 'profile', 'course', 'modules'].includes(pg) && !seen.expiry) {
      const a = A.account(), s = a.soon && a.soon.slice().sort((x, y) => x.left - y.left)[0];
      if (s) { ctx = 'expiry'; vars.c = s.short; vars.d = s.left; seen.expiry = 1; }
    }
    if (!ctx && !seen.back) { const d = daysIdle(); if (d != null && d >= 3) { ctx = 'back'; seen.back = 1; } }
    if (!ctx) {
      const n = store.streak ? store.streak() : 0, opts = [];
      if (pg) opts.push(pg, pg, pg, pg);
      opts.push(tod(), tod());
      if (n >= 3) { opts.push('streak', 'streak'); vars.n = n; }
      opts.push('general');
      ctx = opts[Math.floor(Math.random() * opts.length)];
    }
    sessionStorage.setItem('itts-bub-once', JSON.stringify(seen));
    const rec = recent();
    const fill = (t) => t.replace(/\{(\w)\}/g, (m, k) => (vars[k] != null ? vars[k] : ''));
    const fresh = (c) => (bank[c] || []).filter((t) => !rec.includes(fill(t)));
    /* Hết câu mới trong ngữ cảnh này: chuyển sang trang đang mở, giờ trong ngày, câu chung; cùng lắm lấy câu cũ nhất */
    let cands = fresh(ctx);
    if (!cands.length && !ev) for (const c of [pg, tod(), 'general']) { if (c && fresh(c).length) { ctx = c; cands = fresh(c); break; } }
    if (!cands.length) { const pool = bank[ctx] || bank.general; cands = [pool.slice().sort((x, y) => rec.indexOf(fill(x)) - rec.indexOf(fill(y)))[0]]; }
    let text = fill(cands[Math.floor(Math.random() * cands.length)]);
    if (me !== def) text = text.split(def).join(me);
    rec.push(text); sessionStorage.setItem(RK, JSON.stringify(rec.slice(-10)));
    return { text, ctx, ev: !!ev };
  };
  A.bubblePage = page;
})(window.App);

;/* src/js/art.js */
/* Tranh minh họa cho câu hỏi (SVG nét phẳng, cùng phong cách bản phác thảo) */
(function (A) {
  const W = (label, body) => `<svg viewBox="0 0 240 170" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
  A.art = {
    station: () => W('Nhà ga và đoàn tàu', '<rect width="240" height="170" fill="#E8F0FE"/><rect x="0" y="128" width="240" height="42" fill="#C7D7FA"/><rect x="0" y="124" width="240" height="6" fill="#5B6170"/><rect x="26" y="70" width="150" height="54" rx="12" fill="#E11D2A"/><rect x="40" y="82" width="26" height="20" rx="3" fill="#E8F0FE"/><rect x="74" y="82" width="26" height="20" rx="3" fill="#E8F0FE"/><rect x="108" y="82" width="26" height="20" rx="3" fill="#E8F0FE"/><rect x="146" y="82" width="22" height="30" rx="3" fill="#FFF4E6"/><circle cx="56" cy="124" r="8" fill="#1F2430"/><circle cx="146" cy="124" r="8" fill="#1F2430"/><rect x="186" y="28" width="40" height="30" rx="6" fill="#1F2430"/><text x="206" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#FFD166" font-family="Lexend,sans-serif">9:50</text><rect x="204" y="58" width="4" height="66" fill="#5B6170"/>'),
    library: () => W('Thư viện với kệ sách', '<rect width="240" height="170" fill="#F1EAFD"/><rect x="30" y="30" width="180" height="120" rx="6" fill="#FFFFFF"/><rect x="30" y="66" width="180" height="5" fill="#C3A6FF"/><rect x="30" y="106" width="180" height="5" fill="#C3A6FF"/><g fill="#6D3FC8"><rect x="42" y="40" width="10" height="26"/><rect x="56" y="44" width="10" height="22" fill="#E11D2A"/><rect x="70" y="38" width="10" height="28" fill="#1E9E57"/><rect x="96" y="80" width="10" height="26" fill="#FFD166"/><rect x="110" y="84" width="10" height="22"/><rect x="150" y="40" width="10" height="26" fill="#1D4ED8"/><rect x="164" y="118" width="10" height="28" fill="#E8590C"/><rect x="60" y="120" width="10" height="26"/></g><rect x="120" y="22" width="92" height="26" rx="6" fill="#E11D2A"/><text x="166" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF" font-family="Lexend,sans-serif">CLOSED</text>'),
    phone: () => W('Điện thoại có tin nhắn thoại', '<rect width="240" height="170" fill="#E3F7EA"/><rect x="88" y="18" width="64" height="134" rx="12" fill="#1F2430"/><rect x="94" y="30" width="52" height="106" rx="4" fill="#FFFFFF"/><rect x="100" y="40" width="40" height="14" rx="7" fill="#1E9E57"/><rect x="100" y="60" width="32" height="14" rx="7" fill="#D6D9DF"/><rect x="100" y="80" width="40" height="14" rx="7" fill="#1E9E57"/><path d="M164 56 q14 14 0 28 M176 46 q24 24 0 48" stroke="#1E9E57" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="56" cy="60" r="20" fill="#FFB38A"/><rect x="38" y="82" width="36" height="52" rx="14" fill="#E11D2A"/>'),
    shop: () => W('Quầy thanh toán cửa hàng', '<rect width="240" height="170" fill="#FFF4E0"/><rect x="0" y="40" width="240" height="20" fill="#E11D2A"/><path d="M0 60 q15 14 30 0 q15 14 30 0 q15 14 30 0 q15 14 30 0 q15 14 30 0 q15 14 30 0 q15 14 30 0 q15 14 30 0" fill="#E11D2A"/><rect x="40" y="96" width="160" height="54" rx="6" fill="#FFFFFF"/><rect x="120" y="78" width="54" height="34" rx="4" fill="#1F2430"/><rect x="126" y="84" width="42" height="12" fill="#6EE0A0"/><rect x="56" y="108" width="46" height="28" rx="4" fill="#1D4ED8"/><rect x="56" y="114" width="46" height="5" fill="#FFD166"/><path d="M180 112 l20 20 M200 112 l-20 20" stroke="#D61F2C" stroke-width="5" stroke-linecap="round"/>'),
    lantern: () => W('Phố cổ với đèn lồng', '<rect width="240" height="170" fill="#1F2430"/><circle cx="200" cy="30" r="12" fill="#FFD166"/><rect x="0" y="110" width="240" height="60" fill="#3B4150"/><rect x="20" y="60" width="80" height="60" fill="#B26A00"/><path d="M12 64 L60 34 L108 64z" fill="#9A5B00"/><rect x="130" y="66" width="90" height="54" fill="#B26A00"/><path d="M122 70 L175 40 L228 70z" fill="#9A5B00"/><path d="M0 18 Q120 50 240 18" stroke="#5B6170" stroke-width="1.5" fill="none"/><g><ellipse cx="40" cy="34" rx="9" ry="12" fill="#E11D2A"/><ellipse cx="80" cy="42" rx="9" ry="12" fill="#FFD166"/><ellipse cx="120" cy="45" rx="9" ry="12" fill="#E8590C"/><ellipse cx="160" cy="42" rx="9" ry="12" fill="#1E9E57"/></g><rect x="50" y="90" width="18" height="30" fill="#FFD166" opacity=".7"/><rect x="166" y="92" width="18" height="28" fill="#FFD166" opacity=".7"/>'),
    letter: () => W('Phong bì thư và bút', '<rect width="240" height="170" fill="#FFF4E0"/><rect x="40" y="44" width="140" height="96" rx="8" fill="#FFFFFF" stroke="#D6D9DF" stroke-width="2"/><path d="M40 52 L110 100 L180 52" fill="none" stroke="#E11D2A" stroke-width="4"/><rect x="150" y="54" width="20" height="22" rx="2" fill="#1E9E57"/><g transform="rotate(-35 190 110)"><rect x="150" y="104" width="70" height="12" rx="3" fill="#1D4ED8"/><path d="M220 104 l14 6 -14 6z" fill="#FFD166"/></g>'),
    garden: () => W('Vườn rau giữa thành phố', '<rect width="240" height="170" fill="#E8F0FE"/><g fill="#C7D7FA"><rect x="10" y="30" width="40" height="90"/><rect x="56" y="50" width="34" height="70"/><rect x="190" y="20" width="44" height="100"/></g><rect x="0" y="118" width="240" height="52" fill="#8BD17C"/><rect x="96" y="104" width="86" height="30" rx="4" fill="#9A5B00"/><g fill="#1E9E57"><path d="M108 104 q-6 -18 4 -24 q6 12 -4 24z"/><path d="M128 104 q-6 -22 6 -28 q4 14 -6 28z"/><path d="M150 104 q-6 -18 4 -24 q6 12 -4 24z"/><path d="M170 104 q-4 -16 6 -20 q2 12 -6 20z"/></g><circle cx="64" cy="128" r="10" fill="#FFB38A"/><rect x="56" y="138" width="16" height="24" rx="6" fill="#E11D2A"/><circle cx="210" cy="132" r="10" fill="#FFB38A"/><rect x="202" y="142" width="16" height="22" rx="6" fill="#1D4ED8"/>'),
    laptop: () => W('Máy tính xách tay và lớp học trực tuyến', '<rect width="240" height="170" fill="#F1EAFD"/><rect x="50" y="34" width="140" height="90" rx="8" fill="#1F2430"/><rect x="58" y="42" width="124" height="74" rx="3" fill="#FFFFFF"/><rect x="36" y="124" width="168" height="10" rx="4" fill="#5B6170"/><circle cx="90" cy="70" r="10" fill="#FFB38A"/><rect x="80" y="82" width="20" height="18" rx="6" fill="#6D3FC8"/><circle cx="150" cy="70" r="10" fill="#FFB38A"/><rect x="140" y="82" width="20" height="18" rx="6" fill="#1E9E57"/><rect x="112" y="60" width="16" height="30" rx="3" fill="#E9EBEF"/>'),
    home: () => W('Ngôi nhà ở quê', '<rect width="240" height="170" fill="#E8F4FF"/><circle cx="196" cy="36" r="16" fill="#FFD166"/><path d="M0 130 Q60 100 120 125 T240 118 V170 H0z" fill="#8BD17C"/><path d="M0 145 Q80 128 150 142 T240 140 V170 H0z" fill="#5DB55A"/><rect x="70" y="78" width="90" height="62" fill="#FFF4E6"/><path d="M62 82 L115 44 L168 82z" fill="#E11D2A"/><rect x="103" y="104" width="24" height="36" rx="3" fill="#9A5B00"/><rect x="80" y="94" width="16" height="16" rx="2" fill="#7CC4FA"/><rect x="136" y="94" width="16" height="16" rx="2" fill="#7CC4FA"/>'),
    family: () => W('Một gia đình bốn người', '<rect width="240" height="170" fill="#E8F0FE"/><rect x="0" y="140" width="240" height="30" fill="#C7D7FA"/><circle cx="62" cy="58" r="16" fill="#FFB38A"/><rect x="44" y="76" width="36" height="64" rx="14" fill="#1D4ED8"/><circle cx="108" cy="62" r="15" fill="#FFB38A"/><path d="M93 58 q15 -22 30 0" fill="#4B2E1A"/><rect x="92" y="78" width="32" height="62" rx="14" fill="#E11D2A"/><circle cx="150" cy="86" r="12" fill="#FFB38A"/><rect x="137" y="99" width="26" height="41" rx="11" fill="#1E9E57"/><circle cx="186" cy="94" r="10" fill="#FFB38A"/><rect x="175" y="105" width="22" height="35" rx="10" fill="#FFD166"/>'),
    words: () => W('Flashcard', '<rect width="240" height="170" fill="#FDECEC"/><g transform="rotate(-8 90 90)"><rect x="40" y="50" width="100" height="70" rx="10" fill="#FFFFFF" stroke="#D6D9DF" stroke-width="2"/><text x="90" y="92" text-anchor="middle" font-size="16" font-weight="700" fill="#E11D2A" font-family="Lexend,sans-serif">Aa</text></g><g transform="rotate(8 160 90)"><rect x="110" y="44" width="100" height="70" rx="10" fill="#FFFFFF" stroke="#D6D9DF" stroke-width="2"/><text x="160" y="86" text-anchor="middle" font-size="16" font-weight="700" fill="#1E9E57" font-family="Lexend,sans-serif">?</text></g>')
  };
})(window.App);

;/* src/js/data/courses.js */
/* Danh mục khóa học theo kỳ thi và mục tiêu đầu ra */
(function (A) {
  /* Mỗi kỳ thi có nhiều khóa theo mục tiêu đầu ra. owned: học viên đã sở hữu (dữ liệu mẫu cho bản demo).
     content: khóa đã có bài học. Hiện chỉ VSTEP B1 có nội dung. */
  A.EXAMS = {
    VSTEP: { color: '#E11D2A', full: 'Chứng chỉ tiếng Anh bậc 3–5 theo khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam' },
    IELTS: { color: '#1E3A8A', full: 'International English Language Testing System' },
    APTIS: { color: '#0F766E', full: 'Bài thi tiếng Anh APTIS của Hội đồng Anh' }
  };
  A.LEVEL_COLORS = { A2: '#0E7490', B1: '#15803D', B2: '#1D4ED8', C1: '#6D28D9', '6': '#B45309', '5.5': '#B45309', '6.5': '#1D4ED8' };
  A.COURSES = [
    { id: 'vstep-a2', exam: 'VSTEP', target: 'A2', targetName: 'Nền tảng A2', band: 'Pre-VSTEP · cầu nối sang B1', owned: false, content: false, sessions: 24, mins: 120, price: 4000000,
      cover: '', short: 'Xây nền ngữ pháp, từ vựng A1–A2 và làm quen dạng đề VSTEP trước khi vào khóa B1.' },
    { id: 'vstep-b1', exam: 'VSTEP', target: 'B1', targetName: 'Đạt B1', band: 'Điểm VSTEP 4.0–5.5', owned: true, content: true, sessions: 30, mins: 120,
      cover: '', short: 'Đạt B1 với đủ 4 kỹ năng theo đúng dạng đề VSTEP B1–C1, có 2 Full Mock trên máy và chữa 1-1.' },
    { id: 'vstep-b2', exam: 'VSTEP', target: 'B2', targetName: 'Đạt B2', band: 'Điểm VSTEP 6.0–8.0', owned: true, content: false, sessions: 36, mins: 120,
      cover: '', short: 'Bứt tốc lên B2: đọc bài học thuật, nghe bài giảng, luận 4 dạng, nói lập luận chủ đề xã hội.' },
    { id: 'vstep-ld', title: 'VSTEP Luyện đề', exam: 'VSTEP', target: '6', lvlLabel: 'Full test', targetName: 'Giữ vững B1 / B2', band: 'Học ngay trước kỳ thi', owned: false, content: false, sessions: 12, mins: 120, price: 2500000,
      cover: '', short: 'Luyện đề cấp tốc: 6 full test đúng giờ thi thật, chữa Nói và Viết 1-1 sau mỗi đề.' },
    { id: 'aptis-a2', exam: 'APTIS', target: 'A2', targetName: 'Nền tảng A2', band: 'Aptis ESOL General', owned: false, content: false, sessions: 24, mins: 120, price: 4000000,
      cover: '', short: 'Xây nền A2 và làm quen 5 phần thi Aptis: Core, Đọc, Nghe, Nói, Viết.' },
    { id: 'aptis-b1', exam: 'APTIS', target: 'B1', targetName: 'B1 cả 4 kỹ năng', band: 'Core từ 35/50', owned: false, content: false, sessions: 24, mins: 120, price: 5000000,
      cover: '', short: 'Đạt B1 ở cả 4 kỹ năng Aptis, luyện bằng đề mẫu chính thức của Hội đồng Anh.' },
    { id: 'aptis-b1ft', title: 'APTIS B1 Fast Track', exam: 'APTIS', target: 'B1', lvlLabel: 'Cấp tốc', targetName: 'B1 cả 4 kỹ năng', band: '16 buổi cho người đã có nền', owned: false, content: false, sessions: 16, mins: 120, price: 3500000,
      cover: '', short: 'Lộ trình rút gọn lên B1 cho học viên đã có nền khá, đi thẳng vào dạng đề.' },
    { id: 'aptis-b2', exam: 'APTIS', target: 'B2', targetName: 'B2 cả 4 kỹ năng', band: 'Core từ 40/50', owned: false, content: false, sessions: 24, mins: 120, price: 5500000,
      cover: '', short: 'Lên B2 với ngữ pháp nâng cao, đọc nghe bài dài và email trang trọng.' },
    { id: 'ielts-55', exam: 'IELTS', target: '5.5', targetName: 'Band 5.5', band: 'IELTS Academic & General', owned: false, content: false, sessions: 24, mins: 120, price: 6000000,
      cover: '', short: 'Nắm chắc 4 kỹ năng và chiến thuật làm bài để đạt band 5.5.' },
    { id: 'ielts-65', exam: 'IELTS', target: '6.5', targetName: 'Band 6.5', band: 'IELTS Academic & General', owned: false, content: false, sessions: 30, mins: 120, price: 7500000,
      cover: '', short: 'Tăng độ chính xác và độ đa dạng ngôn ngữ để lên band 6.5.' }
  ];
  A.findCourse = (id) => A.COURSES.find((c) => c.id === id) || (id === 'vstep' ? A.COURSES[0] : null);
  /* Ảnh bìa khóa: c.cover là link ảnh (tỉ lệ khoảng 3:1). Để trống thì vẽ bìa mặc định: tranh trang trí không có chữ
     (tên kỳ thi và trình độ đã có ở thân thẻ). Màu theo kỳ thi; bậc thang lên đỉnh, cờ (giữa cờ là logo trung tâm) cắm ở bậc ứng với trình độ của khóa. */
  const STEP = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, '5.5': 3, '6': 4, '6.5': 4 };
  const SKILL_ICONS = [
    'M5 13v-1a7 7 0 0 1 14 0v1M5 13h2.5v5H5zM16.5 13H19v5h-2.5z', /* nghe */
    'M12 7c-2-1.6-4.6-2-7-1.6v11c2.4-.4 5 0 7 1.6 2-1.6 4.6-2 7-1.6v-11c-2.4-.4-5 0-7 1.6zM12 7v11', /* đọc */
    'M15.5 5.5l3 3L9 18l-4 1 1-4zM13.5 7.5l3 3', /* viết */
    'M5 6.5h14v9H11l-4 3v-3H5z' /* nói */
  ];
  A.courseCover = (c) => {
    const ex = (A.EXAMS[c.exam] || {}).color || '#E11D2A', lv = A.LEVEL_COLORS[c.target] || '#334155';
    if (c.cover) return `<div class="c-cover has-img" style="--cx:${ex}"><img src="${A.esc(c.cover)}" alt="" loading="lazy" onerror="this.parentNode.classList.remove('has-img');this.remove()"></div>`;
    const n = STEP[c.target] || 3;
    const steps = [0, 1, 2, 3, 4].map((i) => {
      const x = 340 + i * 44, h = 26 + i * 22, y = 196 - h, on = i < n, top = i === n - 1;
      return `<rect class="cv-st${on ? ' on' : ''}${top ? ' top' : ''}" x="${x}" y="${y}" width="44" height="${h + 30}" rx="${top ? 6 : 2}"/>`;
    }).join('');
    const fx = 340 + (n - 1) * 44 + 22, fy = 196 - (26 + (n - 1) * 22);
    const spots = [[86, 76, -8], [196, 128, 6], [262, 62, 5], [112, 156, -5]];
    const icons = spots.map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><circle class="cv-ic" r="29"/><path class="cv-ip" transform="scale(1.45) translate(-12 -12)" d="${SKILL_ICONS[i]}"/></g>`).join('');
    /* Nền chấm và vòng tròn vẽ bằng CSS; biểu tượng kỹ năng neo trái, bậc thang + cờ luôn nằm trọn ở góc phải dưới,
       co theo chiều cao bìa, nên cờ và logo không bao giờ bị cắt ở mọi trình độ và mọi cỡ màn hình. */
    return `<div class="c-cover" style="--cx:${ex};--cl:${lv}" aria-hidden="true"><svg class="cv-bg" viewBox="40 20 270 180" preserveAspectRatio="xMinYMid meet">${icons}</svg>
      <svg class="cv-climb" viewBox="250 0 350 200" preserveAspectRatio="xMaxYMax meet">
      <path class="cv-trail" d="M250 196 C 280 186, 300 180, 318 168 S ${fx - 60} ${fy + 4}, ${fx - 30} ${fy - 4}"/>${steps}
      <g class="cv-flag" transform="translate(${fx} ${fy})"><path d="M0 0v-54" class="cv-pole"/><path d="M1 -54h56l-10 20 10 20H1z" class="cv-fl"/><image href="assets/favicon.png" x="6" y="-51" width="34" height="34"/></g></svg></div>`;
  };
  A.courseName = (c) => c.title || c.exam + ' ' + c.target;
  A.MAIN_COURSE = 'vstep-b1';
  /* Giá mẫu (tạm) và ưu đãi */
  A.DISCOUNT = 0.3;
  A.money = (n) => n.toLocaleString('vi-VN') + 'đ';
  A.salePrice = (c) => Math.round(c.price * (1 - A.DISCOUNT) / 1000) * 1000;

  /* Định dạng đề VSTEP.3-5 (nguồn: vstep.vnu.edu.vn/test-format) */
  A.VSTEP_FORMAT = [
    { skill: 'listening', time: '~40 phút', parts: '3 phần, 35 câu trắc nghiệm', what: 'Thông báo ngắn, hội thoại, bài nói chuyện/bài giảng' },
    { skill: 'reading', time: '60 phút', parts: '4 bài đọc, 40 câu trắc nghiệm', what: 'Tổng độ dài khoảng 1.900–2.050 từ, độ khó tăng dần' },
    { skill: 'writing', time: '60 phút', parts: '2 bài', what: 'Bài 1: thư/email khoảng 120 từ (1/3 điểm). Bài 2: bài luận khoảng 250 từ (2/3 điểm)' },
    { skill: 'speaking', time: '12 phút', parts: '3 phần', what: 'Tương tác xã hội, thảo luận giải pháp, phát triển chủ đề' }
  ];
  A.VSTEP_LEVELS = [
    { band: 'Dưới 4.0', level: 'Không xét', note: 'Chưa đạt B1' },
    { band: '4.0 – 5.5', level: 'B1', note: 'Giao tiếp các tình huống quen thuộc' },
    { band: '6.0 – 8.0', level: 'B2', note: 'Trình bày, lập luận rõ ràng' },
    { band: '8.5 – 10', level: 'C1', note: 'Sử dụng linh hoạt, hiệu quả' }
  ];
  A.vstepLevel = (s) => s >= 8.5 ? 'C1' : s >= 6 ? 'B2' : s >= 4 ? 'B1' : 'Chưa đạt B1';
})(window.App);

;/* src/js/data/vtopics.js */
/* Bộ sưu tập từ vựng theo Topic. Nội dung tự biên soạn: định nghĩa và ví dụ viết riêng cho The Tutors.
   Mỗi từ: [từ, loại từ, phiên âm, hình (emoji), nghĩa tiếng Anh, nghĩa tiếng Việt, cấp độ, trái nghĩa, đồng nghĩa, ví dụ] */
(function (A) {
  A.VTOPICS = [
    { id: 'job', name: 'Applying for a job', vi: 'Xin việc', level: 'B2', c1: '#DBEAFE', c2: '#EFF6FF', art: ['💼', '📄', '🤝'], words: [
      ['cover letter', 'n', '/ˈkʌvə ˌletə/', '✉️', 'a short letter you send with your CV to explain why you want the job', 'thư xin việc', 'B2', '', 'application letter', 'Keep your cover letter to one page and mention the job title.'],
      ['shortlist', 'v', '/ˈʃɔːtlɪst/', '📋', 'to choose a small group of candidates from all the applicants', 'đưa vào danh sách rút gọn', 'C1', 'reject', 'select, pick out', 'Only five people were shortlisted for an interview.'],
      ['interview', 'n', '/ˈɪntəvjuː/', '🗣️', 'a formal meeting where an employer asks you questions about yourself', 'buổi phỏng vấn', 'B1', '', 'meeting', 'I prepared answers to common questions before my interview.'],
      ['candidate', 'n', '/ˈkændɪdət/', '🧑‍💼', 'a person who is applying for a job', 'ứng viên', 'B2', 'employer', 'applicant', 'The company is looking for a candidate with good English.'],
      ['qualification', 'n', '/ˌkwɒlɪfɪˈkeɪʃn/', '🎓', 'a certificate or degree that shows you have the right skills', 'bằng cấp', 'B2', '', 'certificate, degree', 'You need a teaching qualification for this position.'],
      ['experience', 'n', '/ɪkˈspɪəriəns/', '🛠️', 'knowledge and skills you get from doing a job over time', 'kinh nghiệm', 'B1', 'inexperience', 'background, practice', 'She has three years of experience in sales.'],
      ['salary', 'n', '/ˈsæləri/', '💰', 'the fixed amount of money you are paid for your work, usually monthly', 'lương', 'B1', '', 'pay, wage', 'The salary is good, but the working hours are long.'],
      ['hire', 'v', '/ˈhaɪə/', '✅', 'to give someone a job', 'tuyển dụng, thuê', 'B2', 'fire, dismiss', 'employ, take on', 'The café plans to hire two more waiters this summer.'],
      ['deadline', 'n', '/ˈdedlaɪn/', '⏰', 'the last day or time when something must be done', 'hạn chót', 'B1', '', 'time limit', 'The deadline for applications is 30 June.'],
      ['reference', 'n', '/ˈrefrəns/', '📝', 'a letter from a former teacher or boss about your character and work', 'thư giới thiệu', 'B2', '', 'recommendation', 'My old manager agreed to write me a reference.']
    ] },
    { id: 'school', name: 'At school and university', vi: 'Trường học', level: 'A2', c1: '#FEF3C7', c2: '#FFFBEB', art: ['🎓', '📚', '✏️'], words: [
      ['subject', 'n', '/ˈsʌbdʒɪkt/', '📘', 'an area of knowledge that you study at school', 'môn học', 'A2', '', 'course', 'My favourite subject is geography.'],
      ['timetable', 'n', '/ˈtaɪmteɪbl/', '🗓️', 'a list that shows when each class happens', 'thời khóa biểu', 'A2', '', 'schedule', 'Check the timetable to see when maths starts.'],
      ['homework', 'n', '/ˈhəʊmwɜːk/', '📓', 'work that a teacher gives you to do at home', 'bài tập về nhà', 'A1', '', 'assignment', 'I always finish my homework before dinner.'],
      ['exam', 'n', '/ɪɡˈzæm/', '📝', 'a formal test of what you know', 'kỳ thi', 'A2', '', 'test', 'We have an English exam next Monday.'],
      ['pass', 'v', '/pɑːs/', '✅', 'to succeed in an exam or test', 'thi đỗ', 'A2', 'fail', 'succeed', 'He studied hard and passed all his exams.'],
      ['graduate', 'v', '/ˈɡrædʒueɪt/', '🎓', 'to finish your studies at a university and get a degree', 'tốt nghiệp', 'B1', 'drop out', 'finish, complete', 'She graduated from Hue University in 2023.'],
      ['lecture', 'n', '/ˈlektʃə/', '👩‍🏫', 'a long talk on a subject given to students at a university', 'bài giảng', 'B1', '', 'talk, lesson', 'The history lecture lasted two hours.'],
      ['scholarship', 'n', '/ˈskɒləʃɪp/', '🏅', 'money given to a good student to help pay for their studies', 'học bổng', 'B2', 'tuition fee', 'grant, award', 'He won a scholarship to study in Australia.'],
      ['classmate', 'n', '/ˈklɑːsmeɪt/', '🧑‍🤝‍🧑', 'a person in the same class as you', 'bạn cùng lớp', 'A2', '', 'schoolmate', 'I still meet my old classmates every year.'],
      ['library', 'n', '/ˈlaɪbrəri/', '🏛️', 'a place where you can read or borrow books', 'thư viện', 'A1', '', '', 'The library is quiet, so I study there.']
    ] },
    { id: 'money', name: 'Money', vi: 'Tiền bạc', level: 'B1', c1: '#DCFCE7', c2: '#F0FDF4', art: ['💵', '🏦', '🪙'], words: [
      ['save', 'v', '/seɪv/', '🐷', 'to keep money so that you can use it later', 'tiết kiệm', 'A2', 'spend, waste', 'put aside', 'I save a little money every month for a trip.'],
      ['afford', 'v', '/əˈfɔːd/', '🛒', 'to have enough money to pay for something', 'có đủ tiền mua', 'B1', '', 'manage to pay', 'We can\'t afford a new car this year.'],
      ['budget', 'n', '/ˈbʌdʒɪt/', '📊', 'a plan of how much money you will spend', 'ngân sách', 'B1', '', 'spending plan', 'Our budget for the party is two million dong.'],
      ['loan', 'n', '/ləʊn/', '🏦', 'money that you borrow and must pay back', 'khoản vay', 'B1', 'deposit', 'credit, debt', 'He took out a loan to open a small shop.'],
      ['cash', 'n', '/kæʃ/', '💵', 'money in coins or notes, not a card', 'tiền mặt', 'A2', '', 'notes and coins', 'Some street sellers only accept cash.'],
      ['discount', 'n', '/ˈdɪskaʊnt/', '🏷️', 'an amount taken off the normal price', 'giảm giá', 'B1', 'surcharge', 'reduction', 'Students get a ten per cent discount here.'],
      ['earn', 'v', '/ɜːn/', '💼', 'to get money for the work you do', 'kiếm (tiền)', 'B1', 'lose', 'make, receive', 'She earns extra money by teaching online.'],
      ['receipt', 'n', '/rɪˈsiːt/', '🧾', 'a piece of paper that shows you have paid', 'hóa đơn, biên lai', 'B1', '', 'proof of purchase', 'Keep the receipt in case you need to return it.'],
      ['wealthy', 'adj', '/ˈwelθi/', '💎', 'having a lot of money', 'giàu có', 'B2', 'poor', 'rich, well-off', 'Only wealthy families could buy a house there.']
    ] },
    { id: 'tech', name: 'Computers', vi: 'Máy tính', level: 'B2', c1: '#E0E7FF', c2: '#EEF2FF', art: ['💻', '🖱️', '⌨️'], words: [
      ['download', 'v', '/ˌdaʊnˈləʊd/', '⬇️', 'to copy a file from the internet to your device', 'tải xuống', 'A2', 'upload', 'save', 'Download the app to watch the lessons offline.'],
      ['password', 'n', '/ˈpɑːswɜːd/', '🔑', 'a secret word you type to use an account', 'mật khẩu', 'A2', '', 'passcode', 'Never share your password with anyone.'],
      ['device', 'n', '/dɪˈvaɪs/', '📱', 'a machine or tool made for a special purpose, like a phone', 'thiết bị', 'B1', '', 'gadget', 'You can study on any device: phone, tablet or laptop.'],
      ['software', 'n', '/ˈsɒftweə/', '🧩', 'programs that tell a computer what to do', 'phần mềm', 'B1', 'hardware', 'program, application', 'The school bought new software for the language lab.'],
      ['update', 'v', '/ʌpˈdeɪt/', '🔄', 'to add the newest changes or information to something', 'cập nhật', 'B1', '', 'upgrade, refresh', 'Update your phone to fix the problem.'],
      ['crash', 'v', '/kræʃ/', '💥', '(of a computer) to stop working suddenly', 'bị treo, sập', 'B2', 'run smoothly', 'break down, freeze', 'My laptop crashed and I lost my essay.'],
      ['back up', 'phr v', '/ˌbæk ˈʌp/', '💾', 'to make a copy of files so you do not lose them', 'sao lưu', 'B2', 'delete', 'copy, save', 'Back up your photos before you reset the phone.'],
      ['secure', 'adj', '/sɪˈkjʊə/', '🔒', 'safe from attack or danger', 'an toàn, bảo mật', 'B2', 'vulnerable', 'safe, protected', 'Use a secure network when you pay online.'],
      ['user-friendly', 'adj', '/ˌjuːzə ˈfrendli/', '👍', 'easy for people to use or understand', 'dễ sử dụng', 'B2', 'complicated', 'easy to use', 'The new website is much more user-friendly.']
    ] },
    { id: 'travel', name: 'Travelling', vi: 'Du lịch', level: 'A2', c1: '#FFE4E6', c2: '#FFF1F2', art: ['✈️', '🧳', '🗺️'], words: [
      ['luggage', 'n', '/ˈlʌɡɪdʒ/', '🧳', 'the bags you take with you when you travel', 'hành lý', 'A2', '', 'baggage', 'You can take one piece of luggage on the plane.'],
      ['passport', 'n', '/ˈpɑːspɔːt/', '🛂', 'an official document you need to travel to other countries', 'hộ chiếu', 'A2', '', '', 'Don\'t forget your passport at the hotel!'],
      ['book', 'v', '/bʊk/', '📅', 'to arrange to have a seat, room or ticket in advance', 'đặt (vé, phòng)', 'A2', 'cancel', 'reserve', 'We booked a room near the beach.'],
      ['delay', 'n', '/dɪˈleɪ/', '⏳', 'a time when something is late', 'sự chậm trễ', 'B1', '', 'hold-up', 'There was a two-hour delay because of the storm.'],
      ['destination', 'n', '/ˌdestɪˈneɪʃn/', '📍', 'the place where you are going', 'điểm đến', 'B1', 'starting point', 'end point', 'Da Lat is a popular destination for couples.'],
      ['sightseeing', 'n', '/ˈsaɪtsiːɪŋ/', '📸', 'visiting interesting places as a tourist', 'tham quan', 'A2', '', 'touring', 'We spent the morning sightseeing in the old town.'],
      ['souvenir', 'n', '/ˌsuːvəˈnɪə/', '🎁', 'something you buy to remember a place you visited', 'quà lưu niệm', 'B1', '', 'memento', 'I bought a small lantern as a souvenir.'],
      ['crowded', 'adj', '/ˈkraʊdɪd/', '👥', 'full of people', 'đông đúc', 'A2', 'empty, quiet', 'busy, packed', 'The beach is very crowded at weekends.'],
      ['journey', 'n', '/ˈdʒɜːni/', '🛤️', 'the act of travelling from one place to another', 'chuyến đi, hành trình', 'A2', '', 'trip', 'The train journey from Hanoi to Hue takes about 13 hours.'],
      ['abroad', 'adv', '/əˈbrɔːd/', '🌏', 'in or to a foreign country', 'ở nước ngoài', 'B1', 'at home', 'overseas', 'She wants to study abroad after university.']
    ] },
    { id: 'animals', name: 'Animals', vi: 'Động vật', level: 'A2', c1: '#FFEDD5', c2: '#FFF7ED', art: ['🦊', '🐘', '🐦'], words: [
      ['pet', 'n', '/pet/', '🐶', 'an animal you keep at home for company', 'thú cưng', 'A1', 'wild animal', '', 'Do you have any pets?'],
      ['wild', 'adj', '/waɪld/', '🐅', 'living in nature, not looked after by people', 'hoang dã', 'A2', 'tame, domestic', 'untamed', 'Tigers are wild animals.'],
      ['feed', 'v', '/fiːd/', '🥣', 'to give food to a person or animal', 'cho ăn', 'A2', 'starve', 'nourish', 'I feed the cat twice a day.'],
      ['endangered', 'adj', '/ɪnˈdeɪndʒəd/', '🐼', 'at risk of disappearing from the world', 'có nguy cơ tuyệt chủng', 'B2', 'common', 'threatened', 'The saola is an endangered animal in Vietnam.'],
      ['habitat', 'n', '/ˈhæbɪtæt/', '🌳', 'the natural home of an animal or plant', 'môi trường sống', 'B2', '', 'home, environment', 'Cutting down forests destroys many habitats.'],
      ['farm', 'n', '/fɑːm/', '🐄', 'land used for growing crops or keeping animals', 'trang trại', 'A1', '', 'ranch', 'My grandparents keep ducks on their farm.'],
      ['hunt', 'v', '/hʌnt/', '🏹', 'to chase and kill animals for food or sport', 'săn bắt', 'B1', 'protect', 'chase', 'Owls hunt at night.'],
      ['protect', 'v', '/prəˈtekt/', '🛡️', 'to keep someone or something safe', 'bảo vệ', 'B1', 'harm, endanger', 'defend, guard', 'Laws should protect rare birds.']
    ] },
    { id: 'health', name: 'Health and fitness', vi: 'Sức khỏe', level: 'B1', c1: '#CCFBF1', c2: '#F0FDFA', art: ['🏃', '🥗', '❤️'], words: [
      ['healthy', 'adj', '/ˈhelθi/', '🥗', 'good for your body; not ill', 'khỏe mạnh, lành mạnh', 'A2', 'unhealthy', 'fit, well', 'Eating fruit every day is a healthy habit.'],
      ['exercise', 'n', '/ˈeksəsaɪz/', '🏋️', 'physical activity to keep your body strong', 'tập thể dục', 'A2', '', 'workout, training', 'Thirty minutes of exercise a day is enough.'],
      ['symptom', 'n', '/ˈsɪmptəm/', '🤒', 'a sign that you have an illness', 'triệu chứng', 'B2', '', 'sign', 'A high temperature is a common symptom of flu.'],
      ['recover', 'v', '/rɪˈkʌvə/', '🩹', 'to become well again after being ill or hurt', 'hồi phục', 'B1', 'worsen', 'get better, heal', 'It took him two weeks to recover from the cold.'],
      ['diet', 'n', '/ˈdaɪət/', '🍎', 'the food you usually eat', 'chế độ ăn', 'B1', '', 'eating habits', 'A balanced diet includes vegetables and protein.'],
      ['stress', 'n', '/stres/', '😣', 'a feeling of worry caused by problems', 'căng thẳng', 'B1', 'relaxation', 'pressure, tension', 'Exams can cause a lot of stress.'],
      ['prescription', 'n', '/prɪˈskrɪpʃn/', '💊', 'a note from a doctor saying what medicine you need', 'đơn thuốc', 'B2', '', '', 'The doctor gave me a prescription for my cough.'],
      ['injury', 'n', '/ˈɪndʒəri/', '🦵', 'damage to the body, for example in an accident', 'chấn thương', 'B1', '', 'wound, hurt', 'He missed the match because of a knee injury.']
    ] },
    { id: 'env', name: 'The environment', vi: 'Môi trường', level: 'B2', c1: '#D9F99D', c2: '#F7FEE7', art: ['🌍', '♻️', '🌱'], words: [
      ['pollution', 'n', '/pəˈluːʃn/', '🏭', 'damage to air, water or land by harmful substances', 'ô nhiễm', 'B1', '', 'contamination', 'Air pollution is serious in big cities.'],
      ['recycle', 'v', '/ˌriːˈsaɪkl/', '♻️', 'to treat used things so they can be used again', 'tái chế', 'B1', 'throw away', 'reuse', 'We recycle paper, cans and plastic bottles.'],
      ['climate change', 'n', '/ˈklaɪmət tʃeɪndʒ/', '🌡️', 'long-term changes in the Earth\'s weather and temperature', 'biến đổi khí hậu', 'B2', '', 'global warming', 'Climate change is causing more floods in the Mekong Delta.'],
      ['renewable', 'adj', '/rɪˈnjuːəbl/', '☀️', '(of energy) coming from sources that never run out, like sun or wind', 'tái tạo', 'B2', 'non-renewable', 'sustainable, green', 'Vietnam is investing in renewable energy.'],
      ['waste', 'n', '/weɪst/', '🗑️', 'things that are thrown away because they are no longer useful', 'rác thải', 'B1', '', 'rubbish, garbage', 'Restaurants produce a lot of food waste.'],
      ['reduce', 'v', '/rɪˈdjuːs/', '📉', 'to make something smaller in amount', 'giảm', 'B1', 'increase', 'cut, lower', 'Bring your own bag to reduce plastic use.'],
      ['flood', 'n', '/flʌd/', '🌊', 'a large amount of water covering land that is usually dry', 'lũ lụt', 'B1', 'drought', 'deluge', 'The flood damaged hundreds of homes.'],
      ['eco-friendly', 'adj', '/ˌiːkəʊ ˈfrendli/', '🌱', 'not harmful to the environment', 'thân thiện với môi trường', 'B2', 'harmful', 'green', 'Bamboo straws are an eco-friendly choice.']
    ] },
    { id: 'food', name: 'Food and cooking', vi: 'Ẩm thực', level: 'A2', c1: '#FEE2E2', c2: '#FEF2F2', art: ['🍜', '🥢', '🍳'], words: [
      ['recipe', 'n', '/ˈresəpi/', '📖', 'instructions for cooking a dish', 'công thức nấu ăn', 'B1', '', 'instructions', 'My mother\'s recipe for spring rolls is a secret.'],
      ['ingredient', 'n', '/ɪnˈɡriːdiənt/', '🧄', 'one of the foods you use to make a dish', 'nguyên liệu', 'B1', '', 'component', 'Fish sauce is a key ingredient in Vietnamese food.'],
      ['spicy', 'adj', '/ˈspaɪsi/', '🌶️', 'having a strong hot taste', 'cay', 'A2', 'mild', 'hot', 'Hue beef noodle soup is quite spicy.'],
      ['boil', 'v', '/bɔɪl/', '♨️', 'to cook something in very hot water', 'luộc, đun sôi', 'A2', 'freeze', '', 'Boil the eggs for eight minutes.'],
      ['fry', 'v', '/fraɪ/', '🍳', 'to cook food in hot oil', 'chiên, rán', 'A2', '', 'sauté', 'She fried some fish for lunch.'],
      ['delicious', 'adj', '/dɪˈlɪʃəs/', '😋', 'tasting very good', 'ngon', 'A2', 'tasteless', 'tasty', 'The street food in Saigon is delicious.'],
      ['vegetarian', 'n', '/ˌvedʒəˈteəriən/', '🥦', 'a person who does not eat meat or fish', 'người ăn chay', 'B1', 'meat eater', '', 'Many restaurants now have dishes for vegetarians.'],
      ['portion', 'n', '/ˈpɔːʃn/', '🍽️', 'the amount of food for one person', 'khẩu phần', 'B2', '', 'serving', 'The portions in this restaurant are huge.']
    ] },
    { id: 'net', name: 'Communication and the Internet', vi: 'Giao tiếp & Internet', level: 'B2', c1: '#F3E8FF', c2: '#FAF5FF', art: ['💬', '🌐', '📶'], words: [
      ['social media', 'n', '/ˌsəʊʃl ˈmiːdiə/', '📱', 'websites and apps that let people share content and talk online', 'mạng xã hội', 'B1', '', 'social networks', 'Teenagers spend hours on social media every day.'],
      ['post', 'v', '/pəʊst/', '📤', 'to put a message or picture online', 'đăng (bài)', 'B1', 'delete', 'share, upload', 'He posted photos of his trip.'],
      ['follower', 'n', '/ˈfɒləʊə/', '👥', 'someone who chooses to see your posts online', 'người theo dõi', 'B1', '', 'fan, subscriber', 'Her cooking channel has 50,000 followers.'],
      ['reliable', 'adj', '/rɪˈlaɪəbl/', '✔️', 'that you can trust', 'đáng tin cậy', 'B2', 'unreliable', 'trustworthy, dependable', 'Wikipedia is not always a reliable source.'],
      ['fake news', 'n', '/ˌfeɪk ˈnjuːz/', '🚫', 'false stories that look like real news', 'tin giả', 'B2', 'facts', 'misinformation', 'Check the source before you share fake news.'],
      ['privacy', 'n', '/ˈprɪvəsi/', '🙈', 'the right to keep your personal life secret', 'quyền riêng tư', 'B2', 'publicity', 'confidentiality', 'Change your settings to protect your privacy.'],
      ['connect', 'v', '/kəˈnekt/', '🔗', 'to join or link people or things together', 'kết nối', 'B1', 'disconnect', 'link, join', 'Video calls help families connect across countries.'],
      ['addicted', 'adj', '/əˈdɪktɪd/', '🔁', 'unable to stop doing something', 'nghiện', 'B2', '', 'hooked', 'Some children are addicted to online games.'],
      ['face-to-face', 'adj', '/ˌfeɪs tə ˈfeɪs/', '🧑‍🤝‍🧑', 'in person, not by phone or online', 'trực tiếp, gặp mặt', 'B2', 'online, remote', 'in person', 'I prefer face-to-face conversations to texting.']
    ] }
  ];
  A.vtopic = (id) => A.VTOPICS.find((t) => t.id === id);
  A.POS = { n: 'n', v: 'v', adj: 'adj', adv: 'adv', 'phr v': 'phr v' };
})(window.App);

;/* src/js/data/vstep.js */
/* =========================================================
   Nội dung khóa VSTEP — soạn theo cấu trúc một buổi học của handout:
   1 Vocabulary · 2 Noticing · 3 Grammar · 4 Practice · 5 VSTEP
   Mỗi trang có đúng MỘT tương tác; học viên bấm "Tiếp" cho đến hết buổi.
   Câu hỏi do trung tâm soạn theo dạng đề VSTEP, không phải đề thi chính thức.

   Các loại trang (kind):
   cards    – thẻ từ: đoán nghĩa từ ví dụ rồi lật xem nghĩa
   theory   – bảng lý thuyết + 1 câu kiểm tra nhanh
   dialogue – lời thoại (có nút nghe) + 1 câu hỏi
   mc       – trắc nghiệm (có thể kèm tranh, câu, đoạn đọc hoặc đoạn nghe)
   type     – gõ đáp án vào chỗ trống
   order    – bấm các ô chữ để ghép thành câu
   speak    – nói theo giờ, ghi âm (nếu trình duyệt cho phép) và tự chấm
   write    – viết bài, đếm từ, tự chấm theo tiêu chí
   ========================================================= */
(function (A) {
  A.VSTEP_SESSIONS = [
    {
      id: 'v1', no: 1, title: 'All about you', sub: 'Where are you from? – I’m from Hue. And you?', mins: 45,
      focus: [['G', 'Thì hiện tại đơn & hiện tại tiếp diễn'], ['V', 'Thói quen hằng ngày'], ['VSTEP', 'Listening Part 1, Speaking Part 1']],
      parts: [
        {
          key: 'vocab', name: 'Vocabulary', title: 'Daily routines', mins: 10,
          tips: ['Đọc câu ví dụ trước, đoán nghĩa rồi mới lật thẻ.', 'Học theo cụm: get up early, have lunch, go to work.', 'Đọc to câu ví dụ để nhớ cả cách phát âm.'],
          pages: [
            { kind: 'cards', instr: 'Đọc câu ví dụ, đoán nghĩa của cụm từ in đậm rồi bấm vào thẻ để xem nghĩa.',
              items: [
                ['grow up', 'lớn lên', 'I grew up in Hue, but now I live in Hanoi.'],
                ['live with', 'sống cùng', 'At the moment I live with my parents and my younger brother.'],
                ['get up', 'thức dậy, ra khỏi giường', 'I wake up at six, but I don’t get up until quarter past.'],
                ['commute', 'đi lại giữa nhà và nơi làm', 'I commute to work by motorbike. It takes 20 minutes.'],
                ['have lunch', 'ăn trưa', 'We normally have lunch at a small rice restaurant near the office.'],
                ['free time', 'thời gian rảnh', 'In my free time, I watch Korean films on my phone.']
              ] },
            { kind: 'match', p: 'Nối cụm từ với nghĩa tiếng Việt', pairs: [['grow up', 'lớn lên'], ['live with', 'sống cùng'], ['get up', 'thức dậy'], ['commute', 'đi lại tới chỗ làm']], ro: [2, 0, 3, 1], ex: 'Bốn cụm từ chính của phần Vocabulary.' },
            { kind: 'mc', instr: 'Chọn đáp án đúng.', pic: 'home', p: '“grow up” nghĩa là gì?', opts: ['Lớn lên', 'Thức dậy', 'Sống cùng', 'Đi lại'], a: 0, ex: 'Grow up = lớn lên. “I grew up in Hue” = Tôi lớn lên ở Huế.' },
            { kind: 'mc', instr: 'Chọn từ còn thiếu.', pic: 'family', s: 'I ____ with my parents and my younger brother.', p: 'Chọn động từ đúng', opts: ['live', 'grow', 'get', 'commute'], a: 0, ex: 'Live with = sống cùng ai đó.' },
            { kind: 'type', instr: 'Gõ từ còn thiếu.', p: 'Hoàn thành câu hỏi', s: 'What time do you usually get ____?', acc: ['up'], a: 'up', ex: 'Get up = thức dậy, ra khỏi giường.' },
            { kind: 'mc', instr: 'Chọn câu trả lời phù hợp nhất.', pic: 'station', p: '“How do you commute to work?”', opts: ['By bus. It takes about 30 minutes.', 'I work in a bank.', 'At 8 a.m.', 'Yes, I do.'], a: 0, ex: 'Commute hỏi về cách đi lại. Trả lời: By + phương tiện + thời gian.' },
            { kind: 'type', instr: 'Gõ cụm từ nghĩa là “thời gian rảnh”.', p: 'In my ____ ____, I play badminton.', acc: ['free time'], a: 'free time', ex: 'Free time = thời gian rảnh.' }
          ]
        },
        {
          key: 'notice', name: 'Noticing', title: 'Find the rule', mins: 5,
          tips: ['Tự tìm quy tắc trước khi đọc lý thuyết sẽ giúp nhớ lâu hơn.', 'Để ý từ đứng ngay trước chủ ngữ trong câu hỏi.', 'Dấu hiệu thời gian: every day, usually → hiện tại đơn; now, at the moment → hiện tại tiếp diễn.'],
          pages: [
            { kind: 'dialogue', instr: 'Nghe hoặc đọc lời thoại. Tom vừa đến câu lạc bộ tiếng Anh và làm quen với Minh.',
              lines: [['Tom', 'Hi, I’m Tom. Where are you from?'], ['Minh', 'I’m from Nam Dinh, but I live in Hanoi now. And you?'], ['Tom', 'I’m from Melbourne. What do you do?'], ['Minh', 'I’m an accountant, but at the moment I’m studying for my VSTEP exam.'], ['Tom', 'Great! What time do you usually get up?'], ['Minh', 'At six. I start work at eight.']],
              p: 'Minh đang làm gì trong thời gian này?', opts: ['Làm kế toán ở Nam Dinh', 'Ôn thi VSTEP', 'Dạy tiếng Anh', 'Chuyển đến Melbourne'], a: 1, ex: '“At the moment I’m studying for my VSTEP exam” – hành động đang diễn ra trong giai đoạn này.' },
            { kind: 'mc', instr: 'Tìm quy tắc.', p: 'Trong câu “What do you do?” và “What time do you usually get up?”, từ nào đứng ngay trước chủ ngữ “you”?', opts: ['do', 'what', 'usually', 'time'], a: 0, ex: 'Câu hỏi với động từ thường cần trợ động từ do/does/did đứng trước chủ ngữ.' },
            { kind: 'mc', instr: 'Tìm quy tắc.', s: '“I live in Hanoi now.” và “At the moment I’m studying for my VSTEP exam.”', p: 'Câu nào nói về việc tạm thời, đang diễn ra?', opts: ['Câu 1: I live in Hanoi', 'Câu 2: I’m studying for my exam', 'Cả hai', 'Không câu nào'], a: 1, ex: 'Be + V-ing (I’m studying) diễn tả việc tạm thời, đang diễn ra quanh thời điểm nói.' }
          ]
        },
        {
          key: 'grammar', name: 'Grammar', title: 'Present simple & continuous', mins: 10,
          tips: ['Hiện tại đơn: thói quen, sự thật, lịch trình.', 'Hiện tại tiếp diễn: việc đang xảy ra, việc tạm thời.', 'Động từ chỉ trạng thái (like, know, want) thường không dùng V-ing.'],
          pages: [
            { kind: 'theory', instr: 'Đọc bảng, rồi trả lời câu kiểm tra ở dưới.', title: 'A. Hiện tại đơn – thói quen và sự thật',
              head: ['Chủ ngữ', 'Động từ', 'Phần còn lại'],
              rows: [['I / You / We / They', 'work', 'in a bank.'], ['He / She / It', 'works', 'from 8 to 5.'], ['Do you', 'get up', 'early?'], ['Where does she', 'live', '?']],
              note: 'Dấu hiệu: always, usually, often, every day, on Mondays.',
              p: 'Chọn câu đúng.', opts: ['She work in a hospital.', 'She works in a hospital.', 'She working in a hospital.', 'She is work in a hospital.'], a: 1, ex: 'He/She/It + động từ thêm -s/-es: She works.' },
            { kind: 'theory', instr: 'Đọc bảng, rồi trả lời câu kiểm tra ở dưới.', title: 'B. Hiện tại tiếp diễn – đang xảy ra, tạm thời',
              head: ['Chủ ngữ', 'am / is / are', 'V-ing'],
              rows: [['I', 'am', 'studying for an exam.'], ['My sister', 'is', 'living in Da Nang this year.'], ['Are you', '—', 'working at the moment?']],
              note: 'Dấu hiệu: now, at the moment, this week, these days. Không dùng V-ing với like, know, want, need.',
              p: 'Chọn câu đúng.', opts: ['I am knowing the answer.', 'I know the answer.', 'I knowing the answer.', 'I does know the answer.'], a: 1, ex: 'Know là động từ chỉ trạng thái, không dùng ở dạng tiếp diễn.' },
            { kind: 'theory', instr: 'Đọc lỗi người Việt hay mắc, rồi trả lời câu kiểm tra.', title: 'C. Lỗi thường gặp',
              head: ['Sai', 'Đúng'],
              rows: [['Where you live?', 'Where do you live?'], ['She don’t like coffee.', 'She doesn’t like coffee.'], ['I am go to work by bus.', 'I go to work by bus.'], ['What are you do now?', 'What are you doing now?']],
              note: 'Tự kiểm tra 3 bước: (1) Tìm chủ ngữ. (2) Thói quen hay đang diễn ra? (3) Đúng dạng động từ chưa?',
              p: 'Câu nào SAI?', opts: ['Do you usually cook dinner?', 'He is watching TV now.', 'Where works your sister?', 'They don’t live here.'], a: 2, ex: 'Câu đúng: Where does your sister work?' }
          ]
        },
        {
          key: 'practice', name: 'Practice', title: 'Present simple & continuous', mins: 10,
          tips: ['Xác định dấu hiệu thời gian trước khi chọn thì.', 'Câu hỏi có do/does thì động từ chính ở nguyên mẫu.', 'Sai thì đọc lại phần Grammar rồi làm lại.'],
          pages: [
            { kind: 'mc', instr: 'Chọn đáp án đúng.', s: 'Look! The children ____ in the garden.', p: 'Chọn dạng đúng của động từ', opts: ['play', 'plays', 'are playing', 'is playing'], a: 2, ex: '“Look!” cho thấy hành động đang diễn ra → are playing.' },
            { kind: 'mc', instr: 'Chọn đáp án đúng.', s: 'My father ____ the newspaper every morning.', p: 'Chọn dạng đúng của động từ', opts: ['read', 'reads', 'is reading', 'reading'], a: 1, ex: '“Every morning” là thói quen; chủ ngữ ngôi 3 số ít → reads.' },
            { kind: 'order', instr: 'Bấm các ô chữ theo đúng thứ tự để tạo câu hỏi.', p: 'Sắp xếp thành câu hỏi đúng', bank: ['does', 'your', 'Where', 'work', 'sister'], a: 'Where does your sister work', ex: 'Từ để hỏi + does + chủ ngữ + động từ nguyên mẫu.' },
            { kind: 'type', instr: 'Gõ dạng đúng của động từ trong ngoặc.', p: 'Hoàn thành câu', s: 'I can’t talk now. I ____ (drive).', acc: ['am driving', "'m driving", '’m driving'], a: 'am driving', ex: '“Now” → hiện tại tiếp diễn: I am driving.' },
            { kind: 'order', instr: 'Bấm các ô chữ theo đúng thứ tự để tạo câu hỏi.', p: 'Sắp xếp thành câu hỏi đúng', bank: ['you', 'are', 'What', 'reading', 'these days'], a: 'What are you reading these days', ex: '“These days” → việc tạm thời: What are you reading…?' },
            { kind: 'mc', type: 'Đúng hay sai', instr: 'Đúng hay sai?', s: '“She is wanting a new phone.”', p: 'Đúng hay sai?', opts: ['Đúng', 'Sai'], a: 1, ex: 'Want là động từ chỉ trạng thái: She wants a new phone.' }
          ]
        },
        {
          key: 'exam', name: 'VSTEP', title: 'Listening Part 1 & Speaking Part 1', mins: 15,
          tips: ['Listening Part 1: 8 thông báo/hướng dẫn ngắn, mỗi bài 1 câu hỏi. Đọc câu hỏi trước khi nghe.', 'Cẩn thận bẫy “thông tin bị sửa lại”: was… but now, instead.', 'Speaking Part 1 (tương tác xã hội): trả lời thẳng + 1 lý do + 1 ví dụ.'],
          pages: [
            { kind: 'mc', instr: 'Listening Part 1. Bấm nghe thông báo rồi chọn đáp án.', pic: 'station',
              audio: 'Attention please. The train to Hai Phong, which was scheduled to leave at nine fifteen, will now depart at nine fifty from platform four.',
              p: 'When will the train leave?', opts: ['9:15', '9:50', '9:05', '4:00'], a: 1, ex: '“Was scheduled to leave at 9:15” là thông tin cũ. “Will now depart at 9:50” mới là đáp án.' },
            { kind: 'mc', instr: 'Listening Part 1. Bấm nghe thông báo rồi chọn đáp án.', pic: 'library',
              audio: 'Good morning, students. Please remember that the library will be closed this Saturday for maintenance. It will reopen on Monday at eight a.m.',
              p: 'Why is the library closed?', opts: ['For a holiday', 'For maintenance', 'For a staff meeting', 'For an exam'], a: 1, ex: '“Closed this Saturday for maintenance” = đóng cửa để bảo trì.' },
            { kind: 'mc', instr: 'Listening Part 1. Bấm nghe tin nhắn rồi chọn đáp án.', pic: 'phone',
              audio: 'Hi Tom, it’s Lan. I was going to meet you at the café at six, but I have to stay late at work. Can we meet at seven thirty instead?',
              p: 'What time will they probably meet?', opts: ['6:00', '6:30', '7:00', '7:30'], a: 3, ex: '“Instead” báo hiệu thông tin được thay đổi: gặp lúc 7:30.' },
            { kind: 'speak', instr: 'Speaking Part 1 – Social interaction. Trả lời câu hỏi trong 30 giây.', q: 'Let’s talk about your daily routine. What do you usually do in the morning?', lim: 30,
              sample: 'I usually get up at six and do some exercise. Then I have breakfast with my family because it’s the only time we can talk together. For example, this morning we had pho and chatted about the weekend.',
              checks: ['Trả lời thẳng', 'Có lý do', 'Có ví dụ'] },
            { kind: 'speak', instr: 'Speaking Part 1 – Social interaction. Trả lời câu hỏi trong 30 giây.', q: 'What are you doing these days to improve your English?', lim: 30,
              sample: 'These days I’m studying for my VSTEP exam, so I’m practising every evening. I’m also watching English videos on YouTube because they help me with listening.',
              checks: ['Dùng thì tiếp diễn đúng', 'Có lý do', 'Có ví dụ'] }
          ]
        }
      ],
      self: [
        ['Dùng hiện tại đơn cho thói quen (I usually get up at six)', 'Đọc lại Grammar A, làm lại Practice 2'],
        ['Dùng hiện tại tiếp diễn cho việc tạm thời (I’m studying for…)', 'Đọc lại Grammar B, làm lại Practice 4'],
        ['Đặt câu hỏi đúng trật tự với do/does', 'Đọc lại Grammar C'],
        ['Nghe bắt thông tin bị sửa lại trong Listening Part 1', 'Nghe lại VSTEP 1–3'],
        ['Trả lời 1 câu Speaking Part 1 trong 30 giây', 'Học khung trả lời thẳng + lý do + ví dụ']
      ]
    },
    {
      id: 'v2', no: 2, title: 'Places & hometown', sub: 'Hue is quieter than Hanoi, but it’s more beautiful.', mins: 50,
      focus: [['G', 'So sánh hơn & so sánh nhất'], ['V', 'Tính từ miêu tả nơi chốn'], ['VSTEP', 'Reading Part 1, Writing Task 1']],
      parts: [
        {
          key: 'vocab', name: 'Vocabulary', title: 'Describing places', mins: 10,
          tips: ['Học tính từ theo cặp trái nghĩa: crowded – peaceful.', 'Thêm trạng từ cho tự nhiên: really, quite, a bit.', 'Ghi lại 3 tính từ để tả quê bạn.'],
          pages: [
            { kind: 'cards', instr: 'Đọc câu ví dụ, đoán nghĩa của tính từ in đậm rồi bấm vào thẻ để xem nghĩa.',
              items: [
                ['crowded', 'đông đúc', 'The Old Quarter is always crowded at the weekend.'],
                ['peaceful', 'yên bình', 'My village is very peaceful. You can hear the birds.'],
                ['polluted', 'ô nhiễm', 'The air in big cities is often polluted.'],
                ['historic', 'có giá trị lịch sử', 'Hue is a historic city with many old temples.'],
                ['convenient', 'thuận tiện', 'Living near a market is really convenient.'],
                ['lively', 'sôi động, nhộn nhịp', 'Da Nang is a lively city with lots of cafés.']
              ] },
            { kind: 'match', p: 'Nối tính từ với nghĩa tiếng Việt', pairs: [['crowded', 'đông đúc'], ['peaceful', 'yên bình'], ['polluted', 'ô nhiễm'], ['lively', 'sôi động']], ro: [3, 1, 0, 2], ex: 'Học theo cặp: crowded ≠ peaceful.' },
            { kind: 'mc', instr: 'Chọn từ trái nghĩa.', pic: 'home', p: 'Từ trái nghĩa với “crowded” là…', opts: ['lively', 'peaceful', 'polluted', 'modern'], a: 1, ex: 'Crowded (đông đúc) ≠ peaceful/quiet (yên bình).' },
            { kind: 'mc', instr: 'Chọn từ còn thiếu.', pic: 'lantern', s: 'Hoi An is a ____ town with houses that are over 200 years old.', p: 'Chọn tính từ phù hợp', opts: ['polluted', 'historic', 'convenient', 'crowded'], a: 1, ex: 'Nhà hơn 200 năm tuổi → historic (có giá trị lịch sử).' },
            { kind: 'type', instr: 'Gõ tính từ nghĩa là “thuận tiện”.', p: 'Living near a bus stop is very ____.', acc: ['convenient'], a: 'convenient', ex: 'Convenient = thuận tiện.' },
            { kind: 'mc', instr: 'Chọn câu tự nhiên nhất.', p: 'Bạn muốn nói thành phố hơi ồn.', opts: ['The city is a bit noisy.', 'The city is bit noise.', 'The city is a noisy bit.', 'The city noisy a bit.'], a: 0, ex: 'A bit + tính từ = hơi…: a bit noisy.' }
          ]
        },
        {
          key: 'notice', name: 'Noticing', title: 'Find the rule', mins: 5,
          tips: ['Để ý tính từ ngắn và tính từ dài thay đổi thế nào khi so sánh.', 'Sau so sánh hơn luôn có than.', 'Good, bad, far có dạng bất quy tắc.'],
          pages: [
            { kind: 'dialogue', instr: 'Nghe hoặc đọc lời thoại. Lan và Mai đang so sánh quê của mình.',
              lines: [['Lan', 'Hue is quieter than Hanoi, and the food is cheaper.'], ['Mai', 'Yes, but Hanoi is more exciting. There are more things to do.'], ['Lan', 'True. But I think Hue is the most beautiful city in Vietnam!'], ['Mai', 'Well, the weather in Hue is worse. It rains a lot in autumn.']],
              p: 'Theo Lan, thành phố đẹp nhất Việt Nam là…', opts: ['Hanoi', 'Hue', 'Da Nang', 'Hoi An'], a: 1, ex: '“Hue is the most beautiful city in Vietnam.”' },
            { kind: 'mc', instr: 'Tìm quy tắc.', s: 'quiet → quieter · cheap → cheaper · exciting → more exciting', p: 'Tính từ dài (2 âm tiết trở lên) so sánh hơn thế nào?', opts: ['Thêm -er', 'Thêm more phía trước', 'Thêm most phía trước', 'Không thay đổi'], a: 1, ex: 'Tính từ dài: more + adj + than (more exciting than).' },
            { kind: 'mc', instr: 'Tìm quy tắc.', s: 'The weather in Hue is worse.', p: '“worse” là dạng so sánh hơn của…', opts: ['bad', 'good', 'far', 'wet'], a: 0, ex: 'Bad → worse → the worst (bất quy tắc).' }
          ]
        },
        {
          key: 'grammar', name: 'Grammar', title: 'Comparatives & superlatives', mins: 10,
          tips: ['Một âm tiết: -er / the -est.', 'Kết thúc bằng -y: bỏ y thêm -ier / -iest (busy → busier).', 'Hai âm tiết trở lên: more / the most.'],
          pages: [
            { kind: 'theory', instr: 'Đọc bảng, rồi trả lời câu kiểm tra ở dưới.', title: 'A. So sánh hơn và so sánh nhất',
              head: ['Tính từ', 'So sánh hơn', 'So sánh nhất'],
              rows: [['cheap', 'cheaper than', 'the cheapest'], ['big', 'bigger than', 'the biggest'], ['busy', 'busier than', 'the busiest'], ['modern', 'more modern than', 'the most modern'], ['good / bad', 'better / worse', 'the best / the worst']],
              note: 'Nhấn mạnh: much / a lot / a bit + so sánh hơn (much bigger, a bit cheaper).',
              p: 'Chọn câu đúng.', opts: ['Da Nang is more big than Hue.', 'Da Nang is bigger than Hue.', 'Da Nang is biggest than Hue.', 'Da Nang is the bigger than Hue.'], a: 1, ex: 'Big → bigger (gấp đôi phụ âm) + than.' },
            { kind: 'theory', instr: 'Đọc bảng, rồi trả lời câu kiểm tra ở dưới.', title: 'B. So sánh bằng',
              head: ['Cấu trúc', 'Ví dụ'],
              rows: [['as + adj + as', 'My town is as quiet as a village.'], ['not as + adj + as', 'Hue is not as crowded as Hanoi.']],
              note: '“Not as … as” là cách nói lịch sự hơn so với “less … than”.',
              p: '“Hue is not as crowded as Hanoi” nghĩa là…', opts: ['Hue đông hơn Hà Nội', 'Hue ít đông hơn Hà Nội', 'Hue đông bằng Hà Nội', 'Hà Nội ít đông hơn Hue'], a: 1, ex: 'Not as crowded as = không đông bằng.' }
          ]
        },
        {
          key: 'practice', name: 'Practice', title: 'Comparing places', mins: 10,
          tips: ['Đếm âm tiết của tính từ trước khi chọn -er hay more.', 'Có “the” và “in/of” → thường là so sánh nhất.', 'Sai thì xem lại Grammar A.'],
          pages: [
            { kind: 'mc', instr: 'Chọn đáp án đúng.', s: 'Ho Chi Minh City is ____ city in Vietnam.', p: 'Chọn dạng đúng', opts: ['the largest', 'larger', 'the most large', 'more large'], a: 0, ex: '“In Vietnam” → so sánh nhất: the largest.' },
            { kind: 'type', instr: 'Gõ dạng so sánh hơn của tính từ trong ngoặc.', p: 'Hoàn thành câu', s: 'Life in the countryside is ____ (peaceful) than life in the city.', acc: ['more peaceful'], a: 'more peaceful', ex: 'Peaceful có 2 âm tiết → more peaceful.' },
            { kind: 'order', instr: 'Bấm các ô chữ theo đúng thứ tự.', p: 'Sắp xếp thành câu đúng', bank: ['is', 'than', 'Hanoi', 'busier', 'Hue'], a: 'Hanoi is busier than Hue', ex: 'Busy → busier + than.' },
            { kind: 'mc', instr: 'Chọn đáp án đúng.', s: 'The traffic today is ____ than yesterday.', p: 'Chọn dạng đúng', opts: ['badder', 'more bad', 'worse', 'worst'], a: 2, ex: 'Bad → worse (bất quy tắc).' },
            { kind: 'type', instr: 'Gõ từ còn thiếu.', p: 'Hoàn thành câu so sánh bằng', s: 'My hometown is not as big ____ Da Nang.', acc: ['as'], a: 'as', ex: 'Not as + adj + as.' }
          ]
        },
        {
          key: 'exam', name: 'VSTEP', title: 'Reading Part 1 & Writing Task 1', mins: 15,
          tips: ['Reading: đọc lướt (skimming) tìm ý chính, đọc quét (scanning) tìm tên, số, ngày.', 'Câu hỏi thường diễn đạt lại (paraphrase) ý trong bài.', 'Writing Task 1: thư/email khoảng 120 từ, trả lời đủ mọi ý trong đề.'],
          pages: [
            { kind: 'mc', instr: 'Reading. Đọc đoạn văn rồi trả lời câu hỏi.', passage: { title: 'Hoi An Old Town', text: ['Hoi An, a small city in central Vietnam, was an important trading port from the 15th to the 19th century. Today, its well-preserved Old Town attracts millions of visitors every year.', 'In 1999, UNESCO recognised it as a World Heritage Site. Visitors especially enjoy the lantern festival, which takes place on the 14th day of every lunar month, when the streets are lit only by colourful lanterns.'] },
              p: 'What is the passage mainly about?', opts: ['Hoi An’s history and attractions', 'How to make lanterns', 'Vietnam’s economy', 'Trading in the 19th century'], a: 0, ex: 'Đoạn 1 nói về lịch sử, đoạn 2 nói về điểm hấp dẫn → ý chính là lịch sử và điểm thu hút.' },
            { kind: 'mc', instr: 'Reading. Đọc lại đoạn văn rồi trả lời câu hỏi.', passage: { title: 'Hoi An Old Town', text: ['Hoi An, a small city in central Vietnam, was an important trading port from the 15th to the 19th century. Today, its well-preserved Old Town attracts millions of visitors every year.', 'In 1999, UNESCO recognised it as a World Heritage Site. Visitors especially enjoy the lantern festival, which takes place on the 14th day of every lunar month, when the streets are lit only by colourful lanterns.'] },
              p: 'The word “well-preserved” is closest in meaning to…', opts: ['newly built', 'kept in good condition', 'very crowded', 'recently damaged'], a: 1, ex: 'Well-preserved = được giữ gìn tốt (kept in good condition).' },
            { kind: 'mc', instr: 'Reading. Đọc lại đoạn văn rồi trả lời câu hỏi.', passage: { title: 'Hoi An Old Town', text: ['Hoi An, a small city in central Vietnam, was an important trading port from the 15th to the 19th century. Today, its well-preserved Old Town attracts millions of visitors every year.', 'In 1999, UNESCO recognised it as a World Heritage Site. Visitors especially enjoy the lantern festival, which takes place on the 14th day of every lunar month, when the streets are lit only by colourful lanterns.'] },
              p: 'According to the passage, which statement is TRUE?', opts: ['Hoi An is still a major port today.', 'The lantern festival happens once a year.', 'UNESCO recognised Hoi An in 1999.', 'Few tourists visit Hoi An.'], a: 2, ex: '“In 1999, UNESCO recognised it as a World Heritage Site.”' },
            { kind: 'mc', instr: 'Writing Task 1. Chọn câu mở đầu phù hợp.', pic: 'letter', p: 'Bạn của bạn hỏi về quê bạn. Câu mở đầu email nào phù hợp nhất?', opts: ['Dear Sir or Madam, I am writing to complain…', 'Hi Anna, thanks for your email. It was great to hear from you!', 'To whom it may concern,', 'Yours faithfully, Lan'], a: 1, ex: 'Thư cho bạn bè là thư thân mật: Hi + tên, cảm ơn thư của bạn.' },
            { kind: 'write', instr: 'Writing Task 1. Viết email khoảng 120 từ.', min: 120, lim: 1200,
              prompt: 'You received an email from your English friend, Anna: “I’m planning to visit Vietnam next summer. Can you tell me about your hometown? What is it like, what can I do there, and when is the best time to visit?” Write an email to Anna answering her questions.',
              sample: 'Hi Anna,\n\nThanks for your email. It’s great that you’re coming to Vietnam!\n\nI’m from Hue, a historic city in central Vietnam. It’s much quieter than Hanoi, and the people are really friendly. There are lots of things to do. You can visit the Imperial City, take a boat trip on the Perfume River and try bun bo Hue, which is the most famous dish here.\n\nThe best time to visit is from February to April, because the weather is cooler and it doesn’t rain much. Try to avoid October and November, when there are often floods.\n\nLet me know your plans and I’ll show you around!\n\nBest wishes,\nLan',
              checks: ['Trả lời đủ 3 ý', 'Có lời chào & kết thư', 'Dùng so sánh hơn/nhất', 'Đủ khoảng 120 từ'] }
          ]
        }
      ],
      self: [
        ['Dùng 6 tính từ miêu tả nơi chốn', 'Xem lại thẻ từ ở phần Vocabulary'],
        ['So sánh hơn với -er và more', 'Đọc lại Grammar A, làm lại Practice 2'],
        ['So sánh nhất và dạng bất quy tắc (better, worse)', 'Đọc lại Grammar A'],
        ['Tìm ý chính và đoán nghĩa từ trong Reading', 'Làm lại VSTEP 1–3'],
        ['Viết email thân mật khoảng 120 từ', 'So bài với bài mẫu ở phần Đáp án']
      ]
    }
  ];

  /* Các buổi tiếp theo trong lộ trình (đang cập nhật) */
  A.VSTEP_UPCOMING = [
    { no: 3, title: 'Work & study', focus: 'Thì quá khứ đơn · Listening Part 2' },
    { no: 4, title: 'Health & lifestyle', focus: 'Should / must · Speaking Part 2' },
    { no: 5, title: 'Technology', focus: 'Hiện tại hoàn thành · Reading Part 2' },
    { no: 6, title: 'Environment', focus: 'Câu điều kiện · Writing Task 2' },
    { no: 7, title: 'Travel & culture', focus: 'Mệnh đề quan hệ · Listening Part 3' },
    { no: 8, title: 'Mock test', focus: 'Thi thử 4 kỹ năng · Speaking Part 3' }
  ];

  A.findSession = (id) => A.VSTEP_SESSIONS.find((s) => s.id === id);
  /* Trải phẳng các trang của một buổi: [{pi, gi, page}] */
  A.flatPages = (s) => { const out = []; s.parts.forEach((p, pi) => p.pages.forEach((page, gi) => out.push({ pi, gi, page }))); return out; };
})(window.App);

;/* src/js/data/practice.js */
/* Đề luyện VSTEP rút gọn theo từng kỹ năng (trung tâm tự soạn theo dạng đề, không phải đề chính thức) */
(function (A) {
  A.PRACTICE = [
    {
      id: 'reading-1', skill: 'reading', title: 'Reading mini test 1', mins: 12, level: 'B1–B2',
      desc: '1 bài đọc, 6 câu hỏi: ý chính, chi tiết, từ vựng trong ngữ cảnh, suy luận.',
      passage: { title: 'The rise of urban gardens', text: [
        'In many Vietnamese cities, people are turning rooftops, balconies and small empty spaces into gardens. In Ho Chi Minh City alone, the number of rooftop gardens has grown quickly over the last ten years, as more families worry about the safety of vegetables sold in markets.',
        'Supporters say urban gardens bring several benefits. First, they provide fresh, clean food. Second, plants help to cool buildings during the hot season, which can reduce electricity bills. However, the main benefit, according to many gardeners, is social: neighbours who share a garden talk to each other more and feel less isolated.',
        'Not everyone is enthusiastic, though. Some building managers worry that heavy soil and water tanks may damage old roofs. Others point out that gardening takes time, and many young professionals simply do not have enough of it.',
        'Despite these concerns, local authorities in several cities have started to offer free training courses and seeds. Experts believe that, with proper planning, urban gardens could become a normal part of city life within the next decade.'
      ] },
      qs: [
        { p: 'What is the passage mainly about?', opts: ['How to build a rooftop garden', 'The growth, benefits and problems of urban gardens', 'Food safety in Vietnamese markets', 'Electricity prices in big cities'], a: 1, ex: 'Bài nói về sự phát triển (đoạn 1), lợi ích (đoạn 2), lo ngại (đoạn 3) và triển vọng (đoạn 4).' },
        { p: 'According to paragraph 1, why are more families starting gardens?', opts: ['They want to sell vegetables.', 'They are worried about market vegetables.', 'The government pays them.', 'Their roofs are empty.'], a: 1, ex: '“as more families worry about the safety of vegetables sold in markets”.' },
        { p: 'What do many gardeners consider the MAIN benefit?', opts: ['Cheaper electricity', 'Fresh food', 'Stronger relationships with neighbours', 'Cooler buildings'], a: 2, ex: '“the main benefit, according to many gardeners, is social”.' },
        { p: 'The word “isolated” in paragraph 2 is closest in meaning to…', opts: ['lonely', 'healthy', 'busy', 'excited'], a: 0, ex: 'Isolated = cô lập, cô đơn ≈ lonely.' },
        { p: 'Which problem is NOT mentioned in paragraph 3?', opts: ['Damage to old roofs', 'Lack of time', 'Insects and pests', 'Heavy soil and water'], a: 2, ex: 'Bài không nhắc tới sâu bệnh (insects and pests).' },
        { p: 'What can be inferred from the last paragraph?', opts: ['Urban gardens will soon disappear.', 'Authorities are supporting urban gardening.', 'Experts dislike urban gardens.', 'Training courses are expensive.'], a: 1, ex: 'Chính quyền cung cấp khóa học và hạt giống miễn phí → đang ủng hộ.' }
      ]
    },
    {
      id: 'listening-1', skill: 'listening', title: 'Listening mini test 1', mins: 10, level: 'B1',
      desc: '5 câu dạng Part 1 và Part 2: thông báo ngắn và hội thoại. Bấm nghe từng đoạn.',
      qs: [
        { audio: 'Customers are reminded that the shop no longer accepts cheques. You can pay by cash or by card at any till.', p: 'Which payment method is NOT accepted?', opts: ['Cash', 'Card', 'Cheque', 'All are accepted'], a: 2, ex: '“no longer accepts cheques”.' },
        { audio: 'Please call the reception on extension two four seven if you need extra towels.', p: 'What number should guests call?', opts: ['247', '274', '427', '742'], a: 0, ex: 'Two – four – seven = 247.' },
        { audio: 'Welcome aboard. Today’s flight to Da Nang will take approximately one hour and twenty minutes. We expect to land at eleven forty.', p: 'How long is the flight?', opts: ['1 hour', '1 hour 20 minutes', '1 hour 40 minutes', '2 hours'], a: 1, ex: '“approximately one hour and twenty minutes”.' },
        { audio: 'Man: Have you decided where to go this summer? Woman: I wanted to go to Da Lat, but the hotels are fully booked, so I’ll visit my grandparents in Nha Trang instead.', p: 'Why isn’t the woman going to Da Lat?', opts: ['It is too expensive.', 'The hotels are full.', 'The weather is bad.', 'Her grandparents live there.'], a: 1, ex: '“the hotels are fully booked”.' },
        { audio: 'Man: How will you get to Nha Trang? Woman: By train. It’s cheaper than flying and I can enjoy the view along the coast.', p: 'How will the woman travel?', opts: ['By plane', 'By bus', 'By train', 'By car'], a: 2, ex: '“By train. It’s cheaper than flying.”' }
      ]
    },
    {
      id: 'writing-1', skill: 'writing', title: 'Writing Task 1 – Email', mins: 20, level: 'B1–B2', min: 120,
      desc: 'Viết thư/email khoảng 120 từ. Có bộ đếm từ, đồng hồ và tiêu chí tự chấm.',
      prompt: 'You have just moved to a new city for work. Your friend, Nam, wrote to you: “How is your new life? What is your new job like, and what do you do in your free time?” Write an email to Nam. You should write at least 120 words.',
      checks: ['Trả lời đủ các ý của đề', 'Đúng định dạng thư (chào, mở, thân, kết)', 'Đa dạng cấu trúc câu', 'Dùng từ nối (however, because, so…)', 'Ít lỗi ngữ pháp, chính tả'],
      sample: 'Hi Nam,\n\nThanks for your email. Sorry I didn’t write sooner, but I’ve been really busy since I moved to Da Nang.\n\nMy new job is great. I work for a travel company, so I spend most of the day answering customers’ emails and planning tours. My colleagues are friendly and always ready to help me. However, I sometimes have to work late in the peak season.\n\nIn my free time, I usually go swimming at My Khe beach, which is only ten minutes from my flat. At the weekend, I often explore the city with my new friends and try local food like mi Quang.\n\nWhy don’t you come and visit me next month? I’d love to show you around.\n\nBest wishes,\nLan'
    },
    {
      id: 'writing-2', skill: 'writing', title: 'Writing Task 2 – Essay', mins: 40, level: 'B2–C1', min: 250,
      desc: 'Viết bài luận khoảng 250 từ, nêu quan điểm và lập luận có ví dụ.',
      prompt: 'Some people think that students should study online at home, while others believe that studying in a classroom is better. Discuss both views and give your own opinion. You should write at least 250 words.',
      checks: ['Mở bài nêu rõ quan điểm', 'Mỗi đoạn thân bài có 1 ý chính + ví dụ', 'Có kết luận', 'Từ nối mạch lạc', 'Từ vựng học thuật, ít lỗi'],
      sample: 'Mở bài: Diễn đạt lại đề + nêu quan điểm (ví dụ: học kết hợp là tốt nhất).\nThân bài 1: Lợi ích của học trực tuyến – linh hoạt thời gian, tiết kiệm chi phí đi lại, học lại bài giảng; ví dụ cụ thể.\nThân bài 2: Lợi ích của học trên lớp – tương tác trực tiếp, kỷ luật, kỹ năng xã hội; ví dụ cụ thể.\nKết luận: Tóm tắt hai phía và nhắc lại quan điểm của bạn.'
    },
    {
      id: 'speaking-1', skill: 'speaking', title: 'Speaking – 3 phần', mins: 12, level: 'B1–C1',
      desc: 'Tương tác xã hội, thảo luận giải pháp, phát triển chủ đề. Có đồng hồ chuẩn bị và nói.',
      stages: [
        { part: 'Part 1 – Social interaction', q: 'Let’s talk about your free time. What do you usually do at the weekend?', prep: 0, lim: 30 },
        { part: 'Part 1 – Social interaction', q: 'Do you prefer spending your free time alone or with friends? Why?', prep: 0, lim: 30 },
        { part: 'Part 2 – Solution discussion', q: 'Your company wants to help staff stay healthy. Which is the best idea: a free gym membership, a healthy lunch menu, or a weekly sports day?', options: ['Free gym membership', 'Healthy lunch menu', 'Weekly sports day'], prep: 60, lim: 120 },
        { part: 'Part 3 – Topic development', q: 'Learning a foreign language brings many benefits.', mind: ['Better jobs', 'Travel', 'Understanding cultures', 'Your own idea'], prep: 60, lim: 180 }
      ]
    }
  ];
})(window.App);

;/* src/js/data/extra.js */
/* Nội dung bổ sung: thêm đề luyện, từ vựng theo chủ đề, bài chép chính tả.
   Trung tâm tự soạn theo dạng đề VSTEP, không phải đề thi chính thức. */
(function (A) {
  /* ---------- Thêm đề luyện ---------- */
  A.PRACTICE.push(
    {
      id: 'reading-2', skill: 'reading', title: 'Reading mini test 2', mins: 12, level: 'B1',
      desc: '1 bài đọc về làm việc từ xa, 6 câu hỏi: chi tiết, từ vựng, quan điểm tác giả.',
      passage: { title: 'Working from home: a new normal?', text: [
        'A few years ago, working from home was rare in Vietnam. Today, many companies, especially in technology and marketing, allow staff to work remotely for two or three days a week.',
        'For employees, the biggest advantage is saving time. Thanh, a designer in Hanoi, used to spend nearly two hours a day in traffic. “Now I use that time to exercise and cook proper meals,” she says.',
        'However, remote work is not perfect. Some people find it hard to separate work and home life, and they end up answering emails late at night. Others miss chatting with colleagues and feel less motivated.',
        'Most managers now prefer a mixed model. Staff come to the office for meetings and teamwork, and stay at home for tasks that need concentration. In the writer’s view, this balance is likely to last.'
      ] },
      qs: [
        { p: 'Which industries are mentioned as allowing remote work?', opts: ['Banking and tourism', 'Technology and marketing', 'Education and health', 'Food and retail'], a: 1, ex: '“especially in technology and marketing”.' },
        { p: 'What does Thanh do with the time she saves?', opts: ['She works longer hours.', 'She sleeps more.', 'She exercises and cooks.', 'She studies English.'], a: 2, ex: '“I use that time to exercise and cook proper meals”.' },
        { p: 'The word “separate” in paragraph 3 is closest in meaning to…', opts: ['mix', 'keep apart', 'enjoy', 'repeat'], a: 1, ex: 'Separate = tách riêng ≈ keep apart.' },
        { p: 'Which is a problem of remote work mentioned in the text?', opts: ['Higher costs', 'Slow internet', 'Feeling less motivated', 'Losing the job'], a: 2, ex: '“feel less motivated”.' },
        { p: 'What do most managers prefer?', opts: ['Full-time office work', 'Full-time remote work', 'A mix of office and home', 'Working at night'], a: 2, ex: '“Most managers now prefer a mixed model”.' },
        { p: 'What is the writer’s opinion about the mixed model?', opts: ['It will probably continue.', 'It will soon end.', 'It is too expensive.', 'It only suits designers.'], a: 0, ex: '“this balance is likely to last”.' }
      ]
    },
    {
      id: 'reading-3', skill: 'reading', title: 'Reading mini test 3', mins: 14, level: 'B2',
      desc: '1 bài đọc về rác thải nhựa, 6 câu hỏi: ý chính, suy luận, mục đích đoạn văn.',
      passage: { title: 'Saying no to single-use plastic', text: [
        'Every day, Vietnamese households throw away thousands of tonnes of plastic bags, cups and straws. Because most of this waste is used only once, environmental groups call it “single-use plastic”.',
        'In recent years, a growing number of coffee shops have replaced plastic straws with ones made from rice, grass or bamboo. Several supermarkets now wrap vegetables in banana leaves instead of plastic film.',
        'These changes are encouraging, but critics argue that they are too small. They believe that real progress requires stricter laws, such as charging customers for every plastic bag, as many European countries already do.',
        'Individuals can still make a difference. Carrying a reusable bottle or shopping bag may seem minor, but when millions of people do it, the effect on the environment can be significant.'
      ] },
      qs: [
        { p: 'Why is it called “single-use plastic”?', opts: ['It is made in one factory.', 'It is used only once.', 'It costs very little.', 'It is only one colour.'], a: 1, ex: '“most of this waste is used only once”.' },
        { p: 'What have some supermarkets started to use?', opts: ['Paper boxes', 'Banana leaves', 'Glass jars', 'Metal cans'], a: 1, ex: '“wrap vegetables in banana leaves”.' },
        { p: 'What do critics want?', opts: ['More coffee shops', 'Cheaper plastic', 'Stricter laws', 'More supermarkets'], a: 2, ex: '“real progress requires stricter laws”.' },
        { p: 'The word “significant” in the last paragraph is closest in meaning to…', opts: ['important', 'strange', 'harmful', 'expensive'], a: 0, ex: 'Significant = đáng kể ≈ important.' },
        { p: 'What is the purpose of the last paragraph?', opts: ['To criticise shoppers', 'To show individuals can help', 'To describe European laws', 'To sell reusable bottles'], a: 1, ex: '“Individuals can still make a difference”.' },
        { p: 'What can be inferred about European countries?', opts: ['They ban all plastic.', 'Customers there pay for plastic bags.', 'They use banana leaves.', 'They produce no waste.'], a: 1, ex: '“charging customers for every plastic bag, as many European countries already do”.' }
      ]
    },
    {
      id: 'listening-2', skill: 'listening', title: 'Listening mini test 2', mins: 10, level: 'B1',
      desc: '5 câu: thông báo ở trường, sân bay và hội thoại đặt lịch.',
      qs: [
        { audio: 'Attention students. The library will close early today, at four thirty, because of staff training. It will open as usual tomorrow at seven.', p: 'What time will the library close today?', opts: ['4:00', '4:30', '7:00', '7:30'], a: 1, ex: '“close early today, at four thirty”.' },
        { audio: 'Passengers on flight VN two one five to Ho Chi Minh City, please go to gate twelve. Boarding will begin in ten minutes.', p: 'Which gate should passengers go to?', opts: ['Gate 2', 'Gate 10', 'Gate 12', 'Gate 15'], a: 2, ex: '“please go to gate twelve”.' },
        { audio: 'Woman: I’d like to book a table for Saturday evening. Man: For how many people? Woman: Six, but two of them are children.', p: 'How many people is the table for?', opts: ['2', '4', '6', '8'], a: 2, ex: '“Six, but two of them are children”.' },
        { audio: 'Man: Is the English club still on Thursday? Woman: No, it moved to Wednesday because the room is busy on Thursdays.', p: 'Why did the English club change its day?', opts: ['The teacher is busy.', 'The room is not free.', 'Students asked for it.', 'It is a holiday.'], a: 1, ex: '“the room is busy on Thursdays”.' },
        { audio: 'Man: Shall we take a taxi to the museum? Woman: It’s only ten minutes on foot, and the weather is lovely. Let’s walk.', p: 'How will they get to the museum?', opts: ['By taxi', 'By bus', 'On foot', 'By bike'], a: 2, ex: '“Let’s walk”.' }
      ]
    },
    {
      id: 'listening-3', skill: 'listening', title: 'Listening mini test 3', mins: 12, level: 'B2',
      desc: '5 câu dạng Part 3: bài nói ngắn về sức khỏe và thói quen ngủ.',
      qs: [
        { audio: 'Today I want to talk about sleep. Research shows that adults need between seven and nine hours of sleep a night, yet one in three people regularly get less than six.', p: 'How many hours of sleep do adults need?', opts: ['5 to 6', '6 to 7', '7 to 9', '9 to 10'], a: 2, ex: '“between seven and nine hours”.' },
        { audio: 'One of the main reasons is screen time. The blue light from phones tells the brain that it is still daytime, so we find it harder to fall asleep.', p: 'Why does screen time affect sleep?', opts: ['Phones are noisy.', 'Blue light confuses the brain.', 'People read too much.', 'Phones are expensive.'], a: 1, ex: '“blue light ... tells the brain that it is still daytime”.' },
        { audio: 'Lack of sleep does not only make us tired. It also weakens our memory and makes us more likely to catch colds.', p: 'Which effect of poor sleep is mentioned?', opts: ['Weight gain', 'Weaker memory', 'Bad eyesight', 'Back pain'], a: 1, ex: '“weakens our memory”.' },
        { audio: 'So what can we do? My first tip is simple: keep the same bedtime every day, even at weekends.', p: 'What is the speaker’s first tip?', opts: ['Sleep longer at weekends', 'Keep the same bedtime', 'Drink warm milk', 'Exercise at night'], a: 1, ex: '“keep the same bedtime every day”.' },
        { audio: 'And finally, try to leave your phone outside the bedroom. Many of my students say this small change made the biggest difference.', p: 'According to the speaker, what made the biggest difference for students?', opts: ['Buying a new bed', 'Leaving the phone outside', 'Drinking less coffee', 'Going to bed early'], a: 1, ex: '“leave your phone outside the bedroom ... made the biggest difference”.' }
      ]
    },
    {
      id: 'writing-3', skill: 'writing', title: 'Writing Task 1 – Email phàn nàn', mins: 20, level: 'B1–B2', min: 120,
      desc: 'Viết email phàn nàn lịch sự khoảng 120 từ, nêu vấn đề và đề xuất cách giải quyết.',
      prompt: 'You bought a pair of headphones online, but they stopped working after one week. Write an email to the shop. In your email, explain what you bought, describe the problem and say what you want the shop to do. You should write at least 120 words.',
      checks: ['Nêu rõ sản phẩm và thời gian mua', 'Mô tả vấn đề cụ thể', 'Nêu yêu cầu (đổi, trả, hoàn tiền)', 'Giọng văn lịch sự, trang trọng', 'Có lời chào và kết thư phù hợp'],
      sample: 'Dear Sir or Madam,\n\nI am writing to complain about a pair of wireless headphones that I bought from your website on 2nd March (order number 4581).\n\nAt first, the headphones worked well. However, after only one week, the left side stopped producing any sound, even when fully charged. I have tried connecting them to two different phones, but the problem is still there.\n\nAs the headphones are still under warranty, I would like you to replace them with a new pair. If this is not possible, I would prefer a full refund.\n\nI have attached a copy of my receipt. I look forward to hearing from you soon.\n\nYours faithfully,\nMinh Tran'
    },
    {
      id: 'writing-4', skill: 'writing', title: 'Writing Task 2 – Essay công nghệ', mins: 40, level: 'B2–C1', min: 250,
      desc: 'Bài luận quan điểm khoảng 250 từ về điện thoại thông minh và trẻ em.',
      prompt: 'Many children now have their own smartphones at a young age. Do the advantages of this outweigh the disadvantages? Give reasons and examples. You should write at least 250 words.',
      checks: ['Trả lời thẳng câu hỏi ở mở bài', 'Cân nhắc cả lợi và hại', 'Ví dụ cụ thể', 'Kết luận nhất quán với mở bài', 'Từ nối và từ vựng chủ đề công nghệ'],
      sample: 'Mở bài: Ngày càng nhiều trẻ có điện thoại riêng; quan điểm: tác hại lớn hơn lợi ích nếu không có giới hạn.\nThân bài 1 (lợi ích): liên lạc với bố mẹ, an toàn; học trực tuyến, tra cứu nhanh. Ví dụ: ứng dụng học từ vựng.\nThân bài 2 (tác hại): nghiện mạng xã hội, giảm vận động, ảnh hưởng giấc ngủ; nguy cơ gặp nội dung xấu. Ví dụ: trẻ thức khuya chơi game.\nKết bài: Tác hại lớn hơn; nên chờ đến tuổi lớn hơn hoặc dùng điện thoại có giới hạn, bố mẹ quản lý thời gian.'
    },
    {
      id: 'speaking-2', skill: 'speaking', title: 'Speaking – chủ đề du lịch', mins: 12, level: 'B1–B2',
      desc: 'Bộ câu hỏi 3 phần về du lịch và quê hương, có đồng hồ chuẩn bị và nói.',
      stages: [
        { part: 'Part 1 – Social interaction', q: 'Let’s talk about travel. Where did you go on your last holiday?', prep: 0, lim: 30 },
        { part: 'Part 1 – Social interaction', q: 'Do you prefer travelling by plane or by train? Why?', prep: 0, lim: 30 },
        { part: 'Part 2 – Solution discussion', q: 'Your class is planning a two-day trip. Which is the best choice: a beach in Nha Trang, the mountains in Sa Pa, or a city tour of Hue?', options: ['Beach in Nha Trang', 'Mountains in Sa Pa', 'City tour of Hue'], prep: 60, lim: 120 },
        { part: 'Part 3 – Topic development', q: 'Tourism brings both benefits and problems to local communities.', mind: ['Jobs and income', 'Pollution and crowds', 'Culture exchange', 'Your own idea'], prep: 60, lim: 180 }
      ]
    }
  );

  /* ---------- Từ vựng theo chủ đề (ngoài các buổi học) ---------- */
  A.VOCAB_TOPICS = [
    ['Công việc', [
      ['apply for a job', 'nộp đơn xin việc', 'She applied for a job at a bank last month.'],
      ['colleague', 'đồng nghiệp', 'My colleagues are friendly and helpful.'],
      ['deadline', 'hạn chót', 'We have to finish the report before the deadline.'],
      ['salary', 'lương', 'The salary is good, but the hours are long.'],
      ['work overtime', 'làm thêm giờ', 'I often work overtime at the end of the month.'],
      ['promotion', 'sự thăng chức', 'He got a promotion after two years.']]],
    ['Du lịch', [
      ['destination', 'điểm đến', 'Da Nang is a popular destination for families.'],
      ['book in advance', 'đặt trước', 'It is cheaper to book flights in advance.'],
      ['sightseeing', 'tham quan', 'We spent the morning sightseeing in the Old Quarter.'],
      ['souvenir', 'quà lưu niệm', 'I bought a small souvenir for my mother.'],
      ['local cuisine', 'ẩm thực địa phương', 'Trying the local cuisine is the best part of travelling.'],
      ['jet lag', 'mệt do lệch múi giờ', 'I had terrible jet lag after the flight to London.']]],
    ['Sức khỏe', [
      ['balanced diet', 'chế độ ăn cân bằng', 'A balanced diet includes fruit and vegetables.'],
      ['work out', 'tập thể dục', 'I work out at the gym three times a week.'],
      ['stay up late', 'thức khuya', 'Try not to stay up late before an exam.'],
      ['stressed', 'căng thẳng', 'Many students feel stressed during exam season.'],
      ['recover', 'hồi phục', 'It took her a week to recover from the flu.'],
      ['symptom', 'triệu chứng', 'A high temperature is a common symptom of flu.']]],
    ['Giáo dục', [
      ['tuition fee', 'học phí', 'Tuition fees at private universities are quite high.'],
      ['take notes', 'ghi chép', 'Remember to take notes during the lecture.'],
      ['revise', 'ôn tập', 'I revise vocabulary for twenty minutes every evening.'],
      ['scholarship', 'học bổng', 'She won a scholarship to study in Australia.'],
      ['graduate', 'tốt nghiệp', 'He graduated from university in 2020.'],
      ['online course', 'khóa học trực tuyến', 'Online courses let you study at your own pace.']]],
    ['Môi trường', [
      ['pollution', 'sự ô nhiễm', 'Air pollution is a serious problem in big cities.'],
      ['recycle', 'tái chế', 'We recycle paper, glass and plastic at home.'],
      ['renewable energy', 'năng lượng tái tạo', 'Solar power is a type of renewable energy.'],
      ['climate change', 'biến đổi khí hậu', 'Climate change causes more floods and storms.'],
      ['reduce waste', 'giảm rác thải', 'Bringing your own bag helps reduce waste.'],
      ['endangered', 'có nguy cơ tuyệt chủng', 'Many endangered animals live in this forest.']]],
    ['Công nghệ', [
      ['device', 'thiết bị', 'Please turn off all electronic devices.'],
      ['download', 'tải xuống', 'You can download the app for free.'],
      ['social media', 'mạng xã hội', 'Teenagers spend hours on social media every day.'],
      ['addicted to', 'nghiện', 'Some children are addicted to video games.'],
      ['go online', 'lên mạng', 'I usually go online to check the news.'],
      ['password', 'mật khẩu', 'Never share your password with anyone.']]]
  ];

  /* ---------- Bài chép chính tả bổ sung ---------- */
  A.COPY_EXTRA = [
    { lv: 'short', title: 'Giới thiệu bản thân', text: 'My name is Lan and I come from a small town near Hanoi.' },
    { lv: 'short', title: 'Thói quen', text: 'I usually have breakfast at home before I go to work.' },
    { lv: 'short', title: 'So sánh', text: 'Living in the city is more convenient than living in the countryside.' },
    { lv: 'short', title: 'Ý kiến', text: 'In my opinion, learning English opens many doors to a better job.' },
    { lv: 'short', title: 'Mở email', text: 'Thank you for your email. It was great to hear from you.' },
    { lv: 'short', title: 'Kết email', text: 'I am looking forward to hearing from you soon.' },
    { lv: 'para', title: 'Kể về cuối tuần', text: 'Last weekend, I visited my grandparents in the countryside. We cooked lunch together, and in the afternoon I helped my grandfather in the garden. It was a peaceful and relaxing day.' },
    { lv: 'para', title: 'Mô tả quê hương', text: 'My hometown is a quiet coastal town in central Vietnam. It is famous for its long sandy beaches and fresh seafood. Although it is not very modern, the people there are friendly and kind.' },
    { lv: 'para', title: 'Đoạn nêu giải pháp', text: 'I think the best solution is a weekly sports day. First, everyone can join, even people who do not like the gym. Second, it helps colleagues get to know each other better.' },
    { lv: 'essay', title: 'Mở bài luận', text: 'Nowadays, more and more students are choosing to study online instead of going to class. While this trend has some clear benefits, I believe that learning in a classroom is still more effective for most people.\n\nFirstly, online learning is flexible. Students can watch lessons at any time and save time on travelling. However, it is easy to lose focus at home, and students miss the chance to discuss ideas with classmates and teachers face to face.' },
    { lv: 'essay', title: 'Thư mời bạn', text: 'Dear Mai,\n\nI hope you are well. I am writing to invite you to my birthday party next Saturday evening. It will be at a small restaurant near my house, and I have invited some of our old classmates too.\n\nThe party starts at seven o’clock. Please let me know if you can come, so that I can book enough seats.\n\nBest wishes,\nHoa' }
  ];
})(window.App);

;/* src/js/data/wordpics.js */
/* Hình cho flashcard: emoji cho từ cụ thể, hình và màu chủ đề cho từ trừu tượng.
   Chỉ dùng emoji hệ thống và màu tự chọn, không dùng ảnh có bản quyền. */
(function (A) {
  /* Từ có hình riêng (từ trong buổi học và từ theo chủ đề) */
  A.WORD_PIC = {
    'grow up': '🌱', 'live with': '👨‍👩‍👧', 'get up': '⏰', 'commute': '🚌', 'have lunch': '🍱', 'free time': '🎮',
    'crowded': '👥', 'peaceful': '🕊️', 'polluted': '🏭', 'historic': '🏛️', 'lively': '🎉',
    'apply for a job': '📄', 'colleague': '🧑‍💼', 'deadline': '⏳', 'salary': '💰', 'work overtime': '🌙', 'promotion': '📈',
    'destination': '📍', 'book in advance': '🗓️', 'sightseeing': '📸', 'souvenir': '🎁', 'local cuisine': '🍜', 'jet lag': '🥱',
    'balanced diet': '🥗', 'work out': '🏋️', 'stay up late': '🦉', 'stressed': '😣', 'recover': '🩹', 'symptom': '🤒',
    'tuition fee': '🧾', 'take notes': '✍️', 'revise': '📚', 'scholarship': '🏅', 'graduate': '🎓', 'online course': '💻',
    'pollution': '🏭', 'recycle': '♻️', 'renewable energy': '☀️', 'climate change': '🌡️', 'reduce waste': '🗑️', 'endangered': '🐼',
    'device': '📱', 'download': '📥', 'social media': '💬', 'go online': '🌐', 'password': '🔑'
  };
  /* Chủ đề: hình đại diện + 2 màu nền (buổi học, chủ đề từ vựng, Luyện tập) */
  A.TOPIC_ART = {
    'Buổi 1': ['🙋', '#FFE8D6', '#FFF6EE'], 'Buổi 2': ['🏘️', '#DCFCE7', '#F0FDF4'],
    'Công việc': ['💼', '#DBEAFE', '#EFF6FF'], 'Du lịch': ['✈️', '#CCFBF1', '#F0FDFA'], 'Sức khỏe': ['🩺', '#DCFCE7', '#F0FDF4'],
    'Giáo dục': ['🎓', '#FEF3C7', '#FFFBEB'], 'Môi trường': ['🌍', '#D1FAE5', '#ECFDF5'], 'Công nghệ': ['💻', '#EDE9FE', '#F5F3FF'],
    'Luyện tập': ['📖', '#FDECEC', '#FFF7F7']
  };
  const DEF = ['📘', '#EEF2FF', '#F8FAFF'];
  let VT = null;
  const vt = () => { if (VT) return VT; VT = {}; (A.VTOPICS || []).forEach((t) => { A.TOPIC_ART[t.name] = A.TOPIC_ART[t.name] || [t.art[0], t.c1, t.c2]; t.words.forEach((w) => { VT[w[0].toLowerCase()] = w[3]; }); }); return VT; };
  /* topic: tên chủ đề hoặc 'Buổi n' */
  A.wordArt = (word, topic) => {
    const k = String(word || '').toLowerCase(), own = A.WORD_PIC[k] || vt()[k], T = A.TOPIC_ART[topic] || DEF;
    return { pic: own || T[0], own: !!own, c1: T[1], c2: T[2] };
  };
  /* Thuộc tính style + lớp cho mặt thẻ */
  A.cardBg = (a) => `style="--fc1:${a.c1};--fc2:${a.c2}" data-pic="${a.pic}"`;
})(window.App);

;/* src/js/data/practice2.js */
/* Thêm đề luyện VSTEP (trung tâm tự soạn theo dạng đề, không phải đề chính thức).
   Mỗi câu Đọc/Nghe có t = dạng câu hỏi để thống kê điểm yếu; phần trích “…” trong ex dùng để tô sáng chỗ chứa đáp án. */
(function (A) {
  A.PRACTICE.push(
    /* ---------- Reading ---------- */
    {
      id: 'reading-4', skill: 'reading', title: 'Reading mini test 4', mins: 12, level: 'B1',
      desc: '1 bài đọc về ẩm thực đường phố, 6 câu hỏi: ý chính, chi tiết, từ vựng, suy luận.',
      passage: { title: 'Street food goes online', text: [
        'For decades, street food stalls have been part of daily life in Vietnam. Office workers stop for a bowl of noodles on the way to work, and students gather around small plastic tables after class.',
        'Recently, many stall owners have started selling through delivery apps. Mrs Hoa, who sells broken rice near a hospital in Hanoi, says her income has almost doubled. “I used to serve only people who walked past. Now customers from the other side of the city can order my food,” she explains.',
        'The change has not been easy for everyone. Older sellers often struggle with smartphones, and the apps take a commission of up to twenty-five percent on every order. Some owners have raised their prices to cover this cost.',
        'Food experts believe that online orders will keep growing, but they also warn that something may be lost. Eating on the street, they say, is not just about the food; it is about sharing space and conversation with strangers.'
      ], vocab: [['stall', 'quầy hàng, sạp'], ['delivery', 'giao hàng'], ['income', 'thu nhập'], ['struggle', 'vật lộn, gặp khó khăn'], ['commission', 'tiền hoa hồng, phí'], ['stranger', 'người lạ']] },
      qs: [
        { t: 'main', p: 'What is the passage mainly about?', opts: ['How to cook broken rice', 'Street food sellers moving to delivery apps', 'Food safety on the street', 'The history of plastic tables'], a: 1, ex: 'Cả bài nói về việc người bán hàng rong chuyển sang bán qua ứng dụng giao hàng, cùng lợi ích và khó khăn.' },
        { t: 'detail', p: 'What happened to Mrs Hoa’s income?', opts: ['It fell slightly.', 'It stayed the same.', 'It almost doubled.', 'It tripled.'], a: 2, ex: '“her income has almost doubled”.' },
        { t: 'detail', p: 'How much commission can the apps take?', opts: ['Up to 5%', 'Up to 15%', 'Up to 25%', 'Up to 50%'], a: 2, ex: '“a commission of up to twenty-five percent on every order”.' },
        { t: 'vocab', p: 'The word “struggle” in paragraph 3 is closest in meaning to…', opts: ['have difficulty', 'refuse', 'enjoy', 'repair'], a: 0, ex: 'Struggle with = gặp khó khăn với ≈ have difficulty.' },
        { t: 'infer', p: 'Why have some owners raised their prices?', opts: ['Food costs more now.', 'To pay for the app commission.', 'Customers asked them to.', 'The government made them.'], a: 1, ex: '“Some owners have raised their prices to cover this cost.” – chi phí ở đây là tiền hoa hồng cho ứng dụng.' },
        { t: 'purpose', p: 'What do food experts worry about?', opts: ['Apps will close down.', 'The social side of street eating may be lost.', 'Food will become unsafe.', 'Students will stop eating out.'], a: 1, ex: '“something may be lost”: ăn ngoài đường còn là chia sẻ không gian và trò chuyện với người lạ.' }
      ]
    },
    {
      id: 'reading-5', skill: 'reading', title: 'Reading mini test 5', mins: 12, level: 'B1–B2',
      desc: '1 bài đọc về hoạt động tình nguyện của giới trẻ, 6 câu hỏi.',
      passage: { title: 'Young volunteers', text: [
        'Every summer, thousands of Vietnamese university students join volunteer programmes. They build classrooms in mountain villages, teach English to children and help farmers bring in the harvest.',
        'For many students, the experience is life-changing. Minh, a second-year engineering student, spent a month in Ha Giang. “I had never lived without hot water or internet before,” he says. “It made me realise how lucky I am.”',
        'Employers have also noticed. A recent survey of human resources managers found that two thirds of them see volunteer work as a sign of responsibility and teamwork. Some even ask about it in job interviews.',
        'Critics, however, say that short programmes sometimes do more for the volunteers than for the communities. They suggest that groups should work with local people to decide what is really needed, rather than arriving with their own plans.'
      ], vocab: [['volunteer', 'tình nguyện viên'], ['harvest', 'mùa gặt, thu hoạch'], ['realise', 'nhận ra'], ['survey', 'cuộc khảo sát'], ['responsibility', 'trách nhiệm'], ['community', 'cộng đồng']] },
      qs: [
        { t: 'detail', p: 'Which activity is NOT mentioned in paragraph 1?', opts: ['Building classrooms', 'Teaching English', 'Planting trees', 'Helping with the harvest'], a: 2, ex: 'Đoạn 1 nhắc xây lớp học, dạy tiếng Anh, giúp thu hoạch, không có trồng cây.' },
        { t: 'detail', p: 'What did Minh realise?', opts: ['He wanted to be a farmer.', 'He was lucky.', 'He disliked the mountains.', 'He needed better internet.'], a: 1, ex: '“It made me realise how lucky I am.”' },
        { t: 'detail', p: 'What fraction of HR managers value volunteer work?', opts: ['One third', 'Half', 'Two thirds', 'All of them'], a: 2, ex: '“two thirds of them see volunteer work as a sign of responsibility and teamwork”.' },
        { t: 'vocab', p: 'The word “communities” in paragraph 4 refers to…', opts: ['the volunteers’ universities', 'the people living in the places they visit', 'the employers', 'the critics'], a: 1, ex: 'Communities = cộng đồng nơi tình nguyện viên tới giúp.' },
        { t: 'infer', p: 'What can be inferred about job interviews?', opts: ['Volunteer experience can help candidates.', 'Volunteers cannot get jobs.', 'Interviews are held in villages.', 'Only engineers are asked.'], a: 0, ex: '“Some even ask about it in job interviews” → kinh nghiệm tình nguyện có thể giúp ứng viên.' },
        { t: 'purpose', p: 'What do critics suggest?', opts: ['Stopping all programmes', 'Making programmes shorter', 'Working with local people to decide needs', 'Sending more students'], a: 2, ex: '“work with local people to decide what is really needed”.' }
      ]
    },
    {
      id: 'reading-6', skill: 'reading', title: 'Reading mini test 6', mins: 14, level: 'B2',
      desc: '1 bài đọc về xe máy điện, 6 câu hỏi: chi tiết, suy luận, quan điểm.',
      passage: { title: 'The quiet revolution on Vietnam’s roads', text: [
        'With more than seventy million motorbikes, Vietnam has one of the highest rates of motorbike ownership in the world. Most of them run on petrol, and in big cities they are a major source of air pollution.',
        'Electric motorbikes offer an alternative. They produce no exhaust fumes, they are almost silent, and charging one costs far less than filling a tank. Sales have risen steadily, especially among students and delivery drivers.',
        'Yet many riders remain unconvinced. The most common complaint is range: a typical model travels only sixty to eighty kilometres on a full battery. Charging stations are still rare outside city centres, and replacing a battery can be expensive.',
        'The government has announced plans to limit petrol motorbikes in some central districts by the end of the decade. If these plans go ahead, the switch to electric vehicles may happen much faster than many people expect.'
      ], vocab: [['ownership', 'quyền sở hữu, việc sở hữu'], ['pollution', 'ô nhiễm'], ['alternative', 'sự thay thế'], ['exhaust fumes', 'khói thải'], ['unconvinced', 'chưa bị thuyết phục'], ['range', 'quãng đường đi được']] },
      qs: [
        { t: 'main', p: 'Which is the best title for the passage?', opts: ['Petrol prices in Vietnam', 'The rise of electric motorbikes and its challenges', 'How to repair a motorbike', 'Traffic laws in big cities'], a: 1, ex: 'Bài nói về xe máy điện: ưu điểm, trở ngại và chính sách sắp tới.' },
        { t: 'detail', p: 'Who buys electric motorbikes most?', opts: ['Retired people', 'Students and delivery drivers', 'Tourists', 'Farmers'], a: 1, ex: '“especially among students and delivery drivers”.' },
        { t: 'detail', p: 'How far can a typical model travel on a full battery?', opts: ['20–40 km', '40–60 km', '60–80 km', '100–120 km'], a: 2, ex: '“only sixty to eighty kilometres on a full battery”.' },
        { t: 'vocab', p: 'The word “unconvinced” in paragraph 3 is closest in meaning to…', opts: ['not sure it is a good idea', 'very excited', 'angry', 'well informed'], a: 0, ex: 'Unconvinced = chưa bị thuyết phục ≈ not sure it is a good idea.' },
        { t: 'infer', p: 'What would most likely speed up the switch to electric?', opts: ['Cheaper petrol', 'Limits on petrol motorbikes', 'More motorbike shops', 'Longer roads'], a: 1, ex: '“If these plans go ahead, the switch to electric vehicles may happen much faster”.' },
        { t: 'purpose', p: 'What is the purpose of paragraph 3?', opts: ['To describe the drawbacks', 'To praise the batteries', 'To compare prices', 'To explain government plans'], a: 0, ex: 'Đoạn 3 mở bằng “Yet many riders remain unconvinced” và liệt kê nhược điểm.' }
      ]
    },
    {
      id: 'reading-7', skill: 'reading', title: 'Reading mini test 7', mins: 14, level: 'B2',
      desc: '1 bài đọc về làng nghề truyền thống, 6 câu hỏi.',
      passage: { title: 'Keeping craft villages alive', text: [
        'Not far from Hanoi, there are dozens of villages where families have made the same products for hundreds of years: ceramics, silk, conical hats and wooden furniture. These skills are usually passed from parents to children.',
        'Today, however, fewer young people want to continue the family trade. Factory jobs in nearby industrial zones pay a regular salary, while craft work depends on orders that rise and fall with the seasons.',
        'Some villages have found a solution in tourism. Visitors can now join a two-hour workshop, paint their own bowl or weave a small basket, and take it home. The workshops bring in extra income and, just as importantly, make young villagers proud of their heritage.',
        'Not every village can attract tourists, of course. Experts argue that online shops and partnerships with modern designers may be the key to giving traditional products a new market.'
      ], vocab: [['ceramics', 'đồ gốm'], ['trade', 'nghề, nghề buôn bán'], ['salary', 'lương'], ['workshop', 'buổi học thực hành'], ['heritage', 'di sản'], ['partnership', 'sự hợp tác']] },
      qs: [
        { t: 'detail', p: 'How are craft skills usually learned?', opts: ['At university', 'From parents', 'Online', 'In factories'], a: 1, ex: '“passed from parents to children”.' },
        { t: 'detail', p: 'Why do young people prefer factory jobs?', opts: ['They are closer to home.', 'They offer a regular salary.', 'They are more creative.', 'They need no training.'], a: 1, ex: '“Factory jobs in nearby industrial zones pay a regular salary”.' },
        { t: 'vocab', p: 'The word “heritage” in paragraph 3 is closest in meaning to…', opts: ['traditions from the past', 'new technology', 'money', 'neighbours'], a: 0, ex: 'Heritage = di sản ≈ traditions from the past.' },
        { t: 'infer', p: 'What does “just as importantly” suggest about the workshops?', opts: ['Money is their only benefit.', 'Pride is as valuable as the income.', 'They are not important.', 'They are too expensive.'], a: 1, ex: '“just as importantly, make young villagers proud of their heritage” – niềm tự hào quan trọng ngang thu nhập.' },
        { t: 'main', p: 'What is the main idea of the passage?', opts: ['Craft villages face challenges but have ways to survive.', 'Tourism is ruining craft villages.', 'Factory jobs are better than craft work.', 'Ceramics are the most popular product.'], a: 0, ex: 'Bài nêu khó khăn (đoạn 2) và các hướng giải quyết (đoạn 3–4).' },
        { t: 'purpose', p: 'What do experts recommend for villages without tourists?', opts: ['Closing down', 'Building factories', 'Online shops and working with designers', 'Lowering prices'], a: 2, ex: '“online shops and partnerships with modern designers may be the key”.' }
      ]
    },
    {
      id: 'reading-8', skill: 'reading', title: 'Reading mini test 8', mins: 15, level: 'B2–C1',
      desc: '1 bài đọc học thuật về tuần làm việc 4 ngày, 6 câu hỏi suy luận và quan điểm.',
      passage: { title: 'Is a four-day week the future?', text: [
        'The idea of working four days instead of five has moved from the edges of business thinking into the mainstream. Several large trials, involving thousands of employees, have tested whether staff can keep the same output while working fewer hours for the same pay.',
        'The results have been largely positive. Most participating companies reported that productivity stayed stable or improved slightly, while sick days and staff turnover fell. Employees described feeling less stressed and having more time for family and exercise.',
        'Sceptics point out that the trials were voluntary, so the companies that joined were probably those most likely to succeed. Moreover, the model is far harder to apply in hospitals, schools or factories, where work cannot simply be compressed into fewer days.',
        'For now, the four-day week seems best suited to office-based jobs. Whether it spreads further will depend less on the evidence than on how willing managers are to measure results rather than hours.'
      ], vocab: [['mainstream', 'xu hướng chính'], ['trial', 'cuộc thử nghiệm'], ['productivity', 'năng suất'], ['turnover', 'tỉ lệ nghỉ việc'], ['sceptic', 'người hoài nghi'], ['compress', 'nén lại, rút gọn']] },
      qs: [
        { t: 'detail', p: 'In the trials, what happened to pay?', opts: ['It was reduced.', 'It stayed the same.', 'It increased.', 'It depended on output.'], a: 1, ex: '“working fewer hours for the same pay”.' },
        { t: 'detail', p: 'Which result is mentioned in paragraph 2?', opts: ['Productivity fell sharply.', 'More staff left.', 'Fewer sick days.', 'Longer meetings.'], a: 2, ex: '“sick days and staff turnover fell”.' },
        { t: 'vocab', p: 'The word “compressed” in paragraph 3 is closest in meaning to…', opts: ['fitted into less time', 'cancelled', 'shared', 'paid'], a: 0, ex: 'Compressed into fewer days = dồn vào ít ngày hơn ≈ fitted into less time.' },
        { t: 'infer', p: 'Why do sceptics doubt the results?', opts: ['The trials were too short.', 'Only successful-type companies chose to join.', 'Employees lied in surveys.', 'Pay was too high.'], a: 1, ex: '“the trials were voluntary, so the companies that joined were probably those most likely to succeed”.' },
        { t: 'infer', p: 'Which job would probably find a four-day week hardest?', opts: ['Graphic designer', 'Nurse in a hospital', 'Online marketer', 'Accountant'], a: 1, ex: '“far harder to apply in hospitals, schools or factories”.' },
        { t: 'purpose', p: 'According to the writer, what will decide whether the idea spreads?', opts: ['More scientific evidence', 'Managers’ willingness to measure results, not hours', 'New laws', 'Employee surveys'], a: 1, ex: '“will depend less on the evidence than on how willing managers are to measure results rather than hours”.' }
      ]
    },

    /* ---------- Listening ---------- */
    {
      id: 'listening-4', skill: 'listening', title: 'Listening mini test 4', mins: 10, level: 'B1',
      desc: '5 câu Part 1: thông báo ở siêu thị, ga tàu, bảo tàng, phòng gym.',
      qs: [
        { t: 'ann', audio: 'Good afternoon shoppers. For the next thirty minutes, all fresh fruit is twenty percent off. You can find the offer in aisle three.', p: 'Where is the special offer?', opts: ['Aisle 2', 'Aisle 3', 'Aisle 13', 'Aisle 30'], a: 1, ex: '“You can find the offer in aisle three”.' },
        { t: 'ann', audio: 'The eight fifteen train to Hai Phong will leave from platform four instead of platform two. We apologise for the change.', p: 'Which platform will the train leave from?', opts: ['Platform 2', 'Platform 4', 'Platform 8', 'Platform 15'], a: 1, ex: '“will leave from platform four instead of platform two”.' },
        { t: 'ann', audio: 'Visitors are reminded that photography is allowed in the museum, but please do not use a flash in the painting rooms.', p: 'What are visitors NOT allowed to do?', opts: ['Take photos', 'Use a flash in the painting rooms', 'Enter the painting rooms', 'Bring cameras'], a: 1, ex: '“please do not use a flash in the painting rooms”.' },
        { t: 'ann', audio: 'From next Monday, the gym will open at five thirty in the morning, half an hour earlier than now.', p: 'What time does the gym open now?', opts: ['5:00', '5:30', '6:00', '6:30'], a: 2, ex: '“at five thirty … half an hour earlier than now” → hiện tại mở lúc 6:00.' },
        { t: 'ann', audio: 'Lost property can be collected from the information desk on the ground floor between nine and five, Monday to Saturday.', p: 'When is the information desk closed?', opts: ['Monday', 'Wednesday', 'Saturday', 'Sunday'], a: 3, ex: '“Monday to Saturday” → Chủ nhật không mở.' }
      ]
    },
    {
      id: 'listening-5', skill: 'listening', title: 'Listening mini test 5', mins: 10, level: 'B1–B2',
      desc: '5 câu Part 2: hội thoại về công việc, mua sắm và kế hoạch cuối tuần.',
      qs: [
        { t: 'conv', audio: 'Woman: Are you coming to the meeting at two? Man: I can’t, I have to see a client. Could you send me the notes afterwards?', p: 'What does the man ask the woman to do?', opts: ['Cancel the meeting', 'Meet the client', 'Send him the notes', 'Call him at two'], a: 2, ex: '“Could you send me the notes afterwards?”' },
        { t: 'conv', audio: 'Man: This jacket is nice, but it’s a bit big. Do you have it in a smaller size? Woman: Sorry, that’s the last one, but we have the same style in blue.', p: 'What is the problem with the jacket?', opts: ['The colour', 'The price', 'The size', 'The style'], a: 2, ex: '“it’s a bit big”.' },
        { t: 'conv', audio: 'Woman: Shall we go hiking on Saturday? Man: The forecast says heavy rain on Saturday. How about Sunday instead? Woman: Sunday works for me.', p: 'When will they go hiking?', opts: ['Friday', 'Saturday', 'Sunday', 'They won’t go'], a: 2, ex: '“How about Sunday instead?” – “Sunday works for me.”' },
        { t: 'conv', audio: 'Man: How was your English exam? Woman: The reading was fine, but I ran out of time in the writing part, so I didn’t finish the essay.', p: 'What problem did the woman have?', opts: ['The reading was hard.', 'She had no time to finish writing.', 'She was late.', 'She forgot her pen.'], a: 1, ex: '“I ran out of time in the writing part”.' },
        { t: 'conv', audio: 'Woman: I’m thinking of learning to drive. Man: Good idea. My brother teaches at a driving school. He charges less if you book ten lessons together.', p: 'How can the woman get a lower price?', opts: ['Book ten lessons together', 'Learn on weekdays', 'Bring a friend', 'Pay in cash'], a: 0, ex: '“He charges less if you book ten lessons together”.' }
      ]
    },
    {
      id: 'listening-6', skill: 'listening', title: 'Listening mini test 6', mins: 12, level: 'B2',
      desc: '5 câu Part 3: bài nói ngắn về lịch sử cà phê Việt Nam.',
      qs: [
        { t: 'talk', audio: 'Coffee was first brought to Vietnam by French missionaries in the eighteen fifties, and the first plantations were set up in the north.', p: 'Who first brought coffee to Vietnam?', opts: ['Dutch traders', 'French missionaries', 'Local farmers', 'Chinese merchants'], a: 1, ex: '“first brought to Vietnam by French missionaries”.' },
        { t: 'talk', audio: 'Later, farmers discovered that the Central Highlands, with their red soil and cool climate, were much better suited to growing coffee.', p: 'Why were the Central Highlands better for coffee?', opts: ['They were near the sea.', 'The soil and climate suited it.', 'They had more workers.', 'Land was free.'], a: 1, ex: '“with their red soil and cool climate, were much better suited”.' },
        { t: 'talk', audio: 'Today Vietnam is the world’s second largest coffee exporter, and most of what it grows is robusta, a stronger and more bitter bean.', p: 'What kind of coffee does Vietnam mainly grow?', opts: ['Arabica', 'Robusta', 'Liberica', 'Instant coffee'], a: 1, ex: '“most of what it grows is robusta”.' },
        { t: 'talk', audio: 'Because fresh milk was hard to find in the past, people began adding sweet condensed milk, and that habit is still popular.', p: 'Why did people start using condensed milk?', opts: ['It was cheaper than sugar.', 'Fresh milk was hard to get.', 'Doctors recommended it.', 'Tourists liked it.'], a: 1, ex: '“Because fresh milk was hard to find in the past”.' },
        { t: 'talk', audio: 'In recent years, young baristas have experimented with egg coffee, coconut coffee and even salt coffee, attracting visitors from around the world.', p: 'What is the speaker’s main point in the last part?', opts: ['Coffee is becoming less popular.', 'New coffee styles are attracting visitors.', 'Baristas earn very little.', 'Salt coffee is unhealthy.'], a: 1, ex: '“experimented with … attracting visitors from around the world”.' }
      ]
    },
    {
      id: 'listening-7', skill: 'listening', title: 'Listening mini test 7', mins: 12, level: 'B1–B2',
      desc: '5 câu trộn Part 1–2: thông báo và hội thoại ở trường đại học.',
      qs: [
        { t: 'ann', audio: 'All first-year students must register for their classes online before Friday the twelfth. Late registration will not be accepted.', p: 'What is the deadline for registration?', opts: ['Thursday the 11th', 'Friday the 12th', 'Friday the 20th', 'Monday the 15th'], a: 1, ex: '“before Friday the twelfth”.' },
        { t: 'conv', audio: 'Man: Have you chosen a topic for the group project? Woman: Not yet. I suggested social media and health, but Lan prefers climate change.', p: 'Which topic did the woman suggest?', opts: ['Climate change', 'Social media and health', 'Online learning', 'Public transport'], a: 1, ex: '“I suggested social media and health”.' },
        { t: 'ann', audio: 'The student café on the third floor is closed for repairs this week. Hot drinks are available from the machines near the main entrance.', p: 'Where can students get hot drinks this week?', opts: ['The third-floor café', 'Near the main entrance', 'In the library', 'Nowhere'], a: 1, ex: '“available from the machines near the main entrance”.' },
        { t: 'conv', audio: 'Woman: Can I borrow this book for two weeks? Man: Normally yes, but it’s on the reading list, so you can only keep it for three days.', p: 'How long can the woman keep the book?', opts: ['2 days', '3 days', '1 week', '2 weeks'], a: 1, ex: '“you can only keep it for three days”.' },
        { t: 'conv', audio: 'Man: I’m nervous about my presentation tomorrow. Woman: Practise it in front of a mirror tonight, and time yourself. That always helps me.', p: 'What does the woman advise?', opts: ['Cancel the presentation', 'Practise and time himself', 'Ask the teacher for help', 'Sleep early'], a: 1, ex: '“Practise it in front of a mirror tonight, and time yourself.”' }
      ]
    },
    {
      id: 'listening-8', skill: 'listening', title: 'Listening mini test 8', mins: 12, level: 'B2–C1',
      desc: '5 câu Part 3: bài giảng ngắn về thành phố thân thiện với xe đạp.',
      qs: [
        { t: 'talk', audio: 'In many European cities, more than a third of all trips are now made by bicycle. This did not happen by chance; it was the result of careful planning over several decades.', p: 'According to the speaker, why do so many people cycle in these cities?', opts: ['By chance', 'Because of careful planning', 'Because cars are banned', 'Because the weather is good'], a: 1, ex: '“it was the result of careful planning over several decades”.' },
        { t: 'talk', audio: 'The single most important factor is safety. People will only cycle if they have separate lanes, protected from fast-moving traffic.', p: 'What is the most important factor?', opts: ['Cheap bikes', 'Safety', 'Short distances', 'Free parking'], a: 1, ex: '“The single most important factor is safety.”' },
        { t: 'talk', audio: 'Interestingly, shop owners often oppose bike lanes at first, fearing they will lose customers who arrive by car. Studies, however, show that cyclists visit shops more often and spend more per month.', p: 'What do studies show about cyclists?', opts: ['They spend less money.', 'They rarely visit shops.', 'They visit shops more often.', 'They prefer online shopping.'], a: 2, ex: '“cyclists visit shops more often and spend more per month”.' },
        { t: 'talk', audio: 'For cities in hot climates, shade is essential. Planting trees along cycle routes can lower the temperature by several degrees.', p: 'What does the speaker suggest for hot cities?', opts: ['Cycling only at night', 'Planting trees along routes', 'Electric bikes only', 'Covered roads'], a: 1, ex: '“Planting trees along cycle routes can lower the temperature”.' },
        { t: 'talk', audio: 'So, my conclusion is this: if we build for cars, we get cars. If we build for people, people will come.', p: 'What is the speaker’s conclusion?', opts: ['Cars are necessary.', 'Infrastructure shapes how people travel.', 'Cycling is dangerous.', 'Cities should be smaller.'], a: 1, ex: '“if we build for cars, we get cars. If we build for people, people will come.”' }
      ]
    },

    /* ---------- Writing ---------- */
    {
      id: 'writing-5', skill: 'writing', title: 'Writing Task 1 – Email hỏi thông tin', mins: 20, level: 'B1', min: 120,
      desc: 'Viết email hỏi thông tin khóa học khoảng 120 từ.',
      prompt: 'You saw an advertisement for a weekend cooking course at a local community centre. Write an email to the centre. In your email, introduce yourself, ask about the time and cost of the course, and ask what you need to bring. You should write at least 120 words.',
      checks: ['Giới thiệu bản thân ngắn gọn', 'Hỏi đủ 3 ý: thời gian, học phí, cần mang gì', 'Câu hỏi lịch sự (Could you…, I would like to know…)', 'Giọng văn trang trọng vừa phải', 'Có lời chào và kết thư phù hợp'],
      sample: 'Dàn ý gợi ý:\nChào: Dear Sir or Madam,\nMở: I am writing to ask for more information about the weekend cooking course I saw advertised…\nGiới thiệu: tên, công việc, lý do muốn học nấu ăn.\nCâu hỏi 1: Could you tell me what time the classes start and how long each lesson lasts?\nCâu hỏi 2: I would also like to know the total cost and whether I can pay in instalments.\nCâu hỏi 3: Finally, do I need to bring my own ingredients or equipment?\nKết: I look forward to hearing from you. Yours faithfully, …'
    },
    {
      id: 'writing-6', skill: 'writing', title: 'Writing Task 1 – Email cảm ơn', mins: 20, level: 'B1–B2', min: 120,
      desc: 'Viết email cảm ơn đồng nghiệp đã giúp đỡ, khoảng 120 từ.',
      prompt: 'Last week, a colleague helped you finish an important report while you were ill. Write an email to your colleague. In your email, thank them, explain how their help made a difference, and suggest a way to thank them in person. You should write at least 120 words.',
      checks: ['Cảm ơn rõ ràng ngay đoạn đầu', 'Giải thích sự giúp đỡ đã tạo khác biệt gì', 'Đề xuất cách cảm ơn cụ thể (thời gian, địa điểm)', 'Giọng thân thiện, tự nhiên', 'Dùng từ nối và ít lỗi'],
      sample: 'Dàn ý gợi ý:\nChào: Hi Linh,\nCảm ơn: I just wanted to say a huge thank you for helping me with the sales report last week.\nKhác biệt: Without your help, I would have missed the deadline, and our manager was really pleased with the final version.\nĐề xuất: Let me buy you lunch on Friday at the new Thai restaurant near the office – my treat!\nKết: Thanks again, I really owe you one. Best wishes, …'
    },
    {
      id: 'writing-7', skill: 'writing', title: 'Writing Task 2 – Essay thành phố lớn', mins: 40, level: 'B2–C1', min: 250,
      desc: 'Bài luận ưu nhược điểm khoảng 250 từ.',
      prompt: 'More and more young people are moving from the countryside to big cities. What are the advantages and disadvantages of this trend? You should write at least 250 words.',
      checks: ['Mở bài diễn đạt lại đề và nêu hướng bài', 'Một đoạn ưu điểm, một đoạn nhược điểm, mỗi đoạn có ví dụ', 'Câu chủ đề rõ ở đầu mỗi đoạn', 'Kết luận tóm tắt và có nhận xét riêng', 'Từ vựng chủ đề đô thị hóa (urbanisation, job opportunities…)'],
      sample: 'Dàn ý gợi ý:\nMở bài: Ngày càng nhiều người trẻ rời nông thôn lên thành phố; bài viết bàn về lợi và hại.\nThân bài 1 (ưu): cơ hội việc làm và thu nhập cao hơn; giáo dục, y tế tốt hơn; ví dụ người trẻ lên Hà Nội làm công nghệ.\nThân bài 2 (nhược): chi phí sống cao, nhà ở chật; áp lực, ô nhiễm; nông thôn thiếu lao động trẻ.\nKết luận: Xu hướng có lợi cho cá nhân nhưng cần chính sách phát triển nông thôn để cân bằng.'
    },
    {
      id: 'writing-8', skill: 'writing', title: 'Writing Task 2 – Essay giải pháp giao thông', mins: 40, level: 'B2–C1', min: 250,
      desc: 'Bài luận nguyên nhân và giải pháp khoảng 250 từ.',
      prompt: 'Traffic congestion is becoming a serious problem in many cities. What are the main causes of this problem, and what solutions can you suggest? You should write at least 250 words.',
      checks: ['Nêu 2–3 nguyên nhân rõ ràng', 'Mỗi giải pháp gắn với một nguyên nhân', 'Ví dụ cụ thể (Hà Nội, TP.HCM, thành phố nước ngoài)', 'Từ nối nguyên nhân – kết quả (due to, as a result…)', 'Kết luận nhấn mạnh giải pháp quan trọng nhất'],
      sample: 'Dàn ý gợi ý:\nMở bài: Ùn tắc giao thông ngày càng nghiêm trọng; bài viết nêu nguyên nhân và giải pháp.\nThân bài 1 (nguyên nhân): số lượng xe cá nhân tăng nhanh; giao thông công cộng chưa đủ tiện; quy hoạch đô thị tập trung ở trung tâm.\nThân bài 2 (giải pháp): đầu tư metro, xe buýt; hạn chế xe cá nhân giờ cao điểm; dời trường học, cơ quan ra ngoại thành.\nKết luận: Giao thông công cộng tốt là chìa khóa, kết hợp chính sách hạn chế xe cá nhân.'
    },

    /* ---------- Speaking ---------- */
    {
      id: 'speaking-3', skill: 'speaking', title: 'Speaking – chủ đề công việc & học tập', mins: 12, level: 'B1–B2',
      desc: 'Đủ 3 phần về công việc, học tập và kỹ năng mềm.',
      stages: [
        { part: 'Part 1 – Social interaction', q: 'Do you work or are you a student? What do you like most about it?', prep: 0, lim: 30 },
        { part: 'Part 1 – Social interaction', q: 'How do you usually prepare for an important exam or meeting?', prep: 0, lim: 30 },
        { part: 'Part 2 – Solution discussion', q: 'Your class wants to improve their English speaking. Which is the best option: joining an English club, watching films without subtitles, or finding an online speaking partner?', options: ['Join an English club', 'Watch films without subtitles', 'Find an online speaking partner'], prep: 60, lim: 120 },
        { part: 'Part 3 – Topic development', q: 'Soft skills are as important as academic knowledge.', mind: ['Teamwork', 'Communication', 'Time management', 'Your own idea'], prep: 60, lim: 180 }
      ]
    },
    {
      id: 'speaking-4', skill: 'speaking', title: 'Speaking – chủ đề môi trường', mins: 12, level: 'B2',
      desc: 'Đủ 3 phần về thói quen xanh và bảo vệ môi trường.',
      stages: [
        { part: 'Part 1 – Social interaction', q: 'What do you do to protect the environment in your daily life?', prep: 0, lim: 30 },
        { part: 'Part 1 – Social interaction', q: 'Is there a park or green space near your home? How often do you go there?', prep: 0, lim: 30 },
        { part: 'Part 2 – Solution discussion', q: 'Your neighbourhood produces too much plastic waste. Which is the best solution: a recycling station, a weekly clean-up day, or a ban on plastic bags in local shops?', options: ['A recycling station', 'A weekly clean-up day', 'Ban plastic bags in local shops'], prep: 60, lim: 120 },
        { part: 'Part 3 – Topic development', q: 'Individuals can do a lot to reduce pollution.', mind: ['Using public transport', 'Saving electricity', 'Reducing plastic', 'Your own idea'], prep: 60, lim: 180 }
      ]
    },
    {
      id: 'speaking-5', skill: 'speaking', title: 'Speaking – chủ đề công nghệ', mins: 12, level: 'B2–C1',
      desc: 'Đủ 3 phần về điện thoại, mạng xã hội và học trực tuyến.',
      stages: [
        { part: 'Part 1 – Social interaction', q: 'How many hours a day do you spend on your phone? What do you use it for?', prep: 0, lim: 30 },
        { part: 'Part 1 – Social interaction', q: 'Which app could you not live without? Why?', prep: 0, lim: 30 },
        { part: 'Part 2 – Solution discussion', q: 'A school wants to reduce students’ phone use. Which is the best idea: collecting phones at the gate, a phone-free day each week, or lessons about healthy screen time?', options: ['Collect phones at the gate', 'A phone-free day each week', 'Lessons about healthy screen time'], prep: 60, lim: 120 },
        { part: 'Part 3 – Topic development', q: 'Technology has changed the way we learn.', mind: ['Online courses', 'Learning apps', 'Access to information', 'Your own idea'], prep: 60, lim: 180 }
      ]
    }
  );

  /* Từ vựng đáng nhớ cho các bài đọc có sẵn */
  const V = {
    'reading-1': [['rooftop', 'sân thượng, mái nhà'], ['balcony', 'ban công'], ['benefit', 'lợi ích'], ['isolated', 'cô lập, cô đơn'], ['enthusiastic', 'hào hứng'], ['decade', 'thập kỷ']],
    'reading-2': [['remotely', 'từ xa'], ['traffic', 'giao thông'], ['separate', 'tách riêng'], ['motivated', 'có động lực'], ['concentration', 'sự tập trung'], ['balance', 'sự cân bằng']],
    'reading-3': [['household', 'hộ gia đình'], ['straw', 'ống hút'], ['encouraging', 'đáng khích lệ'], ['critic', 'người chỉ trích'], ['reusable', 'tái sử dụng được'], ['significant', 'đáng kể']]
  };
  /* Chỗ chứa đáp án cho các câu không trích nguyên văn */
  const EV = { 'reading-1': { 5: 'local authorities in several cities have started to offer free training courses and seeds' }, 'listening-1': { 1: 'extension two four seven' } };
  A.PRACTICE.forEach((t) => { if (EV[t.id]) Object.keys(EV[t.id]).forEach((i) => { t.qs[i].ev = EV[t.id][i]; }); });
  A.PRACTICE.forEach((t) => { if (V[t.id] && t.passage && !t.passage.vocab) t.passage.vocab = V[t.id]; });
})(window.App);

;/* src/js/data/roadmap.js */
/* Thông tin chi tiết từng khóa, lấy theo lộ trình VSTEP và syllabus APTIS của trung tâm.
   Chỉ giữ phần dành cho học viên (đầu vào, đầu ra, trọng tâm, đánh giá, lộ trình buổi). */
(function (A) {
  A.SYLLABUS = {"vstep-a2": [[1,"Làm quen lớp + Thông tin bản thân","Biết bài thi VSTEP gồm 4 kỹ năng nào. Chào hỏi, giới thiệu tên, quốc tịch; nói số 0–100.","learn"],[2,"Điền biểu mẫu, đồ vật quanh ta","Hỏi và cho thông tin cá nhân, điền biểu mẫu; gọi tên đồ vật số ít, số nhiều và nói vị trí.","learn"],[3,"Tính từ, cảm xúc, tin nhắn","Mô tả đồ vật bằng tính từ; nói cảm xúc; viết tin nhắn, ghi chú ngắn; nhận ra chủ đề của đoạn.","learn"],[4,"Thói quen, công việc","Nói về thói quen, công việc của mình và người khác; nêu lý do với why/because.","learn"],[5,"Câu hỏi, gia đình","Đặt câu hỏi đúng trật tự; viết hồ sơ cá nhân; giới thiệu các thành viên trong gia đình.","learn"],[6,"Một ngày của tôi, sống lâu","Kể về một ngày bình thường: giờ giấc, hoạt động, mức độ thường xuyên; suy ra thông tin trong bài đọc.","learn"],[7,"Khả năng, việc đang diễn ra","Nói về khả năng (can/can't); tả việc đang diễn ra; đoán tình huống từ âm thanh.","learn"],[8,"Thời tiết, thành phố, truyện kể","Phân biệt hiện tại đơn và tiếp diễn; dùng đại từ tân ngữ để không lặp từ khi đọc và kể chuyện.","learn"],[9,"Sở thích, âm nhạc, email thân mật","Nói và viết về điều mình thích, không thích; viết email thân mật ngắn.","learn"],[10,"Tiểu sử, quá khứ","Kể lại tiểu sử và một sự việc theo đúng trình tự thời gian.","learn"],[11,"Ôn tập File 1–6","Củng cố ngữ pháp, từ vựng nửa đầu; làm quen bài kiểm tra bấm giờ theo dạng câu hỏi VSTEP.2.","review"],[12,"Kiểm tra giữa khóa","Làm bài kiểm tra 4 kỹ năng: Nghe (trắc nghiệm + điền từ), Đọc (trắc nghiệm, nối biển báo), Viết P1–P2 VSTEP.2, Nói P1–P2 VSTEP.2.","test"],[13,"Chuyện năm mới, vụ án bí ẩn","Kể chuyện bằng quá khứ đơn bất quy tắc; suy ra điều không được nói thẳng trong bài đọc; hỏi ai đó đã ở đâu, làm gì.","learn"],[14,"Nhà cửa, chuyện ma","Tả căn phòng, ngôi nhà; so sánh hai nơi ở và chọn 1.","learn"],[15,"Đồ ăn, thức uống","Nói về thói quen ăn uống; kể về một bữa ăn đáng nhớ; hiểu chi tiết của hội thoại ngắn.","learn"],[16,"Đố vui, so sánh, thành phố của tôi","So sánh người, nơi chốn, lựa chọn; viết đoạn văn có câu chủ đề rõ ràng.","learn"],[17,"Kế hoạch du lịch, dự đoán","Nói về kế hoạch sắp tới; ghi chú khi nghe; viết email trang trọng ngắn; dự đoán dựa trên manh mối.","learn"],[18,"Sốc văn hóa, danh sách ước mơ","Đọc bài viết và tìm đúng ý kiến của người viết; nói về ước mơ của mình; viết bài đăng diễn đàn.","learn"],[19,"Điện thoại và ứng dụng, phim kinh điển","Dùng mạo từ đúng; nêu ý kiến về công nghệ; kể những điều mình đã từng làm, từng xem, từng đọc.","learn"],[20,"Đi ăn tối, báu vật quốc gia","Phân biệt hiện tại hoàn thành và quá khứ đơn; đặt mọi dạng câu hỏi; tìm thông tin theo từng phần của bài đọc dài; viết tiểu sử ngắn.","learn"],[21,"Ôn tập File 7–12","Củng cố ngữ pháp, từ vựng nửa sau; làm đề rút gọn bấm giờ.","review"],[22,"Mini Test 1: Nghe, Đọc","Làm Nghe 5 phần, 25 câu (15 trắc nghiệm, 10 điền từ, khoảng 25') và Đọc 4 phần, 30 câu (15 trắc nghiệm, 8 nối thông báo, 7 trả lời ngắn, 40') đúng thời gian.","test"],[23,"Mini Test 2: Viết, Nói","Viết 35': P1 viết 5 câu từ cụm từ cho sẵn, P2 tin nhắn hoặc ghi chú công việc, P3 thư hoặc bưu thiếp. Nói 10' (có 2' chuẩn bị): chào hỏi, tương tác xã hội, mô tả, thảo luận.","test"],[24,"Tổng kết Pre-VSTEP, xét lên khóa B1","Chữa Mini Test, lập kế hoạch cá nhân cho khóa B1.","review"]],"vstep-b1": [[1,"Kỳ nghỉ, chuyến đi","Nắm cấu trúc bài thi VSTEP và thang điểm B1; kể về một kỳ nghỉ bằng quá khứ đơn; trả lời Nói P1 chủ đề du lịch.","learn"],[2,"Tả ảnh, viết câu và đoạn","Dùng quá khứ tiếp diễn và giới từ thời gian, nơi chốn; viết câu đúng mẫu và đoạn văn 100 từ có câu chủ đề.","learn"],[3,"Kể chuyện theo trình tự","Dùng từ nối trình tự để kể chuyện; nghe thông báo ngắn và bắt chi tiết ở Nghe P1.","learn"],[4,"Kế hoạch du lịch, giao thông","Nói về kế hoạch và dự đoán bằng be going to; chọn 1 trong 3 phương án và giải thích (Nói P2).","learn"],[5,"Hẹn gặp, email thân mật","Dùng hiện tại tiếp diễn cho lịch hẹn; viết thư thân mật từ 120 từ đúng bố cục, trả lời đủ ý đề bài.","learn"],[6,"Định nghĩa, diễn đạt lại","Dùng mệnh đề quan hệ xác định để diễn đạt lại; trả lời câu hỏi từ vựng và quy chiếu trong bài đọc.","learn"],[7,"Việc nhà, gia đình","Dùng hiện tại hoàn thành với yet, just, already; trả lời Nói P1 về gia đình, nhà ở có lý do và ví dụ.","learn"],[8,"Mua sắm, ý chính của đoạn","Phân biệt hiện tại hoàn thành và quá khứ đơn; xác định ý chính của đoạn và cả bài.","learn"],[9,"Cuối tuần, sở thích","Miêu tả cảm xúc bằng tính từ -ed/-ing; nói P1 về sở thích trôi chảy; làm thêm 1 bộ Nghe P1.","learn"],[10,"So sánh, đọc quét thông tin","Dùng so sánh hơn, as…as; tìm nhanh thông tin chi tiết đã được diễn đạt lại.","learn"],[11,"Thành phố, quê hương","Dùng so sánh nhất + ever + hiện tại hoàn thành; tả quê hương và so sánh 3 phương án ở Nói P2.","learn"],[12,"Sức khỏe, thư trang trọng","Dùng lượng từ, too, (not) enough; nói về sức khỏe; viết thư trang trọng hỏi thông tin.","learn"],[13,"Lời khuyên, hội thoại","Đưa và đánh giá lời khuyên bằng should; theo dõi hội thoại và bắt ý kiến, quyết định ở Nghe P2.","learn"],[14,"Câu điều kiện 1, thư phàn nàn","Dùng câu điều kiện loại 1; viết thư phàn nàn và thư xin lỗi đúng văn phong.","learn"],[15,"Mini Mock giữa khóa (4 kỹ năng rút gọn)","Làm bài Nghe, Đọc, Viết rút gọn trên máy và thi Nói theo lượt.","test"],[16,"Nếu… thì sao? + chữa Mini Mock","Dùng câu điều kiện loại 2 để nêu giả định và lý do; biết điểm Mini Mock từng kỹ năng và việc cần ưu tiên.","test"],[17,"Mạng xã hội, phát triển chủ đề","Dùng hiện tại hoàn thành với for, since; nói Nói P3 theo sơ đồ 3 ý và thêm ý của mình.","learn"],[18,"Tiểu sử, mở bài và kết bài","Phân biệt hiện tại hoàn thành và quá khứ đơn khi kể đời người; viết mở bài, kết bài cho bài luận.","learn"],[19,"Thể thao, luận nêu quan điểm","Viết bài luận nêu quan điểm từ 250 từ có bố cục 4 đoạn, lý do và ví dụ rõ.","learn"],[20,"Thói quen ngủ, bài nói dài","Dùng cụm động từ đúng trật tự; ghi chú từ khóa khi nghe bài nói dài (Nghe P3).","learn"],[21,"Phát minh, luận lợi ích–bất lợi","Dùng câu bị động; viết luận lợi ích và bất lợi cân đối về công nghệ.","learn"],[22,"Trường học ngày xưa, Nói đủ 3 phần","Dùng used to để so sánh quá khứ và hiện tại; nói liền mạch 3 phần về chủ đề học tập.","learn"],[23,"Quyết định, câu hỏi tổng hợp","Dùng might để nói khả năng; nhận ra loại từ qua đuôi từ; trả lời câu hỏi suy luận, mục đích, thái độ.","learn"],[24,"Giống và khác, luận giải pháp và nguyên nhân","Diễn đạt đồng tình bằng so, neither; viết luận vấn đề–giải pháp và nguyên nhân–kết quả.","learn"],[25,"Full Mock 1 trên máy tính","Làm đủ 4 kỹ năng trên máy đúng giờ chuẩn: Nghe 40' – Đọc 60' – Viết 60' – Nói 12'.","test"],[26,"Chữa Mock 1 + chữa 1-1 Viết, Nói","Biết điểm từng kỹ năng và tiêu chí chấm nào đang kéo điểm xuống.","test"],[27,"Clinic kỹ năng yếu + chủ đề Nói còn lại","Cải thiện kỹ năng thấp nhất theo Mock 1; nói được 3 chủ đề còn lại.","review"],[28,"Full Mock 2 trên máy tính","Làm đủ 4 kỹ năng đúng thời gian thi thật.","test"],[29,"Chữa Mock 2 + chữa 1-1","Hiểu điểm từng kỹ năng và việc cần làm trước ngày thi.","test"],[30,"Tổng kết khóa B1, xét đăng ký thi / lên B2","Lập kế hoạch ôn thi hoặc vào khóa B2.","review"]],"vstep-b2": [[1,"VSTEP ở mức B2 + phân tích đề Viết","Biết khoảng cách từ điểm hiện tại đến 6.0; phân tích yêu cầu Task 1 và Task 2 ở mức B2.","learn"],[2,"Nghe P1 mức B2 + Nói P1 mở rộng","Nhận ra paraphrase ở Nghe P1; trả lời Nói P1 có lý do, ví dụ và so sánh quá khứ – hiện tại.","learn"],[3,"Đọc – bài dài 400–500 từ, câu hỏi chi tiết có paraphrase","Đọc lướt lấy cấu trúc bài, đọc quét tìm chi tiết đã được diễn đạt lại.","learn"],[4,"Viết Task 1 – thư trang trọng mức B2 (phàn nàn, đề xuất)","Viết thư trang trọng 150 từ, giọng lịch sự, lập luận rõ ràng, không lặp từ.","learn"],[5,"Nghe P2 hội thoại dài + Nói P2 so sánh phương án","Nhận ra thái độ, ý định, đồng ý hay không ở Nghe P2; lập luận chọn và phản biện phương án ở Nói P2.","learn"],[6,"Đọc – suy luận, thái độ tác giả","Trả lời câu hỏi suy luận, thái độ, mục đích bằng từ mang sắc thái trong bài.","learn"],[7,"Viết Task 2 – luận opinion mức B2","Viết luận từ 250 từ có luận điểm (thesis) rõ, mỗi đoạn 1 câu chủ đề và ví dụ cụ thể.","learn"],[8,"Nghe P3 bài giảng + Nói P3 phát triển chủ đề","Ghi chú cấu trúc bài giảng (ý chính, ví dụ); nói P3 có ý thứ 4 của mình và trả lời follow-up sâu.","learn"],[9,"Đọc – từ vựng trong ngữ cảnh, quy chiếu, chức năng đoạn","Đoán nghĩa từ học thuật từ ngữ cảnh; trả lời câu hỏi về chức năng của đoạn văn.","learn"],[10,"Viết Task 2 – luận discussion (thảo luận 2 quan điểm)","Trình bày cân đối 2 quan điểm rồi nêu quan điểm riêng; dùng từ nối tương phản đa dạng.","learn"],[11,"Nghe P1–P2 bấm giờ + Nói P1–P2 chủ đề truyền thông","Làm Nghe P1–P2 liên tục; nói P1–P2 về truyền thông, mạng xã hội.","learn"],[12,"Mini Test Nghe + Đọc","Làm Nghe và Đọc đúng thời gian thi, biết dạng câu nào còn sai nhiều.","test"],[13,"Viết Task 1 nâng cao – thư xin việc, thư đề nghị","Viết thư thuyết phục, tự giới thiệu điểm mạnh và đưa đề nghị cụ thể.","learn"],[14,"Nghe P3 + Nói P3 chủ đề xã hội","Nói 3–4 phút về vấn đề xã hội, đưa quan điểm và phản biện; nghe bài giảng về xã hội, ghi chú.","learn"],[15,"Đọc bài 4 (khó nhất) + câu hỏi tổng hợp","Làm bài đọc học thuật khó trong 18–20 phút, chọn đúng câu tóm tắt và ý chính.","learn"],[16,"Viết Task 2 – advantages–disadvantages, problem–solution","Chọn đúng dàn ý cho từng dạng đề, viết luận 280–300 từ trong 40 phút.","learn"],[17,"Nghe đủ 3 phần bấm giờ 40 phút","Làm đủ 35 câu Nghe, giữ tập trung ở P3.","learn"],[18,"Mock 1 đủ 4 kỹ năng","Làm đủ 4 kỹ năng đúng thời gian thi.","test"],[19,"Chữa Mock 1 + chữa 1-1 Viết, Nói","Biết điểm từng kỹ năng và tiêu chí nào đang kéo điểm xuống.","test"],[20,"Ngữ pháp nâng cao cho bài viết","Dùng đúng điều kiện hỗn hợp, đảo ngữ, bị động, mệnh đề quan hệ rút gọn để đa dạng cấu trúc.","learn"],[21,"Nói – sức khỏe, môi trường; rào đón, suy đoán","Dùng ngôn ngữ rào đón (It could be argued…, To some extent…) và suy đoán trong Nói P2–P3.","learn"],[22,"Đọc tốc độ – 4 bài trong 60 phút","Hoàn thành 40 câu Đọc trong 60 phút với độ chính xác mức B2.","learn"],[23,"Viết – mạch lạc, liên kết, paraphrase đề","Paraphrase đề ở mở bài, dùng từ nối và quy chiếu để các đoạn liền mạch.","learn"],[24,"Nghe – bẫy và paraphrase ở P2–P3","Tránh đáp án trùng từ, chọn đáp án đúng ý người nói.","learn"],[25,"Clinic Nói – ghi âm 3 phần, chấm chéo","Tự nhận ra lỗi phát âm, ngữ pháp, từ vựng trong bài nói và sửa ngay.","review"],[26,"Viết Task 2 – câu hỏi 2 phần, cause–effect","Trả lời đủ cả 2 câu hỏi của đề, trình bày nguyên nhân–kết quả logic.","learn"],[27,"Đọc + Nghe đề tổng hợp, chủ đề môi trường","Làm liên tục Nghe và Đọc đúng thời gian, áp dụng từ vựng chủ đề đã học.","learn"],[28,"Viết đủ 2 task trong 60 phút + chữa","Viết thư và luận đúng thời gian, luận đạt mức B2 về tổ chức và từ vựng.","learn"],[29,"Nói 3 phần – chủ đề công việc, tiền bạc","Nói trôi chảy 12 phút, có lập luận và ví dụ cá nhân.","learn"],[30,"Mock 2 đủ 4 kỹ năng","Làm đủ 4 kỹ năng đúng thời gian thi.","test"],[31,"Chữa Mock 2 + chữa 1-1","So sánh điểm Mock 1 và Mock 2, chốt kỹ năng cần vá trong 2 tuần cuối.","test"],[32,"Clinic Viết – lỗi hay gặp, nâng từ vựng","Thay từ chung chung bằng collocation, từ học thuật; loại lỗi lặp lại trong bài viết.","review"],[33,"Clinic kỹ năng yếu (chia nhóm Nghe / Nói)","Cải thiện kỹ năng thấp nhất theo kết quả Mock 2.","review"],[34,"Ôn chiến lược 4 kỹ năng + đề rút gọn","Chốt chiến lược, phân bổ thời gian cho ngày thi.","learn"],[35,"Mock 3 cuối khóa đủ 4 kỹ năng","Làm đủ 4 kỹ năng đúng thời gian thi thật.","test"],[36,"Chữa Mock 3, tổng kết, xét đăng ký thi B2","Hiểu điểm từng kỹ năng, quyết định thi ngay hay học Luyện đề cấp tốc trước.","test"]],"vstep-ld": [[1,"Full test 1A – Nghe + Đọc","Nắm quy trình 6 đề và đặt mục tiêu điểm; làm Nghe 40 phút và Đọc 60 phút liên tục như thi thật.","test"],[2,"Full test 1B – Viết + Nói + chữa","Viết 2 task trong 60 phút; thi Nói 3 phần 12 phút; hiểu lỗi chính của mình ở Đề 1.","test"],[3,"Full test 2A – Nghe + Đọc","Áp dụng chiến lược đọc trước câu hỏi (Nghe) và làm bài dễ trước (Đọc); không bỏ trống câu.","test"],[4,"Full test 2B – Viết + Nói + chữa","Viết đúng số từ và thời gian; sửa ít nhất 2 lỗi đã được chỉ ra ở Đề 1.","test"],[5,"Full test 3A – Nghe + Đọc","Giữ độ chính xác ở Nghe P3 và Đọc bài 4, phần hay mất điểm nhất.","test"],[6,"Full test 3B – Viết + Nói + chữa","Biết điểm trung bình 3 đề đầu từng kỹ năng và chọn kỹ năng ưu tiên cho 3 đề sau.","test"],[7,"Full test 4A – Nghe + Đọc","Làm đề nguồn khác để không quen dạng ra đề; áp dụng chiến lược cho kỹ năng ưu tiên.","test"],[8,"Full test 4B – Viết + Nói + chữa","Viết luận có bố cục rõ trong 40 phút; nói P3 đủ ý và đủ giờ.","test"],[9,"Full test 5A – Nghe + Đọc","Đạt điểm Nghe, Đọc bằng hoặc cao hơn trung bình 3 đề đầu.","test"],[10,"Full test 5B – Viết + Nói + chữa","Giữ điểm Viết, Nói ổn định ở mức mục tiêu.","test"],[11,"Full test 6A – Nghe + Đọc","Làm đề cuối đúng điều kiện thi thật, không dừng giữa chừng.","test"],[12,"Full test 6B – Viết + Nói + chữa","Biết điểm 6 đề và quyết định đăng ký thi; có kế hoạch ôn đến ngày thi.","test"]]};

  A.COURSE_INFO = {
    'vstep-a2': {
      name: 'Pre-VSTEP – Xây nền vững A2', from: 'A1', to: 'A2', hours: 48, weeks: 8,
      who: 'Học viên mất gốc hoặc có nền A1, làm bài kiểm tra đầu vào dưới ngưỡng khóa B1.',
      focus: ['Ngữ pháp và từ vựng nền A1–A2 theo chủ đề đời sống', 'Phát âm: âm cuối, trọng âm từ cơ bản', 'Mỗi buổi 1 phần làm quen dạng câu hỏi VSTEP', 'Nói có đồng hồ đếm ngược từ buổi đầu tiên', 'Mini-test từ vựng, ngữ pháp tích lũy mỗi buổi'],
      can: ['Dùng đúng ngữ pháp A1–A2 và khoảng 1.000 từ thông dụng', 'Phát âm rõ các âm, trọng âm cơ bản', 'Nghe và điền đúng số, giờ, giá, địa điểm', 'Đọc hiểu biển báo, thông báo, đoạn văn ngắn', 'Viết câu từ cụm từ cho sẵn, tin nhắn, ghi chú, thư hoặc bưu thiếp', 'Nói đủ 4 phần VSTEP.2: chào hỏi, tương tác, mô tả, thảo luận', 'Làm quen Nói Part 2 và Viết Task 1 của VSTEP B1'],
      books: 'English File 5th Edition Elementary (Oxford) + handout VSTEP của trung tâm',
      checks: [['Buổi 12', 'Kiểm tra giữa khóa (VSTEP.2 rút gọn)'], ['Buổi 22–23', 'Mini Test theo đề VSTEP.2 đủ cấu trúc'], ['Buổi 24', 'Tổng kết, xét lên khóa B1']],
      next: 'Lên khóa VSTEP B1 khi Mini Test VSTEP.2 đạt từ 6.5/10 và có đủ 4 kỹ năng.'
    },
    'vstep-b1': {
      name: 'VSTEP B1 – Đạt B1', from: 'A2', to: 'B1', hours: 60, weeks: 10,
      who: 'Đã hoàn thành Pre-VSTEP, hoặc kiểm tra đầu vào đạt từ 6.5/10 (đề VSTEP.2) hay từ 3.0/10 (đề VSTEP B1–C1 rút gọn).',
      focus: ['Mỗi buổi: nền ngôn ngữ B1 rồi chuyển ngay sang dạng bài VSTEP cùng chủ đề', '4 kỹ năng xoay vòng từ tuần đầu tiên', 'Tuần 6–8 tập trung luận 250 từ và Nói Part 3', 'Buổi 25–30: 2 Full Mock trên máy và chữa 1-1'],
      can: ['Nghe hiểu thông báo, hội thoại, bài nói ngắn về chủ đề quen thuộc', 'Đọc 4 bài trong 60 phút, làm đúng câu hỏi chi tiết, ý chính, quy chiếu, tổng hợp', 'Viết thư 120 từ đúng văn phong và bài luận 250 từ có bố cục rõ trong 60 phút', 'Nói đủ 3 phần tự nhiên, có lý do và ví dụ, không phụ thuộc câu mẫu'],
      books: 'English File 5th Pre-intermediate (Oxford) + Luyện thi B1 VSTEP 4 kỹ năng (NXB ĐHQG HN); bài về nhà Destination B1',
      checks: [['Buổi 15', 'Mini Mock giữa khóa'], ['Buổi 25', 'Full Mock 1 trên máy + chữa 1-1'], ['Buổi 28', 'Full Mock 2 trên máy + chữa 1-1'], ['Buổi 30', 'Tổng kết, xét đăng ký thi / lên B2']],
      next: 'Đăng ký thi B1 khi Mock cuối khóa từ 4.5/10, không kỹ năng nào dưới 3.5. Lên khóa B2 khi Mock cuối khóa từ 5.0/10.'
    },
    'vstep-b2': {
      name: 'VSTEP B2 – Bứt tốc B2', from: 'B1', to: 'B2', hours: 72, weeks: 12,
      who: 'Đã đạt B1 (Mock hoặc điểm thi từ 5.0/10).',
      focus: ['Dạng bài khó của từng kỹ năng: Đọc bài 3–4, Nghe Part 2–3', 'Ngữ pháp B2 cho bài viết: điều kiện hỗn hợp, đảo ngữ, bị động, mệnh đề quan hệ', 'Luận 4 dạng: opinion, discussion, advantages–disadvantages, problem–solution', 'Nói Part 3 lập luận chủ đề xã hội', '3 Mock có chữa 1-1'],
      can: ['Đọc bài học thuật 400–500 từ, nhận ra paraphrase, suy luận, thái độ tác giả', 'Nghe bài giảng và hội thoại dài, ghi chú ý chính', 'Viết thư trang trọng và bài luận 250+ từ mạch lạc, ít lỗi', 'Nói trôi chảy, lập luận và phản biện chủ đề trừu tượng'],
      books: 'Luyện thi B2 VSTEP 4 kỹ năng (NXB ĐHQG HN); bài về nhà Destination B2 (Macmillan)',
      checks: [['Buổi 12', 'Mini Test Nghe + Đọc'], ['Buổi 18', 'Mock 1 + chữa 1-1'], ['Buổi 30', 'Mock 2 + chữa 1-1'], ['Buổi 35', 'Mock 3 cuối khóa']],
      next: 'Đăng ký thi B2 khi Mock cuối khóa từ 6.5/10, không kỹ năng nào dưới 5.5.'
    },
    'vstep-ld': {
      name: 'Luyện đề cấp tốc – 6 full test', from: 'B1/B2', to: 'Thi', hours: 24, weeks: 4,
      who: 'Đã học xong khóa B1 hoặc B2, hoặc đề đầu vào từ 4.0 (thi B1) / từ 5.5 (thi B2). Học ngay trước kỳ thi.',
      focus: ['Làm 4 kỹ năng đúng thứ tự và thời gian thi: Nghe → Đọc → Viết → Nói', 'Mỗi full test 2 buổi: buổi A Nghe + Đọc, buổi B Viết + thi Nói theo cặp', 'Theo dõi điểm từng kỹ năng qua 6 đề', 'Vá kỹ năng yếu nhất'],
      can: ['Làm trọn đề đúng giờ, không bỏ câu', 'Phân bổ thời gian hợp lý giữa 4 bài đọc và 2 bài viết', 'Điểm 3 đề cuối ổn định ở mức mục tiêu'],
      books: 'Bộ đề thi theo định dạng VSTEP Bậc 3–5 (NXB Giáo dục VN) + 7 VSTEP Tests',
      checks: [['Mỗi 2 buổi', '1 full test, chữa Nói và Viết 1-1'], ['Buổi 12', 'Xét sẵn sàng thi']],
      next: 'Sẵn sàng thi khi điểm trung bình 3 đề cuối đạt mục tiêu + 0.5.'
    },
    'aptis-a2': {
      name: 'APTIS Foundation – nền A2', from: 'A1', to: 'A2', hours: 48, weeks: 8,
      who: 'Học viên có kết quả kiểm tra đầu vào dưới ngưỡng khóa B1.',
      focus: ['Ngữ pháp, từ vựng A1–A2 theo English File', 'Mỗi buổi 1 phần làm quen dạng đề Aptis bấm giờ', 'Core mini-test tích lũy mỗi buổi', 'Ghi âm Nói hằng tuần, giữ danh sách lỗi'],
      can: ['Dùng đúng ngữ pháp A1–A2 và khoảng 1.000 từ thông dụng', 'Làm chắc Đọc Part 1–2, tìm được ai nghĩ gì trong bài ngắn', 'Bắt đúng số, giờ, giá, địa điểm khi nghe', 'Nói đủ ý, đúng giờ Part 1 (30 giây) và Part 2 (45 giây)', 'Làm đúng Viết Part 1–2, viết email thân mật khoảng 50 từ'],
      books: 'English File Elementary (Oxford) + handout Aptis của trung tâm',
      checks: [['Buổi 12', 'Kiểm tra giữa khóa'], ['Buổi 22–23', 'Mini Test trên máy'], ['Buổi 24', 'Tổng kết, xét lên B1']],
      next: 'Lên khóa B1 khi Core từ 30/50, Nói và Viết Part 1–2 đủ ý, đúng giờ.'
    },
    'aptis-b1': {
      name: 'APTIS B1 Target', from: 'A2', to: 'B1', hours: 48, weeks: 8,
      who: 'Đã hoàn thành Foundation, hoặc kiểm tra đầu vào A2 (Core từ 30/50).',
      focus: ['Ngữ pháp, từ vựng B1: thì, so sánh, câu điều kiện, bị động, collocation', 'Đủ 5 phần thi Aptis: Core, Đọc, Nghe, Nói, Viết', 'Đề mẫu chính thức của Hội đồng Anh cho Mini Test và Mock', 'Tự chấm Nói, Viết theo thang 0–5 của Hội đồng Anh'],
      can: ['Đạt B1 ở cả 4 kỹ năng, Core từ 35/50', 'Đọc chắc Part 1–3, làm phần lớn Part 4 trong 35 phút', 'Nghe ra thông tin, ý kiến, thái độ, ý định ở Part 1–4', 'Nói đủ giờ cả 4 phần, có lý do, ví dụ; nói 2 phút ở Part 4', 'Viết đủ 4 phần trong 50 phút, phân biệt văn phong thân mật và trang trọng'],
      books: 'English File Pre-intermediate (Oxford) + Aptis General Practice Tests (Hội đồng Anh)',
      checks: [['Buổi 7', 'Mini Test Core + Đọc + Nghe'], ['Buổi 13', 'Mock giữa khóa đủ 5 phần'], ['Buổi 22', 'Mock cuối khóa']],
      next: 'Đăng ký thi B1 khi Mock cuối khóa đạt B1 cả 4 kỹ năng và Core từ 35/50.'
    },
    'aptis-b1ft': {
      name: 'APTIS B1 Fast Track', from: 'A2+', to: 'B1', hours: 32, weeks: 6,
      who: 'Đã có nền khá: Core từ 35/50, ít nhất 2 kỹ năng đạt B1, không kỹ năng nào dưới A2.',
      focus: ['Lộ trình rút gọn 16 buổi, đi thẳng vào dạng đề', 'Tập trung kỹ năng còn dưới B1', 'Mini Test và Mock bằng đề mẫu Hội đồng Anh'],
      can: ['Đầu ra như khóa B1 Target: B1 cả 4 kỹ năng, Core từ 35/50'],
      books: 'Aptis Candidate Guide + Aptis General Practice Tests (Hội đồng Anh)',
      checks: [['Buổi 8', 'Mock giữa khóa'], ['Buổi 15', 'Mock cuối khóa']],
      next: 'Đăng ký thi B1 khi Mock cuối khóa đạt B1 cả 4 kỹ năng.'
    },
    'aptis-b2': {
      name: 'APTIS B2', from: 'B1', to: 'B2', hours: 48, weeks: 8,
      who: 'Đã đạt B1 ở cả 4 kỹ năng, Core từ 35/50.',
      focus: ['Ngữ pháp B2: câu điều kiện 2–3, tường thuật, bị động mọi thì, mệnh đề quan hệ', 'Đọc Part 3–4 và Nghe Part 3–4 ở mức B2', 'Email trang trọng 120–150 từ', 'Nói lập luận chủ đề trừu tượng, rào đón, suy đoán'],
      can: ['Đạt B2 ở cả 4 kỹ năng, Core từ 40/50', 'Nhận ra paraphrase và ý chính của bài đọc dài', 'Hiểu thái độ, ý định, ý ngầm trong bài nói và thảo luận dài', 'Viết email trang trọng mạch lạc, đúng văn phong, ít lỗi'],
      books: 'English File Intermediate (Oxford) + đề mẫu Aptis',
      checks: [['Buổi 11', 'Mock giữa khóa'], ['Buổi 23', 'Mock cuối khóa']],
      next: 'Đăng ký thi B2 khi Mock cuối khóa đạt B2 cả 4 kỹ năng, Core từ 40/50.'
    }
  };
  /* Buổi 3 trở đi của khóa B1 lấy theo lộ trình thật, đang cập nhật bài tự học */
  A.VSTEP_UPCOMING = A.SYLLABUS['vstep-b1'].slice(A.VSTEP_SESSIONS.length).map((x) => ({ no: x[0], title: x[1], focus: x[2] }));
  A.PATHS = { VSTEP: ['vstep-a2', 'vstep-b1', 'vstep-b2', 'vstep-ld'], APTIS: ['aptis-a2', 'aptis-b1', 'aptis-b1ft', 'aptis-b2'] };
})(window.App);

;/* src/js/data/examreg.js */
/* Lịch thi thật và đơn vị tổ chức thi VSTEP, APTIS cho trang Đăng ký thi.
   Lịch đổi thường xuyên: sửa ở trang quản trị (mục Đăng ký thi › Đơn vị tổ chức thi, Lịch thi) rồi xuất bản.
   Mỗi đơn vị ghi nguồn (src) và ngày cập nhật (updated) để học viên biết lịch lấy từ đâu, khi nào.
   Ngày dạng YYYY-MM-DD. close = hạn cuối nộp hồ sơ; để trống nếu đơn vị chưa công bố hạn. */
(function (A) {
  const UPD = '2026-12-11';
  A.EXAM_CENTERS = [
    { id: 'ulis', exam: 'VSTEP', name: 'Trường ĐH Ngoại ngữ, ĐHQG Hà Nội', city: 'Hà Nội', addr: 'Giảng đường B3, số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội', fee: 1800000,
      tests: ['VSTEP.3-5 (bậc 3 đến 5), thi trên máy tính'], deadline: 'Nộp hồ sơ online khoảng 1 tháng, đóng trước ngày thi 10 ngày',
      docs: ['Ảnh chân dung chụp trong vòng 6 tháng', 'Ảnh mặt trước và mặt sau CCCD hoặc hộ chiếu còn hiệu lực', 'Lệ phí 1.800.000đ'],
      note: 'Không tổ chức nếu dưới 100 thí sinh, hồ sơ chuyển sang kỳ sau. Rút hồ sơ trước ngày thi 10 ngày được hoàn 50% lệ phí. Có điểm sau 3 đến 5 ngày, nhận chứng chỉ sau 14 ngày làm việc. Lịch năm 2027 chưa công bố.',
      src: 'https://vstep.vnu.edu.vn/lich-thi-dgnl-tieng-anh-vstep-3-5-tren-may-tinh-nam-2026/', srcName: 'Thông báo 6672/TB-ĐHNN ngày 12/12/2025', updated: UPD },
    { id: 'hanu', exam: 'VSTEP', name: 'Trường Đại học Hà Nội', city: 'Hà Nội', addr: 'Km 9 Nguyễn Trãi, Hà Nội', fee: 0,
      tests: ['VSTEP.3-5 (bậc 3 đến 5)'], deadline: 'Trường thông báo hạn nộp hồ sơ theo từng đợt',
      docs: ['Ảnh chân dung', 'Ảnh 2 mặt CCCD hoặc hộ chiếu'], note: 'Lịch dự kiến năm 2026. Lệ phí và hạn nộp theo thông báo từng đợt.',
      src: 'https://tec.hanu.vn/a/227937/Ke-hoach-to-chuc-thi-danh-gia-nang-luc-ngoai-ngu-theo-Khung-nang-luc-ngoai-ngu-6-bac-dung-cho-Viet-Nam-nam-2026', srcName: 'Kế hoạch thi năm 2026 của ĐH Hà Nội (tổng hợp qua PREP, cập nhật 17/11/2026)', updated: UPD },
    { id: 'hnue', exam: 'VSTEP', name: 'Trường ĐH Sư phạm Hà Nội', city: 'Hà Nội', addr: '136 Xuân Thủy, Cầu Giấy, Hà Nội', fee: 0,
      tests: ['VSTEP bậc 2 (A2)', 'VSTEP.3-5 (bậc 3 đến 5)'], deadline: 'Thu hồ sơ khoảng 1 đến 2 tuần trước ngày thi',
      docs: ['Ảnh chân dung', 'Ảnh 2 mặt CCCD hoặc hộ chiếu'], note: 'Thi trên máy tính. Lịch năm 2027 chưa công bố.',
      src: 'https://prepedu.com/vi/blog/lich-thi-vstep', srcName: 'Tổng hợp lịch thi 36 trường của PREP (cập nhật 17/11/2026)', updated: UPD },
    { id: 'hub', exam: 'VSTEP', name: 'Trường ĐH Ngân hàng TP.HCM', city: 'TP.HCM', addr: '36 Tôn Thất Đạm, Sài Gòn, TP.HCM', fee: 0,
      tests: ['VSTEP.3-5 (bậc 3 đến 5)'], deadline: 'Trường thông báo hạn nộp theo từng đợt',
      docs: ['Ảnh chân dung', 'Ảnh 2 mặt CCCD hoặc hộ chiếu'], note: 'Lịch dự kiến, thi gần như mỗi tuần. Cần xác nhận lại với trường trước khi nộp.',
      src: 'https://prepedu.com/vi/blog/lich-thi-vstep', srcName: 'Tổng hợp lịch thi 36 trường của PREP (cập nhật 17/11/2026)', updated: UPD },
    { id: 'hcmue', exam: 'VSTEP', name: 'Trường ĐH Sư phạm TP.HCM', city: 'TP.HCM', addr: '280 An Dương Vương, Chợ Quán, TP.HCM', fee: 0,
      tests: ['VSTEP.3-5 (bậc 3 đến 5)'], deadline: 'Hạn đăng ký khoảng 3 tuần trước ngày thi',
      docs: ['Ảnh chân dung', 'Ảnh 2 mặt CCCD hoặc hộ chiếu'], note: 'Khoảng 2 tháng một kỳ. Kỳ gần nhất 01/11/2026; lịch năm 2027 chưa công bố.',
      src: 'https://prepedu.com/vi/blog/lich-thi-vstep', srcName: 'Tổng hợp lịch thi 36 trường của PREP (cập nhật 17/11/2026)', updated: UPD },
    { id: 'ufl', exam: 'VSTEP', name: 'Trường ĐH Ngoại ngữ, ĐH Đà Nẵng', city: 'Đà Nẵng', addr: '131 Lương Nhữ Hộc, Đà Nẵng', fee: 0,
      tests: ['VSTEP.3-5 (bậc 3 đến 5)'], deadline: 'Nộp lệ phí và hồ sơ trong khoảng 1 đến 2 tuần, đóng trước ngày thi khoảng 2 tuần',
      docs: ['Ảnh chân dung', 'Ảnh 2 mặt CCCD hoặc hộ chiếu'], note: 'Mỗi tháng 1 đợt. Lịch năm 2027 chưa công bố.',
      src: 'https://prepedu.com/vi/blog/lich-thi-vstep', srcName: 'Tổng hợp lịch thi 36 trường của PREP (cập nhật 17/11/2026)', updated: UPD },
    { id: 'aptis-hn', exam: 'APTIS', name: 'Aptis ESOL tại Hà Nội (VTED, ECOMS)', city: 'Hà Nội', addr: '188 Cầu Giấy; ĐH Công nghiệp Hà Nội (298 Cầu Diễn); Tòa EFL, ĐH Kinh tế Quốc dân (207 Giải Phóng)', fee: 2000000,
      tests: ['Aptis ESOL General (B1 đến C1)', 'Aptis ESOL Advanced (C1 đến C2)', 'Aptis ESOL for Teachers', 'Aptis ESOL for Teens (1.800.000đ)'], deadline: 'Đăng ký trước ngày thi 11 ngày',
      docs: ['Email cá nhân của thí sinh (bắt buộc)', 'Số CCCD hoặc hộ chiếu, ngày hết hạn, nơi cấp', 'Ảnh 2 mặt CCCD (không bắt buộc)', 'Lệ phí 2.000.000đ (for Teens 1.800.000đ)'],
      note: 'Đề và chứng chỉ của British Council; đơn vị liên kết được Bộ GD&ĐT phê duyệt tổ chức thi. Có kết quả và nhận chứng chỉ sau khoảng 10 ngày. Thi ca sáng hoặc chiều.',
      src: 'https://aptistests.vn', srcName: 'aptistests.vn và danh sách địa điểm của British Council', updated: UPD },
    { id: 'aptis-hcm', exam: 'APTIS', name: 'Aptis ESOL tại TP.HCM (ECOMS, VTED, Atlantic Link)', city: 'TP.HCM', addr: '20-22-24 Huỳnh Mẫn Đạt; ĐH Công thương (140 Lê Trọng Tấn); Vincom Plaza, 50 Lê Văn Việt', fee: 2000000,
      tests: ['Aptis ESOL General (B1 đến C1)', 'Aptis ESOL Advanced (C1 đến C2)', 'Aptis ESOL for Teachers', 'Aptis ESOL for Teens (1.800.000đ)'], deadline: 'Đăng ký trước ngày thi 11 ngày',
      docs: ['Email cá nhân của thí sinh (bắt buộc)', 'Số CCCD hoặc hộ chiếu, ngày hết hạn, nơi cấp', 'Ảnh 2 mặt CCCD (không bắt buộc)', 'Lệ phí 2.000.000đ (for Teens 1.800.000đ)'],
      note: 'Đề và chứng chỉ của British Council; đơn vị liên kết được Bộ GD&ĐT phê duyệt tổ chức thi. Có kết quả và nhận chứng chỉ sau khoảng 10 ngày. Thi ca sáng hoặc chiều.',
      src: 'https://aptistests.vn', srcName: 'aptistests.vn và danh sách địa điểm của British Council', updated: UPD }
  ];

  const S = [];
  const add = (center, date, close, note, date2, open) => S.push({ id: center + '-' + date, center, date, date2: date2 || '', open: open || '', close: close || '', note: note || '' });
  add('ulis', '2026-12-12', '2026-12-02', '', '', '2026-11-12');
  add('hanu', '2026-12-08', '', '', '2026-12-09');
  add('hanu', '2026-12-26', '', 'Hạn nộp theo thông báo của trường', '2026-12-27');
  add('hnue', '2026-12-19', '2026-12-06', 'Bài thi bậc 3, 4, 5 trên máy tính', '2026-12-20', '2026-12-01');
  add('ufl', '2026-12-12', '2026-11-27', '', '2026-12-13', '2026-11-23');
  [['11', '13'], ['18', '20'], ['22', '24'], ['29', '31']].forEach(([a, b]) => add('hub', '2026-12-' + a, '', 'Lịch dự kiến, hạn nộp theo thông báo của trường', '2026-12-' + b));
  /* Aptis: hạn đăng ký = ngày thi trừ 11 ngày */
  const minus = (d, n) => { const x = new Date(d + 'T00:00:00'); x.setDate(x.getDate() - n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const DEC = [1, 2, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 26, 27, 28, 29, 30];
  ['aptis-hn', 'aptis-hcm'].forEach((c) => DEC.forEach((d) => { const date = '2026-12-' + String(d).padStart(2, '0'); add(c, date, minus(date, 11)); }));
  A.EXAM_SESSIONS = S;
})(window.App);

;/* src/js/data/mock1.js */
/* Đề thi thử VSTEP bậc 3-5 số 1. The Tutors tự soạn theo định dạng đề (QĐ 729/QĐ-BGDĐT), không phải đề thi chính thức. */
(function (A) {
  A.MOCKS = A.MOCKS || [];
  A.MOCKS.push({
    id: 'mock-1', no: 1, title: 'Đề thi thử số 1', theme: 'Cuộc sống đô thị',
    L: {
      p1: [
        ['Attention, please. The 9:15 train to Hai Phong will now leave from platform four instead of platform two. Passengers for Hai Phong, please go to platform four.', 'Where will the Hai Phong train leave from?', ['Platform 2', 'Platform 4', 'Platform 9', 'Platform 15'], 1, '“will now leave from platform four instead of platform two”.'],
        ['Hi Minh, it’s Lan. I can’t meet you at the café at six because my meeting has been moved. Can we make it seven thirty instead? Text me back.', 'What time does Lan want to meet now?', ['6:00', '6:30', '7:00', '7:30'], 3, '“Can we make it seven thirty instead?”'],
        ['Thank you for calling City Library. We are open from eight a.m. to eight p.m. on weekdays, and from nine to five on Saturdays. We are closed on Sundays and public holidays.', 'When is the library closed?', ['Saturday mornings', 'Weekday evenings', 'Sundays', 'Friday afternoons'], 2, '“We are closed on Sundays and public holidays.”'],
        ['To book a table, press one. To order food for delivery, press two. To speak to the manager about a previous order, press three.', 'Which number should you press to order food to your home?', ['One', 'Two', 'Three', 'Zero'], 1, '“To order food for delivery, press two.”'],
        ['Good morning, everyone. Before we start the tour, please remember that photos are allowed in the museum, but you must not use a flash. Food and drinks must be left in the lockers.', 'What are visitors NOT allowed to do?', ['Take photos', 'Use lockers', 'Use a flash', 'Join the tour'], 2, '“you must not use a flash”.'],
        ['This is a message for all students in Room 203. Today’s English test has been postponed because the teacher is ill. It will take place next Tuesday at the same time.', 'Why has the test been postponed?', ['The room is not ready.', 'The teacher is sick.', 'Students asked for more time.', 'It is a holiday.'], 1, '“because the teacher is ill”.'],
        ['Shoppers are reminded that our summer sale ends this Sunday. All shoes are thirty percent off, and T-shirts are buy one, get one free.', 'What discount is offered on shoes?', ['10%', '20%', '30%', 'Buy one, get one free'], 2, '“All shoes are thirty percent off”.'],
        ['Hello, this is Doctor Huong’s clinic. We are calling to remind you about your appointment tomorrow at ten. Please arrive fifteen minutes early to fill in a form.', 'Why should the patient arrive early?', ['To pay the bill', 'To complete a form', 'To see a nurse', 'To find parking'], 1, '“arrive fifteen minutes early to fill in a form”.']
      ],
      p2: [
        { title: 'Conversation 1', audio: 'Woman: Hi Tuan, you look tired. Man: I am. I moved to a new flat last weekend and I’m still unpacking. Woman: Oh, where is it? Man: In Cau Giay, near my office. Before, I had to ride my motorbike for forty minutes each way. Now it only takes ten. Woman: That’s great. Is the rent higher? Man: A bit, about five hundred thousand more a month, but I save money on petrol, so it’s almost the same. Woman: And how are the neighbours? Man: Quite friendly, actually. The old lady next door brought me some fruit on the first day. The only problem is the noise. There’s a building site across the street and they start work at seven. Woman: You should buy some earplugs. Man: I already did, but I still wake up early.',
          qs: [
            ['Why did the man move?', ['To pay less rent', 'To live closer to work', 'To live with friends', 'To find a quieter place'], 1, 'Nhà mới gần văn phòng, đi 10 phút thay vì 40.'],
            ['How does the man feel about the cost of the new flat?', ['It is much more expensive.', 'It is overall about the same.', 'It is a lot cheaper.', 'He has not decided yet.'], 1, '“I save money on petrol, so it’s almost the same.”'],
            ['What did the neighbour do?', ['Helped him unpack', 'Complained about noise', 'Gave him some fruit', 'Lent him a motorbike'], 2, '“brought me some fruit on the first day”.'],
            ['What is the man’s problem in the new flat?', ['Building noise in the morning', 'Unfriendly neighbours', 'A long journey to work', 'No space for his things'], 0, '“a building site across the street … start work at seven”.']
          ] },
        { title: 'Conversation 2', audio: 'Man: Excuse me, I’d like to join the gym. What kinds of membership do you have? Woman: We have two options. The basic membership is three hundred thousand a month and you can use the machines from six a.m. to four p.m. The full membership is five hundred thousand and you can come any time, plus join all the group classes. Man: I work until five, so I guess the basic one isn’t for me. Woman: Then the full membership is better. Also, if you pay for six months at once, you get one month free. Man: That sounds good. Do I need to bring anything? Woman: Just a photo for your card and a towel each time you come. Man: OK. Can I start today? Woman: Of course, but I’d recommend booking a free session with a trainer first.',
          qs: [
            ['Why can’t the man choose the basic membership?', ['It is too expensive.', 'He works during its opening hours.', 'It has no machines.', 'It is only for students.'], 1, 'Gói cơ bản đến 4 giờ chiều, anh làm đến 5 giờ.'],
            ['How much is the full membership per month?', ['300,000', '400,000', '500,000', '600,000'], 2, '“The full membership is five hundred thousand”.'],
            ['What does the man get if he pays for six months?', ['A free towel', 'A free month', 'A personal trainer', 'A lower monthly price'], 1, '“you get one month free”.'],
            ['What does the woman suggest?', ['Coming back tomorrow', 'Bringing a friend', 'Booking a free session with a trainer', 'Joining a yoga class'], 2, '“booking a free session with a trainer first”.']
          ] },
        { title: 'Conversation 3', audio: 'Woman: So, have you decided on the topic for our group presentation? Man: I was thinking about plastic waste in our city. Woman: That’s been done many times. What about traffic jams? Man: Hmm, it’s a big issue, but it’s hard to find data. Woman: Actually, the city transport department published a report last month. I can send you the link. Man: Great. Then let’s divide the work. I’ll do the causes, and you do the solutions. Woman: Fine, but who’ll design the slides? Man: Linh is good at that. Let’s ask her. Woman: OK. When should we meet to practise? Man: How about Thursday afternoon in the library? Woman: I have a part-time job on Thursdays. Friday morning? Man: Friday morning works.',
          qs: [
            ['Why does the woman reject the first topic?', ['It is too difficult.', 'It is too common.', 'There is no data.', 'The teacher does not like it.'], 1, '“That’s been done many times.”'],
            ['Where will they get data about traffic?', ['From a newspaper', 'From their teacher', 'From a government report', 'From an online survey'], 2, '“the city transport department published a report”.'],
            ['Who will design the slides?', ['The man', 'The woman', 'Linh', 'The teacher'], 2, '“Linh is good at that. Let’s ask her.”'],
            ['When will they practise?', ['Thursday afternoon', 'Thursday morning', 'Friday afternoon', 'Friday morning'], 3, '“Friday morning works.”']
          ] }
      ],
      p3: [
        { title: 'Talk 1 – Sleep and learning', audio: 'Good morning. Today I want to talk about sleep and how it affects learning. Many students believe that staying up late to study is a smart choice, especially before exams. However, research shows the opposite. While we sleep, the brain moves new information from short-term memory into long-term memory. This process happens mainly during deep sleep, which usually takes place in the first half of the night. So if you go to bed at three a.m., you lose a large part of this important stage. In one study, two groups of students learned a list of words. The first group slept eight hours, while the second group stayed awake all night. The next day, the first group remembered about forty percent more words. Sleep also affects mood. Students who sleep less than six hours are more likely to feel stressed and to lose focus in class. My advice is simple: keep a regular sleep schedule, avoid screens for one hour before bed, and if you need to study late, take a short nap of twenty minutes in the afternoon instead.',
          qs: [
            ['What is the main topic of the talk?', ['How to prepare for exams', 'The link between sleep and learning', 'Why students feel stressed', 'How to remember new words'], 1, 'Bài nói về giấc ngủ ảnh hưởng tới việc học.'],
            ['When does deep sleep usually happen?', ['Just before waking up', 'In the first half of the night', 'In the afternoon', 'All night equally'], 1, '“usually takes place in the first half of the night”.'],
            ['In the study, how did the students who slept perform?', ['They remembered about 40% more words.', 'They learned words faster.', 'They felt more stressed.', 'They forgot most words.'], 0, '“remembered about forty percent more words”.'],
            ['What happens to students who sleep less than six hours?', ['They study more effectively.', 'They lose focus more easily.', 'They need more food.', 'They get higher scores.'], 1, '“more likely to feel stressed and to lose focus”.'],
            ['What does the speaker suggest for students who must study late?', ['Drink coffee', 'Study in a group', 'Take a short afternoon nap', 'Sleep on weekends'], 2, '“take a short nap of twenty minutes in the afternoon”.']
          ] },
        { title: 'Talk 2 – Street food in Ho Chi Minh City', audio: 'Hello, everyone, and welcome to our walking food tour. Over the next two hours, we’ll try six dishes from different parts of the country. Street food here is not just cheap and tasty; it is part of the city’s history. Many of the vendors you will meet today learned their recipes from their parents or grandparents. For example, the woman selling banh xeo at our first stop has used the same recipe for more than thirty years. Some of you have asked about hygiene. All the stalls on this tour have been checked by our team, and we only choose places that use fresh ingredients bought every morning. Please tell me now if you have any allergies, especially to peanuts or seafood, because these are common in local dishes. Also, we will be walking about three kilometres, so comfortable shoes are a good idea. Finally, the price of the tour includes all the food and one drink at each stop, but if you want to buy extra, please bring some small notes, as most vendors cannot give change for large ones.',
          qs: [
            ['How long is the tour?', ['One hour', 'Two hours', 'Three hours', 'Half a day'], 1, '“Over the next two hours”.'],
            ['What is said about the banh xeo seller?', ['She opened her stall last year.', 'She has used the same recipe for over 30 years.', 'She learned to cook at school.', 'She sells only to tourists.'], 1, '“the same recipe for more than thirty years”.'],
            ['Why does the guide ask about allergies?', ['Some dishes contain peanuts or seafood.', 'The stalls are not clean.', 'The tour price changes.', 'Some people need special drinks.'], 0, '“especially to peanuts or seafood, because these are common”.'],
            ['Why should people wear comfortable shoes?', ['The streets are wet.', 'They will walk about 3 km.', 'They will stand for a long time.', 'They will ride bicycles.'], 1, '“we will be walking about three kilometres”.'],
            ['Why should people bring small notes?', ['To tip the guide', 'To pay for the tour', 'Vendors cannot give change for big notes', 'Cards are not accepted at the hotel'], 2, '“most vendors cannot give change for large ones”.']
          ] },
        { title: 'Talk 3 – Working from home', audio: 'In today’s lecture, we will look at working from home, which became common after twenty twenty. At first, many managers feared that employees would work less without supervision. Surprisingly, several studies found that productivity stayed the same or even rose slightly. Workers saved time on commuting and were often able to concentrate better without office noise. However, there were also clear disadvantages. Younger employees, in particular, reported feeling lonely and said they learned less because they could not watch experienced colleagues at work. Communication also became harder; a quick question that would take one minute in the office might take an hour by email. As a result, many companies now use a hybrid model, where staff spend two or three days in the office and work from home on the other days. Researchers suggest that the success of this model depends on clear rules. For example, teams should agree on which days everyone comes in, so that meetings and training can happen face to face. In our next session, we will compare hybrid work in Asia and Europe.',
          qs: [
            ['What did managers first worry about?', ['Higher costs', 'Employees working less', 'Poor internet', 'Long commutes'], 1, '“feared that employees would work less without supervision”.'],
            ['What did studies find about productivity?', ['It fell sharply.', 'It stayed the same or rose a little.', 'It doubled.', 'It could not be measured.'], 1, '“stayed the same or even rose slightly”.'],
            ['Why did younger workers learn less at home?', ['They had too much work.', 'They could not observe experienced colleagues.', 'They had no training budget.', 'Their managers did not trust them.'], 1, '“could not watch experienced colleagues at work”.'],
            ['What is a hybrid model?', ['Working only at night', 'Working in two companies', 'Mixing office days and home days', 'Working from cafés'], 2, '“two or three days in the office and work from home on the other days”.'],
            ['According to researchers, what makes the hybrid model successful?', ['Higher salaries', 'Clear rules about office days', 'Bigger offices', 'More emails'], 1, '“depends on clear rules … agree on which days everyone comes in”.']
          ] }
      ]
    },
    R: [
      { title: 'Passage 1 – Night markets', text: [
        'Night markets have long been a feature of life in many Asian cities. In Viet Nam, they appear in almost every province, from the busy old quarter of Ha Noi to small towns in the Mekong Delta. They usually open in the late afternoon and stay busy until close to midnight.',
        'For local people, night markets are practical. After a long day at work, they can buy clothes, household goods and dinner in one place. Prices are often lower than in shopping centres because sellers do not pay high rent, and customers are expected to bargain. Many families also see the market as a cheap form of entertainment, where children can play games and adults can meet friends.',
        'Tourists, on the other hand, visit night markets mainly for the atmosphere. Bright lights, music and the smell of grilled food create an experience that many visitors describe as the highlight of their trip. Some markets have started to offer cultural performances, such as traditional music, to attract more foreign visitors.',
        'However, the growth of night markets has caused some problems. People living nearby often complain about noise and rubbish. Traffic can also become a serious issue, as motorbikes and cars try to park on narrow streets. In some cities, local authorities have responded by limiting opening hours or moving markets to larger areas outside the city centre.',
        'Whether these changes will help remains unclear. Some sellers say that moving away from the centre has reduced the number of customers by half. Others believe that, with better planning, night markets can remain both lively and well organised.'
      ], qs: [
        ['What is the passage mainly about?', ['How to bargain at markets', 'The role, appeal and problems of night markets', 'The history of the Mekong Delta', 'Food safety in Viet Nam'], 1, 'Bài nói về vai trò, sức hút và vấn đề của chợ đêm.'],
        ['When do night markets usually open?', ['Early in the morning', 'At lunchtime', 'In the late afternoon', 'At midnight'], 2, '“They usually open in the late afternoon”.'],
        ['Why are prices at night markets often low?', ['The goods are old.', 'Sellers pay little rent.', 'The government controls prices.', 'Tourists pay more.'], 1, '“sellers do not pay high rent”.'],
        ['The word “bargain” in paragraph 2 is closest in meaning to…', ['pay in cash', 'argue about the price', 'return goods', 'buy in large amounts'], 1, 'Bargain = mặc cả.'],
        ['According to paragraph 2, families see the market as…', ['a place to work', 'a cheap way to have fun', 'a tourist attraction only', 'too expensive'], 1, '“a cheap form of entertainment”.'],
        ['What do tourists mainly enjoy at night markets?', ['Low prices', 'The atmosphere', 'Shopping for clothes', 'Meeting local families'], 1, '“mainly for the atmosphere”.'],
        ['Why have some markets added cultural performances?', ['To reduce noise', 'To attract more foreign visitors', 'To please local residents', 'To raise prices'], 1, '“to attract more foreign visitors”.'],
        ['Which problem is NOT mentioned in paragraph 4?', ['Noise', 'Rubbish', 'Parking and traffic', 'Crime'], 3, 'Không nhắc tới tội phạm.'],
        ['The word “responded” in paragraph 4 is closest in meaning to…', ['reacted', 'refused', 'repeated', 'paid'], 0, 'Responded = phản ứng, đáp lại.'],
        ['What can be inferred from the last paragraph?', ['All sellers support the move.', 'The effect of the changes is still uncertain.', 'Night markets will close soon.', 'Customers prefer new locations.'], 1, '“Whether these changes will help remains unclear.”']
      ] },
      { title: 'Passage 2 – Learning a language with apps', text: [
        'Language-learning apps have become extremely popular. With just a smartphone, millions of people practise vocabulary and grammar every day while waiting for the bus or drinking coffee. The apps are cheap or even free, and they use games, points and daily reminders to keep users motivated.',
        'Supporters argue that apps make learning accessible to people who cannot afford traditional classes or who live far from language centres. Short, frequent practice is also supported by research on memory: reviewing words regularly over several days is more effective than studying them for hours in one evening. Many apps are designed around this idea, showing words again just before the learner is likely to forget them.',
        'Critics, however, point out that apps have limits. Most of them focus on recognising words and building simple sentences. They rarely give learners the chance to hold a real conversation, and the feedback they give on speaking and writing is often basic. A learner may reach a long streak of daily practice without being able to order a meal in the target language.',
        'Another concern is motivation. Studies suggest that a large proportion of users stop using an app within the first month. The game features that attract people at the beginning, such as badges and leaderboards, may lose their power once the novelty wears off.',
        'Most language teachers therefore recommend combining apps with other methods. Apps can be a useful tool for building vocabulary, but learners also need real communication, whether in a class, with a tutor, or with friends who speak the language.'
      ], qs: [
        ['What is the main idea of the passage?', ['Apps are better than teachers.', 'Apps are useful but have limits.', 'Apps are too expensive.', 'Apps should be banned in schools.'], 1, 'Bài nêu ưu điểm, hạn chế và khuyên kết hợp.'],
        ['According to paragraph 1, how do apps keep users motivated?', ['By giving prizes of money', 'With games, points and reminders', 'Through live teachers', 'By testing users monthly'], 1, '“use games, points and daily reminders”.'],
        ['The word “accessible” in paragraph 2 is closest in meaning to…', ['difficult', 'available', 'expensive', 'boring'], 1, 'Accessible = dễ tiếp cận ≈ available.'],
        ['What does research on memory suggest?', ['Long study sessions are best.', 'Regular short reviews work better.', 'Games help memory most.', 'Reading aloud is important.'], 1, '“reviewing words regularly over several days is more effective”.'],
        ['Why do many apps show words again at certain times?', ['To make the app longer', 'To review words before learners forget them', 'To test grammar', 'To show advertisements'], 1, '“just before the learner is likely to forget them”.'],
        ['What is a weakness of apps mentioned in paragraph 3?', ['They are too hard.', 'They rarely offer real conversation.', 'They are only in English.', 'They need a computer.'], 1, '“rarely give learners the chance to hold a real conversation”.'],
        ['The example of ordering a meal shows that…', ['learners enjoy food', 'practice streaks do not guarantee real skills', 'apps teach restaurant vocabulary well', 'learners travel often'], 1, 'Học đều đặn vẫn có thể không giao tiếp được.'],
        ['What happens to many users within the first month?', ['They buy a premium version.', 'They stop using the app.', 'They reach a high level.', 'They join a class.'], 1, '“stop using an app within the first month”.'],
        ['The phrase “wears off” in paragraph 4 is closest in meaning to…', ['grows stronger', 'disappears gradually', 'becomes popular', 'is repeated'], 1, 'Wear off = mất dần tác dụng.'],
        ['What do most teachers recommend?', ['Using only apps', 'Avoiding apps', 'Combining apps with real communication', 'Studying grammar books'], 2, '“recommend combining apps with other methods”.']
      ] },
      { title: 'Passage 3 – The four-day working week', text: [
        'In recent years, a growing number of companies around the world have experimented with a four-day working week. Under the most common model, employees work thirty-two hours instead of forty but receive the same salary. The idea is not simply to give workers more free time, but to encourage them to work in a more focused and efficient way.',
        'The results of several large trials have been encouraging. In one programme involving more than sixty companies, the majority decided to continue with the shorter week after the trial ended. Managers reported that revenue remained stable, while staff said they felt less stressed and took fewer sick days. Some companies also found it easier to attract new employees, as the four-day week was seen as an attractive benefit.',
        'Nevertheless, the model is not suitable for every type of business. In sectors such as healthcare, retail and hospitality, customers expect services to be available every day. Reducing working hours in these areas often means hiring additional staff, which increases costs. Critics also warn that some workers may feel pressure to complete five days of work in four, leading to longer and more intense days.',
        'Another issue concerns how productivity is measured. In office jobs, it can be difficult to judge whether output has really stayed the same. Some researchers argue that the positive results of trials may partly reflect the enthusiasm of companies that volunteered to take part, rather than the effect of the shorter week itself.',
        'Despite these doubts, interest in the idea is unlikely to disappear. As technology continues to automate routine tasks, the question of how many hours people really need to work will become increasingly important. For now, the four-day week appears to work best in organisations that plan carefully, set clear goals and review results regularly.'
      ], qs: [
        ['What is the main purpose of the four-day week, according to paragraph 1?', ['To reduce salaries', 'To make people work more efficiently', 'To close offices', 'To hire more staff'], 1, '“encourage them to work in a more focused and efficient way”.'],
        ['In the most common model, employees…', ['work 40 hours in four days', 'work 32 hours for the same pay', 'earn 20% less', 'work only from home'], 1, '“work thirty-two hours … receive the same salary”.'],
        ['What did most companies in the large trial decide?', ['To stop the trial early', 'To continue with the shorter week', 'To return to five days', 'To reduce salaries'], 1, '“the majority decided to continue”.'],
        ['Which benefit is NOT mentioned in paragraph 2?', ['Lower stress', 'Fewer sick days', 'Easier recruitment', 'Lower office costs'], 3, 'Không nhắc chi phí văn phòng.'],
        ['Why is the model difficult in healthcare and retail?', ['Workers do not want it.', 'Services must be available every day.', 'Salaries are too low.', 'Technology is not available.'], 1, '“customers expect services to be available every day”.'],
        ['The word “intense” in paragraph 3 is closest in meaning to…', ['relaxed', 'demanding', 'short', 'boring'], 1, 'Intense = căng thẳng, nặng nề ≈ demanding.'],
        ['What concern do some researchers raise in paragraph 4?', ['Companies lied about results.', 'Volunteer companies may have been unusually enthusiastic.', 'Workers did not want to take part.', 'The trials were too long.'], 1, '“may partly reflect the enthusiasm of companies that volunteered”.'],
        ['The word “it” in paragraph 4 refers to…', ['an office job', 'judging whether output stayed the same', 'the trial', 'technology'], 1, '“it can be difficult to judge whether output has really stayed the same”.'],
        ['Why will the question of working hours become more important?', ['Populations are growing.', 'Technology is automating routine tasks.', 'Salaries are falling.', 'Offices are closing.'], 1, '“technology continues to automate routine tasks”.'],
        ['What is the writer’s overall attitude?', ['Strongly against', 'Cautiously positive', 'Completely neutral and uninterested', 'Angry'], 1, 'Nêu kết quả tích cực nhưng có nghi ngại → lạc quan thận trọng.']
      ] },
      { title: 'Passage 4 – Urban heat islands', text: [
        'On a hot summer afternoon, the centre of a large city can be several degrees warmer than the surrounding countryside. This phenomenon, known as the urban heat island effect, has been recorded in cities across the world for more than a century, but it has attracted renewed attention as climate change brings more frequent and intense heatwaves.',
        'The causes are well understood. Dark surfaces such as asphalt roads and roofs absorb a large proportion of the sun’s energy and release it slowly as heat, particularly after sunset. Tall buildings trap this warmth and reduce the wind that would otherwise carry it away. In addition, cities generate their own heat through air-conditioning units, vehicles and industry. By contrast, rural areas contain more vegetation and soil, which cool the air as water evaporates from them.',
        'The consequences extend beyond discomfort. During heatwaves, hospitals in affected cities report sharp increases in admissions, especially among elderly people and those with heart or lung conditions. Higher night-time temperatures are particularly dangerous because the body has no opportunity to recover. The effect also creates a vicious circle: as temperatures rise, residents rely more heavily on air-conditioning, which consumes more electricity and releases even more heat into the streets.',
        'Fortunately, a range of solutions is available. Planting trees along streets can lower surface temperatures significantly by providing shade and releasing moisture. “Cool roofs”, painted in light colours or covered with reflective materials, bounce sunlight back into the atmosphere. Some cities have gone further, creating green corridors that allow cooler air from parks and rivers to flow into dense neighbourhoods.',
        'Yet implementing these measures is not always straightforward. Space for trees is limited in crowded districts, and the benefits of cool roofs vary depending on the climate and building design. Experts therefore stress that heat must be considered at the earliest stage of urban planning rather than treated as a problem to be fixed afterwards. Cities that integrate cooling strategies into their development plans, they argue, will be far better prepared for the hotter decades ahead.'
      ], qs: [
        ['What is the passage mainly about?', ['Why the countryside is cooler', 'The causes, effects and solutions of urban heat islands', 'The history of air-conditioning', 'How to build tall buildings'], 1, 'Bài trình bày nguyên nhân, hậu quả, giải pháp.'],
        ['Why has the effect received “renewed attention”?', ['It was recently discovered.', 'Heatwaves are becoming more common.', 'Cities are getting smaller.', 'Scientists disagree about it.'], 1, '“as climate change brings more frequent and intense heatwaves”.'],
        ['According to paragraph 2, dark surfaces…', ['reflect most sunlight', 'absorb heat and release it slowly', 'cool the air at night', 'reduce wind'], 1, '“absorb … and release it slowly as heat”.'],
        ['How do rural areas stay cooler?', ['They have more wind turbines.', 'Water evaporates from plants and soil.', 'They have fewer people.', 'They receive less sunlight.'], 1, '“cool the air as water evaporates from them”.'],
        ['Why are high night-time temperatures especially dangerous?', ['People sleep outside.', 'The body cannot recover.', 'Hospitals are closed.', 'Electricity is more expensive.'], 1, '“the body has no opportunity to recover”.'],
        ['The “vicious circle” in paragraph 3 refers to…', ['more heat leading to more air-conditioning and more heat', 'more hospitals being built', 'people moving to the countryside', 'traffic increasing at night'], 0, 'Nóng → dùng điều hòa → thêm nhiệt.'],
        ['The word “bounce” in paragraph 4 is closest in meaning to…', ['absorb', 'reflect', 'store', 'block'], 1, 'Bounce back = phản xạ lại.'],
        ['What is the purpose of green corridors?', ['To provide space for cars', 'To let cool air flow into crowded areas', 'To grow food', 'To connect hospitals'], 1, '“allow cooler air from parks and rivers to flow into dense neighbourhoods”.'],
        ['Which difficulty is mentioned in the last paragraph?', ['Trees are too expensive.', 'Space for trees is limited in crowded areas.', 'People dislike light colours.', 'Cool roofs damage buildings.'], 1, '“Space for trees is limited in crowded districts”.'],
        ['What do experts recommend?', ['Fixing heat problems after building', 'Considering heat from the start of planning', 'Banning air-conditioning', 'Moving people out of cities'], 1, '“considered at the earliest stage of urban planning”.']
      ] }
    ],
    W: [
      { task: 'Task 1', min: 120, mins: 20, prompt: 'You recently stayed at a hotel in Da Nang and were not satisfied with the service. Write an email to the hotel manager. In your email, you should: describe the problems you had; explain how they affected your stay; say what you would like the hotel to do. You should write at least 120 words. Do not include your name or address.',
        checks: ['Nêu đủ 3 ý: vấn đề, ảnh hưởng, yêu cầu', 'Giọng văn trang trọng (Dear Sir/Madam, Yours faithfully)', 'Mỗi ý một đoạn rõ ràng', 'Có từ nối (Firstly, In addition, As a result)', 'Đủ 120 từ, ít lỗi'],
        sample: 'Dear Sir or Madam,\n\nI am writing to complain about my stay at your hotel from 12 to 15 June.\n\nFirstly, although I had booked a sea-view room, I was given a room facing the car park. In addition, the air-conditioning did not work properly, and the staff took two days to repair it. Breakfast was also served cold on two mornings.\n\nAs a result, I could not sleep well and felt very tired during my business meetings. I had chosen your hotel because of its excellent reviews, so I was extremely disappointed.\n\nI would therefore be grateful if you could refund the difference in price for the room and explain how you will prevent these problems in future.\n\nI look forward to hearing from you.\n\nYours faithfully' },
      { task: 'Task 2', min: 250, mins: 40, prompt: 'Some people believe that the government should spend more money on public transport, while others think it is better to build more roads for private vehicles. Discuss both views and give your own opinion. Write an essay of at least 250 words, using reasons and relevant examples.',
        checks: ['Mở bài: diễn đạt lại đề + nêu quan điểm', 'Thân bài 1: lý do ủng hộ giao thông công cộng + ví dụ', 'Thân bài 2: lý do ủng hộ làm thêm đường + ví dụ', 'Kết bài: tóm tắt và khẳng định quan điểm', 'Từ vựng chủ đề (congestion, emissions, infrastructure)', 'Đủ 250 từ, đa dạng cấu trúc'],
        sample: 'Dàn ý gợi ý\nMở bài: Giao thông là vấn đề lớn ở các thành phố Việt Nam. Có hai luồng ý kiến… Theo tôi, đầu tư giao thông công cộng hiệu quả hơn về lâu dài.\nThân bài 1 (làm thêm đường): nhiều người dùng xe máy/ô tô, cần đường rộng để giảm kẹt xe ngay; hàng hóa vận chuyển nhanh hơn. Nhưng: đường mới thu hút thêm xe (induced demand).\nThân bài 2 (giao thông công cộng): chở được nhiều người trên ít diện tích, giảm khí thải, giảm tai nạn; ví dụ tuyến metro số 1 TP.HCM, xe buýt nhanh.\nKết bài: Cả hai đều cần, nhưng ưu tiên giao thông công cộng vì bền vững và công bằng hơn.' }
    ],
    S: [
      { part: 'Part 1 – Social interaction (3 phút)', q: 'Let’s talk about your hometown. Where is your hometown, and what is it famous for?', prep: 0, lim: 45 },
      { part: 'Part 1 – Social interaction', q: 'Has your hometown changed much in recent years? How?', prep: 0, lim: 45 },
      { part: 'Part 1 – Social interaction', q: 'Let’s talk about shopping. Do you prefer shopping online or in stores? Why?', prep: 0, lim: 45 },
      { part: 'Part 2 – Solution discussion (4 phút)', q: 'Your city has too much traffic at rush hour. Three solutions are suggested: building more flyovers, encouraging people to use buses, or allowing flexible working hours. Which do you think is the best solution?', options: ['Building more flyovers', 'Encouraging people to use buses', 'Allowing flexible working hours'], prep: 60, lim: 120 },
      { part: 'Part 3 – Topic development (5 phút)', q: 'Living in a big city has both advantages and disadvantages.', mind: ['Job opportunities', 'Cost of living', 'Pollution and traffic', 'Your own idea'], follow: ['Would you prefer to live in a city or in the countryside in the future?', 'What can young people do to make their city a better place?'], prep: 60, lim: 180 }
    ]
  });
})(window.App);

;/* src/js/data/mock2.js */
/* Đề thi thử VSTEP bậc 3-5 số 2. The Tutors tự soạn theo định dạng đề (QĐ 729/QĐ-BGDĐT), không phải đề thi chính thức. */
(function (A) {
  A.MOCKS = A.MOCKS || [];
  A.MOCKS.push({
    id: 'mock-2', no: 2, title: 'Đề thi thử số 2', theme: 'Giáo dục và công việc',
    L: {
      p1: [
        ['Good afternoon, students. The computer room on the second floor is closed today for repairs. If you need to print documents, please use the machines in the library.', 'Where can students print today?', ['In the computer room', 'In the library', 'On the second floor', 'At the reception'], 1, '“please use the machines in the library”.'],
        ['Hi, this is Mai from the bookshop. The dictionary you ordered has arrived. You can collect it any day before Friday. We close at nine p.m.', 'What should the customer do?', ['Pay online', 'Collect a dictionary before Friday', 'Order a new book', 'Call back after nine'], 1, '“You can collect it any day before Friday.”'],
        ['Passengers on flight VN two-one-five to Singapore, please note that boarding will begin at gate twelve at ten forty-five, not ten fifteen as shown on your boarding pass.', 'When will boarding begin?', ['10:15', '10:45', '12:00', '2:15'], 1, '“boarding will begin … at ten forty-five”.'],
        ['Please listen carefully. To reset your password, first click on “Forgot password”, then enter your student number, and finally check your email for a new link.', 'What is the second step?', ['Click on “Forgot password”', 'Check your email', 'Enter your student number', 'Create a new account'], 2, 'Bước 2: “then enter your student number”.'],
        ['Welcome to Green Valley Park. Bicycles can be rented at the main gate for fifty thousand dong per hour. Please return them before five thirty when the park closes.', 'How much does it cost to rent a bicycle?', ['15,000 per hour', '50,000 per hour', '50,000 per day', '530,000 per day'], 1, '“fifty thousand dong per hour”.'],
        ['Hello, this is a message for Mr Long. Your car is ready. We changed the oil and repaired the left front light. The total is eight hundred thousand dong.', 'What was repaired on the car?', ['The brakes', 'The right mirror', 'The left front light', 'The engine'], 2, '“repaired the left front light”.'],
        ['Due to heavy rain, this evening’s outdoor concert in the city square has been moved to the Youth Theatre. Tickets are still valid, and the start time remains eight o’clock.', 'What has changed about the concert?', ['The time', 'The place', 'The price', 'The singer'], 1, 'Chuyển địa điểm sang Youth Theatre; giờ giữ nguyên.'],
        ['Attention all staff. The fire drill planned for this morning will now take place tomorrow at eleven. When you hear the alarm, leave by the nearest stairs. Do not use the lifts.', 'What should staff NOT do during the drill?', ['Use the stairs', 'Use the lifts', 'Leave the building', 'Listen for the alarm'], 1, '“Do not use the lifts.”']
      ],
      p2: [
        { title: 'Conversation 1', audio: 'Man: Hi Ha, how’s your new job at the bank? Woman: It’s going well, thanks. It’s much busier than my old job, though. Man: What do you do exactly? Woman: I help small businesses apply for loans. I meet three or four customers a day and check their documents. Man: Sounds interesting. Do you like your manager? Woman: Yes, she’s very supportive. She lets me join meetings so I can learn faster. The only thing I don’t like is the dress code. We have to wear a uniform every day, even on Fridays. Man: That’s not so bad. At least you don’t have to choose clothes every morning. Woman: That’s true. Actually, I’m also taking an evening course in finance, which the bank is paying for.',
          qs: [
            ['What does the woman do at the bank?', ['Counts money', 'Helps small businesses get loans', 'Trains new staff', 'Answers phone calls'], 1, '“I help small businesses apply for loans.”'],
            ['How does she describe her manager?', ['Strict', 'Supportive', 'Busy', 'Unfriendly'], 1, '“she’s very supportive”.'],
            ['What does the woman dislike?', ['Her colleagues', 'The long hours', 'Wearing a uniform every day', 'The meetings'], 2, '“we have to wear a uniform every day”.'],
            ['Who is paying for her evening course?', ['She is', 'Her parents', 'The bank', 'A university'], 2, '“which the bank is paying for”.']
          ] },
        { title: 'Conversation 2', audio: 'Woman: Excuse me, I’d like some information about your English courses for children. Man: Sure. How old is your child? Woman: She’s nine. Man: Then she can join our Starters class. There are two groups: one on Tuesday and Thursday evenings, and one on Saturday and Sunday mornings. Woman: Weekday evenings are difficult because she has piano lessons. Man: Then the weekend group would be better. Each class lasts ninety minutes, and there are no more than twelve students. Woman: And what about the fee? Man: It’s four million dong for a twelve-week course, including books. Woman: Is there a placement test? Man: Yes, it’s free and takes about thirty minutes. She can do it this Saturday if you like.',
          qs: [
            ['How old is the woman’s daughter?', ['Seven', 'Eight', 'Nine', 'Twelve'], 2, '“She’s nine.”'],
            ['Why can’t the girl attend on weekday evenings?', ['She has homework.', 'She has piano lessons.', 'It is too far.', 'She goes to bed early.'], 1, '“she has piano lessons”.'],
            ['What is the maximum number of students in a class?', ['9', '10', '12', '15'], 2, '“no more than twelve students”.'],
            ['What is true about the placement test?', ['It costs extra.', 'It is free and takes about 30 minutes.', 'It must be done online.', 'It is only on Sundays.'], 1, '“it’s free and takes about thirty minutes”.']
          ] },
        { title: 'Conversation 3', audio: 'Man: Professor Lan, do you have a minute? Woman: Of course, Duc. What can I do for you? Man: It’s about my research paper. I’m having trouble finding enough sources. Woman: What’s your topic again? Man: The effect of social media on teenagers’ reading habits. Woman: That’s a good topic, but maybe it’s too broad. Why don’t you focus on one platform, like video apps, and one age group? Man: That makes sense. Should I do a survey? Woman: Yes, a short questionnaire with about fifty students would be enough. But you must ask the school for permission first. Man: OK. And the deadline is still the end of the month? Woman: Actually, I’ve given everyone one extra week because of the holiday.',
          qs: [
            ['What is the student’s problem?', ['He has no topic.', 'He cannot find enough sources.', 'He missed the deadline.', 'He lost his paper.'], 1, '“I’m having trouble finding enough sources.”'],
            ['What does the professor think about his topic?', ['It is too narrow.', 'It is too broad.', 'It is boring.', 'It is perfect.'], 1, '“maybe it’s too broad”.'],
            ['What must the student do before the survey?', ['Pay a fee', 'Get permission from the school', 'Write the conclusion', 'Interview teachers'], 1, '“you must ask the school for permission first”.'],
            ['What has happened to the deadline?', ['It is earlier.', 'It is the same.', 'It has been extended by one week.', 'It has been cancelled.'], 2, '“one extra week because of the holiday”.']
          ] }
      ],
      p3: [
        { title: 'Talk 1 – Choosing a university major', audio: 'Good evening, parents and students. Choosing a major is one of the most important decisions you will make, so tonight I’d like to share three pieces of advice. First, think about your interests, but be realistic. Loving computer games does not automatically mean you will enjoy studying computer science, which involves a lot of mathematics. Second, look at the job market, but do not follow trends blindly. Ten years ago, many students chose banking because salaries were high. Today, some of those jobs are being replaced by technology. Skills like communication, problem solving and foreign languages, on the other hand, are useful in almost every career. Third, talk to people who are already working in the field. Our school organises a career day every March, where former students come back and describe their daily work. Last year, more than eighty percent of students said this event helped them make their final decision. Finally, remember that your first choice is not a life sentence. Many successful people changed their direction after graduating.',
          qs: [
            ['What is the purpose of the talk?', ['To advertise a university', 'To give advice on choosing a major', 'To explain banking jobs', 'To describe computer games'], 1, 'Ba lời khuyên chọn ngành.'],
            ['What does the speaker say about computer science?', ['It is easy.', 'It involves a lot of maths.', 'It is only for gamers.', 'It pays badly.'], 1, '“which involves a lot of mathematics”.'],
            ['Why does the speaker mention banking?', ['To show trends can change', 'To recommend it', 'To compare salaries in Asia', 'To describe his career'], 0, 'Ngành ngân hàng từng hot, nay bị công nghệ thay thế.'],
            ['When is the school’s career day?', ['Every January', 'Every March', 'Every June', 'Every September'], 1, '“a career day every March”.'],
            ['What does “your first choice is not a life sentence” mean?', ['You can change direction later.', 'You must choose quickly.', 'Your first job lasts forever.', 'Law is a good major.'], 0, 'Lựa chọn đầu không ràng buộc cả đời.']
          ] },
        { title: 'Talk 2 – Volunteering', audio: 'Hello, everyone. Thank you for coming to this information session about our summer volunteer programme. Every year, we send groups of university students to rural schools in the northern mountains for three weeks. Volunteers teach English and basic computer skills to children aged eight to twelve. You don’t need teaching experience, because we provide five days of training before you leave. Accommodation is with local families, which is a great way to learn about the culture, but please be prepared for simple living conditions. For example, hot water may not always be available. The programme fee covers transport, food and insurance, but not personal expenses. In the past, some volunteers worried that three weeks was too short to make a difference. However, our follow-up studies show that children’s confidence in speaking English increases noticeably, and many keep in touch with volunteers online. Applications close on the fifteenth of April, and interviews will take place the following week.',
          qs: [
            ['How long do volunteers stay in the mountains?', ['One week', 'Two weeks', 'Three weeks', 'Five days'], 2, '“for three weeks”.'],
            ['Why don’t volunteers need teaching experience?', ['The lessons are recorded.', 'Training is provided before they go.', 'Local teachers do the teaching.', 'Children are very young.'], 1, '“we provide five days of training”.'],
            ['What does the speaker warn about accommodation?', ['It is expensive.', 'Living conditions are simple.', 'It is far from the school.', 'It is shared with other volunteers.'], 1, '“be prepared for simple living conditions”.'],
            ['What is NOT covered by the programme fee?', ['Transport', 'Food', 'Insurance', 'Personal expenses'], 3, '“but not personal expenses”.'],
            ['According to follow-up studies, what improves in the children?', ['Their maths scores', 'Their confidence in speaking English', 'Their computer ownership', 'Their school attendance'], 1, '“confidence in speaking English increases noticeably”.']
          ] },
        { title: 'Talk 3 – Lifelong learning', audio: 'In this lecture, I want to discuss the idea of lifelong learning. In the past, people generally studied until their early twenties and then used the same knowledge for the rest of their careers. This model no longer works. According to several international reports, a large share of today’s workers will need significant retraining within the next five years, mainly because of automation and artificial intelligence. Lifelong learning does not necessarily mean going back to university. It includes short online courses, workshops, learning from colleagues, and even reading regularly. What matters most is the habit of learning. Interestingly, research suggests that adults learn best when the content is directly related to problems they face at work. This is why many companies now offer micro-courses that last only a few hours. However, there is a challenge: the people who need retraining most, such as workers in routine jobs, are often the least likely to take part, because they lack time, money or confidence. Governments in some countries have responded by giving every adult a personal learning account, which they can spend on approved courses.',
          qs: [
            ['How did the traditional model of education work?', ['People studied throughout life.', 'People studied until their early twenties.', 'People learned only at work.', 'People studied online.'], 1, '“studied until their early twenties”.'],
            ['Why will many workers need retraining?', ['Salaries are falling.', 'Automation and AI', 'Universities are closing.', 'Populations are ageing.'], 1, '“mainly because of automation and artificial intelligence”.'],
            ['According to the speaker, what matters most?', ['Having a degree', 'The habit of learning', 'Studying abroad', 'Expensive courses'], 1, '“What matters most is the habit of learning.”'],
            ['When do adults learn best?', ['When content relates to their work problems', 'When classes are long', 'When they study alone', 'When they are young'], 0, '“directly related to problems they face at work”.'],
            ['What is a “personal learning account”?', ['A bank loan for students', 'Money adults can spend on approved courses', 'A university email', 'A company bonus'], 1, '“which they can spend on approved courses”.']
          ] }
      ]
    },
    R: [
      { title: 'Passage 1 – Part-time jobs for students', text: [
        'In many countries, it is common for university students to work part-time while they study. In Viet Nam, the number of students with part-time jobs has risen steadily, especially in big cities where living costs are high. Popular jobs include working in cafés, tutoring younger students and delivering food.',
        'The most obvious reason students work is money. Many need to pay for rent, transport and meals, and some even help their families. However, money is not the only motivation. Students often say that part-time work helps them gain experience, build confidence and learn how to deal with customers. These skills can make them more attractive to employers after graduation.',
        'On the other hand, working too many hours can affect students’ studies. Some students arrive at class tired or miss lectures because of their work schedules. A survey at one university found that students who worked more than twenty hours a week had lower average grades than those who worked fewer hours or did not work at all.',
        'Experts suggest that the key is balance. Working ten to fifteen hours a week seems to bring benefits without harming academic results. Students are also advised to choose jobs related to their major when possible. For example, an English student who works as a tutor can practise the language while earning money.',
        'Universities can help, too. Some have opened job centres on campus, offering flexible positions in libraries, laboratories and offices. These jobs allow students to work between classes and reduce the time spent travelling.'
      ], qs: [
        ['What is the passage mainly about?', ['How to find a job in a café', 'Students working part-time: reasons, risks and advice', 'Living costs in big cities', 'University grading systems'], 1, 'Lý do, rủi ro và lời khuyên về việc làm thêm.'],
        ['Which job is NOT mentioned as popular?', ['Working in cafés', 'Tutoring', 'Delivering food', 'Working in hotels'], 3, 'Không nhắc khách sạn.'],
        ['According to paragraph 2, what is the main reason students work?', ['To meet friends', 'To earn money', 'To travel', 'To please parents'], 1, '“The most obvious reason students work is money.”'],
        ['The word “motivation” in paragraph 2 is closest in meaning to…', ['reason', 'result', 'problem', 'salary'], 0, 'Motivation = động lực, lý do.'],
        ['What did the university survey find?', ['Working students had higher grades.', 'Students working over 20 hours had lower grades.', 'Most students did not work.', 'Grades were not affected.'], 1, '“more than twenty hours a week had lower average grades”.'],
        ['The word “those” in paragraph 3 refers to…', ['lectures', 'students', 'grades', 'hours'], 1, '“those who worked fewer hours” = students.'],
        ['How many hours a week do experts consider reasonable?', ['5–10', '10–15', '15–20', 'More than 20'], 1, '“Working ten to fifteen hours a week”.'],
        ['Why is tutoring a good job for an English student?', ['It pays the most.', 'They can practise the language.', 'It is near the university.', 'It needs no preparation.'], 1, '“can practise the language while earning money”.'],
        ['What is an advantage of campus jobs?', ['Higher salaries', 'Less travelling time', 'No need to study', 'Free meals'], 1, '“reduce the time spent travelling”.'],
        ['What is the writer’s attitude to part-time work?', ['Completely against it', 'It is fine if balanced', 'Only rich students should work', 'It is always harmful'], 1, '“the key is balance”.']
      ] },
      { title: 'Passage 2 – The return of board games', text: [
        'In an age of smartphones and online games, it might seem surprising that traditional board games are becoming popular again. Yet sales of board games have grown significantly over the past decade, and board game cafés, where customers pay a small fee to play while having a drink, have opened in many cities, including Ha Noi and Ho Chi Minh City.',
        'One explanation for this trend is the desire for face-to-face interaction. Many young people spend hours each day looking at screens and communicating through messages. Board games offer a chance to sit around a table, laugh and talk without technology. For some, this is a welcome break from the pressure of being constantly connected.',
        'Modern board games are also very different from the simple games of the past. Designers now create games with complex strategies, beautiful artwork and themes ranging from space exploration to running a farm. Some games are cooperative, meaning players work together against the game rather than competing with each other. This makes them attractive to families and groups of friends who prefer not to have a single winner.',
        'Teachers have also discovered the educational value of board games. Games that involve trading, planning or word-building can help students develop mathematical, logical and language skills. In one primary school, teachers reported that pupils who played word games weekly improved their spelling faster than those who did not.',
        'Of course, board games will not replace digital entertainment. In fact, many games now come with apps that explain the rules or add music. But the growing popularity of board games suggests that people still value simple, shared experiences in the real world.'
      ], qs: [
        ['What is surprising, according to paragraph 1?', ['Smartphones are popular.', 'Board games are becoming popular again.', 'Cafés are expensive.', 'Online games are declining.'], 1, '“board games are becoming popular again”.'],
        ['What do customers do at board game cafés?', ['Buy games only', 'Pay a fee to play while drinking', 'Learn to design games', 'Watch others play'], 1, '“pay a small fee to play while having a drink”.'],
        ['According to paragraph 2, why do people enjoy board games?', ['They are cheap.', 'They offer face-to-face interaction.', 'They are educational.', 'They are easy to win.'], 1, '“desire for face-to-face interaction”.'],
        ['The word “constantly” in paragraph 2 is closest in meaning to…', ['rarely', 'all the time', 'slowly', 'carefully'], 1, 'Constantly = liên tục.'],
        ['How are modern board games different from old ones?', ['They are shorter.', 'They have complex strategies and themes.', 'They are only for children.', 'They need a computer.'], 1, '“complex strategies, beautiful artwork and themes”.'],
        ['What is a cooperative game?', ['A game for two players only', 'A game where players work together', 'A game sold by a cooperative', 'A game with no rules'], 1, '“players work together against the game”.'],
        ['Why do some families like cooperative games?', ['There is no single winner.', 'They are free.', 'They are quick.', 'They teach maths.'], 0, '“prefer not to have a single winner”.'],
        ['What did the primary school teachers report?', ['Pupils’ spelling improved faster.', 'Pupils lost interest in reading.', 'Maths scores fell.', 'Games caused arguments.'], 0, '“improved their spelling faster”.'],
        ['What does the writer say about digital entertainment?', ['It will disappear.', 'Board games will not replace it.', 'It is harmful.', 'It is more expensive.'], 1, '“board games will not replace digital entertainment”.'],
        ['What is the main conclusion of the passage?', ['People still value shared real-world experiences.', 'Board games are better than apps.', 'Cafés make a lot of money.', 'Schools should ban phones.'], 0, 'Câu cuối đoạn 5.']
      ] },
      { title: 'Passage 3 – Fast fashion', text: [
        'Over the past twenty years, the way people buy clothes has changed dramatically. So-called “fast fashion” brands produce new collections every few weeks, copying styles from fashion shows and selling them at low prices. As a result, the average consumer now buys far more clothing than previous generations, yet keeps each item for a much shorter time.',
        'For shoppers, the benefits are clear. Fast fashion makes stylish clothes affordable to people on modest incomes, and the constant flow of new designs makes shopping exciting. The industry also provides millions of jobs, particularly in developing countries such as Bangladesh and Viet Nam, where garment exports make up a significant part of the economy.',
        'However, the environmental cost is enormous. Producing a single cotton T-shirt can require around two thousand seven hundred litres of water, and the dyeing process often pollutes rivers near factories. Moreover, many cheap garments are made from synthetic materials, which release tiny plastic fibres when washed. Because clothes are thrown away so quickly, huge quantities end up in landfill, where they may take decades to break down.',
        'There are also concerns about working conditions. To keep prices low, some suppliers pay workers very little and require long hours. Although several brands have signed agreements to improve safety and wages, critics argue that progress has been slow and that monitoring is difficult in long and complex supply chains.',
        'In response, a movement towards “slow fashion” has emerged. Its supporters encourage consumers to buy fewer, better-quality items, repair clothes rather than replace them, and shop second-hand. Some brands now offer repair services or take back old clothes for recycling. Whether these efforts can significantly change consumer behaviour, however, remains to be seen, since low prices continue to be a powerful attraction.'
      ], qs: [
        ['What is “fast fashion”?', ['Expensive designer clothing', 'Cheap clothing produced quickly in frequent collections', 'Sportswear', 'Second-hand clothing'], 1, '“produce new collections every few weeks … low prices”.'],
        ['How has consumer behaviour changed?', ['People buy less but keep clothes longer.', 'People buy more but keep clothes for less time.', 'People only buy online.', 'People make their own clothes.'], 1, '“buys far more … keeps each item for a much shorter time”.'],
        ['Which benefit of fast fashion is mentioned in paragraph 2?', ['Better quality', 'Jobs in developing countries', 'Less pollution', 'Longer-lasting clothes'], 1, '“provides millions of jobs”.'],
        ['The word “modest” in paragraph 2 is closest in meaning to…', ['high', 'low', 'stable', 'secret'], 1, 'Modest income = thu nhập khiêm tốn, thấp.'],
        ['What is said about producing a cotton T-shirt?', ['It uses about 2,700 litres of water.', 'It takes 27 days.', 'It is completely clean.', 'It uses no chemicals.'], 0, '“around two thousand seven hundred litres of water”.'],
        ['Why are synthetic materials a problem?', ['They are expensive.', 'They release plastic fibres when washed.', 'They cannot be dyed.', 'They are uncomfortable.'], 1, '“release tiny plastic fibres when washed”.'],
        ['According to paragraph 4, why is progress on working conditions slow?', ['Workers refuse help.', 'Supply chains are long and hard to monitor.', 'Governments ban agreements.', 'Brands have no money.'], 1, '“monitoring is difficult in long and complex supply chains”.'],
        ['Which is NOT a “slow fashion” idea?', ['Buying fewer items', 'Repairing clothes', 'Shopping second-hand', 'Buying new collections monthly'], 3, 'Mua bộ sưu tập mới hàng tháng là fast fashion.'],
        ['The phrase “remains to be seen” in the last paragraph means…', ['is already certain', 'is not yet known', 'is impossible', 'has been proven false'], 1, 'Chưa biết được.'],
        ['What is the writer’s purpose?', ['To advertise a brand', 'To present the benefits and costs of fast fashion', 'To teach sewing', 'To compare prices'], 1, 'Trình bày lợi ích, chi phí và phản ứng.']
      ] },
      { title: 'Passage 4 – Bilingualism and the brain', text: [
        'For much of the twentieth century, many educators believed that raising children with two languages could confuse them and slow their development. Parents who had moved abroad were sometimes advised to speak only the language of their new country at home. Today, however, a substantial body of research has overturned this view, suggesting that bilingualism brings a range of cognitive advantages.',
        'One of the most frequently cited benefits concerns what psychologists call executive function: the set of mental skills that allows us to plan, focus attention and switch between tasks. Because bilingual speakers must constantly select one language while suppressing the other, they appear to exercise these skills more often. In several experiments, bilingual children outperformed monolingual peers on tasks that required them to ignore misleading information.',
        'The advantages may extend into old age. Studies conducted in Canada and India found that bilingual patients with dementia began to show symptoms several years later, on average, than monolingual patients with similar levels of brain damage. Researchers interpret this as evidence of “cognitive reserve”, the idea that an active mental life helps the brain to cope with damage for longer.',
        'Nonetheless, the picture is not entirely straightforward. In recent years, some large-scale studies have failed to replicate the executive function advantage, leading certain scientists to argue that earlier findings were exaggerated or influenced by other factors, such as social and economic background. Bilingual children may also have a slightly smaller vocabulary in each individual language, although their combined vocabulary is usually equal to or greater than that of monolinguals.',
        'What is no longer in dispute is that bilingualism does not harm children’s development. Even sceptical researchers accept that the practical benefits are considerable: access to two cultures, wider career opportunities and the ability to communicate with a larger number of people. Consequently, many experts now encourage families to maintain their home language while children acquire the language of the wider community.'
      ], qs: [
        ['What did many educators believe in the 20th century?', ['Bilingualism was beneficial.', 'Two languages could confuse children.', 'Children should learn three languages.', 'Language had no effect on development.'], 1, '“could confuse them and slow their development”.'],
        ['The word “overturned” in paragraph 1 is closest in meaning to…', ['confirmed', 'reversed', 'ignored', 'repeated'], 1, 'Overturn = lật ngược.'],
        ['What is executive function?', ['The ability to speak fast', 'Mental skills for planning, focusing and switching tasks', 'Memory for vocabulary', 'A type of brain damage'], 1, 'Định nghĩa trong đoạn 2.'],
        ['Why might bilinguals have stronger executive function?', ['They study more.', 'They constantly choose one language and suppress the other.', 'They sleep more.', 'They travel more.'], 1, '“must constantly select one language while suppressing the other”.'],
        ['What did studies in Canada and India find?', ['Bilinguals never get dementia.', 'Bilinguals showed dementia symptoms later.', 'Bilinguals had more brain damage.', 'Monolinguals recovered faster.'], 1, '“began to show symptoms several years later”.'],
        ['“Cognitive reserve” refers to…', ['money saved for healthcare', 'the brain’s ability to cope with damage thanks to an active mental life', 'a type of memory test', 'a second language'], 1, 'Định nghĩa trong đoạn 3.'],
        ['Why do some scientists doubt the executive function advantage?', ['Large studies failed to replicate it.', 'Bilinguals refused to take part.', 'The tests were too easy.', 'It was only studied in Canada.'], 0, '“failed to replicate the executive function advantage”.'],
        ['What is said about bilingual children’s vocabulary?', ['It is much smaller overall.', 'It may be smaller in each language but equal or larger combined.', 'It is always larger in each language.', 'It does not develop.'], 1, 'Đoạn 4, câu cuối.'],
        ['What is “no longer in dispute”?', ['Bilingualism improves IQ.', 'Bilingualism does not harm development.', 'Bilinguals earn more.', 'Executive function is fixed.'], 1, '“bilingualism does not harm children’s development”.'],
        ['What do many experts now recommend?', ['Speaking only the community language', 'Maintaining the home language as well', 'Delaying a second language', 'Avoiding bilingual schools'], 1, '“maintain their home language”.']
      ] }
    ],
    W: [
      { task: 'Task 1', min: 120, mins: 20, prompt: 'You have seen an advertisement for a part-time job as an English tutor at a language centre. Write an email to the manager. In your email, you should: say which job you are interested in; describe your experience and skills; explain when you are available to work. You should write at least 120 words. Do not include your name or address.',
        checks: ['Nêu rõ vị trí ứng tuyển và nơi thấy quảng cáo', 'Kinh nghiệm + kỹ năng có ví dụ cụ thể', 'Thời gian có thể làm việc', 'Giọng văn trang trọng, kết thư phù hợp', 'Đủ 120 từ, ít lỗi'],
        sample: 'Dear Sir or Madam,\n\nI am writing to apply for the part-time English tutor position advertised on your website.\n\nI am a third-year student of English at Ha Noi University, and I achieved a VSTEP B2 certificate last year. For the past two years, I have tutored three secondary school students, helping them improve their grammar and speaking. Two of them passed their entrance exams with high scores. I am patient, well organised and good at making lessons fun.\n\nRegarding my availability, I can work on Monday, Wednesday and Friday evenings after 6 p.m., and all day on Saturdays. I am also free during the summer holiday.\n\nI have attached my CV and would be happy to attend an interview at your convenience.\n\nYours faithfully' },
      { task: 'Task 2', min: 250, mins: 40, prompt: 'Nowadays, many students choose to study abroad instead of studying in their home country. What are the advantages and disadvantages of studying abroad? Write an essay of at least 250 words, using reasons and relevant examples.',
        checks: ['Mở bài giới thiệu xu hướng + nêu hướng bài', '2–3 lợi ích có ví dụ', '2–3 bất lợi có ví dụ', 'Kết bài cân nhắc, có thể nêu quan điểm', 'Từ vựng: broaden horizons, independence, homesickness, tuition fees', 'Đủ 250 từ, mạch lạc'],
        sample: 'Dàn ý gợi ý\nMở bài: Ngày càng nhiều sinh viên Việt Nam du học. Bài viết xem xét lợi ích và bất lợi.\nLợi ích: (1) chất lượng giáo dục, cơ sở vật chất; (2) giỏi ngoại ngữ nhờ môi trường; (3) độc lập, mở rộng tầm nhìn, mạng lưới quốc tế.\nBất lợi: (1) chi phí cao (học phí, sinh hoạt); (2) sốc văn hóa, nhớ nhà, cô đơn; (3) bằng cấp đôi khi khó công nhận, khó quay về thích nghi.\nKết bài: Du học có giá trị lớn nếu chuẩn bị kỹ về tài chính và tâm lý; mỗi người nên cân nhắc mục tiêu riêng.' }
    ],
    S: [
      { part: 'Part 1 – Social interaction (3 phút)', q: 'Let’s talk about your studies or work. What do you study or do?', prep: 0, lim: 45 },
      { part: 'Part 1 – Social interaction', q: 'What do you like most about it?', prep: 0, lim: 45 },
      { part: 'Part 1 – Social interaction', q: 'Let’s talk about reading. How often do you read books? What kind of books do you like?', prep: 0, lim: 45 },
      { part: 'Part 2 – Solution discussion (4 phút)', q: 'A group of students want to improve their English speaking skills before an exam. Three options are suggested: joining an English club, hiring a private tutor, or practising with an AI app. Which option is the best?', options: ['Joining an English club', 'Hiring a private tutor', 'Practising with an AI app'], prep: 60, lim: 120 },
      { part: 'Part 3 – Topic development (5 phút)', q: 'Students should learn practical skills at school, not only academic subjects.', mind: ['Cooking and managing money', 'Communication skills', 'Preparing for jobs', 'Your own idea'], follow: ['Which practical skill do you think is the most important? Why?', 'Who should teach these skills: schools or parents?'], prep: 60, lim: 180 }
    ]
  });
})(window.App);

;/* src/js/data/mock3.js */
/* Đề thi thử VSTEP bậc 3-5 số 3. The Tutors tự soạn theo định dạng đề (QĐ 729/QĐ-BGDĐT), không phải đề thi chính thức. */
(function (A) {
  A.MOCKS = A.MOCKS || [];
  A.MOCKS.push({
    id: 'mock-3', no: 3, title: 'Đề thi thử số 3', theme: 'Sức khỏe và môi trường',
    L: {
      p1: [
        ['Good morning, shoppers. Today only, all fruit and vegetables are fifteen percent cheaper if you pay with our store card. The offer does not include imported apples.', 'Which item is NOT included in the offer?', ['Local vegetables', 'Imported apples', 'Bananas', 'All fruit'], 1, '“does not include imported apples”.'],
        ['Hi Nam, it’s Phuong. I left my umbrella in your car yesterday. It’s the blue one. Could you bring it to the office tomorrow? Thanks.', 'What does Phuong want Nam to do?', ['Lend her a car', 'Buy her an umbrella', 'Bring her umbrella to the office', 'Pick her up tomorrow'], 2, '“Could you bring it to the office tomorrow?”'],
        ['The swimming pool will be closed for cleaning from Monday to Wednesday next week. Members can use the pool at our Tay Ho branch free of charge during this time.', 'What can members do while the pool is closed?', ['Get a refund', 'Swim at another branch for free', 'Use the gym instead', 'Extend their membership'], 1, '“use the pool at our Tay Ho branch free of charge”.'],
        ['Thank you for calling Sunrise Hospital. If you have a medical emergency, please hang up and dial one-one-five. For appointments, press one. For test results, press two.', 'What should a caller do in an emergency?', ['Press one', 'Press two', 'Dial 115', 'Wait for an operator'], 2, '“hang up and dial one-one-five”.'],
        ['Ladies and gentlemen, the bus will stop here for twenty minutes. Toilets are on the left, and there is a small café inside. Please be back on the bus by two fifty.', 'How long will the bus stop?', ['10 minutes', '20 minutes', '25 minutes', '50 minutes'], 1, '“stop here for twenty minutes”.'],
        ['Hello, I’m calling about the flat for rent on Le Loi Street. I’d like to know if pets are allowed, because I have a small cat. Please call me back on oh nine eight, three two one, four five six seven.', 'Why is the caller phoning?', ['To ask about parking', 'To ask whether pets are allowed', 'To complain about noise', 'To pay the rent'], 1, '“I’d like to know if pets are allowed”.'],
        ['This week’s cooking class will teach you how to make spring rolls. All ingredients are provided, but please bring your own apron and a container to take food home.', 'What must students bring?', ['Ingredients', 'Knives', 'An apron and a container', 'A recipe book'], 2, '“bring your own apron and a container”.'],
        ['Due to road works on Tran Phu Street, bus number thirty-two will not stop at the post office this week. The nearest stop is outside the cinema, two hundred metres away.', 'Where is the nearest stop this week?', ['At the post office', 'Outside the cinema', 'On Tran Phu Street', 'At the bus station'], 1, '“The nearest stop is outside the cinema”.']
      ],
      p2: [
        { title: 'Conversation 1', audio: 'Woman: Doctor, I’ve had a headache almost every afternoon for two weeks. Man: I see. How many hours do you spend at a computer each day? Woman: About nine, sometimes more. Man: And how much water do you drink? Woman: Not much, maybe two glasses. I usually drink coffee. Man: That could be part of the problem. Try to drink at least six glasses of water a day and cut down to one cup of coffee. Also, take a short break every hour and look away from the screen. Woman: Should I take any medicine? Man: Not yet. Let’s see if these changes help first. If the headaches continue for another week, come back and we’ll do an eye test.',
          qs: [
            ['How long has the woman had headaches?', ['Two days', 'One week', 'Two weeks', 'One month'], 2, '“for two weeks”.'],
            ['What does the woman usually drink?', ['Water', 'Tea', 'Coffee', 'Juice'], 2, '“I usually drink coffee.”'],
            ['What does the doctor recommend?', ['Taking medicine', 'Drinking more water and taking breaks', 'Working longer hours', 'Buying new glasses'], 1, 'Uống 6 ly nước, nghỉ mỗi giờ.'],
            ['What will happen if the headaches continue?', ['She will go to hospital.', 'She will have an eye test.', 'She will change jobs.', 'She will get medicine by post.'], 1, '“we’ll do an eye test”.']
          ] },
        { title: 'Conversation 2', audio: 'Man: Have you heard about the clean-up day at West Lake this Sunday? Woman: No, what is it? Man: Volunteers collect rubbish around the lake from seven to ten in the morning. Last year, they collected over two tonnes. Woman: Wow. Do I need to register? Man: Yes, online. They give you gloves, bags and a free T-shirt. Woman: Sounds fun, but I usually go jogging on Sunday mornings. Man: You can jog there! Seriously, it’s a nice way to meet people. My sister met her best friend there. Woman: OK, I’ll come. Should I bring anything? Man: Just water and a hat. It’ll be sunny. And maybe sunscreen.',
          qs: [
            ['What time does the clean-up start?', ['6 a.m.', '7 a.m.', '9 a.m.', '10 a.m.'], 1, '“from seven to ten”.'],
            ['What do volunteers receive?', ['Money', 'Gloves, bags and a T-shirt', 'Breakfast', 'A certificate'], 1, '“gloves, bags and a free T-shirt”.'],
            ['Why does the woman hesitate at first?', ['She is busy working.', 'She usually goes jogging then.', 'She does not like the lake.', 'She has no transport.'], 1, '“I usually go jogging on Sunday mornings”.'],
            ['What does the man advise her to bring?', ['Gloves and bags', 'Water and a hat', 'A raincoat', 'Lunch'], 1, '“Just water and a hat.”']
          ] },
        { title: 'Conversation 3', audio: 'Woman: So, which phone plan are you going to choose? Man: I can’t decide. The cheaper one is ninety thousand a month with five gigabytes of data. The other is one hundred and fifty thousand with unlimited data. Woman: How much data do you usually use? Man: About eight gigabytes, because I watch videos on the bus. Woman: Then the cheap plan isn’t enough. You’d have to buy extra data, and that’s expensive. Man: True. But the unlimited plan needs a one-year contract. Woman: Is that a problem? Man: I might move to Da Nang next year for work. Woman: You can keep the same network there. It works across the whole country. Man: Good point. I’ll go for unlimited then.',
          qs: [
            ['How much is the cheaper plan?', ['90,000 a month', '150,000 a month', '50,000 a month', '80,000 a month'], 0, '“ninety thousand a month”.'],
            ['Why does the man use a lot of data?', ['He plays online games.', 'He watches videos on the bus.', 'He works from home.', 'He makes video calls.'], 1, '“I watch videos on the bus”.'],
            ['What worries the man about the unlimited plan?', ['The speed', 'The one-year contract', 'The price of the phone', 'The coverage abroad'], 1, '“needs a one-year contract”.'],
            ['What does the man finally decide?', ['To keep his old plan', 'To choose the cheap plan', 'To choose the unlimited plan', 'To change network'], 2, '“I’ll go for unlimited then.”']
          ] }
      ],
      p3: [
        { title: 'Talk 1 – Healthy eating on a budget', audio: 'Hi everyone, and welcome to today’s workshop on healthy eating for students. Many of you told us that eating well is too expensive, so I’d like to share some practical tips. First, plan your meals for the week and make a shopping list. People who shop without a list spend, on average, around twenty percent more, often on snacks they don’t need. Second, buy seasonal vegetables from local markets. They are usually cheaper and fresher than imported ones. Third, cook in large amounts. Making a big pot of soup or curry on Sunday can give you lunches for three or four days. Fourth, don’t forget cheap sources of protein like eggs, tofu and beans; you don’t need to eat meat every day. Finally, be careful with drinks. A bubble tea every afternoon may not seem like much, but over a month it can cost as much as a week of groceries, and it contains a lot of sugar. At the end of today’s session, we’ll give each of you a free recipe book with twenty meals that cost less than thirty thousand dong.',
          qs: [
            ['Who is the workshop for?', ['Parents', 'Students', 'Chefs', 'Doctors'], 1, '“healthy eating for students”.'],
            ['What happens when people shop without a list?', ['They spend about 20% more.', 'They buy healthier food.', 'They save time.', 'They forget vegetables.'], 0, '“spend, on average, around twenty percent more”.'],
            ['Why does the speaker recommend seasonal vegetables?', ['They are organic.', 'They are cheaper and fresher.', 'They last longer.', 'They are imported.'], 1, '“cheaper and fresher than imported ones”.'],
            ['Which cheap protein source is NOT mentioned?', ['Eggs', 'Tofu', 'Beans', 'Fish'], 3, 'Không nhắc cá.'],
            ['What will participants receive?', ['A free meal', 'A free recipe book', 'A shopping voucher', 'A bubble tea'], 1, '“a free recipe book with twenty meals”.']
          ] },
        { title: 'Talk 2 – Air pollution', audio: 'Today I’d like to talk about air pollution in large Asian cities. On some winter days, the level of fine dust, known as PM two point five, in Ha Noi is several times higher than the safe limit set by the World Health Organization. These particles are so small that they can enter the lungs and even the bloodstream. The main sources are traffic, construction, industry and the burning of rubbish and crop waste. Weather also plays a role. In winter, cold air near the ground traps pollution, which is why the air is usually worse in the colder months. So what can individuals do? First, check the air quality index on your phone before going out, and avoid exercising outdoors on bad days. Second, if you must go out, wear a proper mask. Simple cloth masks offer very little protection against fine dust. Third, reduce your own contribution by using public transport or cycling when possible. At the city level, experts recommend moving to electric buses, controlling dust at building sites and banning the burning of waste.',
          qs: [
            ['What is PM 2.5?', ['A type of gas', 'Fine dust particles', 'A weather pattern', 'A health app'], 1, '“fine dust, known as PM two point five”.'],
            ['Why is PM 2.5 dangerous?', ['It smells bad.', 'It can enter the lungs and bloodstream.', 'It causes rain.', 'It damages buildings.'], 1, '“can enter the lungs and even the bloodstream”.'],
            ['Why is the air usually worse in winter?', ['More people drive.', 'Cold air traps pollution near the ground.', 'Factories work longer.', 'There is more wind.'], 1, '“cold air near the ground traps pollution”.'],
            ['What does the speaker say about cloth masks?', ['They are the best choice.', 'They give little protection against fine dust.', 'They should be washed daily.', 'They are too expensive.'], 1, '“offer very little protection against fine dust”.'],
            ['Which city-level action is recommended?', ['Building more roads', 'Moving to electric buses', 'Closing schools', 'Planting crops'], 1, '“moving to electric buses”.']
          ] },
        { title: 'Talk 3 – Plastic and the ocean', audio: 'In this lecture, we will examine the problem of plastic in the oceans. Scientists estimate that several million tonnes of plastic enter the sea every year, much of it carried by rivers from cities. Once in the water, larger items such as bottles and bags gradually break into smaller pieces called microplastics. These are less than five millimetres long and are now found almost everywhere, from Arctic ice to the stomachs of fish we eat. The effects on marine animals are well documented. Turtles mistake plastic bags for jellyfish, and seabirds feed plastic pieces to their young. The effects on human health are less clear, and research is still ongoing. Many countries have introduced bans on single-use plastic bags, and the results are encouraging. In some places, the number of bags found on beaches fell by more than half within a few years. However, experts warn that bans alone are not enough. Better waste collection, especially in fast-growing coastal cities, is essential, as is designing products that are easier to recycle. Next week, we will look at a case study from a fishing village in central Viet Nam.',
          qs: [
            ['How does much of the plastic reach the sea?', ['From ships', 'Carried by rivers from cities', 'From beaches only', 'Through the air'], 1, '“carried by rivers from cities”.'],
            ['What are microplastics?', ['Plastic pieces smaller than 5 mm', 'Plastic bags', 'Plastic made from plants', 'Recycled bottles'], 0, '“less than five millimetres long”.'],
            ['Why do turtles eat plastic bags?', ['They are hungry.', 'They mistake them for jellyfish.', 'Bags smell like fish.', 'They are attracted by colours.'], 1, '“mistake plastic bags for jellyfish”.'],
            ['What does the speaker say about effects on human health?', ['They are well proven.', 'They are still being researched.', 'There are none.', 'They are very serious.'], 1, '“less clear, and research is still ongoing”.'],
            ['What do experts say about plastic bag bans?', ['They do not work at all.', 'They work but are not enough alone.', 'They should be cancelled.', 'They are too expensive.'], 1, '“bans alone are not enough”.']
          ] }
      ]
    },
    R: [
      { title: 'Passage 1 – The benefits of walking', text: [
        'Walking is one of the simplest forms of exercise, yet many people underestimate its value. It requires no special equipment, costs nothing and can be done almost anywhere. Doctors increasingly recommend walking as a way to improve both physical and mental health.',
        'Research shows that walking for just thirty minutes a day can reduce the risk of heart disease, high blood pressure and diabetes. It also helps people control their weight and strengthens bones, which is particularly important as we get older. Unlike running, walking puts little pressure on the knees, so it is suitable for people of all ages.',
        'The mental benefits are equally impressive. A walk in a park or along a river can reduce stress and improve mood. Some studies have found that people who walk regularly sleep better and feel more creative. In fact, several well-known writers and scientists in history were famous for taking long daily walks to help them think.',
        'Despite these benefits, many city residents walk very little. Busy roads, broken pavements and hot weather make walking unpleasant, and motorbikes are often more convenient. In some Vietnamese cities, pavements are used for parking or selling goods, which forces pedestrians to walk on the road.',
        'Some cities are trying to change this. Walking streets, which are closed to traffic at weekends, have become popular in Ha Noi and Ho Chi Minh City. Planners hope that, by creating safer and more pleasant spaces, they can encourage people to walk not only for fun but also for short daily journeys.'
      ], qs: [
        ['What is the main idea of paragraph 1?', ['Walking is expensive.', 'Walking is simple but valuable.', 'Doctors dislike walking.', 'Walking needs special shoes.'], 1, '“simplest forms of exercise … underestimate its value”.'],
        ['How long should people walk daily to reduce health risks?', ['10 minutes', '20 minutes', '30 minutes', '60 minutes'], 2, '“thirty minutes a day”.'],
        ['Why is walking suitable for people of all ages?', ['It is fast.', 'It puts little pressure on the knees.', 'It is fun.', 'It is done indoors.'], 1, '“puts little pressure on the knees”.'],
        ['The word “impressive” in paragraph 3 is closest in meaning to…', ['remarkable', 'doubtful', 'small', 'surprising'], 0, 'Impressive = ấn tượng ≈ remarkable.'],
        ['Which mental benefit is NOT mentioned?', ['Less stress', 'Better sleep', 'More creativity', 'Better memory for numbers'], 3, 'Không nhắc trí nhớ con số.'],
        ['Why does the writer mention writers and scientists?', ['To show walking helps thinking', 'To criticise them', 'To compare their incomes', 'To recommend their books'], 0, '“taking long daily walks to help them think”.'],
        ['According to paragraph 4, why do many city residents walk little?', ['They are lazy.', 'Conditions for walking are poor.', 'Walking is banned.', 'They prefer running.'], 1, 'Đường đông, vỉa hè hỏng, nóng.'],
        ['The word “pedestrians” in paragraph 4 means…', ['drivers', 'people walking', 'sellers', 'police'], 1, 'Pedestrian = người đi bộ.'],
        ['What are walking streets?', ['Streets with no shops', 'Streets closed to traffic at weekends', 'Streets for bicycles only', 'New pavements'], 1, '“closed to traffic at weekends”.'],
        ['What do planners hope?', ['People will walk for daily journeys too.', 'People will buy more motorbikes.', 'Tourists will leave.', 'Pavements will be used for parking.'], 0, '“not only for fun but also for short daily journeys”.']
      ] },
      { title: 'Passage 2 – Community fridges', text: [
        'Every year, a large proportion of the food produced in the world is wasted, while many people still go hungry. To help solve both problems at once, some communities have set up “community fridges”: public refrigerators where anyone can leave food they do not need and anyone can take food for free.',
        'The idea started in Europe and has since spread to many countries, including Viet Nam, where similar projects known as “zero-dong shops” or free rice stations appeared during the pandemic. Community fridges are usually placed outside cafés, temples or community centres, and they are managed by volunteers who clean them and check that the food is safe.',
        'Supporters say the fridges are simple and effective. Restaurants and supermarkets can donate food that is still good but cannot be sold, such as bread from the previous day or fruit with small marks. Families can share leftover ingredients before going on holiday. Most importantly, people who need help can take food without having to explain their situation, which protects their dignity.',
        'There are, however, some challenges. Food safety is the biggest concern, so most fridges have rules: no raw meat, no homemade dishes without a date label and no alcohol. Running costs, such as electricity, also have to be covered, often by local businesses. In addition, a few fridges have been closed because neighbours complained about people gathering late at night.',
        'Despite these difficulties, the number of community fridges continues to grow. Organisers believe they do more than reduce waste; they also build a sense of trust and kindness within neighbourhoods.'
      ], qs: [
        ['What two problems do community fridges aim to solve?', ['Pollution and traffic', 'Food waste and hunger', 'Noise and crime', 'High prices and unemployment'], 1, '“food … wasted, while many people still go hungry”.'],
        ['Where did the idea of community fridges start?', ['Viet Nam', 'Europe', 'America', 'Japan'], 1, '“The idea started in Europe”.'],
        ['Who manages the fridges?', ['The government', 'Supermarkets', 'Volunteers', 'Police'], 2, '“managed by volunteers”.'],
        ['What kind of food might restaurants donate?', ['Food that is spoiled', 'Good food that cannot be sold', 'Expensive dishes', 'Raw meat'], 1, '“still good but cannot be sold”.'],
        ['The word “dignity” in paragraph 3 is closest in meaning to…', ['self-respect', 'health', 'money', 'time'], 0, 'Dignity = phẩm giá.'],
        ['Which item is NOT allowed in most fridges?', ['Bread', 'Fruit', 'Raw meat', 'Vegetables'], 2, '“no raw meat”.'],
        ['Who often pays for electricity?', ['Users', 'Local businesses', 'The city', 'Volunteers'], 1, '“often by local businesses”.'],
        ['Why were some fridges closed?', ['They were broken.', 'Neighbours complained about late-night gatherings.', 'Food was stolen.', 'There was no electricity.'], 1, '“neighbours complained about people gathering late at night”.'],
        ['The word “they” in the last paragraph refers to…', ['organisers', 'community fridges', 'neighbourhoods', 'difficulties'], 1, '“they do more than reduce waste” = community fridges.'],
        ['What is the writer’s attitude towards community fridges?', ['Negative', 'Generally positive', 'Uninterested', 'Angry'], 1, 'Nêu lợi ích và thách thức nhưng kết luận tích cực.']
      ] },
      { title: 'Passage 3 – Rewilding', text: [
        'For centuries, humans have shaped the natural world to meet their needs, clearing forests for farmland, draining wetlands and hunting large animals to extinction in many regions. In recent decades, however, a conservation approach known as “rewilding” has gained attention. Rather than carefully managing every aspect of a landscape, rewilding aims to restore natural processes and then step back, allowing nature to take care of itself.',
        'One of the most famous examples comes from Yellowstone National Park in the United States. Wolves had disappeared from the park by the 1920s, and without them, the number of deer grew rapidly. The deer ate young trees along the rivers, which caused riverbanks to erode. When wolves were reintroduced in 1995, the deer population fell and the animals avoided certain areas. Trees began to grow again, birds and beavers returned, and the rivers became more stable. Scientists describe this chain of events as a “trophic cascade”.',
        'Rewilding projects need not involve large predators. In parts of Europe, abandoned farmland has been allowed to return to forest, and wild horses and cattle have been introduced to graze, creating a mix of grassland and woodland that supports a wide range of species. In Asia, efforts to restore mangrove forests along coastlines have helped to protect villages from storms while providing habitats for fish and birds.',
        'Critics, though, raise important concerns. Farmers fear that predators such as wolves will attack their livestock, and compensation schemes are not always adequate. Others argue that the Yellowstone story has been oversimplified, since changes in climate and human activity also affected the park. There is also a philosophical question: in a world so heavily altered by humans, what exactly is the “natural” state that rewilding should aim to restore?',
        'Despite these debates, rewilding is increasingly seen as a valuable tool in the fight against biodiversity loss and climate change. Healthy forests, wetlands and grasslands store large amounts of carbon, and they are often cheaper to maintain than human-made alternatives. The challenge for the future will be to balance the needs of wildlife with those of the people who share the land.'
      ], qs: [
        ['What is the main aim of rewilding?', ['To manage every detail of nature', 'To restore natural processes and let nature manage itself', 'To create new farmland', 'To build national parks'], 1, '“restore natural processes and then step back”.'],
        ['What happened in Yellowstone after wolves disappeared?', ['Deer numbers fell.', 'Deer numbers grew rapidly.', 'Trees grew faster.', 'Rivers became stable.'], 1, '“the number of deer grew rapidly”.'],
        ['Why did riverbanks erode?', ['Too much rain', 'Deer ate young trees along the rivers', 'Beavers built dams', 'Tourists walked there'], 1, '“deer ate young trees … caused riverbanks to erode”.'],
        ['A “trophic cascade” is…', ['a waterfall', 'a chain of ecological effects', 'a type of wolf', 'a farming method'], 1, '“this chain of events”.'],
        ['According to paragraph 3, rewilding…', ['always needs predators', 'can work without large predators', 'is only done in America', 'harms coastlines'], 1, '“need not involve large predators”.'],
        ['How have mangrove forests helped in Asia?', ['They protect villages from storms.', 'They provide farmland.', 'They attract tourists.', 'They produce wood.'], 0, '“protect villages from storms”.'],
        ['The word “livestock” in paragraph 4 means…', ['wild animals', 'farm animals', 'crops', 'pets'], 1, 'Livestock = gia súc.'],
        ['Why do some argue the Yellowstone story is oversimplified?', ['Wolves never returned.', 'Climate and human activity also played a role.', 'The deer moved away.', 'Scientists made it up.'], 1, '“changes in climate and human activity also affected the park”.'],
        ['What philosophical question is raised?', ['Whether wolves are dangerous', 'What “natural” state should be restored', 'Who owns the land', 'How much rewilding costs'], 1, '“what exactly is the “natural” state”.'],
        ['What advantage of rewilding is mentioned in the last paragraph?', ['It creates jobs in cities.', 'Healthy ecosystems store carbon and are cheaper to maintain.', 'It increases tourism.', 'It ends all conflicts with farmers.'], 1, '“store large amounts of carbon … cheaper to maintain”.']
      ] },
      { title: 'Passage 4 – The placebo effect', text: [
        'In medical research, few phenomena are as intriguing as the placebo effect. When patients receive a treatment with no active ingredient, such as a sugar pill or a salt-water injection, a significant number nonetheless report that their symptoms improve. For decades, this effect was regarded mainly as a nuisance, something to be controlled for in clinical trials so that the true benefits of new drugs could be measured. More recently, however, scientists have begun to study the placebo effect in its own right.',
        'Research indicates that the effect is not simply imaginary. Brain imaging studies have shown that when patients expect pain relief, their brains release natural painkilling chemicals called endorphins. In conditions such as chronic pain, depression and irritable bowel syndrome, placebo responses can be remarkably strong. By contrast, placebos have little or no effect on conditions such as broken bones or infections, where the body’s own processes cannot be altered by expectation alone.',
        'Intriguingly, the context in which a treatment is given appears to matter a great deal. Studies have found that larger pills tend to produce stronger effects than smaller ones, that injections are often more effective than tablets, and that expensive placebos outperform cheap ones. The behaviour of the doctor is also important: patients who are treated with warmth and attention generally report better outcomes than those who experience a brief, impersonal consultation.',
        'Perhaps most surprising are studies of so-called “open-label” placebos. In these experiments, patients are told honestly that they are receiving a pill with no active ingredient, yet many still experience an improvement. Researchers suggest that the ritual of taking medicine, combined with a belief that the body can heal itself, may be enough to trigger a response.',
        'These findings raise difficult ethical questions. Deliberately deceiving patients is generally considered unacceptable, yet open-label placebos may offer a way to harness the effect honestly. At the very least, the research highlights that the relationship between doctor and patient is not a minor detail but an active part of treatment.'
      ], qs: [
        ['What is a placebo?', ['A strong painkiller', 'A treatment with no active ingredient', 'A type of injection only', 'A new drug'], 1, '“a treatment with no active ingredient”.'],
        ['How was the placebo effect viewed for decades?', ['As a cure', 'Mainly as a nuisance in trials', 'As dangerous', 'As a myth'], 1, '“regarded mainly as a nuisance”.'],
        ['What do brain imaging studies show?', ['The effect is imaginary.', 'The brain releases natural painkillers when relief is expected.', 'Placebos damage the brain.', 'Endorphins cause pain.'], 1, '“release natural painkilling chemicals called endorphins”.'],
        ['For which condition do placebos have little effect?', ['Chronic pain', 'Depression', 'Broken bones', 'Irritable bowel syndrome'], 2, '“little or no effect on … broken bones or infections”.'],
        ['According to paragraph 3, which tends to produce a stronger effect?', ['Smaller pills', 'Cheap placebos', 'Larger pills', 'Short consultations'], 2, '“larger pills tend to produce stronger effects”.'],
        ['The word “impersonal” in paragraph 3 is closest in meaning to…', ['friendly', 'cold and formal', 'long', 'expensive'], 1, 'Impersonal = thiếu tình cảm, máy móc.'],
        ['What is an “open-label” placebo?', ['A placebo given secretly', 'A placebo patients know has no active ingredient', 'A drug with a label', 'An expensive pill'], 1, '“told honestly that they are receiving a pill with no active ingredient”.'],
        ['How do researchers explain open-label results?', ['Patients lied.', 'The ritual of taking medicine and belief in self-healing', 'The pills contained drugs.', 'Doctors gave other treatments.'], 1, '“the ritual of taking medicine, combined with a belief …”.'],
        ['The word “harness” in the last paragraph is closest in meaning to…', ['avoid', 'make use of', 'measure', 'hide'], 1, 'Harness = khai thác, tận dụng.'],
        ['What is the writer’s main conclusion?', ['Placebos should replace drugs.', 'The doctor–patient relationship is an active part of treatment.', 'Placebo research is unethical.', 'Expensive drugs are always better.'], 1, 'Câu cuối bài.']
      ] }
    ],
    W: [
      { task: 'Task 1', min: 120, mins: 20, prompt: 'Your friend, Hoa, wrote to you: “I want to start doing more exercise, but I’m always busy and I don’t know where to begin. What exercise do you do? Do you have any advice for me?” Write an email to Hoa. You should write at least 120 words. Do not include your name or address.',
        checks: ['Trả lời đủ: bạn tập gì + lời khuyên', 'Giọng thân mật (Hi Hoa, Best wishes)', 'Lời khuyên cụ thể, khả thi', 'Có từ nối, câu đa dạng', 'Đủ 120 từ, ít lỗi'],
        sample: 'Hi Hoa,\n\nIt’s great to hear that you want to be more active!\n\nAs for me, I go jogging around the lake near my house three mornings a week, and I do yoga on YouTube for twenty minutes before bed. It doesn’t take much time, but I feel much more energetic.\n\nSince you’re busy, my advice is to start small. Try walking for fifteen minutes after lunch or taking the stairs instead of the lift. You could also download a fitness app that sends reminders. Another idea is to find an exercise partner, because it’s harder to give up when someone is waiting for you. Why don’t we go jogging together on Sunday?\n\nLet me know how it goes.\n\nBest wishes' },
      { task: 'Task 2', min: 250, mins: 40, prompt: 'Environmental problems are too big for individuals to solve; only governments and large companies can make a real difference. To what extent do you agree or disagree? Write an essay of at least 250 words, using reasons and relevant examples.',
        checks: ['Mở bài nêu rõ mức độ đồng ý', 'Thân bài: vai trò chính phủ/doanh nghiệp + ví dụ', 'Thân bài: vai trò cá nhân + ví dụ', 'Kết bài nhắc lại quan điểm', 'Từ vựng: regulations, emissions, consumer choices, collective action', 'Đủ 250 từ, lập luận chặt'],
        sample: 'Dàn ý gợi ý (đồng ý một phần)\nMở bài: Chính phủ và doanh nghiệp có vai trò quyết định, nhưng cá nhân vẫn quan trọng.\nThân bài 1: Chính phủ có luật, thuế carbon, đầu tư năng lượng tái tạo; doanh nghiệp quyết định quy trình sản xuất. Ví dụ: lệnh cấm túi nilon dùng một lần.\nThân bài 2: Cá nhân tạo nhu cầu thị trường (mua sản phẩm xanh), bỏ phiếu, lan tỏa thói quen; hành động tập thể từ hàng triệu người. Ví dụ: phong trào mang bình nước riêng.\nKết bài: Cần cả hai; cá nhân không thay thế được chính sách nhưng thúc đẩy chính sách.' }
    ],
    S: [
      { part: 'Part 1 – Social interaction (3 phút)', q: 'Let’s talk about health. What do you do to stay healthy?', prep: 0, lim: 45 },
      { part: 'Part 1 – Social interaction', q: 'Do you think people today eat more healthily than in the past? Why?', prep: 0, lim: 45 },
      { part: 'Part 1 – Social interaction', q: 'Let’s talk about the weather. What kind of weather do you like most? Why?', prep: 0, lim: 45 },
      { part: 'Part 2 – Solution discussion (4 phút)', q: 'Your school wants to reduce plastic waste. Three ideas are suggested: banning plastic bottles on campus, installing free water stations, or running a recycling competition between classes. Which idea is the best?', options: ['Banning plastic bottles on campus', 'Installing free water stations', 'Running a recycling competition'], prep: 60, lim: 120 },
      { part: 'Part 3 – Topic development (5 phút)', q: 'Young people should spend more time outdoors.', mind: ['Physical health', 'Mental health', 'Connecting with nature and friends', 'Your own idea'], follow: ['Why do many young people prefer staying indoors?', 'What can cities do to encourage outdoor activities?'], prep: 60, lim: 180 }
    ]
  });
})(window.App);

;/* src/js/data/mock4.js */
/* Đề thi thử VSTEP bậc 3-5 số 4. The Tutors tự soạn theo định dạng đề (QĐ 729/QĐ-BGDĐT), không phải đề thi chính thức. */
(function (A) {
  A.MOCKS = A.MOCKS || [];
  A.MOCKS.push({
    id: 'mock-4', no: 4, title: 'Đề thi thử số 4', theme: 'Công nghệ và du lịch',
    L: {
      p1: [
        ['Welcome to Hoi An Ancient Town. Please note that from seven p.m., motorbikes are not allowed in the old streets. You can park at the car park next to the market.', 'What is not allowed after 7 p.m.?', ['Walking in the old streets', 'Riding motorbikes in the old streets', 'Parking near the market', 'Visiting shops'], 1, '“motorbikes are not allowed in the old streets”.'],
        ['Hi Quang, it’s Thu. The meeting with the clients has been moved from Thursday to Wednesday afternoon. Please bring the printed reports, not just the slides.', 'What should Quang bring?', ['Slides only', 'Printed reports', 'A laptop', 'The clients'], 1, '“bring the printed reports, not just the slides”.'],
        ['Before you install the app, make sure your phone has at least two gigabytes of free space and is connected to Wi-Fi. The download may take up to ten minutes.', 'What does the phone need before installing?', ['A new SIM card', 'At least 2 GB of free space', 'A full battery', 'An email account'], 1, '“at least two gigabytes of free space”.'],
        ['Thank you for shopping with us. Online orders over five hundred thousand dong receive free delivery. Orders are usually delivered within two working days.', 'When is delivery free?', ['Always', 'For orders over 500,000', 'On weekends only', 'For members only'], 1, '“Online orders over five hundred thousand dong receive free delivery.”'],
        ['Attention, passengers. Due to strong winds, all boats to Cat Ba Island this afternoon have been cancelled. Morning tickets can be used tomorrow or refunded at the ticket office.', 'Why have the boats been cancelled?', ['Engine problems', 'Strong winds', 'Too few passengers', 'A holiday'], 1, '“Due to strong winds”.'],
        ['Hello, this is the IT department. Tonight from eleven p.m. to one a.m., the company email system will be unavailable because of an update. Please save your work before then.', 'How long will the email system be unavailable?', ['One hour', 'Two hours', 'Eleven hours', 'All night'], 1, 'Từ 11 giờ đêm đến 1 giờ sáng = 2 tiếng.'],
        ['Visitors to the national park must stay on marked paths. Feeding the monkeys is strictly forbidden, as it makes them aggressive towards people.', 'Why is feeding the monkeys forbidden?', ['It is expensive.', 'It makes them aggressive.', 'They are endangered.', 'It is bad for the paths.'], 1, '“it makes them aggressive towards people”.'],
        ['Good morning, class. For homework, read chapter five and answer questions one to six. We will discuss your answers on Monday, so don’t forget your textbooks.', 'Which questions are for homework?', ['Questions 1–5', 'Questions 1–6', 'Questions 5–6', 'All questions in chapter 6'], 1, '“answer questions one to six”.']
      ],
      p2: [
        { title: 'Conversation 1', audio: 'Man: Hi, I booked a double room for three nights under the name Pham. Woman: Let me check. Yes, Mr Pham, a double room with a city view. Could I see your passport, please? Man: Here you are. Is breakfast included? Woman: Yes, it’s served from six thirty to ten on the second floor. Man: Great. And is there a gym? Woman: There is, on the top floor next to the swimming pool. It’s open twenty-four hours. Man: Perfect. One more thing, I need to leave very early on the last day, around five a.m. Can I check out then? Woman: Of course. You can also leave your key in the box at reception if no one is at the desk.',
          qs: [
            ['How long will the man stay?', ['One night', 'Two nights', 'Three nights', 'One week'], 2, '“for three nights”.'],
            ['Where is breakfast served?', ['On the top floor', 'On the second floor', 'In the room', 'Next to the pool'], 1, '“on the second floor”.'],
            ['When is the gym open?', ['6:30–10:00', 'Only in the morning', '24 hours', 'Until 5 p.m.'], 2, '“It’s open twenty-four hours.”'],
            ['What can the man do if no one is at the desk?', ['Call the manager', 'Leave his key in the box', 'Wait until six', 'Take the key with him'], 1, '“leave your key in the box at reception”.']
          ] },
        { title: 'Conversation 2', audio: 'Woman: My laptop is so slow these days. I can’t even watch a video without it freezing. Man: How old is it? Woman: About five years. Man: Have you tried deleting files you don’t use? Woman: Yes, but it didn’t help much. Man: Then maybe you need more memory. Adding memory costs much less than buying a new laptop. Woman: How much would it be? Man: Around one million dong, including the work. There’s a good shop near my office. Woman: But my laptop’s battery is also weak. It only lasts an hour. Man: Hmm, then fixing both might cost almost half the price of a new one. Woman: In that case, I think I’ll save up for a new one. Man: Good idea. Wait for the sales in November.',
          qs: [
            ['What is the woman’s problem?', ['Her laptop is slow.', 'Her laptop was stolen.', 'Her phone is broken.', 'She lost her files.'], 0, '“My laptop is so slow these days.”'],
            ['What does the man suggest first?', ['Buying a new laptop', 'Deleting unused files', 'Changing the battery', 'Calling the shop'], 1, '“Have you tried deleting files you don’t use?”'],
            ['How much does adding memory cost?', ['About 500,000', 'About 1,000,000', 'About 5,000,000', 'Half the price of a laptop'], 1, '“Around one million dong”.'],
            ['What does the woman finally decide?', ['To repair the laptop', 'To save for a new laptop', 'To borrow a laptop', 'To use her phone'], 1, '“I’ll save up for a new one.”']
          ] },
        { title: 'Conversation 3', audio: 'Man: Linh, are you still planning the trip to Sa Pa for our team? Woman: Yes. I’m thinking of going on the last weekend of September. Man: Hmm, isn’t that the rice harvest season? It might be crowded. Woman: That’s the point. The terraced fields are golden then. It’s the most beautiful time. Man: Fair enough. How will we get there? Woman: By sleeper bus. It leaves Ha Noi at ten p.m. and arrives at six in the morning. Man: Isn’t the train more comfortable? Woman: It is, but it only goes to Lao Cai, and then we’d need a car for another hour. The bus is simpler. Man: OK. And where will we stay? Woman: In a homestay in a village. It’s cheaper than a hotel, and the family will cook dinner for us.',
          qs: [
            ['Why does the woman choose late September?', ['It is cheaper.', 'The rice fields are golden.', 'It is not crowded.', 'It is a holiday.'], 1, '“The terraced fields are golden then.”'],
            ['How will they travel?', ['By train', 'By plane', 'By sleeper bus', 'By car'], 2, '“By sleeper bus.”'],
            ['What is the disadvantage of the train?', ['It is uncomfortable.', 'It only goes to Lao Cai.', 'It is too expensive.', 'It leaves too early.'], 1, '“it only goes to Lao Cai”.'],
            ['What is one advantage of the homestay?', ['It has a swimming pool.', 'The family will cook dinner.', 'It is near the station.', 'It has free Wi-Fi.'], 1, '“the family will cook dinner for us”.']
          ] }
      ],
      p3: [
        { title: 'Talk 1 – Digital detox', audio: 'Good afternoon. Today’s topic is the so-called digital detox, which means spending a period of time without phones, social media and other screens. Surveys show that the average young adult checks their phone more than a hundred times a day. Many people say they feel anxious when they are separated from their phone, a feeling sometimes called “nomophobia”. Supporters of digital detox say that even a short break can improve sleep, concentration and relationships. In one experiment, students who gave up social media for one week reported feeling calmer and more satisfied with their lives. However, the effects did not always last; many returned to old habits within a month. So, rather than an occasional total detox, experts now recommend small daily changes. Turn off unnecessary notifications. Keep your phone out of the bedroom and use a normal alarm clock. Set screen-free times, for example during meals. And when you do use your phone, ask yourself whether you are using it for a purpose or just out of habit.',
          qs: [
            ['What is a digital detox?', ['Repairing your phone', 'A period without screens', 'Deleting apps permanently', 'Buying a new phone'], 1, '“spending a period of time without phones, social media and other screens”.'],
            ['What is “nomophobia”?', ['Fear of the dark', 'Anxiety when separated from your phone', 'Dislike of social media', 'Fear of technology'], 1, '“feel anxious when they are separated from their phone”.'],
            ['How did students feel after a week without social media?', ['Bored', 'Calmer and more satisfied', 'More anxious', 'Lonely'], 1, '“feeling calmer and more satisfied”.'],
            ['What was a problem with the experiment results?', ['Students cheated.', 'The effects did not always last.', 'Only a few students joined.', 'Students slept less.'], 1, '“the effects did not always last”.'],
            ['Which advice is NOT given?', ['Turn off notifications', 'Keep the phone out of the bedroom', 'Buy a simpler phone', 'Have screen-free meals'], 2, 'Không khuyên mua điện thoại đơn giản.']
          ] },
        { title: 'Talk 2 – Responsible tourism', audio: 'Welcome to this session on responsible tourism. Tourism is important for Viet Nam’s economy, but popular destinations such as Ha Long Bay and Hoi An face serious pressure from large numbers of visitors. Responsible tourism means travelling in a way that benefits local people and protects the environment. Here are some simple things travellers can do. First, choose locally owned hotels, restaurants and tour companies, so that more of your money stays in the community. Second, respect local customs. For example, dress modestly when visiting temples and ask before taking photos of people. Third, reduce waste by bringing a reusable water bottle and avoiding single-use plastic. Fourth, consider travelling in the low season. Not only is it cheaper, but it also spreads income more evenly through the year and reduces crowding. Finally, try to stay longer in one place rather than rushing between many destinations. You will have a deeper experience, and you will produce fewer emissions from transport.',
          qs: [
            ['What is the main problem facing popular destinations?', ['Lack of hotels', 'Pressure from too many visitors', 'Bad weather', 'High prices'], 1, '“serious pressure from large numbers of visitors”.'],
            ['Why should travellers choose locally owned businesses?', ['They are cheaper.', 'More money stays in the community.', 'They are more modern.', 'They speak English.'], 1, '“more of your money stays in the community”.'],
            ['What should visitors do at temples?', ['Take many photos', 'Dress modestly', 'Bring food', 'Speak loudly'], 1, '“dress modestly when visiting temples”.'],
            ['Which is a benefit of travelling in the low season?', ['Better weather', 'Spreading income through the year', 'More festivals', 'Faster transport'], 1, '“spreads income more evenly through the year”.'],
            ['Why does the speaker recommend staying longer in one place?', ['It is required by law.', 'Deeper experience and fewer transport emissions', 'Hotels give discounts.', 'It is safer.'], 1, '“a deeper experience … fewer emissions”.']
          ] },
        { title: 'Talk 3 – Artificial intelligence in education', audio: 'In today’s lecture, we will discuss the use of artificial intelligence in education. AI tools can now explain grammar, correct essays and even hold conversations with learners. Supporters argue that this offers every student something like a personal tutor, available at any time and at very low cost. In a recent study, learners who practised writing with AI feedback improved their grammar accuracy faster than those who received feedback only once a week from a teacher. However, there are serious concerns. The first is academic honesty: students may simply ask AI to write their assignments. The second is accuracy. AI tools sometimes give confident but wrong answers, and beginners may not notice. The third concern is that over-reliance on AI might weaken students’ ability to think independently. Most educators therefore do not recommend banning AI, but teaching students to use it wisely. For example, students might write a first draft themselves, then ask AI for feedback, and finally decide which suggestions to accept and explain why. In this way, the teacher’s role shifts from simply giving information to guiding students’ thinking.',
          qs: [
            ['What do supporters compare AI tools to?', ['A textbook', 'A personal tutor', 'A dictionary', 'An exam'], 1, '“something like a personal tutor”.'],
            ['What did the recent study find?', ['AI feedback slowed progress.', 'Learners with AI feedback improved grammar faster.', 'Teachers were better than AI.', 'There was no difference.'], 1, '“improved their grammar accuracy faster”.'],
            ['What is the problem with AI accuracy?', ['It is always slow.', 'It can give confident but wrong answers.', 'It only works in English.', 'It is too expensive.'], 1, '“confident but wrong answers”.'],
            ['What do most educators recommend?', ['Banning AI', 'Teaching students to use AI wisely', 'Using AI for all homework', 'Replacing teachers with AI'], 1, '“teaching students to use it wisely”.'],
            ['How does the teacher’s role change?', ['From guiding to testing', 'From giving information to guiding thinking', 'From teaching to marking', 'It does not change.'], 1, '“shifts from simply giving information to guiding students’ thinking”.']
          ] }
      ]
    },
    R: [
      { title: 'Passage 1 – Homestays', text: [
        'In recent years, homestays have become a popular choice for travellers in Viet Nam, especially in mountainous areas such as Ha Giang, Sa Pa and Mai Chau. Instead of staying in a hotel, guests sleep in a local family’s house, eat meals with them and often join in daily activities such as cooking or working in the fields.',
        'For many visitors, the main attraction is the chance to experience local culture directly. Guests can learn about traditional houses, try home-cooked food and hear stories from their hosts. Many travellers say that these personal connections are what they remember most about their trip.',
        'Homestays also bring economic benefits to rural communities. Families can earn extra income without leaving their villages to look for work in cities. Some villages have formed groups to share guests, train hosts and agree on fair prices. In this way, the money from tourism is spread among more people.',
        'However, homestays are not without problems. As they become more popular, some owners have built large concrete buildings that look like small hotels, which changes the appearance of traditional villages. In addition, facilities may be basic, and guests who expect hotel standards may be disappointed. Language can also be a barrier, since many hosts speak little English.',
        'To ensure that homestays remain authentic and sustainable, local authorities and tourism organisations are offering training on hospitality, hygiene and environmental protection. They are also encouraging owners to use traditional materials when building or repairing their houses.'
      ], qs: [
        ['What is a homestay?', ['A cheap hotel', 'Staying in a local family’s house', 'A camping site', 'A rented apartment'], 1, '“guests sleep in a local family’s house”.'],
        ['What do many visitors remember most?', ['The food prices', 'Personal connections with hosts', 'The scenery', 'The transport'], 1, '“personal connections are what they remember most”.'],
        ['The word “directly” in paragraph 2 is closest in meaning to…', ['first-hand', 'quickly', 'cheaply', 'rarely'], 0, 'Directly = trực tiếp ≈ first-hand.'],
        ['How do homestays help rural families?', ['They can move to cities.', 'They earn extra income at home.', 'They get free houses.', 'They learn English quickly.'], 1, '“earn extra income without leaving their villages”.'],
        ['Why have some villages formed groups?', ['To compete with hotels', 'To share guests and agree on fair prices', 'To build roads', 'To stop tourism'], 1, '“to share guests, train hosts and agree on fair prices”.'],
        ['What problem is mentioned in paragraph 4?', ['Too few tourists', 'Concrete buildings changing village appearance', 'High taxes', 'Dangerous roads'], 1, '“large concrete buildings that look like small hotels”.'],
        ['The word “barrier” in paragraph 4 is closest in meaning to…', ['bridge', 'obstacle', 'advantage', 'lesson'], 1, 'Barrier = rào cản.'],
        ['Who might be disappointed by homestays?', ['Guests expecting hotel standards', 'Hosts', 'Local authorities', 'Farmers'], 0, '“guests who expect hotel standards may be disappointed”.'],
        ['What are authorities encouraging owners to do?', ['Build bigger houses', 'Use traditional materials', 'Raise prices', 'Hire foreign staff'], 1, '“use traditional materials”.'],
        ['What is the passage mainly about?', ['How to build a homestay', 'Homestays: attractions, benefits and challenges', 'Hotels in Sa Pa', 'Learning English in villages'], 1, 'Sức hút, lợi ích, thách thức.']
      ] },
      { title: 'Passage 2 – Online shopping', text: [
        'Online shopping has grown rapidly in Viet Nam over the last decade. Thanks to cheap smartphones, fast mobile internet and convenient payment methods, millions of people now buy everything from clothes to groceries with just a few taps. Large e-commerce platforms regularly organise sales events, such as on the ninth of September or the eleventh of November, when prices are heavily discounted.',
        'For consumers, the advantages are obvious. Online shopping saves time, offers a wider choice than local shops and makes it easy to compare prices. Customer reviews help buyers decide which products are reliable. For people living in small towns, it provides access to products that were previously available only in big cities.',
        'Small businesses have also benefited. A woman selling handmade bags in a village can now reach customers across the country without opening a shop. Some sellers use live-streaming to show products and answer questions in real time, which has become a very effective way to sell.',
        'Nevertheless, online shopping has its downsides. Fake products and misleading photos remain a common complaint. Some buyers have received goods that were completely different from what they ordered. Another issue is the huge amount of packaging waste, as even small items are often wrapped in several layers of plastic. Finally, frequent sales may encourage people to buy things they do not really need.',
        'Experts advise consumers to buy from trusted sellers, read reviews carefully and think twice before clicking “buy”. They also call on platforms to take stronger action against fake goods and to offer more environmentally friendly packaging options.'
      ], qs: [
        ['What has helped online shopping grow?', ['Fewer shops', 'Cheap smartphones and fast internet', 'Higher salaries', 'Government rules'], 1, '“cheap smartphones, fast mobile internet and convenient payment”.'],
        ['What happens on dates like 9/9 and 11/11?', ['Shops close', 'Big discount sales', 'New phones are released', 'Deliveries stop'], 1, '“prices are heavily discounted”.'],
        ['How do customer reviews help buyers?', ['They lower prices.', 'They help decide which products are reliable.', 'They speed up delivery.', 'They give free gifts.'], 1, '“help buyers decide which products are reliable”.'],
        ['Why is online shopping important for people in small towns?', ['It is cheaper there.', 'It gives access to products once only in cities.', 'They have no shops.', 'Delivery is free.'], 1, '“previously available only in big cities”.'],
        ['What is the example of the woman selling bags meant to show?', ['Handmade bags are popular.', 'Small businesses can reach national customers.', 'Villages need shops.', 'Live-streaming is difficult.'], 1, '“reach customers across the country without opening a shop”.'],
        ['The phrase “in real time” in paragraph 3 means…', ['later', 'immediately, as it happens', 'slowly', 'on a fixed day'], 1, 'Trực tiếp, ngay lúc đó.'],
        ['Which downside is NOT mentioned?', ['Fake products', 'Packaging waste', 'Unnecessary buying', 'Slow internet'], 3, 'Không nhắc internet chậm.'],
        ['The word “misleading” in paragraph 4 is closest in meaning to…', ['accurate', 'giving a false idea', 'beautiful', 'expensive'], 1, 'Misleading = gây hiểu lầm.'],
        ['What do experts ask platforms to do?', ['Stop sales events', 'Act against fake goods and offer greener packaging', 'Lower prices', 'Close small shops'], 1, 'Đoạn cuối.'],
        ['What is the writer’s overall view?', ['Online shopping should be banned.', 'It has clear benefits but also problems.', 'It only helps big companies.', 'It is better than all shops.'], 1, 'Bài cân bằng ưu và nhược.']
      ] },
      { title: 'Passage 3 – Smart cities', text: [
        'Around the world, city governments are investing heavily in “smart city” technology. The term refers to the use of sensors, data and digital services to make urban life more efficient and sustainable. Examples include traffic lights that adjust to real-time traffic, apps that show free parking spaces, and rubbish bins that signal when they need to be emptied.',
        'Supporters argue that such systems can bring significant benefits. In one Asian city, adaptive traffic lights reduced average journey times at busy junctions by around a quarter. Smart water meters have helped utilities detect leaks quickly, saving large quantities of water. Online public services allow citizens to register a business, pay fees or report problems without visiting government offices, reducing paperwork and queues.',
        'Viet Nam has also joined this trend. Several cities, including Da Nang and Ho Chi Minh City, have launched smart city projects, such as intelligent operation centres that gather data from cameras and sensors to monitor traffic, flooding and public safety. Residents can use apps to send feedback directly to local authorities, who are expected to respond within a set time.',
        'Yet critics warn that technology is not a magic solution. Smart systems are expensive to install and maintain, and some projects have been abandoned after the initial funding ran out. Collecting large amounts of data also raises concerns about privacy: citizens may not know how information about their movements is stored or who can access it. Furthermore, if services move entirely online, older people and those without smartphones risk being left behind.',
        'Many urban experts therefore argue that a truly smart city is defined less by its technology than by how well it serves its residents. They recommend starting with clear problems that people care about, involving citizens in planning, and protecting personal data through strict rules. Technology, in their view, should be a tool for better governance rather than a goal in itself.'
      ], qs: [
        ['What does the term “smart city” refer to?', ['A city with tall buildings', 'Using sensors, data and digital services to improve city life', 'A city with many universities', 'A new capital city'], 1, 'Định nghĩa trong đoạn 1.'],
        ['Which is an example of smart city technology?', ['Bicycles', 'Bins that signal when full', 'Street food stalls', 'Public parks'], 1, '“rubbish bins that signal when they need to be emptied”.'],
        ['What did adaptive traffic lights achieve in one Asian city?', ['They cut journey times by about 25%.', 'They doubled traffic.', 'They reduced accidents to zero.', 'They saved water.'], 0, '“reduced average journey times … by around a quarter”.'],
        ['How have smart water meters helped?', ['By lowering prices', 'By detecting leaks quickly', 'By cleaning water', 'By counting residents'], 1, '“detect leaks quickly”.'],
        ['What do intelligent operation centres in Viet Nam do?', ['Build roads', 'Monitor traffic, flooding and safety', 'Sell smartphones', 'Train teachers'], 1, '“monitor traffic, flooding and public safety”.'],
        ['Why have some smart projects been abandoned?', ['Citizens protested.', 'Funding ran out.', 'Technology was banned.', 'They were too successful.'], 1, '“after the initial funding ran out”.'],
        ['What privacy concern is mentioned?', ['Citizens may not know how their data is stored or used.', 'Cameras are too expensive.', 'Data is lost easily.', 'Apps are slow.'], 0, '“may not know how information … is stored or who can access it”.'],
        ['Who risks being left behind?', ['Young professionals', 'Older people and those without smartphones', 'Tourists', 'Government workers'], 1, '“older people and those without smartphones”.'],
        ['The phrase “rather than a goal in itself” in the last paragraph suggests technology should…', ['be the main aim', 'serve a wider purpose', 'be avoided', 'be cheaper'], 1, '“a tool for better governance rather than a goal in itself”.'],
        ['According to urban experts, what defines a truly smart city?', ['The amount of technology', 'How well it serves residents', 'Its size', 'Its wealth'], 1, '“defined less by its technology than by how well it serves its residents”.']
      ] },
      { title: 'Passage 4 – The psychology of choice', text: [
        'Conventional economic thinking holds that more choice is always better: the greater the number of options available, the more likely consumers are to find something that matches their preferences exactly. Yet over the past two decades, psychologists have challenged this assumption, arguing that an abundance of options can, under certain conditions, leave people less satisfied and less likely to choose at all.',
        'The idea gained wide attention after a well-known experiment in a supermarket. On one day, shoppers were offered a tasting table with twenty-four varieties of jam; on another, only six. The larger display attracted more visitors, but shoppers who saw the smaller selection were far more likely to make a purchase. The researchers concluded that too many options may cause “choice overload”, a state in which the effort of comparing alternatives becomes discouraging.',
        'Several explanations have been proposed. Comparing many options requires time and mental energy, which people may be unwilling to spend. Moreover, the more alternatives there are, the easier it is to imagine that a better one was missed, which increases regret after a decision. Psychologists distinguish between “maximisers”, who seek the best possible option, and “satisficers”, who are content with one that is good enough. Studies suggest that maximisers often achieve objectively better outcomes but feel less happy with them.',
        'It would be wrong, however, to conclude that choice is simply harmful. Attempts to replicate the jam experiment have produced mixed results, and later reviews found that choice overload occurs only in particular circumstances: for example, when options are difficult to compare, when people lack clear preferences, or when they are under time pressure. When people are experts in a field or have a clear idea of what they want, a wider selection can be genuinely helpful.',
        'These findings have practical implications. Many companies and public services now attempt to simplify decisions by offering a small number of carefully designed options or by setting sensible defaults, such as automatic enrolment in pension schemes. Critics caution that such “choice architecture” can be used to manipulate people. Nonetheless, when applied transparently, it may help individuals make decisions that better serve their long-term interests.'
      ], qs: [
        ['What does conventional economic thinking say about choice?', ['Less choice is better.', 'More choice is always better.', 'Choice does not matter.', 'Choice causes regret.'], 1, '“more choice is always better”.'],
        ['The word “abundance” in paragraph 1 is closest in meaning to…', ['shortage', 'large quantity', 'variety of prices', 'quality'], 1, 'Abundance = sự dồi dào.'],
        ['What happened in the jam experiment?', ['The larger display led to more purchases.', 'The smaller selection led to more purchases.', 'No one bought jam.', 'Shoppers preferred no tasting.'], 1, '“smaller selection were far more likely to make a purchase”.'],
        ['What is “choice overload”?', ['Buying too much', 'When comparing too many options becomes discouraging', 'A sale event', 'A type of jam'], 1, 'Định nghĩa trong đoạn 2.'],
        ['Why might more options increase regret?', ['Prices are higher.', 'It is easier to imagine a better option was missed.', 'Products are worse.', 'Shops are crowded.'], 1, '“easier to imagine that a better one was missed”.'],
        ['How do “satisficers” differ from “maximisers”?', ['They want the best option.', 'They accept a good-enough option.', 'They never choose.', 'They are experts.'], 1, '“content with one that is good enough”.'],
        ['What is surprising about maximisers?', ['They get worse results.', 'They get better results but feel less happy.', 'They are always happy.', 'They avoid shopping.'], 1, '“better outcomes but feel less happy”.'],
        ['According to paragraph 4, when is choice overload likely?', ['When people are experts', 'When options are hard to compare and preferences unclear', 'When there are only two options', 'When people have lots of time'], 1, 'Các điều kiện ở đoạn 4.'],
        ['Which is an example of “choice architecture”?', ['Automatic enrolment in pension schemes', 'Banning shops', 'Raising prices', 'Offering 100 options'], 0, '“automatic enrolment in pension schemes”.'],
        ['What is the writer’s overall position?', ['Choice is always harmful.', 'The effect of choice depends on circumstances.', 'More choice is always best.', 'Choice architecture should be banned.'], 1, 'Đoạn 4–5: tùy hoàn cảnh.']
      ] }
    ],
    W: [
      { task: 'Task 1', min: 120, mins: 20, prompt: 'You are organising a weekend trip for your English club. Write an email to the club members. In your email, you should: give details of the trip (where, when, how to get there); explain what activities are planned; tell members what they need to bring and how to register. You should write at least 120 words. Do not include your name or address.',
        checks: ['Đủ 3 ý: chi tiết chuyến đi, hoạt động, chuẩn bị + đăng ký', 'Giọng thân thiện nhưng rõ ràng', 'Thông tin cụ thể (ngày, giờ, giá)', 'Bố cục đoạn hợp lý', 'Đủ 120 từ, ít lỗi'],
        sample: 'Dear club members,\n\nI’m excited to tell you about our English club trip to Ba Vi National Park on Saturday 18 and Sunday 19 May. We will travel by coach, leaving the university gate at 7 a.m. on Saturday and returning by 6 p.m. on Sunday.\n\nOn the first day, we will hike to the top of the mountain and have a picnic. In the evening, there will be a campfire with English games and a talent show. On Sunday morning, we will visit a local village and learn how to make traditional cakes.\n\nPlease bring comfortable shoes, warm clothes, a reusable water bottle and some snacks. The cost is 600,000 dong, including transport, accommodation and meals. To register, please fill in the online form on our club page by Friday 10 May.\n\nSee you there!\nBest regards' },
      { task: 'Task 2', min: 250, mins: 40, prompt: 'Some people think that tourism brings more benefits than problems to local communities. Others believe that the problems are more serious. Discuss both views and give your own opinion. Write an essay of at least 250 words, using reasons and relevant examples.',
        checks: ['Mở bài nêu chủ đề + quan điểm', 'Thân bài 1: lợi ích (việc làm, thu nhập, hạ tầng, giao lưu văn hóa)', 'Thân bài 2: vấn đề (ô nhiễm, quá tải, giá cả, mai một văn hóa)', 'Kết bài khẳng định quan điểm', 'Ví dụ Việt Nam cụ thể (Hội An, Hạ Long, Sa Pa)', 'Đủ 250 từ, mạch lạc'],
        sample: 'Dàn ý gợi ý\nMở bài: Du lịch phát triển mạnh ở Việt Nam. Có hai luồng ý kiến. Theo tôi, lợi ích lớn hơn nếu được quản lý tốt.\nThân bài 1 (lợi ích): tạo việc làm, thu nhập cho người dân (homestay Sa Pa), cải thiện hạ tầng, bảo tồn di sản nhờ nguồn thu vé (Hội An).\nThân bài 2 (vấn đề): rác thải, ô nhiễm (Hạ Long), giá đất/giá sinh hoạt tăng, văn hóa bị thương mại hóa.\nKết bài: Lợi ích vượt trội khi có quy hoạch, giới hạn số khách, du lịch có trách nhiệm.' }
    ],
    S: [
      { part: 'Part 1 – Social interaction (3 phút)', q: 'Let’s talk about travelling. Where did you go on your last holiday?', prep: 0, lim: 45 },
      { part: 'Part 1 – Social interaction', q: 'Do you prefer travelling alone or with others? Why?', prep: 0, lim: 45 },
      { part: 'Part 1 – Social interaction', q: 'Let’s talk about technology. Which app do you use most every day? Why?', prep: 0, lim: 45 },
      { part: 'Part 2 – Solution discussion (4 phút)', q: 'You and your friends are planning a three-day holiday. Three options are suggested: a beach resort in Nha Trang, a homestay in Ha Giang, or a city trip to Singapore. Which option is the best?', options: ['A beach resort in Nha Trang', 'A homestay in Ha Giang', 'A city trip to Singapore'], prep: 60, lim: 120 },
      { part: 'Part 3 – Topic development (5 phút)', q: 'Technology has made our lives easier.', mind: ['Communication', 'Work and study', 'Shopping and services', 'Your own idea'], follow: ['Are there any disadvantages of depending on technology?', 'How will technology change our lives in the next 10 years?'], prep: 60, lim: 180 }
    ]
  });
})(window.App);

;/* src/js/data/mock5.js */
/* Đề thi thử số 5 – bậc A2 (Đọc 30 câu, Nghe 25 câu, Viết 3 phần). The Tutors tự soạn theo dạng đề A2, không chép từ sách hay đề chính thức. */
(function (A) {
  A.MOCKS = A.MOCKS || [];
  A.MOCKS.push({
    id: 'mock-5', no: 5, level: 'A2', title: 'Đề thi thử số 5 · A2', theme: 'Cuộc sống hằng ngày',
    secs: [
      { k: 'reading', mins: 40, parts: [
        { type: 'cloze', title: 'Part 1', note: 'Read the passage. Choose the best word (A, B or C) for each space (1–8).',
          text: 'Cai Rang Floating Market in Can Tho is (1) ___ of the most famous markets in Viet Nam. It is (2) ___ about six kilometres from the city centre, and it opens very early in the morning. Most boats arrive (3) ___ five o’clock, and by nine the market is almost finished. The sellers do not shout; (4) ___, they tie the fruit and vegetables they sell to a long pole at the front of their boat, so buyers can see what is for sale from far away. Tourists usually visit by small boat, (5) ___ they can buy fresh pineapples and drink coffee on the water. Life on the river is not always easy. Many families (6) ___ on their boats all year, and children sometimes travel a long way (7) ___ school. However, the market is still an important part of local life, and it (8) ___ thousands of visitors every year.',
          qs: [
            [['one', 'some', 'many'], 0, '“one of the most famous …” – cấu trúc one of + so sánh nhất.'],
            [['located', 'moved', 'built'], 0, '“is located about six kilometres from …” – nằm ở.'],
            [['on', 'at', 'in'], 1, 'Giờ cụ thể dùng “at”: at five o’clock.'],
            [['so', 'because', 'instead'], 2, 'Instead = thay vào đó (không hét, thay vào đó buộc hàng lên cây sào).'],
            [['which', 'where', 'who'], 1, '“where” thay cho nơi chốn (small boat → ở đó họ mua dứa).'],
            [['live', 'lives', 'living'], 0, 'Chủ ngữ số nhiều “Many families” → live.'],
            [['for', 'to', 'at'], 1, 'Travel … to school.'],
            [['attracts', 'arrives', 'allows'], 0, 'Attract visitors = thu hút du khách.']
          ] },
        { type: 'match', title: 'Part 2', note: 'Which notice (A–J) says this (9–16)? Choose the correct letter.',
          notices: [
            ['A', 'CINEMA – Floor 4\nStudent tickets half price before 5 p.m.'],
            ['B', 'Lost something?\nPlease ask at the information desk, ground floor.'],
            ['C', 'KIDS’ CLUB – ages 4–10\nParents must stay in the shopping centre.'],
            ['D', 'CAR PARK FULL\nPlease use the car park on Hill Street.'],
            ['E', 'Café closed for repairs\nOpen again on Monday.'],
            ['F', 'BOOKSHOP\nBuy two books, get the third one free!'],
            ['G', 'Lift not working\nPlease use the stairs.'],
            ['H', 'CAREFUL!\nWet floor.'],
            ['I', 'PHARMACY\nOpen 24 hours a day.'],
            ['J', 'Cooking class every Saturday\nOnly 8 places – book online.']
          ],
          qs: [
            ['You can pay less to see a film in the afternoon.', 'A', '“Student tickets half price before 5 p.m.”'],
            ['Young children can play here while adults go shopping.', 'C', 'Kids’ Club cho trẻ 4–10 tuổi, bố mẹ ở trong trung tâm.'],
            ['You cannot leave your car here today.', 'D', '“Car park full”.'],
            ['You can buy medicine here in the middle of the night.', 'I', '“Open 24 hours a day”.'],
            ['You cannot have a drink here at the moment.', 'E', 'Quán café đang đóng cửa sửa chữa.'],
            ['You can get something without paying for it.', 'F', '“get the third one free”.'],
            ['Only a small number of people can do this.', 'J', '“Only 8 places”.'],
            ['You should walk slowly and carefully here.', 'H', '“Wet floor” – sàn ướt.']
          ] },
        { type: 'fill', title: 'Part 3', note: 'Read the notice and the message. Complete Nam’s notes (17–23). Write NO MORE THAN THREE WORDS or a number.',
          docs: [
            { h: 'Green Hill Cooking School', body: '12 Hoa Binh Street\nVietnamese cooking classes – start at 9.30 a.m.\n\nLevel 1 (beginners): Saturday – teacher: Ms Mai\nLevel 2: Sunday – teacher: Mr Hung\n\nPrice for one person:\nLevel 1 – 300,000 VND\nLevel 2 – 450,000 VND' },
            { h: 'From: Linh · To: Nam', body: 'Good news – I’ve booked the cooking class for us! We did Level 1 last month, so we’ll go to the next level this time. My sister wanted to come too, but she’s busy, so it’s just you and me. Don’t forget to bring an apron – the school only gives us the knives.' }
          ],
          formTitle: 'Nam’s notes – Cooking class',
          form: [
            ['Name of school', ['green hill cooking school', 'green hill', 'green hill school'], 'Tên trường ở đầu thông báo.'],
            ['Level', ['2', 'two', 'level 2'], 'Đã học Level 1 → lên Level 2.'],
            ['Day', ['sunday'], 'Level 2 học Chủ nhật.'],
            ['Class starts at', ['9.30', '9:30', '9.30 am', '9:30 am', '930', '9.30am', '9:30am'], 'Classes start at 9.30 a.m.'],
            ['Teacher’s name', ['mr hung', 'hung'], 'Level 2 – teacher: Mr Hung.'],
            ['Price for one person', ['450000', '450,000', '450 000', '450.000'], 'Level 2 – 450,000 VND.', '', 'VND'],
            ['Thing to bring', ['apron', 'an apron', 'a apron'], '“Don’t forget to bring an apron”.']
          ] },
        { type: 'mcq', title: 'Part 4', note: 'Read the passage and choose A, B or C (24–30). Minh talks about his first job.',
          text: [
            'When I finished secondary school, I didn’t want to go to university straight away. I wanted to earn some money and learn about the real world first. My uncle owns a small hotel in Hoi An, and he offered me a job at the reception desk for the summer.',
            'At first, I was very nervous. My English wasn’t good, and many guests came from Australia and Europe. On my first day, a guest asked me to book a taxi to the airport, and I booked one to the bus station by mistake! Luckily, she wasn’t angry. She just laughed and said that everyone makes mistakes.',
            'After that, I decided to study harder. Every evening after work, I watched English videos online and wrote down useful phrases. My uncle’s wife, who was a teacher before, also helped me practise speaking for half an hour every Sunday.',
            'By the end of the summer, I could talk to guests easily and even help them plan their trips. The job was only for three months, but I enjoyed it so much that I stayed for a whole year.',
            'Now I study tourism at university in Da Nang, and I still work at the hotel during the holidays. In the future, I’d like to open my own small guesthouse by the beach, where guests feel like part of a family.'
          ],
          qs: [
            ['How did Minh get his first job?', ['He saw an advert online.', 'His uncle offered it to him.', 'A teacher recommended him.'], 1, '“My uncle … offered me a job”.'],
            ['What mistake did Minh make on his first day?', ['He booked a taxi to the wrong place.', 'He gave a guest the wrong room.', 'He arrived late for work.'], 0, 'Đặt taxi ra bến xe buýt thay vì sân bay.'],
            ['How did the guest react?', ['She complained to his uncle.', 'She was very angry.', 'She was kind about it.'], 2, '“She just laughed and said that everyone makes mistakes.”'],
            ['Who helped Minh with his speaking?', ['a guest from Australia', 'his uncle’s wife', 'a university teacher'], 1, '“My uncle’s wife … helped me practise speaking”.'],
            ['How long did Minh work at the hotel the first time?', ['three months', 'six months', 'one year'], 2, '“I stayed for a whole year.”'],
            ['What does Minh want to do in the future?', ['work in a big hotel', 'open a guesthouse', 'teach English'], 1, '“open my own small guesthouse by the beach”.'],
            ['What is the main idea of the passage?', ['Minh explains how a summer job changed his life.', 'Minh says students should not go to university.', 'Minh describes the problems of hotel work.'], 0, 'Cả bài kể công việc hè đã thay đổi Minh.']
          ] }
      ] },
      { k: 'listening', mins: 25, plays: 2, parts: [
        { type: 'mcq', title: 'Part 1', note: 'You will hear five short recordings. Listen twice and choose A, B or C (1–5).',
          items: [
            { audio: 'Woman: How much was your new schoolbag, Tom? Man: It was two hundred and fifty thousand dong. The black one was three hundred thousand, but I chose the blue one because it was cheaper.', q: 'How much did Tom pay for his schoolbag?', opts: ['205,000 dong', '250,000 dong', '300,000 dong'], a: 1, ex: '“It was two hundred and fifty thousand dong.”' },
            { audio: 'Man: What would you like to drink? Woman: I usually have coffee, but it’s late, so I’ll have a cup of green tea, please. No sugar, thanks.', q: 'What does the woman want?', opts: ['coffee with sugar', 'green tea without sugar', 'green tea with sugar'], a: 1, ex: '“a cup of green tea … No sugar”.' },
            { audio: 'Woman: Good morning. I’d like to see the doctor today. Man: Let me see. There’s an appointment at ten fifteen, or one at eleven forty. Woman: Ten fifteen is too early for me. I’ll take the later one.', q: 'When is the woman’s appointment?', opts: ['10.15', '11.14', '11.40'], a: 2, ex: '“I’ll take the later one” = 11.40.' },
            { audio: 'Man: Hi Lan, when is the school trip? Woman: It was on the fifth of May, but the teacher moved it to the fifteenth because of the weather.', q: 'When is the school trip?', opts: ['5 May', '15 May', '25 May'], a: 1, ex: '“moved it to the fifteenth”.' },
            { audio: 'Girl: Mum, can I go to the cinema with Mai on Saturday? Mother: You can go on Saturday afternoon, but you must be home by six for Grandma’s birthday dinner.', q: 'Why must the girl be home by six?', opts: ['She has homework.', 'There is a family dinner.', 'The cinema closes.'], a: 1, ex: '“for Grandma’s birthday dinner”.' }
          ] },
        { type: 'mcq', title: 'Part 2', note: 'You will hear five short conversations. Listen twice and choose A, B or C (6–10).',
          items: [
            { audio: 'Man: Where shall we meet before the concert? Woman: Not at the bus stop, it’s too busy. Let’s meet in front of the bookshop opposite the theatre. Man: OK, see you there.', q: 'Where will they meet?', opts: ['at the bus stop', 'in front of the bookshop', 'inside the theatre'], a: 1, ex: '“in front of the bookshop opposite the theatre”.' },
            { audio: 'Woman: Which T-shirt do you like? Man: The one with stripes is nice, but I prefer the plain white one. It goes with everything.', q: 'Which T-shirt does the man prefer?', opts: ['the striped one', 'the plain white one', 'the one with a picture'], a: 1, ex: '“I prefer the plain white one”.' },
            { audio: 'Man: Are you ready to order? Woman: Yes, a bowl of pho and a lemon juice, please. Man: Sorry, we don’t have any lemons today. Woman: Then an orange juice, please.', q: 'What does the woman order?', opts: ['pho and lemon juice', 'pho and orange juice', 'rice and orange juice'], a: 1, ex: 'Hết chanh → đổi sang nước cam.' },
            { audio: 'Man: Is it still raining outside? Woman: No, it stopped ten minutes ago, but it’s very windy now. Take your jacket.', q: 'What is the weather like now?', opts: ['rainy', 'windy', 'sunny'], a: 1, ex: '“it’s very windy now”.' },
            { audio: 'Woman: I need some eggs for the cake. Man: How many would you like? Woman: Twelve, please. Oh, wait, make it eighteen. I’m making two cakes.', q: 'How many eggs does the woman buy?', opts: ['12', '18', '20'], a: 1, ex: '“make it eighteen”.' }
          ] },
        { type: 'fill', title: 'Part 3', note: 'You will hear a phone conversation. Listen twice and complete the form (11–15). Write NO MORE THAN THREE WORDS and/or a NUMBER.',
          audio: 'Woman: Good morning, Sunshine Language Centre. Man: Hello, I’d like some information about your summer English course for teenagers. Woman: Of course. The course starts on the eighth of July and lasts four weeks. Man: How much does it cost? Woman: It’s two million five hundred thousand dong for the whole course. Man: And how many students are there in each class? Woman: No more than fourteen. Man: Good. What do students need to bring? Woman: Just a notebook. We give them the textbook. Man: And when can my son do the placement test? Woman: He can come any day this week, but Friday is best, because the teachers are free in the afternoon. Man: Great, thank you.',
          formTitle: 'SUMMER ENGLISH COURSE', given: [['Start date', '8 July']],
          form: [
            ['Length of course', ['4', 'four', '4 weeks', 'four weeks'], '“lasts four weeks”.', '', 'weeks'],
            ['Price', ['2500000', '2,500,000', '2.500.000', '2 500 000', '2 million 500 thousand', 'two million five hundred thousand'], '“two million five hundred thousand dong”.', '', 'dong'],
            ['Maximum students per class', ['14', 'fourteen'], '“No more than fourteen”.'],
            ['Students must bring', ['notebook', 'a notebook'], '“Just a notebook.”', 'a'],
            ['Best day for placement test', ['friday'], '“Friday is best”.']
          ] },
        { type: 'mcq1', title: 'Part 4', note: 'You will hear a longer conversation between Hoa and Nam. Listen twice and choose A, B or C (16–20).',
          audio: 'Hoa: Hi Nam, are we still going to the picnic at West Lake on Sunday? Nam: Yes, but Minh can’t come. He has to visit his grandparents. Hoa: That’s a pity. Who’s bringing the food? Nam: I’ll bring sandwiches and fruit. Can you bring something to drink? Hoa: Sure, I’ll bring lemonade. I made some yesterday, and it’s better than the drinks in the shop. Nam: Great. How are you getting there? Hoa: I was going to cycle, but my bike is broken, so I’ll take the bus. Nam: OK, let’s meet at the lake gate at half past nine. Hoa: Can we make it ten? The first bus on Sunday is quite late. Nam: No problem. And if it rains, we can go to the museum instead. Hoa: Good idea.',
          qs: [
            ['Why can’t Minh come to the picnic?', ['He is ill.', 'He is visiting his grandparents.', 'He has to work.'], 1, '“He has to visit his grandparents.”'],
            ['What will Hoa bring?', ['sandwiches', 'fruit', 'lemonade'], 2, '“I’ll bring lemonade.”'],
            ['Why will Hoa take the bus?', ['Her bike is broken.', 'It is cheaper.', 'The lake is far away.'], 0, '“my bike is broken”.'],
            ['What time will they meet?', ['9.00', '9.30', '10.00'], 2, '“Can we make it ten?” – “No problem.”'],
            ['What will they do if it rains?', ['stay at home', 'go to the museum', 'go to the cinema'], 1, '“we can go to the museum instead”.']
          ] },
        { type: 'fill', title: 'Part 5', note: 'You will hear a teacher talking about sports day. Listen twice and complete the notes (21–25). Write NO MORE THAN THREE WORDS and/or a NUMBER.',
          audio: 'Good morning, everyone. Here is some information about next week’s sports day. It will be on Thursday, the twelfth of November, at the city stadium, not at school this year. Each class will wear a different colour, and our class will wear green, so please bring your green T-shirt on the day. There will be six events, including running, football and tug of war. Each team has eight students. We will meet at the school gate at seven fifteen, and the bus will leave at seven thirty, so please don’t be late. Lunch is free, but please bring a bottle of water. The winning class will get a trip to the water park. Good luck, everyone!',
          formTitle: 'SCHOOL SPORTS DAY', given: [['Date', 'Thursday 12 November']],
          form: [
            ['Place', ['city stadium', 'the city stadium', 'stadium'], '“at the city stadium”.'],
            ['Class colour', ['green'], '“our class will wear green”.'],
            ['Students in each team', ['8', 'eight'], '“Each team has eight students.”'],
            ['Bus leaves at', ['7.30', '7:30', '730', 'seven thirty', '7.30 am', '7:30 am', '7.30am'], '“the bus will leave at seven thirty”.', '', 'a.m.'],
            ['Prize', ['water park', 'the water park', 'a trip to the water park'], '“a trip to the water park”.', 'a trip to the']
          ] }
      ] },
      { k: 'writing', mins: 35, parts: [
        { type: 'build', title: 'Part 1', note: 'Use the words to make complete sentences. You can change the words, but DO NOT change their order.',
          items: [
            ['My brother/ often/ play/ football/ his friends/ weekend.', 'My brother often plays football with his friends at the weekend.'],
            ['We/ not/ go/ beach/ last summer/ because/ it/ rain/ a lot.', 'We didn’t go to the beach last summer because it rained a lot.'],
            ['She/ be/ interested/ learn/ new languages.', 'She is interested in learning new languages.'],
            ['How long/ it/ take/ you/ get/ school/ every day?', 'How long does it take you to get to school every day?'],
            ['This/ be/ best/ film/ I/ ever/ see.', 'This is the best film I have ever seen.']
          ] },
        { type: 'write', title: 'Part 2', min: 35, prompt: 'Your friend invited you to dinner at their house on Saturday, but you cannot go. Write a note to your friend. In your note, you should: thank your friend for the invitation; explain why you cannot go; suggest another day to meet. Write at least 35 words.',
          checks: ['Cảm ơn lời mời', 'Giải thích lý do không đi được', 'Đề xuất ngày khác', 'Có lời chào và ký tên', 'Đủ 35 từ'],
          sample: 'Hi Lan,\n\nThank you so much for inviting me to dinner on Saturday. I’m really sorry, but I can’t come because I have to visit my grandparents in Nam Dinh this weekend. Are you free next Wednesday evening? We could go out for pizza together.\n\nSee you soon,\nHa' },
        { type: 'write', title: 'Part 3', min: 40, prompt: 'You have just moved to a new house. Write an email to your English friend, Alex. In your email, you should: describe your new house; say what you like most about it; invite Alex to visit. Write at least 40 words.',
          checks: ['Mô tả ngôi nhà mới', 'Nói điều thích nhất', 'Mời bạn đến chơi', 'Mở đầu và kết thư phù hợp', 'Đủ 40 từ'],
          sample: 'Hi Alex,\n\nGuess what? My family has just moved to a new house! It’s bigger than our old flat and has three bedrooms, a small kitchen and a garden. What I like most is my bedroom, because it has a big window and I can see the river.\n\nWould you like to come and visit me next month? We can play badminton in the garden.\n\nBest wishes,\nMinh' }
      ] }
    ]
  });
})(window.App);

;/* src/js/views/pages.js */
/* Các trang trong khung ứng dụng: Trang chủ, Khóa học, Tiến độ, Hồ sơ */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.views = A.views || {};

  /* ---------- Thống kê theo buổi ---------- */
  A.sessionStats = (s) => {
    const L = store.get().lessons[s.id] || {}, parts = L.parts || {};
    let total = 0, right = 0, doneN = 0;
    s.parts.forEach((p, i) => {
      const ps = parts[i] || { res: {} };
      total += p.pages.length;
      right += Object.values(ps.res).filter(Boolean).length;
      doneN += Object.keys(ps.res).length;
    });
    return { total, right, doneN, pct: total ? right / total : 0, done: !!L.done, started: doneN > 0 };
  };
  /* Buổi sau mở khi buổi trước đạt từ 90% số trang đúng */
  A.sessionUnlocked = (i) => !!store.get().unlockAll || i === 0 || A.sessionStats(A.VSTEP_SESSIONS[i - 1]).pct >= 0.9;
  A.skillProgress = () => {
    const out = { listening: [0, 0], reading: [0, 0], writing: [0, 0], speaking: [0, 0] };
    const map = (q) => q.kind === 'speak' ? 'speaking' : q.kind === 'write' ? 'writing' : q.audio || q.kind === 'dialogue' ? 'listening' : 'reading';
    A.VSTEP_SESSIONS.forEach((s) => {
      const L = store.get().lessons[s.id] || {}, parts = L.parts || {};
      s.parts.forEach((p, pi) => p.pages.forEach((q, gi) => {
        const k = map(q); out[k][1]++;
        if ((parts[pi] || { res: {} }).res[gi]) out[k][0]++;
      }));
    });
    store.get().tests.forEach((t) => { if (out[t.skill] && t.score10 != null) { out[t.skill][0] += t.score10 / 10 * 5; out[t.skill][1] += 5; } });
    return out;
  };

  const greet = () => { const h = new Date().getHours(); return h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối'; };

  function nextSession() {
    const S = A.VSTEP_SESSIONS;
    const last = store.get().lastLesson && A.findSession(store.get().lastLesson);
    if (last && !A.sessionStats(last).done) return last;
    return S.find((s, i) => A.sessionUnlocked(i) && !A.sessionStats(s).done) || S[S.length - 1];
  }

  /* ---------- Trang chủ ---------- */
  A.views.home = () => ({
    title: 'Trang chủ',
    html() {
      const st = store.get(), name = st.profile.name || 'bạn', goal = st.profile.dailyGoal, today = store.todayXP();
      const gp = Math.min(100, Math.round(today / goal * 100));
      const ns = nextSession(), ss = A.sessionStats(ns);
      const days = st.profile.examDate ? Math.ceil((new Date(st.profile.examDate) - new Date(A.today())) / 864e5) : null;
      return `
      <section class="hero">
        <div><div class="eyebrow">${greet()}, ${esc(name)}</div><h2>Hôm nay học gì nào?</h2>
          <p>Mỗi buổi khoảng 45 phút, đi lần lượt từng hoạt động, mỗi hoạt động một tương tác. Khóa đang học: ${esc(A.courseName(A.findCourse(A.MAIN_COURSE)))}${days != null && days >= 0 ? `, còn ${days} ngày đến ngày thi` : ''}.</p>
          <div class="acts"><a class="btn b-r" href="#/learn/${ns.id}">${ss.started ? 'Học tiếp' : 'Bắt đầu'} Buổi ${ns.no} →</a><a class="btn b-o" href="#/practice">Luyện tập</a></div></div>
        ${cam('hi', 120)}
      </section>
      ${A.planCard ? A.planCard() : ''}
      ${A.examRegReminder ? A.examRegReminder() : ''}
      ${A.accountCard()}
      <section class="card pad bd-home"><div class="row"><h2 style="font-size:18px">Bạn đồng hành</h2><a class="btn b-link" href="#/profile/buddy">Xem phong cách từng bé ›</a></div>${A.buddyChips()}${A.buddySay('hi', new Date().getDate())}</section>
      <div class="grid g-3">
        <div class="card pad goal"><div class="ring" style="--p:${gp};width:64px;height:64px"><span style="width:52px;height:52px">${gp}%</span></div><div><div class="eyebrow">Mục tiêu hôm nay</div><b style="font-size:20px">${today}/${goal} XP</b><p class="muted" style="font-size:13px">${gp >= 100 ? 'Xong mục tiêu rồi, quá đỉnh!' : 'Làm thêm vài hoạt động là đạt.'}</p></div></div>
        <div class="card pad goal"><span class="ico" style="background:#FFE8DC;color:var(--org);width:64px;height:64px;border-radius:50%">${icon.flame(30)}</span><div><div class="eyebrow">Chuỗi ngày học</div><b style="font-size:20px">${store.streak()} ngày</b><p class="muted" style="font-size:13px">Học mỗi ngày để giữ lửa.</p></div></div>
        <div class="card pad goal"><span class="ico" style="background:#FFF4E0;color:#B26A00;width:64px;height:64px;border-radius:50%">${icon.bolt(30)}</span><div><div class="eyebrow">Tổng điểm kinh nghiệm</div><b style="font-size:20px">${st.xp} XP</b><p class="muted" style="font-size:13px">Đúng liên tiếp 3 câu được thưởng combo.</p></div></div>
      </div>
      <section class="stack">
        <div class="sec-h"><h2>Khóa học của bạn</h2><a class="muted" style="font-size:14px" href="#/courses">Xem tất cả</a></div>
        <div class="grid g-2">${A.COURSES.filter((c) => c.owned).map((c) => A.courseCard(c)).join('')}</div>
      </section>`;
    },
    onClick(b) { if (A.planClick && A.planClick(b)) return true; }
  });
  A.courseProgress = (c) => {
    if (!c.content) return 0;
    const S = A.VSTEP_SESSIONS, tot = S.reduce((x, y) => x + A.sessionStats(y).right, 0), all = S.reduce((x, y) => x + A.sessionStats(y).total, 0);
    return Math.round(tot / all * 100);
  };
  const lvl = (c, big) => `<span class="lvl${big ? ' big' : ''}" style="--lc:${A.LEVEL_COLORS[c.target] || '#334155'}"><small>${esc(c.lvlLabel || "Đầu ra")}</small><b>${esc(c.target)}</b></span>`;
  A.levelBadge = lvl;
  /* Thẻ khóa: bìa (tranh, không chữ) + tên khóa (kỳ thi và trình độ chỉ ghi một lần ở đây) + trạng thái, khóa đã sở hữu có tiến độ */
  A.courseCard = (c, detail) => {
    const p = A.courseProgress(c);
    const status = !c.owned ? `<span class="tag t-gray">Chưa mua</span>` : c.content ? `<span class="tag t-grn">${icon.check(13)} Đã sở hữu</span>` : `<span class="tag t-grn">${icon.check(13)} Đã sở hữu</span>`;
    const info = detail ? `<div class="c-info"><div><small>Số buổi</small><b>${c.sessions} buổi</b></div><div><small>Mỗi buổi</small><b>2 giờ</b></div><div><small>Mục tiêu</small><b>${esc(c.targetName)}</b></div><div><small>Thang điểm</small><b>${esc(c.band)}</b></div></div>` : `<p class="c-band">${c.targetName.includes(c.target) ? '' : esc(c.targetName) + ' · '}${esc(c.band)}</p>`;
    const foot = !c.owned
      ? `<div class="price"><div class="pr-l"><b>${A.money(A.salePrice(c))}</b><div class="pr-old"><s>${A.money(c.price)}</s><em>−${Math.round(A.DISCOUNT * 100)}%</em></div><small class="muted">${c.sessions} buổi · 2 giờ/buổi</small></div><span class="btn b-r btn-sm">Mua ngay</span></div>`
      : c.content
        ? `<div class="stack" style="gap:6px"><div class="row" style="font-size:13px"><span class="muted">${A.VSTEP_SESSIONS.length} buổi đang mở · ${A.VSTEP_UPCOMING.length} buổi đang cập nhật</span><b>${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div></div><span class="btn b-r c-go">Vào khóa học ${icon.next()}</span>`
        : `<div class="stack" style="gap:10px;margin-top:auto"><span class="muted" style="font-size:13px">Nội dung đang cập nhật, bài học sẽ mở khi sẵn sàng.</span><span class="btn b-o c-go">Xem khóa ${icon.next()}</span></div>`;
    return `<a class="course-card${c.owned ? ' owned' : ' other'}" href="#/course/${c.id}">${A.courseCover(c)}
      <div class="c-head"><h3>${esc(A.courseName(c))}</h3>${status}</div>
      <p>${esc(c.short)}</p>${info}${foot}</a>`;
  };

  /* ---------- Thông tin chi tiết khóa ---------- */
  const KIND_TAG = { test: ['t-red', 'Kiểm tra'], review: ['t-gray', 'Ôn & chữa'], learn: ['', ''] };
  A.courseDetail = (c, showAll) => {
    const I = A.COURSE_INFO[c.id]; if (!I) return '';
    const S = A.SYLLABUS[c.id] || [], path = A.PATHS[c.exam] || [];
    const list = showAll ? S : S.slice(0, 9);
    const weeks = [];
    list.forEach((x) => { const w = Math.ceil(x[0] / 3); (weeks[w] = weeks[w] || []).push(x); });
    return `<section class="cd-facts">
        <div><small>Thời lượng</small><b>${c.sessions} buổi · ${I.hours} giờ</b><span>${I.weeks} tuần · 3 buổi/tuần · 2 giờ/buổi</span></div>
        <div><small>Đầu vào → đầu ra</small><b>${esc(I.from)} → ${esc(I.to)}</b><span>${esc(c.targetName)} · ${esc(c.band)}</span></div>
        <div><small>Học liệu</small><b>Sách gốc + tài liệu trung tâm</b><span>${esc(I.books)}</span></div></section>
      ${path.length ? `<section class="card pad"><h3 class="cd-h">Vị trí trong lộ trình ${c.exam}</h3><div class="cd-path">${path.map((id, i) => { const x = A.findCourse(id); return `${i ? '<span class="cd-arr" aria-hidden="true">→</span>' : ''}<a class="cd-step${id === c.id ? ' on' : ''}" href="#/course/${id}"><b>${esc(A.courseName(x))}</b><small>${x.sessions} buổi</small></a>`; }).join('')}</div></section>` : ''}
      <div class="grid g-2">
        <section class="card pad"><h3 class="cd-h">Khóa này dành cho ai</h3><p>${esc(I.who)}</p><h3 class="cd-h" style="margin-top:16px">Trọng tâm đào tạo</h3><ul class="cd-ul">${I.focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></section>
        <section class="card pad"><h3 class="cd-h">Sau khóa học, bạn có thể</h3><ul class="cd-ul ok">${I.can.map((f) => `<li>${icon.check(16)}<span>${esc(f)}</span></li>`).join('')}</ul></section>
      </div>
      <section class="card pad"><h3 class="cd-h">Kiểm tra và đánh giá</h3><div class="cd-checks">${I.checks.map((x) => `<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div><p class="cd-next">${icon.bulb(16)} ${esc(I.next)}</p></section>
      ${S.length ? `<section class="card pad"><div class="row"><h3 class="cd-h" style="margin:0">Lộ trình ${S.length} buổi</h3><span class="muted" style="font-size:13px">Mỗi tuần 3 buổi</span></div>
        <div class="cd-weeks">${weeks.map((W, w) => W ? `<div class="cd-week"><span class="cd-wk">Tuần ${w}</span><div>${W.map((x) => `<div class="cd-ses${x[3] !== 'learn' ? ' ' + x[3] : ''}"><span class="n">${x[0]}</span><div><b>${esc(x[1])}</b>${KIND_TAG[x[3]][1] ? ` <span class="tag ${KIND_TAG[x[3]][0]}">${KIND_TAG[x[3]][1]}</span>` : ''}<small>${esc(x[2])}</small></div></div>`).join('')}</div></div>` : '').join('')}</div>
        ${S.length > list.length || showAll ? `<button class="btn b-o btn-sm" data-allses style="align-self:center">${showAll ? 'Thu gọn' : `Xem đủ ${S.length} buổi`}</button>` : ''}</section>` : ''}`;
  };

  /* ---------- Danh sách khóa học ---------- */
  A.views.courses = () => { let ex = 'all'; return {
    title: 'Khóa học',
    onClick(b) { if (b.dataset.ex) { ex = b.dataset.ex; return true; } },
    html() {
      const mine = A.COURSES.filter((c) => c.owned), others = A.COURSES.filter((c) => !c.owned), other = others.filter((c) => ex === 'all' || c.exam === ex);
      const exams = ['all', ...new Set(others.map((c) => c.exam))];
      return `<section class="stack"><div class="sec-h"><h2>Khóa đã sở hữu</h2><span class="muted" style="font-size:14px">${mine.length} khóa</span></div>
        <div class="grid g-2">${mine.map((c) => A.courseCard(c, true)).join('')}</div></section>
        <section class="stack"><div class="sec-h"><h2>Khóa học khác</h2><div class="filters" role="group" aria-label="Lọc theo kỳ thi">${exams.map((e) => `<button data-ex="${e}" aria-pressed="${ex === e}">${e === 'all' ? 'Tất cả' : e} <small>${e === 'all' ? others.length : others.filter((c) => c.exam === e).length}</small></button>`).join('')}</div></div>
        <div class="grid g-other">${other.map((c) => A.courseCard(c)).join('')}</div></section>`;
    }
  }; };

  /* ---------- Trang khóa học ---------- */
  A.views.course = (id) => {
    const c = A.findCourse(id);
    if (!c) return A.views.notFound();
    if (!c.content) return soon(c);
    let filter = sessionStorage.getItem('itts-ctab-' + c.id) || 'all', allSes = false;
    return {
      title: A.courseName(c), crumb: ['#/courses', 'Khóa học'],
      html() {
        const S = A.VSTEP_SESSIONS;
        const tot = S.reduce((s, x) => s + A.sessionStats(x).right, 0), all = S.reduce((s, x) => s + A.sessionStats(x).total, 0);
        const p = Math.round(tot / all * 100);
        const tabs = [['all', 'Bài học'], ['info', 'Thông tin khóa'], ['format', 'Cấu trúc đề'], ['levels', 'Thang điểm']];
        let main = '';
        if (filter === 'all') {
          main = `<div class="path">${S.map((s, i) => sessionRow(s, i)).join('')}${A.VSTEP_UPCOMING.map((u) => `
            <div class="sess locked" aria-disabled="true"><span class="pring locked"><span>${icon.lock(16)}</span></span><div class="tx"><span class="k">Buổi ${u.no} · Đang cập nhật</span><b>${esc(u.title)}</b><small>${esc(u.focus)}</small></div></div>`).join('')}</div>`;
        } else if (filter === 'info') {
          main = A.courseDetail(c, allSes);
        } else if (filter === 'format') {
          main = `<div class="card"><div class="table-wrap"><table class="format"><thead><tr><th>Kỹ năng</th><th>Thời gian</th><th>Số phần / câu</th><th>Nội dung</th></tr></thead><tbody>${A.VSTEP_FORMAT.map((f) => { const m = A.skillMeta[f.skill]; return `<tr><td><span class="row" style="justify-content:flex-start;gap:8px;flex-wrap:nowrap"><span class="ico" style="width:32px;height:32px;border-radius:9px;background:${m.tint};color:${m.color}">${icon[m.icon](16)}</span><b>${m.name}</b></span></td><td>${f.time}</td><td>${f.parts}</td><td>${esc(f.what)}</td></tr>`; }).join('')}</tbody></table></div>
            <p class="muted" style="font-size:13px;padding:12px 16px">Tổng thời gian khoảng 172 phút. Nguồn: định dạng đề VSTEP.3-5 của Trung tâm Khảo thí ĐHQGHN.</p></div>`;
        } else {
          main = `<div class="card pad stack"><p class="muted">Mỗi kỹ năng chấm thang 10, điểm tổng là trung bình 4 kỹ năng (làm tròn 0,5).</p><div class="levels">${A.VSTEP_LEVELS.map((l) => `<div class="level"><small>${l.band}</small><b>${l.level}</b><small>${l.note}</small></div>`).join('')}</div></div>`;
        }
        return `
        <section class="course-hero">
          <div><div class="row" style="justify-content:flex-start;gap:10px"><span class="tag t-grn">${icon.check(13)} Đã sở hữu</span><span class="tag t-gray">${c.sessions} buổi · 2 giờ/buổi</span></div><div class="row" style="justify-content:flex-start;gap:14px;flex-wrap:nowrap;margin-top:10px">${A.levelBadge(c, true)}<h2 style="margin:0">${esc(A.courseName(c))}<small class="h-sub">${esc(c.targetName)} · ${esc(c.band)}</small></h2></div><p>${esc(c.short)} Mỗi buổi gồm 5 phần: Vocabulary, Noticing, Grammar, Practice và VSTEP, kèm đáp án giải thích và tự đánh giá.</p>
            <div class="facts">${Object.keys(A.skillMeta).map((k) => { const m = A.skillMeta[k]; return `<span class="tag ${m.tag}">${icon[m.icon](14)} ${m.name}</span>`; }).join('')}</div></div>
          <div class="ring lg" style="--p:${p}"><span>${p}%<small>hoàn thành</small></span></div>
        </section>
        <div class="filters" role="group" aria-label="Mục">${tabs.map((t) => `<button data-filter="${t[0]}" aria-pressed="${filter === t[0]}">${t[1]}</button>`).join('')}</div>
        ${main}`;
      },
      onClick(b) {
        if (b.dataset.filter) { filter = b.dataset.filter; sessionStorage.setItem('itts-ctab-' + c.id, filter); return true; }
        if (b.hasAttribute('data-allses')) { allSes = !allSes; return true; }
        if (b.dataset.locked) { A.toast(`Buổi này đang khóa. Hãy đạt từ 90% ở Buổi ${b.dataset.locked} trước nhé.`); }
      }
    };
  };
  function sessionRow(s, i) {
    const st = A.sessionStats(s), open = A.sessionUnlocked(i), pct = Math.round(st.pct * 100);
    const state = !open ? 'locked' : pct >= 90 ? 'passed' : st.started ? 'doing' : 'new';
    const inner = !open ? icon.lock(16) : state === 'passed' ? icon.check(18) : pct + '%';
    const badge = { locked: `${icon.lock(13)} Cần đạt 90% Buổi ${i}`, passed: `${icon.check(13)} Đã đạt ${pct}%`, doing: `Đang học · ${pct}% đúng`, new: 'Sẵn sàng' }[state];
    const parts = s.parts.map((p) => p.name).join(' · ');
    const inside = `<span class="pring ${state}" style="--p:${open ? pct : 0}"><span>${inner}</span></span>
      <div class="tx"><span class="k">Buổi ${s.no} · ${s.mins} phút · ${st.total} hoạt động</span><b>${esc(s.title)}</b><small>${s.focus.map((f) => `<span class="fx">${f[0]}</span> ${esc(f[1])}`).join('<br>')}</small><small class="muted">${parts}</small><span class="badge b-${state}">${badge}</span></div>
      `;
    const side = `<div class="sess-side">${open ? `<a class="btn btn-sm ${state === 'new' ? 'b-r' : 'b-o'}" href="#/learn/${s.id}" tabindex="-1">${state === 'new' ? 'Bắt đầu' : state === 'passed' ? 'Ôn lại' : 'Học tiếp'}</a>` : ''}${A.notesBtns ? `<div class="sess-nb">${A.notesBtns(s, 'sn-btn')}</div>` : ''}</div>`;
    return `<div class="sess-row">${open ? `<a class="sess ${state}" href="#/learn/${s.id}">${inside}</a>` : `<button class="sess locked" data-locked="${i}" aria-disabled="true">${inside}</button>`}${side}</div>`;
  }
  function soon(c) {
    let all = false;
    const hero = () => `<section class="course-hero cd-hero"><div>
        <div class="row" style="justify-content:flex-start;gap:8px"><span class="tag ${c.owned ? 't-grn' : 't-gray'}">${c.owned ? icon.check(13) + ' Đã sở hữu · bài học đang cập nhật' : 'Chưa mua'}</span><span class="tag t-gray">${c.exam}</span></div>
        <div class="row" style="justify-content:flex-start;gap:14px;flex-wrap:nowrap;margin-top:10px">${A.levelBadge(c, true)}<h2 style="margin:0">${esc(A.courseName(c))}<small class="h-sub">${esc(A.COURSE_INFO[c.id] ? A.COURSE_INFO[c.id].name : c.targetName + ' · ' + c.band)}</small></h2></div>
        <p>${esc(c.short)}</p></div>
        ${c.owned ? `<a class="btn b-o" href="#/course/${A.MAIN_COURSE}">Học ${esc(A.courseName(A.findCourse(A.MAIN_COURSE)))} trước</a>` : `<div class="price big"><div class="pr-l"><span class="pr-k">Mua ngay với giá ưu đãi ${Math.round(A.DISCOUNT * 100)}%, chỉ còn</span><b>${A.money(A.salePrice(c))}</b><div class="pr-old"><s>${A.money(c.price)}</s><em>−${Math.round(A.DISCOUNT * 100)}%</em></div></div><button class="btn b-r" data-buy="${c.id}">Mua ngay</button></div>`}</section>`;
    return {
      title: A.courseName(c), crumb: ['#/courses', 'Khóa học'],
      onClick(b) {
        if (b.dataset.buy) window.dispatchEvent(new CustomEvent('tutor:open', { detail: `Mình muốn mua khóa ${A.courseName(c)} với giá ưu đãi ${A.money(A.salePrice(c))}.` }));
        if (b.hasAttribute('data-allses')) { all = !all; return true; }
      },
      html: () => hero() + (A.COURSE_INFO[c.id] ? A.courseDetail(c, all) : `<div class="card pad"><p class="muted">Thông tin chi tiết của khóa này đang được cập nhật.</p></div>`)
    };
  }

  /* ---------- Tiến độ ----------
     Tầng 1: số liệu chung (chuỗi ngày, XP). Tầng 2: theo khóa đang chọn. Tầng 3: Luyện tập theo kỳ thi (kho chung, không thuộc khóa). */
  const lessonSkill = (sessions) => {
    const out = { listening: [0, 0], reading: [0, 0], writing: [0, 0], speaking: [0, 0] };
    const map = (q) => q.kind === 'speak' ? 'speaking' : q.kind === 'write' ? 'writing' : q.audio || q.kind === 'dialogue' ? 'listening' : 'reading';
    sessions.forEach((s) => { const L = store.get().lessons[s.id] || {}, parts = L.parts || {}; s.parts.forEach((p, pi) => p.pages.forEach((q, gi) => { const k = map(q); out[k][1]++; if ((parts[pi] || { res: {} }).res[gi]) out[k][0]++; })); });
    return out;
  };
  const courseSessions = (c) => c.id === A.MAIN_COURSE ? A.VSTEP_SESSIONS : [];
  A.views.progress = () => {
    const owned = A.COURSES.filter((c) => c.owned);
    let cid = sessionStorage.getItem('itts-prog-c'); if (!owned.find((c) => c.id === cid)) cid = (owned.find((c) => c.id === A.MAIN_COURSE) || owned[0] || {}).id;
    return {
      title: 'Tiến độ học tập',
      html() {
        const st = store.get(), c = owned.find((x) => x.id === cid);
        const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = A.dayKey(d); return { k, v: st.activity[k] || 0, l: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getDay()] }; });
        const max = Math.max(st.profile.dailyGoal, ...days.map((d) => d.v));
        const skillRows = (sk) => `<div class="skill-rows">${Object.keys(sk).map((k) => { const m = A.skillMeta[k], v = sk[k][1] ? Math.round(sk[k][0] / sk[k][1] * 100) : 0; return `<div class="skill-row"><span class="nm"><span class="ico" style="width:30px;height:30px;border-radius:8px;background:${m.tint};color:${m.color}">${icon[m.icon](15)}</span>${m.name}</span><div class="bar"><i style="width:${v}%;background:${m.color}"></i></div><span class="v">${sk[k][1] ? v + '%' : '–'}</span></div>`; }).join('')}</div>`;
        /* Tầng 2: theo khóa */
        let courseHTML = '<p class="muted">Bạn chưa sở hữu khóa nào.</p>';
        if (c) {
          const S = courseSessions(c), done = S.filter((s) => A.sessionStats(s).done).length, tot = c.sessions;
          const pct = Math.round(done / tot * 100), sk = lessonSkill(S);
          const mocks = st.tests.filter((t) => t.skill === 'mock' && t.score10 != null && c.exam === 'VSTEP');
          courseHTML = `<div class="pg-ctabs" role="tablist" aria-label="Chọn khóa">${owned.map((x) => `<button role="tab" data-pc="${x.id}" aria-selected="${x.id === cid}">${esc(A.courseName(x))}</button>`).join('')}</div>
            <div class="kpis">
              <div class="card kpi"><small>Buổi đã hoàn thành</small><b>${done}/${tot}</b><small>${S.length ? S.length + ' buổi đang mở' : 'Nội dung đang cập nhật'}</small></div>
              <div class="card kpi"><small>Hoàn thành khóa</small><b>${pct}%</b><div class="bar" style="margin-top:6px"><i style="width:${pct}%"></i></div></div>
              <div class="card kpi"><small>Thi thử ${c.exam}</small><b>${mocks.length ? mocks[0].score10.toFixed(1) : '—'}</b><small>${mocks.length ? 'Lần gần nhất · ' + mocks.length + ' lần thi' : 'Chưa thi lần nào'}</small></div>
            </div>
            <section class="card pad stack"><h3 style="font-size:16px;margin:0">Kỹ năng trong bài học của khóa</h3><p class="muted" style="font-size:13px;margin:0">Tỉ lệ hoạt động làm đúng trong các buổi của ${esc(A.courseName(c))}.</p>${S.length ? skillRows(sk) : '<p class="muted">Khóa này chưa mở buổi nào, số liệu sẽ hiện khi bạn bắt đầu học.</p>'}</section>`;
        }
        /* Tầng 3: Luyện tập theo kỳ thi */
        const pt = st.tests.filter((t) => t.skill !== 'mock');
        const sc = pt.filter((t) => t.score10 != null), avg = sc.length ? sc.reduce((a, t) => a + t.score10, 0) / sc.length : null;
        const W = A.weakTypes ? A.weakTypes().filter((x) => x.n) : [];
        const exams = [...new Set(owned.map((x) => x.exam))];
        return `
        <section class="stack"><div class="sec-h"><h2>Thói quen học</h2><span class="muted" style="font-size:13px">Chung cho mọi khóa</span></div>
          <div class="kpis">
            <button class="card kpi kpi-btn" data-streak><small>Chuỗi ngày học <span class="kpi-ic" style="color:var(--org)">${icon.flame(14)}</span></small><b>${store.streak()} ngày</b><small>Bấm để xem lịch</small></button>
            <button class="card kpi kpi-btn" data-xp><small>XP hôm nay <span class="kpi-ic" style="color:#B26A00">${icon.bolt(14)}</span></small><b>${store.todayXP()}/${st.profile.dailyGoal}</b><small>Tổng ${st.xp} XP · bấm để xem</small></button>
          </div>
          <section class="card pad stack"><h3 style="font-size:16px;margin:0">XP 7 ngày qua</h3>
            <div class="week" role="img" aria-label="Biểu đồ XP 7 ngày">${days.map((d) => `<div><span>${d.v || ''}</span><i class="${d.v ? '' : 'zero'}" style="height:${Math.max(3, d.v / max * 100)}%"></i><small>${d.l}</small></div>`).join('')}</div></section></section>
        <section class="stack"><div class="sec-h"><h2>Theo khóa học</h2><span class="muted" style="font-size:13px">Chọn khóa bạn sở hữu</span></div>${courseHTML}</section>
        <section class="stack"><div class="sec-h"><h2>Luyện tập ${exams.join(', ')}</h2><a class="muted" style="font-size:14px" href="#/practice">Mở Luyện tập</a></div>
          <p class="muted" style="font-size:13px;margin:0">Kho đề luyện chung theo kỳ thi, không tính vào khóa nào.</p>
          <div class="kpis">
            <div class="card kpi"><small>Điểm luyện tập TB</small><b>${avg == null ? '—' : avg.toFixed(1)}</b><small>${avg == null ? 'Chưa làm đề nào' : (/^Chưa/.test(A.vstepLevel(avg)) ? A.vstepLevel(avg) : 'Ước tính ' + A.vstepLevel(avg))}</small></div>
            <div class="card kpi"><small>Đề đã làm</small><b>${pt.length}</b><small>Đọc, Nghe, Viết, Nói</small></div>
            <div class="card kpi"><small>Dạng câu cần luyện</small><b style="font-size:18px">${W.length ? esc(A.QTYPES[W[0].t].name) : '—'}</b><small>${W.length ? Math.round((W[0].a || 0) * 100) + '% đúng · <a href="#/drill/' + W[0].t + '">luyện ngay</a>' : 'Làm vài đề để xem'}</small></div>
          </div>
          <section class="card pad stack"><h3 style="font-size:16px;margin:0">Lịch sử luyện tập & thi thử</h3>
            ${st.tests.length ? `<div class="hist">${st.tests.slice(0, 10).map((t) => `<div><span>${esc(t.title)}${t.flags ? ` <i class="tag ${A.clk.cheated(t.flags) ? 't-red' : 't-gray'} clk-tag" title="${esc(A.clk.text(t.flags))}">${A.clk.cheated(t.flags) ? 'Có can thiệp' : 'Rời trang'}</i>` : ''}</span><span class="muted">${new Date(t.date).toLocaleDateString('vi-VN')}</span><b>${t.score10 != null ? t.score10.toFixed(1) + '/10' : t.skill === 'speaking' ? 'Đã nói' : t.words + ' từ'}</b></div>`).join('')}</div>` : '<p class="muted">Chưa có bài nào. Vào Luyện tập để làm đề đầu tiên.</p>'}
          </section></section>`;
      },
      onClick(b) { if (b.dataset.pc) { cid = b.dataset.pc; sessionStorage.setItem('itts-prog-c', cid); return true; } }
    };
  };

  /* ---------- Hồ sơ ---------- */
  A.views.profile = () => ({
    title: 'Hồ sơ',
    html() {
      const p = store.get().profile;
      return `<section class="card pad row" style="justify-content:flex-start;gap:18px"><span class="avatar">${esc((p.name || 'B').trim().charAt(0).toUpperCase())}</span><div><h2 style="font-size:22px">${esc(p.name || 'Học viên The Tutors')}</h2><p class="muted">Mục tiêu VSTEP ${esc(p.target)} · ${store.get().xp} XP</p></div></section>
      ${A.accountTable()}
      ${A.examRegCard ? A.examRegCard() : ''}
      <section class="card pad stack" id="buddy"><div><h2 style="font-size:18px">Chọn bạn đồng hành</h2><p class="muted" style="font-size:14px">Bạn đồng hành khen, chọc và động viên bạn trong bài học, tập viết và thi thử. Mỗi bé một giọng, đổi lúc nào cũng được. Bạn có thể đặt tên riêng cho bé, tên mới hiện ở mọi lời thoại (lưu trên máy này).</p></div>${A.buddyCards()}</section>
      <section class="card pad stack"><h2 style="font-size:18px">Thông tin học tập</h2>
        <div class="form">
          <div class="field"><label for="f-name">Tên hiển thị</label><input id="f-name" data-f="name" value="${esc(p.name)}" placeholder="Ví dụ: Lan" autocomplete="nickname"></div>
          <div class="field"><label for="f-target">Trình độ mục tiêu</label><select id="f-target" data-f="target">${['B1', 'B2', 'C1'].map((x) => `<option ${x === p.target ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
          <div class="field"><label for="f-date">Ngày thi dự kiến</label><input id="f-date" type="date" data-f="examDate" value="${esc(p.examDate)}"><a class="pf-plan" href="#/plan">Xem lộ trình đến ngày thi ›</a></div>
          <div class="field"><label for="f-goal">Mục tiêu XP mỗi ngày</label><select id="f-goal" data-f="dailyGoal">${[30, 50, 100, 150].map((x) => `<option value="${x}" ${x === +p.dailyGoal ? 'selected' : ''}>${x} XP</option>`).join('')}</select></div>
        </div></section>
      <section class="card pad stack"><h2 style="font-size:18px">Giao diện</h2>
        <div class="seg" role="group" aria-label="Chế độ màu">${[['light', 'Sáng'], ['dark', 'Tối'], ['system', 'Theo máy']].map((t) => `<button data-theme="${t[0]}" aria-pressed="${p.theme === t[0]}">${t[1]}</button>`).join('')}</div></section>
      <section class="card pad row"><div><b>Xóa tiến độ trên máy này</b><p class="muted" style="font-size:14px">Tiến độ được lưu trong trình duyệt này. Xóa sẽ không khôi phục được.</p></div><button class="btn b-o" data-act="reset">Xóa tiến độ</button></section>${A.SHOW_ADMIN_LINK ? `<a class="pf-adm" href="admin.html">${A.icon.gear(18)} Trang quản trị</a>` : ''}`;
    },
    onClick(b) {
      const p = store.get().profile;
      if (b.dataset.theme) { p.theme = b.dataset.theme; store.save(); A.applyTheme(); return true; }
      if (b.dataset.act === 'reset') {
        if (b.dataset.confirm) { store.reset(); A.applyTheme(); A.toast('Đã xóa tiến độ'); return true; }
        b.dataset.confirm = '1'; b.textContent = 'Bấm lần nữa để xóa'; b.className = 'btn b-r';
      }
    },
    onChange(e) {
      const f = e.target.dataset.f; if (!f) return;
      store.get().profile[f] = f === 'dailyGoal' ? +e.target.value : e.target.value; store.save(); A.toast('Đã lưu'); return true;
    }
  });

  A.views.notFound = () => ({ title: 'Không tìm thấy', html: () => `<div class="card empty">${cam('sad', 96)}<h2>Không tìm thấy trang</h2><a class="btn b-r" href="#/">Về trang chủ</a></div>` });
})(window.App);

;/* src/js/views/plan.js */
/* Lộ trình đến ngày thi: từ ngày thi, mục tiêu, số phút mỗi ngày và các ngày học trong tuần,
   chia toàn bộ việc còn lại (buổi học, đề luyện theo kỹ năng yếu, thi thử) ra từng ngày.
   Việc hôm nay được chốt lúc mở app trong ngày; việc chưa xong tự dồn sang các ngày sau. */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.views = A.views || {};
  const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const MINS = [30, 45, 60, 90, 120];
  const P = () => { const s = store.get(), d = { mins: 60, wd: [0, 1, 2, 3, 4, 5, 6], day: '', sig: '', tasks: [], miss: 0, tick: {} }; s.plan = s.plan || {}; Object.keys(d).forEach((k) => { if (s.plan[k] == null) s.plan[k] = d[k]; }); return s.plan; };
  const prof = () => store.get().profile;
  const parse = (k) => { const [y, m, d] = String(k).split('-').map(Number); return new Date(y, m - 1, d); };
  const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const short = (d) => `${DOW[d.getDay()]} ${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
  const full = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  const hm = (m) => m >= 60 ? Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + (m % 60) + ' phút' : '') : m + ' phút';
  A.examDays = () => prof().examDate ? Math.round((parse(prof().examDate) - parse(A.today())) / 864e5) : null;

  const tested = (id, day) => store.get().tests.some((t) => t.id === id && (!day || A.dayKey(new Date(t.date)) === day));
  const mockState = (id) => { try { return JSON.parse(localStorage.getItem('itts-mock-' + id) || 'null'); } catch (e) { return null; } };

  /* Một việc trong lộ trình, theo khóa: s:buổi, p:đề luyện, pr:làm lại đề, m1/m2:nửa đầu/nửa sau đề thi thử, q:luyện nhanh, d:luyện dạng, r:ôn nhẹ */
  function task(key) {
    const [k, id] = key.split(':');
    if (k === 's') { const s = A.findSession(id); return s && { key, kind: 'learn', ic: 'book', title: `Học Buổi ${s.no}: ${s.title}`, mins: s.mins || 45, href: '#/learn/' + id, done: () => A.sessionStats(s).done }; }
    if (k === 'p' || k === 'pr') {
      const T = A.PRACTICE.find((x) => x.id === id); if (!T) return null; const m = A.skillMeta[T.skill];
      return { key, kind: T.skill, ic: m.icon, title: `${k === 'pr' ? 'Làm lại đề' : 'Luyện đề'} ${m.name}: ${T.title}`, mins: T.mins + 5, href: '#/exam/' + id, note: T.skill === 'speaking' ? 'Ghi âm và tự chấm' : 'Có bộ đếm, xem nhận xét thời gian sau khi nộp', done: () => tested(id, k === 'pr' ? P().day : null) };
    }
    if (k === 'm1' || k === 'm2') {
      const T = A.MOCKS.find((x) => x.id === id); if (!T) return null;
      return { key, kind: 'mock', ic: 'timer', title: `Thi thử ${T.title}: ${k === 'm1' ? 'Nghe + Đọc' : 'Viết + Nói'}`, mins: k === 'm1' ? 100 : 75, href: '#/mock/' + id, note: k === 'm1' ? 'Làm liền 2 phần, bài được giữ nếu thoát giữa chừng' : 'Làm tiếp phần Viết và Nói của đề này',
        done: () => { const D = mockState(id); return k === 'm1' ? !!(D && D.sec >= 2) || tested(id) : tested(id); } };
    }
    if (k === 'q') return { key, kind: 'quick', ic: 'bolt', title: 'Luyện nhanh 5 phút', mins: 5, href: '#/drill/daily', note: 'Giữ chuỗi ngày học', done: () => !!(store.get().daily || {})[A.today()] };
    if (k === 'd') { const t = A.QTYPES[id]; return t && { key, kind: 'drill', ic: 'test', title: `Luyện riêng dạng ${t.name} (${t.skill === 'reading' ? 'Đọc' : 'Nghe'})`, mins: 15, href: '#/drill/' + id, manual: true }; }
    if (k === 'r') return { key, kind: 'rest', ic: 'book', title: 'Ôn nhẹ trước ngày thi: xem lại Sổ tay, câu mẫu Viết, mẹo từng dạng câu', mins: 30, href: '#/progress', note: 'Không làm đề mới, ngủ sớm', manual: true };
    return null;
  }
  const isDone = (t) => t.manual ? !!P().tick[t.key] : t.done();

  /* Thứ tự đề luyện: kỹ năng yếu trước (xoay vòng các kỹ năng), trong mỗi kỹ năng ưu tiên độ khó gần mục tiêu */
  function practiceOrder() {
    const tn = { B1: 1, B2: 2, C1: 3 }[prof().target] || 2, tests = store.get().tests;
    const pool = A.PRACTICE.filter((T) => !tested(T.id) && !(tn === 1 && A.diff(T.level).n === 3));
    const sc = (k) => { const L = tests.filter((t) => t.skill === k && t.score10 != null); return L.length ? L.reduce((s, t) => s + t.score10, 0) / L.length : 5.5; };
    const skills = Object.keys(A.skillMeta).sort((a, b) => sc(a) - sc(b));
    const by = skills.map((k) => pool.filter((T) => T.skill === k).sort((x, y) => Math.abs(A.diff(x.level).n - tn) - Math.abs(A.diff(y.level).n - tn) || A.diff(x.level).n - A.diff(y.level).n));
    const out = []; for (let i = 0; by.some((L) => L[i]); i++) by.forEach((L) => { if (L[i]) out.push(L[i]); });
    return out;
  }

  /* Chia việc từ ngày start đến trước ngày thi. skip: các việc coi như đã xong (việc hôm nay khi xem các ngày sau). */
  function project(start, skip) {
    const pl = P(), exam = parse(prof().examDate), days = [];
    for (let d = new Date(start); d < exam; d = addD(d, 1)) if (pl.wd.includes(d.getDay())) days.push(new Date(d));
    const q = [];
    const ses = A.VSTEP_SESSIONS.filter((s) => !A.sessionStats(s).done);
    ses.forEach((s, i) => q.push({ key: 's:' + s.id, f: ses.length > 1 ? Math.min(i / (ses.length - 1) * 0.55, i * 2 / Math.max(1, days.length)) : 0 }));
    const pr = practiceOrder();
    pr.forEach((T, i) => q.push({ key: 'p:' + T.id, f: 0.1 + (pr.length > 1 ? i / (pr.length - 1) : 0) * 0.72 }));
    const mk = A.MOCKS.filter((T) => !T.secs && !tested(T.id));
    mk.forEach((T, i) => { const f = mk.length > 1 ? 0.5 + i / (mk.length - 1) * 0.45 : 0.9; q.push({ key: 'm1:' + T.id, f }); q.push({ key: 'm2:' + T.id, f: f + 1e-6 }); });
    const queue = q.filter((x) => !(skip && skip.includes(x.key))).map((x) => Object.assign(x, { t: task(x.key) })).filter((x) => x.t && !x.t.done()).sort((a, b) => a.f - b.f);
    const last = days[days.length - 1], rest = days.length >= 4 && last && A.dayKey(addD(last, 1)) === prof().examDate ? days.pop() : null;
    const out = days.map((d) => ({ d, keys: ['q'], used: 5 })), N = out.length, cap = Math.max(20, pl.mins);
    let di = 0; const over = [];
    queue.forEach((x) => {
      di = Math.max(di, Math.min(N - 1, Math.floor(x.f * N)));
      while (di < N && out[di].used > 5 && out[di].used + x.t.mins > cap) di++;
      if (di >= N) { over.push(x.key); return; }
      out[di].keys.push(x.key); out[di].used += x.t.mins;
    });
    /* Ngày còn trống: ôn dạng câu yếu, làm lại đề điểm thấp */
    const W = A.weakTypes ? A.weakTypes().map((x) => x.t) : [];
    const low = store.get().tests.filter((t) => t.score10 != null && t.score10 < 6.5 && A.PRACTICE.some((T) => T.id === t.id)).map((t) => t.id).filter((v, i, a) => a.indexOf(v) === i);
    let fi = 0;
    out.forEach((o) => { if (o.used > cap * 0.5) return; const tryAdd = (k) => { const t = task(k); if (t && o.used + t.mins <= cap) { o.keys.push(k); o.used += t.mins; } };
      if (W.length) tryAdd('d:' + W[fi % Math.min(3, W.length)]); if (low.length) tryAdd('pr:' + low[fi % low.length]); fi++; });
    if (rest) out.push({ d: rest, keys: ['q', 'r'], used: 35, rest: true });
    const total = queue.reduce((s, x) => s + x.t.mins, 0) + N * 5;
    return { days: out, over, total, N, need: N ? Math.ceil(total / N / 15) * 15 : 0 };
  }

  const sig = () => [prof().examDate, prof().target, P().mins, P().wd.join('')].join('|');
  /* Chốt việc hôm nay (một lần mỗi ngày, hoặc khi đổi cài đặt) */
  function todayTasks() {
    const pl = P(), td = A.today();
    if (pl.day !== td || pl.sig !== sig()) {
      if (pl.day && pl.day < td) pl.miss = pl.tasks.map(task).filter((t) => t && t.kind !== 'quick' && !(t.manual ? pl.tick[t.key] : t.done())).length;
      if (pl.day !== td) pl.tick = {};
      const pj = project(parse(td));
      const first = pj.days[0];
      pl.tasks = first && A.dayKey(first.d) === td ? first.keys.slice() : ['q'];
      pl.day = td; pl.sig = sig(); store.save();
    }
    return pl.tasks.map(task).filter(Boolean);
  }

  function taskRow(t, today) {
    const ok = isDone(t);
    return `<li class="pl-t${ok ? ' ok' : ''}"><span class="pl-ic">${ok ? icon.check(16) : (icon[t.ic] || icon.book)(16)}</span><span class="pl-tt"><b>${esc(t.title)}</b><small>${hm(t.mins)}${t.note ? ' · ' + esc(t.note) : ''}</small></span>
      ${today && t.manual ? `<button class="btn btn-sm b-o pl-tick" data-ptick="${esc(t.key)}" aria-pressed="${ok}">${ok ? 'Đã xong' : 'Đánh dấu xong'}</button>` : ''}${today && !ok ? `<a class="btn btn-sm b-r" href="${t.href}">Làm</a>` : ''}</li>`;
  }

  /* Thẻ ở Trang chủ */
  A.planCard = () => {
    const days = A.examDays();
    if (days == null || days < 0) return `<section class="card pad pl-cta">${cam('hi', 64)}<div><div class="eyebrow">Lộ trình đến ngày thi</div><h3>${days == null ? 'Đặt ngày thi để có lộ trình học riêng' : 'Ngày thi đã qua, cập nhật ngày thi mới nhé'}</h3><p class="muted">App chia sẵn việc từng ngày đến hôm thi: buổi học, đề luyện theo kỹ năng còn yếu, thi thử. Bỏ lỡ hôm nào thì tự dồn sang hôm sau.</p></div><a class="btn b-r" href="#/plan">${days == null ? 'Lập lộ trình' : 'Cập nhật'} ${icon.next(16)}</a></section>`;
    if (days === 0) return `<section class="card pad pl-cta">${cam('happy', 64)}<div><div class="eyebrow">Hôm nay thi</div><h3>Chúc bạn thi thật tốt!</h3><p class="muted">Ăn sáng đầy đủ, mang giấy tờ tùy thân, đến sớm 30 phút. Bạn đã chuẩn bị rồi, tự tin lên.</p></div></section>`;
    const T = todayTasks(), n = T.filter(isDone).length, all = n === T.length;
    return `<section class="card pad pl-home"><a class="pl-count" href="#/plan" aria-label="Còn ${days} ngày đến ngày thi, xem lộ trình"><b>${days}</b><small>ngày đến <br>ngày thi</small></a>
      <div class="pl-today"><div class="row"><div><div class="eyebrow">Việc hôm nay · ${n}/${T.length} xong</div><h3>${all ? 'Xong hết việc hôm nay rồi!' : 'Lộ trình hôm nay'}</h3></div><a class="btn b-link" href="#/plan">Xem cả lộ trình ›</a></div>
      <ul class="pl-list">${T.map((t) => taskRow(t, true)).join('')}</ul>${P().miss ? `<p class="pl-miss">${icon.bulb(14)} Hôm trước còn ${P().miss} việc chưa xong, đã dồn sang các ngày tới.</p>` : ''}</div></section>`;
  };

  /* Bấm Đánh dấu xong cho việc không tự nhận biết được */
  A.planClick = (b) => { const k = b.dataset.ptick; if (!k) return false; const pl = P(); if (pl.tick[k]) delete pl.tick[k]; else pl.tick[k] = 1; store.save(); return true; };

  function phases(pj) {
    const D = pj.days; if (!D.length) return '';
    const idx = (re) => D.findIndex((o) => o.keys.some((k) => re.test(k)));
    const lastS = D.map((o) => o.keys.some((k) => /^s:/.test(k))).lastIndexOf(true), firstM = idx(/^m1:/);
    const ph = [];
    if (lastS >= 0) ph.push(['Học nền tảng', 0, lastS, 'Học hết các buổi còn lại của khóa']);
    const p2s = lastS + 1, p2e = firstM > 0 ? firstM - 1 : D.length - 1;
    if (p2e >= p2s) ph.push(['Luyện đề theo kỹ năng', p2s, p2e, 'Ưu tiên kỹ năng đang yếu']);
    if (firstM >= 0) ph.push(['Thi thử, nước rút', Math.max(firstM, p2s > firstM ? p2s : firstM), D.length - 1, 'Thi thử đủ 4 kỹ năng, xem nhận xét thời gian']);
    if (!ph.length) return '';
    return `<div class="pl-ph">${ph.map((p, i) => `<div style="flex:${Math.max(1, p[2] - p[1] + 1)}" class="ph${i}"><i></i><b>${p[0]}</b><small>${short(D[p[1]].d)} – ${short(D[p[2]].d)}</small><small>${p[3]}</small></div>`).join('')}</div>`;
  }

  function settings(first) {
    const p = prof(), pl = P();
    return `<section class="card pad stack" id="pl-set"><h2 style="font-size:18px">${first ? 'Lập lộ trình của bạn' : 'Cài đặt lộ trình'}</h2>
      <div class="form">
        <div class="field"><label for="pl-date">Ngày thi</label><input id="pl-date" type="date" data-pf="examDate" min="${A.today()}" value="${esc(p.examDate)}"></div>
        <div class="field"><label for="pl-target">Mục tiêu</label><select id="pl-target" data-pf="target">${['B1', 'B2', 'C1'].map((x) => `<option ${x === p.target ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
      </div>
      <div class="field"><span class="pl-lb">Thời gian học mỗi ngày</span><div class="seg" role="group" aria-label="Thời gian học mỗi ngày">${MINS.map((m) => `<button data-pmins="${m}" aria-pressed="${pl.mins === m}">${hm(m)}</button>`).join('')}</div></div>
      <div class="field"><span class="pl-lb">Ngày học trong tuần</span><div class="seg pl-wd" role="group" aria-label="Ngày học trong tuần">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<button data-pwd="${d}" aria-pressed="${pl.wd.includes(d)}">${DOW[d]}</button>`).join('')}</div></div></section>`;
  }

  A.views.plan = () => ({
    title: 'Lộ trình đến ngày thi',
    crumb: ['#/', 'Trang chủ'],
    html() {
      const days = A.examDays();
      if (days == null || days <= 0) {
        return `<section class="course-hero"><div><span class="tag t-red">${icon.clock(14)} Lộ trình</span><h2>Lộ trình đến ngày thi</h2><p>${days === 0 ? 'Hôm nay là ngày thi. Chúc bạn thi thật tốt! Sau kỳ thi, đặt ngày thi mới nếu bạn thi tiếp.' : days != null ? 'Ngày thi đã qua. Chọn ngày thi mới để lập lại lộ trình.' : 'Chọn ngày thi, mục tiêu và thời gian bạn học được mỗi ngày. App chia sẵn việc từng ngày đến hôm thi: học hết các buổi, luyện đề theo kỹ năng còn yếu, thi thử ở giai đoạn cuối. Bỏ lỡ hôm nào thì việc tự dồn sang các hôm sau.'}</p></div>${cam('hi', 96)}</section>${settings(true)}`;
      }
      const T = todayTasks(), pl = P(), td = parse(A.today());
      const pj = project(td), fut = project(addD(td, 1), pl.tasks);
      const n = T.filter(isDone).length, exam = parse(prof().examDate);
      const sesLeft = A.VSTEP_SESSIONS.filter((s) => !A.sessionStats(s).done).length, mkLeft = A.MOCKS.filter((x) => !x.secs && !tested(x.id)).length;
      const status = pj.over.length
        ? `<p class="pl-warn">${icon.bulb(15)} Lộ trình đang quá dày: còn <b>${pj.over.length} việc</b> không xếp kịp trước ngày thi. Tăng lên khoảng <b>${hm(Math.min(240, pj.need))}</b> mỗi ngày hoặc thêm ngày học trong tuần.</p>`
        : `<p class="pl-ok">${icon.check(15)} Kịp lộ trình với ${hm(pl.mins)} mỗi ngày, ${pl.wd.length} ngày một tuần.</p>`;
      const week = fut.days.slice(0, 7);
      const dayCard = (o) => `<li class="pl-day${o.rest ? ' rest' : ''}"><div class="pl-dh"><b>${short(o.d)}</b><small>${hm(o.keys.map(task).filter(Boolean).reduce((s, t) => s + t.mins, 0))}</small></div><ul>${o.keys.map(task).filter(Boolean).filter((t) => t.kind !== 'quick').map((t) => `<li><span class="pl-dot k-${t.kind}"></span>${esc(t.title)}</li>`).join('') || '<li class="muted">Luyện nhanh 5 phút</li>'}</ul></li>`;
      return `<section class="pl-hero card pad"><div class="pl-count big"><b>${days}</b><small>ngày đến ngày thi</small></div>
          <div class="pl-sum"><div class="eyebrow">Thi ngày ${full(exam)} · Mục tiêu ${esc(prof().target)}</div><h2>Còn ${sesLeft} buổi học, ${mkLeft} đề thi thử</h2>${status}</div>${cam(pj.over.length ? 'think' : 'happy', 84)}</section>
        ${phases(pj)}
        <section class="card pad stack"><div class="row"><div><div class="eyebrow">Hôm nay · ${short(td)}</div><h2 style="font-size:20px">${n === T.length ? 'Xong hết việc hôm nay rồi!' : `Việc hôm nay (${n}/${T.length})`}</h2></div>${n === T.length ? cam('happy', 48) : ''}</div>
          ${pl.wd.includes(td.getDay()) ? '' : '<p class="muted">Hôm nay là ngày nghỉ theo lịch của bạn. Làm Luyện nhanh 5 phút để giữ chuỗi ngày học nhé.</p>'}
          <ul class="pl-list">${T.map((t) => taskRow(t, true)).join('')}</ul>
          ${pl.miss ? `<p class="pl-miss">${icon.bulb(14)} Hôm trước còn ${pl.miss} việc chưa xong, app đã dồn sang các ngày tới.</p>` : ''}
          ${n === T.length && fut.days[0] ? `<p class="muted" style="font-size:14px">Còn sức? Làm trước việc của ${short(fut.days[0].d)}: <a href="${(task(fut.days[0].keys.find((k) => k !== 'q') || 'q') || {}).href}">${esc((task(fut.days[0].keys.find((k) => k !== 'q') || 'q') || {}).title || '')}</a></p>` : ''}</section>
        <section class="stack"><div class="sec-h"><h2>7 ngày học tới</h2></div>${week.length ? `<ul class="pl-week">${week.map(dayCard).join('')}</ul>` : '<p class="muted">Không còn ngày học nào trước ngày thi.</p>'}</section>
        ${fut.days.length > 7 ? `<details class="card pad pl-all"><summary><b>Xem toàn bộ lộ trình (${fut.days.length} ngày học)</b></summary><ul class="pl-week">${fut.days.slice(7).map(dayCard).join('')}</ul></details>` : ''}
        ${settings(false)}`;
    },
    onClick(b) {
      if (A.planClick(b)) return true;
      const pl = P();
      if (b.dataset.pmins) { pl.mins = +b.dataset.pmins; store.save(); return true; }
      if (b.dataset.pwd) { const d = +b.dataset.pwd; if (pl.wd.includes(d)) { if (pl.wd.length > 1) pl.wd = pl.wd.filter((x) => x !== d); else A.toast('Cần ít nhất 1 ngày học'); } else pl.wd = pl.wd.concat(d).sort(); store.save(); return true; }
    },
    onChange(e) {
      const f = e.target.dataset && e.target.dataset.pf; if (!f) return;
      prof()[f] = e.target.value; store.save(); A.toast('Đã cập nhật lộ trình'); return true;
    }
  });
})(window.App);

;/* src/js/views/lesson.js */
/* =========================================================
   Trang học một buổi (bố cục theo bản phác thảo trên canvas):
   - Trái: 5 phần của buổi + Tự đánh giá
   - Trên: ô tiến trình của mọi trang trong buổi
   - Giữa: thẻ bài tập kiểu Duolingo (thanh tiến độ, combo, tim, Bé Cam)
   - Dưới: Mẹo và Đáp án có giải thích
   Mỗi trang chỉ có MỘT tương tác, bấm Tiếp tục đến hết buổi.
   ========================================================= */
(function (A) {
  const { esc, norm, icon, cam, store } = A;
  const KIND = {
    mc: ['Chọn đáp án', 't-pur'], order: ['Ghép câu', 't-blu'], match: ['Nối cặp', 't-amb'], type: ['Gõ đáp án', 't-grn'],
    cards: ['Flashcard', 't-red'], theory: ['Lý thuyết', 't-red'], dialogue: ['Lời thoại', 't-blu'], speak: ['Speaking', 't-red'], write: ['Writing', 't-amb']
  };
  const RIGHT = ['Đỉnh của chóp!', 'Ủa giỏi vậy trời?', 'Não to thật sự!', 'Chuẩn không cần chỉnh!', 'Ai cho bạn giỏi vậy?'];
  const WRONG = ['Ối dồi ôi, trật lất!', 'Toang nhẹ rồi bạn ơi', 'Sai mà vẫn duyên ghê', 'Não vừa đi uống trà sữa', 'Suýt đúng… xa lắm'];
  const RANKS = [
    [0.9, 'Thánh Bắt Chuyện', 'Gặp ai cũng nói chuyện được, kể cả giám khảo VSTEP.'],
    [0.6, 'Cao Thủ Small Talk', 'Đủ trình qua Part 1, cố thêm chút là lên B2.'],
    [0.3, 'Tập Sự Hướng Ngoại', 'Nói được “Hello”, sau đó thì… im lặng đáng yêu.'],
    [0, 'Chiến Thần Im Lặng', 'Không sao, ai cũng từng đứng hình. Làm lại phát nữa!']
  ];
  const TROPHY = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v5M8 21h8"/></svg>';
  const X = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
  const PREV = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  const HEART = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.4 3.3 5 6.7 5c2 0 3.6 1.1 4.3 2.6h2C13.7 6.1 15.3 5 17.3 5c3.4 0 5.5 3.4 4.2 6.7C19.5 16.4 12 21 12 21z"/></svg>';

  A.views = A.views || {};
  A.views.lesson = function (sid) {
    const S = A.findSession(sid);
    if (!S) return A.views.notFound();
    const L = store.lesson(sid);
    if (!L.parts || Array.isArray(L.parts)) L.parts = {};
    if (L.part == null) L.part = 0;
    L.self = L.self || {}; L.notes = L.notes || [];
    const NP = S.parts.length;
    const PS = (pi) => (L.parts[pi] = L.parts[pi] || { qi: 0, res: {}, hearts: 5, streak: 0, best: 0, xp: 0, done: false });
    let G, ansKey = null, timer = null, rec = null;
    const fresh = () => ({ picked: null, sel: [], typed: '', l: null, r: null, matched: [], miss: 0, flash: null, flipped: [], checked: false, gain: 0, pop: false, playing: false, showScript: false, spoke: false, time: null, running: false, audioURL: null, checks: {}, text: '' });
    G = fresh();
    const part = () => S.parts[L.part];
    const page = () => part().pages[PS(L.part).qi];
    const stopAll = () => { if (timer) { clearInterval(timer); timer = null; } A.tts.stop(); if (rec && rec.state === 'recording') rec.stop(); };

    /* ---------- tiến độ chung ---------- */
    const flat = A.flatPages(S);
    const answered = () => flat.filter((f) => PS(f.pi).res[f.gi] != null).length;
    const pctAll = () => Math.round(answered() / flat.length * 100);

    function topbar() {
      const p = pctAll();
      return `<header class="l-top">
        <div class="l"><a class="ib" href="#/course/vstep-b1" aria-label="Quay lại khóa VSTEP B1">${icon.back()}</a><h1>Buổi ${S.no} - ${esc(S.title)}</h1></div>
        <div class="row" style="gap:12px">${(() => { const h = A.notesHas(S); return h.vocab || h.grammar ? `<button class="btn btn-sm b-o l-notes" data-notes="${S.id}:${h.vocab ? 'vocab' : 'grammar'}" aria-haspopup="dialog" aria-label="Mở ${h.vocab && h.grammar ? 'sổ tay' : h.vocab ? 'sổ từ vựng' : 'sổ ngữ pháp'}">${h.vocab ? icon.cards(16) : icon.book(16)}<span>${h.vocab && h.grammar ? 'Sổ tay' : h.vocab ? 'Sổ từ vựng' : 'Sổ ngữ pháp'}</span></button>` : ''; })()}<div class="ring" style="--p:${p}"><span>${p}%</span></div><span style="font-size:15px;font-weight:500;color:var(--mute)">${answered()}/${flat.length} hoạt động đã làm</span></div>
      </header>`;
    }
    /* Mở khóa: phần sau chỉ mở khi phần trước đạt ≥ 90% số trang đúng */
    const PASS = 0.9;
    const scoreOf = (pi) => { const ps = PS(pi), T = S.parts[pi].pages.length; return Object.values(ps.res).filter(Boolean).length / T; };
    const unlocked = (pi) => !!store.get().unlockAll || pi === 0 || scoreOf(pi - 1) >= PASS;
    /* Sidebar dạng cây: các buổi › từng phần › thanh tiến trình chia theo trang */
    const openSes = new Set([sid]);
    let navOpen = false;
    const lessonOf = (s) => (s.id === sid ? L : store.get().lessons[s.id] || {});
    const resOf = (s, pi) => (((lessonOf(s).parts || {})[pi]) || { res: {} }).res;
    const scoreS = (s, pi) => Object.values(resOf(s, pi)).filter(Boolean).length / s.parts[pi].pages.length;
    const partOpen = (s, si, pi) => A.sessionUnlocked(si) && (!!store.get().unlockAll || pi === 0 || scoreS(s, pi - 1) >= PASS);
    function segs(s, pi, open) {
      const res = resOf(s, pi), cur = s.id === sid && pi === L.part ? PS(pi).qi : -1;
      return `<span class="segs" aria-hidden="true">${s.parts[pi].pages.map((_, gi) => `<i class="${!open ? '' : gi === cur ? 'cur' : res[gi] === true ? 'ok' : res[gi] === false ? 'no' : ''}"></i>`).join('')}</span>`;
    }
    function partRow(s, si, pi) {
      const p = s.parts[pi], open = partOpen(s, si, pi), res = resOf(s, pi), n = p.pages.length;
      const d = Object.keys(res).length, pct = Math.round(scoreS(s, pi) * 100), passed = pct >= 90;
      const cur = s.id === sid && pi === L.part;
      const state = !open ? 'locked' : passed ? 'passed' : d ? 'doing' : 'new';
      const dot = !open ? icon.lock(14) : passed ? icon.check(16) : pi + 1;
      const ok = Object.values(res).filter(Boolean).length;
      const meta = !open ? `${icon.lock(12)} Cần đạt 90% phần ${pi}` : passed ? `Đã đạt ${pct}%` : d ? `Đã làm ${d}/${n} · đúng ${ok}/${n}` : `${n} hoạt động · ${p.mins} phút`;
      const attr = s.id === sid ? `data-part="${pi}"` : `data-goto="${s.id}:${pi}"`;
      return `<button class="l-item st-${state}" ${attr} aria-current="${cur ? 'page' : 'false'}" ${open ? '' : 'aria-disabled="true"'} aria-label="Buổi ${s.no}, phần ${pi + 1}: ${esc(p.name)}. ${open ? (d + ' trên ' + n + ' hoạt động đã làm') : 'Đang khóa'}">
        <span class="dot">${dot}</span>
        <span class="l-tx"><span class="part-k">Phần ${pi + 1} <em class="ptype pt-${p.key}">${esc(p.name)}</em></span><span class="t"><b>${esc(p.title)}</b></span>${segs(s, pi, open)}<span class="m">${meta}</span></span></button>`;
    }
    function nav() {
      const sesHtml = A.VSTEP_SESSIONS.map((s, si) => {
        const open = A.sessionUnlocked(si), st = A.sessionStats(s), pct = Math.round(st.pct * 100), exp = openSes.has(s.id) && open;
        const state = !open ? 'locked' : pct >= 90 ? 'passed' : st.started ? 'doing' : 'new';
        const total = s.parts.reduce((x, p) => x + p.pages.length, 0);
        const selfOpen = s.id === sid ? unlocked(NP) : false;
        return `<div class="ses${exp ? ' open' : ''}${s.id === sid ? ' here' : ''}">
          <button class="ses-h st-${state}" data-ses="${s.id}" aria-expanded="${exp}" ${open ? '' : 'aria-disabled="true"'}>
            <span class="pring ${state}" style="--p:${open ? pct : 0}"><span>${!open ? icon.lock(14) : state === 'passed' ? icon.check(16) : pct + '%'}</span></span>
            <span class="l-tx"><span class="k">Buổi ${s.no}${s.id === sid ? ' <em class="now-pill">Đang học</em>' : ''}</span><span class="t">${esc(s.title)}</span><span class="m">${s.parts.length} phần · ${total} hoạt động · ${s.mins} phút</span></span>
            <span class="chev">${open ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>' : ''}</span></button>
          ${exp ? `<div class="parts">${s.parts.map((_, pi) => partRow(s, si, pi)).join('')}
            ${s.id === sid ? `<button class="l-item st-${L.done ? 'passed' : selfOpen ? 'new' : 'locked'}" data-part="${NP}" aria-current="${L.part === NP ? 'page' : 'false'}" ${selfOpen ? '' : 'aria-disabled="true"'}><span class="dot">${!selfOpen ? icon.lock(14) : L.done ? icon.check(16) : icon.pen(14)}</span><span class="l-tx"><span class="t"><b>Tự đánh giá</b> · cuối buổi</span><span class="m">${!selfOpen ? icon.lock(12) + ' Cần đạt 90% phần ' + NP : L.done ? 'Đã hoàn thành' : 'Sẵn sàng'}</span></span></button>` : ''}</div>` : ''}
        </div>`;
      }).join('');
      const up = A.VSTEP_UPCOMING.slice(0, 3).map((u) => `<div class="ses"><div class="ses-h st-locked" aria-disabled="true"><span class="pring locked"><span>${icon.lock(14)}</span></span><span class="l-tx"><span class="k">Buổi ${u.no} · Đang cập nhật</span><span class="t">${esc(u.title)}</span><span class="m">${esc(u.focus)}</span></span></div></div>`).join('') + (A.VSTEP_UPCOMING.length > 3 ? `<a class="l-more" href="#/course/vstep-b1">+ ${A.VSTEP_UPCOMING.length - 3} buổi nữa đang cập nhật · xem lộ trình</a>` : '');
      const curName = L.part === NP ? 'Tự đánh giá' : `Phần ${L.part + 1}: ${part().name}`;
      return `<nav class="l-nav${navOpen ? ' show' : ''}" aria-label="Nội dung khóa học">
        <div class="l-grip" role="separator" aria-orientation="vertical" aria-valuenow="320" aria-valuemin="0" aria-valuemax="560" tabindex="0" aria-label="Kéo để đổi độ rộng mục lục, bấm đúp để thu gọn hoặc mở ra" title="Kéo để đổi độ rộng · bấm đúp để thu gọn/mở"><i></i></div>
        <button class="l-toggle" data-act="navtoggle" aria-expanded="${navOpen}"><span><span class="k">Buổi ${S.no} › ${esc(curName)}</span><b>Nội dung khóa học</b></span><span class="chev"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></span></button>
        <div class="l-panel">
          <div class="h"><div class="l-hd"><b>Khóa VSTEP B1</b><button class="switch" role="switch" data-act="unlockall" aria-checked="${!!store.get().unlockAll}" title="Mở khóa toàn bộ các buổi và phần"><span class="sw-l">Mở khóa toàn bộ</span><span class="sw" aria-hidden="true"><i></i></span></button></div><small>${A.VSTEP_SESSIONS.length + A.VSTEP_UPCOMING.length} buổi · ${A.VSTEP_SESSIONS.length} buổi đang mở</small>
            <div class="legend" style="margin-top:10px"><span><i style="background:var(--red)"></i>Đang làm</span><span><i style="background:var(--grn)"></i>Đúng</span><span><i style="background:#F4A6AC"></i>Sai</span><span><i style="background:var(--soft);border:1px solid var(--line2)"></i>Chưa làm</span></div></div>
          ${sesHtml}${up}
          <p class="l-rule">${icon.lock(13)} ${store.get().unlockAll ? 'Đang mở khóa toàn bộ. Tắt nút gạt để học theo thứ tự (cần đạt 90%).' : 'Phần và buổi sau mở khi phần/buổi trước đúng từ 90%.'}</p>
        </div>
      </nav>`;
    }
    function squares() {
      if (L.part === NP) return '';
      const p = part(), ps = PS(L.part), T = p.pages.length;
      const stOf = (gi) => gi === ps.qi ? 'cur' : ps.res[gi] === true ? 'ok' : ps.res[gi] === false ? 'no' : '';
      const sq = (gi) => {
        const r = ps.res[gi], st = r === true ? 'đã làm đúng' : r === false ? 'sai' : 'chưa làm';
        return `<button class="sq ${stOf(gi)}" data-jump="${L.part}:${gi}" aria-label="Hoạt động ${gi + 1}, ${st}" aria-current="${gi === ps.qi ? 'step' : 'false'}">${gi + 1}</button>`;
      };
      /* Nhiều trang: hiện trang đầu, cuối và quanh trang đang làm, phần giữa rút gọn bằng "…" */
      const W = T <= 10 ? null : new Set([0, T - 1, ps.qi - 2, ps.qi - 1, ps.qi, ps.qi + 1, ps.qi + 2].filter((x) => x >= 0 && x < T));
      let out = '', gap = false;
      for (let gi = 0; gi < T; gi++) {
        if (W && !W.has(gi)) { if (!gap) { out += '<span class="sq-gap" aria-hidden="true">…</span>'; gap = true; } continue; }
        gap = false; out += sq(gi);
      }
      const strip = W ? `<div class="sq-strip" aria-hidden="true">${p.pages.map((_, gi) => `<i class="${stOf(gi)}"></i>`).join('')}</div>` : '';
      return `<section class="card prog-card" aria-label="Tiến trình phần đang học">
        <div class="prog-h"><span class="prog-k"><span class="tag up">Buổi ${S.no} · Phần ${L.part + 1}</span><em class="ptype pt-${p.key}">${esc(p.name)}</em><span class="muted">${T} hoạt động · 5 tim</span></span><b>${esc(p.title)}</b></div>
        <div class="sq-wrap"><div class="squares">${out}</div>${strip}</div>
      </section>`;
    }

    /* ---------- nội dung từng loại trang ---------- */
    function canCheck(q) {
      switch (q.kind) {
        case 'mc': case 'theory': case 'dialogue': return G.picked != null;
        case 'order': return G.sel.length > 0;
        case 'type': return G.typed.trim().length > 0;
        case 'cards': return G.flipped.length === q.items.length;
        case 'speak': return G.spoke;
        case 'write': return A.words(G.text) >= Math.min(40, q.min || 40);
        default: return false;
      }
    }
    function checkLabel(q) {
      if (q.kind === 'match') return 'Nối hết các cặp';
      if (q.kind === 'cards') return G.flipped.length === q.items.length ? 'Đã xem hết' : `Lật ${q.items.length - G.flipped.length} thẻ nữa`;
      if (q.kind === 'speak') return 'Xong, xem bài mẫu';
      if (q.kind === 'write') return 'Nộp bài';
      return 'Kiểm tra';
    }
    function opts(q) {
      const c = G.checked;
      return `<div class="opts">${q.opts.map((t, i) => {
        let k = ''; if (c && i === q.a) k = 'good'; else if (c && i === G.picked) k = 'bad'; else if (!c && i === G.picked) k = 'sel';
        return `<button class="opt ${k}" data-pick="${i}" ${c ? 'disabled' : ''}><span class="key">${'ABCD'[i]}</span><span>${esc(t)}</span></button>`;
      }).join('')}</div>`;
    }
    function audioBox(text, label) {
      return `<div class="audio"><button class="play${G.playing ? ' on' : ''}" data-act="play" aria-label="${G.playing ? 'Dừng' : 'Nghe'}">${G.playing ? icon.stop() : icon.play()}</button>
        <div class="meta"><b>${esc(label)}</b>${A.tts.ok ? 'Bấm để nghe. Có thể nghe lại nhiều lần khi luyện, đi thi chỉ được nghe một lần.' : 'Trình duyệt chưa hỗ trợ đọc to, hãy bấm Xem lời thoại.'}</div>
        <button class="btn btn-sm b-o" data-act="script">${G.showScript ? 'Ẩn lời thoại' : 'Xem lời thoại'}</button></div>
        ${G.showScript ? `<div class="transcript">${esc(text)}</div>` : ''}`;
    }
    function body(q) {
      const c = G.checked;
      if (q.kind === 'mc') {
        let pre = '';
        if (q.passage) pre += `<div class="passage" tabindex="0"><h4>${esc(q.passage.title)}</h4>${q.passage.text.map((t) => `<p>${esc(t)}</p>`).join('')}</div>`;
        if (q.audio) pre += audioBox(q.audio, 'Đoạn ghi âm');
        return `<div class="q-body${q.passage ? ' has-side' : ''}">${q.passage ? `<div>${pre}</div><div class="stack">${opts(q)}</div>` : pre + opts(q)}</div>`;
      }
      if (q.kind === 'theory') {
        return `<div class="q-body has-side"><div class="theory-box"><h4>${esc(q.title)}</h4><div class="table-wrap"><table class="format"><thead><tr>${q.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${q.rows.map((r) => `<tr>${r.map((x, i) => `<td>${q.head[0] === 'Sai' && i === 0 ? `<s style="color:var(--bad)">${esc(x)}</s>` : i === 0 ? `<b>${esc(x)}</b>` : esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${q.note ? `<div class="note">${esc(q.note)}</div>` : ''}</div>
          <div class="stack"><div class="check-h">Kiểm tra nhanh: ${esc(q.p)}</div>${opts(q)}</div></div>`;
      }
      if (q.kind === 'dialogue') {
        const all = q.lines.map((l) => l[0] + ': ' + l[1]).join(' ');
        return `<div class="q-body has-side"><div class="stack">${audioBox(all, 'Lời thoại ' + q.lines.length + ' lượt')}
          <div class="dlg">${q.lines.map((l) => `<p><b>${esc(l[0])}:</b> ${esc(l[1])}</p>`).join('')}</div></div>
          <div class="stack"><div class="check-h">${esc(q.p)}</div>${opts(q)}</div></div>`;
      }
      if (q.kind === 'cards') {
        return `<div class="q-body"><div class="flash">${q.items.map((w, i) => {
          const on = G.flipped.includes(i), art = A.wordArt(w[0], 'Buổi ' + S.no);
          return `<button class="fc fc-art${art.own ? '' : ' fc-topic'}${on ? ' on' : ''}" ${A.cardBg(art)} data-flip="${i}" aria-pressed="${on}"><em class="fc-pic" aria-hidden="true">${art.pic}</em><b>${esc(w[0])}</b><i>${esc(w[2])}</i><span>${on ? esc(w[1]) : 'Bấm để xem nghĩa'}</span></button>`;
        }).join('')}</div></div>`;
      }
      if (q.kind === 'order') {
        const ok = c && G.res === true;
        return `<div class="q-body"><div class="line" aria-label="Câu bạn ghép">${G.sel.map((bi, p) => `<button class="tile ${c ? (ok ? 'good' : 'bad') : ''}" data-rm="${p}" ${c ? 'disabled' : ''}>${esc(q.bank[bi])}</button>`).join('') || '<span class="muted" style="font-size:14px">Bấm các ô chữ bên dưới…</span>'}</div>
          <div class="bank">${q.bank.map((t, bi) => { const u = G.sel.includes(bi); return `<button class="tile ${u ? 'ghost' : ''}" data-add="${bi}" ${u || c ? 'disabled' : ''}>${esc(t)}</button>`; }).join('')}</div></div>`;
      }
      if (q.kind === 'match') {
        const cell = (i, side, t) => {
          const d = G.matched.includes(i), s = side === 'L' ? G.l === i : G.r === i, b = G.flash && (side === 'L' ? G.flash[0] === i : G.flash[1] === i);
          return `<button class="tile wide ${d ? 'good' : b ? 'bad' : s ? 'sel' : ''}" data-m="${side}${i}" ${d || c ? 'disabled' : ''}>${esc(t)}</button>`;
        };
        return `<div class="q-body match"><div>${q.pairs.map((p, i) => cell(i, 'L', p[0])).join('')}</div><div>${q.ro.map((i) => cell(i, 'R', q.pairs[i][1])).join('')}</div></div>`;
      }
      if (q.kind === 'type') {
        const ok = c && G.res === true;
        return `<div class="q-body"><label for="ans" class="muted" style="font-size:13px">Gõ câu trả lời của bạn</label><input id="ans" class="inp ${c ? (ok ? 'good' : 'bad') : ''}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Nhập đáp án…" value="${esc(G.typed)}" ${c ? 'disabled' : ''}></div>`;
      }
      if (q.kind === 'speak') {
        const lim = q.lim || 30, time = G.time == null ? lim : G.time;
        return `<div class="q-body"><div class="ask"><span class="bub">${icon.chat()}</span><span class="who">Giám khảo hỏi</span><div class="say">“${esc(q.q)}”</div></div>
          <div><span class="pill">Nói trong ${A.fmt(lim)}</span></div>
          <div class="rec"><button class="btn btn-sm ${G.running ? 'b-dark' : 'b-r'}" data-act="rec" ${c ? 'disabled' : ''}>${icon.mic()} ${G.running ? 'Dừng' : time <= 0 ? 'Nói lại' : time < lim ? 'Tiếp tục' : 'Bắt đầu nói'}</button>
            <span class="hint">${G.running ? 'Đang tính giờ, nói to câu trả lời của bạn…' : time <= 0 ? 'Hết giờ! Tự chấm bên dưới rồi bấm Xong.' : 'Bấm để bắt đầu tính giờ và nói to câu trả lời.'}</span>
            <span class="clock ${G.running && time <= 5 ? 'low' : ''}" id="clock" role="timer">${A.fmt(time)}</span>
            ${G.audioURL ? `<audio controls src="${G.audioURL}"></audio>` : ''}</div>
          <div class="checks"><span>Tự chấm:</span>${(q.checks || []).map((l, i) => `<button class="ck" data-ck="${i}" aria-pressed="${!!G.checks[i]}">${G.checks[i] ? icon.check(16) : icon.circle(16)} ${esc(l)}</button>`).join('')}</div></div>`;
      }
      if (q.kind === 'write') {
        const n = A.words(G.text);
        return `<div class="q-body"><div class="prompt-box">${esc(q.prompt)}</div>
          <label for="essay" class="vh">Bài viết của bạn</label>
          <textarea id="essay" class="write" placeholder="Viết email của bạn ở đây…" ${c ? 'disabled' : ''}>${esc(G.text)}</textarea>
          <div class="row"><span class="wc ${n >= q.min ? 'ok' : ''}" id="wc">${n} / ${q.min} từ</span><span class="muted" style="font-size:13px">Viết ít nhất 40 từ để nộp bài, đề yêu cầu khoảng ${q.min} từ.</span></div>
          <div class="checks"><span>Tự chấm:</span>${(q.checks || []).map((l, i) => `<button class="ck" data-ck="${i}" aria-pressed="${!!G.checks[i]}">${G.checks[i] ? icon.check(16) : icon.circle(16)} ${esc(l)}</button>`).join('')}</div></div>`;
      }
      return '';
    }
    function answerText(q) {
      if (q.kind === 'mc' || q.kind === 'theory' || q.kind === 'dialogue') return q.opts[q.a];
      if (q.kind === 'match') return 'các cặp màu xanh ở trên';
      return q.a || '';
    }
    function footer(q, ps) {
      const c = G.checked;
      if (!c) {
        const can = canCheck(q);
        return `<div class="foot row"><button class="btn b-o" data-act="next">Bỏ qua</button>${q.kind === 'match' ? `<button class="btn b-x" disabled>${checkLabel(q)}</button>` : `<button class="btn ${can ? 'b-g' : 'b-x'}" data-act="check" ${can ? '' : 'disabled'}>${checkLabel(q)}</button>`}</div>`;
      }
      const soft = ['cards', 'speak', 'write'].includes(q.kind);
      if (G.res === true) {
        const combo = ps.streak >= 3 && !soft;
        const msg = soft ? ({ cards: 'Xem hết thẻ rồi!', speak: 'Nói xong rồi, giỏi lắm!', write: 'Đã nộp bài!' }[q.kind]) : A.line('ok', ps.qi);
        const extra = q.kind === 'speak' ? `<p><b>Bài mẫu:</b> ${esc(q.sample)}</p>` : q.kind === 'write' ? `<p>Bạn viết ${A.words(G.text)} từ. Mở mục Đáp án bên dưới để so với bài mẫu.</p>` : q.kind === 'cards' ? '<p>Giờ làm bài tập để nhớ lâu hơn nhé.</p>' : `<p>${esc(q.ex)}</p>`;
        return `<div class="fb-bar ok"><div class="m">${cam(combo ? 'combo' : 'ok')}<div><strong>${msg}<span class="xp-pill" style="background:var(--grn)">+${G.gain} XP</span></strong>${combo ? `<p style="color:var(--org);font-weight:700">${A.line('combo', ps.streak, ps.streak)}</p>` : ''}${extra}</div></div><button class="btn b-g" data-act="next">Tiếp tục</button></div>`;
      }
      const ans = q.kind === 'match' ? `Bạn nối sai ${G.miss} lần, lần sau nối một phát ăn ngay nhé.` : esc(q.ex);
      return `<div class="fb-bar no"><div class="m">${cam('sad')}<div><strong>${A.line('no', ps.qi)}<span class="xp-pill" style="background:#E03131">−1 tim</span></strong><p>Đáp án đúng: <b>${esc(answerText(q))}</b>. ${ans}</p><p class="bd-tease">${A.line('tease', ps.qi + 1)}</p></div></div><button class="btn b-r" data-act="next">Tiếp tục</button></div>`;
    }
    function quiz() {
      const p = part(), ps = PS(L.part), T = p.pages.length;
      const head = '';
      if (ps.hearts <= 0 && !G.checked) {
        return head + `<div class="card quiz"><div class="end">${cam('cry', 96)}<h3>Hết sạch tim rồi!</h3><p class="muted" style="max-width:420px">${A.buddyName()}: ${A.line('cry', 0)}</p><div class="chips"><button class="btn b-r" data-act="refill">Hồi 5 tim</button><button class="btn b-o" data-act="restart">Chơi lại từ đầu</button></div></div></div>`;
      }
      if (ps.qi >= T) {
        const score = Object.values(ps.res).filter(Boolean).length, r = score / T;
        const rk = RANKS.find((x) => r >= x[0]);
        const last = L.part === NP - 1, pass = r >= PASS, need = Math.ceil(PASS * T), wrongs = wrongOf(ps, T);
        return head + `<div class="card quiz"><div class="end">${cam(pass ? 'win' : 'sad', 96)}<div class="eyebrow" style="color:var(--org)">${TROPHY.replace('width="40" height="40"', 'width="16" height="16"')} Danh hiệu mới</div><h3>${rk[1]}</h3><p class="muted">${rk[2]}</p><div class="bd-say end-say"><p>${A.buddyName()}: ${A.line(pass ? 'win' : 'meh', score)}</p></div>
          <div class="chips"><span style="color:#9A5B00;background:#FFF4E0">+${ps.xp} XP</span><span style="color:#C2410C;background:#FFE8DC">Combo cao nhất: ${ps.best}</span></div>
          <p>Bạn làm đúng <b>${score}/${T}</b> hoạt động.</p><div class="bar" style="width:min(100%,480px);height:16px"><i style="width:${Math.round(r * 100)}%"></i></div>
          <div class="chips" style="margin-top:8px"><button class="btn b-o" data-act="prev">‹ Xem lại câu cuối</button>${wrongs.length ? `<button class="btn b-r" data-act="redo">${icon.redo(16)} Làm lại ${wrongs.length} câu sai</button>` : ''}<button class="btn b-o" data-act="restart">Làm lại cả phần</button>${pass ? `<button class="btn b-r" data-act="nextpart">${last ? 'Tự đánh giá →' : 'Học bước tiếp →'}</button>` : `<button class="btn b-x" disabled>${icon.lock(16)} ${last ? 'Tự đánh giá' : 'Phần tiếp'} đang khóa</button>`}</div>
          ${pass ? '' : `<p class="lock-msg">${icon.lock(14)} Cần đúng ít nhất <b>${need}/${T}</b> hoạt động để mở ${last ? 'Tự đánh giá' : 'phần tiếp theo'}${need === T ? ' (mốc mở khóa là đúng từ 90%, phần này có ' + T + ' hoạt động nên cần đúng hết)' : ' (mốc mở khóa là đúng từ 90%)'}. Bấm <b>Làm lại câu sai</b> để chỉ làm lại những trang chưa đúng.</p>`}</div></div>`;
      }
      const q = page(), pct = Math.round(Object.keys(ps.res).length / T * 100);
      const label = q.type || KIND[q.kind][0];
      const prompt = q.kind === 'cards' ? q.instr : q.kind === 'theory' ? q.instr : q.kind === 'dialogue' ? q.instr : q.kind === 'speak' || q.kind === 'write' ? q.instr : q.p;
      const sub = ['mc', 'type', 'order', 'match'].includes(q.kind) && q.instr && q.instr !== q.p ? `<p class="q-sub">${esc(q.instr)}</p>` : '';
      return head + `<div class="card quiz">
        <div class="qtop"><button class="nav" data-act="restart" aria-label="Làm lại phần này từ đầu" style="border:0">${X}</button>
          <div class="bar big" role="progressbar" aria-label="Tiến trình phần" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
          <span class="stat">${ps.qi + 1}/${T}</span>
          <span class="stat ${G.pop ? 'pop' : ''}" style="color:var(--org)">${icon.flame()}<span class="vh">Chuỗi đúng</span>${ps.streak}</span>
          <span class="stat" style="color:#E03131">${HEART}<span class="vh">Số tim</span>${ps.hearts}</span>
          <button class="nav" data-act="prev" aria-label="Hoạt động trước" ${ps.qi === 0 ? 'disabled' : ''}>${PREV}</button>
          <button class="nav" data-act="next" aria-label="Hoạt động tiếp theo">${icon.next()}</button></div>
        <div class="qb"><div class="row" style="align-items:flex-start"><span class="tag up ${KIND[q.kind][1]}">${esc(label)}</span>${ps.redo && ps.redo.includes(ps.qi) ? `<span class="tag t-amb">Làm lại câu sai ${ps.redo.indexOf(ps.qi) + 1}/${ps.redo.length}</span>` : ''}<div class="qb-acts">${A.askBtn('data-act="askteacher"')}${A.reportBtn({ where: `Buổi ${S.no} · Phần ${L.part + 1} (${part().name}) · Hoạt động ${ps.qi + 1}`, key: 'VSTEP_SESSIONS', path: [A.VSTEP_SESSIONS.indexOf(S), 'parts', L.part, 'pages', ps.qi] })}</div></div>
          <h3>${esc(prompt)}</h3>${G.checked ? '' : A.buddySay('think', ps.qi + L.part)}${sub}${q.s ? `<div class="sent">${esc(q.s)}</div>` : ''}
          ${q.pic && A.art[q.pic] ? `<div class="pic"><div>${A.art[q.pic]()}</div></div>` : ''}
          ${q.kind === 'mc' && (q.passage || q.audio) ? '' : ''}</div>
        ${body(q)}
        ${footer(q, ps)}
      </div>`;
    }
    function helpers() {
      const p = part(), qi = PS(L.part).qi, showAns = ansKey === L.part + ':' + qi;
      const items = [p.pages[qi]].filter(Boolean).map((q) => { const i = qi;
        let head = 'Hoạt động ' + (i + 1) + ': ', bodyT = q.ex || '';
        if (q.kind === 'cards') { head += 'Flashcard'; bodyT = q.items.map((w) => w[0] + ' = ' + w[1]).join(' · '); }
        else if (q.kind === 'speak') { head += 'Câu trả lời mẫu'; bodyT = q.sample; }
        else if (q.kind === 'write') { head += 'Bài mẫu'; bodyT = q.sample; }
        else if (q.kind === 'match') { head += 'Nối cặp'; bodyT = q.pairs.map((x) => x[0] + ' – ' + x[1]).join(' · '); }
        else if (q.kind === 'order' || q.kind === 'type') head += q.a;
        else head += 'ABCD'[q.a] + '. ' + q.opts[q.a];
        return `<div class="ans"><b>${esc(head)}</b><p style="white-space:pre-line">${esc(bodyT)}</p></div>`;
      }).join('');
      return `<section class="helpers" aria-label="Mẹo và đáp án">
        <div class="card"><div class="row" style="justify-content:flex-start"><span class="ico" style="background:var(--ambT);color:var(--amb);width:32px;height:32px;border-radius:10px">${icon.bulb()}</span><h3>Mẹo</h3></div>${p.tips.map((t) => `<div class="tip">${esc(t)}</div>`).join('')}</div>
        <div class="card"><div class="row"><div class="row" style="justify-content:flex-start"><span class="ico" style="background:var(--grnT);color:var(--grnI);width:32px;height:32px;border-radius:10px">${icon.check()}</span><h3>Đáp án có giải thích · Hoạt động ${qi + 1}</h3></div>
          <button class="btn btn-sm b-o" data-act="toggleans" aria-expanded="${showAns}">${showAns ? 'Ẩn đáp án' : 'Hiện đáp án'}</button></div>
          ${showAns ? `<div class="stack" style="gap:10px">${items}</div>` : '<p class="muted" style="font-size:14px">Làm xong hoạt động này rồi hãy mở đáp án để so nhé.</p>'}</div>
      </section>`;
    }
    function selfPage() {
      const tot = flat.length, right = flat.filter((f) => PS(f.pi).res[f.gi] === true).length;
      const xp = S.parts.reduce((s, _, i) => s + PS(i).xp, 0);
      return `<div class="exh"><span class="tag up" style="background:var(--pur);color:#fff">Cuối buổi</span><b>Tự đánh giá</b></div>
        <div class="card pad stack">
          <div class="chips" style="justify-content:flex-start"><span>Đúng ${right}/${tot} hoạt động</span><span style="color:#9A5B00;background:#FFF4E0">+${xp} XP trong buổi</span>${S.parts.map((p, i) => `<span class="${PS(i).done ? 't-grn' : ''}" style="${PS(i).done ? 'background:var(--grnT);color:var(--grnI)' : ''}">${i + 1}. ${esc(p.name)}</span>`).join('')}</div>
          <div class="table-wrap"><table class="format self"><thead><tr><th>Tôi có thể…</th><th>Chắc chắn</th><th>Chưa chắc</th><th>Nếu chưa chắc</th></tr></thead><tbody>
          ${S.self.map((r, i) => `<tr><td>${esc(r[0])}</td><td><button class="ck sm" data-self="${i}:1" aria-pressed="${L.self[i] === 1}" aria-label="Chắc chắn">${L.self[i] === 1 ? icon.check(16) : ''}</button></td><td><button class="ck sm" data-self="${i}:0" aria-pressed="${L.self[i] === 0}" aria-label="Chưa chắc">${L.self[i] === 0 ? icon.check(16) : ''}</button></td><td class="muted">${esc(r[1])}</td></tr>`).join('')}
          </tbody></table></div>
        </div>
        <div class="card pad stack ask-teacher"><b>Khi nào nên hỏi giáo viên?</b><p class="muted" style="font-size:14px">Khi phần VSTEP sai từ 3 câu trở lên sau khi đã đọc lại Grammar, hoặc khi đọc giải thích rồi vẫn chưa hiểu. Ghi lại câu và điều bạn thắc mắc để mang đến buổi học.</p>
          <label for="notes" class="vh">Ghi chú hỏi giáo viên</label><textarea id="notes" class="write" style="min-height:120px" placeholder="Ví dụ: Phần 4, hoạt động 3 – vì sao không dùng is working?">${esc(L.notes.join('\n'))}</textarea>
          <div class="row"><span class="muted" style="font-size:13px">Ghi chú được lưu trên máy này.</span><button class="btn b-r" data-act="finish">${L.done ? 'Đã hoàn thành buổi học ' + icon.check(16) : 'Hoàn thành buổi học'}</button></div></div>`;
    }

    /* ---------- hành động ---------- */
    function finish(right, gain) {
      const ps = PS(L.part), q = page();
      const soft = ['cards', 'speak', 'write'].includes(q.kind);
      ps.res[ps.qi] = right; G.checked = true; G.res = right;
      if (!soft) { ps.streak = right ? ps.streak + 1 : 0; ps.best = Math.max(ps.best, ps.streak); }
      G.gain = right ? (gain != null ? gain : 10 + (ps.streak >= 3 ? 5 : 0)) : 0;
      ps.xp += G.gain; store.addXP(G.gain);
      if (!right) ps.hearts = Math.max(0, ps.hearts - 1);
      G.pop = right && !soft; store.save();
      /* Cho bé ở góc phải phản ứng với tình huống đặc biệt */
      if (!soft && A.buddyEvent) {
        ps.wrongRun = right ? 0 : (ps.wrongRun || 0) + 1;
        if (!right && ps.hearts === 1) A.buddyEvent('lowHeart');
        else if (!right && ps.wrongRun >= 2) A.buddyEvent('wrongStreak');
        else if (right && ps.streak >= 5 && ps.streak % 5 === 0) A.buddyEvent('combo', { n: ps.streak });
      }
    }
    function check() {
      const q = page(); if (!q || G.checked || !canCheck(q)) return;
      stopAll(); G.running = false; G.playing = false;
      if (q.kind === 'mc' || q.kind === 'theory' || q.kind === 'dialogue') finish(G.picked === q.a);
      else if (q.kind === 'order') finish(norm(G.sel.map((i) => q.bank[i]).join(' ')) === norm(q.a));
      else if (q.kind === 'type') finish(q.acc.some((a) => norm(a) === norm(G.typed)));
      else if (q.kind === 'cards') finish(true, 5);
      else if (q.kind === 'speak') finish(true, 10 + Object.values(G.checks).filter(Boolean).length * 2);
      else if (q.kind === 'write') { L.writing = L.writing || {}; L.writing[L.part + ':' + PS(L.part).qi] = G.text; finish(true, 15 + Object.values(G.checks).filter(Boolean).length * 2); }
    }
    const wrongOf = (ps, T) => Array.from({ length: T }, (x, i) => i).filter((i) => ps.res[i] !== true);
    function go(i) {
      stopAll();
      const ps = PS(L.part), T = part().pages.length;
      ps.qi = Math.max(0, Math.min(T, i)); G = fresh();
      if (ps.qi >= T) { ps.done = true; }
      const q = page();
      if (q && q.kind === 'write') G.text = (L.writing || {})[L.part + ':' + ps.qi] || '';
      store.save();
    }
    function goPart(pi) {
      stopAll(); L.part = Math.max(0, Math.min(NP, pi)); G = fresh(); ansKey = null;
      if (L.part < NP) { const ps = PS(L.part); if (ps.qi >= part().pages.length && !ps.done) ps.qi = 0; }
      L.last = Date.now(); store.get().lastLesson = sid; store.save();
      const m = document.querySelector('.l-main'); if (m && m.getBoundingClientRect().top < 0) m.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    function toggleRec() {
      const q = page(), lim = q.lim || 30;
      if (G.running) { clearInterval(timer); timer = null; G.running = false; if (rec && rec.state === 'recording') rec.stop(); return; }
      if (G.time == null || G.time <= 0) G.time = lim;
      G.running = true; G.spoke = true;
      // Thử ghi âm (nếu trình duyệt cho phép micro); không được thì chỉ tính giờ
      if (navigator.mediaDevices && window.MediaRecorder && !rec) {
        navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
          if (!G.running) { stream.getTracks().forEach((t) => t.stop()); return; }
          const chunks = []; rec = new MediaRecorder(stream);
          rec.ondataavailable = (e) => chunks.push(e.data);
          rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); G.audioURL = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })); rec = null; draw(); };
          rec.start();
        }).catch(() => { /* không có quyền micro: vẫn tính giờ */ });
      }
      timer = setInterval(() => {
        G.time -= 1;
        const el = document.getElementById('clock');
        if (G.time <= 0) { clearInterval(timer); timer = null; G.running = false; G.time = 0; if (rec && rec.state === 'recording') rec.stop(); draw(); return; }
        if (el) { el.textContent = A.fmt(G.time); el.classList.toggle('low', G.time <= 5); }
      }, 1000);
    }

    let root;
    function draw() {
      if (!root) return;
      const y = window.scrollY;
      root.innerHTML = view();
      window.scrollTo(0, y);
      const a = document.getElementById('ans');
      if (a && !G.checked) { a.focus({ preventScroll: true }); a.setSelectionRange(a.value.length, a.value.length); }
    }
    function view() {
      const main = L.part === NP ? selfPage() : quiz() + (part() ? helpers() : '');
      return `<div class="lesson">${topbar()}<div class="l-body">${nav()}<main class="l-main" id="main"><div class="in">${squares()}${A.buddyChips()}${main}</div></main></div></div>`;
    }

    return {
      title: `Buổi ${S.no} - ${S.title}`,
      full: true,
      mount(el) { root = el; while (L.part > 0 && !unlocked(L.part)) L.part--; store.get().lastLesson = sid; store.save(); draw(); },
      unmount() { stopAll(); },
      onClick(b) {
        const d = b.dataset;
        if (d.act === 'navtoggle') { navOpen = !navOpen; return draw(); }
        if (d.act === 'unlockall') { const st = store.get(); st.unlockAll = !st.unlockAll; store.save(); A.toast(st.unlockAll ? 'Đã mở khóa toàn bộ buổi và phần' : 'Đã bật lại khóa: cần đạt 90% để mở phần sau'); if (!st.unlockAll) { while (L.part > 0 && !unlocked(L.part)) L.part--; G = fresh(); } return draw(); }
        if (d.ses) { const si = A.VSTEP_SESSIONS.findIndex((x) => x.id === d.ses); if (!A.sessionUnlocked(si)) return A.toast(`Buổi này đang khóa. Hãy đạt từ 90% ở Buổi ${si} trước nhé.`); if (openSes.has(d.ses)) openSes.delete(d.ses); else openSes.add(d.ses); return draw(); }
        if (d.goto) { const [gs, gp] = d.goto.split(':'); const os = A.findSession(gs), si = A.VSTEP_SESSIONS.indexOf(os); if (!partOpen(os, si, +gp)) return A.toast('Phần này đang khóa.'); store.lesson(gs).part = +gp; store.save(); location.hash = '#/learn/' + gs; return; }
        const lockedMsg = (pi) => A.toast(`Phần này đang khóa. Hãy đạt từ 90% ở phần ${pi} trước nhé.`);
        if (d.part != null) { if (!unlocked(+d.part)) return lockedMsg(+d.part); goPart(+d.part); navOpen = false; return draw(); }
        if (d.jump) { const [pi, gi] = d.jump.split(':').map(Number); if (!unlocked(pi)) return lockedMsg(pi); goPart(pi); go(gi); return draw(); }
        if (d.self) { const [i, v] = d.self.split(':').map(Number); L.self[i] = L.self[i] === v ? null : v; store.save(); return draw(); }
        if (L.part === NP) {
          if (d.act === 'finish') {
            const n = document.getElementById('notes'); if (n) L.notes = n.value.split('\n').filter((x) => x.trim());
            if (!L.done) { L.done = true; store.addXP(20); if (A.buddyEvent) A.buddyEvent('sessionDone'); A.toast('Hoàn thành buổi ' + S.no + '! +20 XP'); } else A.toast('Đã lưu tự đánh giá');
            store.save(); draw();
            /* Có câu hỏi cho giáo viên: gợi ý gói Mentor (mỗi ngày 1 lần) */
            if (L.notes.length && A.mentorUpsell) setTimeout(() => A.mentorUpsell(L.notes.length), 350);
            return;
          }
          return;
        }
        const q = page(), ps = PS(L.part);
        if (d.pick != null && !G.checked) G.picked = +d.pick;
        else if (d.add != null && !G.checked && !G.sel.includes(+d.add)) G.sel.push(+d.add);
        else if (d.rm != null && !G.checked) G.sel.splice(+d.rm, 1);
        else if (d.flip != null) { const i = +d.flip; if (!G.flipped.includes(i)) G.flipped.push(i); }
        else if (d.ck != null) { G.checks[+d.ck] = !G.checks[+d.ck]; }
        else if (d.m && !G.checked) {
          const side = d.m[0], i = +d.m.slice(1); G.flash = null;
          if (side === 'L') G.l = i; else G.r = i;
          if (G.l != null && G.r != null) {
            if (G.l === G.r) { G.matched.push(G.l); if (G.matched.length === q.pairs.length) finish(G.miss === 0); }
            else { G.miss++; G.flash = [G.l, G.r]; }
            G.l = G.r = null;
          }
        }
        else if (d.act === 'check') { check(); ansKey = L.part + ':' + PS(L.part).qi; }
        else if (d.act === 'next') { if (ps.redo && ps.redo.length) { const n = ps.redo.find((x) => x > ps.qi); if (n == null) { ps.redo = null; go(part().pages.length); } else go(n); } else go(ps.qi + 1); }
        else if (d.act === 'redo') { const w = wrongOf(ps, part().pages.length); if (!w.length) return; ps.redo = w; Object.assign(ps, { hearts: 5, streak: 0 }); go(w[0]); A.toast('Làm lại ' + w.length + ' câu chưa đúng'); }
        else if (d.act === 'prev') go(ps.qi - 1);
        else if (d.act === 'restart') { stopAll(); Object.assign(ps, { qi: 0, res: {}, hearts: 5, streak: 0, best: 0, xp: 0, done: false, redo: null }); G = fresh(); store.save(); }
        else if (d.act === 'refill') { Object.assign(ps, { hearts: 5, streak: 0 }); G = fresh(); store.save(); }
        else if (d.act === 'nextpart') { if (!unlocked(L.part + 1)) return lockedMsg(L.part + 1); goPart(L.part + 1); }
        else if (d.act === 'toggleans') { const k = L.part + ':' + PS(L.part).qi; ansKey = ansKey === k ? null : k; }
        else if (d.act === 'script') G.showScript = !G.showScript;
        else if (d.act === 'play') {
          const text = q.kind === 'dialogue' ? q.lines.map((l) => l[1]).join(' ') : q.audio;
          if (G.playing) { A.tts.stop(); G.playing = false; }
          else if (A.tts.play(text, () => { G.playing = false; draw(); })) G.playing = true;
          else { G.showScript = true; A.toast('Trình duyệt chưa hỗ trợ đọc to, đã mở lời thoại.'); }
        }
        else if (d.act === 'rec') toggleRec();
        else if (d.act === 'askteacher') { const note = `Phần ${L.part + 1} (${part().name}), hoạt động ${ps.qi + 1}: `; if (!L.notes.includes(note)) L.notes.push(note); store.save(); A.toast('Đã ghi vào sổ hỏi giáo viên ở trang Tự đánh giá'); if (A.mentorUpsell) setTimeout(() => A.mentorUpsell(L.notes.length), 600); return; }
        else return;
        draw();
      },
      onInput(e) {
        const t = e.target;
        if (t.id === 'ans') { G.typed = t.value; updateCheck(); }
        if (t.id === 'essay') {
          G.text = t.value; const n = A.words(G.text), q = page(), wc = document.getElementById('wc');
          /* Tự lưu nháp bài viết: rời trang hay tải lại vẫn còn */
          L.writing = L.writing || {}; L.writing[L.part + ':' + PS(L.part).qi] = G.text; clearTimeout(A._wDraftT); A._wDraftT = setTimeout(() => store.save(), 400);
          if (wc) { wc.textContent = n + ' / ' + q.min + ' từ'; wc.classList.toggle('ok', n >= q.min); }
          updateCheck();
        }
        if (t.id === 'notes') { L.notes = t.value.split('\n').filter((x) => x.trim()); store.save(); }
      },
      onKey(e) { if (e.target.id === 'ans' && e.key === 'Enter') { check(); draw(); } }
    };
    function updateCheck() {
      const k = root && root.querySelector('[data-act=check]'); if (!k) return;
      const can = canCheck(page()); k.disabled = !can; k.className = 'btn ' + (can ? 'b-g' : 'b-x');
    }
  };
})(window.App);

;/* src/js/views/practice.js */
/* Luyện tập VSTEP theo kỹ năng: danh sách đề + màn làm bài có đồng hồ */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.views = A.views || {};

  /* Bộ đếm: mặc định không tích, chỉ nhớ riêng từng đề */
  const timerMap = () => { try { return JSON.parse(localStorage.getItem('itts-timer-per') || '{}'); } catch (e) { return {}; } };
  A.views.practice = () => {
    let filter = 'all';
    /* Mỗi đề một ô tích riêng; lựa chọn gần nhất chỉ làm mặc định ban đầu cho các đề chưa chạm tới */
    const per = timerMap();
    const tOn = (id) => per[id] === 1;
    return {
      title: 'Luyện tập VSTEP',
      html() {
        const list = A.PRACTICE.filter((t) => filter === 'all' || t.skill === filter);
        const best = (id) => store.get().tests.filter((x) => x.id === id && x.score10 != null).reduce((m, x) => Math.max(m, x.score10), -1);
        return `<section class="course-hero"><div><span class="tag t-red">${icon.test(14)} Luyện tập</span><h2>Luyện tập VSTEP theo kỹ năng</h2><p>Đề rút gọn theo đúng dạng bài thi. Đọc và Nghe được chấm ngay, quy đổi thang 10. Viết và Nói có bài mẫu và tiêu chí tự chấm.</p><p class="pr-modes">Mặc định không bấm giờ, xem đáp án và giải thích ngay sau mỗi câu. Tích <b>Bộ đếm</b> nếu muốn tính giờ như đi thi.</p></div>${cam('happy', 96)}</section>
        ${A.practiceTop()}
        <div class="filters">${[['all', 'Tất cả']].concat(Object.keys(A.skillMeta).map((k) => [k, A.skillMeta[k].name])).map((f) => `<button data-filter="${f[0]}" aria-pressed="${filter === f[0]}">${f[0] !== 'all' ? icon[A.skillMeta[f[0]].icon](15) : ''}${f[1]} <small>${A.PRACTICE.filter((t) => f[0] === 'all' || t.skill === f[0]).length}</small></button>`).join('')}</div>
        <div class="grid g-auto">${list.map((t) => { const m = A.skillMeta[t.skill], b = best(t.id); return `<article class="test-card"><div class="row" style="align-items:flex-start"><span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](20)}</span><span class="tag t-gray">${icon.clock(13)} ${t.mins} phút</span></div><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p><div class="meta"><span class="tag ${m.tag}">${m.name}</span>${A.diffTag(t.level)}${b >= 0 ? `<span class="tag t-grn">Cao nhất ${b.toFixed(1)}</span>` : ''}</div><div class="tc-acts"><button class="btn btn-sm b-r" data-start="${t.id}">Bắt đầu</button><label class="tc-timer" title="Tích để tính giờ ${t.mins} phút, nộp bài mới xem đáp án"><input type="checkbox" data-timer="${t.id}" ${tOn(t.id) ? 'checked' : ''}><span>Bộ đếm</span></label></div></article>`; }).join('')}</div>`;
      },
      onClick(b) { if (b.dataset.filter) { filter = b.dataset.filter; return true; } if (b.dataset.start) { location.hash = '#/exam/' + b.dataset.start + (tOn(b.dataset.start) ? '' : '/luyen'); } },
      onChange(e) { const id = e.target.dataset && e.target.dataset.timer; if (id) { if (e.target.checked) per[id] = 1; else delete per[id]; localStorage.setItem('itts-timer-per', JSON.stringify(per)); } }
    };
  };

  A.views.exam = (id, mode) => {
    const pm = mode === 'luyen'; let evOn = null;
    const T = A.PRACTICE.find((x) => x.id === id);
    if (!T) return A.views.notFound();
    const m = A.skillMeta[T.skill];
    let left = T.mins * 60, clk = null, run = null, tick = null, done = false, picks = {}, text = '', checks = {}, playing = null, stage = 0, sp = null, root, tmr = A.tm.blank();
    const stop = () => { if (run) run(); run = null; if (tick) clearInterval(tick); tick = null; A.tts.stop(); if (sp && sp.t) clearInterval(sp.t); };
    /* Giữ bài đang làm khi tải lại trang (F5) */
    const DK = 'itts-exam-' + id + (pm ? '-l' : '');
    const saveDraft = () => { if (done) return; try { sessionStorage.setItem(DK, JSON.stringify({ left, clk, picks, text, checks, tmr })); } catch (e) { /* bỏ qua */ } };
    try { const D = JSON.parse(sessionStorage.getItem(DK) || 'null'); if (D) { left = D.left; clk = D.clk || null; picks = D.picks || {}; text = D.text || ''; checks = D.checks || {}; tmr = D.tmr || tmr; } } catch (e) { /* bỏ qua */ }

    function bar() {
      return `<header class="exam-bar"><div class="row" style="gap:12px"><a class="ib" href="#/practice" aria-label="Thoát bài luyện"${!done && (!pm || Object.keys(picks).length || text.trim() || stage > 0) ? ` data-guard="${pm ? 'Bài đang làm dở được giữ trong phiên này. Quay lại bài này để làm tiếp.' : 'Bài làm dở được giữ trong phiên này, nhưng đồng hồ vẫn chạy khi bạn thoát. Hết giờ, bài sẽ tự nộp.'}"` : ''}>${icon.back()}</a><div><div class="eyebrow">${m.name} · VSTEP</div><b>${esc(T.title)}</b></div></div>
        ${done ? '<span class="tag t-grn">Đã nộp bài</span>' : pm ? '<span class="tag mode-l">Không bấm giờ</span>' : T.skill === 'speaking' ? `<span class="tag t-red">${stage + 1}/${T.stages.length}</span>` : `<div class="timer ${left <= 60 ? 'low' : ''}" role="timer">${icon.clock(20)} <span id="tleft">${A.fmt(left)}</span></div>`}${A.reportBtn({ where: T.title, key: 'PRACTICE', path: [A.PRACTICE.indexOf(T)], ask: !!T.qs }, 'bar')}</header>`;
    }
    function mcq(q, i) {
      const c = done || (pm && picks[i] != null), ev = c ? A.qEvidence(T, q) : null;
      return `<article class="card eq"><div class="eq-h"><h4>${i + 1}. ${esc(q.p)}</h4>${A.reportBtn({ where: `${T.title} · Câu ${i + 1}`, key: 'PRACTICE', path: [A.PRACTICE.indexOf(T), 'qs', i] }, 'sm')}</div>${q.audio ? `<div class="audio"><button class="play${playing === i ? ' on' : ''}" data-play="${i}" aria-label="Nghe đoạn ${i + 1}">${playing === i ? icon.stop() : icon.play()}</button><div class="meta"><b>Đoạn ${i + 1}</b>Bấm để nghe${c || pm ? '' : ', đi thi chỉ được nghe một lần'}.</div></div>${c ? `<div class="transcript"><small>Lời thoại</small>${A.markIn(q.audio, ev ? [Object.assign({ n: null, on: true }, ev)] : [])}</div>` : ''}` : ''}
        <div class="opts">${q.opts.map((o, k) => { let cl = ''; if (c && k === q.a) cl = 'good'; else if (c && picks[i] === k) cl = 'bad'; else if (!c && picks[i] === k) cl = 'sel'; return `<button class="opt ${cl}" data-q="${i}:${k}" ${c ? 'disabled' : ''}><span class="key">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`; }).join('')}</div>
        ${c ? A.qExplain(T, q, picks[i], T.passage && ev ? `<button class="btn btn-sm b-o ev-btn" data-ev="${i}">${icon.book ? icon.book(15) : ''} Xem trong bài</button>` : '') : ''}</article>`;
    }
    function result() {
      if (!done || !T.qs) return '';
      const right = T.qs.filter((q, i) => picks[i] === q.a).length, s10 = Math.round(right / T.qs.length * 20) / 2;
      return A.clk.note(A.clk.sum([clk])) + `<section class="card pad score">${cam(s10 >= 6 ? 'happy' : 'sad', 80)}<div><div class="eyebrow">Kết quả</div><div class="big">${s10.toFixed(1)}<small style="font-size:20px;color:var(--mute)">/10</small></div><p class="muted">Đúng ${right}/${T.qs.length} câu · ${/^Chưa/.test(A.vstepLevel(s10)) ? A.vstepLevel(s10).toLowerCase() : 'ước tính ' + A.vstepLevel(s10)} (đề rút gọn chỉ mang tính tham khảo)</p>${A.typeBreak(T, picks)}</div><div class="chips" style="margin-left:auto"><button class="btn b-o" data-act="again">Làm lại</button><a class="btn b-r" href="#/practice">Đề khác</a></div></section>` + (pm ? '' : A.tm.practice(T, tmr, picks, left));
    }
    function body() {
      if (T.skill === 'reading') {
        return `<div class="exam"><div class="sticky"><div class="passage" tabindex="0" id="ex-passage">${A.passageHTML(T, T.qs.map((q, i) => (done || (pm && picks[i] != null)) ? Object.assign({ n: i, on: evOn === i }, A.qEvidence(T, q) || { para: -1 }) : null).filter((x) => x && x.text))}</div></div>
          <div class="stack">${result()}${T.qs.map(mcq).join('')}${done ? A.vocabChips(T) : `<button class="btn b-r" data-act="submit">${pm ? 'Xem kết quả' : 'Nộp bài'}</button>`}</div></div>`;
      }
      if (T.skill === 'listening') {
        return `<div class="exam" style="grid-template-columns:minmax(0,820px);justify-content:center"><div class="stack">${result()}${T.qs.map(mcq).join('')}${done ? '' : `<button class="btn b-r" data-act="submit">${pm ? 'Xem kết quả' : 'Nộp bài'}</button>`}</div></div>`;
      }
      if (T.skill === 'writing') {
        const n = A.words(text);
        return `${done && !pm ? `<div class="tm-wrap">${A.tm.practice(T, tmr, picks, left, text)}</div>` : ''}<div class="exam" style="grid-template-columns:minmax(0,1fr) minmax(0,.8fr)"><div class="stack"><div class="card pad stack"><div class="eyebrow">Đề bài</div><p style="font-size:17px;line-height:1.6">${esc(T.prompt)}</p></div>
          <label for="essay" class="vh">Bài viết</label><textarea id="essay" class="write" style="min-height:360px" placeholder="Bắt đầu viết…" ${done ? 'disabled' : ''}>${esc(text)}</textarea>
          <div class="row"><span class="wc ${n >= T.min ? 'ok' : ''}" id="wc">${n} / ${T.min} từ</span>${done ? '' : `<button class="btn b-r" data-act="submit">Nộp bài</button>`}</div></div>
          <div class="stack sticky"><div class="card pad stack"><b>Tiêu chí tự chấm</b><div class="checks">${T.checks.map((c, i) => `<button class="ck" data-ck="${i}" aria-pressed="${!!checks[i]}">${checks[i] ? icon.check(16) : icon.circle(16)} ${esc(c)}</button>`).join('')}</div></div>
          ${done || pm ? `<div class="card pad stack"><b>Bài mẫu / dàn ý</b><p style="white-space:pre-line;font-size:15px;line-height:1.7">${esc(T.sample)}</p>${done ? '<button class="btn b-o" data-act="again">Viết lại</button>' : ''}</div>` : '<div class="card pad muted" style="font-size:14px">Bài mẫu sẽ hiện sau khi bạn nộp bài. Muốn xem trước, hãy bỏ tích Có bộ đếm.</div>'}</div></div>`;
      }
      // speaking
      if (stage >= T.stages.length) {
        return `<div class="exam" style="grid-template-columns:minmax(0,720px);justify-content:center"><div class="card end">${cam('happy', 96)}<h3>Hoàn thành phần Nói!</h3><p class="muted">Nghe lại phần ghi âm (nếu có) và tự chấm theo 3 tiêu chí: trôi chảy, từ vựng, ngữ pháp.</p><div class="chips"><button class="btn b-o" data-act="again">Làm lại</button><a class="btn b-r" href="#/practice">Đề khác</a></div></div></div>`;
      }
      const s = T.stages[stage], ph = sp ? sp.phase : (s.prep ? 'prep' : 'ready'), tm = sp ? sp.time : (s.prep || s.lim);
      return `<div class="exam" style="grid-template-columns:minmax(0,820px);justify-content:center"><div class="card q-card">
        <div class="q-head"><span class="tag t-red">${esc(s.part)}</span><span class="muted" style="font-size:14px">Chuẩn bị ${s.prep ? A.fmt(s.prep) : 'không có'} · Nói ${A.fmt(s.lim)}</span></div>
        <div class="q-stage"><div class="ask"><span class="bub">${icon.chat()}</span><span class="who">${s.mind ? 'Chủ đề' : s.options ? 'Tình huống' : 'Giám khảo hỏi'}</span><div class="say">“${esc(s.q)}”</div>
          ${s.options ? `<div class="options3">${s.options.map((o, i) => `<div><b>${i + 1}.</b> ${esc(o)}</div>`).join('')}</div><p class="muted" style="font-size:14px">Chọn một giải pháp tốt nhất, giải thích vì sao và vì sao không chọn hai cái còn lại.</p>` : ''}
          ${s.mind ? `<div class="mind"><div class="mind-h">Gợi ý triển khai</div>${s.mind.map((x, i) => `<div class="n"><span>${i + 1}</span>${esc(x)}</div>`).join('')}</div>` : ''}</div></div>
        <div class="rec"><button class="btn btn-sm ${ph === 'speak' ? 'b-dark' : 'b-r'}" data-act="spk">${icon.mic()} ${ph === 'prep' && !sp ? 'Bắt đầu chuẩn bị' : ph === 'prep' ? 'Bỏ qua chuẩn bị' : ph === 'speak' ? 'Dừng' : ph === 'end' ? 'Nói lại' : 'Bắt đầu nói'}</button>
          <span class="hint">${ph === 'prep' && sp ? 'Đang chuẩn bị, ghi nhanh ý chính…' : ph === 'speak' ? 'Đang tính giờ nói…' : ph === 'end' ? 'Hết giờ! Bấm Tiếp để sang câu sau.' : 'Bấm để bắt đầu.'}</span>
          <span class="clock ${tm <= 5 && sp ? 'low' : ''}" id="sclock">${A.fmt(tm)}</span></div>
        <div class="q-foot"><button class="btn b-o" data-act="sprev" ${stage === 0 ? 'disabled' : ''}>‹ Câu trước</button><span class="mid">${stage + 1}/${T.stages.length}</span><button class="btn b-r" data-act="snext">${stage === T.stages.length - 1 ? 'Hoàn thành' : 'Tiếp →'}</button></div></div></div>`;
    }
    function draw() { if (root) { const y = scrollY; root.innerHTML = `<div class="lesson">${bar()}${body()}</div>`; scrollTo(0, y); } }
    function startTimer() {
      if (T.skill === 'speaking' || pm || done) return;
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
      stop(); done = true; sessionStorage.removeItem(DK);
      if (T.qs) { const right = T.qs.filter((q, i) => picks[i] === q.a).length, s10 = Math.round(right / T.qs.length * 20) / 2; if (!pm) T.qs.forEach((q, i) => A.recordQ(T, i, picks[i] === q.a)); A.weakNudge(); store.addTest({ id: T.id, title: T.title + (pm ? '' : ' (có bộ đếm)'), skill: T.skill, score10: s10, flags: A.clk.sum([clk]) }); store.addXP(right * 5); }
      else { store.addTest({ id: T.id, title: T.title, skill: T.skill, words: A.words(text), flags: A.clk.sum([clk]) }); store.addXP(20); }
      if (auto) A.toast('Hết giờ, bài đã được nộp.');
      draw(); window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function spk() {
      const s = T.stages[stage];
      const run = (phase, secs) => {
        if (sp && sp.t) clearInterval(sp.t);
        sp = { phase, time: secs, t: setInterval(() => {
          sp.time--; const el = document.getElementById('sclock');
          if (sp.time <= 0) { clearInterval(sp.t); if (sp.phase === 'prep') run('speak', s.lim); else { sp = { phase: 'end', time: 0 }; } draw(); return; }
          if (el) { el.textContent = A.fmt(sp.time); el.classList.toggle('low', sp.time <= 5); }
        }, 1000) };
        draw();
      };
      if (!sp) return run(s.prep ? 'prep' : 'speak', s.prep || s.lim);
      if (sp.phase === 'prep') return run('speak', s.lim);
      if (sp.phase === 'speak') { clearInterval(sp.t); sp = { phase: 'end', time: 0 }; return draw(); }
      run('speak', s.lim);
    }
    return {
      title: T.title, full: true,
      mount(el) { root = el; draw(); startTimer(); },
      unmount() { stop(); saveDraft(); },
      onClick(b) {
        const d = b.dataset;
        if (d.q && !done) { const [i, k] = d.q.split(':').map(Number); if (pm && picks[i] != null) return; if (!pm) A.tm.pick(tmr, i, k, picks[i], T.mins * 60 - left); picks[i] = k; saveDraft(); if (pm) { A.recordQ(T, i, k === T.qs[i].a); evOn = i; A.tts.stop(); playing = null; draw(); const mk = root.querySelector(`mark[data-evn="${i}"]`); if (mk && innerWidth > 900) mk.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; } }
        else if (d.ev != null) { evOn = +d.ev; draw(); const mk = root.querySelector(`mark[data-evn="${evOn}"]`); if (mk) mk.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
        else if (d.play != null) { const i = +d.play; if (playing === i) { A.tts.stop(); playing = null; } else if (A.tts.play(T.qs[i].audio, () => { playing = null; draw(); })) playing = i; else A.toast('Trình duyệt chưa hỗ trợ đọc to.'); }
        else if (d.ck != null) checks[+d.ck] = !checks[+d.ck];
        else if (d.act === 'submit') { if (T.qs && Object.keys(picks).length < T.qs.length && !d.sure) { b.dataset.sure = '1'; b.textContent = `Còn ${T.qs.length - Object.keys(picks).length} câu chưa làm. Bấm lần nữa để nộp`; return; } return submit(false); }
        else if (d.act === 'again') { stop(); sessionStorage.removeItem(DK); left = T.mins * 60; clk = null; tmr = A.tm.blank(); done = false; picks = {}; evOn = null; checks = {}; stage = 0; sp = null; if (T.skill === 'writing') text = ''; draw(); startTimer(); return; }
        else if (d.act === 'spk') return spk();
        else if (d.act === 'snext' || d.act === 'sprev') { if (sp && sp.t) clearInterval(sp.t); sp = null; stage += d.act === 'snext' ? 1 : -1; if (stage >= T.stages.length) { store.addTest({ id: T.id, title: T.title, skill: 'speaking', words: 0 }); store.addXP(20); } }
        else return;
        draw();
      },
      onInput(e) {
        if (e.target.id === 'essay') { text = e.target.value; saveDraft(); const n = A.words(text), wc = document.getElementById('wc'); if (wc) { wc.textContent = n + ' / ' + T.min + ' từ'; wc.classList.toggle('ok', n >= T.min); } }
      }
    };
  };
})(window.App);

;/* src/js/views/qbank.js */
/* Ngân hàng câu Đọc/Nghe: dạng câu hỏi, thống kê điểm yếu, tô sáng chỗ chứa đáp án, luyện nhanh 5 phút và luyện theo dạng */
(function (A) {
  const { esc, icon, cam, store } = A;

  A.QTYPES = {
    main: { name: 'Ý chính', skill: 'reading', tip: 'Đọc câu đầu mỗi đoạn trước. Đáp án đúng bao quát cả bài, không chỉ một đoạn.' },
    detail: { name: 'Chi tiết', skill: 'reading', tip: 'Gạch từ khóa trong câu hỏi, dò tìm từ đó (hoặc từ đồng nghĩa) trong bài rồi đọc kỹ câu chứa nó.' },
    vocab: { name: 'Từ trong ngữ cảnh', skill: 'reading', tip: 'Thay từng đáp án vào chỗ từ gốc rồi đọc lại cả câu, câu nào vẫn hợp nghĩa là đúng.' },
    infer: { name: 'Suy luận', skill: 'reading', tip: 'Đáp án không nằm nguyên văn trong bài. Tìm câu liên quan rồi hỏi: điều gì chắc chắn đúng từ câu này?' },
    purpose: { name: 'Mục đích & quan điểm', skill: 'reading', tip: 'Để ý từ chỉ thái độ (however, yet, in the writer’s view) và câu cuối đoạn.' },
    ann: { name: 'Thông báo ngắn', skill: 'listening', tip: 'Đọc trước câu hỏi, đoán loại thông tin cần nghe (số, giờ, địa điểm). Cẩn thận bẫy “instead of”, “no longer”.' },
    conv: { name: 'Hội thoại', skill: 'listening', tip: 'Nghe đến hết lượt nói thứ hai. Người nói hay đổi ý (but, actually, how about…).' },
    talk: { name: 'Bài nói dài', skill: 'listening', tip: 'Nghe từ báo hiệu ý chính: the most important, first, finally, my conclusion is…' }
  };
  const ST = () => { const s = store.get(); s.qstat = s.qstat || {}; s.qseen = s.qseen || {}; s.daily = s.daily || {}; s.pvocab = s.pvocab || {}; return s; };

  /* Dạng câu: lấy t có sẵn, không có thì đoán từ nội dung câu hỏi */
  A.qtype = (T, q) => {
    if (q.t) return q.t;
    if (T.skill === 'listening') return /^(Man|Woman):/.test(q.audio) ? 'conv' : /Part 3/.test(T.desc) ? 'talk' : 'ann';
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
    if (T.skill === 'listening') { const s = q.ev || quote(q.ex); return s && q.audio.toLowerCase().includes(s.toLowerCase()) ? { text: s } : null; }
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
      const e = esc(m.text), i = html.toLowerCase().indexOf(e.toLowerCase());
      if (i < 0) return;
      html = html.slice(0, i) + `<mark class="ev${m.on ? ' on' : ''}" data-evn="${m.n}">${html.slice(i, i + e.length)}</mark>${m.n != null ? `<sup class="ev-n">${m.n + 1}</sup>` : ''}` + html.slice(i + e.length);
    });
    return html;
  };
  A.passageHTML = (T, marks) => `<h4>${esc(T.passage.title)}</h4>${T.passage.text.map((p, i) => `<p><b>${i + 1}</b> ${A.markIn(p, marks.filter((m) => m.para === i))}</p>`).join('')}`;

  A.recordQ = (T, i, ok) => {
    const s = ST(), q = T.qs[i], t = A.qtype(T, q), k = T.id + ':' + i;
    const r = s.qstat[t] = s.qstat[t] || { r: 0, n: 0 };
    r.n++; if (ok) r.r++;
    s.qseen[k] = ok ? 1 : 0; store.save();
  };
  A.allQs = () => { const out = []; A.PRACTICE.forEach((T) => (T.qs || []).forEach((q, i) => out.push({ T, q, i, t: A.qtype(T, q), k: T.id + ':' + i }))); return out; };
  const acc = (t) => { const r = ST().qstat[t]; return r && r.n ? r.r / r.n : null; };
  A.weakTypes = () => Object.keys(A.QTYPES).map((t) => ({ t, a: acc(t), n: (ST().qstat[t] || {}).n || 0 })).sort((x, y) => (x.a == null ? 0.6 : x.a) - (y.a == null ? 0.6 : y.a) || x.n - y.n);

  /* Báo bé dạng câu yếu nhất (đã làm từ 3 câu, đúng dưới 70%) */
  A.weakNudge = () => { const w = A.weakTypes().find((x) => x.n >= 3 && x.a != null && x.a < 0.7); if (w && A.buddyEvent) A.buddyEvent('weak', { t: A.QTYPES[w.t].name }); };

  /* Lời giải thích kiểu bé đồng hành + mẹo theo dạng câu */
  A.qExplain = (T, q, pick, evBtn) => {
    const ok = pick === q.a, t = A.QTYPES[A.qtype(T, q)];
    return `<div class="fb ${ok ? 'ok' : 'no'} qx"><div class="fbs-res">${ok ? `${icon.check(18)} Chính xác: <b>${'ABCD'[q.a]}</b>` : `${icon.x(18)} Đáp án đúng: <b>${'ABCD'[q.a]}</b>`}</div><div class="qx-say">${cam(ok ? 'ok' : 'think', 36)}<p>${A.buddyName()}: ${esc(q.ex)}</p></div>
      <div class="qx-tip"><span class="tag t-gray">${esc(t.name)}</span><span>${icon.bulb(14)} ${esc(t.tip)}</span></div>${evBtn || ''}</div>`;
  };

  /* Độ khó: một mức duy nhất, kèm trình độ tương đương (lấy mức cao của khoảng) */
  A.DIFFS = [['d1', 'Cơ bản'], ['d2', 'Trung bình'], ['d3', 'Nâng cao']];
  A.diff = (level) => { const top = String(level || '').split(/[–-]/).pop().trim(), n = /C/.test(top) ? 3 : top === 'B2' ? 2 : 1; return { n, key: 'd' + n, name: A.DIFFS[n - 1][1], cefr: top }; };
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
    const g = {}; T.qs.forEach((q, i) => { const t = A.qtype(T, q); g[t] = g[t] || [0, 0]; g[t][1]++; if (picks[i] === q.a) g[t][0]++; });
    return `<div class="tb">${Object.keys(g).map((t) => `<span class="${g[t][0] === g[t][1] ? 'ok' : g[t][0] ? '' : 'no'}">${esc(A.QTYPES[t].name)} <b>${g[t][0]}/${g[t][1]}</b></span>`).join('')}</div>`;
  };

  /* Khối đầu trang Luyện tập: luyện nhanh hôm nay + điểm yếu theo dạng */
  A.practiceTop = () => {
    const d = ST().daily[A.today()], W = A.weakTypes(), seen = W.filter((x) => x.n);
    const bar = (x) => { const p = x.a == null ? 0 : Math.round(x.a * 100), M = A.QTYPES[x.t]; return `<a class="wk-row" href="#/drill/${x.t}"><span>${esc(M.name)}<small>${M.skill === 'reading' ? 'Đọc' : 'Nghe'}</small></span><span class="wk-bar"><i style="width:${p}%" class="${x.a == null ? '' : p >= 80 ? 'hi' : p >= 50 ? 'mid' : 'lo'}"></i></span><b>${x.a == null ? '–' : p + '%'}</b></a>`; };
    return `<div class="pr-top">
      <section class="card pad daily${d ? ' done' : ''}"><div class="row" style="justify-content:flex-start;gap:12px;flex-wrap:nowrap">${cam(d ? 'win' : 'hi', 56)}<div><div class="eyebrow">Luyện nhanh 5 phút</div><h3>${d ? `Hôm nay xong rồi: đúng ${d.r}/${d.n}` : '5 câu chọn theo dạng bạn còn yếu'}</h3><p class="muted">${d ? 'Chuỗi ngày học đã được giữ. Làm thêm lượt nữa nếu muốn.' : 'Làm xong là giữ chuỗi ngày học hôm nay.'}</p></div></div>
        <a class="btn ${d ? 'b-o' : 'b-r'}" href="#/drill/daily">${d ? 'Làm thêm 5 câu' : 'Bắt đầu'} ${icon.next(16)}</a></section>
      <section class="card pad weak"><div class="row"><b>Điểm mạnh, yếu theo dạng câu</b><small class="muted">${seen.length ? 'Bấm một dạng để luyện riêng' : 'Làm vài bài để xem thống kê'}</small></div>
        <div class="wk">${W.slice().sort((a, b) => (A.QTYPES[a.t].skill > A.QTYPES[b.t].skill ? -1 : A.QTYPES[a.t].skill < A.QTYPES[b.t].skill ? 1 : 0)).map(bar).join('')}</div>
        ${seen.length ? `<p class="wk-hint">${icon.bulb(14)} Nên luyện thêm: <a href="#/drill/${seen[0].t}"><b>${esc(A.QTYPES[seen[0].t].name)}</b></a></p>` : ''}</section></div>`;
  };

  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function pickDaily() {
    const all = A.allQs(), seen = ST().qseen, W = A.weakTypes().map((x) => x.t);
    const fresh = (x) => seen[x.k] !== 1;
    const out = [];
    [W[0], W[1], W[0], W[2], W[1]].forEach((t) => { const c = shuffle(all.filter((x) => x.t === t && fresh(x) && !out.includes(x))); if (c[0]) out.push(c[0]); });
    shuffle(all.filter((x) => !out.includes(x))).forEach((x) => { if (out.length < 5) out.push(x); });
    return out;
  }

  /* Luyện nhanh / luyện theo dạng: từng câu một, chấm ngay */
  A.views.drill = (kind) => {
    const daily = kind === 'daily';
    if (!daily && !A.QTYPES[kind]) return A.views.notFound();
    const make = () => daily ? pickDaily() : shuffle(A.allQs().filter((x) => x.t === kind)).slice(0, 8);
    let Q = make();
    let qi = 0, pick = null, res = [], t0 = performance.now(), tEnd = 0, tick = null, root, showP = false, playing = false;
    let combo = 0, best = 0, xp = 0, fx = false;
    const left = () => Math.max(0, 300 - Math.floor((performance.now() - t0) / 1000));
    const draw = () => { if (!root) return; root.innerHTML = qi >= Q.length ? end() : one(); fx = false; };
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
      const { T, q } = Q[qi], R = T.skill === 'reading', ev = pick != null ? A.qEvidence(T, q) : null, open = showP || pick != null;
      const ctx = R ? `<div class="dr-src"><span class="dr-src-k">Bài đọc</span><div class="dr-src-t"><b>${esc(T.passage.title)}</b><small>${T.passage.text.length} đoạn · ${esc(T.title)}</small></div><button class="btn btn-sm b-o" data-act="ptoggle" aria-expanded="${open}">${open ? 'Thu gọn' : 'Xem bài đọc'}</button></div>${open ? `<div class="passage" tabindex="0">${A.passageHTML(T, ev ? [Object.assign({ n: null, on: true }, ev)] : [])}</div>` : ''}`
        : `<div class="audio"><button class="play${playing ? ' on' : ''}" data-act="play" aria-label="Nghe đoạn">${playing ? icon.stop() : icon.play()}</button><div class="meta"><b>Bấm để nghe</b>${pick == null ? 'Có thể nghe lại khi luyện.' : ''}</div></div>${pick != null ? `<div class="transcript">${A.markIn(q.audio, ev ? [Object.assign({ n: null, on: true }, ev)] : [])}</div>` : ''}`;
      return `${hero()}${dots()}<section class="card pad dr">
        ${ctx}
        <div class="eq-h"><h4>${esc(q.p)}</h4>${A.reportBtn({ where: `${T.title} · Câu ${Q[qi].i + 1}`, key: 'PRACTICE', path: [A.PRACTICE.indexOf(T), 'qs', Q[qi].i] }, 'sm')}</div>
        <div class="opts">${q.opts.map((o, k) => { let cl = ''; if (pick != null && k === q.a) cl = 'good'; else if (pick === k) cl = 'bad'; const fly = fx && pick === k ? `<span class="xp-fly ${k === q.a ? 'ok' : ''}" aria-hidden="true">+${k === q.a ? 5 : 1} XP</span>` : ''; return `<button class="opt ${cl}" data-pk="${k}" ${pick != null ? 'disabled' : ''}><span class="key">${'ABCD'[k]}</span><span>${esc(o)}</span>${fly}</button>`; }).join('')}</div>
        ${pick != null ? A.qExplain(T, q, pick) + `<div class="chips dr-next"><button class="btn b-r" data-act="next">${qi + 1 < Q.length ? 'Câu tiếp' : 'Xem kết quả'} ${icon.next(16)}</button></div>` : ''}</section>`;
    }
    function end() {
      const r = res.filter(Boolean).length, n = Q.length, k = r >= n - 1 ? 'win' : r >= n / 2 ? 'ok' : 'meh';
      const sec = Math.round(((tEnd || performance.now()) - t0) / 1000);
      const conf = k === 'win' ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 5) * 0.12}s;--r:${(i * 53) % 360}deg"></i>`).join('')}</div>` : '';
      const tile = (v, l, c) => `<div class="dr-tile ${c}"><b>${v}</b><small>${l}</small></div>`;
      return `<section class="card dr-end">
        <div class="dr-end-hero">${conf}${A.buddyArt(k === 'win' ? 'win' : k === 'ok' ? 'ok' : 'sad', 104)}
          <div class="eyebrow">${daily ? 'Luyện nhanh 5 phút' : 'Luyện dạng ' + esc(A.QTYPES[kind].name)}</div>
          <h2>${k === 'win' ? 'Xuất sắc!' : k === 'ok' ? 'Làm tốt lắm!' : 'Cố thêm chút nữa nhé!'}</h2>
          <p class="dr-end-say">${A.buddyName()}: ${A.line(k, r)}</p></div>
        <div class="dr-end-body">
          ${dots()}
          <div class="dr-tiles">${tile(`${r}/${n}`, 'Câu đúng', 'g')}${tile('+' + xp, 'XP nhận', 'x')}${tile('x' + best, 'Combo cao nhất', 'c')}${tile(A.fmt(sec), 'Thời gian', 't')}</div>
          ${daily ? `<p class="dr-streak">${icon.flame(16)} Đã giữ chuỗi ngày học hôm nay. Chuỗi hiện tại: <b>${store.streak()} ngày</b>.</p>` : ''}
          <div class="tb">${Q.map((x, i) => `<span class="${res[i] ? 'ok' : 'no'}">${i + 1}. ${esc(A.QTYPES[x.t].name)} ${res[i] ? icon.check(14) : icon.x(14)}</span>`).join('')}</div>
          <div class="chips"><a class="btn b-o" href="#/practice">Về Luyện tập</a><button class="btn b-r" data-act="again">${daily ? 'Thêm 5 câu' : 'Luyện tiếp dạng này'}</button></div></div></section>`;
    }
    return {
      title: daily ? 'Luyện nhanh 5 phút' : 'Luyện dạng ' + A.QTYPES[kind].name,
      crumb: ['#/practice', 'Luyện tập'],
      html: () => `<div id="dr-root" class="stack dr-wrap"></div>`,
      mount() {
        root = document.getElementById('dr-root'); draw();
        if (daily) tick = setInterval(() => { const el = document.getElementById('dr-t'); if (!el) return; const L = left(); el.lastElementChild.textContent = A.fmt(L); el.classList.toggle('low', L < 60); }, 1000);
      },
      guard: () => (qi < Q.length && (qi > 0 || pick != null) ? 'Bạn đang làm dở lượt luyện này. Thoát ra thì các câu đã làm vẫn được tính, nhưng lượt này sẽ không hoàn thành.' : null),
      unmount() { if (tick) clearInterval(tick); A.tts.stop(); },
      onClick(b) {
        const d = b.dataset, cur = Q[qi];
        if (d.pk != null && pick == null) {
          pick = +d.pk; A.tts.stop(); playing = false; const ok = pick === cur.q.a; res[qi] = ok;
          A.recordQ(cur.T, cur.i, ok); store.addXP(ok ? 5 : 1); xp += ok ? 5 : 1;
          combo = ok ? combo + 1 : 0; best = Math.max(best, combo); fx = true; draw();
          if (qi + 1 >= Q.length) A.weakNudge();
          const m = root.querySelector('mark.ev'); if (m) m.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          return;
        }
        if (d.act === 'ptoggle') { showP = !showP; draw(); return; }
        if (d.act === 'play') { if (playing) { A.tts.stop(); playing = false; } else if (A.tts.play(cur.q.audio, () => { playing = false; draw(); })) playing = true; else A.toast('Trình duyệt chưa hỗ trợ đọc to.'); draw(); return; }
        if (d.act === 'next') {
          qi++; pick = null; showP = false;
          if (qi >= Q.length && daily) { const s = ST(), r = res.filter(Boolean).length, p = s.daily[A.today()]; s.daily[A.today()] = { r: Math.max(r, p ? p.r : 0), n: Q.length }; store.addXP(10); xp += 10; }
          if (qi >= Q.length) tEnd = performance.now();
          draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); return;
        }
        if (d.act === 'again') { Q = make(); qi = 0; pick = null; res = []; t0 = performance.now(); tEnd = 0; combo = 0; best = 0; xp = 0; draw(); window.scrollTo({ top: 0 }); }
      }
    };
  };
})(window.App);

;/* src/js/views/notes.js */
/* Sổ tay của buổi học: Sổ từ vựng + Sổ ngữ pháp, mở dạng ngăn bên phải để không rời trang đang học */
(function (A) {
  const { esc, icon, store } = A;
  const known = () => (store.get().vocab = store.get().vocab || {});
  const words = (S) => { const out = []; S.parts.forEach((p) => p.pages.forEach((q) => { if (q.kind === 'cards') q.items.forEach((it) => out.push(it)); })); return out; };
  const grammar = (S) => S.parts.filter((p) => p.key === 'grammar');
  const speaker = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  const hl = (ex, w) => { const e = esc(ex || ''), k = esc(w); const i = e.toLowerCase().indexOf(k.toLowerCase()); return i < 0 ? e : e.slice(0, i) + '<b>' + e.slice(i, i + k.length) + '</b>' + e.slice(i + k.length); };

  function vocabHTML(S) {
    const W = words(S), K = known(), n = W.filter((w) => K[w[0]]).length;
    if (!W.length) return '<p class="muted">Buổi này chưa có thẻ từ vựng.</p>';
    return `<p class="nt-sum">${W.length} từ · đã thuộc <b>${n}</b></p><ul class="nt-words">${W.map((w) => `<li class="${K[w[0]] ? 'on' : ''}"><div class="nt-w"><b>${esc(w[0])}</b><span>${esc(w[1])}</span>${w[2] ? `<small>${hl(w[2], w[0])}</small>` : ''}</div>
      <div class="nt-act"><button class="nt-ib" data-ntsay="${esc(w[0])}" aria-label="Nghe ${esc(w[0])}">${speaker}</button><button class="nt-k" data-ntk="${esc(w[0])}" aria-pressed="${!!K[w[0]]}">${K[w[0]] ? icon.check(14) + ' Đã thuộc' : 'Đã thuộc?'}</button></div></li>`).join('')}</ul>
      <a class="btn b-o btn-sm" href="#/vocab/mine">${icon.cards(16)} Mở toàn bộ Sổ tay của tôi</a>`;
  }
  function grammarHTML(S) {
    const G = grammar(S);
    if (!G.length) return '<p class="muted">Buổi này chưa có phần ngữ pháp.</p>';
    return G.map((g) => `<div class="nt-g"><h4>${esc(g.title)}</h4>${g.tips ? `<ul class="nt-tips">${g.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${g.pages.filter((q) => q.kind === 'theory').map((q) => `<section class="nt-th"><b>${esc(q.title)}</b><div class="table-wrap"><table class="format"><thead><tr>${q.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${q.rows.map((r) => `<tr>${r.map((x, i) => `<td>${q.head[0] === 'Sai' && i === 0 ? `<s style="color:var(--bad)">${esc(x)}</s>` : i === 0 ? `<b>${esc(x)}</b>` : esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${q.note ? `<p class="note">${esc(q.note)}</p>` : ''}</section>`).join('')}</div>`).join('');
  }

  /* Buổi có gì thì hiện sổ đó: có thẻ từ vựng → Sổ từ vựng, có lý thuyết ngữ pháp → Sổ ngữ pháp */
  A.notesHas = (S) => ({ vocab: words(S).length > 0, grammar: grammar(S).some((g) => g.pages.some((q) => q.kind === 'theory')) });
  A.notesBtns = (S, cls) => { const h = A.notesHas(S); return (h.vocab ? `<button class="${cls}" data-notes="${S.id}:vocab">${icon.cards(15)} Sổ từ vựng</button>` : '') + (h.grammar ? `<button class="${cls}" data-notes="${S.id}:grammar">${icon.book(15)} Sổ ngữ pháp</button>` : ''); };
  let open = null;
  A.showNotes = (sid, tab) => {
    const S = A.VSTEP_SESSIONS.find((x) => x.id === sid); if (!S) return;
    const H = A.notesHas(S); if (!H.vocab && !H.grammar) return;
    if (!H[tab]) tab = H.vocab ? 'vocab' : 'grammar';
    if (open) open.close();
    const prev = document.activeElement;
    const el = document.createElement('div'); el.className = 'nt-back';
    const paint = () => {
      el.innerHTML = `<aside class="nt" role="dialog" aria-modal="true" aria-labelledby="nt-t">
        <header class="nt-h"><div><small>Buổi ${S.no} · ${esc(S.title)}</small><h2 id="nt-t">${H.vocab && H.grammar ? 'Sổ tay buổi học' : H.vocab ? 'Sổ từ vựng' : 'Sổ ngữ pháp'}</h2></div><button class="dlg-x" data-ntclose aria-label="Đóng">×</button></header>
        ${H.vocab && H.grammar ? '' : '<!--'}<div class="nt-tabs" role="tablist">${[['vocab', 'Sổ từ vựng'], ['grammar', 'Sổ ngữ pháp']].map((t) => `<button role="tab" data-nttab="${t[0]}" aria-selected="${tab === t[0]}">${t[1]}</button>`).join('')}</div>${H.vocab && H.grammar ? '' : '-->'}
        <div class="nt-body">${tab === 'grammar' ? grammarHTML(S) : vocabHTML(S)}</div></aside>`;
    };
    const close = () => { if (!el.isConnected) return; el.remove(); window.removeEventListener('hashchange', close); document.removeEventListener('keydown', key, true); A.tts.stop(); open = null; if (prev && prev.focus) prev.focus({ preventScroll: true }); };
    const key = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.closest('[data-ntclose]')) return close();
      const t = e.target.closest('[data-nttab]'); if (t) { tab = t.dataset.nttab; paint(); el.querySelector(`[data-nttab="${tab}"]`).focus(); return; }
      const s = e.target.closest('[data-ntsay]'); if (s) { A.tts.play(s.dataset.ntsay); return; }
      const k = e.target.closest('[data-ntk]'); if (k) { const K = known(), w = k.dataset.ntk; if (K[w]) delete K[w]; else K[w] = 1; store.save(); const y = el.querySelector('.nt-body').scrollTop; paint(); el.querySelector('.nt-body').scrollTop = y; }
    });
    paint(); document.body.appendChild(el);
    document.addEventListener('keydown', key, true); setTimeout(() => window.addEventListener('hashchange', close), 0);
    open = { close }; (el.querySelector('[data-nttab][aria-selected="true"]') || el.querySelector('[data-ntclose]')).focus();
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-notes]'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); const [sid, tab] = b.dataset.notes.split(':'); A.showNotes(sid, tab || 'vocab');
  }, true);
})(window.App);

;/* src/js/views/tools.js */
/* Công cụ tự học: Bộ sưu tập từ vựng và module Luyện gõ nhanh (chép theo mẫu, nghe chép) */
(function (A) {
  const { esc, icon, cam, store } = A;

  /* ---------- Bộ sưu tập từ vựng ---------- */
  A.vocabList = () => {
    const out = [], seen = new Set();
    A.VSTEP_SESSIONS.forEach((s) => s.parts.forEach((p) => p.pages.forEach((q) => {
      if (q.kind !== 'cards') return;
      q.items.forEach((it) => {
        const k = it[0].toLowerCase(); if (seen.has(k)) return; seen.add(k);
        out.push({ w: it[0], m: it[1], ex: it[2] || '', sno: s.no, stitle: s.title, sid: s.id });
      });
    })));
    const NB = (store.get().notebook || {});
    (A.VTOPICS || []).forEach((t) => t.words.forEach((w) => {
      if (!NB[w[0]]) return; const k = w[0].toLowerCase(); if (seen.has(k)) return; seen.add(k);
      out.push({ w: w[0], m: w[5], ex: w[9], topic: t.name });
    }));
    const PV = (store.get().pvocab || {});
    Object.keys(PV).forEach((w) => { const k = w.toLowerCase(); if (seen.has(k)) return; seen.add(k); out.push({ w, m: PV[w][0], ex: '', topic: 'Luyện tập' }); });
    (A.VOCAB_TOPICS || []).forEach((t) => t[1].forEach((it) => {
      const k = it[0].toLowerCase(); if (seen.has(k)) return; seen.add(k);
      out.push({ w: it[0], m: it[1], ex: it[2] || '', topic: t[0] });
    }));
    return out;
  };
  const srcName = (v) => v.topic ? 'Chủ đề ' + v.topic : 'Buổi ' + v.sno;
  const known = () => (store.get().vocab = store.get().vocab || {});

  A.views.vocabMine = () => {
    const VS = JSON.parse(sessionStorage.getItem('itts-vocab') || '{}');
    let filter = VS.filter || 'all', src = VS.src || 'all', q = '', mode = VS.mode || 'list', idx = VS.idx || 0, flipped = false;
    const keep = () => sessionStorage.setItem('itts-vocab', JSON.stringify({ filter, src, mode, idx }));
    const list = () => A.vocabList().filter((v) => (src === 'all' || srcName(v) === src) && (filter === 'all' || (filter === 'known') === !!known()[v.w]) &&
      (!q || (v.w + ' ' + v.m).toLowerCase().includes(q.toLowerCase())));
    const row = (v) => `<div class="v-row${known()[v.w] ? ' known' : ''}">
        <button class="v-say" data-say="${esc(v.w)}" aria-label="Nghe ${esc(v.w)}">${icon.ear(18)}</button>
        <div class="v-tx"><b>${esc(v.w)}</b><span>${esc(v.m)}</span>${v.ex ? `<small>${esc(v.ex)}</small>` : ''}</div>
        <span class="v-src">${esc(srcName(v))}</span>
        <button class="v-k" data-known="${esc(v.w)}" aria-pressed="${!!known()[v.w]}">${known()[v.w] ? icon.check(15) + ' Đã thuộc' : 'Đánh dấu thuộc'}</button></div>`;
    function listHtml() {
      const L = list();
      if (!L.length) return `<div class="card pad empty">${cam('happy', 64)}<p>Không có từ nào khớp. Thử bỏ bớt bộ lọc nhé.</p></div>`;
      if (mode === 'cards') {
        idx = Math.min(idx, L.length - 1); const v = L[idx], art = A.wordArt(v.w, v.topic || 'Buổi ' + v.sno);
        return `<div class="vflash-wrap"><button class="vflash${flipped ? ' on' : ''}${art.own ? '' : ' fc-topic'}" ${A.cardBg(art)} data-flip aria-label="Lật thẻ">
            <span class="f-front"><i class="vf-wm" aria-hidden="true">${art.pic}</i><i class="vf-pic" aria-hidden="true">${art.pic}</i><small>${esc(v.topic ? srcName(v) : srcName(v) + " · " + v.stitle)}</small><b>${esc(v.w)}</b><em>Bấm để xem nghĩa</em></span>
            <span class="f-back"><b>${esc(v.m)}</b>${v.ex ? `<small>${esc(v.ex)}</small>` : ''}</span></button>
          <div class="vflash-ctl"><button class="btn b-o" data-nav="-1" ${idx ? '' : 'disabled'}>${icon.back()} Trước</button><span class="muted">${idx + 1}/${L.length}</span>
            <button class="btn b-o" data-say="${esc(v.w)}">${icon.ear(16)} Nghe</button>
            <button class="btn ${known()[v.w] ? 'b-g' : 'b-o'}" data-known="${esc(v.w)}">${known()[v.w] ? icon.check(15) + ' Đã thuộc' : 'Đã thuộc'}</button>
            <button class="btn b-r" data-nav="1" ${idx < L.length - 1 ? '' : 'disabled'}>Tiếp ${icon.next(16)}</button></div></div>`;
      }
      return `<div class="card v-list">${L.map(row).join('')}</div>`;
    }
    return {
      title: 'Sổ tay từ vựng',
      html() {
        const all = A.vocabList(), k = all.filter((v) => known()[v.w]).length, pct = all.length ? Math.round(k / all.length * 100) : 0;
        return `${A.vcrumb([['Module khác', '#/more'], ['Bộ sưu tập từ vựng', '#/vocab'], ['Sổ tay của tôi']])}<section class="card pad v-head">
            <div class="ring" style="--p:${pct};width:72px;height:72px"><span style="width:58px;height:58px">${pct}%</span></div>
            <div><div class="eyebrow">Từ vựng của bạn</div><h2 style="font-size:24px">${k}/${all.length} từ đã thuộc</h2><p class="muted" style="font-size:14px">Gom từ các buổi học và các chủ đề hay gặp trong đề VSTEP. Bấm loa để nghe, đánh dấu từ đã thuộc để ôn phần còn lại.</p></div></section>
          <div class="row v-tools">
            <div class="filters" role="group" aria-label="Lọc">${[['all', 'Tất cả', all.length], ['learning', 'Đang học', all.length - k], ['known', 'Đã thuộc', k]].map((f) => `<button data-filter="${f[0]}" aria-pressed="${filter === f[0]}">${f[1]} <small>${f[2]}</small></button>`).join('')}</div>
            <div class="row" style="gap:10px"><select class="v-search v-src-sel" data-src aria-label="Nguồn từ">${['all', ...new Set(all.map(srcName))].map((x) => `<option value="${esc(x)}" ${src === x ? 'selected' : ''}>${x === 'all' ? 'Tất cả nguồn' : esc(x)}</option>`).join('')}</select><input class="v-search" data-q placeholder="Tìm từ hoặc nghĩa..." value="${esc(q)}" aria-label="Tìm từ">
              <div class="seg">${[['list', 'Danh sách'], ['cards', 'Flashcard']].map((m) => `<button data-mode="${m[0]}" aria-pressed="${mode === m[0]}">${m[1]}</button>`).join('')}</div></div></div>
          <div id="v-body">${listHtml()}</div>`;
      },
      onClick(b) {
        const d = b.dataset; setTimeout(keep, 0);
        if (d.say) { A.tts.play(d.say); return; }
        if (d.known) { const K = known(); if (K[d.known]) delete K[d.known]; else K[d.known] = 1; store.save(); if (mode === 'cards' && K[d.known] && filter === 'learning') flipped = false; return true; }
        if (d.filter) { filter = d.filter; idx = 0; flipped = false; return true; }
        if (d.mode) { mode = d.mode; idx = 0; flipped = false; return true; }
        if (d.nav) { idx += +d.nav; flipped = false; return true; }
        if (b.hasAttribute('data-flip')) { flipped = !flipped; b.classList.toggle('on', flipped); return; }
      },
      onChange(e) { if (e.target.dataset.src === undefined) return; src = e.target.value; setTimeout(keep, 0); idx = 0; flipped = false; return true; },
      onInput(e) { if (e.target.dataset.q === undefined) return; q = e.target.value; idx = 0; document.getElementById('v-body').innerHTML = listHtml(); }
    };
  };

  /* ---------- Tập viết: chép theo mẫu ---------- */
  A.copyTexts = () => {
    const out = [];
    A.vocabList().filter((v) => v.ex).forEach((v, i) => out.push({ id: 'ex' + i, lv: 'short', title: v.w, sub: v.sno ? 'Buổi ' + v.sno : 'Topic ' + (v.topic || ''), text: v.ex }));
    A.VSTEP_SESSIONS.forEach((s) => s.parts.forEach((p) => p.pages.forEach((q, gi) => {
      if (q.kind === 'speak' && q.sample) out.push({ id: s.id + 'sp' + gi, lv: 'para', title: 'Đoạn nói mẫu', sub: 'Buổi ' + s.no + ' · ' + s.title, text: q.sample });
      if (q.kind === 'write' && q.sample) out.push({ id: s.id + 'wr' + gi, lv: 'essay', title: 'Bài viết mẫu', sub: 'Buổi ' + s.no + ' · ' + s.title, text: q.sample });
    })));
    (A.COPY_EXTRA || []).forEach((x, i) => out.push({ id: 'x' + i, lv: x.lv, title: x.title, sub: 'Mẫu câu VSTEP', text: x.text }));
    return out;
  };
  const LV = [['short', 'Câu ngắn'], ['para', 'Đoạn văn'], ['essay', 'Bài viết']];
  const nz = (c) => c.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\r/g, '');
  const mmss = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

  A.views.write = (h0, id0) => {
    const go = (h) => { if (location.hash !== h) location.hash = h; };
    const MID = h0 === 'dict' ? 'dict' : 'type';
    const isLk = (x) => x && A.modLocked(MID, A.copyTexts().filter((y) => y.lv === x.lv).findIndex((y) => y.id === x.id));
    let how = h0 === 'dict' ? 'dict' : 'copy', cur = id0 ? A.copyTexts().find((x) => x.id === id0) || null : null;
    if (isLk(cur)) { setTimeout(() => A.showModule(MID), 50); cur = null; }
    let
      lv = cur ? cur.lv : (sessionStorage.getItem('itts-write-lv') || 'short'), reveal = 0, hints = 0, shown = false, t0 = 0, secs = 0, timer = null, done = null;
    const best = () => (store.get().copyBest = store.get().copyBest || {});
    const hist = () => (store.get().copyHist = store.get().copyHist || {});
    const wpmOf = (text, sec) => Math.round(A.words(text) / Math.max(sec, 1) * 60);
    let lastTyped = 0;
    function stop() { clearInterval(timer); timer = null; }
    /* Bắt đầu tính giờ khi bấm Nghe hoặc khi gõ chữ đầu tiên */
    function startT() { if (t0 || done) return; t0 = Date.now(); timer = setInterval(() => { secs = Math.round((Date.now() - t0) / 1000); const el = document.getElementById('cp-time'); if (el) el.textContent = mmss(secs); }, 500); }
    function paint(typed) {
      const T = nz(cur.text), U = nz(typed);
      const hid = (i) => how === 'dict' && i >= reveal && /[A-Za-z0-9]/.test(T[i]);
      lastTyped = U.length;
      let ok = 0, html = '';
      for (let i = 0; i < T.length; i++) {
        const ch = T[i] === '\n' ? '↵\n' : esc(T[i]);
        if (i < U.length) { const g = U[i] === T[i]; if (g) ok++; html += `<span class="${g ? 'c-ok' : 'c-no'}">${ch}</span>`; }
        else html += `<span class="${i === U.length ? 'c-cur' : ''}${hid(i) ? ' c-hid' : i < reveal && how === 'dict' ? ' c-hint' : ''}">${hid(i) ? '•' : ch}</span>`;
      }
      return { html, ok, n: Math.min(U.length, T.length), total: T.length };
    }
    function cheer() {
      const L = hist()[how + ':' + cur.id] || []; if (!L.length) return '';
      const me = L[L.length - 1], prevs = L.slice(0, -1);
      const fast = Math.min(...L.map((x) => x.secs)), slow = Math.max(...L.map((x) => x.secs)), bestAcc = Math.max(...L.map((x) => x.acc));
      let line;
      if (!prevs.length) line = `${icon.flame(16)} Lần đầu chép bài này. Làm lại để phá kỷ lục ${mmss(me.secs)} của chính mình nhé!`;
      else {
        const last = prevs[prevs.length - 1], d = last.secs - me.secs, pf = Math.min(...prevs.map((x) => x.secs));
        if (me.secs < pf) line = `${icon.flame(16)} <b>Kỷ lục mới!</b> Nhanh hơn kỷ lục cũ ${pf - me.secs} giây.`;
        else if (d > 0) line = `${icon.bolt(16)} Nhanh hơn lần trước <b>${d} giây</b>. Tiến bộ rõ luôn!`;
        else if (d === 0) line = `${icon.bolt(16)} Bằng đúng lần trước. Giữ phong độ tốt lắm!`;
        else line = `${icon.bulb(16)} Chậm hơn lần trước ${-d} giây, nhưng ${me.acc >= last.acc ? 'chính xác không kém' : 'không sao'}. Chậm mà chắc vẫn hơn!`;
        if (me.acc > Math.max(...prevs.map((x) => x.acc))) line += ` Độ chính xác cao nhất từ trước đến giờ (${me.acc}%)!`;
      }
      return `<div class="cp-cheer"><p>${line}</p><div class="cp-recs">
        <div><small>Nhanh nhất</small><b>${mmss(fast)}</b><span>${wpmOf(cur.text, fast)} từ/phút</span></div>
        <div><small>Chậm nhất</small><b>${mmss(slow)}</b><span>${wpmOf(cur.text, slow)} từ/phút</span></div>
        <div><small>Chính xác nhất</small><b>${bestAcc}%</b><span>&nbsp;</span></div>
        <div><small>Số lần chép</small><b>${L.length}</b><span>lần</span></div></div></div>`;
    }
    function statsHtml() {
      const H = hist(), all = Object.entries(H).filter(([k]) => k.startsWith(how + ':'));
      if (!all.length) return '';
      const items = A.copyTexts(); let topW = 0, topT = '', tries = 0, accSum = 0;
      all.forEach(([k, L]) => { const it = items.find((x) => how + ':' + x.id === k); if (!it) return; L.forEach((x) => { tries++; accSum += x.acc; const w = wpmOf(it.text, x.secs); if (w > topW) { topW = w; topT = it.title; } }); });
      return `<section class="cp-stats"><div><small>Tốc độ cao nhất</small><b>${topW} từ/phút</b><span>${esc(topT)}</span></div><div><small>Bài đã chép</small><b>${all.length}</b><span>${tries} lượt</span></div><div><small>Chính xác trung bình</small><b>${Math.round(accSum / Math.max(tries, 1))}%</b><span>${how === 'dict' ? 'Nghe chép' : 'Chép theo mẫu'}</span></div></section>`;
    }
    function result() {
      const acc = Math.round(done.ok / done.total * 100), words = A.words(cur.text), wpm = Math.round(words / Math.max(secs, 1) * 60);
      const great = acc >= 95 && hints === 0, good = acc >= 80;
      const msg = great ? (secs < words * 2 ? 'Vừa nhanh vừa chuẩn, quá đỉnh luôn!' : 'Chép chuẩn từng chữ, giỏi lắm!') : acc >= 95 ? 'Chuẩn rồi! Lần sau thử không dùng gợi ý nhé.' : good ? 'Khá lắm rồi! Soát lại mấy chỗ tô vàng là chuẩn.' : 'Không sao đâu, chậm mà chắc. Thử lại lần nữa nhé, mình tin bạn làm được!';
      return `<div class="cp-res ${great ? 'ok' : good ? 'mid' : 'no'}">${cam(great ? 'win' : good ? 'ok' : 'sad', 72)}
        <div><strong>${msg}</strong><p class="bd-tease">${A.buddyName()}: ${A.line(great ? 'write' : good ? 'ok' : 'tease', secs)}</p><div class="chips" style="justify-content:flex-start;margin-top:8px"><span>Độ chính xác ${acc}%</span><span>Thời gian ${mmss(secs)}</span><span>${wpm} từ/phút</span>${hints ? `<span>Dùng ${hints} gợi ý</span>` : ''}</div></div>
        ${cheer()}
        <div class="cp-acts"><button class="btn b-o" data-again>Làm lại</button><button class="btn b-r" data-nextt>Bài tiếp ${icon.next(16)}</button></div></div>`;
    }
    function itemsHtml() {
      return `${A.modBanner(MID, `<div class="mod-trial">${icon.lock(16)}<span>Bạn đang dùng thử <b>${A.MODULES[MID].trial} bài đầu</b> mỗi mức miễn phí. Mở khóa toàn bộ với giá ${A.money(A.MODULES[MID].price)}.</span><button class="btn btn-sm b-o combo-btn" data-buymod="${MID}">${icon.cart(16)} Mua module</button></div>`)}<div class="grid g-other">${A.copyTexts().filter((x) => x.lv === lv).map((x, i) => {
        const b = best()[how + ':' + x.id], n = (hist()[how + ':' + x.id] || []).length;
        if (A.modLocked(MID, i)) return `<button class="card cp-item locked" data-buymod="${MID}"><span class="row"><b>${esc(x.title)}</b>${A.lockTag()}</span><small class="muted">${esc(x.sub)}</small><p>${esc(x.text.slice(0, 60))}…</p></button>`;
        return `<button class="card cp-item" data-pick="${x.id}"><span class="row"><b>${esc(x.title)}</b>${b ? `<span class="tag t-grn">${icon.check(12)} ${b.acc}% · ${mmss(b.secs)}${n > 1 ? ` · ${n} lần` : ''}</span>` : `<span class="tag t-gray">${A.words(x.text)} từ</span>`}</span><small class="muted">${esc(x.sub)}</small><p>${esc(x.text.slice(0, 110))}${x.text.length > 110 ? '…' : ''}</p></button>`;
      }).join('')}</div>`;
    }
    return {
      title: MID === 'dict' ? 'Nghe chép chính tả' : 'Luyện gõ nhanh',
      unmount() { stop(); },
      html() {
        if (!cur) return `<section class="card pad v-head">${cam('happy', 72)}<div><div class="eyebrow">Module · ${MID === 'dict' ? 'Nghe chép chính tả' : 'Luyện gõ nhanh'}</div><h2 style="font-size:24px">${MID === 'dict' ? 'Nghe và gõ lại thật chuẩn' : 'Chép lại câu mẫu thật nhanh, thật chuẩn'}</h2><p class="muted" style="font-size:14px">Gõ đúng tới đâu, chữ tô <b style="color:var(--grnI)">xanh</b> tới đó. Chép sai sẽ tô <b class="tx-amb">vàng</b>. Đồng hồ chạy khi bạn bắt đầu gõ.</p></div></section>
          <div class="row" style="gap:12px;align-items:center"><a class="btn btn-sm b-o" href="#/more">${icon.back()} Module khác</a><span class="muted" style="font-size:13px">${how === 'dict' ? 'Đoạn mẫu bị ẩn. Bấm Nghe, gõ lại những gì bạn nghe được.' : 'Nhìn đoạn mẫu và chép lại.'}</span></div>
          ${statsHtml()}
          <div class="filters">${LV.map((l) => `<button data-lv="${l[0]}" aria-pressed="${lv === l[0]}">${l[1]} <small>${A.copyTexts().filter((x) => x.lv === l[0]).length}</small></button>`).join('')}</div>${itemsHtml()}`;
        const p = paint('');
        return `<section class="card pad cp">
          <div class="row"><div><button class="btn btn-sm b-o" data-backlist>${icon.back()} Danh sách</button></div><div class="cp-time" aria-live="off">${icon.clock(18)} <span id="cp-time">${mmss(secs)}</span></div></div>
          ${A.buddyChips()}
          <div class="row" style="align-items:flex-end"><div><div class="eyebrow">${esc(cur.sub)} · ${how === 'dict' ? 'Nghe chép chính tả' : 'Chép theo mẫu'}</div><h2 style="font-size:20px">${esc(cur.title)}</h2></div><div class="row" style="gap:8px">${how === 'dict' ? `<button class="btn b-o btn-sm" data-listen>${icon.ear(16)} Nghe${A.tts.ok ? '' : ' (trình duyệt chưa hỗ trợ)'}</button>` : ''}<button class="btn b-o btn-sm" data-hint>${icon.bulb(16)} Gợi ý</button><button class="btn b-o btn-sm" data-showans>${icon.check(16)} Xem đáp án</button></div></div>
          <div id="cp-hint" class="cp-hint" hidden></div>
          <div class="cp-model" id="cp-model" aria-label="Đoạn mẫu">${p.html}</div>
          <div class="cp-bar"><div class="bar"><i id="cp-prog" style="width:0%"></i></div><span id="cp-stat" class="muted">0/${p.total} ký tự</span></div>
          <textarea id="cp-in" class="cp-in" rows="${cur.lv === 'short' ? 2 : cur.lv === 'para' ? 5 : 9}" placeholder="Gõ lại đoạn mẫu ở đây..." spellcheck="false" autocomplete="off" autocapitalize="off"></textarea>
          <div id="cp-out"></div></section>`;
      },
      onClick(b) {
        const d = b.dataset;
        if (d.lv) { lv = d.lv; sessionStorage.setItem('itts-write-lv', lv); return true; }
        if (d.how) { go('#/write/' + d.how); return; }
        if (b.hasAttribute('data-hint') && cur) {
          const T = nz(cur.text), inp = document.getElementById('cp-in'), U = nz(inp ? inp.value : '');
          let k = 0; while (k < U.length && U[k] === T[k]) k++;
          let e = k; while (e < T.length && T[e] === ' ') e++; while (e < T.length && !/[\s]/.test(T[e])) e++;
          const word = T.slice(k, e).trim();
          hints++; reveal = Math.max(reveal, e);
          const H = document.getElementById('cp-hint'); H.hidden = false;
          H.innerHTML = k < U.length ? `${icon.bulb(16)} Bạn gõ lệch từ ký tự thứ ${k + 1}. Chữ đúng tiếp theo là: <b>${esc(word || T.slice(k, k + 12))}</b>` : `${icon.bulb(16)} Từ tiếp theo: <b>${esc(word)}</b>`;
          document.getElementById('cp-model').innerHTML = paint(inp ? inp.value : '').html; if (inp) inp.focus(); return;
        }
        if (b.hasAttribute('data-showans') && cur) {
          shown = !shown; const H = document.getElementById('cp-hint'); H.hidden = !shown;
          if (shown) { hints++; reveal = nz(cur.text).length; H.innerHTML = `<b>Đáp án:</b><div class="cp-ans">${esc(cur.text)}</div>`; }
          const inp = document.getElementById('cp-in'); document.getElementById('cp-model').innerHTML = paint(inp ? inp.value : '').html; return;
        }
        if (b.hasAttribute('data-listen')) { startT(); A.tts.play(nz(cur.text).replace(/\n+/g, ' '), null); return; }
        if (d.pick) { go('#/write/' + how + '/' + d.pick); return; }
        if (b.hasAttribute('data-backlist')) { stop(); A.tts.stop(); sessionStorage.setItem('itts-write-lv', cur.lv); go('#/write/' + how); return; }
        if (b.hasAttribute('data-again')) { A.tts.stop(); secs = 0; t0 = 0; done = null; reveal = 0; hints = 0; shown = false; lastTyped = 0; stop(); return true; }
        if (b.hasAttribute('data-nextt')) { const L = A.copyTexts().filter((x) => x.lv === cur.lv), k = L.findIndex((x) => x.id === cur.id); if (isLk(L[(k + 1) % L.length])) { A.showModule(MID); return; } stop(); go('#/write/' + how + '/' + L[(k + 1) % L.length].id); return; }
      },
      onInput(e) {
        if (e.target.id !== 'cp-in' || !cur || done) return;
        const v = e.target.value;
        if (v) startT();
        const p = paint(v);
        document.getElementById('cp-model').innerHTML = p.html;
        document.getElementById('cp-prog').style.width = Math.round(p.n / p.total * 100) + '%';
        document.getElementById('cp-stat').textContent = `${p.n}/${p.total} ký tự · ${p.n - p.ok} chỗ sai`;
        if (nz(v).length >= p.total) {
          stop(); secs = Math.max(1, Math.round((Date.now() - t0) / 1000)); done = p;
          const acc = Math.round(p.ok / p.total * 100), B = best(), key = how + ':' + cur.id, prev = B[key];
          if (!prev || acc > prev.acc || (acc === prev.acc && secs < prev.secs)) B[key] = { acc, secs };
          const H = hist(); H[key] = H[key] || []; H[key].push({ acc, secs, hints, at: Date.now() }); if (H[key].length > 30) H[key].shift();
          store.addXP(acc >= 95 ? 10 : acc >= 80 ? 5 : 2); store.save();
          e.target.readOnly = true;
          document.getElementById('cp-time').textContent = mmss(secs);
          document.getElementById('cp-out').innerHTML = result();
        }
      },
      onKey(e) { if (e.target && e.target.id === 'cp-in' && (e.ctrlKey || e.metaKey) && e.key === 'v') e.preventDefault(); }
    };
  };
})(window.App);

;/* src/js/views/modules.js */
/* Module mua thêm: Luyện gõ nhanh + Nhìn tranh gõ từ vựng. Dùng thử vài bài, còn lại khóa. */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.MODULE_PRICE = 300000;
  A.MODULES = {
    vocab: { id: 'vocab', name: 'Bộ sưu tập từ vựng', unit: 'topic', href: '#/vocab', price: A.MODULE_PRICE, trial: 3, desc: 'Từ vựng theo topic có hình, phiên âm, nghĩa Anh và Việt, từ đồng nghĩa, trái nghĩa và câu ví dụ. Lưu từ vào sổ tay để ôn.', color: '#C2410C', tint: '#FFF1E4' },
    type: { id: 'type', name: 'Luyện gõ nhanh', href: '#/write/copy', price: A.MODULE_PRICE, trial: 3, desc: 'Nhìn câu mẫu và chép lại. Tăng tốc độ gõ, nhớ chính tả và mẫu câu VSTEP, có kỷ lục từ/phút.', color: '#1D4ED8', tint: '#E8F0FE' },
    dict: { id: 'dict', name: 'Nghe chép chính tả', href: '#/write/dict', price: A.MODULE_PRICE, trial: 3, desc: 'Đoạn mẫu bị ẩn, nghe rồi gõ lại. Luyện tai nghe, chính tả và trí nhớ câu.', color: '#9333EA', tint: '#F3E8FF' },
    pic: { id: 'pic', name: 'Nhìn tranh gõ từ vựng', href: '#/pic', price: A.MODULE_PRICE, trial: 2, desc: 'Nhìn hình, gõ đúng từ tiếng Anh. Học từ theo chủ đề, có gợi ý chữ cái và phát âm.', color: '#0F766E', tint: '#E0F5F2' }
  };
  const owned = (id) => !!((store.get().modules || {})[id]);
  A.modOwned = owned;
  A.modLocked = (id, idx) => idx >= A.MODULES[id].trial && (!owned(id) || (A.appActive && !A.appActive()));
  A.lockTag = () => `<span class="tag t-gray mod-lock">${icon.lock(12)} Mua để mở</span>`;
  A.showModule = (id) => {
    const M = A.MODULES[id];
    return A.dialog({
      cls: 'dlg-combo', title: 'Module ' + M.name,
      art: `<div class="cb-badge">${icon.cart(16)} Module mua thêm</div>`,
      html: `<p class="cb-sub">${esc(M.desc)}</p>
        <div class="cb-price"><b>${A.money(M.price)}</b><span>/ module</span></div><p class="acc-bonus">Mua một lần, sở hữu vĩnh viễn · dùng khi còn ít nhất 1 khóa còn hạn</p>
        <ul class="cb-list"><li>Mở khóa toàn bộ bài trong module</li><li>Lưu kỷ lục và lịch sử luyện tập</li><li>Bài mới cập nhật thường xuyên <em>(chi tiết sẽ cập nhật)</em></li></ul>
        <p class="cb-note">Bạn đang dùng thử ${id === 'vocab' ? M.trial + ' topic đầu' : id !== 'pic' ? M.trial + ' bài đầu mỗi mức' : M.trial + ' bài đầu'} miễn phí. Bấm bên dưới để nhắn Tutor mua module.</p>`,
      ok: 'Nhắn Tutor mua module', cancel: 'Để sau'
    }).then((ok) => { if (ok) window.dispatchEvent(new CustomEvent('tutor:open', { detail: 'Em muốn mua module ' + M.name + ' (' + A.money(M.price) + ').' })); });
  };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-buymod]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showModule(b.dataset.buymod); } }, true);

  /* ---------- Dữ liệu Nhìn tranh gõ từ ---------- */
  A.PIC_SETS = [
    { id: 'food', name: 'Đồ ăn & thức uống', words: [['🍎', 'apple', 'quả táo'], ['🍞', 'bread', 'bánh mì'], ['🥚', 'egg', 'quả trứng'], ['🍚', 'rice', 'cơm'], ['🥛', 'milk', 'sữa'], ['🍌', 'banana', 'quả chuối'], ['🧀', 'cheese', 'phô mai'], ['🍵', 'tea', 'trà']] },
    { id: 'animals', name: 'Động vật', words: [['🐶', 'dog', 'con chó'], ['🐱', 'cat', 'con mèo'], ['🐟', 'fish', 'con cá'], ['🐦', 'bird', 'con chim'], ['🐄', 'cow', 'con bò'], ['🐘', 'elephant', 'con voi'], ['🐒', 'monkey', 'con khỉ'], ['🐍', 'snake', 'con rắn']] },
    { id: 'school', name: 'Đồ dùng học tập', words: [['📚', 'books', 'những quyển sách'], ['✏️', 'pencil', 'bút chì'], ['🎒', 'backpack', 'ba lô'], ['📏', 'ruler', 'thước kẻ'], ['✂️', 'scissors', 'cái kéo'], ['💻', 'laptop', 'máy tính xách tay'], ['🗓️', 'calendar', 'lịch'], ['📎', 'paperclip', 'kẹp giấy']] },
    { id: 'transport', name: 'Phương tiện', words: [['🚗', 'car', 'xe ô tô'], ['🚌', 'bus', 'xe buýt'], ['🚲', 'bicycle', 'xe đạp'], ['✈️', 'plane', 'máy bay'], ['🚆', 'train', 'tàu hỏa'], ['🚢', 'ship', 'tàu thủy'], ['🏍️', 'motorbike', 'xe máy'], ['🚕', 'taxi', 'xe taxi']] },
    { id: 'weather', name: 'Thời tiết & thiên nhiên', words: [['☀️', 'sun', 'mặt trời'], ['🌧️', 'rain', 'mưa'], ['❄️', 'snow', 'tuyết'], ['🌈', 'rainbow', 'cầu vồng'], ['⛰️', 'mountain', 'ngọn núi'], ['🌊', 'wave', 'con sóng'], ['🌳', 'tree', 'cái cây'], ['🌙', 'moon', 'mặt trăng']] },
    { id: 'jobs', name: 'Nghề nghiệp', words: [['👩‍⚕️', 'doctor', 'bác sĩ'], ['👨‍🍳', 'chef', 'đầu bếp'], ['👩‍🏫', 'teacher', 'giáo viên'], ['👨‍🚒', 'firefighter', 'lính cứu hỏa'], ['👩‍🌾', 'farmer', 'nông dân'], ['👮', 'police officer', 'cảnh sát'], ['👨‍✈️', 'pilot', 'phi công'], ['👩‍🔬', 'scientist', 'nhà khoa học']] },
    { id: 'home', name: 'Nhà cửa', words: [['🛏️', 'bed', 'cái giường'], ['🪑', 'chair', 'cái ghế'], ['🚪', 'door', 'cửa ra vào'], ['🪟', 'window', 'cửa sổ'], ['🛁', 'bathtub', 'bồn tắm'], ['🔑', 'key', 'chìa khóa'], ['💡', 'lamp', 'đèn'], ['🧺', 'basket', 'cái giỏ']] },
    { id: 'body', name: 'Cơ thể & sức khỏe', words: [['👁️', 'eye', 'mắt'], ['👂', 'ear', 'tai'], ['👃', 'nose', 'mũi'], ['🦷', 'tooth', 'răng'], ['✋', 'hand', 'bàn tay'], ['🦶', 'foot', 'bàn chân'], ['💊', 'medicine', 'thuốc'], ['🤒', 'fever', 'sốt']] }
  ];
  const picBest = () => (store.get().picBest = store.get().picBest || {});

  A.views.pic = (sid) => {
    const si = sid ? A.PIC_SETS.findIndex((s) => s.id === sid) : -1, S = A.PIC_SETS[si];
    if (S && A.modLocked('pic', si)) { setTimeout(() => A.showModule('pic'), 50); return A.views.pic(); }
    let qi = 0, typed = '', res = [], hint = 0, state = null, root;
    const norm = (x) => x.trim().toLowerCase().replace(/\s+/g, ' ');
    function list() {
      return `<section class="card pad v-head">${cam('happy', 72)}<div><div class="eyebrow">Module · Nhìn tranh gõ từ vựng</div><h2 style="font-size:24px">Nhìn hình, gõ đúng từ tiếng Anh</h2><p class="muted" style="font-size:14px">Mỗi bài 8 từ theo chủ đề. Gõ xong bấm Enter. Bí thì bấm Gợi ý để mở từng chữ cái.</p></div></section>
        ${A.modBanner('pic', `<div class="mod-trial">${icon.lock(16)}<span>Bạn đang dùng thử <b>${A.MODULES.pic.trial} bài đầu</b> miễn phí. Mở khóa cả ${A.PIC_SETS.length} bài với giá ${A.money(A.MODULES.pic.price)}.</span><button class="btn btn-sm b-o combo-btn" data-buymod="pic">${icon.cart(16)} Mua module</button></div>`)}
        <div class="grid g-other">${A.PIC_SETS.map((s, i) => { const lk = A.modLocked('pic', i), b = picBest()[s.id]; return `<button class="card pic-set${lk ? ' locked' : ''}" ${lk ? `data-buymod="pic"` : `data-set="${s.id}"`}><span class="pic-row">${s.words.slice(0, 4).map((w) => `<span>${w[0]}</span>`).join('')}</span><span class="row"><b>Bài ${i + 1} · ${esc(s.name)}</b>${lk ? A.lockTag() : b != null ? `<span class="tag t-grn">${icon.check(12)} ${b}/8</span>` : `<span class="tag t-gray">8 từ</span>`}</span></button>`; }).join('')}</div>`;
    }
    function play() {
      if (qi >= S.words.length) {
        const ok = res.filter(Boolean).length;
        return `<section class="card pad pic-end">${cam(ok >= 7 ? 'win' : ok >= 5 ? 'ok' : 'sad', 96)}<h2>Đúng ${ok}/8 từ</h2><p class="bd-tease">${A.buddyName()}: ${A.line(ok >= 7 ? 'win' : ok >= 5 ? 'ok' : 'meh', ok)}</p>
          <div class="pic-sum">${S.words.map((w, i) => `<span class="${res[i] ? 'ok' : 'no'}">${w[0]} <b>${esc(w[1])}</b></span>`).join('')}</div>
          <div class="chips"><button class="btn b-o" data-act="back">Danh sách bài</button><button class="btn b-o" data-act="again">Làm lại</button>${si + 1 < A.PIC_SETS.length ? `<button class="btn b-r" data-act="nextset">Bài tiếp ${icon.next(16)}</button>` : ''}</div></section>`;
      }
      const W = S.words[qi], ans = W[1];
      const boxes = ans.split('').map((c, i) => c === ' ' ? '<i class="sp"></i>' : `<i>${i < hint || state ? esc(c) : ''}</i>`).join('');
      return `<section class="card pad pic-q">
        <div class="row"><button class="btn btn-sm b-o" data-act="back">${icon.back()} Danh sách</button><span class="muted">Bài ${si + 1} · ${esc(S.name)} · ${qi + 1}/8</span></div>
        <div class="bar" style="height:10px"><i style="width:${Math.round(qi / 8 * 100)}%"></i></div>
        <div class="pic-art" role="img" aria-label="Hình minh họa: ${esc(W[2])}">${W[0]}</div>
        <p class="muted pic-vi">Nghĩa: <b>${esc(W[2])}</b> · ${ans.replace(/ /g, '').length} chữ cái</p>
        <div class="pic-boxes" aria-hidden="true">${boxes}</div>
        <input id="pic-in" class="pic-in ${state || ''}" value="${esc(typed)}" ${state ? 'readonly' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ tiếng Anh…" aria-label="Gõ từ tiếng Anh cho hình">
        ${state ? (state === 'ok' ? A.fbSay(true, `Chính xác: <b>${esc(ans)}</b>`, 'ok', qi) : A.fbSay(false, `Đáp án: <b>${esc(ans)}</b>`, 'tease', qi)) : ''}
        <div class="chips">${state ? `<button class="btn b-r" data-act="next">Tiếp tục ${icon.next(16)}</button>` : `<button class="btn b-o" data-act="hint">${icon.bulb(16)} Gợi ý</button><button class="btn b-o" data-act="say">${icon.ear(16)} Nghe</button><button class="btn b-r" data-act="check">Kiểm tra</button>`}</div></section>`;
    }
    const draw = () => { if (root) { root.innerHTML = S ? play() : list(); const i = document.getElementById('pic-in'); if (i && !state) i.focus(); else { const n = root.querySelector('[data-act=next]'); if (n) n.focus(); } } };
    function check() {
      const ans = S.words[qi][1], ok = norm(typed) === ans;
      res[qi] = ok && hint === 0; state = ok ? 'ok' : 'no';
      if (ok) store.addXP(hint ? 1 : 3);
      A.tts.play(ans, null); draw();
    }
    return {
      title: 'Nhìn tranh gõ từ vựng',
      html: () => '<div id="pic-root" class="stack"></div>',
      mount() { root = document.getElementById('pic-root'); draw(); },
      unmount() { A.tts.stop(); },
      onClick(b) {
        const d = b.dataset;
        if (d.set) { location.hash = '#/pic/' + d.set; return; }
        if (d.act === 'back') { location.hash = '#/pic'; return; }
        if (d.act === 'check') return check();
        if (d.act === 'hint') { hint = Math.min(hint + 1, S.words[qi][1].length); typed = S.words[qi][1].slice(0, hint); return draw(); }
        if (d.act === 'say') { A.tts.play(S.words[qi][1], null); return; }
        if (d.act === 'next') { qi++; typed = ''; hint = 0; state = null; if (qi >= S.words.length) { const ok = res.filter(Boolean).length, B = picBest(); B[S.id] = Math.max(B[S.id] || 0, ok); store.save(); } return draw(); }
        if (d.act === 'again') { qi = 0; typed = ''; hint = 0; state = null; res = []; return draw(); }
        if (d.act === 'nextset') { const n = A.PIC_SETS[si + 1]; if (A.modLocked('pic', si + 1)) return A.showModule('pic'); location.hash = '#/pic/' + n.id; }
      },
      onInput(e) { if (e.target.id === 'pic-in') typed = e.target.value; },
      onKey(e) { if (e.key === 'Enter' && e.target.id === 'pic-in' && !state && typed.trim()) { e.preventDefault(); check(); } }
    };
  };

  /* ---------- Trang Module khác ---------- */
  A.views.more = () => ({
    title: 'Module khác',
    html() {
      const card = (M, n, art, free) => {
        const own = owned(M.id), u = M.unit || 'bài', act = A.appActive();
        return `<article class="card mod-card" style="--mc:${M.color};--mt:${M.tint}"><div class="mod-art">${art}</div><div class="mod-body"><div class="row" style="justify-content:flex-start;gap:8px"><h3>${M.name}</h3>${own ? (act ? '<span class="tag t-grn">Đã sở hữu</span>' : `<span class="tag t-amb">${icon.lock(12)} Tạm khóa</span>`) : `<span class="tag mod-try">Dùng thử ${free} ${u}</span>`}</div><p class="muted">${esc(M.desc)}</p>
          <p class="mod-n">${n} ${u} · ${own ? (act ? 'đã mở toàn bộ' : 'các khóa đã hết hạn, gia hạn 1 khóa để mở lại') : `${free} ${u} miễn phí, ${n - free} ${u} khóa ${icon.lock(13)}`}</p>
          <div class="mod-foot"><div class="mod-price"><b>${A.money(M.price)}</b><small>/ module</small></div><div class="row" style="gap:8px"><a class="btn b-o" href="${M.href}">${own ? 'Vào học' : 'Dùng thử'}</a>${own ? (act ? '' : '<button class="btn b-r" data-renew>Gia hạn khóa học</button>') : `<button class="btn b-r" data-buymod="${M.id}">${icon.cart(16)} Mua</button>`}</div></div></div></article>`;
      };
      const CT = A.copyTexts ? A.copyTexts() : [], tN = CT.length, tF = ['short', 'para', 'essay'].reduce((a, l) => a + Math.min(A.MODULES.type.trial, CT.filter((x) => x.lv === l).length), 0);
      return `<section class="card pad v-head">${cam('happy', 72)}<div><div class="eyebrow">Mua thêm</div><h2 style="font-size:24px">Module khác</h2><p class="muted" style="font-size:14px">Học thêm kỹ năng ngoài khóa chính. Mỗi module dùng thử miễn phí vài bài hoặc topic đầu, mua một lần ${A.money(A.MODULE_PRICE)} để mở toàn bộ. <b>Mua từ 2 module giảm 10% tổng.</b></p></div></section>
        ${A.expiryNote()}${A.modRuleBox()}
        <div class="mod-grid">${card(A.MODULES.vocab, A.VTOPICS.length, `<span>${icon.cards(48)}</span><small>${A.VTOPICS.length} topic · sổ tay riêng</small>`, A.MODULES.vocab.trial)}${card(A.MODULES.type, tN, `<span>${icon.keyboard(48)}</span><small>60 từ/phút</small>`, tF)}${card(A.MODULES.dict, tN, `<span>${icon.headphones(48)}</span><small>Nghe · gõ · so đáp án</small>`, tF)}${card(A.MODULES.pic, A.PIC_SETS.length, `<span>${icon.image(48)}</span><small>apple · dog · bicycle</small>`, A.MODULES.pic.trial)}${A.MODULES.shadow ? card(A.MODULES.shadow, A.SHADOW.length, `<span>${icon.mic(48)}</span><small>Nghe · nói theo · nghe lại</small>`, A.MODULES.shadow.trial) : ''}${A.MODULES.phrase ? card(A.MODULES.phrase, A.PHRASES.length, `<span>${icon.quote(48)}</span><small>I look forward to…</small>`, A.MODULES.phrase.trial) : ''}</div>`;
    }
  });
})(window.App);

;/* src/js/views/modules2.js */
/* Thêm 2 module: Shadowing (nghe, ghi âm nói theo, nghe lại) và Câu mẫu Writing (kho cụm câu + ghép câu).
   Nội dung trung tâm tự soạn theo dạng đề VSTEP / APTIS. */
(function (A) {
  const { esc, icon, cam, store } = A;
  Object.assign(A.MODULES, {
    shadow: { id: 'shadow', name: 'Shadowing', href: '#/shadow', price: A.MODULE_PRICE, trial: 2, desc: 'Nghe câu mẫu, ghi âm giọng mình nói theo rồi nghe lại để so. Luyện phát âm, ngữ điệu và độ trôi chảy cho phần Nói.', color: '#BE185D', tint: '#FDECF4' },
    phrase: { id: 'phrase', name: 'Câu mẫu Writing', unit: 'nhóm', href: '#/phrases', price: A.MODULE_PRICE, trial: 2, desc: 'Kho cụm câu mở bài, chuyển ý, kết luận cho thư và bài luận VSTEP, APTIS. Kèm bài tập ghép câu để nhớ lâu.', color: '#4338CA', tint: '#EEF0FF' }
  });
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const trialBox = (id, n, unit) => A.modBanner(id, `<div class="mod-trial">${icon.lock(16)}<span>Bạn đang dùng thử <b>${A.MODULES[id].trial} ${unit} đầu</b> miễn phí. Mở khóa cả ${n} ${unit} với giá ${A.money(A.MODULES[id].price)}.</span><button class="btn btn-sm b-o combo-btn" data-buymod="${id}">${icon.cart(16)} Mua module</button></div>`);

  /* ================= Shadowing ================= */
  A.SHADOW = [
    { id: 'me', name: 'Giới thiệu bản thân', lv: 'B1', s: ['My name is Lan, and I come from a small town in the north.', 'I’m currently working as an accountant in Hanoi.', 'In my free time, I usually go jogging in the park near my house.', 'I’ve been learning English for about three years.', 'I want to improve my speaking so that I can travel more confidently.'] },
    { id: 'weekend', name: 'Sở thích và cuối tuần', lv: 'B1', s: ['At the weekend, I like to sleep a bit later than usual.', 'On Saturday mornings, I often have coffee with my old friends.', 'I’m really into cooking, especially traditional Vietnamese dishes.', 'Sometimes we go for a short trip to the countryside.', 'It helps me relax and get ready for the new week.'] },
    { id: 'home', name: 'Quê hương', lv: 'B1', s: ['My hometown is famous for its beautiful beaches and fresh seafood.', 'It’s much quieter than big cities like Ho Chi Minh City.', 'The people there are friendly and always ready to help.', 'However, there aren’t many job opportunities for young people.', 'I hope my hometown will develop without losing its charm.'] },
    { id: 'work', name: 'Công việc và học tập', lv: 'B1–B2', s: ['What I like most about my job is meeting new people every day.', 'The most difficult part is dealing with tight deadlines.', 'I usually make a to-do list at the beginning of each week.', 'Working in a team has taught me to listen to other opinions.', 'In the future, I’d like to take on more responsibility.'] },
    { id: 'opinion', name: 'Nêu ý kiến (Part 3)', lv: 'B2', s: ['In my opinion, learning a foreign language opens many doors.', 'First of all, it gives you a clear advantage when looking for a job.', 'Another benefit is that you can understand other cultures better.', 'For example, I made friends with people from Japan through English.', 'All things considered, I believe it’s an investment worth making.'] },
    { id: 'solution', name: 'Thảo luận giải pháp (Part 2)', lv: 'B2', s: ['I think the best option would be a weekly sports day.', 'The main reason is that it encourages everyone to take part.', 'A free gym membership sounds good, but many people wouldn’t use it.', 'A healthy lunch menu is useful, although it doesn’t involve exercise.', 'That’s why I’d choose the sports day over the other two options.'] }
  ];
  const SB = () => (store.get().shadowBest = store.get().shadowBest || {});

  A.views.shadow = (sid) => {
    const si = sid ? A.SHADOW.findIndex((x) => x.id === sid) : -1, S = A.SHADOW[si];
    if (sid && !S) return A.views.notFound();
    if (S && A.modLocked('shadow', si)) { setTimeout(() => A.showModule('shadow'), 50); return A.views.shadow(); }
    let sDiff = 'all', qi = 0, hide = false, slow = false, rec = null, chunks = [], myURL = null, myAudio = null, rate = [], phase = 'idle', root;
    const stopAll = () => { A.tts.stop(); if (myAudio) { myAudio.pause(); myAudio = null; } if (rec && rec.state === 'recording') rec.stop(); };
    const say = (t, cb) => { const ok = A.tts.play(t, cb, slow ? 0.75 : undefined); if (!ok) A.toast('Trình duyệt chưa hỗ trợ đọc to.'); return ok; };
    function list() {
      return `<section class="card pad v-head">${cam('happy', 72)}<div><div class="eyebrow">Module · Shadowing</div><h2 style="font-size:24px">Nghe, nói theo, nghe lại</h2><p class="muted" style="font-size:14px">Mỗi bài 5 câu nói mẫu cho phần Nói VSTEP. Nghe mẫu, bấm ghi âm và nói theo đúng nhịp, rồi nghe lại để so với mẫu. Giọng của bạn chỉ lưu tạm trong trình duyệt, không gửi đi đâu.</p></div></section>
        ${trialBox('shadow', A.SHADOW.length, 'bài')}
        ${A.diffChips(A.SHADOW, (x) => x.lv, sDiff)}
        <div class="grid g-other">${A.SHADOW.map((x, i) => { if (!A.diffOk(sDiff, x.lv)) return ''; const lk = A.modLocked('shadow', i), b = SB()[x.id]; return `<button class="card sh-set${lk ? ' locked' : ''}" ${lk ? 'data-buymod="shadow"' : `data-go="#/shadow/${x.id}"`}><span class="row"><span class="tag t-gray">${A.diff(x.lv).name}</span>${lk ? A.lockTag() : b != null ? `<span class="tag t-grn">${icon.check(12)} ${b}/5 giống mẫu</span>` : '<span class="tag t-gray">5 câu</span>'}</span><b>Bài ${i + 1} · ${esc(x.name)}</b><small class="muted">“${esc(x.s[0])}”</small></button>`; }).join('')}</div>`;
    }
    function play() {
      if (qi >= S.s.length) {
        const g = rate.filter((r) => r === 2).length;
        return `<section class="card pad pic-end">${cam(g >= 4 ? 'win' : g >= 2 ? 'ok' : 'meh', 96)}<h2>${g}/5 câu giống mẫu</h2><p class="bd-tease">${A.buddyName()}: ${A.line(g >= 4 ? 'win' : g >= 2 ? 'ok' : 'meh', g)}</p>
          <div class="chips"><button class="btn b-o" data-act="back">Danh sách bài</button><button class="btn b-o" data-act="again">Luyện lại</button>${si + 1 < A.SHADOW.length ? `<button class="btn b-r" data-act="nextset">Bài tiếp ${icon.next(16)}</button>` : ''}</div></section>`;
      }
      const t = S.s[qi];
      return `<section class="card pad shd">
        <div class="row"><button class="btn btn-sm b-o" data-act="back">${icon.back()} Danh sách</button><span class="muted">Bài ${si + 1} · ${esc(S.name)} · ${qi + 1}/5</span></div>
        <div class="bar" style="height:8px"><i style="width:${qi * 20}%"></i></div>
        <div class="shd-line${hide ? ' blur' : ''}" aria-live="polite">${hide ? '<span class="vh">Câu đang ẩn</span>' : ''}<p ${hide ? 'aria-hidden="true"' : ''}>${esc(t)}</p></div>
        <div class="shd-opts"><button class="sh-tog" data-act="hide" aria-pressed="${hide}">${hide ? 'Hiện câu' : 'Ẩn câu (nghe không nhìn)'}</button><button class="sh-tog" data-act="slow" aria-pressed="${slow}">${slow ? 'Tốc độ: chậm' : 'Tốc độ: thường'}</button></div>
        <div class="shd-steps">
          <button class="shd-step" data-act="listen"><span>1</span><b>${phase === 'model' ? 'Đang phát…' : 'Nghe mẫu'}</b><small>Nghe kỹ nhịp và trọng âm</small></button>
          <button class="shd-step${phase === 'rec' ? ' rec' : ''}" data-act="rec"><span>2</span><b>${phase === 'rec' ? '■ Dừng ghi âm' : myURL ? 'Ghi âm lại' : 'Ghi âm nói theo'}</b><small>${phase === 'rec' ? 'Đang ghi, nói xong bấm dừng' : 'Bấm và nói theo câu mẫu'}</small></button>
          <button class="shd-step" data-act="compare" ${myURL ? '' : 'disabled'}><span>3</span><b>So sánh</b><small>Phát mẫu rồi phát giọng bạn</small></button>
        </div>
        ${myURL ? `<div class="shd-rate"><b>Bạn thấy giống mẫu chưa?</b><div class="chips">${['Chưa giống', 'Gần giống', 'Giống rồi'].map((x, k) => `<button class="btn btn-sm ${rate[qi] === k ? 'b-r' : 'b-o'}" data-rate="${k}">${x}</button>`).join('')}</div></div>` : `<p class="muted" style="font-size:13.5px">Mẹo: nói cùng lúc hoặc ngay sau mẫu, bắt chước cả chỗ ngắt và lên xuống giọng.</p>`}
        <div class="chips"><button class="btn b-r" data-act="next">${qi < 4 ? 'Câu tiếp' : 'Xong bài'} ${icon.next(16)}</button></div></section>`;
    }
    const draw = () => { if (root) root.innerHTML = S ? play() : list(); };
    async function record() {
      if (phase === 'rec') { rec.stop(); return; }
      stopAll();
      if (!navigator.mediaDevices || !window.MediaRecorder) { A.toast('Trình duyệt chưa cho ghi âm. Bạn vẫn có thể nói theo mẫu.'); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = []; rec = new MediaRecorder(stream);
        rec.ondataavailable = (e) => chunks.push(e.data);
        rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); if (myURL) URL.revokeObjectURL(myURL); myURL = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })); phase = 'idle'; draw(); };
        rec.start(); phase = 'rec'; draw();
      } catch (e) { A.toast('Chưa có quyền dùng micro. Hãy cho phép micro trong trình duyệt.'); }
    }
    return {
      title: 'Shadowing', crumb: ['#/more', 'Module khác'],
      html: () => '<div id="shd-root" class="stack"></div>',
      mount() { root = document.getElementById('shd-root'); draw(); },
      unmount() { stopAll(); if (myURL) URL.revokeObjectURL(myURL); },
      onClick(b) {
        const d = b.dataset;
        if (d.go) { location.hash = d.go; return; }
        if (d.diff) { sDiff = d.diff; draw(); return; }
        if (d.act === 'back') { stopAll(); location.hash = '#/shadow'; return; }
        if (d.act === 'hide') { hide = !hide; draw(); return; }
        if (d.act === 'slow') { slow = !slow; draw(); return; }
        if (d.act === 'listen') { stopAll(); phase = 'model'; draw(); if (!say(S.s[qi], () => { phase = 'idle'; draw(); })) { phase = 'idle'; draw(); } return; }
        if (d.act === 'rec') { record(); return; }
        if (d.act === 'compare') { stopAll(); say(S.s[qi], () => { myAudio = new Audio(myURL); myAudio.play().catch(() => {}); }); return; }
        if (d.rate != null) { rate[qi] = +d.rate; draw(); return; }
        if (d.act === 'next') {
          stopAll(); if (rate[qi] != null) store.addXP([1, 2, 3][rate[qi]]);
          if (myURL) { URL.revokeObjectURL(myURL); myURL = null; } qi++; phase = 'idle';
          if (qi >= S.s.length) { const g = rate.filter((r) => r === 2).length; SB()[S.id] = Math.max(SB()[S.id] || 0, g); store.save(); store.addXP(5); }
          draw(); return;
        }
        if (d.act === 'again') { qi = 0; rate = []; draw(); return; }
        if (d.act === 'nextset') { if (A.modLocked('shadow', si + 1)) return A.showModule('shadow'); location.hash = '#/shadow/' + A.SHADOW[si + 1].id; }
      }
    };
  };

  /* ================= Câu mẫu Writing ================= */
  A.PHRASES = [
    { id: 'open-mail', name: 'Mở thư', use: 'Thư / Email', p: [
      ['I am writing to enquire about the English course advertised on your website.', 'Tôi viết thư này để hỏi về khóa học tiếng Anh được quảng cáo trên trang web của quý vị.', 'Trang trọng'],
      ['I am writing with regard to my recent order.', 'Tôi viết thư liên quan đến đơn hàng gần đây của tôi.', 'Trang trọng'],
      ['Thank you for your email. It was great to hear from you.', 'Cảm ơn email của bạn. Rất vui khi nhận được tin bạn.', 'Thân mật'],
      ['Sorry I haven’t written for so long, but I’ve been really busy.', 'Xin lỗi lâu rồi mình không viết thư, dạo này mình bận quá.', 'Thân mật'],
      ['I hope this email finds you well.', 'Mong bạn vẫn khỏe khi nhận được thư này.', 'Thân mật / Trung tính'],
      ['Further to our phone conversation, I would like to confirm the details.', 'Tiếp theo cuộc điện thoại của chúng ta, tôi xin xác nhận lại các chi tiết.', 'Trang trọng']] },
    { id: 'request', name: 'Nêu mục đích và yêu cầu', use: 'Thư / Email', p: [
      ['I would be grateful if you could send me more information.', 'Tôi rất biết ơn nếu quý vị có thể gửi thêm thông tin.', 'Trang trọng'],
      ['Could you please let me know whether there are any places left?', 'Quý vị vui lòng cho tôi biết còn chỗ trống không?', 'Trang trọng'],
      ['I would like to request a full refund.', 'Tôi muốn yêu cầu hoàn tiền toàn bộ.', 'Phàn nàn'],
      ['I am afraid I must complain about the service I received.', 'Tôi e rằng tôi phải phàn nàn về dịch vụ tôi đã nhận.', 'Phàn nàn'],
      ['Would you mind helping me with something?', 'Bạn có phiền giúp mình một việc không?', 'Thân mật'],
      ['I was wondering if you could give me some advice.', 'Mình đang nghĩ không biết bạn có thể cho mình lời khuyên không.', 'Thân mật']] },
    { id: 'close-mail', name: 'Kết thư', use: 'Thư / Email', p: [
      ['I look forward to hearing from you.', 'Tôi mong sớm nhận được hồi âm của quý vị.', 'Trang trọng'],
      ['Please do not hesitate to contact me if you need any further information.', 'Xin đừng ngần ngại liên hệ nếu quý vị cần thêm thông tin.', 'Trang trọng'],
      ['Thank you in advance for your help.', 'Cảm ơn trước vì sự giúp đỡ của quý vị.', 'Trang trọng'],
      ['Write back soon and tell me all your news.', 'Viết thư lại sớm và kể mình nghe mọi chuyện nhé.', 'Thân mật'],
      ['Give my love to your family.', 'Gửi lời thăm gia đình bạn nhé.', 'Thân mật'],
      ['Let me know what you think.', 'Cho mình biết bạn nghĩ sao nhé.', 'Thân mật']] },
    { id: 'intro', name: 'Mở bài luận', use: 'Bài luận', p: [
      ['It is often argued that technology has made our lives easier.', 'Người ta thường cho rằng công nghệ đã làm cuộc sống dễ dàng hơn.', 'Diễn đạt lại đề'],
      ['In recent years, there has been a growing debate about online learning.', 'Những năm gần đây, có nhiều tranh luận về việc học trực tuyến.', 'Đặt vấn đề'],
      ['This essay will discuss both views before giving my own opinion.', 'Bài luận này sẽ bàn về cả hai quan điểm trước khi đưa ra ý kiến riêng.', 'Nêu hướng bài'],
      ['There are several reasons for this trend, as well as some possible solutions.', 'Có vài nguyên nhân cho xu hướng này, cũng như một số giải pháp khả thi.', 'Nêu hướng bài'],
      ['While some people believe that cities are better places to live, others disagree.', 'Trong khi một số người cho rằng thành phố là nơi tốt hơn để sống, những người khác không đồng ý.', 'Hai quan điểm'],
      ['Nowadays, more and more young people are choosing to work from home.', 'Ngày nay, ngày càng nhiều người trẻ chọn làm việc tại nhà.', 'Đặt vấn đề']] },
    { id: 'opinion', name: 'Nêu quan điểm', use: 'Bài luận', p: [
      ['In my opinion, the advantages clearly outweigh the disadvantages.', 'Theo tôi, ưu điểm rõ ràng nhiều hơn nhược điểm.', 'Quan điểm'],
      ['I strongly believe that education should be free for everyone.', 'Tôi tin chắc rằng giáo dục nên miễn phí cho mọi người.', 'Quan điểm mạnh'],
      ['From my point of view, this is a positive development.', 'Theo quan điểm của tôi, đây là một bước phát triển tích cực.', 'Quan điểm'],
      ['I partly agree with this statement.', 'Tôi đồng ý một phần với nhận định này.', 'Đồng ý một phần'],
      ['It seems to me that the government should take more action.', 'Với tôi, có vẻ như chính phủ nên hành động nhiều hơn.', 'Quan điểm nhẹ'],
      ['Personally, I am in favour of a four-day working week.', 'Cá nhân tôi ủng hộ tuần làm việc bốn ngày.', 'Quan điểm']] },
    { id: 'add', name: 'Thêm ý và ví dụ', use: 'Bài luận', p: [
      ['Firstly, online courses allow students to study at their own pace.', 'Thứ nhất, khóa học trực tuyến cho phép học viên học theo tốc độ riêng.', 'Liệt kê'],
      ['In addition, it saves a great deal of time and money.', 'Thêm vào đó, nó tiết kiệm rất nhiều thời gian và tiền bạc.', 'Thêm ý'],
      ['Another important point is that people become more independent.', 'Một điểm quan trọng khác là con người trở nên tự lập hơn.', 'Thêm ý'],
      ['For example, many students in Vietnam now learn English through apps.', 'Ví dụ, nhiều học sinh ở Việt Nam hiện học tiếng Anh qua ứng dụng.', 'Ví dụ'],
      ['A good illustration of this is the rise of electric motorbikes.', 'Một minh họa rõ cho điều này là sự phát triển của xe máy điện.', 'Ví dụ'],
      ['As a result, air quality in big cities has improved.', 'Kết quả là chất lượng không khí ở các thành phố lớn đã cải thiện.', 'Kết quả']] },
    { id: 'contrast', name: 'Đối lập và nhượng bộ', use: 'Bài luận', p: [
      ['However, there are also some serious drawbacks.', 'Tuy nhiên, cũng có một số nhược điểm nghiêm trọng.', 'Đối lập'],
      ['On the other hand, studying alone can be lonely.', 'Mặt khác, học một mình có thể cô đơn.', 'Đối lập'],
      ['Although public transport is cheap, it is often crowded.', 'Mặc dù giao thông công cộng rẻ, nó thường đông đúc.', 'Nhượng bộ'],
      ['Despite these benefits, many people are still unconvinced.', 'Bất chấp những lợi ích này, nhiều người vẫn chưa bị thuyết phục.', 'Nhượng bộ'],
      ['It is true that cities offer more jobs; nevertheless, living costs are high.', 'Đúng là thành phố có nhiều việc làm; tuy vậy, chi phí sống cao.', 'Nhượng bộ'],
      ['In contrast, life in the countryside is slower and more relaxed.', 'Ngược lại, cuộc sống ở nông thôn chậm và thư thái hơn.', 'Đối lập']] },
    { id: 'conclude', name: 'Kết luận', use: 'Bài luận', p: [
      ['In conclusion, I believe that both sides have valid points.', 'Tóm lại, tôi tin rằng cả hai phía đều có lý.', 'Kết luận'],
      ['To sum up, the benefits of this trend are greater than its problems.', 'Tóm lại, lợi ích của xu hướng này lớn hơn vấn đề của nó.', 'Kết luận'],
      ['All things considered, governments and individuals must work together.', 'Xét mọi mặt, chính phủ và cá nhân phải cùng hành động.', 'Kết luận'],
      ['Overall, it is clear that this problem has no simple solution.', 'Nhìn chung, rõ ràng vấn đề này không có giải pháp đơn giản.', 'Kết luận'],
      ['For these reasons, I would recommend investing in public transport.', 'Vì những lý do này, tôi đề xuất đầu tư vào giao thông công cộng.', 'Đề xuất'],
      ['If these steps are taken, the situation will improve in the near future.', 'Nếu thực hiện các bước này, tình hình sẽ cải thiện trong tương lai gần.', 'Dự đoán']] }
  ];
  const PB = () => (store.get().phraseBest = store.get().phraseBest || {});
  /* Chia câu thành 4–5 cụm để ghép */
  const chunkify = (s) => { const w = s.split(' '), n = w.length > 12 ? 5 : 4, size = Math.ceil(w.length / n), out = []; for (let i = 0; i < w.length; i += size) out.push(w.slice(i, i + size).join(' ')); return out; };

  A.views.phrases = (gid) => {
    const gi = gid ? A.PHRASES.findIndex((x) => x.id === gid) : -1, G = A.PHRASES[gi];
    if (gid && !G) return A.views.notFound();
    if (G && A.modLocked('phrase', gi)) { setTimeout(() => A.showModule('phrase'), 50); return A.views.phrases(); }
    let mode = 'learn', ex = null, root;
    const newEx = () => { const Q = shuffle(G.p).slice(0, 4).map((p) => { const c = chunkify(p[0]); return { p, c, pool: shuffle(c.map((x, i) => i)), built: [], state: null }; }); return { Q, i: 0, right: 0 }; };
    function list() {
      return `<section class="card pad v-head">${cam('happy', 72)}<div><div class="eyebrow">Module · Câu mẫu Writing</div><h2 style="font-size:24px">Cụm câu “ăn điểm” cho thư và bài luận</h2><p class="muted" style="font-size:14px">${A.PHRASES.length} nhóm, mỗi nhóm 6 câu mẫu có nghĩa tiếng Việt và cách dùng. Học xong thì làm bài ghép câu để nhớ lâu.</p></div></section>
        ${trialBox('phrase', A.PHRASES.length, 'nhóm')}
        <div class="grid g-other">${A.PHRASES.map((x, i) => { const lk = A.modLocked('phrase', i), b = PB()[x.id]; return `<button class="card ph-set${lk ? ' locked' : ''}" ${lk ? 'data-buymod="phrase"' : `data-go="#/phrases/${x.id}"`}><span class="row"><span class="tag t-gray">${esc(x.use)}</span>${lk ? A.lockTag() : b != null ? `<span class="tag t-grn">${icon.check(12)} Ghép đúng ${b}/4</span>` : '<span class="tag t-gray">6 câu</span>'}</span><b>Nhóm ${i + 1} · ${esc(x.name)}</b><small class="muted">${esc(x.p[0][0])}</small></button>`; }).join('')}</div>`;
    }
    function learn() {
      return `<section class="card pad stack"><div class="row"><button class="btn btn-sm b-o" data-act="back">${icon.back()} Danh sách</button><span class="muted">Nhóm ${gi + 1} · ${esc(G.name)} · ${esc(G.use)}</span></div>
        <ul class="ph-list">${G.p.map((p) => `<li><div><b>${esc(p[0])}</b><span>${esc(p[1])}</span></div><div class="ph-act"><span class="tag t-gray">${esc(p[2])}</span><button class="nt-ib" data-say="${esc(p[0])}" aria-label="Nghe câu">${icon.ear(16)}</button></div></li>`).join('')}</ul>
        <div class="chips"><button class="btn b-r" data-act="ex">Làm bài ghép câu ${icon.next(16)}</button></div></section>`;
    }
    function exercise() {
      if (ex.i >= ex.Q.length) {
        return `<section class="card pad pic-end">${cam(ex.right >= 3 ? 'win' : ex.right >= 2 ? 'ok' : 'meh', 96)}<h2>Ghép đúng ${ex.right}/4 câu</h2><p class="bd-tease">${A.buddyName()}: ${A.line(ex.right >= 3 ? 'win' : ex.right >= 2 ? 'ok' : 'meh', ex.right)}</p>
          <div class="chips"><button class="btn b-o" data-act="learn">Xem lại câu mẫu</button><button class="btn b-o" data-act="ex">Làm lại</button>${gi + 1 < A.PHRASES.length ? `<button class="btn b-r" data-act="nextset">Nhóm tiếp ${icon.next(16)}</button>` : ''}</div></section>`;
      }
      const q = ex.Q[ex.i], ans = q.built.map((k) => q.c[k]).join(' ');
      return `<section class="card pad stack ph-ex"><div class="row"><button class="btn btn-sm b-o" data-act="learn">${icon.back()} Câu mẫu</button><span class="muted">Ghép câu ${ex.i + 1}/4</span></div>
        <div class="bar" style="height:8px"><i style="width:${ex.i * 25}%"></i></div>
        <p class="ph-vi">${esc(q.p[1])}</p>
        <div class="ph-built${q.state ? ' ' + q.state : ''}" aria-live="polite">${q.built.length ? q.built.map((k, j) => `<button class="ph-chip on" data-un="${j}" ${q.state ? 'disabled' : ''}>${esc(q.c[k])}</button>`).join('') : '<span class="muted">Bấm các cụm bên dưới theo đúng thứ tự</span>'}</div>
        <div class="ph-pool">${q.pool.filter((k) => !q.built.includes(k)).map((k) => `<button class="ph-chip" data-pick="${k}" ${q.state ? 'disabled' : ''}>${esc(q.c[k])}</button>`).join('')}</div>
        ${q.state ? `${q.state === 'ok' ? A.fbSay(true, `Chính xác: <b>${esc(q.p[0])}</b>`, 'ok', ex.i || 0) : A.fbSay(false, `Câu đúng: <b>${esc(q.p[0])}</b>`, 'tease', ex.i || 0)}<div class="chips"><button class="btn b-r" data-act="exnext">Tiếp ${icon.next(16)}</button></div>`
          : `<div class="chips"><button class="btn b-o" data-act="clear" ${q.built.length ? '' : 'disabled'}>Xóa</button><button class="btn b-r" data-act="check" ${q.built.length === q.c.length ? '' : 'disabled'}>Kiểm tra</button></div>`}
        <span class="vh">${esc(ans)}</span></section>`;
    }
    const draw = () => { if (root) root.innerHTML = !G ? list() : mode === 'ex' ? exercise() : learn(); };
    return {
      title: G ? 'Câu mẫu · ' + G.name : 'Câu mẫu Writing', crumb: G ? ['#/phrases', 'Câu mẫu Writing'] : ['#/more', 'Module khác'],
      html: () => '<div id="ph-root" class="stack"></div>',
      mount() { root = document.getElementById('ph-root'); draw(); },
      unmount() { A.tts.stop(); },
      onClick(b) {
        const d = b.dataset;
        if (d.go) { location.hash = d.go; return; }
        if (d.say) { A.tts.play(d.say); return; }
        if (d.act === 'back') { location.hash = '#/phrases'; return; }
        if (d.act === 'learn') { mode = 'learn'; draw(); return; }
        if (d.act === 'ex') { mode = 'ex'; ex = newEx(); draw(); return; }
        if (d.act === 'nextset') { if (A.modLocked('phrase', gi + 1)) return A.showModule('phrase'); location.hash = '#/phrases/' + A.PHRASES[gi + 1].id; return; }
        const q = ex && ex.Q[ex.i]; if (!q) return;
        if (d.pick != null) q.built.push(+d.pick);
        else if (d.un != null) q.built.splice(+d.un, 1);
        else if (d.act === 'clear') q.built = [];
        else if (d.act === 'check') { const ok = q.built.map((k) => q.c[k]).join(' ') === q.p[0]; q.state = ok ? 'ok' : 'no'; if (ok) { ex.right++; store.addXP(3); } A.tts.play(q.p[0]); }
        else if (d.act === 'exnext') { ex.i++; if (ex.i >= ex.Q.length) { PB()[G.id] = Math.max(PB()[G.id] || 0, ex.right); store.save(); } }
        draw();
      }
    };
  };
})(window.App);

;/* src/js/views/vtopics.js */
/* Bộ sưu tập từ vựng theo Topic: danh sách topic dạng lưới thẻ và trang chi tiết dạng bảng */
(function (A) {
  const { esc, icon, store } = A;
  const NB = () => (store.get().notebook = store.get().notebook || {});
  const inNB = (w) => !!NB()[w];
  const done = (t) => t.words.filter((w) => inNB(w[0])).length;
  const plus = (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
  const speaker = (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

  A.vcrumb = (items) => `<nav class="vcrumb" aria-label="Đường dẫn">${items.map((x, i) => x[1] && i < items.length - 1 ? `<a href="${x[1]}">${esc(x[0])}</a>` : `<span${i === items.length - 1 ? ' aria-current="page"' : ''}>${esc(x[0])}</span>`).join(`<i aria-hidden="true">›</i>`)}</nav>`;

  /* Ảnh bìa tự vẽ: nền chuyển màu, vài hình khối và 3 hình minh họa */
  const cover = (t) => `<svg class="vt-cover" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ảnh bìa topic ${esc(t.name)}">
    <defs><linearGradient id="g-${t.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.c1}"/><stop offset="1" stop-color="${t.c2}"/></linearGradient></defs>
    <rect width="400" height="190" fill="url(#g-${t.id})"/>
    <circle cx="340" cy="30" r="70" fill="#fff" opacity=".45"/><circle cx="40" cy="180" r="60" fill="#fff" opacity=".4"/><rect x="150" y="120" width="120" height="120" rx="30" fill="#fff" opacity=".35" transform="rotate(18 210 180)"/>
    <text x="95" y="128" font-size="74" text-anchor="middle">${t.art[0]}</text><text x="210" y="112" font-size="88" text-anchor="middle">${t.art[1]}</text><text x="315" y="138" font-size="62" text-anchor="middle">${t.art[2]}</text></svg>`;

  let vDiff = 'all';
  A.views.vocab = (tid) => {
    let T = tid ? A.vtopic(tid) : null;
    if (tid && !T) return A.views.notFound();
    const lk = (t) => A.modLocked('vocab', A.VTOPICS.indexOf(t));
    if (T && lk(T)) { setTimeout(() => A.showModule('vocab'), 50); T = null; }
    const MC = ['Module khác', '#/more'];
    function list() {
      const nb = Object.keys(NB()).length;
      return `${A.vcrumb([MC, ['Bộ sưu tập từ vựng', '#/vocab'], ['Topic']])}
        <div class="row vt-head"><h2>Danh sách Topic</h2><a class="btn b-o btn-sm" href="#/vocab/mine">${icon.cards(16)} Sổ tay của tôi${nb ? ` (${nb})` : ''}</a></div>
        ${A.modBanner('vocab', `<div class="mod-trial">${icon.lock(16)}<span>Bạn đang dùng thử <b>${A.MODULES.vocab.trial} topic đầu</b> miễn phí. Mở khóa cả ${A.VTOPICS.length} topic với giá ${A.money(A.MODULES.vocab.price)}. Sổ tay của tôi luôn dùng miễn phí.</span><button class="btn btn-sm b-o combo-btn" data-buymod="vocab">${icon.cart(16)} Mua module</button></div>`)}
        ${A.diffChips(A.VTOPICS, (t) => t.level, vDiff)}
        <div class="vt-grid">${A.VTOPICS.map((t) => { if (!A.diffOk(vDiff, t.level)) return ''; const n = done(t), N = t.words.length, L = lk(t); return `<a class="vt-card${L ? ' locked' : ''}" href="#/vocab/t/${t.id}"${L ? ' data-buymod="vocab"' : ''}>
          <div class="vt-img">${cover(t)}${L ? `<span class="vt-lock">${icon.lock(14)} Mua để mở</span>` : ''}</div>
          <div class="vt-body"><h3>${esc(t.name)}</h3><small>${esc(t.vi)}</small>
          <div class="vt-prog"><span class="vt-bar"><i style="width:${Math.round(n / N * 100)}%"></i></span><span>${n}/${N}</span></div></div></a>`; }).join('')}</div>`;
    }
    function detail() {
      const all = T.words.every((w) => inNB(w[0]));
      const rows = T.words.map((w) => { const on = inNB(w[0]); return `<tr class="${on ? 'on' : ''}">
        <td class="c-add"><button class="vt-plus${on ? ' on' : ''}" data-nb="${esc(w[0])}" aria-pressed="${on}" aria-label="${on ? 'Bỏ khỏi' : 'Thêm vào'} sổ tay: ${esc(w[0])}">${on ? icon.check(18) : plus()}</button></td>
        <td class="c-word"><div class="vt-w"><div><b>${esc(w[0])} <em>(${esc(w[1])})</em></b><span class="ipa">${esc(w[2])}</span></div><button class="vt-say" data-say="${esc(w[0])}" aria-label="Nghe ${esc(w[0])}">${speaker()}</button></div></td>
        <td class="c-img"><span class="vt-pic" role="img" aria-label="Hình minh họa ${esc(w[0])}">${w[3]}</span></td>
        <td data-h="Nghĩa (Anh)" class="c-en">${esc(w[4])}</td>
        <td data-h="Nghĩa (Việt)" class="c-vi">${esc(w[5])}</td>
        <td data-h="Cấp độ" class="c-lvl"><b>${esc(w[6])}</b></td>
        <td data-h="Trái nghĩa">${esc(w[7]) || '<span class="muted">–</span>'}</td>
        <td data-h="Đồng nghĩa">${esc(w[8]).split(', ').join('<br>') || '<span class="muted">–</span>'}</td>
        <td data-h="Ví dụ" class="c-ex">${esc(w[9])}</td></tr>`; }).join('');
      const n = done(T);
      return `${A.vcrumb([MC, ['Bộ sưu tập từ vựng', '#/vocab'], [T.name]])}
        <div class="row vt-head"><div><h2>Topic ${esc(T.name)}</h2><p class="muted">${esc(T.vi)} · ${T.words.length} từ · Đã lưu ${n}/${T.words.length} vào sổ tay</p></div><a class="btn b-o btn-sm" href="#/vocab/mine">${icon.cards(16)} Sổ tay của tôi</a></div>
        <div class="vt-table-wrap" tabindex="0" aria-label="Bảng từ vựng"><table class="vt-table">
          <thead><tr><th class="c-add"><button class="vt-plus head${all ? ' on' : ''}" data-nball aria-label="${all ? 'Bỏ tất cả khỏi sổ tay' : 'Thêm tất cả vào sổ tay'}" title="${all ? 'Bỏ tất cả khỏi sổ tay' : 'Thêm tất cả vào sổ tay'}">${all ? icon.check(18) : plus()}</button></th><th>New word</th><th>Image</th><th>Meaning in English</th><th>Meaning in Vietnamese</th><th>Level</th><th>Antonyms</th><th>Synonyms</th><th>Example</th></tr></thead>
          <tbody>${rows}</tbody></table></div>`;
    }
    return {
      title: T ? 'Topic ' + T.name : 'Bộ sưu tập từ vựng',
      html: () => `<div class="stack vt">${T ? detail() : list()}</div>`,
      onClick(b) {
        const d = b.dataset;
        if (d.diff) { vDiff = d.diff; return true; }
        if (d.say) { A.tts.play(d.say); return; }
        if (d.nb) { const K = NB(); if (K[d.nb]) delete K[d.nb]; else { K[d.nb] = T.id; A.toast('Đã thêm "' + d.nb + '" vào sổ tay'); } store.save(); return true; }
        if (b.hasAttribute('data-nball')) { const K = NB(), all = T.words.every((w) => K[w[0]]); T.words.forEach((w) => { if (all) delete K[w[0]]; else K[w[0]] = T.id; }); store.save(); A.toast(all ? 'Đã bỏ cả topic khỏi sổ tay' : 'Đã thêm ' + T.words.length + ' từ vào sổ tay'); return true; }
      }
    };
  };
})(window.App);

;/* src/js/account.js */
/* Thời hạn tài khoản (6 hoặc 12 tháng) và danh sách khóa/gói đã mua. Dữ liệu mẫu cho bản demo.
   Quy tắc: mỗi gói, khóa, module, combo mua thêm cộng đúng số tháng ghi trong gói vào hạn dùng. */
(function (A) {
  const { esc, icon, store } = A;
  const DAY = 864e5;
  const d0 = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const addM = (d, m) => { const x = new Date(d), day = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + m); x.setDate(Math.min(day, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); return x; };
  A.fmtDate = (d) => new Date(d).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });

  /* Số tháng cộng thêm cho từng loại sản phẩm (số tạm, team chỉnh tại đây) */
  /* Giá gia hạn tính theo giá mua ban đầu của các khóa đang sở hữu (gói gốc 6 tháng).
     3 tháng = 30% · 6 tháng = 50% · 12 tháng = 80% giá gốc; gói càng dài càng rẻ theo tháng. Làm tròn 10.000đ. */
  A.RENEW = [{ months: 3, rate: 0.3 }, { months: 6, rate: 0.5 }, { months: 12, rate: 0.8 }];
  A.COURSE_PAID = { 'Khóa VSTEP B1': 4500000, 'Khóa VSTEP B2': 5000000 };
  const round10k = (n) => Math.round(n / 10000) * 10000;
  A.renewBase = () => A.account().items.filter((x) => x.kind === 'Khóa học').map((x) => [x.name, x.price || A.COURSE_PAID[x.name] || 0]);
  A.renewPlans = () => { const base = A.renewBase().reduce((s, x) => s + x[1], 0); return A.RENEW.map((r) => ({ id: 'm' + r.months, name: 'Gia hạn ' + r.months + ' tháng', kind: 'Gói gia hạn · ' + Math.round(r.rate * 100) + '% giá gốc', months: r.months, rate: r.rate, price: round10k(base * r.rate), perMonth: round10k(base * r.rate / r.months) })); };
  A.EXTRA_MONTHS = { module: 3, combo: 3, course: 6 };
  A.COMBO = { name: 'Chấm 10 bài 1-1 / Mock test', price: 2000000 };
  /* Bảng giá niêm yết (team gửi 10/12) */
  A.APP_PLANS = [
    { id: 'pkg05', name: 'Combo Toàn diện', sub: 'App 6 tháng + Mentor không giới hạn 3 tháng · tiết kiệm 150.000đ', price: 1690000, months: 6, mentorMonths: 3, best: true, hero: true },
    { id: 'pkg01', name: 'App Tự học 6 tháng', sub: '81.700đ/tháng', price: 490000, months: 6 },
    { id: 'pkg02', name: 'App Tự học 12 tháng', sub: '65.800đ/tháng · tiết kiệm 190.000đ', price: 790000, months: 12 }
  ];
  A.MODULE_OFF = 0.1; /* mua từ 2 module giảm 10% tổng */

  /* Mỗi khóa có hạn riêng, tính từ ngày mua (6 hoặc 12 tháng), gia hạn theo từng khóa.
     Module dùng được khi còn ít nhất 1 khóa còn hạn. Dữ liệu mẫu: B1 sắp hết hạn, B2 còn dài. */
  const CID = { 'Khóa VSTEP B1': 'vstep-b1', 'Khóa VSTEP B2': 'vstep-b2' };
  A.account = () => {
    const st = store.get();
    if (!st.account || !st.account.v2) {
      const now = d0(Date.now());
      st.account = { v2: 1, items: [
        { name: 'Khóa VSTEP B1', cid: 'vstep-b1', kind: 'Khóa học', at: +now - 157 * DAY, months: 6, price: 4500000 },
        { name: 'Khóa VSTEP B2', cid: 'vstep-b2', kind: 'Khóa học', at: +now - 40 * DAY, months: 12, price: 5000000 }
      ] };
      store.save();
    }
    const now = d0(Date.now());
    const items = st.account.items.slice().sort((a, b) => a.at - b.at).map((x) => {
      const end = addM(x.at, x.months + (x.ext || 0)), left = Math.max(0, Math.round((end - now) / DAY)), total = Math.round((end - x.at) / DAY);
      return Object.assign({}, x, { cid: x.cid || CID[x.name], short: x.name.replace(/^Khóa /, ''), end, left, total, pct: Math.round(left / Math.max(total, 1) * 100) });
    });
    const active = items.filter((x) => x.left > 0), last = items.reduce((m, x) => (!m || x.end > m.end ? x : m), null);
    /* end / left: ngày khóa còn hạn lâu nhất, cũng là hạn dùng module */
    return { items, active, end: last ? last.end : now, left: last ? last.left : 0, soon: items.filter((x) => x.left > 0 && x.left <= 30), expired: items.filter((x) => x.left <= 0) };
  };

  const plusSvg = (s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
  const state = (left) => left <= 0 ? ['t-red', 'Đã hết hạn'] : left <= 30 ? ['t-amb', 'Sắp hết hạn'] : ['t-grn', 'Đang hoạt động'];

  /* Mentor: tính theo buổi (dữ liệu giá đã chốt: 120.000đ/buổi, combo 5 buổi giảm 10%) */
  A.MENTOR_PRICE = 120000;
  A.MENTOR = [
    { id: 'mt1', name: 'Buổi lẻ', qty: true, months: 0, sub: '120.000đ/buổi' },
    { id: 'mt5', name: 'Combo 5 buổi', price: 540000, months: 0, sub: 'Giảm 10% · gốc 600.000đ', best: true },
    { id: 'combo', name: 'Chấm 10 bài 1-1 / Mock test', price: 2000000, months: 0, sub: 'Cùng giáo viên, chấm và chữa Viết, Nói' }
  ];
  /* Mentor theo tháng (giá tạm): số buổi cố định mỗi tuần, ưu đãi so với mua lẻ 120.000đ/buổi */
  A.MENTOR_MONTHLY = [
    { id: 'mu1', name: 'Không giới hạn 1 tháng', sub: 'Hỏi bài, chữa bài với Mentor không giới hạn', price: 500000 },
    { id: 'mu3', name: 'Không giới hạn 3 tháng', sub: '450.000đ/tháng · tiết kiệm 150.000đ', price: 1350000, best: true }
  ];
  A.mentor = () => {
    const st = store.get();
    if (!st.mentor) { st.mentor = { buys: [{ name: 'Combo Mentor 5 buổi', n: 5, at: +d0(Date.now() - 40 * DAY), price: 540000 }], used: 3 }; store.save(); }
    if (!st.mentor.unl) { st.mentor.unl = { name: 'Mentor không giới hạn 1 tháng', at: +d0(Date.now() - 14 * DAY), months: 1, price: 500000 }; store.save(); }
    const M = st.mentor, total = M.buys.reduce((t, x) => t + x.n, 0), U = M.unl;
    const uEnd = U ? addM(U.at, U.months) : null, uLeft = uEnd ? Math.max(0, Math.round((uEnd - d0(Date.now())) / DAY)) : 0, uTotal = uEnd ? Math.round((uEnd - U.at) / DAY) : 1;
    return { buys: M.buys, used: M.used, total, left: Math.max(0, total - M.used), unl: U, uEnd, uLeft, uPct: Math.round(uLeft / uTotal * 100) };
  };

  /* Quy tắc hạn dùng module, hiện ở cửa hàng và trong module */
  A.modRuleBox = () => `<div class="mod-rule"><b>Quy tắc hạn dùng module</b><ul><li>Mua một lần, module là của bạn vĩnh viễn.</li><li>Dùng được khi bạn còn <b>ít nhất 1 khóa học còn hạn</b> (hiện mở đến <b>${A.fmtDate(A.account().end)}</b>).</li><li>Tất cả khóa hết hạn thì module tạm khóa. Gia hạn bất kỳ khóa nào là mở lại, không cần mua lại.</li></ul></div>`;
  /* Nhắc sắp hết hạn / đã hết hạn */
  A.expiryNote = () => {
    const a = A.account(), mods = Object.keys(store.get().modules || {}).filter((k) => store.get().modules[k]).length;
    if (!a.active.length) return `<div class="exp-note bad"><span class="exp-ic" aria-hidden="true">${icon.lock(20)}</span><p>Tất cả khóa học của bạn đã hết hạn.${mods ? ' Các module đã mua đang tạm khóa, gia hạn bất kỳ khóa nào là mở lại, không cần mua lại.' : ''}</p><button class="btn btn-sm b-r" data-renew="${a.items[a.items.length - 1].cid}">Gia hạn</button></div>`;
    return a.soon.map((c) => `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.clock(20)}</span><p>Khóa <b>${esc(c.short)}</b> còn <b>${c.left} ngày</b> (hết hạn ${A.fmtDate(c.end)}). Gia hạn sớm để học liền mạch.${mods && a.active.length === 1 ? ' Đây là khóa còn hạn cuối cùng, hết hạn thì module cũng tạm khóa.' : ''}</p><button class="btn btn-sm b-r" data-renew="${c.cid}">Gia hạn</button></div>`).join('');
  };
  /* Khung trong trang module: dùng thử (chưa mua) hoặc tạm khóa (đã mua nhưng App hết hạn) */
  A.modBanner = (id, trialHTML) => {
    if (!A.modOwned(id)) return trialHTML;
    if (A.appActive()) return '';
    return `<div class="mod-trial exp">${icon.lock(16)}<span>Bạn đã sở hữu module này nhưng tất cả khóa học đã hết hạn (khóa cuối hết hạn ngày <b>${A.fmtDate(A.account().end)}</b>), nên phần ngoài bài thử đang tạm khóa. Gia hạn bất kỳ khóa nào để mở lại, không cần mua lại.</span><button class="btn btn-sm b-r" data-renew>Gia hạn khóa học</button></div>`;
  };

  /* Từng loại thời hạn: App · Mentor không giới hạn · Mentor theo buổi · Module */
  const limits = () => {
    const a = A.account(), M = A.mentor(), mods = Object.keys(store.get().modules || {}).filter((k) => store.get().modules[k] && A.MODULES[k]);
    return [
      ...a.items.map((c) => ({ ic: icon.book(20), name: 'Khóa ' + c.short, val: c.left > 0 ? 'Còn ' + c.left + ' ngày' : 'Đã hết hạn', sub: (c.left > 0 ? 'Hết hạn ' : 'Hết hạn từ ') + A.fmtDate(c.end), pct: c.pct, tab: 'app', warn: c.left <= 30 })),
      M.unl ? { ic: icon.chat(20), name: 'Mentor không giới hạn', val: M.uLeft > 0 ? 'Còn ' + M.uLeft + ' ngày' : 'Đã hết hạn', sub: 'Hết hạn ' + A.fmtDate(M.uEnd), pct: M.uPct, tab: 'mentor', warn: M.uLeft <= 7 } : null,
      { ic: icon.mentor(20), name: 'Mentor theo buổi', val: 'Còn ' + M.left + ' buổi', sub: 'Đã học ' + M.used + '/' + M.total + ' buổi', pct: Math.round(M.left / Math.max(M.total, 1) * 100), tab: 'mentor', warn: M.left <= 1 },
      { ic: icon.grid(20), name: 'Module', val: mods.length ? 'Đã sở hữu ' + mods.length : 'Chưa mua', sub: mods.length ? (a.left > 0 ? 'Mở khi còn ít nhất 1 khóa còn hạn' : 'Tạm khóa · gia hạn 1 khóa để mở') : 'Dùng thử miễn phí vài bài', tab: 'module', muted: !mods.length, warn: mods.length && a.left <= 0 }
    ].filter(Boolean);
  };
  const limitRow = (x) => `<div class="lim${x.warn ? ' warn' : ''}${x.muted ? ' mute' : ''}"><span class="lim-ic" aria-hidden="true">${x.ic}</span><div class="lim-tx"><small>${x.name}</small><b>${x.val}</b><span>${x.sub}</span>${x.pct != null ? `<i class="lim-bar"><i style="width:${x.pct}%"></i></i>` : ''}</div></div>`;

  /* Thẻ trên Trang chủ */
  A.accountCard = () => `<section class="card pad acc-card"><div class="row acc-top"><div class="eyebrow">Thời hạn của bạn</div><button class="acc-plus" data-renew aria-label="Mua thêm: gia hạn, Mentor, Module" title="Mua thêm">${plusSvg(20)}</button></div>
      ${A.expiryNote()}<div class="lims">${limits().map(limitRow).join('')}</div></section>`;

  /* Hồ sơ: cùng các ô thời hạn + danh sách đã sở hữu, mua ở một nút duy nhất */
  A.accountTable = () => {
    const a = A.account(), M = A.mentor(), mods = store.get().modules || {};
    const own = a.items.map((x) => [x.name, 'Mua ' + A.fmtDate(x.at) + ' · ' + x.months + (x.ext ? '+' + x.ext : '') + ' tháng', (x.left > 0 ? 'Hết hạn ' : 'Đã hết hạn ') + A.fmtDate(x.end), icon.book(20), x.cid])
      .concat(M.unl ? [[M.unl.name, 'Mua ' + A.fmtDate(M.unl.at), 'Dùng đến ' + A.fmtDate(M.uEnd), icon.chat(20)]] : [])
      .concat(M.buys.map((x) => [x.name, 'Mua ' + A.fmtDate(x.at), 'Còn ' + M.left + '/' + M.total + ' buổi', icon.mentor(20)]))
      .concat(Object.keys(mods).filter((k) => mods[k] && A.MODULES[k]).map((k) => ['Module ' + A.MODULES[k].name, 'Mua ' + A.fmtDate(mods[k]), a.left > 0 ? 'Đã sở hữu · mở khi còn ≥1 khóa còn hạn' : 'Tạm khóa · gia hạn 1 khóa để mở', icon.grid(20)]));
    return `<section class="card pad stack" id="account"><div class="row"><h2 style="font-size:18px">Tài khoản của tôi</h2><button class="btn btn-sm b-r" data-renew>${plusSvg(16)} Mua thêm</button></div>
      ${A.expiryNote()}<div class="lims">${limits().map(limitRow).join('')}</div>${Object.keys(mods).length ? `<p class="acc-rule">Mỗi khóa có hạn riêng, tính từ ngày mua khóa đó. Module đã mua là của bạn vĩnh viễn, dùng được khi còn ít nhất 1 khóa còn hạn.</p>` : ''}
      <div class="acc-own">${own.map((x) => `<div class="acc-item"><span class="acc-ic" aria-hidden="true">${x[3]}</span><div><b>${esc(x[0])}</b><small>${x[1]}</small></div><span class="acc-end">${x[2]}${x[4] ? `<button class="btn btn-sm b-o acc-renew" data-renew="${x[4]}">Gia hạn</button>` : ''}</span></div>`).join('')}</div></section>`;
  };

  /* Bảng mua: 3 tab tách rời, gói khuyên dùng chọn sẵn, tổng tiền và 1 nút xác nhận */
  const TABS = [['app', 'Gói app'], ['mentor', 'Mentor'], ['module', 'Module']];
  A.showShop = (tab, sel) => {
    const a = A.account();
    let cur = TABS.some((t) => t[0] === tab) ? tab : 'app', qty = 1, mmode = 'session';
    const pickOf = { app: 'pkg05', mentor: 'mt5', month: 'mu3' };
    let ccid = (a.items.find((x) => x.cid === tab) || a.soon[0] || a.items.find((x) => x.cid === A.MAIN_COURSE) || a.items[0] || {}).cid;
    if (a.items.some((x) => x.cid === tab)) cur = 'app';
    const course = () => a.items.find((x) => x.cid === ccid);
    const modSel = new Set(cur === 'module' && sel ? [sel] : []);
    if (sel && cur !== 'module') { if (cur === 'mentor' && A.MENTOR_MONTHLY.some((m) => m.id === sel)) { mmode = 'month'; pickOf.month = sel; } else pickOf[cur] = sel; }
    const newEnd = (m) => { const c = course(); return A.fmtDate(addM(c && c.left > 0 ? c.end : d0(Date.now()), m)); };
    const opt = (o, on, type) => `<label class="sh-opt${on ? ' on' : ''}${o.owned ? ' owned' : ''}${o.hero ? ' hero' : ''}"><input type="${type}" name="sh-${cur}" value="${o.id}" ${on ? 'checked' : ''} ${o.owned ? 'disabled' : ''}>
      <span class="sh-tx"><b>${esc(o.name)}${o.hero ? ' <i class="sh-best hot">Recommended</i>' : o.best ? ' <i class="sh-best">Recommended</i>' : ''}</b><small>${o.sub}</small></span>
      ${o.qty ? `<span class="qty"><button type="button" data-qty="-1" aria-label="Bớt 1 buổi">−</button><b>${qty}</b><button type="button" data-qty="1" aria-label="Thêm 1 buổi">+</button></span>` : ''}
      <span class="sh-price">${o.owned ? 'Đã có' : A.money(o.qty ? qty * A.MENTOR_PRICE : o.price)}</span></label>`;
    function cart() {
      if (cur === 'app') { const p = A.APP_PLANS.find((x) => x.id === pickOf.app); return p && course() && { name: p.name + (p.mentorMonths ? ' (App 6T + Mentor 3T)' : '') + ' cho khóa ' + course().short, price: p.price, months: p.months, course: course().short }; }
      if (cur === 'mentor' && mmode === 'month') { const m = A.MENTOR_MONTHLY.find((x) => x.id === pickOf.month); return m && { name: 'Mentor ' + m.name.toLowerCase(), price: m.price, months: 0 }; }
      if (cur === 'mentor') { const m = A.MENTOR.find((x) => x.id === pickOf.mentor); return m && { name: m.qty ? 'Mentor ' + qty + ' buổi' : m.id === 'combo' ? m.name : 'Mentor ' + m.name.toLowerCase(), price: m.qty ? qty * A.MENTOR_PRICE : m.price, off: m.id === 'mt5' ? 60000 : 0, months: m.months }; }
      const O = Object.values(A.MODULES).filter((m) => modSel.has(m.id) && !A.modOwned(m.id)); if (!O.length) return null;
      const sum = O.reduce((t, m) => t + m.price, 0), off = O.length >= 2 ? Math.round(sum * A.MODULE_OFF) : 0;
      return { name: O.map((m) => 'Module ' + m.name).join(' + '), price: sum - off, off, months: 0, modRule: true };
    }
    function body() {
      let list;
      if (cur === 'app') list = `<div class="sh-for"><span>Gia hạn cho khóa:</span><div class="sh-seg" role="radiogroup" aria-label="Chọn khóa gia hạn">${a.items.map((x) => `<button type="button" role="radio" data-ccid="${x.cid}" aria-checked="${x.cid === ccid}">${esc(x.short)}<small>${x.left > 0 ? 'còn ' + x.left + ' ngày' : 'hết hạn'}</small></button>`).join('')}</div></div>` + A.APP_PLANS.map((p) => opt(p, pickOf.app === p.id, 'radio')).join('') + `<p class="sh-note">Mỗi khóa có hạn riêng. Gói gia hạn chỉ cộng thời gian cho khóa bạn chọn.</p>`;
      else if (cur === 'mentor' && mmode === 'month') list = A.MENTOR_MONTHLY.map((m) => opt(m, pickOf.month === m.id, 'radio')).join('') + `<p class="sh-note">Muốn có cả App + Mentor? Xem <b>Combo Toàn diện</b> ở tab Gói app.</p>`;
      else if (cur === 'mentor') list = A.MENTOR.map((m) => opt(m, pickOf.mentor === m.id, 'radio')).join('') + `<p class="sh-note">Bạn đang còn ${A.mentor().left} buổi Mentor.</p>`;
      else list = Object.values(A.MODULES).map((m) => opt({ id: m.id, name: m.name, sub: 'Mua một lần, sở hữu vĩnh viễn', price: m.price, owned: A.modOwned(m.id) }, modSel.has(m.id), 'checkbox')).join('') + `<p class="sh-note">Mua từ 2 module giảm 10% tổng.</p>${A.modRuleBox()}`;
      const c = cart();
      const seg = cur === 'mentor' ? `<div class="sh-seg" role="radiogroup" aria-label="Cách mua Mentor">${[['session', 'Theo buổi'], ['month', 'Theo tháng']].map((x) => `<button type="button" role="radio" data-mmode="${x[0]}" aria-checked="${mmode === x[0]}">${x[1]}</button>`).join('')}</div>` : '';
      return `${seg}<div class="sh-list">${list}</div><div class="sh-cart">${c ? `<div><span>${esc(c.name)}</span>${c.off ? `<small class="sh-off">Đã giảm ${A.money(c.off)}</small>` : ''}${c.months ? `<small>Hạn mới của khóa ${esc(c.course || '')}: <b>${newEnd(c.months)}</b></small>` : c.modRule ? `<small>Sở hữu vĩnh viễn · mở khi còn ít nhất 1 khóa còn hạn</small>` : ''}</div><b>${A.money(c.price)}</b>` : '<div><span class="muted">Chọn một mục để tiếp tục</span></div>'}</div>`;
    }
    const paint = () => {
      const el = document.getElementById('shop-body'); if (!el) return;
      el.innerHTML = body();
      document.querySelectorAll('[data-shoptab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.shoptab === cur));
      const ok = document.querySelector('.dlg [data-dlg="1"]'), c = cart();
      if (ok) { ok.disabled = !c; ok.textContent = c ? 'Đăng ký · ' + A.money(c.price) : 'Đăng ký'; }
    };
    const onChange = (e) => {
      const n = e.target.name; if (!n || n.indexOf('sh-') !== 0) return;
      if (cur === 'module') { if (e.target.checked) modSel.add(e.target.value); else modSel.delete(e.target.value); } else pickOf[cur === 'mentor' && mmode === 'month' ? 'month' : cur] = e.target.value;
      paint();
    };
    const onClick = (e) => {
      const q = e.target.closest && e.target.closest('[data-qty]');
      if (q) { e.preventDefault(); e.stopPropagation(); qty = Math.max(1, Math.min(20, qty + +q.dataset.qty)); pickOf.mentor = 'mt1'; return paint(); }
      const cc = e.target.closest && e.target.closest('[data-ccid]');
      if (cc) { e.preventDefault(); e.stopPropagation(); ccid = cc.dataset.ccid; return paint(); }
      const mm = e.target.closest && e.target.closest('[data-mmode]');
      if (mm) { e.preventDefault(); e.stopPropagation(); mmode = mm.dataset.mmode; return paint(); }
      const b = e.target.closest && e.target.closest('[data-shoptab]');
      if (b) { e.stopPropagation(); cur = b.dataset.shoptab; paint(); }
    };
    document.addEventListener('change', onChange); document.addEventListener('click', onClick, true);
    const html = `<div class="shop-tabs" role="tablist" aria-label="Loại sản phẩm">${TABS.map((t) => `<button role="tab" data-shoptab="${t[0]}" aria-selected="${t[0] === cur}">${t[1]}</button>`).join('')}</div><div id="shop-body" role="tabpanel">${body()}</div>`;
    const p = A.dialog({ cls: 'dlg-shop', title: 'Mua thêm', art: `<div class="cb-badge">${a.active.length}/${a.items.length} khóa còn hạn</div>`, html, ok: 'Đăng ký' });
    setTimeout(paint, 0);
    return p.then((ok) => {
      document.removeEventListener('change', onChange); document.removeEventListener('click', onClick, true);
      const c = cart();
      if (ok && c) window.dispatchEvent(new CustomEvent('tutor:open', { detail: `Em muốn đăng ký ${c.name} (${A.money(c.price)}${c.off ? ', đã giảm ' + A.money(c.off) : ''}${c.months ? ', +' + c.months + ' tháng' : ''}).` }));
    });
  };
  /* Gợi ý gói Mentor sau khi học viên ghi câu hỏi cho giáo viên (Tự đánh giá cuối buổi, nút Hỏi giáo viên trong bài).
     Chưa có Mentor không giới hạn còn hạn: mời chọn gói. Đang có: xác nhận câu hỏi đã gửi Mentor.
     Mỗi ngày hiện tối đa 1 lần; các lần sau chỉ báo nhanh. */
  A.mentorUpsell = (n) => {
    const st = store.get(), today = d0(Date.now()).getTime(), M = A.mentor(), on = M.unl && M.uLeft > 0;
    if (st.mentorAskDay === today) return false;
    st.mentorAskDay = today; store.save();
    let pick = 'mu3';
    const opts = A.MENTOR_MONTHLY.concat(A.MENTOR.filter((m) => m.id === 'mt5'));
    const row = (o) => `<label class="sh-opt${pick === o.id ? ' on' : ''}"><input type="radio" name="mup" value="${o.id}" ${pick === o.id ? 'checked' : ''}><span class="sh-tx"><b>${esc('Mentor ' + o.name.toLowerCase())}${o.best && o.id !== 'mt5' ? ' <i class="sh-best">Recommended</i>' : ''}</b><small>${o.sub}</small></span><span class="sh-price">${A.money(o.price)}</span></label>`;
    const onCh = (e) => { if (e.target.name !== 'mup') return; pick = e.target.value; document.querySelectorAll('.mup-list .sh-opt').forEach((l) => l.classList.toggle('on', l.querySelector('input').value === pick)); };
    document.addEventListener('change', onCh);
    const q = n ? `<b>${n} câu hỏi</b> của bạn` : 'Câu hỏi của bạn';
    const html = on
      ? `<div class="mup-ok">${icon.check(16)} ${q} đã được gửi cho Mentor. Bạn đang có Mentor không giới hạn, còn <b>${M.uLeft} ngày</b> (đến ${A.fmtDate(M.uEnd)}).</div><p class="cb-sub">Muốn Mentor đồng hành lâu hơn? Gia hạn sớm để không bị gián đoạn.</p><div class="sh-list mup-list">${opts.map(row).join('')}</div>`
      : `<p class="cb-sub">${q} đã được lưu. Mentor sẽ giải đáp từng câu khi bạn có gói Mentor: hỏi bài, chữa bài Viết và Nói, theo sát lộ trình của bạn.</p><div class="sh-list mup-list">${opts.map(row).join('')}</div><p class="sh-note">Gói Mentor theo tháng hỏi không giới hạn. Có thể xem thêm gói khác ở bước sau.</p>`;
    return A.dialog({ cls: 'dlg-shop dlg-mup', art: `<div class="mup-head">${A.cam ? A.cam(on ? 'win' : 'hi', 64) : ''}<div class="cb-badge">${icon.chat(14)} Mentor đồng hành</div></div>`, title: on ? 'Đã gửi câu hỏi cho Mentor' : 'Để được hỗ trợ tốt hơn, hãy chọn đồng hành cùng Mentor', html, ok: on ? 'Gia hạn Mentor' : 'Chọn gói Mentor', cancel: on ? 'Đóng' : 'Để sau' })
      .then((ok) => { document.removeEventListener('change', onCh); if (ok) A.showShop('mentor', pick); return true; });
  };
  A.showRenew = () => A.showShop('app');
  A.appActive = () => A.account().left > 0;
  A.showModule = (id) => (A.modOwned(id) && !A.appActive() ? A.showShop('app') : A.showShop('module', id));
  A.showCombo = () => A.showShop('mentor', 'combo');
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-renew],[data-shop]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showShop(b.dataset.shop || b.dataset.renew || 'app'); } }, true);
})(window.App);

;/* src/js/streak.js */
/* Lịch chuỗi ngày học: bấm ô 🔥 ở thanh trên để mở. Dữ liệu lấy từ hoạt động học lưu trên máy. */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const { esc, store, icon } = A;
  const key = (d) => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const isoKey = (d) => A.dayKey(d);
  const act = () => store.get().activity || {};
  const shields = () => { const st = store.get(); if (st.streakShield == null) { st.streakShield = 1; store.save(); } return st.streakShield; };
  const flame = (s, on) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 3.5 5 5.6 5 10.5A5 5 0 0 1 7 12.5c0-2 1-3.4 2-4.3.2 1.5 1 2.6 2.2 3C11 8.5 11.3 5 12 2z" fill="${on ? '#F97316' : 'var(--line2)'}"/><path d="M12 13c.8 1.3 2.2 2 2.2 3.6a2.2 2.2 0 0 1-4.4 0c0-1 .6-1.8 1.2-2.3.1.6.5 1 1 1.1-.2-.8-.2-1.6 0-2.4z" fill="${on ? '#FDBA74' : 'var(--card)'}"/></svg>`;

  function longest() {
    const days = Object.keys(act()).filter((k) => act()[k]).sort(); let best = 0, run = 0, prev = null;
    days.forEach((k) => { const d = new Date(k + 'T00:00:00Z'); run = prev && (d - prev) === 864e5 ? run + 1 : 1; best = Math.max(best, run); prev = d; });
    return best;
  }

  A.showStreak = () => {
    const now = new Date(); let y = now.getFullYear(), m = now.getMonth();
    const n = store.streak(), today = !!act()[isoKey(now)], sh = shields();
    const head = `<div class="stk-head">${A.cam(today ? 'win' : 'hi', 52)}<div><h3>${today ? 'Đã giữ chuỗi hôm nay!' : n ? 'Chuỗi đang chờ bạn' : 'Bắt đầu chuỗi mới'}</h3><p>${today ? `Mai quay lại để lên ${n + 1} ngày nhé.` : n ? `Học 1 hoạt động hôm nay để giữ chuỗi ${n} ngày.` : 'Học 1 hoạt động hôm nay để có ngày đầu tiên.'}</p></div></div>
      <div class="stk-stats"><div>${flame(18, n > 0)}<b>${n}</b><small>hiện tại</small></div><div><b>${longest()}</b><small>dài nhất</small></div><div><b id="stk-mcount">0</b><small>tháng này</small></div></div>`;
    const cal = () => {
      const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7, A_ = act();
      let cells = '', count = 0;
      for (let i = 0; i < lead; i++) cells += '<span></span>';
      for (let d = 1; d <= days; d++) {
        const dt = new Date(y, m, d), k = isoKey(dt), on = !!A_[k], isT = key(dt) === key(now), fut = dt > now;
        if (on) count++;
        cells += `<span class="stk-d${on ? ' on' : ''}${isT ? ' today' : ''}${fut ? ' fut' : ''}" title="${d}/${m + 1}${on ? ' · đã học' : ''}">${on ? flame(14, true) : ''}<i>${d}</i></span>`;
      }
      const canNext = y < now.getFullYear() || (y === now.getFullYear() && m < now.getMonth());
      return `<div class="stk-cal"><div class="stk-nav"><b>Tháng ${m + 1}/${y}</b><span><button type="button" data-stkm="-1" aria-label="Tháng trước">‹</button><button type="button" data-stkm="1" aria-label="Tháng sau" ${canNext ? '' : 'disabled'}>›</button></span></div>
        <div class="stk-grid">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((w) => `<em>${w}</em>`).join('')}${cells}</div></div><span hidden data-count="${count}"></span>`;
    };
    const paint = () => { const el = document.getElementById('stk-cal'); if (!el) return; el.innerHTML = cal(); const c = el.querySelector('[data-count]'); const mc = document.getElementById('stk-mcount'); if (c && mc) mc.textContent = c.dataset.count; };
    const onClick = (e) => {
      const b = e.target.closest && e.target.closest('[data-stkm]');
      if (b) { e.stopPropagation(); m += +b.dataset.stkm; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } return paint(); }
      if (e.target.closest && e.target.closest('[data-stkshare]')) {
        e.stopPropagation();
        const text = n ? `Mình đã học tiếng Anh ${n} ngày liên tiếp cùng The Tutors! 🔥` : 'Mình bắt đầu chuỗi học tiếng Anh cùng The Tutors! 🔥';
        if (navigator.share) navigator.share({ text }).catch(() => {});
        else if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => A.toast('Đã sao chép, dán để chia sẻ nhé'), () => A.toast(text));
        else A.toast(text);
      }
    };
    document.addEventListener('click', onClick, true);
    const html = `${head}<div id="stk-cal"></div>
      <div class="stk-foot"><div class="stk-shield" title="Lỡ 1 ngày, lượt bảo vệ tự giữ chuỗi cho bạn. Đạt mục tiêu XP 7 ngày liền để nhận thêm."><span aria-hidden="true">${icon.shield(18)}</span><div><b>Bảo vệ chuỗi: ${sh} lượt</b><small>Tự giữ chuỗi nếu lỡ 1 ngày</small></div></div>
      <button type="button" class="btn b-o stk-share" data-stkshare>Chia sẻ</button></div>`;
    const p = A.dialog({ cls: 'dlg-streak', title: 'Chuỗi ngày học', html });
    setTimeout(paint, 0);
    return p.then(() => document.removeEventListener('click', onClick, true));
  };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-streak]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showStreak(); } }, true);
})(window.App);

;/* src/js/xp.js */
/* Bảng điểm kinh nghiệm (XP): bấm ô tia sét ở thanh trên. Dùng chung khung popup với lịch chuỗi, nội dung riêng:
   vòng mục tiêu hôm nay, cột 7 ngày, cách kiếm điểm theo đúng cách tính trong app. */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const { esc, store, icon } = A;
  const isoKey = (d) => A.dayKey(d);
  const WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const EARN = [
    ['book', 'Bài học', 'mỗi hoạt động đúng', '+10'],
    ['flameO', 'Combo', 'từ 3 hoạt động đúng liên tiếp, mỗi câu', '+5'],
    ['cap', 'Xong buổi học', 'gửi tự đánh giá', '+20'],
    ['test', 'Luyện Đọc, Nghe', 'mỗi câu đúng', '+5'],
    ['pen', 'Luyện Viết, Nói', 'nộp xong bài', '+20'],
    ['boltO', 'Luyện nhanh 5 phút', 'xong lượt, thưởng thêm', '+10'],
    ['timer', 'Thi thử', '+3 mỗi câu đúng, nộp đủ thêm', '+40'],
    ['grid', 'Module', 'theo độ chính xác', '+1–10']
  ];
  const bolt = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="#F59E0B"/></svg>`;

  A.showXP = () => {
    const st = store.get(), act = st.activity || {}, goal = +st.profile.dailyGoal || 50, now = new Date();
    const days = [...Array(7)].map((_, i) => { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + i); return { d, v: act[isoKey(d)] || 0 }; });
    const today = days[6].v, week = days.reduce((s, x) => s + x.v, 0), hit = days.filter((x) => x.v >= goal).length;
    const pct = Math.min(100, Math.round(today / goal * 100)), max = Math.max(goal, ...days.map((x) => x.v)), gy = Math.round(goal / max * 100);
    const head = `<div class="xp-head"><div class="xp-ring" style="--p:${pct}" role="img" aria-label="Hôm nay ${today} trên ${goal} XP"><div><b>${today}</b><small>/${goal} XP</small></div></div>
      <div><h3>${today >= goal ? 'Đạt mục tiêu hôm nay!' : today ? `Còn ${goal - today} XP nữa là đạt` : 'Chưa có XP hôm nay'}</h3><p>${today >= goal ? 'Học thêm vẫn được cộng điểm, mai nhớ quay lại nhé.' : 'Làm đúng vài hoạt động trong bài học là đạt mục tiêu.'}</p></div></div>
      <div class="stk-stats"><div>${bolt(16)}<b>${st.xp}</b><small>tổng</small></div><div><b>${week}</b><small>7 ngày</small></div><div><b>${hit}/7</b><small>ngày đạt</small></div></div>`;
    const chart = `<div class="xp-chart" role="img" aria-label="XP 7 ngày gần nhất: ${days.map((x) => WD[x.d.getDay()] + ' ' + x.v).join(', ')}">
      <div class="xp-goal" style="bottom:${20 + Math.round(gy * 0.84)}px"></div><span class="xp-gl">Mục tiêu ${goal} XP</span>
      ${days.map((x, i) => `<div class="xp-col${i === 6 ? ' today' : ''}${x.v >= goal ? ' hit' : ''}"><em>${x.v || ''}</em><i style="height:${Math.max(x.v ? 4 : 0, Math.round(x.v / max * 100))}%"></i><span>${i === 6 ? 'Nay' : WD[x.d.getDay()]}</span></div>`).join('')}</div>`;
    const earn = `<div class="xp-earn"><b>Cách kiếm XP</b><ul>${EARN.map((e) => `<li><span aria-hidden="true">${icon[e[0]](18)}</span><div><b>${esc(e[1])}</b> <small>${esc(e[2])}</small></div><em>${esc(e[3])}</em></li>`).join('')}</ul></div>
      <p class="xp-foot">Mục tiêu ${goal} XP mỗi ngày. Đổi trong <a href="#/profile">Hồ sơ</a>.</p>`;
    return A.dialog({ cls: 'dlg-streak dlg-xp', title: 'Điểm kinh nghiệm (XP)', html: head + chart + earn });
  };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-xp]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showXP(); } }, true);
})(window.App);

;/* src/js/timing.js */
/* Nhận xét thời gian làm bài: ghi thời gian từng câu khi làm có bộ đếm, rồi ở màn kết quả chỉ ra
   câu nào tốn thời gian, câu nào làm vội rồi sai, câu nào đổi đáp án đúng thành sai, kèm lời khuyên chiến thuật.
   Dùng số giây còn lại của đồng hồ làm bài (left / D.left), không tự đo giờ riêng. */
(function (A) {
  const { esc, icon } = A;
  const mmss = (s) => { s = Math.max(0, Math.round(s)); return s >= 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : s + ' giây'; };

  A.tm = {
    blank: () => ({ t: {}, f: {}, ch: {}, p: 0 }),
    /* Chọn đáp án ở giây thứ el (tính từ đầu phần thi): thời gian từ lần thao tác trước tính cho câu này */
    pick(R, i, k, prev, el) {
      if (!R) return;
      R.t[i] = (R.t[i] || 0) + Math.max(0, el - (R.p || 0)); R.p = el;
      if (R.f[i] == null) R.f[i] = k; else if (prev != null && prev !== k) R.ch[i] = (R.ch[i] || 0) + 1;
    },
    /* Chuyển sang bài/tab khác: thời gian đọc bài mới tính cho câu đầu tiên được chọn ở đó */
    mark(R, el) { if (R) R.p = el; },

    /* Gom số liệu một bài trắc nghiệm. qs: [{ a: đáp án đúng, type?: tên dạng, tip?: mẹo }] */
    mcq(R, qs, picks, limit, used, listen) {
      R = R || A.tm.blank();
      const n = qs.length, pace = limit / n, quick = Math.max(12, pace * 0.2);
      const rows = qs.map((q, i) => ({ no: i + 1, t: R.t[i] || 0, seen: R.f[i] != null, ans: picks[i] != null, ok: picks[i] === q.a, flip: R.f[i] === q.a && picks[i] !== q.a, type: q.type, tip: q.tip }));
      const answered = rows.filter((r) => r.ans);
      return {
        n, pace, used, limit, listen, rows,
        blank: rows.filter((r) => !r.ans),
        hurried: listen ? [] : answered.filter((r) => !r.ok && r.seen && r.t < quick),
        slow: listen ? [] : answered.filter((r) => r.t > pace * 2).sort((x, y) => y.t - x.t),
        flips: rows.filter((r) => r.flip),
        avg: answered.length ? answered.reduce((s, r) => s + r.t, 0) / answered.length : 0
      };
    },

    /* Lời khuyên cho bài trắc nghiệm, tối đa 3 ý, ý quan trọng nhất trước */
    mcqTips(S) {
      const out = [], spare = S.limit - S.used, nearEnd = spare <= Math.max(30, S.limit * 0.03);
      if (S.blank.length && nearEnd) out.push(`Hết giờ mà còn <b>${S.blank.length} câu bỏ trống</b>. Mỗi câu chỉ nên dành khoảng ${mmss(S.pace)}. Câu nào quá 2 phút thì chọn tạm một đáp án, ghi nhớ số câu rồi quay lại sau. Câu bỏ trống chắc chắn mất điểm.`);
      else if (S.blank.length) out.push(`Bạn nộp khi còn ${mmss(spare)} nhưng vẫn bỏ trống <b>${S.blank.length} câu</b>. Chọn sai không bị trừ điểm, nên đừng để trống câu nào.`);
      if (S.hurried.length >= 2 || (S.hurried.length && spare > S.limit * 0.2)) out.push(`<b>${S.hurried.length} câu làm vội rồi sai</b> (dưới ${mmss(Math.max(12, S.pace * 0.2))} mỗi câu: ${S.hurried.slice(0, 8).map((r) => r.no).join(', ') + (S.hurried.length > 8 ? '…' : '')})${spare > S.limit * 0.15 ? `, trong khi bạn còn dư ${mmss(spare)}` : ''}. Gạch từ khóa trong câu hỏi, tìm đúng chỗ trong bài rồi mới chọn.`);
      if (S.flips.length) out.push(`<b>${S.flips.length} câu đã chọn đúng rồi đổi sang sai</b> (câu ${S.flips.map((r) => r.no).join(', ')}). Chỉ đổi đáp án khi tìm được bằng chứng rõ ràng trong bài, đừng đổi vì phân vân.`);
      if (S.slow.length >= 2) {
        const by = {}; S.slow.forEach((r) => { if (r.type) { by[r.type] = by[r.type] || { n: 0, t: 0, tip: r.tip }; by[r.type].n++; by[r.type].t += r.t; } });
        const top = Object.keys(by).sort((x, y) => by[y].n - by[x].n)[0];
        if (top && by[top].n >= 2) out.push(`Dạng <b>${esc(top)}</b> tốn thời gian nhất (${by[top].n} câu, trung bình ${mmss(by[top].t / by[top].n)} mỗi câu). ${esc(by[top].tip || '')}`);
        else out.push(`Có ${S.slow.length} câu tốn hơn gấp đôi thời gian trung bình cho phép (câu ${S.slow.slice(0, 4).map((r) => r.no).join(', ')}). Gặp câu khó thì làm câu khác trước, cuối giờ quay lại.`);
      }
      if (!out.length) out.push(S.listen ? 'Bạn làm hết các câu và không đổi đáp án đúng thành sai. Giữ thói quen đọc trước câu hỏi trong lúc chờ đoạn nghe.' : `Phân bổ thời gian ổn: trung bình ${mmss(S.avg)} mỗi câu, trong mức ${mmss(S.pace)} của đề. Thời gian còn dư hãy dùng để soát lại những câu còn phân vân.`);
      return out.slice(0, 3);
    },

    /* Lời khuyên cho bài Viết */
    writeTips(o) {
      const out = [], spare = o.limit - o.used, wpm = o.used > 30 ? o.words / (o.used / 60) : 0;
      if (o.words < o.min) out.push(`Bài mới có <b>${o.words}/${o.min} từ</b>, thiếu số từ sẽ bị trừ điểm. Dành 3–5 phút đầu lập dàn ý (mở bài, 2–3 ý chính, kết bài) rồi viết liền một mạch, để phần sửa câu xuống cuối.`);
      if (o.words >= o.min && spare > o.limit * 0.3) out.push(`Bạn nộp sớm ${mmss(spare)}. Dùng 3–5 phút cuối đọc soát lại chính tả, thì của động từ, số ít số nhiều và mạo từ.`);
      if (wpm && wpm < 6 && o.used > o.limit * 0.5) out.push(`Tốc độ viết khoảng ${Math.round(wpm)} từ mỗi phút, hơi chậm so với giờ thi. Luyện thêm Câu mẫu Writing để có sẵn các câu mở bài, chuyển ý, kết bài.`);
      if (!out.length) out.push(`Viết đủ ${o.words} từ trong ${mmss(o.used)}. Nhịp viết tốt, đối chiếu với bài mẫu để nâng từ vựng và cấu trúc câu.`);
      return out.slice(0, 3);
    },

    /* Khung nhận xét: các ô số liệu + danh sách câu đáng chú ý + lời khuyên */
    box(title, tiles, extra, tips) {
      return `<section class="card pad tm-box" aria-label="${esc(title)}"><div class="tm-h">${icon.clock(18)}<b>${esc(title)}</b></div>
        <div class="tm-tiles">${tiles.map((x) => `<div class="tm-tile${x[2] ? ' ' + x[2] : ''}"><b>${x[0]}</b><small>${x[1]}</small></div>`).join('')}</div>
        ${extra || ''}
        <ul class="tm-tips">${tips.map((t) => `<li>${icon.bulb(15)}<span>${t}</span></li>`).join('')}</ul></section>`;
    },
    slowList(S) {
      const L = S.slow.slice(0, 5); if (!L.length) return '';
      return `<div class="tm-slow"><small>Câu tốn nhiều thời gian nhất</small><div>${L.map((r) => `<span class="${r.ok ? 'ok' : 'no'}">Câu ${r.no} · ${mmss(r.t)} ${r.ok ? icon.check(14) : icon.x(14)}</span>`).join('')}</div></div>`;
    },

    /* Nhận xét cho cả bài Thi thử: bảng thời gian từng phần + lời khuyên chung (tối đa 4 ý) */
    mock(o) {
      const row = (name, used, lim, sub) => `<tr><th scope="row">${name}</th><td><b>${mmss(used)}</b> / ${Math.round(lim / 60)} phút</td><td>${sub}</td></tr>`;
      const tips = [], R = o.R, Ls = o.L.S, W = o.W;
      const rt = A.tm.mcqTips(R.S).filter((t) => !/^Phân bổ thời gian ổn/.test(t));
      rt.slice(0, 2).forEach((t) => tips.push('<b>Đọc:</b> ' + t));
      const longP = R.pass.map((p, i) => Object.assign({ no: i + 1 }, p)).filter((p) => p.t > 20 * 60).sort((x, y) => y.t - x.t)[0];
      if (longP) tips.push(`<b>Đọc:</b> Bài ${longP.no} mất ${mmss(longP.t)}, mỗi bài chỉ nên khoảng 15 phút. Đọc câu hỏi trước, lướt tìm đoạn có thông tin rồi mới đọc kỹ đoạn đó.`);
      if (Ls.blank.length) tips.push(`<b>Nghe:</b> còn ${Ls.blank.length} câu bỏ trống. Không nghe kịp thì vẫn chọn tạm một đáp án rồi chuyển sang đọc trước câu tiếp theo.`);
      else if (Ls.flips.length) tips.push(`<b>Nghe:</b> ${Ls.flips.length} câu đã chọn đúng rồi đổi sang sai. Với bài nghe, đáp án chọn ngay khi nghe thường đáng tin hơn.`);
      const [t1, t2] = W.tasks;
      if (t1.t + t2.t > 0 && t1.t > 25 * 60 && t2.t < 35 * 60) tips.push(`<b>Viết:</b> Task 1 mất ${mmss(t1.t)}, Task 2 chỉ còn ${mmss(t2.t)}. Task 2 chiếm 2/3 điểm Viết, nên làm Task 1 trong khoảng 20 phút.`);
      W.tasks.forEach((x, i) => { if (x.w < x.min) tips.push(`<b>Viết:</b> Task ${i + 1} mới có ${x.w}/${x.min} từ. Lập dàn ý nhanh 3 phút rồi viết liền để kịp đủ số từ.`); });
      if (!tips.length) tips.push('Phân bổ thời gian giữa các phần hợp lý. Lần sau thử để dư 3–5 phút mỗi phần để soát lại bài.');
      const pass = R.pass.map((p, i) => `Bài ${i + 1}: ${p.t ? mmss(p.t) + ', ' : ''}đúng ${p.r}/${p.n}`).join('<br>');
      const wsub = W.tasks.map((x, i) => `Task ${i + 1}: ${x.t ? mmss(x.t) + ' · ' : ''}${x.w}/${x.min} từ`).join('<br>');
      return `<section class="card pad tm-box" aria-label="Nhận xét thời gian làm bài"><div class="tm-h">${icon.clock(18)}<b>Nhận xét thời gian làm bài</b></div>
        <div class="table-wrap"><table class="tm-tab"><tbody>${row('Nghe', Ls.used, Ls.limit, `${Ls.n - Ls.blank.length}/${Ls.n} câu đã làm${Ls.flips.length ? ` · ${Ls.flips.length} câu đổi đúng thành sai` : ''}`)}${row('Đọc', R.S.used, R.S.limit, pass)}${row('Viết', W.used, W.limit, wsub)}</tbody></table></div>
        ${A.tm.slowList(R.S).replace('Câu tốn nhiều thời gian nhất', 'Câu Đọc tốn nhiều thời gian nhất')}
        <ul class="tm-tips">${tips.slice(0, 4).map((t) => `<li>${icon.bulb(15)}<span>${t}</span></li>`).join('')}</ul></section>`;
    },

    /* Nhận xét cho một bài Luyện tập có bộ đếm */
    practice(T, R, picks, left, text) {
      const limit = T.mins * 60, used = Math.min(limit, Math.max(0, limit - left));
      if (T.skill === 'writing') {
        const w = A.words(text || '');
        return A.tm.box('Nhận xét thời gian làm bài', [[mmss(used), 'Thời gian dùng / ' + T.mins + ' phút'], [w + '/' + T.min, 'Số từ', w >= T.min ? 'good' : 'bad'], [used > 30 ? Math.round(w / (used / 60)) : '–', 'Từ mỗi phút']], '', A.tm.writeTips({ words: w, min: T.min, limit, used }));
      }
      if (!T.qs) return '';
      const qs = T.qs.map((q) => { const M = A.QTYPES && A.QTYPES[A.qtype(T, q)]; return { a: q.a, type: M && M.name, tip: M && M.tip }; });
      const S = A.tm.mcq(R, qs, picks, limit, used, T.skill === 'listening');
      const tiles = [[mmss(used), 'Thời gian dùng / ' + T.mins + ' phút'], [S.listen ? S.n - S.blank.length + '/' + S.n : mmss(S.avg), S.listen ? 'Câu đã làm' : 'Trung bình mỗi câu (mức đề ' + mmss(S.pace) + ')']];
      if (!S.listen) tiles.push([S.hurried.length, 'Làm vội rồi sai', S.hurried.length ? 'bad' : 'good']);
      tiles.push([S.flips.length, 'Đổi đúng thành sai', S.flips.length ? 'bad' : 'good']);
      return A.tm.box('Nhận xét thời gian làm bài', tiles, A.tm.slowList(S), A.tm.mcqTips(S));
    }
  };
})(window.App);

;/* src/js/views/mock.js */
/* Thi thử VSTEP bậc 3-5: đủ 4 kỹ năng, đồng hồ từng phần, nghe 1 lần, nộp bài, quy đổi điểm, giữ bài khi F5 */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.views = A.views || {};
  const SECS = [
    { k: 'listening', name: 'Nghe', mins: 40, n: 35 },
    { k: 'reading', name: 'Đọc', mins: 60, n: 40 },
    { k: 'writing', name: 'Viết', mins: 60, n: 2 },
    { k: 'speaking', name: 'Nói', mins: 12, n: 3 }
  ];
  const KEY = (id) => 'itts-mock-' + id;
  const half = (x) => Math.round(x * 2) / 2;
  A.mockBand = (s) => s >= 8.5 ? 'C1' : s >= 6 ? 'B2' : s >= 4 ? 'B1' : 'Chưa đạt B1';

  /* Đảo thứ tự phương án cố định theo đề + câu để đáp án phân bố đều A–D */
  function seeded(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }
  function mix(item, seed) {
    const r = seeded(seed), idx = [0, 1, 2, 3].slice(0, item.opts.length);
    const num = (o) => parseFloat(String(o).replace(/[^\d.]/g, ''));
    if (item.opts.every((o) => /^\d/.test(o))) idx.sort((x, y) => num(item.opts[x]) - num(item.opts[y]));
    else for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    item.opts = idx.map((k) => item.opts[k]); item.a = idx.indexOf(item.a); return item;
  }
  /* Danh sách câu Nghe theo thứ tự 1–35 */
  function listenItems(T) {
    const out = [];
    T.L.p1.forEach((q, i) => out.push({ part: 1, g: 'p1-' + i, audio: q[0], q: q[1], opts: q[2], a: q[3], ex: q[4] }));
    T.L.p2.forEach((c, ci) => c.qs.forEach((q) => out.push({ part: 2, g: 'p2-' + ci, q: q[0], opts: q[1], a: q[2], ex: q[3] })));
    T.L.p3.forEach((c, ci) => c.qs.forEach((q) => out.push({ part: 3, g: 'p3-' + ci, q: q[0], opts: q[1], a: q[2], ex: q[3] })));
    return out.map((q, i) => mix(q, T.id + 'L' + i));
  }
  function readItems(T) {
    const out = [];
    T.R.forEach((p, pi) => p.qs.forEach((q) => out.push({ pass: pi, q: q[0], opts: q[1], a: q[2], ex: q[3] })));
    return out.map((q, i) => mix(q, T.id + 'R' + i));
  }
  const load = (id) => { try { return JSON.parse(localStorage.getItem(KEY(id)) || 'null'); } catch (e) { return null; } };

  A.views.mocks = () => ({
    title: 'Thi thử VSTEP',
    html() {
      const hist = store.get().tests.filter((t) => t.skill === 'mock');
      const best = (id) => hist.filter((t) => t.id === id && t.score10 != null).reduce((m, t) => Math.max(m, t.score10), -1);
      return `<section class="course-hero"><div><span class="tag t-red">${icon.timer(14)} Thi thử</span><h2>Thi thử VSTEP</h2><p>Đề B1–C1 mô phỏng đầy đủ bài thi thật: Nghe 3 phần 35 câu, Đọc 4 bài 40 câu, Viết 2 bài, Nói 3 phần. Mỗi kỹ năng có đồng hồ riêng, bài nghe chỉ phát một lần, nộp phần nào là khóa phần đó như đi thi thật. Có thêm đề dạng A2 cho người mới.</p></div>${cam('happy', 96)}</section>
        <div class="card"><div class="table-wrap"><table class="format"><thead><tr><th>Kỹ năng</th><th>Thời gian</th><th>Số phần / câu</th><th>Nội dung</th></tr></thead><tbody>${A.VSTEP_FORMAT.map((f) => { const m = A.skillMeta[f.skill]; return `<tr><td><span class="row" style="justify-content:flex-start;gap:8px;flex-wrap:nowrap"><span class="ico" style="width:32px;height:32px;border-radius:9px;background:${m.tint};color:${m.color}">${icon[m.icon](16)}</span><b>${m.name}</b></span></td><td>${f.time}</td><td>${f.parts}</td><td>${esc(f.what)}</td></tr>`; }).join('')}</tbody></table></div></div>
        <h3 class="sec-h">Chọn đề</h3>
        <div class="grid g-auto">${A.MOCKS.map((T) => { const D = load(T.id), b = best(T.id), a2 = !!T.secs, nS = a2 ? T.secs.length : 4, going = D && D.sec >= 0 && D.sec < nS, secName = going ? (a2 ? A.skillMeta[T.secs[D.sec].k].name : SECS[D.sec].name) : ''; return `<article class="test-card mock-card"><div class="row" style="align-items:flex-start"><span class="mk-no">${T.no}</span><span class="row" style="gap:6px">${a2 ? '<span class="tag t-grn">A2</span>' : '<span class="tag t-red">B1–C1</span>'}<span class="tag t-gray">${icon.clock(13)} ${a2 ? '100 phút' : '~3 giờ'}</span></span></div><h3>${esc(T.title)}</h3><p>${a2 ? `Dạng đề A2. Chủ đề: ${esc(T.theme)}. 30 câu Đọc · 25 câu Nghe · 3 phần Viết.` : `Chủ đề xuyên suốt: ${esc(T.theme)}. 35 câu Nghe · 40 câu Đọc · 2 bài Viết · 3 phần Nói.`}</p><div class="meta">${(a2 ? T.secs.map((s) => s.k) : SECS.map((s) => s.k)).map((k) => { const m = A.skillMeta[k]; return `<span class="tag ${m.tag}">${m.name}</span>`; }).join('')}${b >= 0 ? `<span class="tag t-grn">Cao nhất ${b.toFixed(1)}</span>` : ''}</div><a class="btn btn-sm ${going ? 'b-o' : 'b-r'}" href="#/mock/${T.id}">${going ? 'Làm tiếp · phần ' + secName : 'Vào thi'}</a></article>`; }).join('')}</div>
        <p class="muted mk-note">Đề thi thử do The Tutors tự soạn theo định dạng đề VSTEP bậc 3-5 của Bộ GD&ĐT (Quyết định 729/QĐ-BGDĐT) và dạng đề A2, không phải đề thi chính thức. Điểm chỉ mang tính tham khảo.</p>`;
    }
  });

  A.views.mock = (id) => {
    const T = A.MOCKS.find((x) => x.id === id);
    if (!T) return A.views.notFound();
    if (T.secs) return A.views.mockA2(T);
    const LI = listenItems(T), RI = readItems(T);
    const tmBlank = () => ({ L: A.tm.blank(), R: A.tm.blank(), tab: { R: [0, 0, 0, 0], W: [0, 0] }, mk: 0 });
    const fresh = () => ({ sec: -1, left: SECS.map((s) => s.mins * 60), pL: {}, pR: {}, played: {}, texts: ['', ''], tab: 0, st: 0, self: {}, at: null, tm: tmBlank() });
    let D = load(id) || fresh(); D.tm = D.tm || tmBlank(); let root, tick = null, run = null, playing = null, sp = null, sure = false;
    const save = () => { try { localStorage.setItem(KEY(id), JSON.stringify(D)); } catch (e) { /* bỏ qua */ } };
    /* Thời gian đã dùng của phần đang thi (theo đồng hồ làm bài); cộng dồn thời gian cho bài đọc / task viết đang mở */
    const el = (s) => SECS[s].mins * 60 - D.left[s];
    const acct = () => { const s = D.sec; if (s !== 1 && s !== 2) return; const e = el(s), k = s === 1 ? 'R' : 'W', t = D.tab || 0; D.tm.tab[k][t] = (D.tm.tab[k][t] || 0) + Math.max(0, e - (D.tm.mk || 0)); D.tm.mk = e; if (s === 1) A.tm.mark(D.tm.R, e); };
    const stop = () => { if (run) run(); run = null; if (tick) clearInterval(tick); tick = null; A.tts.stop(); playing = null; if (sp && sp.t) clearInterval(sp.t); sp = null; };
    const right = (items, picks) => items.filter((q, i) => picks[i] === q.a).length;
    const scoreL = () => half(right(LI, D.pL) / 35 * 10), scoreR = () => half(right(RI, D.pR) / 40 * 10);

    function bar() {
      const s = D.sec;
      const steps = SECS.map((x, i) => `<span class="mk-step${i === s ? ' on' : i < s || s === 4 ? ' done' : ''}">${i < s || s === 4 ? icon.check(13) : i + 1} ${x.name}</span>`).join('<i class="mk-sep"></i>');
      const timer = s >= 0 && s < 3 ? `<div class="timer ${D.left[s] <= 120 ? 'low' : ''}" role="timer">${icon.clock(20)} <span id="tleft">${A.fmt(D.left[s])}</span></div>` : s === 3 ? `<span class="tag t-red">Nói ${D.st + 1}/${T.S.length}</span>` : s === 4 ? '<span class="tag t-grn">Đã nộp bài</span>' : '';
      return `<header class="exam-bar"><div class="row" style="gap:12px"><a class="ib" href="#/mock" aria-label="Thoát (bài làm được giữ lại)"${s >= 0 && s < 4 ? ' data-guard="Bài làm được lưu, nhưng đồng hồ vẫn chạy như phòng thi thật. Hết giờ, phần đang làm sẽ tự nộp." data-guard-title="Bạn đang thi, thoát ra?"' : ''}>${icon.back()}</a><div><div class="eyebrow">Thi thử VSTEP</div><b>${esc(T.title)}</b></div></div><div class="mk-steps">${steps}</div>${timer}${A.reportBtn({ where: T.title, key: 'MOCKS', path: [A.MOCKS.indexOf(T)], ask: true }, 'bar')}</header>`;
    }
    function opts(q, i, picks, tag, done) {
      return `<div class="opts">${q.opts.map((o, k) => { let cl = ''; if (done && k === q.a) cl = 'good'; else if (done && picks[i] === k) cl = 'bad'; else if (!done && picks[i] === k) cl = 'sel'; return `<button class="opt ${cl}" data-${tag}="${i}:${k}" ${done ? 'disabled' : ''}><span class="key">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`; }).join('')}</div>${done ? `<div class="fb ${picks[i] === q.a ? 'ok' : 'no'}">${esc(q.ex)}</div>` : ''}`;
    }
    function audioBtn(g, text, label, done) {
      const used = D.played[g], on = playing === g;
      if (done) return `<div class="mk-tr-audio"><div class="audio"><button class="play${on ? ' on' : ''}" data-play="${g}" aria-label="${on ? 'Dừng' : 'Nghe lại'} ${esc(label)}">${on ? icon.stop() : icon.play()}</button><div class="meta"><b>${esc(label)}</b>${on ? 'Đang phát…' : 'Nghe lại không giới hạn'}</div></div><details class="mk-tr"><summary>Xem lời thoại · ${esc(label)}</summary><div class="transcript">${esc(text)}</div></details></div>`;
      return `<div class="audio"><button class="play${on ? ' on' : ''}" data-play="${g}" ${used && !on ? 'disabled' : ''} aria-label="Nghe ${esc(label)}">${on ? icon.stop() : icon.play()}</button><div class="meta"><b>${esc(label)}</b>${on ? 'Đang phát…' : used ? 'Đã nghe. Đi thi chỉ được nghe một lần.' : 'Bấm để nghe. Chỉ được nghe một lần.'}</div></div>`;
    }
    function nav(items, picks, tag, base) {
      return `<div class="mk-nav" aria-label="Bảng câu hỏi">${items.map((q, i) => `<button class="mk-q${picks[i] != null ? ' ok' : ''}${base(i) ? ' cur' : ''}" data-${tag}go="${i}">${i + 1}</button>`).join('')}</div>`;
    }
    function listening(done) {
      const part = D.tab || 0, P = part + 1;
      const tabs = `<div class="mk-tabs">${['Part 1 · Thông báo ngắn (1–8)', 'Part 2 · Hội thoại (9–20)', 'Part 3 · Bài nói (21–35)'].map((t, i) => `<button data-tab="${i}" aria-pressed="${part === i}">${t}</button>`).join('')}</div>`;
      let body = '';
      if (P === 1) body = LI.map((q, i) => q.part !== 1 ? '' : `<article class="card eq"><h4>${i + 1}. ${esc(q.q)}</h4>${audioBtn(q.g, q.audio, 'Đoạn ' + (i + 1), done)}${opts(q, i, D.pL, 'l', done)}</article>`).join('');
      else {
        const src = P === 2 ? T.L.p2 : T.L.p3;
        body = src.map((c, ci) => { const g = 'p' + P + '-' + ci; return `<article class="card eq"><div class="eyebrow">${esc(c.title)}</div>${audioBtn(g, c.audio, c.title, done)}${LI.map((q, i) => q.g !== g ? '' : `<div class="mk-sub"><h4>${i + 1}. ${esc(q.q)}</h4>${opts(q, i, D.pL, 'l', done)}</div>`).join('')}</article>`; }).join('');
      }
      return `<div class="exam" style="grid-template-columns:minmax(0,860px);justify-content:center"><div class="stack">${tabs}${nav(LI, D.pL, 'l', (i) => LI[i].part === P)}${body}${done ? '' : foot('Nghe', LI, D.pL, part < 2)}</div></div>`;
    }
    function reading(done) {
      const p = D.tab || 0, Pg = T.R[p];
      const tabs = `<div class="mk-tabs">${T.R.map((x, i) => `<button data-tab="${i}" aria-pressed="${p === i}">Bài ${i + 1} (${i * 10 + 1}–${i * 10 + 10})</button>`).join('')}</div>`;
      return `<div class="stack mk-read">${tabs}${nav(RI, D.pR, 'r', (i) => RI[i].pass === p)}<div class="exam"><div class="sticky"><div class="passage" tabindex="0"><h4>${esc(Pg.title)}</h4>${Pg.text.map((t, i) => `<p><b>${i + 1}</b> ${esc(t)}</p>`).join('')}</div></div>
        <div class="stack">${RI.map((q, i) => q.pass !== p ? '' : `<article class="card eq" id="rq${i}"><h4>${i + 1}. ${esc(q.q)}</h4>${opts(q, i, D.pR, 'r', done)}</article>`).join('')}${done ? '' : foot('Đọc', RI, D.pR, p < 3)}</div></div></div>`;
    }
    function foot(name, items, picks, more) {
      const n = Object.keys(picks).length;
      return `<div class="mk-foot"><span class="muted">Đã làm ${n}/${items.length} câu</span>${more ? '<button class="btn b-o" data-act="nexttab">Phần tiếp ›</button>' : ''}<button class="btn b-r" data-act="submitsec">${sure ? `Còn ${items.length - n} câu chưa làm. Bấm lần nữa để nộp` : 'Nộp bài ' + name}</button></div>`;
    }
    function writing(done) {
      const t = D.tab || 0, W = T.W[t], n = A.words(D.texts[t]);
      const tabs = `<div class="mk-tabs">${T.W.map((w, i) => `<button data-tab="${i}" aria-pressed="${t === i}">${w.task} · ${w.min}+ từ (${A.words(D.texts[i])} từ)</button>`).join('')}</div>`;
      return `<div class="stack">${tabs}<div class="exam" style="grid-template-columns:minmax(0,1fr) minmax(0,.75fr)"><div class="stack"><div class="card pad stack"><div class="eyebrow">${W.task} · gợi ý ${W.mins} phút · chiếm ${t ? '2/3' : '1/3'} điểm Viết</div><p style="font-size:17px;line-height:1.6">${esc(W.prompt)}</p></div>
        <label for="essay" class="vh">Bài viết</label><textarea id="essay" class="write" style="min-height:340px" placeholder="Bắt đầu viết…" ${done ? 'disabled' : ''}>${esc(D.texts[t])}</textarea>
        <div class="row"><span class="wc ${n >= W.min ? 'ok' : ''}" id="wc">${n} / ${W.min} từ</span>${done ? '' : `<span class="row" style="gap:8px">${t === 0 ? '<button class="btn b-o" data-act="nexttab">Task 2 ›</button>' : ''}<button class="btn b-r" data-act="submitsec">${sure ? 'Bấm lần nữa để nộp phần Viết' : 'Nộp bài Viết'}</button></span>`}</div></div>
        <div class="stack sticky"><div class="card pad stack"><b>Tiêu chí chấm</b><ul class="mk-ul">${W.checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>${done ? `<div class="card pad stack"><b>Bài mẫu / dàn ý</b><p style="white-space:pre-line;font-size:15px;line-height:1.7">${esc(W.sample)}</p></div>` : '<div class="card pad muted" style="font-size:14px">Bài mẫu hiện sau khi nộp toàn bộ bài thi.</div>'}</div></div></div>`;
    }
    function speaking() {
      const s = T.S[D.st], ph = sp ? sp.phase : (s.prep ? 'prep' : 'ready'), tm = sp ? sp.time : (s.prep || s.lim);
      return `<div class="exam" style="grid-template-columns:minmax(0,820px);justify-content:center"><div class="card q-card">
        <div class="q-head"><span class="tag t-red">${esc(s.part)}</span><span class="muted" style="font-size:14px">Chuẩn bị ${s.prep ? A.fmt(s.prep) : 'không có'} · Nói ${A.fmt(s.lim)}</span></div>
        <div class="q-stage"><div class="ask"><span class="bub">${icon.chat()}</span><span class="who">${s.mind ? 'Chủ đề' : s.options ? 'Tình huống' : 'Giám khảo hỏi'}</span><div class="say">“${esc(s.q)}”</div>
          ${s.options ? `<div class="options3">${s.options.map((o, i) => `<div><b>${i + 1}.</b> ${esc(o)}</div>`).join('')}</div><p class="muted" style="font-size:14px">Chọn một giải pháp tốt nhất, giải thích vì sao và vì sao không chọn hai cái còn lại.</p>` : ''}
          ${s.mind ? `<div class="mind"><div class="mind-h">Gợi ý triển khai</div>${s.mind.map((x, i) => `<div class="n"><span>${i + 1}</span>${esc(x)}</div>`).join('')}</div>${s.follow ? `<div class="mk-follow"><b>Câu hỏi mở rộng (giám khảo có thể hỏi thêm)</b><ul>${s.follow.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}` : ''}</div></div>
        <div class="rec"><button class="btn btn-sm ${ph === 'speak' ? 'b-dark' : 'b-r'}" data-act="spk">${icon.mic()} ${ph === 'prep' && !sp ? 'Bắt đầu chuẩn bị' : ph === 'prep' ? 'Bỏ qua chuẩn bị' : ph === 'speak' ? 'Dừng' : ph === 'end' ? 'Nói lại' : 'Bắt đầu nói'}</button>
          <span class="hint">${ph === 'prep' && sp ? 'Đang chuẩn bị, ghi nhanh ý chính…' : ph === 'speak' ? 'Đang tính giờ nói…' : ph === 'end' ? 'Hết giờ! Bấm Tiếp để sang câu sau.' : 'Bấm để bắt đầu.'}</span>
          <span class="clock ${tm <= 5 && sp ? 'low' : ''}" id="sclock">${A.fmt(tm)}</span></div>
        <div class="q-foot"><span></span><span class="mid">${D.st + 1}/${T.S.length}</span><button class="btn b-r" data-act="snext">${D.st === T.S.length - 1 ? 'Nộp bài thi' : 'Tiếp →'}</button></div></div></div>`;
    }
    function intro() {
      return `<div class="exam" style="grid-template-columns:minmax(0,760px);justify-content:center"><div class="card pad stack mk-intro">${cam('happy', 88)}<h2>${esc(T.title)}</h2><p class="muted">Chủ đề xuyên suốt: ${esc(T.theme)}</p>
        <div class="mk-rows">${SECS.map((s, i) => { const m = A.skillMeta[s.k]; return `<div><span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](18)}</span><b>${i + 1}. ${m.name}</b><span>${s.k === 'speaking' ? 'khoảng 12 phút · 3 phần' : s.mins + ' phút · ' + (s.k === 'writing' ? '2 bài' : s.n + ' câu')}</span></div>`; }).join('')}</div>
        <ul class="mk-ul"><li>Làm lần lượt Nghe → Đọc → Viết → Nói. Nộp phần nào thì không quay lại phần đó.</li><li>Mỗi đoạn nghe chỉ phát một lần, nên đeo tai nghe và chuẩn bị trước.</li><li>Hết giờ phần nào, hệ thống tự nộp phần đó.</li><li>Thoát ra hoặc tải lại trang vẫn giữ nguyên bài đang làm.</li></ul>
        <button class="btn b-r" data-act="start">Bắt đầu thi</button></div></div>`;
    }
    function tmReview() {
      const tm = D.tm, lim = (k) => SECS[k].mins * 60, used = (k) => Math.min(lim(k), Math.max(0, el(k)));
      const SL = A.tm.mcq(tm.L, LI, D.pL, lim(0), used(0), true), SR = A.tm.mcq(tm.R, RI, D.pR, lim(1), used(1), false);
      const pass = T.R.map((p, pi) => { const ids = RI.map((q, i) => i).filter((i) => RI[i].pass === pi); return { t: tm.tab.R[pi] || 0, n: ids.length, r: ids.filter((i) => D.pR[i] === RI[i].a).length }; });
      const tasks = T.W.map((w, i) => ({ t: tm.tab.W[i] || 0, w: A.words(D.texts[i]), min: w.min }));
      return A.tm.mock({ L: { S: SL }, R: { S: SR, pass }, W: { used: used(2), limit: lim(2), tasks } });
    }
    function result() {
      const L = scoreL(), R = scoreR(), W = D.self.W, S = D.self.S;
      const all = W != null && S != null ? half((L + R + W + S) / 4) : null, fl = A.clk.note(A.clk.sum(D.clk));
      const pick = (k) => `<select class="mk-sel" data-self="${k}" aria-label="Tự chấm ${k === 'W' ? 'Viết' : 'Nói'}"><option value="">Tự chấm…</option>${Array.from({ length: 21 }, (x, i) => i / 2).map((v) => `<option value="${v}" ${D.self[k] === v ? 'selected' : ''}>${v.toFixed(1)}</option>`).join('')}</select>`;
      const box = (name, k, v, sub) => { const m = A.skillMeta[k]; return `<div class="mk-sc"><span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](18)}</span><small>${name}</small><b>${v == null ? '—' : v.toFixed(1)}</b>${sub}</div>`; };
      const rev = D.rev || 'L';
      return `<div class="stack mk-res"><section class="card pad score">${cam(all == null ? 'happy' : all >= 4 ? 'happy' : 'sad', 84)}<div><div class="eyebrow">Kết quả thi thử</div><div class="big">${all == null ? '…' : all.toFixed(1)}<small style="font-size:20px;color:var(--mute)">/10</small></div><p class="muted">${all == null ? 'Tự chấm Viết và Nói để xem điểm tổng và trình độ ước tính.' : (/^Chưa/.test(A.mockBand(all)) ? A.mockBand(all) : 'Ước tính ' + A.mockBand(all)) + '. Điểm tổng là trung bình 4 kỹ năng, làm tròn 0,5.'}</p></div><div class="chips" style="margin-left:auto"><button class="btn b-o" data-act="again">Thi lại</button><a class="btn b-r" href="#/mock">Đề khác</a></div></section>
        ${fl}<div class="mk-scores">${box('Nghe', 'listening', L, '<small>' + right(LI, D.pL) + '/35 câu đúng</small>')}${box('Đọc', 'reading', R, '<small>' + right(RI, D.pR) + '/40 câu đúng</small>')}${box('Viết', 'writing', W, pick('W'))}${box('Nói', 'speaking', S, pick('S'))}</div>
        <div class="mk-note-row"><p class="muted mk-note">Nghe và Đọc quy đổi tuyến tính sang thang 10 (bảng quy đổi chính thức có thể khác đôi chút). Viết và Nói hãy tự chấm theo tiêu chí và bài mẫu bên dưới, hoặc gửi cho Tutor chấm.</p>${A.comboBtn()}</div>${tmReview()}
        <div class="mk-tabs">${[['L', 'Xem lại Nghe'], ['R', 'Xem lại Đọc'], ['W', 'Bài Viết + bài mẫu']].map((x) => `<button data-rev="${x[0]}" aria-pressed="${rev === x[0]}">${x[1]}</button>`).join('')}</div>
        ${rev === 'L' ? listening(true) : rev === 'R' ? reading(true) : writing(true)}</div>`;
    }
    function body() {
      if (D.sec === -1) return intro();
      if (D.sec === 4) return result();
      return [listening, reading, writing, speaking][D.sec](false);
    }
    function draw(keep) { if (!root) return; const y = scrollY; root.innerHTML = `<div class="lesson mock">${bar()}${body()}</div>`; if (keep !== false) scrollTo(0, y); }
    function startTimer() {
      if (run) run(); run = null;
      if (D.sec < 0 || D.sec > 2) return;
      const s = D.sec; D.clk = D.clk || [];
      if (!D.clk[s]) D.clk[s] = A.clk.make(D.left[s]);
      else if (A.clk.resume(D.clk[s])) A.clk.warn(KEY(id));
      D.left[s] = A.clk.secs(D.clk[s]); save();
      const out = () => { D.left[s] = 0; A.toast('Hết giờ phần ' + SECS[s].name + ', bài đã được nộp.'); nextSec(); };
      if (D.left[s] <= 0) return out();
      run = A.clk.run(D.clk[s], { save, end: out, flag: () => A.clk.warn(KEY(id)), tick(L) {
        D.left[s] = L; const el = document.getElementById('tleft'); if (el) { el.textContent = A.fmt(L); el.parentElement.classList.toggle('low', L <= 120); }
      } });
    }
    function nextSec() {
      stop(); acct(); sure = false; D.sec++; D.tab = 0; D.tm.mk = 0;
      if (D.sec === 4) finish();
      save(); draw(false); scrollTo({ top: 0 }); startTimer();
    }
    function finish() {
      D.at = new Date().toISOString(); D.rev = 'L';
      store.addTest({ id: T.id, title: 'Thi thử · ' + T.title + ' (Nghe + Đọc)', skill: 'mock', score10: half((scoreL() + scoreR()) / 2), flags: A.clk.sum(D.clk) });
      store.addXP(right(LI, D.pL) * 3 + right(RI, D.pR) * 3 + 40);
    }
    function spk() {
      const s = T.S[D.st];
      const run = (phase, secs) => {
        if (sp && sp.t) clearInterval(sp.t);
        sp = { phase, time: secs, t: setInterval(() => {
          sp.time--; const el = document.getElementById('sclock');
          if (sp.time <= 0) { clearInterval(sp.t); if (sp.phase === 'prep') run('speak', s.lim); else sp = { phase: 'end', time: 0 }; draw(); return; }
          if (el) { el.textContent = A.fmt(sp.time); el.classList.toggle('low', sp.time <= 5); }
        }, 1000) };
        draw();
      };
      if (!sp) return run(s.prep ? 'prep' : 'speak', s.prep || s.lim);
      if (sp.phase === 'prep') return run('speak', s.lim);
      if (sp.phase === 'speak') { clearInterval(sp.t); sp = { phase: 'end', time: 0 }; return draw(); }
      run('speak', s.lim);
    }
    function audioText(g) { const [p, i] = g.split('-'); return p === 'p1' ? T.L.p1[+i][0] : (p === 'p2' ? T.L.p2 : T.L.p3)[+i].audio; }
    return {
      title: T.title, full: true,
      mount(el) { root = el; draw(); startTimer(); },
      unmount() { stop(); save(); },
      onClick(b) {
        const d = b.dataset;
        if (d.act === 'start') { D.sec = 0; D.tab = 0; save(); draw(false); startTimer(); return; }
        if (d.l && D.sec === 0) { const [i, k] = d.l.split(':').map(Number); A.tm.pick(D.tm.L, i, k, D.pL[i], el(0)); D.pL[i] = k; sure = false; save(); }
        else if (d.r && D.sec === 1) { const [i, k] = d.r.split(':').map(Number); A.tm.pick(D.tm.R, i, k, D.pR[i], el(1)); D.pR[i] = k; sure = false; save(); }
        else if (d.lgo != null) { const i = +d.lgo; D.tab = LI[i].part - 1; draw(); const el = root.querySelector(`[data-l^="${i}:"]`); if (el) el.closest('.eq, .mk-sub').scrollIntoView({ block: 'center' }); return; }
        else if (d.rgo != null) { const i = +d.rgo; if (RI[i].pass !== (D.tab || 0)) acct(); D.tab = RI[i].pass; draw(); const el = document.getElementById('rq' + i); if (el) el.scrollIntoView({ block: 'center' }); return; }
        else if (d.tab != null) { if (D.sec < 4) acct(); D.tab = +d.tab; sure = false; save(); draw(false); scrollTo({ top: 0 }); return; }
        else if (d.rev) { D.rev = d.rev; D.tab = 0; save(); }
        else if (d.act === 'nexttab') { acct(); D.tab = (D.tab || 0) + 1; save(); draw(false); scrollTo({ top: 0 }); return; }
        else if (d.play) {
          const g = d.play;
          if (playing === g) { A.tts.stop(); playing = null; }
          else if (!D.played[g] || D.sec === 4) { A.tts.stop(); if (A.tts.play(audioText(g), () => { playing = null; draw(); })) { playing = g; D.played[g] = 1; save(); } else A.toast('Trình duyệt chưa hỗ trợ đọc to.'); }
        }
        else if (d.act === 'submitsec') {
          const miss = D.sec === 0 ? 35 - Object.keys(D.pL).length : D.sec === 1 ? 40 - Object.keys(D.pR).length : 1;
          if (!sure && miss > 0) { sure = true; draw(); return; }
          return nextSec();
        }
        else if (d.act === 'spk') return spk();
        else if (d.act === 'snext') { if (sp && sp.t) clearInterval(sp.t); sp = null; if (D.st < T.S.length - 1) { D.st++; save(); } else return nextSec(); }
        else if (d.act === 'again') { stop(); D = fresh(); save(); draw(false); scrollTo({ top: 0 }); return; }
        else return;
        draw();
      },
      onChange(e) { const k = e.target.dataset && e.target.dataset.self; if (k) { D.self[k] = e.target.value === '' ? undefined : +e.target.value; save(); draw(); } },
      onInput(e) {
        if (e.target.id === 'essay' && D.sec === 2) { const t = D.tab || 0; D.texts[t] = e.target.value; sure = false; save(); const n = A.words(D.texts[t]), wc = document.getElementById('wc'); if (wc) { wc.textContent = n + ' / ' + T.W[t].min + ' từ'; wc.classList.toggle('ok', n >= T.W[t].min); } }
      }
    };
  };
})(window.App);

;/* src/js/views/mock-a2.js */
/* Thi thử bậc A2: Đọc (điền từ, nối biển báo, điền ghi chú, đọc hiểu) → Nghe (nghe 2 lần, trắc nghiệm + điền form) → Viết 3 phần */
(function (A) {
  const { esc, icon, cam, store } = A;
  const NAMES = { reading: 'Đọc', listening: 'Nghe', writing: 'Viết' };
  const norm = (s) => String(s || '').toLowerCase().replace(/[’']/g, '').replace(/\b(a\.m\.|am|p\.m\.|pm|vnd|dong|weeks?)\b/g, '').replace(/[^a-z0-9.:, ]/g, ' ').replace(/\s+/g, ' ').trim();
  const numish = (s) => norm(s).replace(/[.,: ]/g, '');
  function okFill(val, answers) {
    const v = norm(val); if (!v) return false;
    return answers.some((x) => norm(x) === v || (/\d/.test(x) && numish(x) === numish(val)));
  }
  /* Đảo phương án trắc nghiệm cố định theo đề (giữ nguyên thứ tự nếu là số/giờ) */
  function seeded(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }
  function mix(opts, a, seed) {
    const idx = opts.map((x, i) => i);
    if (!opts.every((o) => /^\d/.test(o))) { const r = seeded(seed); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } }
    return { opts: idx.map((k) => opts[k]), a: idx.indexOf(a) };
  }

  /* Đánh số câu trong từng kỹ năng và chuẩn hóa thành danh sách câu hỏi */
  function build(T) {
    return T.secs.map((S) => {
      let n = 0; const qs = [];
      const parts = S.parts.map((P, pi) => {
        const items = [];
        const add = (q) => { q.n = ++n; q.part = pi; items.push(q); qs.push(q); return q; };
        if (P.type === 'cloze') P.qs.forEach((q) => add({ kind: 'ch', opts: q[0], a: q[1], ex: q[2] }));
        if (P.type === 'match') P.qs.forEach((q) => add({ kind: 'mt', q: q[0], a: q[1], ex: q[2] }));
        if (P.type === 'fill') P.form.forEach((f) => add({ kind: 'fl', label: f[0], ans: f[1], ex: f[2], pre: f[3] || '', suf: f[4] || '' }));
        if (P.type === 'mcq' && P.qs) P.qs.forEach((q, i) => { const m = mix(q[1], q[2], T.id + S.k + pi + i); add({ kind: 'ch', q: q[0], opts: m.opts, a: m.a, ex: q[3] }); });
        if (P.type === 'mcq' && P.items) P.items.forEach((it, i) => { const m = mix(it.opts, it.a, T.id + S.k + pi + i); add({ kind: 'ch', q: it.q, opts: m.opts, a: m.a, ex: it.ex, audio: it.audio, g: S.k + pi + '-' + i }); });
        if (P.type === 'mcq1') P.qs.forEach((q, i) => { const m = mix(q[1], q[2], T.id + S.k + pi + i); add({ kind: 'ch', q: q[0], opts: m.opts, a: m.a, ex: q[3] }); });
        return Object.assign({}, P, { items, raw: P.items, g: S.k + pi });
      });
      return Object.assign({}, S, { parts, qs });
    });
  }

  A.views.mockA2 = (T) => {
    const SX = build(T), KEY = 'itts-mock-' + T.id;
    const fresh = () => ({ sec: -1, left: SX.map((s) => s.mins * 60), ans: SX.map(() => ({})), played: {}, wb: [], wt: [], tab: 0, rev: 0 });
    let D; try { D = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { D = null; }
    D = D || fresh();
    let root, tick = null, playing = null, sure = false;
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { /* bỏ qua */ } };
    let run = null;
    const stop = () => { if (run) run(); run = null; if (tick) clearInterval(tick); tick = null; A.tts.stop(); playing = null; };
    const plays = (SX.find((s) => s.k === 'listening') || {}).plays || 2;
    const correct = (q, v) => v == null || v === '' ? false : q.kind === 'fl' ? okFill(v, q.ans) : v === q.a;
    const score = (si) => SX[si].qs.filter((q) => correct(q, D.ans[si][q.n])).length;
    const isDone = () => D.sec >= SX.length;

    function bar() {
      const s = D.sec;
      const steps = SX.map((x, i) => `<span class="mk-step${i === s ? ' on' : i < s ? ' done' : ''}">${i < s ? icon.check(13) : i + 1} ${NAMES[x.k]}</span>`).join('<i class="mk-sep"></i>');
      const timer = s >= 0 && s < SX.length ? `<div class="timer ${D.left[s] <= 120 ? 'low' : ''}" role="timer">${icon.clock(20)} <span id="tleft">${A.fmt(D.left[s])}</span></div>` : isDone() ? '<span class="tag t-grn">Đã nộp bài</span>' : '';
      return `<header class="exam-bar"><div class="row" style="gap:12px"><a class="ib" href="#/mock" aria-label="Thoát (bài làm được giữ lại)"${s >= 0 && s < SX.length ? ' data-guard="Bài làm được lưu, nhưng đồng hồ vẫn chạy như phòng thi thật. Hết giờ, phần đang làm sẽ tự nộp." data-guard-title="Bạn đang thi, thoát ra?"' : ''}>${icon.back()}</a><div><div class="eyebrow">Thi thử · A2</div><b>${esc(T.title)}</b></div></div><div class="mk-steps">${steps}</div>${timer}${A.reportBtn({ where: T.title, key: 'MOCKS', path: [A.MOCKS.indexOf(T)], ask: true }, 'bar')}</header>`;
    }
    const sel = (si, q) => D.ans[si][q.n];
    function choice(si, q, done) {
      const v = sel(si, q);
      return `<div class="opts a2-opts">${q.opts.map((o, k) => { let cl = ''; if (done && k === q.a) cl = 'good'; else if (done && v === k) cl = 'bad'; else if (!done && v === k) cl = 'sel'; return `<button class="opt ${cl}" data-a="${q.n}:${k}" ${done ? 'disabled' : ''}><span class="key">${'ABC'[k]}</span><span>${esc(o)}</span></button>`; }).join('')}</div>${done ? `<div class="fb ${v === q.a ? 'ok' : 'no'}">${esc(q.ex)}</div>` : ''}`;
    }
    function fillRow(si, q, done) {
      const v = sel(si, q) || '', ok = correct(q, v);
      return `<div class="a2-fill"><label for="f${q.n}"><b>${q.n}.</b> ${esc(q.label)}</label><span class="a2-in">${q.pre ? `<span>${esc(q.pre)}</span>` : ''}<input id="f${q.n}" data-fill="${q.n}" value="${esc(v)}" autocomplete="off" spellcheck="false" ${done ? `disabled class="${ok ? 'ok' : 'no'}"` : ''}>${q.suf ? `<span>${esc(q.suf)}</span>` : ''}</span>${done ? `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? '' : 'Đáp án: <b>' + esc(q.ans[0]) + '</b>. '}${esc(q.ex)}</div>` : ''}</div>`;
    }
    function audioBtn(g, text, label, done) {
      const used = D.played[g] || 0, on = playing === g, left = plays - used;
      if (done) return `<div class="mk-tr-audio"><div class="audio"><button class="play${on ? ' on' : ''}" data-play="${g}" aria-label="${on ? 'Dừng' : 'Nghe lại'} ${esc(label)}">${on ? icon.stop() : icon.play()}</button><div class="meta"><b>${esc(label)}</b>${on ? 'Đang phát…' : 'Nghe lại không giới hạn'}</div></div><details class="mk-tr"><summary>Xem lời thoại · ${esc(label)}</summary><div class="transcript">${esc(text)}</div></details></div>`;
      return `<div class="audio"><button class="play${on ? ' on' : ''}" data-play="${g}" ${left <= 0 && !on ? 'disabled' : ''} aria-label="Nghe ${esc(label)}">${on ? icon.stop() : icon.play()}</button><div class="meta"><b>${esc(label)}</b>${on ? 'Đang phát…' : left > 0 ? `Bấm để nghe. Còn ${left}/${plays} lượt nghe.` : 'Đã nghe đủ 2 lượt.'}</div></div>`;
    }
    function form(si, P, done) {
      return `<div class="card pad a2-form"><div class="eyebrow">${esc(P.formTitle || 'Notes')}</div>${(P.given || []).map((g) => `<div class="a2-fill given"><label>${esc(g[0])}</label><span class="a2-in"><i>${esc(g[1])}</i></span></div>`).join('')}${P.items.map((q) => fillRow(si, q, done)).join('')}</div>`;
    }
    function part(si, P, done) {
      const S = SX[si];
      const head = `<div class="card pad a2-note"><b>${esc(P.title)}</b> · ${esc(P.note)}</div>`;
      if (P.type === 'cloze') {
        let t = esc(P.text);
        P.items.forEach((q, i) => { const v = sel(si, q); t = t.replace(`(${i + 1}) ___`, `<mark class="a2-gap${v != null ? ' on' : ''}">(${q.n}) ${v != null ? esc(q.opts[v]) : '______'}</mark>`); });
        return `${head}<div class="card pad passage a2-pass" tabindex="0"><p>${t}</p></div>${P.items.map((q) => `<article class="card eq a2-q"><h4>${q.n}.</h4>${choice(si, q, done)}</article>`).join('')}`;
      }
      if (P.type === 'match') {
        const L = P.notices.map((x) => x[0]);
        return `${head}<div class="a2-notices">${P.notices.map((x) => `<div class="a2-notice"><b>${x[0]}</b><span>${esc(x[1])}</span></div>`).join('')}</div>${P.items.map((q) => { const v = sel(si, q); return `<article class="card eq a2-q"><h4>${q.n}. ${esc(q.q)}</h4><div class="a2-letters">${L.map((l) => { let cl = ''; if (done && l === q.a) cl = 'good'; else if (done && v === l) cl = 'bad'; else if (!done && v === l) cl = 'sel'; return `<button class="${cl}" data-m="${q.n}:${l}" ${done ? 'disabled' : ''}>${l}</button>`; }).join('')}</div>${done ? `<div class="fb ${v === q.a ? 'ok' : 'no'}">${q.a}. ${esc(q.ex)}</div>` : ''}</article>`; }).join('')}`;
      }
      if (P.type === 'fill' && P.docs) return `${head}<div class="a2-docs">${P.docs.map((d) => `<div class="card pad"><b>${esc(d.h)}</b><p>${esc(d.body)}</p></div>`).join('')}</div>${form(si, P, done)}`;
      if (P.type === 'fill') return `${head}<div class="card pad">${audioBtn(P.g, P.audio, P.title, done)}</div>${form(si, P, done)}`;
      if (P.type === 'mcq' && P.text) return `${head}<div class="exam a2-two"><div class="sticky"><div class="passage" tabindex="0">${P.text.map((p) => `<p>${esc(p)}</p>`).join('')}</div></div><div class="stack">${P.items.map((q) => `<article class="card eq"><h4>${q.n}. ${esc(q.q)}</h4>${choice(si, q, done)}</article>`).join('')}</div></div>`;
      if (P.type === 'mcq') return `${head}${P.items.map((q, i) => `<article class="card eq"><h4>${q.n}. ${esc(q.q)}</h4>${audioBtn(q.g, q.audio, 'Đoạn ' + q.n, done)}${choice(si, q, done)}</article>`).join('')}`;
      if (P.type === 'mcq1') return `${head}<div class="card pad">${audioBtn(P.g, P.audio, P.title, done)}</div>${P.items.map((q) => `<article class="card eq"><h4>${q.n}. ${esc(q.q)}</h4>${choice(si, q, done)}</article>`).join('')}`;
      if (P.type === 'build') return `${head}<div class="card pad stack">${P.raw.map((it, i) => `<div class="a2-build"><div class="cue">${i + 1}. ${esc(it[0])}</div><input data-wb="${i}" value="${esc(D.wb[i] || '')}" placeholder="Viết câu hoàn chỉnh…" spellcheck="false" ${done ? 'disabled' : ''}>${done ? `<div class="fb ok">Câu mẫu: ${esc(it[1])}</div>` : ''}</div>`).join('')}</div>`;
      if (P.type === 'write') { const wi = S.parts.indexOf(P), t = D.wt[wi] || '', n = A.words(t); return `${head}<div class="exam a2-two" style="grid-template-columns:minmax(0,1fr) minmax(0,.75fr)"><div class="stack"><div class="card pad"><p style="font-size:17px;line-height:1.6">${esc(P.prompt)}</p></div><textarea class="write" data-wt="${wi}" style="min-height:220px" placeholder="Bắt đầu viết…" ${done ? 'disabled' : ''}>${esc(t)}</textarea><span class="wc ${n >= P.min ? 'ok' : ''}" id="wc${wi}">${n} / ${P.min} từ</span></div><div class="stack sticky"><div class="card pad stack"><b>Tiêu chí</b><ul class="mk-ul">${P.checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>${done ? `<div class="card pad stack"><b>Bài mẫu</b><p style="white-space:pre-line;font-size:15px;line-height:1.7">${esc(P.sample)}</p></div>` : ''}</div></div>`; }
      return '';
    }
    function section(si, done) {
      const S = SX[si], t = Math.min(D.tab || 0, S.parts.length - 1);
      const tabs = `<div class="mk-tabs">${S.parts.map((P, i) => { const r = P.items.length ? ` (${P.items[0].n}–${P.items[P.items.length - 1].n})` : ''; return `<button data-tab="${i}" aria-pressed="${t === i}">${esc(P.title)}${r}</button>`; }).join('')}</div>`;
      const nav = S.qs.length ? `<div class="mk-nav">${S.qs.map((q) => { const v = D.ans[si][q.n]; return `<button class="mk-q${v != null && v !== '' ? ' ok' : ''}${q.part === t ? ' cur' : ''}" data-go="${q.part}" id="nq${q.n}">${q.n}</button>`; }).join('')}</div>` : '';
      const n = Object.keys(D.ans[si]).filter((k) => D.ans[si][k] !== '' && D.ans[si][k] != null).length;
      const foot = done ? '' : `<div class="mk-foot"><span class="muted">${S.qs.length ? `Đã làm ${n}/${S.qs.length} câu` : 'Phần Viết tự chấm theo tiêu chí và bài mẫu'}</span>${t < S.parts.length - 1 ? `<button class="btn b-o" data-act="nexttab">${esc(S.parts[t + 1].title)} ›</button>` : ''}<button class="btn b-r" data-act="submitsec">${sure ? 'Bấm lần nữa để nộp phần ' + NAMES[S.k] : 'Nộp bài ' + NAMES[S.k]}</button></div>`;
      return `<div class="stack a2-sec">${tabs}${nav}${part(si, S.parts[t], done)}${foot}</div>`;
    }
    function intro() {
      return `<div class="exam" style="grid-template-columns:minmax(0,760px);justify-content:center"><div class="card pad stack mk-intro">${cam('happy', 88)}<span class="tag t-grn">A2</span><h2>${esc(T.title)}</h2><p class="muted">Dạng đề A2: Đọc → Nghe → Viết. Chủ đề: ${esc(T.theme)}.</p>
        <div class="mk-rows">${SX.map((s, i) => { const m = A.skillMeta[s.k]; return `<div><span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](18)}</span><b>${i + 1}. ${m.name}</b><span>${s.mins} phút · ${s.qs.length ? s.qs.length + ' câu' : s.parts.length + ' phần'}</span></div>`; }).join('')}</div>
        <ul class="mk-ul"><li>Mỗi bài nghe được nghe 2 lần.</li><li>Câu điền từ: viết không quá 3 từ và/hoặc một con số.</li><li>Nộp phần nào thì không quay lại phần đó. Hết giờ hệ thống tự nộp.</li><li>Thoát ra hoặc tải lại trang vẫn giữ nguyên bài đang làm, nhưng đồng hồ vẫn chạy.</li></ul>
        <button class="btn b-r" data-act="start">Bắt đầu thi</button></div></div>`;
    }
    function result() {
      const R = score(0), L = score(1), tot = SX[0].qs.length + SX[1].qs.length, pct = Math.round((R + L) / tot * 100);
      const box = (k, v, sub) => { const m = A.skillMeta[k]; return `<div class="mk-sc"><span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](18)}</span><small>${m.name}</small><b>${v}</b><small>${sub}</small></div>`; };
      const rv = Math.min(D.rev || 0, SX.length - 1);
      return `<div class="stack mk-res"><section class="card pad score">${cam(pct >= 60 ? 'happy' : 'sad', 84)}<div><div class="eyebrow">Kết quả thi thử A2</div><div class="big">${R + L}<small style="font-size:20px;color:var(--mute)">/${tot}</small></div><p class="muted">Đúng ${pct}% phần Đọc và Nghe. Phần Viết tự đối chiếu với câu mẫu và bài mẫu.</p></div><div class="chips" style="margin-left:auto"><button class="btn b-o" data-act="again">Thi lại</button><a class="btn b-r" href="#/mock">Đề khác</a></div></section>
        ${A.clk.note(A.clk.sum(D.clk))}<div class="mk-scores">${box('reading', R + '/' + SX[0].qs.length, 'câu đúng')}${box('listening', L + '/' + SX[1].qs.length, 'câu đúng')}${box('writing', '3 phần', 'xem bài mẫu bên dưới')}</div>
        <div class="mk-note-row"><p class="muted mk-note">Phần Viết hãy tự đối chiếu với câu mẫu và bài mẫu, hoặc gửi cho Tutor chấm và chữa chi tiết.</p>${A.comboBtn()}</div>
        <div class="mk-tabs">${SX.map((s, i) => `<button data-rev="${i}" aria-pressed="${rv === i}">Xem lại ${NAMES[s.k]}</button>`).join('')}</div>
        ${section(rv, true)}</div>`;
    }
    function body() { if (D.sec === -1) return intro(); if (isDone()) return result(); return section(D.sec, false); }
    function draw(keep) { if (!root) return; const y = scrollY; root.innerHTML = `<div class="lesson mock">${bar()}${body()}</div>`; if (keep !== false) scrollTo(0, y); }
    function startTimer() {
      if (run) run(); run = null;
      if (D.sec < 0 || isDone()) return;
      const s = D.sec; D.clk = D.clk || [];
      if (!D.clk[s]) D.clk[s] = A.clk.make(D.left[s]);
      else if (A.clk.resume(D.clk[s])) A.clk.warn(KEY);
      D.left[s] = A.clk.secs(D.clk[s]); save();
      const out = () => { D.left[s] = 0; A.toast('Hết giờ phần ' + NAMES[SX[s].k] + ', bài đã được nộp.'); nextSec(); };
      if (D.left[s] <= 0) return out();
      run = A.clk.run(D.clk[s], { save, end: out, flag: () => A.clk.warn(KEY), tick(L) {
        D.left[s] = L; const el = document.getElementById('tleft'); if (el) { el.textContent = A.fmt(L); el.parentElement.classList.toggle('low', L <= 120); }
      } });
    }
    function nextSec() {
      stop(); sure = false; D.sec++; D.tab = 0;
      if (isDone()) { D.rev = 0; const R = score(0), L = score(1), tot = SX[0].qs.length + SX[1].qs.length; store.addTest({ id: T.id, title: 'Thi thử A2 · ' + T.title + ' (Đọc + Nghe)', skill: 'mock', score10: Math.round((R + L) / tot * 20) / 2, flags: A.clk.sum(D.clk) }); store.addXP((R + L) * 3 + 30); }
      save(); draw(false); scrollTo({ top: 0 }); startTimer();
    }
    function audioText(g) { for (const S of SX) for (const P of S.parts) { if (P.g === g) return P.audio; const it = P.items.find((q) => q.g === g); if (it) return it.audio; } return ''; }
    const mark = (n, v) => { const el = document.getElementById('nq' + n); if (el) el.classList.toggle('ok', v != null && v !== ''); };
    return {
      title: T.title, full: true,
      mount(el) { root = el; draw(); startTimer(); },
      unmount() { stop(); save(); },
      onClick(b) {
        const d = b.dataset, si = D.sec;
        if (d.act === 'start') { D.sec = 0; save(); draw(false); startTimer(); return; }
        if (d.a && !isDone()) { const [n, k] = d.a.split(':').map(Number); D.ans[si][n] = k; sure = false; save(); }
        else if (d.m && !isDone()) { const [n, l] = d.m.split(':'); D.ans[si][+n] = l; sure = false; save(); }
        else if (d.go != null) { D.tab = +d.go; save(); }
        else if (d.tab != null) { D.tab = +d.tab; sure = false; save(); draw(false); scrollTo({ top: 0 }); return; }
        else if (d.rev != null) { D.rev = +d.rev; D.tab = 0; save(); }
        else if (d.act === 'nexttab') { D.tab = (D.tab || 0) + 1; save(); draw(false); scrollTo({ top: 0 }); return; }
        else if (d.play) {
          const g = d.play;
          if (playing === g) { A.tts.stop(); playing = null; }
          else if ((D.played[g] || 0) < plays || isDone()) { A.tts.stop(); if (A.tts.play(audioText(g), () => { playing = null; draw(); })) { playing = g; D.played[g] = (D.played[g] || 0) + 1; save(); } else A.toast('Trình duyệt chưa hỗ trợ đọc to.'); }
        }
        else if (d.act === 'submitsec') {
          const S = SX[si], miss = S.qs.length - S.qs.filter((q) => D.ans[si][q.n] != null && D.ans[si][q.n] !== '').length;
          if (!sure && (miss > 0 || !S.qs.length)) { sure = true; draw(); return; }
          return nextSec();
        }
        else if (d.act === 'again') { stop(); D = fresh(); save(); draw(false); scrollTo({ top: 0 }); return; }
        else return;
        draw();
      },
      onInput(e) {
        const t = e.target, d = t.dataset;
        if (isDone()) return;
        if (d.fill) { D.ans[D.sec][+d.fill] = t.value; mark(+d.fill, t.value.trim()); }
        else if (d.wb != null) D.wb[+d.wb] = t.value;
        else if (d.wt != null) { const i = +d.wt; D.wt[i] = t.value; const P = SX[D.sec].parts[i], n = A.words(t.value), wc = document.getElementById('wc' + i); if (wc) { wc.textContent = n + ' / ' + P.min + ' từ'; wc.classList.toggle('ok', n >= P.min); } }
        else return;
        sure = false; save();
      }
    };
  };
})(window.App);

;/* src/js/views/examreg.js */
/* Đăng ký thi VSTEP, APTIS: học viên chọn kỳ thi, đơn vị, ngày; điền hồ sơ; trung tâm (The Tutors) đăng ký hộ
   và cập nhật trạng thái. Học viên xem, sửa, hủy hồ sơ và theo dõi tiến trình.
   Bản demo chưa có máy chủ: hồ sơ (kể cả số CCCD và ảnh giấy tờ) chỉ lưu trên trình duyệt này (localStorage 'itts-exam-regs'),
   trang quản trị cùng trình duyệt đọc và cập nhật. Khi có backend: thay all()/saveAll() bằng API có đăng nhập,
   mã hóa và phân quyền; ảnh giấy tờ tải lên kho lưu trữ riêng, không để trong trình duyệt. */
(function (A) {
  const KEY = 'itts-exam-regs';
  const esc = A.esc;
  /* Trạng thái theo thứ tự tiến trình. side: trạng thái ngoài luồng chính */
  A.REG_STATUS = [
    { id: 'received', name: 'Đã nhận hồ sơ', tone: 'blu', desc: 'Trung tâm đã nhận hồ sơ và đang kiểm tra thông tin, giấy tờ.' },
    { id: 'registering', name: 'Đang đăng ký', tone: 'amb', desc: 'Trung tâm đang nộp hồ sơ và lệ phí cho đơn vị tổ chức thi.' },
    { id: 'registered', name: 'Đã đăng ký thành công', tone: 'grn', desc: 'Đơn vị tổ chức thi đã xác nhận. Chờ số báo danh và phòng thi.' },
    { id: 'remind', name: 'Nhắc ngày thi', tone: 'red', desc: 'Sắp đến ngày thi. Mang CCCD bản gốc, đến sớm 30 phút.' },
    { id: 'waiting', name: 'Đang chờ điểm', tone: 'amb', desc: 'Đã thi xong, đang chờ đơn vị tổ chức công bố điểm.' },
    { id: 'scored', name: 'Đã có điểm', tone: 'grn', desc: 'Đã có điểm thi. Chứng chỉ sẽ được phát theo lịch của đơn vị.' },
    { id: 'cert', name: 'Đã nhận bằng', tone: 'grn', desc: 'Đã nhận chứng chỉ. Chúc mừng bạn!' },
    { id: 'fix', name: 'Cần bổ sung', tone: 'red', side: true, desc: 'Hồ sơ cần sửa hoặc bổ sung. Xem lời nhắn của trung tâm rồi sửa hồ sơ.' },
    { id: 'cancelled', name: 'Đã hủy', tone: 'gray', side: true, desc: 'Hồ sơ đã hủy.' }
  ];
  const ST = {}; A.REG_STATUS.forEach((s) => { ST[s.id] = s; });
  const MAIN = A.REG_STATUS.filter((s) => !s.side).map((s) => s.id);
  A.REG_PURPOSES = ['Chuẩn đầu ra tốt nghiệp', 'Xét tuyển, miễn học tiếng Anh', 'Tuyển dụng, thi công chức, viên chức', 'Học thạc sĩ, tiến sĩ', 'Nâng hạng, bổ nhiệm', 'Du học, làm việc nước ngoài', 'Khác'];

  /* ---------- Lưu trữ ---------- */
  const all = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { return []; } };
  const saveAll = (L) => { try { localStorage.setItem(KEY, JSON.stringify(L)); return true; } catch (e) { A.toast('Bộ nhớ trình duyệt đã đầy, chưa lưu được. Hãy dùng ảnh nhỏ hơn.'); return false; } };
  const find = (id) => all().find((r) => r.id === id);
  const put = (r) => { const L = all(), i = L.findIndex((x) => x.id === r.id); if (i < 0) L.push(r); else L[i] = r; return saveAll(L); };
  A.examRegs = { all, saveAll, find, put, KEY };

  /* ---------- Tiện ích ngày ---------- */
  const today = () => A.today();
  const dmy = (d) => d ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4) : '';
  const dm = (d) => d ? d.slice(8, 10) + '/' + d.slice(5, 7) : '';
  const days = (d) => Math.round((new Date(d + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 864e5);
  const WD = ['CN', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
  const wd = (d) => WD[new Date(d + 'T00:00:00').getDay()];
  const center = (id) => (A.EXAM_CENTERS || []).find((c) => c.id === id);
  const session = (id) => (A.EXAM_SESSIONS || []).find((s) => s.id === id);
  const sessDate = (s) => s.date2 ? `${dm(s.date)} và ${dmy(s.date2)}` : `${wd(s.date)}, ${dmy(s.date)}`;
  /* open: còn nhận hồ sơ; unknown: đơn vị chưa công bố hạn; soon: chưa mở; closed: hết hạn */
  const sessState = (s) => {
    if (days(s.date) < 0) return 'past';
    if (s.close && days(s.close) < 0) return 'closed';
    if (s.open && days(s.open) > 0) return 'soon';
    return s.close ? 'open' : 'unknown';
  };
  A.regExamDate = (r) => { const s = r.date || (session(r.session) || {}).date; return s || ''; };
  const money = (n) => n ? A.money(n) : 'Theo thông báo của đơn vị';
  const tag = (s) => `<span class="tag er-t-${ST[s].tone}">${esc(ST[s].name)}</span>`;
  const mask = (v) => v ? '•'.repeat(Math.max(0, String(v).length - 4)) + String(v).slice(-4) : '';
  const latin = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toUpperCase().trim().replace(/\s+/g, ' ');
  A.regMask = mask; A.regLatin = latin; A.regSessDate = sessDate; A.regDmy = dmy;

  /* Ảnh: thu nhỏ trước khi lưu để vừa bộ nhớ trình duyệt */
  const shrink = (file, max) => new Promise((ok, no) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { const r = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * r); c.height = Math.round(img.height * r); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', 0.72)); };
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error('img')); };
    img.src = url;
  });

  /* Nhắc ngày thi trên Trang chủ: hồ sơ đã đăng ký, còn ≤ 14 ngày */
  A.examRegReminder = () => {
    const near = all().filter((r) => ['registered', 'remind'].includes(r.status) && A.regExamDate(r) && days(A.regExamDate(r)) >= 0 && days(A.regExamDate(r)) <= 14)
      .sort((a, b) => A.regExamDate(a).localeCompare(A.regExamDate(b)))[0];
    if (!near) return '';
    const c = center(near.center) || {}, n = days(A.regExamDate(near));
    return `<a class="card pad er-remind" href="#/exam-reg/r/${esc(near.id)}"><span class="er-rd">${n === 0 ? 'Hôm nay' : n + ' ngày'}</span><div><div class="eyebrow">Nhắc ngày thi ${esc(near.exam)}</div><b>${n === 0 ? 'Hôm nay bạn thi' : 'Còn ' + n + ' ngày đến ngày thi'}, ${esc(dmy(A.regExamDate(near)))}</b><p class="muted">${esc(c.name || '')}${near.sbd ? ' · SBD ' + esc(near.sbd) : ''}${near.room ? ' · ' + esc(near.room) : ''}. Mang CCCD bản gốc, đến sớm 30 phút.</p></div><span class="er-go">${A.icon.next(18)}</span></a>`;
  };

  /* ---------- Trang danh sách hồ sơ ---------- */
  const progressBar = (r) => {
    if (r.status === 'cancelled') return `<p class="er-side">${tag('cancelled')}</p>`;
    const cur = r.status === 'fix' ? 0 : MAIN.indexOf(r.status);
    return `<ol class="er-steps" aria-label="Tiến trình hồ sơ">${MAIN.map((id, i) => `<li class="${i < cur ? 'done' : i === cur ? 'cur' : ''}"${i === cur ? ' aria-current="step"' : ''}><i>${i < cur ? A.icon.check(12) : i + 1}</i><span>${esc(ST[id].name)}</span></li>`).join('')}</ol>${r.status === 'fix' ? `<p class="er-side">${tag('fix')}</p>` : ''}`;
  };
  const regCard = (r) => {
    const c = center(r.center) || {}, d = A.regExamDate(r), s = session(r.session);
    return `<a class="card pad er-card" href="#/exam-reg/r/${esc(r.id)}"><div class="row"><div><div class="eyebrow">${esc(r.exam)} · ${esc(r.test || '')}</div><h3>${esc(c.name || r.centerName || '')}</h3>
      <p class="muted">${d ? (s ? esc(sessDate(s)) : esc(dmy(d))) : 'Chờ đợt thi tiếp theo'} · ${esc((r.info || {}).fullName || '')}</p></div>${tag(r.status)}</div>${progressBar(r)}
      ${r.msg ? `<p class="er-msg"><b>Trung tâm nhắn:</b> ${esc(r.msg)}</p>` : ''}</a>`;
  };
  const infoBox = () => `<details class="card pad er-info"><summary><b>Lịch thi VSTEP và APTIS có thống nhất toàn quốc không?</b></summary>
    <div class="er-info-b"><p><b>VSTEP:</b> không có lịch chung. Bộ GD&ĐT cấp phép cho từng trường đại học (khoảng 36 trường); mỗi trường tự ra lịch, hạn nộp hồ sơ và lệ phí.</p>
    <p><b>APTIS:</b> đề và chứng chỉ của British Council. Các công ty liên kết được Bộ GD&ĐT phê duyệt (VTED, ECOMS, ETE, TEDT, EPIVN, Atlantic Link) tổ chức thi; đăng ký chung qua aptistests.vn, hạn trước ngày thi 11 ngày.</p>
    <p class="muted">Lịch trong app lấy từ thông báo của đơn vị, có ghi nguồn và ngày cập nhật. Lịch có thể đổi, trung tâm sẽ xác nhận lại khi đăng ký hộ.</p></div></details>`;

  A.views.examReg = () => ({
    title: 'Đăng ký thi',
    html() {
      const L = all().slice().reverse(), act = L.filter((r) => !['cert', 'cancelled'].includes(r.status)), old = L.filter((r) => ['cert', 'cancelled'].includes(r.status));
      return `<section class="card pad v-head er-hero">${A.cam('happy', 80)}<div><div class="eyebrow">Trung tâm đăng ký hộ</div><h2 style="font-size:24px">Đăng ký thi VSTEP, APTIS</h2>
        <p class="muted" style="font-size:14px">Chọn kỳ thi, đơn vị và ngày thi, điền hồ sơ một lần. The Tutors nộp hồ sơ hộ bạn và cập nhật từng bước: nhận hồ sơ, đăng ký, nhắc ngày thi, điểm thi, nhận bằng.</p>
        <div class="acts" style="margin-top:12px">${(() => { let d = null; try { d = JSON.parse(localStorage.getItem('itts-exam-reg-draft') || 'null'); } catch (e) { d = null; } return d && d.F && d.F.exam ? `<a class="btn b-r" href="#/exam-reg/new">Điền tiếp hồ sơ ${esc(d.F.exam)} đang dở</a>` : '<a class="btn b-r" href="#/exam-reg/new">Đăng ký kỳ thi mới</a>'; })()}</div></div></section>
        ${A.examRegReminder()}
        <section class="stack"><div class="sec-h"><h2>Hồ sơ của bạn</h2></div>${act.length ? act.map(regCard).join('') : `<div class="card empty">${A.cam('think', 72)}<p class="muted">Chưa có hồ sơ nào. Bấm “Đăng ký kỳ thi mới” để bắt đầu.</p></div>`}</section>
        ${old.length ? `<section class="stack"><div class="sec-h"><h2>Đã xong hoặc đã hủy</h2></div>${old.map(regCard).join('')}</section>` : ''}
        ${infoBox()}
        <p class="er-priv">${A.icon.lock(13)} Bản demo: hồ sơ, số CCCD và ảnh giấy tờ chỉ lưu trên trình duyệt này, không gửi đi đâu. Khi có máy chủ, hồ sơ sẽ gửi tới trung tâm qua kết nối bảo mật.</p>`;
    }
  });

  /* ---------- Trang chi tiết hồ sơ ---------- */
  A.views.examRegDetail = (id) => ({
    title: 'Hồ sơ đăng ký thi', crumb: ['#/exam-reg', 'Đăng ký thi'],
    html() {
      const r = find(id); if (!r) return `<div class="card empty">${A.cam('sad', 80)}<h2>Không tìm thấy hồ sơ</h2><a class="btn b-r" href="#/exam-reg">Về danh sách</a></div>`;
      const c = center(r.center) || {}, s = session(r.session), d = A.regExamDate(r), i = r.info || {}, n = d ? days(d) : null;
      const canEdit = ['received', 'fix'].includes(r.status), canCancel = ['received', 'fix', 'registering'].includes(r.status);
      const hist = (r.hist || []).slice().reverse();
      const row = (k, v) => v ? `<div><span>${k}</span><b>${v}</b></div>` : '';
      const p = A.store.get().profile;
      return `<section class="card pad stack"><div class="row"><div><div class="eyebrow">${esc(r.exam)} · ${esc(r.test || '')}</div><h2 style="font-size:22px">${esc(c.name || '')}</h2>
          <p class="muted">${d ? esc(s ? sessDate(s) : dmy(d)) + (n != null && n >= 0 ? ` · còn ${n} ngày` : '') : 'Chờ đợt thi tiếp theo'}${r.shift ? ' · Ca ' + esc(r.shift.toLowerCase()) : ''}</p></div>${tag(r.status)}</div>
        ${progressBar(r)}<p class="muted" style="font-size:14px">${esc(ST[r.status].desc)}</p>
        ${r.msg ? `<p class="er-msg"><b>Trung tâm nhắn:</b> ${esc(r.msg)}</p>` : ''}
        <div class="er-kv">${row('Số báo danh', esc(r.sbd || ''))}${row('Phòng thi', esc(r.room || ''))}${row('Địa điểm', esc(r.venue || c.addr || ''))}${row('Lệ phí', esc(money(c.fee)) + (r.paid ? ' · <span class="tag t-grn">Đã đóng</span>' : ''))}${r.score ? row('Điểm thi', esc(r.score)) : ''}${r.level ? row('Kết quả', esc(r.level)) : ''}</div>
        <div class="row" style="justify-content:flex-start;gap:8px">${canEdit ? `<a class="btn b-o" href="#/exam-reg/edit/${esc(r.id)}">Sửa hồ sơ</a>` : ''}${d && p.examDate !== d && !['cancelled'].includes(r.status) ? `<button class="btn b-o" data-er="setdate">Dùng ngày này cho lộ trình</button>` : d && p.examDate === d ? '<span class="tag t-grn">Lộ trình đang đếm ngược tới ngày thi này</span>' : ''}${canCancel ? '<button class="btn b-o" data-er="cancel">Hủy đăng ký</button>' : ''}${['cancelled', 'cert'].includes(r.status) ? '<button class="btn b-o" data-er="del">Xóa khỏi máy này</button>' : ''}</div></section>
      <section class="card pad stack"><h2 style="font-size:18px">Thông tin đã khai</h2><div class="er-kv">
        ${row('Họ và tên', esc(i.fullName))}${r.exam === 'APTIS' ? row('Tên trên chứng chỉ', esc(latin(i.fullName))) : ''}${row('Ngày sinh', esc(dmy(i.dob)))}${row('Giới tính', esc(i.gender))}${row('Nơi sinh', esc(i.birthPlace))}${row('Quốc tịch', esc(i.nationality))}
        ${row(esc(i.idType || 'CCCD'), esc(mask(i.idNo)))}${row('Ngày cấp', esc(dmy(i.idIssue)))}${row('Nơi cấp', esc(i.idPlace))}${row('Ngày hết hạn', esc(dmy(i.idExpiry)))}
        ${row('Điện thoại', esc(i.phone))}${row('Email', esc(i.email))}${row('Đơn vị học tập, công tác', esc(i.org))}${row('Mục đích thi', esc(i.purpose))}${row('Nhận chứng chỉ', i.pickup === 'center' ? 'Trung tâm nhận hộ (cần giấy ủy quyền)' : 'Tự nhận tại đơn vị tổ chức')}${i.special ? row('Hỗ trợ đặc biệt', esc(i.specialNote || 'Có')) : ''}</div>
        <div class="er-docs">${[['photo', 'Ảnh chân dung'], ['idFront', 'CCCD mặt trước'], ['idBack', 'CCCD mặt sau']].map(([k, t]) => `<figure>${r[k] ? `<img src="${r[k]}" alt="${t}">` : '<span class="er-noimg">Chưa có</span>'}<figcaption>${t}</figcaption></figure>`).join('')}</div></section>
      <section class="card pad stack"><h2 style="font-size:18px">Lịch sử cập nhật</h2><div class="hist">${hist.map((h) => `<div><span>${esc(ST[h.s] ? ST[h.s].name : h.s)}${h.note ? `<br><small class="muted">${esc(h.note)}</small>` : ''}</span><span class="muted">${esc(new Date(h.at).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }))}</span></div>`).join('')}</div></section>
      <p class="muted" style="font-size:13px">Nguồn lịch: <a href="${esc(c.src || '#')}" target="_blank" rel="noopener">${esc(c.srcName || c.src || '')}</a>, cập nhật ${esc(dmy(c.updated))}.</p>`;
    },
    onClick(b) {
      const r = find(id); if (!r || !b.dataset.er) return;
      const a = b.dataset.er;
      if (a === 'setdate') { A.store.get().profile.examDate = A.regExamDate(r); A.store.save(); A.toast('Đã đặt ngày thi cho lộ trình và đếm ngược'); return true; }
      if (a === 'cancel') { A.dialog({ title: 'Hủy đăng ký kỳ thi này?', html: '<p class="muted">Trung tâm sẽ dừng nộp hồ sơ. Nếu đã nộp lệ phí cho đơn vị tổ chức, việc hoàn phí theo quy định của đơn vị đó.</p>', ok: 'Hủy đăng ký', cancel: 'Giữ lại', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; r.status = 'cancelled'; r.hist.push({ s: 'cancelled', at: Date.now(), note: 'Học viên hủy' }); put(r); location.hash = '#/exam-reg/r/' + r.id; A.rerenderView && A.rerenderView(); }); return; }
      if (a === 'del') { A.dialog({ title: 'Xóa hồ sơ khỏi máy này?', html: '<p class="muted">Thông tin và ảnh giấy tờ sẽ bị xóa khỏi trình duyệt. Không hoàn tác được.</p>', ok: 'Xóa', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; saveAll(all().filter((x) => x.id !== id)); location.hash = '#/exam-reg'; }); }
    }
  });

  /* ---------- Biểu mẫu đăng ký nhiều bước ---------- */
  const STEPS = ['Kỳ thi', 'Đơn vị và ngày', 'Thông tin', 'Giấy tờ', 'Xem lại'];
  A.views.examRegNew = (editId) => {
    const old = editId ? find(editId) : null;
    const p = A.store.get().profile;
    /* Tự lưu nháp hồ sơ đang điền (mỗi lần gõ, chọn, tải ảnh): rời trang không mất gì, quay lại điền tiếp, nên không cần hỏi khi thoát */
    const DKEY = 'itts-exam-reg-draft' + (old ? '-' + old.id : '');
    let saved = null; try { saved = JSON.parse(localStorage.getItem(DKEY) || 'null'); } catch (e) { saved = null; }
    const fresh = () => old ? JSON.parse(JSON.stringify(old)) : { exam: '', center: '', session: '', test: '', shift: '', info: { fullName: p.name || '', nationality: 'Việt Nam', idType: 'CCCD', pickup: 'self' }, photo: '', idFront: '', idBack: '', useDate: !p.examDate };
    let F = saved && saved.F ? saved.F : fresh();
    let step = saved && saved.F ? saved.step : old ? 2 : 0, city = '', errs = {}, restored = !!(saved && saved.F);
    let I = F.info;
    let tmr = 0;
    const draft = (now) => { clearTimeout(tmr); const w = () => { try { localStorage.setItem(DKEY, JSON.stringify({ F, step, at: Date.now() })); } catch (e) { try { localStorage.setItem(DKEY, JSON.stringify({ F: Object.assign({}, F, { photo: '', idFront: '', idBack: '' }), step, at: Date.now() })); } catch (x) { /* bộ nhớ đầy */ } } }; if (now) w(); else tmr = setTimeout(w, 300); };
    const dropDraft = () => { clearTimeout(tmr); localStorage.removeItem(DKEY); };
    const C = () => center(F.center);
    const field = (k, label, attrs, hint) => `<div class="field${errs[k] ? ' er-bad' : ''}"><label for="er-${k}">${label}</label><input id="er-${k}" data-i="${k}" value="${esc(I[k] || '')}" ${attrs || ''}>${errs[k] ? `<small class="er-err">${esc(errs[k])}</small>` : hint ? `<small class="muted">${hint}</small>` : ''}</div>`;
    const select = (k, label, opts, hint) => `<div class="field${errs[k] ? ' er-bad' : ''}"><label for="er-${k}">${label}</label><select id="er-${k}" data-i="${k}"><option value="">Chọn…</option>${opts.map((o) => `<option ${I[k] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>${errs[k] ? `<small class="er-err">${esc(errs[k])}</small>` : hint ? `<small class="muted">${hint}</small>` : ''}</div>`;

    const stepExam = () => `<div class="er-pick2">${[['VSTEP', 'Kỳ thi đánh giá năng lực tiếng Anh theo khung 6 bậc của Việt Nam. Mỗi trường được cấp phép tự ra lịch.', 'Lệ phí khoảng 1.500.000đ đến 1.800.000đ'], ['APTIS', 'Bài thi Aptis ESOL của British Council, thi trên máy tính, quy đổi CEFR. Thi gần như mỗi ngày ở Hà Nội, TP.HCM.', 'Lệ phí 2.000.000đ, đăng ký trước 11 ngày']].map(([x, d, f]) => `<button class="card pad er-opt" data-ex="${x}" aria-pressed="${F.exam === x}"><b>${x}</b><span class="muted">${d}</span><small>${f}</small></button>`).join('')}</div>`;

    const stepCenter = () => {
      const cs = (A.EXAM_CENTERS || []).filter((c) => c.exam === F.exam), cities = [...new Set(cs.map((c) => c.city))];
      const list = cs.filter((c) => !city || c.city === city);
      const sessHtml = (c) => {
        const all = (A.EXAM_SESSIONS || []).filter((s) => s.center === c.id && sessState(s) !== 'past' && days(s.date) > 0).sort((a, b) => a.date.localeCompare(b.date));
        const nClosed = all.filter((s) => sessState(s) === 'closed').length, ss = nClosed > 2 ? all.filter((s) => sessState(s) !== 'closed') : all;
        const lab = { open: (s) => `Hạn nộp ${dm(s.close)}`, unknown: () => 'Hạn theo thông báo', soon: (s) => `Mở nhận ${dm(s.open)}`, closed: () => 'Hết hạn nộp' };
        return `<div class="er-sess">${ss.map((s) => { const k = sessState(s), dis = k === 'closed'; return `<button class="er-s er-s-${k}" data-se="${esc(s.id)}" data-c="${esc(c.id)}" aria-pressed="${F.session === s.id}" ${dis ? 'disabled' : ''}><b>${esc(sessDate(s))}</b><small>${lab[k](s)}</small></button>`; }).join('')}
          ${nClosed > 2 ? `<span class="er-s er-s-hid"><b>${nClosed} ngày khác</b><small>Đã hết hạn nộp hồ sơ</small></span>` : ''}<button class="er-s er-s-next" data-se="next" data-c="${esc(c.id)}" aria-pressed="${F.session === 'next' && F.center === c.id}"><b>Đợt tiếp theo</b><small>Trung tâm đăng ký khi có lịch mới</small></button></div>`;
      };
      return `${cities.length > 1 ? `<div class="seg" role="group" aria-label="Lọc theo thành phố">${[['', 'Tất cả']].concat(cities.map((x) => [x, x])).map(([v, t]) => `<button data-city="${esc(v)}" aria-pressed="${city === v}">${esc(t)}</button>`).join('')}</div>` : ''}
        ${errs.session ? `<p class="er-err">${esc(errs.session)}</p>` : ''}
        ${list.map((c) => `<article class="card pad er-center${F.center === c.id ? ' on' : ''}"><div class="row"><div><h3>${esc(c.name)}</h3><p class="muted">${esc(c.city)} · ${esc(c.addr)}</p></div><span class="tag t-gray">${esc(money(c.fee))}</span></div>
          ${sessHtml(c)}
          <details class="er-more"><summary>Yêu cầu hồ sơ, hạn nộp, nguồn lịch</summary><ul>${(c.docs || []).map((d) => `<li>${esc(d)}</li>`).join('')}</ul><p><b>Hạn nộp:</b> ${esc(c.deadline || '')}</p>${c.note ? `<p class="muted">${esc(c.note)}</p>` : ''}<p class="muted">Nguồn: <a href="${esc(c.src)}" target="_blank" rel="noopener">${esc(c.srcName || c.src)}</a> · cập nhật ${esc(dmy(c.updated))}</p></details></article>`).join('')}`;
    };

    const stepInfo = () => {
      const c = C() || { tests: [] };
      return `<div class="form">
        ${field('fullName', 'Họ và tên (có dấu, như trên CCCD)', 'autocomplete="name" maxlength="60"', F.exam === 'APTIS' ? 'Chứng chỉ Aptis in không dấu: ' + esc(latin(I.fullName) || 'NGUYEN VAN A') : '')}
        ${field('dob', 'Ngày sinh', 'type="date" autocomplete="bday"')}
        ${select('gender', 'Giới tính', ['Nam', 'Nữ'])}
        ${field('birthPlace', 'Nơi sinh (tỉnh, thành phố)', 'maxlength="60" placeholder="Ví dụ: Hà Nội"', 'In trên chứng chỉ VSTEP')}
        ${field('nationality', 'Quốc tịch', 'maxlength="40"')}
        ${select('idType', 'Giấy tờ tùy thân', ['CCCD', 'Hộ chiếu'])}
        ${field('idNo', I.idType === 'Hộ chiếu' ? 'Số hộ chiếu' : 'Số CCCD (12 số)', `inputmode="${I.idType === 'Hộ chiếu' ? 'text' : 'numeric'}" maxlength="12" autocomplete="off"`, 'Chỉ lưu trên máy này trong bản demo')}
        ${field('idIssue', 'Ngày cấp', 'type="date"')}
        ${field('idPlace', 'Nơi cấp', 'maxlength="80" placeholder="Ví dụ: Cục CS QLHC về TTXH"')}
        ${field('idExpiry', 'Ngày hết hạn', 'type="date"', 'Giấy tờ phải còn hạn đến ngày thi')}
        ${field('phone', 'Số điện thoại', 'type="tel" inputmode="tel" maxlength="11" autocomplete="tel"')}
        ${field('email', 'Email cá nhân của thí sinh', 'type="email" autocomplete="email" maxlength="80"', F.exam === 'APTIS' ? 'Aptis bắt buộc email của chính thí sinh' : 'Nhận thông báo từ đơn vị tổ chức')}
        ${field('org', 'Trường hoặc cơ quan đang học, làm việc', 'maxlength="100"')}
        ${select('purpose', 'Mục đích thi', A.REG_PURPOSES)}
        <div class="field${errs.test ? ' er-bad' : ''}"><label for="er-test">Bài thi</label><select id="er-test" data-f="test"><option value="">Chọn…</option>${c.tests.map((t) => `<option ${F.test === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>${errs.test ? `<small class="er-err">${esc(errs.test)}</small>` : ''}</div>
        ${F.exam === 'APTIS' ? `<div class="field"><label for="er-shift">Ca thi mong muốn</label><select id="er-shift" data-f="shift">${['Sáng', 'Chiều', 'Ca nào cũng được'].map((t) => `<option ${F.shift === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>` : ''}
        <div class="field"><label for="er-pickup">Nhận chứng chỉ</label><select id="er-pickup" data-i="pickup"><option value="self" ${I.pickup !== 'center' ? 'selected' : ''}>Tự nhận tại đơn vị tổ chức</option><option value="center" ${I.pickup === 'center' ? 'selected' : ''}>Trung tâm nhận hộ (cần giấy ủy quyền)</option></select></div>
      </div>
      <label class="er-chk"><input type="checkbox" data-i="special" ${I.special ? 'checked' : ''}><span>Tôi cần hỗ trợ đặc biệt khi thi (khuyết tật, sức khỏe)</span></label>
      ${I.special ? `<div class="field"><label for="er-specialNote">Mô tả nhu cầu hỗ trợ</label><input id="er-specialNote" data-i="specialNote" value="${esc(I.specialNote || '')}" maxlength="200"></div>` : ''}`;
    };

    const up = (k, t, hint, req) => `<div class="er-up${errs[k] ? ' er-bad' : ''}"><div class="er-up-img">${F[k] ? `<img src="${F[k]}" alt="${t}">` : `<span>${A.icon.grid(28)}</span>`}</div><div><b>${t}${req ? '' : ' <small class="muted">(không bắt buộc)</small>'}</b><p class="muted">${hint}</p>
      <label class="btn b-o er-file">${F[k] ? 'Chọn ảnh khác' : 'Chọn ảnh'}<input type="file" accept="image/*" data-up="${k}"></label>${F[k] ? ` <button class="btn b-link" data-rm="${k}">Bỏ ảnh</button>` : ''}${errs[k] ? `<small class="er-err">${esc(errs[k])}</small>` : ''}</div></div>`;
    const stepDocs = () => {
      const needId = F.exam === 'VSTEP';
      return `${up('photo', 'Ảnh chân dung', 'Chụp trong vòng 6 tháng, nhìn thẳng, nền sáng, không đeo kính râm.', F.exam === 'VSTEP')}${up('idFront', 'Ảnh mặt trước ' + (I.idType || 'CCCD'), 'Rõ chữ, đủ 4 góc, không lóa.', needId)}${I.idType === 'Hộ chiếu' ? '' : up('idBack', 'Ảnh mặt sau CCCD', 'Rõ chữ, đủ 4 góc.', needId)}
      <p class="er-priv">${A.icon.lock(13)} Ảnh được thu nhỏ và chỉ lưu trên trình duyệt này trong bản demo. Khi có máy chủ, ảnh sẽ gửi qua kết nối bảo mật cho trung tâm và xóa sau khi hoàn tất hồ sơ.</p>`;
    };

    const stepReview = () => {
      const c = C() || {}, s = session(F.session);
      const row = (k, v) => `<div><span>${k}</span><b>${v}</b></div>`;
      return `<div class="er-kv">${row('Kỳ thi', esc(F.exam + ' · ' + F.test))}${row('Đơn vị', esc(c.name))}${row('Ngày thi', s ? esc(sessDate(s)) : 'Đợt tiếp theo khi có lịch')}${s && s.close ? row('Hạn nộp hồ sơ', esc(dmy(s.close))) : ''}${F.shift ? row('Ca thi', esc(F.shift)) : ''}${row('Lệ phí', esc(money(c.fee)))}
        ${row('Họ và tên', esc(I.fullName))}${F.exam === 'APTIS' ? row('Tên trên chứng chỉ', esc(latin(I.fullName))) : ''}${row('Ngày sinh', esc(dmy(I.dob)))}${row(esc(I.idType), esc(mask(I.idNo)))}${row('Điện thoại', esc(I.phone))}${row('Email', esc(I.email))}${row('Ảnh', [F.photo && 'chân dung', F.idFront && 'mặt trước', F.idBack && 'mặt sau'].filter(Boolean).join(', ') || 'chưa có')}</div>
        ${s ? `<label class="er-chk"><input type="checkbox" data-f="useDate" ${F.useDate ? 'checked' : ''}><span>Dùng ngày thi này cho Lộ trình học và đếm ngược${p.examDate && p.examDate !== s.date ? ` (thay cho ${esc(dmy(p.examDate))})` : ''}</span></label>` : ''}
        <label class="er-chk${errs.agree ? ' er-bad' : ''}"><input type="checkbox" data-f="agree" ${F.agree ? 'checked' : ''}><span>Tôi xác nhận thông tin trên đầy đủ, chính xác và khớp với giấy tờ tùy thân. Thông tin này dùng để đăng ký thi và in trên chứng chỉ; nếu giấy tờ không khớp, tôi có thể không được vào phòng thi và không được hoàn lệ phí.</span></label>
        <label class="er-chk${errs.agree2 ? ' er-bad' : ''}"><input type="checkbox" data-f="agree2" ${F.agree2 ? 'checked' : ''}><span>Tôi đồng ý để The Tutors dùng thông tin và ảnh giấy tờ này để đăng ký thi hộ với đơn vị tổ chức thi.</span></label>
        ${errs.agree || errs.agree2 ? '<p class="er-err">Cần đánh dấu hai ô xác nhận để gửi hồ sơ.</p>' : ''}`;
    };

    const validate = () => {
      errs = {};
      if (step === 0 && !F.exam) errs.exam = 1;
      if (step === 1 && (!F.center || !F.session)) errs.session = 'Chọn một ngày thi hoặc “Đợt tiếp theo” ở một đơn vị.';
      if (step === 2) {
        const need = ['fullName', 'dob', 'gender', 'nationality', 'idNo', 'idIssue', 'idPlace', 'phone', 'email', 'purpose'].concat(F.exam === 'VSTEP' ? ['birthPlace'] : ['idExpiry']);
        need.forEach((k) => { if (!String(I[k] || '').trim()) errs[k] = 'Cần điền mục này'; });
        if (!F.test) errs.test = 'Chọn bài thi';
        if (I.fullName && I.fullName.trim().split(/\s+/).length < 2) errs.fullName = 'Ghi đủ họ và tên';
        if (I.idNo && I.idType !== 'Hộ chiếu' && !/^\d{12}$/.test(I.idNo)) errs.idNo = 'Số CCCD gồm 12 chữ số';
        if (I.idNo && I.idType === 'Hộ chiếu' && !/^[A-Z0-9]{6,12}$/i.test(I.idNo)) errs.idNo = 'Số hộ chiếu chưa đúng';
        if (I.phone && !/^0\d{9}$/.test(I.phone.replace(/\s/g, ''))) errs.phone = 'Số điện thoại gồm 10 số, bắt đầu bằng 0';
        if (I.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(I.email)) errs.email = 'Email chưa đúng';
        if (I.dob) { const age = (new Date(today()) - new Date(I.dob)) / (365.25 * 864e5); if (age < (F.exam === 'APTIS' ? 13 : 15) || age > 90) errs.dob = F.exam === 'APTIS' ? 'Aptis dành cho thí sinh từ 13 tuổi' : 'Ngày sinh chưa hợp lệ'; }
        const s = session(F.session);
        if (I.idExpiry && s && I.idExpiry < (s.date2 || s.date)) errs.idExpiry = 'Giấy tờ hết hạn trước ngày thi';
        if (I.idIssue && I.idIssue > today()) errs.idIssue = 'Ngày cấp chưa hợp lệ';
      }
      if (step === 3 && F.exam === 'VSTEP') { if (!F.photo) errs.photo = 'Cần ảnh chân dung'; if (!F.idFront) errs.idFront = 'Cần ảnh mặt trước'; if (I.idType !== 'Hộ chiếu' && !F.idBack) errs.idBack = 'Cần ảnh mặt sau'; }
      if (step === 4) { if (!F.agree) errs.agree = 1; if (!F.agree2) errs.agree2 = 1; }
      return !Object.keys(errs).length;
    };
    const submit = () => {
      const s = session(F.session), c = C(), now = Date.now();
      const r = old || { id: 'er' + now.toString(36), at: now, status: 'received', hist: [], msg: '', sbd: '', room: '', score: '', level: '', paid: false };
      Object.assign(r, { exam: F.exam, center: F.center, centerName: c.name, session: F.session, date: s ? s.date : '', test: F.test, shift: F.shift || '', info: I, photo: F.photo, idFront: F.idFront, idBack: F.idBack });
      if (old) { if (r.status === 'fix') r.status = 'received'; r.hist.push({ s: r.status, at: now, note: 'Học viên sửa hồ sơ' }); } else r.hist.push({ s: 'received', at: now, note: 'Học viên gửi hồ sơ' });
      if (!put(r)) return;
      dropDraft();
      if (s && F.useDate) { A.store.get().profile.examDate = s.date; A.store.save(); }
      A.toast(old ? 'Đã cập nhật hồ sơ' : 'Đã gửi hồ sơ. Trung tâm sẽ liên hệ xác nhận và thu lệ phí.');
      location.hash = '#/exam-reg/r/' + r.id;
    };
    const BODY = [stepExam, stepCenter, stepInfo, stepDocs, stepReview];
    const TIPS = ['Chọn kỳ thi bạn muốn đăng ký.', 'Chọn đơn vị tổ chức và ngày thi còn hạn nộp hồ sơ. Lịch có thể đổi, trung tâm sẽ xác nhận lại.', 'Điền đúng như trên giấy tờ tùy thân. Thông tin này in trên chứng chỉ.', F.exam === 'VSTEP' ? 'Đơn vị tổ chức VSTEP yêu cầu ảnh chân dung và ảnh 2 mặt CCCD.' : 'Aptis không bắt buộc ảnh, nhưng có ảnh CCCD giúp trung tâm đối chiếu nhanh hơn.', 'Kiểm tra lại rồi gửi hồ sơ cho trung tâm.'];
    return {
      title: old ? 'Sửa hồ sơ đăng ký thi' : 'Đăng ký kỳ thi mới', crumb: ['#/exam-reg', 'Đăng ký thi'],
      unmount: () => { if (F.exam) draft(true); },
      html() {
        return `<section class="card pad stack er-wiz"><ol class="er-wsteps">${STEPS.map((t, i) => `<li class="${i < step ? 'done' : i === step ? 'cur' : ''}"><i>${i < step ? A.icon.check(12) : i + 1}</i><span>${t}</span></li>`).join('')}</ol>
          ${restored ? `<div class="er-restore"><span>${A.icon.check(14)} Đã mở lại hồ sơ bạn đang điền dở. Hồ sơ tự lưu nháp trên máy này, rời trang không mất.</span><button class="btn b-link" data-er-reset>${old ? 'Bỏ thay đổi' : 'Điền lại từ đầu'}</button></div>` : ''}
          <div><h2 style="font-size:20px">${STEPS[step]}${F.exam && step > 0 ? ` · ${F.exam}` : ''}</h2><p class="muted" style="font-size:14px">${TIPS[step]}</p></div>
          ${BODY[step]()}
          <div class="row er-nav">${step > (old ? 2 : 0) ? '<button class="btn b-o" data-nav="-1">Quay lại</button>' : '<span></span>'}<button class="btn b-r" data-nav="1">${step === 4 ? (old ? 'Lưu hồ sơ' : 'Gửi hồ sơ') : 'Tiếp tục'}</button></div></section>`;
      },
      onClick(b) {
        const r = this._click(b); if (F.exam) draft(); return r;
      },
      _click(b) {
        if (b.dataset.erReset != null) { dropDraft(); F = fresh(); I = F.info; step = old ? 2 : 0; errs = {}; restored = false; return true; }
        if (b.dataset.ex) { if (F.exam !== b.dataset.ex) { F.exam = b.dataset.ex; F.center = ''; F.session = ''; F.test = ''; city = ''; } step = 1; errs = {}; scrollTo(0, 0); return true; }
        if (b.dataset.city != null) { city = b.dataset.city; return true; }
        if (b.dataset.se) { F.center = b.dataset.c; F.session = b.dataset.se; const c = C(); if (!c.tests.includes(F.test)) F.test = c.tests.length === 1 ? c.tests[0] : ''; errs = {}; return true; }
        if (b.dataset.rm) { F[b.dataset.rm] = ''; draft(true); return true; }
        if (b.dataset.nav) {
          const d = +b.dataset.nav;
          if (d < 0) { step--; errs = {}; scrollTo(0, 0); return true; }
          if (!validate()) { A.toast('Kiểm tra lại các mục đánh dấu đỏ'); return true; }
          if (step === 4) return submit();
          step++; scrollTo(0, 0); return true;
        }
      },
      onInput(e) { const t = e.target; if (t.dataset.i || t.dataset.f) draft(); if (t.dataset.i && t.type !== 'checkbox') { I[t.dataset.i] = t.value; if (t.dataset.i === 'fullName' && F.exam === 'APTIS') { const h = t.parentElement.querySelector('small.muted'); if (h) h.textContent = 'Chứng chỉ Aptis in không dấu: ' + (latin(t.value) || 'NGUYEN VAN A'); } } },
      onChange(e) {
        const t = e.target;
        if (t.dataset.up && t.files && t.files[0]) { shrink(t.files[0], t.dataset.up === 'photo' ? 600 : 1000).then((url) => { F[t.dataset.up] = url; delete errs[t.dataset.up]; draft(true); A.rerenderView(); }).catch(() => A.toast('Không đọc được ảnh này')); return; }
        if (t.dataset.f || t.dataset.i) draft();
        if (t.dataset.f) { F[t.dataset.f] = t.type === 'checkbox' ? t.checked : t.value; return t.type === 'checkbox' && false; }
        if (t.dataset.i) { I[t.dataset.i] = t.type === 'checkbox' ? t.checked : t.value; if (['special', 'idType'].includes(t.dataset.i)) return true; }
      }
    };
  };
})(window.App);
/* Thẻ "Đăng ký thi" ở trang Hồ sơ */
(function (A) {
  A.examRegCard = () => {
    const L = A.examRegs.all().filter((r) => !['cert', 'cancelled'].includes(r.status)), st = {}; A.REG_STATUS.forEach((s) => { st[s.id] = s.name; });
    return `<section class="card pad row er-pcard"><div><h2 style="font-size:18px">Đăng ký thi VSTEP, APTIS</h2><p class="muted" style="font-size:14px">${L.length ? `${L.length} hồ sơ đang theo dõi · mới nhất: ${A.esc(st[L[L.length - 1].status])}` : 'Chọn lịch thi thật của các đơn vị, điền hồ sơ một lần, The Tutors đăng ký hộ và báo từng bước.'}</p></div><a class="btn b-r" href="#/exam-reg">${L.length ? 'Xem hồ sơ' : 'Đăng ký thi'}</a></section>`;
  };
})(window.App);

;/* src/js/report.js */
/* Nút "Phản ánh": học viên báo lỗi gắn với đúng bài, câu hoặc hoạt động.
   Bản demo lưu phản ánh trên trình duyệt (localStorage 'itts-reports'); trang quản trị đọc và xử lý.
   Khi có máy chủ, chỉ cần gửi cùng dữ liệu này lên API trong hàm save(). */
(function (A) {
  const KEY = 'itts-reports';
  const FLAG = (s = 15) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>`;
  A.REPORT_REASONS = ['Đáp án chưa đúng', 'Lỗi chính tả, ngữ pháp', 'Giải thích chưa rõ', 'Âm thanh, lời đọc có lỗi', 'Hiển thị bị lỗi', 'Khác'];
  A.reports = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { return []; } };
  const save = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list.slice(-300))); } catch (e) { /* bộ nhớ đầy */ } };
  A.saveReports = save;

  /* where: nhãn cho người đọc; key + path: vị trí nội dung để trang quản trị mở đúng chỗ; ask: cho nhập số câu */
  A.reportBtn = (o, cls) => `<button type="button" class="rp-btn${cls ? ' ' + cls : ''}" data-report='${A.esc(JSON.stringify(o))}' aria-label="Phản ánh lỗi: ${A.esc(o.where)}" title="Phản ánh lỗi nội dung">${FLAG()}<span>Phản ánh</span></button>`;

  /* Nút "Hỏi giáo viên": cùng kiểu với "Phản ánh", icon bong bóng hỏi đáp. attrs: thuộc tính data-* để màn hình tự xử lý bấm */
  const ASK = (s = 15) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M10 9.6a2.1 2.1 0 1 1 2.6 2c-.4.1-.6.5-.6.9v.6"/><path d="M12 15.9h.01"/></svg>`;
  A.askBtn = (attrs, cls) => `<button type="button" class="rp-btn ask-btn${cls ? ' ' + cls : ''}" ${attrs} aria-label="Hỏi giáo viên câu này" title="Ghi câu này vào sổ hỏi giáo viên">${ASK()}<span>Hỏi giáo viên</span></button>`;

  /* Nháp phản ánh theo vị trí: lỡ đóng hộp thoại hay tải lại trang, mở lại đúng chỗ đó vẫn còn chữ đã gõ */
  const DK = 'itts-report-draft';
  const drafts = () => { try { return JSON.parse(localStorage.getItem(DK) || '{}') || {}; } catch (e) { return {}; } };
  const setDraft = (k, v) => { const d = drafts(); if (v && (v.text || v.q || v.reason)) d[k] = v; else delete d[k]; try { localStorage.setItem(DK, JSON.stringify(d)); } catch (e) { /* đầy */ } };
  let curKey = '';
  function open(o) {
    curKey = o.where + '|' + (o.link || location.hash);
    const dr = drafts()[curKey] || {};
    last = { reason: dr.reason || 0, q: dr.q || '', text: dr.text || '' };
    const reasons = A.REPORT_REASONS.map((r, i) => `<label class="rp-r"><input type="radio" name="rp-r" value="${i}" ${i === (last.reason || 0) ? 'checked' : ''}><span>${A.esc(r)}</span></label>`).join('');
    A.dialog({
      cls: 'dlg-sm dlg-rp', title: 'Phản ánh lỗi nội dung',
      html: `<p class="muted rp-where">${FLAG(14)} ${A.esc(o.where)}</p>
        <fieldset class="rp-rs"><legend>Bạn muốn phản hồi nội dung gì?</legend>${reasons}</fieldset>
        ${o.ask ? '<label class="rp-f"><span>Câu số (nếu có)</span><input id="rp-q" inputmode="numeric" maxlength="6" autocomplete="off" value="${A.esc(last.q || '')}"></label>' : ''}
        <label class="rp-f"><span>Mô tả thêm (không bắt buộc)</span><textarea id="rp-t" rows="3" maxlength="600" placeholder="Ví dụ: đáp án đúng phải là C vì…">${A.esc(last.text || '')}</textarea></label>
        <p class="rp-note">Phản ánh gửi tới đội nội dung kèm vị trí bài, không kèm thông tin cá nhân.</p>`,
      ok: 'Gửi phản ánh', cancel: 'Hủy'
    }).then((ok) => {
      if (!ok) return;
      /* hộp thoại đã đóng: dùng giá trị đã ghi lại trong lúc mở */
      const v = last;
      const list = A.reports();
      list.push({ id: 'r' + Date.now().toString(36), at: Date.now(), where: o.where, key: o.key || null, path: o.path || null, link: o.link || location.hash, reason: A.REPORT_REASONS[v.reason] || A.REPORT_REASONS[0], q: v.q || '', text: v.text || '', status: 'new' });
      save(list); setDraft(curKey, null);
      A.toast('Cảm ơn bạn! Đội nội dung sẽ kiểm tra và sửa sớm.');
    });
  }
  /* Ghi lại lựa chọn trong lúc hộp thoại còn mở */
  let last = {};
  document.addEventListener('input', (e) => { if (!e.target.closest || !e.target.closest('.dlg-rp')) return; grab(); }, true);
  document.addEventListener('change', (e) => { if (!e.target.closest || !e.target.closest('.dlg-rp')) return; grab(); }, true);
  function grab() { const r = document.querySelector('.dlg-rp input[name=rp-r]:checked'), q = document.getElementById('rp-q'), t = document.getElementById('rp-t'); last = { reason: r ? +r.value : 0, q: q ? q.value.trim() : '', text: t ? t.value.trim() : '' }; setDraft(curKey, last); }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-report]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    let o = {}; try { o = JSON.parse(b.dataset.report); } catch (x) { return; }
    open(o);
  }, true);
})(window.App);

;/* src/js/content.js */
/* Nội dung chỉnh từ trang quản trị.
   - window.ITTS_CONTENT (file content-data.js ở thư mục gốc): bản đã xuất bản, áp cho mọi học viên.
   - localStorage 'itts-admin-draft': bản nháp của người quản trị, chỉ áp trên máy đó khi bật xem trước.
   Chạy sau mọi file dữ liệu và trước app.js, nên lần vẽ đầu tiên đã dùng nội dung mới. */
(function (A) {
  const KEYS = ['COURSES', 'COURSE_INFO', 'SYLLABUS', 'VSTEP_SESSIONS', 'EXAMS', 'PATHS', 'VSTEP_FORMAT', 'VSTEP_LEVELS', 'LEVEL_COLORS',
    'PRACTICE', 'MOCKS', 'QTYPES', 'VTOPICS', 'VOCAB_TOPICS', 'WORD_PIC', 'TOPIC_ART', 'POS',
    'MODULES', 'PIC_SETS', 'SHADOW', 'PHRASES', 'COPY_EXTRA',
    'APP_PLANS', 'MENTOR', 'MENTOR_MONTHLY', 'MENTOR_PRICE', 'MODULE_PRICE', 'MODULE_OFF', 'DISCOUNT', 'COMBO', 'RENEW', 'EXTRA_MONTHS', 'COURSE_PAID', 'MAIN_COURSE',
    'BUDDIES', 'BUBBLES', 'EXAM_CENTERS', 'EXAM_SESSIONS'];
  const clone = (v) => JSON.parse(JSON.stringify(v));
  A.CONTENT_KEYS = KEYS;
  if (window.ITTS_ADMIN) { A.CONTENT_DEFAULTS = {}; KEYS.forEach((k) => { if (A[k] !== undefined) A.CONTENT_DEFAULTS[k] = clone(A[k]); }); }
  const pub = window.ITTS_CONTENT || {};
  let draft = {};
  try { draft = JSON.parse(localStorage.getItem('itts-admin-draft') || '{}') || {}; } catch (e) { draft = {}; }
  const preview = localStorage.getItem('itts-admin-preview') !== '0';
  const apply = (src) => Object.keys(src).forEach((k) => { if (KEYS.includes(k) && src[k] !== undefined) A[k] = clone(src[k]); });
  try {
    apply(pub);
    A.CONTENT_PUBLISHED = pub;
    if (preview && !window.ITTS_ADMIN) apply(draft);
    if (A.SYLLABUS && A.SYLLABUS['vstep-b1'] && A.VSTEP_SESSIONS) A.VSTEP_UPCOMING = A.SYLLABUS['vstep-b1'].slice(A.VSTEP_SESSIONS.length).map((x) => ({ no: x[0], title: x[1], focus: x[2] }));
  } catch (e) { /* dữ liệu chỉnh hỏng thì vẫn chạy bằng nội dung gốc */ }
})(window.App);

;/* src/js/app.js */
/* Bộ định tuyến theo hash (#/...) và khung ứng dụng. Không cần máy chủ hay bước build. */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const { icon, store } = A;
  const NAV = [
    ['#/', 'Trang chủ', 'home', /^#\/?(plan)?$/],
    ['#/courses', 'Khóa học', 'book', /^#\/(course|learn)/],
    ['#/practice', 'Luyện tập', 'test', /^#\/(practice|exam\/|drill)/],
    ['#/mock', 'Thi thử', 'timer', /^#\/mock/],
    ['#/more', 'Module khác', 'grid', /^#\/(more|write|pic|vocab|shadow|phrases)/, 'Module'],
    ['#/exam-reg', 'Đăng ký thi', 'reg', /^#\/exam-reg/, 'Đăng ký'],
    ['#/progress', 'Tiến độ', 'chart', /^#\/progress/],
    ['#/profile', 'Hồ sơ', 'user', /^#\/profile/]
  ];
  const routes = [
    [/^#\/?$/, () => A.views.home()],
    [/^#\/plan$/, () => A.views.plan()],
    [/^#\/courses$/, () => A.views.courses()],
    [/^#\/course\/([\w-]+)$/, (m) => A.views.course(m[1])],
    [/^#\/learn\/(\w+)$/, (m) => A.views.lesson(m[1])],
    [/^#\/practice$/, () => A.views.practice()],
    [/^#\/mock$/, () => A.views.mocks()],
    [/^#\/mock\/([\w-]+)$/, (m) => A.views.mock(m[1])],
    [/^#\/exam\/([\w-]+)$/, (m) => A.views.exam(m[1])],
    [/^#\/exam\/([\w-]+)\/luyen$/, (m) => A.views.exam(m[1], 'luyen')],
    [/^#\/drill\/(\w+)$/, (m) => A.views.drill(m[1])],
    [/^#\/shadow$/, () => A.views.shadow()],
    [/^#\/shadow\/([\w-]+)$/, (m) => A.views.shadow(m[1])],
    [/^#\/phrases$/, () => A.views.phrases()],
    [/^#\/phrases\/([\w-]+)$/, (m) => A.views.phrases(m[1])],
    [/^#\/progress$/, () => A.views.progress()],
    [/^#\/vocab$/, () => A.views.vocab()],
    [/^#\/vocab\/mine$/, () => A.views.vocabMine()],
    [/^#\/vocab\/t\/([\w-]+)$/, (m) => A.views.vocab(m[1])],
    [/^#\/write(?:\/(copy|dict))?(?:\/([\w-]+))?$/, (m) => A.views.write(m[1], m[2])],
    [/^#\/more$/, () => A.views.more()],
    [/^#\/pic(?:\/([\w-]+))?$/, (m) => A.views.pic(m[1])],
    [/^#\/profile(?:\/buddy)?$/, () => A.views.profile()],
    [/^#\/exam-reg$/, () => A.views.examReg()],
    [/^#\/exam-reg\/new$/, () => A.views.examRegNew()],
    [/^#\/exam-reg\/edit\/([\w-]+)$/, (m) => A.views.examRegNew(m[1])],
    [/^#\/exam-reg\/r\/([\w-]+)$/, (m) => A.views.examRegDetail(m[1])]
  ];
  const app = document.getElementById('app');
  let cur = null;

  function sideResume() {
    const last = store.get().lastLesson && A.findSession(store.get().lastLesson);
    const s = last || A.VSTEP_SESSIONS[0], st = A.sessionStats(s), pct = Math.round(st.pct * 100);
    return `<a class="side-course" href="#/learn/${s.id}"><small>Tiếp tục học</small><b>VSTEP B1 · Buổi ${s.no}</b><span class="sc-t">${A.esc(s.title)}</span>
      <span class="bar"><i style="width:${pct}%"></i></span><span class="sc-go">${st.started ? 'Học tiếp' : 'Bắt đầu'} ${icon.next(16)}</span></a>`;
  }
  function shell(v, hash) {
    const navLinks = (cls) => NAV.filter((n) => cls === 'nav-a' || !/progress|profile/.test(n[0])).map((n) => `<a class="${cls}" href="${n[0]}" aria-label="${n[1]}" aria-current="${n[3].test(hash) ? 'page' : 'false'}">${icon[n[2]](cls === 'nav-a' ? 20 : 22)}<span>${cls === 'nav-a' ? n[1] : n[4] || n[1]}</span></a>`).join('');
    const brand = `<a class="brand" href="#/" aria-label="The Tutors – You deserve better, về trang chủ"><span class="brand-logo"><img class="lg-light" src="assets/logo.png?v=1796957932" alt="The Tutors – You deserve better" width="160" height="82"><img class="lg-dark" src="assets/logo-white.png?v=1796957932" alt="" aria-hidden="true" width="160" height="82"></span></a>`;
    return `<div class="shell">
      <aside class="side" aria-label="Điều hướng chính">${brand}<nav class="stack" style="gap:4px">${navLinks('nav-a')}</nav>
        ${sideResume()}${A.SHOW_ADMIN_LINK ? `<div class="side-dev"><a class="nav-a side-adm" href="admin.html" aria-label="Trang quản trị" title="Trang quản trị">${icon.gear(20)}<span>Trang quản trị</span></a></div>` : ''}</aside>
      <div class="page"><header class="topbar">${brand}${v.crumb ? `<div class="crumb"><a class="ib" href="${v.crumb[0]}" aria-label="Quay lại ${v.crumb[1]}">${icon.back()}</a><nav aria-label="Đường dẫn"><a href="${v.crumb[0]}">${v.crumb[1]}</a><span aria-hidden="true">›</span><h1>${v.title}</h1></nav></div>` : `<h1>${v.title}</h1>`}
        <div class="stats"><button type="button" class="chip-stat chip-btn" data-streak style="color:var(--org)" title="Xem lịch chuỗi ngày học" aria-haspopup="dialog">${icon.flame()}<span class="vh">Chuỗi ngày học, xem lịch</span>${store.streak()}</button><button type="button" class="chip-stat chip-btn chip-xp" data-xp style="color:#B26A00" title="Xem điểm kinh nghiệm" aria-haspopup="dialog">${icon.bolt()}<span class="vh">Tổng XP, xem chi tiết</span>${store.get().xp}</button><a class="chip-stat" href="#/profile" style="text-decoration:none;color:var(--ink)">${icon.user(18)}<span class="vh">Hồ sơ</span></a></div></header>
        <main class="content" id="view">${v.html()}</main></div>
      <nav class="tabbar" aria-label="Điều hướng chính">${navLinks('tab')}</nav></div>`;
  }

  /* Chặn rời bài đang làm: mọi đường thoát (nút back trong app, back trình duyệt, menu) đều hỏi trước */
  let shown = location.hash || '#/';
  const trail = [shown], scrollMem = {};
  const guardMsg = () => { if (!cur) return null; if (cur.guard) return cur.guard(); const a = document.querySelector('a[data-guard]'); return a && a.dataset.guard ? a.dataset.guard : null; };
  A.guardMsg = guardMsg;
  function render() {
    const hash = location.hash || '#/';
    const msg = !A._skipGuard && hash !== shown ? guardMsg() : null;
    A._skipGuard = false;
    if (msg) {
      history.pushState(null, '', shown);
      A.dialog({ title: 'Thoát khỏi bài đang làm?', html: `<p class="muted">${A.esc(msg)}</p>`, art: A.cam ? A.cam('think', 72) : '', ok: 'Thoát', cancel: 'Ở lại làm tiếp', cls: 'dlg-sm' })
        .then((ok) => { if (ok) { A._skipGuard = true; location.hash = hash; } });
      return;
    }
    /* Nhớ vị trí cuộn của trang đang rời; nếu là quay lại trang trước thì trả về đúng chỗ cũ */
    scrollMem[shown] = scrollY;
    const isBack = trail.length > 1 && trail[trail.length - 2] === hash;
    if (isBack) trail.pop(); else if (trail[trail.length - 1] !== hash) trail.push(hash);
    if (trail.length > 50) trail.splice(0, trail.length - 50);
    shown = hash;
    if (cur && cur.unmount) cur.unmount();
    if (A.tts) A.tts.stop(); /* rời màn hình nào thì tắt tiếng đang đọc */
    let v = null;
    for (const [re, fn] of routes) { const m = hash.match(re); if (m) { v = fn(m); break; } }
    v = v || A.views.notFound();
    cur = v;
    document.title = v.title + ' · The Tutors';
    if (v.full) { app.innerHTML = '<div id="full"></div>'; v.mount(document.getElementById('full')); }
    else { app.innerHTML = shell(v, hash); if (v.mount) v.mount(); }
    window.scrollTo(0, isBack && scrollMem[hash] ? scrollMem[hash] : 0);
    if (/\/buddy$/.test(hash)) { const el = document.getElementById('buddy'); if (el) el.scrollIntoView(); }
  }
  A.rerenderView = () => rerender();
  function rerender() { if (!cur || cur.full) return; const y = scrollY; app.innerHTML = shell(cur, location.hash || '#/'); scrollTo(0, y); }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled || !cur || !cur.onClick) return;
    if (b.getAttribute('aria-disabled') === 'true' && !b.dataset.part && !b.dataset.jump && !b.dataset.locked && !b.dataset.ses && !b.dataset.goto) return;
    const r = cur.onClick(b, e); if (r === true) rerender();
  });
  document.addEventListener('input', (e) => { if (cur && cur.onInput) cur.onInput(e); });
  document.addEventListener('change', (e) => { if (cur && cur.onChange && cur.onChange(e) === true) rerender(); });
  document.addEventListener('keydown', (e) => { if (cur && cur.onKey) cur.onKey(e); });
  window.addEventListener('hashchange', render);
  window.addEventListener('pagehide', () => { if (A.tts) A.tts.stop(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', A.applyTheme);
  A.applyTheme();
  render();
})(window.App);

;/* src/js/tutor.js */
/* Bạn đồng hành nổi góc dưới bên phải: "Cần Tutor? nhắn mình nha!" */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const { esc, store } = A;
  const KEY = 'itts-tutor-bubble', DRAFT = 'itts-tutor-draft'; /* nháp câu hỏi: đóng khung hay tải lại trang vẫn còn */
  const el = document.createElement('div');
  el.className = 'tutor-fab';
  document.body.appendChild(el);
  let open = false, bub = null, lastShow = 0, tq = null;
  const newLine = () => { bub = A.bubbleLine ? A.bubbleLine() : { text: A.lineText('tutor', 0) }; lastShow = Date.now(); };
  const bubbleHidden = () => sessionStorage.getItem(KEY) === '0';
  function draw() {
    const msgs = (store.get().tutorMsgs || []).slice(-3);
    el.innerHTML = `
      ${open ? `<section class="tutor-pop" role="dialog" aria-label="Nhắn cho Tutor">
        <div class="tp-h"><b>Nhắn cho Tutor</b><button class="tp-x" data-t="close" aria-label="Đóng">×</button></div>
        <p class="muted">Bạn đang vướng ở đâu? Ghi câu hỏi, Tutor sẽ xem và trả lời trong buổi học kèm.</p>
        ${msgs.length ? `<ul class="tp-list">${msgs.map((m) => `<li>${esc(m.text)}<small>${esc(m.when)}</small></li>`).join('')}</ul>` : ''}
        <textarea id="tp-msg" rows="3" placeholder="Ví dụ: Em chưa hiểu khi nào dùng hiện tại tiếp diễn...">${esc(localStorage.getItem(DRAFT) || '')}</textarea>
        <button class="btn b-r btn-sm" data-t="send">Gửi câu hỏi</button>
      </section>` : (bubbleHidden() ? '' : `<div class="tutor-bubble"><button class="tb-txt" data-t="open">${esc((bub || {}).text || A.lineText('tutor', 0))}</button><button class="tp-x" data-t="hide" aria-label="Ẩn lời nhắn">×</button></div>`)}
      <button class="tutor-cam" data-t="toggle" aria-label="Cần Tutor? Nhắn cho Tutor" aria-expanded="${open}">${A.cam('hi', 64)}</button>`;
    if (open) setTimeout(() => { const t = document.getElementById('tp-msg'); if (t) t.focus(); }, 0);
  }
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    const t = b.dataset.t;
    if (t === 'toggle') open = !open;
    else if (t === 'open') open = true;
    else if (t === 'close') open = false;
    else if (t === 'hide') sessionStorage.setItem(KEY, '0');
    else if (t === 'send') {
      const box = document.getElementById('tp-msg'), text = (box.value || '').trim();
      if (!text) { box.focus(); return; }
      const s = store.get(); s.tutorMsgs = s.tutorMsgs || [];
      s.tutorMsgs.push({ text, when: new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }), route: location.hash });
      store.save(); localStorage.removeItem(DRAFT); A.toast('Đã lưu câu hỏi cho Tutor');
    }
    draw();
  });
  el.addEventListener('input', (e) => { if (e.target.id === 'tp-msg') { const v = e.target.value; if (v.trim()) localStorage.setItem(DRAFT, v); else localStorage.removeItem(DRAFT); } });
  window.addEventListener('tutor:open', (e) => { open = true; draw(); const t = document.getElementById('tp-msg'); if (t && e.detail) { t.value = e.detail; localStorage.setItem(DRAFT, e.detail); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { open = false; draw(); } });
  const sync = () => el.classList.toggle('in-lesson', /^#\/(learn|exam|mock)\//.test(location.hash));
  window.addEventListener('hashchange', sync);
  /* Hiện bong bóng vài giây rồi thu lại để không che nội dung; rê chuột vào bé để xem lại.
     Đổi câu khi có sự kiện, hoặc khi đã hơn 90 giây kể từ câu trước. */
  const show = (ms, ev) => { el.classList.remove('quiet'); el.classList.toggle('ev', !!ev); clearTimeout(tq); tq = setTimeout(() => (el.classList.add("quiet"), el.classList.remove("ev")), ms); };
  window.addEventListener('hashchange', () => {
    const pending = !!sessionStorage.getItem('itts-bub-ev');
    if (open || (!pending && Date.now() - lastShow < 90000)) return;
    newLine(); draw(); show(7000, bub && bub.ev);
  });
  window.addEventListener('buddy:event', () => { if (open || bubbleHidden()) return; newLine(); draw(); show(5000, true); });
  window.addEventListener('buddy:change', () => { if (open) return; newLine(); draw(); });
  sync(); newLine(); draw(); show(9000);
})(window.App);

;/* src/js/dialog.js */
/* Hộp thoại nhẹ dùng chung: xác nhận thoát bài, poster combo chấm bài */
(function (A) {
  let last = null, kb = false;
  document.addEventListener('keydown', (e) => { if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') kb = true; }, true);
  document.addEventListener('pointerdown', () => { kb = false; }, true);
  A.dialog = (o) => new Promise((done) => {
    const prev = document.activeElement;
    const el = document.createElement('div');
    el.className = 'dlg-back';
    el.innerHTML = `<section class="dlg ${o.cls || ''}" role="dialog" aria-modal="true" aria-labelledby="dlg-t">
      ${o.close !== false ? `<button class="dlg-x" data-dlg="0" aria-label="Đóng">×</button>` : ''}
      ${o.art || ''}<h2 id="dlg-t">${o.title}</h2>${o.html || ''}
      <div class="dlg-acts">${o.cancel ? `<button class="btn b-o" data-dlg="0">${o.cancel}</button>` : ''}${o.ok ? `<button class="btn b-r" data-dlg="1">${o.ok}</button>` : ''}</div></section>`;
    const end = (v) => { if (!el.isConnected) return; el.remove(); window.removeEventListener('hashchange', hc); document.removeEventListener('keydown', key, true); last = null; if (prev && prev.focus) { try { prev.focus({ preventScroll: true, focusVisible: kb }); } catch (e) { prev.focus(); } if (!kb && prev.blur) prev.blur(); } done(v); };
    const hc = () => end(false);
    const key = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); end(false); }
      if (e.key === 'Tab') { const f = el.querySelectorAll('button,a[href],input,select'); const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    };
    el.addEventListener('click', (e) => { if (e.target === el) return end(false); const b = e.target.closest('[data-dlg]'); if (b) { e.stopPropagation(); end(b.dataset.dlg === '1'); } });
    document.addEventListener('keydown', key, true);
    setTimeout(() => window.addEventListener('hashchange', hc), 0);
    if (last) last.remove();
    last = el; document.body.appendChild(el);
    const f = el.querySelector('[data-dlg="1"]') || el.querySelector('button'); if (f) f.focus();
  });

  /* Link thoát có data-guard: hỏi trước khi rời bài đang làm */
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[data-guard]');
    if (!a || !a.dataset.guard) return;
    e.preventDefault(); e.stopPropagation();
    A.dialog({ title: a.dataset.guardTitle || 'Thoát khỏi bài đang làm?', html: `<p class="muted">${A.esc(a.dataset.guard)}</p>`, art: A.cam ? A.cam('think', 72) : '', ok: 'Thoát', cancel: 'Ở lại làm tiếp', cls: 'dlg-sm' })
      .then((ok) => { if (ok) { A._skipGuard = true; location.hash = a.getAttribute('href'); } });
  }, true);

  /* Poster combo chấm Viết + Nói (nội dung chi tiết sẽ cập nhật) */
  A.comboBtn = () => `<button class="btn btn-sm b-o combo-btn" data-combo>${A.icon.cart(18)} Mua gói chấm bài</button>`;
  A.showComboPoster = () => A.dialog({
    cls: 'dlg-combo', title: A.COMBO.name,
    art: `<div class="cb-badge">${A.icon.cart(16)} Gói Tutor chấm bài</div>`,
    html: `<p class="cb-sub">Tutor chấm và chữa chi tiết bài Viết và bài Nói của bạn theo tiêu chí VSTEP.</p>
      <div class="cb-price"><b>${A.money(A.COMBO.price)}</b><span>/ combo</span></div><p class="acc-bonus">＋ Cộng thêm ${A.EXTRA_MONTHS ? A.EXTRA_MONTHS.combo : 3} tháng vào hạn tài khoản</p>
      <ul class="cb-list">
        <li>Chấm bài Viết Task 1 + Task 2, chữa lỗi từng câu <em>(số bài: đang cập nhật)</em></li>
        <li>Chấm bài Nói Part 1–3 qua ghi âm, nhận xét phát âm và độ trôi chảy</li>
        <li>Điểm theo 4 tiêu chí và trình độ ước tính</li>
        <li>Gợi ý cải thiện riêng cho bạn <em>(chi tiết gói sẽ cập nhật)</em></li>
      </ul>
      <p class="cb-note">Thông tin gói đang được hoàn thiện. Bấm bên dưới để nhắn Tutor đăng ký hoặc hỏi thêm.</p>`,
    ok: 'Nhắn Tutor đăng ký', cancel: 'Để sau'
  }).then((ok) => { if (ok) window.dispatchEvent(new CustomEvent('tutor:open', { detail: 'Em muốn đăng ký ' + A.COMBO.name + ' (' + A.money(A.COMBO.price) + ').' })); });
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-combo]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showCombo(); } }, true);
})(window.App);

;/* src/js/update.js */
/* Nhắc tải lại khi đã có bản mới: so số phiên bản đang chạy với version.json trên máy chủ.
   Kiểm tra mỗi 5 phút và khi quay lại tab. Không tự tải lại, đang làm bài dở thì hỏi trước. */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const meta = document.querySelector('meta[name="app-version"]');
  const RUN = meta ? meta.content.replace(/^\?v=/, '') : '';
  if (!RUN || !window.fetch) return;
  let shown = false, last = 0;
  function bar() {
    if (shown) return; shown = true;
    const el = document.createElement('div');
    el.className = 'upd-bar'; el.setAttribute('role', 'status');
    el.innerHTML = '<span class="upd-t">' + A.icon.sparkle(16) + ' Đã có bản mới</span><button class="upd-go" type="button">Tải lại</button><button class="upd-x" type="button" aria-label="Để sau">×</button>';
    el.querySelector('.upd-x').onclick = () => el.remove();
    el.querySelector('.upd-go').onclick = () => {
      const msg = A.guardMsg && A.guardMsg();
      if (!msg) return location.reload();
      A.dialog({ title: 'Tải lại để dùng bản mới?', html: `<p class="muted">Bạn đang làm bài dở. ${A.esc(msg)}</p>`, ok: 'Tải lại', cancel: 'Làm xong đã', cls: 'dlg-sm' })
        .then((ok) => { if (ok) location.reload(); });
    };
    document.body.appendChild(el);
  }
  async function check() {
    if (shown || Date.now() - last < 60000) return; last = Date.now();
    try {
      const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return;
      const j = await r.json();
      if (j && j.v && String(j.v) !== RUN) bar();
    } catch (e) { /* mất mạng hoặc không có file: bỏ qua */ }
  }
  A.checkUpdate = (force) => { if (force) last = 0; return check(); };
  /* Ngay lúc mở app: nếu máy còn giữ trang cũ trong bộ nhớ đệm mà trên máy chủ đã có bản mới, tự tải lại một lần
     bằng địa chỉ có số phiên bản mới (trình duyệt buộc phải lấy trang mới). Chưa làm gì nên tải lại không mất bài.
     Ghi nhớ trong phiên để không tải lại vòng lặp nếu máy chủ vẫn trả bản cũ; khi đó vẫn còn dải "Đã có bản mới". */
  (async () => {
    try {
      const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return;
      const v = String((await r.json()).v || '');
      if (!v || v === RUN) return;
      const k = 'itts-reload-' + v;
      if (sessionStorage.getItem(k)) { last = Date.now(); bar(); return; }
      sessionStorage.setItem(k, '1');
      const q = new URLSearchParams(location.search); q.set('v', v);
      location.replace(location.pathname + '?' + q.toString() + location.hash);
    } catch (e) { /* bỏ qua */ }
  })();
  setTimeout(check, 20000);
  setInterval(check, 5 * 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
})(window.App);

;/* src/js/navgrip.js */
/* Núm kéo đổi độ rộng sidebar "Nội dung khóa học" (máy tính). Nhớ độ rộng khi F5. */
(function () {
  if (window.ITTS_ADMIN) return;
  const KEY = 'itts-navw', MIN = 240, MAX = 560, DEF = 340, SNAP = 170;
  const root = document.documentElement;
  let last = DEF;
  function read() { const v = parseInt(localStorage.getItem(KEY), 10); return isNaN(v) ? DEF : v; }
  function apply(w, save) {
    const min = w === 0;
    if (!min) { w = Math.max(MIN, Math.min(MAX, w)); last = w; root.style.setProperty('--navw', w + 'px'); }
    root.classList.toggle('nav-min', min);
    document.querySelectorAll('.l-grip').forEach((g) => { g.setAttribute('aria-valuenow', min ? 0 : w); g.setAttribute('aria-valuemin', 0); g.setAttribute('aria-valuemax', MAX); });
    if (save) try { localStorage.setItem(KEY, String(min ? 0 : w)); localStorage.setItem(KEY + '-last', String(last)); } catch (e) {}
  }
  last = parseInt(localStorage.getItem(KEY + '-last'), 10) || DEF;
  apply(read(), false);
  const collapsed = () => root.classList.contains('nav-min');
  const toggle = () => apply(collapsed() ? last : 0, true);

  let drag = null;
  document.addEventListener('pointerdown', (e) => {
    const g = e.target.closest && e.target.closest('.l-grip');
    if (!g || e.button !== 0) return;
    const nav = g.closest('.l-nav');
    drag = { x: e.clientX, left: nav.getBoundingClientRect().left, moved: false, start: last, g, id: e.pointerId };
    g.setPointerCapture(e.pointerId);
    root.classList.add('nav-drag');
    e.preventDefault();
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (Math.abs(e.clientX - drag.x) > 3) drag.moved = true;
    if (!drag.moved) return;
    const w = e.clientX - drag.left;
    apply(w < SNAP ? 0 : w, false);
  });
  function end(e) {
    if (!drag) return;
    const d = drag; drag = null;
    root.classList.remove('nav-drag');
    try { d.g.releasePointerCapture(d.id); } catch (x) {}
    if (!d.moved) { if (collapsed()) toggle(); return; }
    if (collapsed()) last = d.start;
    apply(collapsed() ? 0 : last, true);
  }
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);
  document.addEventListener('dblclick', (e) => { if (e.target.closest && e.target.closest('.l-grip')) toggle(); });
  document.addEventListener('keydown', (e) => {
    if (!(e.target.classList && e.target.classList.contains('l-grip'))) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (collapsed()) { if (e.key === 'ArrowRight') toggle(); return; }
      const w = last + (e.key === 'ArrowRight' ? 20 : -20);
      if (w < MIN) { apply(0, true); } else apply(w, true);
    } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });
})();
