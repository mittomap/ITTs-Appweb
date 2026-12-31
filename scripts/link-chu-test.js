/* Chữ trên link nói đi đâu thì phải mở đúng chỗ đó (docs/10 mục 91). Đi qua mọi trang của 6 loại người dùng, bản học thử, menu trang quản trị và Cổng Mentor:
   - "Bài 27" phải mở bài 27; chữ ghi VSTEP, APTIS thì không mở kỳ thi khác; chữ mang tên trang nào (Sổ câu sai, Thi thử, Hồ sơ...) thì mở trang đó
   - không link nào tới màn "Không tìm thấy", không lỗi JS; mở một bài rồi tải lại, bấm Quay lại vẫn đúng chỗ
   - mã nguồn không chép tay địa chỉ: lấy từ A.url.* (src/js/routes.js), sửa một nơi thì mọi nút theo
   Chạy: python3 scripts/may-chu.py & node scripts/link-chu-test.js [vai...]   (~1 phút; IN=1 in mọi cặp chữ, link) */
const { chromium } = require('./chu-thuong.js'), fs = require('fs'), path = require('path');
const B = process.env.BASE || 'http://localhost:8765/', R = path.join(__dirname, '..'), D = 864e5, chi = process.argv.slice(2);
let sai = 0; const ok = (d, t) => { console.log((d ? '✓ ' : '✗ ') + t); if (!d) sai++; };

