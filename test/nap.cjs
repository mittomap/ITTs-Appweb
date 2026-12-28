/* Nạp mã app (đúng thứ tự file trong dev.html) vào Node để thử từng hàm, không cần trình duyệt.
   Trang giả: phần tử nào cũng có, không vẽ gì; đồng hồ đứng ở 9:00 sáng 25/12/2026 giờ Việt Nam (đổi bằng w.datGio). Hàm cần trang thật thì thử ở scripts/*-test.js. */
process.env.TZ = 'Asia/Ho_Chi_Minh';
const fs = require('fs'), path = require('path'), vm = require('vm');
const GOC = path.resolve(__dirname, '..');
const gia = () => { const p = new Proxy(function () { return p; }, { get: (t, k) => (k === 'hidden' ? false : k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : k === 'then' || k === 'fonts' ? undefined : p), set: () => true, apply: () => p, construct: () => p }); return p; };
class Storage {
  constructor() { Object.defineProperty(this, 'm', { value: new Map() }); }
  getItem(k) { return this.m.has(String(k)) ? this.m.get(String(k)) : null; }
  setItem(k, v) { this.m.set(String(k), String(v)); }
  removeItem(k) { this.m.delete(String(k)); }
  clear() { this.m.clear(); }
  key(i) { return [...this.m.keys()][i] ?? null; }
  get length() { return this.m.size; }
}
function napApp(them = []) {
  let gio = +new Date('2026-12-25T09:00:00+07:00'), dongHo = 0;
  class NgayGia extends Date { constructor(...a) { if (a.length) super(...a); else super(gio); } static now() { return gio; } }
  const im = { log() {}, info() {}, warn() {}, error() {}, debug() {} };
  const w = { console: im, setTimeout: () => 0, setInterval: () => 0, clearTimeout() {}, clearInterval() {}, performance: { now: () => dongHo, getEntriesByType: () => [], mark() {} }, URL, URLSearchParams, TextEncoder, TextDecoder, crypto, btoa, atob, structuredClone,
    Storage, localStorage: new Storage(), sessionStorage: new Storage(), location: { hash: '', href: 'http://may-thu/', pathname: '/', search: '', origin: 'http://may-thu', protocol: 'http:', hostname: 'may-thu', replace() {}, reload() {} },
    history: { state: null, replaceState() {}, pushState() {}, back() {} }, navigator: { userAgent: 'node', language: 'vi', onLine: true }, addEventListener() {}, removeEventListener() {}, dispatchEvent() {}, matchMedia: () => ({ matches: false, addEventListener() {} }),
    document: gia(), getComputedStyle: gia(), requestAnimationFrame: () => 0, cancelAnimationFrame() {}, queueMicrotask, scrollY: 0, scrollX: 0, scrollTo() {}, innerWidth: 1280, innerHeight: 800, devicePixelRatio: 1, fetch: () => new Promise(() => {}), Date: NgayGia };
  ['Event', 'CustomEvent', 'MutationObserver', 'ResizeObserver', 'IntersectionObserver', 'Element', 'HTMLElement', 'Node', 'Image', 'Audio', 'NodeFilter', 'DOMParser', 'FileReader', 'Blob', 'speechSynthesis'].forEach((k) => { w[k] = gia(); });
  w.window = w.self = w.globalThis = w; w.datGio = (s) => { gio = +new Date(s); }; w.troi = (ms) => { gio += ms; dongHo += ms; }; w.loi = [];
  vm.createContext(w);
  const L = [...fs.readFileSync(path.join(GOC, 'dev.html'), 'utf8').matchAll(/src="(src[^"?]*)/g)].map((m) => m[1]).filter((f) => !/man-(react|sau)|react-nen/.test(f));
  [...L, ...them].forEach((f) => { try { vm.runInContext(fs.readFileSync(path.join(GOC, f), 'utf8'), w, { filename: path.join(GOC, f) }); } catch (e) { w.loi.push(f + ': ' + e.message); } });
  /* Chỗ dừng đã biết: cuối app.js vẽ trang đầu bằng màn React, ở đây không nạp React. Lỗi khác là mã hỏng, dừng luôn */
  const la = w.loi.filter((x) => !/app\.js: A\.views\.\w+ is not a function/.test(x)); if (la.length) throw new Error('Nạp app lỗi: ' + la.join(' | '));
  return w;
}
/* Giá trị tạo trong khung giả có nguyên mẫu riêng nên assert.deepStrictEqual chê khác: chép sang kiểu thường rồi so */
const thuong = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
module.exports = { napApp, thuong, GOC };
