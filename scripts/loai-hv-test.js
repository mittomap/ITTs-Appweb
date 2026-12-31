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
    /* Thẻ học thử (docs/10 mục 80): đủ tên, mô tả, chân thẻ; số đề đúng số đang mở của kỳ thi mà trang đó mở ra */
    if (!hoc) { const the = await p.$$eval('.f-open-the', (L) => L.map((a) => ({ h: a.getAttribute('href'), t: a.innerText.replace(/\u00a0/g, ' '), dong: a.innerText.split('\n').filter((x) => x.trim()).length, cao: a.offsetHeight }))), mo = (await p.evaluate(() => { const A = App, f = (D, k) => { const K = A.testExams(D), m = A.pickExam(), ky = K.includes(m) ? m : K[0]; return [ky, A.tryCount(ky)[k] + ' đề ' + ky]; }, [a, x] = f(A.PRACTICE, 'p'), [b, y] = f(A.MOCKS, 'm'); return { ['#/luyen-tap/kho-de-' + a.toLowerCase()]: x, ['#/thi-thu/kho-de-' + b.toLowerCase()]: y }; }));
      const can = Object.keys(mo).filter((h) => !/^0 /.test(mo[h])); /* kỳ thi đang tạm khóa đề: không mời làm thử */ co(the.length === can.length + (moi && !(W.st && W.st.mentor) ? 1 : 0) && the.every((x) => x.dong === 3 && !/[{}]|undefined/.test(x.t)), `${the.length} thẻ học thử, mỗi thẻ đủ tên, mô tả, chữ ở chân thẻ`);
      co(Object.keys(mo).every((h) => (can.includes(h) ? the.some((x) => x.h === h && x.t.includes(mo[h])) : !the.some((x) => x.h === h))), `thẻ ghi đúng số đề đang mở: ${Object.values(mo).join(', ')}`);
      if (W.w > 860) co(new Set(the.map((x) => x.cao)).size === 1, 'các thẻ học thử cao bằng nhau'); }
    /* Học thử không chen vào luồng tư vấn, gia hạn (anh chọn 31/12/2026: "Bỏ 8 chỗ, giữ câu làm thử tại chỗ") */
    if (het) co(!/Học (thử|lại) Bài 1/.test(home.t), 'hết hạn: không mời học lại Bài 1'); if (moi && /Chọn lộ trình/.test(home.t)) co(!/Học thử Bài/.test(home.t), 'chưa mua: cạnh nút Chọn lộ trình không có nút học thử');
    co((home.mod === 1) === !hoc, 'module gọn một khối khi chưa có khóa còn hạn'); co(hoc || !/300\.000đ/.test(home.t), 'không bày giá module khi chưa có khóa còn hạn');
    co(home.renew.some((x) => /^(Mua thêm|Thêm gói)$/.test(x)) === hoc, 'nút Mua thêm chỉ có khi còn khóa'); if (het) co(home.renew.length === 1 && /Gia hạn/.test(home.renew[0]), 'Trang chủ một nút Gia hạn: ' + home.renew.join(' | '));
    if (moi) co(/Chọn lộ trình/.test(home.t) === !W.don && !home.renew.length, W.don ? 'đơn đang chờ thì mời học thử, không mời mua lần nữa' : 'nút chính là Chọn lộ trình, không có Gia hạn');
    if (/Mentor|module/.test(who) && moi) co((home.t.match(/Chọn lộ trình/g) || []).length === 1 && !/gia hạn/i.test(home.t), 'một nút Chọn lộ trình, không nhắc gia hạn khi chưa từng mua khóa');
    if (W.st && W.st.mentor) co(!/1 câu miễn phí/.test(home.t), 'đã có Mentor thì không mời hỏi thử 1 câu');
    if (W.don) co(/chờ|xác nhận|kiểm tra/i.test(home.t.slice(0, 400)), 'đơn đang chờ nằm trên cùng');
    if (W.st && W.st.gExam === 'TOEIC') { /* nút học thử ghi tên kỳ thi đã bỏ (31/12/2026): soi nút Chọn lộ trình có mở đúng TOEIC */ await xem('#/'); const di = await p.evaluate(() => { const e = [...document.querySelectorAll('#view a')].find((x) => /Chọn\slộ\strình/.test(x.innerText)); return e ? e.getAttribute('href') : ''; });
      co(/toeic/i.test(di) && !/VSTEP|APTIS/.test(home.t.split('Module')[0]), 'Trang chủ mở đúng kỳ thi đã chọn: ' + di); }
    if (W.w > 700) { const m = home.menu, thay = (h) => m.includes(h); co(thay('#/tien-do') === !(moi && !W.lam), 'menu Tiến độ chỉ hiện khi có gì để xem'); }
    const ten = W.theo; if (hoc) { const hero = home.t.slice(0, 260); co(hero.includes(ten) || home.t.includes('Đang học: ' + ten) || !/Đang học: (VSTEP|APTIS|TOEIC)/.test(home.t), 'đầu Trang chủ nói đúng kỳ thi đang theo'); }
    const lt = await xem('#/lo-trinh'); co(hoc ? /Ngày thi|ngày đến/.test(lt.t) : /Có khóa học thì app chia việc/.test(lt.t), `trang Lộ trình ${hoc ? 'mở được' : 'nói rõ cần có khóa'}`);
    const ho = await xem('#/ho-so'); co((ho.t.match(/Chưa mua/g) || []).length <= 1, 'Hồ sơ không bày hàng loạt ô "Chưa mua"'); if (het) co(ho.renew.length === 1, 'Hồ sơ một nút Gia hạn');
    if (/TOEIC còn/.test(who)) { const L = ho.low; co(L.indexOf('gói toeic') >= 0 && L.indexOf('gói toeic') < L.indexOf('gói vstep và aptis'), 'gói còn hạn đứng trước gói đã hết'); }
    for (const [h, ten2] of [['#/luyen-tap', 'Luyện tập'], ['#/thi-thu', 'Thi thử']]) { const v = await xem(h); const dau = v.t.split('\n').map((x) => x.trim()).find((x) => /^(VSTEP|APTIS|TOEIC)$/.test(x)); if (ten && dau && hoc) co(dau === ten || await p.evaluate(() => (document.querySelector('#view [aria-selected="true"],#view [aria-pressed="true"]') || {}).innerText || '').then((x) => x.includes(ten)), `${ten2} mở đúng kỳ thi đang theo (${dau})`);
      if (!hoc) { const T = v.t, khoa = T.search(/Mở khi (mua|gia hạn|có) /), lam = T.search(/\n(Bắt đầu|Vào thi|Làm lại|(?:Làm|Làm lại|Làm tiếp)\s(?:bài|đề)\s\d+)\n/); co(khoa < 0 || (lam >= 0 && lam < khoa), `${ten2} để đề làm được trước đề khóa`); } }
    const td = await xem('#/tien-do'); co(td.t.trim().length > 40, 'Tiến độ không trống');
    const dk = await xem('#/dang-ky-thi'), chiT = (hoc && W.L.every((x) => /toeic/.test(x.cid))) || (W.st && W.st.gExam === 'TOEIC'); co(/VSTEP, APTIS/.test(dk.t) || !chiT, 'Đăng ký thi nói rõ dành cho VSTEP, APTIS khi chỉ học TOEIC');
    if (moi) { const ht = await xem('#/hoc-thu'); co(ht.at === '#/' || ht.at === '', 'địa chỉ Học thử của khách đưa về Trang chủ'); }
    co(!/^Tài khoản của bạn\s*\n+\s*(Bạn có mã|Lịch sử|Đăng ký|Cài đặt)/m.test(ho.t), 'Hồ sơ không có thẻ Tài khoản trống');
    const mo = await xem('#/module'); if (moi) co(!/các khóa đã hết hạn/.test(mo.t) && !mo.renew.length, 'trang Module không nói hết hạn với người chưa từng mua khóa');
    /* Module mở hết cho mọi người, không bán riêng, không khóa (anh 30/12/2026); đơn module cũ không còn hiện thành quyền ở Hồ sơ. Mentor đang có thì thấy ở Hồ sơ */
    const cT = !!(W.st || {}).mentor; co(/mentor theo (ngày|tuần|tháng)/.test(ho.low) === cT, 'Hồ sơ có thẻ Mentor đúng khi có Mentor'); co(!/module/.test(ho.low.replace(/module khác/g, '')), 'Hồ sơ không còn dòng quyền module');
    const CAM = /Mua để mở|Mua module|Tạm khóa|Dùng thử|Đã mua|đã sở hữu|mua kèm|giá/i; co(!CAM.test(mo.t) && (mo.t.match(/^Vào học$/gm) || []).length === MODS.length, 'trang Module: 6 thẻ Vào học, không khóa, không giá');
    co(!/Mua kèm khóa|mỗi module giá|Thử \d+ (bài|topic|nhóm)/i.test(home.t), 'Trang chủ không mời mua module');
    for (const h of await p.evaluate(() => [['shadowing', App.SHADOW], ['cau-mau', App.PHRASES], ['nhin-tranh', App.PIC_SETS], ['tu-vung', App.VTOPICS], ['nghe-chep', App.CHEP]].map(([g, L]) => '#/module/' + g + '/' + L.at(-1).id))) { const v = await xem(h); co(v.at === h && !CAM.test(v.t.replace(/đánh giá/gi, '')), 'vào được bài cuối ' + h.split('/')[2]); }
    const kh = await xem('#/khoa-hoc'); if (/TOEIC còn/.test(who)) co(/Mục tiêu TOEIC/.test(kh.t) && kh.t.indexOf('Mục tiêu TOEIC') < kh.t.indexOf('Đã hết hạn học'), 'trang Khóa học: khóa còn hạn đứng trước khóa đã hết');
    await xem('#/hoi-mentor');
    /* Không thẻ đầu trang chỉ lặp tên trang (anh 30/12/2026: "Bỏ tab đầu lộ trình đến ngày"; docs/10 mục 7): thẻ .ph phải có nút hay lựa chọn */
    for (const h of ['#/lo-trinh', '#/bai-giao', '#/thi-thu', '#/luyen-tap', '#/luyen-tap/so-cau-sai', '#/thi-thu/so-cau-sai', '#/khoa-hoc/vstep-b1/so-cau-sai', '#/dang-ky-thi', '#/tien-do', '#/ho-so']) { const v = await xem(h), du = await p.evaluate(() => [...document.querySelectorAll('#view .ph')].filter((e) => !e.querySelector('.btn, button, a, select, input')).map((e) => e.innerText.slice(0, 60))); co(v.t.trim().length > 20 && !du.length, `${h}: không thẻ chỉ lặp tên trang ${du}`); }
    co(!errs.length, 'không lỗi JS ' + (errs[0] || '')); await c.close(); return out;
  };
  /* Khách: ngoài menu, chân trang thì trang chủ, Học phí, trang chặng, Tư vấn không có link nào rủ sang Học thử (31/12/2026) */
  const khach = async () => { const c = await b.newContext({ viewport: { width: 1366, height: 768 } }), p = await c.newPage(); await p.route(/script\.google\.com|youtube|ytimg/, (r) => r.abort());
    await p.addInitScript(() => { sessionStorage.setItem('itts-login', ''); localStorage.setItem('itts-tour-off', '1'); }); await p.goto(B); await p.waitForTimeout(500);
    for (const h of ['#/', '#/khoa-hoc', '#/khoa-hoc/vstep-b1', '#/tu-van']) { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(600);
      const r = await p.evaluate(() => ({ khach: !!document.querySelector('.g-top'), L: [...document.querySelectorAll('a,button')].filter((e) => e.offsetWidth && !e.closest('.g-top,footer,nav') && (/hoc-thu/.test(e.getAttribute('href') || '') || e.matches('[data-trystart]') || /^học\sthử\sbài/i.test(e.innerText.trim()))).map((e) => e.innerText.trim().slice(0, 40)) }));
      say(r.khach && !r.L.length, `khách ở ${h}: không lời mời học thử ngoài menu, chân trang ${r.khach ? r.L.join(' | ') : '(không phải màn khách)'}`); }
    await c.close(); };
  if (!ONLY || ONLY === 'khách') await khach();
  const DS = Object.keys(WHO).filter((k) => !ONLY || k.includes(ONLY)); /* chạy 4 loại một lúc */
  await Promise.all([0, 1, 2, 3].map(async () => { for (let k; (k = DS.shift());) { try { KQ.push([k, await mot(k)]); } catch (e) { KQ.push([k, [[false, `${k}: ${e.message.split('\n')[0]}`]]]); } } }));
  Object.keys(WHO).forEach((k) => { const r = KQ.find((x) => x[0] === k); if (!r) return; const sai = r[1].filter((x) => !x[0]); sai.forEach((x) => say(false, x[1])); if (!sai.length) say(true, `${k}: ${r[1].length} điều đều đúng`); });
  await b.close(); console.log(fail ? `\n${fail} lỗi` : '\nAi thấy khối nào: đúng cho mọi loại học viên'); process.exit(fail ? 1 : 0);
})();
