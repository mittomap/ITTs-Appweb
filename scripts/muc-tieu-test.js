/* Mục tiêu, giờ học mỗi ngày trả lời ở trang chọn lộ trình phải đi theo vào Hồ sơ, Lộ trình, dự đoán đậu, nhóm đề (A.targetField, A.testGroups ở views/pages.js; toProfile ở views/goal.js).
   Chạy: python3 scripts/may-chu.py & node scripts/muc-tieu-test.js (~15 giây) */
const { chromium } = require('./chu-thuong.js').hienThu().muaThu();
const URL0 = `http://127.0.0.1:${process.env.PORT || 8765}/index.html`, DAY = 864e5;
const item = (cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - DAY, months: 6, price: 1, paid: 1 });
let bad = 0;
const check = (ok, name, info) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : '  ·  ' + JSON.stringify(info)}`); };

(async () => {
  const b = await chromium.launch();
  const open = async (who, cids, extra) => {
    const c = await b.newContext({ viewport: { width: 1280, height: 850 } }), p = await c.newPage(); await p.route(/script\.google/, (r) => r.abort()); /* máy chủ Google chậm thì trang không báo nạp xong */
    p.on('pageerror', (e) => check(false, 'lỗi trang', e.message));
    await p.goto(URL0); await p.waitForFunction(() => window.App && window.App.store); /* trang nạp lần đầu để có localStorage, rồi đặt học viên giả */
    await p.evaluate(([who, items, extra]) => {
      localStorage.clear(); sessionStorage.setItem('itts-login', who);
      if (who) { localStorage.setItem('itts-accounts', JSON.stringify([{ id: who, name: 'Lan', phone: '0900000001', pass: '12345' }])); localStorage.setItem('itts-app-v1~u' + who, JSON.stringify(Object.assign({ ownedCourses: items.map((x) => x.cid), account: { v2: 1, v3: 1, items } }, extra))); }
    }, [who, cids.map(item), extra || {}]);
    await p.reload(); await p.waitForFunction(() => window.App && window.App.store);
    p.to = async (h) => { await p.goto(URL0 + '#/tro-giup'); await p.waitForFunction(() => window.App && window.App.store); await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(350); };
    p.st = () => p.evaluate(() => ({ cur: App.targetField().exam, val: App.targetField().val, V: App.targetField('VSTEP').val, A: App.targetField('APTIS').val, T: App.targetField('TOEIC').val, odds: App.passOdds().tg, mins: (App.planMins ? App.planMins() : null), grp: App.testGroups(App.PRACTICE.filter((t) => App.examOf(t) === 'VSTEP'), 'VSTEP').map((g) => g.id).join() }));
    p.tap = async (q, v) => { await p.click(`[data-gq="${q}"][data-gv="${v}"]`); await p.waitForTimeout(150); };
    p.hpd = async (h) => { await p.click(`[data-gq="hpd"][data-gv="${h}"]`); await p.waitForTimeout(150); };
    /* Từ 23/12/2026 đổi mục tiêu chỉ áp dụng khi trả lời xong và bấm nút nhận ở kết quả */
    p.nhan = async () => { for (let i = 0; i < 8 && !(await p.$('[data-gaccept]')); i++) { const m = await p.evaluate(() => { const h = [...document.querySelectorAll('[data-gq]')].map((e) => e.dataset.gq), q = [...new Set(h)].find((k) => !document.querySelector(`[data-gq="${k}"][aria-checked="true"]`)); if (!q) return ''; document.querySelector(`[data-gq="${q}"]`).click(); return q; }); if (!m) break; await p.waitForTimeout(200); }
      await p.click('[data-gaccept]', { timeout: 4000 }).catch(() => {}); await p.waitForTimeout(250); };
    return p;
  };
  const jobs = [
    async () => { const p = await open('p1', ['vstep-b1']); let s = await p.st(); check(s.val === 'B1' && s.odds === 'B1' && s.mins === 90, 'mua B1, chưa chọn gì: đích B1, 60 phút', s);
      await p.to('#/chon-lo-trinh'); s = await p.st(); check(s.val === 'B1' && s.mins === 90, 'chỉ mở trang chọn lộ trình: không đổi gì', s);
      await p.tap('goal', 'B2'); await p.hpd(2); await p.nhan(); s = await p.st(); check(s.val === 'B2' && s.odds === 'B2' && s.mins === 120, 'bấm B2, 2 giờ: Hồ sơ, Lộ trình, dự đoán đậu theo', s);
      await p.to('#/ho-so'); await p.click('[data-act="pfedit"]'); await p.selectOption('#f-target', 'B1'); s = await p.st(); check(s.val === 'B1', 'Hồ sơ đổi về B1', s);
      await p.to('#/chon-lo-trinh'); check(await p.evaluate(() => document.querySelector('[data-gq="goal"][data-gv="B1"]').getAttribute('aria-checked') === 'true'), 'trang chọn lộ trình theo mục tiêu mới ở Hồ sơ');
      await p.tap('goal', 'B2'); await p.nhan(); s = await p.st(); check(s.val === 'B2', 'chọn lại B2 sau khi tự chọn: lần sau cùng được tính', s); await p.to('#/chon-lo-trinh');
      const gv = () => p.evaluate(() => (document.querySelector('[data-gq="goal"][aria-checked="true"]') || {}).dataset.gv); const coB1 = () => p.locator('[data-gq="now"][data-gv="B1"]').count(); await p.tap('goal', 'B2'); const c1 = await coB1(); await p.tap('goal', 'B1'); const c2 = await coB1(), g2 = await gv(); check(c1 === 1 && c2 === 0 && g2 === 'B1', 'chỉ hỏi trình độ thấp hơn đầu ra: cần B2 thì có mức B1, cần B1 thì không', { c1, c2, g2 }); },
    /* Bài kiểm tra trình độ làm ngay trong trang: bấm Dùng kết quả này thì trình độ tự điền (23/12/2026: nút từng không ăn vì gọi sai tên biến) */
    async () => { const p = await open('p1b', ['vstep-b1']); await p.to('#/chon-lo-trinh/vstep'); await p.tap('goal', 'B2'); await p.click('.gl-testc'); await p.waitForSelector('[data-gt="0"]', { state: 'attached' });
      for (let i = 0; i < 30 && await p.$(`[data-gt="${i}"]`); i++) { await p.evaluate((i) => document.querySelector(`[data-gt="${i}"][data-gtv="0"]`).click(), i); await p.waitForTimeout(80); } await p.evaluate(() => document.querySelector('[data-gtdone]').click()); await p.waitForTimeout(200); await p.evaluate(() => document.querySelector('[data-gtuse]').click()); await p.waitForTimeout(300);
      const r = await p.evaluate(() => ({ t: App.goalState.get().tested, kq: !!document.querySelector('.gl-paces'), the: /Kết quả:/.test(document.querySelector('.gl-qs').innerText) })); check(r.t && r.kq && r.the, 'bài kiểm tra trình độ: dùng kết quả thì tự điền trình độ, hiện lộ trình', r); },
    async () => { const p = await open('p2', ['vstep-b2', 'aptis-b1ft']); await p.to('#/chon-lo-trinh/aptis'); await p.tap('goal', 'B1'); const s = await p.st(); check(s.V === 'B2' && s.A === 'B1', 'VSTEP B2 + APTIS B1: chọn APTIS không kéo VSTEP xuống', s);
      await p.to('#/ho-so'); await p.click('[data-act="pfedit"]'); await p.selectOption('[data-f="target:APTIS"]', 'B2'); check(!(await p.$('[data-f="target:VSTEP"] option[value="C1"]')), 'Hồ sơ: không mời chọn C1 khi chưa bán'); await p.evaluate(() => { const g = App.store.get().profile; g.goals = Object.assign({}, g.goals, { VSTEP: { v: 'C1', by: 'me' } }); App.store.save(); }); const t = await p.st(); check(t.V === 'C1' && t.A === 'B2', 'Hồ sơ: mỗi kỳ thi một ô mục tiêu, mục tiêu C1 đặt từ trước vẫn giữ', t);
      await p.to('#/chon-lo-trinh/vstep'); check(await p.evaluate(() => (document.querySelector('[data-gq="goal"][aria-checked="true"]') || {}).dataset.gv === 'B2'), 'đích C1 chưa bán: trang chọn lộ trình chọn sẵn mức cao nhất đang bán'); },
    async () => { const p = await open('p3', ['vstep-a2']); const s = await p.st(); const coA2 = await p.evaluate(() => App.PRACTICE.some((t) => App.examOf(t) === 'VSTEP' && /^A2/.test(t.level || ''))); /* kho đề OLMS (28/12/2026) chưa có đề VSTEP A2 */ check(s.val === 'B1' && (coA2 ? /^A2,B1/ : /^B1/).test(s.grp), 'chỉ mua chặng A2: đề hợp trình độ lên đầu, đích B1', s);
      const k = await p.evaluate(() => { const st = App.store.get(); st.profile.examDate = App.dayKey(new Date(Date.now() + 60 * 864e5)); App.store.save(); location.hash = '#/lo-trinh'; return new Promise((r) => setTimeout(() => r(document.body.textContent), 500)); }); if (coA2) check(/Short dialogues|Short text|Notices/.test(k), 'chặng A2: lộ trình có đề A2', k.slice(0, 200)); },
    async () => { const p = await open('p4', ['toeic-450']); let s = await p.st(); check(s.cur === 'TOEIC' && s.val === '450', 'chỉ TOEIC: mục tiêu là mức điểm', s); await p.to('#/chon-lo-trinh'); const g0 = await p.evaluate(() => [...document.querySelectorAll('[data-gq].on, [data-gq][aria-pressed="true"], [data-gq][aria-checked="true"]')].map((e) => e.dataset.gq + '=' + e.dataset.gv).join(' ')); check(/exam=TOEIC/.test(g0) && /goal=450/.test(g0) && !/goal=B2/.test(g0), 'chỉ TOEIC: trang Tư vấn mở sẵn TOEIC 450, không VSTEP B2', g0);  await p.to('#/chon-lo-trinh/toeic'); await p.tap('goal', '650'); await p.nhan(); s = await p.st(); check(s.val === '650', 'TOEIC chọn 650', s);
      await p.to('#/tien-do'); const t = await p.evaluate(() => document.querySelector('main, #app').innerText); check(!/Thi thử TOEIC|tỷ lệ đậu/.test(t), 'TOEIC: Tiến độ không mời làm đề thi thử chưa có'); },
    async () => { const p = await open('p7', ['vstep-b1', 'toeic-450'], { account: { v2: 1, v3: 1, items: [Object.assign(item('vstep-b1'), { at: Date.now() - 400 * DAY }), item('toeic-450')] } }); const s = await p.st(); check(s.cur === 'TOEIC' && s.val === '450', 'VSTEP hết hạn, TOEIC còn hạn: Hồ sơ theo TOEIC', s); },
    async () => { const p = await open('p5', []); await p.to('#/chon-lo-trinh/aptis'); await p.tap('goal', 'B1'); const s = await p.st(); check(s.cur === 'APTIS' && s.val === 'B1', 'chưa mua, chọn APTIS B1: Hồ sơ theo APTIS', s); },
    async () => { const p = await open('p6', ['vstep-b1', 'vstep-b2'], { profile: { goals: { VSTEP: { v: 'B1', by: 'ask' } } } }); const s = await p.st(); check(s.val === 'B2', 'từng chọn B1 rồi sở hữu B2: đích B2', s); },
    async () => { const p = await open('', []); await p.to('#/chon-lo-trinh/vstep'); await p.tap('goal', 'B2'); await p.hpd(3);
      await p.evaluate(() => { App.auth.signup({ name: 'Nguyen Lan', phone: '0911111111', pass: '12345' }); }); await p.waitForTimeout(1500); const s = await p.st(), g = await p.evaluate(() => !App.auth.guest && !localStorage.getItem('itts-goal~khach')); check(g && s.val === 'B2' && s.mins === 180, 'khách trả lời rồi tạo tài khoản: câu trả lời đi theo, máy không giữ lại cho người khác', { g, s }); },
    /* Khóa nhịp nhanh cũ (altOf, không nằm trong PATHS): số tháng mua cộng sau hạn đang có, học được chặng gốc (lớp Cấp tốc có bài trên app từ 29/12/2026 vẫn giữ quyền này) */
    async () => { const p = await open('p9', ['vstep-b1ct']); const s = await p.evaluate(() => { const P = (App.monthPlan ? App.monthPlan(3, 'VSTEP') : null) || { mo: true, bundle: true, price: 1, months: 3 }, Q = App.bundleQuote(P, 'VSTEP'); return { from: Q.from.map((x) => x.cid), open: App.sessionOpen('vstep-b1', App.sessionsOf('vstep-b1')[4].id), b2: App.sessionOpen('vstep-b2', App.sessionsOf('vstep-b2')[4].id) }; });
      check(s.from.join() === 'vstep-b1ct' && s.open && !s.b2, 'khóa nhịp nhanh cũ: tính hạn đang có, học được chặng gốc, không mở chặng khác', s);
      await p.to('#/khoa-hoc/vstep-b2ft/buoi-2'); await p.waitForFunction(() => !/Đang mở bài học/.test(document.getElementById('view').innerText)).catch(() => 0); const t = await p.evaluate(() => document.getElementById('view').innerText); check(/chưa có trong gói/.test(t) && !/học thử/.test(t), 'đang học chặng khác: không gọi là học thử', t.slice(0, 200)); },
    async () => { const p = await open('p10', []); const s = await p.evaluate(() => App.goalRun({ exam: 'VSTEP', goal: 'B2', now: 'A2', hpd: 1, pace: 'fast' }).courses.filter((c) => !c.content).map((c) => c.id)); check(!s.length, 'chặng đã đủ bài không ghi sắp mở', s);
      await p.to('#/khoa-hoc/vstep-b1'); const t = await p.evaluate(() => document.getElementById('view').innerText); check(!/490\.000|Mua khóa/.test(t) && /Chọn lộ trình/.test(t), 'trang chặng: giá theo tháng, không còn giá khóa lẻ', t.slice(0, 500)); },
    async () => { const p = await open('p11', ['vstep-b1ct']); await p.to('#/thanh-toan/vstep-b1ct'); await p.waitForTimeout(500); const don = await p.evaluate(() => (document.body.innerText.match(/hạn mới (\d\d\/\d\d\/\d{4})/) || [])[1]);
      await p.fill('#co-name', 'Lan Test'); await p.fill('#co-phone', '0900000001'); await p.fill('#co-email', 'lan@example.com'); await require('./tra-tien-gia')(p);
      const xong = await p.evaluate(() => (document.body.innerText.match(/dùng đến (\d\d\/\d\d\/\d{4})/) || [])[1]), tk = await p.evaluate(() => App.fmtDate(App.account().items.find((x) => x.bundle === 'VSTEP').end)); check(don && don === xong && don === tk, 'mua thêm từ khóa nhịp nhanh cũ: đơn, màn hoàn tất, tài khoản cùng một hạn', { don, xong, tk }); },
  ];
  const chay = async () => { while (jobs.length) await jobs.shift()().catch((e) => check(false, 'kịch bản dừng', e.message)); }; await Promise.all([chay(), chay(), chay(), chay()]); /* 4 việc một lúc: mở cả 12 trang cùng lúc thì máy yếu quá giờ */
  await b.close(); console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
})();
