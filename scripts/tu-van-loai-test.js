/* TƯ VẤN THEO TỪNG LOẠI NGƯỜI DÙNG (anh 28/12/2026: "logic của học viên đang học, khách mới sau đăng nhập và trước đăng nhập, hội đồng có tính ko"):
   mỗi loại mở đúng màn tư vấn của mình với dữ liệu tài khoản thật (gói, bài đã học, đơn chờ), soát tốc độ chọn sẵn, thời gian học, số tháng nên đăng ký hay gia hạn, câu so với hạn còn lại.
   Phần quét mọi tổ hợp câu trả lời: goi-y-goi-test.js. Chạy: python3 scripts/may-chu.py & node scripts/tu-van-loai-test.js [loại]   (~40 giây). BANG=1: in bảng từng loại, app khuyên gì. ANH=/tmp/thu-muc: chụp ảnh */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs');
const B = process.env.BASE || 'http://localhost:8765/index.html', DAY = 864e5, ONLY = process.argv[2], ANH = process.env.ANH, BANG = process.env.BANG;
const VA = ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'], TO = ['toeic-450', 'toeic-550', 'toeic-650', 'toeic-750'];
const goi = (ids, ago, m) => ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: m || 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
const MT = { used: 0, buys: [], unl: { name: 'Mentor 1 tháng', at: Date.now() - 3 * DAY, months: 1, price: 1 } };
/* hoi: câu trả lời tư vấn; hoc: { mã khóa: số bài đã học xong }; mong: điều phải đúng, nhận { R, K, L, t (chữ trên màn), PR (kết quả trước khi học) } */
const Q = (o) => Object.assign({ exam: 'VSTEP', goal: 'B2', now: 'A2', nowMode: 'self', whenMode: 'none', when: 8, hpd: 1.5, focus: 'app' }, o, { tk: { exam: 1, goal: 1, now: 1, when: 1, hpd: 1 }, gf: { goal: 1, now: 1, when: 1, hpd: 1 } });
const WHO = {
  'khách chưa đăng nhập, chưa có ngày thi': { khach: 1, w: 390, hoi: Q({}) },
  'khách chưa đăng nhập, thi gấp': { khach: 1, w: 1366, hoi: Q({ exam: 'APTIS', now: 'A1', whenMode: 'range', when: 17, hpd: 1 }) },
  'đã đăng nhập, chưa mua': { L: [], w: 1366, hoi: Q({ exam: 'APTIS', now: 'A1', whenMode: 'range', when: 17, hpd: 1 }) },
  'chưa mua, đơn đang chờ': { L: [], w: 390, don: 1, hoi: Q({}) },
  'chưa mua, đã có B1, thi gấp': { L: [], w: 390, hoi: Q({ now: 'B1', whenMode: 'range', when: 13, hpd: 2 }) },
  'chưa mua, đã có B1, học 3 giờ': { L: [], w: 390, hoi: Q({ now: 'B1', hpd: 3 }) },
  'chưa mua, APTIS thi trong 1 tháng': { L: [], w: 390, hoi: Q({ exam: 'APTIS', now: 'A1', whenMode: 'range', when: 4, hpd: 3 }) },
  'đang học dở, kịp thi (ảnh anh gửi 28/12)': { L: goi(VA, 30, 6), w: 1366, theo: 'VSTEP', hoc: { 'vstep-b1ft': 3 }, hoi: Q({ goal: 'B1', whenMode: 'range', when: 10, hpd: 2 }) },
  'chỉ có Mentor': { L: [], w: 390, st: { mentor: MT }, hoi: Q({}) },
  'chỉ có module': { L: [], w: 390, st: { modules: { vocab: Date.now() } }, hoi: Q({}) },
  'đang học, vừa mua': { L: goi(VA, 2, 6), w: 1366, theo: 'VSTEP', hoi: Q({}) },
  'đang học dở nửa chặng': { L: goi(VA, 60, 6), w: 390, theo: 'VSTEP', hoc: { 'vstep-b1ft': 12 }, hoi: Q({}) },
  'đã xong một chặng': { L: goi(VA, 90, 6), w: 1366, theo: 'VSTEP', hoc: { 'vstep-b1ft': 999 }, hoi: Q({}) },
  'đang học dở, thi gấp': { L: goi(VA, 60, 6), w: 390, theo: 'VSTEP', hoc: { 'vstep-b1ft': 6 }, hoi: Q({ whenMode: 'range', when: 13, hpd: 1 }) },
  'sắp hết hạn, còn học dở': { L: goi(VA, 170, 6), w: 390, theo: 'VSTEP', hoc: { 'vstep-b1ft': 12 }, hoi: Q({}) },
  'hết hạn, còn học dở': { L: goi(VA, 240, 6), w: 1366, theo: 'VSTEP', hoc: { 'vstep-b1ft': 12 }, hoi: Q({}) },
  'hết hạn, còn Mentor': { L: goi(VA, 240, 6), w: 390, theo: 'VSTEP', st: { mentor: MT }, hoi: Q({}) },
  'VSTEP hết hạn, TOEIC còn, hỏi VSTEP': { L: goi(VA, 240, 6).concat(goi(TO, 5, 6)), w: 390, theo: 'TOEIC', hoi: Q({}) },
  'chỉ có TOEIC, hỏi VSTEP': { L: goi(TO, 5, 6), w: 1366, theo: 'TOEIC', hoi: Q({}) },
  'đang học VSTEP, đổi đầu ra lên B2': { L: goi(VA, 100, 6), w: 390, theo: 'VSTEP', hoc: { 'vstep-b1ft': 20 }, pf: { goals: { VSTEP: { v: 'B1', by: 'self' } } }, hoi: Q({ goal: 'B1' }), doi: { goal: 'B2' } },
  'đang học VSTEP, đổi sang APTIS': { L: goi(VA, 100, 6), w: 1366, theo: 'VSTEP', hoc: { 'vstep-b1ft': 12 }, hoi: Q({ exam: 'APTIS' }) },
  'đang học APTIS nhanh dở': { L: goi(VA, 40, 6), w: 390, theo: 'APTIS', hocNhanh: 10, hoi: Q({ exam: 'APTIS' }) },
  'đang học, tự đổi tốc độ': { L: goi(VA, 40, 6), w: 390, theo: 'APTIS', chon: 'mid', hoi: Q({ exam: 'APTIS', now: 'A1', whenMode: 'range', when: 17, hpd: 1 }) }
};
let fail = 0; const say = (ok, t) => { if (!ok) fail++; if (!ok || !BANG) console.log((ok ? 'OK  ' : 'LỖI ') + t); };
const nap = async (p, W) => {
  await p.goto(B);
  await p.evaluate(([W, Lm]) => { const L = W.L || [], id = 'u1'; localStorage.clear(); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-goal~khach', JSON.stringify(W.hoi)); sessionStorage.setItem('itts-login', W.khach ? '' : id); if (W.khach) return;
    localStorage.setItem('itts-accounts', JSON.stringify([{ id, name: 'Lan', phone: '0900000001', pw: 'x' }])); localStorage.setItem('itts-goal~u' + id, JSON.stringify(W.hoi));
    if (W.don) { const d = JSON.stringify([{ oid: 'DH1', tok: 't', at: Date.now(), said: Date.now(), tot: 532000, snap: { items: [{ cid: 'vstep-b1' }] } }]); localStorage.setItem('itts-ord-wait', d); localStorage.setItem('itts-ord-wait~u' + id, d); }
    localStorage.setItem('itts-app-v1~u' + id, JSON.stringify(Object.assign({ ownedCourses: L.map((i) => i.cid), course: (L[0] || {}).cid || 'vstep-b1', profile: Object.assign({ name: 'Lan', focus: W.theo ? { ex: W.theo, at: Date.now() - 6e4 } : undefined }, W.pf || {}) , account: { v2: 1, v3: 1, items: L } }, W.st || {}))); }, [W]);
  await p.goto('about:blank'); await p.goto(B); await p.waitForTimeout(500);
  if (W.hoc || W.hocNhanh) { await p.evaluate((W) => { const A = App, H = Object.assign({}, W.hoc); if (W.hocNhanh) { const f = A.COURSES.find((c) => c.exam === 'APTIS' && c.altOf === 'aptis-b1'); if (f) H[f.id] = W.hocNhanh; }
    Object.keys(H).forEach((cid) => A.sessionsOf(cid).slice(0, H[cid]).forEach((s) => { const L = A.store.lesson(s.id); L.done = true; L.did = Date.now(); })); A.store.save(); }, W); await p.reload(); await p.waitForTimeout(400); }
};
const doc = (p, chon) => p.evaluate((chon) => { const A = App, S = A.goalState.get(); if (chon) A.goalState.paceSet(S, chon); const s = A.goalState.get(), R = A.goalState.run(s), K = A.goalState.khuyen(s), L = A.goalLeft && !(A.auth && A.auth.guest) ? A.goalLeft(R) : null, D0 = A.goalData(), moi = A.goalCalc({ exam: s.exam, goal: s.goal, now: s.now, weeks: s.whenMode === 'none' ? 0 : +s.when, hpd: +s.hpd, pace: R.pace, focus: 'app', mine: null }, A.GOAL, Object.assign({}, D0, { COURSES: D0.COURSES.map((c) => Object.assign({}, c, { doneN: 0 })) }));
  return { R: { ok: R.ok, pace: R.pace, w: R.ownW || R.weeks, lau: A.lauR(R), M: R.needMonths, m: (R.plan || {}).months || 0, have: R.haveD, adv: R.adv, byMonth: R.byMonth, doneN: R.doneN, gia: R.totalPrice, legs: R.courses.map((c) => c.id), done: R.done, cls: !!R.cls, exam: R.exam, goal: R.goal, W: R.W }, kind: K && K.nguoi && K.nguoi.kind, K: K && { st: K.st, t: K.t, s: K.s, opts: K.opts.map((o) => o.t + ' [' + o.s + '] ' + o.dk), nguoi: K.nguoi && K.nguoi.s }, L: L && { st: L.st, cau: L.cau, thang: L.thang }, moi: { w: moi.ownW } }; }, chon);
