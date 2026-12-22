/* Luồng [afi]: máy chủ giả cho mã dùng thử (docs/luong/afi.md, mục Mã dùng thử). A.afi.send rẽ vào đây khi mã là DEMO.... hoặc mã trưởng nhóm là TN-DEMO-....
   Mọi thứ nằm trong localStorage của máy đang thử, không gọi mạng, không đụng suất thật. Trả lời đúng khuôn của scripts/apps-script/afi.gs nên trang thành viên,
   trang trưởng nhóm, trang quản trị không cần nhánh riêng. Quyền mở thử tự đóng sau 24 giờ (A.afi.sync). Tắt: A.AFI.demo.
   Hai bộ dữ liệu:
   - 'demo': mã bấm là điền ở trang ngoài (TN-DEMO-DEMO-DEMO, TV-DEMOFREE...).
   - 'mau': chương trình mẫu trong admin (A.afiMau), tên người và số điện thoại đều là giả. Mã trưởng nhóm TN-DEMO-VHxx-xxxx, mã thành viên TV-DEMOV + 3 ký tự.
   Mã lấy ra tự nói nó thuộc bộ nào, nên quét QR ở máy khác vẫn mở được. Ngày giờ của dữ liệu có sẵn (s: 1) tự lùi theo hôm nay, để lúc nào mở cũng như đang chạy. */
