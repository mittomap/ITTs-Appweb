/* Ai thấy khối nào (docs/16-ai-thay-gi.md, src/js/loai-hv.js): mỗi loại học viên mở các trang chính và soát khối phải có, khối phải ẩn.
   Chạy: python3 scripts/may-chu.py & node scripts/loai-hv-test.js [loại]   (~45 giây; smoke-test.js tự gọi). Không gọi máy chủ thật.
   ANH=/tmp/thu-muc: chụp luôn ảnh từng trang. Thêm khối chỉ dành cho một loại học viên thì thêm vào bảng BANG của loai-hv.js và một dòng ở đây. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs');
const B = process.env.BASE || 'http://localhost:8765/index.html', DAY = 864e5, ONLY = process.argv[2], ANH = process.env.ANH;
const VA = ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'], TO = ['toeic-450', 'toeic-550', 'toeic-650', 'toeic-750'];
const goi = (ids, ago, m) => ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: m || 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
/* loại: gói đã mua, hồ sơ thêm, bề rộng màn. ho: học vài buổi; doc: đơn chờ xác nhận */
const MODS = ['vocab', 'type', 'dict', 'pic', 'shadow', 'phrase'], DU = MODS.reduce((o, k) => Object.assign(o, { [k]: Date.now() }), {}), THANG = { used: 0, buys: [], unl: { name: 'Mentor 1 tháng', at: Date.now() - 3 * DAY, months: 1, price: 1 } };
const WHO = {
  'chưa mua': { L: [], w: 1366 },
  'chưa mua, chọn TOEIC': { L: [], w: 390, st: { gExPick: 1, gExam: 'TOEIC' } },
  'chưa mua, đã học thử': { L: [], w: 390, lam: 1 },
  'chưa mua, đơn đang chờ': { L: [], w: 390, don: 1 },
  'chỉ có Mentor': { L: [], w: 390, st: { mentor: { used: 0, buys: [{ name: '5 ngày', n: 5, at: Date.now(), price: 1 }] } } },
  'chỉ có module': { L: [], w: 390, st: { modules: { vocab: Date.now() } } },
  'chỉ có Mentor tháng': { L: [], w: 1366, st: { mentor: THANG } },
  'có khóa, một phần module': { L: goi(VA, 5), w: 1366, theo: 'VSTEP', lam: 1, st: { modules: { vocab: Date.now(), type: Date.now() } } },
  'có khóa, đủ module, không Mentor': { L: goi(VA, 5), w: 390, theo: 'VSTEP', lam: 1, st: { modules: DU } },
  'có khóa, Mentor tuần, không module': { L: goi(TO, 5), w: 1366, theo: 'TOEIC', lam: 1, st: { mentor: { used: 0, buys: [], unl: { name: 'Mentor 1 tuần', at: Date.now(), months: 0, days: 7, price: 1 } } } },
  'có khóa, Mentor, đủ module': { L: goi(VA, 5), w: 1366, theo: 'VSTEP', lam: 1, st: { modules: DU, mentor: THANG } },
  'hết hạn, còn Mentor, đủ module': { L: goi(VA, 240), w: 390, theo: 'VSTEP', lam: 1, st: { modules: DU, mentor: THANG } },
  'vừa mua, theo VSTEP': { L: goi(VA, 0), w: 390, theo: 'VSTEP' },
  'vừa mua, theo APTIS': { L: goi(VA, 0), w: 1366, theo: 'APTIS' },
  'vừa mua TOEIC': { L: goi(TO, 0), w: 390, theo: 'TOEIC' },
  'sắp hết hạn': { L: goi(VA, 170), w: 390, theo: 'VSTEP', lam: 1 },
  'hết hạn': { L: goi(VA, 240), w: 1366, theo: 'VSTEP', lam: 1 },
  'hết hạn, còn module': { L: goi(VA, 240), w: 390, theo: 'VSTEP', lam: 1, st: { modules: { vocab: Date.now() } } },
  'VSTEP hết, TOEIC còn': { L: goi(VA, 240).concat(goi(TO, 5)), w: 390, theo: 'TOEIC', lam: 1 },
  'đủ cả ba': { L: goi(VA, 20).concat(goi(TO, 5)), w: 1366, theo: 'VSTEP', lam: 1 }
};
let fail = 0; const say = (ok, t) => { if (!ok) fail++; console.log((ok ? 'OK  ' : 'LỖI ') + t); };

