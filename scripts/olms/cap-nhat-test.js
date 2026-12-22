#!/usr/bin/env node
/* Kiểm luật gộp của cap-nhat.js bằng dữ liệu giả (dưới 1 giây): node scripts/olms/cap-nhat-test.js. smoke-test.js tự gọi. */
const { merge, hash, H } = require('./cap-nhat.js');
let bad = 0; const ok = (t, c, x) => { console.log((c ? 'ok   ' : 'FAIL ') + t + (c ? '' : '  ' + JSON.stringify(x))); if (!c) bad++; };
const J = (x) => JSON.parse(JSON.stringify(x));
const q = (n, o) => ({ kind: 'mc', p: 'Câu ' + n, opts: ['a', 'b'], a: 0, ex: 'vì', ...o });
const part = (id, n, raw, o) => ({ _id: id, _raw: raw || 'r1', key: id, name: 'Grammar', title: id, mins: 5, tips: [], pages: Array.from({ length: n }, (_, i) => q(i + 1)), ...o });
const clean = ({ _id, _raw, ...p }) => p; // eslint-disable-line no-unused-vars
const G0 = [part('a', 5), part('b', 5), part('c', 5)];
const repo0 = () => ({ R: { k: [{ id: 'k1', no: 1, title: 'Một', src: 'olms', mins: 15, parts: J(G0).map(clean), self: [] }, { id: 'k2', no: 2, title: 'Hai', mins: 10, parts: [clean(part('cu', 3))], self: [['x', 'y']] }] }, P: [{ id: 'reading-olms-b1-1', title: 'Đề', qs: [q(1), q(2)] }] });
const T0 = repo0().P[0];
const moc0 = () => ({ bai: { ...Object.fromEntries(G0.map((p) => [p._id, { raw: 'r1', out: hash(p) }])), 'de:reading-olms-b1-1': { raw: H(T0), out: H(T0) } }, buoi: { 'k/1': ['a', 'b', 'c'] } });
const err = (g) => (g.a >= (g.opts || []).length ? ['đáp án ngoài phương án'] : []);
const run = (parts, o = {}) => merge({ gen: { R: { k: [{ no: 1, _so: parts.length, _trong: 0, parts: J(parts) }].concat(o.them || []) }, P: o.P || [T0] }, repo: o.repo || repo0(), moc: o.moc || moc0(), fixed: new Set(o.fixed || []), err });
const S = (r, i = 0) => r.repo.k[i];
const has = (L, re) => L.some((x) => re.test(x));