(function (A) {
  if (!A.afi) return;
  const F = A.afi, AB = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', DAY = 864e5, KEY = { demo: 'itts-afi-demo', mau: 'itts-afi-mau' };
  const exam = () => ((A.examList && A.examList()) || Object.keys(A.PATHS || {}))[0] || 'VSTEP';
  const day0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return +d; };
  const rand = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => AB[b % 32]).join('');
  const prog = (o) => Object.assign({ cids: ['lt-' + exam()], pct: 100, pick: 'all', months: 6, codeDays: 30, devs: 3, cap: 0, on: true, from: '', to: '', note: '' }, o);
  const grant = (o) => Object.assign({ id: 'g' + o.c.toLowerCase(), n: '', ph: '', nt: '', sent: 0, at: Date.now(), until: 0, actAt: 0, paidAt: 0, offAt: 0, offBy: '', dev: [] }, o);

  /* Trưởng nhóm, thành viên của chương trình mẫu: [nhóm, trưởng nhóm, số điện thoại, trần], [nhóm số mấy, tên, đã lấy mấy ngày, trạng thái, ghi chú] */
  const MLEAD = [['CLB Tiếng Anh', 'Nguyễn Hoàng Nam', 20], ['Khoa Du lịch', 'Trần Bảo Ngọc', 15], ['Hội Sinh viên', 'Lê Quốc Huy', 10]];
  const MG = [[0, 'Phạm Gia Hân', 24, 'act', 'đợt 1'], [0, 'Võ Minh Khôi', 24, 'act', 'đợt 1'], [0, 'Đặng Thảo Vy', 24, 'act', 'đợt 1'], [0, 'Bùi Anh Tuấn', 24, 'act', 'đợt 1'], [0, 'Hồ Ngọc Mai', 24, 'act', 'đợt 1'], [0, '', 29, 'new', 'đợt 1'], [0, '', 28, 'new', 'đợt 1'], [0, '', 40, 'new', 'đợt 1'], [0, '', 20, 'off', 'gửi nhầm'],
    [0, 'Đỗ Quang Vinh', 6, 'act', 'đợt 2'], [0, 'Lý Kim Ngân', 6, 'act', 'đợt 2'], [0, 'Trịnh Đức Phúc', 6, 'act', 'đợt 2'], [0, '', 6, 'new', 'đợt 2'], [1, 'Mai Phương Anh', 12, 'act', 'năm nhất'], [1, 'Cao Thành Đạt', 12, 'act', 'năm nhất'], [1, 'Huỳnh Yến Nhi', 12, 'act', 'năm nhất'], [1, 'Tạ Bích Trâm', 3, 'act', ''], [1, '', 3, 'new', ''], [1, '', 3, 'new', '']];
  const code3 = (i) => AB[(i * 7 + 3) % 32] + AB[(i * 13 + 5) % 32] + AB[(i * 11 + 9) % 32];
  const seed = (w) => {
    const t0 = Date.now(), T = (n) => t0 - n * DAY;
    if (w === 'demo') return { v: 3, day: day0(), P: [prog({ id: 'A', cap: 20 }), prog({ id: 'B', pct: 50, cap: 10 })], L: [{ id: 'demo', tok: 'TNDEMODEMODEMO', caps: { A: 20, B: 10 }, on: true }],
      G: [['DEMOFREE', 'A'], ['DEMOGIAM', 'B'], ['DEMOHETH', 'A', { at: T(31), until: T(1) }], ['DEMODUNG', 'A', { actAt: T(2), ph: '0900000888', dev: ['x'] }], ['DEMOTHUH', 'A', { offAt: T(1), offBy: 'lead' }]].map(([c, p, o]) => grant(Object.assign({ c, p, l: '', s: 1, until: T(-30) }, o))) };
    return { v: 3, day: day0(), P: [prog({ id: 'mau', at: T(26) })], L: MLEAD.map(([club, name, cap], i) => ({ id: 'mau' + (i + 1), tok: 'TNDEMOVHNHOM0' + (i + 1), club, name, phone: '090000000' + (i + 1), on: true, until: '', com: '', vn: 0, vdue: '', vids: [], caps: { mau: cap } })),
      G: MG.map(([l, n, d, st, nt], i) => { const at = T(d) + i * 6e4; return grant({ c: 'DEMOV' + code3(i), p: 'mau', l: 'mau' + (l + 1), s: 1, sent: 1, n, nt, at, until: at + 30 * DAY, ph: n ? '09000001' + String(i + 10) : '', actAt: st === 'act' ? at + DAY * 0.7 : 0, dev: st === 'act' ? ['x'] : [], offAt: st === 'off' ? at + DAY : 0, offBy: st === 'off' ? 'lead' : '' }); }) };
  };
  const save = (w, D) => { try { localStorage.setItem(KEY[w], JSON.stringify(D)); } catch (e) { /* đầy */ } };
  const read = (w) => { let D = null; try { D = JSON.parse(localStorage.getItem(KEY[w]) || 'null'); } catch (e) { D = null; } if (!D || D.v !== 3) return seed(w); if (D.gone) return D;
    const n = day0() - D.day; if (n > 0) { D.G.concat(D.P).forEach((g) => { if (g.s || g.id === 'mau') ['at', 'until', 'actAt', 'paidAt', 'offAt'].forEach((k) => { if (g[k]) g[k] += n; }); }); D.day = day0(); }
    return D; };

  /* Tên hiện ra: bộ 'demo' lấy chữ sửa được trong admin; bộ 'mau' ở trang ngoài luôn kèm chữ (mẫu) để không ai hiểu nhầm là đối tác thật */
  const names = (w, D, out) => { const tag = out ? ' (mẫu)' : '';
    return w === 'demo' ? { prog: (p) => F.tx(p.id === 'A' ? 'demoProgA' : 'demoProgB'), club: () => F.tx('demoClub'), lead: () => F.tx('demoLead') }
      : { prog: (p) => (p.name || F.tx('demoOrg')) + tag, club: (l) => (l && l.club ? l.club : 'Câu lạc bộ') + tag, lead: (l) => l.name }; };
  const stOf = (D, g) => { const p = D.P.find((x) => x.id === g.p) || D.P[0]; return g.offAt ? 'off' : g.actAt && (p.pct >= 100 || g.paidAt) ? 'act' : g.until && Date.now() > g.until ? 'exp' : g.actAt ? 'claim' : 'new'; };
  const live = (D, g) => /^(new|claim|act)$/.test(stOf(D, g)), used = (D, pid, lid) => D.G.filter((g) => g.p === pid && g.l && (!lid || g.l === lid) && live(D, g)).length;
  const shut = (p) => (!p.on ? 'Chương trình đang tạm dừng cấp suất mới.' : p.from && Date.now() < Date.parse(p.from + 'T00:00:00+07:00') ? 'Chương trình chưa tới ngày bắt đầu.' : p.to && Date.now() > Date.parse(p.to + 'T23:59:59+07:00') ? 'Chương trình đã kết thúc.' : '');
  const out = (D, g, full) => { const p = D.P.find((x) => x.id === g.p) || D.P[0]; return { id: g.id, c: g.c, l: g.l, p: g.p, n: g.n, ph: full || !g.ph ? g.ph : '•••' + g.ph.slice(-3), nt: g.nt, sent: g.sent, at: g.at, st: stOf(D, g), until: g.until, actAt: g.actAt, paidAt: g.paidAt, offAt: g.offAt, pct: p.pct, months: p.months, cids: p.cids, one: false, offBy: g.offAt ? g.offBy : '', ord: '', devs: g.dev.length, maxDevs: p.devs }; };
  const no = (e, g) => (g ? { ok: false, error: e, g } : { ok: false, error: e });

  /* ---------- Thành viên ---------- */
  const worldOf = (c) => (/^DEMOV[A-HJ-NP-Z2-9]{3}$/.test(c) ? 'mau' : 'demo');
  const find = (w, D, c) => { let g = D.G.find((x) => x.c === c); if (g || D.gone) return g; /* mã lấy ở máy khác: coi như mã mới */
    const p = w === 'mau' ? 'mau' : /^DEMO[AB][A-HJ-NP-Z2-9]{3}$/.test(c) ? c[4] : ''; if (!p) return null; g = grant({ c, p, l: '', until: Date.now() + 30 * DAY }); D.G.push(g); return g; };
  const member = (w, D, g, dev) => { const p = D.P.find((x) => x.id === g.p) || D.P[0], N = names(w, D, true);
    return { code: g.c, st: stOf(D, g), club: N.club(D.L.find((l) => l.id === g.l)), prog: N.prog(p), note: p.note, pct: p.pct, cids: p.cids, pick: 'all', got: null, months: p.months, until: g.until, tail: g.ph.slice(-3), mine: !!dev && g.dev.includes(dev), devs: g.dev.length, maxDevs: p.devs, start: (p.pct >= 100 ? g.actAt : g.paidAt) || 0 }; };
  const use = (act, p) => { const c = F.codeOf(p.code), w = worldOf(c), D = read(w), g = F.demoOn() ? find(w, D, c) : null; if (!g) return no('code'); const M = () => member(w, D, g, p.dev), st = stOf(D, g);
    if (act === 'reset') { Object.assign(g, { n: '', ph: '', actAt: 0, paidAt: 0, dev: [] }); save(w, D); return { ok: true }; }
    if (act === 'look') return { ok: true, g: M() };
    if (st === 'off' || st === 'exp') return no(st, M());
    if (act === 'act') { if (g.ph && g.ph.slice(-3) !== String(p.phone || '').slice(-3)) return no('phone', M()); g.ph = String(p.phone || ''); g.n = p.name || g.n; g.actAt = g.actAt || Date.now(); if (p.dev && !g.dev.includes(p.dev)) g.dev.push(p.dev); g.s = 0; }
    if (act === 'paid' && g.actAt && !g.paidAt) g.paidAt = Date.now();
    save(w, D); return { ok: true, g: M() }; };

  /* ---------- Trưởng nhóm ---------- */
  const tokKey = (t) => String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const leadView = (w, D, l) => { const N = names(w, D, true);
    return { ok: true, now: Date.now(), batch: 10, com: null, me: { id: l.id, club: N.club(l), name: N.lead(l), until: l.until || '', vn: 0, vdue: '', vids: [] },
      progs: D.P.filter((p) => l.caps[p.id] > 0).map((p) => { const n = used(D, p.id, l.id), cap = +l.caps[p.id]; return Object.assign({}, p, { name: N.prog(p), used: n, cap, left: Math.max(0, Math.min(cap - n, p.cap && w === 'mau' ? p.cap - used(D, p.id) : cap)), shut: shut(p) }); }),
      grants: D.G.filter((g) => g.l === l.id).sort((x, y) => y.at - x.at).map((g) => out(D, g)) }; };
  const lead = (act, p) => {
    const t = tokKey(p.tok), w = t === 'TNDEMODEMODEMO' ? 'demo' : 'mau', D = read(w), l = F.demoOn() && !D.gone && D.L.find((x) => x.tok === t); if (!l) return no('tok'); if (!l.on) return no('locked');
    if (l.until && Date.now() > Date.parse(l.until + 'T23:59:59+07:00')) return no('ended');
    if (act === 'give') {
      const n = Math.floor(+p.n), V = leadView(w, D, l), q = V.progs.find((x) => x.id === p.prog); if (!q || !(n >= 1)) return no('Nhập số mã cần lấy, từ 1 trở lên.'); if (q.shut) return no(q.shut);
      if (n > q.left) return no(q.left ? 'Bạn còn ' + q.left + ' suất. Bạn giảm số mã rồi lấy lại nhé.' : 'Bạn đã dùng hết số suất của chương trình này.');
      const add = []; for (let i = 0; i < n; i++) { let c; do c = 'DEMO' + (w === 'mau' ? 'V' : q.id) + rand(3); while (D.G.some((g) => g.c === c)); const at = Date.now() + i; add.push(grant({ c, p: q.id, l: l.id, nt: String(p.note || '').slice(0, 60), at, until: q.codeDays ? at + q.codeDays * DAY : 0 })); }
      D.G = D.G.concat(add); save(w, D); return Object.assign(leadView(w, D, l), { added: add.map((g) => g.id) });
    }
    if (act === 'sent') { const ids = String(p.ids || '').split(','); D.G.forEach((g) => { if (ids.includes(g.id)) g.sent = 1; }); }
    if (act === 'drop') { const g = D.G.find((x) => x.id === p.id && x.l === l.id); if (g) { g.offAt = Date.now(); g.offBy = 'lead'; } }
    if (act === 'wipe') D.G = D.G.filter((g) => g.l !== l.id || (w === 'mau' && MG.some((x, i) => g.c === 'DEMOV' + code3(i))));
    save(w, D); return leadView(w, D, l);
  };
  A.afiDemo = (act, p) => new Promise((ok) => setTimeout(() => ok(F.isDemoTok(p.tok) ? lead(act, p) : use(act, p)), 250));

  /* ---------- Quản trị: chương trình mẫu (src/admin/afi.js) ---------- */
  const tokShow = (t) => 'TN-' + t.slice(2, 6) + '-' + t.slice(6, 10) + '-' + t.slice(10);
  const admView = () => { const D = read('mau'), N = names('mau', D, false); if (D.gone) return { ok: true, mau: true, progs: [], leads: [], grants: [], com: { on: false } };
    return { ok: true, mau: true, com: { on: false, pct: '' }, progs: D.P.map((p) => Object.assign({}, p, { name: N.prog(p), used: used(D, p.id), all: D.G.length, shut: shut(p) })),
      leads: D.L.map((l) => Object.assign({}, l, { tok: tokShow(l.tok), used: { mau: used(D, 'mau', l.id) }, all: D.G.filter((g) => g.l === l.id).length, cs: { rec: 0, got: 0, paid: 0, left: 0 } })), grants: D.G.filter((g) => g.l).sort((x, y) => y.at - x.at).map((g) => out(D, g, true)) }; };
  const admin = (act, p) => { const D = read('mau'), v = p.v, r = {}, L = (id) => D.L.find((x) => x.id === id), G = (id) => D.G.find((x) => x.id === id), newTok = () => 'TNDEMOVH' + rand(6);
    if (act === 'prog') { if (String(v.name || '').trim().length < 2) return no('Đặt tên cho chương trình.'); const q = D.P[0]; Object.keys(prog({})).concat('name').forEach((k) => { q[k] = v[k]; }); ['pct', 'months', 'codeDays', 'devs', 'cap'].forEach((k) => { q[k] = Math.max(0, Math.round(+q[k] || 0)); }); }
    else if (act === 'progdel') { save('mau', { v: 3, gone: 1 }); return admView(); }
    else if (act === 'lead') { if (String(v.club || '').trim().length < 2) return no('Nhập tên câu lạc bộ hoặc nhóm.'); if (String(v.name || '').trim().length < 2) return no('Nhập tên trưởng nhóm.');
      let l = v.id && L(v.id); if (!l) { l = { id: 'mau' + rand(4).toLowerCase(), tok: newTok(), vids: [] }; D.L.push(l); r.id = l.id; r.tok = tokShow(l.tok); } ['club', 'name', 'phone', 'on', 'until', 'com', 'vn', 'vdue'].forEach((k) => { l[k] = v[k]; }); l.caps = { mau: Math.max(0, Math.round(+v.caps.mau || 0)) }; }
    else if (act === 'leadtok') { const l = L(p.id); l.tok = newTok(); r.id = l.id; r.tok = tokShow(l.tok); }
    else if (act === 'leaddel') D.L = D.L.filter((l) => l.id !== p.id);
    else if (act === 'leadoff') D.G.forEach((g) => { if (g.l === p.id && stOf(D, g) === 'new') { g.offAt = Date.now(); g.offBy = 'admin'; } });
    else if (act === 'revoke') Object.assign(G(p.id), { offAt: Date.now(), offBy: 'admin' });
    else if (act === 'resetdev') { const g = G(p.id); g.dev = []; if (p.ph === '1') { g.ph = ''; g.n = ''; } }
    save('mau', D); return Object.assign(admView(), r); };
  A.afiMau = { key: KEY.mau, view: admView, send: (act, p) => new Promise((ok) => setTimeout(() => ok(admin(act, p || {})), 150)), show: () => { try { localStorage.removeItem(KEY.mau); } catch (e) { /* bỏ qua */ } } };
})(window.App);
