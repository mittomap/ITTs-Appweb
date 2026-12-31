/* Việc hằng ngày của học viên (docs/10 mục "Kiểm theo việc"): việc cần làm phải thấy ngay hoặc cách 1-2 lần bấm, không mất bài đang làm, xem lại được bài đã nộp.
   Chạy: python3 scripts/may-chu.py & node scripts/ux-test.js  (smoke-test.js tự gọi). Không gọi máy chủ thật. */
const { chromium } = require('./chu-thuong.js').hienThu();
const B = process.env.BASE || 'http://localhost:8765/index.html', DAY = 864e5;
const buy = (cid, ago, months) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: months || 6, price: 1, paid: 1 });
const WHO = { demo: null, moi: [buy('vstep-b1', 0)], hai: [buy('vstep-b1', 20), buy('aptis-b1', 20)], het: [buy('vstep-b1', 240)], toeic: [buy('toeic-450', 5)], chua: [] };
let fail = 0; const check = (ok, t) => { console.log((ok ? 'OK  ' : 'LỖI ') + t); if (!ok) fail++; };
(async () => {
  const b = await chromium.launch();
  const open = async (who, w) => {
    const c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 768 }, isMobile: w < 700, hasTouch: w < 700 }), p = await c.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message));
    await p.route(/script\.google\.com|youtube|ytimg/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(([id, items]) => { localStorage.clear(); sessionStorage.setItem('itts-login', id); localStorage.setItem('itts-tour-off', '1');
      if (items) { localStorage.setItem('itts-accounts', JSON.stringify([{ id, name: 'Lan', phone: '0900000001', pw: 'x' }])); localStorage.setItem('itts-app-v1~u' + id, JSON.stringify({ ownedCourses: items.map((i) => i.cid), course: (items[0] || {}).cid || 'vstep-b1', profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items } })); } }, [who, WHO[who]]);
    p.to = async (h) => { await p.goto('about:blank'); await p.goto(B + h).catch((e) => { if (!/interrupted by another navigation/.test(e.message)) throw e; return p.waitForLoadState('load'); }); /* index.html#/… tự chuyển sang địa chỉ không dấu # */ await p.waitForTimeout(350); }; await p.to('#/'); return p;
  };
  await Promise.all([390, 1366].map(async (w) => {
    /* 1) Trang chủ: nút học tiếp / gia hạn ngay màn đầu cho mọi loại học viên; không tràn ngang */
    for (const who of Object.keys(WHO)) {
      const p = await open(who, w), r = await p.evaluate(() => { const a = document.querySelector('.hz .hz-a .b-r, .hz-c .hz-a .b-r'), R = a && a.getBoundingClientRect(); return { y: R ? R.bottom : 9999, h: innerHeight, over: document.documentElement.scrollWidth > innerWidth + 1, two: [...document.querySelectorAll('.hz-a a')].map((x) => x.textContent.trim()) }; });
      check(r.y < r.h - 70 && !r.over, `${w}px ${who}: việc chính ở màn đầu Trang chủ (${r.two.join(' | ')})`);
      if (who === 'hai') check(/^(APTIS|VSTEP): (?:Buổi|Bài học|Bài)/.test(r.two[1] || ''), `${w}px hai kỳ thi: Trang chủ có lối vào cả hai`);
      if (who === 'het') check(await p.locator('.hz [data-renew], .hz [data-more], .hz-c [data-renew]').first().evaluate((e) => e.getBoundingClientRect().bottom < innerHeight) && await p.locator('#view [data-renew]').count() < 3, `${w}px hết hạn: nút Gia hạn ở màn đầu, không lặp`);
      /* 2) Liên hệ trung tâm: một lần bấm thấy Zalo, hotline; nút Hướng dẫn riêng */
      await p.click('[data-hub=help]'); check(await p.locator('.dlg-hub [data-dlg=zalo], .dlg-hub a[href^="tel:"]').count() >= 2 && !await p.locator('.dlg-hub [data-dlg=tour]').count(), `${w}px ${who}: nút Liên hệ có Zalo, hotline, không lẫn hướng dẫn`); await p.keyboard.press('Escape');
      await p.click('[data-hub=guide]'); check(await p.locator('.dlg-hub [data-dlg=tour]').count() === 1 && !await p.locator('.dlg-hub [data-dlg=zalo]').count(), `${w}px ${who}: nút Hướng dẫn có Xem hướng dẫn, không lẫn liên hệ`); await p.keyboard.press('Escape');
      /* 3) Điện thoại: mọi trang chính cách tối đa 2 lần bấm */
      if (w < 700) { await p.click('.tabbar [data-hub=more]'); const L = await p.$$eval('.dlg-hub a, .tabbar a', (a) => a.map((x) => x.getAttribute('href'))); const need = ['#/', '#/khoa-hoc', '#/luyen-tap', '#/thi-thu', '#/hoi-mentor', '#/module', ...(who === 'chua' ? [] : ['#/tien-do']) /* chưa mua, chưa làm bài: chưa có gì để xem, docs/16 */, ...(who === 'toeic' ? [] : ['#/dang-ky-thi']), '#/ho-so']; const miss = need.filter((x) => !L.includes(x)); check(!miss.length && L.some((x) => /so-cau-sai$/.test(x)) === (who !== 'chua'), `${w}px ${who}: thanh dưới + Thêm đủ mọi trang${miss.length ? ', thiếu ' + miss : ''}`);
        const di = who === 'chua' ? '#/ho-so' : '#/tien-do'; await p.click(`.dlg-hub a[href="${di}"]`); await p.waitForTimeout(250); check(await p.evaluate((di) => App.loc.hash === di && !document.querySelector('.dlg-hub'), di), `${w}px ${who}: bấm mục trong Thêm thì mở trang, đóng hộp`); }
      check(!p.errs.length, `${w}px ${who}: không lỗi JS ${p.errs[0] || ''}`); await p.context().close();
    }
    const p = await open('demo', w);
    /* 3b) Mục là link trong hộp (Thêm, Liên hệ trung tâm): từ trang nào cũng đi tới nơi, không chỉ từ Trang chủ (vòng chấm 2: hộp chặn cú bấm nên trình duyệt tự mở địa chỉ khác rồi bị lùi lại) */
    { const sai = []; for (const f of w < 700 ? ['#/luyen-tap', '#/thi-thu', '#/module', '#/khoa-hoc/vstep-b1ft', '#/lo-trinh'] : ['#/luyen-tap', '#/khoa-hoc/vstep-b1ft']) { const hub = w < 700 ? '.tabbar [data-hub=more]' : '[data-hub=help]'; await p.to(f); await p.click(hub); const L = await p.$$eval('.dlg-hub a[href^="#/"]', (a) => a.map((x) => x.getAttribute('href'))); await p.keyboard.press('Escape');
      for (const h of L) { await p.to(f); await p.click(hub); await p.click(`.dlg-hub a[href="${h}"]`); await p.waitForTimeout(260); const t = await p.evaluate(() => App.loc.hash.replace(/\/$/, '')); if (t !== h) sai.push(f + ' → ' + h + ' ra ' + t); } }
      check(!sai.length, `${w}px mục trong hộp Thêm, Liên hệ trung tâm: bấm là tới trang, từ mọi trang ${sai.slice(0, 3)}`); }
    /* 4) Ba Sổ câu sai đi qua lại được */
    await p.to('#/luyen-tap/so-cau-sai'); check(await p.locator('.ws-books a').count() === 3, `${w}px Sổ câu sai: có đủ ba sổ`);
    await p.click('.ws-books a:first-child'); await p.waitForTimeout(300); check(/khoa-hoc\/.*so-cau-sai/.test(await p.evaluate(() => App.loc.hash)) && await p.locator('.ws-books [aria-current=page]').count() === 1, `${w}px Sổ câu sai: sang sổ Buổi học`);
    /* 7) Trang khóa: có nút tới buổi kế tiếp ngay đầu trang; danh sách dài thì gập */
    await p.to('#/khoa-hoc/vstep-b1ft'); check(await p.locator('[data-tour-at=course-go]').evaluate((e) => e.getBoundingClientRect().bottom < innerHeight).catch(() => false) && await p.locator('.sess-now, .sess.doing').count() >= 1, `${w}px trang khóa: nút và nhãn buổi tiếp theo`);
    const n0 = await p.locator('.sess-row').count(); await p.click('[data-allses]'); await p.waitForTimeout(150); check(await p.locator('.sess-row').count() > n0, `${w}px trang khóa: Xem đủ mở hết danh sách`);
    /* 5) Thoát giữa bài nhiều câu, quay lại không mất câu đã chọn */
    const u = await p.evaluate(() => { const A = App; for (const c of A.COURSES.filter((x) => x.owned)) for (const S of A.sessionsOf(c.id)) for (let i = 0; i < S.parts.length; i++) for (let g = 0; g < S.parts[i].pages.length; g++) { const q = S.parts[i].pages[g]; if (q.kind !== 'passage' || (q.qs || []).length < 3 || !(q.qs[0].opts || []).length) continue; const L = A.store.lesson(S.id); L.parts = {}; L.parts[i] = { qi: g, res: {}, streak: 0, best: 0, done: false }; L.part = i; A.openSession(S.id, true); A.store.save(); return A.url.lesson(S.id, i); } return ''; });
    if (u) { await p.to(u); const sel = () => p.evaluate(() => document.querySelectorAll('.opt.sel,.opt[aria-pressed=true],.opt[aria-checked=true]').length); { const t = p.locator('[data-rltab=q]'); if (await t.count() && await t.first().isVisible()) await t.first().click(); } /* điện thoại: câu hỏi ở thẻ bên */ await p.locator('.opt').nth(1).click(); await p.waitForTimeout(150); const a = await sel(); await p.to('#/'); await p.to(u); check(a > 0 && await sel() === a, `${w}px thoát giữa bài nhiều câu rồi vào lại: còn câu đã chọn (${a})`); } else check(false, 'không tìm thấy bài nhiều câu để thử');
    /* 6) Nộp đề luyện rồi mở lại xem được kết quả, từ thẻ đề và từ Tiến độ */
    const id = await p.evaluate(() => App.PRACTICE.find((x) => x.skill === 'reading').id); await p.to(await p.evaluate((i) => App.url.exam(i, true), id));
    for (let k = 0; k < await p.locator('.eq').count(); k++) { const o = p.locator('.eq').nth(k).locator('.opt').nth(1); if (await o.count()) await o.evaluate((x) => x.click()); await p.waitForTimeout(40); }
    await p.evaluate(() => { [...document.querySelectorAll('button')].find((x) => /^(Nộp|Xem kết quả)/.test(x.textContent.trim())).click(); });
    await p.waitForTimeout(150); await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /^(Nộp|Xem kết quả|Còn \d+ câu)/.test(x.textContent.trim())); if (b) b.click(); }); /* còn câu chưa làm thì bấm lần hai mới nộp */
    await p.waitForTimeout(300); const d = await p.$('.dlg [data-dlg="1"]'); if (d) await d.click(); await p.waitForTimeout(200);
    await p.to('#/tien-do'); const h = await p.locator('.hist a').first().getAttribute('href').catch(() => ''); await p.to(h || '#/'); check(/ket-qua$/.test(h || '') && /Kết quả/i.test(await p.innerText('#app')), `${w}px Tiến độ: bấm lịch sử mở lại bài đã nộp (${h}, ${id})`);
    /* 9) Màn hai cột (docs/10 mục 42): máy tính cột bài đọc dính khi cuộn; điện thoại xem Bài đọc rồi về đúng chỗ cũ */
    for (const u2 of ['#/khoa-hoc/vstep-b1ft/buoi-1/phan-12', await p.evaluate(() => App.url.exam(App.PRACTICE.find((x) => x.skill === 'reading' && x.passage).id, true))]) {
      await p.to(u2); const re = p.locator('button:has-text("Làm lại cả phần")'); if (await re.count()) { await re.first().click(); await p.click('.dlg [data-dlg="1"]'); await p.waitForTimeout(250); }
      if (w <= 1100) { await p.locator('[data-rltab=q]').click(); await p.waitForTimeout(150); } await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(200); const y0 = await p.evaluate(() => scrollY); /* mỗi màn một câu: trang ngắn hơn 900px */
      if (w > 1100) check(await p.evaluate((y) => { const R = (q) => { const e = document.querySelector(q); return e && e.getBoundingClientRect(); }, r = R('.rl-col-p'), g = R('.mk-ghim'), c = R('.kd-chan'), tr = g ? g.bottom : 40; /* màn làm đề: cột nằm ngay dưới thanh số câu, không chui dưới chân thẻ */ return r.top > tr && (r.top < (g ? tr + 24 : 130) || y < 900) && r.bottom <= (c ? c.top : innerHeight); }, y0), `${w}px ${u2}: cột bài đọc dính theo khi cuộn`);
      else { await p.locator('[data-rltab=p]').click(); await p.waitForTimeout(150); await p.locator('[data-rltab=q]').click(); await p.waitForTimeout(150); check(await p.evaluate((y) => Math.abs(scrollY - y) < 40, y0), `${w}px ${u2}: xem Bài đọc rồi về đúng câu đang làm`); }
    }
    /* 10) Bài luyện không bấm giờ làm dở: đóng tab mở lại vẫn còn, thẻ đề có Làm tiếp */
    const id2 = await p.evaluate(() => App.PRACTICE.filter((x) => x.skill === 'listening')[0].id); await p.to(await p.evaluate((i) => App.url.exam(i, true), id2)); await p.locator('.opt').nth(1).click(); await p.waitForTimeout(150);
    await p.evaluate(() => { const v = sessionStorage.getItem('itts-login'); sessionStorage.clear(); sessionStorage.setItem('itts-login', v); }); await p.to('#/luyen-tap');
    check(await p.locator('.test-card:has(.tc-st.on) [data-start]').count() > 0, `${w}px Luyện tập: đề làm dở có nhãn và nút Làm tiếp`);
    /* 8) Bài thầy giao: khi chưa có bài thì nói rõ và có việc để làm tiếp */
    await p.to('#/bai-giao'); check(await p.locator('#view .btn, #view .hb-row').count() > 0, `${w}px Bài thầy giao: không phải trang cụt`);
    check(!p.errs.length, `${w}px không lỗi JS ${p.errs[0] || ''}`); await p.context().close();
  }));
  await b.close(); console.log(fail ? fail + ' lỗi' : 'ux-test: đạt hết'); process.exit(fail ? 1 : 0);
})();
