#!/usr/bin/env node
/* Quay cảnh cận, khổ dọc, từ app thật cho phần khách (docs/10 mục 49): mỗi cảnh đúng một khoảnh khắc, chữ to đọc được trong khung điện thoại.
   Chạy: python3 scripts/may-chu.py & node scripts/clip-khach.js [tên,tên]   → assets/gioi-thieu/vd/<tên>.mp4 + <tên>.webp (ảnh chờ)
   Cần ffmpeg. App đổi giao diện chỗ nào có trong cảnh thì chạy lại lệnh này (docs/luong/ban-khoa.md, mục clip khách).
   Mỗi cảnh: vai (khach/hoc-vien), duong, chuanBi (JS chạy trong app), buoc: [cho giây] | [cham bộ chọn, giây chờ] | [cuon bộ chọn] | [doi bộ chọn] | [bo giây: chờ mà không quay]. */
'use strict';
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
const BASE = process.env.BASE || 'http://localhost:8765/index.html';
const OUT = path.join(__dirname, '..', 'assets', 'gioi-thieu', 'vd');
/* Lúc quay từng cảnh: dong-bo-test.js so với lần sửa màn, màn mới hơn thì báo quay lại (anh-khach.js ghi chung file này) */
const ghiLuc = (ten) => { const f = path.join(OUT, '..', 'chup.json'); let J = {}; try { J = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { /* chưa có */ } J['vd/' + ten] = Math.round(Date.now() / 1000); fs.writeFileSync(f, JSON.stringify(J, Object.keys(J).sort(), 1) + '\n'); };
const W = 360, H = 640, DSF = 1.5;

const CANH = {
  /* Chọn đáp án, app chấm và giải thích ngay, bé phản ứng */
  'be-cau': { vai: 'hoc-vien', duong: '#/khoa-hoc',
    chuanBi: ["App.findCourse('aptis-b1').owned=true;const s=App.store.get();s.unlockAll=true;App.store.save()", "location.hash='#/khoa-hoc/aptis-b1/buoi-1/phan-4'"], /* mở khóa thẳng trong dữ liệu: nút mở khóa đã rời trang buổi; phần 4 = 3 câu, trả lời đủ mới bấm Kiểm tra (giao diện buổi học 22/12/2026) */
    an: '.toasts,.tutor-fab', toi: '.quiz .opt', toiVi: 230,
    buoc: [['cho', 1.2], ['cham', '.quiz .opt >> nth=1', 0.7], ['cuon', '.quiz .opt >> nth=4', 200], ['cham', '.quiz .opt >> nth=4', 0.7], ['cuon', '.quiz .opt >> nth=6', 200], ['cham', '.quiz .opt >> nth=6', 0.7], ['cuon', '[data-act=check]', 300], ['cham', '[data-act=check]', 1.4], ['cuon', '.quiz .opt >> nth=0', 150], ['cho', 3.4]] },
  /* Video bài giảng dừng lại hỏi */
  'video-hoi': { vai: 'hoc-vien', duong: '#/khoa-hoc', chuanBi: ["const s=App.store.get();for(const k of Object.keys(s.lessons||{}))if(/^t45/.test(k))delete s.lessons[k];App.store.save()", "location.hash='#/khoa-hoc/toeic-450/buoi-1/phan-1'"], /* tài khoản demo có sẵn tiến độ TOEIC: xóa để thấy màn bắt đầu */ an: '.toasts,.tutor-fab,.tv-tt,.tv-top,.l-top', toi: '.tv-stage', toiVi: 14,
    buoc: [['cho', 0.8], ['cham', '.tv-cover .tv-go', 1.6], ['doi', '.tv-ask:not([hidden]) .opt', 45], ['cho', 1.6], ['cham', '.tv-ask .opt >> nth=1', 0.8], ['cham', '[data-tv-a=send]', 2.6]] },
  /* Câu sai nằm trong sổ, bấm làm lại */
  'so-cau-sai': { vai: 'hoc-vien', duong: '#/khoa-hoc/vstep-b1/so-cau-sai', an: '.toasts,.tutor-fab,.wb-chip,.ws-f', toi: '.card:has(.ws-card)', toiVi: 70,
    buoc: [['cho', 2.4], ['cham', '[data-mk^=redo]', 1.4], ['cuon', 'main .card.quiz'], ['cho', 0.6], ['cham', '.quiz [data-qi="0"][data-qv="0"]', 0.6], ['cuon', '.quiz [data-qi="1"][data-qv="0"]', 160], ['cham', '.quiz [data-qi="1"][data-qv="2"]', 0.6], ['cuon', '.quiz [data-qi="2"][data-qv="0"]', 160], ['cham', '.quiz [data-qi="2"][data-qv="0"]', 0.6], ['cham', '[data-act=check]', 2.8]] },
  /* Lộ trình đến ngày thi: hôm nay làm gì */
  'lo-trinh': { vai: 'hoc-vien', duong: '#/lo-trinh', vuaSuc: true, an: '.toasts,.tutor-fab,.pl-hero .pl-miss', toi: '.pl-hero',
    buoc: [['cho', 2.2], ['cuon', '.pl-list'], ['cho', 3]] },
  /* Nộp bài thi thử, có điểm ngay */
  'thi-thu-diem': { vai: 'hoc-vien', duong: '#/thi-thu', an: '.toasts,.tutor-fab,.mk-note-row', toi: '.mk-res', toiVi: 150,
    chuanBi: ["(()=>{const T=App.MOCKS.find(x=>x.id==='mock-1'),L=App.mockItems.L(T),R=App.mockItems.R(T),D={fl:{},sec:4,left:[320,410,600,0],pL:{},pR:{},played:{},texts:['',''],tab:0,st:0,self:{W:6,S:6.5},at:null};L.forEach((q,i)=>D.pL[i]=i%6==4?(q.a+1)%4:q.a);R.forEach((q,i)=>D.pR[i]=i%5==3?(q.a+1)%4:q.a);localStorage['itts-mock-mock-1']=JSON.stringify(D)})()", '#/thi-thu/de-1'],
    buoc: [['cho', 4], ['cuon', '.mk-scores', 150], ['cho', 2.2]] },
};

const tap = `(()=>{if(document.getElementById('ck-tap'))return;const s=document.createElement('style');s.textContent='#ck-tap{position:fixed;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(194,65,12,.35);border:2px solid rgba(194,65,12,.8);pointer-events:none;z-index:99999;opacity:0;transition:opacity .15s,transform .35s;transform:scale(.6)}#ck-tap.on{opacity:1;transform:scale(1)}';document.head.appendChild(s);const d=document.createElement('div');d.id='ck-tap';document.body.appendChild(d)})()`;

async function quay(b, ten, C) {
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: DSF, isMobile: true, hasTouch: true });
  await p.addInitScript((v) => { if (!sessionStorage.getItem('ck-init')) { localStorage.clear(); sessionStorage.clear(); sessionStorage.setItem('ck-init', '1'); if (v === 'khach') sessionStorage.setItem('itts-login', ''); } localStorage.setItem('itts-tour-off', '1'); }, C.vai);
  await p.goto(BASE + C.duong); await p.waitForTimeout(2200); await p.evaluate(() => { window.App.toast = () => null; });
  for (const c of [].concat(C.chuanBi || [])) { if (/^#\//.test(c)) await p.evaluate((h) => { location.hash = h; }, c); else await p.evaluate((x) => { (0, eval)(x); }, c); await p.waitForTimeout(700); }
  if (C.vuaSuc) for (const m of [90, 120, 150]) { let ok = false; for (const d of [60, 90, 120, 150]) { await p.evaluate(([d, m]) => { const A = window.App, s = A.store.get(), t = new Date(Date.now() + d * 864e5); s.profile.examDate = t.toISOString().slice(0, 10); s.plan = Object.assign({}, s.plan, { mins: m, day: '', sig: '', tasks: [] }); A.store.save(); A.rerenderView(); }, [d, m]); await p.waitForTimeout(300); if (await p.locator('.pl-ok').count()) { ok = true; break; } } if (ok) break; }
  await p.addStyleTag({ content: (C.an ? C.an + '{display:none!important}' : '') + '*{scrollbar-width:none}::-webkit-scrollbar{display:none}' });
  await p.evaluate(tap);
  if (C.toi) { const l = p.locator(C.toi).first(); await l.waitFor({ timeout: 15000 }); await l.evaluate((e, C) => { const r = e.getBoundingClientRect(); scrollBy(0, r.top - (C.toiVi || 70)); }, C); }
  await p.waitForTimeout(500);
  const frames = []; let t0 = Date.now();
  const grab = async (s) => { const end = Date.now() + s * 1000; while (Date.now() < end) frames.push({ t: Date.now(), b: await p.screenshot({ type: 'jpeg', quality: 88 }) }); };
  for (const st of C.buoc) {
    const [k, a, s] = st;
    if (k === 'cho') await grab(a);
    else if (k === 'bo') await p.waitForTimeout(a * 1000);
    else if (k === 'doi') await p.locator(a).first().waitFor({ timeout: (s || 20) * 1000 });
    else if (k === 'cuon') { const l = p.locator(a).first(); const y0 = await p.evaluate(() => scrollY), dy = await l.evaluate((e, v) => e.getBoundingClientRect().top - v, s || 70); for (let i = 1; i <= 10; i++) { await p.evaluate((y) => scrollTo(0, y), y0 + dy * (1 - Math.pow(1 - i / 10, 3))); frames.push({ t: Date.now(), b: await p.screenshot({ type: 'jpeg', quality: 88 }) }); } }
    else if (k === 'cham') { const l = p.locator(a).filter({ visible: true }).first(); await l.scrollIntoViewIfNeeded(); const r = await l.boundingBox();
      await p.evaluate(([x, y]) => { const d = document.getElementById('ck-tap'); d.style.left = x + 'px'; d.style.top = y + 'px'; d.classList.add('on'); }, [r.x + r.width / 2, r.y + r.height / 2]); await grab(0.45);
      await l.click(); await p.evaluate(() => setTimeout(() => document.getElementById('ck-tap').classList.remove('on'), 250)); await grab(s || 1); }
  }
  /* ghép: mỗi khung giữ đúng khoảng thời gian thật tới khung sau, xuất 24 khung/giây */
  const dir = fs.mkdtempSync('/tmp/ck-'); const list = [];
  frames.forEach((f, i) => { const n = path.join(dir, i + '.jpg'); fs.writeFileSync(n, f.b); const d = ((frames[i + 1] || { t: f.t + 400 }).t - f.t) / 1000; list.push(`file '${n}'`, `duration ${Math.max(0.02, Math.min(d, 1)).toFixed(3)}`); });
  list.push(`file '${path.join(dir, (frames.length - 1) + '.jpg')}'`); fs.writeFileSync(path.join(dir, 'l.txt'), list.join('\n'));
  const mp4 = path.join(OUT, ten + '.mp4');
  await new Promise((ok, no) => { const f = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'l.txt'), '-vf', 'fps=24,scale=540:960:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '30', '-movflags', '+faststart', '-an', mp4]); f.on('close', (c) => (c ? no(new Error('ffmpeg ' + c)) : ok())); });
  /* ảnh chờ: khung ở khoảnh khắc chính (60% thời lượng) */
  const k = frames[Math.floor(frames.length * 0.82)];
  await new Promise((ok) => { const f = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-i', '-', '-vf', 'scale=360:640', '-q:v', '78', path.join(OUT, ten + '.webp')]); f.stdin.end(k.b); f.on('close', ok); });
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(ten, frames.length + ' khung', ((frames[frames.length - 1].t - t0) / 1000).toFixed(1) + 's', Math.round(fs.statSync(mp4).size / 1024) + ' KB');
  ghiLuc(ten); await p.close();
}

(async () => {
  const chi = (process.argv[2] || '').split(',').filter(Boolean);
  const b = await chromium.launch(); let loi = 0;
  for (const [ten, C] of Object.entries(CANH)) { if (chi.length && !chi.includes(ten)) continue; try { await quay(b, ten, C); } catch (e) { loi++; console.error('LỖI', ten, e.message.split('\n')[0]); } }
  await b.close(); process.exit(loi ? 1 : 0);
})();
