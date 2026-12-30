/* Đổi một nơi thì mọi nơi phải đổi theo (anh, 22/12/2026): phần máy kiểm được ở phía app. smoke-test.js tự gọi, hoặc chạy riêng (~30 giây):
     python3 scripts/may-chu.py &  node scripts/dong-bo-test.js            thêm --chat: ảnh Sổ tay cũ cũng tính là lỗi (dùng trước khi báo xong)
   Có repo web đặt cạnh (../itts-app-web-info) thì kiểm thêm link từ app sang web. Phía web: scripts/kiem-tra-dong-bo.js của repo web.
   Phần máy không kiểm được: bảng đầu docs/checklist-dong-bo.md. */
const fs = require('fs'), path = require('path'); const { chromium } = require('./chu-thuong.js').hienThu(); const C = require('./dong-bo-chung.js');
const ROOT = path.join(__dirname, '..'), BASE = (process.env.BASE || 'http://localhost:8765/').replace(/index\.html.*$/, '').replace(/\/?$/, '/'), CHAT = process.argv.includes('--chat');
const WEB = [process.env.WEB, path.join(ROOT, '../itts-app-web-info')].filter(Boolean).find((d) => fs.existsSync(path.join(d, 'src/noi-dung.json')));
let fail = 0; const check = (ok, t, l = []) => { console.log((ok ? 'ok   ' : 'FAIL ') + t + (ok || !l.length ? '' : ':\n       ' + l.slice(0, 40).join('\n       ') + (l.length > 40 ? `\n       ... và ${l.length - 40} chỗ nữa` : ''))); if (!ok) fail++; };
const canh = (l, t) => { if (!l.length) return check(true, t); if (CHAT) return check(false, t, l); console.log(`XEM  ${t}:\n       ` + l.join('\n       ')); };
const di = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? di(path.join(d, e.name)) : [path.join(d, e.name)]);
const boChuThich = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (x) => x.replace(/[^\n]/g, ' '));

