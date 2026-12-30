/* Đi thử trên bản Next.js với PostgreSQL thật, mở cả hai phía (học viên, quản trị, Mentor), không có máy chủ giả nào.
   Cần bản đang chạy (npm run build && npm run start) nối vào database THỬ, MENTOR_KEY=test-key-123.   node scripts/kiem-that.mjs   (~1 phút; O=địa chỉ, SHOT=thư mục lưu ảnh) */
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const O = (process.env.O || 'http://localhost:3100').replace(/\/$/, '') + '/', KEY = process.env.MENTOR_KEY || 'test-key-123', SHOT = process.env.SHOT;
if (!/^http:\/\/(localhost|127\.0\.0\.1)(:|\/)/.test(O)) { console.error('Bài này ghi dữ liệu thử: chỉ chạy với bản trong máy.'); process.exit(1); }
let hong = 0; const la = (t, ok, x) => { if (!ok) hong++; console.log(ok ? '✓' : '✗', t, ok || x === undefined ? '' : JSON.stringify(x).slice(0, 400)); };
const goi = async (action, o = {}) => (await fetch(O + 'api/may-chu', { method: 'POST', body: new URLSearchParams({ action, ...o }) })).json();
const so = '09' + String(Date.now()).slice(-8), ma = 'T' + String(Date.now()).slice(-7), ngoai = new Set(), loi = [];
const b = await chromium.launch(), mo = async (w, h, qt) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, ...(SHOT ? { deviceScaleFactor: 2 } : {}) }); await c.addInitScript((qt) => { window.ITTS_TK_THU = 1; window.ITTS_HIEN_THU = 1; /* kỳ thi TOEIC đang ẩn: bài này mua khóa TOEIC */ try { ['itts-tour-off', 'itts-tour-done'].forEach((k) => localStorage.setItem(k, '1')); if (!qt && sessionStorage.getItem('itts-login') == null && !localStorage.getItem('itts-login-last')) sessionStorage.setItem('itts-login', ''); } catch { /* khung trống */ } }, !!qt);
  c.on('request', (r) => { if (/script\.google|googleusercontent/.test(r.url())) ngoai.add(r.url()); }); const p = await c.newPage(); p.setDefaultTimeout(12000); p.on('pageerror', (e) => loi.push(e.message)); return p; };
const san = (p) => p.waitForFunction(() => window.App && App.auth && App.store && document.getElementById('view') && document.getElementById('view').children.length && !document.querySelector('.lg-dlg'));
const di = async (p, h) => { await p.evaluate((x) => { App.loc.hash = x; }, h); await p.waitForTimeout(500); };
const anh = async (p, n) => { if (SHOT) await p.screenshot({ path: `${SHOT}/${n}.png` }); };
const vao = async (p, tab, F) => { await p.goto(O); await p.waitForFunction(() => window.App && App.loginDlg); await p.evaluate((t) => App.loginDlg('', t), tab); for (const k in F) await p.fill('#lg-' + k, F[k]); await p.click('.lg-go'); await san(p); };

/* 1. Tạo tài khoản, học, đổi máy */
const hv = await mo(390, 844), may2 = await mo(1280, 860); await vao(hv, 'signup', { n: 'Trần Thử', ph: so, pw: 'matkhau1', pw2: 'matkhau1' });
await hv.evaluate(() => { const s = App.store.get(); s.ownedCourses = App.pathOf('VSTEP').slice(); App.account(); App.pathOf('VSTEP').forEach((id) => s.account.items.push({ name: id, cid: id, kind: 'Khóa học', at: Date.now(), months: 6, bundle: 'VSTEP', price: 1, paid: 1 })); App.store.lesson('vstep-a2-1').done = true; App.store.save(); return App.tk.sync(); });
await hv.waitForTimeout(1500); await vao(may2, 'login', { u: so, p: 'matkhau1' }); la('máy khác đăng nhập: còn đủ khóa và bài đã học', await may2.evaluate(() => { const s = App.store.get(); return s.ownedCourses.length >= 3 && !!(s.lessons['vstep-a2-1'] || {}).done; })); await anh(may2, 'hoc-vien-may-tinh');

