/* Tài trợ thành viên trên máy chủ Google Sheet: afi.gs, afi-luat.gs thật chạy trong máy chủ giả, kèm phần nhận dữ liệu từ web (~10 giây).
   node scripts/tai-tro-test.js . Khi đụng afi.gs, afi-luat.gs. Ca kiểm luật: tai-tro-ca.js */
const vm = require('vm'), fs = require('fs'), path = require('path'), crypto = require('crypto'), assert = require('assert');
const taoMay = require('./may-chu-gia'), ca = require('./tai-tro-ca');
const c = vm.createContext({}); vm.runInContext(fs.readFileSync(path.join(__dirname, 'apps-script/afi-luat.gs'), 'utf8'), c);
const L = c.afiLuat({ sha: (s) => crypto.createHash('sha256').update(s, 'utf8').digest('hex'), rnd: () => [...crypto.randomBytes(32)] });
const MA = 'Tai tro ma', HS = 'Tai tro ho so', NK = 'Tai tro nhat ky', cot = (m, n) => (m.sheets[n] ? m.sheets[n].rows.slice(1).map((r) => JSON.parse(r[r.length - 1])) : []);
const boc = (m) => ({ KEY: m.KEY, goi: async (p) => m.post(p), doc: async () => cot(m, MA), saoLuu: async () => !!m.sheets['Tai tro sao luu'], quen: async (s) => m.quen(s),
  sua: async (code, o) => { const r = m.sheets[MA].rows.find((x) => x[0] === 'TV-' + code); r[11] = JSON.stringify(Object.assign(JSON.parse(r[11]), o)); },
  lui: async (k, n) => { const r = m.sheets[HS].rows.find((x) => x[1] === k), o = JSON.parse(r[3]); o.x -= n; r[3] = JSON.stringify(o); } });
(async () => {
  const m = taoMay(), kq = await ca(boc(m), L); let { n, bad } = kq; const t = (ten, f) => { try { f(); n++; console.log('  ✓ ' + ten); } catch (e) { bad++; console.log('  ✗ ' + ten + '\n    ' + String(e.stack).slice(0, 700)); } };
  t('Sheet: mỗi mã, mỗi hồ sơ đúng một dòng; cột đọc bằng mắt khớp dữ liệu; tên bắt đầu bằng dấu = không thành công thức', () => {
    const G = cot(m, MA); assert.strictEqual(new Set(G.map((g) => g.c)).size, G.length); const H = m.sheets[HS].rows.slice(1).map((r) => r[0] + r[1]); assert.strictEqual(new Set(H).size, H.length);
    m.sheets[MA].rows.slice(1).forEach((r) => { const g = JSON.parse(r[11]); assert.strictEqual(r[0], 'TV-' + g.c); assert.ok(!g.offAt || r[1] === 'Đã thu hồi'); assert.strictEqual(r.length, 12); });
    const r = m.post({ action: 'mentor_afi_truong', key: m.KEY, v: { name: '=1+1' } }); assert.ok(r.ok); assert.ok(m.sheets[HS].rows.some((x) => x[2] === "'=1+1"));
  });
  t('Chưa nhận dữ liệu thì chuyển tiếp sang web; nhận xong thì app giữ, gọi lại không nhận lần hai; hỏng giữa chừng thì web được mở khóa ghi', () => {
    const nguon = { T: [], C: [], L: [], A: [], P: [], G: [], S: { exams: ['VSTEP'] }, logs: [{ luc: 1, viec: 'cu', ai: 'x' }] }; ['T', 'C', 'L', 'A', 'P'].forEach((k) => { nguon[k] = m.sheets[HS].rows.slice(1).map((r) => JSON.parse(r[3])).filter((o) => o.k === k).map((o) => o.x); }); nguon.G = cot(m, MA); nguon.so = { logs: 1 }; ['T', 'C', 'L', 'A', 'P', 'G'].forEach((k) => { nguon.so[k] = nguon[k].length; }); const nhan = (w) => w.post({ action: 'mentor_afi_nhan', key: w.KEY });
    const w = taoMay({ AFI_O_DAY: '', AFI_WEB_K: 'k'.repeat(48) }), goi = []; let xau = true; w.goiMang = (u, o) => { const p = o.payload; goi.push(p.action); const r = p.action === 'xuat' ? (p.k === 'k'.repeat(48) ? Object.assign({ ok: true }, xau ? Object.assign({}, nguon, { L: [{ id: 'a' }, { id: 'a' }] }) : nguon) : { ok: false, error: 'action' }) : p.action === 'look' ? { ok: true, tuWeb: 1 } : { ok: true }; return { getContentText: () => JSON.stringify(r) }; };
    const ma = nguon.G.find((g) => !g.offAt).c; assert.strictEqual(w.post({ action: 'mentor_afi_look', code: ma }).tuWeb, 1); assert.strictEqual(w.post({ action: 'mentor_afi_admin', key: w.KEY }).error, 'old');
    { const k = goi.length; assert.strictEqual(w.post({ action: 'mentor_afi_nhan' }).error, 'key'); assert.strictEqual(w.post({ action: 'mentor_afi_nhan', ve: 'sai' }).error, 'key'); assert.strictEqual(goi.length, k); } /* người ngoài không bấm chuyển được */
    assert.strictEqual(nhan(w).error, 'data'); assert.ok(goi.includes('thoi')); assert.strictEqual(cot(w, MA).length, 0);
    { const cu = w.goiMang; let gt = 0; w.goiMang = (u, o) => { if (o.payload.action === 'thoi') gt++; if (o.payload.action === 'xuat') return { getContentText: () => '<html>504' }; return cu(u, o); }; assert.strictEqual(nhan(w).error, 'data'); w.goiMang = (u, o) => { if (o.payload.action === 'thoi') gt++; if (o.payload.action === 'xuat') throw new Error('hết giờ'); return cu(u, o); }; assert.strictEqual(nhan(w).error, 'data'); assert.strictEqual(gt, 2);
      w.goiMang = (u, o) => (o.payload.action === 'xuat' ? { getContentText: () => JSON.stringify(Object.assign({ ok: true }, nguon, { G: [] })) } : cu(u, o)); assert.strictEqual(nhan(w).error, 'data'); w.goiMang = cu; } /* web lỗi, hết giờ, gửi thiếu: luôn báo mở khóa ghi */
    assert.strictEqual(w.post({ action: 'mentor_afi_look', code: ma }).tuWeb, 1); xau = false;
    const r = nhan(w); assert.ok(r.ok && r.web, JSON.stringify(r)); assert.strictEqual(r.so.G, nguon.G.length); assert.deepStrictEqual(cot(w, MA), nguon.G); const k = goi.length; assert.strictEqual(w.post({ action: 'mentor_afi_look', code: ma }).g.code, ma); assert.strictEqual(goi.length, k);
    assert.strictEqual(nhan(w).error, 'done'); assert.strictEqual(cot(w, NK)[0].viec, 'cu');
  });
  console.log(bad ? `LỖI: ${bad} nhóm sai` : `Tài trợ thành viên: ${n} nhóm đều đạt`); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
