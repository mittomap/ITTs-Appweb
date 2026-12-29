/* Kiểm công tắc Hiện trên Google trên bản đã build: tắt thì mọi trang noindex, bật (xuất bản) thì đúng các trang trong RULES.seo lên, không cần build lại.
   Cần npm run build xong, và TEST_DATABASE_URL trỏ database thử tên kết thúc _test (script xóa các bản xuất bản trong đó).
   TEST_DATABASE_URL=postgres://.../itts_test node scripts/kiem-google.mjs   (~20 giây) */
import { spawn, spawnSync } from 'node:child_process';
import http from 'node:http';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { GOC, sslDb } from './env.mjs';

const U = process.env.TEST_DATABASE_URL || ''; if (!/\/\w+_test(\?|$)/.test(U)) { console.error('Cần TEST_DATABASE_URL trỏ tới database thử có tên kết thúc bằng _test'); process.exit(1); }
const env = { ...process.env, URL_DATABASE: U, MENTOR_KEY: 'test-key-123', DATA_KEY: '01'.repeat(32) }, B = 'http://localhost:3199', T = 'https://app.thetutors.edu.vn/';
if (spawnSync(process.execPath, [path.join(GOC, 'scripts/tao-bang.mjs')], { stdio: 'inherit', env }).status) process.exit(1);
const c = new pg.Client({ connectionString: U, ssl: sslDb(U) }); await c.connect();
let sai = 0; const ok = (x, m) => { if (!x) sai++; console.log((x ? 'ok   ' : 'SAI  ') + m); }, ngu = (n) => new Promise((r) => setTimeout(r, n));
const xuat = (o) => c.query('insert into content_versions (data, note, published_by) values ($1, $2, $3)', [JSON.stringify(o), 'thử', 'thử']);
const lay = async (p, h = {}) => { const r = await fetch(B + p, { headers: h, redirect: 'manual' }), t = await r.text(); return { s: r.status, t, x: r.headers.get('x-robots-tag') || '', r: (t.match(/<meta name="robots" content="([^"]*)/) || [])[1] || '', c: (t.match(/rel="canonical" href="([^"]*)/) || [])[1] || '', tt: (t.match(/<title[^>]*>([^<]*)/) || [])[1] || '' }; };
const dungLai = async () => { const r = await fetch(B + '/api/google-lai', { method: 'POST', headers: { 'x-khoa': 'test-key-123' } }); if (!r.ok) throw new Error('google-lai ' + r.status); }, moi = lay; /* gọi dựng lại xong thì lượt vào đầu tiên đã là bản mới */
const { trang, seo } = JSON.parse(readFileSync(path.join(GOC, '.goi/trang.json'), 'utf8')), MO = Object.keys(seo.seo), KIN = ['tien-do', 'ho-so', 'gio-hang', '', 'tu-van', 'khoa-hoc', 'chon-lo-trinh/vstep', 'luyen-tap', 'thi-thu', 'thi-thu/de-2', 'khoa-hoc/vstep-b1'], BO = ['so-tay', 'thi-thu/kho-de-vstep'], d = (p) => '/' + (p ? p + '/' : '');
await c.query('delete from content_versions'); await xuat({ RULES: { googleOn: false } });
const sv = spawn('npx', ['next', 'start', '-p', '3199'], { cwd: GOC, env, stdio: 'ignore', detached: true });
try {
  for (let i = 0; i < 40; i++) { try { await fetch(B + '/robots.txt'); break; } catch { await ngu(500); } }
  await dungLai(); let L = await Promise.all([...MO, ...KIN].map((p) => moi(d(p))));
  ok(L.every((x) => x.s === 200 && /^noindex/.test(x.r)), `tắt: ${L.length} trang đều noindex`);
  let r = await lay('/robots.txt'); ok(r.s === 200 && /GPTBot/.test(r.t) && !/Googlebot|Sitemap/.test(r.t) && /User-agent: \*\nAllow: \/\n/.test(r.t), 'tắt: robots.txt cấm bot AI, bot SEO, để Google vào đọc noindex');
  ok((await lay('/sitemap.xml')).s === 404, 'tắt: không có sitemap');
  await xuat({ RULES: { googleOn: true, seo: { 'hoc-thu': ['Tiêu đề vừa sửa', 'Mô tả vừa sửa'], 'so-tay': ['', ''], 'thi-thu/kho-de-vstep': ['Khóa học thi thử', 'x'], 'tien-do': ['Lén mở', 'x'] } } }); await dungLai();
  L = await Promise.all(MO.map(async (p) => ({ p, ...(await moi(d(p))) })));
  ok(L.every((x) => (BO.includes(x.p) ? /^noindex/ : /^index/).test(x.r)), 'bật: trang trong danh sách lên Google, trang bỏ trống tiêu đề hoặc mang từ khóa của web thì không ' + L.filter((x) => !/^index/.test(x.r)).map((x) => x.p));
  ok(L.every((x) => x.c === T + d(x.p).slice(1)), 'link chuẩn theo tên miền chính');
  ok(L.find((x) => x.p === 'hoc-thu').tt === 'Tiêu đề vừa sửa', 'tiêu đề theo bản vừa xuất bản');
  ok(L.filter((x) => !BO.includes(x.p)).every((x) => /<noscript>\s*<h1>/.test(x.t)), 'có nội dung cho máy không chạy JavaScript');
  const K = await Promise.all([...KIN, 'khong/co/trang'].map((p) => moi(d(p)))); ok(K.every((x) => /^noindex/.test(x.r)), 'bật: trang cần đăng nhập, trang trùng ý web vẫn noindex');
  ok((await Promise.all(['/admin/', '/mentor/', '/huong-dan/', '/api/suc-khoe'].map((p) => lay(p)))).every((x) => /noindex/.test(x.x)), 'quản trị, Cổng Mentor, máy chủ, bản in Sổ tay: luôn có X-Robots-Tag noindex');
  r = await lay('/robots.txt'); ok(/Sitemap: https:\/\/app\.thetutors\.edu\.vn\/sitemap\.xml/.test(r.t) && !/GPTBot/.test(r.t), 'bật: robots.txt mở, có sitemap');
  r = await lay('/sitemap.xml'); const S = [...r.t.matchAll(/<loc>([^<]*)/g)].map((m) => m[1]); ok(S.length === MO.length - 2 && S.every((u) => u.startsWith(T)) && !S.some((u) => /so-tay|tien-do|thi-thu\/kho-de-vstep/.test(u)), `bật: sitemap đủ ${S.length} trang`);
  const vc = await new Promise((k) => http.get({ port: 3199, path: '/hoc-thu/', headers: { host: 'x.vercel.app' } }, (x) => { x.resume(); k(x.headers['x-robots-tag'] || ''); })); ok(/noindex/.test(vc) && !(await lay('/hoc-thu/')).x, 'mở bằng địa chỉ Vercel thì chặn, tên miền chính thì không');
  /* Xuất bản qua máy chủ như trang quản trị: lượt vào ĐẦU TIÊN sau đó đã đúng */
  const gui = (o) => fetch(B + '/api/may-chu', { method: 'POST', body: new URLSearchParams({ action: 'noi_dung_xuat', key: 'test-key-123', de: '1', data: JSON.stringify(o), muc: '[]', by: 'thử', note: '' }) }).then((x) => x.json());
  const x1 = await gui({ RULES: { googleOn: false } }); await ngu(2500); const y = await Promise.all(MO.map((p) => lay(d(p)))); ok(x1.ok && y.every((x) => /^noindex/.test(x.r)), 'tắt lại qua trang quản trị: lượt vào đầu tiên đã chặn ' + (x1.error || ''));
  ok((await fetch(B + '/api/google-lai', { method: 'POST' })).status === 403, 'gọi dựng lại mà không có mật khẩu thì bị từ chối');
} finally { try { process.kill(-sv.pid); } catch { /* đã dừng */ } await c.query('delete from content_versions'); await c.end(); }
console.log(sai ? sai + ' lỗi' : 'đạt hết'); process.exit(sai ? 1 : 0);
