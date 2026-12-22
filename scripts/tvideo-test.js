/* Kiểm video tương tác (dạng 'tvideo', TOEIC) bằng trình phát YouTube GIẢ, không gọi YouTube thật. ~30 giây.
   python3 -m http.server 8765 &  node scripts/tvideo-test.js     (smoke-test.js tự gọi)
   Học viên (máy tính + điện thoại): dừng đúng mốc, câu hỏi hiện ra, rẽ theo phương án, xem lại đoạn, rời bài rồi quay lại, ghi kết quả;
   lỗi: video bị gỡ, mạng chặn YouTube, chưa có link. Admin: dán link, lấy mốc, nhánh theo phương án, thêm / xóa / dán đoạn, khung buổi mới. */
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/';
const YT = `(()=>{window.YT={Player:function(el,o){const s=this;let t=o.playerVars.start||0,pl=0,l=Date.now(),v=o.videoId;const d=document.createElement('div');d.className='fakeyt';d.style.cssText='width:100%;height:100%;background:#246;color:#fff;display:grid;place-items:center';d.textContent='YT '+v;el.replaceWith(d);
const u=()=>{const n=Date.now();if(pl)t+=(n-l)/1000;l=n};const st=(x)=>setTimeout(()=>o.events.onStateChange({data:x}),20);
s.getCurrentTime=()=>{u();return t};s.getDuration=()=>300;s.playVideo=()=>{u();pl=1;st(1)};s.pauseVideo=()=>{u();pl=0;st(2)};s.seekTo=(x)=>{u();t=x};s.loadVideoById=(a)=>{u();t=a.startSeconds||0;v=a.videoId;s.playVideo()};s.setPlaybackRate=()=>{};s.destroy=()=>d.remove();
window.__yt=s;setTimeout(()=>window.__yterr?o.events.onError({data:window.__yterr}):o.events.onReady({target:s}),50)}};setTimeout(()=>window.onYouTubeIframeAPIReady&&window.onYouTubeIframeAPIReady(),10)})()`;
let fail = 0; const ok = (c, n, x) => { if (!c) fail++; console.log((c ? 'ok   ' : 'FAIL ') + n + (c || x === undefined ? '' : '  ·  ' + JSON.stringify(x))); };
const LK = 'https://youtu.be/dQw4w9WgXcQ';
(async () => {
  const b = await chromium.launch();
  const open = async (w, h) => { const c = await b.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(), e = []; p.on('pageerror', (x) => e.push(x.message)); await p.route(/script\.google|ytimg|fonts\.g/, (x) => x.abort()); await p.route('**/iframe_api', (r) => (p.__block ? r.abort() : r.fulfill({ contentType: 'text/javascript', body: YT }))); return [p, e, c]; };

  const student = async (w, h) => {
    const [p, errs, c] = await open(w, h), N = w + 'px ';
    await p.addInitScript(() => { try { sessionStorage.setItem('itts-login', ''); sessionStorage.setItem('itts-tour-off', '1'); } catch (e) { /* bỏ qua */ } });
    const st = () => p.evaluate(() => { const L = App.store.lesson('t45s1'), s = (L.tv || {})['0:0']; return s ? { seg: s.seg, ph: s.ph, t: s.t, n: Object.keys(s.ans).length } : { res: L.parts[0].res }; });
    const enter = async (src) => { await p.evaluate((src) => { const g = App.COURSE_SESSIONS['toeic-450'][0].parts[0].pages[0]; if (src != null) g.src = src; location.hash = '#/khoa-hoc/toeic-450'; }, src); await p.waitForTimeout(350); await p.evaluate(() => { location.hash = '#/khoa-hoc/toeic-450/buoi-1/phan-1'; }); await p.waitForSelector('[data-tv] > *'); await p.waitForTimeout(150); await p.evaluate(() => document.querySelectorAll('[class^=tour]').forEach((x) => x.remove())); };
    const jump = (t) => p.evaluate((t) => window.__yt.seekTo(t), t), asked = () => p.waitForSelector('.tv-ask:not([hidden]) .tv-qh', { timeout: 6000 });
    const pick = async (i) => { await p.click(`.tv-ask .opt >> nth=${i}`); await p.click('[data-tv-a=send]'); };
    try {
      await p.goto(BASE + 'index.html#/khoa-hoc/toeic-450/buoi-1/phan-1'); await p.waitForSelector('.tv-cover');
      await enter(LK);
      ok(!(await p.$('.fakeyt')), N + 'chưa bấm phát thì chưa tải YouTube');
      await p.click('.tv-cover'); await p.waitForFunction(() => window.__yt && window.__yt.getCurrentTime() > 0.5); ok((await st()).ph === 'play', N + 'bấm phát: video chạy');
      await jump(13.3); await asked(); const t0 = await p.evaluate(() => window.__yt.getCurrentTime()); await p.waitForTimeout(400);
      ok(Math.abs(t0 - 14) < 0.4 && (await p.evaluate(() => window.__yt.getCurrentTime())) === t0, N + 'dừng đúng mốc 0:14, video đứng yên khi hỏi', t0);
      const g = await p.evaluate(() => { const a = document.querySelector('.tv-ask').getBoundingClientRect(), v = document.querySelector('.tv-pl').getBoundingClientRect(), s = document.querySelector('.tv-stage'); return { over: v.bottom - a.top, w: document.documentElement.scrollWidth - innerWidth, cut: s.scrollHeight - s.clientHeight }; });
      ok(g.over <= 40 && g.w <= 0 && g.cut <= 1, N + 'câu hỏi nằm dưới video, không che, không tràn', g);
      await p.evaluate(() => window.__yt.playVideo()); await p.waitForTimeout(500); ok((await p.evaluate(() => window.__yt.getCurrentTime())) < 14.3, N + 'đang hỏi mà bấm vào video: video không chạy qua mốc');
      await enter(); ok((await st()).ph === 'ask' && !!(await p.$('.tv-ask .opt')), N + 'rời bài rồi quay lại: vẫn đúng câu đang hỏi', await st());
      await pick(0); await p.waitForSelector('.tv-fb.no'); await p.waitForTimeout(1200); ok((await st()).seg === 0, N + 'trả lời sai: chờ học viên bấm mới đi tiếp');
      await p.click('[data-tv-a=next]'); await p.waitForFunction(() => window.__yt && window.__yt.getCurrentTime() > 14.2); ok((await st()).seg === 1, N + 'phương án A: rẽ sang đoạn giảng lại riêng', await st());
      await jump(23.6); await p.waitForFunction(() => App.store.lesson('t45s1').tv['0:0'].seg === 3, null, { timeout: 5000 }); ok(await p.evaluate(() => window.__yt.getCurrentTime()) >= 33.9, N + 'hết đoạn giảng lại: tự về mạch chính');
      await p.waitForTimeout(300); await jump(47.4); await asked(); await pick(2); await p.waitForSelector('.tv-fb.ok'); await p.waitForFunction(() => App.store.lesson('t45s1').tv['0:0'].seg === 5, null, { timeout: 9000 }); ok(true, N + 'trả lời đúng: đếm giây rồi tự chạy tiếp, bỏ qua đoạn giảng lại');
      await p.waitForTimeout(300); await jump(71.4); await asked(); await p.fill('.tv-ask input', 'careful'); await p.click('[data-tv-a=send]'); await p.click('[data-tv-a=next]'); await p.waitForTimeout(500); ok((await st()).seg === 5 && (await p.evaluate(() => window.__yt.getCurrentTime())) < 60, N + 'nhánh Xem lại đoạn này: tua về đầu đoạn');
      await jump(71.4); await asked(); await p.fill('.tv-ask input', 'carefully'); await p.click('[data-tv-a=send]'); await p.click('[data-tv-a=next]'); await p.waitForTimeout(500); await jump(83.5); await p.waitForSelector('.tv-rv');
      ok(JSON.stringify((await st()).res) === '{"0":false}' && (await p.$$('.tv-rq')).length === 3, N + 'xem xong: tính lần trả lời đầu (1/3 đúng = chưa đạt), hiện lại 3 câu', await st());
      /* Xem lại để ôn: không ghi đè kết quả lần đầu, không cộng XP */
      const xp0 = await p.evaluate(() => App.store.lesson('t45s1').parts[0].xp); await p.click('[data-act=tvagain]'); await p.waitForSelector('.tv-cover'); await p.evaluate(() => { const s = App.store.lesson('t45s1').tv['0:0'], L = App.tv.segs(App.COURSE_SESSIONS['toeic-450'][0].parts[0].pages[0]); s.sid = 'd5'; s.seg = 6; s.t = 82; L.slice(0, 1).forEach((g) => { s.ans[g.id] = { ok: true, u: '' }; s.order.push(g.id); }); }); await enter(); await p.click('.tv-cover'); await p.waitForSelector('.tv-rv', { timeout: 8000 });
      ok(JSON.stringify((await st()).res) === '{"0":false}' && (await p.evaluate(() => App.store.lesson('t45s1').parts[0].xp)) === xp0, N + 'xem lại để ôn: giữ kết quả lần đầu, không cộng XP', await st());
      /* Đường đi và điểm (không cần trình phát) */
      const L = await p.evaluate(() => { const T = App.tv, q = { segs: [{ id: 'a', ask: { kind: 'mc', opts: ['x', 'y'], a: 0 }, goBy: ['c', ''], goNo: 'b' }, { id: 'b', ask: { kind: 'mc', opts: ['x', 'y'], a: 0 }, next: 'a' }, { id: 'c' }] }; return { main: [...T.main(q)], ok: T.okTarget(q, 0), p: T.partial(q, { ans: { a: { ok: true }, b: { ok: false } } }), dur: T.err({ src: 'https://youtu.be/dQw4w9WgXcQ', segs: [{ id: 'a', from: 0, to: 0 }, { id: 'b', from: 5, to: 9 }] }).length }; });
      ok(L.main.join() === 'a,c' && L.ok === 2 && L.p.total === 1 && L.p.right === 1 && L.dur > 0, N + 'mạch chính theo đáp án đúng, câu giảng lại không tính điểm, đoạn thiếu giờ dừng bị báo', L);
      /* Lỗi */
      const fresh = () => p.evaluate(() => { const L = App.store.lesson('t45s1'); L.parts[0].res = {}; L.parts[0].hearts = 5; L.tv = {}; });
      /* Sai mãi một câu: tối đa tvLoop lần rồi đi tiếp */
      await fresh(); await enter(); await p.evaluate(() => { App.store.lesson('t45s1').tv['0:0'] = Object.assign(App.tv.fresh(), { seg: 5, sid: 'd4', t: 71, ph: 'ask' }); }); await enter();
      for (let i = 1; i <= 3; i++) { await asked(); await p.fill('.tv-ask input', 'careful'); await p.click('[data-tv-a=send]'); await p.waitForSelector('.tv-fb.no'); if (i === 1) ok(!/carefully/.test(await p.textContent('.tv-fb')) && !!(await p.$('[data-tv-a=skip]')), N + 'sai và phải xem lại đoạn: chưa lộ đáp án, có nút Đi tiếp'); if (i === 3) ok(/carefully/.test(await p.textContent('.tv-fb')), N + 'lần sai cuối: hiện đáp án'); await p.click('[data-tv-a=next]'); await p.waitForTimeout(500); if (i < 3) await jump(71.4); }
      ok((await st()).seg === 6, N + 'sai 3 lần: đi tiếp, không lặp mãi', await st());
      await fresh(); await enter(); await p.evaluate(() => { window.__yterr = 150; }); await p.click('.tv-cover'); await p.waitForSelector('[data-tv-a=novid]');
      ok(/YouTube/.test(await p.textContent('.tv-qf')) && !!(await p.$('a[href*="watch?v=dQw4w9WgXcQ"]')), N + 'video không cho nhúng: báo rõ, có nút mở trên YouTube');
      await p.click('[data-tv-a=novid]'); for (let i = 0; i < 20 && !(await p.$('.tv-rv')); i++) { if (await p.$('.tv-ask input')) { await p.fill('.tv-ask input', 'carefully'); await p.click('[data-tv-a=send]'); } else if (await p.$('.tv-ask .opt:not([disabled])') && await p.$('[data-tv-a=send]')) await pick(await p.evaluate(() => { const t = document.querySelector('.tv-ask').textContent; return /signed the contract/.test(t) ? 1 : /very ___ meeting/.test(t) ? 2 : 0; })); const n = await p.$('[data-tv-a=next],[data-tv-a=note]'); if (n) await n.click(); await p.waitForTimeout(120); }
      ok(!!(await p.$('.tv-rv')) && (await st()).res['0'] === true, N + 'không xem được video: vẫn đọc ghi chú, trả lời hết và được ghi đạt', await st());
      await p.click('[data-act=tvagain]'); await p.waitForSelector('.tv-cover'); await enter(''); ok(!!(await p.$('.tv-none')), N + 'chưa có link: báo đang cập nhật, không vỡ trang');
      p.__block = true; await p.reload(); await p.waitForSelector('[data-tv] > *'); await enter(LK); await p.click('.tv-cover'); await p.waitForSelector('[data-tv-a=retry]', { timeout: 15000 }); ok(true, N + 'mạng chặn YouTube: hiện nút thử lại');
      p.__block = false; await p.evaluate(() => { window.__yterr = 0; }); await p.click('[data-tv-a=retry]'); await p.waitForFunction(() => window.__yt && window.__yt.getCurrentTime() > 0.3, null, { timeout: 8000 }); ok(true, N + 'bấm Thử lại: xem được');
    } catch (x) { ok(false, N + 'dừng giữa chừng: ' + x.message.split('\n')[0]); }
    ok(!errs.length, N + 'không lỗi JS', errs[0]); await c.close();
  };

  const admin = async () => {
    const [p, errs, c] = await open(1500, 950), N = 'admin ';
    const Q = async (si) => { await p.waitForTimeout(600); return p.evaluate(() => { const d = JSON.parse(localStorage.getItem('itts-admin-draft')); return (d.data || d).COURSE_SESSIONS['toeic-450'][0].parts[0].pages[0]; }); };
    try {
      await p.goto(BASE + 'admin.html#/soan/khoa-hoc/toeic-450/0/0/0'); await p.waitForSelector('.st-tvl', { timeout: 20000 }); await p.evaluate(() => document.querySelectorAll('[class^=tour]').forEach((x) => x.remove()));
      await p.fill('[data-tvlink="0"]', 'https://www.youtube.com/watch?list=x&v=dQw4w9WgXcQ&t=3'); ok((await p.textContent('[data-tvlinkm]')).includes('dQw4w9WgXcQ'), N + 'dán link YouTube: nhận đúng mã');
      await p.click('[data-tva=open] >> nth=0'); await p.click('[data-tva=panel]'); await p.waitForTimeout(500); await p.evaluate(() => window.__yt.seekTo(12.3)); await p.waitForTimeout(250); await p.click('.st-tvs.on [data-tva=stamp] >> nth=1');
      let q = await Q(); ok(q.segs[0].to >= 12.3 && q.segs[0].to < 14 && q.segs[1].from === q.segs[0].to, N + 'Lấy mốc: ghi giờ đang xem, đoạn kế nối theo', q.segs.slice(0, 2).map((g) => [g.from, g.to])); ok(!!(await p.$('.st-tvp')), N + 'khung video không mất khi form vẽ lại');
      await p.fill('.st-tvs.on [data-tvt] >> nth=1', '1:05'); await p.keyboard.press('Tab'); q = await Q(); ok(q.segs[0].to === 65, N + 'gõ giờ 1:05');
      await p.click('.st-tvs.on [data-sa=rmopt] >> nth=0'); q = await Q(); ok(JSON.stringify(q.segs[0].goBy) === '["","d2b","d2a"]', N + 'xóa phương án A: đường rẽ B, C không lệch', q.segs[0].goBy);
      await p.selectOption('.st-tvs.on [data-tvgo] >> nth=1', '@het'); q = await Q(); ok(q.segs[0].goNo === '@het', N + 'đặt nhánh khi trả lời sai');
      await p.click('.st-tvs [data-tva=rm] >> nth=3'); q = await Q(); ok(q.segs.length === 6 && q.segs[0].goOk === undefined, N + 'xóa đoạn: gỡ luôn các nhánh trỏ tới đoạn đó');
      await p.click('[data-tva=add]'); await p.click('.st-tvs.on [data-sa=set] >> nth=1'); q = await Q(); ok(q.segs.length === 7 && !!q.segs[6].ask, N + 'thêm đoạn, thêm câu hỏi');
      await p.click('[data-tva=paste]'); await p.fill('#st-tvx', '2:00 | 2:30 | Đoạn dán\nsai mẫu'); await p.click('.st-modal footer [data-m="1"]'); q = await Q(); ok(q.segs.length === 8 && q.segs[7].from === 120, N + 'dán danh sách đoạn');
      await p.evaluate(() => { location.hash = '#/soan/khoa-hoc/toeic-450/1'; }); await p.waitForTimeout(700); ok(!(await p.$('.st-tvp')), N + 'rời bài: khung video tự đóng');
      await p.click('[data-sa=mkses][data-m="5"]'); await p.waitForTimeout(500); ok(!!(await p.$('.st-tvl')), N + 'buổi mới: tạo khung Video + Bài luyện');
    } catch (x) { ok(false, N + 'dừng giữa chừng: ' + x.message.split('\n')[0]); }
    ok(!errs.length, N + 'không lỗi JS', errs[0]); await c.close();
  };
  await Promise.all([student(1280, 800), student(390, 844), admin()]); await b.close();
  console.log(fail ? fail + ' failed' : 'all passed'); process.exit(fail ? 1 : 0);
})();