let r = run(G0); ok('OLMS không đổi: app y nguyên', !r.doi.length && !r.giu.length && JSON.stringify(r.repo.k) === JSON.stringify(repo0().R.k), [r.doi, r.giu]);
const b2 = part('b', 6, 'r2'); r = run([G0[0], b2, G0[2]]);
ok('bài đổi, chưa ai sửa tay: lấy bản mới, phần khác giữ nguyên', r.doi.length === 1 && S(r).parts[1].pages.length === 6 && JSON.stringify(S(r).parts[0]) === JSON.stringify(clean(G0[0])) && r.moc.bai.b.raw === 'r2', r.doi);
ok('dữ liệu ghi ra không lẫn mã bài của OLMS', !/_id|_raw/.test(JSON.stringify(r.repo)));
const r2 = merge({ gen: { R: { k: [{ no: 1, _so: 3, _trong: 0, parts: J([G0[0], b2, G0[2]]) }] }, P: [T0] }, repo: { R: r.repo, P: r.P }, moc: r.moc, fixed: new Set(), err });
ok('chạy lại lần nữa: không còn gì để đổi', !r2.doi.length && !r2.giu.length, [r2.doi, r2.giu]);
r = run([G0[0], part('b', 5, 'r2', { _hong: 1 }), G0[2]]); ok('bài nhập kiểu lạ: giữ bản đang có, có báo', !r.doi.length && S(r).parts.length === 3 && has(r.giu, /kiểu lạ/), r.giu);
r = run([G0[0], G0[2]], { them: [{ no: 9, _so: 3, _trong: 0, parts: [part('b', 5)] }] }); ok('bài chuyển sang buổi app không có: vẫn giữ ở buổi cũ, có báo', S(r).parts.length === 3 && has(r.giu, /vẫn giữ ở buổi cũ/), r.giu);
r = run([G0[0], G0[2]], { them: [{ no: 2, _so: 9, _trong: 6, parts: [part('b', 5)] }] }); ok('bài chuyển sang buổi đang nhập dở: vẫn giữ ở buổi cũ', S(r).parts.length === 3 && has(r.giu, /vẫn giữ ở buổi cũ/), r.giu);
let rp = repo0(); rp.R.k[0].parts[1].pages[0].a = 1; r = run([G0[0], b2, G0[2]], { repo: rp });
ok('app đã sửa đáp án bằng tay: giữ bản trong app, có báo', !r.doi.length && S(r).parts[1].pages[0].a === 1 && has(r.giu, /sửa tay/), r.giu);
r = run([G0[0], b2, G0[2]], { fixed: ['k/1/b'] }); ok('phần chỉnh theo từng trang: giữ, có báo', !r.doi.length && has(r.giu, /từng trang/), r.giu);
r = run([G0[0], part('b', 1, 'r2'), G0[2]]); ok('bản mới ngắn hẳn (đang sửa dở): giữ, có báo', S(r).parts[1].pages.length === 5 && has(r.giu, /ngắn hẳn/), r.giu);
r = run([G0[0], G0[2]]); ok('OLMS bỏ bài: app vẫn giữ đúng chỗ, có báo', S(r).parts.map((p) => p.title).join() === 'a,b,c' && has(r.giu, /đã bỏ/), r.giu);
r = run([G0[0], part('m', 4), G0[1], G0[2]]); ok('bài mới chèn giữa: thêm đúng chỗ', S(r).parts.map((p) => p.title).join() === 'a,m,b,c' && r.moc.buoi['k/1'].join() === 'a,m,b,c', r.doi);
rp = repo0(); rp.R.k[0].parts.splice(1, 1); r = run([G0[0], b2, G0[2]], { repo: rp }); ok('app đã bớt phần bằng tay: không thêm lại, có báo', S(r).parts.length === 2 && has(r.giu, /bớt phần/), r.giu);
const m = part('m', 4); m.pages[0] = q(1, { p: 'Nhìn tranh và chọn từ đúng.' }); m.pages[1] = q(2, { p: 'Nghe và chọn đáp án.' }); m.pages[2] = q(3, { a: 9 });
r = run(G0.concat(m)); ok('thiếu tranh, thiếu file nghe, sai đáp án: bỏ đúng hoạt động đó, có báo', S(r).parts[3].pages.length === 1 && r.giu.length === 3 && has(r.giu, /tranh/) && has(r.giu, /file nghe/) && has(r.giu, /ngoài phương án/), r.giu);
const moi = (n, trong) => ({ no: 2, _so: 4, _trong: trong, parts: ['x', 'y', 'z', 't'].slice(0, n).map((i) => part(i, 3)) });
r = run(G0, { them: [moi(4, 0)] }); ok('buổi mới đủ bài: thay bài cũ của app, giữ tên và bảng tự đánh giá', S(r, 1).src === 'olms' && S(r, 1).parts.length === 4 && S(r, 1).title === 'Hai' && S(r, 1).self.length === 1 && !!S(r, 1).r, r.doi);
r = run(G0, { them: [moi(2, 2)] }); ok('buổi đang nhập dở: chưa đưa lên, có báo', !r.doi.length && S(r, 1).parts[0].title === 'cu' && has(r.giu, /nhập dở/), r.giu);
r = run(G0, { them: [{ no: 9, _so: 3, _trong: 0, parts: J(G0) }] }); ok('buổi ngoài lộ trình của app: không đưa, có báo', !r.doi.length && has(r.giu, /không có buổi này/), r.giu);
r = run(G0, { P: [{ ...T0, qs: [q(1), q(5)] }] }); ok('đề luyện đổi: lấy bản mới', r.P[0].qs[1].p === 'Câu 5' && r.doi.length === 1, r.doi);
r = run(G0, { P: [] }); ok('không đọc được kho đề: giữ nguyên đề luyện', r.P.length === 1 && !r.doi.length, r.doi);
console.log(bad ? bad + ' lỗi' : 'all passed'); process.exit(bad ? 1 : 0);
