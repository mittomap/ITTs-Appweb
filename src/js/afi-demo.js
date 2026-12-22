/* Luồng [afi]: máy chủ giả cho mã demo (anh 22/12/2026: "dưới form sao chưa để mã demo, bấm vào là nhảy lên luôn"). A.afi.send rẽ vào đây khi mã là DEMO.... hoặc mã
   trưởng nhóm là TN-DEMO-DEMO-DEMO. Mọi thứ nằm trong localStorage của máy đang thử, không gọi mạng, không đụng suất thật trên máy chủ. Trả lời đúng khuôn của
   scripts/apps-script/afi.gs nên trang thành viên, trang trưởng nhóm không cần nhánh riêng. Quyền mở thử tự đóng sau 24 giờ (A.afi.sync). Tắt: A.AFI.demo.
   Mã trưởng nhóm demo lấy ra: DEMO + A (miễn phí) hoặc B (giảm 50%) + 3 ký tự, nên quét QR ở máy khác vẫn mở được. */
(function (A) {
  if (!A.afi || window.ITTS_ADMIN) return;
  const F = A.afi, KEY = 'itts-afi-demo', AB = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', DAY = 864e5;
  const read = () => { let D = null; try { D = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { D = null; } return D && D.v === 1 ? D : { v: 1, G: [], use: {}, vids: [] }; };
  const save = (D) => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { /* đầy */ } };
  const exam = () => ((A.examList && A.examList()) || Object.keys(A.PATHS || {}))[0] || 'VSTEP';
  const club = () => F.tx('demoClub');
  const PROGS = () => [{ id: 'A', name: F.tx('demoProgA'), pct: 100, cap: 20 }, { id: 'B', name: F.tx('demoProgB'), pct: 50, cap: 10 }].map((p) => Object.assign({ cids: ['lt-' + exam()], pick: 'all', months: 6, codeDays: 30, from: '', to: '', note: '', shut: '' }, p));
  /* Mã làm sẵn cho từng tình huống; mã khác khuôn DEMOA..., DEMOB... là mã trưởng nhóm demo đã lấy */
  const FIX = { DEMOFREE: ['A', 'new'], DEMOGIAM: ['B', 'new'], DEMOHETH: ['A', 'exp'], DEMODUNG: ['A', 'act'], DEMOTHUH: ['A', 'off'] };
  const member = (D, code, dev) => {
    const g = D.G.find((x) => x.c === code), fx = FIX[code], p = PROGS().find((x) => x.id === (fx ? fx[0] : code[4])); if (!p || (!fx && !g && !/^DEMO[AB][A-HJ-NP-Z2-9]{3}$/.test(code))) return null;
    const u = D.use[code] || {}, off = (g && g.offAt) || (fx && fx[1] === 'off'), until = fx && fx[1] === 'exp' ? Date.now() - DAY : (g ? g.at : Date.now()) + 30 * DAY;
    const st = off ? 'off' : fx && fx[1] === 'exp' ? 'exp' : fx && fx[1] === 'act' ? 'act' : u.at ? (p.pct >= 100 || u.paidAt ? 'act' : 'claim') : 'new';
    return { code, st, club: club(), prog: p.name, note: '', pct: p.pct, cids: p.cids, pick: 'all', got: null, months: p.months, until, tail: fx && fx[1] === 'act' ? '888' : (u.ph || '').slice(-3), mine: !!u.dev && u.dev === dev, devs: u.dev ? 1 : 0, maxDevs: 3, start: (p.pct >= 100 ? u.at : u.paidAt) || 0 };
  };
  const leader = (D) => ({ ok: true, now: Date.now(), batch: 10, com: null, me: { id: 'demo', club: club(), name: F.tx('demoLead'), until: '', vn: 0, vdue: '', vids: D.vids },
    progs: PROGS().map((p) => { const used = D.G.filter((g) => g.p === p.id && !g.offAt).length; return Object.assign(p, { used, left: Math.max(0, p.cap - used) }); }),
    grants: D.G.slice().reverse().map((g) => { const m = member(D, g.c, ''), u = D.use[g.c] || {}; return { id: g.id, c: g.c, l: 'demo', p: g.p, n: u.n || '', ph: u.ph ? '•••' + u.ph.slice(-3) : '', nt: g.nt, sent: g.sent || 0, at: g.at, st: m.st, until: m.until, actAt: u.at || 0, paidAt: u.paidAt || 0, offAt: g.offAt || 0, pct: m.pct, months: m.months, cids: m.cids, one: false, offBy: g.offAt ? 'lead' : '', ord: '', devs: 0, maxDevs: 3 }; }) });
  const lead = (act, p, D) => {
    const no = (e) => ({ ok: false, error: e });
    if (act === 'give') {
      const n = Math.floor(+p.n), q = leader(D).progs.find((x) => x.id === p.prog); if (!q || !(n >= 1)) return no('Bạn nhập số mã cần lấy, từ 1 trở lên.');
      if (n > q.left) return no(q.left ? 'Bạn còn ' + q.left + ' suất. Bạn giảm số mã rồi lấy lại nhé.' : 'Bạn đã dùng hết số suất của chương trình này.');
      const add = []; for (let i = 0; i < n; i++) { let c; do c = 'DEMO' + q.id + Array.from(crypto.getRandomValues(new Uint8Array(3)), (b) => AB[b % 32]).join(''); while (D.G.some((g) => g.c === c)); const g = { id: 'g' + c.toLowerCase(), c, p: q.id, nt: String(p.note || '').slice(0, 60), at: Date.now() }; D.G.push(g); add.push(g.id); }
      save(D); return Object.assign(leader(D), { added: add });
    }
    if (act === 'sent') { const ids = String(p.ids || '').split(','); D.G.forEach((g) => { if (ids.includes(g.id)) g.sent = 1; }); }
    if (act === 'drop') { const g = D.G.find((x) => x.id === p.id); if (g) g.offAt = Date.now(); }
    if (act === 'wipe') { D.G = []; D.vids = []; }
    save(D); return leader(D);
  };
  A.afiDemo = (act, p) => new Promise((ok) => setTimeout(() => {
    const D = read();
    if (F.isDemoTok(p.tok)) return ok(F.demoOn() ? lead(act, p, D) : { ok: false, error: 'tok' });
    const code = F.codeOf(p.code), g = F.demoOn() ? member(D, code, p.dev) : null; if (!g) return ok({ ok: false, error: 'code' });
    if (act === 'reset') { delete D.use[code]; save(D); return ok({ ok: true }); }
    if (act === 'look') return ok({ ok: true, g });
    if (g.st === 'off' || g.st === 'exp') return ok({ ok: false, error: g.st, g });
    const u = D.use[code];
    if (act === 'act') { if (g.tail && g.tail !== String(p.phone || '').slice(-3)) return ok({ ok: false, error: 'phone', g }); D.use[code] = Object.assign({ at: Date.now() }, u || {}, { ph: p.phone, n: p.name || '', dev: p.dev }); }
    if (act === 'paid' && u && !u.paidAt) u.paidAt = Date.now();
    save(D); ok({ ok: true, g: member(D, code, p.dev) });
  }, 250));
})(window.App);
