/* CHƯƠNG TRÌNH THEO TỐC ĐỘ (23/12/2026): admin tạo tốc độ, dán bảng từ Excel, bật cho học viên; app chỉ hiện tốc độ đủ chương trình, mỗi tốc độ đúng buổi của nó.
   Chạy: ./scripts/build.sh; python3 scripts/may-chu.py & node scripts/toc-do-test.js   (~25 giây; ảnh: ANH=/thu/muc) */
const { chromium } = require('./chu-thuong.js').hienThu();
const B = (process.env.BASE || 'http://localhost:8765/').replace(/index\.html$/, ''), ANH = process.env.ANH;
let bad = 0; const check = (ok, t, x) => { if (!ok) { bad++; console.log('LỖI  ' + t + (x !== undefined ? ' · ' + JSON.stringify(x).slice(0, 300) : '')); } else console.log('ok   ' + t); };
const BANG = 'Buổi\tChủ đề\tMục tiêu\tLoại\n1\tTổng quan đề\t"Hiểu cấu trúc đề\nvà cách tính điểm"\tHọc\n2\tViết thư\tViết thư 120 từ\tHọc\n3\tMini-test 1\t\t\n4\tChữa bài\tSửa lỗi Viết\tÔn\n5\tFull Mock\tThi thử đủ 4 kỹ năng\tKiểm tra';
const open = async (br, vp, guest) => { const c = await br.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 }); if (guest) await c.addInitScript(() => { if (sessionStorage.getItem('itts-login') == null) sessionStorage.setItem('itts-login', ''); });
  const p = await c.newPage(); p.setDefaultTimeout(15000); await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort()); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message)); return p; };
const shot = (p, n) => (ANH ? p.screenshot({ path: `${ANH}/${n}.png` }) : null);

