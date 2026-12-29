/* Tạo thử 10 bài bằng đúng trang quản trị (bấm, gõ như người soạn), xuất bản vào PostgreSQL, rồi mở như học viên làm từng câu.
   Đủ mọi dạng bài tập. Hai học viên: một người làm đúng hết (máy tính), một người làm sai hết (điện thoại). Xong thì trả kho bài về như cũ.
   Chỉ chạy với database THỬ: cần máy chủ đang chạy (next start) và MENTOR_KEY.
     npm run kiem-10-bai                     (U=http://localhost:3100, ANH=<thư mục> để chụp ảnh, GIU=1 để giữ lại 10 bài) */
import { createRequire } from 'node:module'; import { readdirSync, readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const U = process.env.U || 'http://localhost:3100', KEY = process.env.MENTOR_KEY || '', ANH = process.env.ANH || '', CID = 'vstep-a2ft', TEN = 'Người thử 10 bài';
if (!/^https?:\/\/(localhost|127\.)/.test(U)) { console.log('Chỉ chạy với máy chủ ở máy này (database thử).'); process.exit(1); }
if (!/_test$|_thu$|itts_bai$/.test((process.env.URL_DATABASE || '').split('?')[0])) { console.log('URL_DATABASE phải là database thử mà máy chủ đang dùng (tên kết thúc bằng _test hoặc _thu).'); process.exit(1); }
if (!KEY) { console.log('Thiếu MENTOR_KEY (khóa quản trị của máy chủ thử).'); process.exit(1); }
let sai = 0, n = 0;
const T = (t, ok, x) => { n++; if (!ok) sai++; if (!ok || process.env.RO) console.log(ok ? '✓' : '✗', t, ok || x === undefined ? '' : JSON.stringify(x).slice(0, 400)); return ok; };

/* Mỗi câu: [dạng, các ô phải điền, cách trả lời]. Ô: [đường dẫn trong câu, chữ]; 'a' = chọn đáp án; bỏ trống = giữ như khung mẫu */
const doan = 'My name is Lan. I live in Hue with my parents and my brother. I walk to school every day because it is near my house.';
const BAI = [
  ['Từ vựng gia đình', [
    ['cards', { items: [['parents', 'bố mẹ', 'My parents live in Hue.', '', 'ˈpeə.rənts'], ['brother', 'anh, em trai', 'My brother is ten.', '', 'ˈbrʌð.ə']] }],
    ['mc', { p: 'Which word means “bố mẹ”?', opts: ['parents', 'brother', 'teacher', 'doctor'], a: 0, ex: 'parents nghĩa là bố mẹ.' }],
    ['match', { p: 'Nối từ với nghĩa', pairs: [['father', 'bố'], ['mother', 'mẹ'], ['sister', 'chị, em gái'], ['uncle', 'chú, bác']], ex: 'Bốn người thân trong nhà.' }]]],
  ['Hiện tại đơn', [
    ['theory', { title: 'Hiện tại đơn', head: ['Chủ ngữ', 'Động từ'], rows: [['She', 'works']], note: 'Ngôi thứ ba số ít thêm s.', p: 'She ___ in a bank.', opts: ['work', 'works'], a: 1, ex: 'She đi với works.' }],
    ['fill', { p: 'Điền dạng đúng của động từ', s: 'She {{1}} a teacher. They {{2}} not here.', blanks: [['is', "'s"], ['are']], ex: 'She is, they are.' }],
    ['dd', { p: 'Chọn từ đúng', s: 'I {{1}} tea every morning.', blanks: [['drink', 'drinks | drinking']], ex: 'I đi với động từ nguyên mẫu.' }]]],
  ['Ghép câu và tìm lỗi', [
    ['fill', { p: 'Chọn ô chữ đúng', s: 'He {{1}} football on Sundays.', blanks: [['plays', '', 'play | playing']], ex: 'He plays.' }, 'chip'],
    ['hot', { p: 'Chạm vào từ sai ngữ pháp', s: 'He [[go]] to school every day.', ex: 'Phải là goes.' }],
    ['order', { p: 'Sắp xếp thành câu đúng', ord: 'Where / does / your sister / work', ex: 'Từ để hỏi đứng đầu câu.' }]]],
  ['Nghe hiểu', [
    ['mc', { p: 'What time does Tom get up?', audio: 'Tom gets up at six thirty every morning.', opts: ['6:00', '6:30', '7:00', '7:30'], a: 1, ex: 'six thirty là 6:30.' }],
    ['dialogue', { lines: [['Anna', 'Where are you from?'], ['Ben', 'I am from Canada.']], p: 'Where is Ben from?', opts: ['England', 'Canada', 'Vietnam'], a: 1, ex: 'Ben nói I am from Canada.' }],
    ['open', { p: 'Viết từ trái nghĩa với “big”', a: 'small', acc: ['little'], ex: 'small hoặc little đều đúng.' }]]],
  ['Bài đọc nhiều loại câu con', [
    ['passage', { p: 'Đọc đoạn văn rồi trả lời', title: 'About Lan', text: [doan], qs: [
      ['mc', { p: 'Where does Lan live?', opts: ['Hanoi', 'Hue', 'Da Nang'], a: 1, ex: 'I live in Hue.' }],
      ['tf', { p: 'Đúng hay sai?', s: 'Lan goes to school by bus.', a: false, ex: 'Lan walks.' }],
      ['tn', { p: 'True, False hay Not Given?', s: 'Lan has a sister.', a: 2, ex: 'Bài không nói.' }],
      ['fill', { p: 'Điền một từ', s: 'Her school is {{1}} her house.', blanks: [['near']], ex: 'near my house.' }]] }]]],
  ['Xét mệnh đề và phân loại', [
    ['tf', { p: 'Đúng hay sai?', s: 'Ten is bigger than two.', a: true, ex: '10 lớn hơn 2.' }],
    ['tn', { p: 'Xét mệnh đề', s: 'Hue is in Vietnam.', a: 0, ex: 'Huế ở Việt Nam.' }],
    ['lm', { p: 'Ghép người với món ăn', list: ['pizza', 'noodles', 'salad'], items: [['Lan likes hot soup.', 1], ['Nam is on a diet.', 2]], ex: 'noodles là món nước, salad hợp người ăn kiêng.' }],
    ['cat', { p: 'Xếp từ vào nhóm', groups: [['Đồ ăn', 'rice | bread'], ['Đồ uống', 'milk | tea']], ex: 'rice, bread là đồ ăn.' }]]],
  ['Bảng, hình, thứ tự', [
    ['tb', { p: 'Hoàn thành bảng', title: 'Lan’s day', head: ['Time', 'Activity'], rows: [['6:00', '{{1}}'], ['7:00', '{{2}}']], blanks: [['gets up'], ['goes to school']], ex: 'Theo bài nghe.' }],
    ['lb', { p: 'Điền tên phòng', hinh: 1, pins: [['20', '30', 'reception'], ['60', '50', 'stairs']], ex: 'Nhìn hình.' }],
    ['seq', { p: 'Xếp các câu thành đoạn', first: 'Lan has a busy morning.', items: ['First, she gets up at six.', 'Then she has breakfast.', 'Finally, she walks to school.'], ex: 'First, Then, Finally.' }]]],
  ['Luyện viết', [
    ['write', { prompt: 'Write about your family.', min: '10', lim: '5', checks: ['Có câu mở đầu', 'Đúng thì'], sample: 'I have a small family. My father is a doctor and my mother is a teacher.' }],
    ['mw', { p: 'Trả lời tin nhắn', sit: 'You join an English club.', boxes: [['Câu 1', 'What is your name?', '1', '5', 'My name is Lan.'], ['Câu 2', 'Why do you learn English?', '5', '30', 'I learn English because I want a good job.']], checks: ['Đủ ý', 'Đúng chính tả'] }]]],
  ['Luyện nói', [
    ['speak', { q: 'What do you do at the weekend?', lim: '20', checks: ['Nói đủ ý', 'Nói to, rõ'], sample: 'I visit my grandparents.' }],
    ['pic', { p: 'Tả tranh', hinh: 1, q: 'Describe the picture.', prep: '1', lim: '3', checks: ['Có nói về người', 'Có nói về nơi chốn'], sample: 'This is a station.' }],
    ['rd', { p: 'Đọc đoạn văn', s: doan, prep: '1', lim: '3', checks: ['Đọc hết đoạn', 'Ngắt đúng chỗ'] }],
    ['ar', { p: 'Đọc to câu sau', s: 'I live in Hue.', ex: 'Đọc rõ âm h.' }]]],
  ['Video và nhiều đáp án', [
    ['ms', { p: 'Which are fruits?', opts: ['apple', 'car', 'banana', 'chair'], as: [0, 2], ex: 'apple và banana là trái cây.' }],
    ['tvideo', { p: 'Xem video và trả lời', src: 'https://youtu.be/dQw4w9WgXcQ', video: 1 }]]]
];
/* Trải một giá trị ra danh sách chữ, bỏ ô trống: so điều người soạn gõ với điều trình soạn lưu, không phụ thuộc cách cất */
const trai = (v) => (v == null || v === '' ? [] : Array.isArray(v) ? v.flatMap(trai) : String(v).split(' | ').filter(Boolean));
const lech = (k, d, q) => Object.entries(d).flatMap(([o, v]) => {
  if (o === 'hinh') return (k === 'lb' ? q.pic : (q.pics || [])[0]) ? [] : ['hình'];
  if (o === 'video') return ((q.segs || [])[0] || {}).ask && q.segs[0].ask.opts.join() === 'apple,car' ? [] : ['đoạn video'];
  if (o === 'ord') return [...q.bank].sort().join('/') === v.split(' / ').sort().join('/') ? [] : ['ô chữ ' + q.bank];
  if (o === 'qs') return v.length !== q.qs.length ? ['số câu con'] : v.flatMap(([sk, sd], i) => (q.qs[i].kind === sk ? lech(sk, sd, q.qs[i]).map((x) => `câu con ${i + 1}: ${x}`) : [`câu con ${i + 1} sai dạng`]));
  if (k === 'write' && o === 'lim') return +q.lim > 0 ? [] : ['lim']; /* gõ phút, cất giây */
  const a = trai(v), b = trai(o === 'as' ? q.a : q[o]); return a.join('|') === b.join('|') ? [] : [`${o}: gõ ${a.join('|')}, lưu ${b.join('|')}`];
});
const DANG = new Set(BAI.flatMap((b) => b[1].flatMap((c) => [c[0], ...(c[1].qs || []).map((x) => x[0])])));
const CHUA_CO_DIEM = ['cards', 'write', 'mw', 'speak', 'pic', 'rd', 'ar', 'theory', 'dialogue']; /* theory, dialogue có câu kiểm tra, xem riêng */

const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
const mo = async (dien, truoc, ten) => {
  const c = await b.newContext({ viewport: dien ? { width: 390, height: 844 } : { width: 1366, height: 900 }, hasTouch: !!dien, isMobile: !!dien, permissions: ['microphone'], deviceScaleFactor: ANH ? 2 : 1 });
  c.setDefaultTimeout(5000); await c.addInitScript(truoc, ten);
  await c.addInitScript(() => { window.SpeechRecognition = window.webkitSpeechRecognition = class { start() {} abort() { setTimeout(() => this.onend && this.onend(), 30); } stop() { const t = window.__noi; if (t == null) return; setTimeout(() => { this.onresult({ results: [[{ transcript: t }]] }); this.onend(); }, 200); } }; }); const p = await c.newPage(); p.loi = []; p.on('pageerror', (e) => p.loi.push(e.message.slice(0, 300))); p.on('dialog', (d) => d.accept());
  await p.route(/^https?:\/\/(?!localhost|127\.)/, (r) => r.abort()); return p;
};
const chup = (p, t) => (ANH ? p.screenshot({ path: `${ANH}/${t}.png` }) : 0), cho = (p, ms) => p.waitForTimeout(ms);

/* ---------- Người soạn ---------- */
const ad = await mo(0, ([ten, key]) => { sessionStorage.setItem('itts-login', 'admin'); ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-mq-key', key); localStorage.setItem('itts-adm-ten', ten); localStorage.setItem('itts-studio-ui', JSON.stringify({ tree: true, pv: 'off' })); }, [TEN, KEY]);
await ad.goto(U + '/admin/'); await ad.waitForSelector('.qtr-content', { timeout: 20000 });
if (process.env.DON) { await ad.evaluate(() => ITTS_KHO.boNhap(ITTS_KHO.nhap().map((x) => x.u))); await ad.reload(); await ad.waitForSelector('.qtr-content'); }
if (!(await ad.evaluate(() => window.ITTS_KHO && ITTS_KHO.nhap().length === 0))) { console.log('Database thử đang có nháp, dọn trước đã.'); process.exit(1); }
/* Màn viết bằng React gọi sang mã dữ liệu qua cầu (qua('khoQt').ten...), kiểu là any nên tsc không bắt được tên gọi sai: đối chiếu từng tên với trang đang mở */
{ const D = new URL('../man/quan-tri/', import.meta.url), CAU = { Qt: 'qtr' }, dung = new Set(); const F = readdirSync(D).filter((x) => /\.tsx?$/.test(x)).map((x) => readFileSync(new URL(x, D), 'utf8'));
  F.forEach((s) => [...s.matchAll(/(\w+)(?:: any)? = qua\('(\w+)'\)/g)].forEach((m) => { CAU[m[1]] = m[2]; }));
  F.forEach((s) => Object.keys(CAU).forEach((v) => [...s.matchAll(new RegExp('(?<![\\w.])' + v + '\\.(\\w+)\\(', 'g'))].forEach((m) => dung.add(CAU[v] + '.' + m[1]))));
  const thieu = await ad.evaluate((L) => L.filter((x) => { const [o, k] = x.split('.'); return typeof (App[o] || {})[k] !== 'function'; }), [...dung]); T(`${dung.size} hàm màn React gọi sang đều có thật`, dung.size > 50 && !thieu.length, thieu); }
const ds = await ad.evaluate(() => ITTS_KHO.goi('list', {})); if (!ds.list) { console.log('không đọc được danh sách bản:', JSON.stringify(ds).slice(0, 300)); process.exit(1); }
const dau = ds.list[0].id, dem0 = await ad.evaluate((c) => App.adm.W.COURSE_SESSIONS[c].length, CID);
const gui = async () => { await cho(ad, 1300); await ad.waitForFunction((n) => ITTS_KHO.st === 'xong' && ITTS_KHO.nhap().length >= n, BAI.length, { timeout: 15000 }).catch(() => 0); };
const O = (k, v) => ad.locator(`#st-main [data-${k}=${JSON.stringify(v)}]`), dd = (goc, r) => JSON.stringify([...goc, ...r]);
const go = async (goc, r, v) => { const o = O('sp', dd(goc, r)).first(); if ((await o.evaluate((e) => e.tagName)) === 'SELECT') await o.selectOption(String(v)); else { await o.fill(String(v)); await o.blur(); } await cho(ad, 40); };
const nut = async (sa, goc, r, them = '') => { await ad.locator(`#st-main [data-sa="${sa}"][data-sp=${JSON.stringify(dd(goc, r))}]${them}`).first().click(); await cho(ad, 60); };
/* Đủ số dòng cho một danh sách rồi điền từng ô */
const bang = async (goc, r, v) => {
  for (let i = 0; i < v.length; i++) {
    const hai = Array.isArray(v[i]), d = hai ? [...r, i, 0] : [...r, i];
    if (!(await O('sp', dd(goc, d)).count())) await nut('addrow', goc, r);
    if (hai) for (let j = 0; j < v[i].length; j++) { if (v[i][j] !== '') await go(goc, [...r, i, j], v[i][j]); } else await go(goc, d, v[i]);
  }
  for (let i = v.length; await O('sp', dd(goc, Array.isArray(v[0]) ? [...r, i, 0] : [...r, i])).count();) { const x = ad.locator(`#st-main [data-sa="rmopt"][data-sp=${JSON.stringify(dd(goc, r))}][data-i="${i}"], #st-main [data-sa="rm"][data-sp=${JSON.stringify(dd(goc, r))}][data-i="${i}"]`).first(); await x.click(); await cho(ad, 60); }
};
const soan = async (goc, k, d) => {
  for (const [o, v] of Object.entries(d)) {
    if (o === 'a' && typeof v === 'boolean') await O('sbool', dd(goc, ['a'])).and(ad.locator(`[value="${v ? 1 : 0}"]`)).evaluate((e) => { if (!e.checked) e.click(); });
    else if (o === 'a' && k === 'tn') await go(goc, ['a'], v);
    else if (o === 'a' && typeof v === 'number') await O('sans', dd(goc, ['a'])).and(ad.locator(`[value="${v}"]`)).evaluate((e) => { if (!e.checked) e.click(); });
    else if (o === 'as') for (const i of v) await O('smulti', dd(goc, ['a'])).and(ad.locator(`[value="${i}"]`)).evaluate((e) => { if (!e.checked) e.click(); });
    else if (o === 'ord') { await ad.locator(`#st-main [data-ord=${JSON.stringify(JSON.stringify(goc))}]`).fill(v); await ad.keyboard.press('Tab'); }
    else if (o === 'hinh') await ad.locator(`#st-main [data-sa="setv"][data-sp=${JSON.stringify(dd(goc, k === 'lb' ? ['pic'] : ['pics', 0]))}]`).first().click();
    else if (o === 'pins') { for (let i = 0; i < v.length; i++) { if (!(await O('sp', dd(goc, ['pins', i, 0])).count())) await nut('addrow', goc, ['pins']); for (let j = 0; j < 3; j++) await go(goc, ['pins', i, j], v[i][j]); } }
    else if (o === 'qs') {
      for (let i = 0; i < v.length; i++) { const [sk, sd] = v[i]; if (i) await nut('addsub', goc, ['qs'], `[data-k="${sk}"]`); await soan([...goc, 'qs', i], sk, sd); }
    } else if (o === 'video') {
      await go(goc, ['segs', 0, 'name'], 'Mở đầu'); await go(goc, ['segs', 0, 'note'], 'Video giới thiệu trái cây.'); const t = O('tvt', dd(goc, ['segs', 0, 'to'])); await t.fill('0:10'); await t.blur(); await nut('set', goc, ['segs', 0, 'ask']);
      await soan([...goc, 'segs', 0, 'ask'], 'mc', { p: 'Which one is a fruit?', opts: ['apple', 'car'], a: 0, ex: 'apple là trái cây.' });
    } else if (Array.isArray(v)) await bang(goc, [o], v);
    else { if (o === 'audio') await nut('set', goc, ['audio']); await go(goc, [o], v); }
    await cho(ad, 30);
  }
};
const t0 = Date.now();
for (let i = 0; i < BAI.length; i++) {
  const [ten, cau] = BAI[i], si = dem0 + i;
  try {
    await ad.evaluate((h) => { location.hash = h; }, '#/soan/khoa-hoc/' + CID); await ad.locator('[data-sa=addses]').last().click(); await cho(ad, 200);
    await ad.locator('#st-main [data-sa=mkses][data-m="1"]').click(); await cho(ad, 200);
    const P = ['COURSE_SESSIONS', CID, si, 'parts', 0];
    await go(P, ['name'], 'Thử ' + ten); await go(P, ['title'], ten);
    for (let g = 0; g < cau.length; g++) {
      const goc = [...P, 'pages', g], [k, d] = cau[g];
      if (g === 0) { const s = ad.locator('#st-main .st-card select[data-kind]').first(); if ((await s.inputValue()) !== k) { await s.selectOption(k); await cho(ad, 150); } }
      else { const m = ad.locator(`#st-main [data-sa="add"][data-tpl="${k}"]`).last(); await m.evaluate((e) => { e.click(); }); await cho(ad, 150); }
      await soan(goc, k, d); T(`soạn ${ten} · ${k}`, (await ad.evaluate((g) => g.reduce((o, x) => o && o[x], App.adm.W), goc)).kind === k);
      const L = lech(k, d, await ad.evaluate((g) => JSON.parse(JSON.stringify(g.reduce((o, x) => o && o[x], App.adm.W))), goc)); T(`soạn ${ten} · ${k}: lưu đúng điều đã gõ`, !L.length, L);
    }
    await ad.evaluate((h) => { location.hash = h; }, `#/soan/khoa-hoc/${CID}/${si}`); await cho(ad, 200);
    const o = O('sp', JSON.stringify(['COURSE_SESSIONS', CID, si, 'title'])); if (await o.count()) { await o.first().fill('Bài thử ' + (i + 1) + ': ' + ten); await o.first().blur(); }
    if (i === 6) { await ad.evaluate((h) => { location.hash = h; }, `#/soan/khoa-hoc/${CID}/${si}/0`); await cho(ad, 300); await chup(ad, 'soan-bang-hinh'); }
  } catch (e) { T('soạn bài ' + ten, false, e.message.slice(0, 380)); await chup(ad, 'loi-soan-' + i); }
}
await gui(); console.log(`soạn 10 bài: ${Math.round((Date.now() - t0) / 1000)} giây`);
const W = await ad.evaluate(([c, d]) => App.adm.W.COURSE_SESSIONS[c].slice(d), [CID, dem0]);
T('đủ 10 bài thành nháp trên máy chủ', (await ad.evaluate(() => ITTS_KHO.nhap().length)) >= 10, await ad.evaluate(() => ITTS_KHO.nhap().map((x) => x.u)));
const thieu = await ad.evaluate(([c, d]) => App.adm.W.COURSE_SESSIONS[c].slice(d).flatMap((s) => s.parts.flatMap((x) => x.pages.map((q) => [s.id, q.kind, App.qt.err(q, { strict: true })]))).filter((x) => x[2].length), [CID, dem0]); T('không câu nào còn thiếu', !thieu.length, thieu);
T('soát lỗi biết báo câu thiếu', await ad.evaluate(() => App.qt.err({ kind: 'ms', opts: ['', ''], a: [] }).length > 0)); T('mỗi bài đủ số câu đã soạn', W.length === BAI.length && W.every((s, i) => s.parts[0].pages.length === BAI[i][1].length), W.map((s) => s.parts[0].pages.length));
const traKho = async () => { const r = await ad.evaluate(([id, by]) => ITTS_KHO.goi('lai', { id: String(id), by, bai: '1' }), [dau, TEN]); await ad.reload(); await ad.waitForSelector('.qtr-content'); return r; };
try {
if (process.env.CHI_SOAN) { await ad.evaluate(() => ITTS_KHO.boNhap(ITTS_KHO.nhap().map((x) => x.u))); await b.close(); process.exit(sai ? 1 : 0); }
/* Xuất bản bằng nút */
await ad.evaluate(() => { location.hash = '#/xuat-ban'; }); await cho(ad, 800); await chup(ad, 'xuat-ban'); await ad.click('[data-a="xuatban"]'); await cho(ad, 1200);
if (!(await ad.locator('.dlg button', { hasText: /^Xuất bản$/ }).count())) { T('trình soạn không báo lỗi khi xuất bản', false, (await ad.locator('.dlg').innerText()).slice(0, 700)); await ad.locator('.dlg button', { hasText: /xuất bản/i }).first().click(); await cho(ad, 1000); }
await ad.locator('.dlg button', { hasText: /^Xuất bản$/ }).click(); await cho(ad, 3000); await ad.waitForFunction(() => window.App && App.adm && window.ITTS_KHO && ITTS_KHO.nhap().length === 0, null, { timeout: 15000 }).catch(() => 0);
T('xuất bản xong, hết nháp', (await ad.evaluate(() => ITTS_KHO.nhap().length)) === 0);

/* ---------- Học viên ---------- */
const DA = new Set();
const hv = async (dien, dung) => {
  const N = dung ? 'làm đúng' : 'làm sai', p = await mo(dien, ([k, D]) => {
    if (localStorage.getItem('itts-accounts')) return; sessionStorage.setItem('itts-login', 'h1'); ['itts-tour-off', 'itts-sw'].forEach((x) => localStorage.setItem(x, '1'));
    localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'h1', name: 'Lan', phone: '0900000001', pass: 'x' }]));
    localStorage.setItem('itts-app-v1~uh1', JSON.stringify({ ownedCourses: [k], course: k, unlockAll: true, profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items: [{ name: 'x', cid: k, kind: 'Khóa học', at: Date.now() - 3 * D, months: 6, price: 1, paid: true }] } }));
  }, [CID, 864e5]);
  const Q = (s) => p.locator('.card.quiz ' + s), doi = (k) => p.waitForTimeout(k || 120);
  const lam = async (q, qi) => { /* trả lời một câu, câu con thì có qi */
    const qa = (a, v) => Q(`[data-qa="${a}"][data-qi="${qi}"]${v == null ? '' : `[data-qv="${v}"]`}`), qin = (i) => Q(`[data-qin][data-qi="${qi}"][data-qb="${i}"]`);
    switch (q.kind) {
      case 'cards': for (let i = 0; i < q.items.length; i++) await Q(`[data-flip="${i}"]`).click(); break;
      case 'mc': case 'theory': case 'dialogue': { const i = dung ? q.a : (q.a + 1) % q.opts.length; await (qi === '' ? Q(`[data-pick="${i}"]`) : qa('pick', i)).click(); break; }
      case 'tn': await qa('pick', dung ? q.a : (q.a + 1) % 3).click(); break;
      case 'tf': await qa('tf', dung === !!q.a ? 1 : 0).click(); break;
      case 'ms': for (const i of dung ? q.a : [1, 3]) await qa('tog', i).click(); break;
      case 'match': for (let i = 0; i < q.pairs.length; i++) { await p.click(`[data-m=L${i}]`); await p.click(`[data-m=R${dung ? i : (i + 1) % q.pairs.length}]`); } break;
      case 'fill': if (await qa('chip').count()) await qa('chip').filter({ hasText: dung ? /^plays$/ : /^play$/ }).click(); else for (let i = 0; i < q.blanks.length; i++) await qin(i).fill(dung ? (i === 0 && q.blanks[0][1][0]) || q.blanks[i][0] : 'zzz'); break;
      case 'dd': for (let i = 0; i < q.blanks.length; i++) await qin(i).selectOption(dung ? q.blanks[i][0] : q.blanks[i][1][0]); break;
      case 'hot': await qa('tok', dung ? 1 : 0).click(); break;
      case 'order': { const w = 'Where / does / your sister / work'.split(' / '); if (!dung) w.reverse(); for (const x of w) await p.locator('[data-add]:not(:disabled)').filter({ hasText: x }).first().click(); break; }
      case 'open': await Q('#ans').fill(dung ? 'little' : 'huge'); break;
      case 'passage': if (dien && await p.locator('[data-rltab=q]:visible, .card.quiz button:visible', { hasText: 'Sang câu hỏi' }).count()) { await p.locator('.card.quiz button:visible', { hasText: 'Sang câu hỏi' }).last().click(); await doi(300); } 
        for (let i = 0; i < q.qs.length; i++) { /* màn học tách bài đọc thành mỗi màn một câu */
          await lam(q.qs[i], 0); await doi(); await p.locator('.card.quiz [data-act=check]').click(); await doi(400); const ex = BAI[4][1][0][1].qs[i][1].ex; T(`${N} · bài đọc câu ${i + 1}: hiện lời giải`, (await p.locator('body').innerText()).replace(/\u00a0/g, ' ').includes(ex), ex);
          if (i < q.qs.length - 1) { await doi(350); await p.locator('.card.quiz [data-act=next]:visible, .fb-bar [data-act=next]:visible').last().click(); await doi(300); }
        } break;
      case 'lm': for (let i = 0; i < q.items.length; i++) await qin(i).selectOption(String(dung ? q.items[i][1] : (q.items[i][1] + 1) % q.list.length)); break;
      case 'cat': { const G = q.groups.length; for (const [g, x] of q.groups.entries()) for (const w of x[1]) { await qa('item').filter({ hasText: new RegExp('^' + w + '$') }).click(); await qa('grp', dung ? g : (g + 1) % G).click(); } break; }
      case 'tb': for (let i = 0; i < q.blanks.length; i++) await qin(i).fill(dung ? q.blanks[i][0] : 'zzz'); break;
      case 'lb': for (let i = 0; i < q.pins.length; i++) await qin(i).fill(dung ? q.pins[i][2] : 'zzz'); break;
      case 'seq': for (const i of dung ? [0, 1, 2] : [2, 0, 1]) await qa('sqa', i).click(); break;
      case 'write': await p.fill('#essay', 'I have a small family and we live in Hue. My father is a doctor.'); await Q('[data-ck="0"]').click(); break;
      case 'mw': await qin(0).fill('My name is Lan.'); await qin(1).fill('I learn English because I want a good job.'); break;
      case 'speak': await Q('[data-act=rec]').click(); await doi(1600); await Q('[data-act=rec]').click(); await Q('[data-ck="0"]').click(); break;
      case 'pic': case 'rd': await qa('rrec').click(); await p.waitForFunction(() => document.querySelector('.card.quiz audio.qx-audio'), null, { timeout: 9000 }); await qa('ck', 0).click(); break;
      case 'ar': if (await qa('arself').count()) await qa('arself').click(); else { 
          /* Bộ nhận giọng nói giả (nói = window.__noi). Trước hết máy im lặng: bấm Dừng thu thì phải mở nút Tôi đã đọc xong, không kẹt; bấm thu lại ngay thì lượt cũ trả lời muộn không được tắt lượt mới */
          await p.evaluate(() => { window.__noi = null; }); await qa('ar').click(); await doi(300); await qa('ar').click(); T(N + ' · đọc to: máy im lặng thì vẫn mở nút Tôi đã đọc xong', await qa('arself').waitFor({ timeout: 6000 }).then(() => true, () => false));
          await p.evaluate((t) => { window.__noi = t; }, dung ? 'i live in hue' : 'good morning teacher'); await qa('ar').click(); await doi(200); T(N + ' · đọc to: đang thu', /Dừng thu/.test(await qa('ar').innerText())); await qa('ar').click(); await Q('.qt-said').waitFor(); } break;
      case 'tvideo':
        await p.click('.tv-cover'); await p.waitForSelector('[data-tv-a=novid]', { timeout: 20000 }); await p.click('[data-tv-a=novid]'); await p.locator('.tv-now button, .tv-ask button', { hasText: 'Xem tiếp' }).click(); await p.waitForSelector('.tv-ask .opt'); await p.locator('.tv-ask .opt').nth(dung ? 0 : 1).click(); await p.click('[data-tv-a=send]'); await doi(500);
        if (await p.locator('[data-tv-a=next]').count()) await p.click('[data-tv-a=next]').catch(() => 0); await p.waitForSelector('.tv-rv'); break;
    }
  };
  for (let i = 0; i < BAI.length; i++) {
    const [ten, cau] = BAI[i], S = W[i]; if (!S) { T(`${N} · ${ten}: có bài`, false); continue; } let g = 0;
    try {
      await p.goto(`${U}/khoa-hoc/${CID}/buoi-${dem0 + i + 1}/phan-1/`); await p.waitForSelector('.card.quiz', { timeout: 15000 });
      const so = await p.evaluate(([c, id]) => App.sessionsOf(c).find((s) => s.id === id).parts[0].pages.length, [CID, S.id]);
      T(`${N} · ${ten}: thấy đủ câu`, so === cau.length, so);
      for (g = 0; g < so; g++) {
        const kg = cau.length === 1 ? cau[0] : cau[g], k = kg[0], ex = kg[1].ex || '', t = `${N} · ${ten} · ${k}`;
        const q = await p.evaluate(([c, id, g]) => { const l = App.sessionsOf(c).find((s) => s.id === id).parts[0]; return JSON.parse(JSON.stringify(l.pages[g])); }, [CID, S.id, g]);
        const TT = () => p.evaluate(([id]) => { const l = App.store.lesson(id).parts[0]; return { qi: l.qi, res: l.res, pt: l.pt }; }, [S.id]);
        if (!T(t + ': mở đúng câu', (await TT()).qi === g, await TT())) break; await doi();
        await chup(p, `${dien ? 'dt' : 'mt'}-${i + 1}-${g + 1}-${k}-1`); await lam(q, ''); await doi();
        const kt = p.locator('.card.quiz [data-act=check]'); if (k !== 'passage' && await kt.count()) { T(t + ': nút chấm bấm được', await kt.isEnabled()); await kt.click(); await doi(350); }
        await chup(p, `${dien ? 'dt' : 'mt'}-${i + 1}-${g + 1}-${k}-2`); const r = (await TT()).res[g], mong = dung || ['cards', 'write', 'mw', 'speak', 'pic', 'rd'].includes(k); DA.add(k); (q.qs || []).forEach((x) => DA.add(x.kind)); T(t + ': chấm ' + (mong ? 'đạt' : 'sai'), r === mong, await TT());
        const chu = (await p.locator('body').innerText()).replace(/\u00a0/g, ' ').replace(/[\u2060\u200b]/g, ''), sang = (await TT()).qi > g; /* thẻ từ: xong là tự sang câu */
        if (ex && !sang) T(t + ': hiện lời giải', chu.includes(ex), ex);
        T(t + ': không tràn ngang', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); T(t + ': không lộ chữ lỗi', !/undefined|NaN|\[object|\{\{/.test(chu), (chu.match(/.{0,30}(undefined|NaN|\[object|\{\{).{0,20}/) || [])[0]);
        if (g < so - 1 && !sang) { await doi(800); /* vừa chấm xong app bỏ qua cú bấm trong 0,75 giây, chống bấm đúp (util.js data-mot) */ await p.locator('.card.quiz [data-act=next]:visible, .fb-bar [data-act=next]:visible').last().click(); await doi(250); }
      }
      /* Tải lại trang: kết quả còn nguyên */
      await p.reload(); await p.waitForFunction(() => window.App && App.store); const kq = await p.evaluate((id) => Object.keys(App.store.lesson(id).parts[0].res).length, S.id); T(`${N} · ${ten}: tải lại vẫn còn kết quả`, kq === so, kq);
    } catch (e) { T(`${N} · ${ten} câu ${g + 1} (${(cau[g] || [])[0]})`, false, e.message.slice(0, 350)); await chup(p, `loi-${dien ? 'dt' : 'mt'}-${i + 1}`); }
  }
  T(N + ': không lỗi trang', !p.loi.length, p.loi); await p.context().close();
};
await Promise.all([hv(0, true), hv(1, false)]); T('đã làm và chấm đủ mọi dạng', DA.size === DANG.size, [...DANG].filter((k) => !DA.has(k)));
} catch (e) { T('chạy hết các bước', false, e.message.slice(0, 400)); }

/* ---------- Trả kho về như cũ ---------- */
if (!process.env.GIU) { const r = await traKho(); T('trả kho bài về như trước khi thử', r.ok && (await ad.evaluate((c) => App.adm.W.COURSE_SESSIONS[c].length, CID)) === dem0, r); }
T('trang quản trị không lỗi', !ad.loi.length, ad.loi);
console.log(`${DANG.size} dạng câu (${[...DANG].join(', ')})`); console.log(sai ? `${sai}/${n} mục sai` : `kiem-10-bai: đạt ${n} mục`); await b.close(); process.exit(sai ? 1 : 0);
