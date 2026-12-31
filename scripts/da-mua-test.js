/* Form tư vấn với người ĐÃ MUA (anh 23/12/2026: đổi VSTEP ↔ APTIS, đổi đầu ra được, thiếu thời gian thì báo rõ để gia hạn) và khối "Bạn muốn thêm gì không?" ở màn khách.
   Chạy: node scripts/da-mua-test.js (máy chủ 8765). ANH=<thư mục> thì chụp ảnh từng ca */
const { chromium } = require('./chu-thuong.js').hienThu().muaThu(); const fs = require('fs');
const BASE = (process.env.BASE || 'http://localhost:8765/').replace(/index\.html.*$/, ''), PAGE = process.env.TRANG || 'index.html', ANH = process.env.ANH || '';
let bad = 0; const check = (ok, m) => { if (!ok) { bad++; console.log('  ✗ ' + m); } else console.log('  ✓ ' + m); };
(async () => {
  const b = await chromium.launch();
  const open = async (vp, own, left) => { const c = await b.newContext({ viewport: vp }), p = await c.newPage(); p.on('pageerror', (e) => check(false, 'lỗi trang: ' + e.message)); await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
    await p.addInitScript((o) => { try { if (sessionStorage.getItem('dm')) return; sessionStorage.setItem('dm', '1'); localStorage.setItem('itts-tour-off', '1'); if (o) { sessionStorage.setItem('itts-login', 'demo'); localStorage.setItem('itts-login', 'demo'); } else { sessionStorage.setItem('itts-login', ''); sessionStorage.setItem('itts-gf-step', 'res'); } } catch (e) { /* bỏ qua */ } }, own);
    await p.goto(BASE + PAGE + (own ? '' : '?khach=1')); await p.waitForFunction(() => window.App && App.goalState && App.goalLeft);
    if (own) await p.evaluate(([own, left]) => { App.demoOwnSet(own); App.account(); const D = new Date(); D.setHours(0, 0, 0, 0); App.store.get().account.items.forEach((x) => { x.months = 1; x.ext = 0; x.extD = 0; x.at = +D - (App.moDays(1) - left) * 864e5; }); App.store.save(); if (App.applyOwned) App.applyOwned();
      /* tháng lịch dài ngắn khác nhau: chỉnh tới khi hạn còn đúng số ngày */ for (let i = 0; i < 6; i++) { const L = App.account().items[0]; if (!L || (L.left === left && left > 0) || (left <= 0 && L.left <= 0)) break; App.store.get().account.items.forEach((x) => { x.at += (left - L.left) * 864e5; }); } App.store.save();
      document.querySelectorAll('.dlg-do,.dlg').forEach((x) => x.remove()); }, [own, left]);
    return p; };
  const form = async (p, S) => { await p.evaluate((S) => { App.goalState.set(Object.assign({ nowMode: 'self', whenMode: 'none', focus: 'app', hpd: 1.5, pace: 'mid' }, S), true); App.loc.hash = '#/chon-lo-trinh/' + S.exam.toLowerCase(); }, S); await p.waitForSelector('#gl-res'); await p.waitForTimeout(700); };
  const st = (p) => p.evaluate(() => { const S = App.goalState.get(), R = App.goalState.run(S), G = App.goalLeft(R), box = document.querySelector('.gl-left'); return { G, txt: box ? box.innerText : '', kn: (document.querySelector('.gl-kn') || {}).innerText || '', acts: [...document.querySelectorAll('.gl-buy .gl-acts button,.gl-buy .gl-acts a')].map((x) => x.innerText.trim()), money: (document.querySelector('.gl-buy .gl-total') || {}).innerText || '', items: R.cart.items, need: R.needMonths, days: R.needD }; });
  const goals = (p) => p.evaluate(() => JSON.parse(JSON.stringify((App.store.get().profile || {}).goals || {})));
  const snap = async (p, n) => { if (ANH) { fs.mkdirSync(ANH, { recursive: true }); await p.addStyleTag({ content: '.gl-res{position:static!important}' }); await (await p.$('.gl-res,.gx-res')).screenshot({ path: ANH + '/' + n + '.png' }); } };
  const PC = { width: 1366, height: 900 }, DT = { width: 390, height: 844 }; let x, g0, p; const KH = process.argv.includes('--khach'); /* chỉ phần khách */
  if (!KH) {

  console.log('Mua VSTEP B1, đổi qua APTIS B1');
  p = await open(PC, ['VSTEP'], 300); g0 = await goals(p); await form(p, { exam: 'APTIS', goal: 'B1', now: 'A2' }); x = await st(p); await snap(p, 'du');
  check(x.G && x.G.st === 'du' && x.G.conNgay === 300 && !x.items.length, 'còn 300 ngày: đủ, không bắt mua ' + JSON.stringify(x.G));
  check(!x.money && x.acts[0] === 'Học theo lộ trình này', 'đủ hạn: không hiện giá, nút chính là nhận lộ trình ' + x.acts);
  await p.click('[data-gq="goal"][data-gv="B2"]'); await p.waitForTimeout(300); check(JSON.stringify(await goals(p)) === JSON.stringify(g0), 'bấm thử đầu ra khác: mục tiêu thật chưa đổi');
  await p.click('[data-gq="goal"][data-gv="B1"]'); await p.waitForTimeout(300); await p.click('[data-gaccept]'); await p.waitForTimeout(700); x = await goals(p);
  check(x.APTIS && x.APTIS.v === 'B1' && /khoa-hoc/.test(await p.evaluate(() => App.loc.hash)), 'bấm nhận: mục tiêu APTIS B1, về trang Khóa học'); check(JSON.stringify(x.VSTEP) === JSON.stringify(g0.VSTEP), 'mục tiêu VSTEP cũ giữ nguyên'); await p.context().close();

  for (const [t, own, S] of [['VSTEP → APTIS', ['VSTEP'], { exam: 'APTIS', goal: 'B1', now: 'A2' }], ['APTIS → VSTEP', ['APTIS'], { exam: 'VSTEP', goal: 'B1', now: 'A2' }], ['VSTEP B1 → B2', ['VSTEP'], { exam: 'VSTEP', goal: 'B2', now: 'B1' }]]) for (const left of [30, 3]) {
    console.log(t + ', còn ' + left + ' ngày'); p = await open(left === 3 ? DT : PC, own, left); await form(p, S); x = await st(p); await snap(p, 'thieu-' + S.exam + S.goal + '-' + left);
    check(x.G && x.G.st === 'thieu' && x.G.thieuNgay === x.G.canNgay - left && x.G.thang === x.need, 'báo thiếu đúng số ngày, số tháng khớp thanh học phí ' + JSON.stringify(x.G) + ' ' + x.need);
    check(x.txt.includes('còn ' + left + ' ngày') && x.kn.includes('gia hạn ' + x.G.thang + ' tháng') && /^Gia hạn \d+ tháng$/.test(x.acts[0]) && x.acts[1] === 'Học luôn, chưa gia hạn', 'câu báo và hai nút: ' + x.acts);
    if (x.G.gio) { await p.click('.gl-left [data-gq="hpd"]'); await p.waitForTimeout(400); const y = await st(p); check(y.G.st === 'du', 'bấm học nhiều giờ hơn thì đủ hạn'); }
    await p.context().close(); }

  console.log('Mời học tiếp lên B2: nhận thì mục tiêu đổi'); p = await open(PC, ['VSTEP'], 30); await p.evaluate(() => { const pf = App.store.get().profile; pf.goals = Object.assign(pf.goals || {}, { VSTEP: { v: 'B1', by: 'self' } }); App.store.save(); }); await form(p, { exam: 'VSTEP', goal: 'B2', now: 'B1' }); await p.click('[data-gaccept]'); await p.waitForTimeout(500); check((await goals(p)).VSTEP.v === 'B2', 'mục tiêu B1 thành B2 sau khi nhận'); await p.context().close();

  /* Đi từ thanh ghim trên trang Khóa học (form mở ngay trong trang), không vào thẳng địa chỉ form */
  for (const vp of [PC, DT]) { console.log('Từ thanh Khóa học, VSTEP B1 đổi qua APTIS B1, ' + vp.width + 'px'); p = await open(vp, ['VSTEP'], 120);
    await p.evaluate(() => { const A = App, s = A.store.get(), pf = s.profile; s.goalX = null; pf.goals = { VSTEP: { v: 'B1', by: 'self' } }; pf.starts = { VSTEP: 'vstep-b1ft' }; delete pf.examDate; s.lessons = {}; A.sessionsOf('vstep-b1ft').slice(0, 5).forEach((x) => { A.store.lesson(x.id).done = true; }); s.lastLesson = A.sessionsOf('vstep-b1ft')[4].id; A.setFocus('VSTEP'); A.loc.hash = '#/khoa-hoc'; });
    await p.waitForSelector('.gn-note [data-gaex]'); await p.waitForTimeout(500); await p.click('.gn-note [data-gaex]'); await p.waitForSelector('[data-gq="exam"][data-gv="APTIS"]'); await p.waitForTimeout(400);
    check(await p.evaluate(() => App.goalState.get().whenMode) === 'none', 'chưa chọn ngày thi thì không tự đoán');
    for (const [q, v] of [['exam', 'APTIS'], ['goal', 'B1'], ['now', 'A2']]) { await p.click(`[data-gq="${q}"][data-gv="${v}"]`); await p.waitForTimeout(400); }
    x = await st(p); check(x.G && x.G.st === 'du', 'còn 120 ngày: đủ cho APTIS B1 tốc độ bình thường ' + JSON.stringify(x.G)); await p.click('[data-gaccept]'); await p.waitForTimeout(900);
    x = await p.evaluate(() => ({ form: !!document.querySelector('.gl-qs'), bar: !!document.querySelector('.gn-note [data-gaex]'), hoi: !!document.querySelector('.st-ask'), the: [...document.querySelectorAll('.g-own1')].map((e) => e.innerText.replace(/\s+/g, ' ').slice(0, 160)) }));
    check(!x.form && x.bar, 'nhận xong thì về các thẻ khóa, thanh còn đó'); check(!x.hoi, 'vừa trả lời trình độ thì không hỏi lại chặng bắt đầu'); check(/^APTIS/.test(x.the[0]) && /A2 → B1/.test(x.the[0]), 'APTIS đứng đầu, đúng chặng A2 → B1: ' + x.the[0]); check(/^VSTEP/.test(x.the[1] || '') && /5\/27/.test(x.the[1]), 'thẻ VSTEP vẫn ở chỗ đang học: ' + x.the[1]); await p.context().close(); }

  /* Ngày thi theo từng kỳ thi; thiếu hạn mà học luôn thì thẻ khóa vẫn nhắc */
  { console.log('Ngày thi VSTEP không theo sang APTIS, học luôn khi thiếu hạn'); p = await open(PC, ['VSTEP'], 21); const ngay = await p.evaluate(() => { const A = App, pf = A.store.get().profile, d = new Date(Date.now() + 18 * 864e5); pf.examDate = A.dayKey(d); pf.examDates = {}; /* tài khoản mẫu có sẵn ngày thi APTIS: ca này là người chưa có */ pf.goals = { VSTEP: { v: 'B1', by: 'self' } }; pf.starts = { VSTEP: 'vstep-b1' }; A.setFocus('VSTEP'); A.loc.hash = '#/khoa-hoc'; return pf.examDate; });
    const di = async (L) => { await p.waitForSelector('.gn-note [data-gaex]'); await p.evaluate(() => scrollTo(0, 500)); await p.waitForTimeout(500); await p.click('.gn-note [data-gaex]'); await p.waitForTimeout(500); for (const [q, v] of L) { await p.click(`[data-gq="${q}"][data-gv="${v}"]`); await p.waitForTimeout(400); } };
    await di([['exam', 'APTIS'], ['goal', 'B2'], ['now', 'A2']]); check(await p.evaluate(() => App.goalState.get().whenMode) === 'none', 'bấm APTIS: câu ngày thi về Chưa có lịch'); x = await st(p); check(x.G.st === 'thieu' && /gia hạn \d+ tháng/i.test(x.kn + x.acts), 'báo thiếu: ' + x.txt); const con = x.G.canNgay;
    await p.click('[data-gq="whenPick"][data-gv="1"], [data-gq="whenPick"][data-gv="4"]').catch(() => {}); await p.waitForTimeout(400); x = await st(p); check(!x.G.tre || /hết trước ngày thi/.test(x.txt), 'hạn hết trước ngày thi thì nói thẳng: ' + x.txt); await p.click('[data-gq="whenPick"][data-gv="none"]'); await p.waitForTimeout(400);
    await p.goBack(); await p.waitForTimeout(500); await di([]); x = await p.evaluate(() => { const S = App.goalState.get(); return [S.exam, S.goal, S.now].join(' '); }); check(x === 'APTIS B2 A2', 'thoát giữa chừng, mở lại còn nguyên lựa chọn: ' + x);
    await p.click('[data-gaccept]'); await p.waitForTimeout(450); x = await p.evaluate(() => { const t = document.querySelector('.tpop'); return t ? [t.getBoundingClientRect().top, innerHeight] : null; }); check(x && x[0] > x[1] * 0.7, 'thông báo nằm phía dưới, không che đầu thẻ khóa: ' + x); x = await p.evaluate(() => scrollY); check(x < 5, 'nhận xong đứng ở đầu trang, thấy thẻ khóa mới: ' + x);
    await p.waitForTimeout(450); x = await p.evaluate(() => ({ d: App.store.get().profile.examDate, t: (document.querySelector('.g-own1 .g-own-sh') || {}).innerText || '' })); check(!x.d, 'nhận APTIS: không mang ngày thi VSTEP sang'); check(x.t.includes(con + ' ngày'), 'thẻ APTIS nhắc hạn không đủ: ' + x.t);
    await di([['exam', 'VSTEP'], ['goal', 'B1'], ['now', 'A2']]); await p.click('[data-gaccept]'); await p.waitForTimeout(900); check(await p.evaluate(() => App.store.get().profile.examDate) === ngay, 'đổi lại VSTEP: ngày thi cũ còn nguyên'); await p.context().close(); }

  console.log('Hết hạn'); p = await open(PC, ['VSTEP'], 0); await form(p, { exam: 'VSTEP', goal: 'B1', now: 'A2' }); x = await st(p); await snap(p, 'het');
  check(x.G && x.G.st === 'het' && /hết hạn/.test(x.txt) && /^Gia hạn/.test(x.acts[0]) && !x.acts.some((a) => /Học luôn|Nhận/.test(a)), 'nói hết hạn, chỉ có gia hạn: ' + x.acts); await p.context().close();

  for (const [own, S] of [[['VSTEP'], { exam: 'TOEIC', goal: '450', now: '0' }], [['TOEIC'], { exam: 'VSTEP', goal: 'B1', now: 'A2' }]]) { console.log('Có ' + own + ', chọn ' + S.exam); p = await open(PC, own, 300); await form(p, S); x = await st(p); await snap(p, 'khac-' + S.exam);
    check(x.G && x.G.st === 'khac' && /mua riêng/.test(x.txt) && /^Mua khóa/.test(x.acts[0]) && x.items.length > 0, 'nói mua riêng, dẫn tới học phí: ' + x.txt + ' | ' + x.acts); await p.context().close(); }

  }
  for (const vp of [PC, DT]) { console.log('Khách, ' + vp.width + 'px: giá app, lối sang Mentor'); p = await open(vp, null);
    await p.evaluate(() => { App.goalState.set({ exam: 'VSTEP', goal: 'B1', now: 'A2', nowMode: 'self', whenMode: 'range', when: 26, hpd: 1.5, focus: 'app', gf: { goal: 1, when: 1, now: 1, hpd: 1 } }); App.loc.hash = '#/tu-van'; }); await p.waitForSelector('.gx-res'); await p.waitForTimeout(500);
    /* Tư vấn chỉ nói lộ trình, giá app (anh chọn 30/12/2026: "Giữ hai phần, chia rõ việc"): không chọn Mentor ở đây, chỉ có lối sang khối Mentor, Giáo viên ở Học phí */
    check(!(await p.$('[data-gadd],[data-gmode],.k1')), 'Tư vấn không còn khối chọn Mentor'); const v = await p.evaluate(() => { const m = +document.querySelector('[data-gxbuy]').dataset.gxbuy; return { tien: document.querySelector('.gx-res .tv-gia').textContent, want: App.money(App.monthPlan(m, 'VSTEP').price) }; }); await snap(p, 'khach-' + vp.width);
    check(v.tien.replace(/\u00a0/g, ' ').includes(v.want), 'giá cạnh nút là đúng học phí app: ' + v.want); check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'không tràn ngang');
    await p.click('[data-tvday]'); await p.waitForTimeout(700); check(await p.evaluate(() => { const o = document.querySelector('[data-tour-at="mentor-giao-vien"]'), r = o && o.getBoundingClientRect(); return !!r && r.top > 0 && r.top < innerHeight / 2; }), 'Xem Mentor và Giáo viên 1-1: tới đúng khối ở Học phí'); await p.goBack(); await p.waitForSelector('.gx-res');
    await p.click('[data-gxbuy]'); await p.waitForTimeout(800); const c = await p.evaluate(() => JSON.parse(sessionStorage.getItem('itts-checkout') || '{}')); check(c.items && c.items.length && !c.mentor, 'đăng ký, thanh toán chỉ có gói app: ' + JSON.stringify(c)); await p.context().close(); }
  await b.close(); console.log(bad ? 'CÒN ' + bad + ' LỖI' : 'ĐẠT'); process.exit(bad ? 1 : 0);
})();
