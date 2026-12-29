/* Link không dấu # (src/js/duong-dan.js, scripts/trang-tinh.js). Chặn: code đọc location.hash, link ra ngoài còn '/#/', trang tĩnh thiếu hay cũ.
   Kiểm thật như GitHub Pages: app nằm ở thư mục con /ITTs-Appweb/ và ở gốc tên miền; mở thẳng, tải lại, link cũ, Back, chuột phải, tab mới, admin, Mentor, khung nhúng.
   Chạy: python3 scripts/may-chu.py & node scripts/link-test.js   (~40 giây; smoke-test.js tự gọi; tự mở thêm máy chủ thư mục con) */
/* Tài khoản mẫu mở được nhiều kỳ thi nên #/luyen-tap, #/thi-thu đổi thành tab đang xem (kho-de-vstep) */
const { chromium } = require('./chu-thuong.js'), fs = require('fs'), path = require('path'), { spawn, execSync } = require('child_process');
const R = path.join(__dirname, '..'), CON = +process.env.CONG_CON || 8767; let fail = 0;
const ok = (c, m) => { if (!c) fail++; console.log((c ? 'ok   ' : 'FAIL ') + m); };
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

/* 1. Rà code */
const bad = [], ngoai = [];
walk(path.join(R, 'src')).filter((f) => /\.(js|json)$/.test(f) && !/duong-dan\.js|guidebook-shots|chu-cu\.js/.test(f)).forEach((f) => fs.readFileSync(f, 'utf8').split('\n').forEach((l, i) => {
  const at = path.relative(R, f) + ':' + (i + 1);
  if (/(?<!\.)\b(?:window\.)?location\.hash\b/.test(l) && !/location\.pathname \+ '\?' \+ q\.toString\(\)|location\.reload\(\)/.test(l)) bad.push(at);
  if (/https?:\/\/[^\s'"`]*#\//.test(l) || (/location\.href\.(split|replace)\([^)]*#/.test(l) && !/A\.loc\.clean/.test(l))) ngoai.push(at);
}));
ok(!bad.length, 'code dùng A.loc.hash, không đọc location.hash ' + bad.join(', '));
ok(!ngoai.length, 'link đầy đủ gửi ra ngoài không có #/ (dùng A.loc.link) ' + ngoai.join(', '));
const gocs = JSON.parse(fs.readFileSync(path.join(R, 'src/dia-chi.json'), 'utf8')).goc, MF = JSON.parse(fs.readFileSync(path.join(R, 'dist/trang-tinh.json'), 'utf8'));
ok(MF.every((f) => fs.existsSync(path.join(R, f))), `đủ ${MF.length} trang tĩnh`);
const dup = MF.filter((f) => /\?v=\d{6}|dist\/hv-/.test(fs.readFileSync(path.join(R, f), 'utf8'))); ok(!dup.length, 'trang tĩnh không mang số phiên bản build ' + dup.slice(0, 3));

(async () => {
  const sv = spawn('python3', [path.join(__dirname, 'may-chu.py'), String(CON), '/ITTs-Appweb/'], { cwd: R, stdio: 'ignore' });
  const b = await chromium.launch(); await new Promise((r) => setTimeout(r, 700));
  try {
    for (const G of [process.env.BASE || 'http://localhost:8765/', `http://localhost:${CON}/ITTs-Appweb/`]) {
      const c = await b.newContext({ viewport: { width: 1280, height: 800 } }), p = await c.newPage(), errs = []; const ten = G.replace(/^https?:\/\/[^/]+/, '');
      p.on('pageerror', (e) => errs.push(e.message)); p.on('response', (r) => { if (r.status() >= 400 && r.request().resourceType() !== 'document' && r.url().indexOf(G) === 0) errs.push(r.status() + ' ' + r.url()); });
      const cho = () => p.waitForFunction(() => window.App && App.loc && App.curView && App.curView(), null, { timeout: 15000 }), url = () => p.url().slice(G.length - 1);
      const mo = async (u) => { await p.goto('about:blank'); const r = await p.goto(G + u); await cho(); await p.waitForTimeout(150); return r.status(); };
      const dang = async (u, m) => { await p.waitForTimeout(250); const h = await p.evaluate(() => App.loc.hash), nf = /Không tìm thấy/.test(await p.locator('#app').innerText()); ok(url() === u && !nf && !errs.length, `${ten} ${m} → ${url()} (${h})${nf ? ' KHÔNG TÌM THẤY' : ''} ${errs.join(' | ')}`); errs.length = 0; };
      await mo(''); await p.evaluate(() => { sessionStorage.setItem('itts-login', 'demo'); localStorage.setItem('itts-login-last', 'demo'); });
      ok(await mo('luyen-tap/') === 200, ten + ' trang chính trả mã 200'); await dang('/luyen-tap/kho-de-vstep/', 'mở thẳng');
      ok(await mo('thi-thu/mock-olms-v01/') === 200, ten + ' đề thi thử trả mã 200'); await dang('/thi-thu/mock-olms-v01/', 'mở thẳng link sâu');
      { const cn = await p.evaluate(() => [...document.querySelectorAll('link[rel="canonical"]')].map((x) => x.getAttribute('href'))); ok(cn.length === 1 && cn[0].endsWith('/thi-thu/mock-olms-v01/'), ten + ' trang con giữ địa chỉ chuẩn của mình sau khi nạp app: ' + cn); }
      await p.reload(); await cho(); await dang('/thi-thu/mock-olms-v01/', 'tải lại');
      await mo('khoa-hoc/vstep-b1ft/buoi-1/phan-1/'); await dang('/khoa-hoc/vstep-b1ft/buoi-1/phan-1/', 'buổi học (qua 404.html)');
      await mo('khoa-hoc/vstep-b1ft/buoi-1/phan-1'); await dang('/khoa-hoc/vstep-b1ft/buoi-1/phan-1/', 'thiếu dấu / cuối');
      const anh = await p.evaluate(() => [...document.images].filter((x) => x.complete && !x.naturalWidth && x.src).map((x) => x.src)); ok(!anh.length, ten + ' ảnh ở địa chỉ nhiều cấp ' + anh.slice(0, 3));
      /* Link cũ */
      await mo('#/thi-thu'); await dang('/thi-thu/kho-de-vstep/', 'link cũ #/thi-thu');
      await mo('index.html#/luyen-tap/doc/de-1'); await dang('/luyen-tap/doc/de-1/', 'link cũ index.html#/…');
      await mo('index.html?v=123&utm_source=zalo#/practice'); await dang('/luyen-tap/kho-de-vstep/?utm_source=zalo', 'link cũ đời đầu, giữ utm, bỏ số phiên bản');
      const ve = 'abcdefghijklmnopqrstuvwx'; await mo('#/thanh-vien-dac-biet/TV-ABCD-2345?ve=' + ve); await dang('/thanh-vien-dac-biet/TV-ABCD-2345/?ve=' + ve, 'voucher cũ giữ mã và vé');
      ok(await p.evaluate(() => App.loc.hash) === '#/thanh-vien-dac-biet/TV-ABCD-2345?ve=' + ve, ten + ' app đọc được vé'); await p.evaluate(() => { App._skipGuard = true; App.loc.hash = '#/luyen-tap'; }); await dang('/luyen-tap/kho-de-vstep/', 'rời trang voucher thì bỏ vé');
      await mo('thanh-vien-dac-biet/TV-ABCD-2345'); await dang('/thanh-vien-dac-biet/TV-ABCD-2345/', 'voucher địa chỉ sạch');
      await mo('tu-van/'); await dang('/khoa-hoc/', 'đã đăng nhập mở link Tư vấn'); ok(await p.locator('.co-back[data-ctab="own"]').count() === 1, ten + ' mở đúng tab Tư vấn đạt mục tiêu');
      await mo('luyen-tap//'); await dang('/luyen-tap/kho-de-vstep/', 'thừa dấu / cuối');
      await mo('?ky=aptis&utm_source=fb'); await p.evaluate(() => { App.loc.hash = '#/thi-thu'; }); await dang('/thi-thu/kho-de-vstep/', 'sang trang khác thì bỏ tham số từ web');
      /* Đi lại trong app */
      await mo(''); const n0 = await p.evaluate(() => { window.__song = 1; return history.length; });
      await p.click('.side .nav-kho[href$="kho-de-vstep"]'); await dang('/luyen-tap/kho-de-vstep/', 'bấm menu'); await p.click('.side .nav-kho[href$="kho-de-vstep"]'); await p.waitForTimeout(100);
      ok(await p.evaluate(() => history.length) === n0 + 1, ten + ' bấm lại mục đang mở không thêm lịch sử');
      await p.click('.side a[href="#/thi-thu"]'); await dang('/thi-thu/kho-de-vstep/', 'bấm mục khác'); await p.goBack(); await dang('/luyen-tap/kho-de-vstep/', 'Back');
      ok(/Luyện tập VSTEP/.test(await p.title()), ten + ' Back đổi cả nội dung'); await p.goForward(); await dang('/thi-thu/kho-de-vstep/', 'tiến');
      await p.goBack(); await p.goBack(); await dang('/', 'Back về Trang chủ'); ok(await p.evaluate(() => window.__song === 1), ten + ' đi lại không tải lại trang');
      /* Địa chỉ người dùng thấy: rê chuột, chuột phải, tab mới */
      const link = p.locator('.side a[href="#/thi-thu"], .side a[href$="/thi-thu/"]').first(); await p.mouse.move(900, 600); await link.hover();
      ok(await link.evaluate((a) => a.href) === G + 'thi-thu/', ten + ' rê chuột, sao chép link ra địa chỉ sạch');
      const [t2] = await Promise.all([c.waitForEvent('page'), link.click({ modifiers: ['Control'] })]); await t2.waitForFunction(() => window.App && App.curView && App.curView()); ok(t2.url() === G + 'thi-thu/', ten + ' mở tab mới: ' + t2.url()); await t2.close();
      ok(await p.evaluate(() => App.loc.link('#/thi-thu/de-1')) === G + 'thi-thu/de-1/', ten + ' A.loc.link');
      /* Trang quản trị, Cổng Mentor */
      const pa = await c.newPage(); pa.on('pageerror', (e) => errs.push('admin ' + e.message));
      const ad = async (u, w) => { await pa.goto('about:blank'); await pa.goto(G + u); await pa.waitForFunction(() => window.App && App.loc && document.getElementById('admin').children.length); await pa.waitForTimeout(400); ok(pa.url() === G + w && !errs.length && !(await pa.locator('.qtr-crash').count()), `${ten} ${u} → ${pa.url().slice(G.length - 1)} ${errs.join(' | ')}`); errs.length = 0; };
      await pa.goto(G); await pa.evaluate(() => { sessionStorage.setItem('itts-login', 'admin'); });
      await ad('admin.html#/khoa-hoc', 'admin/khoa-hoc/'); await ad('admin/xuat-ban/', 'admin/xuat-ban/'); await ad('admin/', 'admin/'); await pa.reload(); await pa.waitForTimeout(800); ok(pa.url() === G + 'admin/', ten + ' admin tải lại');
      await ad('admin/soan/khoa-hoc/vstep-b1ft/0/', 'admin/soan/khoa-hoc/vstep-b1ft/0/'); const fr = pa.frames().find((f) => /pv=1/.test(f.url())); ok(fr && /#\//.test(fr.url()), ten + ' khung xem trước chạy: ' + (fr && fr.url().slice(G.length - 1)));
      await pa.goto('about:blank'); await pa.goto(G + 'mentor.html'); await pa.waitForTimeout(700); ok(pa.url().indexOf(G + 'mentor/') === 0, ten + ' Cổng Mentor: ' + pa.url().slice(G.length - 1));
      await pa.goto('about:blank'); await pa.goto(G + 'mentor/lich-ca/'); await pa.waitForTimeout(700); ok(pa.url().indexOf(G + 'mentor/') === 0 && /Mentor/.test(await pa.title()), ten + ' Cổng Mentor mở thẳng: ' + await pa.title());
      /* Khung nhúng (như artifact) giữ #, vẫn đi lại được */
      await pa.goto('about:blank'); await pa.goto(G + 'version.json'); await pa.evaluate((g) => { document.body.innerHTML = `<iframe src="${g}index.html" style="width:1200px;height:700px"></iframe>`; }, G); await pa.waitForTimeout(1500);
      const f = pa.frames()[1]; await f.evaluate(() => { location.hash = '#/thi-thu'; }); await f.waitForFunction(() => /kho-de-vstep$/.test(location.hash), null, { timeout: 10000 }).catch(() => 0); /* máy bận thì 300 ms chưa đủ */ ok(/#\/thi-thu\/kho-de-vstep$/.test(f.url()), ten + ' khung nhúng giữ #');
      const r4 = await p.request.get(G + 'dist/khong-co.js'); ok(r4.status() === 404, ten + ' file thiếu trả 404');
      await c.close();
    }
    /* Thẻ chia sẻ */
    const h = fs.readFileSync(path.join(R, 'thi-thu/index.html'), 'utf8'); ok(h.includes(`content="${gocs}thi-thu/"`) && /og:image/.test(h), 'thẻ chia sẻ có địa chỉ, ảnh'); ok(/og:image/.test(fs.readFileSync(path.join(R, 'index.html'), 'utf8')), 'trang gốc có thẻ chia sẻ');
    { const t = fs.readFileSync(path.join(R, 'index.html'), 'utf8').split('</head>')[0]; ok(['rel="canonical"', 'og:title', 'og:image"', 'twitter:card'].every((x) => t.split(x).length === 2), 'trang gốc: mỗi thẻ chia sẻ đúng một dòng'); }
    /* Google (docs/luong/lien-ket-web.md): bản GitHub Pages luôn noindex. Trang được lên Google ở bản chính là RULES.seo: chỉ trang khách mở được, không mang từ khóa của web giới thiệu.
       Bản chính bật, tắt đúng chưa: next/scripts/kiem-google.mjs */
    { const all = JSON.parse(fs.readFileSync(path.join(R, 'dist/trang-tinh.json'), 'utf8')).filter((x) => !/^(admin|mentor)\/|^404/.test(x)).concat('index.html', 'huong-dan/index.html');
      const sai = all.filter((x) => !/<meta name="robots" content="noindex/.test(fs.readFileSync(path.join(R, x), 'utf8').split('</head>')[0]));
      ok(all.length > 20 && !sai.length, `Google: ${all.length} trang bản Pages đang chặn` + (sai.length ? ', sai (chạy lại ./scripts/build.sh): ' + sai.slice(0, 5).join(', ') : ''));
      ok(!fs.existsSync(path.join(R, 'robots.txt')) || !/^Disallow: \/\s*$/m.test(fs.readFileSync(path.join(R, 'robots.txt'), 'utf8')), 'robots.txt không cấm cả app');
      const S = JSON.parse(fs.readFileSync(path.join(R, 'dist/seo.json'), 'utf8')).seo, K = Object.keys(S).filter((k) => S[k] && S[k][0]);
      const kin = K.filter((k) => /^(tien-do|ho-so|dang-ky-thi|lo-trinh|bai-giao|hoi-mentor|gio-hang|thanh-toan|admin|mentor)|so-cau-sai/.test(k)); ok(!kin.length, 'Google: không có trang cần đăng nhập' + ' ' + kin.join(', '));
      const web = K.filter((k) => /^(tu-van|khoa-hoc|chon-lo-trinh|kiem-tra-dau-vao)/.test(k) || /luyện thi|khóa học|học phí|lộ trình|kiểm tra (trình độ|đầu vào)/i.test(S[k].join(' '))); ok(!web.length, 'Google: app không nhắm từ khóa của web giới thiệu' + ' ' + web.join(', '));
      const dai = K.filter((k) => S[k][0].length > 62 || S[k][1].length < 60 || S[k][1].length > 165); ok(K.length > 5 && !dai.length && new Set(K.map((k) => S[k][0])).size === K.length, `Google: ${K.length} trang có tiêu đề riêng, mô tả vừa độ dài` + ' ' + dai.join(', '));
      const c = await b.newContext(); await c.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false })); const q = await c.newPage(), tuong = [];
      for (const k of K) { await q.goto(`${process.env.BASE || 'http://localhost:8765/'}` + (k ? k + '/' : '')); await q.waitForFunction(() => { const m = document.querySelector('main'); return m && m.innerText.trim().length > 60; }, null, { timeout: 15000 }).catch(() => {}); if (await q.evaluate(() => { const t = (document.querySelector('main') || document.body).innerText, h = [...document.querySelectorAll('h1')].map((x) => x.textContent).join(' '); return t.length < 200 || /Đăng nhập để dùng phần này/.test(t) || /luyện thi|học phí|lộ trình/i.test(h); })) tuong.push(k); }
      ok(!tuong.length, 'Google: trang được lên thì khách đọc được, tiêu đề lớn không trùng ý web' + ' ' + tuong.join(', ')); await c.close(); }
  } catch (e) { ok(false, 'dừng giữa chừng: ' + e.message.split('\n')[0]); }
  await b.close(); sv.kill(); console.log(fail ? fail + ' lỗi' : 'all passed'); process.exit(fail ? 1 : 0);
})();