/* 2. Quản trị cấp khóa APTIS, học viên tự nhận */
const cap = await goi('mentor_tk_cap', { key: KEY, phone: so, id: 'cap' + ma.toLowerCase(), kt: 'APTIS', thang: 1, ly: 'Thử', by: 'QT' }); await hv.evaluate(() => App.tk.sync()); await hv.waitForTimeout(1500);
la('quản trị cấp khóa: app học viên tự nhận, máy chủ ghi đã nhận', cap.ok && (await hv.evaluate(() => App.account().items.some((x) => /aptis/i.test(x.cid || '')))) && (await goi('mentor_tk_cap', { key: KEY, phone: so, xem: '1' })).cap[0].nhan > 0);

/* 3. Đơn chuyển khoản: học viên đặt, quản trị bấm trên trang quản trị */
await hv.evaluate(() => { Object.assign(App.PAYMENT, { qrLive: true, bankCode: 'MB', accountNo: '0123456789', accountName: 'CONG TY TEST' }); App.checkout({ cid: 'toeic-450', plan: 'mo:2' }); }); await hv.waitForTimeout(700);
await hv.evaluate(() => { const x = document.querySelector('[data-pay="bank"]'); if (x) x.click(); }); await hv.waitForTimeout(200); await hv.check('[data-co=agree]'); await hv.click('.co-bar .btn.b-r'); await hv.waitForSelector('.co-qr img, .co-wait'); await hv.waitForTimeout(800); await hv.click('.co-bar .btn.b-r'); await hv.waitForTimeout(800);
const dh = (await goi('mentor_ord_list', { key: KEY })).list.find((x) => x.phone === so); la('đơn vào database, học viên đã báo chuyển', !!dh && dh.st === 'wait' && dh.said > 0, dh);
const qt = await mo(1366, 860, true); await qt.addInitScript((k) => localStorage.setItem('itts-mq-key', k), KEY); await qt.goto(O + 'admin/don-chuyen-khoan/'); await qt.waitForFunction((x) => document.getElementById('admin').innerText.includes(x), dh.id); la('trang quản trị thấy đơn', true); await anh(qt, 'quan-tri-don');
await goi('mentor_ord_paid', { key: KEY, id: dh.id, by: 'QT' }); await hv.evaluate(() => App.ordPoll()); await hv.waitForTimeout(1500); la('xác nhận tiền: app tự mở khóa TOEIC', await hv.evaluate(() => App.account().items.some((x) => /toeic/i.test(x.cid || ''))));

/* 4. Đăng ký thi */
await di(hv, '#/dang-ky-thi/moi'); await hv.click('[data-ex=VSTEP]'); const thang = await hv.$$eval('[data-mo]', (L) => L[2].dataset.mo); await hv.click(`[data-mo="${thang}"]`); await hv.click('[data-we="2"]'); await hv.selectOption('#er-level', 'B1'); await hv.fill('#er-city', 'TP.HCM'); await hv.click('[data-nav="1"]');
for (const [k, v] of Object.entries({ fullName: 'Trần Thị Thử', dob: '2002-03-04', gender: 'Nữ', birthPlace: 'Đồng Nai', ethnic: 'Kinh', idNo: '075302001234', idIssue: '2021-05-20', idPlace: 'Bộ Công an', phone: so, email: 'thu@example.com', address: '1 Lê Lợi, TP.HCM', org: 'ĐH Mở TP.HCM', purpose: 'Chuẩn đầu ra tốt nghiệp' })) { const s = '#er-' + k; if (!(await hv.$(s))) continue; if ((await hv.$eval(s, (e) => e.tagName)) === 'SELECT') await hv.selectOption(s, v); else await hv.fill(s, v); }
await hv.click('[data-nav="1"]'); await hv.check('[data-f=agree]'); await hv.click('[data-nav="1"]'); await hv.waitForFunction(() => /dang-ky-thi\/er/.test(location.href)); const hs = (await goi('mentor_thi_list', { key: KEY })).list.find((x) => x.info.phone === so); la('đăng ký thi vào database, số giấy tờ chỉ còn 4 số cuối', !!hs && hs.info.idNo === '••••1234', hs && hs.info.idNo);

