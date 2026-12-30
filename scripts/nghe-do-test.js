#!/usr/bin/env node
/* Thi thử: đang nghe mà tải lại trang, mất mạng thì nghe tiếp từ chỗ dở, không mất lượt, không được nghe lại từ đầu (next/man/thi-thu/nghe-do.ts).
   Chạy: python3 scripts/may-chu.py & node scripts/nghe-do-test.js   (~20 giây) */
'use strict';
const { chromium } = require('./chu-thuong.js');
const B = (process.env.BASE || 'http://localhost:8765') + '/index.html';
let sai = 0, tong = 0; const ok = (x, t, v) => { tong++; if (!x) { sai++; console.log('LỖI ' + t + (v === undefined ? '' : ' ' + JSON.stringify(v))); } };
/* File nghe giả: wav 8 giây, trả từng khúc như máy chủ thật để tua được */
const G = 8, R = 8000, wav = Buffer.alloc(44 + G * R, 128); wav.write('RIFF', 0); wav.writeUInt32LE(36 + G * R, 4); wav.write('WAVEfmt ', 8); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22); wav.writeUInt32LE(R, 24); wav.writeUInt32LE(R, 28); wav.writeUInt16LE(1, 32); wav.writeUInt16LE(8, 34); wav.write('data', 36); wav.writeUInt32LE(G * R, 40);
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  await Promise.all([['VSTEP', 1280, 0, 1], ['VSTEP', 390, 0, 1], ['APTIS', 1280, 2, 0]].map(async ([ky, w, sec, motLan]) => {
    const c = await b.newContext({ viewport: { width: w, height: 844 }, isMobile: w < 500, hasTouch: w < 500 }), p = await c.newPage(), N = `${ky} ${w}px: `; p.on('pageerror', (e) => ok(false, N + 'lỗi JS', e.message));
    let hong = false;
    await p.route(/script\.google\.com|youtube|ytimg/, (r) => r.abort());
    await p.route(/\.(mp3|m4a|wav|ogg)(\?|$)|api\/media\/file/i, (r) => { if (hong) return r.abort(); const m = /bytes=(\d+)-(\d*)/.exec(r.request().headers().range || ''), a = m ? +m[1] : 0, z = m && m[2] ? +m[2] : wav.length - 1; return r.fulfill({ status: m ? 206 : 200, headers: { 'content-type': 'audio/wav', 'accept-ranges': 'bytes', ...(m ? { 'content-range': `bytes ${a}-${z}/${wav.length}` } : {}) }, body: wav.subarray(a, z + 1) }); });
    await p.goto(B); await p.evaluate(() => { localStorage.clear(); sessionStorage.setItem('itts-login', 'demo'); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-hints-seen', '["x"]'); });
    await p.goto('about:blank'); await p.goto(B + '#/thi-thu');
    const id = await p.waitForFunction((k) => window.App && App.MOCKS && (App.MOCKS.find((m) => App.examOf(m) === k) || {}).id, ky).then((x) => x.jsonValue());
    const mo = async () => { await p.goto('about:blank'); await p.goto(B + '#/thi-thu/' + id); await p.waitForSelector('[data-act=start],.kd', { timeout: 25000 }); await p.waitForTimeout(500); };
    const D = () => p.evaluate((i) => { const x = JSON.parse(localStorage['itts-mock-' + i]), g = document.querySelector('.kd-nghe [data-play]').dataset.play; return { da: x.played[g] || 0, cut: (x.cut || {})[g], tat: document.querySelector('.kd-nghe [data-play]').disabled, chu: document.querySelector('.kd-nghe-c').textContent.replace(/\u00a0/g, ' '), t: App.tts._a ? App.tts._a.currentTime : null }; }, id);
    const bam = () => p.click('.kd-nghe [data-play]');
    await mo(); await p.click('[data-act=start]'); await p.waitForSelector('.kd');
    if (sec) { await p.goto('about:blank'); await p.goto(B + '#/'); await p.waitForTimeout(200); await p.evaluate(([i, s]) => { const k = 'itts-mock-' + i, x = JSON.parse(localStorage[k]); x.sec = s; x.tab = 0; localStorage[k] = JSON.stringify(x); }, [id, sec]); await mo(); }
    /* 1. File không mở được ngay từ đầu: trả lại lượt */
    hong = true; await bam(); await p.waitForTimeout(500); let x = await D(); ok(!x.da && x.cut === undefined && !x.tat, N + 'file không mở được thì trả lại lượt', x); hong = false; await p.waitForTimeout(500);
    /* 2. Đang nghe thì tải lại trang */
    await bam(); await p.waitForTimeout(3000); x = await D(); ok(x.da === 1 && x.cut > 1.5, N + 'đang nghe: tính một lượt, nhớ giây đang nghe', x); const cu = x.cut;
    await mo(); x = await D(); ok(x.da === 1 && !x.tat && /bị ngắt/.test(x.chu), N + 'tải lại trang: còn bấm nghe tiếp được, có câu báo', x);
    await bam(); await p.waitForTimeout(700); x = await D(); ok(x.da === 1 && x.t >= cu - 0.2, N + 'nghe tiếp từ chỗ dở, không từ đầu, không tính thêm lượt', [cu, x]);
    /* 3. Mất mạng giữa chừng: giữ chỗ dở, không cho nghe lại từ đầu */
    await p.evaluate(() => App.tts._a.onerror()); await p.waitForTimeout(200); x = await D(); ok(x.da === 1 && x.cut >= cu - 0.2 && !x.tat, N + 'hỏng giữa chừng: giữ chỗ dở', x);
    /* 4. Nghe hết: khóa (VSTEP) hoặc còn đúng số lượt, tải lại cũng vậy */
    await p.waitForTimeout(500); await bam(); await p.waitForFunction(() => !App.tts._a, null, { timeout: 12000 }); await p.waitForTimeout(200); await mo(); x = await D(); ok(x.da === 1 && x.cut === undefined && x.tat === !!motLan, N + 'nghe hết: không nghe thêm được ngoài số lượt', x);
    await c.close();
  }));
  await b.close(); console.log(sai ? `nghe-do-test: ${sai}/${tong} lỗi` : `nghe-do-test: đạt hết (${tong} chỗ)`); process.exit(sai ? 1 : 0);
})().catch((e) => { console.log('LỖI', e.message); process.exit(1); });