(async () => {
  const b = await chromium.launch(), KQ = [];
  const mot = async (who) => {
    const W = WHO[who], id = 'u1', c = await b.newContext({ viewport: { width: W.w, height: W.w < 700 ? 844 : 768 }, isMobile: W.w < 700, hasTouch: W.w < 700 }), p = await c.newPage(), errs = [], out = []; p.on('pageerror', (e) => errs.push(e.message));
    const co = (ok, t) => out.push([!!ok, `${who}: ${t}`]);
    await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(([id, W]) => { const L = W.L; localStorage.clear(); sessionStorage.setItem('itts-login', id); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id, name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~u' + id, JSON.stringify(Object.assign({ ownedCourses: L.map((i) => i.cid), course: (L[0] || {}).cid || 'vstep-b1', profile: { name: 'Lan', focus: W.theo ? { ex: W.theo, at: Date.now() - 6e4 } : undefined }, account: { v2: 1, v3: 1, items: L } }, W.st || {}))); }, [id, W]);
    await p.goto('about:blank'); await p.goto(B); await p.waitForTimeout(500);
    if (W.lam) { await p.evaluate((ex) => { const A = App, cid = (A.pathOf(ex || 'VSTEP').find((x) => A.sessionsOf(x).length > 1 && /b1|450/.test(x))) || 'vstep-b1', s = A.sessionsOf(cid)[0], L = A.store.lesson(s.id); L.done = true; L.did = Date.now(); A.store.get().tests = [{ id: 'p1', at: Date.now(), score: 6, max: 10, exam: ex || 'VSTEP' }]; A.store.save(); }, W.theo); }
    if (W.don) await p.evaluate(() => { const k = Object.keys(localStorage).find((x) => x.startsWith('itts-app-v1~')).replace('itts-app-v1', 'itts-ord-wait'), L = JSON.stringify([{ oid: 'DH1', tok: 't', at: Date.now(), said: Date.now(), total: 199000, lines: [] }]); localStorage.setItem('itts-ord-wait', L); if (!localStorage.getItem(k)) localStorage.setItem(k, L); });
    await p.reload(); await p.waitForTimeout(400);
    const xem = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(350); await p.waitForFunction(() => !document.querySelector('.ss-wait'), null, { timeout: 15000 }).catch(() => {}); for (let i = 0; i < 3 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(90); }
      if (ANH) { fs.mkdirSync(ANH, { recursive: true }); await p.screenshot({ path: `${ANH}/${who.replace(/[ ,]+/g, '-')}${h.replace(/[#/]+/g, '_')}.jpg`, fullPage: true, type: 'jpeg', quality: 75 }); }
      return p.evaluate(() => { const v = document.querySelector('#view'), H = (s) => [...v.querySelectorAll(s)].filter((e) => e.offsetWidth > 2 && e.checkVisibility({ contentVisibilityAuto: true })); return { at: App.loc.hash || '#/', t: v.innerText.replace(/\u00a0/g, ' '), low: v.innerText.toLowerCase(), renew: H('[data-renew]').map((e) => e.innerText.trim()), main: H('.b-r').length, tabs: H('[data-tab-ex],.ex-tabs button,.sh-seg button').map((e) => e.innerText.trim()), mod: H('.gm-row').length, plan: H('.pl-cta,.pl-home').length,
        menu: [...document.querySelectorAll('.side a')].filter((e) => e.offsetWidth).map((e) => e.getAttribute('href')) }; }); };
    const loai = await p.evaluate(() => App.loaiHV()), dung = !W.L.length ? 'moi' : /^hết hạn/.test(who) ? 'het' : 'hoc'; co(loai === dung, `đúng loại (${loai})`);
    const home = await xem('#/'), hoc = dung === 'hoc', moi = dung === 'moi', het = dung === 'het';
    co(hoc || !home.plan, `Trang chủ ${hoc ? '' : 'không '}mời đặt lộ trình đến ngày thi`); if (hoc) co(home.plan === 1, 'Trang chủ có đúng một thẻ lộ trình');
    co(/Học thử miễn phí|Bạn vẫn làm được/.test(home.t) === !hoc, 'khối học thử chỉ hiện khi chưa có khóa còn hạn');
    const du6 = Object.keys((W.st || {}).modules || {}).length === MODS.length; co((home.mod === 1) === (!hoc && !du6), 'module gọn một khối khi chưa có khóa còn hạn'); co(hoc || !/300\.000đ/.test(home.t), 'không bày giá module khi chưa có khóa còn hạn');
    co(home.renew.some((x) => /^(Mua thêm|Thêm gói)$/.test(x)) === hoc, 'nút Mua thêm chỉ có khi còn khóa'); if (het) co(home.renew.length === 1 && /Gia hạn/.test(home.renew[0]), 'Trang chủ một nút Gia hạn: ' + home.renew.join(' | '));
    if (moi) co(/Chọn lộ trình/.test(home.t) === !W.don && !home.renew.length, W.don ? 'đơn đang chờ thì mời học thử, không mời mua lần nữa' : 'nút chính là Chọn lộ trình, không có Gia hạn');
    if (/Mentor|module/.test(who) && moi) co((home.t.match(/Chọn lộ trình/g) || []).length === 1 && !/gia hạn/i.test(home.t), 'một nút Chọn lộ trình, không nhắc gia hạn khi chưa từng mua khóa');
    if (W.st && W.st.mentor) co(!/1 câu miễn phí/.test(home.t), 'đã có Mentor thì không mời hỏi thử 1 câu');
    if (W.don) co(/chờ|xác nhận|kiểm tra/i.test(home.t.slice(0, 400)), 'đơn đang chờ nằm trên cùng');
    if (W.st && W.st.gExam === 'TOEIC') { co(/TOEIC/.test(home.t) && !/VSTEP|APTIS/.test(home.t.split('Module')[0]), 'Trang chủ nói đúng kỳ thi đã chọn'); }
    if (W.w > 700) { const m = home.menu, thay = (h) => m.includes(h); co(thay('#/tien-do') === !(moi && !W.lam), 'menu Tiến độ chỉ hiện khi có gì để xem'); }
    const ten = W.theo; if (hoc) { const hero = home.t.slice(0, 260); co(hero.includes(ten) || home.t.includes('Đang học: ' + ten) || !/Đang học: (VSTEP|APTIS|TOEIC)/.test(home.t), 'đầu Trang chủ nói đúng kỳ thi đang theo'); }
    const lt = await xem('#/lo-trinh'); co(hoc ? /Ngày thi|ngày đến/.test(lt.t) : /Có khóa học thì app chia việc/.test(lt.t), `trang Lộ trình ${hoc ? 'mở được' : 'nói rõ cần có khóa'}`);
    const ho = await xem('#/ho-so'); co((ho.t.match(/Chưa mua/g) || []).length <= 1, 'Hồ sơ không bày hàng loạt ô "Chưa mua"'); if (het) co(ho.renew.length === 1, 'Hồ sơ một nút Gia hạn');
    if (/TOEIC còn/.test(who)) { const L = ho.low; co(L.indexOf('gói toeic') >= 0 && L.indexOf('gói toeic') < L.indexOf('gói vstep và aptis'), 'gói còn hạn đứng trước gói đã hết'); }
    for (const [h, ten2] of [['#/luyen-tap', 'Luyện tập'], ['#/thi-thu', 'Thi thử']]) { const v = await xem(h); const dau = v.t.split('\n').map((x) => x.trim()).find((x) => /^(VSTEP|APTIS|TOEIC)$/.test(x)); if (ten && dau && hoc) co(dau === ten || await p.evaluate(() => (document.querySelector('#view [aria-selected="true"],#view [aria-pressed="true"]') || {}).innerText || '').then((x) => x.includes(ten)), `${ten2} mở đúng kỳ thi đang theo (${dau})`);
      if (!hoc) { const T = v.t, khoa = T.search(/Mở khi (mua|gia hạn|có) /), lam = T.search(/\n(Bắt đầu|Vào thi|Làm lại)\n/); co(khoa < 0 || (lam >= 0 && lam < khoa), `${ten2} để đề làm được trước đề khóa`); } }
    const td = await xem('#/tien-do'); co(td.t.trim().length > 40, 'Tiến độ không trống');
    const dk = await xem('#/dang-ky-thi'), chiT = (hoc && W.L.every((x) => /toeic/.test(x.cid))) || (W.st && W.st.gExam === 'TOEIC'); co(/VSTEP, APTIS/.test(dk.t) || !chiT, 'Đăng ký thi nói rõ dành cho VSTEP, APTIS khi chỉ học TOEIC');
    if (moi) { const ht = await xem('#/hoc-thu'); co(ht.at === '#/' || ht.at === '', 'địa chỉ Học thử của khách đưa về Trang chủ'); }
    co(!/^Tài khoản của bạn\s*\n+\s*(Bạn có mã|Lịch sử|Đăng ký|Cài đặt)/m.test(ho.t), 'Hồ sơ không có thẻ Tài khoản trống');
    const mo = await xem('#/module'); if (moi) co(!/các khóa đã hết hạn/.test(mo.t) && !mo.renew.length, 'trang Module không nói hết hạn với người chưa từng mua khóa');
    /* Mua kèm (cột hai của khung chọn demo cũng bấm ra các ca này): thứ đang có thì thấy ở Hồ sơ, không mời mua lại; chưa có thì không nói là có */
    const cM = Object.keys((W.st || {}).modules || {}).length, BAN = await p.evaluate(() => App.modBan().map((m) => m.id)), cB = BAN.filter((k) => ((W.st || {}).modules || {})[k]).length, cT = !!(W.st || {}).mentor;
    co(/mentor theo (ngày|tuần|tháng)/.test(ho.low) === cT, 'Hồ sơ có thẻ Mentor đúng khi có Mentor'); co((ho.low.match(/đã sở hữu (\d+)/) || [])[1] === (cM ? String(cM) : undefined), `Hồ sơ ghi đúng số module (${cM})`);
    co((mo.t.match(/^Đã mua$/gm) || []).length + (mo.t.match(/^Tạm khóa/gm) || []).length >= cB && (mo.t.match(/^(Mua|Liên hệ tư vấn viên)$/gm) /* đang tạm tắt mua thì là nút liên hệ */ || []).length === BAN.length - cB, `trang Module: ${BAN.length - cB} nút Mua cho module đang bán mà chưa có`);
    co((mo.t.match(/^Tạm khóa$/gm) || []).length >= MODS.length - BAN.length && (mo.t.match(/Bạn đã mua\. Module đang cập nhật/g) || []).length === cM - cB, 'module đang tạm khóa: có nhãn, người đã mua thấy lời báo không phải mua lại');
    co(new RegExp(`đã có đủ ${BAN.length} module`).test(mo.t) === (cB === BAN.length) && (cB < BAN.length || !/giảm 10%|một module/.test(mo.t)), 'đủ module thì không nhắc giá, mức giảm'); if (cB === BAN.length && hoc) co(!/Module luyện thêm/.test(home.t), 'đủ module thì Trang chủ không mời mua module');
    if (!hoc && !cB) { const so = (t, x) => (t.replace(/\n/g, ' ').match(new RegExp('Nghe chép chính tả ' + x + ' (\\d+)')) || [])[1]; const a = so(home.t, 'Thử'), b2 = so(mo.t, 'Dùng thử'); co(a && a === b2, `số bài thử module ở Trang chủ và trang Module như nhau (${a}, ${b2})`); }
    const kh = await xem('#/khoa-hoc'); if (/TOEIC còn/.test(who)) co(/Mục tiêu TOEIC/.test(kh.t) && kh.t.indexOf('Mục tiêu TOEIC') < kh.t.indexOf('Đã hết hạn học'), 'trang Khóa học: khóa còn hạn đứng trước khóa đã hết');
    await xem('#/hoi-mentor');
    co(!errs.length, 'không lỗi JS ' + (errs[0] || '')); await c.close(); return out;
  };
  const DS = Object.keys(WHO).filter((k) => !ONLY || k.includes(ONLY)); /* chạy 4 loại một lúc */
  await Promise.all([0, 1, 2, 3].map(async () => { for (let k; (k = DS.shift());) { try { KQ.push([k, await mot(k)]); } catch (e) { KQ.push([k, [[false, `${k}: ${e.message.split('\n')[0]}`]]]); } } }));
  Object.keys(WHO).forEach((k) => { const r = KQ.find((x) => x[0] === k); if (!r) return; const sai = r[1].filter((x) => !x[0]); sai.forEach((x) => say(false, x[1])); if (!sai.length) say(true, `${k}: ${r[1].length} điều đều đúng`); });
  await b.close(); console.log(fail ? `\n${fail} lỗi` : '\nAi thấy khối nào: đúng cho mọi loại học viên'); process.exit(fail ? 1 : 0);
})();
