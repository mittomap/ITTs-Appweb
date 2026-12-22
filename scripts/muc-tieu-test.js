/* Mục tiêu, giờ học mỗi ngày trả lời ở trang chọn lộ trình phải đi theo vào Hồ sơ, Lộ trình, dự đoán đậu, nhóm đề (A.targetField, A.testGroups ở views/pages.js; toProfile ở views/goal.js).
   Chạy: python3 -m http.server 8765 & node scripts/muc-tieu-test.js (~15 giây) */
const { chromium } = require('playwright');
const URL0 = `http://127.0.0.1:${process.env.PORT || 8765}/index.html`, DAY = 864e5;
const item = (cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - DAY, months: 6, price: 1, paid: 1 });
let bad = 0;
const check = (ok, name, info) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : '  ·  ' + JSON.stringify(info)}`); };

(async () => {
  const b = await chromium.launch();
  const open = async (who, cids, extra) => {
    const c = await b.newContext({ viewport: { width: 1280, height: 850 } }), p = await c.newPage();
    p.on('pageerror', (e) => check(false, 'lỗi trang', e.message));
    await p.goto(URL0); /* trang nạp lần đầu để có localStorage, rồi đặt học viên giả */
    await p.evaluate(([who, items, extra]) => {
      localStorage.clear(); sessionStorage.setItem('itts-login', who);
      if (who) { localStorage.setItem('itts-accounts', JSON.stringify([{ id: who, name: 'Lan', phone: '0900000001', pass: '12345' }])); localStorage.setItem('itts-app-v1~u' + who, JSON.stringify(Object.assign({ ownedCourses: items.map((x) => x.cid), account: { v2: 1, v3: 1, items } }, extra))); }
    }, [who, cids.map(item), extra || {}]);
    await p.reload();
    p.to = async (h) => { await p.goto(URL0 + '#/tro-giup'); await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(350); };
    p.st = () => p.evaluate(() => ({ cur: App.targetField().exam, val: App.targetField().val, V: App.targetField('VSTEP').val, A: App.targetField('APTIS').val, T: App.targetField('TOEIC').val, odds: App.passOdds().tg, mins: (App.store.get().plan || { mins: 60 }).mins, grp: App.testGroups(App.PRACTICE.filter((t) => App.examOf(t) === 'VSTEP'), 'VSTEP').map((g) => g.id).join() }));
    p.tap = async (q, v) => { await p.click(`[data-gq="${q}"][data-gv="${v}"]`); await p.waitForTimeout(150); };
    p.hpd = async (h) => { await p.evaluate((h) => { const r = document.querySelector('[data-gr="hpd"]'); r.value = r.dataset.stops.split(',').map(Number).indexOf(h); r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); }, h); await p.waitForTimeout(150); };
    return p;
  };
  const jobs = [
    async () => { const p = await open('p1', ['vstep-b1']); let s = await p.st(); check(s.val === 'B1' && s.odds === 'B1' && s.mins === 60, 'mua B1, chưa chọn gì: đích B1, 60 phút', s);
      await p.to('#/chon-lo-trinh'); s = await p.st(); check(s.val === 'B1' && s.mins === 60, 'chỉ mở trang chọn lộ trình: không đổi gì', s);
      await p.tap('goal', 'B2'); await p.hpd(2); s = await p.st(); check(s.val === 'B2' && s.odds === 'B2' && s.mins === 120, 'bấm B2, 2 giờ: Hồ sơ, Lộ trình, dự đoán đậu theo', s);
      await p.to('#/ho-so'); await p.click('[data-act="pfedit"]'); await p.selectOption('#f-target', 'B1'); s = await p.st(); check(s.val === 'B1', 'Hồ sơ đổi về B1', s);
      await p.to('#/chon-lo-trinh'); check(await p.evaluate(() => document.querySelector('[data-gq="goal"][data-gv="B1"]').getAttribute('aria-checked') === 'true'), 'trang chọn lộ trình theo mục tiêu mới ở Hồ sơ');
      await p.tap('goal', 'B2'); s = await p.st(); check(s.val === 'B2', 'chọn lại B2 sau khi tự chọn: lần sau cùng được tính', s); },
    async () => { const p = await open('p2', ['vstep-b2', 'aptis-b1ft']); await p.to('#/chon-lo-trinh/aptis'); await p.tap('goal', 'B1'); const s = await p.st(); check(s.V === 'B2' && s.A === 'B1', 'VSTEP B2 + APTIS B1: chọn APTIS không kéo VSTEP xuống', s);
      await p.to('#/ho-so'); await p.click('[data-act="pfedit"]'); await p.selectOption('[data-f="target:APTIS"]', 'B2'); await p.selectOption('[data-f="target:VSTEP"]', 'C1'); const t = await p.st(); check(t.V === 'C1' && t.A === 'B2', 'Hồ sơ: mỗi kỳ thi một ô mục tiêu', t);
      await p.to('#/chon-lo-trinh/vstep'); check(await p.evaluate(() => (document.querySelector('[data-gq="goal"][aria-checked="true"]') || {}).dataset.gv === 'B2'), 'đích C1 chưa bán: trang chọn lộ trình chọn sẵn mức cao nhất đang bán'); },
    async () => { const p = await open('p3', ['vstep-a2']); const s = await p.st(); check(s.val === 'B1' && /^A2,B1/.test(s.grp), 'chỉ mua chặng A2: đề A2 lên đầu, đích B1', s);
      const k = await p.evaluate(() => { const st = App.store.get(); st.profile.examDate = App.dayKey(new Date(Date.now() + 60 * 864e5)); App.store.save(); location.hash = '#/lo-trinh'; return new Promise((r) => setTimeout(() => r(document.body.innerText), 500)); }); check(/Short dialogues|Short text|Notices/.test(k), 'chặng A2: lộ trình có đề A2', k.slice(0, 200)); },
    async () => { const p = await open('p4', ['toeic-450']); let s = await p.st(); check(s.cur === 'TOEIC' && s.val === '450', 'chỉ TOEIC: mục tiêu là mức điểm', s); await p.to('#/chon-lo-trinh/toeic'); await p.tap('goal', '650'); s = await p.st(); check(s.val === '650', 'TOEIC chọn 650', s);
      await p.to('#/tien-do'); const t = await p.evaluate(() => document.querySelector('main, #app').innerText); check(!/Thi thử TOEIC|Mở Luyện tập|tỷ lệ đậu/.test(t), 'TOEIC: Tiến độ không mời làm đề chưa có'); },
    async () => { const p = await open('p7', ['vstep-b1', 'toeic-450'], { account: { v2: 1, v3: 1, items: [Object.assign(item('vstep-b1'), { at: Date.now() - 400 * DAY }), item('toeic-450')] } }); const s = await p.st(); check(s.cur === 'TOEIC' && s.val === '450', 'VSTEP hết hạn, TOEIC còn hạn: Hồ sơ theo TOEIC', s); },
    async () => { const p = await open('p5', []); await p.to('#/chon-lo-trinh/aptis'); await p.tap('goal', 'B1'); const s = await p.st(); check(s.cur === 'APTIS' && s.val === 'B1', 'chưa mua, chọn APTIS B1: Hồ sơ theo APTIS', s); },
    async () => { const p = await open('p6', ['vstep-b1', 'vstep-b2'], { profile: { goals: { VSTEP: { v: 'B1', by: 'ask' } } } }); const s = await p.st(); check(s.val === 'B2', 'từng chọn B1 rồi sở hữu B2: đích B2', s); },
    async () => { const p = await open('', []); await p.to('#/chon-lo-trinh/vstep'); await p.tap('goal', 'B2'); await p.hpd(3);
      await p.evaluate(() => { App.auth.signup({ name: 'Nguyen Lan', phone: '0911111111', pass: '12345' }); }); await p.waitForTimeout(1500); const s = await p.st(), g = await p.evaluate(() => !App.auth.guest && !localStorage.getItem('itts-goal~khach')); check(g && s.val === 'B2' && s.mins === 180, 'khách trả lời rồi tạo tài khoản: câu trả lời đi theo, máy không giữ lại cho người khác', { g, s }); }
  ];
  await Promise.all(jobs.map((f) => f().catch((e) => check(false, 'kịch bản dừng', e.message))));
  await b.close(); console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
})();
