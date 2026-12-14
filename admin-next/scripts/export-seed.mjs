/* Xuất nội dung gốc của app demo (các file src/js/... ở thư mục cha) thành JSON cho admin Next.js.
   Chạy:  npm run seed   (từ thư mục admin-next)
   - data/seed/content.json : nội dung gốc từng khóa dữ liệu (giống CONTENT_DEFAULTS của admin cũ)
   - data/seed/meta.json    : danh sách chọn dùng trong ô nhập (chỗ chỉ của tour, biểu cảm, điều kiện danh hiệu, trạng thái hồ sơ thi...)
   Nạp các file theo đúng thứ tự trong dev.html, trong môi trường trình duyệt giả (không cần DOM thật). */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP = path.resolve(HERE, '../..');
const OUT = path.resolve(HERE, '../data/seed');

/* Đối tượng giả: gọi, đọc thuộc tính gì cũng được, không ném lỗi */
const stub = () => new Proxy(function () {}, {
  get: (t, k) => (k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === 'then' ? undefined : stub()),
  apply: () => stub(), construct: () => stub(), set: () => true
});
const store = new Map();
const localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), clear: () => store.clear(), key: () => null, length: 0 };
const document = new Proxy({ addEventListener() {}, removeEventListener() {}, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, documentElement: stub(), body: stub(), createElement: () => stub(), head: stub(), readyState: 'loading', cookie: '' }, { get: (t, k) => (k in t ? t[k] : stub()) });
const win = {
  App: {}, ITTS_ADMIN: true, localStorage, sessionStorage: localStorage, document,
  location: { hash: '', search: '', pathname: '/admin.html', href: 'http://localhost/admin.html', origin: 'http://localhost', replace() {}, reload() {} },
  navigator: { userAgent: 'node', language: 'vi' }, history: { replaceState() {}, pushState() {} },
  addEventListener() {}, removeEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }),
  setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0,
  getComputedStyle: () => stub(), speechSynthesis: stub(), Audio: function () { return stub(); }, Image: function () { return stub(); },
  fetch: () => new Promise(() => {}), console, Intl, Date, Math, JSON, URL, URLSearchParams
};
win.window = win; win.self = win; win.globalThis = win;
const ctx = vm.createContext(win);

const dev = fs.readFileSync(path.join(APP, 'dev.html'), 'utf8');
const files = [...dev.matchAll(/<script src="([^"?]+)/g)].map((m) => m[1]);
const failed = [];
for (const f of files) {
  try { vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), ctx, { filename: f }); } catch (e) { failed.push(f + ': ' + e.message); }
}
/* Nội dung chính bắt buộc phải nạp được */
const A = win.App;
if (!A.CONTENT_KEYS || !A.CONTENT_DEFAULTS) { console.error('Không nạp được content.js', failed); process.exit(1); }
const clean = (v) => JSON.parse(JSON.stringify(v));
const content = {};
A.CONTENT_KEYS.forEach((k) => { if (A.CONTENT_DEFAULTS[k] !== undefined) content[k] = clean(A.CONTENT_DEFAULTS[k]); });
/* Khóa IELTS đã bỏ (giống admin cũ) */
if (Array.isArray(content.COURSES)) content.COURSES = content.COURSES.filter((c) => !(/^ielts-/.test(c.id || '') || c.exam === 'IELTS'));
['SYLLABUS', 'COURSE_INFO', 'COURSE_SESSIONS'].forEach((k) => { const o = content[k]; if (o && !Array.isArray(o)) Object.keys(o).forEach((id) => { if (/^ielts-/.test(id)) delete o[id]; }); });

const names = (o) => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [k, typeof v === 'string' ? v : v && v.name]));
const go = (o) => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => { let h = ''; try { h = typeof v.go === 'function' ? String(v.go()) : ''; } catch (e) { /* bỏ qua */ } return [k, { name: v.name, go: h }]; }));
const meta = {
  keys: A.CONTENT_KEYS,
  tourAt: names(A.TOUR_AT), tourMoods: A.TOUR_MOODS || {}, tourPages: go(A.TOUR_PAGES),
  adminTourAt: names(A.ADMIN_TOUR_AT), adminTourPages: go(A.ADMIN_TOUR_PAGES),
  titleRules: names(A.TITLE_RULES), regStatus: clean(A.REG_STATUS || []),
  reportReasons: clean(A.REPORT_REASONS || [])
};
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'content.json'), JSON.stringify(content));
fs.writeFileSync(path.join(OUT, 'meta.json'), JSON.stringify(meta, null, 1));
console.log(`Đã xuất ${Object.keys(content).length}/${A.CONTENT_KEYS.length} khóa nội dung, ${(fs.statSync(path.join(OUT, 'content.json')).size / 1024).toFixed(0)} KB.`);
if (failed.length) console.log('File giao diện bỏ qua (không ảnh hưởng nội dung):\n  ' + failed.join('\n  '));
