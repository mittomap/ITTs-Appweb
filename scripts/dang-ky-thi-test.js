/* Đăng ký thi (docs/luong/dang-ky-thi.md): học viên gửi thông tin và tuần muốn thi, trung tâm nhận, tìm lịch, cập nhật, học viên thấy.
   Máy chủ = .gs THẬT chạy trong Node, không gọi mạng. python3 scripts/may-chu.py & node scripts/dang-ky-thi-test.js   (~40 giây)
   Biến môi trường: ORIGIN, SHOT=thư mục lưu ảnh. */
const { chromium } = require('./chu-thuong.js').hienThu();
const O = process.env.ORIGIN || 'http://localhost:8765/', SHOT = process.env.SHOT || '', may = require('./may-chu-gia')();
let fails = 0; const check = (ok, n, i) => { if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + n + (!ok && i !== undefined ? '  ·  ' + JSON.stringify(i).slice(0, 400) : '')); };
const api = (act, p) => may.post(Object.assign({ action: 'mentor_thi_' + act }, p));
const U1 = 'a'.repeat(32), U2 = 'b'.repeat(32), K = { key: may.KEY };
const thang = (n) => { const d = new Date(); const x = new Date(d.getFullYear(), d.getMonth() + n, 1); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0'); };
const info = { fullName: 'Trần Thị Hà', dob: '2002-03-04', gender: 'Nữ', birthPlace: 'Đồng Nai', ethnic: 'Kinh', nationality: 'Việt Nam', idType: 'CCCD', idNo: '075302001234', idIssue: '2021-05-20', idPlace: 'Bộ Công an', idExpiry: '', phone: '0987111222', email: 'ha@example.com', address: '1 Lê Lợi, TP.HCM', org: 'ĐH Mở', studentId: '', purpose: 'Khác', specialNote: '' };
const don = (x) => Object.assign({ exam: 'VSTEP', test: '', level: 'B1', month: thang(2), weeks: [2, 3], city: 'TP.HCM', need: '', note: '', info }, x);

const mayChu = () => {
  check(api('ping').thi === 1 && api('la').error === 'action' && api('my').error === 'uid', 'ping; hành động lạ, thiếu mã người gửi thì từ chối');
  check(['list', 'idno', 'set', 'rm'].every((a) => api(a, { id: 'x' }).error === 'key' && api(a, { id: 'x', key: 'sai' }).error === 'key'), 'không có mật khẩu thì không xem, không sửa được');
  check(['fullName', 'dob', 'phone', 'idNo'].every((k) => api('send', { uid: U1, id: 'er1', o: don({ info: Object.assign({}, info, { [k]: '' }) }) }).error === 'data'), 'thiếu tên, ngày sinh, số điện thoại, số giấy tờ thì từ chối');
  let r = api('send', { uid: U1, id: 'er1', o: don() }); check(r.ok && r.o.status === 'received' && r.o.info.idNo === '••••1234' && !('owner' in r.o), 'gửi được, số giấy tờ trả về chỉ còn 4 số cuối', r);
  check(api('send', { uid: U1, id: 'er1', o: don() }).ok && api('list', K).list.length === 1, 'gửi lại vì mạng: không thành hai đăng ký');
  check(api('send', { uid: U1, id: 'er2', o: don() }).error === 'open' && api('send', { uid: U1, id: 'er2', o: don({ exam: 'APTIS', test: 'Aptis ESOL General' }) }).ok, 'mỗi kỳ thi một đăng ký đang mở');
  check(api('my', { uid: U2 }).list.length === 0 && ['cancel', 'del'].every((a) => api(a, { uid: U2, id: 'er1' }).error === 'id') && api('send', { uid: U2, id: 'er1', edit: '1', o: don() }).error === 'id', 'người khác không xem, không sửa, không hủy được');
  r = api('send', { uid: U1, id: 'er1', o: don({ info: Object.assign({}, info, { org: 'ĐH Mở TP.HCM' }) }) }); check(r.o.info.org === 'ĐH Mở TP.HCM' && api('list', K).list.length === 2, 'mất mạng, quay lại sửa rồi gửi lại: nhận bản mới');
  check(api('send', { uid: U1, id: 'er1', edit: '1', o: don({ info: Object.assign({}, info, { idNo: '••••1234' }) }) }).ok && api('send', { uid: U1, id: 'er1', edit: '1', o: don({ info: Object.assign({}, info, { idNo: '1234' }) }) }).error === 'data', 'số giấy tờ đã che hoặc sai dạng: không đè số thật');
  check(api('send', { uid: U1, id: 'er2', edit: '1', o: don() }).o.exam === 'APTIS', 'sửa không đổi được kỳ thi');
  check(!JSON.stringify(api('list', K)).includes('075302001234') && api('idno', { ...K, id: 'er1' }).idNo === '075302001234' && !('xem' in api('my', { uid: U1 }).list[0]) && api('list', K).list.some((x) => (x.xem || []).length), 'danh sách trong admin che số, bấm Hiện mới lấy số đầy đủ');
  r = api('send', { uid: U1, id: 'er1', edit: '1', o: don({ city: 'Hà Nội', info: Object.assign({}, info, { idNo: '' }) }) }); check(r.ok && r.o.city === 'Hà Nội' && api('idno', { ...K, id: 'er1' }).idNo === '075302001234', 'sửa mà để trống số giấy tờ thì giữ số cũ');
  const set = (o, upd) => api('set', { ...K, id: 'er1', upd, by: 'Hoa', o }), upd = r.o.upd;
  check(set({ status: 'finding' }, upd - 5).error === 'new', 'bản đã đổi thì không đè');
  check(set({ status: 'registered', place: 'ĐH Sư phạm' }, upd).error === 'date', 'đã đăng ký thi phải có nơi thi, ngày thi');
  r = set({ status: 'registered', place: 'ĐH Sư phạm', date: thang(2) + '-10', time: '7:30' }, upd); check(r.ok && r.o.by === 'Hoa', 'ghi lịch đã chốt', r);
  check(api('ok', { uid: U1, id: 'er1', upd: r.o.upd }).error === 'st', 'chỉ đồng ý khi trung tâm đang hỏi');
  { const s = (o, k) => api('set', { ...K, id: 'er1', upd: k, by: 'Hoa', o: Object.assign({ status: 'agree', place: 'ĐH Sư phạm', date: thang(2) + '-10' }, o) }); let a = s({}, r.o.upd); check(api('ok', { uid: U1, id: 'er1', upd: a.o.upd - 9 }).error === 'new' && api('ok', { uid: U2, id: 'er1', upd: a.o.upd }).error === 'id', 'đồng ý lịch cũ, người khác đồng ý: từ chối');
    a = api('ok', { uid: U1, id: 'er1', upd: a.o.upd }); check(a.ok && a.o.ok > 0, 'đồng ý lịch'); a = api('send', { uid: U1, id: 'er1', edit: '1', o: don({ month: thang(4) }) }); check(a.o.status === 'received' && !a.o.ok, 'đồng ý rồi đổi tuần: bỏ đồng ý, trung tâm tìm lại'); a = s({ date: thang(2) + '-17' }, a.o.upd); check(!a.o.ok, 'đổi ngày thì hỏi lại học viên'); s({ status: 'registered' }, a.o.upd); }
  check(api('cancel', { uid: U1, id: 'er1' }).error === 'st' && api('send', { uid: U1, id: 'er1', edit: '1', o: don() }).error === 'st', 'đã đăng ký thi thì học viên không tự sửa, hủy');
  check(api('del', { uid: U1, id: 'er2' }).error === 'st' && api('cancel', { uid: U1, id: 'er2' }).ok && api('del', { uid: U1, id: 'er2' }).ok && api('list', K).list.length === 1, 'hủy rồi xóa hẳn');
  { const rows = may.sheets['Dang ky thi'].rows, i = rows.findIndex((x) => x[0] === 'er1'), n = rows[i].length - 1, o = JSON.parse(rows[i][n]); o.upd = o.at = Date.now() - 366 * 864e5; rows[i][n] = JSON.stringify(o); may.quenTam();
    api('send', { uid: U2, id: 'er3', o: don() }); check(api('list', K).list.map((x) => x.id).join() === 'er3', 'quá 12 tháng không cập nhật thì tự xóa'); }
  let last; for (let i = 0; i < 25; i++) last = api('send', { uid: U2, id: 'er3', edit: '1', o: don() }); check(last.error === 'many', 'gửi dồn dập thì chặn');
  check(api('rm', { ...K, id: 'er3' }).ok && api('list', K).list.length === 0, 'quản trị xóa');
};

(async () => {
  mayChu(); may.quenTam();
  const b = await chromium.launch(), loi = [];
  const mo = async (vp, them) => { const c = await b.newContext(Object.assign({ viewport: vp, deviceScaleFactor: SHOT ? 2 : 1 }, them)); await may.noi(c); const p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', (e) => loi.push(String(e))); return p; };
  const anh = async (p, ten) => { if (SHOT) { await p.evaluate(() => { document.querySelectorAll('.toast').forEach((x) => x.remove()); scrollTo(0, 0); }); await p.waitForTimeout(250); await p.screenshot({ path: SHOT + '/' + ten + '.png', fullPage: true }); } };
  const di = async (p, h) => { await p.evaluate((h) => { App.loc.hash = h; }, h); await p.waitForTimeout(350); };
  const tk = async (p, sdt, own) => { await p.addInitScript(() => { if (sessionStorage.getItem('itts-login') == null && !localStorage.getItem('itts-login-last')) sessionStorage.setItem('itts-login', ''); });
    await p.goto(O); await p.waitForFunction(() => window.App && App.loginDlg); await p.evaluate(() => App.loginDlg('', 'signup'));
    for (const [k, v] of [['n', 'Trần Thị Hà'], ['ph', sdt], ['pw', 'matkhau1'], ['pw2', 'matkhau1']]) await p.fill('#lg-' + k, v); await p.click('.lg-go');
    await p.waitForFunction(() => window.App && App.auth && App.auth.who && App.store && document.getElementById('view') && !document.querySelector('.lg-dlg'), null, { timeout: 15000 });
    await p.evaluate((own) => { const s = App.store.get(); s.ownedCourses = [].concat(...own.map((x) => App.pathOf(x))); App.store.save(); }, own); await p.reload(); await p.waitForFunction(() => window.App && App.store && document.getElementById('view') && document.getElementById('view').children.length); await p.waitForTimeout(500); };
  const bam = async (p, s) => { await p.click(s); await p.waitForTimeout(120); };
  const loiO = (p) => p.$$eval('.er-wiz .er-err', (L) => L.map((x) => x.innerText));

  const dt = await mo({ width: 390, height: 844 }, { isMobile: true, hasTouch: true }); await tk(dt, '0987111222', ['VSTEP', 'APTIS']);
  await di(dt, '#/dang-ky-thi'); await anh(dt, 'dt-1-trong');
  check(!/ngày thi gần|Đơn vị tổ chức|Lịch thi/.test(await dt.innerText('#view')), 'trang Đăng ký thi không còn bày lịch thi, đơn vị thi');
  /* anh 31/12/2026: chưa gửi lần nào thì mở mục Đăng ký thi là vào thẳng biểu mẫu, không qua trang giới thiệu, không lặp tên trang ở thanh trên */
  const dau = (p) => p.evaluate(() => ({ form: !!document.querySelector('#view .er-wiz [data-ex]'), gt: !!document.querySelector('#view .hz, #view .ph'), lap: (document.querySelector('.topbar').innerText.match(/Đăng ký thi/g) || []).length }));
  { const x = await dau(dt); check(x.form && !x.gt && x.lap <= 1, 'chưa gửi lần nào: Đăng ký thi mở thẳng biểu mẫu', x); await di(dt, '#/dang-ky-thi/moi'); const y = await dau(dt); check(y.form && y.lap <= 1, 'địa chỉ /moi: không lặp tên trang', y); await di(dt, '#/dang-ky-thi'); }
  await bam(dt, '[data-ex=APTIS]'); check(await dt.$$eval('#er-test option', (L) => L.length) === 5, 'APTIS: hỏi bài thi'); await bam(dt, '[data-ex=VSTEP]');
  check(!(await dt.$('#er-test')), 'VSTEP: không hỏi bài thi');
  await bam(dt, '[data-nav="1"]'); check((await loiO(dt)).length >= 2, 'bỏ trống bước 1: chỉ ra ô thiếu', await loiO(dt));
  const mos = await dt.$$eval('[data-mo]', (L) => L.map((x) => x.dataset.mo)); check(mos.length === 7 && mos[6] === 'none', 'chọn được 6 tháng tới hoặc chưa rõ', mos);
  await bam(dt, `[data-mo="${mos[0]}"]`); await bam(dt, '[data-we]'); check(!!(await dt.$('.er-soon')), 'tuần quá gần: nói trước có thể hết hạn nhận hồ sơ');
  await bam(dt, `[data-mo="${mos[2]}"]`); check(!(await dt.$('[data-we][aria-pressed=true]')), 'đổi tháng thì chọn lại tuần'); await bam(dt, '[data-we="2"]'); await bam(dt, '[data-we="3"]');
  await dt.selectOption('#er-level', 'B1'); await dt.fill('#er-city', 'TP.HCM'); await anh(dt, 'dt-2-buoc1'); await bam(dt, '[data-nav="1"]');
  await bam(dt, '[data-nav="1"]'); await anh(dt, 'dt-3-buoc2-loi'); check((await loiO(dt)).length >= 10, 'bỏ trống bước 2: chỉ ra từng ô', (await loiO(dt)).length);
  const dien = async (p, o) => { for (const [k, v] of Object.entries(o)) { const s = '#er-' + k; if ((await p.$eval(s, (e) => e.tagName)) === 'SELECT') await p.selectOption(s, v); else await p.fill(s, v); } };
  const I = { fullName: 'Trần Thị Hà', dob: '2002-03-04', gender: 'Nữ', birthPlace: 'Đồng Nai', ethnic: 'Kinh', idNo: '0753020012', idIssue: '2021-05-20', idPlace: 'Bộ Công an', phone: '0987111222', email: 'ha@example.com', address: '1 Lê Lợi, TP.HCM', org: 'ĐH Mở TP.HCM', purpose: 'Chuẩn đầu ra tốt nghiệp' };
  await dien(dt, I); await bam(dt, '[data-nav="1"]'); check((await loiO(dt)).join() === 'Số CCCD gồm 12 chữ số', 'CCCD thiếu số: báo đúng ô', await loiO(dt));
  await dien(dt, { idNo: '075302001234' }); check(!(await loiO(dt)).length, 'sửa ô sai thì lời báo mất ngay'); await dt.waitForTimeout(400); await dt.reload(); await dt.waitForSelector('.er-wiz'); check(await dt.inputValue('#er-idNo') === '075302001234' && !!(await dt.$('.er-restore')), 'tải lại trang: điền tiếp chỗ đang dở'); await anh(dt, 'dt-3-buoc2');
  await bam(dt, '[data-nav="1"]'); check(!(await dt.innerText('.er-wiz')).includes('075302001234'), 'trang xem lại che số giấy tờ'); await anh(dt, 'dt-4-buoc3');
  await bam(dt, '[data-nav="1"]'); check((await loiO(dt)).length === 1 && may.post({ action: 'mentor_thi_list', ...K }).list.length === 0, 'chưa đồng ý thì chưa gửi');
  await dt.check('[data-f=agree]'); await dt.route(/script\.google\.com/, (r) => r.abort()); await bam(dt, '[data-nav="1"]'); await dt.waitForSelector('.er-wiz [role=alert]'); await anh(dt, 'dt-5-mat-mang'); check(await dt.isChecked('[data-f=agree]') && /Trần Thị Hà/.test(await dt.innerText('.er-wiz')), 'mất mạng: báo tại chỗ, không mất thông tin');
  await dt.unroute(/script\.google\.com/); await bam(dt, '[data-nav="1"]'); await dt.waitForFunction(() => /dang-ky-thi\/er/.test(location.href), null, { timeout: 8000 }); await dt.waitForTimeout(400); await anh(dt, 'dt-6-da-gui');
  let L = may.post({ action: 'mentor_thi_list', ...K }).list; check(L.length === 1 && L[0].weeks.join() === '2,3' && L[0].info.ethnic === 'Kinh' && L[0].status === 'received', 'trung tâm nhận đủ thông tin', L);
  check(await dt.evaluate(() => { const d = JSON.stringify(Object.assign({}, localStorage)); return !d.includes('075302001234'); }), 'gửi xong thì máy học viên không giữ số giấy tờ đầy đủ');
  await di(dt, '#/dang-ky-thi'); check(!!(await dt.$('.er-card')) && !(await dt.$('.er-wiz')), 'đã gửi: Đăng ký thi là danh sách, xem lại được'); await anh(dt, 'dt-6b-danh-sach');
  await di(dt, '#/dang-ky-thi/moi'); check((await dau(dt)).lap <= 1, 'gửi thêm kỳ thi khác: không lặp tên trang'); await anh(dt, 'dt-6c-them'); check(!!(await dt.$('a.er-opt')), 'đã gửi VSTEP: chỗ chọn kỳ thi dẫn về đăng ký cũ');

  const qt = await mo({ width: 1366, height: 860 }); await qt.goto(O + 'admin.html#/ho-so-thi'); await qt.waitForSelector('#adm-p'); await anh(qt, 'qt-1-dang-nhap');
  await qt.fill('#adm-u', 'admin'); await qt.fill('#adm-p', 'admin'); await qt.keyboard.press('Enter'); await qt.waitForSelector('[data-pgl=examregs] tbody tr a'); await anh(qt, 'qt-2-danh-sach');
  const rowT = await qt.innerText('[data-pgl=examregs]'); check(/Trần Thị Hà/.test(rowT) && /0987111222/.test(rowT) && /Tuần 2, 3/.test(rowT), 'admin thấy đăng ký, tuần muốn thi', rowT);
  await qt.click('[data-pgl=examregs] tbody tr a'); await qt.waitForSelector('[data-erf=status]'); check(!(await qt.innerText('#admin')).includes('075302001234'), 'admin: số giấy tờ che sẵn');
  check(await qt.inputValue('[data-erwho]') === 'Quản trị', 'tên người làm điền sẵn theo tài khoản'); await qt.fill('[data-erwho]', '');  await qt.click('[data-era=no]'); await qt.waitForTimeout(200); check(!(await qt.innerText('#admin')).includes('075302001234'), 'chưa ghi tên thì chưa xem được số'); await qt.fill('[data-erwho]', 'Hoa'); await qt.click('[data-era=no]'); await qt.waitForFunction(() => document.body.innerText.includes('075302001234'), null, { timeout: 5000 }); check(true, 'bấm Hiện thấy số đầy đủ'); await qt.click('[data-era=no]');
  await qt.selectOption('[data-erf=status]', 'agree'); await qt.fill('[data-erwho]', 'Hoa'); await qt.click('[data-era=save]'); await qt.waitForTimeout(300); check(may.post({ action: 'mentor_thi_list', ...K }).list[0].status === 'received', 'chờ chốt lịch mà chưa ghi nơi, ngày: không lưu');
  await qt.fill('[data-erf=place]', 'Trường ĐH Sư phạm TP.HCM'); await qt.fill('[data-erf=date]', mos[2] + '-10'); await qt.fill('[data-erf=time]', '7:30'); await qt.fill('[data-erf=fee]', '1.800.000đ'); await qt.fill('[data-erf=msg]', 'Bạn thi được ngày này không?'); await anh(qt, 'qt-3-mot-dang-ky');
  await qt.click('[data-era=save]'); await qt.waitForTimeout(600); L = may.post({ action: 'mentor_thi_list', ...K }).list; check(L[0].status === 'agree' && L[0].by === 'Quản trị' && L[0].place.includes('Sư phạm'), 'lưu lịch tìm được', L[0]);

  await dt.goto(O); await dt.waitForTimeout(1500); check(/Chờ bạn chốt lịch/.test(await dt.innerText('#view')), 'Trang chủ học viên nhắc trả lời lịch thi', (await dt.innerText('#view')).slice(0, 300)); await anh(dt, 'dt-7-trang-chu');
  await dt.click('.er-remind'); await dt.waitForTimeout(500); const ct = await dt.innerText('#view'); check(/1\.800\.000đ/.test(ct) && /Bạn thi được ngày này không/.test(ct) && /Trường ĐH Sư phạm/.test(ct), 'học viên thấy nơi thi, lệ phí, lời nhắn'); await anh(dt, 'dt-8-cho-chot');
  await dt.click('[data-er=ok]'); await dt.waitForTimeout(500); check(may.post({ action: 'mentor_thi_list', ...K }).list[0].ok > 0 && /Bạn đã đồng ý/.test(await dt.innerText('#view')), 'học viên bấm đồng ý lịch, trung tâm nhận được');
  /* Học viên sửa trong lúc nhân viên đang gõ */
  await dt.click('a:has-text("Sửa thông tin"),a:has-text("Chọn tuần khác")'); await dt.waitForSelector('.er-wiz'); await dt.fill('#er-note', 'Mình chỉ thi được cuối tuần'); await bam(dt, '[data-nav="1"]'); check(await dt.inputValue('#er-idNo') === '' && /1234/.test(await dt.getAttribute('#er-idNo', 'placeholder')), 'sửa: số giấy tờ để trống, nhắc 4 số cuối'); await bam(dt, '[data-nav="1"]'); await dt.check('[data-f=agree]'); await bam(dt, '[data-nav="1"]'); await dt.waitForTimeout(700);
  await qt.selectOption('[data-erf=status]', 'registered'); await qt.click('[data-era=save]'); await qt.waitForSelector('.dlg'); check(/vừa thay đổi/.test(await qt.innerText('.dlg')), 'học viên vừa sửa: admin được báo, không đè'); await qt.click('.dlg .b-r, .dlg .qtr-btn.pri, .dlg [data-ok]').catch(() => qt.keyboard.press('Escape')); await qt.waitForTimeout(300);
  check(await qt.inputValue('[data-erf=status]') === 'registered' && /cuối tuần/.test(await qt.innerText('#admin')), 'phần admin đang gõ vẫn còn, thấy lời dặn mới'); await qt.click('[data-era=save]'); await qt.waitForTimeout(500);
  await dt.reload(); await dt.waitForTimeout(1200); const ct2 = await dt.innerText('#view'); check(/Đã đăng ký thi/.test(ct2) && !/Sửa thông tin/.test(ct2) && /Dùng ngày này/.test(ct2), 'đã đăng ký thi: khóa sửa, dùng ngày thi cho lộ trình'); await anh(dt, 'dt-9-da-dang-ky');
  check(await qt.evaluate(() => { const p = document.querySelector('.qtr'); return document.documentElement.scrollWidth <= innerWidth + 1 && !!p; }), 'admin không tràn ngang');

  const mt = await mo({ width: 1366, height: 860 }); await tk(mt, '0987111333', ['APTIS']); await di(mt, '#/dang-ky-thi'); await anh(mt, 'mt-1-trong'); check(!!(await mt.$('.er-wiz')), 'máy tính: vào thẳng biểu mẫu'); await di(mt, '#/dang-ky-thi/moi'); check(await mt.getAttribute('[data-ex=APTIS]', 'aria-pressed') === 'true', 'chỉ học APTIS: chọn sẵn APTIS');
  await bam(mt, '[data-mo=none]'); check(!(await mt.$('[data-we]')), 'chưa rõ tháng: không hỏi tuần'); await mt.selectOption('#er-level', 'B2'); await mt.fill('#er-city', 'Hà Nội'); await anh(mt, 'mt-2-buoc1'); await bam(mt, '[data-nav="1"]');
  check(!(await mt.$('#er-ethnic')) && !(await mt.$('#er-birthPlace')), 'APTIS: không hỏi dân tộc, nơi sinh'); await mt.fill('#er-fullName', 'Đặng Thị Hà'); check(/DANG THI HA/.test(await mt.innerText('[data-hint=fullName]')), 'tên không dấu trên chứng chỉ Aptis'); await mt.selectOption('#er-idType', 'Hộ chiếu'); await mt.waitForTimeout(150);
  const J = Object.assign({}, I, { fullName: 'Đặng Thị Hà', phone: '0987111333', idNo: 'C1234567', idExpiry: '2035-01-01' }); delete J.birthPlace; delete J.ethnic; await dien(mt, J); await anh(mt, 'mt-3-buoc2'); await bam(mt, '[data-nav="1"]'); await anh(mt, 'mt-4-buoc3'); await mt.check('[data-f=agree]'); await bam(mt, '[data-nav="1"]'); await mt.waitForTimeout(800); await anh(mt, 'mt-5-da-gui');
  L = may.post({ action: 'mentor_thi_list', ...K }).list; check(L.length === 2 && L.some((x) => x.exam === 'APTIS' && !x.month && !x.info.ethnic), 'APTIS chưa rõ lịch: vẫn gửi được'); await di(mt, '#/dang-ky-thi'); await anh(mt, 'mt-6-danh-sach');
  await di(mt, '#/dang-ky-thi/' + L.find((x) => x.exam === 'APTIS').id); await mt.click('[data-er=cancel]'); await mt.click('.dlg button:has-text("Hủy đăng ký")'); await mt.waitForTimeout(500); await mt.click('[data-er=del]'); await mt.click('.dlg button:has-text("Xóa hẳn")'); await mt.waitForTimeout(500); check(may.post({ action: 'mentor_thi_list', ...K }).list.length === 1, 'học viên hủy rồi xóa hẳn được');
  const tc = await mo({ width: 390, height: 844 }); await tk(tc, '0987111444', ['TOEIC']); await di(tc, '#/dang-ky-thi'); check(!(await tc.$('[data-er],.er-wiz')), 'chỉ học TOEIC: nói rõ chưa nhận đăng ký'); await anh(tc, 'dt-toeic');
  /* Tài khoản mẫu (anh 24/12/2026: tự test từ đầu tới cuối): vào thấy trống, gửi thật, admin thấy nhãn Mẫu, hủy rồi xóa được */
  { const de = await mo({ width: 390, height: 844 }); await de.addInitScript(() => { if (!localStorage.getItem('itts-exam-regs')) localStorage.setItem('itts-exam-regs', JSON.stringify([{ id: 'erdemo1', demo: 1, status: 'registered', exam: 'VSTEP', info: { fullName: 'A B' } }, { id: 'ercu', status: 'registered', exam: 'APTIS', info: { fullName: 'C D' } }])); }); await de.goto(O); await de.waitForTimeout(1500); await di(de, '#/dang-ky-thi'); await de.waitForTimeout(500); await anh(de, 'demo-1-trong');
    const n0 = may.post({ action: 'mentor_thi_list', ...K }).list.length; check(await de.evaluate(() => App.auth.who === 'demo' || App.auth.sample) && !(await de.$('.er-card, [data-er]')) && !(await de.evaluate(() => App.examRegs.all().length)), 'tài khoản mẫu: không có đăng ký mẫu, kể cả bản cũ còn trên máy');
    await di(de, '#/dang-ky-thi/moi'); await bam(de, '[data-ex=VSTEP]'); await bam(de, `[data-mo="${mos[2]}"]`); await bam(de, '[data-we="2"]'); await de.selectOption('#er-level', 'B1'); await de.fill('#er-city', 'TP.HCM'); await bam(de, '[data-nav="1"]'); await bam(de, '[data-er-mau]'); await anh(de, 'demo-2-dien-mau'); await bam(de, '[data-nav="1"]'); check(!!(await de.$('[data-f=agree]')), 'Điền thông tin mẫu: đủ ô bắt buộc', await loiO(de));
    await de.check('[data-f=agree]'); await bam(de, '[data-nav="1"]'); await de.waitForFunction(() => /dang-ky-thi\/er/.test(location.href), null, { timeout: 8000 }); const L2 = may.post({ action: 'mentor_thi_list', ...K }).list; check(L2.length === n0 + 1 && L2.some((x) => x.demo), 'tài khoản mẫu gửi tới máy chủ thật, có dấu mẫu');
    await qt.goto(O + 'admin.html#/ho-so-thi'); await qt.reload(); await qt.waitForSelector('[data-pgl=examregs] tbody tr'); check(/Mẫu/.test(await qt.innerText('[data-pgl=examregs]')), 'admin: đăng ký của tài khoản mẫu có nhãn Mẫu'); await anh(qt, 'demo-3-admin');
    await de.click('[data-er=cancel]'); await de.click('.dlg button:has-text("Hủy đăng ký")'); await de.waitForTimeout(500); await de.click('[data-er=del]'); await de.click('.dlg button:has-text("Xóa hẳn")'); await de.waitForTimeout(500); check(may.post({ action: 'mentor_thi_list', ...K }).list.length === n0, 'tài khoản mẫu: hủy rồi xóa để thử lại'); }
  /* Máy mới: đơn cũ từ máy chủ về sau khi trang đã mở. Chưa gõ gì thì sang danh sách; đang gõ thì giữ biểu mẫu, chữ đã gõ còn nguyên */
  for (const go of [false, true]) { const m = await mo({ width: 1366, height: 860 }); await tk(m, go ? '0987111555' : '0987111666', ['VSTEP']); await m.evaluate(() => { App.thi.pull = () => {}; }); await di(m, '#/dang-ky-thi'); await m.waitForSelector('.er-wiz');
    if (go) await m.fill('#er-city', 'Huế'); await m.evaluate(() => { App.thi.keep({ id: 'ercu9', exam: 'APTIS', status: 'received', month: '', weeks: [], city: 'Đà Nẵng', note: '', need: '', at: 1, upd: 1, info: { fullName: 'A B' } }); App.rerenderView(); }); await m.waitForTimeout(200);
    check(go ? await m.inputValue('#er-city').catch(() => '') === 'Huế' : !!(await m.$('.er-card')), go ? 'đang điền mà đơn cũ về: biểu mẫu giữ nguyên' : 'đơn cũ về từ máy chủ: sang danh sách');
    if (go) { await m.evaluate(() => { const o = App.examRegs.find('ercu9'); App.examRegs.put(Object.assign({}, o, { exam: 'VSTEP' })); App.rerenderView(); }); await bam(m, '[data-nav="1"]'); check(/Bạn đang có một đăng ký/.test(await m.innerText('.er-wiz')) && !!(await m.$('a.er-opt')), 'đơn cũ trùng kỳ thi đang điền: báo ngay ở bước 1, có đường mở đơn cũ'); } await m.context().close(); }
  check(!loi.length, 'không lỗi JS', loi); await b.close(); console.log(fails ? fails + ' lỗi' : 'Đạt hết'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error('FAIL ' + e.stack); process.exit(1); });