(async () => {
  const b = await chromium.launch(), KQ = [], doi = Object.keys(WHO).filter((k) => !ONLY || k.includes(ONLY));
  const mot = async (who) => {
    const W = WHO[who], c = await b.newContext({ viewport: { width: W.w, height: W.w < 700 ? 844 : 900 }, isMobile: W.w < 700, hasTouch: W.w < 700 }), p = await c.newPage(), errs = [], out = []; p.on('pageerror', (e) => errs.push(e.message));
    const co = (ok, t) => out.push([!!ok, `${who}: ${t}`]);
    await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort());
    try { await nap(p, W); if (W.doi) await p.evaluate((d) => App.goalState.set(d, true), W.doi); const X = await doc(p, W.chon), { R, K, L } = X;
      await p.evaluate((k) => { if (k) sessionStorage.setItem('itts-gf-step', 'res'); App.go ? App.go(k ? '#/tu-van' : '#/chon-lo-trinh') : (location.hash = k ? '#/tu-van' : '#/chon-lo-trinh'); }, W.khach); await p.waitForTimeout(900); for (let i = 0; i < 3 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(120); }
      await p.addStyleTag({ content: '.tv-p{display:block!important}' }); /* đọc chữ của mọi thẻ chuyển */ const man = await p.evaluate(() => { const v = document.querySelector('#view'), on = v.querySelector('[data-gq="pace"][aria-checked="true"],[data-gf="pace"][aria-checked="true"]'), g = [...v.querySelectorAll('[data-gq="pace"],[data-gf="pace"]')].find((x) => /App gợi ý/.test(x.innerText)); return { t: v.innerText.replace(/\u00a0/g, ' ').replace(/\u2060/g, ''), on: on && on.dataset.gv, g: g && g.dataset.gv, cho: !!v.querySelector('.gl-acts [data-ordwait]'), mua: !!v.querySelector('.gl-acts [data-gbuy]'), sao: [...v.querySelectorAll('.gl-range')].filter((x) => !/★/.test(x.closest('.gl-sl').innerText)).map((x) => x.dataset.gr), muc: (() => { const A = App, k = (h) => ((h.match(/<span[^>]*>[^<]*<i>★/g) || []).length); return ['day', 'month'].map((u) => [u, k(A.mentorSlider(u, 1, 't')), A.starList(A.MENTOR_UNITS[u]).length]); })() }; });
      if (ANH) { fs.mkdirSync(ANH, { recursive: true }); await p.screenshot({ path: `${ANH}/${who.replace(/[ ,]+/g, '-')}.jpg`, fullPage: true, type: 'jpeg', quality: 75 }); }
      const con = R.have > 0, hoc = !!(W.hoc || W.hocNhanh);
      co(R.ok && K, 'có kết quả và lời khuyên');
      co(/tháng|tuần/.test(man.t) && man.t.includes(K.t.replace(/\u00a0|\u2060/g, ' ').slice(0, 30)), 'màn hiện đúng lời khuyên đã tính: ' + K.t);
      if (man.g && !W.chon && !(X.R.adv.pace === 'rush')) co(man.on === man.g, `tốc độ chọn sẵn là thẻ App gợi ý (${man.on} / ${man.g})`);
      if (W.chon) co(man.on === W.chon && R.pace === W.chon, 'học viên đã tự chọn tốc độ thì giữ');
      co(!/\d+ tuần/.test(man.t.replace(/[123] tuần|\d (ngày|buổi) (mỗi|một) tuần|2 đến 4 tuần là thi/g, '')), 'không còn ghi thời gian học theo tuần: ' + (man.t.match(/.{0,30}\d+ tuần.{0,20}/) || [''])[0]);
      co(!/\{[a-zA-Z]+\}|undefined|NaN/.test(man.t), 'không lộ ô chưa điền: ' + (man.t.match(/.{0,30}(\{[a-zA-Z]+\}|undefined|NaN)/) || [''])[0]);
      if (/có Mentor/.test(who)) co(!/^(buoi|kem)$/.test(X.kind || ''), 'đang có Mentor thì không mời mua Mentor');
      co(!man.sao.length && man.muc.every((x) => x[1] > 0 && x[1] === x[2]), 'mọi thanh trượt mua có đủ dấu ★ của sale: ' + JSON.stringify([man.sao, man.muc]));
      co(!/(thêm|bớt) [\d.]+đ/.test(man.t), 'không ghi tiền chênh ở lời khuyên');
      if (hoc && R.exam === (W.hocNhanh ? 'APTIS' : 'VSTEP') && R.pace === 'fast' /* mới học ít mà thi gấp thì khuyên đổi tốc độ, học từ Bài 1 */) { co(R.doneN > 0 || R.legs.length < 2 || !R.legs.includes('vstep-b1ft'), 'có trừ phần đã học'); co(R.w < X.moi.w, `thời gian còn lại ngắn hơn học từ đầu (${R.w} / ${X.moi.w} tuần)`); }
      if (W.hocNhanh) co(R.pace === 'fast', 'đang học bản nhanh thì chọn sẵn bản nhanh: ' + R.pace);
      if (con) { const chu = K.opts.join(' '); co(!/ tối thiểu| nên đăng ký/.test(chu.replace(/gia hạn tối thiểu/g, '')), 'đang còn hạn thì nói gia hạn, không nói đăng ký lại: ' + chu); if (R.byMonth) co(R.M * 30.5 + R.have <= R.w * 7 + 95 || R.W, 'số tháng gia hạn đã trừ hạn đang có'); co(L && (L.st === 'du' || L.st === 'thieu' || L.st === 'tre'), 'có câu so với hạn còn lại: ' + (L && L.cau)); }
      if (/ảnh anh gửi/.test(who)) co(/Còn khoảng 105 giờ/.test(man.t) && !/27 bài học, tối thiểu/.test(man.t) && /Gói của bạn còn \d+ ngày, đủ để học và ôn tới (sát )?ngày thi/.test(man.t) && !/lộ trình \d+ ngày/.test(man.t), 'đang học dở: ghi phần còn lại, hạn gói rõ là của gói, giờ học đang chọn là kịp');
      if (/hết hạn/.test(who) && !/sắp/.test(who)) co(!con && R.byMonth, 'hết hạn thì tính như chưa còn ngày nào');
      if (/chỉ có TOEIC/.test(who)) co(!con && L && L.st === 'khac', 'TOEIC không tính cho VSTEP: ' + (L && L.cau));
      if (/đơn đang chờ/.test(who)) co(/chờ|xác nhận|kiểm tra/i.test(man.t), 'có nhắc đơn đang chờ trước khi mời mua');
      if (/đơn đang chờ/.test(who)) co(man.cho && !man.mua, 'đơn đang chờ thì nút chính mở đơn, không mời mua lần nữa');
      if (L && L.st === 'du' && R.have && /tháng/.test(R.lau) && !R.W) co(+R.lau.replace(',', '.').split(' ')[0] * 30.4 <= R.have + 3, `ghi đủ hạn thì lộ trình không dài hơn hạn: ${R.lau} / ${R.have} ngày`);
      if (/APTIS thi trong 1/.test(who)) co(R.pace === 'rush' && /tối thiểu \d+ giờ, nhiều hơn số giờ bạn có/.test(man.t) && /Giáo viên 1-1/.test(man.t), 'không tốc độ nào học hết trước ngày thi: chọn sẵn tốc độ ít giờ nhất, nói số giờ thật và cách học với Giáo viên 1-1: ' + R.pace);
      co(!errs.length, 'không lỗi JS ' + errs.join(' | ').slice(0, 200)); KQ.push([who, X, man]);
    } catch (e) { co(false, 'dừng giữa chừng: ' + e.message.slice(0, 300)); }
    await c.close(); out.forEach(([ok, t]) => say(ok, t));
  };
  while (doi.length) await Promise.all(doi.splice(0, 4).map(mot));
  /* Câu trả lời lúc là khách phải còn nguyên sau khi tạo tài khoản, đăng nhập */
  if (!ONLY) { const c = await b.newContext(), p = await c.newPage(); await p.route(/script\.google\.com/, (r) => r.abort()); const W = WHO['khách chưa đăng nhập, thi gấp']; await nap(p, W); await p.evaluate(() => { const S = App.goalState.get(); App.goalState.paceSet(S, 'mid'); });
    const lay = () => p.evaluate(() => { const S = App.goalState.get(); return [S.exam, S.goal, S.now, S.when, S.whenMode, S.hpd, S.pace, S.paceFor].join('|'); }), S1 = await lay();
    await Promise.all([p.waitForNavigation().catch(() => {}), p.evaluate(() => { const A = App; A.auth.adopt({ name: 'Lan', phone: '0900000009', pass: '123456' }); const a = JSON.parse(localStorage.getItem('itts-accounts'))[0]; A.auth.enter(a.id); })]); await p.waitForTimeout(800);
    const S2 = await lay(), vao = await p.evaluate(() => !App.auth.guest); say(vao && S1 === S2, `khách trả lời rồi đăng nhập: câu trả lời còn nguyên (${S1} / ${S2})`); await c.close(); }
  if (BANG) KQ.forEach(([w, X]) => { console.log(`\n${w}\n  tốc độ ${X.R.pace}, học ${X.R.lau}, còn hạn ${X.R.have} ngày, ${X.R.byMonth ? (X.R.have ? 'gia hạn ' : 'đăng ký ') + X.R.m + ' tháng' : 'không cần mua'}, đã học ${X.R.doneN}, chặng ${X.R.legs}\n  ${X.K && X.K.st}: ${X.K && X.K.t}. ${X.K && X.K.s}\n  ${X.K && X.K.opts.join('\n  ')}\n  ${X.K && X.K.nguoi || ''}\n  hạn: ${X.L ? X.L.st + ' ' + X.L.cau : ''}`); });
  await b.close(); console.log(fail ? fail + ' lỗi' : 'Tư vấn theo loại người dùng: đạt'); process.exit(fail ? 1 : 0);
})();
