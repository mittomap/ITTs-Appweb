/* Bản học thử (#/hoc-thu, anh 31/12/2026: "tài khoản demo chuyển sang link /hoc-thu cho an toàn"). Chạy: python3 scripts/may-chu.py & node scripts/hoc-thu-test.js (~1 phút; ANH=/tmp/ht chụp từng màn).
   1. Bốn học viên mẫu x máy tính, điện thoại: vào bằng nút ở trang Học thử, đi các màn; số liệu khớp nhau, không mốc tương lai, không TOEIC, không ghi localStorage, không gọi máy chủ.
   2. Màn chọn lúc vào: thứ bán, giá đọc từ Bảng giá (đổi thử thì đổi theo, tắt bán thì mất), module không chọn hiện như chưa mua, chọn thì mở.
   3. Tour đi hết mọi bước, không bước nào bị bỏ; đóng rồi xem tiếp, tải lại giữa chừng, làm thử một câu.
   4. An toàn: hộp đăng nhập từ chối demo, học viên thật không vào được, quản trị vào rồi thoát còn nguyên phiên, thoát là sạch, hai thẻ không dính nhau. */
const { chromium } = require('playwright'), fs = require('fs');
const O = (process.env.BASE || 'http://localhost:8765/index.html').replace(/index\.html.*$/, '') + 'dev.html', ANH = process.env.ANH;
if (ANH) fs.mkdirSync(ANH, { recursive: true });
let sai = 0, n = 0; const check = (ok, t, them) => { n++; if (!ok) { sai++; console.log('LỖI ' + t + (them ? ' · ' + String(them).slice(0, 300) : '')); } };
const CO = { mt: [1366, 768], dt: [390, 844] }, MAN = ['', 'khoa-hoc', 'lo-trinh', 'luyen-tap', 'luyen-tap/so-cau-sai', 'thi-thu', 'tien-do', 'hoi-mentor', 'module', 'ho-so', 'dang-ky-thi'];
(async () => {
  const b = await chromium.launch();
  const mo = async (co, ai) => { const c = await b.newContext({ viewport: { width: CO[co][0], height: CO[co][1] } }), p = await c.newPage(); p.goi = [];
    p.on('pageerror', (e) => check(false, 'lỗi JS ' + co, e.message)); p.on('console', (m) => { if (/Dữ liệu học thử/.test(m.text())) check(false, 'dựng dữ liệu lỗi', m.text()); });
    p.on('request', (r) => { if (r.method() !== 'GET' || /[?&]action=|\/api\//.test(r.url())) p.goi.push(r.method() + ' ' + r.url().slice(0, 120)); });
    await p.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, (r) => r.abort());
    await p.addInitScript((a) => { if (!sessionStorage.getItem('kk')) { sessionStorage.setItem('kk', '1'); sessionStorage.setItem('itts-login', a); } }, ai || '');
    await p.goto(O + '?thu=1#/hoc-thu'); await san(p); return p; }; /* ?thu=1: tự vào như người thật, app chỉ bỏ qua bước này với trình duyệt máy điều khiển */
  const san = async (p) => { await p.waitForFunction(() => window.App && App.auth && App.auth.trial && document.querySelector('#view > *, #full > *') && App.store.get().tests); await p.waitForTimeout(500); };
  const vao = async (p, hv, kem) => { if (hv === 'vstep' && !kem) return; await p.click('.try-bar [data-thuchon]'); await p.waitForSelector('.dlg-do'); await p.click(`[data-chai="${hv}"]`); if (kem) await kem();
    await p.evaluate(() => { window.__cu = 1; }); await p.click('.dlg-do [data-dlg="1"]'); await p.waitForFunction(() => !window.__cu); await san(p); }; /* đóng hộp thoại cũng là một lần lùi lịch sử, nên chờ trang mới bằng dấu __cu */
  const raKhach = async (p) => { await p.evaluate(() => { window.__cu = 1; }); await p.click('[data-tryend]'); await p.waitForFunction(() => !window.__cu && window.App && App.auth && App.auth.guest && document.querySelector('#view > *')); await p.waitForTimeout(300); };
  const di = async (p, h) => { await p.evaluate((x) => { App.loc.hash = '#/' + x; }, h); await p.waitForTimeout(450); return p.evaluate(() => (document.querySelector('#app') || document.body).innerText.replace(/\u00a0/g, ' ')); }; /* app tự thay dấu cách không ngắt để chữ khỏi rớt lẻ */
  const L = [];

  /* 1. Từng học viên mẫu */
  ['vstep', 'aptis', 'ca-hai', 'moi'].forEach((hv) => Object.keys(CO).forEach((co) => L.push(async () => {
    const p = await mo(co), T = `${hv} ${co}: `; await vao(p, hv); const cu = await p.evaluate(() => JSON.stringify(Object.entries(localStorage).sort())); p.goi.length = 0;
    const d = await p.evaluate(() => { const A = App, S = A.store.get(), nay = Date.now(), M = A.mentor(); const xa = [];
      const quet = (o, d) => { if (o == null) return; if (typeof o === 'number' && o > nay + 6e4 && o < nay + 3e11) xa.push(d + '=' + o); else if (typeof o === 'string' && /^20\d\d-\d\d-\d\dT/.test(o) && +new Date(o) > nay + 6e4) xa.push(d + '=' + o); else if (typeof o === 'object') Object.keys(o).forEach((k) => quet(o[k], d + '.' + k)); }; quet(S, '');
      const xong = A.COURSES.flatMap((c) => A.sessionsOf(c.id)).filter((s, i, L) => L.indexOf(s) === i && A.sessionStats(s).done).length;
      const mua = Math.min(...A.account().items.map((x) => x.at)), dau = Object.keys(S.activity || {}).filter((k) => S.activity[k]).sort()[0];
      return { xa, xong, items: A.account().items.length, mua, dau: dau ? +new Date(dau + 'T23:00') : 0, streak: A.store.streak(), tests: S.tests.length, diem: S.tests.map((t) => t.score10).filter((x) => x != null), toeic: JSON.stringify([S.goals, S.profile, S.tests, S.account]).match(/toeic/i), mt: M.left + (M.uLeft || 0), ten: S.profile.fullName, hoat: S.activity[A.today()], bd: A.hocThuBieuDo(S.course || 'vstep-b1ft') }; });
    check(!d.xa.length, T + 'có mốc ở tương lai', d.xa); check(!d.toeic, T + 'dữ liệu có TOEIC'); check(!d.hoat, T + 'hôm nay đã ghi có học'); check(!!d.ten, T + 'thiếu tên');
    if (hv === 'moi') check(!d.items && !d.xong && !d.tests && !d.streak && !d.mt, T + 'người mới phải trống', JSON.stringify(d));
    else { check(d.xong >= 2 && d.streak >= 4 && d.tests >= 3 && d.mt > 0, T + 'thiếu dữ liệu', JSON.stringify(d)); check(d.mua < d.dau, T + 'gói mua sau ngày học đầu'); check(d.diem.every((x) => x >= 4 && x <= 9.5), T + 'điểm lạ', d.diem);
      check(d.bd.baiHoc.xong >= 1 && d.bd.phutNgay.ds.slice(0, 6).filter((x) => x[1] > 0).length >= 4, T + 'biểu đồ rỗng', JSON.stringify(d.bd)); }
    for (const m of MAN) { const t = await di(p, m); check(!/toeic/i.test(t), T + '/' + m + ' còn chữ TOEIC', (t.match(/.{0,40}toeic.{0,40}/i) || [])[0]); check(!/NaN|undefined|Invalid Date/.test(t), T + '/' + m + ' chữ lỗi');
      check(await p.$('.try-bar [data-tryend]'), T + '/' + m + ' thiếu thanh học thử'); check(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), T + '/' + m + ' tràn ngang');
      if (m === 'ho-so') check(/Thoát học thử/.test(t) && !/Đăng xuất|· học viên mẫu|Xóa tài khoản/.test(t) && await p.$('[data-thuchon]'), T + 'Hồ sơ còn mục của tài khoản thật');
      if (m === 'hoi-mentor' && hv !== 'moi') check(/Đã trả lời/.test(t) && (hv === 'aptis' ? /45 giây/ : /Yours faithfully/).test(t), T + 'Hỏi Mentor thiếu câu của học viên');
      if (ANH) await p.screenshot({ path: `${ANH}/${hv}-${(m || 'nha').replace(/\//g, '-')}-${co}.png` }); }
    check(await p.evaluate(() => JSON.stringify(Object.entries(localStorage).sort())) === cu, T + 'có ghi vào localStorage'); check(!p.goi.length, T + 'có gọi máy chủ', p.goi);
    if (co === 'dt') { const p2 = await p.context().newPage(); await p2.goto(O + '#/'); await p2.waitForFunction(() => window.App && App.auth); check(await p2.evaluate(() => !App.auth.trial), T + 'thẻ khác cũng thành học thử'); await p2.close(); }
    if (hv === 'vstep') { /* bài xa bài đang học còn khóa; đề mở theo mức học thử, nói rõ là của bản học thử; vào giỏ hàng thì thoát sang học phí thật */
      const lk = await p.evaluate(() => { const s = App.sessionsOf('vstep-b1ft').find((x) => !App.sessionOpen('vstep-b1ft', x.id)); return s ? App.url.lesson(s.id).replace(/^#\//, '') : ''; }); check(lk, T + 'không bài nào khóa'); if (lk) { await di(p, lk); check(await p.$('[data-tryend="#/tu-van"]'), T + 'bài khóa thiếu lối sang tư vấn'); }
      check(/Bản học thử mở/.test(await di(p, 'thi-thu')), T + 'Thi thử không nói đây là mức của bản học thử');
      await p.evaluate(() => { App.loc.hash = '#/gio-hang'; }); await p.waitForSelector('.dlg [data-dlg="1"]', { timeout: 4000 }).catch(() => {}); await Promise.all([p.waitForNavigation(), p.click('.dlg [data-dlg="1"]')]); await p.waitForFunction(() => window.App && App.auth && App.auth.guest); check(await p.evaluate(() => /khoa-hoc/.test(App.loc.hash)), T + 'giỏ hàng không thoát sang học phí thật'); await p.context().close(); return; }
    await di(p, 'ho-so'); await Promise.all([p.waitForNavigation(), p.click('.try-bar [data-tryend]')]); await p.waitForFunction(() => window.App && App.auth && document.querySelector('#view > *'));
    check(await p.evaluate(() => App.auth.guest && !Object.keys(sessionStorage).some((k) => /^itts-thu(\||-kem|-tour)/.test(k))), T + 'thoát chưa sạch'); await p.context().close(); })));

  /* 2. Màn chọn, giá, module */
  L.push(async () => { const p = await mo('mt');
    await p.evaluate(() => { const A = App, g = A.GOAL.G || A.GOAL; Object.keys(g.mTable).forEach((k) => { g.mTable[k] = g.mTable[k].map((x) => x + 7300); }); A.MENTOR_UNITS.day.table[0] = 123400; A.MENTOR_UNITS.month.on = false; A.TUTOR.gia[0].gv = 345600; A.MODULES.vocab.gia = 98700; });
    const gia = await p.evaluate(() => { const A = App; return [A.goalMonthPrice(A.GOAL, 1, 'VSTEP').price, 123400, 345600, 98700].map((x) => A.money(x)); });
    check(await p.evaluate(() => App.auth.trial && App.auth.tryAi === 'vstep' && App.loc.hash === '#/'), 'mở link Học thử chưa vào thẳng app mẫu');
    await p.click('.try-bar [data-thuchon]'); await p.waitForSelector('.dlg-do'); const t = await p.evaluate(() => document.querySelector('.dlg-do').innerText.replace(/\u00a0/g, ' '));
    gia.forEach((g) => check(t.includes(g), 'màn chọn không theo Bảng giá: ' + g, t)); check(!/Theo tháng/.test(t), 'màn chọn còn gói Mentor đã tắt bán'); check(await p.$$eval('[data-chmod]', (x) => x.length) === 6, 'màn chọn thiếu module');
    await p.click('[data-chai="moi"]'); check(await p.$$eval('[data-chmod],[data-chmt]', (x) => x.every((y) => y.disabled)), 'chưa mua gói app mà chọn được phần mua thêm');
    await p.reload(); await san(p);
    await vao(p, 'aptis', async () => { await p.click('[data-chmod="dict"]'); await p.click('[data-chmod="shadow"]'); });
    await di(p, 'module/nghe-chep'); check(await p.$('[data-khoamod="dict"]'), 'module không chọn mà vẫn mở'); if (ANH) await p.screenshot({ path: `${ANH}/khoa-module-mt.png` });
    await di(p, 'module/shadowing'); check(!(await p.$('[data-khoamod]')), 'module đã chọn mà bị khóa');
    const tt = await di(p, 'module'); check((tt.match(/(?<!Phần )Mua thêm/gi) || []).length === 4, 'trang Module: số nhãn Mua thêm', (tt.match(/(?<!Phần )Mua thêm/gi) || []).length);
    await di(p, 'module/nghe-chep'); await Promise.all([p.waitForNavigation(), p.click('[data-thumod="dict"]')]); await san(p); check(!(await p.$('[data-khoamod]')) && await p.evaluate(() => App.auth.tryKem.mod.includes('dict')), 'bấm mở module mà chưa mở');
    await p.context().close(); });
  /* Khách thường, học viên thật: module vẫn mở hết */
  L.push(async () => { const p = await mo('mt'); await raKhach(p); check(await p.evaluate(() => App.modDs().every((m) => App.modCo(m.id))), 'khách bị khóa module'); await p.context().close(); });

  /* 3. Tour */
  [['vstep', 'mt'], ['vstep', 'dt'], ['aptis', 'dt'], ['ca-hai', 'mt'], ['moi', 'mt'], ['moi', 'dt']].forEach(([hv, co]) => L.push(async () => { const p = await mo(co), T = `tour ${hv} ${co}: `; await vao(p, hv);
    const N = await p.evaluate((h) => App.TOUR.filter((s) => s.on !== false && s.page === (h === 'moi' ? 'thumoi' : 'thu')).length, hv), buoc = () => p.waitForFunction(() => { const c = document.querySelector('.tour .tour-card'); return c && c.innerHTML && !c.classList.contains('swap'); }, null, { timeout: 9000 }).then(() => p.waitForTimeout(350)).then(() => p.evaluate(() => ({ t: document.querySelector('.tour-card small').textContent.replace(/\u00a0/g, ' '), at: document.querySelector('.tour-card').dataset.at })));
    const cho = async (i, at) => { await p.waitForFunction(([i, N]) => { const s = document.querySelector('.tour-card small'), c = document.querySelector('.tour-card'); return s && s.textContent.replace(/\u00a0/g, ' ').includes(`Bước ${i}/${N}`) && !c.classList.contains('swap'); }, [i, N], { timeout: 9000 }).catch(() => {}); const x = await buoc().catch(() => null); check(x && x.t.includes(`Bước ${i}/${N}`), T + 'không tới bước ' + i, x && x.t + ' ' + x.at); return x; };
    await p.click('[data-thutour]');
    for (let i = 1; i <= N; i++) { const x = await cho(i); if (!x) break; if (ANH) await p.screenshot({ path: `${ANH}/tour-${hv}-${i}-${co}.png` });
      if (i === 2) { await p.keyboard.press('Escape'); await p.waitForTimeout(500); check(/Xem tiếp/.test(await p.innerText('[data-thutour]').then((x) => x.replace(/\u00a0/g, ' '))), T + 'đóng giữa chừng mà không có nút xem tiếp'); await p.click('[data-thutour]'); await cho(2); }
      if (i === 3 && co === 'dt') { await p.evaluate(() => history.replaceState(history.state, '', location.pathname + '?tour=thu' + location.hash)); await p.reload(); await san(p); await cho(3); }
      if (x.at === 'cau') { await p.click('.tour [data-tour="lam"]'); await p.waitForTimeout(500); check(!(await p.$('.tour.in')), T + 'làm thử mà tour còn che');
        const o = await p.$('.card.quiz [data-act], .card.quiz [role=radio], .card.quiz .opt'); check(o, T + 'không thấy đáp án để bấm'); await p.evaluate(() => { document.querySelectorAll('.toast').forEach((t) => t.remove()); }); await p.click('[data-thutour]'); await cho(i + 1); continue; }
      if (i < N) await p.click('.tour [data-tour="next"]'); }
    check(await p.$('.tour [data-tour="tk"]') && await p.$('.tour [data-tour="tv"]'), T + 'bước cuối thiếu lối đi tiếp');
    await Promise.all([p.waitForNavigation(), p.click('.tour [data-tour="tv"]')]); await p.waitForFunction(() => window.App && App.auth && App.auth.guest); check(await p.evaluate(() => /tu-van/.test(App.loc.hash)), T + 'Tư vấn lộ trình không tới màn tư vấn'); await p.context().close(); }));

  /* Bấm Tiếp đúng lúc thẻ vừa hiện, màn còn đang cuộn tới chỗ chỉ (máy GitHub chậm 01/01/2027: bấm bị bỏ, tour đứng lại một bước) */
  L.push(async () => { const p = await mo('dt'), T = 'tour bấm sớm: '; await vao(p, 'aptis');
    await p.evaluate(() => { const o = new MutationObserver(() => { const b = document.querySelector('.tour [data-tour="next"]'); if (b) { o.disconnect(); window.__som = document.querySelector('.tour-card small').textContent; b.click(); b.click(); } }); o.observe(document.body, { childList: true, subtree: true }); });
    await p.click('[data-thutour]'); await p.waitForTimeout(4000); const r = await p.evaluate(() => [window.__som, (document.querySelector('.tour-card small') || {}).textContent].map((x) => String(x).replace(/\u00a0/g, ' ')));
    check(/Bước 1\//.test(r[0]) && /Bước 2\//.test(r[1]), T + 'phải sang đúng bước 2', r.join(' | ')); await p.context().close(); });

  /* 4. An toàn */
  L.push(async () => { const p = await mo('mt'); await raKhach(p); check(await p.evaluate(() => App.loc.hash === '#/'), 'Thoát không về trang chủ khách'); await p.evaluate(() => App.loginDlg('')); await p.waitForSelector('#lg-u'); await p.fill('#lg-u', 'demo'); await p.fill('#lg-p', '12345'); await p.press('#lg-p', 'Enter');
    await p.waitForSelector('[data-lg="demo"]', { timeout: 8000 }).catch(() => {}); check(await p.$('[data-lg="demo"]') && await p.evaluate(() => App.auth.guest), 'hộp đăng nhập chưa từ chối demo'); if (ANH) await p.screenshot({ path: `${ANH}/dang-nhap-mt.png` });
    await p.click('[data-lg="demo"]').catch(() => {}); await p.waitForTimeout(400); await san(p); check(await p.evaluate(() => App.auth.trial), 'nút không vào bản học thử'); await p.context().close(); });
  L.push(async () => { const p = await mo('mt', 'admin'); await vao(p, 'vstep'); await Promise.all([p.waitForNavigation(), p.click('[data-tryend]')]); await p.waitForFunction(() => window.App && App.auth); check(await p.evaluate(() => App.auth.isAdmin), 'quản trị thoát học thử thì mất phiên'); await p.context().close(); });
  L.push(async () => { const p = await mo('mt'); await raKhach(p); await Promise.all([p.waitForNavigation(), p.evaluate(() => { App.auth.signup({ name: 'Trần Văn Thử', phone: '0900000999', pass: 'abcde' }); })]); await p.waitForFunction(() => window.App && App.auth && !App.auth.guest);
    check(await p.evaluate(() => { App.auth.tryStart('vstep'); return !App.auth.trial && sessionStorage.getItem('itts-login') !== 'thu'; }), 'học viên thật bị đưa vào học thử'); check(!(await p.$('.try-bar')), 'học viên thật thấy thanh học thử'); await p.context().close(); });

  /* 5. Lỗi người duyệt bắt 31/12/2026: nút chết, câu báo đã gửi, quên phiên */
  L.push(async () => { const p = await mo('dt'); await vao(p, 'vstep'); await di(p, 'ho-so'); check(!(await p.$('[data-act="pfedit"]')), 'hồ sơ học thử còn nút Cập nhật thông tin');
    await Promise.all([p.waitForNavigation(), p.click('.pf-acts [data-login]')]); await p.waitForSelector('#lg-n', { timeout: 9000 }).catch(() => {}); check(await p.$('#lg-n') && await p.evaluate(() => App.auth.guest), 'Tạo tài khoản trong học thử không ra hộp tạo tài khoản');
    const t = (await p.innerText('.lg-dlg')).replace(/\u00a0/g, ' '); check(/không chuyển sang tài khoản mới/.test(t), 'hộp tạo tài khoản hứa chuyển bài của học viên mẫu', t); if (ANH) await p.screenshot({ path: `${ANH}/tao-tk-dt.png` }); await p.context().close(); });
  L.push(async () => { const p = await mo('mt'); await vao(p, 'moi'); await di(p, 'module/nghe-chep'); check(!(await p.$('[data-thumod]')) && await p.$('.card [data-thuchon]'), 'chưa có gói app mà mời mở module'); if (ANH) await p.screenshot({ path: `${ANH}/khoa-module-moi-mt.png` });
    await di(p, 'hoi-mentor'); const n0 = await p.evaluate(() => App.mq.freeLeft()); await p.evaluate(() => { document.querySelectorAll('.toast').forEach((t) => t.remove()); App.mentorAsk({ q: 'Câu 3', where: 'Bài 1' }); }); await p.waitForSelector('#mqa-text'); check(!(await p.$('.dlg [data-mqconsent]')), 'học thử còn hỏi đồng ý gửi cho Mentor');
    if (ANH) await p.screenshot({ path: `${ANH}/hoi-mentor-moi-mt.png` }); await p.fill('#mqa-text', 'Vì sao câu này chọn B?'); await p.click('.dlg [data-dlg="send"]'); await p.waitForTimeout(700); const t = await p.evaluate(() => [...document.querySelectorAll('[class*=toast],[class*=tst],[role=status],[role=alert]')].map((x) => x.innerText).join(' ').replace(/\u00a0/g, ' ')); check(/không gửi/.test(t) && !/Đã gửi/.test(t), 'học thử báo đã gửi câu hỏi', t); check(!/Mentor trả lời (từ|trong|lúc)|Đang chờ trả lời/.test((await p.innerText('[data-tour-at="mq-asks"]')).replace(/\u00a0/g, ' ')), 'câu hỏi thử còn hứa giờ trả lời'); check(await p.evaluate(() => App.mq.freeLeft()) === n0, 'học thử trừ lượt hỏi miễn phí'); await p.context().close(); });
  L.push(async () => { const p = await mo('mt'); await vao(p, 'vstep'); const r = await p.evaluate(() => { let x = 0; try { const r = new XMLHttpRequest(); r.open('POST', '/api/x'); } catch (e) { x = 1; } return [x, navigator.sendBeacon('/api/x', 'a'), !document.querySelector('.rp-btn')]; }); check(r[0] === 1 && r[1] === false, 'học thử còn gửi được bằng XHR, sendBeacon', r);
    await p.goto(p.url().split('#')[0].replace(/[^/]*$/, '') + 'admin.html'); await p.waitForFunction(() => window.App && App.auth); check(await p.evaluate(() => !App.auth.trial && !App.auth.isAdmin), 'học thử vào được trang quản trị'); check(await p.evaluate(() => sessionStorage.getItem('itts-login')) === 'thu', 'mở trang quản trị làm mất phiên học thử'); await p.context().close(); });

  const hang = process.env.CHI === 'loi' ? L.slice(-3) : L.slice(); /* CHI=loi: chỉ mục 5 */ await Promise.all(Array.from({ length: +process.env.SO || 4 }, async () => { while (hang.length) await hang.shift()().catch((e) => check(false, 'bài kiểm dừng giữa chừng', e.message)); }));
  await b.close(); console.log(sai ? `hoc-thu: ${sai} lỗi / ${n} ý` : `hoc-thu: đạt ${n} ý`); process.exit(sai ? 1 : 0);
})();
