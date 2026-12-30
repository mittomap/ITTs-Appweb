/* Bản in Sổ tay huong-dan/index.html (cả hai cuốn, in ra PDF được): ghép template.html với chữ (guidebook.js), ảnh và vị trí số (guidebook-shots.js). Không cần trình duyệt.
   scripts/khung.js, scripts/guidebook/build.js và bản Next (chuan-bi.mjs) gọi.  node scripts/guidebook/in.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.join(__dirname, '../..'), doc = (f) => fs.readFileSync(path.join(R, f), 'utf8');
module.exports = () => {
  const w = { App: {} }; w.window = w; vm.createContext(w);
  ['settings', 'guidebook', 'guidebook-shots'].forEach((f) => vm.runInContext(doc(`src/js/data/${f}.js`), w, { filename: f })); vm.runInContext(doc('content-data.js'), w);
  const A = w.App, X = w.ITTS_CONTENT || {}, MUA = (X.PAYMENT || A.PAYMENT || {}).buyOn === true, json = JSON.stringify({ books: X.GUIDEBOOK_BOOKS || A.GUIDEBOOK_BOOKS, pages: (X.GUIDEBOOK || A.GUIDEBOOK).filter((x) => x.on !== false && (x.mua == null || !!x.mua === MUA)).map((x) => (MUA ? x : Object.assign({}, x, { items: (x.items || []).filter((i) => (Array.isArray(i) ? i[2] : i.at) !== 'cart') }))) /* theo công tắc mua trên app, như guidebook.js */, shots: A.GUIDEBOOK_SHOTS, pct: (X.RULES || {}).unlockPct || A.RULES.unlockPct }).replace(/</g, '\\u003c');
  return doc('scripts/guidebook/template.html').replace('/*__DATA__*/null', () => json).replace(/<meta name="robots"[^>]*>\n/g, '').replace(/<title>/, () => '<meta name="robots" content="noindex,follow">\n<title>');
};
if (require.main === module) fs.writeFileSync(path.join(R, 'huong-dan/index.html'), module.exports());
