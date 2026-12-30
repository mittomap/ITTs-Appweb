/* Sinh trang tĩnh cho từng đường dẫn sạch (build.sh gọi): <trang>/index.html, admin/, mentor/, 404.html.
   GitHub Pages không có rewrite: có file thật thì link mở ra mã 200, dán vào Zalo, Facebook có tiêu đề và ảnh. Link sâu không có file (buổi học, đơn hàng, voucher)
   thì 404.html đỡ. Mỗi file chỉ có thẻ chia sẻ và đoạn nạp index.html gốc, KHÔNG mang số phiên bản build nên không đổi sau mỗi lần build, không gây xung đột khi gộp nhánh.
   Tiêu đề, mô tả, tên miền: src/dia-chi.json. Danh sách file đã sinh: dist/trang-tinh.json (trang bỏ đi thì lần sau tự xóa). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..'), D = JSON.parse(fs.readFileSync(path.join(R, 'src/dia-chi.json'), 'utf8'));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const GOC = D.goc.replace(/\/*$/, '/'), P = {};
Object.entries(D.trang).forEach(([k, v]) => { P[k] = { t: v[0], d: v[1], a: v[2] }; });

/* Khóa, đề: lấy từ dữ liệu gốc */
const w = { App: {} }; w.window = w; vm.createContext(w);
const src = (f) => { try { vm.runInContext(fs.readFileSync(path.join(R, 'src/js/data', f), 'utf8'), w); } catch (e) { console.error('trang-tinh: không đọc được ' + f + ': ' + e.message); process.exit(1); } };
require('./khung.js').THU_TU.app.map((f) => f.match(/^src\/js\/data\/((?!settings|guidebook|admin-tour|chu-cu|assist)[\w-]+\.js)$/)).filter(Boolean).forEach((m) => src(m[1]));
const A = w.App, SK = { core: 'core', reading: 'doc', listening: 'nghe', writing: 'viet', speaking: 'noi', mixed: 'tong-hop' };
const de = (id, pr) => (new RegExp('^' + pr + '-\\d+$').test(id) ? 'de-' + id.slice(pr.length + 1) : id), og = (ex) => ({ VSTEP: 'og-vstep.jpg', APTIS: 'og-aptis.jpg', TOEIC: 'og-toeic.jpg' }[ex || 'VSTEP']); /* đề không ghi kỳ thi là VSTEP */
const EX = [...new Set((A.COURSES || []).map((c) => c.exam).filter(Boolean))];
EX.forEach((x) => { const s = x.toLowerCase(); P['chon-lo-trinh/' + s] = { t: 'Chọn lộ trình ' + x, a: og(x) }; P['khoa-hoc/' + s] = { t: 'Khóa ' + x, a: og(x) }; P['kiem-tra-dau-vao/' + s] = { t: 'Kiểm tra đầu vào ' + x, d: D.trang['kiem-tra-dau-vao'][1], a: og(x) }; P['luyen-tap/kho-de-' + s] = { t: 'Luyện tập ' + x, d: 'Đề luyện ' + x + ', có chấm điểm và giải thích.', a: og(x) }; P['thi-thu/kho-de-' + s] = { t: 'Thi thử ' + x, d: 'Đề thi thử ' + x + ', có đồng hồ từng phần.', a: og(x) }; });
(A.COURSES || []).forEach((c) => { P['khoa-hoc/' + c.id] = { t: 'Khóa ' + c.exam + (c.targetName || c.target ? ' · ' + (c.targetName || c.target) : ''), a: og(c.exam) }; P['khoa-hoc/' + c.id + '/so-cau-sai'] = { t: 'Sổ câu sai' }; });
(A.PRACTICE || []).forEach((x) => { P['luyen-tap/' + (SK[x.skill] || x.skill) + '/' + de(x.id, x.skill)] = { t: x.title || 'Luyện tập', a: og(x.exam) }; });
(A.MOCKS || []).forEach((x) => { P['thi-thu/' + de(x.id, 'mock')] = { t: x.title || 'Thi thử', a: og(x.exam) }; });

/* Cho Google hiện app (RULES.googleOn, RULES.seo; admin › Sẵn sàng mở bán): giá trị gốc trong settings.js, bản đã xuất bản trong content-data.js đè lên.
   Không chặn bằng robots.txt: Google phải vào đọc được trang mới thấy noindex mà gỡ khỏi kết quả tìm kiếm. */
