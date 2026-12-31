/* Luyện tập: bấm Làm bài thì hiện hộp chọn Có bấm giờ hay Không bấm giờ (anh 31/12/2026), ở mọi cửa vào bài luyện; đề mini có bấm giờ chạy một đồng hồ cho cả đề.
   Chạy: python3 scripts/may-chu.py & node scripts/chon-gio-test.js   (~1 phút; smoke-test.js tự gọi). ANH=/tmp/cg: chụp từng ca. Không gọi máy chủ thật. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs');
const B = process.env.BASE || 'http://localhost:8765/index.html', ANH = process.env.ANH; if (ANH) fs.mkdirSync(ANH, { recursive: true });
const mua = ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'].map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - 4e8, months: 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
let hong = 0, dat = 0;
(async () => {
  const b = await chromium.launch();
  const mo = async (who, w) => {
    const c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 800 }, isMobile: w < 700, hasTouch: w < 700, deviceScaleFactor: ANH ? 2 : 1 }), p = await c.newPage(), T = (s) => `${who} ${w}px: ${s}`;
    const co = (ok, s) => { if (ok) dat++; else { hong++; console.log('FAIL ' + T(s)); } };
    p.on('pageerror', (e) => co(false, 'lỗi JS ' + e.message)); await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(([who, L]) => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('itts-tour-off', '1'); if (who === 'khach') { sessionStorage.setItem('itts-login', ''); return; }
      sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }])); const I = who === 'chua-mua' ? [] : L;
      localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ ownedCourses: I.map((i) => i.cid), course: 'vstep-b1', profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items: I } })); }, [who, mua]);
    const toi = async (h, cho) => { await p.goto('about:blank'); await p.goto(B + h); await p.waitForSelector(cho, { timeout: 25000 }); await p.waitForTimeout(250); };
    const hash = () => p.evaluate(() => App.loc.hash), hop = '.cg-hop', ho = () => p.locator(hop).count(), chup = async (ten) => { if (ANH) { await p.waitForTimeout(250); await p.screenshot({ path: `${ANH}/${who}-${w}-${ten}.png` }); } };
    const chon = async (v) => { await p.click(`${hop} [data-dlg=${v}]`); await p.waitForSelector('.lesson'); await p.waitForTimeout(250); };
    return { p, co, toi, hash, ho, chup, chon, hop, c };
  };
  /* 1. Mọi loại đề, mọi cửa vào, từng người dùng */
  for (const [who, w] of [['co-khoa', 1366], ['co-khoa', 390], ['chua-mua', 1366], ['khach', 390]]) for (const ky of ['vstep', 'aptis']) {
    const { p, co, toi, hash, ho, chup, chon, hop, c } = await mo(who, w), kho = '#/luyen-tap/kho-de-' + ky;
    await toi(kho, '.ltd [data-start]'); co(!await p.locator('[data-timer], .ltd input[type=checkbox]').count(), ky + ' không còn ô Bấm giờ');
    /* Từng thẻ theo dạng: hộp đúng chữ của kỹ năng, Đóng thì ở nguyên trang */
    const ma = await p.$$eval('.ltd [data-start]', (L) => L.map((x) => x.dataset.start));
    for (const id of ma) { await p.click(`[data-start="${id}"]`); const d = await p.evaluate((id) => { const T = App.PRACTICE.find((x) => x.id === id), n = document.querySelector('.cg-hop'); return n && { chu: n.innerText, sk: T.skill, phut: T.mins, tran: n.scrollWidth > n.clientWidth + 1, ten: T.title }; }, id);
      const can = d && (d.sk === 'speaking' ? /soạn bài/ : d.sk === 'writing' ? /bài mẫu/ : /đáp án/); co(d && can.test(d.chu) && d.chu.includes(d.ten) && !d.tran && !/[{}]|undefined/.test(d.chu) && (d.sk === 'speaking' || d.chu.includes(d.phut + ' phút')), `${id}: hộp chọn (${d && d.chu.replace(/\s+/g, ' ')})`);
      if (id === ma[0]) await chup(ky + '-hop'); await p.click(hop + ' .dlg-x'); await p.waitForTimeout(90); co(await hash() === kho && !await ho(), id + ': Đóng thì ở nguyên trang'); }
    /* Nút Quay lại của trình duyệt chỉ đóng hộp */
    await p.click(`[data-start="${ma[0]}"]`); await p.goBack(); await p.waitForTimeout(150); co(await hash() === kho && !await ho(), ky + ' Quay lại đóng hộp, không rời trang');
    /* Có bấm giờ: màn chờ, Bắt đầu, đồng hồ chạy; thoát ra thẻ ghi đang làm, bấm lại thì vào thẳng */
    await p.click(`[data-start="${ma[0]}"]`); await chon('gio'); co(/\/bam-gio$/.test(await hash()) && await p.locator('[data-act=begin]').count() === 1, ky + ' có bấm giờ: màn chờ ' + await hash());
    await p.click('[data-act=begin]'); await p.waitForSelector('#tleft'); await p.click('.exam-bar a.ib'); await p.click('.dlg [data-dlg="1"]'); await p.waitForSelector('.ltd [data-start]'); await p.waitForTimeout(250);
    co(/Làm tiếp/.test(await p.textContent(`[data-start="${ma[0]}"]`)), ky + ' đang bấm giờ: nút Làm tiếp'); await p.click(`[data-start="${ma[0]}"]`); await p.waitForSelector('#tleft'); co(/\/bam-gio$/.test(await hash()), ky + ' làm tiếp: không hỏi lại');
    /* Bảng Chọn bài: bấm số cũng hỏi, Đóng thì còn bảng */
    await toi(kho, '.ltd [data-chon]'); await p.locator('.ltd [data-chon]').nth(1).click(); await p.locator('.ltd-hop a.ltd-o:not(.dang)').first().click(); co(await ho() === 1, ky + ' Chọn bài: có hộp chọn'); await p.click(hop + ' .dlg-x'); await p.waitForTimeout(100); co(await p.locator('.ltd-hop').count() === 1, ky + ' đóng hộp thì còn bảng số');
    await p.locator('.ltd-hop a.ltd-o:not(.dang)').first().click(); await chon('khong'); co(/\/khong-bam-gio$/.test(await hash()) && !await p.locator('.dlg-back').count() && !await p.locator('#tleft').count(), ky + ' Chọn bài, không bấm giờ: ' + await hash()); await p.goBack(); await p.waitForTimeout(300); co(await hash() === kho, ky + ' từ bài Quay lại về kho ' + await hash());
    /* Đề mini */
    await toi(kho, '.ltd [data-ltab=mini]'); await p.click('.ltd [data-ltab=mini]'); await p.waitForTimeout(150); const mini = await p.$$eval('.ltd [data-start]', (L) => L.map((x) => x.dataset.start));
    for (const id of mini) { await p.click(`[data-start="${id}"]`); co(await ho() === 1, id + ': đề mini có hộp chọn'); if (id === mini[0]) await chup(ky + '-hop-mini'); await p.click(hop + ' .dlg-x'); await p.waitForTimeout(90); }
    if (mini.length) { await p.click(`[data-start="${mini[0]}"]`); await chon('khong'); co(/\/khong-bam-gio$/.test(await hash()) && !await p.locator('#tleft').count(), 'mini không bấm giờ như cũ'); }
    await c.close();
  }
  /* 2. Đề mini có bấm giờ, từng kỹ năng: khóa phần đã xong, xong cả đề mới có đáp án, kết quả vào hồ sơ */
  for (const [id, w] of [['vstep-mini-nghe-04-1', 1366], ['vstep-mini-doc-04-1', 390], ['aptis-mini-viet-04', 390], ['aptis-mini-core-04-1', 1366], ['vstep-mini-noi-04', 390]]) {
    const { p, co, toi, hash, chup, c } = await mo('co-khoa', w), noi = /noi/.test(id), U = `#/luyen-tap/tong-hop/${id}/bam-gio`;
    await toi('#/luyen-tap', '.ltd'); await toi(U, noi ? '.mx-home' : '[data-act=begin]');
    if (!noi) { await chup(id + '-cho'); co(!await p.locator('.mx-row, [data-q]').count(), id + ' chưa bấm Bắt đầu thì chưa hiện đề'); await p.click('[data-act=begin]'); await p.waitForSelector('#tleft'); }
    await chup(id + '-phan'); const n = await p.locator('.mx-list .mx-row').count(); await p.click('.mx-acts [data-mix]');
    for (let i = 0; i < n; i++) {
      await p.waitForFunction((i) => { const s = document.querySelector('.mk-step.on'); return s && s.dataset.mix === String(i); }, i, { timeout: 8000 }).catch(() => co(false, `${id}: không sang phần ${i + 1}`)); await p.waitForTimeout(200);
      co(!await p.locator(noi ? '.sn' : '[data-pchk], .sn, .transcript').count(), `${id} phần ${i + 1}: không có nút Kiểm tra, chỗ soạn, lời thoại`); if (!i) await chup(id + '-lam');
      if (noi) { while (await p.locator('.mk-step.on').getAttribute('data-mix') === String(i) && await p.locator('[data-act=snext]').count()) { await p.click('[data-act=snext]'); await p.waitForTimeout(160); if (i === n - 1 && !/bam-gio$/.test(await hash())) break; if (/khong-bam-gio$/.test(await hash())) break; } }
      else { const the = p.locator('[data-rltab=q]'); if (await the.count() && await the.first().isVisible()) await the.first().click(); const o = p.locator('.opt[data-q]').first(); if (await o.count()) await o.click(); await p.click('[data-act=submit]'); const h = p.locator('.dlg [data-dlg=nop], .dlg [data-dlg=cham]').first(); await p.waitForTimeout(200); if (await h.count()) await h.click(); }
      await p.waitForTimeout(350);
      if (i === 0 && n > 1) { if (!noi) { await p.reload(); await p.waitForSelector('.mk-step.on'); await p.waitForTimeout(300); co(await p.locator('#tleft').count() === 1 && await p.locator('.mk-step.on').getAttribute('data-mix') === '1', id + ' tải lại trang: ở nguyên phần 2, đồng hồ chạy tiếp'); }
        await p.click('.mk-step[data-mix="0"]'); await p.waitForTimeout(150); co(await p.locator('.mk-step.on').getAttribute('data-mix') === '1', id + ' phần đã xong không mở lại được khi chưa xong đề'); }
    }
    await p.waitForFunction(() => /khong-bam-gio$/.test(App.loc.hash) && document.querySelector('.mx-res'), null, { timeout: 9000 }).catch(() => {}); await chup(id + '-xong');
    const r = await p.evaluate((id) => { const s = App.store.get(); return { h: App.loc.hash, res: !!document.querySelector('.mx-res'), t: s.tests.filter((x) => x.id === id).map((x) => x.title), mix: !!(s.mix || {})[id], ss: sessionStorage.getItem('itts-exam-' + id) }; }, id);
    co(r.res && r.t.length === 1 && /có bấm giờ/.test(r.t[0]) && r.mix && !r.ss, id + ' xong đề: màn kết quả, một dòng lịch sử ' + JSON.stringify(r));
    await p.click('.mx-list [data-mix="0"]'); await p.waitForTimeout(300); if (!noi) co(await p.locator('[data-act=again]').count() > 0, id + ' xem lại được phần đã làm'); await p.goBack(); await p.waitForTimeout(300); co(await p.locator('.mx-res').count() === 1, id + ' Quay lại về kết quả');
    /* Làm lại cả đề: cùng hộp chọn */
    await p.click('[data-mixall]'); co(await p.locator('.cg-hop').count() === 1 && /thay các câu trả lời/.test(await p.textContent('.cg-hop')), id + ' làm lại cả đề: hỏi cách làm'); await chup(id + '-lam-lai'); await p.click('.cg-hop [data-dlg=khong]'); await p.waitForTimeout(300); co(!await p.locator('.mx-res').count(), id + ' làm lại không bấm giờ: đề trống');
    await c.close();
  }
  /* 3. Hết giờ giữa đề mini: tự nộp mọi phần, giữ câu đã làm */
  { const { p, co, toi, c } = await mo('co-khoa', 1366), id = 'vstep-mini-doc-04-1'; await toi(`#/luyen-tap/tong-hop/${id}/bam-gio`, '[data-act=begin]'); await p.clock.install(); await p.click('[data-act=begin]'); await p.click('.mx-acts [data-mix]'); await p.waitForSelector('.opt[data-q]'); await p.click('.opt[data-q]'); await p.clock.runFor(31 * 6e4);
    await p.clock.runFor(3000); const r = await p.evaluate((id) => { const s = App.store.get(), D = (s.mix || {})[id] || { p: {} }; return { h: App.loc.hash, t: s.tests.filter((x) => x.id === id).length, done: Object.values(D.p).filter((x) => x.done).length, cau: Object.keys((D.p[0] || {}).picks || {}).length, res: !!document.querySelector('.mx-res') }; }, id); co(r.t === 1 && r.done === 2 && r.cau === 1 && r.res, 'hết giờ: ' + JSON.stringify(r)); await c.close(); }
  { const { p, co, toi, hash, c } = await mo('co-khoa', 390), id = 'vstep-mini-doc-04-1'; await toi(`#/luyen-tap/tong-hop/${id}/bam-gio`, '[data-act=begin]'); await p.clock.install(); await p.click('[data-act=begin]'); await p.clock.runFor(31 * 6e4); await p.clock.runFor(3000); const r = await p.evaluate((id) => App.store.get().tests.filter((x) => x.id === id), id); co(r.length === 1 && r[0].trang && r[0].score10 == null, 'hết giờ mà chưa làm câu nào: không ghi điểm 0 ' + JSON.stringify(r));
    /* đang dở không bấm giờ mà mở địa chỉ /bam-gio: làm tiếp bài dở, không đè */
    await p.evaluate(() => { const s = App.store.get(); s.mix = { 'vstep-mini-doc-04-2': { p: { 0: { picks: { 0: 1 } } } } }; App.store.save(); }); await toi('#/luyen-tap/tong-hop/vstep-mini-doc-04-2/bam-gio', '.mx-home'); co(!await p.locator('[data-act=begin], #tleft').count(), 'bài dở không bấm giờ không bị đè');
    /* đề TOEIC soạn tay: không hỏi */
    const tq = await p.evaluate(() => { const T = App.PRACTICE.find((x) => x.skill === 'mixed' && !x._ol); if (T) App.chonGio(T.id); return T && T.id; }); await p.waitForTimeout(200); co(!tq || !await p.locator('.cg-hop').count(), 'đề Tổng hợp TOEIC không hỏi bấm giờ'); await c.close(); }
  /* 4. Cửa vào khác: Tiến độ, Lộ trình; bài không bấm giờ đang dở vào thẳng; link cũ */
  { const { p, co, toi, hash, ho, chon, c } = await mo('co-khoa', 1366);
    await toi('#/tien-do', '.content'); const a = p.locator('a[href*="#/luyen-tap/"]:not([href*="kho-de"]):not([href*="so-cau"]):not([href*="luyen-nhanh"]):not([href*="dang-cau"]):not([href$="luyen-tap/"])'); if (await a.count()) { await a.first().click(); co(await ho() === 1, 'Tiến độ: bấm làm bài đầu tiên cũng hỏi'); await chon('khong'); co(/khong-bam-gio$/.test(await hash()), 'Tiến độ vào bài'); } else console.log('(Tiến độ không có link bài luyện với người này)');
    await toi('#/luyen-tap/kho-de-vstep', '.ltd [data-start]'); const id = await p.locator('.ltd [data-start]').first().getAttribute('data-start'); await p.click(`[data-start="${id}"]`); await chon('khong'); await p.waitForSelector('.opt[data-q]'); await p.click('.opt[data-q]'); await p.click('.exam-bar a.ib'); await p.waitForSelector(`[data-start="${id}"]`); await p.waitForTimeout(200); await p.click(`[data-start="${id}"]`); await p.waitForTimeout(300); co(/khong-bam-gio$/.test(await hash()) && !await ho(), 'bài không bấm giờ đang dở: vào thẳng');
    await toi('#/luyen-tap/doc/de-1', '[data-act=begin]'); co(true, 'link cũ vẫn mở'); await c.close(); }
  await b.close(); console.log(hong ? `\n${hong} lỗi, ${dat} đạt` : `Chọn có bấm giờ hay không: ${dat} ca đều đạt`); process.exit(hong ? 1 : 0);
})();
