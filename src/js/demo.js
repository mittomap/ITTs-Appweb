/* Dữ liệu mẫu cho bản demo: người dùng hiện tại có sẵn đủ dữ liệu để xem toàn bộ vận hành app
   (tiến độ khóa, câu sai, kết quả luyện tập và thi thử, chuỗi ngày học, XP, nhịp học, đơn mua, module, sổ tay từ,
   hồ sơ đăng ký thi, phản ánh gửi trang quản trị, lộ trình đến ngày thi).
   - Bật/tắt bằng công tắc "Tài khoản mẫu" (admin › Cài đặt › Tài khoản mẫu, khóa RULES.demoAccount).
   - Tự làm mới mỗi ngày: lần đầu mở app trong ngày (hoặc quay lại tab khi đã sang ngày mới), toàn bộ tiến độ trên máy
     được dựng lại từ đầu, mọi mốc thời gian tính tương đối so với hôm nay (học 3 buổi, chuỗi 12 ngày, thi sau 45 ngày...).
     Những gì người xem tự làm trong ngày giữ tới hết ngày, hôm sau về lại bộ mẫu.
   - Giữ lại sở thích của người xem: bạn đồng hành và tên tự đặt.
   - Phản ánh và hồ sơ thi mẫu mang cờ demo: làm mới chỉ thay phần mẫu, phản ánh và hồ sơ người xem tự gửi được giữ.
   - Tắt công tắc: lần mở app sau xóa sạch dữ liệu mẫu, người dùng bắt đầu trống như khi chạy thật.
   Dữ liệu dựng bằng chính nội dung khóa, đề luyện, đề thi thử đang có (kể cả nội dung admin đã xuất bản),
   nên sửa nội dung trong admin thì dữ liệu mẫu hôm sau đi theo. */