(async () => {
  const src = di(path.join(ROOT, 'src')).filter((f) => /\.js$/.test(f) && !/guidebook-shots|\/lib\//.test(f)).map((f) => [path.relative(ROOT, f), boChuThich(fs.readFileSync(f, 'utf8'))]);
  const ma = src.filter(([f]) => !/data\/(sessions-|practice|mock)/.test(f)), het = ma.map((x) => x[1]).join('\n');
  const b = await chromium.launch();
  try {
    const p = await (await b.newContext({ viewport: { width: 1280, height: 850 } })).newPage();
    await p.route(/script\.google\.com|youtube|thetutors\.edu\.vn/, (r) => r.abort());
    await p.addInitScript(() => { localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-admin-tour-off', '1'); });
    await p.goto(BASE + 'index.html'); await p.waitForFunction(() => window.App && App.views && App.TOUR, null, { timeout: 20000 });

    /* 1. Tour, hướng dẫn admin: mọi chỗ chỉ còn trong mã nguồn (smoke-test bỏ qua vài bước chỉ hiện lúc đang học, đang trực) */
    const T = await p.evaluate(() => ({ app: App.TOUR.filter((s) => s.on !== false).map((s) => [s.page || 'home', s.sel || s.at]), adm: (App.ADMIN_TOUR || []).filter((s) => s.on !== false).map((s) => [s.page, s.sel || s.at]) }));
    const thieu = [...T.app, ...T.adm].filter(([, at]) => at && /^[\w-]+$/.test(at) && at !== 'center' && !new RegExp(`(['"\`= ])${at}(['"\`])|tour-at=\\\\?["']?${at}\\b`).test(het)).map(([pg, at]) => `${pg}: ${at}`);
    check(!thieu.length, `tour app và hướng dẫn admin: ${T.app.length + T.adm.length} bước đều còn chỗ để chỉ`, thieu);

    /* 2. Mọi link trong app viết sẵn (nút, Sổ tay, trợ lý bé, tour, chữ admin) đều có trang */
    const ds = []; ma.filter(([f]) => !/routes\.js|^src\/admin|data\/admin-tour|flag/.test(f)).forEach(([f, s]) => { for (const m of s.matchAll(/(['"`])(#\/[a-z0-9][\w\/-]*)\1/g)) if (!/\/$/.test(m[2])) ds.push(m[2]); });
    const G = await p.evaluate(() => { const o = []; const di = (x, d) => { if (d > 9) return; if (typeof x === 'string') { const m = x.match(/^#\/[\w\/-]*$/); if (m) o.push(x); } else if (x && typeof x === 'object') Object.values(x).forEach((y) => di(y, d + 1)); };
      ['GUIDEBOOK', 'ASSIST', 'TOUR', 'SETTINGS', 'UI_TEXT', 'HOMEWORK'].forEach((k) => App[k] && di(App[k], 0)); return o; });
    /* đường dẫn của trang quản trị (nút Sửa trang này) và trang câu lạc bộ (app chuyển sang web) không phải trang học viên */
    const adm = src.filter(([f]) => /^src\/admin|admin-tour/.test(f)).map((x) => x[1]).join('\n'), CHO = (h) => { const g = h.slice(2).split('/')[0]; return g === 'thanh-vien-dac-biet' || new RegExp(`['"\`/]${g}['"\`/]`).test(adm); };
    const hv = await p.evaluate(() => Object.keys(App.url).map((k) => { try { return App.url[k](); } catch (e) { return ''; } }).filter((h) => /^#\/[\w\/-]+$/.test(h) && !/undefined/.test(h)));
    const cho = new Set(hv.map((h) => h.split('/')[1])), L = [...new Set([...ds, ...G, ...hv.filter((h) => !/\/$/.test(h))])].filter((h) => cho.has(h.split('/')[1]) || !CHO(h)), chet = await C.linkChet(p, BASE, L);
    { /* khách chưa đăng nhập cũng phải mở được */ const k = await (await b.newContext({ viewport: { width: 1280, height: 850 } })).newPage(); await k.addInitScript(() => { localStorage.setItem('itts-tour-off', '1'); sessionStorage.setItem('itts-login', ''); });
      await k.goto(BASE + 'index.html'); await k.waitForFunction(() => window.App && App.views && App.TOUR, null, { timeout: 20000 }); (await C.linkChet(k, BASE, L)).forEach((h) => chet.push(h + ' (khách chưa đăng nhập)')); await k.context().close(); }
    check(!chet.length, `link trong app: ${L.length} đường dẫn viết sẵn đều có trang`, chet);

    /* 3. Tên gọi cũ ở tour, Sổ tay, trợ lý bé, chữ trên app (chữ của cách bán cũ, ghi rõ "cách bán cũ" / "tắt Bán theo tháng", được giữ) */
    const chu = await p.evaluate(() => { const o = []; const di = (x, k, d) => { if (d > 9) return; if (typeof x === 'string') o.push([k, x]); else if (x && typeof x === 'object') { const nguyen = JSON.stringify(x).slice(0, 6000); if (/cách bán cũ|tắt Bán theo tháng/i.test(nguyen) && !Array.isArray(x)) return; Object.entries(x).forEach(([i, y]) => di(y, k + '.' + i, d + 1)); } };
      ['TOUR', 'GUIDEBOOK', 'ASSIST'].forEach((k) => di(App[k], k, 0)); return o; });
    const cu = chu.filter(([k]) => !/\.(q|hoi|kw|say|ask)\b|^ASSIST\.faq\.\d+\.k$/.test(k)) /* k: các cách khách gõ câu hỏi, giữ cả tên cũ */.flatMap(([k, t]) => C.tenCu(t).map((x) => `${k}: ${x}`));
    check(!cu.length, `tên gọi cũ: ${chu.length} chuỗi ở tour, Sổ tay, trợ lý bé đều dùng tên mới`, cu);

    /* 4. Link sang web */
    if (WEB) { const l = [...het.matchAll(/https:\/\/thetutors\.edu\.vn\/([\w\/-]*)/g)].map((m) => m[1]).filter((x) => x && !/^(api|assets)/.test(x));
      const mat = [...new Set(l)].filter((x) => { const d = x.replace(/\/$/, ''); return !['/index.html', '.html', ''].some((e) => { const f = path.join(WEB, d + e); return fs.existsSync(f) && fs.statSync(f).isFile(); }) && !JSON.stringify(JSON.parse(fs.readFileSync(path.join(WEB, 'vercel.json'), 'utf8')).rewrites || []).includes(d); });
      check(!mat.length, `link từ app sang web: ${new Set(l).size} trang đều có thật`, mat); }
  } finally { await b.close(); }

  /* 5. Sơ đồ tri thức: file nhắc tới phải còn */
  const goc = ['', 'src', 'src/js', 'src/js/views', 'src/js/data', 'src/admin', 'src/css', 'scripts', 'scripts/apps-script', 'scripts/olms', 'scripts/guidebook', 'scripts/be-giang', 'docs', 'docs/luong', '.github/workflows'].map((d) => path.join(ROOT, d));
  if (WEB) ['', 'scripts', 'scripts/video', 'src', 'server', 'docs', 'docs/luong', 'assets/js', 'assets/admin', 'assets/tai-tro', '.github/workflows'].forEach((d) => goc.push(path.join(WEB, d)));
  if (WEB) { const l = C.docsLech(ROOT, ['CLAUDE.md', 'docs/00-so-do-tri-thuc.md', 'docs/checklist-dong-bo.md', ...fs.readdirSync(path.join(ROOT, 'docs/luong')).map((f) => 'docs/luong/' + f)], goc); check(!l.length, 'sơ đồ tri thức: mọi file được nhắc tới còn thật', l); }

  /* 5b. Bản đồ, bảng "đổi cái này" có theo kịp code. Trên GitHub việc "Bản đồ tri thức" của ci.yml báo ✗ riêng, ở đây chỉ in để không chặn đưa app lên */
  { const S = require('./so-do-test.js'), k = S.kiem(), l = [...k.mat, ...k.thieu, ...S.bang(), ...S.lienKet()], t = 'bản đồ tri thức theo kịp code: file, trang nào cũng có người nhắc và thuộc một hàng của bảng (so-do-test.js)'; if (process.env.GITHUB_ACTIONS && l.length) console.log(`XEM  ${t}:\n       ` + l.join('\n       ')); else check(!l.length, t, l);
    if (WEB && fs.existsSync(path.join(WEB, 'scripts/so-do-test.js'))) { const c = (f) => fs.readFileSync(f, 'utf8'); canh(c(path.join(WEB, 'scripts/so-do-test.js')) === c(path.join(ROOT, 'scripts/so-do-test.js')) ? [] : ['chép scripts/so-do-test.js sang repo web'], 'so-do-test.js ở hai repo giống nhau'); } }

  /* 6. Ảnh Sổ tay cũ hơn màn nó chụp */
  const SH = require('./guidebook/shots.js'), cuAnh = []; let CHUP = {}; try { CHUP = JSON.parse(fs.readFileSync(path.join(ROOT, 'huong-dan/chup.json'), 'utf8')); } catch (e) { /* chưa có */ }
  for (const [id, a] of Object.entries(SH)) { if (a.some((x) => x.app && x.app !== 'index.html')) continue; const anh = CHUP[id], man = C.suaLuc(ROOT, [...new Set(a.flatMap((x) => C.fileCua(x.route || '#/')))]);
    if (anh && man && man > anh) cuAnh.push(`${id}: ảnh ${C.gio(anh)}, màn sửa ${C.gio(man)}`); }
  canh(cuAnh, 'ảnh Sổ tay mới bằng màn hình (ONLY=<mã> node scripts/guidebook/build.js để chụp lại)');
  /* 6b. Ảnh, clip ở phần khách của app (màn mở đầu, Học thử): đêm 23/12 đổi "Buổi" thành "Bài" mà clip màn mở đầu vẫn chiếu "Buổi 1" */
  { const G = path.join(ROOT, 'assets/gioi-thieu'); let J = {}; try { J = JSON.parse(fs.readFileSync(path.join(G, 'chup.json'), 'utf8')); } catch (e) { /* chưa có */ }
    const mau = (t) => (/thi-thu/.test(t) ? '#/thi-thu' : /so-cau-sai/.test(t) ? '#/khoa-hoc/vstep-b1ft/so-cau-sai' : /lo-trinh/.test(t) ? '#/lo-trinh' : /video/.test(t) ? '#/toeic-450/buoi-1/phan-1/tvideo' : /tong-hop|luyen-tap/.test(t) ? '#/luyen-tap' : '#/khoa-hoc/aptis-b1ft/buoi-1');
    const cu6 = Object.entries(J).map(([t, l]) => [t, l, C.suaLuc(ROOT, C.fileCua(mau(t)))]).filter(([, l, m]) => m && m > l).map(([t, l, m]) => `${t}: chụp ${C.gio(l)}, màn sửa ${C.gio(m)}`);
    canh(cu6, 'ảnh, clip phần khách mới bằng màn hình (node scripts/anh-khach.js, node scripts/clip-khach.js <tên>)'); }

  /* 6b. GitHub Pages giới hạn 1 GB cho cả nhánh (28/12/2026) */
  { const D = require('./dung-luong.js'), d = D.do_(); check(d.mb < D.HAN, `trang app nặng ${d.mb} MB, ngưỡng tự đặt ${D.HAN}, GitHub Pages cho tối đa 1024 MB`, ['chuyển assets/olms/ sang kho riêng, docs/04 dòng 14']); }

  /* 7. Phía web: app đổi mà web còn trỏ link cũ thì lỗi ở đây; giá, ảnh web chậm hơn app thì báo XEM (--chat: lỗi) */
  const kw = WEB && path.join(WEB, 'scripts/kiem-tra-dong-bo.js');
  /* CI chỉ cài Playwright ở repo app: chỉ cho phía web chỗ tìm, không thì mọi lượt CI đỏ */
  if (kw && fs.existsSync(kw)) { console.log('--- phía web'); const r = require('child_process').spawnSync(process.execPath, [kw, ROOT, ...(CHAT ? ['--chat'] : [])], { stdio: 'inherit', env: { ...process.env, TU_APP: '1', NODE_PATH: [path.resolve(require.resolve('playwright'), '../..'), process.env.NODE_PATH].filter(Boolean).join(path.delimiter) } }); if (r.status) fail++; }
  console.log(fail ? `${fail} mục lệch` : 'đồng bộ trong app: đạt'); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