/* 1. Mã nguồn: địa chỉ trong app chỉ được viết ở routes.js. Trang quản trị có bộ địa chỉ riêng nên không soi ở đây. */
const di = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? di(path.join(d, e.name)) : [path.join(d, e.name)]));
const TEP = di(path.join(R, 'next/man')).filter((f) => /\.tsx?$/.test(f) && !/quan-tri/.test(f)).concat(di(path.join(R, 'src/js/views')).filter((f) => !/views\/mentor\.js$/.test(f)));
const tay = TEP.flatMap((f) => fs.readFileSync(f, 'utf8').split('\n').map((l, i) => (/['"`]#\/khoa-hoc\/['$]|href=(\{?['"`])#\/(lo-trinh|khoa-hoc|luyen-tap|thi-thu|module|tien-do|hoi-mentor|dang-ky-thi|bai-giao)\b/.test(l) ? path.relative(R, f) + ':' + (i + 1) : '')).filter(Boolean));
ok(!tay.length, 'địa chỉ trang lấy từ A.url.*, không chép tay' + (tay.length ? ': ' + tay.slice(0, 8).join(', ') : ''));

const LV = ['a2', 'b1', 'b2'], K = (e) => LV.flatMap((l) => ['', 'ft', 'ct'].map((t) => `${e}-${l}${t}`));
const VAI = { khach: null, chuamua: { L: [] }, vstep: { L: K('vstep'), ex: 'VSTEP', c: 'vstep-b1ft' }, aptis: { L: K('aptis'), ex: 'APTIS', c: 'aptis-b1' }, cahai: { L: [...K('vstep'), ...K('aptis')], ex: 'VSTEP', c: 'vstep-b2' }, hethan: { L: K('vstep'), ex: 'VSTEP', c: 'vstep-b1', ago: 240 } };
/* Tên trang ghi trên link: phải tới một trong các địa chỉ này. Khách bấm Sổ câu sai ở thẻ giới thiệu thì vào kho đề làm thử (chưa có tài khoản thì chưa có sổ). */
const TEN = [[/^(về |quay lại )?trang chủ$/i, /^#\/$/], [/^(xem |về |mở )?lộ trình( của bạn)?$|xem lộ trình$/i, /lo-trinh/], [/tư vấn lộ trình|chọn lộ trình/i, /tu-van|lo-trinh/], [/sổ câu sai/i, /so-cau-sai/], [/^(xem |về |mở )?hồ sơ/i, /ho-so/],
  [/^(xem |về |mở )?tiến độ/i, /tien-do/], [/^(vào |về |quay lại )?thi thử$/i, /thi-thu/], [/^(vào |về |quay lại )?luyện tập$/i, /luyen-tap/], [/luyện nhanh/i, /luyen-nhanh/], [/^hỏi mentor$/i, /hoi-mentor/], [/đăng ký thi/i, /dang-ky-thi/], [/sổ tay/i, /so-tay/],
  [/^(về |quay lại )?khóa học$|xem các bài|xem cả khóa/i, /khoa-hoc/], [/^(xem )?học phí$/i, /khoa-hoc|hoc-phi/], [/danh hiệu/i, /danh-hieu/], [/^bài thầy|bài giao/i, /bai-giao/], [/nghe chép/i, /nghe-chep/], [/luyện gõ/i, /luyen-go/], [/^shadowing/i, /shadowing/], [/nhìn tranh/i, /nhin-tranh/]];
const KY = ['VSTEP', 'APTIS', 'TOEIC'], ky = (s) => KY.filter((k) => new RegExp(k, 'i').test(s));
const lech = (v, t, x) => {
  const n = t.match(/^Bài (\d+)\b/i), m = x.match(/buoi-(\d+)/); if (n && !(m && m[1] === n[1]) && /^#\/khoa-hoc/.test(x)) return 'ghi Bài ' + n[1];
  const a = ky(t), b = ky(x); if (a.length === 1 && b.length === 1 && a[0] !== b[0]) return 'ghi ' + a[0];
  if (n || t.length > 60 || !/^#/.test(x) || (v === 'khach' && /sổ câu sai/i.test(t))) return '';
  const T = TEN.filter((p) => p[0].test(t)); return T.length && !T.some((p) => p[1].test(x)) ? 'ghi tên trang khác' : '';
};
/* Địa chỉ cùng kiểu (bài 1, bài 2...) chỉ mở một lần; so chữ thì so hết */
const mau = (h) => h.replace(/buoi-\d+/, 'buoi-N').replace(/phan-\d+/, 'phan-N').replace(/(tu-vung|luyen-go|nghe-chep|nhin-tranh|shadowing|cau-mau)\/(?!so-tay).+/, '$1/X').replace(/(luyen-tap\/(?:core|doc|nghe|viet|noi|tong-hop|dang-cau))\/.+/, '$1/X').replace(/thi-thu\/(?!kho|so-).+/, 'thi-thu/X').replace(/khoa-hoc\/(vstep|aptis)-\w+/, 'khoa-hoc/$1-X');
const cho = (p) => p.waitForFunction(() => window.App && App.curView && App.curView(), null, { timeout: 30000 });
const GOC = ['#/', '#/khoa-hoc', '#/luyen-tap', '#/thi-thu', '#/module', '#/lo-trinh', '#/tien-do', '#/ho-so', '#/hoi-mentor', '#/dang-ky-thi', '#/bai-giao', '#/tu-van', '#/hoc-thu', '#/hoc-cung-mentor', '#/giao-vien-1-1', '#/chon-lo-trinh'];

const quet = async (b, v) => {
  const W = VAI[v], c = await b.newContext({ viewport: { width: 1366, height: 850 } }), p = await c.newPage(), loi = [], L = new Map(), chet = [], Q = [...GOC], seen = new Set(Q);
  p.on('pageerror', (e) => loi.push(e.message)); await p.route(/script\.google|vercel\.app/, (r) => r.abort());
  await p.goto(B); await cho(p);
  await p.evaluate(([W, D]) => {
    localStorage.clear(); localStorage.setItem('itts-tour-off', '1'); if (!W) return sessionStorage.setItem('itts-login', '');
    const lessons = {}; if (W.c) App.sessionsOf(W.c).slice(0, 3).forEach((s) => { lessons[s.id] = { done: true, did: Date.now() }; });
    sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
    localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ contentRev: 99, buddy: 'dau', ownedCourses: W.L, course: W.c, gExam: W.ex, gExPick: W.ex ? 1 : 0, lessons, profile: { name: 'Lan', starts: W.c ? { [W.ex]: W.c } : {}, focus: W.ex ? { ex: W.ex, at: Date.now() - 6e4 } : undefined }, account: { v2: 1, v3: 1, items: W.L.map((x) => ({ name: x, cid: x, kind: 'Khóa học', at: Date.now() - (W.ago || 20) * D, months: 6, bundle: x.split('-')[0].toUpperCase(), price: 1, paid: 1 })) } }));
  }, [W, D]);
  await p.goto('about:blank'); await p.goto(B); await cho(p);
  for (let i = 0; i < Q.length; i++) {
    await p.evaluate((h) => { App._skipGuard = true; document.querySelectorAll('dialog[open]').forEach((d) => d.close()); App.loc.hash = h; }, Q[i]); await p.waitForTimeout(300);
    const z = await p.evaluate(() => ({ nf: /Không tìm thấy|không có trang/i.test((document.querySelector('main') || document.body).innerText), L: [...document.querySelectorAll('a[href]')].filter((a) => a.checkVisibility()).map((a) => [(a.innerText || a.getAttribute('aria-label') || a.title || '').replace(/\s+/g, ' ').trim(), a.getAttribute('href')]) }));
    if (z.nf) chet.push(Q[i]);
    z.L.forEach(([t, u]) => {
      let x = u; if (!/^#/.test(x)) { const m = x.replace(B, '/').match(/^\/((?:[a-z].*)?)$/); if (!m) return; x = '#/' + m[1].replace(/\/$/, ''); }
      const k = t + ' → ' + x; if (!L.has(k)) L.set(k, [Q[i], t, x]); const g = mau(x); if (!seen.has(g) && !seen.has(x)) { seen.add(g).add(x); Q.push(x); }
    });
  }
  const X = [...L.values()].map(([h, t, x]) => [lech(v, t, x), h, t, x]).filter((r) => r[0]);
  if (process.env.IN) console.log([...L.keys()].map((k) => v + ' | ' + k).join('\n'));
  ok(L.size > 40, `${v}: ${Q.length} trang, ${L.size} link khác nhau`);
  ok(!X.length, `${v}: chữ trên link khớp nơi mở ra` + X.slice(0, 6).map((r) => `\n    ${r[0]}: "${r[2].slice(0, 60)}" ở ${r[1]} mở ${r[3]}`).join(''));
  ok(!chet.length && !loi.length, `${v}: không link chết, không lỗi ${chet.concat(loi).slice(0, 4).join(' ; ')}`);
  /* Tải lại, Quay lại */
  if (W && W.c && !W.ago) {
    const A1 = `#/khoa-hoc/${W.c}/buoi-2`, o = () => p.evaluate(() => App.loc.hash + '|' + document.title);
    await p.evaluate(() => { App.loc.hash = App.url.courses(); }); await p.waitForTimeout(400); const t0 = await o();
    await p.evaluate((h) => { App.loc.hash = h; }, A1); await p.waitForTimeout(700); const t1 = await o();
    await p.reload(); await cho(p); await p.waitForTimeout(500); const t2 = await o(); await p.goBack(); await cho(p); await p.waitForTimeout(600); const t3 = await o();
    ok(t1.startsWith(A1) && t1 === t2, `${v}: tải lại vẫn ở Bài 2 (${t2})`); ok(t0 === t3, `${v}: bấm Quay lại về đúng trang trước (${t3})`);
  }
  await c.close();
};
/* Menu trang quản trị, Cổng Mentor: bấm mục nào thì tên mục đó phải có trên trang mở ra (tiêu đề, hoặc tên nhóm thẻ đầu trang) */
const menu = async (b, ai, tr, it) => {
  const M = require('./may-chu-gia')(), c = await b.newContext({ viewport: { width: 1440, height: 900 } }); await M.noi(c); await c.addInitScript((k) => { try { if (k) localStorage.setItem('itts-mq-key', k); /* đủ mục: cua.js */ localStorage.setItem('itts-admin-tour-off', '1'); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); } catch (e) { /* trang trống */ } }, ai === 'mentor' ? '' : M.KEY);
  const p = await c.newPage(), loi = [], X = []; p.on('pageerror', (e) => loi.push(e.message)); await p.goto(B + tr);
  if (ai === 'mentor') { await p.fill('#mp-code', 'MT-THU-TEST-0001'); await p.press('#mp-code', 'Enter'); } await p.waitForSelector('.qtr-side', { state: 'attached' }); await p.waitForTimeout(700);
  const L = await p.$$eval('.qtr-side a.qtr-ni', (E) => E.map((a) => [((a.querySelector('span') || a).textContent || '').trim(), a.getAttribute('href')]).filter((x) => /^#/.test(x[1])));
  for (const [t, h] of L) {
    await p.evaluate((h) => { App.loc.hash = h; }, h); await p.waitForTimeout(250);
    const z = await p.evaluate(() => ({ t: document.title, c: ([...document.querySelectorAll('.qtr-ni.on span, .qtr-ni[aria-current] span')].map((x) => x.textContent.trim())), h: [...document.querySelectorAll('h1,h2')].filter((x) => x.checkVisibility()).map((x) => x.innerText).slice(0, 2), nf: /Không tìm thấy/.test((document.querySelector('#qtr-content') || document.body).innerText) }));
    if (z.nf || ![z.t, ...z.h, ...z.c].some((x) => x.includes(t))) X.push(`${t} (${h}) mở "${z.t}"`);
  }
  ok(L.length >= it && !X.length && !loi.length, `menu ${ai}: ${L.length} mục đều mở đúng trang ` + X.concat(loi).slice(0, 5).join(' ; ')); await c.close();
};
(async () => {
  const b = await chromium.launch(), V = Object.keys(VAI).filter((v) => !chi.length || chi.includes(v));
  try { if (!chi.length || chi.includes('menu')) await Promise.all([menu(b, 'quản trị', 'admin.html', 40), menu(b, 'mentor', 'mentor.html', 6)]); for (let i = 0; i < V.length; i += 3) await Promise.all(V.slice(i, i + 3).map((v) => quet(b, v))); } finally { await b.close(); }
  console.log(sai ? `\n${sai} chỗ hỏng` : '\nĐạt hết'); process.exit(sai ? 1 : 0);
})();