(function (A) {
  const { store } = A;
  const VER = 4; /* 22/12/2026 (4): tài khoản mẫu có đủ VSTEP, APTIS, TOEIC (RULES.demoAll), có tiến độ ở mỗi kỳ thi.  17/12/2026 (3): tên học viên mẫu theo máy (A.demoWho). (2): dựng lại để trả Phần 1 Buổi 1 anh lỡ xóa bằng bản cũ. Đổi số này khi đổi cách dựng để mọi máy dựng lại ngay, không chờ sang ngày */
  const DAY = 864e5, SOFT = ['cards', 'speak', 'write', 'ar'];
  /* localStorage 'itts-demo-off' = '1': tắt dữ liệu mẫu riêng trên trình duyệt này (dùng cho script kiểm thử cần trạng thái trống) */
  const off = () => { try { return localStorage.getItem('itts-demo-off') === '1'; } catch (e) { return false; } };
  const on = () => A.rule('demoAccount') !== false && !off();
  const REV = 1; /* đợt thay nội dung buổi (xem cuối file) */
  const own = () => (A.demoOwn ? A.demoOwn() : ['VSTEP']);
  const kem = () => { const d = A.demoAdd ? A.demoAdd() : { mt: [], mods: [] }; return '|' + d.mt.join('.') + '|' + d.mods.join('.'); };
  const stamp = () => A.today() + '#' + VER + '#' + own().join('.') + kem(); /* đổi khóa, Mentor, module đang sở hữu (popup demo, Hồ sơ) thì dựng lại từ đầu */
  const d0 = (n) => { const x = new Date(); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() + n); return x; };
  /* Người xem thử đã làm bài thì hôm sau giữ nguyên bài họ làm (vòng chấm 8: mở lại thấy mất điểm, mất bài nộp). Đổi khóa, đổi bản app hoặc quá 14 ngày mới dựng lại */
  const cu = () => { const S = store.get(), a = String(S.demo || '').split('#'), b = stamp().split('#'); if (S.demo === stamp()) return false;
    if (!S.demo0 || a[1] !== b[1] || a[2] !== b[2]) return true;
    const dung = (+S.xp || 0) !== S.demo0[0] || (S.tests || []).length !== S.demo0[1] || (S.orders || []).length !== S.demo0[2];
    return !dung || Date.now() - S.demo0[3] > 14 * 864e5; };
  const moc = () => { const S = store.get(); S.demo = stamp(); S.demo0 = [+S.xp || 0, (S.tests || []).length, (S.orders || []).length, Date.now()]; };
  const at = (n, h, m) => { const x = d0(n); x.setHours(h || 0, m || 0, 0, 0); return +x; };
  const key = (n) => A.dayKey(d0(n));
  /* Số giả ngẫu nhiên cố định theo chuỗi: dữ liệu mẫu giống nhau mỗi ngày, chỉ ngày tháng dời theo hôm nay */
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };

  /* Học viên mẫu theo máy (anh 17/12/2026: "tài khoản demo thay đổi", "random theo mỗi máy"): mỗi trình duyệt bốc ngẫu nhiên một tên trong RULES.demoNames
     (admin › Cài đặt › Tài khoản mẫu) và giữ cố định trên máy đó (localStorage itts-demo-who), F5 hay làm mới dữ liệu mẫu hằng ngày vẫn giữ tên.
     Quản trị bỏ tên đang dùng khỏi danh sách thì máy đó bốc lại. Email, số điện thoại giả suy từ tên. Bỏ khi chạy thật (docs/04) */
  const WHO = 'itts-demo-who';
  const fold = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  A.demoWho = () => {
    const L = String(A.rule('demoNames') || 'Nguyễn Minh Anh').split(/[,\n]/).map((x) => x.trim().replace(/\s+/g, ' ')).filter(Boolean);
    if (!L.length) L.push('Nguyễn Minh Anh');
    let v = null; try { v = JSON.parse(localStorage.getItem(WHO) || 'null'); } catch (e) { v = null; }
    if (!v || !v.fullName || !L.includes(v.fullName)) {
      const full = L[Math.floor(Math.random() * L.length)] || 'Nguyễn Minh Anh', w = full.split(' ');
      v = { fullName: full, name: w.length >= 3 ? w.slice(-2).join(' ') : w[w.length - 1], phone: '0900000' + String(Math.floor(Math.random() * 1e3)).padStart(3, '0') /* dãy số rõ là giả, không trùng số thật */, email: fold(w.slice(-2).join('')).toLowerCase().replace(/[^a-z0-9]/g, '') + '.demo@example.com' };
      try { localStorage.setItem(WHO, JSON.stringify(v)); } catch (e) { /* bỏ qua */ }
    }
    return v;
  };
  const CAN = ['hoc', 'sau', 'de', 'main']; /* gói nội dung cần có để dựng dữ liệu mẫu (bản đóng gói, sessionsload.js) */
  const KEEP = ['buddy', 'buddyNames'];
  const LS = { reports: 'itts-reports', regs: 'itts-exam-regs' };
  const readL = (k) => { try { const v = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  const writeL = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bộ nhớ đầy */ } };
  /* Bài thi thử đang làm dở cũng là tiến độ: làm mới thì bỏ */
  const dropMocks = () => { try { Object.keys(localStorage).filter((k) => /^itts-mock-[^~]*$/.test(k)).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* bỏ qua */ } };

  /* Xóa tiến độ, giữ sở thích của người xem */
  function wipe() {
    const old = store.get(), keep = {};
    KEEP.forEach((k) => { if (old[k] != null) keep[k] = old[k]; });
    store.reset(true);
    const S = store.get();
    Object.assign(S, keep, { mig2: 1, contentRev: REV, unlockAll: false }, old.sesR ? { sesR: old.sesR } : {});
    dropMocks();
    writeL(LS.reports, readL(LS.reports).filter((r) => !r.demo));
    writeL(LS.regs, readL(LS.regs).filter((r) => !r.demo));
    return S;
  }

  /* ---------- Buổi học ---------- */
  /* Câu sai: đáp án học viên đã chọn (dạng chữ), giống lúc làm thật */
  const wrongPick = (q) => {
    if ((q.kind === 'mc' || q.kind === 'theory' || q.kind === 'dialogue') && q.opts && q.opts.length > 1 && typeof q.a === 'number') return q.opts[(q.a + 1) % q.opts.length];
    if (q.kind === 'type' && q.a) { const a = String(Array.isArray(q.a) ? q.a[0] : q.a); return a.length > 3 ? a.slice(0, -2) : a + 's'; }
    if (q.kind === 'passage' && (q.qs || []).length > 1) return 'Sai câu ' + q.qs.map((c, i) => i + 1).filter((n) => n % 3 === 2 || n === q.qs.length).join(', '); /* trang nhiều câu: ghi các câu sai như A.qt.userText */
    if (q.kind === 'order' && q.bank && q.bank.length > 2) return q.bank.slice().reverse().join(' ');
    return null;
  };
  /* Học một phần: n = số hoạt động đã làm (mặc định hết phần). opt.miss: số câu sai, opt.fixed: đã làm lại đúng
     (phần đã xong phải đạt mốc mở khóa nên câu sai ở đó đều đã sửa; câu còn sai nằm ở phần đang học dở). Trả về XP */
  function playPart(S, sid, pi, n, opt) {
    const L = store.lesson(sid), p = S.parts[pi], T = p.pages.length, upto = Math.min(T, n == null ? T : n);
    L.parts = L.parts || {}; L.wrong = L.wrong || {};
    const ps = L.parts[pi] = { qi: upto >= T ? T : upto, res: {}, hearts: A.rule('hearts'), streak: 0, best: 0, xp: 0, done: upto >= T };
    const pace = store.get().pace, slowK = opt.slow || '', eAll = A.pace && A.pace.est ? p.pages.reduce((x, q) => x + A.pace.est.lesson(q), 0) || 1 : 1;
    /* Chọn câu sai: opt.miss câu trong số câu chấm được, xếp theo số giả ngẫu nhiên */
    const cand = []; for (let gi = 0; gi < upto; gi++) if (!SOFT.includes(p.pages[gi].kind) && wrongPick(p.pages[gi]) != null) cand.push(gi);
    const bad = new Set(cand.sort((x, y) => hash(sid + pi + ':' + x) - hash(sid + pi + ':' + y)).slice(0, opt.miss));
    for (let gi = 0; gi < upto; gi++) {
      const q = p.pages[gi], soft = SOFT.includes(q.kind), u = soft ? null : wrongPick(q);
      const wrong = bad.has(gi);
      ps.res[gi] = !wrong;
      if (wrong) {
        const fixed = opt.fixed;
        L.wrong[pi + ':' + gi] = { u, st: fixed ? 'fixed' : 'open', t: opt.t, n: hash('n' + sid + gi) < 0.3 ? 2 : 1 };
        /* Trang toàn câu chọn A, B, C: ghi luôn đáp án đã chọn từng câu, Sổ câu sai hiện "Bạn chọn: ..." như lúc làm thật */
        if (q.kind === 'passage' && q.qs.every((c) => c.kind === 'mc' && typeof c.a === 'number' && (c.opts || []).length > 1)) { const sai = (u.match(/\d+/g) || []).map((x) => x - 1); L.wrong[pi + ':' + gi].x = q.qs.map((c, i) => { const s = A.qt.fresh(c); s.pick = sai.includes(i) ? (c.a + 1) % c.opts.length : c.a; return s; }); }
        if (fixed) ps.res[gi] = true;
        ps.streak = 0; ps.hearts = Math.max(1, ps.hearts - 1);
      } else if (!soft) { ps.streak++; ps.best = Math.max(ps.best, ps.streak); }
      const g = wrong ? 0 : A.xpRule('right') + (!soft && ps.streak >= 3 ? A.xpRule('combo') : 0);
      ps.xp += g;
      if (q.kind === 'write' && q.sample) { L.writing = L.writing || {}; L.writing[pi + ':' + gi] = String(q.sample); }
      /* Nhịp học: thời gian làm mỗi trang quanh mức dự kiến, dạng nghe chậm hơn một chút */
      if (A.pace && A.pace.est) {
        const e = A.pace.est.lesson(q), f = (p.key === slowK ? 1.55 : 0.85) + hash('t' + sid + pi + gi) * 0.5, t = Math.max(2, Math.round(e * f));
        /* d: thời gian cả trang (kể cả đọc giải thích), chia từ thời lượng chuẩn của phần, nhỉnh hơn chuẩn khoảng 10% */
        const share = p.mins ? p.mins * 60 * e / eAll * (1 + hash('d' + sid + pi + gi) * 0.2) : t * 1.25;
        pace.s.push({ k: 'l:' + sid + ':' + pi + ':' + gi, kd: 'l.' + q.kind, sk: p.key, t, e, ok: soft ? null : !wrong, at: opt.t + gi * 60e3, d: Math.round(Math.max(t, share)) });
      }
    }
    if (!ps.done) ps.streak = Math.min(ps.streak, 4);
    return ps.xp;
  }

  function seedLessons(S0, cid, cap, ts) {
    const main = !cid; cid = cid || A.MAIN_COURSE;
    const SS = A.sessionsOf(cid).filter((s) => s.parts && s.parts.some((p) => (p.pages || []).length));
    if (!SS.length) return 0;
    const nDone = Math.max(1, Math.min(cap || 3, SS.length - 1)), cur = SS[nDone];
    /* Phần nào dạng nghe thì đo chậm hơn, để thẻ Nhịp học có nhận xét theo dạng */
    const slowKey = ((cur || SS[0]).parts.find((p) => /listen|nghe/i.test(p.key + ' ' + p.name)) || {}).key;
    let xp = 0;
    SS.slice(0, nDone).forEach((s, i) => {
      const t = at((ts || [-12, -7, -3])[i] || -1, 19, 30);
      s.parts.forEach((p, pi) => { if ((p.pages || []).length) xp += playPart(s, s.id, pi, null, { miss: hash('m' + s.id + pi) < 0.55 ? 1 : 0, fixed: true, t, slow: slowKey }); });
      const L = store.lesson(s.id);
      L.part = s.parts.length; L.done = true; L.last = L.did = t; xp += A.xpRule('session');
      L.self = {}; (s.self || []).forEach((r, k) => { L.self[k] = hash('s' + s.id + k) < 0.75 ? 1 : 0; });
      L.notes = [];
    });
    /* Buổi đang học dở: xong phần 1; phần 2 làm hết nhưng còn câu sai, chưa đạt mốc nên phải làm lại câu sai mới mở phần 3 */
    if (cur) {
      const t = main ? Math.min(at(0, 7, 40), Date.now() - 60 * 60e3) /* mở app trước 7:40 sáng thì không ghi giờ học ở tương lai: kỳ thi vừa chọn sẽ bị coi là cũ hơn */ : at(-1, 20, 10), P = cur.parts.map((p, pi) => ({ p, pi })).filter((x) => (x.p.pages || []).length);
      if (P[0]) xp += playPart(cur, cur.id, P[0].pi, null, { miss: 1, fixed: true, t, slow: slowKey });
      if (P[1]) xp += playPart(cur, cur.id, P[1].pi, null, { miss: P[1].p.pages.length >= 5 ? 2 : 1, fixed: false, t: t + 20 * 60e3, slow: slowKey });
      const L = store.lesson(cur.id); L.part = P[1] ? P[1].pi : P[0] ? P[0].pi : 0; L.last = L.did = t; L.self = {}; L.notes = [];
      if (main) S0.lastLesson = cur.id;
    }
    return xp;
  }

  /* ---------- Luyện tập và thi thử ---------- */
  function seedPractice(S0) {
    const tests = [], P = A.PRACTICE || [];
    const pick = (sk, n) => P.filter((T) => T.skill === sk && A.examOf(T) === 'VSTEP' && A.courseOfT(T) !== 'vstep-a2').slice(0, n);
    const plan = [[pick('reading', 2), [-9, -2]], [pick('listening', 2), [-8, -3]]];
    plan.forEach(([L, ds]) => L.forEach((T, j) => {
      if (!T.qs || !T.qs.length) return;
      let right = 0;
      T.qs.forEach((q, i) => {
        const mc = !A.qIsT(q) && q.opts && typeof q.a === 'number';
        const miss = mc && hash(T.id + ':' + i) < (j ? 0.2 : 0.35);
        const pk = mc ? (miss ? (q.a + 1) % q.opts.length : q.a) : null;
        if (!miss) right++;
        if (A.recordQ) A.recordQ(T, i, !miss, pk);
      });
      const s10 = Math.round(right / T.qs.length * 20) / 2;
      tests.push({ id: T.id, title: T.title + ' (có bấm giờ)', skill: T.skill, score10: s10, date: new Date(at(ds[j], 20, 15)).toISOString() });
    }));
    const W = pick('writing', 1)[0]; if (W) tests.push({ id: W.id, title: W.title, skill: 'writing', words: (W.min || 120) + 14, date: new Date(at(-5, 21, 0)).toISOString() });
    const Sp = pick('speaking', 1)[0]; if (Sp) tests.push({ id: Sp.id, title: Sp.title, skill: 'speaking', words: 0, date: new Date(at(-4, 21, 30)).toISOString() });
    /* Một đề thi thử VSTEP đủ Nghe + Đọc, có câu sai vào sổ của Thi thử */
    const M = (A.MOCKS || []).find((T) => !T.secs && A.examOf(T) === 'VSTEP');
    if (M && A.mockItems && A.wbook) {
      const LI = A.mockItems.L(M), RI = A.mockItems.R(M), base = { src: M.id, src_t: M.title, src_o: A.MOCKS.indexOf(M) };
      let rL = 0, rR = 0;
      LI.forEach((q, i) => { const ok = hash(M.id + 'L' + i) >= 0.32; if (ok) rL++; A.wbook.note('m', M.id + ':L' + i, ok, () => Object.assign({ q: q.q, opts: q.opts, a: q.a, u: q.opts[(q.a + 1) % q.opts.length], ex: q.ex, au: q.audio || null, sk: 'Nghe', qn: i + 1, ty: 'Part ' + q.part, o: i }, base)); });
      RI.forEach((q, i) => { const ok = hash(M.id + 'R' + i) >= 0.28; if (ok) rR++; A.wbook.note('m', M.id + ':R' + i, ok, () => Object.assign({ q: q.q, opts: q.opts, a: q.a, u: q.opts[(q.a + 1) % q.opts.length], ex: q.ex, ctx: { k: 'mr', id: M.id, pass: q.pass }, sk: 'Đọc', qn: i + 1, ty: 'Passage ' + (q.pass + 1), o: 100 + i }, base)); });
      const s10 = Math.round((rL / Math.max(1, LI.length) + rR / Math.max(1, RI.length)) / 2 * 20) / 2;
      tests.push({ id: M.id, title: 'Thi thử · ' + M.title + ' (Nghe + Đọc)', skill: 'mock', score10: s10, date: new Date(at(-6, 8, 0)).toISOString() });
    }
    S0.tests = tests.sort((a, b) => (a.date < b.date ? 1 : -1));
    /* Luyện nhanh 5 phút hôm qua (hôm nay để trống cho lộ trình còn việc) */
    S0.daily = S0.daily || {}; S0.daily[key(-1)] = { r: 4, n: 5 };
    return tests.reduce((t, x) => t + (x.score10 != null ? Math.round(x.score10 * 2) * A.xpRule('practiceQ') : A.xpRule('practiceSubmit')), 0);
  }

  /* ---------- Đơn mua, module, sổ tay ---------- */
  function seedShop(S0) {
    A.account(); A.mentor(); /* khóa mẫu và Mentor mẫu, tính theo hôm nay */
    const t = at(-20, 10, 12), L = A.demoAdd().mods.map((id) => A.MODULES[id]).filter(Boolean); /* module theo cột Mua thêm của khung chọn demo */
    if (L.length) {
      const sum = L.reduce((n, M) => n + M.price, 0), het = L.length === Object.keys(A.MODULES).length && +A.MODULE_ALL ? Math.max(0, sum - A.MODULE_ALL) : 0, off = Math.max(het, L.length > 1 ? Math.round(sum * (A.MODULE_OFF || 0)) : 0); /* mức giảm mua nhiều module như ở Thanh toán (checkout.js) */
      S0.modules = {}; L.forEach((M) => { S0.modules[M.id] = t; });
      S0.orders = [{ id: 'DHDEMO1', at: t, lines: L.map((M) => ({ k: 'mod', id: M.id, name: 'Module ' + M.name, sub: 'Sở hữu vĩnh viễn', price: M.price, cid: '', course: '', months: 0, endAt: 0, renew: false })),
        sub: sum, modOff: off, promo: '', promoOff: 0, total: sum - off, pay: 'momo', ref: (A.payInfo().refPrefix || 'TT') + 'DEMO1',
        buyer: { name: S0.profile.fullName, phone: S0.profile.phone, email: S0.profile.email }, status: 'paid', demo: true }];
      S0.buyer = S0.orders[0].buyer;
    }
  }
  function seedNote(S0) {
    const VT = (A.VTOPICS || [])[0];
    if (VT) { S0.notebook = {}; VT.words.slice(0, 6).forEach((w) => { S0.notebook[w[0]] = 1; }); }
  }

  /* ---------- Hồ sơ thi, phản ánh (dùng chung với trang quản trị) ---------- */
  function seedShared(S0) {
    const P = S0.profile, exam = A.dayKey(d0(45));
    const C = (A.EXAM_CENTERS || []).find((c) => c.exam === 'VSTEP' && c.city === 'TP.HCM') || (A.EXAM_CENTERS || [])[0];
    if (C) {
      P.examDate = exam;
      const regs = readL(LS.regs).filter((r) => !r.demo);
      regs.push({ id: 'erdemo1', demo: 1, at: at(-6, 9, 5), status: 'registered', exam: 'VSTEP', center: C.id, centerName: C.name, session: '', date: exam, test: (C.tests || [''])[0], shift: 'Sáng',
        info: { fullName: P.fullName, dob: '2001-08-14', gender: 'Nữ', birthPlace: 'TP. Hồ Chí Minh', nationality: 'Việt Nam', idType: 'CCCD', idNo: '079301001234', idIssue: '2021-05-20', idPlace: 'Cục Cảnh sát QLHC về TTXH', idExpiry: '2041-08-14', phone: P.phone, email: P.email, org: 'Trường ĐH Kinh tế TP.HCM', purpose: (A.REG_PURPOSES || ['Chuẩn đầu ra tốt nghiệp'])[0], pickup: 'self' },
        photo: '', idFront: '', idBack: '', msg: 'Đã nộp hồ sơ và lệ phí cho đơn vị tổ chức. Số báo danh sẽ có khoảng 1 tuần trước ngày thi.', sbd: '', room: '', score: '', level: '', paid: true,
        hist: [{ s: 'received', at: at(-6, 9, 5), note: 'Học viên gửi hồ sơ' }, { s: 'registering', at: at(-4, 14, 20), note: 'Trung tâm cập nhật' }, { s: 'registered', at: at(-1, 16, 45), note: 'Trung tâm cập nhật' }] });
      writeL(LS.regs, regs);
    }
    const SS = A.sessionsOf(A.MAIN_COURSE), s2 = SS[1] || SS[0], g2 = s2 && s2.parts[0] && (s2.parts[0].pages || []).length > 1 ? 1 : 0; /* phản ánh mẫu phải trỏ vào hoạt động có thật */
    const reps = readL(LS.reports).filter((r) => !r.demo);
    if (s2 && s2.parts[0]) {
      const R = A.REPORT_REASONS || ['Đáp án chưa đúng', 'Giải thích chưa rõ'];
      reps.push({ id: 'rdemo1', demo: 1, at: at(-3, 20, 40), where: `Bài ${s2.no} · Phần 1 (${s2.parts[0].name}) · Hoạt động ${g2 + 1}`, key: 'VSTEP_SESSIONS', path: [SS.indexOf(s2), 'parts', 0, 'pages', g2], link: A.url.lesson(s2.id, 0), reason: R[2] || R[0], q: '', text: 'Phần giải thích hơi ngắn, em chưa hiểu vì sao loại phương án B.', status: 'new', ed: null });
      reps.push({ id: 'rdemo2', demo: 1, at: at(-8, 21, 10), where: `Bài ${SS[0].no} · Phần 1 (${SS[0].parts[0].name}) · Hoạt động 1`, key: 'VSTEP_SESSIONS', path: [0, 'parts', 0, 'pages', 0], link: A.url.lesson(SS[0].id, 0), reason: R[1] || R[0], q: '', text: 'Câu ví dụ thiếu dấu chấm cuối câu.', status: 'fixed', ed: null });
    }
    writeL(LS.reports, reps);
  }

  /* ---------- Dựng toàn bộ ---------- */
  function seed() {
    if (!A.goiCo(CAN)) { A.goiKhi(CAN, () => { seed(); if (A.reroute) A.reroute(); }); return; }
    const S0 = wipe();
    const who = A.demoWho();
    const t0 = S0.profile.target;
    Object.assign(S0.profile, { name: who.name, fullName: who.fullName, phone: who.phone, email: who.email, contactSeed: 1, target: 'B1', dailyGoal: 0 });
    const O = own();
    /* Chưa sở hữu khóa nào (demo chọn "tài khoản mới"): chỉ có họ tên và Mentor nếu có chọn (A.mentor), không tiến độ, đơn, hồ sơ thi */
    if (!O.length) { S0.profile.target = t0; /* như tài khoản vừa tạo */ moc(); store.save(); return; }
    if (O.includes('VSTEP') && (A.rule('demoAll') !== false || A.auth.who === 'demo')) S0.profile.starts = Object.assign({}, S0.profile.starts, { VSTEP: 'vstep-b1' }); /* có đủ chặng: học viên mẫu bắt đầu từ chặng A2-B1, chặng A1-A2 vẫn mở được nhưng không xếp vào lộ trình */
    S0.pace = { s: [], nudge: {} };
    /* Ngày có học: 12 ngày liền tới hôm nay (chuỗi đang giữ), trước đó học rải rác 3 tuần */
    const streakDays = Array.from({ length: 12 }, (x, i) => -11 + i), older = [-14, -15, -17, -19, -20, -22, -24, -27, -29, -32];
    const V = O.includes('VSTEP'); /* chỉ APTIS / TOEIC: mới học vài buổi gần đây, chuỗi ngày khớp số buổi (không mượn chuỗi 12 ngày của VSTEP) */
    const days = V ? older.slice().reverse().concat(streakDays) : [-2, -1, 0];
    let xp = 0;
    if (O.includes('VSTEP')) try { xp += seedLessons(S0); } catch (e) { console.warn('Dữ liệu mẫu: bài học', e); }
    /* Đủ mọi kỳ thi (RULES.demoAll): mỗi kỳ thi khác học dở chặng đầu có bài (APTIS 2 buổi xong, TOEIC 1 buổi), để không toàn 0% */
    const ownC = () => O.includes((A.findCourse(S0.course) || {}).exam); /* khóa đang chọn (store.course) phải thuộc kỳ thi đang sở hữu, không để VSTEP B1 mặc định */
    if (V && !ownC()) S0.course = A.MAIN_COURSE;
    ['APTIS', 'TOEIC'].forEach((ex, j) => { if (!O.includes(ex)) return; /* kỳ thi đang sở hữu (A.demoOwn đã bỏ kỳ thi admin tắt) */ try { const id = (A.pathOf ? A.pathOf(ex) : []).find((c) => A.sessionsOf(c).some((s) => s.parts && s.parts.some((p) => (p.pages || []).length))); if (id && !ownC()) S0.course = id; if (id) xp += seedLessons(S0, id, j ? 1 : 2, V ? (j ? [-5] : [-10, -6]) : (j ? [-1] : [-2, -1])); } catch (e) { console.warn('Dữ liệu mẫu: bài học ' + ex, e); } });
    if (O.includes('VSTEP')) try { xp += seedPractice(S0); } catch (e) { console.warn('Dữ liệu mẫu: luyện tập', e); }
    try { seedShop(S0); } catch (e) { console.warn('Dữ liệu mẫu: đơn mua', e); }
    if (V) try { seedNote(S0); } catch (e) { console.warn('Dữ liệu mẫu: sổ tay', e); }
    if (O.includes('VSTEP')) try { seedShared(S0); } catch (e) { console.warn('Dữ liệu mẫu: hồ sơ thi, phản ánh', e); }
    if (!S0.profile.examDate) S0.profile.examDate = key(45); /* chỉ APTIS, TOEIC: vẫn có ngày thi để thấy Việc hôm nay, đếm ngược (hồ sơ đăng ký thi mẫu là VSTEP) */
    /* Chia XP vào các ngày đã học; hôm nay mới học một ít (vòng mục tiêu chưa đầy) */
    const goal = A.dailyGoal(S0.profile), today = Math.round(goal * 0.6);
    const past = days.filter((n) => n < 0), per = Math.max(20, Math.round(Math.max(0, xp - today) / past.length / 5) * 5);
    S0.activity = {};
    past.forEach((n) => { S0.activity[key(n)] = per + Math.round(hash('a' + n) * 6) * 5; });
    S0.activity[key(0)] = today;
    S0.xp = Object.values(S0.activity).reduce((t, v) => t + v, 0);
    S0.streakShield = A.rule('streakShields');
    moc();
    store.save();
  }

  /* Bản đóng gói: nội dung khóa, đề tải sau (sessionsload.js), app.js hiện màn chờ, đủ gói thì gọi A.demo.dung() */
  A.demo = {
    on,
    seed,
    dung() { A.demo.can = null; if (cu()) seed(); },
    /* Gọi lúc tải trang: bật mà chưa dựng hôm nay thì dựng; tắt mà còn dữ liệu mẫu thì xóa */
    ensure() {
      const S = store.get();
      if (on()) { if (cu()) { if (!A.goiCo(CAN)) { A.demo.can = CAN; return true; } seed(); return true; } }
      else if (S.demo) { wipe(); store.save(); return true; }
      return false;
    }
  };
  /* 22/12/2026: nội dung buổi của Pre-VSTEP, VSTEP B1, APTIS A2 và 4 buổi đầu VSTEP B2 thay bằng bài trên OLMS (S.src = 'olms'). Tiến độ cũ lưu theo số thứ tự câu nên không khớp bài mới:
     xóa tiến độ của các buổi đó một lần (giữ XP, chuỗi ngày học). Đổi nội dung kiểu này lần nữa thì tăng số REV. */
  const S0 = store.get();
  if ((S0.contentRev || 0) < REV) {
    [].concat(A.VSTEP_SESSIONS || [], ...Object.values(A.COURSE_SESSIONS || {})).forEach((s) => { if (s && s.src === 'olms' && S0.lessons) delete S0.lessons[s.id]; });
    S0.contentRev = REV; if (S0.demo) S0.demo = 'cu'; store.save();
  }
  /* Buổi do công cụ OLMS cập nhật mang dấu cấu trúc r, mỗi phần một dấu (scripts/olms/cap-nhat.js): phần đổi thì chỉ xóa tiến độ phần đó, phần đổi chỗ thì tiến độ đi theo.
     Tiến độ lưu theo khóa "số phần" hoặc "số phần:câu" */
  {
    const seen = S0.sesR || {}, dau = !S0.sesR; let n = 0;
    [].concat(A.VSTEP_SESSIONS || [], ...Object.values(A.COURSE_SESSIONS || {})).forEach((s) => {
      if (!s || !s.r || seen[s.id] === s.r) return;
      const L = (S0.lessons || {})[s.id], old = seen[s.id]; seen[s.id] = s.r; n++; if (!L) return;
      if (!old) { if (!dau || /^(vb2-([1-9]|10)|va2-(3|10|11|12))$/.test(s.id)) delete S0.lessons[s.id]; return; } /* lần đầu có dấu (22/12/2026): chỉ các buổi vừa đổi phải xóa */
      const now = s.r.split('.'), to = {}; old.split('.').forEach((x, i) => { const j = now.indexOf(x); if (j >= 0) { to[i] = j; now[j] = ''; } });
      Object.keys(L).forEach((k) => {
        const v = L[k]; if (k === 'self' || !v || typeof v !== 'object' || Array.isArray(v)) return;
        L[k] = Object.keys(v).reduce((o, x) => { const m = x.match(/^(\d+)(.*)$/); if (!m) o[x] = v[x]; else if (to[m[1]] != null) o[to[m[1]] + m[2]] = v[x]; return o; }, {});
      });
      L.part = to[L.part] || 0; L.idx = 0; L.done = false;
    });
    if (n) { S0.sesR = seen; if (S0.demo) S0.demo = 'cu'; store.save(); }
  }
  A.demo.ensure();
  /* Tài khoản demo chọn khóa đang sở hữu (anh 23/12/2026: "luôn hỏi mỗi lần"). must = vừa đăng nhập demo: chưa thẻ nào được chọn sẵn, phải chọn mới vào được app (không Esc, không bấm ra ngoài,
     không Quay lại; tải lại trang thì hỏi tiếp), lối ra duy nhất là Đăng xuất. Hồ sơ có dòng Đổi mở lại khung, lúc đó đóng được.
     Thẻ "Học viên chưa mua khóa nào" (MOI) và các thẻ kỳ thi loại trừ nhau. Đổi lựa chọn thì tải lại trang, ensure() dựng lại dữ liệu mẫu (stamp có danh sách kỳ thi) */
  const MOI = 'moi';
  A.demoOwnAsk = (must) => {
    if (!A.auth || A.auth.who !== 'demo' || !A.dialog) return;
    const tx = (k) => A.uiTx(k, {}), esc = A.esc, ON = ['VSTEP', 'APTIS', 'TOEIC'].filter((x) => ((A.EXAMS || {})[x] || {}).on !== false), nhom = (x) => ON.filter((y) => A.packSame(x, y)), EX = ON.filter((x) => nhom(x)[0] === x) /* mỗi gói một thẻ: VSTEP và APTIS chung */, cur = own(), kem0 = kem();
    const MT = A.mentorModes().map((m) => m[0]), MD = Object.keys(A.MODULES || {}), DA = A.demoAdd();
    let mt = must ? [] : DA.mt.slice(), md = must ? [] : DA.mods.filter((x) => MD.includes(x)), pick = must ? [] : cur.length ? EX.filter((x) => nhom(x).some((y) => cur.includes(y))) : [MOI];
    const mau = (x) => { const c = String(((A.EXAMS || {})[x] || {}).color || ''); return /^#[0-9a-f]{3,8}$/i.test(c) ? c : 'var(--ink2)'; };
    const card = (x) => `<button type="button" class="card pad er-opt do-opt" data-doex="${x}" style="--ex:${mau(x)}" aria-pressed="${pick.includes(x)}"><span class="do-ck" aria-hidden="true">${A.icon.check(16)}</span><b>${x === MOI ? esc(tx('demoOwnMoiT')) : esc(A.packName(x))}</b><span class="muted">${esc(x === MOI ? tx('demoOwnMoi') : nhom(x).map((y) => (nhom(x).length > 1 ? y + ': ' : '') + tx('demoOwn' + y).replace(/^./, (c) => (nhom(x).length > 1 ? c.toLowerCase() : c))).join('. '))}</span></button>`;
    /* Cột Mua thêm: không bắt buộc, chọn được nhiều. Module chỉ bán kèm khóa: chọn "chưa mua khóa" thì khóa lại, giữ dấu chọn để đổi ý */
    const o1 = (k, id, ten) => `<button type="button" class="card do-kem" data-do${k}="${esc(id)}" aria-pressed="false"><span class="do-ck" aria-hidden="true">${A.icon.check(12)}</span><span>${esc(ten)}</span></button>`;
    const cot2 = `<section class="do-col" aria-labelledby="do-h2"><h3 id="do-h2">${esc(tx('demoAddT'))}</h3>${MT.length ? `<div class="do-g" role="group" aria-label="${esc(tx('demoAddMt'))}"><b class="do-gt">${esc(tx('demoAddMt'))}</b><div class="do-mt">${MT.map((k) => o1('mt', k, tx('demoAdd_' + k))).join('')}</div></div>` : ''}${MD.length ? `<div class="do-g" role="group" aria-label="${esc(tx('demoAddMd'))}"><div class="do-gh"><b class="do-gt">${esc(tx('demoAddMd'))}</b><button type="button" class="b-link" data-domall></button><span class="muted do-no" hidden>${esc(tx('demoAddNo'))}</span></div><div class="do-md">${MD.map((k) => o1('md', k, A.MODULES[k].name)).join('')}</div></div>` : ''}</section>`;
    const ve = () => { const D = document.querySelector('.dlg-do'); if (!D) return; const moi = pick.includes(MOI);
      D.querySelectorAll('[data-domt]').forEach((c) => c.setAttribute('aria-pressed', mt.includes(c.dataset.domt)));
      D.querySelectorAll('[data-domd]').forEach((c) => { c.disabled = moi; c.setAttribute('aria-pressed', !moi && md.includes(c.dataset.domd)); });
      const a = D.querySelector('[data-domall]'); if (a) { a.hidden = moi; a.textContent = md.length === MD.length ? tx('demoAddNone') : A.uiTx('demoAddAll', { n: MD.length }); }
      const p = D.querySelector('.do-no'); if (p) p.hidden = !moi; };
    const nut = () => { ve(); const ok = document.querySelector('.dlg-do [data-dlg="1"]'); if (ok) ok.disabled = !pick.length; };
    const doi1 = (L, x) => (L.includes(x) ? L.filter((y) => y !== x) : L.concat(x));
    const tg = (e) => { const c = e.target.closest && e.target.closest('.dlg-do [data-domt],.dlg-do [data-domd],.dlg-do [data-domall]');
      if (c) { if (c.disabled) return; if (c.dataset.domt) mt = doi1(mt, c.dataset.domt); else if (c.dataset.domd) md = doi1(md, c.dataset.domd); else md = md.length === MD.length ? [] : MD.slice(); return ve(); }
      const b = e.target.closest && e.target.closest('[data-doex]'); if (!b) return; const x = b.dataset.doex;
      pick = pick.includes(x) ? pick.filter((y) => y !== x) : x === MOI ? [MOI] : pick.filter((y) => y !== MOI).concat(x);
      document.querySelectorAll('.dlg-do [data-doex]').forEach((c) => c.setAttribute('aria-pressed', pick.includes(c.dataset.doex))); nut(); };
    document.addEventListener('click', tg, true);
    const hoi = A.dialog({ title: esc(tx('demoOwnT')), html: `<p class="muted do-sub">${esc(tx(must ? 'demoOwnS' : 'demoOwnS2'))}</p><div class="do-2"><section class="do-col" aria-labelledby="do-h1"><h3 id="do-h1">${esc(tx('demoCotT'))}</h3><div class="do-pick">${EX.concat(MOI).map(card).join('')}</div></section>${cot2}</div>`, ok: esc(tx('demoOwnGo')), cancel: must ? esc(tx('demoOwnOut')) : '', cancelV: 'out', cls: 'dlg-do' + (must ? ' do-must' : ''), must });
    nut(); if (must) { const f = document.querySelector('.dlg-do [data-doex]'); if (f) f.focus({ preventScroll: true }); } /* nút chính đang khóa: bàn phím bắt đầu từ thẻ đầu tiên */
    hoi.then((r) => {
      document.removeEventListener('click', tg, true);
      if (r === 'out') return A.auth.logout();
      if (r !== true || !pick.length) return; /* mở từ Hồ sơ rồi đóng: giữ lựa chọn đang có */
      const L = [].concat(...pick.filter((x) => x !== MOI).map(nhom));
      A.demoOwnSet(L.concat(L.length ? (A.demoOwnSaved() || []).filter((x) => !ON.includes(x)) : [])); /* giữ kỳ thi admin đang tắt, bật lại thì có lại */
      A.demoAddSet({ mt, mods: L.length ? md : [] });
      A.demoWaitEnd();
      /* Khung hỏi "sở hữu khóa nào" thì vào app phải đúng như vậy: đổi lựa chọn, hoặc lần trước đã mua thử thêm khóa, thì dựng lại từ đầu, bỏ cả câu trả lời tư vấn và bài làm dở */
      const S = store.get(), doi = own().join('.') !== cur.join('.') || kem() !== kem0, muaThu = must && ((S.orders || []).some((o) => !o.demo) || (S.ownedCourses || []).length || ((S.account || {}).items || []).some((x) => !x.demo));
      if (doi || muaThu) { S.demo = 'cu'; store.save(); if (A.clearStudy) A.clearStudy(); ['itts-goal', 'itts-courses-goal', 'itts-gtry'].forEach((k) => { try { localStorage.removeItem(k); } catch (e) { /* bỏ qua */ } }); }
      if (must || doi || cu()) setTimeout(() => location.reload(), 80); /* hộp thoại đóng còn lùi một mục lịch sử (dialog.js): tải lại ngay thì hai việc giẫm nhau */
    });
  };
  /* Dữ liệu mẫu chung cho cả máy: tab demo khác vừa đổi khóa thì tab này tải lại theo, kẻo nửa cũ nửa mới và ghi đè nhau */
  if (!window.ITTS_ADMIN && A.auth && A.auth.who === 'demo') window.addEventListener('storage', (e) => { if ((e.key === 'itts-demo-own' || e.key === 'itts-demo-add') && e.newValue !== e.oldValue && !A.demoWait()) setTimeout(() => location.reload(), 600); });
  if (A.demoWait && A.demoWait()) { const mo = () => { if (A.demoWait() && !document.querySelector('.dlg-do')) A.demoOwnAsk(true); }; if (document.readyState === 'complete') setTimeout(mo, 0); else window.addEventListener('load', () => setTimeout(mo, 0)); }
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-demoown]'); if (b) { e.preventDefault(); A.demoOwnAsk(false); } });
  /* Để tab mở qua đêm: quay lại tab khi đã sang ngày mới thì dựng lại và tải lại trang */
  if (!window.ITTS_ADMIN) document.addEventListener('visibilitychange', () => { if (!document.hidden && on() && cu()) { A.demo.seed(); location.reload(); } });
})(window.App);
