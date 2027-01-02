/* Luồng [afi] tài trợ thành viên (docs/luong/afi.md): gọi máy chủ, đường dẫn, chữ, mở khóa trong tài khoản học viên, giá phần còn lại khi mức tài trợ dưới 100% (gói ảo "afi:<mã>" ở trang thanh toán).
   Từ 31/12/2026 mọi phần nằm ở app: mã, đơn vị, trưởng nhóm ở máy chủ của app (scripts/apps-script/afi.gs, afi-luat.gs; bản Next.js: next/lib/may-chu/tai-tro.ts).
   Trang nhập mã, nhận voucher: next/man/tai-tro/. Trang trưởng nhóm: views/afi-nhom.js. Quản lý: src/admin/tai-tro.js. Phần chung của hai trang sau: afi-chung.js, afi-voucher.js. */
(function (A) {
  const DAY0 = (t) => { const x = new Date(t); x.setHours(0, 0, 0, 0); return +x; };
  const cfg = () => A.AFI || {};
  const DEF = JSON.parse(JSON.stringify((A.AFI || {}).text || {}));
  const fill = (s, v) => String(s == null ? '' : s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] != null ? v[k] : m));
  /* Chữ của trang (chưa esc). Ô trống trong admin thì lấy chữ gốc */
  const tx = (k, v) => { const T = cfg().text || {}; return fill(T[k] != null && T[k] !== '' ? T[k] : DEF[k], v); };
  const slugify = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
  const SLUG0 = 'thanh-vien-dac-biet';
  const slug = () => slugify(cfg().slug) || SLUG0;
  /* Đường dẫn cũ (và đường dẫn gốc) vẫn mở được, để link đã gửi thành viên không hỏng khi đổi đường dẫn */
  const slugs = () => [slug(), SLUG0].concat(String(cfg().oldSlugs || '').split(/[\s,;]+/).map(slugify)).filter((x, i, a) => x && a.indexOf(x) === i);
  const codeOf = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^TV/, '');
  const show = (c) => 'TV-' + codeOf(c);

  /* Nút điền mã nhanh ở trang nhập mã và trang trưởng nhóm: ba nơi có mã công khai để xem thử từng vai (hai trường demo và ITTs, cùng danh sách với DEMO, ITTS ở afi-luat.gs).
     Chạy trên máy chủ như mọi mã khác. Tắt ở trang quản trị › Quản lý tài trợ › Chữ trên trang (A.AFI.demo); xóa trường demo, đổi mã ITTs thì nút đó tự mất.
     that: đơn vị dùng thật, chỉ điền mã do chính nút này lấy (ghi chú Xem thử), không đụng mã trưởng nhóm lấy sẵn để gửi. Trước khi mở bán lọc theo ghi chú này để thu hồi */
  const DEMO = [{ id: 'van-hien', name: 'Văn Hiến', tok: 'TN-SMVH-2026-SAOM' }, { id: 'van-lang', name: 'Văn Lang', tok: 'TN-VLUV-2026-CLBA' }, { id: 'itts', name: 'ITTs', tok: 'TN-ITTS-2026-TUVA', that: 1 }];
  const isOld = (c) => /^DEMO[A-Z0-9]{4}$/.test(codeOf(c)); /* DEMO....: mã thử đời đầu, chỉ còn để dọn */
  /* Nơi nào đã bị xóa thì tự ẩn nút, không chờ Xuất bản. Hỏi máy chủ một lần mỗi lượt mở app. Máy chủ PostgreSQL bắt đầu không có trường demo, nên ở đó chờ trả lời rồi mới hiện nút */
  let asked = false, coDemo = null; const coNut = () => coDemo || (coDemo = /script\.google\.com/.test(api()) ? DEMO.map((d) => d.id) : []), datDemo = (L) => { if (L.length === coNut().length) return; coDemo = L; if (A.rerenderView) A.rerenderView(); };
  const demoDs = () => { if (cfg().demo === false || A.selling()) return []; if (!asked) { asked = true; send('ping').then((r) => { if (r.ok && Array.isArray(r.demo)) datDemo(DEMO.map((d) => d.id).filter((x) => r.demo.includes(x))); }); } return DEMO.filter((d) => coNut().includes(d.id)); };
  const sampleCode = (id) => { const d = DEMO.find((x) => x.id === id) || DEMO[0], tok = d.tok; return send('me', { tok }).then((r) => { if (r.error === 'tok') { datDemo(coNut().filter((x) => x !== d.id)); return { ok: false, error: 'het' }; } if (!r.ok) return r;
    const now = Date.now(), N = r.grants.filter((g) => g.mine && g.st === 'new' && !g.held && (!d.that || g.nt === 'Xem thử') && (!g.until || g.until - now > 864e5)), G = N[Math.floor(Math.random() * N.length)]; if (G) return { ok: true, c: G.c };
    const c = r.clubs.find((x) => !x.shut && Object.values(x.left).some((n) => n > 0)), p = c && r.progs.find((x) => !x.shut && c.left[x.id] > 0); return p ? send('give', Object.assign({ tok, prog: p.id, clb: c.id, n: 1 }, d.that ? { note: 'Xem thử' } : {})).then((q) => (q.ok ? { ok: true, c: q.grants.find((g) => q.added.includes(g.id)).c } : q)) : { ok: false, error: 'het' }; }); };

  /* Máy chủ của app: mã tài trợ, đơn chuyển khoản, đồng bộ tài khoản dùng chung hàm này */
  const api = () => { const u = String(cfg().api || '').trim() || String((A.MENTOR_ROOM || {}).api || '').trim(); return /^https:\/\/\S+$/.test(u) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(u) ? u : ''; };
  /* Trả về { ok, ... } hoặc { ok: false, error }. error 'net': mất mạng; 'old': máy chủ chưa cập nhật phần này */
  const send = (act, p) => {
    const u = api(); if (!u) return Promise.resolve({ ok: false, error: 'old' }); const body = new URLSearchParams({ action: 'mentor_afi_' + act });
    Object.keys(p || {}).forEach((k) => { const v = p[k]; if (v != null) body.set(k, typeof v === 'object' ? JSON.stringify(v) : String(v)); });
    const ac = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 30000);
    return fetch(u, { method: 'POST', body, signal: ac ? ac.signal : undefined }).then((r) => r.json())
      .then((r) => (!r || typeof r !== 'object' ? { ok: false, error: 'net' } : !r.ok && /^(uid|action)$/.test(r.error || '') ? { ok: false, error: 'old' } : !r.ok && /^(server|busy|cham|too_large|no_db)$/.test(r.error || '') ? { ok: false, error: 'net' } /* máy chủ bận: coi như mất mạng, giữ việc dở để lần sau làm tiếp */ : r))
      .catch(() => ({ ok: false, error: 'net' })).finally(() => clearTimeout(tm));
  };

  /* Link gửi ra ngoài (voucher, QR, lời nhắn): địa chỉ ở A.AFI.goc, mặc định là web giới thiệu, web tự chuyển sang app. Nhờ vậy app đổi tên miền thì voucher đã in vẫn dùng được.
     Ô để trống hay gõ sai thì dùng địa chỉ của chính app */
  const goc = () => { const g = String(cfg().goc || '').trim(); return /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(g) ? g.replace(/\/*$/, '/') : A.loc && A.loc.clean && A.loc.root ? A.loc.root : 'https://thetutors.edu.vn/'; }, link = (code) => goc() + slug() + '/' + (code ? show(code) + '/' : ''), leadLink = () => goc() + slug() + '/truong-nhom/';
  /* Suất mở cả lộ trình một kỳ thi ghi trong cids là "lt-<KỲ THI>" (vd. lt-VSTEP); id khóa thường là chỉ mở chặng đó.
     Bán theo tháng không bán lẻ từng chặng, nên suất giảm dưới 100% luôn tính cho cả lộ trình */
  const months = () => !!(A.goalMonthsOn && A.goalMonthsOn(A.GOAL)), ltOf = (id) => (/^lt-/.test(id) ? String(id).slice(3) : '');
  const units = (g) => { const out = [], seen = {}, all = +g.pct < 100 && months(); (g.got || g.cids || []).forEach((id) => { const c = A.findCourse(id), ex = ltOf(id) || (all && c ? c.exam : ''), k = ex ? 'lt:' + A.packKey(ex) : id; if (seen[k]) return; seen[k] = 1; /* VSTEP và APTIS cùng gói: tài trợ một là mở cả hai */
      if (ex) { const nhieu = A.packOf(ex).length > 1, path = A.packPath(ex); if (path.length) out.push({ id: 'lt-' + ex, ex, cid: path[0], cids: path, name: tx('ltName', { kythi: A.packName(ex) }), sub: nhieu ? A.uiTx('packSub', { goi: A.packName(ex) }) : path.length + ' chặng, tới ' + (A.findCourse(path[path.length - 1]).target || '') }); }
      else if (c) out.push({ id, ex: '', cid: id, cids: [id], name: A.courseName(c), sub: c.sessions + ' bài học' }); });
    return out; };
  const names = (cids, pct) => units({ cids, pct: pct == null ? 100 : pct }).map((u) => u.name).join(', ') || (cids || []).join(', ');
  /* Nội dung của một suất đã cấp; suất tự chọn mà chưa chọn thì nói rõ là một trong các lựa chọn */
  const orNames = (g) => units({ cids: g.cids, pct: g.pct }).map((u, i) => (i ? u.name.replace(/^(Lộ|Gói)/, (x) => x.toLowerCase()) : u.name)).join(' hoặc ') || names(g.cids, g.pct);
  /* Các kỳ thi trong một danh sách khóa */
  const exams = (cids) => [...new Set([].concat(...(cids || []).map((c) => ltOf(c) || (A.findCourse(c) || {}).exam).filter(Boolean).map((e) => A.packOf(e))))];
  /* Giá gốc của đúng số tháng được tài trợ (app và admin dùng chung). Bán theo tháng: giá gói tháng của lộ trình; tắt thì theo gói Khóa lẻ gần nhất */
  const fullPrice = (n, exam) => { if (months()) return A.goalMonthPrice(A.GOAL, n, exam, '', 0).price; /* giá thường, không tính chiến dịch ưu đãi */
    const P = A.coursePlans(exam).filter((p) => +p.months > 0 && +p.price > 0), same = P.find((p) => +p.months === +n); if (same) return +same.price;
    const q = P.sort((a, b) => Math.abs(a.months - n) - Math.abs(b.months - n))[0]; return q ? Math.round(q.price / q.months * n / 1000) * 1000 : 0; };
  const cutPrice = (full, pct) => Math.floor(/* làm tròn xuống: giảm 50% không bao giờ thu quá nửa giá */ full * (100 - Math.max(1, Math.min(100, +pct || 0))) / 100 / 1000) * 1000;
  /* Số tiền người được tài trợ trả: chiến dịch ưu đãi đang thấp hơn thì lấy giá chiến dịch, không cộng dồn */
  const payPrice = (n, exam, pct) => (months() ? A.goalCutPrice(A.GOAL, n, exam, pct).price : cutPrice(fullPrice(n, exam), pct));
  /* Khối các bước dùng chung ba trang (cùng kiểu thanh bước thanh toán). L: [{ t: chữ, done, go: thuộc tính của nút }]; bước đầu chưa xong là bước đang làm. Xong hết thì thu gọn */
  const steps = (title, L) => { const cur = L.findIndex((s) => !s.done), n = L.filter((s) => s.done).length, all = cur < 0, chk = (A.icon || {}).check;
    return `<details class="afi-st"${all ? '' : ' open'}><summary>${A.esc(title)}<small>${all ? 'Đã xong ' + n + ' bước' : 'Bước ' + (cur + 1) + '/' + L.length}${(A.icon || {}).down ? A.icon.down(16) : ''}</small></summary><ol class="er-wsteps">${L.map((s, i) => `<li class="${s.done ? 'done' : i === cur ? 'cur' : ''}"${i === cur ? ' aria-current="step"' : ''}>${s.go ? `<a class="afi-sb" role="button" tabindex="0" ${s.go}>` : '<span class="afi-sb">'}<i>${s.done && chk ? chk(12) : i + 1}</i><span>${A.esc(s.t)}</span>${s.go ? '</a>' : '</span>'}</li>`).join('')}</ol></details>`; };
  const dmy = (t) => (t ? A.fmtDate(t) : '');
  /* Add-on kèm gói: [{ k, n, gia }]. k: md ngày Mentor, mm tháng Mentor, m1 buổi Mentor 1-1, g1 buổi Giáo viên 1-1 (cùng mã với máy chủ, afi-luat.gs) */
  const ADDK = { md: 'addMd', mm: 'addMm', m1: 'addM1', g1: 'addG1' }, addTen = (x) => tx(ADDK[x.k], { n: x.n }), addSach = (L) => (Array.isArray(L) ? L : []).filter((x) => x && ADDK[x.k] && +x.n > 0).map((x) => ({ k: x.k, n: +x.n, gia: +x.gia || 0 }));
  const addTx = (L) => addSach(L).map(addTen).join(', '), coBuoi = (L) => addSach(L).some((x) => /1$/.test(x.k));
  A.afi = { addTx, coBuoi, cfg, tx, slug, slugs, codeOf, show, api, send, link, leadLink, names, orNames, exams, units, months, fullPrice, cutPrice, payPrice, steps, dmy, ADDK, addTen, demoDs, isOld, sampleCode };
  try { ['itts-afi-demo', 'itts-afi-mau'].forEach((k) => localStorage.removeItem(k)); } catch (e) { /* bỏ qua */ }
  if (window.ITTS_ADMIN) return;

  /* Mã chờ dùng sau khi tạo tài khoản / đăng nhập (trang tải lại): login.js đặt, trang nhận voucher (next/man/tai-tro/may.ts) lấy ra rồi tự kích hoạt. Theo tab */
  const GK = 'itts-afi-go'; A.afi.picked = {}; A.afi.ves = {}; A.afi.phs = {}; A.afi.duoi = {}; /* theo mã: khóa đã chọn, số điện thoại đã nhập, 3 số cuối của số đang giữ mã, và vé web cấp cho người vừa kích hoạt (?ve=) */
  A.afi.putGo = (code) => { const c = codeOf(code); try { if (c) sessionStorage.setItem(GK, JSON.stringify({ c, cid: A.afi.picked[c] || '', ve: A.afi.ves[c] || '' })); else sessionStorage.removeItem(GK); } catch (e) { /* bỏ qua */ } };
  A.afi.setGo = (code) => { const c = codeOf(code); A.afi.putGo(c); history.replaceState(null, '', location.pathname + location.search + '#/' + slug() + '/' + show(c)); };
  A.afi.go = (code) => { try { const g = JSON.parse(sessionStorage.getItem(GK) || 'null'); if (g && g.c === codeOf(code) && g.ve) A.afi.ves[g.c] = g.ve; } catch (e) { /* bỏ qua */ } }; /* trang vừa tải lại sau khi tạo tài khoản: lấy lại vé trước khi hỏi máy chủ */
  A.afi.takeGo = (code) => { try { const g = JSON.parse(sessionStorage.getItem(GK) || 'null'); if (!g || g.c !== codeOf(code)) return null; sessionStorage.removeItem(GK); return g; } catch (e) { return null; } };
  /* Phần đầu đường dẫn (vd 'thanh-vien-dac-biet') có phải trang Thành viên đặc biệt không */
  A.afi.la = (s) => { try { s = decodeURIComponent(s); } catch (e) { /* giữ nguyên */ } return slugs().includes(slugify(s)); };
  /* Mã đang mở trên trang Thành viên đặc biệt ('' nếu không ở đó): hộp Đăng nhập, Tạo tài khoản đưa mã này vào tài khoản */
  A.afi.here = () => { const m = A.loc.hash.split('?')[0].match(/^#\/([^/?]+)\/([^/?]+)\/?$/); let s = m ? m[1] : ''; try { s = decodeURIComponent(s); } catch (e) { /* giữ nguyên */ } return m && m[2] !== 'truong-nhom' && slugs().includes(slugify(s)) && codeOf(m[2]).length === 8 ? show(m[2]) : ''; };
  /* Ô mã ở trang thanh toán: có phải mã kích hoạt không */
  A.afi.isCode = (v) => cfg().on !== false && /^TV[A-HJ-NP-Z2-9]{8}$/.test(String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''));
  /* Gõ nhầm mã trưởng nhóm (TN-...) vào chỗ nhập mã thành viên */
  A.afi.isTok = (v) => /^TN[A-Z0-9]{6,}$/.test(String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''));

  A.url.afi = (code) => '#/' + slug() + (code ? '/' + show(code) : '');
  /* Đường dẫn đổi được trong admin nên không nằm trong bảng routes của app.js; app.js gọi hàm này khi không route nào khớp */
  A.afiRoute = (hash) => {
    const m = String(hash || '').split('?')[0].match(/^#\/([^/?]+)(?:\/([^/?]+))?\/?$/); if (!m || !A.views.afi) return null;
    let s = m[1], b = m[2] || ''; try { s = decodeURIComponent(s); b = decodeURIComponent(b); } catch (e) { /* giữ nguyên */ }
    if (!slugs().includes(slugify(s))) return null;
    if (b === 'truong-nhom') return A.views.afiNhom ? A.views.afiNhom() : null; const ve = (String(hash).split('?')[1] || '').match(/(?:^|&)ve=([\w-]{20,60})/); return A.views.afi(b, ve ? ve[1] : '');
  };

  /* Mã máy riêng từng tài khoản (khóa này nằm trong USER của auth.js): máy chủ đếm số máy đã mở một suất */
  const DK = 'itts-afi-dev';
  A.afi.dev = () => { let d = localStorage.getItem(DK); if (!d || d.length < 16) { const b = new Uint8Array(16); crypto.getRandomValues(b); d = [...b].map((x) => ('0' + x.toString(16)).slice(-2)).join(''); try { localStorage.setItem(DK, d); } catch (e) { /* đầy */ } } return d; };
  const mine = () => { const st = A.store.get(); st.afi = st.afi || {}; return st.afi; };
  A.afi.mine = mine;

  /* Ghi suất vào tài khoản. pct 100: mở khóa ngay; dưới 100: giữ mức tài trợ để thanh toán. Gọi lại nhiều lần chỉ có tác dụng một lần */
  A.afi.apply = (g) => {
    const code = codeOf(g.code), M = mine(), st = A.store.get(); const old = M[code];
    if (old && !old.off) { nang(old, code, { v: g.v, cids: g.cids, months: g.months, add: g.add, start: g.start }); if (!old.paid && !old.done.length && g.start) { open(old, code, DAY0(g.start)); old.done = old.cids.slice(); old.paid = 1; old.sent = 1; cong(old, code, old.add); A.store.save(); } return old; }
    const U = units(g), cids = [...new Set([].concat(...U.map((u) => u.cids)))];
    if (st.afiPick) delete st.afiPick[code];
    const R = M[code] = { cids, lt: U.filter((u) => u.ex).map((u) => u.ex), pct: g.pct, months: g.months, club: g.club, prog: g.prog, until: g.until || 0, at: Date.now(), how: {}, done: [], add: addSach(g.add), v: +g.v || 0 };
    if (g.pct >= 100 || g.start) { open(R, code, DAY0(g.start || Date.now())); R.done = cids.slice(); R.paid = 1; R.sent = 1; cong(R, code, R.add); }
    A.store.save(); return R;
  };
  /* Đưa add-on vào tài khoản: ngày, tháng Mentor dùng được ngay như đã mua; buổi 1-1 chỉ ghi vào lịch sử, trung tâm xếp lịch (số buổi đọc ở store.afi[<mã>].add) */
  const cong = (R, code, L) => {
    L = addSach(L); if (!L.length) return; A.mentor(); const st = A.store.get(), m = st.mentor, t = Date.now(), P = st.profile || {}, dau = 'afi-' + code + '-'; m.buys = m.buys || [];
    L.forEach((x) => {
      if (x.k === 'md') { const cap = dau + 'md-' + (R.v || 0); if (!m.buys.some((b) => b.cap === cap)) m.buys.push({ name: addTen(x), n: x.n, at: t, price: 0, afi: code, cap }); }
      if (x.k === 'mm') { const on = m.unl && A.mentor().uLeft > 0; if (on) m.unl.months = (+m.unl.months || 0) + x.n; else m.unl = { name: addTen(x), at: DAY0(t), months: x.n, price: 0 }; R.mm = { n: (R.mm && R.mm.at === m.unl.at ? R.mm.n : 0) + x.n, at: m.unl.at }; }
    });
    const lines = L.map((x) => ({ k: 'mentorS', id: 'afi-' + x.k, name: addTen(x), sub: R.club + (R.prog ? ' · ' + R.prog : ''), n: x.n, price: 0 })), oid = 'TV' + code.slice(0, 6), O = (st.orders || [])[0];
    if (O && O.id === oid && t - O.at < 5000) O.lines.push(...lines); /* cùng lượt nhận voucher */
    else st.orders = [{ id: oid + '-' + (R.v || 'KEM'), at: t, lines, sub: 0, modOff: 0, modOffLabel: '', promo: '', promoOff: 0, total: 0, pay: 'free', ref: '', buyer: { name: P.fullName || P.name || '', phone: P.phone || '', email: P.email || '' }, status: 'paid' }].concat(st.orders || []).slice(0, 100);
  };
  /* trang quản trị thêm vào gói của mã đã nhận (chỉ thêm, không bớt): cộng đúng phần chênh, một lần cho mỗi số lần sửa (v) */
  const nang = (R, code, goi) => {
    if (!goi || R.off || !(+goi.v > (R.v || 0) || (!R.add && addSach(goi.add).length) /* nhận bằng app bản cũ, chưa biết add-on */)) return false; const st = A.store.get(), them = Math.max(0, (+goi.months || 0) - R.months), add = addSach(goi.add), cu = R.add || []; A.account();
    const U = units({ cids: goi.cids || [], pct: R.pct }), cids = [...new Set([].concat(...U.map((u) => u.cids)))].filter((c) => !R.cids.includes(c)); R.v = +goi.v || 0;
    if (them && R.paid) st.account.items.forEach((i) => { if (R.how[i.cid] === 'ext') i.ext = (i.ext || 0) + them; else if (R.how[i.cid] === 'new' && i.afi === code && (!R.openAt || i.at === R.openAt)) i.months += them; });
    R.months += them;
    if (cids.length) { const lt = U.filter((u) => u.ex && !(R.lt || []).some((e) => A.packSame(e, u.ex))).map((u) => u.ex);
      if (R.paid) { const N = Object.assign({}, R, { cids, lt, how: {}, prev: {} }); open(N, code, DAY0(goi.start || Date.now())); st.orders[0].id += '-' + R.v + 'K'; Object.assign(R.how, N.how); R.prev = Object.assign(R.prev || {}, N.prev); R.mo = R.mo || {}; cids.forEach((c) => { R.mo[c] = { ext0: N.ext0 || 0, at: N.openAt }; }); R.done = R.done.concat(cids); }
      R.cids = R.cids.concat(cids); R.lt = (R.lt || []).concat(lt); }
    const du = add.map((x) => Object.assign({}, x, { n: x.n - ((cu.find((y) => y.k === x.k) || {}).n || 0) })).filter((x) => x.n > 0); R.add = add; if (R.paid) cong(R, code, du);
    A.store.save(); return true;
  };
  /* Thu hồi: bỏ phần add-on chưa dùng. Ngày Mentor đã dùng trừ vào lần mua cũ trước (như A.mentor), nên dòng này giữ lại đúng số đã dùng */
  const boCong = (R, code) => { const m = A.store.get().mentor; if (!m) return; let u = +m.used || 0;
    (m.buys || []).filter((x) => !x.dong /* trang Học viên đã thu hồi, số ngày đã dùng không còn trong used */).sort((a, b) => a.at - b.at).forEach((x) => { const take = Math.min(x.n, u); u -= take; if (x.afi === code) { x.n = take; x.thu = 1; } }); m.buys = (m.buys || []).filter((x) => !(x.afi === code && !x.n && !x.dong));
    (A.store.get().orders || []).forEach((o) => { if (String(o.id).startsWith('TV' + code.slice(0, 6))) (o.lines || []).forEach((l) => { if (/^afi-/.test(l.id) && !/thu hồi/.test(l.name)) l.name += ' (đã thu hồi)'; }); });
    if (R.mm && m.unl && m.unl.at === R.mm.at) { m.unl.months = Math.max(0, (+m.unl.months || 0) - R.mm.n); if (!m.unl.months && !m.unl.days) m.unl = null; } };
  const open = (R, code, at) => {
    const st = A.store.get(); A.account(); const its = st.account.items, lines = [], ext = {}, LT = R.lt || [], inLt = new Set();
    /* Cả lộ trình: như mua gói tháng (checkout.js). Đang có lộ trình còn hạn thì cộng tháng cho cả bộ; chưa thì mở mọi chặng một hạn chung,
       cộng sau hạn dài nhất của chặng đang có. R.prev giữ bản ghi cũ để khi thu hồi trả lại đúng phần học viên tự mua */
    const seenK = {}; LT.forEach((ex) => { const K = A.packKey(ex); if (seenK[K]) return; seenK[K] = 1; /* hai kỳ thi cùng gói chỉ cộng tháng một lần */
      const path = A.packPath(ex), Q = A.account().items.filter((i) => path.includes(i.cid) && i.left > 0), has = Q.find((i) => A.packSame(i.bundle, ex)); path.forEach((c) => inLt.add(c)); if (!path.length) return;
      if (has) its.filter((i) => A.packSame(i.bundle, ex)).forEach((i) => { i.ext = (i.ext || 0) + R.months; R.how[i.cid] = 'ext'; });
      else {
        const add = (n) => { const d = new Date(at), k = d.getDate(); d.setMonth(d.getMonth() + n); if (d.getDate() !== k) d.setDate(0); return +d; }, far = Math.max(0, ...Q.map((i) => +i.end || 0)); let e0 = 0; while (add(e0) < far && e0 < 240) e0++;
        R.prev = R.prev || {}; R.ext0 = e0; R.openAt = at;
        path.forEach((cid) => { const it = its.find((i) => i.cid === cid), rec = { at, months: R.months, ext: e0, price: 0, paid: 0, bundle: A.findCourse(cid).exam, afi: code }; if (it) { R.prev[cid] = JSON.parse(JSON.stringify(it)); Object.assign(it, rec); } else its.push(Object.assign({ name: 'Khóa ' + A.courseName(A.findCourse(cid)), cid, kind: 'Khóa học' }, rec)); R.how[cid] = 'new'; });
      }
      path.forEach((cid) => { A.findCourse(cid).owned = true; }); const e = A.account().items.find((i) => i.cid === path[0]);
      lines.push({ k: 'app', id: 'afi', name: A.afi.planName(R), sub: R.club + (R.prog ? ' · ' + R.prog : ''), price: 0, cid: path[0], course: tx('ltName', { kythi: A.packName(ex) }), months: R.months, endAt: e && !e.wait ? +e.end : 0, waitTx: e && e.wait ? A.endTx(e) : '', renew: !!has, bundle: ex, cids: path.slice() });
    });
    R.cids.filter((c) => !inLt.has(c)).forEach((cid) => {
      const c = A.findCourse(cid), it = its.find((i) => i.cid === cid), cur = A.account().items.find((i) => i.cid === cid);
      if (it && cur && cur.left > 0) {
        /* Đang còn hạn thì cộng tháng. Khóa thuộc Trọn bộ: cả bộ một hạn chung nên cộng cho cả bộ, một lần */
        if (it.bundle) { if (!ext[A.packKey(it.bundle)]) { ext[A.packKey(it.bundle)] = 1; its.filter((i) => A.packSame(i.bundle, it.bundle)).forEach((i) => { i.ext = (i.ext || 0) + R.months; R.how[i.cid] = 'ext'; }); } }
        else { it.ext = (it.ext || 0) + R.months; R.how[cid] = 'ext'; }
      } else {
        const rec = { at, months: R.months, ext: 0, price: 0, paid: 0, bundle: '', afi: code }; R.openAt = at;
        if (it) Object.assign(it, rec); else its.push(Object.assign({ name: 'Khóa ' + A.courseName(c), cid, kind: 'Khóa học' }, rec));
        R.how[cid] = 'new';
      }
      c.owned = true;
      const e = A.account().items.find((i) => i.cid === cid);
      lines.push({ k: 'app', id: 'afi', name: A.afi.planName(R), sub: R.club + (R.prog ? ' · ' + R.prog : ''), price: 0, cid, course: A.courseName(c), months: R.months, endAt: e && !e.wait ? +e.end : 0, waitTx: e && e.wait ? A.endTx(e) : '', renew: R.how[cid] === 'ext', bundle: '', cids: [cid] });
    });
    st.ownedCourses = [...new Set((st.ownedCourses || []).concat(R.cids))];
    const P = st.profile || {};
    st.orders = [{ id: 'TV' + code.slice(0, 6), at: Date.now(), lines, sub: 0, modOff: 0, modOffLabel: '', promo: '', promoOff: 0, total: 0, pay: 'free', ref: '', buyer: { name: P.fullName || P.name || '', phone: P.phone || '', email: P.email || '' }, status: 'paid' }].concat(st.orders || []).slice(0, 100);
  };
  /* Trung tâm cấp từ trang quản trị (dong-bo.js nhanCap): mở khóa như nhận suất nhưng không gắn mã tài trợ; ngày Mentor vào cùng chỗ với ngày đã mua, tháng Mentor (mm, từ mã giới thiệu) nối vào gói tháng đang có */
  A.afi.moCap = (c) => {
    const st = A.store.get(), code = 'CAP' + String(c.id).toUpperCase(), R = { lt: [c.kt], cids: A.packPath(c.kt || 'VSTEP').slice(), months: +c.thang, pct: 100, club: 'The Tutors', prog: c.ly || '', how: {} };
    if (+c.thang > 0) { open(R, code, +c.at || Date.now()); st.account.items.forEach((i) => { if (i.afi === code) delete i.afi; }); const O = st.orders[0]; O.id = code.slice(0, 10); O.at = +c.at || O.at; O.lines.forEach((l) => { l.id = 'cap'; l.name = A.uiTx('capLine', { thang: c.thang }); l.sub = c.ly || ''; }); }
    const at = +c.at || Date.now(), M = [];
    if (+c.mm > 0) { const m = A.mentor(), n = A.uiTx('capMm', { thang: c.mm }); if (m.unl && m.uLeft > 0) m.unl.months = (+m.unl.months || 0) + +c.mm; else st.mentor.unl = { name: n, at: DAY0(at), months: +c.mm, price: 0 }; M.push({ k: 'mentorS', id: 'cap', name: n, sub: c.ly || '', n: +c.mm, price: 0 }); }
    if (+c.ngay > 0) { A.mentor(); const n = A.uiTx('capMt', { ngay: c.ngay }); st.mentor.buys.push({ name: n, n: +c.ngay, at, price: 0, cap: c.id }); M.push({ k: 'mentorS', id: 'cap', name: n, sub: c.ly || '', n: +c.ngay, price: 0 }); }
    if (M.length) { const P = st.profile || {}; if (+c.thang > 0) st.orders[0].lines.push(...M); else st.orders = [{ id: code.slice(0, 10), at, lines: M, sub: 0, modOff: 0, modOffLabel: '', promo: '', promoOff: 0, total: 0, pay: 'free', ref: '', buyer: { name: P.fullName || P.name || '', phone: P.phone || '', email: P.email || '' }, status: 'paid' }].concat(st.orders || []).slice(0, 100); }
  };
  /* Quản trị thu hồi suất: đóng đúng phần suất đó đã mở, phần học viên tự mua giữ nguyên */
  const close = (code) => {
    const R = mine()[code], st = A.store.get(); if (!R || R.off) return;
    R.off = Date.now(); A.account(); boCong(R, code);
    st.account.items.forEach((i) => { const mo = (R.mo || {})[i.cid] || { ext0: R.ext0 || 0, at: R.openAt }; if (R.how[i.cid] === 'ext') i.ext = Math.max(0, (i.ext || 0) - R.months); else if (R.how[i.cid] === 'new' && i.afi === code && (!mo.at || i.at === mo.at)) { /* mua lại sau khi suất hết hạn thì at đã đổi: phần đó của học viên, không đụng */
      const more = Math.max(0, (i.ext || 0) - mo.ext0), pv = R.prev && R.prev[i.cid]; delete i.afi;
      if (more) Object.assign(i, { at: DAY0(Date.now()), months: 0, ext: more }); /* học viên đã tự gia hạn thêm: giữ đúng số tháng đó */
      else if (pv) { Object.keys(i).forEach((k) => delete i[k]); Object.assign(i, pv); } else { Object.assign(i, { months: 0, ext: 0, bundle: '' }); if (isOld(code)) i.gone = 1; }
    } });
    if (isOld(code)) { /* mã thử đời đầu: gỡ hẳn, không để lại khóa "đã hết hạn" */ const G = st.account.items.filter((i) => i.gone).map((i) => i.cid); st.account.items = st.account.items.filter((i) => !i.gone); st.ownedCourses = (st.ownedCourses || []).filter((c) => !G.includes(c)); G.forEach((c) => { const k = A.findCourse(c); if (k) k.owned = false; }); st.orders = (st.orders || []).filter((o) => o.id !== 'TV' + code.slice(0, 6)); }
    A.store.save();
  };
  /* Gửi kích hoạt. Ghi mã đang chờ vào tài khoản trước khi gửi, xóa khi máy chủ đã trả lời dứt khoát: đóng tab hay mất mạng giữa chừng thì lần mở app sau làm tiếp */
  A.afi.activate = (code, phone, cid, pw) => {
    const st = A.store.get(), P = st.profile || {}; st.afiGo = { c: codeOf(code), phone, cid: cid || '', ve: A.afi.ves[codeOf(code)] || '' }; A.store.save();
    return send('act', { code: codeOf(code), phone, cid: cid || '', ve: st.afiGo.ve, name: P.fullName || P.name || '', pk: A.auth.mark(phone, pw), dev: A.afi.dev() }).then((r) => { if (!/^(net|old)$/.test(r.error || '')) { if (r.ok) A.afi.apply(r.g); delete A.store.get().afiGo; A.store.save(); } return r; });
  };
  /* Hỏi máy chủ các suất trên tài khoản này còn hiệu lực không: mở app, tối đa 30 phút một lần (gói vừa được thêm ở trang quản trị cũng về theo lượt này) */
  A.afi.sync = (force) => {
    const W = A.store.get().afiGo; if (W && !A.auth.sample) { if (W.ve) A.afi.ves[W.c] = W.ve; A.afi.activate(W.c, W.phone, W.cid).then((r) => { if (r.ok && A.rerenderView) A.rerenderView(); }); }
    { const D = mine(), old = Object.keys(D).filter((c) => isOld(c) && !D[c].off); if (old.length) { old.forEach((c) => { close(c); delete D[c]; }); A.store.save(); if (A.rerenderView) A.rerenderView(); } } /* dọn mã thử đời đầu còn sót trên máy này */
    checkWaits(); report(); const M = mine(), L = Object.keys(M).filter((c) => !M[c].off), st = A.store.get(); if (!L.length || (!force && Date.now() - (st.afiAt || 0) < 18e5)) return Promise.resolve();
    return send('check', { codes: L.join(','), pk: A.auth.mark(st.profile && st.profile.phone), phone: (A.auth.user() || {}).phone || '', dev: A.afi.dev() }).then((r) => {
      if (!r.ok || !r.st) return; A.store.get().afiAt = Date.now(); /* Hết chỗ máy, hoặc đã chuyển máy khác: tài khoản lưu trên máy chủ (dong-bo.js) thì khóa vẫn thuộc về người học, chỉ thoát máy này; đóng khóa ở đây sẽ lan sang máy đúng */
      const qua = L.filter((c) => r.st[c] === 'devs' || r.st[c] === 'moved'), U = A.auth.user(); if (qua.length && U && U.sk) { /* còn khóa tự mua thì không đuổi ra */ if (A.account().active.some((i) => !i.afi)) return A.toast(tx('goneDevs'), { type: 'warn', long: true }); A.dialog({ cls: 'dlg-sm', title: 'Tài khoản đang mở trên máy khác', html: `<p class="muted">${A.esc(tx('goneDevs'))}</p>`, ok: 'Đăng xuất máy này' }).then(() => A.auth.logout()); return; }
      const gone = L.filter((c) => r.st[c] === 'off' || (r.st[c] === 'moved' && !(U && U.sk))); gone.forEach(close); const them = Object.keys(r.goi || {}).filter((c) => M[c] && r.st[c] !== 'off' && nang(M[c], c, r.goi[c])); A.store.save(); if (them.length && !gone.length) { A.toast(tx('goiThem', { them: them.map((c) => [names(M[c].cids.length && (M[c].lt || []).length ? M[c].lt.map((e) => 'lt-' + e) : M[c].cids, M[c].pct) + ' ' + M[c].months + ' tháng', addTx(M[c].add)].filter(Boolean).join(', ')).join('; ') }), { type: 'ok', long: true }); if (A.rerenderView) A.rerenderView(); }
      if (gone.length) { A.toast(tx(r.st[gone[0]] === 'moved' ? 'goneMoved' : 'goneOff'), { type: 'warn', long: true }); if (A.rerenderView) A.rerenderView(); }
    });
  };
  setTimeout(() => { if (A.auth && !A.auth.guest) A.afi.sync(); }, 4000);

  /* Voucher tự chọn đã nhận mà chưa chọn khóa: nhớ trong tài khoản để nhắc ở Trang chủ, Khóa học. Máy chủ giữ mã theo số điện thoại (g.held) */
  A.afi.wait = (g) => { const st = A.store.get(), k = codeOf(g.code); (st.afiPick = st.afiPick || {})[k] = { cids: g.cids, until: g.until || 0 }; A.store.save(); };
  A.afi.unwait = (code) => { const W = A.store.get().afiPick, k = codeOf(code); if (W && W[k]) { delete W[k]; A.store.save(); } };
  /* Mã đang chờ chọn đã bị thu hồi, hết hạn, đổi sang số khác, hoặc đã chọn khóa ở máy khác: thôi nhắc */
  const checkWaits = () => waits().forEach((c) => send('look', { code: c, dev: A.afi.dev() }).then((r) => { const ph = String((A.store.get().profile || {}).phone || '').replace(/\D/g, ''); if (r.error === 'code' || (r.ok && (r.g.st !== 'new' || r.g.got || !r.g.held || (ph && r.g.tail !== ph.slice(-3))))) { A.afi.unwait(c); if (A.rerenderView) A.rerenderView(); } else if (r.ok) A.afi.wait(r.g); }));
  /* Khóa vừa mở bằng voucher miễn phí thì bỏ khỏi giỏ và đơn đang mua dở, để không trả tiền cho đúng khóa đó */
  A.afi.dropOrder = (cids) => { const E = exams(cids), hit = (it) => cids.includes(it.cid) || (/^mo:/.test(it.plan || '') && E.includes((A.findCourse(it.cid) || {}).exam));
    if (A.cart) A.cart.items().filter(hit).forEach((it) => A.cart.remove(it.cid));
    try { const S = JSON.parse(sessionStorage.getItem('itts-checkout') || 'null'); if (S && S.items && S.items.some(hit)) { S.items = S.items.filter((it) => !hit(it)); if (S.items.length) sessionStorage.setItem('itts-checkout', JSON.stringify(S)); else sessionStorage.removeItem('itts-checkout'); } } catch (e) { /* bỏ qua */ } };
  const waits = () => { const W = A.store.get().afiPick || {}; return Object.keys(W).filter((c) => !mine()[c] && !(W[c].until && Date.now() > W[c].until)); };
  A.afiPickNote = (ex) => { /* ex: các kỳ thi của đơn đang mua, chỉ nhắc khi voucher dùng được cho đơn đó */ const W = A.store.get().afiPick || {}, c = A.auth && !A.auth.guest && cfg().on !== false && waits().find((k) => !ex || exams(W[k].cids).some((e) => ex.includes(e))); return c ? `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${A.icon.book(20)}</span><p>${A.esc(tx('pickWait'))}</p><a class="btn btn-sm b-r" href="${A.url.afi(c)}">${A.esc(tx('pickGo'))}</a></div>` : ''; };
  /* Người đang có voucher xem một kỳ thi mà voucher không gồm: một dòng nói rõ, học phí giữ nguyên. Voucher hết hạn, đã thu hồi hoặc đã có khóa của kỳ thi này thì không hiện */
  A.afiNote = (exam) => { let X = [].concat(exam || []); if (!X.length || !A.auth || A.auth.guest || cfg().on === false) return ''; const on = A.account().items.filter((i) => i.left > 0), M = mine(), W = A.store.get().afiPick || {};
    const has = [...new Set([].concat(...Object.keys(M).filter((c) => !M[c].off && (M[c].paid ? M[c].cids.some((x) => on.some((i) => i.cid === x)) : live(M[c]))).map((c) => exams(M[c].cids)), ...waits().map((c) => exams(W[c].cids))))];
    X = X.filter((e) => !has.includes(e) && !on.some((i) => (A.findCourse(i.cid) || {}).exam === e)); return has.length && X.length ? `<div class="exp-note warn afi-no"><span class="exp-ic" aria-hidden="true">${A.icon.info(20)}</span><p>${A.esc(tx('noteNo', { co: has.join(', '), kt: X.join(', ') }))}</p></div>` : ''; };

  /* ---------- Mức tài trợ dưới 100%: gói ảo "afi:<mã>" ---------- */
  A.afi.planName = (R) => tx('planName', { thang: R.months, clb: R.club, giam: R.pct });
  const live = (R) => R && !R.off && !R.paid && R.pct < 100 && !(R.until && Date.now() > R.until);
  A.afiPlan = (id, exam) => {
    const code = codeOf(String(id).slice(4)), R = mine()[code]; if (!live(R)) return undefined;
    const full = fullPrice(R.months, exam), lt = (R.lt || []).some((e) => A.packSame(e, exam));
    return Object.assign(lt ? { bundle: true, mo: R.months, off: R.pct } : {}, { id: 'afi:' + code, name: A.afi.planName(R), sub: tx('planSub', { clb: R.club, giam: R.pct }), price: payPrice(R.months, exam, R.pct), full, months: R.months, afi: code, _ex: exam });
  };
  A.afiPlans = (c) => Object.keys(mine()).filter((k) => live(mine()[k]) && (mine()[k].cids.includes(c.id) || (mine()[k].lt || []).some((e) => A.packSame(e, c.exam))) && !mine()[k].done.includes(c.id)).map((k) => A.afiPlan('afi:' + k, c.exam)).filter(Boolean);
  /* Trang thanh toán gọi sau khi đơn xong */
  A.afi.paid = (lines, oid) => {
    const M = mine(); lines.forEach((l) => { const R = l.afi && M[l.afi]; if (R) { if (!R.done.includes(l.cid)) R.amt = (R.amt || 0) + (+l.price || 0); R.done = [...new Set(R.done.concat(l.bundle && (R.lt || []).some((e) => A.packSame(e, l.bundle)) ? l.cids : l.cid))]; if (!R.paid && R.cids.every((c) => R.done.includes(c))) { R.paid = 1; cong(R, l.afi, R.add); } R.ord = oid; } });
    A.store.save(); report();
  };
  /* Báo máy chủ suất đã trả ĐỦ mọi khóa. Mất mạng thì để lại, lần mở app sau gửi tiếp (A.afi.sync), tới khi máy chủ nhận */
  const report = () => { const M = mine(); Object.keys(M).filter((c) => M[c].paid && !M[c].sent && !M[c].off).forEach((c) => send('paid', { code: c, dev: A.afi.dev(), ord: M[c].ord || '', amt: M[c].amt || 0 }).then((r) => { if (r.ok) { M[c].sent = 1; A.store.save(); } })); };
})(window.App);
