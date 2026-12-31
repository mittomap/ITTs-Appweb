#!/usr/bin/env node
/* TESTER THƯỜNG TRỰC (anh, 23/12/2026: "đừng để a tự phát hiện lỗi nữa. tester đâu"). Đi trên BẢN ĐANG CHẠY THẬT, không dùng máy chủ giả.
   Các bài kiểm khác dùng máy chủ giả luôn trả lời ngay nên không thấy: máy chủ thật chậm hoặc chưa cập nhật, Pages còn bản cũ, app âm thầm chạy bản mô phỏng.
     node scripts/tester-that.js [--v <mã bản dựng>] [--cho 10]     --v: bản phải đang được phục vụ; --cho: chờ tối đa mấy phút cho Pages cập nhật
     APP=... WEB=... để trỏ chỗ khác. Mã thoát 1 = có lỗi; dòng "LOI=" cuối cùng là tóm tắt cho scripts/bao-loi.js.
   Dữ liệu: chỉ đọc, không để lại gì trên máy chủ. Không xếp hàng, không tạo đơn, không gửi tin, không đụng ca trực, không lấy suất tài trợ.
   Lỗi nào anh báo mà bài kiểm không thấy thì thêm một bước vào đây. */
const { chromium } = require('./chu-thuong.js'), fs = require('fs'), path = require('path');
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ''; };
const caiDat = fs.readFileSync(path.join(__dirname, '../src/js/data/settings.js'), 'utf8');
const APP = (process.env.APP || 'https://mittomap.github.io/ITTs-Appweb/').replace(/\/*$/, '/'), WEB = (process.env.WEB || 'https://thetutors.edu.vn').replace(/\/*$/, '');
const MC = (caiDat.match(/https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec/) || [])[0], CHAM = 12000, DEMO = 'TN-SMVH-2026-SAOM'; /* mã trưởng nhóm trường demo, in công khai trên trang */
const cho = (ms) => new Promise((r) => setTimeout(r, ms)), loi = [];
const ok = (dat, ten, them) => { console.log((dat ? 'ok   ' : 'FAIL ') + ten + (dat || them == null ? '' : '  ·  ' + String(typeof them === 'string' ? them : JSON.stringify(them)).slice(0, 300))); if (!dat) loi.push(ten); return dat; };
const goi = async (u, p) => { const t = Date.now(); try { const r = await fetch(u, { method: p ? 'POST' : 'GET', body: p && new URLSearchParams(p), signal: AbortSignal.timeout(40000) }); return { j: await r.json(), ms: Date.now() - t }; } catch (e) { return { j: null, ms: Date.now() - t, e: e.message }; } };

(async () => {
  /* 1. Pages đang phục vụ đúng bản vừa đẩy */
  const V = arg('--v'), han = Date.now() + (+arg('--cho') || 0) * 6e4; let v = '';
  for (;;) { v = ((await goi(APP + 'version.json?t=' + Date.now())).j || {}).v || ''; if (!V || +v >= +V || Date.now() > han) break; await cho(20000); }
  ok(v && (!V || +v >= +V), 'app thật đang phục vụ bản mới', { thay: v, can: V });

  /* 2. Từng phần của máy chủ có trả lời, và nhanh hơn mức app chịu chờ. Chậm một lần thì hỏi lại; chậm cả ba lần mới là lỗi */
  for (const [a, k, ten] of [['mentor_ping', 'zoom', 'Hỏi Mentor'], ['mentor_ord_ping', 'ord', 'đơn hàng'], ['mentor_tk_ping', 'tk', 'tài khoản'], ['mentor_bai_ping', 'bai', 'bài thầy giao']]) {
    let r; for (let i = 0; i < 3; i++) { r = await goi(MC + (a === 'mentor_ping' ? '?action=' + a : ''), a === 'mentor_ping' ? null : { action: a }); if (r.j && r.j.ok && k in r.j && r.ms < CHAM) break; }
    ok(r.j && r.j.ok && k in r.j && r.ms < CHAM, `máy chủ ${ten} trả lời`, { ms: r.ms, e: r.e || (r.j && r.j.error) }); console.log(`       ${r.ms} ms`);
  }

  const b = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
  const may = async (dt) => { const c = await b.newContext(dt ? { viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh' } : { viewport: { width: 1366, height: 800 }, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh' });
    /* Lượt của máy không tính vào số liệu truy cập, quảng cáo */
    await c.route(/googletagmanager|google-analytics|facebook\.(com|net)|doubleclick|clarity/, (r) => r.abort());
    const p = await c.newPage(); p.setDefaultTimeout(20000); p.js = []; p.on('pageerror', (e) => p.js.push(e.message)); return p; };
  const buoc = async (ten, f) => { try { await f(); } catch (e) { ok(false, ten, e.message.split('\n')[0]); } };

  /* 3. Khách mở các trang chính, điện thoại và máy tính: có nội dung, không lỗi, không tràn ngang */
  for (const dt of [1, 0]) await buoc('khách mở app', async () => { const p = await may(dt), N = dt ? 'điện thoại' : 'máy tính';
    for (const r of ['', 'khoa-hoc/', 'luyen-tap/', 'thi-thu/', 'hoi-mentor/', 'mentor.html', 'admin.html']) { p.js.length = 0; await p.goto(APP + r, { waitUntil: 'load' }); await p.waitForFunction(() => document.body.innerText.trim().length > 60).catch(() => {}); await p.waitForTimeout(800);
      const o = await p.evaluate(() => ({ chu: document.body.innerText.trim().length, tran: document.documentElement.scrollWidth - innerWidth })); ok(o.chu > 60 && o.tran < 2 && !p.js.length, `${N}: /${r}`, Object.assign(o, { js: p.js.slice(0, 2) })); }
    await p.context().close(); });

  /* 4. Hỏi Mentor nối máy chủ thật, không chạy mô phỏng (lỗi tối 23/12: học viên thấy 2 người chờ, Mentor thấy 0) */
  await buoc('Hỏi Mentor nối máy chủ', async () => { const p = await may(1); await p.goto(APP + 'hoi-mentor/'); await p.waitForFunction(() => window.App && App.mq && App.mq.srv() !== 'wait', null, { timeout: 45000 }).catch(() => {});
    const st = await p.evaluate(() => (window.App && App.mq ? App.mq.srv() : 'thiếu')); ok(st === 'ok', 'Hỏi Mentor: app đang nối máy chủ thật, không chạy mô phỏng', st); await p.context().close(); });

  /* 4b. Đúng lỗi tối 23/12: máy chủ không trả lời thì app phải nói là chưa nối được, không bày người chờ mẫu, không ghi Ngoài giờ như thật */
  await buoc('Hỏi Mentor khi máy chủ chậm', async () => { const p = await may(1); await p.route(/script\.google\.com/, () => { /* treo, không trả lời */ }); await p.goto(APP + 'hoi-mentor/'); await p.waitForFunction(() => window.App && App.mq); await p.waitForTimeout(14000);
    const o = await p.evaluate(() => ({ srv: App.mq.srv(), mau: ((App.mq.load ? App.mq.load() : {}).list || []).length, chu: document.querySelector('main').innerText.replace(/\s+/g, ' ').slice(0, 260) })); ok(o.srv === 'off' && !o.mau, 'Hỏi Mentor: máy chủ không trả lời thì app báo mất nối, không chạy hàng chờ mẫu', o); await p.context().close(); });

  /* 4c. Google chặn vài tên trường (sid, c): gửi thử đủ tên app dùng khi nộp Bài thầy giao tới lượt hỏi thăm, không ghi gì. 23/12/2026: nộp bài hỏng trên bản thật mà bài kiểm máy chủ giả vẫn xanh */
  await buoc('Nộp Bài thầy giao', async () => { const p = await may(1); await p.goto(APP); await p.waitForFunction(() => window.App && App.mq && App.MENTOR_ROOM);
    const o = await p.evaluate(async () => { try { if (App.sessionsThen) await new Promise((r) => { App.sessionsThen(r); setTimeout(r, 8000); }); if (!App.hw) return 'chưa tải'; const goc = window.fetch; let than = null; window.fetch = (u, x) => { than = new URLSearchParams(x.body.toString()); return Promise.reject(new Error('giữ lại')); };
      await App.hw.send('send', { uid: 'kiemthu', sid: 't45s1', cid: 'toeic-450', bt: 'Bài 1', tid: 't1', tt: 'thử', de: 'đề', text: 'thử', link: '', keep: '' }); window.fetch = goc; than.set('action', 'mentor_bai_ping'); const r = await (await goc(App.hw.api(), { method: 'POST', body: than })).json(); return r.ok ? 'ok' : JSON.stringify(r); } catch (e) { return String(e.message || e); } }); ok(o === 'ok', 'Bài thầy giao: Google nhận đủ các trường khi nộp bài', o); await p.context().close(); });

  /* 5. Tài trợ thành viên, hai phía, chỉ đọc: trưởng nhóm demo thấy một mã chưa dùng, thành viên mở đúng mã đó, gói và hạn hai bên như nhau.
        Không lấy mã mới: mỗi lượt để lại một dòng Đã thu hồi trong danh sách của trường demo. Lấy, thu hồi, kích hoạt đã có tai-tro-test.js */
  await buoc('voucher hai phía', async () => { const D = (await goi(MC, { action: 'mentor_afi_me', tok: DEMO })).j; if (!ok(D && D.ok && D.progs.length, 'trưởng nhóm demo đăng nhập', D && D.error)) return;
    const g = D.grants.find((x) => x.st === 'new' && !x.held && !x.ph && x.until > Date.now()); if (!g) { console.log('       trường demo không còn mã chưa dùng, bỏ qua bước mở mã'); return; }
    const p = await may(1); await p.goto(WEB + '/thanh-vien-dac-biet/TV-' + String(g.c).replace(/^TV-?/, '')); await p.waitForSelector('.afi-vc').catch(() => {}); const tx = await p.evaluate(() => document.body.innerText);
    ok(p.url().startsWith(APP), 'link voucher cũ trên web tự sang app', p.url()); ok(/Tạo tài khoản/i.test(tx) && !p.js.length, 'thành viên mở mã: thấy voucher và nút Tạo tài khoản', p.js[0] || tx.slice(0, 260));
    ok(tx.includes(g.months + ' tháng') && tx.includes(new Date(g.until + 7 * 36e5).toISOString().slice(0, 10).split('-').reverse().join('/')), 'voucher: số tháng và hạn mã giống bên trưởng nhóm', { thang: g.months, trang: tx.slice(0, 260) }); await p.context().close();
  });

  /* 6. Web và app cùng một giá, link từ web sang app mở được */
  await buoc('web khớp app', async () => { const a = await may(0), w = await may(0); await a.goto(APP + 'khoa-hoc/'); await a.waitForFunction(() => window.App && App.orderCalc && App.COURSES.length);
    const G = await a.evaluate(() => [1, 3, 6, 12].map((m) => { const c = App.COURSES.find((x) => x.exam === 'VSTEP'); return (App.orderCalc({ items: [{ cid: c.id, plan: 'mo:' + m }] }).lines[0] || {}).price; }));
    for (const r of ['/', '/vstep/', '/aptis/', '/toeic/']) { w.js.length = 0; await w.goto(WEB + r); ok(!w.js.length && (await w.evaluate(() => document.documentElement.scrollWidth - innerWidth)) < 2, 'web mở được: ' + r, w.js[0]); }
    await w.goto(WEB + '/vstep/'); const tx = (await w.content()).replace(/\s/g, ' '), so = G[0].toLocaleString('vi-VN').replace(/,/g, '.'); ok(tx.includes(so), 'giá 1 tháng VSTEP trên web bằng app', so);
    const L = await w.evaluate((app) => [...new Set([...document.querySelectorAll('a[href]')].map((x) => x.href.split(/[?#]/)[0]).filter((h) => h.toLowerCase().startsWith(app.toLowerCase())))], APP);
    /* Địa chỉ sâu do 404.html của Pages mở (mã 404 là bình thường) nên phải xem màn hình, không xem mã trả về */
    for (const h of L.slice(0, 8)) { a.js.length = 0; await a.goto(h); await a.waitForFunction(() => window.App && document.querySelector('main h1, main h2, .page h1, h1')).catch(() => {}); await a.waitForTimeout(700); const t = await a.evaluate(() => document.body.innerText); ok(t.trim().length > 80 && !/không tìm thấy trang|trang này không có|không có trang/i.test(t) && !a.js.length, 'link web sang app: ' + h.slice(APP.length), a.js[0] || t.slice(0, 160)); } await a.context().close(); await w.context().close(); });

  await b.close(); console.log(loi.length ? `tester-that: ${loi.length} lỗi` : 'tester-that: đạt hết'); console.log('LOI=' + loi.slice(0, 3).map((x) => x + '.').join(' ')); process.exit(loi.length ? 1 : 0);
})().catch((e) => { console.log('FAIL tester dừng giữa chừng: ' + e.message + '\nLOI=Tester dừng giữa chừng.'); process.exit(1); });
