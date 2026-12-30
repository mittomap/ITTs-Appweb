#!/usr/bin/env node
/* Chụp ảnh thumb phần khách, mục "Đề luyện và thi thử" (trang Học thử), từ app thật, khổ điện thoại 320 (docs/10 mục 55).
   Chạy: python3 scripts/may-chu.py & node scripts/anh-khach.js [tên,tên]   → assets/gioi-thieu/<tên>.webp (640×900)
   Mỗi ảnh: duong, vao (bấm gì để vào màn), toi (phần tử nằm trên cùng khung hình), cach (chừa phía trên, px), an (ẩn nút phụ).
   Khung .gx-thb chỉ thấy khoảng 280px đầu, 50px cuối mờ dần: phần chính phải nằm trọn trong 230px đầu. */
'use strict';
const { chromium } = require('./chu-thuong.js');
const path = require('path'), fs = require('fs');
const BASE = process.env.BASE || 'http://localhost:8765/index.html';
const OUT = path.join(__dirname, '..', 'assets', 'gioi-thieu');
const W = 320, H = 450;
/* Trả lời đúng câu đầu tiên có đề bài ngắn, bấm Kiểm tra: khách thấy ngay "chấm từng câu" */
const CHAM = async (p, i) => {
  const k = await p.evaluate(() => { const L = [...document.querySelectorAll('article.eq')].filter((e) => e.offsetParent && e.querySelectorAll('.opt').length >= 3 && !e.querySelector('img,.pic,[data-play],[data-tts],audio'));
    const cao = (e) => e.querySelector('h4').getBoundingClientRect().height + [...e.querySelectorAll('.opt')].reduce((t, o) => t + o.getBoundingClientRect().height + 12, 0); L.sort((a, b) => cao(a) - cao(b)); return L[0] ? L[0].dataset.rlq : null; });
  if (k === null) throw new Error('không có câu trắc nghiệm ngắn');
  const q = p.locator(`article.eq[data-rlq="${k}"]`);
  await q.locator('.opt').nth(i).click({ timeout: 8000 }); await q.locator('[data-pchk]').click({ timeout: 8000 }); await p.waitForTimeout(500);
  return await q.locator('.opt.good,.opt.ok,.opt.right').count() && !(await q.locator('.opt.bad,.opt.no,.opt.wrong').count()) ? `article.eq[data-rlq="${k}"]` : ''; /* rỗng = chọn sai, chup() mở phiên mới thử đáp án kế */
};
const bam = (chu) => async (p) => { await p.locator('button:visible,a:visible').filter({ hasText: chu }).first().click(); await p.waitForTimeout(900); };
const de = (id) => `App.url.exam('${id}',true)`, thi = (id) => `App.url.mock('${id}')`, tong = (ex) => `'#/luyen-tap/tong-hop/'+App.PRACTICE.find(t=>t.skill==='mixed'&&App.guestCan('p',t.id)&&t.exam==='${ex}').id`;
const ANH = {
  'tong-hop': { duong: tong('VSTEP'), toi: '.mx-row', cach: 14 }, 'tong-hop-aptis': { duong: tong('APTIS'), toi: '.mx-row', cach: 14 }, 'tong-hop-toeic': { duong: tong('TOEIC'), toi: '.mx-row', cach: 14 },
  'luyen-tap-vstep': { duong: de('vstep-bai-doc-01-1'), vao: bam(/^\s*Câu\shỏi/), cham: true }, 'luyen-tap-aptis': { duong: de('aptis-bon-nguoi-01'), vao: bam(/^\s*Câu\shỏi/), cham: true },
  'luyen-tap-toeic': { duong: tong('TOEIC'), vao: bam(/Điền\scâu/), cham: true },
  'thi-thu-vstep': { duong: thi('mock-olms-v05'), vao: bam(/Bắt\sđầu\sthi|Làm\slại|Thi\slại/) }, 'thi-thu-aptis': { duong: thi('mock-olms-a05'), vao: bam(/Bắt\sđầu\sthi|Làm\slại|Thi\slại/) }, 'thi-thu-toeic': { duong: thi('mock-toeic-1'), vao: bam(/Bắt\sđầu\sthi|Làm\slại|Thi\slại/) },
  'so-cau-sai': { duong: "'#/khoa-hoc/vstep-b1ft/so-cau-sai'", toi: '.card:has(.ws-card)', cach: 12 },
};
const san = (p) => p.waitForFunction(() => window.App && App.curView && (!App.goiCo || ['hoc', 'sau', 'de'].every((k) => App.goiCo(k))), null, { timeout: 45000 });

async function chup(b, ten, C, i = 0) {
  const p = await (await b.newContext({ viewport: { width: W, height: 900 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })).newPage();
  await p.addInitScript(() => localStorage.setItem('itts-tour-off', '1'));
  await p.goto(BASE + '#/'); await san(p);
  if (/toeic/.test(ten)) await p.evaluate(() => { App.RULES.deTam = ''; }); /* TOEIC đang tạm khóa: mở riêng lúc chụp để ảnh còn đúng khi mở lại */
  const h = await p.evaluate((x) => (0, eval)(x), C.duong);
  await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(1500); if (C.vao) await C.vao(p);
  let toi = C.toi, cach = C.cach || 0;
  if (C.cham) { toi = await CHAM(p, i); cach = 10; if (!toi) { await p.context().close(); if (i > 3) throw new Error('không dò được đáp án đúng'); return chup(b, ten, C, i + 1); } }
  await p.addStyleTag({ content: '.tabbar,.tutor-fab,.toasts,.tpop,.rl-acts,.rl-tabs,.ws-meta,.mk-nav>.mk-q:nth-child(n+6){display:none!important}' + (toi ? '.topbar,.exam-bar,.l-top,.mk-ghim{display:none!important}main,#view{padding-bottom:900px!important}' : '') + '*{animation:none!important;transition:none!important}' });
  await p.waitForTimeout(300);
  const y = toi ? await p.locator(toi).first().evaluate((e, c) => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, scrollY + e.getBoundingClientRect().top - c); return e.getBoundingClientRect().top - c; }, cach) : 0;
  await p.waitForTimeout(300);
  const png = await p.screenshot({ clip: { x: 0, y: Math.max(0, y), width: W, height: H } });
  const w = await p.evaluate(async (s) => { const im = new Image(); im.src = s; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return c.toDataURL('image/webp', 0.86).split(',')[1]; }, 'data:image/png;base64,' + png.toString('base64'));
  fs.writeFileSync(path.join(OUT, ten + '.webp'), Buffer.from(w, 'base64'));
  { const f = path.join(OUT, 'chup.json'); let J = {}; try { J = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { /* chưa có */ } J[ten] = Math.round(Date.now() / 1000); fs.writeFileSync(f, JSON.stringify(J, Object.keys(J).sort(), 1) + '\n'); } /* lúc chụp: dong-bo-test.js */
  console.log(ten, Math.round(fs.statSync(path.join(OUT, ten + '.webp')).size / 1024) + ' KB'); await p.context().close();
}

(async () => {
  const chi = (process.argv[2] || '').split(',').filter(Boolean), b = await chromium.launch(); let loi = 0;
  const L = Object.entries(ANH).filter(([k]) => !chi.length || chi.includes(k));
  const chay = async () => { while (L.length) { const [k, C] = L.shift(); try { await chup(b, k, C); } catch (e) { loi = 1; console.error('LỖI', k, '(giữ ảnh cũ):', e.message.split('\n')[0]); } } };
  await Promise.all([chay(), chay(), chay()]);
  await b.close(); process.exit(loi);
})();
