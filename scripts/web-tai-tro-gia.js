/* Máy chủ web giả cho bộ kiểm app: thay https://thetutors.edu.vn/api/tai-tro bằng bản nhỏ trong bộ nhớ, đúng dạng trả lời mà app đọc.
   Luật thật (trần, trùng số, phân công, quyền...) nằm ở repo itts-app-web-info, server/tai-tro.js, có bộ kiểm riêng ở đó: node scripts/tai-tro-test.js.
   const web = require('./web-tai-tro-gia')(); web.ma({ pct, cids, pick, months }) → mã 8 ký tự; web.goi('look', { code }); await web.noi(context); web.tat = true: mất mạng. */
const crypto = require('crypto');
module.exports = () => {
  const G = {}, ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', DAY = 864e5, TOK = 'TN-SMVH-2026-SAOM';
  const rand = () => 'K' + [...crypto.randomBytes(7)].map((b) => ABC[b % ABC.length]).join(''), codeOf = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^TV/, '');
  const ma = (o) => { const c = rand(); G[c] = Object.assign({ id: 'g' + c, c, club: 'CLB Tiếng Anh Sao Mai - ĐH Văn Hiến', prog: 'Đợt đầu', pct: 100, cids: ['lt-VSTEP'], pick: 'all', months: 6, until: Date.now() + 30 * DAY, max: 3, devs: [], old: [], any: false, ph: '', n: '' }, o || {}); return c; };
  const st = (g) => (g.off ? 'off' : g.actAt && (g.pct >= 100 || g.paidAt) ? 'act' : g.until && Date.now() > g.until ? 'exp' : g.actAt ? 'claim' : 'new');
  const choose = (g) => g.pick === 'one' && !g.got && g.cids.length > 1;
  const out = (g, dev, ve) => Object.assign({ code: g.c, st: st(g), any: g.any, club: g.club, prog: g.prog, note: '', pct: g.pct, cids: g.got || g.cids, pick: g.pick, got: g.got || null, months: g.months, until: g.until, held: g.held && !g.actAt ? 1 : 0, acc: g.held && !g.actAt && g.acc ? 1 : 0, tail: g.ph.slice(-3), mine: !!dev && g.devs.includes(dev), devs: g.devs.length, maxDevs: g.max, start: g.pct >= 100 ? g.actAt || 0 : g.paidAt || 0, add: g.add || [], v: g.v || 0 }, ve && g.ve === ve && !g.actAt ? { ve: 1, ph: g.ph, want: g.want || '' } : {});
  const goi = (act, p) => {
    p = p || {}; act = String(act).replace(/^mentor_afi_/, ''); if (act === 'ping') return { ok: true, afi: 2, web: 1, nhap: { ma: 1 }, vh: true, demo: ['van-hien', 'van-lang'] };
    if (act === 'me' || act === 'give') { if (p.tok !== TOK) return { ok: false, error: 'tok' }; const added = []; if (act === 'give') for (let i = 0; i < +p.n; i++) added.push(G[ma({ cids: ['lt-VSTEP', 'lt-APTIS'], pick: 'one', any: true })].id);
      const L = Object.values(G).filter((g) => g.any); return { ok: true, me: {}, clubs: [{ id: 'c1', name: 'CLB', left: { p1: 20 } }], progs: [{ id: 'p1', name: 'Đợt đầu', months: 6 }], grants: L.map((g) => ({ id: g.id, c: g.c, st: st(g), held: g.held && !g.actAt ? 1 : 0, until: g.until, mine: true })), added }; }
    const dev = p.dev || '';
    if (act === 'check') { const o = {}; String(p.codes || '').split(',').map(codeOf).forEach((c) => { const g = G[c]; if (!g) return; if (g.devs.includes(dev)) o[c] = st(g); else if (g.old.includes(dev)) o[c] = 'moved'; else if (p.pk && g.pk === p.pk && g.actAt) { if (g.devs.length < g.max) g.devs.push(dev); else o[c] = 'devs'; } }); const goi = {}; Object.keys(o).forEach((c) => { const g = G[c]; if (/^(act|claim)$/.test(o[c])) goi[c] = { v: g.v, cids: g.got || g.cids, months: g.months, add: g.add || [], start: g.pct >= 100 ? g.actAt : g.paidAt || 0 }; }); return { ok: true, st: o, goi }; }
    const g = G[codeOf(p.code)]; if (!g) return { ok: false, error: 'code' }; const R = (e) => (e ? { ok: false, error: e, g: out(g, dev, p.ve) } : { ok: true, g: out(g, dev, p.ve) }), s = st(g);
    if (act === 'look') return R(); if (s === 'off' || s === 'exp') return R(s);
    if (act === 'hold') { g.ph = p.phone; g.held = Date.now(); g.acc = 0; g.want = p.cid || (g.cids.length === 1 ? g.cids[0] : ''); g.ve = crypto.randomBytes(24).toString('base64url'); return { ok: true, ve: g.ve, g: out(g, dev, g.ve) }; }
    if (act === 'act') { const mv = g.ve && g.ve === p.ve && !g.actAt && !g.acc; if (g.ph && g.ph !== p.phone && !mv) return R('phone');
      if (!g.devs.includes(dev)) { if (g.pk && (g.pf || 0) >= 10) return R('passlock'); if (g.pk && g.pk !== p.pk) { g.pf = (g.pf || 0) + 1; return R('pass'); } if (g.devs.length >= g.max) return R('devs');
        const cid = p.cid || (!g.actAt && g.ph ? g.want : '') || ''; if (cid && !g.cids.includes(cid)) return R('cid'); g.pf = 0; g.ph = p.phone; g.n = p.name || ''; if (choose(g)) { if (!cid) { g.held = Date.now(); g.acc = 1; return R(); } g.got = [cid]; }
        g.pk = p.pk || ''; g.devs.push(dev); g.actAt = g.actAt || Date.now(); g.ve = ''; } return R(); }
    if (act === 'paid') { if (!g.devs.includes(dev)) return R('dev'); g.paidAt = g.paidAt || Date.now(); g.amt = +p.amt; return R(); }
    return { ok: false, error: 'action' };
  };
  const web = { suaGoi: (c, o) => { const g = G[codeOf(c)]; Object.assign(g, o, { v: (g.v || 0) + 1 }); }, G, ma, goi, TOK, tat: false, thuHoi: (c) => { G[codeOf(c)].off = Date.now(); }, doiMay: (c) => { const g = G[codeOf(c)]; g.old = g.old.concat(g.devs); g.devs = []; g.pk = ''; g.pf = 0; }, them: [] /* các lượt trình duyệt đã mở trang web */ };
  web.noi = async (c) => { await c.route(/^https:\/\/thetutors\.edu\.vn\//, async (r) => { const u = new URL(r.request().url()); if (web.tat) return r.abort(); if (u.pathname === '/api/tai-tro') { const p = Object.fromEntries(new URLSearchParams(r.request().postData() || '')); return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(goi(p.action, p)) }); }
    if (r.request().isNavigationRequest()) { web.them.push(u.pathname); return r.fulfill({ status: 200, contentType: 'text/html', body: '<h1>trang web giả</h1>' }); } return r.abort(); }); return c; };
  return web;
};
