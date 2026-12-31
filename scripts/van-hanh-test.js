/* Chuyện chạy đúng mà ngoài đời không ổn, bắt được khi đóng vai người dùng thật (docs/14). Mỗi bài giữ một chỗ đã sửa để không tái phát:
   chặng bắt đầu, mục tiêu sau khi mua, buổi chia theo giờ học, hạn học TOEIC, suất tài trợ mở ở máy khác, chế độ Đang bán thật, trang Sẵn sàng mở bán.
   Chạy: python3 scripts/may-chu.py & node scripts/van-hanh-test.js  (~30 giây; máy chủ giả, smoke-test.js tự gọi) */
const { chromium } = require('./chu-thuong.js').hienThu().muaThu(), may = require('./may-chu-gia')();
const O = process.env.ORIGIN || 'http://localhost:8765/', U = O + 'index.html';
let fail = 0; const check = (c, m, i) => { console.log((c ? 'ok   ' : 'FAIL ') + m + (c || i === undefined ? '' : '  ·  ' + JSON.stringify(i))); if (!c) fail++; };

(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] }), errs = [];
  /* Một máy: guest hoặc tài khoản tự tạo; sale: bật Đang bán thật (sửa settings lúc tải trang) */
  const box = async (o = {}) => { const c = await b.newContext({ viewport: { width: o.w || 390, height: 800 } });
    await c.addInitScript((o) => { if (location.protocol === 'about:') return; if (!sessionStorage.getItem('__i')) { sessionStorage.setItem('__i', '1'); sessionStorage.setItem('itts-login', o.who || ''); if (o.who) localStorage.setItem('itts-login', o.who); if (o.acc) localStorage.setItem('itts-accounts', JSON.stringify([o.acc])); } }, o);
    await may.noi(c); const p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message)); return p; };
  const di = async (p, h) => { await p.goto('about:blank'); await p.goto(U + h); await p.waitForFunction(() => window.App && document.getElementById('view')); await p.waitForTimeout(500); };
  const ACC = { id: 'u1', name: 'Lê Thu Trâm', phone: '0912000111', pw: 'x1' };

  const hoc = async () => {
    const p = await box({ who: 'u1', acc: ACC }); await di(p, '#/');
    const mua = (ex, goal, now, hpd) => p.evaluate(([ex, goal, now, hpd]) => { const A = App, st = A.store.get(); st.account = { v2: 1, v3: 1, items: [] }; st.profile.starts = null; st.profile.goals = null; st.lessons = {}; A.COURSES.forEach((c) => { c.owned = false; });
      A.goalState.set({ exam: ex, goal, now, nowMode: 'self', hpd, whenMode: 'date', date: A.dayKey(new Date(Date.now() + 150 * 864e5)) }); st.plan = { mins: hpd * 60 };
      const cid = A.startFrom(ex); A.pathOf(ex).forEach((id) => { st.account.items.push({ name: id, cid: id, kind: 'Khóa học', at: Date.now(), months: 6, bundle: ex, price: 1, paid: 1 }); A.findCourse(id).owned = true; });
      st.ownedCourses = A.pathOf(ex); A.setFocus(ex); A.startAdopt(ex, cid); st.profile.examDate = A.dayKey(new Date(Date.now() + 150 * 864e5)); A.store.save();
      return { cid, my: A.myCourse(), goal: A.targetField(ex).val, legs: A.goalLegs(ex).L.map((x) => x.id) }; }, [ex, goal, now, hpd]);
    let r = await mua('VSTEP', 'B1', 'A2', 1);
    /* Tư vấn, Lộ trình tính nhanh: đếm số lần dựng lại danh sách gói chứ không đo giây, máy bận hay rảnh đều ra một số (30/12/2026: từng dựng lại hơn 16.000 lần, trang Tư vấn của người học VSTEP đứng hơn 2 giây) */
    const lan = await p.evaluate(async () => { const A = App, goc = A.account, D = []; let n = 0; A.account = function () { n++; return goc.apply(this, arguments); }; for (const h of ['#/chon-lo-trinh/vstep', '#/', '#/lo-trinh']) { n = 0; location.hash = h; await new Promise((x) => setTimeout(x, 1500)); D.push([h, n]); } A.account = goc; return D; });
    check(lan.every((x) => x[1] > 0 && x[1] < 3000), 'mở Tư vấn, Trang chủ, Lộ trình: không tính lại quyền học hàng nghìn lần', lan); if (process.env.BANG) console.log('     số lần dựng danh sách gói', JSON.stringify(lan));
    check(r.my === 'vstep-b1' && r.goal === 'B1' && r.legs.join() === 'vstep-b1', 'mua để đạt B1 từ A2: học chặng A2-B1, mục tiêu vẫn là B1', r);
    r = await mua('VSTEP', 'B2', 'A1', 1); check(r.my === 'vstep-a2' && r.legs[0] === 'vstep-a2' && r.goal === 'B2', 'mất gốc muốn B2: bắt đầu từ chặng A1-A2', r);
    r = await mua('VSTEP', 'B2', 'B1', 1); check(r.my === 'vstep-b2' && r.legs.join() === 'vstep-b2', 'đã có B1 muốn B2: không bắt học lại từ A2', r);
    /* (29/12/2026: Nhanh 24 bài, 96 giờ nên ca này học 2 giờ mỗi ngày) APTIS gấp: khách chọn tốc độ Nhanh 16 buổi thì mua xong Lộ trình cũng 16 buổi và kịp ngày thi (vòng chấm 6: tư vấn "7 tuần, vừa kịp", mua xong ra 24 buổi, thiếu 6 buổi) */
    r = await p.evaluate(() => { const A = App, st = A.store.get(); st.account = { v2: 1, v3: 1, items: [] }; st.profile.starts = null; st.lessons = {}; A.COURSES.forEach((c) => { c.owned = false; });
      const ngay = A.dayKey(new Date(Date.now() + 61 * 864e5)); A.goalState.set({ exam: 'APTIS', goal: 'B1', now: 'A2', nowMode: 'self', hpd: 2, whenMode: 'date', date: ngay, pace: 'fast' }); st.plan = { mins: 120 };
      const G = A.goalRun(A.goalState.get ? Object.assign({}, A.goalState.get()) : {}), tv = A.goalState.run(A.goalState.get()).courses.map((c) => c.id), O = A.orderCalc({ items: [{ cid: 'aptis-b1', plan: 'mo:2' }] }), ids = O.lines[0].cids;
      const raw = A.startFast('APTIS') || A.startFrom('APTIS'); ids.forEach((id) => { st.account.items.push({ name: id, cid: id, kind: 'Khóa học', at: Date.now(), months: 2, bundle: 'APTIS', price: 1, paid: 1 }); A.findCourse(id).owned = true; }); st.ownedCourses = ids; A.setFocus('APTIS'); /* như trang thanh toán: kỳ thi vừa mua là kỳ thi đang theo */ A.startAdopt('APTIS', raw); A.store.save(); A.setExamDate('APTIS', ngay);
      return { tv, my: A.myCourse(), legs: A.goalLegs('APTIS').L.map((x) => x.id), ids, ten: A.courseName(A.findCourse(raw)) }; });
    check(r.tv.join() === r.legs.join() && r.my === r.tv[0], 'APTIS gấp: chặng lúc tư vấn và chặng sau khi mua là một', r);
    await di(p, '#/lo-trinh'); { const t = await p.evaluate(() => document.querySelector('.pl-hero').innerText); check(!/chưa học kịp/.test(t), 'APTIS gấp: tư vấn nói kịp thì Lộ trình sau khi mua cũng kịp', t.slice(0, 200)); }
    await mua('VSTEP', 'B1', 'A2', 1); await di(p, '#/lo-trinh');
    const pl = await p.evaluate(() => ({ d: [...document.querySelectorAll('.pl-day')].map((x) => x.querySelector('.pl-dh small').innerText + '|' + x.innerText.slice(0, 90)), t: document.querySelector('.pl-hero').innerText }));
    const mins = pl.d.map((x) => { const m = x.match(/(?:(\d+) giờ)?\s*(?:(\d+) phút)?\|/); return (+m[1] || 0) * 60 + (+m[2] || 0); });
    check(mins.length > 3 && mins.every((m) => m <= 75), 'học 1 giờ mỗi ngày: không ngày nào giao quá 1 giờ 15', pl.d); check(/Mục tiêu B1/i.test(pl.t), 'lộ trình ghi đúng mục tiêu B1', pl.t.slice(0, 120));
    /* Chưa ai hỏi trình độ (được tặng): hỏi một câu, trả lời xong thì thôi */
    await p.evaluate(() => { App.store.get().profile.starts = null; localStorage.removeItem('itts-goal'); App.store.save(); });
    await p.evaluate(() => { Object.keys(localStorage).filter((k) => /goal/.test(k)).forEach((k) => localStorage.removeItem(k)); }); await di(p, '#/khoa-hoc');
    const ask = await p.$$eval('[data-ststage]', (L) => L.map((x) => x.innerText)); check(ask.length === 3, 'chưa rõ trình độ: trang Khóa học hỏi bắt đầu từ chặng nào', ask);
    if (ask.length) { await p.click('[data-ststage$="vstep-b2"]'); await p.click('[data-stgo]'); await p.waitForTimeout(300); check(!(await p.$('[data-ststage]')) && await p.evaluate(() => App.myCourse()) === 'vstep-b2', 'chọn xong thì học đúng chặng đó, không hỏi lại'); }
    /* Có gói chung mà chưa theo kỳ thi nào (được tặng): chọn được APTIS, không mặc định VSTEP */
    await p.evaluate(() => { const P = App.store.get().profile; P.starts = null; P.focus = null; P.goals = {}; App.store.save(); App.rerenderView(); }); await p.waitForTimeout(300);
    const kt = await p.$$eval('[data-stex]', (L) => L.map((x) => x.dataset.stex)); check(kt.join() === 'VSTEP,APTIS', 'gói chung chưa theo kỳ thi nào: hỏi học VSTEP hay APTIS trước', kt);
    if (kt.length) { await p.click('[data-stex=APTIS]'); await p.waitForTimeout(200); await p.click('[data-ststage^="APTIS|"]'); await p.click('[data-stgo]'); await p.waitForTimeout(300); check(!(await p.$('[data-ststage]')) && await p.evaluate(() => App.focusExam()) === 'APTIS', 'chọn APTIS thì vào APTIS, không hỏi lại VSTEP'); }
  };

  const khach = async () => {
    const p = await box(); await di(p, '#/khoa-hoc');
    const gia = async (ky) => { await p.evaluate((ky) => { App.setGuestExam(ky); App.goalState.set({ exam: ky }); App.rerenderView(); }, ky); await p.waitForTimeout(200); if (!(await p.$(".gx-mo"))) await p.click('#view button:has-text("Tự chọn số tháng")'); await p.waitForSelector(".gx-mo"); return p.evaluate((ky) => { const o = document.querySelector(".gx-mo"); return { ky: o.dataset.ex, t: o.innerText.replace(/\s+/g, ' '), w: App.termInfo(App.pathOf(ky)[0], ky, Date.now()).wait }; }, ky); };
    const T = await gia('TOEIC'), V = await gia('VSTEP'); check(T.ky === 'TOEIC' && (!T.w || (!/Học tới \d/.test(T.t) && /mở đủ bài/.test(T.t))), 'TOEIC đang mở bài dần: Học phí không hứa ngày hết hạn trái với trang thanh toán', T); check(V.ky === 'VSTEP' && /Học tới \d/.test(V.t), 'VSTEP: Học phí vẫn ghi ngày hết hạn', V);
    await di(p, '#/chon-lo-trinh/vstep'); await p.waitForTimeout(300);
    if (await p.$('.gl-mini')) { const h = await p.evaluate(() => App.loc.hash); await p.click('.gl-mini'); await p.waitForTimeout(600); const s = await p.evaluate(() => ({ h: App.loc.hash, top: document.getElementById('gl-res').getBoundingClientRect().top })); check(s.h === h && s.top < 500, 'nút Xem gợi ý cuộn tới kết quả, không nhảy trang', s); }
  };

  const taitro = async () => {
    const c = may.tt.ma();
    const act = (dev, pk) => may.tt.goi('act', { code: c, phone: '0912000222', name: 'Vy', dev: dev.repeat(32), pk });
    check(act('a', 'dau1').ok, 'tài trợ: chủ suất mở ở máy đầu'); const x = act('b', 'dau2'); check(!x.ok && x.error === 'pass', 'biết mã và số điện thoại mà sai mật khẩu: không vào được suất của người khác', x);
    check(act('b', 'dau1').ok, 'đúng mật khẩu thì học tiếp ở máy thứ hai');
    for (let i = 0; i < 12; i++) act('c', 'sai' + i); check(act('c', 'dau1').error === 'passlock', 'đoán mật khẩu nhiều lần thì khóa', act('c', 'dau1').error);
    may.tt.doiMay(c); check(act('c', 'moi1').ok, 'trung tâm mở lại máy: quên mật khẩu vẫn học tiếp được');
    /* Trên giao diện: máy mới tạo tài khoản bằng mật khẩu khác thì được hỏi mật khẩu cũ */
    const p = await box({ who: 'u9', acc: { id: 'u9', name: 'Vy Hai', phone: '0912000222', pw: 'khac' } }); await di(p, '#/'); await p.evaluate(() => { Object.assign(App.store.get().profile, { fullName: 'Vy Hai', phone: '0912000222' }); App.store.save(); }); await di(p, '#/thanh-vien-dac-biet/TV-' + c);
    const bt = await p.waitForSelector('[data-afiform="act"] button[type=submit]', { timeout: 10000 }).catch(() => null); check(!!bt, 'máy mới, đúng số: có nút mở khóa', bt ? '' : await p.evaluate(() => location.pathname + ' | ' + document.getElementById('view').innerText.slice(0, 300))); if (bt) { await bt.click(); await p.waitForSelector('#afi-pw', { timeout: 10000 }).catch(() => 0); check(!!(await p.$('#afi-pw')) && await p.evaluate(() => !App.COURSES.some((x) => x.owned)), 'máy mới, khác mật khẩu: hỏi mật khẩu đã tạo ở máy đầu, chưa mở khóa', await p.evaluate(() => document.getElementById('view').innerText.slice(0, 400))); }
  };

  const ban = async () => {
    const p = await box({ who: 'u1', acc: ACC }); await di(p, '#/');
    const go = async (sale) => p.evaluate(async (sale) => { App.RULES.selling = sale; sessionStorage.clear(); sessionStorage.setItem('itts-login', 'u1'); Object.assign(App.store.get().profile, { fullName: 'Lê Thu Trâm', phone: '0912000111' }); App.store.save(); const c = App.pathOf('VSTEP')[0]; App.checkout({ items: [{ cid: c, plan: 'mo:3' }] }); await new Promise((r) => setTimeout(r, 500)); return document.getElementById('view').innerText; }, sale);
    const t0 = await go(false); check(!/mô phỏng|minh họa|bản demo/i.test(t0) && /Tôi đồng ý với/.test(t0), 'trang thanh toán: không còn mô phỏng, có ô đồng ý điều khoản', t0.slice(-300)); await p.evaluate(() => { App.PAYMENT.accountNo = ''; }); const t1 = await go(true); check(!/mô phỏng|bản demo/i.test(t1) && /Nhắn tư vấn viên để đặt mua/.test(t1), 'đang bán thật, chưa có tài khoản nhận tiền: mời nhắn tư vấn viên, không mở khóa giả', t1.slice(-300));
    await p.click('[data-nav="1"]'); await p.waitForTimeout(500); const z = await p.evaluate(() => ({ z: (document.querySelector('.z-sum') || {}).innerText || '', own: App.COURSES.some((c) => c.owned) }));
    check(/0912000111/.test(z.z) && /tổng tiền trên app là [\d.]+đ/i.test(z.z) && !z.own, 'tin gửi tư vấn viên có đủ đơn, số tiền, số điện thoại', z);
    const x = await p.evaluate(() => ({ f: App.demoFill('x', [{ t: 'a', f: {} }]), pr: (App.PROMOS.filter((x) => +x.pct >= 100 && x.active !== false).map((x) => App.findPromo(x.code).err || 'nhận')), lg: App.auth.login('demo', '12345'), pay: App.payMethods().map((m) => m.id) }));
    check(x.f === '' && !x.pr.includes('nhận') && /đã tắt|ở trang Học thử/.test(x.lg) && x.pay.join() === 'bank', 'đang bán thật: hết nút điền mẫu, mã 100%, tài khoản mẫu, cổng chưa nối', x);
    const q = await box({ who: 'admin', w: 1280 }); await q.goto(O + 'admin.html#/mo-ban'); await q.waitForTimeout(1800); const m = await q.evaluate(() => document.body.innerText);
    check(/Tài khoản nhận tiền/.test(m) && /Cần người trả lời/.test(m), 'admin có trang Sẵn sàng mở bán', m.slice(0, 200)); await q.click('.qtr-sw:has([data-mb])').catch(() => 0); await q.waitForTimeout(400); check(!(await q.evaluate(() => App.selling())), 'admin: máy chưa có mật khẩu máy chủ thì chưa bật được bán thật'); await q.evaluate((k) => localStorage.setItem('itts-mq-key', k), may.KEY); await q.click('.qtr-sw:has([data-mb])').catch(() => 0); await q.waitForTimeout(900); check(await q.evaluate(() => App.selling()), 'admin: bật Đang bán thật');
    { const L = await p.evaluate(() => [App.auth.login('admin', '12345'), App.auth.login('admin', '12345', { adminOnly: true })]); check(L.every((x) => /mật khẩu|quản trị/i.test(x)), 'đang bán thật: admin / 12345 không vào được app hay trang quản trị', L); }
    { const r = await box({ who: '', w: 1280 }); await r.goto(O + 'admin.html'); await r.waitForSelector('#adm-u'); await r.evaluate(() => { App.RULES.selling = true; }); const go = async (k) => { await r.fill('#adm-u', 'admin'); await r.fill('#adm-p', k); await r.click('[data-admform] .mp-go'); await r.waitForTimeout(1200); }; await go('12345'); const e1 = await r.innerText('.mp-login'); await go(may.KEY); check(/mật khẩu máy chủ/.test(e1) && !(await r.$('.mp-login')), 'đang bán thật: trang quản trị nhận mật khẩu máy chủ', e1.slice(-200)); }
  };

  /* Người học thật: lời khuyên phải làm theo được, đổi chặng thì mọi màn cùng đổi, thi Nói có bản ghi để tự chấm */
  const dai = async () => {
    const p = await box({ who: 'u1', acc: ACC }); await di(p, '#/');
    const dung = (o) => p.evaluate((o) => { const A = App, st = A.store.get(), P = A.pathOf('VSTEP'); A.account(); st.account.items = P.map((id) => ({ name: id, cid: id, kind: 'Khóa học', at: Date.now(), months: o.thang, bundle: 'VSTEP', price: 1, paid: 1 })); P.forEach((id) => { A.findCourse(id).owned = true; }); st.ownedCourses = P; st.lessons = {}; st.profile.starts = { VSTEP: P[0] }; st.profile.goals = { VSTEP: 'B2' }; st.profile.examDate = A.dayKey(new Date(Date.now() + o.ngay * 864e5)); st.plan = { mins: 45 }; A.store.save(); }, o);
    await dung({ thang: 2, ngay: 90 }); await di(p, '#/lo-trinh'); let t = await p.innerText('.pl-hero');
    check(/trước ngày thi/.test(t) && !!(await p.$('.pl-hero [data-renew]')), 'khóa hết hạn trước ngày thi: báo ngay, có nút Gia hạn', t.slice(0, 200));
    const fx = await p.$$eval('.pl-fix button', (L) => L.map((x) => x.innerText)); check(fx.length > 0 && !/việc/.test(t), 'lộ trình quá dày: có nút làm theo được, đếm theo buổi', [fx, t.slice(0, 200)]);
    await p.click('.pl-fix [data-stpick]'); await p.waitForTimeout(300); await p.click('.dlg [data-ststage$="vstep-b2"]'); await p.click('.dlg [data-stgo]'); await p.waitForTimeout(500); const v = await p.innerText('#view'); check(/Việc hôm nay/.test(v) && v.includes(await p.evaluate(() => App.sessionsOf('vstep-b2')[0].title)) && !/\(chặng A1-A2\)/.test(v) && await p.evaluate(() => App.myCourse()) === 'vstep-b2', 'đổi chặng: việc hôm nay và lộ trình theo chặng mới', [await p.evaluate(() => App.myCourse()), v.slice(0, 1200)]);
    await p.evaluate(() => { const s = App.store.get(); s.lastLesson = App.sessionsOf('vstep-b1')[0].id; App.store.save(); }); check(await p.evaluate(() => App.myCourse()) === 'vstep-b2', 'mở thử một buổi chặng khác: chặng đang học không đổi theo');
    await dung({ thang: 12, ngay: 300 }); await p.evaluate(() => { const s = App.store.get(); s.plan = Object.assign({ mins: 60 }, s.plan, { mins: 60, day: App.dayKey(new Date(Date.now() - 20 * 864e5)), tasks: ['s:' + App.sessionsOf('vstep-a2ft')[0].id], tick: {} }); s.activity = { [App.dayKey(new Date(Date.now() - 20 * 864e5))]: 20 }; App.store.save(); }); await di(p, '#/lo-trinh'); check(/nghỉ 19 ngày/.test(await p.innerText('#view')), 'học lần cuối 20 ngày trước: báo nghỉ 19 ngày');
    /* Học viên có nhiều dữ liệu nhịp học: trang Lộ trình không được đứng máy (từng mất hơn 5 giây) */
    const q = await box({ who: 'admin' }); await di(q, '#/lo-trinh'); const ms = await q.evaluate(() => { const t0 = performance.now(); App.rerenderView(); return Math.round(performance.now() - t0); }); check(ms < 1500, 'học viên mẫu: vẽ Lộ trình dưới 1,5 giây', ms);
  };
  /* Bấm Lưu trong admin: chữ mặc định nào cũng phải giữ nguyên, không nhảy sang chữ của ô khác */
  /* Người dùng thử 22/12/2026: xem trước buổi sau không đổi buổi đang học; Sổ câu sai đếm theo câu; Luyện nhanh không đưa câu quá sức, tải lại không mất lượt; Khóa học mở Mục tiêu của tôi */
  const motBuoi = async () => {
    const p = await box({ who: 'u1', acc: ACC }); await di(p, '#/');
    const dat = (start, goal) => p.evaluate(([start, goal]) => { const A = App, s = A.store.get(), C = A.pathOf('VSTEP'); s.account = { v2: 1, v3: 1, items: C.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now(), months: 6, bundle: 'VSTEP', price: 1, paid: 1 })) }; s.ownedCourses = C; s.profile.starts = { VSTEP: start }; s.profile.goals = { VSTEP: { v: goal, by: 'ask' } }; s.profile.examDate = A.dayKey(new Date(Date.now() + 120 * 864e5)); s.lessons = {}; A.sessionsOf(start).slice(0, 2).forEach((x) => { A.store.lesson(x.id).done = true; }); s.lastLesson = A.sessionsOf(start)[9].id; A.store.lesson(s.lastLesson); A.store.save(); }, [start, goal]);
    await dat('vstep-b1ft', 'B1'); const o = [];
    for (const h of ['#/', '#/khoa-hoc', '#/tien-do', '#/lo-trinh']) { await di(p, h); const t = await p.innerText('#view'); o.push((t.match(/(?:Buổi|Bài học|Bài) (\d+)/) || [])[1]); }
    check(o.join() === '3,3,3,3', 'xem trước Buổi 10: bốn trang vẫn nói Buổi 3', o);
    const tab = () => p.evaluate(() => { const b = document.querySelector('[data-ctab]'); return b ? (b.dataset.ctab === 'own' ? 'goal' : 'own') : undefined; }); /* đang ở bộ tư vấn thì có nút Về khóa đang học (data-ctab=own), đang ở thẻ khóa thì có nút Bắt đầu tư vấn */ await di(p, '#/tu-van'); const t1 = await tab(); await di(p, '#/khoa-hoc'); const t2 = await tab(); check(t1 === 'goal' && t2 !== 'goal', 'đã mua: link tư vấn mở Tư vấn, Khóa học mở Mục tiêu của tôi', [t1, t2]);
    const n = await p.evaluate(() => { const A = App, qs = [1, 2, 3, 4, 5, 6].map(() => ({})); return A.mistakes.sum([{ q: { kind: 'passage', qs }, pt: [0, 6] }, { q: { kind: 'mc' } }]); }); check(n === 7, 'Sổ câu sai: hoạt động sai 6 câu tính là 6', n);
    await dat('vstep-a2ft', 'A2'); await di(p, '#/luyen-tap/luyen-nhanh'); await p.click('#dr-root .opt:not([disabled])'); await p.waitForTimeout(600); await p.click('#dr-root [data-act=check]'); await p.waitForTimeout(200); const doc = () => p.evaluate(() => { const k = Object.keys(localStorage).find((x) => /itts-exam-nhanh/.test(x)); return k ? JSON.parse(localStorage[k]) : null; }), v = await doc(); await p.reload(); await p.waitForSelector('#dr-root .opt'); await p.waitForTimeout(400); const w = await doc();
    check(v && v.ks.every((k) => /^(vp-a2-|vstep-thong-bao-ngan-|vstep-bai-doc-\d+-1:)/.test(k)), 'Luyện nhanh, chặng A1 → A2: chỉ câu dễ (đề A2, hoặc Nghe Part 1, bài đọc số 1)', v && v.ks); check(v && w && w.run === v.run && w.res.length === v.res.length, 'Luyện nhanh: tải lại trang vẫn còn lượt đang làm', [v, w]); await p.context().close(); };
  const chu = async () => { const p = await box({ who: 'admin' }); await di(p, '#/'); const L = await p.evaluate(() => { const A = App, o = [], so = (a, b, d) => { if (typeof a === 'string') { if (a !== b) o.push(d + ': ' + a.slice(0, 40) + ' → ' + String(b).slice(0, 40)); } else if (a && typeof a === 'object') Object.keys(a).forEach((k) => so(a[k], (b || {})[k], d + '.' + k)); }; Object.keys(A.CHU_CU).forEach((k) => { if (A[k] !== undefined) { const v = JSON.parse(JSON.stringify(A[k])); so(v, A.contentFill(k, JSON.parse(JSON.stringify(v)), A[k]), k); } }); return o; }); check(!L.length, 'lưu nháp không làm đổi chữ mặc định', L.slice(0, 6)); };
  const noi = async () => { const c = await b.newContext({ viewport: { width: 390, height: 760 }, permissions: ['microphone'] }); await may.noi(c); await c.addInitScript(() => { if (location.protocol !== 'about:') sessionStorage.setItem('itts-login', 'admin'); }); const p = await c.newPage(); p.setDefaultTimeout(20000); p.on('pageerror', (e) => errs.push(e.message)); await di(p, '#/');
    await p.evaluate(() => { const T = App.PRACTICE.find((x) => x.skill === 'speaking' && App.guestCan('p', x.id)); location.hash = App.url.exam(T.id); }); await p.waitForTimeout(700); if (!(await p.$('[data-act=spk]'))) await p.click('.exam .b-r, #view .b-r').catch(() => 0);
    await p.click('[data-act=spk]'); if (/Bỏ qua/.test(await p.innerText('[data-act=spk]'))) await p.click('[data-act=spk]'); await p.waitForTimeout(1200); await p.click('[data-act=spk]'); await p.waitForTimeout(500); check(await p.locator('.ghi audio').count() === 1, 'luyện Nói: dừng là nghe lại được bài vừa nói'); };

  /* Nhân viên: phòng chưa nối Zoom không nhận người chờ, phòng đóng thì người chờ không kẹt, duyệt đơn không nhầm */
  const nhanVien = async () => {
    const G = require('./may-chu-gia'), T = [{ id: 'm1', name: 'Mentor A', on: true, rooms: [], shifts: [] }, { id: 'm2', name: 'Mentor B', on: true, rooms: [], shifts: [] }];
    const mo = (g) => { g.post({ action: 'mentor_teamset', key: g.KEY, team: T, codes: { m1: 'MT-MOT-0001', m2: 'MT-HAI-0002' } }); return (n, room, on) => g.post({ action: 'mentor_live', key: ['MT-MOT-0001', 'MT-HAI-0002'][n], on: on ? '1' : '', room, cid: 'may-' + n }); };
    const g0 = G({ ROOM_p1: '', ROOM_p2: '' }), r0 = mo(g0)(0, 'p1', 1), j0 = g0.post({ action: 'mentor_join', uid: 'hocvienthu00000001', name: 'A', text: 'Câu hỏi về Task 1' });
    check(!r0.ok && /Zoom/.test(r0.error) && /Chưa có Mentor/.test(j0.error), 'phòng chưa nối Zoom: Mentor không vào trực được, học viên không vào hàng chờ', [r0.error, j0.error]);
    const g1 = G(), live = mo(g1); live(0, 'p1', 1); live(1, 'p2', 1); const j1 = g1.post({ action: 'mentor_join', uid: 'hocvienthu00000001', name: 'A', text: 'Câu hỏi về Task 1', want: 'p1' }); live(0, 'p1', 0);
    const st = () => g1.post({ action: 'mentor_state', uid: 'hocvienthu00000001' }).state.list.find((x) => x.me), e = st();
    g1.post({ action: 'mentor_move', uid: 'hocvienthu00000001', id: e.id, want: 'p2' }); const e2 = st();
    check(j1.ok && e.status === 'wait' && e2.want === 'p2' && e2.at === e.at, 'phòng đã chọn vừa đóng: chuyển sang phòng khác vẫn giữ chỗ', [e, e2]);
    [['K7M2P9QX', 'Nguyễn Thu Hà', 805000], ['ZZ4TREWQ', 'Trần Minh', 429000]].forEach((x) => may.post({ action: 'mentor_ord_new', id: x[0], tok: 'a'.repeat(32), ref: 'TT ' + x[0], name: x[1], phone: '0912345678', total: x[2], what: 'Lộ trình', email: '' }));
    const p = await box({ who: 'admin', w: 390 }); await p.evaluate((k) => localStorage.setItem('itts-mq-key', k), may.KEY).catch(() => 0); await p.goto(O + 'admin.html'); await p.evaluate((k) => localStorage.setItem('itts-mq-key', k), may.KEY); await p.goto(O + 'admin.html#/don-chuyen-khoan'); await p.reload(); await p.waitForSelector('#oda-q', { timeout: 20000 });
    await p.fill('#oda-q', 'ck tt-k7m2 p9qx'); await p.waitForTimeout(500); const L = await p.$$eval('.qtr-tbl.xep tbody tr', (t) => t.map((x) => x.innerText)); check(L.length === 1 && /Thu Hà/.test(L[0]), 'tìm đơn: mã gõ thường, có gạch, có khoảng trắng vẫn ra', L);
    const w = await p.$eval('[data-oda=paid]', (x) => { const r = x.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }); await p.click('[data-oda=off]'); const d = await p.innerText('.dlg');
    check(w && /Thu Hà/.test(d) && /K7M2P9QX/.test(d) && /805\.000/.test(d), 'điện thoại: nút duyệt đơn nằm trong màn; hộp Hủy đơn nêu tên, mã, số tiền', d);
  };

  const R = await Promise.all([hoc, motBuoi, khach, taitro, ban, dai, chu, noi, nhanVien].map((f) => f().catch((e) => check(false, f.name + ' dừng giữa chừng', String(e.message).slice(0, 300)))));
  check(!errs.length, 'không lỗi JS', errs.slice(0, 3)); await b.close(); console.log(fail ? fail + ' lỗi' : 'van-hanh-test: đạt hết'); process.exit(fail ? 1 : 0); void R;
})();
