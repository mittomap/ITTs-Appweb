/* Kiểm tra nhanh admin Next.js: mở mọi mục trên menu và một số trang sửa sâu, báo lỗi JavaScript;
   chạy luồng sửa → lưu → xuất bản trên kho dữ liệu riêng (.data-smoke, xóa sau khi chạy).
   Chạy:  npm run build && npm run smoke   (cần Playwright có sẵn trên máy) */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const PORT = 3123, URL0 = 'http://localhost:' + PORT, DIR = '.data-smoke';
fs.rmSync(DIR, { recursive: true, force: true });
const srv = spawn('npx', ['next', 'start', '-p', String(PORT)], { env: { ...process.env, DATA_DIR: DIR, NEXT_TELEMETRY_DISABLED: '1' }, stdio: 'ignore', detached: true });
const fail = [];
try {
  for (let i = 0; i < 60; i++) { try { if ((await fetch(URL0 + '/api/content')).ok) break; } catch { /* chờ */ } await new Promise((r) => setTimeout(r, 500)); }
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 860 } });
  let cur = '';
  p.on('pageerror', (e) => fail.push(cur + ': ' + e.message));
  await p.goto(URL0 + '/'); await p.waitForSelector('.ad-stats');
  const links = [...new Set(await p.$$eval('.ad-side a.ad-ni', (as) => as.map((a) => a.getAttribute('href'))))];
  const deep = ['/khoa-hoc/0', '/ban-dong-hanh/~cam', '/ban-dong-hanh/~cam/~lines', '/noi-dung-buoi/0', '/noi-dung-buoi/0/~parts/0', '/de-luyen-tap/0', '/de-thi-thu/0', '/thong-tin-ky-thi/vstep-format', '/bo-tu-vung/0', '/soan/luyen-tap', '/soan/thi-thu', '/khong-co-trang-nay'];
  for (const h of links.concat(deep)) {
    cur = h; await p.goto(URL0 + h); await p.waitForSelector('.ad-content .ad-ph, .ad-content .ad-crumb, .ad-content h2', { timeout: 15000 }).catch(() => fail.push(h + ': không hiện nội dung'));
    if (await p.$('text=Chưa nạp được nội dung')) fail.push(h + ': không nạp được nội dung');
  }
  cur = 'luồng lưu';
  await p.goto(URL0 + '/khoa-hoc/1'); await p.waitForSelector('.ad-in');
  await p.getByLabel('Tên mục tiêu', { exact: true }).fill('Smoke test');
  await p.waitForSelector('.ad-save'); await p.click('text=Lưu thay đổi'); await p.waitForSelector('.ad-save', { state: 'detached' });
  await p.goto(URL0 + '/xuat-ban'); await p.click('button.ad-btn.pri:has-text("Xuất bản")'); await p.click('.dlg .b-r'); await p.waitForTimeout(800);
  const js = await (await fetch(URL0 + '/api/content/published')).text();
  if (!js.includes('Smoke test')) fail.push('xuất bản: file content-data.js chưa có nội dung vừa sửa');
  console.log('Đã mở ' + (links.length + deep.length) + ' trang.');
  await b.close();
} finally { try { process.kill(-srv.pid); } catch { /* đã tắt */ } fs.rmSync(DIR, { recursive: true, force: true }); }
if (fail.length) { console.error('LỖI:\n  ' + fail.join('\n  ')); process.exit(1); }
console.log('Smoke test admin Next.js: đạt');