const s0 = { App: {} }; s0.window = s0; vm.createContext(s0);
['src/js/data/settings.js', 'content-data.js'].forEach((f) => { try { vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), s0); } catch (e) { console.error('trang-tinh: không đọc được ' + f + ': ' + e.message); process.exit(1); } });
/* Bản GitHub Pages là bản để đội ngũ thử: LUÔN chặn, kể cả khi công tắc bật, để Google không thấy hai app giống nhau. Bản chính (Next, tên miền D.chinh) đọc dist/seo.json và công tắc đã xuất bản */
const R0 = s0.App.RULES || {}, R1 = (s0.ITTS_CONTENT || {}).RULES || {}, SEO = {}, ROBOTS = '<meta name="robots" content="noindex,follow">\n';
/* Module đang tạm khóa (MODULES.<mã>.tam) thì không đưa lên Google, sitemap: khách mở link chỉ thấy trang Module */
const M1 = (s0.ITTS_CONTENT || {}).MODULES || {}, TAM = new Set();
['modules.js', 'modules2.js'].forEach((f) => { for (const m of fs.readFileSync(path.join(R, 'src/js/views', f), 'utf8').matchAll(/\b(\w+): \{ id: '\1'[^\n]*?href: '#\/(module\/[\w-]+)'([^\n]*)/g)) { const x = M1[m[1]]; if (x && 'tam' in x ? x.tam : /\btam: true/.test(m[3])) TAM.add(m[2]); } });
/* Kỳ thi đang ẩn (EXAMS[kỳ thi].on; bản đã xuất bản đè lên khi còn đúng đợt công tắc, như content.js): không lên Google, tiêu đề và ảnh chia sẻ dùng loại chung. Trang vẫn dựng để tài khoản quản trị mở thẳng được */
const X1 = (s0.ITTS_CONTENT || {}).EXAMS || {}, ANKY = EX.filter((e) => { const g = (A.EXAMS || {})[e] || {}, x = X1[e]; return (x && x.on != null && x.dot === g.dot ? x.on : g.on) === false; });
const laAn = (p) => ANKY.some((e) => new RegExp('(^|[/-])' + e.toLowerCase() + '($|[/-])').test(p));
Object.keys(P).filter(laAn).forEach((p) => { P[p] = { t: 'App luyện thi' }; });
const KY = EX.filter((e) => !ANKY.includes(e)).join(', ');
Object.entries(Object.assign({}, R0.seo, R1.seo)).forEach(([k, v]) => { const p = k; if (laAn(p)) return; if (!P[p]) { console.error('trang-tinh: RULES.seo có trang không tồn tại: ' + k); process.exit(1); }
  if (!TAM.has(p)) SEO[p] = v; if (v && v[0]) { P[p].t = v[0]; P[p].d = v[1] || P[p].d; P[p].du = 1; } });
const seo = { googleOn: (R1.googleOn == null ? R0.googleOn : R1.googleOn) === true, seo: SEO };

/* Đoạn nạp app: lấy trang gốc mới nhất rồi vẽ vào chính địa chỉ này */
const boot = (goc, trang) => `<script>
(function () {
  var g = ${goc}, f = ${trang};
  if (!f) return;
  if (/\\/{2,}/.test(location.pathname)) history.replaceState(null, '', location.pathname.replace(/\\/{2,}/g, '/') + location.search + location.hash);
  window.ITTS_GOC = g;
  fetch(g + f, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
    if (h.indexOf('ITTS_GOC =') > 0) throw 0; /* lỡ nạp trúng một trang tĩnh: dừng, không tải vòng lặp */
    /* Trang này có địa chỉ chuẩn riêng: giữ của mình, không lấy của trang chủ (không thì Google gộp mọi trang về trang chủ). Trang không khai (404, admin) thì bỏ */
    var c = document.querySelector('link[rel="canonical"]'); c = c ? c.outerHTML : ''; h = h.replace(/<link rel="canonical"[^>]*>/, function () { return c; });
    document.open(); document.write(h.replace(/<head>/i, '<head><base href="' + location.origin + g + '">')); document.close();
  }).catch(function () { document.body.innerHTML = '<main><h1>Chưa mở được trang</h1><p>Kiểm tra mạng rồi thử lại.</p><a href="">Tải lại</a></main>'; });
})();
</script>`;
const CSS = '<style>:root{color-scheme:only light}*{word-spacing:.07em}body{margin:0;min-height:100vh;display:grid;place-items:center;font:16px/1.6 Plus Jakarta Sans,system-ui,sans-serif;color:#1f2430;background:#faf8f6;text-align:center}main{padding:24px}h1{font-size:22px;margin:0 0 6px}p{margin:0 0 18px;color:#5d6472}a{display:inline-block;padding:11px 20px;border-radius:999px;background:#b3202c;color:#fff;text-decoration:none;font-weight:600}</style>';
const dau = (p, x) => ({ t: p && !x.du ? x.t + ' · The Tutors' : x.t, d: (x.d || D.moTa).replace('{kythi}', KY), a: D.anh + (x.a || 'og-trang-chu.jpg'), c: p ? p + '/' : '' });
/* Tiêu đề, mô tả, ảnh chia sẻ, địa chỉ chuẩn từng trang: bản Next lấy thẳng từ đây (next/scripts/chuan-bi.mjs), không đọc file html nào */
module.exports = { seo, trang: Object.fromEntries(Object.entries(P).map(([p, x]) => [p, dau(p, x)])) };
if (require.main !== module) return;
fs.writeFileSync(path.join(R, 'dist/seo.json'), JSON.stringify(seo) + '\n');
const the = (p, x) => { const { t, d, a, c } = dau(p, x), u = GOC + c;
  return `${ROBOTS}<title>${esc(t)}</title>
<meta name="description" content="${esc(d)}">
<link rel="canonical" href="${esc(u)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="The Tutors"><meta property="og:locale" content="vi_VN">
<meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${esc(u)}">
<meta property="og:image" content="${esc(a)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`; };
const page = (head, body, ico) => `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="only light">
<meta name="darkreader-lock">
${head}
${ico ? `<link rel="icon" type="image/png" href="${ico}assets/favicon.png">\n` : ''}${CSS}
</head>
<body>${body}</body>
</html>
`;
const out = {}, up = (p) => '../'.repeat(p.split('/').length), tinh = (p) => `new URL('${up(p)}', location.origin + location.pathname.replace(/\\/{2,}/g, '/').replace(/\\/?(index\\.html)?$/, '/')).pathname`;
Object.entries(P).forEach(([p, x]) => { if (p) out[p + '/index.html'] = page(the(p, x), boot(tinh(p), "'index.html'"), up(p)); });
[['admin', 'Quản trị'], ['mentor', 'Cổng Mentor']].forEach(([p, t]) => { out[p + '/index.html'] = page(`<meta name="robots" content="noindex, nofollow">\n<title>${t} · The Tutors</title>`, boot(tinh(p), `'${p}.html'`), '../'); });
/* 404.html: gốc theo tên miền đang chạy; file thiếu thật (có đuôi) thì báo không có, còn lại nạp app ở đúng địa chỉ đang gõ */
const thu = new URL(GOC).pathname;
out['404.html'] = page(`<meta name="robots" content="noindex">\n<title>The Tutors</title>`,
  `<main id="m" hidden><h1>Không tìm thấy trang</h1><p>Địa chỉ này không có trong app The Tutors.</p><a id="h" href="./">Về trang chủ</a></main>` +
  boot(`location.pathname.indexOf('${thu}') === 0 ? '${thu}' : /\\.github\\.io$/i.test(location.hostname) ? '/' + location.pathname.split('/')[1] + '/' : '/'`,
    `/\\.[a-z0-9]{2,5}$/i.test(location.pathname) ? (document.getElementById('m').hidden = false, document.getElementById('h').href = g, '') : (location.pathname.slice(g.length).match(/^(admin|mentor)(\\/|$)/) || ['', 'index'])[1] + '.html'`));

const MF = path.join(R, 'dist/trang-tinh.json'); let cu = []; try { cu = JSON.parse(fs.readFileSync(MF, 'utf8')); } catch (e) { /* lần đầu */ }
cu.filter((f) => !out[f]).forEach((f) => { try { fs.unlinkSync(path.join(R, f)); let d = path.dirname(path.join(R, f)); while (d !== R && !fs.readdirSync(d).length) { fs.rmdirSync(d); d = path.dirname(d); } } catch (e) { /* đã xóa */ } });
Object.entries(out).forEach(([f, h]) => { const q = path.join(R, f); fs.mkdirSync(path.dirname(q), { recursive: true }); if (!fs.existsSync(q) || fs.readFileSync(q, 'utf8') !== h) fs.writeFileSync(q, h); });
fs.writeFileSync(MF, JSON.stringify(Object.keys(out).sort(), null, 0) + '\n');
/* Thẻ chia sẻ của trang gốc */
const IX = path.join(R, 'index.html'); let h = fs.readFileSync(IX, 'utf8');
h = h.replace(/<meta name="description"[^>]*>\n/, '').replace(/<meta name="robots"[^>]*>\n/g, '') /* dòng noindex của dev.html */.replace(/<link rel="canonical"[^>]*>\n/g, '').replace(/<meta (?:property="og:|name="twitter:)[^\n]*\n/g, '') /* chạy lại nhiều lần không nhân đôi thẻ */.replace(/<title>[^<]*<\/title>/, () => the('', P['']));
fs.writeFileSync(IX, h);
/* Sổ tay bản web (huong-dan/, sinh riêng bằng scripts/guidebook) theo cùng công tắc */
const HD = path.join(R, 'huong-dan/index.html');
if (fs.existsSync(HD)) { const a = fs.readFileSync(HD, 'utf8'), n = a.replace(/<meta name="robots"[^>]*>\n/g, '').replace(/<title>/, () => ROBOTS + '<title>'); if (n !== a) fs.writeFileSync(HD, n); }
console.log(`trang tĩnh: ${Object.keys(out).length} file (đường dẫn không dấu #, scripts/trang-tinh.js)`);
