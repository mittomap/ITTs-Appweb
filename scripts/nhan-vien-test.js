/* Nhân viên theo vai trò (docs/luong/quan-tri.md mục Nhân viên): máy chủ Google Sheet giả, ca chung ở nhan-vien-ca.js. Bản PostgreSQL chạy cùng ca ở next/scripts/kiem-api.mjs.
   node scripts/nhan-vien-test.js  (~5 giây). Khi đụng nv.gs, nhan-vien.ts, quyền từng chức danh, chính sách chờ duyệt */
const may = require('./may-chu-gia')(), ca = require('./nhan-vien-ca'); let n = 0, x = 0;
const la = (t, ok, v = '') => { n++; if (!ok) { x++; console.log('  ✗ ' + t, v); } };
const goi = async (o) => { const p = {}; for (const k in o) if (o[k] !== undefined) p[k] = typeof o[k] === 'object' ? JSON.stringify(o[k]) : String(o[k]); return may.post(p); };
(async () => {
  await ca(goi, may.KEY, la);
  console.log(x ? `LỖI: ${x} trong ${n} ca sai` : `Nhân viên theo vai trò: ${n} ca đều đạt`); process.exit(x ? 1 : 0);
})().catch((e) => { console.log('LỖI', e); process.exit(1); });
