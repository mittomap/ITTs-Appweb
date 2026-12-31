/* Mã tài trợ cho bộ kiểm app: tạo mã theo ý, xem, sửa trên máy chủ giả (may-chu-gia.js, chạy afi.gs và afi-luat.gs thật). Có một trường riêng "ĐH Kiểm Thử", không công khai mã.
   const tt = may.tt; tt.ma({ pct, cids, pick, months, add }) → mã 8 ký tự; tt.goi('look', { code }); tt.xem(ma) bản ghi trên máy chủ; tt.tat = true: mất mạng riêng phần tài trợ. */
const MA = 'Tai tro ma';
module.exports = (may) => {
  let nhom = null; const goi = (act, p) => may.post(Object.assign({ action: 'mentor_afi_' + act }, p || {})), qt = (act, p) => { const r = goi(act, Object.assign({ key: may.KEY }, p)); if (!r.ok) throw new Error(act + ': ' + r.error); return r; };
  const dong = (c) => may.sheets[MA].rows.find((r) => r[0] === 'TV-' + c), xem = (c) => { const r = dong(c); return r ? JSON.parse(r[11]) : null; };
  const dot = () => qt('prog', { v: { name: 'Đợt kiểm thử', on: true, ts: [], pct: 100, cids: ['lt-VSTEP', 'lt-APTIS'], pick: 'one', months: 6, codeDays: 30, devs: 3, cap: 0 } });
  const vao = () => { if (nhom) return nhom; const D = dot(); const A = qt('nhanh', { v: { tname: 'ĐH Kiểm Thử', cname: 'CLB Kiểm Thử', name: 'Người Kiểm Thử', phone: '0988777666', n: 400, p: D.id } }), l = A.leads.find((x) => x.name === 'Người Kiểm Thử'), c = A.clb.find((x) => x.name === 'CLB Kiểm Thử'), T = l.tok || qt('leadtok', { id: l.id }).tok, p = A.progs.find((x) => l.caps[x.id] > 0); return (nhom = { tok: T, l: l.id, c: c.id, p: p.id }); };
  const sua = (c, o) => { const g = xem(c); Object.assign(g, o); dong(c)[11] = JSON.stringify(g); return g; };
  const ma = (o) => { const N = vao(), r = goi('give', { tok: N.tok, prog: N.p, clb: N.c, n: 1 }); if (!r.ok) throw new Error('give: ' + r.error); const g = r.grants.find((x) => r.added.includes(x.id)), x = xem(g.c); sua(g.c, { p: dot().id /* mỗi mã một đợt: một số chỉ nhận một mã mỗi đợt */, snap: Object.assign({}, x.snap, { pct: 100, cids: ['lt-VSTEP'], pick: 'all', months: 6 }, o || {}) }); return g.c; };
  return { tat: false, goi, qt, xem, sua, ma, vao, thuHoi: (c) => qt('revoke', { id: xem(c).id }), doiMay: (c) => qt('resetdev', { id: xem(c).id }), suaGoi: (c, v) => { const g = xem(c); return qt('goi', { id: g.id, v: Object.assign({ cids: g.snap.cids, months: g.snap.months, add: g.snap.add || [] }, v) }); } };
};
