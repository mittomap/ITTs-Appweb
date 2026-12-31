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
{ const t = part('t', 4); t.pages[0] = { kind: 'order', p: 'Xếp các câu thành bài tả ảnh theo 4 bước.', items: ['A b.', 'C d.'] }; t.pages[1] = q(1, { p: 'Bạn của bạn tả tranh B. Chọn việc đúng.', audio: 'x.mp3' }); t.pages[2] = q(2, { p: 'Nhìn tranh phòng khách (mô tả ở trên).' });
  const x = run(G0.concat(t)); ok('chữ "tranh, ảnh" chỉ là loại bài, có file nghe hoặc tranh tả bằng lời: không giữ nhầm', S(x).parts[3].pages.length === 4 && !x.giu.length, x.giu); }
const moi = (n, trong) => ({ no: 2, _so: 4, _trong: trong, parts: ['x', 'y', 'z', 't'].slice(0, n).map((i) => part(i, 3)) });
r = run(G0, { them: [moi(4, 0)] }); ok('buổi mới đủ bài: thay bài cũ của app, giữ tên, bảng tự đánh giá đặt theo tên bài', S(r, 1).src === 'olms' && S(r, 1).parts.length === 4 && S(r, 1).title === 'Hai' && S(r, 1).self.length === 4 && !!S(r, 1).r, r.doi);
r = run(G0, { them: [moi(2, 2)] }); ok('buổi đang nhập dở: chưa đưa lên, có báo', !r.doi.length && S(r, 1).parts[0].title === 'cu' && has(r.giu, /nhập dở/), r.giu);
r = run(G0, { them: [{ no: 9, _so: 3, _trong: 0, parts: J(G0) }] }); ok('buổi ngoài lộ trình của app: không đưa, có báo', !r.doi.length && has(r.giu, /không có buổi này/), r.giu);
r = run(G0, { P: [{ ...T0, qs: [q(1), q(5)] }] }); ok('đề luyện đổi: lấy bản mới', r.P[0].qs[1].p === 'Câu 5' && r.doi.length === 1, r.doi);
r = run(G0, { P: [] }); ok('không đọc được kho đề: giữ nguyên đề luyện', r.P.length === 1 && !r.doi.length, r.doi);
r = merge({ gen: { R: {}, P: [T0] }, repo: repo0(), moc: moc0(), fixed: new Set(), err }); ok('tài khoản không thấy khóa: giữ nguyên cả khóa, báo tên khóa, không nói là bị xóa', !r.doi.length && has(r.giu, /không thấy đủ khóa k/) && !has(r.giu, /bỏ/), r.giu);
r = run([G0[0]]); ok('tài khoản chỉ thấy 1/3 bài của khóa: giữ nguyên cả khóa', !r.doi.length && r.giu.length === 1 && has(r.giu, /1\/3 bài/), r.giu);
r = merge({ gen: { R: { k: [{ no: 1, _so: 3, _trong: 0, parts: J(G0) }] }, P: [] }, repo: repo0(), moc: moc0(), fixed: new Set(), err }); ok('tài khoản không thấy kho đề: giữ đề luyện, có báo', !r.doi.length && r.P.length === 1 && has(r.giu, /kho đề/), r.giu);
const N3 = ['x', 'y', 'z'].map((k) => part(k, 5)); r = run(N3); ok('OLMS nhập lại cả buổi với mã mới: thay bản mới, không để trùng', S(r).parts.length === 3 && r.doi.length === 1 && has(r.doi, /nhập lại cả buổi/) && !r.giu.length && r.moc.buoi['k/1'].join() === 'x,y,z', [r.doi, r.giu]);
r = run([part('x', 5), part('y', 2)]); ok('đang nhập lại dở: giữ nguyên buổi cũ', !r.doi.length && S(r).parts.length === 3 && has(r.giu, /đang nhập lại cả buổi/), r.giu);
rp = repo0(); rp.R.k[0].parts[1].pages[0].a = 1; r = run(N3, { repo: rp }); ok('nhập lại cả buổi mà app có phần sửa tay: giữ buổi cũ', !r.doi.length && has(r.giu, /sửa tay/), r.giu);
r = run([G0[0], G0[1], part('c9', 5, 'r9', { title: 'c' })]); ok('nhập lại một bài với mã mới: thay tại chỗ, không để hai bản', S(r).parts.length === 3 && r.moc.buoi['k/1'].join() === 'a,b,c9' && !r.moc.bai.c, [r.doi, r.giu]);
r = run([part('x', 5)], { them: [{ no: 2, _so: 4, _trong: 0, parts: [part('b', 5), part('m', 5), part('n', 5), part('o', 5)] }] }); ok('buổi đang giữ nguyên: bài của buổi đó không bị buổi khác nhận thêm', S(r).parts.length === 3 && !r.repo.k[1].parts.some((p) => p.title === 'b'), r.repo.k[1].parts.map((p) => p.title));
r = merge({ gen: { R: { k: [{ no: 1, _so: 1, _an: 2, _trong: 0, parts: [part('moi', 15)] }] }, P: [T0] }, repo: repo0(), moc: { ...moc0(), buoi: { 'k/1': ['a', 'b', 'c'] } }, fixed: new Set(), err }); ok('tài khoản không thấy vài bài của buổi: giữ nguyên buổi, báo chưa được mở', !r.doi.length && (has(r.giu, /không thấy 2\/3 bài/) || has(r.giu, /không thấy đủ khóa/)), r.giu);
r = run([part('n1', 60)], { them: [moi(4, 0)] }); ok('nhập lại buổi mà số bài chưa tới nửa: giữ buổi cũ dù đủ câu', S(r).parts.length === 3 && has(r.giu, /mới có 1 bài/), [r.doi, r.giu]);
r = run([G0[0], part('b9', 6, 'r9', { title: 'b bản mới' }), G0[2]]); ok('đổi mã, đổi cả tên nhưng cùng chỗ, cùng loại: thay tại chỗ, không nhân đôi', S(r).parts.length === 3 && r.moc.buoi['k/1'].join() === 'a,b9,c', [r.doi, r.giu]);
r = run([G0[0], part('b', 6, 'r2', { _hong: 'dạng bài mới “kéo thả”' }), G0[2]]); ok('gặp dạng lạ: giữ bản đang có và báo đúng tên dạng', !r.doi.length && S(r).parts[1].pages.length === 5 && has(r.giu, /kéo thả/), r.giu);
{
  const { la, K } = require('./khung.js'), chu = (o) => ({ root: { type: 'root', children: [{ type: 'paragraph', children: [{ type: 'text', text: 'a', format: 0, ...o }] }] } }), bai = (b, o) => ({ id: 'x', title: 't', duration: '05:00', content: [b], ...o });
  const mc = { blockType: 'multipleChoice', questions: [{ question: 'a', answer: [{ answer: 'b', correctAnswer: true }], explanation: 'c' }] };
  ok('bài toàn thứ đã biết: không báo gì', !la(bai(mc)).length && !la(bai({ blockType: 'theory', title: 'a', content: { editor: JSON.stringify(chu({ format: 1 })) }, exercises: [mc] })).length, [la(bai(mc))]);
  ok('dạng bài mới: báo một dòng, đúng tên', la(bai({ blockType: 'dragToImage', points: [{ x: 1 }] })).join() === 'dạng bài mới “dragToImage”', la(bai({ blockType: 'dragToImage', points: [{ x: 1 }] })));
  ok('dạng mới nằm trong bài giảng cũng bắt được', has(la(bai({ blockType: 'theory', title: 'a', exercises: [{ blockType: 'dragToImage' }] })), /dragToImage/));
  ok('trường mới, kiểu mới: báo tên', has(la(bai({ ...mc, questions: [{ ...mc.questions[0], videoHint: 'x' }] })), /videoHint/) && has(la(bai({ blockType: 'matching', questions: [{ question: 'a', matchMode: 'image_to_text', pairs: [] }] })), /image_to_text/));
  ok('kiểu chữ mới (gạch ngang, danh sách): báo tên', has(la(bai({ blockType: 'theory', content: { editor: JSON.stringify(chu({ format: 4 })) } })), /gạch ngang/) && has(la(bai({ blockType: 'theory', content: { editor: JSON.stringify({ root: { type: 'root', children: [{ type: 'list', listType: 'bullet', children: [] }] } }) } })), /list/));
  ok('bài có video: báo, không lặng lẽ bỏ', has(la(bai(mc, { videoUrl: 'https://x' })), /videoUrl/) && !!K.chua['bài › videoUrl']);
}
/* Chỉ đọc OLMS: mọi lệnh gọi mạng nằm ở goi.sh, goi.sh từ chối mọi thứ ngoài đăng nhập và đọc bài học (từ chối trước khi gọi mạng) */
{ /* lời giải, bài mẫu, mẹo soạn thêm (loi-giai.json) */
  const L = require('./loi-giai.js'), D = require('./loi-giai.json');
  const [k, ex] = Object.entries(D.ex).find(([x]) => x.startsWith('aptis-a2ft|') && x.endsWith('|hi')), chu = k.split('|')[1];
  const mau = (o) => ({ 'aptis-a2ft': [{ no: 1, parts: [{ key: 'x', tips: [], pages: [{ kind: 'passage', qs: [{ kind: 'fill', s: chu.replace(/ 1 /, ' {{1}} '), blanks: [['Hi', []]], ...o }] }] }] }] });
  const thu = (o) => { const R = mau(o); L.gan(R, () => {}); return R['aptis-a2ft'][0].parts[0].pages[0].qs[0].ex; };
  ok('lời giải soạn thêm: câu trống hoặc chỉ chép đáp án thì gắn', thu({}) === ex && thu({ ex: 'Hi.' }) === ex, thu({}));
  ok('lời giải soạn thêm: OLMS đã viết lời giải thật thì giữ của OLMS', thu({ ex: 'Câu chào thân mật khi gặp bạn bè hằng ngày.' }) === 'Câu chào thân mật khi gặp bạn bè hằng ngày.');
  ok('lời giải soạn thêm: đáp án đổi thì không gắn lời giải cũ', !thu({ blanks: [['Bye', []]] }));
  const [ma, M] = Object.entries(D.meo)[0], [c, no, key] = ma.split('/'), cu = Object.keys(M)[0], R = { [c]: [{ no: +no, parts: [{ key, tips: [cu, 'Mẹo khác'], pages: [] }] }] }; L.gan(R, () => {});
  ok('mẹo lộ đáp án: thay đúng mẹo đó, giữ mẹo khác', R[c][0].parts[0].tips.join('|') === [M[cu], 'Mẹo khác'].join('|'), R[c][0].parts[0].tips);
  ok('loi-giai.json: lời giải không dài quá 220 ký tự', !Object.values(D.ex).some((x) => x.length > 220));
}
{
  const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
  const goi = path.join(__dirname, 'goi.sh'), src = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter((x) => !/^\s*(#|\/\/)/.test(x)).join('\n');
  const net = fs.readdirSync(__dirname).filter((f) => /\.(sh|js)$/.test(f) && !['goi.sh', 'cap-nhat-test.js'].includes(f) && /\b(curl|wget|axios|XMLHttpRequest)\b|\bfetch\s*\(|require\(['"](?:node:)?(?:https?|net|tls)['"]\)|\/dev\/tcp/.test(src(f)));
  ok('chỉ goi.sh được gọi mạng', !net.length, net);
  const g = src('goi.sh'); ok('goi.sh: không có lệnh ghi, sửa, xóa', !/\b(POST|PUT|PATCH|DELETE)\b|--upload-file|\s-T\s|--next|_method/i.test(g) && (g.match(/\/api\//g) || []).length === 4 && (g.match(/--request/g) || []).length === (g.match(/--request GET/g) || []).length && !/ -K |--config/.test(g));
  { const f = path.join(require('os').tmpdir(), 'ck-thu-' + process.pid); fs.writeFileSync(f, 'abc"\nrequest = "DELETE"\n'); const st = spawnSync('bash', [goi, 'doc', 'online_lessons', '-', 'limit=1'], { env: { PATH: process.env.PATH, OLMS_COOKIE_CFG: f } }).status; fs.unlinkSync(f); ok('goi.sh từ chối file mã đăng nhập có chèn lệnh', st === 9, st); }
  ok('workflow không tự gọi OLMS', !/curl|wget/.test(fs.readFileSync(path.join(__dirname, '../../.github/workflows/olms.yml'), 'utf8')));
  const chan = [['xoa'], ['tep', '../users', '-x'], ['tep', 'a?b', '/tmp/x'], ['tep', '..%2Fusers', '/tmp/x'], ['doc', 'personal-vocab', '-'], ['doc', 'vocab-progress', '-'], ['doc', 'users', '-'], ['doc', 'orders', '-'], ['doc', 'student_profiles', '-'], ['doc', 'admins', '-'], ['doc', 'media/../users', '-'], ['doc', 'online_lessons/1', '-'], ['doc', 'online_lessons', '-', '_method=DELETE'], ['doc', 'online_lessons', '-', '--request=DELETE'], ['doc', 'online_lessons', '-XDELETE'], ['doc', 'online_lessons', '-', 'depth=5'], ['doc', 'online_lessons', '-', 'sort=-password'], ['doc', 'online_lessons', '-', 'limit=1\n--request\nDELETE'], ['doc', 'online_lessons', '-', 'where[id][in]=1'], ['dang-nhap', 'x'], []];
  const lot = chan.filter((a) => spawnSync('bash', [goi, ...a], { env: { PATH: process.env.PATH, OLMS_COOKIE_CFG: '/dev/null' }, input: '' }).status !== 9); ok(`goi.sh chặn ${chan.length} kiểu gọi ngoài phạm vi`, !lot.length, lot);
}
{ /* bài đang có trong app: trang dặn nghe thì phải có nút nghe ngay trên màn, không có trang đệm chỉ để nghe giám khảo (người duyệt 24/12/2026) */
  const fs = require('fs'), path = require('path'), vm = require('vm'), dir = path.join(__dirname, '../../src/js/data'), thieu = [], dem = [];
  fs.readdirSync(dir).filter((f) => /^sessions-aptis-b[12]ft\.js$/.test(f)).forEach((f) => { const w = { App: {} }; w.window = w; vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), w); const C = w.App.COURSE_SESSIONS;
    Object.keys(C).forEach((c) => C[c].forEach((s) => s.parts.forEach((p, j) => { let co = false; p.pages.forEach((g, i) => { if (/^https?:/.test(g.audio || '')) co = true; const o = [c, s.no, j + 1, i + 1].join('/');
      if (co && !g.audio && ['passage', 'order', 'match'].includes(g.kind) && (g.kind !== 'passage' || ((g.qs || []).length && !g.qs.some((q) => q.audio))) && /(?:^|\n)Nghe (?:lại|và)/.test(g.p || '')) thieu.push(o);
      if (/^\P{L}*Nghe giám khảo hỏi/u.test(g.title || '') && (p.pages[i + 1] || {}).kind === 'speak' && !p.pages[i + 1].audio) dem.push(o); }); }))); });
  ok('trang dặn "Nghe lại", "Nghe và…" đều có nút nghe', !thieu.length, thieu); ok('câu hỏi của giám khảo nghe ngay ở câu nói, không có trang đệm', !dem.length, dem);
}
{ /* ảnh, file nghe đã nén (tep.js): địa chỉ nào trong bài cũng có tệp, có trong sổ, và đổi về địa chỉ OLMS được */
  const fs = require('fs'), path = require('path'), T = require('./tep.js'), R0 = path.join(__dirname, '../..'), D = path.join(R0, 'src/js/data'), L = new Set();
  fs.readdirSync(D).filter((f) => f.endsWith('.js')).forEach((f) => [...fs.readFileSync(path.join(D, f), 'utf8').matchAll(/"(assets\/olms\/[^"]+)"/g)].forEach((m) => L.add(m[1])));
  const thieu = [...L].filter((x) => !fs.existsSync(path.join(R0, x))), la = T.goc([...L]).filter((x) => !x.startsWith('https://olms.')); ok(`${L.size} ảnh, file nghe: đủ tệp, đủ sổ`, L.size > 0 && !thieu.length && !la.length, [...thieu.slice(0, 3), ...la.slice(0, 3)]);
  const m = [...L][0]; ok('địa chỉ OLMS đổi sang tệp trong app rồi đổi lại đúng như cũ', T.xuong(JSON.stringify(T.goc([m]))) === JSON.stringify([m]) && T.xuong('"https://olms.ieltsthetutors.edu.vn/api/media/file/chua-co.mp3"').includes('https://'));
}
{ /* hai kho luyện thêm: Bộ sưu tập từ vựng, Nghe chép chính tả (kho.js) */
  const K = require('./kho.js'), id = (n) => String(n).repeat(8) + '-x';
  const tho = { T: [{ id: id(2), name: 'travel', level: 'B1', thumbnail: 'h', words: ['w1', 'w1', 'w9', 'w2'] }, { id: id(1), name: 'Higher ducation', level: 'A1', words: ['w1'] }],
    W: [{ id: 'w1', word: 'trip ', type: 'n', 'meaning-vn': 'chuyến đi', level: 'A2', synonyms: ['w2'], image: 'nho' }, { id: 'w2', word: 'set off', type: 'phr_v', 'meaning-vn': 'khởi hành', image: 'h' }],
    D: [{ id: id(4), title: 'Giao tiếp | Taxi: To the Airport', createdAt: '2', sentences: [{ text: 'Hello.', audio: 'a', scriptTranslate: { text: 'Xin chào.' }, vocabulary: ['w1'] }, { text: ' ' }] }, { id: id(3), title: 'My Dog', createdAt: '1', sentences: [{ text: 'Hi.' }] }],
    M: [{ id: 'h', url: '/api/media/file/h.png', filesize: 9000 }, { id: 'nho', url: '/api/media/file/n.png', filesize: 2145 }, { id: 'a', url: '/api/media/file/a.mp3', filesize: 900 }] };
  const R = K.chuyen(tho), [t1, t2] = R.VTOPICS, [c1, c2] = R.CHEP;
  ok('kho từ vựng: xếp theo trình độ, sửa tên gõ sai, bỏ từ trùng và từ không còn, hình trắng coi như chưa có', t1.name === 'Higher education' && t2.name === 'Travel' && t2.words.length === 2 && t2.words[0][0] === 'trip' && t2.words[0][3] === '' && t2.words[0][8] === 'set off' && t2.words[1][1] === 'phr v' && /h\.png$/.test(t2.words[1][3]), R.VTOPICS);
  ok('kho nghe chép: bài nhập trước đứng trước, tách tình huống, bỏ câu trống, có file nghe, bản dịch, từ mới', c1.nhom === 'story' && c2.nhom === 'talk' && c2.canh === 'Taxi' && c2.title === 'To the Airport' && c2.s.length === 1 && /a\.mp3$/.test(c2.s[0][1]) && c2.s[0][2] === 'Xin chào.' && c2.s[0][3] === 'trip: chuyến đi', R.CHEP);
  const cu = Array.from({ length: 10 }, (_, i) => ({ id: 'x' + i, name: 'T' + i, src: 'olms' }));
  ok('kho tụt hẳn số mục: dừng, không ghi đè', !!K.so('VTOPICS', cu, cu.slice(0, 7)).dung && !K.so('VTOPICS', cu, cu.slice(0, 9)).dung && K.so('VTOPICS', cu, cu).n === 0);
  const that = ['VTOPICS', 'CHEP'].map((k) => K.doc(k, require('path').join(__dirname, '../..'))), trung = that.flatMap(K.trungMa), demo = that.flat().filter((x) => x.src !== 'olms').map((x) => x.id), thieu = that[1].filter((x) => x.s.some((c) => !c[1])).map((x) => x.title);
  ok(`kho trong app: ${that[0].length} topic, ${that[1].length} bài chép, mã không trùng, không còn bài demo, câu nào cũng có file nghe`, that[0].length > 400 && that[1].length > 200 && !trung.length && !demo.length && !thieu.length, [trung, demo, thieu]);
}
{ /* 50 đề APTIS đủ Core và Đọc Part 4 (bo-sung.js ghép từ aptis-bo-sung.json), lần kéo OLMS không được làm rơi; 29/12/2026 */
  const fs = require('fs'), path = require('path'), vm = require('vm'), w = { App: {} }; w.window = w; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../../src/js/data/mock-olms-aptis.js'), 'utf8'), w);
  const M = w.App.MOCKS, hong = [], het = M.map((t) => { const [c, r] = t.secs, loi = (x) => hong.push(t.no + ': ' + x), V = c.parts.slice(1).flatMap((p) => p.qs || [p.q]);
    if (c.k !== 'core' || c.mins !== 25 || c.parts.length !== 6 || c.parts[0].qs.length !== 25) loi('Core');
    if (V.length !== 5 || V.some((q) => q.items.length !== 5 || q.items.some((x) => x[1] == null))) loi('từ vựng');
    const p4 = r.parts[3]; if (r.k !== 'reading' || r.mins !== 35 || r.thieu || !p4 || p4.text.length !== 8 || !p4.text.every((x, i) => x.startsWith(`Paragraph ${i}: `))) loi('Đọc Part 4');
    return JSON.stringify(p4 && p4.text); });
  ok(`${M.length} đề APTIS đủ Core 50 câu và Đọc Part 4, không đề nào trùng bài đọc`, M.length === 50 && !hong.length && new Set(het).size === 50, hong.slice(0, 5));
}
{ /* Chặng VSTEP B1 → B2 dừng ở Bài 30 (anh yêu cầu 29/12/2026): OLMS có nhập Buổi 31 trở đi, lượt kéo mỗi sáng cũng không dựng lại; nội dung OLMS vào đúng tốc độ Nhanh */
  const fs = require('fs'), path = require('path'), vm = require('vm'), goc = path.join(__dirname, '../..'), w = { App: { COURSE_SESSIONS: {} } }; w.window = w; vm.createContext(w);
  ['a2ft', 'b1ft', 'b2ft'].forEach((k) => vm.runInContext(fs.readFileSync(path.join(goc, `src/js/data/sessions-vstep-${k}.js`), 'utf8'), w));
  const c = fs.readFileSync(path.join(__dirname, 'chuyen.js'), 'utf8'), C = w.App.COURSE_SESSIONS, L = [C['vstep-a2ft'], w.App.VSTEP_SESSIONS, C['vstep-b2ft']].map((x) => x.length);
  ok('VSTEP Nhanh đủ 24, 27, 30 bài, Bài 31 trở đi của chặng B2 không quay lại', L.join() === '24,27,30' && C['vstep-b2ft'].every((x) => x.no <= 30) && /TOI = \{ 'vstep-b2ft': 30 \}/.test(c) && /if \(TOI\[c\] &&/.test(c) && ['a2', 'b1', 'b2'].every((k) => c.includes(`${k === 'a2' ? 'pre vstep' : k + ' vstep'}': 'vstep-${k}ft'`)), L);
}
/* Câu viết đếm được số thứ phải viết (docs/10 mục 90, 31/12/2026): luật ở it-nhat.js và bài đang có trong app phải khớp, để lượt kéo OLMS sau không hạ lại 2 từ, 1 số */
{ const fs = require('fs'), path = require('path'), vm = require('vm'), itNhat = require('./it-nhat.js'), D = path.join(__dirname, '../../src/js/data/'), w = { App: {} }; w.window = w; vm.createContext(w); const thap = [];
  ['vstep-a2ft', 'vstep-b1ft', 'vstep-b2ft', 'aptis-a2ft', 'aptis-b1ft', 'aptis-b2ft'].forEach((c) => { vm.runInContext(fs.readFileSync(D + `sessions-${c}.js`, 'utf8'), w); (c === 'vstep-b1ft' ? w.App.VSTEP_SESSIONS : w.App.COURSE_SESSIONS[c]).forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => { if (g.kind === 'write' && g.min < itNhat(g.prompt)) thap.push(`${c}/${s.no} ${g.min}: ${g.prompt.slice(0, 60)}`); }))); });
  ok('số từ ít nhất ở câu viết: 3 cột x 2 từ là 6, "Viết 10 số" là 10, không bài nào đòi thấp hơn đề', itNhat('Viết thêm 2 từ bạn biết vào mỗi cột (food / technology / places).') === 6 && itNhat('Viết 10 số bất kỳ từ 1 đến 100') === 10 && itNhat('Viết 3 câu về bạn') === 0 && !thap.length, thap); }
console.log(bad ? bad + ' lỗi' : 'all passed'); process.exit(bad ? 1 : 0);
