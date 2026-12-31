/* Ca kiểm luật tài trợ thành viên (docs/luong/afi.md), chạy như nhau trên hai máy chủ của app: Google Sheet (scripts/tai-tro-test.js) và PostgreSQL (next/scripts/kiem-tai-tro.mjs).
   may: { goi(p) gửi như app gửi, doc() mọi mã, sua(ma, o) sửa thẳng một mã, lui(khoa, n) bớt n ở cài đặt, saoLuu() có bản sao lưu chưa, quen(sdt) cấp lại mật khẩu, KEY } */
const assert = require('assert');
module.exports = async (may, TT) => {
  const eq = (a, b, m) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a === undefined ? null : a)), JSON.parse(JSON.stringify(b === undefined ? null : b)), m), SAOM = 'TN-SMVH-2026-SAOM', LINH = 'TN-VLUV-2026-CLBA', dev = (n) => 'may-thu-nghiem-' + String(n).padStart(6, '0'), DAY = 864e5;
  let n = 0, bad = 0; const chu = (o) => { const q = {}; Object.keys(o).forEach((k) => { if (o[k] !== undefined) q[k] = typeof o[k] === 'object' ? JSON.stringify(o[k]) : String(o[k]); }); return q; };
  const pub = async (act, o = {}) => may.goi(chu({ action: 'mentor_afi_' + act, ...o }));
  const ad = async (act, o = {}) => pub(act, { key: may.KEY, ...o }), must = async (act, o) => { const r = await ad(act, o); assert.ok(r.ok, act + ': ' + JSON.stringify(r.error)); return r; };
  const t = async (name, fn) => { try { await fn(); n++; console.log('  ✓ ' + name); } catch (e) { bad++; console.log('  ✗ ' + name + '\n    ' + String(e.stack).slice(0, 900)); } };
  const row = async (code) => (await may.doc()).find((g) => g.c === code), sua = (code, o) => may.sua(code, o);
  const no = (r, re) => { eq(r.ok, false, JSON.stringify(r).slice(0, 200)); if (re) assert.ok(re.test(r.error), r.error); };

  await t('Hai trường có sẵn, mỗi trường ba câu lạc bộ; Linh phụ trách hai, câu lạc bộ Tiếng Anh có hai người', async () => {
    const r = await must('admin'); eq(r.truong.map((x) => x.name), ['Đại học Văn Hiến', 'Đại học Văn Lang', 'IELTS The Tutors']); eq(r.clb.length, 7); eq(r.leads.length, 7); eq(r.pc.length, 8);
    eq(r.pc.filter((a) => a.l === 'vl-linh').length, 2); eq(r.pc.filter((a) => a.c === 'vl-c-anh').length, 2); assert.ok(!JSON.stringify(r).includes('"h":'));
  });
  await t('Quyền: việc quản trị đòi đúng mật khẩu; mã sai dạng bị trả ngay', async () => {
    for (const a of ['admin', 'lead', 'vhdel', 'bangiao', 'nhatky', 'goi', 'revoke']) { no(await pub(a), /^key$/); no(await pub(a, { key: 'sai-mat-khau' }), /^key$/); }
    no(await pub('la'), /^action$/); no(await pub('look', { code: 'ABC' }), /^code$/); no(await pub('me', { tok: 'TN-1' }), /^tok$/); no(await pub('me', { tok: 'TN-AAAA-BBBB-CCCC' }), /^tok$/); no(await pub('look', { code: 'ABCDEFGH' }), /^code$/);
  });
  await t('Trưởng nhóm chỉ thấy câu lạc bộ mình, kể cả cùng trường; số điện thoại chỉ 3 số cuối', async () => {
    const a = await pub('me', { tok: SAOM }); eq(a.clubs.map((c) => c.name), ['Câu lạc bộ tiếng Anh Sao Mai']); eq([...new Set(a.grants.map((g) => g.cl))], ['vh-c-saomai']); assert.ok(!/0900000\d{3}/.test(JSON.stringify(a))); assert.ok(!/Văn Lang|Du lịch|Trần Bảo Ngọc/.test(JSON.stringify(a)));
    const b = await pub('me', { tok: 'tn vluv 2026 clba' }); eq(b.clubs.map((c) => c.id), ['vl-c-anh', 'vl-c-tn']); eq(b.clubs[0].co, ['Dương Nhật Minh']); assert.ok(!/Hội Sinh viên|Văn Hiến/.test(JSON.stringify(b)));
    const o = b.grants.filter((g) => !g.mine); eq(o.length, 5); assert.ok(o.every((g) => /^••••\w{4}$/.test(g.c) && g.by === 'Dương Nhật Minh')); /* mã người cùng phụ trách: không thấy trọn */
  });
  await t('ITTs: trung tâm tặng học viên của mình, 100 suất, mở cả VSTEP và APTIS; tạo mã mới thì mã công khai hết dùng, nút tự mất', async () => {
    const T = TT.ITTS.tok; let m = await pub('me', { tok: T }); eq([m.clubs.map((c) => c.name), m.clubs[0].truong, m.clubs[0].full, m.progs.length, m.progs[0].cap, m.progs[0].left, m.progs[0].pct, m.progs[0].months, m.progs[0].cids, m.grants.length], [['Phòng Tư vấn'], 'IELTS The Tutors', 'IELTS The Tutors', 1, 100, 100, 100, 6, ['lt-VSTEP', 'lt-APTIS'], 0]);
    const g = (await pub('give', { tok: T, prog: 'itts', n: 1 })).grants[0].c, k = (await pub('look', { code: g })).g; eq([k.club, k.any, k.pick], ['IELTS The Tutors', true, 'all']);
    const h = await pub('hold', { code: g, phone: '0944444401' }); eq(h.ok, true); const r = await pub('act', { code: g, phone: '0944444401', dev: dev(77), ve: h.ve, name: 'Học Viên' }); eq([r.ok, r.g.cids], [true, ['lt-VSTEP', 'lt-APTIS']]);
    assert.ok((await pub('ping')).demo.includes('itts')); eq((await must('admin')).demo.some((d) => d.id === 'itts'), false); no(await ad('lead', { v: { id: 'itts-tuvan', name: 'X Y', cls: ['itts-c-tuvan', 'vh-c-saomai'], caps: { itts: 100 } } }), /công khai/);
    const V = (o) => ({ v: { id: 'itts-tuvan', name: TT.ITTS.lead, cls: ['itts-c-tuvan'], caps: { itts: 100 }, ...o } }), dot = (await must('prog', { v: { name: 'Đợt chung thử', pct: 100, cids: ['lt-VSTEP'], months: 6 } })).id; no(await ad('lead', V({ caps: { itts: 100, [dot]: 5 } })), /công khai/); await must('progdel', { id: dot });
    await must('lead', V({ on: false })); eq((await pub('ping')).demo.includes('itts'), false); await must('lead', V({})); eq((await pub('ping')).demo.includes('itts'), true); /* khóa người thì nút tự ẩn */
    const n = await must('leadtok', { id: 'itts-tuvan' }), l = n.leads.find((x) => x.id === 'itts-tuvan'); eq([l.mo, l.tok], [0, undefined]); no(await pub('me', { tok: T }), /^tok$/); m = await pub('me', { tok: n.tok }); eq([m.ok, m.progs[0].left, m.grants.length], [true, 99, 1]); eq([(await pub('ping')).demo.includes('itts'), (await pub('look', { code: g })).g.any], [false, false]);
    await must('admin'); no(await pub('me', { tok: T }), /^tok$/); /* khởi động lại không tạo lại mã cũ */
  });
  let tok2;
  await t('Một ô nhập tạo trường, câu lạc bộ, trưởng nhóm, suất; trùng số thì không tạo người thứ hai', async () => {
    let r = await must('prog', { v: { name: 'Đợt thật', pct: 100, cids: ['lt-VSTEP', 'lt-APTIS'], pick: 'one', months: 6, codeDays: 30, devs: 2 } }); const p = r.id;
    r = await must('nhanh', { v: { tname: 'Trường A', cname: 'CLB Một', name: 'Người Một', phone: '0911111111', p, n: 10 } }); tok2 = { p, tok: r.tok, id: r.id, c: r.cid, t: r.cid }; assert.ok(/^TN-/.test(r.tok)); tok2.t = r.cid && r.truong.find((x) => x.name === 'Trường A').id;
    no(await ad('nhanh', { v: { t: tok2.t, cname: 'CLB Hai', name: 'Người Một', phone: '0911111111', p, n: 5 } }), /Số này là của/); eq((await must('admin')).clb.filter((c) => c.name === 'CLB Hai').length, 0); /* lỗi thì không để lại câu lạc bộ mồ côi */
    r = await must('nhanh', { v: { t: tok2.t, cname: 'CLB Hai', l: tok2.id, p, n: 5 } }); eq(r.leads.find((l) => l.id === tok2.id).caps[p], 15); eq(r.tok, undefined); tok2.c2 = r.cid;
    no(await ad('nhanh', { v: { t: tok2.t, cname: 'clb  hai', l: tok2.id, p, n: 1 } }), /đã có/);
    const m = await pub('me', { tok: tok2.tok }); eq(m.clubs.map((c) => c.name), ['CLB Một', 'CLB Hai']); eq(m.progs[0].left, 15);
    no(await pub('give', { tok: tok2.tok, prog: p, n: 1 }), /Chọn câu lạc bộ/); r = await pub('give', { tok: tok2.tok, prog: p, clb: tok2.c, n: 3, rid: 'abcdefgh1' }); eq(r.added.length, 3); const again = await pub('give', { tok: tok2.tok, prog: p, clb: tok2.c, n: 3, rid: 'abcdefgh1' }); eq(again.added, r.added); eq(again.progs[0].left, 12);
    no(await pub('give', { tok: tok2.tok, prog: 'van-hien', clb: tok2.c, n: 1 }), /chưa được cấp/); no(await pub('give', { tok: SAOM, prog: p, n: 1 }), /chưa được cấp/);
  });
  await t('Hai người bấm cùng lúc không vượt trần người, trần câu lạc bộ, trần đợt', async () => {
    const { p, tok, c, c2 } = tok2; let R = await Promise.all(Array.from({ length: 8 }, (_, i) => pub('give', { tok, prog: p, clb: i % 2 ? c : c2, n: 3, rid: 'songsong' + i }))); eq(R.filter((r) => r.ok).length, 4); let a = await must('admin'); eq(a.progs.find((x) => x.id === p).used, 15);
    a = await must('nhanh', { v: { t: tok2.t, c, name: 'Người Hai', phone: '0922222222', p, n: 40 } }); tok2.tokB = a.tok; tok2.idB = a.id; const nC = a.grants.filter((g) => g.cl === c).length, lim = nC + 6; /* lượt nào thắng ở trên là ngẫu nhiên nên giới hạn tính theo số đang có */ await must('clb', { v: { id: c, t: tok2.t, name: 'CLB Một', caps: { [p]: lim } } });
    R = await pub('me', { tok: a.tok }); eq(R.clubs[0].left[p], 6); R = await Promise.all([0, 1].map((i) => pub('give', { tok: a.tok, prog: p, clb: c, n: 6, rid: 'gioihan0' + i }))); eq(R.filter((r) => r.ok).length, 1);
    await must('clb', { v: { id: c, t: tok2.t, name: 'CLB Một', caps: {} } }); const P = a.progs.find((x) => x.id === p); await must('prog', { v: { ...P, cap: 30 } }); R = await pub('me', { tok: a.tok }); eq(R.clubs[0].left[p], 30 - 15 - 6); await must('prog', { v: { ...P, cap: 0 } });
  });
  await t('Cùng câu lạc bộ: chỉ thu hồi, chuyển được mã mình giữ; hết hạn, thu hồi thì suất tự về', async () => {
    const { tok, tokB, c, c2, p } = tok2, a = await pub('me', { tok }), g = a.grants.find((x) => x.mine && x.cl === c), left = a.progs[0].left; no(await pub('drop', { tok: tokB, id: g.id }), /Không tìm thấy/); no(await pub('doi', { tok: tokB, ids: g.id, clb: c }), /./);
    let r = await pub('drop', { tok, id: g.id }); eq(r.progs[0].left, left + 1); const h = a.grants.find((x) => x.mine && x.cl === c && x.id !== g.id); await sua(h.c, { snap: { ...(await row(h.c)).snap, until: Date.now() - 1 } }); r = await pub('me', { tok }); eq(r.progs[0].left, left + 2);
    const k = r.grants.find((x) => x.mine && x.cl === c2); r = await pub('doi', { tok, ids: k.id, clb: c }); eq([r.ok, r.hit, r.grants.find((x) => x.id === k.id).cl], [true, 1, c]); eq(r.progs[0].left, left + 2); no(await pub('doi', { tok, ids: k.id, clb: 'vh-c-saomai' }), /Không tìm thấy/);
    no(await ad('doi', { ids: k.id, clb: 'vh-c-saomai' }), /không dành cho/); await pub('hold', { code: k.c, phone: '0933333333', cid: 'lt-VSTEP' }); no(await pub('doi', { tok, ids: k.id, clb: c2 }), /chưa ai nhận/); no(await pub('drop', { tok, id: k.id }), /quản trị/); r = await pub('goso', { tok, id: k.id }); eq(r.grants.find((x) => x.id === k.id).held, 0);
  });
  await t('Bàn giao: tổng suất không đổi, mã người cùng phụ trách không bị kéo theo, mã đã phát vẫn dùng được', async () => {
    const { id, c, p, tok } = tok2; let a = await must('admin'); const sum = (x) => x.leads.reduce((s, l) => s + (l.caps[p] || 0), 0), pc = a.pc.find((x) => x.l === id && x.c === c && !x.to), before = sum(a), B0 = a.grants.filter((g) => g.o === tok2.idB).length, cu = a.leads.find((l) => l.id === id), live = a.grants.filter((g) => g.cl === c && g.o === id && g.st === 'new').length;
    let r = await must('bangiao', { v: { a: pc.id, name: 'Người Ba', phone: '0944444444', left: 'keep' } }); eq(sum(r), before); eq(r.m, live); eq(r.grants.filter((g) => g.o === tok2.idB).length, B0); const moi = r.leads.find((l) => l.id === r.id); eq([moi.caps[p], moi.used[p]], [live, live]); eq(r.leads.find((l) => l.id === id).caps[p], cu.caps[p] - live);
    const m = await pub('me', { tok }); eq(m.clubs.map((x) => x.name), ['CLB Hai']); const g = r.grants.find((x) => x.o === r.id); no(await pub('drop', { tok, id: g.id })); const nm = await pub('me', { tok: r.tok }); assert.ok(nm.grants.some((x) => x.id === g.id && x.mine && x.by === 'Người Một'));
    const pc2 = r.pc.find((x) => x.l === id && !x.to), rest = r.leads.find((l) => l.id === id); r = await must('bangiao', { v: { a: pc2.id, l: r.id, left: 'move' } }); eq(sum(r), before); eq(r.leads.find((l) => l.id === id).caps[p] || 0, rest.used[p] - r.m); no(await pub('me', { tok }), /^ended$/);
    no(await ad('bangiao', { v: { a: pc2.id, l: id } }), /đang phụ trách/); const back = r.pc.find((x) => x.c === tok2.c2 && !x.to); r = await must('bangiao', { v: { a: back.id, l: id, left: 'back' } }); assert.ok(sum(r) <= before); eq((await pub('me', { tok })).clubs.map((x) => x.name), ['CLB Hai']); /* người cũ quay lại */
  });
  await t('Phân công hẹn ngày nghỉ; câu lạc bộ, trường ngừng; tạm khóa người; mã đã phát vẫn dùng được', async () => {
    const { id, p, tok, c2 } = tok2; let a = await must('admin'), l = a.leads.find((x) => x.id === id); const v = { id, name: l.name, phone: l.phone, cls: [c2], caps: { [p]: 20 } }, day = (d) => new Date(Date.now() + 7 * 36e5 + d * DAY).toISOString().slice(0, 10);
    await must('lead', { v: { ...v, ends: { [c2]: day(0) } } }); let r = await pub('give', { tok, prog: p, n: 1 }); assert.ok(r.ok, r.error); const code = r.grants.find((g) => g.id === r.added[0]).c; await must('lead', { v: { ...v, ends: { [c2]: day(-1) } } }); no(await pub('me', { tok }), /ended/); await must('lead', { v: { ...v, ends: { [c2]: '' } } });
    await must('clb', { v: { id: c2, t: tok2.t, name: 'CLB Hai', on: false } }); r = await pub('me', { tok }); assert.ok(r.ok && /tạm ngừng/.test(r.clubs[0].shut)); no(await pub('give', { tok, prog: p, n: 1 }), /tạm ngừng/); eq((await pub('hold', { code, phone: '0955555555', cid: 'lt-VSTEP' })).ok, true); await must('clb', { v: { id: c2, t: tok2.t, name: 'CLB Hai', on: true } });
    await must('truong', { v: { id: tok2.t, name: 'Trường A', on: false } }); no(await pub('give', { tok, prog: p, n: 1 }), /Đơn vị này/); await must('truong', { v: { id: tok2.t, name: 'Trường A', on: true } }); await must('lead', { v: { ...v, on: false } }); no(await pub('me', { tok }), /locked/); await must('lead', { v }); r = await must('leadtok', { id }); no(await pub('me', { tok }), /tok/); tok2.tok = r.tok; eq((await pub('me', { tok: r.tok })).ok, true);
    await must('lead', { v: { ...v, caps: { [p]: 1 } } }); r = await pub('me', { tok: r.tok }); eq(r.progs[0].left, 0); await must('lead', { v });
    no(await ad('truongdel', { id: tok2.t }), /còn câu lạc bộ/); no(await ad('clbdel', { id: c2 }), /đã có mã/); no(await ad('leaddel', { id }), /đã cấp mã/); no(await ad('progdel', { id: p }), /đã có mã/);
  });
  await t('Một người hai trường; đợt chỉ dành cho một trường thì chỉ hiện ở câu lạc bộ trường đó; chép suất sang đợt mới', async () => {
    const { id, p, c2 } = tok2; let r = await must('truong', { v: { name: 'Trường B' } }); const tb = r.id; r = await must('clb', { v: { t: tb, name: 'CLB B' } }); const cb = r.id; r = await must('prog', { v: { name: 'Riêng B', pct: 30, cids: ['VSTEP-B1', 'VSTEP-B2'], pick: 'all', months: 12, codeDays: 10, devs: 1, ts: [tb] } }); const pb = r.id;
    no(await ad('lead', { v: { id, name: 'Người Một', phone: '0911111111', cls: [c2], caps: { [pb]: 5 } } }), /không dành cho/); await must('lead', { v: { id, name: 'Người Một', phone: '0911111111', cls: [c2, cb], caps: { [p]: 20, [pb]: 5 } } });
    const m = await pub('me', { tok: tok2.tok }); eq([m.clubs[0].left[pb], m.clubs[1].left[pb], m.clubs[1].left[p] > 0], [undefined, 5, true]); no(await pub('give', { tok: tok2.tok, prog: pb, clb: c2, n: 1 }), /chưa được cấp/); r = await pub('give', { tok: tok2.tok, prog: pb, clb: cb, n: 2 }); tok2.g30 = r.grants.find((g) => g.id === r.added[0]).c;
    r = await must('prog', { v: { name: 'Đợt 2', pct: 100, cids: ['lt-VSTEP'], copy: p, months: 6, codeDays: 0, devs: 3 } }); eq(r.leads.find((l) => l.id === id).caps[r.id], 20); eq(r.leads.find((l) => l.id === 'vl-linh').caps[r.id], undefined); no(await ad('prog', { v: { id: p, name: 'Đợt thật', cids: ['lt-VSTEP'], ts: [tb] } }), /không bỏ ra được/);
  });
  await t('Mã demo ai cũng thấy: không ra khỏi trường demo', async () => {
    no(await ad('nhanh', { v: { t: tok2.t, c: tok2.c, l: 'vh-saomai', p: tok2.p, n: 5 } }), /ai cũng thấy/); no(await ad('leadtok', { id: 'vl-linh' }), /cố định/); no(await ad('lead', { v: { id: 'vh-saomai', name: 'Nguyễn Hoàng Nam', cls: ['vh-c-saomai', tok2.c], caps: { 'van-hien': 30 } } }), /ai cũng thấy/); no(await ad('lead', { v: { id: 'vh-saomai', name: 'Nguyễn Hoàng Nam', cls: ['vh-c-saomai'], caps: { [tok2.p]: 3 } } }), /không dành cho|ai cũng thấy/);
  });

  /* ---------- Người nhận mã ---------- */
  const fresh = async (tok = SAOM, o = {}) => { const r = await pub('give', { tok, prog: 'van-hien', n: 1, ...o }); assert.ok(r.ok, r.error); return r.grants.find((g) => g.id === r.added[0]).c; };
  await t('Kích hoạt trên web rồi sang app: vé điền sẵn số và khóa, tạo tài khoản xong mới tính là đã dùng', async () => {
    const code = await fresh(); no(await pub('hold', { code, phone: '123', cid: 'lt-VSTEP' }), /needphone/); no(await pub('hold', { code, phone: '0961111111' }), /cid/); no(await pub('hold', { code, phone: '0961111111', cid: 'lt-TOEIC' }), /cid/);
    let r = await pub('hold', { code: 'tv-' + code.toLowerCase(), phone: '+84 961 111 111', cid: 'lt-APTIS' }); const ve = r.ve; eq([r.ok, r.g.st, r.g.held, r.g.ph], [true, 'new', 1, '0961111111']);
    r = await pub('look', { code }); eq([r.g.held, r.g.tail, r.g.ph, r.g.want], [1, '111', undefined, undefined]); r = await pub('look', { code, ve }); eq([r.g.ph, r.g.want], ['0961111111', 'lt-APTIS']); eq((await pub('look', { code, ve: 'x'.repeat(32) })).g.ph, undefined);
    no(await pub('hold', { code, phone: '0962222222', cid: 'lt-VSTEP' }), /^phone$/); r = await pub('hold', { code, phone: '0961111111', cid: 'lt-VSTEP' }); assert.ok(r.ok && r.ve !== ve); eq((await pub('look', { code, ve })).g.ph, undefined); /* quay lại bằng số cũ, đổi khóa; vé cũ hết dùng */
    const r2 = await pub('hold', { code, phone: '0963333333', cid: 'lt-VSTEP', ve: r.ve }); eq([r2.ok, r2.g.tail], [true, '333']); /* sửa số gõ nhầm khi còn vé */
    no(await pub('act', { code, phone: '0962222222', pk: 'aaaa1', dev: dev(1) }), /^phone$/); r = await pub('act', { code, phone: '0963333333', pk: 'aaaa1', name: 'An', dev: dev(1), ve: r2.ve }); eq([r.ok, r.g.st, r.g.got, r.g.start > 0], [true, 'act', ['lt-VSTEP'], true]);
    no(await pub('hold', { code, phone: '0963333333', cid: 'lt-APTIS' }), /^used$/); eq((await pub('act', { code, phone: '0963333333', pk: 'aaaa1', dev: dev(1) })).g.st, 'act'); /* gọi lại không đổi gì */
    const lg = (await must('nhatky', { code })).rows.map((x) => x.viec); eq(lg, ['kich-hoat', 'giu-cho', 'giu-cho', 'giu-cho']);
  });
  await t('Hai máy cùng giành một mã: chỉ một số được giữ', async () => { const code = await fresh(), R = await Promise.all(['0971111111', '0972222222', '0973333333'].map((phone) => pub('hold', { code, phone, cid: 'lt-VSTEP' }))); eq(R.filter((r) => r.ok).length, 1); });
  await t('Giữ chỗ mà 3 ngày chưa tạo tài khoản thì nhả; đã tạo tài khoản mà chưa chọn khóa thì giữ', async () => {
    const code = await fresh(); await pub('hold', { code, phone: '0981111111', cid: 'lt-VSTEP' }); await sua(code, { held: Date.now() - 4 * DAY }); let r = await pub('look', { code }); eq([r.g.held, r.g.tail], [0, '']); r = await pub('act', { code, phone: '0982222222', pk: 'bbbb1', dev: dev(2) }); eq([r.ok, r.g.st, r.g.acc, r.g.got], [true, 'new', 1, null]);
    await sua(code, { held: Date.now() - 9 * DAY }); no(await pub('hold', { code, phone: '0983333333', cid: 'lt-VSTEP' }), /^phone$/); r = await pub('hold', { code, phone: '0982222222', cid: 'lt-APTIS' }); eq(r.ok, true); eq(r.g.acc, 1); r = await pub('act', { code, phone: '0982222222', pk: 'bbbb1', dev: dev(2) }); eq([r.g.st, r.g.got], ['act', ['lt-APTIS']]);
  });
  await t('Mật khẩu, số máy, đổi máy, trùng số, mở thẳng trên app không qua web', async () => {
    const code = await fresh(), A = { code, phone: '0991111111', cid: 'lt-VSTEP' }; eq((await pub('act', { ...A, pk: 'cccc1', dev: dev(3) })).g.st, 'act'); no(await pub('act', { ...A, pk: 'sai12', dev: dev(4) }), /^pass$/); no(await pub('act', { ...A, dev: dev(4) }), /^pass$/); eq((await row(code)).pf, 1);
    eq((await pub('act', { ...A, pk: 'cccc1', dev: dev(4) })).ok, true); eq((await pub('act', { ...A, pk: 'cccc1', dev: dev(5) })).ok, true); no(await pub('act', { ...A, pk: 'cccc1', dev: dev(6) }), /^devs$/);
    const code2 = await fresh(); no(await pub('act', { ...A, code: code2, pk: 'khac1', dev: dev(7) }), /^dup$/); no(await pub('act', { ...A, code: code2, pk: 'khac1' }), /^dev$/);
    let r = await pub('check', { codes: code + ',ZZZZZZZZ', dev: dev(4), pk: 'cccc1', phone: '0991111111' }); eq(r.st, { [code]: 'act' }); const g = await row(code); await must('resetdev', { id: g.id }); eq((await pub('check', { codes: code, dev: dev(4) })).st, { [code]: 'moved' }); eq((await pub('act', { ...A, pk: 'moi11', dev: dev(8) })).ok, true);
    await must('revoke', { id: g.id }); eq((await pub('check', { codes: code, dev: dev(8) })).st, { [code]: 'off' }); no(await pub('act', { ...A, pk: 'moi11', dev: dev(8) }), /^off$/);
  });
  await t('Mức giảm 30%: nhận trước, trả tiền sau mới mở; hoa hồng đã bỏ hẳn', async () => {
    const code = tok2.g30, B = { code, phone: '0912121212', pk: 'dddd1', dev: dev(20) }; let r = await pub('hold', { code, phone: B.phone }); eq(r.ok, true, r.error); r = await pub('act', B); eq([r.g.st, r.g.start], ['claim', 0]); r = await pub('paid', { ...B, ord: 'DH1', amt: 1000000 }); eq(r.g.st, 'act'); const g = await row(code); r = await must('recv', { id: g.id, amt: 1000000 }); eq(r.grants.find((x) => x.id === g.id).rec, 1000000);
    no(await ad('goi', { id: g.id, v: { months: 24 } }), /phần kèm theo/); await must('goi', { id: g.id, v: { add: [{ k: 'md', n: 1, gia: 120000 }] } }); for (const a of ['com', 'compay']) no(await ad(a, { id: tok2.id }));
  });
  await t('Gói có add-on: mã giữ đúng gói lúc lấy, sửa từng mã, đã nhận thì chỉ thêm, app được báo phần thêm', async () => {
    const md3 = [{ k: 'md', n: 3, gia: 320000 }], dot = async (o) => { const p = (await must('admin')).progs.find((x) => x.id === 'van-hien'); return must('prog', { v: { ...p, ...o } }); };
    await dot({ add: [] }); const a0 = await fresh(); await dot({ add: [{ k: 'md', n: 3, gia: 320000 }, { k: 'la', n: 9 }, { k: 'g1', n: 0, gia: 5 }] }); const a = await fresh(); eq([(await row(a0)).snap.add, (await row(a)).snap.add], [[], md3]); eq((await pub('look', { code: a })).g.add, md3);
    eq((await pub('me', { tok: SAOM })).progs.find((x) => x.id === 'van-hien').add, md3); let r = await must('goi', { id: (await row(a)).id, v: { months: 3, add: [{ k: 'g1', n: 2, gia: 600000 }] } }); let g = r.grants.find((x) => x.c === a); eq([g.months, g.add, g.v], [3, [{ k: 'g1', n: 2, gia: 600000 }], 1]);
    r = await pub('act', { code: a, phone: '0919191919', cid: 'lt-VSTEP', pk: 'goi11', dev: dev(50) }); eq(r.g.add, [{ k: 'g1', n: 2, gia: 600000 }]); const id = g.id; no(await ad('goi', { id, v: { months: 2, add: g.add } }), /chỉ thêm/); no(await ad('goi', { id, v: { add: [] } }), /chỉ thêm/); no(await ad('goi', { id, v: { cids: ['lt-APTIS'], add: g.add } }), /chỉ thêm/);
    await must('goi', { id, v: { months: 6, add: [{ k: 'g1', n: 3, gia: 900000 }, ...md3] } }); r = await pub('check', { codes: a + ',' + a0, dev: dev(50) }); eq([r.st, Object.keys(r.goi), r.goi[a].v, r.goi[a].months, r.goi[a].add.map((x) => x.k + x.n)], [{ [a]: 'act' }, [a], 2, 6, ['md3', 'g13']]);
    r = await dot({ add: [{ k: 'mm', n: 1, gia: 490000 }], ma: true }); assert.ok(r.ma > 0); eq((await row(a0)).snap.add, [{ k: 'mm', n: 1, gia: 490000 }]); eq((await row(a)).snap.add.length, 2); await must('revoke', { id }); no(await ad('goi', { id, v: { months: 9 } }), /thu hồi/); await dot({ add: md3, ma: true });
    eq((await must('nhatky', { code: a })).rows.filter((x) => x.viec === 'doi-goi').length, 2); no(await pub('goi', { id }), /^key$/);
  });
  await t('Đổi kỳ thi được tặng: xem trước không đổi gì, mã đã giữ hay đã dùng giữ nguyên', async () => {
    const a = await fresh(), b = await fresh(); await pub('hold', { code: b, phone: '0913131313', cid: 'lt-APTIS' }); let r = await must('exams', { v: ['VSTEP', 'TOEIC'], dry: '1' }); assert.ok(r.n > 0); eq((await row(a)).snap.cids, ['lt-VSTEP', 'lt-APTIS']); await must('exams', { v: ['VSTEP', 'TOEIC'], all: '1' }); eq((await row(a)).snap.cids, ['lt-VSTEP', 'lt-TOEIC']); eq((await row(b)).snap.cids, ['lt-VSTEP', 'lt-APTIS']); assert.ok(await may.saoLuu()); await must('exams', { v: ['VSTEP', 'APTIS'], all: '1' }); eq((await row(a)).snap.cids, ['lt-VSTEP', 'lt-APTIS']);
  });
  await t('Video cảm ơn: gửi, duyệt, xóa', async () => { no(await pub('vid', { tok: SAOM, url: 'https://a.vn/x' }), /đồng ý/); let r = await pub('vid', { tok: SAOM, url: 'https://a.vn/x', agree: '1' }); const id = r.me.vids[0].id; await must('vidset', { id: 'vh-saomai', vid: id, st: 'ok' }); no(await pub('viddel', { tok: SAOM, vid: id }), /duyệt/); });
  await t('Xóa từng trường demo: trường kia và dữ liệu thật còn nguyên; máy đã dùng thử được báo đóng khóa; tạo lại được', async () => {
    const real = (await must('admin')).grants.filter((g) => g.p === tok2.p).length, code = await fresh(); await pub('act', { code, phone: '0914141414', cid: 'lt-VSTEP', pk: 'eeee1', dev: dev(30) });
    let r = await must('vhdel', { id: 'van-hien' }); eq(r.truong.some((x) => x.id === 'van-hien'), false); eq(r.leads.some((l) => /^vh-/.test(l.id)), false); eq(r.grants.filter((g) => g.p === tok2.p).length, real); eq((await pub('me', { tok: LINH })).ok, true); no(await pub('me', { tok: SAOM }), /tok/); eq((await pub('check', { codes: code, dev: dev(30) })).st, { [code]: 'off' });
    r = await must('admin'); eq(r.demo.map((d) => d.on), [0, 1]); r = await must('vhnew', { id: 'van-hien' }); eq((await pub('me', { tok: SAOM })).ok, true); eq((await pub('ping')).demo.length, 2);
  });
  await t('Sau duyệt: không suy được mã người cùng phụ trách, dò số thì bị dừng, xóa demo không đụng dữ liệu thật, người đã nhận mức giảm không bị trưởng nhóm thu hồi', async () => {
    const o = (await pub('me', { tok: LINH })).grants.filter((g) => !g.mine); assert.ok(o.length && o.every((g) => /^x[0-9a-f]{12}$/.test(g.id)));
    const c = await fresh(); await pub('hold', { code: c, phone: '0915151515', cid: 'lt-VSTEP' }); for (let i = 0; i < 10; i++) no(await pub('hold', { code: c, phone: '09161616' + (10 + i), cid: 'lt-VSTEP' }), /^phone$/); no(await pub('hold', { code: c, phone: '0915151515', cid: 'lt-VSTEP' }), /^cham$/);
    const g = await fresh(); await pub('act', { code: g, phone: '0917171717', cid: 'lt-VSTEP', pk: 'ffff1', dev: dev(40) }); await sua(g, { snap: { ...(await row(g)).snap, pct: 50, until: Date.now() - 1 } }); no(await pub('drop', { tok: tok2.tok, id: (await row(g)).id }), /quản trị|Không tìm thấy/);
    let r = await must('nhanh', { v: { t: 'van-hien', cname: 'CLB Thật', name: 'Người Thật', phone: '0918181818', p: 'van-hien', n: 5 } }); const tk = r.tok, k = (await pub('give', { tok: tk, prog: 'van-hien', n: 1 })).added[0]; r = await must('vhdel', { id: 'van-hien' });
    eq([r.truong.some((x) => x.id === 'van-hien'), r.clb.filter((x) => x.t === 'van-hien').map((x) => x.name), r.grants.some((x) => x.id === k), r.leads.some((l) => /^vh-/.test(l.id)), r.demo[0].on], [true, ['CLB Thật'], true, false, 0]); eq((await pub('me', { tok: tk })).grants.length, 1);
  });
  await t('Dữ liệu demo chưa ai dùng dời theo ngày, đã có người dùng thì đứng yên', async () => {
    let L = await may.doc(); const moi = L.find((g) => g.mau && !g.actAt && !g.offAt && !g.ph && g.snap.until > Date.now()), used = L.find((g) => g.mau && g !== moi && !g.actAt && !g.offAt && !g.ph && g.snap.until > Date.now());
    eq((await pub('act', { code: used.c, phone: '0917171718', cid: 'lt-VSTEP', pk: 'ffff1', dev: dev(77) })).ok, true); const u = await row(used.c); await may.lui('demo_ngay', 3); await must('admin'); eq((await row(moi.c)).snap.until, moi.snap.until + 3 * DAY); eq(await row(used.c), u); L = await may.doc(); await must('admin'); eq(await may.doc(), L);
  });
  await t('Cấp lại mật khẩu cho học viên: mã của số đó nhận mật khẩu mới', async () => {
    const code = await fresh(LINH, { prog: 'van-lang', clb: 'vl-c-tn' }), A = { code, phone: '0919000111', cid: 'lt-VSTEP' }; await pub('act', { ...A, pk: 'cu111', dev: dev(60) }); no(await pub('act', { ...A, pk: 'moi22', dev: dev(61) }), /^pass$/); await may.quen('0919000111'); eq((await pub('act', { ...A, pk: 'moi22', dev: dev(61) })).ok, true);
  });
  await t('Mã trưởng nhóm không phải mật khẩu quản trị: gửi làm key ở mọi việc quản trị đều bị từ chối, dữ liệu giữ nguyên', async () => {
    const r = await must('nhanh', { v: { tname: 'Trường Khóa', cname: 'CLB Khóa', name: 'Người Khóa', phone: '0912121212', p: tok2.p, n: 5 } }), K = r.tok, sdt = '0913131313'; assert.ok(/^TN-/.test(K)); eq((await pub('me', { tok: K })).ok, true);
    const goi = (action, key) => may.goi(chu({ action, key, phone: sdt, id: r.id, code: 'X', v: {}, xem: '0', ly: 'thu', kt: 'VSTEP', thang: 1, st: 'done', on: '0' })), chup = async () => { const a = await must('admin'); return [a.truong, a.clb, a.leads, a.pc, a.progs, await may.doc()]; };
    const afi = String(TT.ADM).match(/\(([^)]+)\)/)[1].split('|').map((x) => 'afi_' + x), khac = ('admin cfg pause next callto remove finish answer credit host live roomset zoomget zoomset turnnote me issue team teamset issuedone kick ord_list ord_paid ord_off ord_back ord_lack ord_refund hoi_list hoi_del hoi_clear hoi_rplist hoi_rpset hoi_rpdel thi_list thi_idno thi_set thi_rm tk_ds tk_xem tk_khoa tk_reset tk_cap tk_mads tk_maghi bai_list bai_grade bai_del nv_toi nv_ds nv_sale nv_cho nv_luu nv_gui nv_duyet nv_rut nv_chia nv_khoa nv_mk').split(' ');
    const truoc = await chup(), hoi = await Promise.all(afi.concat(khac).map(async (x) => [x, (await goi('mentor_' + x, K)) || {}])); eq(hoi.filter(([, o]) => o.ok !== false || o.error !== 'key').map(([x, o]) => x + ': ' + JSON.stringify(o).slice(0, 80)), []); eq(await chup(), truoc);
    eq((await goi('mentor_ord_list', may.KEY)).ok, true); /* cùng việc đó, đúng mật khẩu thì vào được: bài này không đạt nhờ lỗi khác */
  });
  return { n, bad };
};
