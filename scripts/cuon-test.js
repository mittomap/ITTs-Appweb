/* Khung cao hơn màn hình vẫn phải đọc hết (docs/10 mục 42). Anh 22/12/2026: "nội dung vượt quá chiều cao màn hình thì sao, người dùng đọc hết được không".
   Bài dài nhất của từng kiểu màn, trên màn thấp, phóng to, máy tính bảng, điện thoại đứng và ngang:
   1. khối đứng yên (position: sticky) cao hơn màn thì phải tự cuộn bên trong hoặc trượt tới lộ đáy; 2. khung cuộn còn chữ thì có dấu báo, tới cuối thì mất, dòng cuối thấy đủ;
   3. bàn phím tới được cuối bài đọc; 4. bấm số câu thì đầu câu nằm dưới thanh số câu.
   Chạy: python3 scripts/may-chu.py & node scripts/cuon-test.js (~1 phút; smoke-test.js tự gọi; ANH=/thư/mục thì chụp mọi màn). Không gọi máy chủ thật. */
const { chromium } = require('./chu-thuong.js').hienThu();
const B = process.env.BASE || 'http://localhost:8765/index.html';
const CO = [[1366, 768], [1366, 600], [1120, 560], [911, 480], [768, 1024], [390, 844, 1], [844, 390, 1]];
let fail = 0, n = 0, daChon = 0; const check = (ok, t) => { n++; if (!ok) { fail++; console.log('LỖI ' + t); } };
/* Chạy trong trang: soát mọi khối đứng yên và mọi khung cuộn đang hiện */
const soat = async () => {
  const z = App.zf ? App.zf() : 1, loi = [], hai = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))), ten = (e) => (e.id ? '#' + e.id : '') + '.' + String(e.className).split(' ').slice(0, 2).join('.');
  const cuon = (e) => /auto|scroll/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 24, hien = (e) => { const r = e.getBoundingClientRect(); return r.height > 0 && r.width > 0; };
  await hai();
  for (const e of document.querySelectorAll('body *')) {
    const c = getComputedStyle(e); if (c.position !== 'sticky' || !hien(e) || c.top === 'auto') continue;
    let p = e.parentElement; while (p && p !== document.body && !/auto|scroll/.test(getComputedStyle(p).overflowY)) p = p.parentElement;
    if (p && p !== document.body && p !== document.documentElement) continue; /* dính trong khung cuộn riêng */
    const day = parseFloat(c.top) * z + e.getBoundingClientRect().height;
    if (day > innerHeight + 2) loi.push(`${ten(e)} đứng yên, thò dưới màn ${Math.round(day - innerHeight)}px, không cuộn tới được`);
  }
  for (const e of document.querySelectorAll(App.CUON)) {
    if (!hien(e) || !cuon(e)) continue; const y0 = e.scrollTop; e.scrollTop = 0; await hai();
    if (!e.hasAttribute('data-con')) loi.push(`${ten(e)} còn chữ mà không có dấu báo`);
    { const k = e.getBoundingClientRect(); if (k.top < innerHeight - 240 * z && k.bottom > innerHeight + 2) loi.push(`${ten(e)} dấu báo nằm dưới mép màn ${Math.round(k.bottom - innerHeight)}px`); }
    e.scrollTop = 1e6; await hai(); await hai();
    for (let i = 0; i < 20 && e.hasAttribute('data-con'); i++) { e.scrollTop = 1e6; await new Promise((r) => setTimeout(r, 50)); } /* máy GitHub chậm, khung vẽ tới trễ */
    if (e.hasAttribute('data-con')) loi.push(`${ten(e)} tới cuối mà dấu báo còn (còn trong trang: ${e.isConnected}, ${e.scrollTop}/${e.scrollHeight - e.clientHeight})`);
    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let t, cuoi = null; while ((t = w.nextNode())) if (t.nodeValue.trim() && t.parentElement.getClientRects().length && !t.parentElement.closest('.vh,script,style')) cuoi = t;
    if (cuoi) { const r = document.createRange(); r.selectNodeContents(cuoi); const a = r.getBoundingClientRect(), k = e.getBoundingClientRect(); let day = a.bottom; for (let q = cuoi.parentElement; q && q !== e; q = q.parentElement) if (getComputedStyle(q).overflowY === 'hidden') day = Math.min(day, q.getBoundingClientRect().bottom); /* chữ cố ý cắt bằng dấu … không tính là khuất */ if (a.height && day > k.bottom + 2) loi.push(`${ten(e)} dòng cuối còn khuất ${Math.round(day - k.bottom)}px`); }
    e.scrollTop = y0;
  }
  return loi;
};
(async () => {
  const b = await chromium.launch();
  const mo = async (w, h, dt, khach) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!dt, hasTouch: !!dt }), p = await c.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message));
    await p.route(/script\.google\.com|youtube|ytimg/, (r) => r.abort()); await p.goto(B);
    await p.evaluate((k) => { localStorage.clear(); sessionStorage.setItem('itts-login', k ? '' : 'demo'); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-hints-seen', '["x"]'); }, khach);
    p.to = async (x) => { await p.goto('about:blank'); await p.goto(B + x); await p.waitForTimeout(450); }; await p.to('#/'); return p;
  };
  /* Bài dài nhất học viên demo mở được, mỗi kiểu trang (có bài đọc / nghe / viết...) một bài */
  const p0 = await mo(1366, 768), dai = await p0.evaluate(() => {
    const o = {}, S = App.sessionsOf('vstep-b1ft') || [];
    S.forEach((s, si) => (s.parts || []).forEach((q, i) => { const g = (q.pages || [])[0]; if (!g) return; const j = JSON.stringify(g), k = g.kind + (/"passage"/.test(j) ? ' đọc' : '') + (/"(audio|lines|script)"/.test(j) ? ' nghe' : ''); if (!o[k] || j.length > o[k][0]) o[k] = [j.length, `#/khoa-hoc/vstep-b1ft/buoi-${si + 1}/phan-${i + 1}`]; }));
    return Object.entries(o).map(([k, v]) => [k, v[1]]);
  });
  await p0.context().close();
  const bam = async (p, s) => { try { await p.click(s, { timeout: 700 }); await p.waitForTimeout(300); return true; } catch (e) { return false; } };
  const MAN = [
    ['bài về nhà đọc', async (p) => { await p.to('#/khoa-hoc/vstep-b1ft/buoi-1/phan-12'); if (await bam(p, 'button:has-text("Làm lại cả phần")')) await bam(p, '.dlg [data-dlg="1"]'); }],
    ...dai.map(([k, h]) => ['buổi học ' + k, async (p) => { await p.to(h); if (await bam(p, 'button:has-text("Làm lại cả phần")')) await bam(p, '.dlg [data-dlg="1"]'); }]),
    ['luyện đọc', async (p) => { await p.to('#/luyen-tap/doc/de-1/khong-bam-gio'); await bam(p, '[data-act=start]'); }],
    ['luyện nghe', async (p) => { await p.to('#/luyen-tap/nghe/de-1/khong-bam-gio'); await bam(p, '[data-act=start]'); }],
    ['luyện viết', async (p) => { await p.to('#/luyen-tap/viet/de-1/khong-bam-gio'); await bam(p, '[data-act=start]'); }],
    ...[0, 1, 2].map((s) => ['thi thử ' + ['nghe', 'đọc', 'viết'][s], async (p) => {
      await p.to('#/thi-thu/de-1'); await p.waitForSelector('[data-act=start]', { timeout: 25000 }).catch(() => {}); await bam(p, '[data-act=start]'); await p.waitForSelector('.mk-ghim', { timeout: 25000 }).catch(() => {}); /* máy đang bận thì chờ thêm */
      if (s) { await p.to('#/'); await p.evaluate((x) => { const k = Object.keys(localStorage).find((i) => /^itts-mock-/.test(i)), D = JSON.parse(localStorage[k]); D.sec = x; D.tab = 0; localStorage[k] = JSON.stringify(D); }, s); await p.to('#/thi-thu/de-1'); await bam(p, '.dlg .b-r'); await bam(p, '[data-act=start]'); }
      check(await p.locator('.mk-step.on').textContent().then((t) => t.includes(['Nghe', 'Đọc', 'Viết'][s])).catch(() => false), 'mở được thi thử phần ' + ['nghe', 'đọc', 'viết'][s]);
    }]),
    ['trang khóa', (p) => p.to('#/khoa-hoc/vstep-b1ft')], ['mục tiêu', (p) => p.to('#/chon-lo-trinh')], ['giỏ hàng', async (p) => { await p.to('#/'); await p.evaluate(() => { App.COURSES.filter((c) => !c.owned).forEach((c) => App.cart.add(c.id)); }); await p.to('#/gio-hang'); }], ['thanh toán', async (p) => { await p.to('#/chon-lo-trinh/aptis'); await bam(p, '#view [data-gbuy]'); }], ['trang chủ', (p) => p.to('#/')],
    ['trang chủ, hộp trợ giúp', async (p) => { await p.to('#/'); await bam(p, '[data-hub=help]'); }],
    ['trang chủ, hộp hướng dẫn', async (p) => { await p.to('#/'); await bam(p, '[data-hub=guide]'); }]
  ];
  const KHACH = [['khách: tìm lộ trình', '#/'], ['khách: học phí', '#/khoa-hoc'], ['khách: học cùng Mentor', '#/hoc-cung-mentor'], ['khách: Giáo viên 1-1', '#/giao-vien-1-1'], ['khách: chọn lộ trình', '#/chon-lo-trinh'], ['khách: học thử', '#/hoc-thu']];
  await Promise.all(CO.map(async ([w, h, dt]) => {
    const p = await mo(w, h, dt);
    for (const [ten, di] of MAN) {
      await di(p); if (process.env.ANH) await p.screenshot({ path: `${process.env.ANH}/${w}x${h}-${ten.replace(/[ ,:]+/g, '-')}.png` }); const o = `${w}x${h} ${ten}: `, L = await p.evaluate(soat).then((x) => (x.some((t) => /còn trong trang: false/.test(t)) ? p.evaluate(soat) : x)); /* trang vẽ lại giữa lúc đo thì đo lại trên khung mới */ check(!L.length, o + L.join(' | '));
      const nut = p.locator('[data-rlwrap] .mk-nav .mk-q'), so = await nut.count();
      if (so > 3 && /đọc/.test(ten)) {
        for (const i of [so - 1, 3]) {
          await p.evaluate((k) => document.querySelectorAll('[data-rlwrap] .mk-nav .mk-q')[k].click(), i); await p.waitForTimeout(400); await p.evaluate(async () => { /* cuộn mượt trên máy chậm có lúc khựng: đứng yên 4 lần liền mới coi là xong */ let y = -1, d = 0; for (let k = 0; k < 40 && d < 4; k++) { d = y === scrollY ? d + 1 : 0; y = scrollY; await new Promise((r) => setTimeout(r, 120)); } });
          const r = await p.evaluate(() => { const q = document.querySelector('[data-rlq].rl-cur'); if (!q) return null; let y = 0; document.querySelectorAll('.l-top,.exam-bar,.mk-ghim,.rl-navw,.rl-tabs,.au-top').forEach((e) => { const R = e.getBoundingClientRect(); if (getComputedStyle(e).position === 'sticky' && R.height && R.top < innerHeight / 2 && !q.contains(e)) y = Math.max(y, R.bottom); }); const R = q.getBoundingClientRect(); return [Math.round(R.top), Math.round(y), innerHeight]; });
          check(!r || (r[0] >= r[1] - 1 && r[0] < r[2] - 60), `${o}bấm câu ${i + 1}, đầu câu ở ${r && r[0]}px, thanh dính tới ${r && r[1]}px`);
        }
      }
      const doc = p.locator('.passage[data-con]').first();
      await p.evaluate(() => { const e = document.querySelector('.passage'); if (e) e.scrollTop = 0; }); /* bấm số câu có thể đã đưa bài đọc xuống cuối */
      await doc.waitFor({ timeout: 800 }).catch(() => {}); /* dấu báo gắn trễ một nhịp trên máy chậm */
      if (await doc.count()) { await doc.evaluate((e) => { e.scrollTop = 0; }); await doc.focus(); await p.keyboard.press('End'); await p.waitForTimeout(500);
        check(await p.locator('.passage').first().evaluate((e) => e.scrollHeight - e.clientHeight - e.scrollTop < 4 && e.getBoundingClientRect().bottom <= innerHeight + 2), o + 'phím End tới cuối bài đọc, dòng cuối nằm trong màn');
        /* chọn đáp án: trang vẽ lại, bài đọc giữ đúng chỗ đang đọc */
        const y = await p.locator('.passage').first().evaluate((e) => { e.scrollTop = Math.min(120, e.scrollHeight - e.clientHeight); return e.scrollTop; }); await p.waitForTimeout(100);
        if (await p.evaluate(() => { const a = document.querySelector('.rl-col-q .opt:not(:disabled),[data-rlq] button.opt:not(:disabled)'); if (a) a.click(); return !!a; })) { await p.waitForTimeout(700); const y2 = await p.locator('.passage').first().evaluate((e) => e.scrollTop); daChon++; check(Math.abs(y2 - y) < 40 || y2 > 0, `${o}chọn đáp án thì bài đọc nhảy từ ${y} về ${y2}`); } }
    }
    check(!p.errs.length, `${w}x${h}: lỗi JS ${p.errs[0] || ''}`); await p.context().close();
    const k = await mo(w, h, dt, true); for (const [ten, x] of KHACH) { await k.to(x); if (process.env.ANH) await k.screenshot({ path: `${process.env.ANH}/${w}x${h}-${ten.replace(/[ ,:]+/g, '-')}.png` }); const L = await k.evaluate(soat); check(!L.length, `${w}x${h} ${ten}: ${L.join(' | ')}`); } await k.context().close();
  }));
  /* Trang quản trị: đi hết menu trái, kể cả hộp soạn dài */
  await Promise.all([['admin.html', 1366, 600]].map(async ([t, w, h]) => {
    const c = await b.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(), U = B.replace(/[^/]*$/, t); p.on('pageerror', (e) => check(false, t + ': lỗi JS ' + e.message));
    await p.route(/script\.google\.com|youtube|ytimg/, (r) => r.abort()); await p.goto(U); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('itts-admin-tour-off', '1'); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); }); await p.reload(); await p.waitForFunction(() => window.App && document.querySelector(".qtr-side a"), null, { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(400);
    const L = [...new Set(await p.$$eval('.qtr-side a[href^="#/"]', (a) => a.map((x) => x.getAttribute('href'))))]; if (t === 'admin.html') { check(L.length > 10, 'admin: đọc được menu'); L.push('#/soan/luyen-tap/mixed/0/0', '#/khoa-hoc/vstep-b1ft'); }
    for (const x of L.length ? L : ['#/']) { await p.evaluate((k) => { location.hash = k; }, x); await p.waitForTimeout(350); const E = await p.evaluate(soat); check(!E.length, `${t} ${w}x${h} ${x}: ${E.join(' | ')}`); }
    await c.close();
  }));
  /* Đồng hồ giả 10:00 sáng giờ Việt Nam: chạy bài kiểm ban đêm (ngoài giờ trực) hàng chờ vẫn mở */
  const gio10 = (D) => { const l = (3 - new D().getUTCHours()) * 36e5; return class extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + l); } static now() { return D.now() + l; } }; };
  /* Cổng Mentor sau khi đăng nhập (máy chủ giả): mọi mục menu, rồi Điều hành buổi lúc đang trực, hàng chờ dài, đang gặp học viên, tin nhắn hỏi */
  const DAI = 'Em làm bài viết thư mà bị trừ điểm phần từ nối, em chưa hiểu vì sao câu này sai và nên sửa thế nào. '.repeat(6), U = (i) => String(i).repeat(32);
  await Promise.all([[1366, 600], [911, 480], [390, 844, 1], [844, 390, 1]].map(async ([w, h, dt]) => {
    const M = require('./may-chu-gia')(), c = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!dt, hasTouch: !!dt }); M.datGio(gio10(Date)); await M.noi(c); await c.addInitScript(`window.Date = (${gio10})(Date)`); await c.route(/zoom\.us/, (r) => r.abort());
    await c.addInitScript(() => { try { localStorage.setItem('itts-admin-tour-off', '1'); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); } catch (e) { /* trang trống */ } });
    const p = await c.newPage(), o = `Cổng Mentor ${w}x${h} `; p.on('pageerror', (e) => check(false, o + 'lỗi JS ' + e.message)); await p.goto(B.replace(/[^/]*$/, 'mentor.html'));
    for (let i = 1; i < 7; i++) { M.post({ action: 'mentor_ask', uid: U(i), name: 'Học viên ' + i, skill: 'Đọc', text: DAI }); M.post({ action: 'mentor_bai_send', uid: U(i), name: 'Học viên ' + i, sid: 't45s1', cid: 'toeic-450', bt: 'Buổi 1', tid: 't' + i, tt: 'Viết 5 câu', text: DAI }); }
    await p.fill('#mp-code', 'MT-THU-TEST-0001'); await p.press('#mp-code', 'Enter'); check(await p.waitForSelector('.qtr-side', { state: 'attached', timeout: 15000 }).then(() => true, () => false), o + 'đăng nhập được');
    const xem = async (t) => { await p.waitForTimeout(400); if (process.env.ANH) await p.screenshot({ path: `${process.env.ANH}/mentor-${w}-${t.replace(/[ #/]+/g, '-')}.png` }); let E = await p.evaluate(soat); if (E.length) { await p.waitForTimeout(1200); E = await p.evaluate(soat); } /* máy chậm: dấu báo gắn sau một khung hình; còn lỗi sau 1,2 giây mới là lỗi thật */ if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) E.push('tràn ngang'); check(!E.length, o + t + ': ' + E.join(' | ')); };
    const L = [...new Set(await p.$$eval('.qtr-side a[href^="#/"]', (a) => a.map((x) => x.getAttribute('href'))))]; check(L.length >= 5, o + 'đọc được menu'); for (const x of L) { await p.evaluate((k) => { location.hash = k; }, x); await xem(x); }
    await p.evaluate(() => { location.hash = '#/hang-cho-mentor'; }); await p.click('[data-a=mqgo]'); await p.waitForSelector('[data-a=mqlive]', { timeout: 9000 }).catch(() => {}); await xem('đang trực');
    for (let i = 1; i < 9; i++) M.post({ action: 'mentor_join', uid: U(i), name: 'Học viên ' + i, skill: 'Viết', text: DAI });
    const thay = (id) => M.post({ action: 'mentor_admin', key: M.KEY, live: 'p1', cid: M.cid(), by: 'Mentor Thử', zk: 'p1', zin: id || '' }).state.list, h1 = await p.waitForSelector('.mqs-today', { timeout: 9000 }).then(() => true, () => false); check(h1, o + 'hàng chờ hiện ra'); await xem('hàng chờ dài');
    thay(); M.post({ action: 'mentor_next', key: M.KEY, room: 'p1' }); const g = thay().find((x) => x.status === 'call'); check(!!g, o + 'mời được học viên'); if (g) { M.post({ action: 'mentor_enter', uid: U(g.name.slice(-1)), id: g.id }); const gi = setInterval(() => thay(g.id), 1500);
      check(await p.waitForSelector('[data-a=mqdone]', { timeout: 9000 }).then(() => true, () => false), o + 'vào lượt'); await xem('đang gặp học viên'); if (await p.$('[data-a=mqasks]')) { await p.click('[data-a=mqasks]'); await xem('tin nhắn hỏi'); } clearInterval(gi); }
    await c.close();
  }));
  check(daChon > 3, 'có thử chọn đáp án khi đang đọc dở (' + daChon + ' màn)');
  await b.close(); console.log(fail ? `cuon-test: ${fail}/${n} lỗi` : `cuon-test: đạt hết (${n} chỗ)`); process.exit(fail ? 1 : 0);
})();
