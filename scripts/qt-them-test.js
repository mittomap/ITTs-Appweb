/* Kiểm 8 dạng câu hỏi thêm theo OLMS (src/js/qt-them.js, src/admin/qt-them.js). ~40 giây.
   python3 scripts/may-chu.py &  node scripts/qt-them-test.js     (smoke-test.js tự gọi)
   Học viên (máy tính + điện thoại): làm sai, làm đúng, bàn phím, không tràn ngang, ghi âm có / không có micro.
   Trình soạn: thêm từng dạng, xóa / kéo mục mà đáp án đi theo, đặt số trên hình. Bài mẫu: TOEIC 450 Buổi 2, phần "Dạng mới". */
const { chromium } = require('./chu-thuong.js').hienThu();
const BASE = process.env.BASE || 'http://localhost:8765/';
let fail = 0; const ok = (c, n, x) => { if (!c) fail++; console.log((c ? 'ok   ' : 'FAIL ') + n + (c || x === undefined ? '' : '  ·  ' + JSON.stringify(x))); };
/* Chấm số và nhập từ Excel (chạy ngay trong Node) */
const Q = require('../src/js/qt.js'), I = require('../src/admin/import-parse.js');
ok(!Q.okText('25', '2.5', []) && !Q.okText('930', '9:30', []) && Q.okText('9.30', '9:30', []) && Q.okText('40.000', '40,000', []) && Q.okText('40000', '40,000', []), 'chấm số: 2.5 khác 25, 9.30 = 9:30, 40.000 = 40,000');
{
  const row = (o) => I.convert(I.rowsToItems([['Question template', 'Câu hỏi', 'Câu / đoạn chữ', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'Đáp án', 'Cách viết khác'], o])[0], 'page');
  const L = ['a1', 'b1', 'c1', 'd1', 'e1', 'f1', 'g1', 'h1'], E = (q) => { const e = Q.err(q, true); return Array.isArray(e) ? e : e ? [e] : []; };
  let q = row(['LIST_MATCHING', 'p', 'x\ny', ...L, 'G; H', '']); ok(q && q.list.length === 8 && q.items[1][1] === 7 && !q.reuse, 'Excel: ghép danh sách 8 mục', q);
  q = row(['TRUE_FALSE_NOT_GIVEN', 'p', 'x', '', '', '', '', '', '', '', '', 'Ture', '']); ok(E(q).length > 0, 'Excel: đáp án gõ sai thì báo lỗi, không thành Not Given', q);
  q = row(['SENTENCE_ORDERING', 'p', '', '', '', '', '', '', '', '', '', 'He works 24/7. / Then he left. / End.', '']); ok(q && q.items.length === 3, 'Excel: 24/7 không bị cắt câu', q);
  q = row(['DESCRIBE_PICTURE', 'p', 'Describe.', 'office', '', '', '', '', '', '', '', 'Sample.', '45 | 30']); ok(q && q.prep === 45 && q.lim === 30, 'Excel: đặt giờ cho Tả tranh', q);
}
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const open = async (w, h, mic) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, permissions: mic ? ['microphone'] : [] }), p = await c.newPage(), errs = [];
    p.on('pageerror', (x) => errs.push(x.message)); p.on('dialog', (d) => d.accept()); await p.route(/script\.google/, (r) => r.abort());
    await p.addInitScript((mic) => { try { sessionStorage.setItem('itts-login', ''); sessionStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-admin-tour-off', '1'); } catch (e) { /* bỏ qua */ } if (!mic && navigator.mediaDevices) navigator.mediaDevices.getUserMedia = () => Promise.reject(new Error('NotAllowed')); }, mic);
    return [p, errs, c];
  };
  const PI = 4, SID = 't45s2', HASH = '#/khoa-hoc/toeic-450/buoi-2';
  const goQ = async (p, gi) => {
    await p.evaluate(([gi, PI, SID]) => { const L = App.store.lesson(SID); L.parts[PI] = Object.assign(L.parts[PI] || {}, { qi: gi, res: {}, streak: 0, best: 0, done: false }); location.hash = '#/khoa-hoc'; }, [gi, PI, SID]);
    await p.waitForTimeout(120); await p.evaluate((h) => { location.hash = h; }, HASH + '/phan-' + (PI + 1)); await p.waitForSelector('[data-act=check]');
  };
  /* Trả lời theo đúng (right) hoặc sai, bằng thao tác thật trên trang */
  const solve = (p, gi, right) => p.evaluate(async ([gi, PI, right]) => {
    const q = App.sessionsOf('toeic-450')[1].parts[PI].pages[gi], all = (s) => [...document.querySelectorAll(s)], w = () => new Promise((r) => setTimeout(r, 25));
    const put = (el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
    if (q.kind === 'tn') all('.qx-tn .opt')[right ? q.a : (q.a + 1) % 3].click();
    if (q.kind === 'lm') for (let i = 0; i < q.items.length; i++) { put(all('select[data-qin=lm]')[i], String(right ? q.items[i][1] : (q.items[i][1] + 1) % q.list.length)); await w(); }
    if (q.kind === 'tb') for (let i = 0; i < q.blanks.length; i++) { const el = all(`input[data-qb="${i}"]`)[0]; if (el) put(el, right ? q.blanks[i][0] : 'xx'); else { const t = all('.bank .tile:not(.ghost)'); (right ? t.find((x) => x.textContent.trim() === q.blanks[i][0]) : t.find((x) => x.textContent.trim() !== q.blanks[i][0])).click(); } await w(); }
    if (q.kind === 'lb') for (let i = 0; i < q.pins.length; i++) { put(all('.qx-row select')[i], right ? q.pins[i][2] : q.dist[0]); await w(); }
    if (q.kind === 'seq') for (const t of right ? q.items : [...q.items].reverse()) { all('[data-qa=sqa]').find((x) => x.textContent.trim() === t).click(); await w(); }
    if (q.kind === 'mw') all('[data-qin=mw]').forEach((e, i) => put(e, right ? q.boxes[i][4] : ''));
    await w();
  }, [gi, PI, right]);
  const student = async (w, h) => {
    const [p, errs, c] = await open(w, h, true), N = w + 'px ';
    try {
      await p.goto(BASE + 'index.html' + HASH); await p.waitForFunction(() => window.App && App.sessionsOf && App.sessionsOf('toeic-450').length > 1);
      const kinds = await p.evaluate((PI) => App.sessionsOf('toeic-450')[1].parts[PI].pages.map((x) => x.kind), PI);
      ok(await p.evaluate((k) => Object.keys(App.qt.EXT).every((x) => k.includes(x)), kinds), N + 'bài mẫu có đủ mọi dạng thêm', kinds);
      for (let gi = 0; gi < kinds.length; gi++) {
        const k = kinds[gi]; if (k === 'pic' || k === 'rd') continue;
        for (const right of [false, true]) {
          await goQ(p, gi); await solve(p, gi, right); const off = await p.isDisabled('[data-act=check]');
          if (k === 'mw' && !right) { ok(off, N + 'mw: chưa viết thì chưa nộp được'); continue; }
          await p.waitForTimeout(500); await p.click('[data-act=check]'); await p.waitForTimeout(80);
          const r = await p.evaluate(([gi, PI, SID]) => ({ v: App.store.lesson(SID).parts[PI].res[gi], over: document.documentElement.scrollWidth - innerWidth }), [gi, PI, SID]);
          ok(r.v === right && r.over <= 0, N + (gi + 1) + ' ' + k + (right ? ': làm đúng' : ': làm sai'), r);
        }
      }
      if (w > 700) { /* bàn phím: xếp câu, dời câu mà con trỏ không rơi về đầu trang */
        await goQ(p, kinds.indexOf('seq')); await p.focus('[data-qa=sqa]'); await p.keyboard.press('Enter'); await p.keyboard.press('Enter');
        const n = await p.evaluate(() => [document.querySelectorAll('.qx-seq li.on').length, document.activeElement.dataset.qa]); ok(n[0] === 2 && n[1] === 'sqa', N + 'seq: bấm Enter liên tiếp để xếp', n);
        await p.focus('[data-qa=sqm][data-qv="1:-1"]'); await p.keyboard.press('Enter'); ok(await p.evaluate(() => document.activeElement.dataset.qa === 'sqm'), N + 'seq: dời câu, con trỏ đi theo');
      } else { await goQ(p, 2); ok(await p.evaluate(() => getComputedStyle(document.querySelector('.qx-tb td'), '::before').content.includes('Time')), N + 'tb: điện thoại vẫn thấy tên cột'); }
    } catch (e) { ok(false, N + 'chạy hết', e.message.slice(0, 300)); }
    ok(!errs.length, N + 'không có lỗi JS', errs); await c.close();
  };
  const speak = async (mic) => {
    const [p, errs, c] = await open(1280, 800, mic), N = mic ? 'có micro: ' : 'không micro: ';
    try {
      await p.goto(BASE + 'index.html' + HASH); await p.waitForFunction(() => window.App && App.sessionsOf && App.sessionsOf('toeic-450').length > 1);
      const gi = await p.evaluate((PI) => { const P = App.sessionsOf('toeic-450')[1].parts[PI].pages, i = P.findIndex((x) => x.kind === 'rd'); P[i].prep = 60; P[i].lim = 2; return i; }, PI);
      await goQ(p, gi); await p.click('[data-qa=rrec]'); await p.waitForTimeout(400); await p.click('[data-qa=arplay]'); await p.click('[data-qa=rrec]');
      ok(await p.evaluate(() => !App.tts.speaking), N + 'bắt đầu nói thì giọng mẫu tắt');
      await p.waitForSelector('[data-act=check]:not([disabled])', { timeout: 6000 }); await p.waitForTimeout(300);
      ok(!!(await p.$('.qx-audio')) === mic, N + (mic ? 'có bản ghi để nghe lại' : 'không hứa có bản ghi')); await p.click('[data-act=check]'); await p.waitForTimeout(150);
      ok(!(await p.$('[data-qa=rrec]')), N + 'nộp rồi thì không còn nút ghi');
    } catch (e) { ok(false, N + 'chạy hết', e.message.slice(0, 300)); }
    ok(!errs.length, N + 'không có lỗi JS', errs); await c.close();
  };
  const admin = async () => {
    const [p, errs, c] = await open(1440, 900, false), url = (g) => BASE + 'admin.html#/soan/khoa-hoc/toeic-450/1/4/' + g;
    const at = async (g) => { await p.evaluate((u) => { location.hash = u.split('#')[1]; }, url(g)); await p.waitForTimeout(500); };
    const pg = async (g) => { await p.waitForTimeout(700); await p.waitForFunction(() => !/Đang lưu/.test(document.getElementById('st').innerText), null, { timeout: 15000 }); /* máy GitHub chậm, 700ms chưa chắc nháp đã ghi */ return p.evaluate((g) => { const d = JSON.parse(localStorage.getItem('itts-admin-draft')); return (d.data || d).COURSE_SESSIONS['toeic-450'][1].parts[4].pages[g]; }, g); };
    try {
      await p.goto(url(1)); await p.waitForSelector('.st-add', { timeout: 20000 });
      await p.click(`[data-sa=rm][data-sp*='"list"'][data-i="0"]`); let q = await pg(1); ok(JSON.stringify(q.items.map((x) => x[1])) === '[2,0,-1]', 'soạn lm: xóa một mục, đáp án các câu khác đi theo', q.items);
      await at(2); await p.click(`[data-sa=rm][data-sp*='"rows"'][data-i="0"]`); q = await pg(2); ok(q.blanks.length === 1 && q.blanks[0][0] === 'factory' && /\{\{1\}\}/.test(q.rows[0][2]), 'soạn tb: xóa một hàng, đáp án hàng còn lại giữ nguyên', q);
      await p.fill(`[data-sp*='"rows",0,0']`, '{{9}} p.m.'); await p.press(`[data-sp*='"rows",0,0']`, 'Tab'); q = await pg(2); ok(q.rows[0][0] === '{{1}} p.m.' && q.blanks[0][0] === '' && q.blanks[1][0] === 'factory', 'soạn tb: chèn chỗ trống phía trước, đáp án cũ không lệch', q);
      await at(4); await p.locator('[data-qxmap] .qx-pin').nth(1).click(); q = await pg(4).catch(() => null); ok(await p.evaluate(() => document.querySelectorAll('[data-qxmap] .qx-pin').length === 3 && document.activeElement.value === 'meeting room'), 'soạn lb: bấm số đã có thì tới ô đáp án, không đẻ số mới');
      const m = p.locator('[data-qxmap]'), pin = await m.locator('.qx-pin').nth(1).boundingBox(); await p.mouse.move(pin.x + 8, pin.y + 8); await p.mouse.down(); await p.mouse.move(pin.x + 60, pin.y + 40, { steps: 4 }); await p.mouse.up(); q = await pg(4); ok(q.pins.length === 3 && q.pins[1][0] > 52, 'soạn lb: kéo số để dời chỗ', q.pins);
      const bx = await m.boundingBox(); await m.click({ position: { x: bx.width * 0.2, y: bx.height * 0.7 } }); q = await pg(4); ok(q.pins.length === 4, 'soạn lb: bấm chỗ trống thì thêm số', q.pins);
      const codes = await p.evaluate(() => Object.keys(App.qt.EXT).map((k) => App.qt.EXT[k].code));
      for (const k of codes) { const nm = await p.evaluate((k) => App.qt.LIST.find((x) => x.code === k).name, k); /* menu ghi tên tiếng Việt, không ghi mã */ await p.locator('.st-add').first().scrollIntoViewIfNeeded(); await p.waitForTimeout(150); await p.click('.st-add'); await p.evaluate((k) => [...document.querySelectorAll('.st-menu button')].find((x) => x.textContent.trim().startsWith(k)).click(), nm); await p.waitForTimeout(250); ok((await p.textContent('.st-pageh')).includes(nm), 'soạn: thêm dạng ' + k); if (k === 'DESCRIBE_PICTURE') { await p.waitForTimeout(700); await p.reload(); await p.waitForSelector('.st-add', { timeout: 20000 }); ok(!!(await p.$('.st-pic')), 'soạn pic: tải lại trang vẫn còn chỗ chọn tranh'); } }
      /* Chọn nhiều đáp án: xóa, kéo phương án thì đáp án đi theo, không trỏ sang câu khác (01/01/2027) */
      const ms = async (a, groups) => { await pg(0); await p.evaluate(([a, groups]) => { const d = JSON.parse(localStorage.getItem('itts-admin-draft')), P = (d.data || d).COURSE_SESSIONS['toeic-450'][1].parts[4].pages; P[0] = groups ? { kind: 'cat', instr: 'x', p: 'y' } : { kind: 'ms', instr: 'x', p: 'y', opts: ['A1', 'B1', 'C1', 'D1'], a }; localStorage.setItem('itts-admin-draft', JSON.stringify(d)); }, [a, groups]); await p.goto('about:blank'); await p.goto(url(0)); await p.waitForSelector('.st-add', { timeout: 20000 }); await p.waitForTimeout(400); };
      const AP = '[data-dnd*=\'"opts"\']'; await ms([1, 3]); await p.click(AP + ' [data-sa=rmopt][data-i="0"]'); q = await pg(0); ok(JSON.stringify([q.opts, q.a]) === '[["B1","C1","D1"],[0,2]]', 'soạn ms: xóa phương án, đáp án đúng đi theo', q);
      await ms([2]); await p.click(AP + ' [data-sa=rmopt][data-i="0"]'); q = await pg(0); ok(JSON.stringify(q.a) === '[1]', 'soạn ms: một đáp án, xóa phương án khác thì vẫn là danh sách', q);
      await ms([2]); await p.click(AP + ' [data-sa=rmopt][data-i="2"]'); q = await pg(0); ok(JSON.stringify(q.a) === '[]', 'soạn ms: xóa đúng phương án là đáp án thì để trống cho người soạn chọn lại', q);
      await ms([0, 1]); await p.dragAndDrop(AP + ' [data-di="0"] .st-grip', AP + ' [data-di="2"]'); q = await pg(0); ok(JSON.stringify([q.opts, q.a]) === '[["B1","C1","A1","D1"],[0,2]]', 'soạn ms: kéo đổi chỗ, đáp án đúng đi theo', q);
      await ms(0, true); await p.click('[data-sa=addrow][data-sp*=\'"groups"\']'); q = await pg(0); ok(q.groups && q.groups.length === 1, 'soạn cat: chưa có nhóm nào thì bấm Thêm nhóm vẫn ăn', q);
    } catch (e) { ok(false, 'trình soạn chạy hết', e.message.slice(0, 300)); }
    ok(!errs.length, 'trình soạn không có lỗi JS', errs); await c.close();
  };
  await Promise.all([student(1280, 800), student(360, 740), speak(true), speak(false), admin()]);
  await b.close(); console.log(fail ? fail + ' FAILED' : 'all passed'); process.exit(fail ? 1 : 0);
})();