/* 5. Hỏi Mentor bằng chữ, Mentor trả lời */
await hv.evaluate(() => App.mq.send('ask', { text: 'Câu này em chưa hiểu, nhờ Mentor xem giúp', name: 'Trần Thử' })); const cau = (await goi('mentor_admin', { key: KEY })).state.asks.find((x) => /chưa hiểu/.test(x.text) && x.status === 'new'); await goi('mentor_answer', { key: KEY, by: 'Mentor Thử', id: cau.id, text: 'Bạn xem lại thì hiện tại đơn nhé.' });
await di(hv, '#/hoi-mentor'); await hv.waitForFunction(() => /thì hiện tại đơn/.test(document.getElementById('view').textContent), null, { timeout: 20000 }).then(() => la('hỏi Mentor: học viên thấy câu trả lời', true), async () => la('hỏi Mentor: học viên thấy câu trả lời', false, (await hv.innerText('#view')).slice(0, 300))); await anh(hv, 'hoi-mentor');

/* 6. Xuất bản nội dung */
await qt.goto(O + 'admin/'); await qt.waitForFunction(() => window.App && App.adm); const ten = 'Trung tâm thử ' + ma, khoa = await qt.evaluate(() => Object.keys(App.CONTACT).find((k) => /address|addr|diaChi/i.test(k)) || Object.keys(App.CONTACT)[0]);
await qt.evaluate(([k, v]) => localStorage.setItem('itts-admin-draft', JSON.stringify({ CONTACT: Object.assign({}, App.CONTACT, { [k]: v }) })), [khoa, ten]); await qt.goto(O + 'admin/xuat-ban/'); await qt.waitForSelector('[data-a=xuatban]:not([disabled])'); await anh(qt, 'xuat-ban-truoc');
await qt.click('[data-a=xuatban]'); await qt.click('.dlg button:has-text("Xuất bản")'); await qt.waitForFunction(() => /Đang dùng/.test(document.getElementById('admin').innerText)); await qt.waitForTimeout(500); await anh(qt, 'xuat-ban-sau');
la('xuất bản xong: hết mục chờ, có lịch sử', !(await qt.$('[data-a=xuatban]'))); const kh = await mo(390, 844); await kh.goto(O); await kh.waitForFunction(() => window.App && App.CONTACT); la('khách mở app thấy nội dung mới', (await kh.evaluate((k) => App.CONTACT[k], khoa)) === ten);
await qt.waitForFunction(() => window.App && App.CONTACT && document.readyState === 'complete'); await qt.evaluate(() => { const D = JSON.parse(JSON.stringify(App.CONTACT)); localStorage.setItem('itts-admin-draft', JSON.stringify({ CONTACT: Object.assign(D, { techWho: 'Người thứ hai' }) })); }); await qt.reload(); await qt.waitForSelector('[data-a=xuatban]:not([disabled])'); await qt.click('[data-a=xuatban]'); await qt.click('.dlg button:has-text("Xuất bản")'); await qt.waitForFunction(() => document.querySelectorAll('[data-a=xblai]').length > 0);
await qt.click('[data-a=xblai]'); await Promise.all([qt.waitForNavigation(), qt.click('.dlg button:has-text("Dùng lại")')]); await qt.waitForFunction(() => window.App && App.CONTACT); la('dùng lại bản cũ', (await qt.evaluate(() => App.CONTACT.techWho || '')) !== 'Người thứ hai');

/* 7. Cổng Mentor, đường dẫn sâu, nút Quay lại */
const mt = await mo(1366, 860, true); await mt.goto(O + 'mentor/'); await mt.waitForFunction(() => /Cổng Mentor/.test(document.body.innerText)); la('Cổng Mentor mở được', true); await anh(mt, 'cong-mentor');
await di(may2, '#/luyen-tap'); await di(may2, '#/khoa-hoc'); await may2.goBack(); await may2.waitForTimeout(500); la('nút Quay lại', /\/luyen-tap\//.test(may2.url()), may2.url()); await may2.goto(O + 'khoa-hoc/vstep-a2ft/buoi-1/'); await may2.waitForFunction(() => /Bài 1/.test(document.title)).catch(() => {}); la('mở thẳng link bài học', /Bài 1/.test(await may2.title()), await may2.title());
la('không trang nào gọi máy chủ Google cũ', !ngoai.size, [...ngoai]); la('không lỗi JavaScript', !loi.length, loi.slice(0, 3));
await b.close(); console.log(hong ? `${hong} chỗ hỏng` : 'Đi thử với database thật: đạt'); process.exit(hong ? 1 : 0);
