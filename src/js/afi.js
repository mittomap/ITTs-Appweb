/* Luồng [afi]: phần dùng chung của app và admin. Gọi máy chủ (scripts/apps-script/afi.gs), đường dẫn, link kích hoạt, mở khóa trong tài khoản học viên,
   giá phần còn lại khi mức tài trợ dưới 100% (gói ảo "afi:<mã>" ở trang thanh toán). Giao diện: views/afi.js; admin: src/admin/afi.js. */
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

  const api = () => { const u = String(cfg().api || '').trim() || String((A.MENTOR_ROOM || {}).api || '').trim(); return /^https:\/\/\S+$/.test(u) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(u) ? u : ''; };
  /* Trả về { ok, ... } hoặc { ok: false, error }. error 'net': mất mạng; 'old': máy chủ chưa có afi.gs */
  const send = (act, p) => {
    const u = api(); if (!u) return Promise.resolve({ ok: false, error: 'net' });
    const body = new URLSearchParams({ action: 'mentor_afi_' + act });
    Object.keys(p || {}).forEach((k) => { const v = p[k]; if (v != null) body.set(k, typeof v === 'object' ? JSON.stringify(v) : String(v)); });
    const ac = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 30000);
    return fetch(u, { method: 'POST', body, signal: ac ? ac.signal : undefined }).then((r) => r.json())
      .then((r) => (!r || typeof r !== 'object' ? { ok: false, error: 'net' } : !r.ok && /^(uid|action)$/.test(r.error || '') ? { ok: false, error: 'old' } : r))
      .catch(() => ({ ok: false, error: 'net' })).finally(() => clearTimeout(tm));
  };

  /* Địa chỉ app trong link gửi đi (admin sửa được khi đổi tên miền); trống thì lấy địa chỉ trang đang mở */
  const base = () => { const r = String(cfg().root || '').trim().replace(/[?#].*$/, ''); return /^https?:\/\/[^/\s]+/.test(r) ? r.replace(/\/+$/, '') + '/' : location.href.replace(/[^/]*([?#].*)?$/, ''); };
  const link = (code) => base() + '#/' + slug() + (code ? '/' + show(code) : '');
  const leadLink = () => base() + '#/' + slug() + '/truong-nhom';
  const names = (cids) => (cids || []).map((id) => { const c = A.findCourse(id); return c ? A.courseName(c) : id; }).join(', ');
  /* Khóa của một suất đã cấp; suất tự chọn mà chưa chọn thì nói rõ là một trong các khóa */
  const what = (g) => (g.one && g.cids.length > 1 ? '1 trong các khóa: ' : '') + names(g.cids);
  const dmy = (t) => (t ? A.fmtDate(t) : '');
  /* Lời nhắn trưởng nhóm chép gửi thành viên */
  const message = (g, club) => tx('msg', { ten: 'bạn', clb: club, loai: g.pct >= 100 ? 'học' : 'giảm ' + g.pct + '%', giam: g.pct, khoa: what(g), thang: g.months, link: link(g.c), ma: show(g.c), duoi: String(g.ph || '').slice(-3), han: g.until ? tx(g.pct < 100 ? 'msgHanPay' : 'msgHan', { han: dmy(g.until) }) : '' });
  const copy = (t, ok) => (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject()).catch(() => {
    const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); const r = document.execCommand('copy'); a.remove(); if (!r) throw new Error('copy');
  }).then(() => A.toast(ok || 'Đã chép'), () => A.toast('Trình duyệt không cho chép. Bạn chọn chữ rồi chép tay nhé.', { type: 'warn' }));

  A.afi = { cfg, tx, slug, slugs, codeOf, show, api, send, link, leadLink, names, what, dmy, message, copy };
  if (window.ITTS_ADMIN) return;

  /* Mã chờ dùng sau khi tạo tài khoản / đăng nhập (trang tải lại): login.js đặt, views/afi.js lấy ra rồi tự kích hoạt. Theo tab */
  const GK = 'itts-afi-go'; A.afi.picked = {}; /* khóa khách đã chọn, theo mã */
  A.afi.putGo = (code) => { const c = codeOf(code); try { if (c) sessionStorage.setItem(GK, JSON.stringify({ c, cid: A.afi.picked[c] || '' })); else sessionStorage.removeItem(GK); } catch (e) { /* bỏ qua */ } };
  A.afi.setGo = (code) => { const c = codeOf(code); A.afi.putGo(c); history.replaceState(null, '', location.pathname + location.search + '#/' + slug() + '/' + show(c)); };
  A.afi.takeGo = (code) => { try { const g = JSON.parse(sessionStorage.getItem(GK) || 'null'); if (!g || g.c !== codeOf(code)) return null; sessionStorage.removeItem(GK); return g; } catch (e) { return null; } };
  /* Mã đang mở trên trang Thành viên đặc biệt ('' nếu không ở đó): hộp Tạo tài khoản điền sẵn */
  A.afi.here = () => { const m = location.hash.match(/^#\/([^/?]+)\/([^/?]+)\/?$/); let s = m ? m[1] : ''; try { s = decodeURIComponent(s); } catch (e) { /* giữ nguyên */ } return m && m[2] !== 'truong-nhom' && slugs().includes(slugify(s)) && codeOf(m[2]).length === 8 ? show(m[2]) : ''; };
  /* Ô mã ở trang thanh toán: có phải mã kích hoạt không */
  A.afi.isCode = (v) => cfg().on !== false && /^TV[A-HJ-NP-Z2-9]{8}$/.test(String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''));

  A.url.afi = (code) => '#/' + slug() + (code ? '/' + show(code) : '');
  A.url.afiLead = () => '#/' + slug() + '/truong-nhom';
  /* Đường dẫn đổi được trong admin nên không nằm trong bảng routes của app.js; app.js gọi hàm này khi không route nào khớp */
  A.afiRoute = (hash) => {
    const m = String(hash || '').match(/^#\/([^/?]+)(?:\/([^/?]+))?\/?$/); if (!m || !A.views.afi) return null;
    let s = m[1], b = m[2] || ''; try { s = decodeURIComponent(s); b = decodeURIComponent(b); } catch (e) { /* giữ nguyên */ }
    if (!slugs().includes(slugify(s))) return null;
    return b === 'truong-nhom' ? A.views.afiLead() : A.views.afi(b);
  };

  /* Mã máy riêng từng tài khoản (khóa này nằm trong USER của auth.js): máy chủ đếm số máy đã mở một suất */
  const DK = 'itts-afi-dev';
  A.afi.dev = () => { let d = localStorage.getItem(DK); if (!d || d.length < 16) { const b = new Uint8Array(16); crypto.getRandomValues(b); d = [...b].map((x) => ('0' + x.toString(16)).slice(-2)).join(''); try { localStorage.setItem(DK, d); } catch (e) { /* đầy */ } } return d; };
  const mine = () => { const st = A.store.get(); st.afi = st.afi || {}; return st.afi; };
  A.afi.mine = mine;

  /* Ghi suất vào tài khoản. pct 100: mở khóa ngay; dưới 100: giữ mức tài trợ để thanh toán. Gọi lại nhiều lần chỉ có tác dụng một lần */
  A.afi.apply = (g) => {
    const code = codeOf(g.code), M = mine(), st = A.store.get(); const old = M[code];
    if (old && !old.off) { if (!old.paid && !old.done.length && g.start) { open(old, code, DAY0(g.start)); old.done = old.cids.slice(); old.paid = 1; old.sent = 1; A.store.save(); } return old; }
    const cids = (g.got || g.cids).filter((id) => A.findCourse(id));
    const R = M[code] = { cids, pct: g.pct, months: g.months, club: g.club, prog: g.prog, until: g.until || 0, at: Date.now(), how: {}, done: [] };
    if (g.pct >= 100 || g.start) { open(R, code, DAY0(g.start || Date.now())); R.done = cids.slice(); R.paid = 1; R.sent = 1; }
    A.store.save(); return R;
  };
  const open = (R, code, at) => {
    const st = A.store.get(); A.account(); const its = st.account.items, lines = [], ext = {};
    R.cids.forEach((cid) => {
      const c = A.findCourse(cid), it = its.find((i) => i.cid === cid), cur = A.account().items.find((i) => i.cid === cid);
      if (it && cur && cur.left > 0) {
        /* Đang còn hạn thì cộng tháng. Khóa thuộc Trọn bộ: cả bộ một hạn chung nên cộng cho cả bộ, một lần */
        if (it.bundle) { if (!ext[it.bundle]) { ext[it.bundle] = 1; its.filter((i) => i.bundle === it.bundle).forEach((i) => { i.ext = (i.ext || 0) + R.months; R.how[i.cid] = 'ext'; }); } }
        else { it.ext = (it.ext || 0) + R.months; R.how[cid] = 'ext'; }
      } else {
        const rec = { at, months: R.months, ext: 0, price: 0, paid: 0, bundle: '', afi: code };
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
  /* Quản trị thu hồi suất: đóng đúng phần suất đó đã mở, phần học viên tự mua giữ nguyên */
  const close = (code) => {
    const R = mine()[code], st = A.store.get(); if (!R || R.off) return;
    R.off = Date.now(); A.account();
    st.account.items.forEach((i) => { if (R.how[i.cid] === 'ext') i.ext = Math.max(0, (i.ext || 0) - R.months); else if (R.how[i.cid] === 'new' && i.afi === code) { if (i.ext) { i.at = DAY0(Date.now()); } i.months = 0; } });
    A.store.save();
  };
  /* Gửi kích hoạt. Ghi mã đang chờ vào tài khoản trước khi gửi, xóa khi máy chủ đã trả lời dứt khoát: đóng tab hay mất mạng giữa chừng thì lần mở app sau làm tiếp */
  A.afi.activate = (code, phone, cid) => {
    const st = A.store.get(), P = st.profile || {}; st.afiGo = { c: codeOf(code), phone, cid: cid || '' }; A.store.save();
    return send('act', { code: codeOf(code), phone, cid: cid || '', name: P.fullName || P.name || '', dev: A.afi.dev() }).then((r) => { if (!/^(net|old)$/.test(r.error || '')) { if (r.ok) A.afi.apply(r.g); delete A.store.get().afiGo; A.store.save(); } return r; });
  };
  /* Hỏi máy chủ các suất trên tài khoản này còn hiệu lực không: mở app, tối đa 6 giờ một lần */
  A.afi.sync = (force) => {
    const W = A.store.get().afiGo; if (W && !A.auth.sample) A.afi.activate(W.c, W.phone, W.cid).then((r) => { if (r.ok && A.rerenderView) A.rerenderView(); });
    report(); const M = mine(), L = Object.keys(M).filter((c) => !M[c].off), st = A.store.get(); if (!L.length || (!force && Date.now() - (st.afiAt || 0) < 216e5)) return Promise.resolve();
    return send('check', { codes: L.join(','), dev: A.afi.dev() }).then((r) => {
      if (!r.ok || !r.st) return; A.store.get().afiAt = Date.now(); const gone = L.filter((c) => /^(off|moved)$/.test(r.st[c])); gone.forEach(close); A.store.save();
      if (gone.length) { A.toast(tx(r.st[gone[0]] === 'moved' ? 'goneMoved' : 'goneOff'), { type: 'warn', long: true }); if (A.rerenderView) A.rerenderView(); }
    });
  };
  setTimeout(() => { if (A.auth && !A.auth.guest) A.afi.sync(); }, 4000);

  /* ---------- Mức tài trợ dưới 100%: gói ảo "afi:<mã>" ---------- */
  A.afi.planName = (R) => tx('planName', { thang: R.months, clb: R.club, giam: R.pct });
  /* Giá gốc của đúng số tháng được tài trợ: có gói Khóa lẻ cùng số tháng thì lấy giá gói đó; không có thì quy theo gói gần nhất */
  A.afi.fullPrice = (months, exam) => {
    const P = A.coursePlans(exam).filter((p) => +p.months > 0 && +p.price > 0), same = P.find((p) => +p.months === +months); if (same) return +same.price;
    const n = P.sort((a, b) => Math.abs(a.months - months) - Math.abs(b.months - months))[0]; return n ? Math.round(n.price / n.months * months / 1000) * 1000 : 0;
  };
  const live = (R) => R && !R.off && !R.paid && R.pct < 100 && !(R.until && Date.now() > R.until);
  A.afiPlan = (id, exam) => {
    const code = codeOf(String(id).slice(4)), R = mine()[code]; if (!live(R)) return undefined;
    const full = A.afi.fullPrice(R.months, exam);
    return { id: 'afi:' + code, name: A.afi.planName(R), sub: A.esc(tx('planSub', { clb: R.club, giam: R.pct })), price: Math.round(full * (100 - R.pct) / 100 / 1000) * 1000, full, months: R.months, afi: code, _ex: exam };
  };
  A.afiPlans = (c) => Object.keys(mine()).filter((k) => live(mine()[k]) && mine()[k].cids.includes(c.id) && !mine()[k].done.includes(c.id)).map((k) => A.afiPlan('afi:' + k, c.exam)).filter(Boolean);
  /* Trang thanh toán gọi sau khi đơn xong */
  A.afi.paid = (lines, oid) => {
    const M = mine(); lines.forEach((l) => { const R = l.afi && M[l.afi]; if (R) { if (!R.done.includes(l.cid)) R.amt = (R.amt || 0) + (+l.price || 0); R.done = [...new Set(R.done.concat(l.cid))]; if (R.cids.every((c) => R.done.includes(c))) R.paid = 1; R.ord = oid; } });
    A.store.save(); report();
  };
  /* Báo máy chủ suất đã trả ĐỦ mọi khóa. Mất mạng thì để lại, lần mở app sau gửi tiếp (A.afi.sync), tới khi máy chủ nhận */
  const report = () => { const M = mine(); Object.keys(M).filter((c) => M[c].paid && !M[c].sent && !M[c].off).forEach((c) => send('paid', { code: c, dev: A.afi.dev(), ord: M[c].ord || '', amt: M[c].amt || 0 }).then((r) => { if (r.ok) { M[c].sent = 1; A.store.save(); } })); };
})(window.App);