/* 1) Admin: bảng đủ chặng × 3 tốc độ; tạo, dán, chưa đủ thì không bật được, bật xong lưu vào nháp */
const admin = async (br, w) => {
  const p = await open(br, { width: w, height: 860 }), t = 'admin ' + w + ': ';
  await p.goto(B + 'admin.html'); await p.evaluate(() => { ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); });
  await p.goto('about:blank'); await p.goto(B + 'admin.html#/soan/khoa-hoc'); await p.waitForSelector('.st-cur'); await p.locator('.st-cur').scrollIntoViewIfNeeded(); await shot(p, 'adm-' + w + '-bang');
  check(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 1, t + 'bảng không tràn ngang');
  const kq = await p.$$eval('.st-curr', (L) => L.map((r) => r.querySelectorAll('.st-curc').length)); check(kq.length >= 6 && kq.every((n) => n === 3), t + 'mỗi chặng đủ 3 ô tốc độ', kq);
  await p.click('[data-sa=curnew][data-cid="toeic-450"][data-sp1="fast"]'); await p.waitForSelector('[data-sa=curshow]');
  await p.click('[data-sa=curshow]'); check(/nhập các (?:buổi học|buổi|bài học|bài) trước/.test(await p.innerText('body')), t + 'chưa có buổi thì chưa bật được');
  await p.waitForTimeout(500); /* app bỏ qua bấm đúp */ await p.click('[data-sa=curpaste]'); await p.fill('#st-curx', BANG); const n = await p.innerText('#st-curn'); const xau = 'Tuần\tBuổi\tChủ đề\tLoại\n1\tBuổi 1:\tA\tHọc\n\t2.\tB\tThi\n\tGiai đoạn 2: đề\n2\t03\tC\tÔn\nTổng\t\t3 buổi'; /* thừa cột Tuần, ô gộp, dòng giai đoạn, dòng tổng */
  await p.fill('#st-curx', xau); const x1 = await p.innerText('#st-curn'); await p.fill('#st-curx', '1\t1\tTổng quan\tHọc\n\t2\tViết\tHọc'); const x2 = await p.innerText('#st-curn'), kh = await p.isDisabled('.st-curdlg [data-dlg="1"]'); await p.fill('#st-curx', BANG);
  check(/^Nhận được 3 (?:buổi học|buổi|bài học|bài): 1 học mới, 1 ôn, 1 kiểm tra/.test(x1) && /Bạn sửa/.test(x2) && kh, t + 'bảng lạ: tìm cột theo tiêu đề, bỏ dòng gộp; thừa cột thì báo và chặn', [x1, x2, kh]);
  check(/Nhận được 5 (?:buổi học|buổi|bài học|bài): 2 học mới, 1 ôn, 2 kiểm tra/.test(n), t + 'dán từ Excel: bỏ dòng tiêu đề, đọc ô có xuống dòng, nhận loại buổi', n); await shot(p, 'adm-' + w + '-dan');
  await p.click('.st-curdlg [data-dlg="1"]'); await p.waitForTimeout(200); await p.click('[data-sa=curshow]'); await p.waitForFunction(() => { try { return (App.draftOpen(JSON.parse(localStorage.getItem('itts-admin-draft') || '{}')).COURSES || []).some((x) => x.altOf === 'toeic-450' && x.speed === 'fast' && !x.draft && x.sessions === 5); } catch (e) { return false; } }, null, { timeout: 9000 }).catch(() => {}); /* máy chậm thì nháp ghi trễ */ await shot(p, 'adm-' + w + '-khoa');
  const D = await p.evaluate(() => App.draftOpen(JSON.parse(localStorage.getItem('itts-admin-draft') || '{}'))), c = (D.COURSES || []).find((x) => x.altOf === 'toeic-450' && x.speed === 'fast') || {}, S = (D.SYLLABUS || {})[c.id] || [];
  check(c.sessions === 5 && !c.draft && S.length === 5 && S[0][2] === 'Hiểu cấu trúc đề và cách tính điểm' && S[2][3] === 'test' && S[3][3] === 'review', t + 'lưu đúng khóa, số buổi, loại buổi', [c.id, c.sessions, S]);
  check(!p.errs.length, t + 'không lỗi mã', p.errs); await p.context().close(); return { COURSES: D.COURSES, SYLLABUS: D.SYLLABUS, COURSE_INFO: D.COURSE_INFO };
};
/* 2) Khách: TOEIC 450 (chặng còn thiếu tốc độ Nhanh; VSTEP, APTIS đã có đủ từ 29/12/2026), rồi hộp chương trình VSTEP B1 đủ ba tốc độ thật */
const khach = async (br, vp, D0) => { const D = JSON.parse(JSON.stringify(D0)); /* hai cỡ màn chạy cùng lúc, không dùng chung dữ liệu */
  const p = await open(br, vp, true), t = 'khách ' + vp.width + ': '; await p.goto(B + 'index.html'); await p.waitForFunction(() => window.App && App.goalState && App.curOpen);
  const chay = (d) => p.evaluate((d1) => { if (d1) App.applyContent(d1); App.goalState.set({ exam: 'TOEIC', goal: '450', now: '0', nowMode: 'self', whenMode: 'range', when: 13, hpd: 1, gf: { goal: 1, when: 1, now: 1, hpd: 1 } }); return App.goalState.run(App.goalState.get()).speeds.map((x) => x.id + ':' + x.sessions); }, d);
  const TAM = (r) => r.length === 3 && r.includes('fast:13') /* số tạm: 67% của 20 bài */; check((await chay()).join() === 'mid:20,fast:13,rush:9', t + 'chưa có chương trình Nhanh, Cấp tốc thì dùng số tạm, vẫn đủ ba tốc độ (anh 28/12/2026)');
  const an = JSON.parse(JSON.stringify(D)), f = an.COURSES.find((x) => x.speed === 'fast' && x.altOf === 'toeic-450'); const r0 = await chay(an); check(TAM(r0), t + 'chương trình đủ mà chưa có bài học trong app thì còn dùng số tạm', [r0, await p.evaluate((id) => [App.sessionsOf(id).length, !!App.curReady(App.findCourse(id)), JSON.stringify(App.findCourse(id)).slice(0, 200)], f.id)]);
  an.COURSE_SESSIONS = D.COURSE_SESSIONS = { 'vstep-a2ct': '=', 'vstep-b1ct': '=', 'vstep-b2ct': '=' /* '=': giữ bài gốc, như bản nháp thật */, [f.id]: [{ id: f.id + '-1', no: 1, title: 'Tổng quan đề', sub: '', mins: 45, focus: [], self: [], parts: [{ key: 'part', name: 'Phần 1', title: '', mins: 15, tips: [], pages: [{ kind: 'mc', instr: '', p: 'A?', opts: ['a', 'b'], a: 0, ex: '' }] }] }] }; f.draft = true; check(TAM(await chay(an)) && !(await p.evaluate(() => App.shownCourses().some((x) => x.speed === 'fast' && x.altOf === 'toeic-450'))), t + 'đang soạn thì không hiện');
  delete f.draft; f.sessions = 9; check(TAM(await chay(an)), t + 'khai 9 buổi mới nhập 5 thì còn dùng số tạm');
  const r = await chay(D); check(r.join() === 'mid:20,fast:5,rush:9', t + 'nhập đủ, đã bật: đủ 3 tốc độ đúng số buổi', r);
  const du = JSON.parse(JSON.stringify(D)); du.SYLLABUS[f.id].push([6, 'Buổi mới', '', 'learn']); check(TAM(await chay(du)), t + 'danh sách dài hơn số buổi đã khai thì còn dùng số tạm'); await chay(D);
  const kc = await p.evaluate(async () => { App.loc.hash = '#/khoa-hoc/vstep-b1ct'; for (let i = 0; i < 50 && !document.querySelector('.cd-facts, [data-changkhach=vstep-b1ct]'); i++) await new Promise((r) => setTimeout(r, 100)); return (document.querySelector('.cd-facts, [data-changkhach=vstep-b1ct]') || {}).innerText || ''; }); check(/12 bài/.test(kc) && !/Lớp \d buổi/.test(kc), t + 'trang chặng cấp tốc: tự học, không còn lịch lớp', kc);
  await p.evaluate(async () => { App.goalState.set({ exam: 'VSTEP', goal: 'B2', now: 'A2' }); App.loc.hash = '#/khoa-hoc/vstep-b1'; await new Promise((r) => setTimeout(r, 500)); }); await p.click('[data-curopen]'); await p.click('[data-curspd=rush]'); check(/khi trình độ hiện tại là A2/.test(await p.innerText('.dlg-cur')) && !(await p.$('[data-dlg^=pick]')), t + 'trang chặng chính có nút so sánh, tốc độ chưa chọn được thì nói vì sao'); await p.keyboard.press('Escape'); await p.waitForTimeout(300); await chay(D);
  await p.evaluate(() => App.goalState.set({ exam: 'VSTEP', goal: 'B1', now: 'A2' })); await p.evaluate(() => App.goalState.paceSet(App.goalState.get(), 'fast')); /* đang ở Nhanh để còn bấm đổi sang Bình thường */
  await p.evaluate(() => { App.loc.hash = '#/tu-van'; }); await p.waitForSelector('.gx-res .tv-khung'); await p.click('.tv-the [data-tv=ct]'); await p.click('.gx-res [data-curopen]:visible'); await p.waitForSelector('.dlg-cur');
  const doc = () => p.evaluate(() => ({ s: document.querySelector('.cur-sum').innerText, n: document.querySelectorAll('.cur-st li').length, b1: document.querySelector('.cur-st li b').innerText, st: document.querySelectorAll('.cur-st section').length }));
  await p.click('[data-curspd=mid]'); const M = await doc(); await p.click('[data-curspd=fast]'); const F = await doc(); await shot(p, 'kh-' + vp.width + '-nhanh'); await p.click('[data-curspd=rush]'); const C = await doc();
  const VI = await p.evaluate(() => App.GOAL.paceWhy); check(M.s.startsWith(VI.mid) && F.s.startsWith(VI.fast) && C.s.startsWith(VI.rush), t + 'mỗi tốc độ nói hợp với nhu cầu nào', [M.s, F.s, C.s]);
  check(M.n === 36 && F.n === 27 && C.n === 12 && new Set([M.b1, F.b1, C.b1]).size === 3, t + 'mỗi tốc độ đúng danh sách buổi của nó', [M, F, C]);
  check(!/Lớp/.test(F.s) && !/Lớp/.test(C.s), t + 'Nhanh, Cấp tốc đều tự học, không ghi lịch lớp', [F.s, C.s]);
  const v = await p.evaluate(() => { const d = document.querySelector('.dlg-cur').getBoundingClientRect(), s = document.querySelector('.cur-st').getBoundingClientRect(); return [d.bottom <= innerHeight, s.height > 150, document.documentElement.scrollWidth <= innerWidth + 1]; }); check(v.every(Boolean), t + 'hộp nằm gọn trong màn, danh sách đủ chỗ cuộn', v);
  await p.click('[data-curspd=mid]'); await p.click('[data-dlg="pick:mid"]'); await p.waitForFunction(() => { const S = App.goalState.get(); return App.goalState.run(S).pace === 'mid'; }, null, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(500); await shot(p, 'kh-' + vp.width + '-kq');
  check(await p.evaluate(() => /Xem 36 bài học/.test(document.body.innerText)), t + 'chọn ngay trong hộp: kết quả theo chương trình Bình thường');
  await p.click('[data-curopen]'); await p.waitForSelector('.dlg-cur'); check(await p.getAttribute('[data-curspd=mid]', 'aria-checked') === 'true', t + 'mở lại đúng tốc độ đang chọn'); await p.goBack(); await p.waitForTimeout(400); check(!(await p.$('.dlg-cur')) && await p.evaluate(() => /Xem 36 bài học/.test(document.body.innerText)), t + 'nút Quay lại đóng hộp, vẫn ở kết quả');
  check(!p.errs.length, t + 'không lỗi mã', p.errs); await p.context().close();
};
(async () => {
  const br = await chromium.launch();
  try { const [D] = await Promise.all([admin(br, 1366), admin(br, 390)]); await Promise.all([khach(br, { width: 1366, height: 860 }, D), khach(br, { width: 390, height: 844 }, D)]); } catch (e) { bad++; console.log('LỖI  ' + e.message.slice(0, 600)); }
  await br.close(); console.log(bad ? bad + ' lỗi' : 'Chương trình theo tốc độ: đạt'); process.exit(bad ? 1 : 0);
})();
