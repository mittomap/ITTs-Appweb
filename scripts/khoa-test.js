/* Trang khóa: mọi chặng của một kỳ thi trên một trang (src/js/views/khoa.js, cột danh sách bài trong views/lesson.js).
   Chặng đang học mở sẵn, chặng khác thu gọn; link của chặng nào mở đúng chặng đó; quyền vào bài không đổi. Máy tính và điện thoại.
   Chạy: python3 scripts/may-chu.py & node scripts/khoa-test.js   (~30 giây; smoke-test.js tự gọi). Không gọi máy chủ thật. */
const { chromium } = require('./chu-thuong.js');
const B = process.env.BASE || 'http://localhost:8765/index.html', DAY = 864e5;
const VA = ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'];
const goi = (ids, ago, le) => ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: 6, bundle: le ? undefined : cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
const WHO = { 'đang học': { L: goi(VA, 20), pf: { starts: { APTIS: 'aptis-b1' }, focus: { ex: 'APTIS', at: Date.now() } } }, 'chưa chọn chặng': { L: goi(VA, 1), pf: { focus: { ex: 'APTIS', at: Date.now() } } }, 'mua lẻ một chặng': { L: goi(['vstep-b1'], 20, 1), pf: {} }, 'hết hạn': { L: goi(VA, 240), pf: {} }, 'chưa mua': { L: [], pf: {} }, khách: { G: 1 } };
let fail = 0; const say = (ok, t) => { if (!ok) fail++; console.log((ok ? 'OK  ' : 'LỖI ') + t); };
(async () => {
  const b = await chromium.launch();
  const chay = async (who, w) => {
    const W = WHO[who], c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 768 }, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' }), p = await c.newPage(), errs = []; p.on('pageerror', (e) => errs.push(e.message));
    const co = (ok, t) => say(!!ok, `${w}px ${who}: ${t}`);
    await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort()); await p.addInitScript(() => addEventListener('DOMContentLoaded', () => setTimeout(() => { const s = document.createElement('style'); s.textContent = '#view{margin-top:-11px}'; document.head.append(s); }, 250))); /* như phông chữ tới muộn: trang co lại 11px sau khi đã cuộn, chặng vẫn phải đúng chỗ (CI 23/12/2026) */ await p.goto(B);
    await p.evaluate((W) => { localStorage.clear(); localStorage.setItem('itts-tour-off', '1'); if (W.G) return sessionStorage.setItem('itts-login', ''); /* rỗng = khách, thiếu = máy tự vào demo */ sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ ownedCourses: W.L.map((i) => i.cid), profile: Object.assign({ name: 'Lan' }, W.pf), account: { v2: 1, v3: 1, items: W.L } })); }, W);
    const to = async (h) => { await p.goto('about:blank'); await p.goto(B + h).catch(() => {}); await p.waitForSelector('.kc-s, #full'); await p.waitForTimeout(500); };
    const xem = () => p.evaluate(() => ({ at: App.loc.hash, L: [...document.querySelectorAll('.kc-s')].map((e) => e.dataset.ckid), mo: [...document.querySelectorAll('.kc-s.mo')].map((e) => e.dataset.ckid), top: (document.querySelector('.kc-s.mo') || document.body).getBoundingClientRect().top, bar: document.querySelector('.topbar').getBoundingClientRect().bottom, y: scrollY, hero: (document.querySelector('.hz-t, .course-hero h2, .st-ask h2') || {}).innerText || '', go: ((document.querySelector('.hz [data-tour-at=course-go]') || { getAttribute: () => '' }).getAttribute('href')), ngang: document.documentElement.scrollWidth > innerWidth + 1 }));
    const V = who === 'mua lẻ một chặng', ex = V ? 'vstep' : 'aptis', duoi = ex + '-b2', C = ex + '-b1';
    await to('#/khoa-hoc/' + C); let v = await xem();
    co(['a2', 'b1', 'b2'].every((x) => v.L.includes(ex + '-' + x)) && v.mo.join() === C && !v.ngang, `đủ các chặng, chỉ mở chặng trong link (${v.L.length} chặng)`);
    if (who === 'đang học' || V) co(v.y === 0 && v.go.includes(C + '/buoi-1'), 'link chặng đang học: ở đầu trang, có nút vào bài');
    if (who === 'chưa chọn chặng') co(/bắt đầu|từ đâu|chặng nào/i.test(v.hero) && !v.go, 'hỏi bắt đầu từ chặng nào, không gán sẵn: ' + v.hero);
    if (W.G || who === 'chưa mua') co(/Khóa APTIS/.test(v.hero) && await p.locator('.course-hero .price').isVisible(), 'đầu trang nói về cả khóa, có giá'); if (who === 'hết hạn') co(await p.locator('#view button[data-renew]').count() === 1, 'đúng một nút Gia hạn');
    /* link chặng dưới: cuộn tới đúng chặng, khối đầu trang vẫn nói chặng đang học */
    await to('#/khoa-hoc/' + duoi); v = await xem(); co(v.mo.join() === duoi && v.top >= v.bar - 2 && v.top < (who === 'đang học' || V ? v.bar + 30 : 844 * 0.7), `link chặng B2: mở đúng chặng, nhìn thấy ngay (cách thanh trên ${Math.round(v.top - v.bar)}px)`);
    if (who === 'đang học' || V) co(v.go.includes(C + '/buoi-1'), 'đang xem chặng khác thì nút Học tiếp vẫn vào chặng đang học');
    /* bấm mở chặng khác: chặng cũ thu gọn, địa chỉ đổi theo, không thêm mục lịch sử; bấm lần nữa thu gọn hết */
    const n0 = await p.evaluate(() => history.length); await p.click(`[data-ck="${ex}-a2"]`); await p.waitForTimeout(150); v = await xem();
    co(v.mo.join() === ex + '-a2' && v.at === '#/khoa-hoc/' + ex + '-a2' && await p.evaluate(() => history.length) === n0 && Math.abs(v.top - v.bar) < 30 + (v.y === 0 ? 999 : 0), 'bấm chặng khác: mở chặng đó, thu chặng cũ, địa chỉ đổi theo');
    await p.click(`[data-ck="${ex}-a2"]`); await p.waitForTimeout(150); co(!(await xem()).mo.length, 'bấm lần nữa: thu gọn hết');
    /* bấm bài chưa có quyền vẫn bị chặn như cũ */
    const q = await p.evaluate((d) => { const A = App, S = A.sessionsOf(d); return [A.sessionOpen(d, S[1].id), A.courseAccess(d)]; }, duoi); co(q[0] === (who === 'đang học' || who === 'chưa chọn chặng'), `quyền vào bài 2 của B2 giữ nguyên (${q})`);
    if (who === 'đang học') {
      await to('#/khoa-hoc/aptis'); v = await xem(); co(v.mo.join() === 'aptis-b1' && v.at === '#/khoa-hoc/aptis-b1', 'link /khoa-hoc/aptis mở chặng đang học');
      /* bậc thang ở đầu trang dẫn tới chặng */ const h0 = await p.evaluate(() => history.length); if (w < 700) { co(!(await p.locator('.hz-stair').isVisible()), 'điện thoại: không lặp bậc thang trên danh sách chặng'); await p.click('[data-ck=aptis-b2]'); } else await p.click(`.hz-stair a[href$="aptis-b2"]`); await p.waitForTimeout(300); v = await xem(); co(v.mo.join() === 'aptis-b2' && v.top - v.bar < 30 && await p.evaluate(() => history.length) === h0, `bấm bậc thang: tới đúng chặng, không thêm bước Quay lại (${v.mo}, cách ${Math.round(v.top - v.bar)}, lịch sử ${h0} → ${await p.evaluate(() => history.length)})`);
      /* vào bài rồi quay lại: đúng chặng, đúng chỗ */
      await p.evaluate(() => scrollBy(0, 200)); await p.waitForTimeout(100); const y1 = (await xem()).y; await p.evaluate(() => { document.querySelector('.kc-s.mo .sess-row a').click(); }); await p.waitForSelector('.lesson, #full'); await p.waitForTimeout(500); await p.goBack(); await p.waitForSelector('.kc-s'); await p.waitForTimeout(400); v = await xem(); co(v.mo.join() === 'aptis-b2' && Math.abs(v.y - y1) < 60, `vào bài rồi quay lại: đúng chặng, đúng chỗ cuộn (${y1} → ${v.y})`);
      /* đang học tới bài 9: danh sách bắt đầu ngay trước bài đó, có nút xem các bài trước */
      await p.evaluate(() => { const A = App; A.sessionsOf('aptis-b1').slice(0, 8).forEach((s) => { const L = A.store.lesson(s.id); L.done = true; L.did = Date.now(); }); A.store.save(); }); await to('#/khoa-hoc/aptis-b1'); await p.click('text=Tuyệt vời!', { timeout: 3000 }).catch(() => {}); /* hộp danh hiệu bài đầu tiên */
      const d1 = await p.$$eval('.kc-s.mo .sess-row .k', (e) => e.map((x) => +x.textContent.match(/\d+/)[0])); await p.locator('.kc-s.mo [data-allses]').first().click(); await p.waitForTimeout(150); const d2 = await p.locator('.kc-s.mo .sess-row').count(); co(d1[0] === 8 && d1.includes(12) && d1.length < 8 && d2 === 24, `danh sách gọn quanh bài đang học (bài ${d1[0]} đến ${d1[d1.length - 1]}), bấm xem đủ ${d2} bài`);
      /* cột danh sách bài trong màn học */
      await to('#/khoa-hoc/aptis-b1/buoi-9'); if (w < 700) await p.click('[data-act=navtoggle]:visible'); await p.click('[data-stg="aptis-b2"]'); await p.waitForTimeout(150); const g = await p.evaluate(() => ({ n: document.querySelectorAll('.stg-h').length, bai: document.querySelectorAll('.stg-l > *').length })); co(g.n >= 3 && g.bai === 25, `màn học: các chặng khác thu gọn, bấm là xổ bài (${g.n} chặng, ${g.bai - 1} bài)`);
      /* cấp bậc khóa > chặng > bài: chữ nhỏ dần, bài thụt vào; chặng đang học thu gọn được, bấm phím không mất chỗ */
      const cap = await p.evaluate(() => { const q = (x) => document.querySelector(x), z = (x) => parseFloat(getComputedStyle(q(x)).fontSize), l = (x) => q(x).getBoundingClientRect().left; return { co: [z('.l-hd b'), z('.stg.on .stg-h b'), z('.stg-b .ses-h .t'), z('.stg-l > * span')], lui: l('.stg-b .ses') - l('.stg.on .stg-h') }; }); co(cap.co[0] > cap.co[1] && cap.co[1] > cap.co[2] && cap.co[2] === cap.co[3] && cap.lui >= 20, `màn học: cỡ chữ khóa > chặng > bài (${cap.co}), bài thụt ${cap.lui}px`);
      await p.focus('.stg.on .stg-h'); await p.keyboard.press('Enter'); const gon = await p.evaluate(() => ({ n: document.querySelectorAll('.stg-b').length, t: document.querySelector('.stg.on .stg-h').innerText, f: document.activeElement === document.querySelector('.stg.on .stg-h') })); await p.keyboard.press('Enter'); co(gon.n === 0 && gon.f && /Bài 9/.test(gon.t) && await p.locator('.stg-b').count() === 1, 'màn học: thu gọn, mở lại chặng đang học bằng phím, vẫn ghi đang ở bài nào');
      await p.click('.stg-l a >> nth=0'); await p.waitForTimeout(500); co(/aptis-b2\/buoi-1/.test((await p.evaluate(() => App.loc.hash))), 'màn học: bấm bài chặng khác thì sang bài đó');
    }
    if (who === 'hết hạn') { await to('#/khoa-hoc/aptis-b1'); await p.locator('.kc-s.mo .g-locked').first().click(); await p.waitForTimeout(400); co(/Gia hạn/.test(await p.locator('.dlg').first().innerText().catch(() => '')) && !/chon-lo-trinh/.test(await p.evaluate(() => App.loc.hash)), 'bấm bài khóa: mở Gia hạn, không hỏi tư vấn lại'); }
    if (who === 'chưa chọn chặng') { await to('#/khoa-hoc/aptis-a2'); await p.click('[data-ststage="APTIS|aptis-b2"]'); await p.waitForTimeout(250); v = await xem(); co(v.mo.join() === 'aptis-b2' && v.go.includes('aptis-b2/buoi-1'), 'chọn chặng bắt đầu xong: mở đúng chặng vừa chọn'); }
    if (V) { await p.click('[data-filter=levels]'); await p.waitForTimeout(150); co(await p.locator('.levels').isVisible(), 'thẻ Thang điểm mở được'); }
    co(!errs.length, 'không lỗi JS ' + (errs[0] || '')); await c.close();
  };
  const DS = Object.keys(WHO).flatMap((k) => [[k, 390], [k, 1366]]);
  await Promise.all([0, 1, 2, 3].map(async () => { for (let k; (k = DS.shift());) try { await chay(...k); } catch (e) { say(false, k.join(' ') + ': ' + e.message.split('\n')[0]); } }));
  await b.close(); console.log(fail ? `\n${fail} lỗi` : '\nTrang khóa: đạt'); process.exit(fail ? 1 : 0);
})();
