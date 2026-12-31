/* Kiểm tra nhanh bản đóng gói: mở các trang chính, không được có lỗi JS; chơi hết một lượt Luyện nhanh 5 phút.
   Chạy: python3 scripts/may-chu.py (ở thư mục gốc), rồi node scripts/smoke-test.js  (cần Playwright) */
require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, 'khung.js'), '--neu-cu'], { stdio: 'inherit' }); /* trang html không nằm trong git */
const { chromium } = require('./chu-thuong.js').hienThu().muaThu();
const BASE = process.env.BASE || 'http://localhost:8765/index.html';
const ROUTES = ['#/', '#/hoi-mentor', '#/khoa-hoc', '#/khoa-hoc/vstep-b1ft', '#/khoa-hoc/vstep-b1ft/buoi-1', '#/luyen-tap', '#/thi-thu', '#/module', '#/tien-do', '#/ho-so', '#/ho-so/danh-hieu', '#/luyen-tap/luyen-nhanh', '#/luyen-tap/dang-cau/y-chinh', '#/luyen-tap/dang-cau/hoi-thoai', '#/dang-ky-thi', '#/dang-ky-thi/moi', '#/thanh-toan/vstep-a2', '#/thanh-toan', '#/gio-hang', '#/ho-so/dang-ky-thi', '#/exam-reg/new'];
(async () => {
  const b = await chromium.launch(); let fail = 0;
  const check = (c, msg) => { console.log((c ? 'ok   ' : 'FAIL ') + msg); if (!c) fail++; };
  for (const vp of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp }); const errs = []; /* Máy chủ Apps Script đã điền sẵn (bản Sheet đăng ký cũ, chưa có mentor.gs): trả lời như bản cũ để kiểm app vẫn chạy demo */ await p.route(/script\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true,"sheet":"ITTs - App data"}' }));
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/navigator\.vibrate/.test(m.text()) && !(/404/.test(m.text()) && !/\.\w+(\?|$)/.test(m.location().url)) && errs.push(m.text() + (m.location().url ? ' ' + m.location().url : '')));
    for (const r of ROUTES.concat(['#/lo-trinh'])) { await p.goto('about:blank'); await p.goto(BASE + r); await p.waitForTimeout(300); check(!errs.length && (await p.locator('#app').innerText()).length > 50, `${vp.width}px ${r}${errs.length ? ': ' + errs.join(' | ') : ''}`); errs.length = 0;
      /* Chữ vỡ cột: khối flex / grid có chữ trần lẫn chữ in đậm (b, a…) thì mỗi đoạn chữ thành một cột riêng. Bọc phần chữ trong <span>. */
      const split = await p.evaluate(() => [...document.querySelectorAll('#app p, #app div, #app li')].filter((e) => /flex|grid/.test(getComputedStyle(e).display) && e.getClientRects().length
        && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1) && [...e.children].some((c) => /^(B|STRONG|A|EM|I|S)$/.test(c.tagName))).map((e) => e.className + ': ' + e.textContent.trim().slice(0, 40)));
      check(!split.length, `${vp.width}px ${r}: không có dòng chữ bị vỡ thành cột${split.length ? ': ' + split.join(' | ') : ''}`);
      /* Thẻ trong lưới cân đối (docs/10 mục 9): các thẻ cùng loại nằm cùng một hàng thì nút cuối thẻ thẳng hàng (lệch tối đa 3px).
         Lỗi ở đây: thêm margin-top:auto cho khối nhãn/giá/nút ở đáy thẻ, giới hạn số dòng mô tả, đừng để nhãn gãy chữ */
      const skew = await p.evaluate(() => { const out = [];
        for (const g of document.querySelectorAll('#app *')) { const d = getComputedStyle(g).display; if (!(d === 'grid' || (d === 'flex' && getComputedStyle(g).flexWrap === 'wrap')) || g.children.length < 2) continue;
          const kids = [...g.children].filter((c) => c.matches('.card, article, [class*=card]') && c.getClientRects().length && c.getBoundingClientRect().height > 120 && c.querySelector('.btn, button')); if (kids.length < 2) continue;
          const rows = {}; kids.forEach((c) => { const k = Math.round(c.getBoundingClientRect().top / 4) + '|' + (typeof c.className === 'string' ? c.className.split(' ')[0] : c.tagName); (rows[k] = rows[k] || []).push(c); });
          for (const row of Object.values(rows)) { if (row.length < 2) continue; const bs = row.map((c) => { const b = [...c.querySelectorAll('.btn, button')].filter((x) => x.getClientRects().length).pop(); return b ? b.getBoundingClientRect().bottom : null; }).filter((x) => x != null);
            if (bs.length === row.length && Math.max(...bs) - Math.min(...bs) > 3) out.push(row.map((c) => (c.querySelector('h3,b') || c).textContent.trim().slice(0, 16)).join(' | ')); } }
        return out; });
      if (vp.width > 1000) check(!skew.length, `${vp.width}px ${r}: nút đáy thẻ cùng hàng thẳng nhau${skew.length ? ': ' + skew.join(' ; ') : ''}`);
      /* Khối đầu trang gọn (docs/10 mục 7): trang dùng A.pageHead (.ph) thì khối này không cao quá 110px trên máy tính, 160px trên điện thoại,
         và những trang chính dưới đây phải dùng nó (không tự làm khối đầu trang kiểu riêng, to, có nhãn lặp tên trang) */
      const PH_PAGES = [/* Luyện tập, Thi thử, Module khác và các trang con không có khối đầu trang (anh 30/12/2026) */ '#/dang-ky-thi', '#/ho-so/dang-ky-thi'];
      const ph = await p.evaluate(() => [...document.querySelectorAll('#app .ph')].filter((e) => e.getClientRects().length).map((e) => Math.round(e.getBoundingClientRect().height)));
      const phMax = vp.width > 1000 ? 110 : 160; /* điện thoại: có nút chính thì nút xuống hàng riêng */
      if (PH_PAGES.includes(r)) { const hz = await p.locator('#view > * .hz:visible, #view > .hz:visible, #view .hz-c:visible').count(); check(ph.length + (ph.length ? 0 : hz) === 1, `${vp.width}px ${r}: có đúng 1 khối đầu trang dùng chung (.ph hoặc khối mở đầu .hz), có ${ph.length} .ph, ${hz} .hz`); };
      if (ph.length) check(ph.every((h) => h <= phMax), `${vp.width}px ${r}: khối đầu trang cao ${ph.join(', ')}px, tối đa ${phMax}px`);
      /* Thanh trên cùng chỉ có đúng 1 nút bánh răng Quản trị (gộp Vào trang quản trị + Sửa trực tiếp), không lặp khi gộp code */
      const [nAdm, hasBar] = await p.evaluate(() => [document.querySelectorAll('.chip-adm').length, !!document.querySelector('.topbar')]);
      check(nAdm === (hasBar ? 1 : 0), `${vp.width}px ${r}: đúng 1 nút Quản trị trên thanh trên cùng (có ${nAdm})`);
      /* Nút nổi không che việc cần làm (docs/10 mục 13): nút quay lại trên thanh trên cùng không bị nút khác đè (lỗi 16/12: bánh răng Quản trị đè nút quay lại trên điện thoại);
         cuộn hết trang thì Bé Cam nổi (.tutor-cam) không còn nằm đè nút, đáp án nào (lỗi: .content chừa đáy ít hơn chỗ bé đứng) */
      const cover = await p.evaluate(async (task) => { const out = [];
        const bk = document.querySelector('.topbar .crumb .ib'); if (bk && bk.getClientRects().length) { const q = bk.getBoundingClientRect(), t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); if (q.width < 30 || !t || !bk.contains(t)) out.push('nút quay lại bị che hoặc bị nén'); }
        const under = (tag) => { const cam = document.querySelector('.tutor-cam'); if (!cam || !cam.getClientRects().length) return; const c = cam.getBoundingClientRect();
          for (const e of document.querySelectorAll('#app button, #app a, #app label, #app input, #app [role=button]')) { if (e.closest('.tutor-fab, .tabbar, details:not([open]) > :not(summary)')) continue; const q = e.getBoundingClientRect(); if (!q.width || !e.getClientRects().length) continue; let gap = false; for (let c1 = e.parentElement; c1 && !gap; c1 = c1.parentElement) gap = c1.getBoundingClientRect().height < 2 && getComputedStyle(c1).overflowY !== 'visible'; if (gap) continue; /* nút nằm trong phần đang gập, không ai thấy */
            if (Math.min(c.right, q.right) - Math.max(c.left, q.left) > 4 && Math.min(c.bottom, q.bottom) - Math.max(c.top, q.top) > 4) out.push(tag + 'Bé Cam đè: ' + (e.textContent || e.tagName).trim().slice(0, 24)); } };
        if (task) under('lúc mở màn làm bài, '); /* màn làm bài: lúc vừa mở cũng không được đè đáp án, nút (docs/10 mục 6) */
        scrollTo(0, document.documentElement.scrollHeight); await new Promise((z) => setTimeout(z, 150)); under('cuộn hết trang, ');
        scrollTo(0, 0); return out; }, /^#\/(luyen-tap|thi-thu)\/.|^#\/khoa-hoc\/[\w-]+\/(buoi-|so-cau-sai)/.test(r));
      check(!cover.length, `${vp.width}px ${r}: nút nổi không che nút quay lại, nút, đáp án${cover.length ? ': ' + cover.join(' | ') : ''}`); }
    /* Hồ sơ: Cập nhật thông tin + Đăng xuất ở thẻ đầu trang (anh 22/12/2026); gõ xong bấm thẳng nút khác vẫn ăn ngay một lần */
    await p.goto(BASE + '#/ho-so'); await p.waitForSelector('.pf-head');
    check(await p.evaluate(() => document.querySelectorAll('[data-logout]').length === 1 && !!document.querySelector('.pf-head [data-logout]') && document.querySelector('.pf-acts').getBoundingClientRect().bottom < innerHeight), `${vp.width}px Hồ sơ: nút Cập nhật thông tin, Đăng xuất nằm ở thẻ đầu trang`);
    { const old = await p.evaluate(() => App.store.get().profile.name);
      await p.click('[data-act="pfedit"]'); await p.fill('#f-name', 'Lan Thử'); await p.click('.pf-head [data-logout]'); await p.waitForTimeout(200);
      check(await p.evaluate(() => !!document.querySelector('.dlg') && document.querySelector('.pf-head h2').textContent === 'Lan Thử'), `${vp.width}px Hồ sơ: gõ tên rồi bấm Đăng xuất: tên đã lưu, hộp hỏi lại hiện ngay`);
      await p.keyboard.press('Escape'); await p.evaluate((n) => { App.setProfile('name', n); }, old); await p.click('[data-act="pfedit"]'); check(!(await p.$('#f-name')), `${vp.width}px Hồ sơ: bấm Xong thì form đóng`); }
    /* Early bird: ô giá để trống = giữ giá thường, không phải 0đ (lỗi 16/12: ô số trong admin không xóa trống được, giá mặc định 0 thành tặng miễn phí) */
    if (vp.width > 1000) {
      const eb = await p.evaluate(() => { const A = window.App, E0 = A.EARLY, P0 = A.priceAt, st = new Date(Date.now() + 7 * 36e5 - 36e5).toISOString().slice(0, 16).replace('T', ' '), P = A.coursePlans()[0], out = [];
        const G0 = A.GOAL && A.GOAL.mOn;
        try { A.priceAt = Date.now();
          /* Bán theo tháng (22/12/2026): Early bird chỉ theo % EARLY.moPct; số tiền Khóa lẻ / Trọn bộ không làm gói tháng về 0đ */
          if (A.GOAL) A.GOAL.mOn = true;
          if (A.monthsOn && A.monthsOn()) { const M1 = A.monthPlan(1, 'VSTEP');
            A.EARLY = Object.assign({}, E0, { on: true, start: st, hours: 48, price: 990000, priceFull: 990000, moPct: '' }); if (A.early() || A.earlyBundle(M1) != null) out.push('bán theo tháng, moPct trống mà vẫn có Early bird');
            A.EARLY = Object.assign({}, E0, { on: true, start: st, hours: 48, price: 990000, priceFull: 990000, moPct: 10 }); if (A.earlyBundle(M1) !== Math.round(M1.price * 0.9 / 1000) * 1000) out.push(`gói 1 tháng giảm 10% ra ${A.earlyBundle(M1)}, cần ${Math.round(M1.price * 0.9 / 1000) * 1000}`); }
          if (A.GOAL) A.GOAL.mOn = false;
          A.EARLY = Object.assign({}, E0, { on: true, start: st, hours: 48, price: '', priceFull: '' }); if (A.early()) out.push('cả hai ô trống mà vẫn có ưu đãi');
          A.EARLY = Object.assign({}, E0, { on: true, start: st, hours: 48, price: '', priceFull: 100000 }); if (A.earlyPrice(P, false) != null) out.push('ô Khóa lẻ trống mà Khóa lẻ vẫn giảm');
          A.EARLY = Object.assign({}, E0, { on: true, start: st, hours: 48, price: 0, priceFull: '' }); if (A.earlyPrice(P, false) !== 0) out.push('điền 0 mà Khóa lẻ không thành 0đ');
        } finally { A.EARLY = E0; A.priceAt = P0; if (A.GOAL) A.GOAL.mOn = G0; } return out; });
      check(!eb.length, `Early bird: ô giá trống giữ giá thường, 0 là miễn phí${eb.length ? ': ' + eb.join(' | ') : ''}`);
      const eb2 = await p.evaluate(() => { const A = window.App, out = [];
        [['', null], [' ', null], ['0', 0], [0, 0], ['1.990.000đ', 1990000], [990000, 990000]].forEach(([x, y]) => { if (A.ebNum(x) !== y) out.push(`ebNum(${JSON.stringify(x)}) = ${A.ebNum(x)}, cần ${y}`); });
        const t = 'Khóa lẻ còn {gia}, cả lộ trình còn {giatb}. Sau thời gian này, giá trở lại như bình thường.';
        if (A.ebDrop(t, '{gia}') !== 'Cả lộ trình còn {giatb}. Sau thời gian này, giá trở lại như bình thường.') out.push('bỏ vế Khóa lẻ sai: ' + A.ebDrop(t, '{gia}'));
        if (A.ebDrop(t, '{giatb}') !== 'Khóa lẻ còn {gia}. Sau thời gian này, giá trở lại như bình thường.') out.push('bỏ vế Trọn bộ sai: ' + A.ebDrop(t, '{giatb}'));
        return out; });
      check(!eb2.length, `Early bird: đọc ô giá (trống, dấu cách, 1.990.000đ) và bỏ vế câu của giá để trống${eb2.length ? ': ' + eb2.join(' | ') : ''}`);
      /* Bé Cam trên màn làm bài ở nhiều cỡ màn (buổi học, đề Thi thử đang làm): không đè nút lúc mở và lúc cuộn hết (lỗi 16/12: đè nút Nộp bài, Đã hoàn thành buổi học) */
      for (const w of [320, 768, 1023, 1280]) { const q = await b.newPage({ viewport: { width: w, height: 800 } }); await q.route(/script\.google\.com/, (x) => x.abort());
        for (const [rt, start] of [['#/khoa-hoc/vstep-b1ft/buoi-1'], ['#/thi-thu/de-1', 'Bắt đầu']]) { await q.goto(BASE + rt); await q.waitForTimeout(700);
          if (start) { const l = q.locator(`#app button:has-text("${start}")`).first(); if (await l.count()) { await l.click().catch(() => {}); await q.waitForTimeout(500); } }
          const hit = await q.evaluate(async () => { const out = []; const chk = () => { const cam = document.querySelector('.tutor-cam'); if (!cam || !cam.getClientRects().length || getComputedStyle(cam.closest('.tutor-fab')).display === 'none') return; const c = cam.getBoundingClientRect();
              for (const e of document.querySelectorAll('#app button, #app a, #app label, #app input')) { if (e.closest('.tutor-fab, .tabbar, details:not([open]) > :not(summary)')) continue; const r = e.getBoundingClientRect(); if (r.width && Math.min(c.right, r.right) - Math.max(c.left, r.left) > 4 && Math.min(c.bottom, r.bottom) - Math.max(c.top, r.top) > 4) out.push((e.textContent || e.tagName).trim().slice(0, 24)); } };
            chk(); scrollTo(0, document.documentElement.scrollHeight); await new Promise((z) => setTimeout(z, 150)); chk(); return [...new Set(out)]; });
          check(!hit.length, `${w}px ${rt}${start ? ' (đang làm)' : ''}: Bé Cam không đè nút${hit.length ? ': ' + hit.join(' | ') : ''}`); }
        await q.close(); }
    }
    /* Tour hướng dẫn: mọi bước đang dùng phải tìm thấy chỗ để chỉ (thuộc tính data-tour-at) trên trang của nó.
       Bước 'early' (dải Early bird) chỉ có khi đang có ưu đãi nên không kiểm ở đây.
       Lỗi ở đây nghĩa là giao diện vừa đổi làm mất chỗ tour chỉ vào: gắn lại data-tour-at hoặc sửa bước trong A.TOUR (docs/03 mục 11). */
    const TOUR_AT_PAGE = { home: '#/', courses: '#/khoa-hoc', course: '#/khoa-hoc/vstep-b1ft', lesson: '#/khoa-hoc/vstep-b1ft/buoi-4', practice: '#/luyen-tap', mock: '#/thi-thu', titles: '#/ho-so/danh-hieu', mentor: '#/hoi-mentor', mistakes: '#/khoa-hoc/vstep-b1ft/so-cau-sai', progress: '#/tien-do' };
    const ONLY_WIDE = ['progress', 'lesson-nav', 'lesson-prog']; /* lesson-prog trên điện thoại là nút số hoạt động, chỉ có khi đang làm câu hỏi (buổi 4 mẫu ở màn hết phần); chỗ chỉ có trên màn hình rộng */
    /* mq-dev: dòng mic/camera chỉ có trong giờ trực (form xếp hàng), ngoài giờ là form gửi chữ. ask-mentor: nút Hỏi Mentor câu này chỉ có khi đang làm câu hỏi (buổi 4 mẫu mở ở màn tổng kết phần); ask-mentor-self chỉ có ở màn Tự đánh giá cuối buổi; homework chỉ có ở màn đó khi buổi có tài liệu, bài giao; tour chạy bước này khi nút hiện */
    for (const [pg, route] of Object.entries(TOUR_AT_PAGE)) {
      await p.goto('about:blank'); await p.goto(BASE + route); await p.waitForTimeout(350);
      const miss = await p.evaluate(([pg, wide]) => (window.App.TOUR || []).filter((s) => s.on !== false && (s.page || 'home') === pg && !['center', 'pick', 'early', 'ask-mentor', 'ask-mentor-self', 'homework', 'mq-dev'].includes(s.at) && s.at !== 'kho' /* tab kho đề chỉ có khi mở được từ hai kho, kiểm ở kho-de-test.js */ && !(s.at === 'reco' && !(window.App.recoCourses && window.App.recoCourses().length)) /* khóa gợi ý chỉ có khi còn khóa sau khóa cao nhất đã mua trong lộ trình; tour tự bỏ bước không có chỗ chỉ */ && !(wide.includes(s.at) && innerWidth < 1024))
        /* chỗ chỉ ở tab khác (trang Khóa học): tour tự chuyển tab, kiểm từng bước ngay sau khi chuyển */.map((s) => s.sel || s.at).filter((at) => (window.App.tourReveal && /^[\w-]+$/.test(at) && window.App.tourReveal(at), ![...document.querySelectorAll(/^[\w-]+$/.test(at) ? `[data-tour-at="${at}"]` : at)].some((e) => e.getClientRects().length && e.getBoundingClientRect().width > 0))), [pg, ONLY_WIDE]);
      check(!miss.length, `tour ${pg} ${vp.width}px: đủ chỗ chỉ cho mọi bước${miss.length ? ', thiếu: ' + miss.join(', ') : ''}`);
    }
    /* Nút Xếp hàng phòng này trên thẻ phòng: bấm là vào hàng chờ luôn (lỗi 16/12/2026: nút không làm gì khi ô câu hỏi thu gọn) */
    {
      await p.goto('about:blank'); await p.goto(BASE + '#/'); await p.evaluate(() => { localStorage.setItem('itts-mq-force', 'open'); localStorage.removeItem('itts-mentor-q'); localStorage.setItem('itts-mq-consent', JSON.stringify({ at: Date.now(), v: 2 })); });
      await p.goto(BASE + '#/hoi-mentor'); await p.waitForTimeout(500);
      check(await p.locator('.mq-rooms .mq-rc').count() && !(await p.locator('.mq-rooms .mq-rc img').count()), `${vp.width}px Hỏi Mentor: thẻ phòng không có ảnh nhân vật (anh bỏ 30/12/2026)`);
      const go = await p.locator('.mq-rc-go').count();
      if (go) { await p.locator('.mq-rc-go').first().click(); await p.waitForTimeout(600); if (await p.locator('.dlg-back [data-dlg="1"]').count()) { await p.click('.dlg-back [data-dlg="1"]'); await p.waitForTimeout(400); } }
      const inQ = await p.locator('.mq-mywait [data-mq-ahead]').count();
      check(go && inQ, `${vp.width}px Hỏi Mentor: nút Xếp hàng phòng này (${go}) đưa vào hàng chờ (${inQ})`);
    }
    /* Hỏi Mentor qua Zoom (src/js/mentorq.js): xếp hàng, Mentor mời, thanh báo đến lượt ở trang khác, vào phòng, đồng hồ lượt */
    {
      await p.goto('about:blank'); await p.goto(BASE + '#/'); await p.evaluate(() => { localStorage.setItem('itts-mq-force', 'open'); localStorage.removeItem('itts-mentor-q'); });
      await p.goto(BASE + '#/hoi-mentor'); await p.waitForTimeout(500);
      await p.evaluate(() => localStorage.removeItem('itts-mq-consent')); await p.goto(BASE + '#/'); await p.goto(BASE + '#/hoi-mentor'); await p.waitForTimeout(500);
      if (await p.$('[data-mqa="qOpen"]')) { await p.click('[data-mqa="qOpen"]'); await p.waitForTimeout(600); } await p.fill('#mq-text', 'Câu hỏi kiểm tra tự động cho Mentor');
      /* Ô đồng ý gửi cho Mentor (luật BVDLCN): chưa tích thì bấm Xếp hàng không gửi, chữ ô đồng ý đỏ; tích rồi mới xếp hàng, lần sau không hỏi lại */
      { const has = await p.locator('.mq-consent [data-mqconsent]').count(); await p.click('[data-mqa="join"]'); await p.waitForTimeout(500);
        const blocked = await p.evaluate(() => ({ bad: !!document.querySelector('.mq-consent.er-bad'), q: (JSON.parse(localStorage.getItem('itts-mentor-q') || '{}').list || []).some((e) => e.me && e.status === 'wait') }));
        check(has === 1 && blocked.bad && !blocked.q, 'Hỏi Mentor: chưa tích ô đồng ý thì không xếp hàng, ô đồng ý báo đỏ', JSON.stringify(blocked));
        await p.check('.mq-consent [data-mqconsent]'); check(await p.evaluate(() => !!localStorage.getItem('itts-mq-consent')), 'Hỏi Mentor: tích ô đồng ý thì lưu lại', ''); }
      await p.click('[data-mqa="join"]'); await p.waitForTimeout(600);
      /* Máy kiểm thử không có mic: hộp nhắc mic hiện, bấm Vẫn xếp hàng */
      const devDlg = await p.locator('.dlg-back [data-dlg="1"]').count(); if (devDlg) { await p.click('.dlg-back [data-dlg="1"]'); await p.waitForTimeout(400); }
      const devCard = await p.locator('[data-tour-at="mq-dev"]').count();
      const pos = await p.locator('.mq-mywait [data-mq-ahead]').count();
      for (let i = 0; i < 8 && !(await p.locator('[data-mqa="enter"]').count()); i++) { await p.click('[data-mqa="demoNext"]'); await p.waitForTimeout(400); }
      await p.goto(BASE + '#/luyen-tap'); await p.waitForTimeout(1300);
      /* Ở trang khác: hộp báo lớn, tiêu đề tab nháy; ẩn hộp thì còn thanh báo nhỏ; bấm Vào phòng thì về trang Hỏi Mentor và vào phòng luôn */
      const pop = await p.locator('.mq-alert [data-mqal-cd]').count(), flash = await p.evaluate(() => new Promise((ok) => { const s = new Set(); let k = 0; const t = setInterval(() => { s.add(document.title); if (++k > 6) { clearInterval(t); ok([...s].some((x) => x.startsWith('(!)'))); } }, 300); }));
      await p.click('.mq-alert [data-mqal="hide"]'); await p.waitForTimeout(1300);
      const bar = (await p.locator('.mq-callbar').count()) && !(await p.locator('.mq-alert').count());
      if (bar) { await p.click('.mq-callbar [data-mqal="go"]'); await p.waitForTimeout(1600); }
      const room = await p.locator('[data-mq-turn]').count();
      check(pos && devCard && pop && flash && bar && room, `${vp.width}px Hỏi Mentor: xếp hàng (${pos}), ô kiểm tra mic/camera (${devCard}), hộp báo lớn ở trang khác (${pop}), nháy tab (${flash}), ẩn thì còn thanh báo (${bar}), bấm Vào phòng là vào luôn (${room})`);
      await p.evaluate(() => { localStorage.removeItem('itts-mq-force'); localStorage.removeItem('itts-mentor-q'); });
    }
    /* Vào phòng Mentor bằng mọi đường (17/12/2026, docs/checklist-dong-bo.md: đổi thông báo, nút nổi thì luồng chính không được vỡ;
       lỗi cùng ngày: bản thông báo nổi mới làm học viên không vào được phòng). Bấm thật bằng chuột (Playwright báo lỗi khi nút bị thứ khác che):
       a) trên trang Hỏi Mentor: ẩn hộp báo đến lượt (hộp này che cả trang là đúng thiết kế) rồi bấm nút Vào phòng của trang; b) ở trang khác, nút Vào phòng trên hộp báo lớn. Cả hai phải tới màn đang trong lượt. */
    for (const way of ['trang Hỏi Mentor (đã ẩn hộp báo)', 'hộp báo lớn ở trang khác']) {
      await p.goto('about:blank'); await p.goto(BASE + '#/'); await p.evaluate(() => { localStorage.setItem('itts-mq-force', 'open'); localStorage.removeItem('itts-mentor-q'); });
      await p.goto(BASE + '#/hoi-mentor'); await p.waitForTimeout(500);
      if (await p.$('[data-mqa="qOpen"]')) { await p.click('[data-mqa="qOpen"]'); await p.waitForTimeout(600); } await p.fill('#mq-text', 'Kiểm tra vào phòng'); await p.click('[data-mqa="join"]'); await p.waitForTimeout(600);
      if (await p.locator('.dlg-back [data-dlg="1"]').count()) { await p.click('.dlg-back [data-dlg="1"]'); await p.waitForTimeout(400); }
      for (let i = 0; i < 8 && !(await p.locator('[data-mqa="enter"]').count()); i++) { await p.click('[data-mqa="demoNext"]'); await p.waitForTimeout(400); }
      let err = '';
      try {
        if (way.startsWith('trang Hỏi Mentor')) { await p.waitForTimeout(1500); /* hộp báo đến lượt hiện sau nút Vào phòng một nhịp */ if (await p.locator('.mq-alert [data-mqal="hide"]').count()) { await p.click('.mq-alert [data-mqal="hide"]', { timeout: 4000 }); await p.waitForTimeout(500); } await p.click('[data-mqa="enter"]', { timeout: 4000 }); }
        else { await p.goto(BASE + '#/luyen-tap'); await p.waitForTimeout(1300); await p.click('.mq-alert [data-mqal="go"]', { timeout: 4000 }); }
      } catch (e) { err = String(e.message).split('\n')[0].slice(0, 140); }
      await p.waitForTimeout(1600);
      const room = await p.locator('[data-mq-turn]').count();
      check(!err && room, `${vp.width}px Hỏi Mentor: bấm Vào phòng từ ${way} là vào được phòng (${room})${err ? ': ' + err : ''}`);
      await p.evaluate(() => { localStorage.removeItem('itts-mq-force'); localStorage.removeItem('itts-mentor-q'); });
    }
    /* Quyền Hỏi Mentor (audit vòng 4): chưa có gói trả phí thì gửi bằng chữ theo số câu thử, Hỏi thêm cũng tính, rút lại thì trả lượt;
       buổi quá hạn (validMonths) không còn dùng; buổi quà chỉ mở gặp Zoom; giờ trực theo giờ VN; Hướng dẫn › Hỏi bé mở trợ lý; chữ trên trang lấy từ MENTOR_ROOM.text */
    if (vp.width > 1000) {
      await p.goto('about:blank'); await p.goto(BASE + '#/'); await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const A = window.App, st = A.store.get(), keep = JSON.stringify({ m: st.mentor, f: st.mentorFree, d: A.RULES.demoAccount }), q0 = localStorage.getItem('itts-mentor-q');
        A.RULES.demoAccount = false; st.mentor = { buys: [], used: 0, v2: 1, unlSeeded: 1 }; st.mentorFree = 0; localStorage.removeItem('itts-mentor-q');
        const o = {}, aa = A.appActive; let app = true; A.appActive = () => app; /* buổi Mentor chỉ dùng khi gói app còn hạn (28/12/2026) */ let R = A.mq.right(); o.nopkg = !R.ok && !R.text && A.mq.freeLeft() === 1;
        const a = A.mq.ask({ skill: 'Viết', text: 'Câu hỏi thử tự động', trial: true }); A.mq.useFree(); o.used = A.mq.freeLeft() === 0;
        A.mq.withdraw(a.id); o.back = A.mq.freeLeft() === 1;
        st.mentor.buys = [{ name: 'Combo', n: 5, at: Date.now() - 210 * 864e5, price: 540000 }, { name: 'Lẻ', n: 1, at: Date.now(), price: 120000 }]; st.mentor.used = 0;
        let M = A.mentor(); o.expire = M.left === 1 && M.expired === 5;
        st.mentor.buys = [{ name: 'Buổi Mentor định hướng (quà Trọn bộ VSTEP)', n: 1, at: Date.now(), price: 0, gift: 1 }]; R = A.mq.right(); o.gift = R.ok && !R.text && R.gift; app = false; R = A.mq.right(); o.hetApp = !R.ok && R.cho; app = true;
        st.mentor.buys = []; st.mentor.unl = { name: 'Mentor 1 tháng', months: 1, at: Date.now() - 5 * 864e5, price: 1 }; M = A.mentor(); R = A.mq.right(); o.thang = !!M.unl && R.ok && R.text; app = false; R = A.mq.right(); o.thangHetApp = !R.ok && !R.text && R.cho && R.left === M.uLeft && R.left > 0; app = true; st.mentor.unl = null; /* gói tháng cũng phải đang có app (30/12/2026) */
        o.vn = A.mq.hm(Date.parse('2026-12-16T10:00:00+07:00')) === '10:00' && !!A.mq.hoursNow(Date.parse('2026-12-16T18:30:00+07:00')) /* khung giờ chỉ để ghi Trong giờ; phòng mở theo ca trực */;
        const T0 = A.MENTOR_ROOM.text.hTitle; A.MENTOR_ROOM.text.hTitle = 'Chữ thử từ admin'; o.text = A.mq.tx('hTitle') === 'Chữ thử từ admin'; A.MENTOR_ROOM.text.hTitle = T0;
        A.appActive = aa; const k = JSON.parse(keep); st.mentor = k.m; st.mentorFree = k.f; A.RULES.demoAccount = k.d; A.store.save(); if (q0) localStorage.setItem('itts-mentor-q', q0); else localStorage.removeItem('itts-mentor-q');
        return o;
      });
      await p.evaluate(() => { App.guideSheet(); }); await p.click('.dlg-hub [data-dlg=be]'); await p.waitForTimeout(400); const fab = await p.locator('.as-box').count(); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
      check(Object.values(r).every(Boolean) && fab, `quyền Hỏi Mentor: chưa có gói, câu thử, rút lại trả lượt, buổi quá hạn, buổi quà, hết hạn app thì buổi chờ, giờ VN, chữ từ admin, Hướng dẫn › Hỏi bé mở trợ lý (${JSON.stringify(r)}, bé ${fab})`);
    }
    /* Nâng lên Trọn bộ (A.UPSELL): thẻ mời ở trang Khóa học, bấm ra trang thanh toán với giá Trọn bộ trừ phần đã trả cho khóa lẻ cùng kỳ thi */
    await p.goto('about:blank'); await p.goto(BASE + '#/khoa-hoc'); await p.waitForTimeout(350);
    /* trang Khóa học nhớ tab đang xem (tour vừa chuyển tab): về tab Đã sở hữu */
    await p.evaluate(() => { const b = document.querySelector('[data-ctab="own"]'); if (b) b.click(); }); await p.waitForTimeout(300);
    const up = await p.evaluate(() => { const U = window.App.upsell(); return U && { id: U.c.id, want: window.App.money(U.quote.price), credit: U.quote.credit, early: U.quote.early, mini: document.querySelectorAll('.course-card.mini.owned').length, card: !!document.querySelector(`.course-card.offer [data-checkout="${U.c.id}"]`)}; });
    /* Bán theo tháng (22/12/2026, GOAL.mOn): không còn thẻ nâng lên Trọn bộ; tab Mục tiêu của tôi là thẻ mục tiêu theo kỳ thi, nút Gia hạn thêm tháng mở Mua thêm với gói tháng */
    const MOx = await p.evaluate(() => !!(window.App.monthsOn && window.App.monthsOn()));
    if (MOx) { const g = await p.evaluate(async () => { const o = { card: document.querySelectorAll('.g-own1').length, offer: document.querySelectorAll('.course-card.offer').length, more: !!document.querySelector('.g-own1 [data-tour-at="goal-more"]') };
        document.querySelector('.g-own1 [data-renew]').click(); await new Promise((r) => setTimeout(r, 500)); o.mo = document.querySelectorAll('.dlg .gl-range[data-gr="shm"]').length; o.old = [...document.querySelectorAll('.sh-list input[name="sh-app"]')].filter((x) => /^mo:/.test(x.value)).length; o.seg = document.querySelectorAll('.sh-for .sh-seg button').length; document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); return o; });
      await p.keyboard.press('Escape'); await p.waitForTimeout(200);
      check(g.card > 0 && !g.offer && g.more && g.mo === 1 && !g.old, `${vp.width}px bán theo tháng: tab Mục tiêu của tôi có thẻ mục tiêu, không còn thẻ Trọn bộ, Gia hạn thêm tháng mở Mua thêm có thanh trượt số tháng (${JSON.stringify(g)})`); }
    else check(up && up.card && up.mini > 0 && (up.credit > 0 || up.early), `${vp.width}px nâng lên Trọn bộ: khóa đã sở hữu thu gọn + thẻ nâng cấp từ ${up ? up.id : '(không có)'}, ${up && up.early ? 'Early bird giá người mới' : 'trừ ' + (up ? up.credit : 0)}`);
    /* Điểm chạm bán hàng (docs/luong/ban-khoa.md, 22/12/2026): khi bán theo tháng, mọi màn bán không còn chữ kiểu cũ, chọn số tháng bằng thanh trượt dùng chung */
    if (MOx && vp.width > 1000) {
      const BAD = /Trọn bộ|Khóa lẻ|Fast Track|nhịp nhanh|(VSTEP|APTIS) B\d Cấp tốc|tiết kiệm \d|càng rẻ/i, /* tiết kiệm %, càng rẻ: không thúc mua dài (docs/10 mục 46) */ bad = [], h0 = await p.evaluate(() => App.loc.hash);
      const txt = () => p.evaluate(() => { const d = document.querySelector('.dlg'); return (d || document.querySelector('#app main, main') || document.body).innerText; });
      for (const h of ['#/khoa-hoc', '#/chon-lo-trinh/vstep', '#/chon-lo-trinh/toeic', '#/']) { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(700); (await txt()).split('\n').filter((l) => BAD.test(l)).forEach((l) => bad.push(h + ': ' + l.slice(0, 80))); }
      for (const t of ['app', 'mentor', 'module']) { await p.evaluate((x) => { window.App.showShop(x); }, t); await p.waitForTimeout(500); (await txt()).split('\n').filter((l) => BAD.test(l)).forEach((l) => bad.push('Mua thêm ' + t + ': ' + l.slice(0, 80)));
        if (t === 'app' && !(await p.$('.dlg .gl-range'))) bad.push('Mua thêm: chọn tháng không có thanh trượt'); await p.keyboard.press('Escape'); await p.waitForTimeout(250); }
      /* Giờ Early bird: giá trên thanh trượt Mua thêm phải bằng giá trên nút thanh toán (cùng A.orderCalc) */
      { /* Tư vấn chỉ ra lộ trình và giá app; Mentor, Giáo viên chỉ còn một nút dẫn sang bảng giá (anh 30/12/2026) */
        await p.evaluate(() => { location.hash = '#/chon-lo-trinh/vstep'; }); await p.waitForSelector('.tv-bo'); await p.waitForTimeout(300);
        const t = await p.evaluate(() => ({ con: document.querySelectorAll('[data-adtip],.gl-addon').length, day: document.querySelectorAll('[data-tvday]').length }));
        check(!t.con && t.day <= 1, 'Tư vấn không còn ô chọn Mentor, chỉ một nút dẫn sang bảng giá ' + JSON.stringify(t)); }
      { /* Bạn muốn thêm gì không phải có đủ gói Mentor của popup Gia hạn, cùng giá; gói chọn ở popup phải sang đúng trang thanh toán (23/12/2026: gói tuần từng nhảy về combo 5 buổi) */
        const g = await p.evaluate(() => { const A = window.App, D = A.goalData(), R = (id, q) => A.goalCalc({ exam: 'VSTEP', goal: 'B1', now: 'A2', hpd: 1.5, weeks: 0, picks: [id], qty: { [id]: q || 1 } }, A.GOAL, D), x = [];
          A.mentorModes().map((m) => m[0]).forEach((k) => { const a = A.GOAL.addons.find((y) => (k === 'combo' ? (y.buy || {}).grade : (y.buy || {}).unit === k)); if (!a) return x.push('thiếu ' + k); [1, 2, 3].forEach((n) => { if (k === 'combo' && n > 1) return; const r = R(a.id, n); if (k === 'month') { /* Mentor theo tháng đi cùng gói app: giá app cộng giá Mentor, đúng số tháng của gói */ if (!r.plan) { /* đang có gói app: Mentor mua thêm, giá theo bảng Mentor */ if (r.totalPrice !== A.unitPrice(A.MENTOR_UNITS[k], n) || r.cart.mentor !== A.mentorIdOf(k, n)) x.push('sai giá Mentor mua thêm ' + n + ' tháng'); return; } const T = r.plan.months; if (r.totalPrice !== r.planPrice + A.unitPrice(A.MENTOR_UNITS.month, T) || r.cart.mentor !== A.mentorIdOf(k, T)) x.push('sai giá gói app cùng Mentor ' + T + ' tháng'); return; } const y = r.addons.find((z) => z.id === a.id), gia = k === 'combo' ? A.MENTOR.find((z) => z.id === k).price : A.unitPrice(A.MENTOR_UNITS[k], n); if (!y || y.price !== gia || r.totalPrice !== r.planPrice + gia) x.push('sai giá ' + k + ' ' + n); if (k !== 'combo' && r.cart.mentor !== A.mentorIdOf(k, n)) x.push('sai giỏ ' + k + ' ' + n); }); }); return x; });
        await p.evaluate(() => { window.App.showShop('mentor'); }); await p.waitForTimeout(300); await p.click('[data-mmode=day]'); await p.locator('.dlg-shop input[data-gr=shq]').evaluate((r) => { r.value = 1; ['input', 'change'].forEach((t) => r.dispatchEvent(new Event(t, { bubbles: true }))); }); await p.waitForTimeout(200); const nut = await p.textContent('.dlg-shop [data-dlg="1"]'); await p.click('.dlg-shop [data-dlg="1"]'); await p.waitForTimeout(700);
        const tt = await p.evaluate(() => document.querySelector('main, #app').innerText), gia = (nut.match(/[\d.]+đ/) || ['?'])[0]; if (!/2 ngày/.test(tt) || !tt.includes(gia)) g.push('popup chọn 2 ngày mà thanh toán ra gói khác'); await p.evaluate((h) => { App.loc.hash = h; }, h0); await p.waitForTimeout(400);
        check(!g.length, 'gói Mentor ở Tư vấn, Mua thêm, Thanh toán khớp nhau: ' + (g.join('; ') || 'ok')); }
      { const E0 = await p.evaluate(() => { const E0 = window.App.EARLY; window.App.EARLY = Object.assign({}, E0, { on: true, start: '2026-01-01 00:00', hours: 24 * 365 * 5, moPct: 10 }); window.App.showShop('app'); return E0; }); await p.waitForTimeout(500);
        const eb = await p.evaluate(() => { const d = document.querySelector('.dlg'), pr = (s) => ((s.match(/([\d.]+)đ/) || [])[1] || ''); return { sl: pr(((d && d.querySelector('.sh-mo')) || {}).innerText || ''), btn: pr([...(d ? d.querySelectorAll('button') : [])].map((x) => x.innerText).find((x) => /Tiếp tục/.test(x)) || '') }; });
        if (!eb.sl || eb.sl !== eb.btn) bad.push(`Mua thêm giờ Early bird: thanh trượt ${eb.sl}đ, nút thanh toán ${eb.btn}đ`);
        await p.keyboard.press('Escape'); await p.waitForTimeout(250); await p.evaluate((E0) => { window.App.EARLY = E0; }, E0); }
      await p.evaluate(() => { const c = window.App.COURSES.find((x) => x.exam === 'VSTEP'); window.App.checkout({ cid: c.id, plan: 'mo:3' }); }); await p.waitForTimeout(800);
      (await txt()).split('\n').filter((l) => BAD.test(l)).forEach((l) => bad.push('Thanh toán: ' + l.slice(0, 80)));
      if (!(await p.$('.gl-range[data-gr="cos"]')) || (await p.$$('input[name="co-plan"][value^="mo:"]')).length) bad.push('Thanh toán: chọn tháng không dùng thanh trượt');
      await p.evaluate((x) => { location.hash = x; }, h0); await p.waitForTimeout(500);
      check(!bad.length, `điểm chạm bán hàng: không còn chữ Trọn bộ / Khóa lẻ / Fast Track / Cấp tốc / tiết kiệm %, chọn tháng bằng thanh trượt${bad.length ? ': ' + bad.join(' | ') : ''}`);
    }
    /* Gói tháng cộng sau hạn đang có: hạn mới = hạn cũ + số tháng, đúng tới ngày (đợt kiểm UX 22/12/2026); thẻ lộ trình ghi mục tiêu học viên chọn + chặng đang học; thẻ đơn đang chờ */
    if (MOx) { const t = await p.evaluate(() => { const A = window.App, st = A.store.get(), keep = JSON.stringify(st.account.items), it = st.account.items.filter((x) => (A.findCourse(x.cid) || {}).exam === 'VSTEP');
        if (!it.length) return { skip: 1 }; const n0 = new Date(), at = new Date(n0.getFullYear(), n0.getMonth() - 1, 2); /* ngày 2: không vướng tháng ngắn */ it.forEach((x) => { x.at = +at; x.months = 6; x.ext = 0; x.extD = 0; }); A.store.save();
        const U = A.units().find((u) => /VSTEP/.test(u.title)), O = A.orderCalc({ items: [{ cid: U.cid, plan: A.monthPlan(6, 'VSTEP').id }] }), want = new Date(U.end); want.setMonth(want.getMonth() + 6);
        const card = A.ordWaitCard ? A.ordWaitCard() : null; st.account.items = JSON.parse(keep); A.store.save();
        return { got: new Date(O.lines[0].end).toDateString(), want: want.toDateString(), fn: typeof A.ordWaitCard === 'function', card }; });
      check(t.skip || (t.got === t.want && t.fn), 'gói tháng gia hạn: hạn mới = hạn cũ + số tháng (đúng ngày), có A.ordWaitCard', JSON.stringify(t)); }
    /* Trang Khóa học chỉ bán theo mục tiêu (22/12/2026): tab Đã sở hữu + Theo mục tiêu, thanh trượt giờ/ngày, danh sách từng khóa thu gọn */
    const mp = await p.evaluate(async () => { const w = () => new Promise((r) => setTimeout(r, 400)), o = {};
      o.tabs = [...document.querySelectorAll('[data-ctab]')].map((b) => b.dataset.ctab).join(','); o.top = !!document.querySelector('#view > .gn-note:first-child, #view > :first-child .gn-note') || (document.querySelector('.gn-note') && document.querySelector('.gn-note').getBoundingClientRect().top < document.querySelector('.g-own1').getBoundingClientRect().top);
      { const g = document.querySelector('.gn-note'), a = App.goalAsk && App.goalAsk(), y = scrollY; o.hoi = !!(a && g && g.textContent.includes(a.q) && g.querySelector('[data-gaex]')); scrollTo(0, 260); await w(); const r = g.getBoundingClientRect(), h = [...document.querySelectorAll('.topbar, .b-top')].find((x) => x.offsetHeight); o.ghim = scrollY < 60 || (r.top > -1 && (!h || Math.abs(r.top - h.getBoundingClientRect().bottom) < 14)); scrollTo(0, y); await w(); } /* thanh tư vấn: câu hỏi đúng học viên, ghim khi cuộn */
      document.querySelector('[data-ctab="goal"]').click(); await w();
      o.old = document.querySelectorAll('.cm-pick, .vd-r, [data-cgoal]').length;
      const r = [...document.querySelectorAll('[data-gq="hpd"]')].pop(); o.slider = !!r;
      if (r) { r.focus(); r.click(); await w(); const f = document.activeElement; o.focus = r.offsetParent ? !!f && f.dataset.gq === 'hpd' && f.getAttribute('aria-checked') === 'true' : !!document.querySelector('.tv-bo[data-cau="5"] .tv-mua'); /* điện thoại: trả lời câu cuối xong thì sang kết quả */ }
      o.rows = document.querySelectorAll('.gl-all [data-bac]').length; o.buy = !!document.querySelector('.gl-buy [data-gbuy], [data-gbuy]');
      document.querySelector('[data-ctab="own"]').click(); await w(); o.back = !!document.querySelector('.course-card.offer, .g-own1'); return o; });
    check(mp.tabs === 'goal' && mp.hoi && mp.ghim && mp.top && !mp.old && mp.slider && mp.focus && mp.rows >= 4 && mp.back, `${vp.width}px trang Khóa học: khối Tư vấn đạt mục tiêu mới nằm trên các thẻ khóa, có câu hỏi riêng, ghim khi cuộn, không còn bản đồ tuyến, thanh trượt giờ/ngày giữ tiêu điểm, danh sách từng khóa, quay lại tab Đã sở hữu (${JSON.stringify(mp)})`);
    /* Đường buổi (duong-buoi.js): một hàng, bấm +N mở đủ, Thu gọn về lại, có khung thông tin buổi */
    const dg = await p.evaluate(async () => { const w = (t) => new Promise((r) => setTimeout(r, t)), x = document.querySelector('.rd-box'); if (!x) return null; const h = () => x.offsetHeight, o = { a: h() }; x.querySelector('[data-rdmo]').click(); await w(600); o.b = h(); o.n = x.querySelectorAll('.rd-du .rd-n').length; { const N = [...x.querySelectorAll('.rd-du .rd-n')], R = N.map((e) => e.getBoundingClientRect()), T = [...new Set(R.map((r) => Math.round(r.top)))].sort((a, b) => a - b), d = T.slice(1).map((t, i) => t - T[i]); o.deu = Math.max(...d) - Math.min(...d) <= 1; const be = x.querySelector('.rd-du .rd-n.cur>a'), q = be && be.getBoundingClientRect(); o.de = q ? N.filter((e) => !e.classList.contains('cur')).filter((e) => { const r = (e.firstElementChild || e).getBoundingClientRect(); return r.width && r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top; }).length : 0; } o.t = App.courseTotalN(App.findCourse(x.dataset.rdk)); const e = x.querySelector('.rd-du a[data-rds]'); e.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' })); await w(50); o.tip = (document.querySelector('.rd-tip') || {}).innerText || ''; { const m = document.querySelector('.rd-tip>i'), c = (q) => { const r = q.getBoundingClientRect(); return r.left + r.width / 2; }; o.lech = m ? Math.round(Math.abs(c(m) - c(e))) : 99; } x.querySelector('[data-rdgon]').click(); await w(600); o.c = h(); o.con = !!document.querySelector('.rd-tip'); return o; });
    check(dg && dg.b > dg.a + 40 && dg.c === dg.a && dg.n === dg.t + 1 && dg.deu && !dg.de && /(?:Buổi|Bài học|Bài) \d/.test(dg.tip) && dg.lech <= 4 && !dg.con, `${vp.width}px đường buổi: bấm +N mở đủ mọi buổi, các hàng cách đều, bé không đè chấm khác, Thu gọn về một hàng, rê vào buổi hiện khung thông tin (${JSON.stringify(dg)})`);
    if (up && up.card) {
      await p.click('.course-card.offer [data-checkout]'); await p.waitForTimeout(400);
      const tot = await p.locator('.co-sumrow b').first().innerText();
      check((await p.evaluate(() => App.loc.hash)) === '#/thanh-toan/' + up.id && tot.trim() === up.want, `${vp.width}px nâng lên Trọn bộ: trang thanh toán tính đúng phần chênh lệch (${tot.trim()} = ${up.want})`);
    }
    /* Khung giá (có ưu đãi giá gạch + đếm ngược): nút không được đè lên chữ giá, chữ trong nút không bị cắt */
    if (up && up.id) {
      for (const r of ['#/khoa-hoc', '#/khoa-hoc/' + up.id, '#/thanh-toan/' + up.id]) {
        await p.goto('about:blank'); await p.goto(BASE + r); await p.waitForTimeout(350);
        const bad = await p.evaluate(() => {
          const out = [], hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
          document.querySelectorAll('.price, .co-sum, .sh-list, .co-offer').forEach((box) => {
            const btns = [...box.querySelectorAll('.btn')].filter((x) => x.getClientRects().length);
            const txt = [...box.querySelectorAll('b, s, small, .pr-per, .pr-offer, .up-cd, .sh-price')].filter((x) => x.getClientRects().length && !x.closest('.btn'));
            btns.forEach((bt) => { if (bt.scrollWidth > bt.clientWidth + 2) out.push('chữ nút bị cắt: ' + bt.textContent.trim()); const R = bt.getBoundingClientRect(); txt.forEach((t) => { if (!t.contains(bt) && hit(R, t.getBoundingClientRect())) out.push(`nút "${bt.textContent.trim()}" đè lên "${t.textContent.trim().slice(0, 30)}"`); }); });
            const B = box.getBoundingClientRect(); txt.forEach((t) => { const R = t.getBoundingClientRect(); if (R.right > B.right + 1 || R.left < B.left - 1) out.push('chữ tràn khung: ' + t.textContent.trim().slice(0, 30)); });
          });
          return [...new Set(out)];
        });
        check(!bad.length, `${vp.width}px ${r}: khung giá không đè, không cắt chữ${bad.length ? ': ' + bad.join(' | ') : ''}`);
      }
    }
    await p.goto('about:blank'); await p.goto(BASE + '#/dang-ky-thi'); await p.waitForTimeout(300);
    await p.click('[data-hub=guide]'); await p.click('.dlg-hub [data-dlg=tour]'); await p.waitForTimeout(700);
    check(await p.evaluate(() => App.loc.hash) === '#/' && await p.locator('.tour .tour-card .tour-pick').count() === 1, `tour ${vp.width}px: nút Xem hướng dẫn ở trang không có tour riêng mở tour chính (mở đầu bằng màn chọn bé)`);
    /* Đang chạy tour: trang khóa cuộn, khung tô không chạy theo */
    { const y0 = await p.evaluate(() => scrollY); await p.mouse.move(vp.width / 2, 300); await p.mouse.wheel(0, 700); await p.keyboard.press('PageDown'); await p.evaluate(() => scrollBy(0, 400)); await p.waitForTimeout(400);
      check(await p.evaluate(() => scrollY) === y0 && await p.evaluate(() => document.documentElement.classList.contains('tour-lock')), `tour ${vp.width}px: khóa cuộn trang khi đang chạy`); }
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    check(await p.locator('.tour').count() === 0, `tour ${vp.width}px: Esc đóng tour`);
    check(!(await p.evaluate(() => document.documentElement.classList.contains('tour-lock'))), `tour ${vp.width}px: đóng tour thì mở khóa cuộn`);
    await p.goto('about:blank'); await p.goto(BASE + '#/luyen-tap'); await p.waitForTimeout(300);
    await p.click('[data-hub=guide]'); await p.click('.dlg-hub [data-dlg=tour]'); await p.waitForTimeout(700);
    check(await p.evaluate(() => App.loc.hash) === '#/luyen-tap/kho-de-vstep' && /Mỗi kỳ thi một tab/.test(await p.locator('.tour-card').innerText()), `tour ${vp.width}px: nút Xem hướng dẫn ở Luyện tập mở tour của Luyện tập`);
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    /* Mẹo lần đầu: mọi dạng câu hỏi (kể cả dạng câu trong đề thi thử, mã de:…) (question template trong qt.js, dạng trang của buổi học, dạng đang có trong dữ liệu) và mọi loại phần học
       dùng lặp lại (từ 20 phần) phải có mẹo trong A.HINTS. Thêm dạng / loại phần mới thì thêm mẹo (admin › Bạn đồng hành › Mẹo lần đầu). */
    if (vp.width > 1000) {
      const lack = await p.evaluate(() => {
        const A = window.App, H = new Set((A.HINTS || []).filter((h) => h && h.on !== false && h.text).map((h) => h.id)), kinds = new Set(), parts = {};
        if (A.qt && A.qt.LIST) A.qt.LIST.forEach((x) => kinds.add(x.k));
        ['mc', 'type', 'order', 'match', 'cards', 'theory', 'dialogue', 'speak', 'write'].forEach((k) => kinds.add(k));
        [].concat(A.VSTEP_SESSIONS || [], ...Object.values(A.COURSE_SESSIONS || {})).forEach((s) => (s.parts || []).forEach((pt) => { const pk = String(pt.key).replace(/\d+$/, ''); parts[pk] = (parts[pk] || 0) + 1; (pt.pages || []).forEach((g) => g.kind && kinds.add(g.kind)); }));
        const de = new Set(); (A.MOCKS || []).forEach((T) => (A.examHowIds ? A.examHowIds(T) : []).forEach((id) => de.add(id)));
        return [...kinds].map((k) => 'kind:' + k).concat(Object.keys(parts).filter((k) => parts[k] >= 20).map((k) => 'part:' + k), [...de]).filter((id) => !H.has(id));
      });
      check(!lack.length, `mẹo lần đầu: đủ cho mọi dạng câu và loại phần${lack.length ? ', thiếu: ' + lack.join(', ') : ''}`);
      await p.goto('about:blank'); await p.goto(BASE + '#/khoa-hoc/vstep-b1ft/buoi-1/phan-1'); await p.evaluate(() => { localStorage.removeItem('itts-hints-seen'); localStorage.setItem('itts-demo-off', '1'); localStorage.removeItem('itts-app-v1'); }); await p.reload(); await p.waitForTimeout(500);
      check(await p.locator('.hint-say').count() === 1, 'mẹo lần đầu: hiện trên câu đầu của dạng chưa gặp');
      await p.click('[data-hint-ok]'); await p.waitForTimeout(150);
      check(await p.locator('.hint-say').count() === 0 && await p.locator('.qb .hint-q').count() === 1, 'mẹo lần đầu: Đã hiểu ẩn mẹo, còn nút dấu hỏi xem lại');
      await p.evaluate(() => { localStorage.removeItem('itts-demo-off'); localStorage.removeItem('itts-app-v1'); });
      /* Màn trước giờ thi: có khối Cách làm từng dạng câu (VSTEP và A2/APTIS) */
      for (const [mid, n] of [['mock-olms-v01', 4], ['mock-olms-v05', 4], ['mock-olms-a01', 9]]) {
        await p.goto('about:blank'); await p.goto(BASE + '#/thi-thu/' + mid); await p.evaluate((k) => localStorage.removeItem('itts-mock-' + k), mid); await p.reload(); await p.waitForFunction(() => window.App && App.store && document.querySelector('.mock,.mk-intro,main')); await p.waitForTimeout(400); await p.waitForSelector('.mk-intro .mk-how li', { timeout: 6000 }).catch(() => {}); /* máy bận thì vẽ chậm hơn 400ms */
        if (/-a\d/.test(mid)) { /* đề APTIS chỉ mở khi có khóa APTIS còn hạn (18/12/2026): thêm khóa APTIS cho tài khoản demo trong phiên này rồi vẽ lại */ await p.evaluate(() => { const A = window.App, st = A.store.get(); st.account.items.push({ name: 'Khóa APTIS B1', cid: 'aptis-b1', kind: 'Khóa học', at: Date.now(), months: 6, price: 490000 }); A.store.save(); const h = App.loc.hash; location.hash = '#/thi-thu'; setTimeout(() => { location.hash = h; }, 150); }); await p.waitForTimeout(900); }
        check(await p.locator('.mk-intro .mk-how li').count() === n, `thi thử ${mid}: màn trước giờ thi có Cách làm từng dạng câu (${n} dạng)`);
      }
    }
    await p.goto('about:blank'); await p.goto(BASE + '#/luyen-tap/luyen-nhanh'); await p.waitForTimeout(300);
    check(await p.locator('.dr [data-pk="0"]').count() === 1 && await p.locator('[data-act="begin"]').count() === 0, 'drill: bấm Luyện nhanh là vào thẳng câu 1, không qua màn giới thiệu');
    check(await p.locator('.dr-hero .mascot, .dr-hero svg').count() > 0, 'drill: buddy in hero');
    check(await p.locator('.dr-dots li').count() === 5, 'drill: 5 progress dots');
    for (let i = 0; i < 5; i++) {
      await p.click('.dr [data-pk="0"]'); await p.waitForTimeout(450); /* nút Kiểm tra dính đáy có khi nằm đè đáp án vừa chọn: bấm trong 0,4 giây là bị chốt chống bấm đúp bỏ qua (util.js) */ await p.click('.dr [data-act="check"]'); await p.waitForFunction((n) => document.querySelectorAll('.dr-dots li.ok, .dr-dots li.no').length === n, i + 1, { timeout: 3000 }).catch(() => 0); /* máy CI chậm: chờ chấm hiện, không đếm ngay */
      check(await p.locator('.dr-dots li.ok, .dr-dots li.no').count() === i + 1, `drill: dot ${i + 1} marked`);
      await p.click('[data-act="next"]'); await p.waitForTimeout(100);
    }
    check(await p.locator('.dr-end .dr-tile').count() === 3 && !/XP/.test(await p.locator('.dr-end').innerText()), 'drill: summary tiles');
    await p.waitForTimeout(450); /* nút này nằm đúng chỗ nút Xem kết quả vừa bấm: chờ qua chốt chống bấm đúp */ await p.click('[data-act="again"]'); await p.waitForSelector('.dr-pill.cb', { timeout: 3000 }).catch(() => 0);
    check(await p.locator('.dr-dots li.cur').count() === 1 && /x0/.test(await p.locator('.dr-pill.cb').innerText()), 'drill: replay resets');
    check(!errs.length, 'drill: no JS errors ' + errs.join(' | '));
    /* Mở trước buổi chưa tới lượt: nút Mở trên thẻ buổi → hộp hỏi nhẹ → mở đúng buổi đó và vào học (mốc % chỉ là gợi ý) */
    await p.goto('about:blank'); await p.goto(BASE + '#/khoa-hoc/vstep-b1ft'); await p.waitForTimeout(400);
    const lk = p.locator('.sess-side [data-locked]').first();
    if (await lk.count()) {
      const mo0 = await p.evaluate(() => Object.keys((JSON.parse(localStorage.getItem('itts-app-v1') || '{}')).openSes || {}).length); /* buổi đã mở từ các bước trên */
      await lk.click(); await p.waitForTimeout(250);
      check(await p.locator('.dlg-skip [data-dlg="all"]').count() === 1, `skip ${vp.width}px: hộp hỏi mở trước có lựa chọn mở toàn bộ`);
      await p.click('.dlg-skip [data-dlg="1"]'); await p.waitForFunction(() => /\/buoi-/.test(App.loc.hash), null, { timeout: 5000 }).catch(() => 0); await p.waitForTimeout(400);
      const op = await p.evaluate(() => { const st = JSON.parse(localStorage.getItem('itts-app-v1') || '{}'); return { h: App.loc.hash, o: Object.keys(st.openSes || {}) }; });
      check(op.o.length === mo0 + 1 && /\/buoi-/.test(op.h) && !errs.length, `skip ${vp.width}px: mở đúng buổi rồi vào học ${op.h} ${op.o}${errs.length ? ': ' + errs.join(' | ') : ''}`);
    } else check(false, `skip ${vp.width}px: không thấy buổi chưa tới lượt trên trang khóa`);
    await p.close();
  }
  /* Trang quản trị: mở được, không trắng, không lỗi JS (cả bản chạy riêng như artifact quản trị: flag-standalone.js) */
  const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), ORIGIN = BASE.replace(/\/[^/]*$/, '/');
  for (const f of ['index.html', 'admin.html', 'mentor.html']) { /* mọi file nội bộ trang HTML trỏ tới phải có thật (tránh trang trắng vì file đóng gói đã xóa) */
    const refs = [...fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/(?:src|href)="(?!https?:|#|data:|tel:|mailto:)([^"?#]+)/g)].map((m) => m[1]);
    const miss = refs.filter((r) => !fs.existsSync(path.join(ROOT, r)));
    check(!miss.length, `${f}: đủ ${refs.length} file được trỏ tới${miss.length ? ', thiếu: ' + miss.join(', ') : ''}`);
    /* Và phải nằm trong git (đã add): 16/12 một lần đẩy quên dist/, GitHub Pages trỏ tới file không có, admin báo chưa mở được */
    let inGit = []; try { require('child_process').execSync('git check-ignore -q dist/x.js', { cwd: ROOT }); inGit = null; /* bài đã chuyển vào database, dist/ không còn trong git */ } catch (e) { try { inGit = require('child_process').execSync('git ls-files --cached -- dist', { cwd: ROOT }).toString().split('\n'); } catch (e) { inGit = null; } }
    if (inGit) { const nog = refs.filter((r) => /^dist\//.test(r) && !inGit.includes(r)); check(!nog.length, `${f}: file đóng gói đã có trong git${nog.length ? ', chưa git add: ' + nog.join(', ') : ''}`); }
  }
  fs.writeFileSync(path.join(ROOT, 'admin-standalone.test.html'), fs.readFileSync(path.join(ROOT, 'admin.html'), 'utf8').replace('src/admin/flag.js', 'src/admin/flag-standalone.js'));
  try {
    for (const page of ['admin.html', 'admin-standalone.test.html']) {
      const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); const errs = []; /* Máy chủ Apps Script đã điền sẵn (bản Sheet đăng ký cũ, chưa có mentor.gs): trả lời như bản cũ để kiểm app vẫn chạy demo */ await p.route(/script\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true,"sheet":"ITTs - App data"}' }));
      p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/navigator\.vibrate/.test(m.text()) && !(/404/.test(m.text()) && !/\.\w+(\?|$)/.test(m.location().url)) && errs.push(m.text() + (m.location().url ? ' ' + m.location().url : '')));
      for (const r of ['', '#/tong-quan', '#/phan-anh', '#/khoa-hoc', '#/dang-ky-thi', '#/s/dash', '#/e/COURSES', '#/toc-do-hoc', '#/hang-cho-mentor', '#/khung-gio-mentor']) {
        await p.goto('about:blank'); await p.goto(ORIGIN + page + r); await p.waitForTimeout(400);
        const len = (await p.locator('#admin').innerText()).length, crash = await p.locator('.qtr-crash').count();
        check(!errs.length && !crash && len > 200, `admin ${page}${r}: ${len} ký tự${crash ? ', hiện bảng lỗi' : ''}${errs.length ? ': ' + errs.join(' | ') : ''}`); errs.length = 0;
      }
      await p.close();
    }
  } finally { fs.unlinkSync(path.join(ROOT, 'admin-standalone.test.html')); }
  /* Bản nháp cũ (16/12/2026): admin phải mở được với bản nháp lưu từ bản 15/12 (trước khi sắp lại menu, thêm cài đặt Mentor...),
     kể cả nhóm menu đang mở là tên cũ. Không bao giờ bắt người dùng xóa nháp: dữ liệu cũ phải tự khớp bản mới. */
  {
    const OLD = fs.readFileSync(path.join(__dirname, 'fixtures', 'admin-draft-15-12.json'), 'utf8');
    for (const vp of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
      const ctx = await b.newContext({ viewport: vp }); const p = await ctx.newPage(); const errs = [];
      p.on('pageerror', (e) => errs.push(e.message));
      await p.addInitScript((d) => { if (location.protocol !== 'about:' && !localStorage.getItem('itts-smoke-old')) { localStorage.setItem('itts-admin-draft', d); localStorage.setItem('itts-smoke-old', '1'); sessionStorage.setItem('itts-adm-nav', 'Hướng dẫn & trợ giúp'); } }, OLD);
      for (const r of ['', '#/module', '#/khoa-hoc/vstep-b1ft', '#/goi-app', '#/huong-dan-quan-tri', '#/hang-cho-mentor', '#/khung-gio-mentor', '#/xuat-ban']) {
        await p.goto('about:blank'); await p.goto(ORIGIN + 'admin.html' + r); await p.waitForTimeout(500);
        const len = (await p.locator('#admin').innerText()).length, crash = await p.locator('.qtr-crash').count();
        check(!errs.length && !crash && len > 200, `admin với bản nháp cũ 15/12 ${vp.width}px ${r || '/'}: ${len} ký tự${crash ? ', hiện bảng lỗi' : ''}${errs.length ? ': ' + errs.join(' | ') : ''}`); errs.length = 0;
      }
      await ctx.close();
    }
  }
  /* Hướng dẫn trang quản trị (A.ADMIN_TOUR, src/js/data/admin-tour.js): mọi bước đang dùng phải tìm thấy chỗ chỉ trên trang của nó.
     Lỗi ở đây nghĩa là giao diện admin vừa đổi làm mất chỗ chỉ: gắn lại data-tour-at hoặc sửa bước (docs/03 mục 12). */
  {
    const LATER = ['savebar', 'er-update']; /* chỉ hiện khi có thay đổi chưa lưu / khi mở một hồ sơ */
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); const errs = []; /* Máy chủ Apps Script đã điền sẵn (bản Sheet đăng ký cũ, chưa có mentor.gs): trả lời như bản cũ để kiểm app vẫn chạy demo */ await p.route(/script\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true,"sheet":"ITTs - App data"}' }));
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(ORIGIN + 'admin.html#/tong-quan'); await p.waitForTimeout(300);
    const ADM_PAGE = await p.evaluate(() => Object.fromEntries(Object.entries(window.App.ADMIN_TOUR_PAGES).filter(([k]) => k !== 'examreg').map(([k, P]) => [k, P.go()])));
    for (const [pg, route] of Object.entries(ADM_PAGE)) {
      await p.goto('about:blank'); await p.goto(ORIGIN + 'admin.html' + route); await p.waitForTimeout(500);
      const miss = await p.evaluate(([pg, later]) => (window.App.ADMIN_TOUR || []).filter((s) => s.on !== false && s.page === pg && s.at !== 'center' && !later.includes(s.at) && !s.srv && !((window.App.ADMIN_TOUR_AT || {})[s.at] || {}).duty && !((window.App.ADMIN_TOUR_AT || {})[s.at] || {}).srv /* cần dữ liệu trên máy chủ: afi-test.js kiểm */)
        .map((s) => s.sel || s.at).filter((at) => { if (window.App.admReveal) window.App.admReveal(at); /* mục menu trong nhóm đang đóng: hướng dẫn tự mở nhóm */
          return ![...document.querySelectorAll(/^[\w-]+$/.test(at) ? `[data-tour-at="${at}"]` : at)].some((e) => e.getClientRects().length && e.getBoundingClientRect().width > 0); }), [pg, LATER]);
      check(!miss.length, `hướng dẫn admin ${pg}: đủ chỗ chỉ cho mọi bước${miss.length ? ', thiếu: ' + miss.join(', ') : ''}`);
      check(await p.evaluate((pg) => window.App.tourPageNow() === pg, pg), `hướng dẫn admin ${pg}: nhận đúng trang ${route}`);
    }
    /* Mentor › Đang trực (từ 16/12/2026 admin chỉ theo dõi, Mentor điều hành ở Cổng Mentor): có bảng phòng, không còn nút Vào trực; menu chỉ một mục Mentor có 3 thẻ */
    {
      await p.goto('about:blank'); await p.goto(ORIGIN + 'admin.html#/hang-cho-mentor'); await p.waitForTimeout(700);
      const w = await p.evaluate(() => ({ rooms: !!document.querySelector('[data-tour-at="mq-rooms"]'), go: !!document.querySelector('[data-a="mqgo"], #mq-by'), tabs: [...document.querySelectorAll('.qtr-tabs a')].map((a) => a.textContent.trim()).join('|'), on: (document.querySelector('.qtr-ni.on span') || {}).textContent }));
      check(w.rooms && !w.go, 'Mentor › Đang trực: có bảng phòng, không còn Vào trực ở admin');
      check(w.tabs === 'Đang trực|Tài khoản|Khung giờ & phòng' && w.on === 'Mentor', `Mentor: một mục menu, 3 thẻ (${w.tabs}, menu sáng: ${w.on})`);
      const said = await p.evaluate(() => { try { window.App.mq.say('kiểm tra'); return 'ok'; } catch (e) { return e.message; } });
      check(said === 'ok', `Điều hành Mentor: đọc thông báo bằng giọng nói chạy được trên admin${said === 'ok' ? '' : ' (' + said + ')'}`);
    }
    /* Sổ tay công việc: mỗi việc có nút Chỉ tôi làm thì trang đó phải có hướng dẫn */
    const badG = await p.evaluate(() => (window.App.ADMIN_GUIDES || []).filter((g) => g.on !== false && g.tour && !(window.App.ADMIN_TOUR || []).some((s) => s.page === g.tour && s.on !== false)).map((g) => g.title));
    check(!badG.length, 'sổ tay công việc: việc nào có Chỉ tôi làm cũng có hướng dẫn' + (badG.length ? ', thiếu: ' + badG.join(', ') : ''));
    await p.goto('about:blank'); await p.goto(ORIGIN + 'admin.html#/xuat-ban'); await p.waitForTimeout(400);
    await p.click('.qtr-top [data-tour-open]'); await p.waitForTimeout(700);
    check(/Bước 1\/3/.test(await p.locator('.tour-card').innerText()), 'hướng dẫn admin: nút dấu hỏi trên thanh trên mở hướng dẫn của trang đang xem');
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    await p.goto('about:blank'); await p.goto(ORIGIN + 'admin.html?tour=main#/tong-quan'); await p.waitForTimeout(1500);
    check(await p.locator('.tour .tour-card').count() === 1 && /trang quản trị/.test(await p.locator('.tour-card').innerText()), 'hướng dẫn admin: tour chính chạy ở Bảng điều khiển');
    await p.goto('about:blank'); await p.goto(ORIGIN + 'admin.html#/huong-dan-quan-tri'); await p.waitForTimeout(400);
    await p.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
    await p.click('[data-a="admtour"][data-pg="soan"]'); await p.waitForTimeout(1200);
    check(/#\/soan/.test(await p.evaluate(() => App.loc.hash)) && await p.locator('.tour .tour-card').count() === 1, 'hướng dẫn admin: Xem thử mở trình soạn và chạy hướng dẫn');
    await p.goto('about:blank'); await p.goto(ORIGIN + 'admin.html?embed=1#/goi-app'); await p.waitForTimeout(300);
    check(await p.evaluate(() => !window.App.tour), 'hướng dẫn admin: ngăn Sửa trang này không chạy hướng dẫn');
    check(!errs.length, 'hướng dẫn admin: không lỗi JS ' + errs.join(' | '));
    await p.close();
  }
  /* Luyện tập + Tiến độ (16/12/2026): bảng Điểm mạnh, yếu theo dạng câu ở trang Tiến độ (lỗi cũ: chữ, % đè nhau, tràn khỏi thẻ ở Luyện tập);
     Luyện tập chỉ còn Bài Mentor giao (nếu có), không thẻ mở đầu (anh 30/12/2026), thanh lọc kỹ năng nằm ngay trên danh sách đề; bấm lọc thì trang đứng yên (anh dặn không tự cuộn).
     Mọi cỡ màn: không phần tử nào tràn khỏi thẻ, 3 cột của một dòng dạng câu không đè nhau, dạng chưa đủ câu không hiện % */
  for (const vp of [{ width: 1440, height: 900 }, { width: 1170, height: 800 }, { width: 1000, height: 800 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp }); await p.route(/script\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true}' }));
    await p.goto(BASE + '#/'); await p.evaluate(() => localStorage.setItem('itts-tour-off', '1')); await p.reload(); await p.waitForTimeout(600);
    await p.evaluate(() => { const S = window.App.store.get(); S.qlog = { detail: [1, 1, 1, 1, 1, 1, 0], main: [1], infer: [1], purpose: [1], vocab: [1, 1], conv: [1, 1, 0, 1, 0], ann: [1, 1, 1, 1, 1] }; S.mhw = { k1: { t: 'infer', n: 10, due: '2026-12-19', msg: 'Lời dặn kiểm tra khá dài để xem có tràn khỏi thẻ hay không khi màn hẹp', by: 'Mentor', at: Date.now() } }; window.App.store.save(); });
    const over = () => p.evaluate(() => { const bad = [];
      document.querySelectorAll('.mhw, .weak').forEach((card) => { const R = card.getBoundingClientRect(); card.querySelectorAll('*').forEach((n) => { const q = n.getBoundingClientRect(); if (q.width && (q.right > R.right + 1 || q.left < R.left - 1)) bad.push('tràn ' + (n.className || n.tagName)); }); });
      document.querySelectorAll('.wk-row').forEach((row) => { const k = [...row.children].map((x) => x.getBoundingClientRect()); for (let i = 0; i < k.length - 1; i++) if (k[i].right > k[i + 1].left + 1) bad.push('đè ' + row.textContent.slice(0, 20)); if (row.classList.contains('few') && /%/.test(row.querySelector('b').textContent)) bad.push('chưa đủ câu mà có %: ' + row.textContent.slice(0, 20)); });
      return bad; });
    await p.goto('about:blank'); await p.goto(BASE + '#/tien-do'); await p.waitForTimeout(700);
    const rows = await p.locator('.weak .wk-row').count(), b1 = await over();
    await p.goto('about:blank'); await p.goto(BASE + '#/luyen-tap'); await p.waitForTimeout(700);
    /* Thẻ đề cân đối (anh 22/12/2026): cùng hàng thì cao bằng nhau, nút thẳng hàng, không hở giữa thẻ, dòng số liệu một hàng, chữ giữa nhãn */
    const tcBad = await p.evaluate(() => { const R = (e) => e.getBoundingClientRect(), o = [], C = [...document.querySelectorAll('.grp-flow .test-card, .ltd .test-card')], rows = {};
      C.forEach((c) => { const f = c.querySelector('.tc-facts'), d = c.querySelector('h3 + p, .tc-top.gon + p'), t = c.querySelector('h3').textContent; (rows[Math.round(R(c).top)] = rows[Math.round(R(c).top)] || []).push(c); if (R(f).height > 34) o.push(t + ': số liệu rớt dòng'); if (R(f).top - R(d).bottom > 48) o.push(t + ': hở giữa thẻ'); if (c.scrollWidth > c.clientWidth + 1) o.push(t + ': tràn'); });
      Object.values(rows).forEach((r) => { const b = r.map((c) => c.querySelector('.tc-acts .btn')).filter(Boolean); if (Math.max(...r.map((c) => R(c).height)) - Math.min(...r.map((c) => R(c).height)) > 1) o.push('thẻ cùng hàng cao thấp khác nhau'); if (b.length && Math.max(...b.map((x) => R(x).bottom)) - Math.min(...b.map((x) => R(x).bottom)) > 2) o.push('nút không thẳng hàng'); });
      return C.length ? o : ['không có thẻ đề']; });
    check(!tcBad.length, `${vp.width}px Luyện tập: thẻ đề cân đối (${tcBad.slice(0, 3).join('; ')})`);
    const b2 = await over(), lt = await p.evaluate(() => { const f = document.getElementById('pr-filter'); return { noWeak: !document.querySelector('#view .weak, #view .hz'), hw: !!document.querySelector('#view .mhw'), next: !!(f && f.parentElement.classList.contains('pr-filters') && f.parentElement.nextElementSibling && f.parentElement.nextElementSibling.matches('.grp-flow, .g-auto') && (!f.previousElementSibling || f.previousElementSibling.matches('.filters, .pr-how'))) }; });
    const y0 = await p.evaluate(() => scrollY); await p.evaluate(() => document.querySelector('#pr-filter [data-filter="listening"]').click()); await p.waitForTimeout(1200);
    const after = await p.evaluate((y0) => ({ still: Math.abs(scrollY - y0) < 2, nghe: [...document.querySelectorAll('.grp-flow .test-card, .ltd .test-card')].length > 0 && document.querySelector('#pr-filter [data-filter="listening"]').getAttribute('aria-pressed') === 'true' }), y0);
    /* Theo khóa đã mua (16/12/2026): mua mỗi VSTEP thì không có hàng chọn kỳ thi; mua cả hai thì bấm APTIS, bấm Viết thanh lọc không dịch chỗ */
    const own = async (ids) => { await p.evaluate((ids) => { App.COURSES.forEach((c) => { c.owned = ids.includes(c.id); }); location.hash = '#/x'; setTimeout(() => { location.hash = '#/luyen-tap'; }, 30); }, ids); await p.waitForTimeout(900); };
    await own(['vstep-b1']); const onlyV = await p.locator('[data-ex]').count() === 0;
    await own(['vstep-b1', 'aptis-b1']); const fy = (id) => p.evaluate((id) => Math.round(document.querySelector(id).getBoundingClientRect().top + scrollY), id), e0 = await fy('.pr-kho');
    await p.evaluate(() => document.querySelector('[data-ex="APTIS"]').click()); await p.waitForTimeout(500); const e1 = await fy('.pr-kho');
    await p.evaluate(() => document.querySelector('[data-ex="VSTEP"]').click()); await p.waitForTimeout(400); const f1 = await fy('#pr-filter'); await p.evaluate(() => document.querySelector('#pr-filter [data-filter="writing"]').click()); await p.waitForTimeout(500); const f2 = await fy('#pr-filter');
    check(onlyV && e0 === e1 && f1 === f2, `${vp.width}px Luyện tập theo khóa đã mua: chỉ VSTEP không có hàng chọn kỳ thi (${onlyV}); cả hai: bấm APTIS thì hàng kỳ thi đứng yên (${e0}/${e1}), bấm Viết thì thanh lọc đứng yên (${f1}/${f2})`);
    const bad = b1.concat(b2); const ok = rows && lt.noWeak && lt.hw && lt.next && after.still && after.nghe;
    check(ok && !bad.length, `${vp.width}px Luyện tập, Tiến độ: Điểm mạnh, yếu ở Tiến độ (${rows} dạng) không đè, không tràn, chưa đủ câu không hiện %; Luyện tập thanh lọc sát danh sách (${lt.next}), bấm Nghe thì lọc đúng (${after.nghe}) và trang đứng yên (${after.still}) ${bad.slice(0, 4).join(' | ')}`);
    await p.close();
  }
  /* Đề mini (28/12/2026): nút Đề mini thấy được trên mọi cỡ màn, làm hết một đề, bài dở còn sau khi tải lại, câu sai vào sổ, không đề luyện nào trùng câu với các đề để dành cho Thi thử */
  for (const vp of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp }), er = []; p.on('pageerror', (e) => er.push(e.message)); await p.route(/script\.google\.com/, () => {});
    await p.goto(BASE + '#/luyen-tap'); await p.waitForTimeout(700);
    const chip = await p.evaluate(() => { const r = document.querySelectorAll('.ltd-dau [role=tab]')[1], q = r && r.getBoundingClientRect(); return !!q && q.left >= 0 && q.right <= innerWidth; });
    const dup = await p.evaluate(() => { const all = JSON.stringify(App.MOCKS.filter((t) => t.src === 'olms' && App.deGiu(t))); return App.PRACTICE.filter((t) => t._ol).reduce((o, t) => o.concat((t.blocks || [t]).reduce((x, B) => x.concat((B.qs || []).map((q) => q.audio), (B.passage || {}).text, B.prompt), [])), []).filter((x) => x && x.length > 40 && all.includes(JSON.stringify(x).slice(1, -1))).length; });
    const T = await p.evaluate(() => { const t = App.PRACTICE.find((x) => x.skill === 'mixed' && App.examOf(x) === 'VSTEP' && x.kn === 'listening'); return { id: t.id, url: App.url.exam(t.id, true), n: t.blocks.length }; });
    await p.goto(BASE + T.url); await p.waitForTimeout(500);
    await p.evaluate(() => document.querySelector('.mx-list [data-mix="0"]').click()); await p.evaluate(() => { const q = App.PRACTICE.find((x) => x.skill === 'mixed' && App.examOf(x) === 'VSTEP' && x.kn === 'listening').blocks[0].qs[0]; document.querySelectorAll('.opts')[0].children[(q.a + 1) % 4].click(); });
    await p.waitForTimeout(600); await p.reload(); await p.waitForTimeout(700);
    const stay = await p.evaluate(() => !!document.querySelector('.mx-run .opts')); await p.goBack(); await p.waitForTimeout(400); /* F5 ở lại đúng phần; Quay lại của trình duyệt về danh sách phần */
    const kept = stay && await p.evaluate(() => /Đang làm/.test(document.querySelector('.mx-list [data-mix="0"]').innerText));
    for (let i = 0; i < T.n; i++) { await p.evaluate((i) => document.querySelector('.mx-list [data-mix="' + i + '"], .mx-bar [data-mix="' + i + '"]').click(), i); await p.evaluate(() => { const s = document.querySelectorAll('.eq .opt[data-q^="0:"]'); if (s.length) s[s.length - 1].click(); }); /* làm một câu mỗi phần: câu để trống không vào sổ */ await p.evaluate(() => { for (let k = 0; k < 9; k++) { const s = document.querySelector('[data-act="snext"], [data-act="submit"]'); if (s) s.click(); } const d = document.querySelector('.dlg [data-dlg=cham]'); if (d) d.click(); }); await p.waitForTimeout(400); }
    await p.evaluate(() => document.querySelector('.mx-foot [data-mix="-1"]').click()); await p.waitForTimeout(200);
    const fin = await p.evaluate((id) => ({ t: App.store.get().tests.filter((x) => x.id === id && x.skill === 'mixed' && x.score10 != null).length, w: App.wbook.count('p', id), tick: document.querySelectorAll('.mx-bar .mk-step.done').length === App.PRACTICE.find((x) => x.id === id).blocks.filter((B) => B.qs).length }), T.id); 
    check(chip && !dup && kept && fin.t === 1 && fin.w >= 1 && fin.tick && !er.length, `${vp.width}px đề mini: nút Đề mini trong màn (${chip}), không trùng câu đề để dành (${dup}), giữ bài dở (${kept}), xong đề ghi 1 kết quả (${fin.t}), câu sai vào sổ (${fin.w}), phần đã xong có dấu tích (${fin.tick}) ${er.slice(0, 2).join(' | ')}`);
    await p.close();
  }
  /* Khách làm thử đúng 1 đề mini mỗi kỳ thi (đề có free: '1'), đề khác vẫn khóa; TOEIC tạm khóa (28/12/2026) thì không có đề nào mở; câu đang làm không có viền màu (docs/10) */
  { const c = await b.newContext({ viewport: { width: 1280, height: 800 } }), p = await c.newPage(); await p.route(/script\.google\.com/, () => {}); await p.addInitScript(() => sessionStorage.setItem('itts-login', '')); await p.goto(BASE + '#/luyen-tap'); await p.waitForTimeout(700);
    const g = await p.evaluate(() => ({ guest: App.auth.guest, n: App.examList().map((e) => App.tryCount(e).mix), open: App.PRACTICE.filter((t) => t.skill === 'mixed' && App.guestCan('p', t.id)).every((t) => t.free === '1') }));
    await p.goto(BASE + '#/luyen-tap/tong-hop/vstep-mini-nghe-04-1'); await p.waitForTimeout(400); const go = await p.evaluate(() => !!document.querySelector('.mx-list')); await p.goto(BASE + '#/luyen-tap/tong-hop/mix-toeic-450-1'); await p.waitForTimeout(400); const shut = await p.evaluate(() => !document.querySelector('.mx-list') && !!document.querySelector('.les-lock'));
    check(g.guest && g.n.length === 3 && g.n.join() === '1,1,0' && g.open && go && shut, `khách: mỗi kỳ thi mở 1 đề mini hay Tổng hợp, TOEIC tạm khóa nên 0 (${g.n}), đề mở vào được (${go}), đề khác khóa (${shut})`);
    await p.goto(BASE + '#/luyen-tap/tong-hop/vstep-mini-nghe-04-1'); await p.waitForTimeout(300); await p.click('.mx-list [data-mix="0"]'); await p.waitForTimeout(300); await p.evaluate(() => document.querySelectorAll('[data-rlnav]')[1].click()); await p.waitForTimeout(500);
    const bd = await p.evaluate(() => { const L = [...document.querySelectorAll('.eq')], c = L.find((x) => x.classList.contains('rl-cur')), o = L.filter((x) => x !== c).pop(), S = (e) => getComputedStyle(e); return !!c && S(c).borderColor === S(o).borderColor && S(c).boxShadow === S(o).boxShadow && S(c).backgroundColor !== S(o).backgroundColor; });
    check(bd, `câu đang làm nhấn bằng nền nhạt, không viền màu (${bd})`); await c.close(); }

  /* Cổng Mentor: màn đăng nhập căn giữa ở mọi cỡ màn (lỗi 16/12/2026: dồn vào cột 260px bên trái), máy chủ treo thì sau 6 giây vẫn hiện ô nhập token */
  for (const vp of [{ width: 1280, height: 800 }, { width: 1920, height: 1080 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp }); await p.route(/script\.google\.com/, () => {});
    await p.goto(ORIGIN + 'mentor.html'); await p.waitForTimeout(1200);
    const box = await p.evaluate(() => { const c = document.querySelector('.mp-login-card'); if (!c) return null; const r = c.getBoundingClientRect(); return { l: r.left, r: innerWidth - r.right }; });
    check(box && Math.abs(box.l - box.r) < 4, `${vp.width}px Cổng Mentor: khung đăng nhập căn giữa (${box ? Math.round(box.l) + '/' + Math.round(box.r) : 'không thấy'})`);
    await p.waitForTimeout(5600);
    check(await p.locator('#mp-code').count() === 1, `${vp.width}px Cổng Mentor: máy chủ chậm vẫn hiện ô nhập token sau 6 giây`);
    await p.close();
  }
  /* Cổng Mentor › Điều hành buổi: khung video theo người dùng khi cuộn (anh nhắc 17/12/2026, lần đổi 16/12 làm mất).
     Cuộn khỏi khung video thì video nổi ở góc dưới phải, vẫn trong màn hình; bấm vào thì cuộn về khung và hết nổi. */
  for (const vp of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp }); await p.route(/script\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true}' }));
    await p.goto(ORIGIN + 'mentor.html'); await p.evaluate(() => { localStorage.setItem('itts-mp-key', 'mentor-12345'); /* bản demo cũng qua thẻ token: dùng token dùng thử mặc định */ ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); });
    await p.goto(ORIGIN + 'mentor.html#/hang-cho-mentor'); await p.waitForTimeout(1500);
    for (let i = 0; i < 3 && await p.locator('.tour, .tour-pop, .dlg-back').count(); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(200); }
    const go = p.locator('[data-a="mqgo"]'); if (await go.count()) { await go.first().click(); await p.waitForTimeout(1500); }
    check(await go.count() > 0 || await p.locator('#mq-zslot, .mqh-zslot').count() > 0, `${vp.width}px Cổng Mentor › Điều hành buổi: có nút Vào trực hoặc khung video`);
    check(!(await p.locator('img[src*="assets/mentor/"]').count()) && !(await p.evaluate(() => window.App.MENTOR_ROOM.rooms.some((r) => /assets\/mentor/.test(r.img || '')))), `${vp.width}px Cổng Mentor: không còn hình nhân vật Mentor (anh bỏ 30/12/2026)`);
    { /* Cổng Mentor: hướng dẫn đang tạm tắt (anh 30/12/2026, DISPLAY.mentorTour): không nút, không tự bật, kể cả link ?tour=; bật công tắc thì có lại */
      const q = await b.newPage({ viewport: vp }); await q.route(/script\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })); await q.addInitScript(() => localStorage.setItem('itts-mp-key', 'mentor-12345')); await q.goto(ORIGIN + 'mentor.html?tour=main#/trang-chinh'); await q.waitForTimeout(2200);
      const tat = await q.evaluate(async () => { const A = window.App, n = () => document.querySelectorAll('.qtr-top [data-tour-open], .tour, .tour-pop').length, a = n(); await A.tour('main'); const vao = !!document.querySelector('.qtr-top'), b = n(); A.DISPLAY.mentorTour = true; const nut = !!A.admTourBtn(); A.tour('main'); return { vao, a, b, nut }; });
      await q.waitForTimeout(500); const mo = await q.locator('[data-tour="next"]').count();
      check(tat.vao && !tat.a && !tat.b, `${vp.width}px Cổng Mentor: hướng dẫn đang tắt thì không hiện nút, hộp hướng dẫn ${JSON.stringify(tat)}`); check(tat.nut && mo > 0, `${vp.width}px Cổng Mentor: bật lại công tắc thì hướng dẫn chạy được`); await q.close(); }
    const hosted = await p.evaluate(() => window.App.mqDemoHost && window.App.mqDemoHost()); await p.waitForTimeout(600);
    await p.addStyleTag({ content: '.mqs-main::after{content:"";display:block;height:1800px}' });
    const top0 = await p.evaluate(() => !!document.querySelector('.mq-dock'));
    await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(1400);
    const pos = () => p.evaluate(() => { const d = document.querySelector('.mq-dock'), m = document.querySelector('.mqs-main'); if (!d) return null; const x = d.getBoundingClientRect(); return { pos: getComputedStyle(d).position, l: Math.round(x.left), t: Math.round(x.top), r: Math.round(x.right), b: Math.round(x.bottom), w: innerWidth, h: innerHeight, y: Math.round(scrollY), mt: Math.round(m.getBoundingClientRect().top) }; });
    const r = await pos(); await p.waitForTimeout(3200); const r2 = await pos();
    const side = await p.evaluate(() => { const x = document.querySelector('.mqs-side'); return x && innerWidth > 900 ? Math.round(x.getBoundingClientRect().left) : 0; });
    /* Mặc định (anh 17/12/2026): máy tính rộng tới mép trái cột phải, điện thoại khoảng 62% bề ngang; khung nằm trọn trong màn */
    const sized = r && r.pos === 'fixed' && r.l >= 0 && r.t >= 0 && r.r <= r.w && r.b <= r.h && (r.w > 900 ? (!side || Math.abs(r.l - side) <= 24 || r.b - r.t >= r.h * 0.79) : r.r - r.l >= r.w * 0.5 && r.r - r.l <= r.w * 0.66);
    /* Kéo nút đổi cỡ sang trái thì to ra, kéo nút di chuyển thì khung đi theo; tải lại trang vẫn nhớ */
    let drag = null, sideFull = true;
    if (r) { const sz = await p.locator('.mq-dock-ui .mq-dk-h.nw').boundingBox(), mv = await p.locator('.mq-dock-ui .mq-dk-top').boundingBox(), oldBar = await p.locator('.mq-dock-bar').count();
      sideFull = await p.evaluate(() => { scrollTo(0, document.documentElement.scrollHeight); const s = document.querySelector('#qtr-side'); return !s || s.getBoundingClientRect().bottom >= innerHeight - 2; }); await p.waitForTimeout(300); await p.evaluate((y) => scrollTo(0, y), r.y); await p.waitForTimeout(300); if (oldBar) sideFull = false;
      if (sz && mv) { await p.mouse.move(sz.x + sz.width / 2, sz.y + sz.height / 2); await p.mouse.down(); await p.mouse.move(sz.x - 60, sz.y - 10, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(200);
        const r3 = await pos(); const mv2 = await p.locator('.mq-dock-ui .mq-dk-top').boundingBox(); await p.mouse.move(mv2.x + 40, mv2.y + mv2.height / 2); await p.mouse.down(); await p.mouse.move(mv2.x - 0, mv2.y - 30, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(200);
        const r4 = await pos(), saved = await p.evaluate(() => JSON.parse(localStorage.getItem('itts-mq-dock') || '{}'));
        drag = { bigger: r3 && (r3.r - r3.l > r.r - r.l + 20 || r3.t <= 60), moved: r4 && r4.r < r3.r - 20 && r4.b < r3.b - 10, saved: !!(saved.w && saved.r != null) };
        await p.evaluate(() => localStorage.removeItem('itts-mq-dock')); } }
    const dragOk = drag && drag.bigger && drag.moved && drag.saved && sideFull;
    const still = r2 && r2.y === r.y && Math.abs(r2.mt - r.mt) <= 1;
    let back = false, up = false;
    if (r) { await p.click('.mq-dock'); await p.waitForTimeout(3000); back = await p.evaluate(() => !document.querySelector('.mq-dock') && !!document.querySelector('#mq-zslot>.mqh-zhost')); }
    if (back) { await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(800); const d1 = await p.evaluate(() => !!document.querySelector('.mq-dock')); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800); up = d1 && await p.evaluate(() => !document.querySelector('.mq-dock') && !document.body.style.paddingBottom && !document.documentElement.classList.contains('mq-docked')); }
    check(hosted && !top0 && sized && still && dragOk && back && up, `${vp.width}px Cổng Mentor › Điều hành buổi: cuộn xa thì video nổi góc dưới phải (mặc định rộng tới cột phải, trang không nhảy khi làm mới), kéo góc để đổi cỡ, kéo thanh trên để dời, menu trái không hụt khi cuộn cuối trang, bấm hoặc cuộn lên thì về khung (${JSON.stringify({ hosted, top0, side, r, r2, drag, sideFull, back, up })})`);
    await p.close();
  }
  /* Tiện ích chặn quảng cáo (docs/10 mục 15; lỗi 16/12/2026: AdBlock, uBlock ẩn mọi class/id ad-..., mất nút Đăng nhập, trang trắng).
     1) Mã nguồn không đặt class/id bằng chữ mà bộ lọc hay bắt (ad-, ad_, ads, advert, banner, sponsor, popup-ad...).
     2) Nạp quy tắc ẩn chung của EasyList, ABPVN, AdGuard, Fanboy Annoyance, uBlock (scripts/fixtures/adblock-generic.txt, làm mới: node scripts/adblock-lists.js)
        vào app học, trang quản trị, Cổng Mentor ở máy tính và điện thoại: không phần tử đang hiện nào bị quy tắc nào bắt. */
  {
    const BAD = /^(ad|ads|adv|advert\w*|ad[-_]\w+|ads[-_]\w+|banner\w*|[\w-]*[-_]ad[-_][\w-]*|[\w-]*[-_]ads?|sponsor\w*|popup[-_]?ad\w*|adbox|adslot|adunit)$/i;
    const bad = [];
    const walk = (q) => { const f = path.basename(q); if (fs.statSync(q).isDirectory()) { fs.readdirSync(q).forEach((x) => walk(path.join(q, x))); return; } if (!/\.(js|css|html)$/.test(f)) return;
      const t = fs.readFileSync(q, 'utf8');
      for (const m of t.matchAll(/class(?:Name)?\s*=\s*\\?["'`]([^"'`\\]*)/g)) m[1].split(/\s+/).forEach((c) => { if (BAD.test(c)) bad.push(path.relative(ROOT, q) + ': class ' + c); });
      for (const m of t.matchAll(/\bid\s*=\s*\\?["'`]([\w-]+)/g)) if (BAD.test(m[1])) bad.push(path.relative(ROOT, q) + ': id ' + m[1]);
      for (const m of t.matchAll(/(?:^|[\s,{}>+~(])[.#]([a-zA-Z][\w-]*)/g)) if (/\.css$/.test(f) && BAD.test(m[1])) bad.push(path.relative(ROOT, q) + ': css ' + m[1]);
      /* Tên ghép trong code (`${c ? 'ad-x' : ''}`, cls + ' ad-x'...): mọi chuỗi ad-/ad_ đứng sau dấu nháy, khoảng trắng, . hay # */
      if (!/[\\/]data[\\/](?:sessions-|practice)/.test(q)) /* nội dung bài học có chữ tách âm tiết, vd "ad-mi-nis-tra-tor" */
      for (const m of t.matchAll(/(?<=["'`\s.#])(ad[-_][a-zA-Z0-9][\w-]*)/g)) bad.push(path.relative(ROOT, q) + ': chuỗi ' + m[1]);
      for (const m of t.matchAll(/classList\.(?:add|toggle)\(\s*["'`]([\w-]+)/g)) if (BAD.test(m[1])) bad.push(path.relative(ROOT, q) + ': classList ' + m[1]); };
    ['src', 'admin.html', 'dev.html', 'mentor.html'].forEach((x) => walk(path.join(ROOT, x)));
    check(!bad.length, `mã nguồn không đặt class/id dễ bị tiện ích chặn quảng cáo ẩn${bad.length ? ': ' + [...new Set(bad)].slice(0, 12).join(' | ') : ''}`);
    const SELS = fs.readFileSync(path.join(__dirname, 'fixtures', 'adblock-generic.txt'), 'utf8').split('\n').filter(Boolean);
    const PAGES = ['index.html#/', 'index.html#/khoa-hoc', 'index.html#/khoa-hoc/vstep-b1ft/buoi-1', 'index.html#/luyen-tap', 'index.html#/thi-thu', 'index.html#/ho-so', 'index.html#/thanh-toan', 'index.html?tour=main#/',
      'admin.html', 'admin.html#/khoa-hoc', 'admin.html#/e/COURSES', 'admin.html#/toc-do-hoc', 'admin.html#/hang-cho-mentor', 'admin.html#/khung-gio-mentor', 'admin.html#/goi-app', 'admin.html#/xuat-ban', 'admin.html?tour=main#/tong-quan', 'admin.html#/soan', 'mentor.html', 'mentor.html?tour=main'];
    for (const vp of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
      const p = await b.newPage({ viewport: vp }); await p.route(/script\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true}' }));
      const hit = [];
      for (const pg of PAGES) { await p.goto('about:blank'); await p.goto(ORIGIN + pg); await p.waitForTimeout(900);
        (await p.evaluate((sels) => { const out = []; for (const s of sels) { let n; try { n = document.querySelectorAll(s); } catch (e) { continue; }
          for (const e of n) if (e.getClientRects().length) out.push(s + ' (' + ((e.getAttribute('class') || e.id || e.tagName) + '').slice(0, 30) + ')'); } return out; }, SELS)).forEach((x) => hit.push(pg + ' ' + x)); }
      /* Màn đăng nhập Cổng Mentor (máy chủ không trả lời) */
      await p.unroute(/script\.google\.com/); await p.route(/script\.google\.com/, () => {}); await p.goto('about:blank'); await p.goto(ORIGIN + 'mentor.html'); await p.waitForTimeout(1500);
      (await p.evaluate((sels) => sels.filter((s) => { try { return [...document.querySelectorAll(s)].some((e) => e.getClientRects().length); } catch (e) { return false; } }), SELS)).forEach((x) => hit.push('mentor.html (đăng nhập) ' + x));
      check(!hit.length, `${vp.width}px không phần tử nào bị tiện ích chặn quảng cáo ẩn (${SELS.length} quy tắc, ${PAGES.length + 1} trang)${hit.length ? ': ' + hit.slice(0, 10).join(' | ') : ''}`);
      await p.close();
    }
  }
  /* Đăng nhập bản demo (src/js/auth.js, 18/12/2026): khách thấy trang chủ khách, không có bánh răng, không có dữ liệu mẫu; thanh toán, hỏi Mentor bắt đăng nhập;
     demo / admin đăng nhập được, phiên theo tab; admin.html chưa đăng nhập admin thì chỉ có khung đăng nhập */
  for (const vp of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
    const ctx = await b.newContext({ viewport: vp }); const errs = [];
    await ctx.addInitScript(() => { if (sessionStorage.getItem('itts-login') == null) sessionStorage.setItem('itts-login', ''); });
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(BASE + '#/'); await p.waitForTimeout(800);
    /* Màn mở đầu (22/12/2026): bé chào, làm thử một câu thật, bé phản hồi, nút Học thử Buổi 1; Tìm lộ trình sang câu 1, Back về màn mở đầu */
    /* Màn mở đầu (anh 22/12/2026): chọn ở trên, kết quả ở dưới; khách mới chưa chọn gì thì chưa có số tuần, học phí; chọn đủ 3 câu mới ra lộ trình */
    check(!(await p.$('.gx-oroute .gx-owk')) && !!(await p.$('.gx-oroute [data-gxoex]')) && !!(await p.$('.gx-oroute .gx-owait')) && !!(await p.$('.gx-open .bd-chip')), `${vp.width}px khách: màn mở đầu chưa chọn gì thì chưa hiện số tuần, chỉ hỏi kỳ thi`);
    { await p.click('.gx-oroute [data-gxoex]'); await p.waitForTimeout(250); await p.click('.gx-oroute [data-gxog]'); await p.waitForTimeout(250);
      const nb = await p.$$('.gx-oroute [data-gxon]'); if (nb.length) { await nb[nb.length - 1].click(); await p.waitForTimeout(400); }
      const w0 = await p.textContent('.gx-owk b').catch(() => ''); const hb = await p.$('.gx-oroute [data-gxoh]:not([aria-checked="true"])'); if (hb) { await hb.click(); await p.waitForTimeout(300); } const w1 = await p.textContent('.gx-owk b').catch(() => '');
      const ord = await p.evaluate(() => { const a = document.querySelector('.gx-oroute .gx-opts3'), r = document.querySelector('.gx-oroute .gx-oout'); return !!(a && r && (a.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING)); });
      check(w0 && w1 && w1 !== w0 && ord && !!(await p.$('.gx-oacts [data-gxgoi].gx-solid')) && !(await p.$('.gx-oroute a[href*="/khoa-hoc/"], .gx-oroute a[href*="hoc-thu"]')) && !(await p.$('.gx-open [data-gfreset]')), `${vp.width}px khách: chọn đủ là ra lộ trình bên dưới lựa chọn, đổi giờ học là số tuần đổi, một nút chính Xem gói gợi ý, không mời Học thử (anh 28/12/2026), không có Làm lại từ đầu`); }
    await p.evaluate(() => { location.hash = '#/tu-van'; }); await p.waitForTimeout(300); check(!!(await p.$('[data-gf]')) && !(await p.$('[data-gf="exam"]')), `${vp.width}px khách: đã chọn kỳ thi ở màn đầu thì Tư vấn bỏ qua câu kỳ thi, sang câu còn thiếu`);
    await p.goBack(); await p.waitForTimeout(300); check(!!(await p.$('.gx-open')), `${vp.width}px khách: Back từ câu 1 về màn mở đầu`);
    /* Không kẹt trong tư vấn (anh 22/12/2026): nút Về trang chủ và logo đều về màn mở đầu; tải lại trang chủ không nhảy vào câu đang dở */
    await p.evaluate(() => { location.hash = '#/tu-van'; }); await p.waitForTimeout(300); await p.click('.gx-exit'); await p.waitForTimeout(300); check(!!(await p.$('.gx-open')) && /#\/$/.test(await p.evaluate(() => App.loc.hash)), `${vp.width}px khách: nút Về trang chủ trong tư vấn`);
    await p.evaluate(() => { location.hash = '#/tu-van'; }); await p.waitForTimeout(300); await p.click('.topbar .brand'); await p.waitForTimeout(300); check(!!(await p.$('.gx-open')), `${vp.width}px khách: bấm logo trong tư vấn về trang chủ`);
    /* Vừa bấm chuột thì khung bàn phím không bật, gõ Tab thì hiện (html.by-ptr, util.js) */
    { const vien = () => p.evaluate(() => { const e = document.activeElement; return e && e !== document.body ? getComputedStyle(e).outlineStyle : ''; }); await p.click('.topbar .brand'); await p.keyboard.press('Shift'); const v0 = await vien(); await p.keyboard.press('Tab'); const v1 = await vien(); check(v0 !== 'solid' && v1 === 'solid', `${vp.width}px bấm logo rồi gõ Shift: không hiện khung; Tab thì có khung (${v0}, ${v1})`); }
    await p.reload(); await p.waitForTimeout(800); check(!!(await p.$('.gx-open')), `${vp.width}px khách: tải lại trang chủ vẫn là màn mở đầu`);
    /* Dùng thử như học viên (22/12/2026): vào một chạm, thanh Bạn đang dùng thử, dữ liệu tách riêng ~thu, buổi sau ổ khóa, bấm mua thì thoát sang học phí thật, Thoát xóa dữ liệu */
    { const c2 = await b.newContext({ viewport: vp }), q = await c2.newPage(); await q.route(/script\.google\.com/, (r) => r.abort()); await q.addInitScript(() => { if (sessionStorage.getItem('itts-login') == null) sessionStorage.setItem('itts-login', ''); });
      await q.goto(BASE + '#/hoc-thu'); await q.waitForTimeout(1200); check(!!(await q.$('.gx-thu [data-trystart]')), `${vp.width}px dùng thử: Trải nghiệm có nút Vào dùng thử`);
      await q.click('.gx-thu [data-trystart]'); await q.waitForTimeout(2000);
      check(!!(await q.$('.try-bar')) && !!(await q.$('.try-pill [data-tryend]')) && await q.evaluate(() => App.auth.trial && App.store.get().lessons && Object.keys(App.store.get().lessons).length > 0), `${vp.width}px dùng thử: vào thẳng Trang chủ học viên mẫu, có thanh dùng thử và nút Thoát`);
      check(await q.evaluate(() => { const k = Object.keys(localStorage); return k.some((x) => /^itts-app-v1~thu$/.test(x)) && !k.some((x) => x === 'itts-login-last'); }), `${vp.width}px dùng thử: dữ liệu ghi riêng ~thu, không nhớ đăng nhập sang tab mới`);
      const lk = await q.evaluate(() => { const L = App.sessionsOf('vstep-b1ft'), s = L.find((x) => !App.sessionOpen('vstep-b1ft', x.id)); return s ? App.url.lesson(s.id) : ''; });
      if (lk) { await q.goto(BASE + lk); await q.waitForTimeout(800); } check(!!lk && !!(await q.$('[data-tryend="#/tu-van"]')), `${vp.width}px dùng thử: buổi sau buổi đang học hiện ổ khóa Bản dùng thử mở tới đây`);
      check(await q.evaluate(() => !App.mq || !App.mq.api || App.mq.api() === ''), `${vp.width}px dùng thử: Hỏi Mentor không nối máy chủ thật`);
      await q.goto(BASE + '#/gio-hang'); await q.waitForTimeout(800); await q.click('.dlg [data-dlg="1"]').catch(() => {}); await q.waitForTimeout(1500); check(await q.evaluate(() => App.auth.guest && /#\/khoa-hoc$/.test(App.loc.hash)), `${vp.width}px dùng thử: mở giỏ hàng thì thoát sang học phí thật (không thanh toán giả)`);
      await q.click('.gx-thu [data-trystart]').catch(() => q.goto(BASE + '#/hoc-thu').then(() => q.click('.gx-thu [data-trystart]'))); await q.waitForTimeout(1800);
      if (!(await q.$('.try-pill'))) { await q.goto(BASE + '#/hoc-thu'); await q.waitForTimeout(1000); await q.click('.gx-thu [data-trystart]'); await q.waitForTimeout(1800); }
      await q.waitForSelector('.try-pill [data-tryend]', { timeout: 8000 }).catch(() => {}); await q.click('.try-pill [data-tryend]'); await q.waitForFunction(() => window.App && App.auth && App.auth.guest && /#\/hoc-thu$/.test(App.loc.hash), null, { timeout: 8000 }).catch(() => {}); await q.waitForTimeout(500); check(await q.evaluate(() => App.auth.guest && /#\/hoc-thu$/.test(App.loc.hash) && !Object.keys(localStorage).some((x) => /~thu$/.test(x))), `${vp.width}px dùng thử: Thoát về Trải nghiệm, xóa sạch dữ liệu dùng thử`);
      await c2.close(); }
    check(await (async () => { const bad = []; for (const h of ['#/hoc-thu', '#/khoa-hoc', '#/hoc-cung-mentor', '#/giao-vien-1-1', '#/luyen-tap', '#/thi-thu', '#/gio-hang', '#/thanh-toan', '#/khoa-hoc/vstep-b1ft', '#/khoa-hoc/vstep-b1ft/buoi-1/phan-1', '#/luyen-tap/tong-hop/vstep-mini-nghe-04-1', '#/tu-van']) { await p.goto(BASE + h); await p.waitForTimeout(500); if (!(await p.$('.topbar .brand[href="#/"]:visible, .gx-exit:visible, .q-exit:visible, a.ib[href^="#/"]:visible'))) bad.push(h); /* bài học, đề luyện: nút thoát về trang khóa / Luyện tập, ở đó có logo về trang chủ */ } await p.goto(BASE + '#/'); await p.waitForTimeout(500); if (bad.length) console.log('không có lối về trang chủ:', bad); return !bad.length; })(), `${vp.width}px khách: mọi màn khách có lối về trang chủ (logo hoặc nút)`);
    await p.evaluate(() => { location.hash = '#/tu-van'; }); await p.waitForSelector('[data-gf]', { timeout: 8000 }).catch(() => {});
    check(!!(await p.$('[data-gf]')) && !(await p.$('[data-gf="exam"]')) /* đã chọn kỳ thi ở màn đầu, có bấm Quay lại rồi vào lại cũng không hỏi lại từ câu 1 */ && !(await p.$('.chip-adm')) && !(await p.$('.chip-streak')) && !!(await p.$('.chip-login')), `${vp.width}px khách: vào lại Tư vấn thì hỏi tiếp câu còn thiếu, có nút Đăng nhập, không bánh răng, không chuỗi ngày`);
    check(await p.evaluate(() => !App.COURSES.some((c) => c.owned)), `${vp.width}px khách: không có khóa của tài khoản mẫu`);
    /* Tư vấn lộ trình (views/guest.js, thiết kế lại 22/12/2026): khung riêng không menu trái, mỗi màn một câu, bài kiểm tra chạy ngay tại chỗ,
       quay lại thì tiếp đúng câu, kết quả có một nút chính Mua N tháng, tóm tắt Zalo chỉ ghi điều khách đã chọn */
    check(await p.evaluate(() => { const s = document.querySelector('.side'); return (!s || getComputedStyle(s).display === 'none') && document.querySelectorAll(innerWidth > 759 ? '.g-tnav a' : '.tabbar a').length === 5; }), `${vp.width}px khách: khung riêng, không menu trái, 5 mục điều hướng`);
    /* Thanh trên của khách đứng yên một chỗ ở mọi trang, không nút quay lại hay đường dẫn chen vào khi đã có menu trên thanh (anh 28/12/2026: Giỏ hàng) */
    if (vp.width > 759) { const q = await p.context().newPage(), LOI = []; for (const w of [760, 800, 860, 1023, 1024, 1100, vp.width]) { await q.setViewportSize({ width: w, height: vp.height }); let goc = null;
        for (const h of w === vp.width ? ['#/khoa-hoc', '#/gio-hang', '#/thanh-toan', '#/chon-lo-trinh', '#/khoa-hoc/vstep-b1ft'] : ['#/khoa-hoc', '#/gio-hang']) { await q.goto(BASE + h); await q.waitForSelector('.topbar.g-top .stats'); await q.waitForTimeout(500);
          const m = await q.evaluate(() => { const x = (s) => { const r = document.querySelector('.topbar ' + s).getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; }, c = document.querySelector('.topbar .crumb .ib'); return { v: [x('.brand'), x('.g-tnav'), x('.g-tnav a:last-child'), x('.stats')], c: !!(c && c.getClientRects().length) }; }), [lg, mn, cuoi, nut] = m.v;
          goc = goc || JSON.stringify(m.v); if (m.c || JSON.stringify(m.v) !== goc || mn[0] < lg[1] || nut[0] < cuoi[1]) LOI.push(`${w}px ${h} ${JSON.stringify(m)}`); } }
      await q.close(); check(!LOI.length, `${vp.width}px khách: logo, menu, nút Đăng nhập đứng yên ở mọi trang, không đè nhau, không có đường dẫn trên thanh` + (LOI.length ? ': ' + LOI.join(' ; ') : '')); }
    await p.click('[data-gxstep="exam"]'); await p.waitForSelector('[data-gf="exam"][data-gv="APTIS"]', { timeout: 8000 }); /* bấm chấm câu 1 để sửa kỳ thi */
    await p.click('[data-gf="exam"][data-gv="APTIS"]'); await p.waitForTimeout(300); await p.click('[data-gf="goal"]'); await p.waitForTimeout(200);
    await p.reload(); await p.waitForTimeout(800); check(!!(await p.$('[data-gf="when"]')) && !(await p.$('[data-gf="goal"]')), `${vp.width}px khách mở lại app: tiếp đúng câu đang dở`);
    await p.click('[data-gf="when"][data-gv="26"]'); await p.waitForTimeout(200);
    await p.click('[data-gftest]'); await p.waitForTimeout(300); check(!!(await p.$('.gx-qcol .gf-test [data-gfa]')) && /#\/tu-van$/.test(await p.evaluate(() => App.loc.hash)), `${vp.width}px khách: bài kiểm tra trình độ chạy ngay tại chỗ, không đổi trang`);
    for (let i = 0; i < 40 && await p.$('.gf-test [data-gfa]'); i++) { await p.click((await p.$('.gf-test [data-gfend]')) ? '.gf-test [data-gfend]' : '.gf-test [data-gfa]'); await p.waitForTimeout(60); }
    check(/Kết quả: đúng \d+\/\d+ câu/.test(await p.evaluate(() => (document.querySelector('.gx-tres') || {}).innerText || '')), `${vp.width}px khách xong bài kiểm tra: thấy kết quả (số câu đúng, mức app xếp) trước khi đi tiếp`);
    await p.click('.gx-tres [data-gxstep]'); await p.waitForSelector('.gx-qcol [data-gf="pace"], .gx-res', { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(100);
    /* Giờ học đã chọn ở màn mở đầu thì không hỏi lại: sang câu tốc độ (chặng có từ 2 tốc độ) hoặc kết quả, tùy điểm bài kiểm tra (đề ngẫu nhiên). Rồi bấm sửa giờ học, chọn 1 giờ 30 phút */
    check(await p.evaluate(() => !document.querySelector('.gx-tres') && !!document.querySelector('.gx-qcol [data-gf="pace"], .gx-res')), `${vp.width}px khách xong bài kiểm tra: bấm đi tiếp thì không hỏi lại giờ học đã chọn ở màn mở đầu`);
    await p.click('[data-gxstep="hpd"]:visible'); await p.waitForSelector('.gx-qcol [data-gf="hpd"]', { timeout: 5000 }).catch(() => {}); check(!!(await p.$('.gx-qcol [data-gf="hpd"]')), `${vp.width}px khách: bấm sửa giờ học thì mở lại câu giờ học`);
    await p.click('.gx-qcol [data-gf="hpd"][data-gv="1.5"]'); await p.waitForTimeout(300);
    const kh = await p.$('[data-gf="pace"][data-gv]:not([data-gv="mid"]):not([disabled])') /* đi liền nhiều chặng thì thẻ Nhanh, Cấp tốc mờ */; if (kh) { await kh.click(); await p.waitForTimeout(300); /* chỉ tốc độ có đầu vào cao hơn (vd Cấp tốc) mới hỏi điểm; Nhanh dùng chung đầu vào thì chọn là nhận luôn */ if (await p.$('[data-gpok]')) { await p.click('[data-gpok="mid"]'); await p.waitForTimeout(300); } check(!(await p.$('[data-gpok]')), `${vp.width}px khách chọn tốc độ khác: không kẹt ở câu hỏi đầu vào`); }
    check(await p.evaluate(() => { const S = [...document.querySelectorAll('.gx-res .gx-solid')].filter((x) => x.getClientRects().length); return S.length === 1 && /^Mua \d+ tháng/.test(S[0].textContent.trim()) && !/học thử/i.test(document.querySelector('.gx-res').innerText); }), `${vp.width}px khách: kết quả APTIS có đúng một nút chính Mua N tháng, không mời Học thử`);
    check(await p.evaluate(() => { const R = App.goalState.run(Object.assign({}, App.goalState.get(), { picks: null, plan: null })), kn = document.querySelector('.gx-res .gl-kn'), RW = R.cls ? R.weeks : R.ownW || R.weeks; /* số tuần ở đúng giờ khách chọn (một nguồn số) */
      return !!kn && App.goalSplit(R).reduce((t, x) => t + x.weeks, 0) === R.weeks && (R.W && RW > R.W || kn.textContent.length > 20) && [...document.querySelectorAll('.gx-res [data-gf="pace"]')].length === 3; }), `${vp.width}px khách: số tuần ở kết quả bằng tổng các chặng và bằng công thức`);
    check(await p.evaluate(() => { let got = ''; const t = App.zaloAsk; App.zaloAsk = (x) => { got = App.zaloMsg('', x.lines, x); }; const b = document.querySelector('.gx-res [data-gfzalo]'); if (b) b.click(); App.zaloAsk = t;
      return !b || (/mình muốn thi APTIS/.test(got) && /mỗi ngày học được/i.test(got) && /App gợi ý mình học/.test(got)); }), `${vp.width}px khách: tin Zalo kể điều khách đã chọn, phần app tính ghi "App gợi ý"`);
    check(await p.evaluate(async () => { const r = document.getElementById('gl-r-gxmo'); if (!r) return false; const v0 = +r.value; document.querySelector('[data-gxmo="1"]').click(); await new Promise((k) => setTimeout(k, 60)); /* React vẽ ngay sau cú bấm */ const r2 = document.getElementById('gl-r-gxmo'); return +r2.value === Math.min(+r2.max, v0 + 1); }), `${vp.width}px khách: nút + của thanh số tháng đổi số tháng`);
    /* Quay lại (anh báo 22/12/2026 không back được): Back trình duyệt lùi một câu, không thoát trang; câu cũ giữ đáp án đã chọn; chọn lại thì sang đúng câu kế; thẻ đã chọn và vạch tiến độ bấm về được */
    { const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); await p.goto(BASE + '#/'); await p.waitForTimeout(800); /* tab mới: không vướng mục lịch sử của popup Zalo */
    const xl = await p.$('.gx-open [data-gxgoi]'); check(!!xl && /Xem gói gợi ý/.test(await xl.textContent()), `${vp.width}px khách mở lại app: vào màn mở đầu, thẻ giữ lựa chọn cũ, có nút Xem gói gợi ý`); await p.click('.gx-open [data-gxgoi]').catch(() => {}); await p.waitForTimeout(300);
    if (await p.$('.gx-res')) {
      await p.click('.gx-pick[data-gxstep="when"]'); await p.waitForTimeout(300); await p.click('[data-gf="when"][aria-checked="true"]'); await p.waitForTimeout(300);
      check(!!(await p.$('.gx-res')), `${vp.width}px khách: từ kết quả sửa câu 3 thì về thẳng kết quả, không bắt bấm lại các câu sau (vòng chấm 2)`);
      await p.goBack(); await p.waitForTimeout(300); check(!!(await p.$('[data-gf="when"][aria-checked="true"]')) && /#\/tu-van$/.test(await p.evaluate(() => App.loc.hash)), `${vp.width}px khách: Back trình duyệt lùi một câu, không thoát trang, vẫn đánh dấu lựa chọn cũ`);
      await p.goBack(); await p.waitForTimeout(300); check(!!(await p.$('.gx-res')), `${vp.width}px khách: Back lần nữa về màn kết quả`);
      await p.click('.gx-pick[data-gxstep="goal"]'); await p.waitForTimeout(300); check(!!(await p.$('[data-gf="goal"][aria-checked="true"]')), `${vp.width}px khách: bấm lựa chọn ở đầu kết quả về câu 2, đáp án cũ còn hiện`);
      await p.click('[data-gf="goal"][aria-checked="true"]'); await p.waitForTimeout(300); check(!!(await p.$('.gx-res')), `${vp.width}px khách: sửa câu 2 khi đã trả lời đủ thì về thẳng kết quả (vòng chấm 2)`);
      await p.locator('.gx-pick[data-gxstep="exam"]:visible, .gx-steps button[data-gxstep="exam"]:visible').first().click(); await p.waitForTimeout(300); check(!!(await p.$('[data-gf="exam"]')), `${vp.width}px khách: bấm thẻ đã chọn (kỳ thi) về đúng câu đó`);
      await p.click('[data-gf="exam"][data-gv="VSTEP"]'); await p.waitForTimeout(550) /* dưới 0,4 giây ở cùng chỗ là bấm đúp, app bỏ qua (util.js) */; if (!(await p.$('[data-gf="goal"][data-gv="B1"]'))) { await p.locator('.gx-steps button[data-gxstep="goal"]:visible, .gx-pick[data-gxstep="goal"]:visible').first().click(); await p.waitForTimeout(300); } await p.click('[data-gf="goal"][data-gv="B1"]'); await p.waitForTimeout(300);
      check(await p.evaluate(() => { const L = [...document.querySelectorAll('.lt-the .lt-c b')].map((x) => x.textContent); return (L.length || innerWidth < 901 /* điện thoại: đang hỏi thì không vẽ khối xem trước, để vừa một khung hình */) && !L.some((t) => /B1\s*→\s*B2/.test(t)); }), `${vp.width}px khách: đầu ra VSTEP B1 không hiện chặng B1 → B2`);
      await p.locator('.gx-pick[data-gxstep="exam"]:visible, .gx-steps button[data-gxstep="exam"]:visible').first().click(); await p.waitForTimeout(300); await p.click('[data-gf="exam"][data-gv="APTIS"]'); await p.waitForTimeout(300); /* trả lại APTIS cho các bước sau */
    } else check(false, `${vp.width}px khách: chưa tới màn kết quả để thử quay lại`);
    await p.close(); }
    /* Số tuần: chia theo chặng (A.goalSplit) cộng đúng bằng số tuần của Tìm lộ trình, mỗi chặng khớp thẻ chặng ở Học phí (A.goalLegWeeks) cùng giờ mỗi ngày */
    check(await p.evaluate(() => { const bad = []; for (const ex of App.goalExams(App.GOAL, App.goalData())) for (const [g] of App.goalState.goals(ex)) for (const [n] of App.goalState.ladder(ex)) for (const hpd of [1, 1.5, 2]) {
      const R = App.goalRun({ exam: ex, goal: g, now: n, hpd, weeks: 0, pace: 'mid', focus: 'app', picks: [] }); if (!R.ok || R.cls || !R.courses.length) continue; const SP = App.goalSplit(R);
      if (SP.reduce((t, x) => t + x.weeks, 0) !== R.weeks) bad.push(ex + g + n + ' tổng'); SP.filter((x) => x.id !== 'mock').forEach((x) => { if (Math.abs(x.weeks - App.goalLegWeeks(x.id, R.useD)) > 1) bad.push(ex + g + n + hpd + ' ' + x.id); }); }
      return !bad.length || (console.log(bad.slice(0, 5)), false); }), `${vp.width}px số tuần: từng chặng ở Tìm lộ trình khớp thẻ chặng Học phí, tổng khớp lộ trình`);
    /* Đề kiểm tra: mỗi kỳ thi từ 5 đề, làm 5 lần liền không lặp đề */
    check(await p.evaluate(() => ['VSTEP', 'APTIS', 'TOEIC'].every((ex) => { const L = (App.GOAL.test.sets || []).filter((x) => x.exam === ex); if (L.length < 5) return false; localStorage.removeItem('itts-gf-used'); const seen = new Set();
      for (let i = 0; i < L.length; i++) { App.gfStartTest(ex); const t = JSON.parse(sessionStorage.getItem('itts-gf-test')); seen.add(t.set); } return seen.size === L.length; })), `${vp.width}px đề kiểm tra: mỗi kỳ thi từ 5 đề, làm liền không lặp`);
    await p.goto(BASE + '#/hoc-thu'); await p.waitForTimeout(500); check(!!(await p.$('[data-bdc] a[href*="aptis-"]')) && !!(await p.$('.gx-thero .gx-dev')) && !(await p.$('[data-gxtry]')), `${vp.width}px khách: Trải nghiệm mở bằng clip app thật (không còn thẻ làm thử một câu), Buổi 1 theo APTIS đã chọn`);
    /* Chưa tự chọn bé thì Bé Dâu, từ khung chờ dựng sẵn tới lúc app chạy (anh 30/12/2026: sau khi đăng xuất vẫn thấy Bé Cam) */
    { const F = fs.readFileSync(path.join(__dirname, '..', 'src/man-dau.json'), 'utf8'), B = await p.evaluate(() => { const s = App.store.get(), c = s.buddy; s.buddy = ''; const o = [App.buddy()]; s.buddy = 'cam'; o.push(App.buddy()); s.buddy = c; return o.join(); });
      check(B === 'dau,cam' && /data-bname=[^>]*>Bé Dâu</.test(F) && !/var\(--bac,#(C2410C|F08A3C)\)/.test(fs.readFileSync(path.join(__dirname, '..', 'src/css/app.css'), 'utf8')), 'Bé mặc định là Bé Dâu, ai tự chọn Bé Cam thì giữ ' + B); }
    { const T = await p.evaluate(() => { const L = [...document.querySelectorAll('[data-bdc] a.gx-lc')], b = document.querySelector('.gx-do'), k = b && getComputedStyle(b); return { n: L.length, mau: new Set(L.map((x) => getComputedStyle(x, '::before').backgroundColor)).size, nut: L.filter((x) => x.querySelector('.gx-lnut')).length, bd: document.documentElement.dataset.bd, do: k && k.backgroundColor + k.color, dn: (() => { const d = document.querySelector('.chip-login'), g = d && getComputedStyle(d); return g && g.backgroundColor + g.color; })() }; });
      check(T.n > 1 && T.mau === Math.min(T.n, 3) && T.nut === T.n && T.do === 'rgb(180, 20, 31)rgb(255, 255, 255)' && T.dn === T.do, 'Học thử: thẻ chặng ba màu theo cấp, có nút Học ngay; nút Học thử, Đăng nhập đỏ chữ trắng ' + JSON.stringify(T)); }
    await p.goto(BASE + '#/khoa-hoc'); await p.waitForTimeout(500); check(!!(await p.$('#gl-r-gxmo, [data-gxself]')) && !!(await p.$('.gx-feeg .gx-gets')) && !!(await p.$('[data-bdc] .gx-lc')), `${vp.width}px khách: Học phí xem ngay: học phí gồm gì, chỗ chọn số tháng và các chặng`);
    /* Học phí khi chưa tư vấn (anh 23/12/2026: "nhìn như kiểu ko biết giá này là sao, tại sao mua luôn"): giá 1 tháng, học phí gồm gì, nút chính là Tư vấn; mở Tự chọn mới có thanh trượt, đặt ở 1 tháng, nút Mua viền nhẹ */
    { const c2 = await b.newContext({ viewport: vp }), q = await c2.newPage(); await q.goto(BASE + '#/khoa-hoc'); await q.waitForTimeout(700); if (!(await q.evaluate(() => App.auth.guest))) { await q.evaluate(() => App.auth.logout()); await q.waitForTimeout(900); await q.goto(BASE + '#/khoa-hoc'); await q.waitForTimeout(700); }
      await q.click('[data-gtex="TOEIC"]'); await q.waitForTimeout(250); const f1 = await q.evaluate(() => ({ one: !!document.querySelector('.gx-one b'), gets: document.querySelectorAll('.gx-gets li').length, sl: !!document.querySelector('#gl-r-gxmo'), main: [...document.querySelectorAll('.gx-feeg .gx-solid')].map((x) => x.dataset.gxask || '').join() }));
      await q.click('[data-gxself]'); await q.waitForTimeout(250); const f2 = await q.evaluate(() => ({ m: (document.querySelector('[data-gxbuy]') || { dataset: {} }).dataset.gxbuy, solid: !!document.querySelector('.gx-buy.gx-solid') }));
      check(f1.one && f1.gets === 4 && !f1.sl && f1.main === 'TOEIC' && f2.m === '1' && !f2.solid, `${vp.width}px khách chưa tư vấn, Học phí: giá 1 tháng, học phí gồm gì, nút chính Tư vấn; tự chọn bắt đầu từ 1 tháng ${JSON.stringify([f1, f2])}`);
      await q.click('[data-gxask]'); await q.waitForTimeout(350); check(await q.evaluate(() => /tu-van/.test(App.loc.hash) && !!document.querySelector('[data-gf="goal"]') && App.goalState.get().exam === 'TOEIC'), `${vp.width}px khách: từ Học phí TOEIC sang Tư vấn không hỏi lại kỳ thi`);
      await q.evaluate(() => { App.goalState.set({ exam: 'VSTEP', goal: 'B1', now: 'A2', nowMode: 'self', whenMode: 'none', hpd: 1.5, gf: { goal: 1, when: 1, now: 1, hpd: 1 } }); App.setGuestExam('VSTEP'); App.loc.hash = '#/khoa-hoc'; }); await q.waitForTimeout(500);
      check(await q.evaluate(() => { const N = App.gfPlanNeed('VSTEP'), y = document.querySelector('.gx-buy.gx-solid'); return !!N && !!y && +y.dataset.gxbuy === N.gm && document.querySelectorAll('.gx-mine .gx-pick').length >= 4 && (document.querySelector('.gx-fit') || {}).innerText.length > 20; }), `${vp.width}px khách đã tư vấn, Học phí: hiện lựa chọn, số tháng gợi ý kèm lý do`);
      await q.click('[data-gtex="APTIS"]'); await q.waitForTimeout(200); await q.click('[data-gxask]'); await q.waitForTimeout(300); await q.goBack(); await q.waitForTimeout(400); await q.click('[data-gtex="VSTEP"]'); await q.waitForTimeout(300);
      check(!!(await q.$('.gx-mine .gx-pick')) && await q.evaluate(() => App.goalState.get().goal === 'B1'), `${vp.width}px khách: bấm Tư vấn cho kỳ thi khác rồi quay lại, lộ trình cũ còn nguyên`);
      await c2.close(); }
    for (const h of ['#/', '#/hoc-thu', '#/khoa-hoc', '#/hoc-cung-mentor', '#/giao-vien-1-1']) { await p.goto(BASE + h); await p.waitForTimeout(400); check(!/\{[a-zA-Z]+\}/.test(await p.evaluate(() => document.getElementById('view').innerText)), `${vp.width}px khách ${h}: không lộ chữ {biến} chưa thay`); }
    await p.goto(BASE + '#/tien-do'); await p.waitForTimeout(400); check(!!(await p.$('.lg-wall')), `${vp.width}px khách mở Tiến độ: thẻ mời đăng nhập`);
    await p.goto(BASE + '#/luyen-tap'); await p.waitForTimeout(500); check((await p.$$('[data-testbuy]')).length > 0 && (await p.$$('[data-start]')).length > 0, `${vp.width}px khách: Luyện tập có đề làm thử và đề đang khóa (bấm sang Khóa học)`);
    await p.goto(BASE + '#/thanh-toan/vstep-b1'); await p.waitForTimeout(800); if (await p.$('[data-co=agree]')) await p.check('[data-co=agree]'); await p.click('.co-bar [data-nav="1"]'); await p.waitForTimeout(300);
    check(!!(await p.$('.lg-dlg')), `${vp.width}px khách bấm thanh toán: hộp đăng nhập`);
    /* Anh 29/12/2026: màn đăng nhập (app, quản trị) không có nút bấm vào thử, không ghi tài khoản hay mật khẩu thử */
    const LOTK = /12345(?!\d)|vào thử|Bấm để điền|Bản demo/; for (const t of ['signup', 'login']) { await p.click(`[data-lg="${t}"]`); const x = await p.evaluate(() => ({ t: document.querySelector('.lg-dlg').innerText, b: document.querySelectorAll('.lg-dlg .demo-b').length })); check(!x.b && !LOTK.test(x.t), `${vp.width}px hộp ${t}: không nút vào thử, không lộ tài khoản thử`, x.t.slice(-80)); }
    await p.fill('#lg-u', 'demo'); await p.fill('#lg-p', '12345'); await Promise.all([p.waitForNavigation(), p.click('.lg-go')]); await p.waitForTimeout(800);
    check(await p.evaluate(() => App.auth.who === 'demo' && !document.querySelector('.chip-adm') && /thanh-toan/.test(App.loc.hash)), `${vp.width}px đăng nhập demo: về đúng trang thanh toán, không bánh răng`);
    /* Tài khoản demo chọn khóa đang sở hữu (demo.js A.demoOwnAsk): popup ngay sau mỗi lần đăng nhập, mỗi gói một thẻ (VSTEP và APTIS chung), chọn gói nào thì chỉ kỳ thi của gói đó mở, chọn rồi tải lại không hỏi lại, Hồ sơ có dòng Đổi */
    await p.waitForTimeout(600); check(!!(await p.$('.dlg-do')) && (await p.$$('.dlg-do [data-doex]')).length >= 2, `${vp.width}px đăng nhập demo: popup chọn khóa đang sở hữu`);
    /* Bắt buộc chọn (anh 23/12/2026): chưa tích gì thì nút khóa, trang phía sau che kín; Esc, bấm ra ngoài, Quay lại, tải lại đều không thoát được khung */
    check(await p.evaluate(() => document.querySelector('.dlg-do [data-dlg="1"]').disabled && !document.querySelector('.dlg-do [aria-pressed=true], .dlg-do .dlg-x') && getComputedStyle(document.getElementById('app')).visibility === 'hidden'), `${vp.width}px demo chưa chọn khóa: nút khóa, không nút đóng, che trang phía sau`);
    await p.keyboard.press('Escape'); await p.mouse.click(4, 4); await p.evaluate(() => history.back()); await p.waitForTimeout(400); check(!!(await p.$('.dlg-do')), `${vp.width}px demo chưa chọn khóa: Esc, bấm ra ngoài, Quay lại không đóng khung`);
    await p.reload(); await p.waitForSelector('.dlg-do', { timeout: 10000 }).catch(() => {}); check(!!(await p.$('.dlg-do')), `${vp.width}px demo chưa chọn khóa: tải lại thì hỏi tiếp`);
    await p.click('.dlg-do [data-doex=VSTEP]'); await p.click('.dlg-do [data-doex=moi]'); check(await p.evaluate(() => [...document.querySelectorAll('.dlg-do [aria-pressed=true]')].map((x) => x.dataset.doex).join() === 'moi'), `${vp.width}px demo: thẻ chưa mua khóa bỏ tích các kỳ thi`);
    check(await p.evaluate(() => !document.querySelector('.dlg-do [data-domd]') && document.querySelectorAll('.dlg-do [data-domt]').length === 2 && !document.querySelector('.dlg-do [data-domt]:not(:disabled)')), `${vp.width}px demo chưa mua khóa: Mentor khóa lại (không bán riêng Mentor)`);
    await p.click('.dlg-do [data-doex=VSTEP]'); await p.click('.dlg-do [data-domt=month]');
    await p.evaluate(() => { window.moc = 1; }); await p.click('.dlg-do [data-dlg="1"]'); await p.waitForFunction(() => !window.moc && window.App && App.demoOwn); await p.waitForTimeout(1500); /* đóng popup lùi lịch sử cùng lúc tải lại: waitForNavigation có lúc báo ERR_ABORTED dù trang tải lại đúng */
    check(await p.evaluate(() => App.demoOwn().sort().join() === 'APTIS,VSTEP' && App.findCourse('vstep-b1').owned && App.findCourse('aptis-a2').owned && !App.COURSES.some((c) => c && c.exam === 'TOEIC' && c.owned) && App.account().items.every((x) => App.findCourse(x.cid).exam !== 'TOEIC') && !document.querySelector('.dlg-do')), `${vp.width}px demo chỉ chọn gói VSTEP và APTIS: cả hai kỳ thi mở, TOEIC khóa, không hỏi lại sau khi tải lại`);
    check(await p.evaluate(() => { const M = App.mentor(); return !M.left && M.uLeft > 7 && M.uLeft <= 31; }), `${vp.width}px demo chọn Mentor 1 tháng: dữ liệu mẫu có đúng chừng đó`);
    await p.goto(BASE + '#/ho-so'); await p.waitForTimeout(600); check(/VSTEP.*APTIS|APTIS.*VSTEP/s.test(await p.evaluate(() => (document.querySelector('[data-demoown]') || {}).innerText || '')), `${vp.width}px Hồ sơ demo: dòng khóa đang sở hữu`);
    await p.click('[data-demoown]'); await p.waitForTimeout(300); check(await p.evaluate(() => document.querySelectorAll('.dlg-do [data-domt][aria-pressed=true]').length === 1), `${vp.width}px mở khung từ Hồ sơ: nhớ Mentor đang có`); await p.click('.dlg-do [data-doex=moi]');
    await p.evaluate(() => { window.moc = 1; }); await p.click('.dlg-do [data-dlg="1"]'); await p.waitForFunction(() => !window.moc && window.App && App.demoOwn); await p.waitForTimeout(1500); /* đóng popup lùi lịch sử cùng lúc tải lại: waitForNavigation có lúc báo ERR_ABORTED dù trang tải lại đúng */
    check(await p.evaluate(() => !App.demoOwn().length && !App.account().items.length && !App.mentor().left && !App.mentor().uLeft && !Object.keys(App.store.get().modules || {}).length && !App.COURSES.some((c) => c && c.owned) && !App.store.streak()), `${vp.width}px demo chọn Học viên chưa mua khóa nào: như tài khoản mới (không khóa, không chuỗi ngày)`);
    /* Demo không nhớ đăng nhập (anh 23/12/2026: "tắt tab là phải đăng nhập lại"): tab mới là khách; phiên cũ kiểu trước (không có dấu tab) và tab mở lại sau khi đóng đều phải đăng nhập */
    { const n = await ctx.newPage(); await n.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false })); await n.goto(BASE); await n.waitForTimeout(500); const moi = await n.evaluate(() => App.auth.guest);
      const nap = async (o) => { await n.evaluate((x) => { sessionStorage.setItem('itts-login', 'demo'); sessionStorage.setItem('itts-demo-tab', x.tab); localStorage.setItem('itts-login-last', 'demo'); }, o); if (o.ra) await n.goto('about:blank').then(() => n.waitForTimeout(3300)).then(() => n.goto(BASE)); else await n.reload(); await n.waitForTimeout(500); return n.evaluate(() => App.auth.who); };
      const cu = await nap({ tab: '' }), con = await nap({ tab: 'xong' }), con2 = await (n.reload().then(() => n.waitForTimeout(500)).then(() => n.evaluate(() => App.auth.who))), dong = await nap({ tab: 'xong', ra: 1 });
      check(moi && cu === '' && con === 'demo' && con2 === 'demo' && dong === '', `${vp.width}px demo không nhớ đăng nhập: tab mới, phiên cũ, mở lại tab đã đóng là khách; tải lại thì giữ (${[moi, cu, con, con2, dong]})`); await n.close(); }
    /* Đăng xuất ở Hồ sơ (anh 23/12/2026: bấm xong không thấy gì): về trang chủ khách, có dòng báo */
    await p.goto(BASE + '#/ho-so'); await p.waitForTimeout(500); await p.click('[data-logout]'); await p.waitForTimeout(300);
    await p.evaluate(() => { window.moc = 1; }); await p.click('.dlg [data-dlg="1"]'); await p.waitForFunction(() => !window.moc && window.App && App.auth); await p.waitForTimeout(1200);
    check(await p.evaluate(() => App.auth.guest && /^#?\/?$/.test(App.loc.hash) && !document.querySelector('.lg-wall') && /Bạn đã đăng xuất/.test(document.body.innerText)), `${vp.width}px đăng xuất: về trang chủ khách, báo đã đăng xuất`);
    await Promise.all([p.waitForNavigation(), p.evaluate(() => App.auth.login('demo', '12345'))]); await p.waitForSelector('.dlg-do', { timeout: 10000 }).catch(() => {}); check(!!(await p.$('.dlg-do.do-must')), `${vp.width}px đăng nhập demo lần sau: vẫn hỏi khóa`); await p.click('.dlg-do [data-doex=VSTEP]'); await p.evaluate(() => { window.moc = 1; }); await p.click('.dlg-do [data-dlg="1"]'); await p.waitForFunction(() => !window.moc && window.App && App.demoOwn); await p.waitForTimeout(1200);
    await p.goto(BASE + '#/thanh-toan/vstep-b1'); await p.waitForTimeout(500);
    const a = await ctx.newPage(); await a.goto(BASE.replace('index.html', '') + 'admin.html'); await a.waitForTimeout(1000);
    check(!!(await a.$('[data-admform]')) && !(await a.$('.qtr-side')), `${vp.width}px admin.html khi tab chưa đăng nhập admin: chỉ khung đăng nhập`);
    { const t = await a.evaluate(() => (document.querySelector('.mp-login-card') || {}).innerText || ''); check(t && !LOTK.test(t) && !(await a.$('.mp-login-card .demo-b')), `${vp.width}px đăng nhập quản trị: không nút vào thử, không lộ tài khoản thử`, t.slice(-80)); }
    await a.fill('#adm-u', 'admin'); await a.fill('#adm-p', '12345'); await Promise.all([a.waitForNavigation(), a.click('.mp-go')]); await a.waitForTimeout(1500);
    check(!!(await a.$('.qtr-side')), `${vp.width}px đăng nhập admin: vào trang quản trị`);
    await p.reload(); await p.waitForTimeout(800); check(await p.evaluate(() => App.auth.who === 'demo'), `${vp.width}px tab demo vẫn là demo sau khi tab kia đăng nhập admin`);
    check(!errs.length, `${vp.width}px đăng nhập: không lỗi JS${errs.length ? ': ' + errs[0] : ''}`);
    await ctx.close();
  }
  await b.close();
  /* Đề thi thử TOEIC (scripts/thi-toeic-test.js, ~20 giây): đủ câu, tự phát câu kế, điểm ước lượng, trang soạn */
  { console.log('\nĐề thi thử TOEIC…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'thi-toeic-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'đề thi thử TOEIC (thi-toeic-test.js) qua hết'); }
  /* Video tương tác TOEIC (scripts/tvideo-test.js, ~30 giây, trình phát YouTube giả): học viên + trang soạn */
  { console.log('\nVideo tương tác TOEIC…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'tvideo-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'video tương tác TOEIC (tvideo-test.js) qua hết'); }
  /* 8 dạng câu thêm theo OLMS (scripts/qt-them-test.js, ~40 giây): học viên + trình soạn */
  { console.log('\nDạng câu thêm…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'qt-them-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'dạng câu thêm (qt-them-test.js) qua hết'); }
  /* Soạn bài trước khi nói + link câu mẫu (scripts/soan-noi-test.js, ~25 giây) */
  { console.log('\nSoạn bài trước khi nói…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'soan-noi-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'soạn bài trước khi nói (soan-noi-test.js) qua hết'); }
  /* SMOKE_CHINH=1: chỉ phần kiểm của file này; các bài con bên dưới chạy riêng, song song (scripts/kiem-nhanh.sh) cho đỡ chờ */
  if (process.env.SMOKE_CHINH === '1') { console.log(fail ? `${fail} failed` : 'all passed (phần chính)'); process.exit(fail ? 1 : 0); }
  /* Chấm từng phần + dạng câu khác trong Thi thử (scripts/cham-diem-test.js, ~60 giây) */
  { console.log('\nChia gói tải sau…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'goi-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'chia gói: trang mở đầu đủ, mất mạng có Thử lại, bản nháp đè được'); }
  { console.log('\nChấm từng phần…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'cham-diem-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'chấm từng phần (cham-diem-test.js) qua hết'); }
  { console.log('\nAi thấy khối nào…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'loai-hv-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'mỗi loại học viên thấy đúng khối của mình'); }
  { console.log('\nTạm tắt mua trên app…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'tat-mua-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'Tạm tắt mua: không màn nào còn nút mua, giỏ hàng, mã QR (tat-mua-test.js)'); }
  { console.log('\nBa kho đề Luyện tập…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'kho-de-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'Luyện tập: ba kho đề, tab, địa chỉ, bộ lọc riêng (kho-de-test.js)'); }
  { console.log('\nLuyện tập: chọn có bấm giờ hay không…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'chon-gio-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'Luyện tập: ba kho đề, tab, địa chỉ, bộ lọc riêng (chon-gio-test.js)'); }
  { console.log('\nMàu biểu tượng menu…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'mau-menu-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'biểu tượng menu mỗi mục một màu, không trùng, đủ rõ (mau-menu-test.js)'); }
  { console.log('\nGiãn cách menu…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'gian-cach-menu-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { GOC: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'menu trái theo một thang giãn cách (gian-cach-menu-test.js)'); }
  { console.log('\nNút Cỡ chữ…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'co-chu-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'Nút Cỡ chữ: chọn được, nhớ được, cỡ nào cũng không tràn, không đè (co-chu-test.js)'); }
  { console.log('\nĐổi thử mọi giá, thời hạn: màn nào còn số gõ tay…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'noi-gia-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'giá, giờ trực, thời hạn chỉ có một nguồn'); }
  { console.log('\nChữ cũ còn sót ở mọi màn, mọi vai…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'nhom-viec-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'không màn nào còn chữ kiểu cũ (nhóm việc nối nhau)'); }
  { console.log('\nLink không dấu #…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'link-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'link không dấu #: mở thẳng, tải lại, link cũ, Back, admin, Mentor (link-test.js) qua hết'); }
  { console.log('\nGộp nội dung OLMS…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'olms/cap-nhat-test.js')], { stdio: 'inherit' }); check(r.status === 0, 'luật gộp nội dung OLMS (olms/cap-nhat-test.js) qua hết'); }
  { console.log('\nBài lấy từ OLMS hiện đúng…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'olms/hien-thi-test.js')], { stdio: 'inherit' }); check(r.status === 0, 'luật gộp nội dung OLMS (olms/hien-thi-test.js) qua hết'); }
  { console.log('\nTiếng báo đúng, sai…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'tieng-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'tiếng báo đúng, sai: đạt hết (tieng-test.js)'); }
  { console.log('\nĐọc đáp án khi bấm chọn…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'doc-chon-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'đọc đáp án khi bấm chọn: đạt hết (doc-chon-test.js)'); }
  { console.log('\nĐăng ký thi…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'dang-ky-thi-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'đăng ký thi: đạt hết (dang-ky-thi-test.js)'); }
  { console.log('\nTài liệu, bài thầy giao…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'homework-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'tài liệu, bài thầy giao: đạt hết (homework-test.js)'); }
  { console.log('\nTrợ lý bé…'); for (const f of ['assist-test.js', 'assist-ui-test.js', 'assist-nut-test.js', 'assist-mo-test.js']) { const u = BASE.replace(/index\.html.*$/, ''), r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, f)], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: u, URL: u.replace(/\/$/, ''), SHOT: '' }) }); check(r.status === 0, 'trợ lý bé: ' + f + ' qua hết'); } }
  /* Việc hằng ngày tìm thấy trong 1-2 lần bấm, không mất bài dở, xem lại được bài đã nộp (scripts/ux-test.js, ~30 giây) */
  { console.log('\nKhuyến nghị tốc độ, số giờ ít nhất…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'khuyen-nghi-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'khuyến nghị tốc độ đúng ở mọi tổ hợp, app và web ra cùng câu (khuyen-nghi-test)'); }
  { console.log('\nLời khuyên chọn gói: mọi tổ hợp, app và web…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'goi-y-goi-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'lời khuyên chọn gói'); }
  { console.log('\nTư vấn theo từng loại người dùng…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'tu-van-loai-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'tư vấn theo từng loại người dùng'); }
  { console.log('\n20 ca mẫu tư vấn, đáp án viết trước…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'ca-mau-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, '20 ca mẫu tư vấn: app, web nói đúng với từng người'); }
  { console.log('\nKịp hay chưa kịp: Tư vấn, Lộ trình, Trang chủ…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'kip-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'kịp, chưa kịp tốc độ đúng ở mọi tổ hợp, app và web ra cùng câu (khuyen-nghi-test)'); }
  { console.log('\nLộ trình sát mốc tháng: số tháng gợi ý…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'sat-thang-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'lộ trình 9 tuần gợi ý 2 tháng, câu dưới thanh khớp số (sat-thang-test)'); }
  { console.log('\nChương trình theo tốc độ…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'toc-do-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'admin nhập, app hiện đúng chương trình từng tốc độ (toc-do-test)'); }
  { console.log('\nCách bán: giá, chiến dịch, gói chung VSTEP và APTIS…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'ban-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'giá tháng, chiến dịch đúng ngày, một gói mở cả VSTEP và APTIS (ban-test)'); }
  { console.log('\nMentor và Giáo viên 1-1…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'kem1-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'giá, mục dùng được, người dạy, tin Zalo đúng từng loại khách (kem1-test)'); }
  { console.log('\nTài trợ thành viên, phần máy chủ…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'tai-tro-test.js')], { stdio: 'inherit' }); check(r.status === 0, 'mã, suất, quyền trưởng nhóm, nhận dữ liệu từ web (tai-tro-test)'); }
  { console.log('\nMáy chủ kiểm gói Mentor…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'quyen-mentor-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'không có gói thì không gặp được Mentor, máy chủ và app tính ngày như nhau (quyen-mentor-test)'); }
  { console.log('\nLogic: vào, ra, nút, con số…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'logic-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'mọi trang vào được, ra được, nút tới đúng chỗ, con số khớp (logic-test)'); }
  { console.log('\nLỗi từng sửa trong đợt audit 22/12…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'audit-test.js')], { stdio: 'inherit' }); check(r.status === 0, 'lỗi audit 22/12 không quay lại: chấm điểm, nhập file, tài khoản chung máy, lộ trình hết hạn, chuỗi ngày (audit-test.js)'); }
  { console.log('\nBố cục theo mắt người lướt (docs/14 mục 4)…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'bo-cuc-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'chỗ chọn trước kết quả, không ở góc, không trắng trang (bo-cuc-test.js)'); }
  { console.log('\nTên lớp trạng thái không mang bố cục…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'lop-chung-test.js')], { stdio: 'inherit' }); check(r.status === 0, 'không kiểu nào đặt thẳng vào .cur, .on, .ok… (scripts/lop-chung-test.js)'); }
  { console.log('\nLớp Tailwind…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'tailwind-test.js')], { stdio: 'inherit' }); check(r.status === 0, 'mọi lớp Tailwind trong mã giao diện đều ra kiểu, file sinh ra không cũ (scripts/tailwind-test.js)'); }
  { console.log('\nBỏ tim: nháp cũ không còn chữ về tim…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'bo-tim-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/[\w-]+\.html.*$/, '') }) }); check(r.status === 0, 'nháp cũ mở ra không còn chữ, ô nào về tim (scripts/bo-tim-test.js)'); }
  { console.log('\nMàn học: các câu nghe chung một đoạn…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'nghe-chung-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/[\w-]+\.html.*$/, '') }) }); check(r.status === 0, 'các câu nghe chung một đoạn để chung một màn (scripts/nghe-chung-test.js)'); }
  { console.log('\nMàn học: lý thuyết nằm cạnh ô viết, ô nói…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'kem-giang-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/[\w-]+\.html.*$/, '') }) }); check(r.status === 0, 'lý thuyết nằm cạnh ô viết, ô nói để chung một màn (scripts/kem-giang-test.js)'); }
  { console.log('\nMàn học: mỗi màn một câu…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'mot-cau-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/[\w-]+\.html.*$/, '') }) }); check(r.status === 0, 'màn học luôn một câu mỗi màn, mọi bài mọi khóa (scripts/mot-cau-test.js)'); }
  { console.log('\nSố câu đầu phần, màn xong, cột bài…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'so-cau-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/[\w-]+\.html.*$/, '') }) }); check(r.status === 0, 'số câu trên màn học cộng lại khớp, mọi khóa (scripts/so-cau-test.js)'); }
  { console.log('\nMàn học: mẹo, đếm theo câu, nút Quay lại…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'meo-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/[\w-]+\.html.*$/, '') }) }); check(r.status === 0, 'màn học: mẹo đúng kỹ năng, không lộ đáp án, đếm theo câu, Quay lại chỉ đóng hộp thoại (scripts/meo-test.js)'); }
  { console.log('\nMàn học: mẹo, đếm theo câu, nút Quay lại…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'hoc-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/[\w-]+\.html.*$/, '') }) }); check(r.status === 0, 'màn học: mẹo đúng kỹ năng, không lộ đáp án, đếm theo câu, Quay lại chỉ đóng hộp thoại (scripts/hoc-test.js)'); }
  { console.log('\nBấm nhanh hai lần, nút đứng yên…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'bam-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/[\w-]+\.html.*$/, '') }) }); check(r.status === 0, 'bấm nhanh không nhảy câu, nút chuyển trang đứng yên, mọi dạng câu (bam-test.js)'); }
  { console.log('\nChuyện ngoài đời (đóng vai, docs/14)…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'van-hanh-test.js')], { stdio: 'inherit' }); check(r.status === 0, 'vận hành thật: chặng bắt đầu, giờ học, suất tài trợ, bán thật (van-hanh-test.js)'); }
  { console.log('\nTrang Học viên ở admin…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'hoc-vien-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/[\w-]+\.html.*$/, '') }) }); check(r.status === 0, 'admin Học viên: cấp, thu hồi, tạm khóa, hai máy gộp đúng, link từ Quản trị web (hoc-vien-test.js)'); }
  { console.log('\nMã giới thiệu lúc tạo tài khoản…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'ma-gioi-thieu-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/[\w-]+\.html.*$/, '') }) }); check(r.status === 0, 'mã giới thiệu: tự mở đủ gói 1 tháng, mã sai, hết hạn, thu hồi, admin (ma-gioi-thieu-test.js)'); }
  { console.log('\nTài khoản theo số điện thoại (đổi máy)…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'tk-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'đổi máy: đăng ký, đăng nhập, đồng bộ, đặt lại mật khẩu (tk-test.js)'); }
  { console.log('\nĐo lường quảng cáo…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'do-luong-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { O: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'Pixel, Tag Manager chỉ chạy khi được phép, không lộ vé tài trợ, số điện thoại (do-luong-test.js)'); }
  { console.log('\nTheo chính sách: ô đồng ý, hợp đồng, 3 thiết bị…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'chinh-sach-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'đổi máy: đăng ký, đăng nhập, đồng bộ, đặt lại mật khẩu (chinh-sach-test.js)'); }
  { console.log('\nChân trang trung tâm ở trang khách…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'chan-trang-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'chân trang có ở mọi trang khách, khớp web (chan-trang-test.js)'); }
  { console.log('\nĐiều hành buổi: Phòng Mentor đứng đầu trang…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'dieu-hanh-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'Điều hành buổi: Phòng Mentor đứng đầu, các nút thấy ngay (dieu-hanh-test.js)'); }
  { console.log('\nKhung cao hơn màn hình vẫn đọc hết…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'cuon-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'khối đứng yên, khung cuộn: đọc tới dòng cuối, có dấu báo, không che câu (cuon-test)'); }
  { console.log('\nMở app ở nhiều thẻ cùng lúc…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'hai-the-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'mở nhiều thẻ cùng lúc không đứng máy (hai-the-test.js) qua hết'); }
  { console.log('\nThanh phần thi, số câu đứng yên khi cuộn…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'ghim-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'khối đứng yên, khung cuộn: đọc tới dòng cuối, có dấu báo, không che câu (cuon-test)'); }
  { console.log('\nKhung màn làm đề Thi thử, Luyện tập…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'khung-de-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'khung màn làm đề: khung-de-test.js'); }
  { console.log('\nThẻ chặng ở Trang chủ…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'the-chang-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'thẻ chặng Trang chủ: the-chang-test.js'); }
  { console.log('\nĐường các ngày ở Lộ trình…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'duong-ngay-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'đường các ngày ở Lộ trình: duong-ngay-test.js'); }
  { console.log('\nBiểu đồ ở Tiến độ…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'bieu-do-tien-do-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'biểu đồ ở Tiến độ: bieu-do-tien-do-test.js'); }
  { console.log('\nThi thử: đang nghe mà tải lại trang thì nghe tiếp…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'nghe-do-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'nghe tiếp đoạn dở: nghe-do-test.js'); }
  { console.log('\nViệc hằng ngày của học viên…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'ux-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'ux-test'); }
  { console.log('\nLuôn nền sáng…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'sang-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'máy ở chế độ tối vẫn nền sáng (sang-test.js)'); }
  { console.log('\nĐổi một nơi, mọi nơi đổi theo…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'dong-bo-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'tour, link, tên gọi, sơ đồ tri thức khớp app (dong-bo-test.js)'); }
  { console.log('\nChữ xuống dòng đúng chỗ…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'ngat-dong-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'không rớt chữ lẻ, không gãy cụm, không xuống dòng sớm (ngat-dong-test.js)'); }
  { console.log('\nBố cục có trục, có khuôn…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'can-doi-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'khối thẳng trục, nhãn sát nút, thẻ không rỗng, một kiểu canh lề (can-doi-test.js)'); }
  { console.log('\nCâu chữ…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'cau-chu-test.js')], { stdio: 'inherit' }); if (r.status) fail++; }
  { console.log('\nCông tắc ẩn kỳ thi…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'exam-off-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'công tắc ẩn kỳ thi (exam-off-test.js) qua hết'); }
  { console.log('\nNhịp học…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'pace-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'nhịp học (pace-test.js) qua hết'); } /* hỏng âm thầm trên main 22/12/2026: chạy chung smoke-test, CI */
  { console.log('\nHỏi Mentor khi máy chủ chậm, mất mạng…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'mentor-noi-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'tin gửi tư vấn viên đọc như người nhắn, đủ thông tin (mentor-noi-test.js) qua hết'); }
  { console.log('\nTin nhắn gửi tư vấn viên…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'tin-nhan-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'tin gửi tư vấn viên đọc như người nhắn, đủ thông tin (tin-nhan-test.js) qua hết'); }
  { console.log('\nMàn Module khác (React)…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'module-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, '7 màn Module khác chạy đúng (module-test.js)'); }
  { console.log('\nĐăng ký thi, Tiến độ, Sổ câu sai, Hồ sơ (React)…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'man-react-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'Đăng ký thi, Tiến độ, Sổ câu sai, Hồ sơ chạy đúng (man-react-test.js)'); }
  { console.log('\nBé ẩn khi đã đăng nhập…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'be-an-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); if (r.status) fail++; }
  { console.log('\nNút trên thanh đầu trang đều nhau…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'nut-dau-trang-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'nút trên thanh đầu trang cùng cao, bo góc, cỡ chữ, khoảng cách (nut-dau-trang-test.js)'); }
  { console.log('\nThẻ lật từ vựng…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'the-lat-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); if (r.status) fail++; }
  { console.log('\nÔ chọn xổ xuống…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'o-chon-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'Ô chọn mở, chọn đúng, không cắt chữ (o-chon-test.js)'); }
  { console.log('\nCấu hình Zoom trong admin…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'zoom-cau-hinh-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/index\.html.*$/, '') }) }); check(r.status === 0, 'Đổi phòng, đổi tài khoản Zoom trong admin, không lộ khóa (zoom-cau-hinh-test.js)'); }
  { console.log('\nBiểu đồ chặng ở Học thử, Học phí…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'bieu-do-chang-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'đủ tốc độ, chặng, số bài, thời gian (bieu-do-chang-test.js)'); }
  { console.log('\nTrang khóa gộp mọi chặng…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'khoa-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'mọi chặng trên một trang, link vào đúng chặng (khoa-test.js)'); }
  { console.log('\nĐổi chặng, tốc độ…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'doi-chang-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'tài khoản nào đổi sang chặng, tốc độ nào cũng thấy đúng bài (doi-chang-test.js)'); }
  { console.log('\nTên bài theo OLMS, không còn nhãn OLMS, Demo…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'nguon-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'tên bài theo OLMS, không màn nào còn nhãn OLMS, Demo (nguon-test.js)'); }
  { console.log('\nNgười đã mua đổi mục tiêu, khối mua thêm của khách…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'da-mua-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'tin gửi tư vấn viên đọc như người nhắn, đủ thông tin (da-mua-test.js) qua hết'); }
  { console.log('\nChiều cao thẻ khóa…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'cao-the-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'thẻ khóa không cao trở lại, đủ thành phần (cao-the-test.js) qua hết'); }
  { console.log('\nMàn hình rộng…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'man-rong-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'màn hình rộng: lề, bé, thanh trên (man-rong-test.js) qua hết'); }
  { console.log('\nMột nguồn số trên màn tư vấn của khách…'); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'so-thang-test.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { BASE }) }); check(r.status === 0, 'số tháng, số tuần, giờ học cùng một nguồn (so-thang-test.js) qua hết'); }
  /* Trước 28/12/2026 các bài này chỉ chạy khi có người nhớ: muc-tieu-test.js hỏng ba ngày không ai biết. so-do-test.js bắt bài kiểm trong bảng "đổi một nơi" mà không ai gọi */
  for (const [t, ten] of [['thanh-dau-test.js', 'thanh đầu trang của khách không ngợp thêm'], ['muc-tieu-test.js', 'mục tiêu, giờ học đi theo từ Tư vấn sang Hồ sơ, Lộ trình, nhóm đề'], ['mot-khung-test.js', 'Tư vấn lộ trình vừa một khung hình ở 5 cỡ máy tính, điện thoại'], ['so-gio-test.js', 'số giờ, số bài, số tuần khớp giữa Tư vấn, trang khóa, Lộ trình'], ['order-test.js', 'đơn chuyển khoản'], ['url-test.js', 'địa chỉ trang, link cũ'], ['term-test.js', 'thời hạn khóa mở dần'], ['rl-test.js', 'bài Đọc, Nghe'], ['filter-jump-test.js', 'bấm lọc trang không giật'], ['cover-test.js', 'bìa khóa ở Trang chủ'], ['cover-levels-test.js', 'cờ nằm trọn trong bìa khóa']]) {
    console.log(`\n${ten} (${t})…`); const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, t)], { stdio: 'inherit', env: process.env }); check(r.status === 0, `${ten} (${t}) qua hết`); }
  /* Bộ kiểm hai phía buổi Mentor (scripts/mentor-e2e.js, ~8 phút, máy chủ giả + Zoom giả, không gọi máy chủ thật). Chạy khi có đổi phần Mentor so với main
     (hoặc MENTOR_E2E=1); CI (ci.yml) luôn chạy ở job riêng. MENTOR_E2E=0 để bỏ qua */
  if (process.env.MENTOR_E2E !== '0') {
    const cp = require('child_process'), RX = /^(src\/admin\/|next\/man\/(mentor|hoi-mentor)\/|src\/js\/(mentorq|util)\.js|src\/js\/views\/mentor\.js|src\/css\/|scripts\/apps-script\/mentor\.gs|scripts\/mentor-e2e\.js|src\/js\/data\/settings\.js)/;
    let ch = []; try { ch = cp.execSync('git diff --name-only origin/main -- . ; git diff --name-only HEAD', { cwd: require('path').join(__dirname, '..') }).toString().split('\n').filter((f) => RX.test(f)); } catch (e) { ch = ['?']; }
    if (process.env.MENTOR_E2E === '1' || ch.length) { console.log(`\nBộ kiểm hai phía buổi Mentor (đổi: ${ch.slice(0, 4).join(', ') || 'MENTOR_E2E=1'})…`); const r = cp.spawnSync(process.execPath, [require('path').join(__dirname, 'mentor-e2e.js')], { stdio: 'inherit', env: Object.assign({}, process.env, { ORIGIN: BASE.replace(/\/[^/]*$/, '/') }) }); check(r.status === 0, 'bộ kiểm hai phía buổi Mentor (mentor-e2e.js) qua hết'); }
    else console.log('Bộ kiểm hai phía buổi Mentor: bỏ qua (không đổi phần Mentor so với main; CI vẫn chạy)');
  }
  console.log(fail ? `${fail} failed` : 'all passed'); process.exit(fail ? 1 : 0);
})();
