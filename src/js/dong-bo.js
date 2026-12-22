/* Tài khoản đi theo người, không theo máy (22/12/2026). Máy chủ: scripts/apps-script/tk.gs (action mentor_tk_...), chung link với Hỏi Mentor (A.afi.api).
   - Đăng nhập trên máy lạ: hỏi máy chủ, đúng số và mật khẩu thì dựng tài khoản trên máy này kèm khóa đã mua, tiến độ.
   - Đang học: có thay đổi thì tự lưu lên (vài phút một lần, lúc rời app, ngay sau khi có đơn mới). Mở app thì lấy phần học ở máy kia về.
   - Hai máy cùng đổi: gộp, giữ bài nào làm được nhiều hơn, đơn và khóa của cả hai. Không có mạng thì app chạy như cũ, lần sau lưu bù.
   Không gửi: hồ sơ đăng ký thi (CCCD, ảnh), phản ánh, bản nháp đang gõ, bản ghi âm. Tài khoản mẫu, khách, trang quản trị không đồng bộ. */
(function (A) {
  if (window.ITTS_ADMIN || !A.auth) return;
  const KEYS = /^itts-(app-v1|goal|mq-uid|mq-key|mock-[\w-]+)$/, MAX = 260000;
  const L = window.localStorage, raw = Storage.prototype, au = A.auth;
  const sfx = (id) => '~u' + id, T = (k, d) => (A.UI_TEXT || {})[k] || d;
  /* Trình duyệt tự động (test, chụp ảnh) không được chạm máy chủ thật: bộ kiểm dùng máy chủ giả thì đặt window.ITTS_TK_THU */
  const url = () => { const u = A.afi && A.afi.api ? A.afi.api() : ''; return !u || (navigator.webdriver && !window.ITTS_TK_THU) ? '' : u; };
  const send = (act, p, keep) => {
    const u = url(); if (!u) return Promise.resolve({ ok: false, error: 'net' });
    const body = new URLSearchParams({ action: 'mentor_tk_' + act }); Object.keys(p).forEach((k) => body.set(k, String(p[k] == null ? '' : p[k])));
    const ac = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 25000);
    return fetch(u, { method: 'POST', body, signal: ac ? ac.signal : undefined, keepalive: !!keep && String(body).length < 60000 }).then((r) => r.json()).then((r) => (r && typeof r === 'object' ? r : { ok: false, error: 'net' })).catch(() => ({ ok: false, error: 'net' })).finally(() => clearTimeout(tm));
  };
  const sha = async (s) => { if (!(window.crypto && crypto.subtle)) return ''; const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); };
  const dig = (v) => String(v || '').replace(/\D/g, '');
  const mark = (phone, pw) => sha('itts-tk|' + dig(phone) + '|' + String(pw));

  /* ---------- Gói dữ liệu của một tài khoản: { v, k: { khóa: chuỗi } } ---------- */
  const pack = (id) => { const k = {}, end = sfx(id); Object.keys(L).filter((x) => x.slice(-end.length) === end && KEYS.test(x.slice(0, -end.length))).sort().forEach((x) => { k[x.slice(0, -end.length)] = raw.getItem.call(L, x); });
    let s = JSON.stringify({ v: 1, k }); /* quá lớn thì bỏ bài thi thử đang làm dở trước, khóa và tiến độ luôn giữ */
    if (s.length > MAX) { Object.keys(k).filter((x) => /^itts-mock-/.test(x)).forEach((x) => delete k[x]); s = JSON.stringify({ v: 1, k }); } return s; };
  const put = (id, k) => Object.keys(k || {}).forEach((x) => { if (KEYS.test(x) && typeof k[x] === 'string') raw.setItem.call(L, x + sfx(id), k[x]); });
  const J = (s) => { try { return JSON.parse(s) || {}; } catch (e) { return {}; } };

  const uni = (a, b, key) => { const O = new Map(); (b || []).concat(a || []).forEach((x) => { const k = key(x), o = O.get(k); O.set(k, o && x && typeof x === 'object' ? Object.assign({}, o, x, o.ext || x.ext ? { ext: Math.max(+o.ext || 0, +x.ext || 0) } : {}) : x); }); return [...O.values()]; };
  const more = (a, b) => { if (!a) return b; if (!b) return a; if (!!a.done !== !!b.done) return a.done ? a : b; return JSON.stringify(b).length > JSON.stringify(a).length ? b : a; };
  /* a: máy này, b: máy chủ. Máy nào vừa bấm "Xóa tiến độ" sau cùng thì phần học theo máy đó */
  const merge = (a, b) => {
    const r = Object.assign({}, b, a), ca = +a.clearedAt || 0, cb = +b.clearedAt || 0;
    if (ca !== cb) { const w = ca > cb ? a : b; ['lessons', 'tests', 'xp', 'activity', 'lastLesson', 'clearedAt'].forEach((k) => { r[k] = w[k]; }); }
    else {
      r.lessons = {}; Object.keys(Object.assign({}, a.lessons, b.lessons)).forEach((k) => { r.lessons[k] = more((a.lessons || {})[k], (b.lessons || {})[k]); });
      r.tests = uni(a.tests, b.tests, (x) => (x && x.date) + '|' + (x && x.id)).sort((x, y) => (String(x.date) < String(y.date) ? 1 : -1)).slice(0, 50);
      r.activity = {}; Object.keys(Object.assign({}, a.activity, b.activity)).forEach((d) => { r.activity[d] = Math.max(+(a.activity || {})[d] || 0, +(b.activity || {})[d] || 0); });
      r.xp = Math.max(+a.xp || 0, +b.xp || 0);
    }
    r.profile = Object.assign({}, b.profile, a.profile);
    if (a.account || b.account) r.account = Object.assign({}, b.account, a.account, { items: uni((a.account || {}).items, (b.account || {}).items, (x) => [x.cid || x.name, x.at, x.bundle].join('|')) });
    ['ownedCourses', 'modules', 'giftMods', 'gradePacks', 'orders'].forEach((k) => { if (Array.isArray(a[k]) || Array.isArray(b[k])) r[k] = uni(a[k], b[k], (x) => (x && typeof x === 'object' ? x.oid || x.id || JSON.stringify(x) : x)); });
    return r;
  };
  A.tkMerge = merge; /* bộ kiểm gọi thẳng */

  /* ---------- Đăng nhập, tạo tài khoản, đổi mật khẩu (login.js) ---------- */
  A.tk = {
    mark,
    /* Tài khoản chưa có trên máy, hoặc mật khẩu khác bản trên máy: hỏi máy chủ. '' là vào được */
    async login(phone, pw) {
      const p = dig(phone); if (!/^0\d{9}$/.test(p)) return 'no'; const pk = await mark(p, pw), r = pk ? await send('get', { phone: p, pk }) : { error: 'net' };
      if (!r.ok) return r.error || 'net';
      const id = au.adopt({ phone: p, name: r.name, pw, sk: pk, at: r.at }), D = J(r.data).k || {}, old = raw.getItem.call(L, 'itts-app-v1' + sfx(id));
      if (old && D['itts-app-v1']) D['itts-app-v1'] = JSON.stringify(merge(J(old), J(D['itts-app-v1'])));
      put(id, D); raw.setItem.call(L, 'itts-tk' + sfx(id), JSON.stringify({ rev: r.rev, sig: old ? '' : pack(id).length + '|' + r.rev })); au.enter(id); return '';
    },
    /* Trước khi tạo tài khoản: số này đã có ai dùng chưa. '' là tạo được (kể cả khi mất mạng: máy này tạo trước, lần sau lưu bù) */
    async taken(phone, pw) { const pk = await mark(phone, pw), r = pk ? await send('get', { phone: dig(phone), pk }) : {}; return r.ok || r.error === 'pass' || r.error === 'lock' ? 'co' : ''; },
    async pass(old, nw) { const u = au.user(); if (!u || !u.phone) return; const pk = u.sk || await mark(u.phone, old), nk = await mark(u.phone, nw); if (!nk) return; au.setSk(nk, pk); fix(); }
  };
  /* Đổi mật khẩu lúc mất mạng: giữ dấu cũ (osk), có mạng thì báo máy chủ */
  const fix = async () => { const u = au.user(); if (!u || !u.osk) return true; const r = await send('pass', { phone: u.phone, pk: u.osk, nk: u.sk }); if (r.ok || r.error === 'none' || r.error === 'pass') { au.setSk(u.sk, ''); return true; } return false; };

  /* ---------- Tự đồng bộ của người đang đăng nhập ---------- */
  const me = au.user(); if (!me || au.sample || !me.phone) return;
  const MK = 'itts-tk' + sfx(au.who), meta = () => J(raw.getItem.call(L, MK)), setMeta = (m) => { try { raw.setItem.call(L, MK, JSON.stringify(m)); } catch (e) { /* đầy */ } };
  const h32 = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return s.length + '.' + (h >>> 0).toString(36); };
  let busy = false, again = false, upAt = 0, warned = false;
  const what = () => { try { return A.account().active.map((x) => x.name).slice(0, 6).join(', '); } catch (e) { return ''; } };
  /* Đang làm bài thì chưa vẽ lại dưới tay học viên: dữ liệu đã ghi, rời bài là thấy */
  const inWork = () => /\/buoi-\d+|\/thi-thu\/|\/luyen-tap\/./.test(location.hash) || !!(A.guardMsg && A.guardMsg());
  const adopt = (D, both) => {
    const now = J(raw.getItem.call(L, 'itts-app-v1' + sfx(au.who))), R = D.k || {}, k = Object.assign({}, R);
    if (both) { Object.keys(k).forEach((x) => { if (x !== 'itts-app-v1' && raw.getItem.call(L, x + sfx(au.who)) != null) delete k[x]; }); if (R['itts-app-v1']) k['itts-app-v1'] = JSON.stringify(merge(now, J(R['itts-app-v1']))); }
    const own0 = JSON.stringify(now.ownedCourses || []); put(au.who, k); A.store.reload();
    /* Có thêm khóa từ máy kia: tải lại trang để mở khóa ở mọi chỗ; đang làm bài thì lần mở sau */
    if (JSON.stringify(A.store.get().ownedCourses || []) !== own0 && !inWork() && !document.querySelector('.dlg-back')) { setTimeout(() => location.reload(), 0); return; }
    if (!inWork() && A.reroute && document.getElementById('app')) { const f = document.activeElement; if (!(f && /^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)) && !document.querySelector('.dlg-back')) A.reroute(); }
  };
  const bad = (r) => { if (r.error === 'pass' && !warned) { warned = true; A.toast(T('tkPass', 'Mật khẩu của số này đã đổi ở máy khác. Bạn đăng xuất rồi đăng nhập lại nhé.'), { type: 'warn', key: 'tk-pass' }); } };
  const sync = async (keep) => {
    if (busy) { again = true; return; } const u = au.user(); if (!url() || !u || !u.sk) return; busy = true;
    try {
      if (!await fix()) return;
      const m = meta(); let s = pack(au.who), dirty = h32(s) !== m.sig;
      if (!keep || !m.rev) { const r = await send('get', { phone: u.phone, pk: u.sk, rev: m.rev || 0 });
        if (r.ok && !r.same) { s = pack(au.who); dirty = !!m.sig && h32(s) !== m.sig || !m.sig; adopt(J(r.data), dirty); m.rev = r.rev; s = pack(au.who); if (!dirty) m.sig = h32(s); setMeta(m); } else if (!r.ok && r.error !== 'none') { bad(r); return; } }
      for (let i = 0; dirty && i < 3; i++) {
        s = pack(au.who); const r = await send('up', { phone: u.phone, pk: u.sk, name: u.name, rev: m.rev || 0, what: what(), data: s }, keep);
        if (r.ok) { m.rev = r.rev; m.sig = h32(s); setMeta(m); upAt = Date.now(); break; }
        if (r.error === 'old') { adopt(J(r.data), true); m.rev = r.rev; setMeta(m); continue; }
        bad(r); break;
      }
    } finally { busy = false; if (again) { again = false; setTimeout(sync, 500); } }
  };
  A.tk.sync = sync;
  const dirtyNow = () => h32(pack(au.who)) !== meta().sig;
  setTimeout(() => { sync(); }, 1500);
  setInterval(() => { if (!document.hidden && Date.now() - upAt > 3e5 && dirtyNow()) sync(); }, 6e4);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (Date.now() - upAt > 15e3 && dirtyNow()) sync(true); } else sync(); });
  /* Có đơn mới, khóa mới: lưu ngay, không chờ nhịp */
  let own = ''; const sig = () => { const s = A.store.get(); return JSON.stringify([(s.account || {}).items, s.orders]); };
  setTimeout(() => { own = sig(); setInterval(() => { const n = sig(); if (n !== own) { own = n; sync(); } }, 3000); }, 2500);
})(window.App);
