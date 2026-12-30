/* Thao tác bấm ở màn học (anh gửi video 23/12/2026): bấm nhanh hai lần không nhảy qua câu, nút không chạy khỏi con trỏ, câu hỏi không nhảy khi chấm.
   Mỗi khóa lấy mỗi dạng câu một hoạt động. Chạy: python3 scripts/may-chu.py & node scripts/bam-test.js   (~1 phút; smoke-test.js tự gọi; ORIGIN đổi địa chỉ máy chủ) */
const { chromium } = require('./chu-thuong.js').hienThu(); const B = (process.env.ORIGIN || 'http://localhost:8765/').replace(/\/?$/, '/'), DAY = 864e5;
const K = process.env.KHOA ? process.env.KHOA.split(',') : ['vstep-a2ft', 'vstep-b1ft', 'vstep-b2ft', 'aptis-a2', 'aptis-a2ft', 'aptis-b1ft', 'aptis-b2ft', 'toeic-450'];
let fail = 0, n = 0; const ok = (c, m) => { n++; if (!c) { fail++; console.log('FAIL ' + m); } };
(async () => {
  const b = await chromium.launch(), viec = K.flatMap((k) => [[k, 1366, 768], [k, 390, 844]]);
  const mot = async ([k, w, h]) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 700, hasTouch: w < 700 }), p = await c.newPage(), errs = []; p.on('pageerror', (e) => errs.push(e.message + ' ' + (e.stack || '').split('\n').slice(1, 4).join(' ')));
    await c.route(/^https?:\/\/(?!localhost)/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(([D, k]) => { localStorage.clear(); sessionStorage.setItem('itts-login', 'h1'); ['itts-tour-off', 'itts-sw'].forEach((x) => localStorage.setItem(x, '1')); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'h1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~uh1', JSON.stringify({ ownedCourses: [k], course: k, unlockAll: true, profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items: [{ name: 'x', cid: k, kind: 'Khóa học', at: Date.now() - 3 * D, months: 6, price: 1, paid: 1 }] } })); }, [DAY, k]);
    await p.goto(B + 'khoa-hoc/' + k + '/buoi-1/phan-1/'); await p.waitForSelector('.card.quiz', { timeout: 20000 });
    if (process.env.CAO) await p.addStyleTag({ content: `.prog-card{margin-bottom:${process.env.CAO}px!important}` }); /* thử khi phần đầu trang cao hơn (máy GitHub hiện chữ cao hơn máy mình): CAO=60 */
    /* Mỗi dạng một hoạt động, kèm hoạt động ngay sau trong cùng phần */
    const L = await p.evaluate((k) => { const A = App, da = {}, ra = []; (A.sessionsOf ? A.sessionsOf(k) : A.courseSessions(k)).forEach((s) => { if (A.sessionOpen && !A.sessionOpen(k, s.id)) return; s.parts.forEach((x, pi) => x.pages.forEach((g, gi) => { const d = g.kind === 'passage' ? 'bộ ' + ((g.qs || [])[0] || {}).kind : g.kind; if (g.kind === 'tvideo' || da[d] || A.gopGiang(x, gi) /* nằm chung màn với câu sau nó */ || gi + 1 >= x.pages.length) return; da[d] = 1; ra.push([s.id, s.no, pi, gi, d]); })); }); return ra; }, k);
    ok(L.length > 1, `${k}: có dạng câu để kiểm`);
    const st = () => p.evaluate(() => { document.getAnimations().forEach((a) => { try { a.finish(); } catch (e) {} }); /* hiệu ứng vào màn đang chạy thì đo lệch vài px */ const r = (s) => { const e = document.querySelector(s); if (!e) return null; const z = e.getBoundingClientRect(); return z.width ? [z.left + z.width / 2, z.top + z.height / 2] : null; }, l = App.store.lesson(App.store.get().lastLesson); return { pi: l.part, qi: l.parts[l.part].qi, si: l.parts[l.part].si || 0, xong: !!document.querySelector('.card.quiz>.fb-bar'), mui: r('.qtop .nav[data-act=next]'), de: r('.q-de h3'), kt: r('.card.quiz>.foot [data-act=check]:not(:disabled)'), tt: r('.card.quiz>.fb-bar>[data-act=next]'), y: scrollY, dlg: !!document.querySelector('.dlg') }; });
    const dup = async (x) => { await p.mouse.click(x[0], x[1]); await p.waitForTimeout(90); await p.mouse.click(x[0], x[1]); await p.waitForTimeout(120); };
    let mui0 = null, no0 = '';
    for (const [sid, no, pi, gi, d] of L) {
      const ten = `${k} ${w}px buổi ${no} phần ${pi + 1} hoạt động ${gi + 1} (${d}): `;
      await p.evaluate(() => { App.loc.hash = '#/'; }); await p.waitForTimeout(120); /* rời màn học rồi mới đặt lại bài, kẻo nháp của câu cũ ghi sang câu mới */
      await p.evaluate(([sid, pi, gi]) => { const l = App.store.lesson(sid); const z = () => ({ qi: 0, res: {}, streak: 0, best: 0, done: false }); Object.keys(l.parts || {}).forEach((i) => { l.parts[i] = z(); }); l.parts = l.parts || {}; l.dr = {}; l.kq = {}; l.parts[pi] = { qi: gi, res: {}, streak: 0, best: 0, done: false }; l.part = pi; App.openSession(sid); App.store.save(); }, [sid, pi, gi]);
      await p.evaluate(([k, no, pi]) => { App.loc.hash = `#/khoa-hoc/${k}/buoi-${no}/phan-${pi + 1}`; }, [k, no, pi]);
      if (!await p.waitForSelector('.card.quiz .qtop', { timeout: 8000 }).catch(() => 0)) { ok(false, ten + 'không mở được: ' + await p.evaluate(() => location.pathname + ' ' + ((document.querySelector('main') || document.body).innerText || '').replace(/\s+/g, ' ').slice(0, 160))); continue; } await p.waitForTimeout(700); await p.evaluate(() => scrollTo(0, 0));
      let s = await st(); if (s.qi !== gi) { ok(false, ten + 'mở sai hoạt động ' + s.qi); continue; }
      if (s.mui) { if (mui0 && no0 === sid + pi) ok(Math.abs(mui0[1] - s.mui[1]) < 2, ten + `mũi tên xê dịch ${Math.round(s.mui[1] - mui0[1])}px`); mui0 = s.mui; no0 = sid + pi; }
      /* Làm bừa một lượt để nút Kiểm tra sáng */
      await p.evaluate(() => { const r = document.querySelector('.card.quiz'), Q = (x) => [...r.querySelectorAll(x)]; let g = 0; const dau = (f) => { for (g = 0; g < 40; g++) { const e = f(); if (!e) break; e.click(); } };
        const x = r.querySelector('[data-pick]'); if (x) x.click(); Q('[data-flip]').length && Q('[data-flip]').forEach((_, i) => document.querySelectorAll('[data-flip]')[i].click());
        if (r.querySelector('[data-m]')) { const m = document.querySelectorAll('[data-m^=L]').length; for (let i = 0; i < m; i++) { document.querySelector(`[data-m=R${i}]`).click(); document.querySelector(`[data-m=L${i}]`).click(); } }
        if (r.querySelector('[data-add]')) dau(() => document.querySelector('[data-add]:not(:disabled):not([aria-disabled=true]):not(.used)'));
        document.querySelectorAll('.card.quiz input[type=text],.card.quiz input:not([type]),.card.quiz textarea').forEach((e) => { e.value = 'I am a student and I live in Hue with my family because it is a nice and quiet city for me now'; e.dispatchEvent(new Event('input', { bubbles: true })); });
        document.querySelectorAll('.card.quiz select').forEach((e) => { e.selectedIndex = 1; e.dispatchEvent(new Event('change', { bubbles: true })); });
        const o = document.querySelector('.card.quiz [data-qa=pick],.card.quiz [data-qa=opt],.card.quiz .opt[data-qa]'); if (o) o.click(); });
      await p.waitForTimeout(120); if (/^match$/.test(d)) ok(await p.locator('.mt-on').count() > 1, ten + 'chọn cột phải trước vẫn thành cặp');
      s = await st();
      if (s.kt) {
        await p.locator('.card.quiz>.foot [data-act=check]').scrollIntoViewIfNeeded(); s = await st(); await dup(s.kt); let t = await st();
        if (t.dlg) { /* còn câu trống: hỏi lại rồi mới chấm. Bấm nhanh không được trả lời thay */ await p.keyboard.press('Escape'); await p.waitForTimeout(150); }
        else if (t.xong) {
          ok(t.qi === gi && t.si === s.si, ten + 'bấm nhanh Kiểm tra thì nhảy sang câu ' + (t.qi + 1));
          if (s.de && t.de && !/passage|bộ/.test(d)) ok(Math.abs((t.de[1] + t.y) - (s.de[1] + s.y)) < 3, ten + `chấm xong câu hỏi nhảy ${Math.round(t.de[1] + t.y - s.de[1] - s.y)}px`);
          await p.waitForTimeout(300); if (t.tt && !L.cham) { L.cham = 1; await p.mouse.click(t.tt[0], t.tt[1]); /* chỗ khác thì ăn ngay */ await p.waitForTimeout(100); const u = await st(); if (Math.hypot(t.tt[0] - s.kt[0], t.tt[1] - s.kt[1]) < 5) ok(u.qi === gi && u.si === t.si, ten + 'bấm đúp chậm (0,5 giây) vẫn ở lại xem đáp án'); if (u.qi !== gi || u.si !== t.si) continue; } await p.waitForTimeout(700); t = await st(); if (t.tt) { await p.mouse.click(t.tt[0], t.tt[1]); await p.waitForTimeout(150); const u = await st(); ok(u.qi === gi + 1 || (u.qi === gi && u.si === t.si + 1) /* bài nhiều câu: sang câu kế của bài (docs/10 mục 57) */, ten + 'đọc xong bấm Tiếp tục thì sang câu kế'); }
        } else ok(t.qi <= gi + 1, ten + `bấm nhanh hai lần chỉ sang tối đa một trang (${t.qi + 1})`); /* còn câu trống thì ở lại */
      }
    }
    /* Mũi tên: bấm nhanh vẫn ăn đủ, không rơi vào nút khác */
    await p.waitForTimeout(900); /* chờ cuộn êm tới câu còn trống xong */ await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300); let s = await st(); if (s.mui) { const a = s.qi; await p.mouse.click(s.mui[0], s.mui[1]); await p.waitForTimeout(200); let t = await st(); for (let i = 0; i < 15 && t.mui && !t.dlg && Math.hypot(t.mui[0] - s.mui[0], t.mui[1] - s.mui[1]) >= 40; i++) { await p.waitForTimeout(100); t = await st(); } /* máy GitHub chậm: chờ trang yên tối đa 1,5 giây rồi mới kết luận */ ok(!t.dlg || await p.locator('.dlg', { hasText: 'Chấm câu bạn đã chọn' }).count() /* đã chọn mà chưa chấm: hỏi lại là đúng */, `${k} ${w}px: bấm mũi tên mở hộp thoại: ` + (t.dlg ? await p.locator('.dlg').innerText() : '')); if (t.mui && !t.dlg) { ok(Math.hypot(t.mui[0] - s.mui[0], t.mui[1] - s.mui[1]) < 40, `${k} ${w}px: mũi tên còn dưới con trỏ sau khi sang trang ${a + 2} (${[s.mui, s.y, '→', t.mui, t.y].join(' ')})`); } }
    ok(!errs.length, `${k} ${w}px không lỗi JS ` + (errs[0] || '')); await c.close(); return L.length;
  };
  let dem = 0; await Promise.all([0, 1, 2, 3].map(async () => { while (viec.length) dem += await mot(viec.shift()); }));
  await b.close(); console.log(fail ? `${fail}/${n} lỗi` : `bam-test: đạt (${n} mục, ${dem} lượt dạng câu)`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.stack); process.exit(1); });
