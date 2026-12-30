/* Một nguồn số trên màn kết quả tư vấn của khách (anh 22/12/2026: chữ ghi "đặt sẵn 4 tháng" mà thanh ở 6, "mỗi ngày học 1.25" mà nút chọn 2 giờ).
   Quét mọi kỳ thi × đầu ra × trình độ × thời gian × giờ học, bắt mọi chỗ nói lệch nhau:
   - giờ học trên nút đang chọn = giờ ghi dưới số tuần; tổng tuần các chặng = số tuần lớn
   - thanh tháng, câu dưới thanh, nút Mua cùng một số tháng; vừa ra kết quả thì thanh ở đúng số gợi ý, kể cả khi trang Học phí còn nhớ số khác
   - câu "vừa" nói đúng số tuần (số tuần lớn + tuần ôn); kéo khác số gợi ý thì câu đổi theo và có nút "Về N tháng"
   - không còn "tiết kiệm", giá gạch do mua dài
   Chạy: python3 scripts/may-chu.py (ở thư mục gốc), rồi node scripts/so-thang-test.js (smoke-test tự gọi) */
const { chromium } = require('./chu-thuong.js').hienThu().muaThu();
const BASE = process.env.BASE || 'http://localhost:8765/index.html';
(async () => {
  const b = await chromium.launch(); let fail = 0, n = 0; const errs = [];
  const check = (c, msg) => { n++; if (!c) { fail++; if (fail <= 25) console.log('FAIL ' + msg); } };
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(BASE + '#/'); await p.waitForTimeout(1500);
  /* Trang Tư vấn (đã đăng nhập): nút giờ học không có mốc vượt trần mHpdCap; "cần học X mỗi ngày" là mốc trên thanh mà lộ trình xong trước ngày thi, không vượt mốc cao nhất */
  for (const [now, when, hpd] of [['A2', 13, 1], ['A2', 13, 0.5], ['A1', 8, 1], ['A2', 8, 1]]) {
    await p.evaluate(([now, when, hpd]) => { localStorage.setItem('itts-goal', JSON.stringify({ exam: 'VSTEP', goal: 'B2', nowMode: 'self', now, whenMode: 'range', when, hpd, pace: 'mid', focus: 'app', tk: { goal: 1 } })); location.hash = '#/hoc-thu'; }, [now, when, hpd]);
    await p.waitForTimeout(150); await p.evaluate(() => { location.hash = '#/chon-lo-trinh/vstep'; }); await p.waitForTimeout(900);
    const r = await p.evaluate(() => { const v = (document.querySelector('.gl-res') || {}).innerText || '', G = App.GOAL || {}, cap = +G.mHpdCap > 0 ? +G.mHpdCap : 3;
      const stops = [...document.querySelectorAll('[data-gq="hpd"]')].map((b) => +b.dataset.gv), m = v.match(/ít nhất (\d+) giờ(?: (\d+) phút)?|ít nhất (\d+) phút/), can = m ? (m[3] ? +m[3] / 60 : +m[1] + (+m[2] || 0) / 60) : 0;
      const S = JSON.parse(localStorage.getItem('itts-goal')), ok = can ? App.goalState.run(Object.assign({}, S, { hpd: can })) : null, W = App.goalState.run(S).W;
      return { coNut: stops.length > 2, v: v.replace(/\s+/g, ' ').slice(0, 120), over: stops.filter((x) => x > cap), can, inStops: !can || stops.includes(can), fits: !ok || (ok.ownW || ok.weeks) <= W }; });
    check(r.coNut && !r.over.length && r.inStops && r.fits, `Tư vấn ${now}→B2 thi sau ${when} tuần, ${hpd} giờ: "${r.v}" mốc vượt trần ${r.over}, cần ${r.can} giờ có trên thanh ${r.inStops}, đủ kịp ${r.fits}`); }
  await p.evaluate(() => { if (App.auth && App.auth.logout) App.auth.logout(); }); await p.waitForTimeout(400);
  const combos = await p.evaluate(() => { const GS = App.goalState, out = [], HP = [1, 1.5, 2, 3];
    (App.examList ? App.examList() : ['VSTEP', 'APTIS', 'TOEIC']).forEach((ex) => { const G = GS.goals(ex).map((g) => g[0]), L = GS.ladder(ex).map((l) => l[0]);
      G.forEach((g, gi) => { const lowers = L.filter((l) => L.indexOf(l) < L.indexOf(g)); [lowers[0], lowers[lowers.length - 1]].filter((x, i, a) => x && a.indexOf(x) === i).forEach((now) => {
        [['none', 10], ['range', 8], ['range', 26], ['range', 52]].forEach(([wm, w]) => HP.forEach((h) => { if ((gi + out.length) % 3 === 0 || h === 2) out.push({ ex, g, now, wm, w, h }); })); }); }); });
    return out; });
  const read = () => p.evaluate(() => { const q = (s) => document.querySelector(s), t = (s) => ((q(s) || {}).innerText || '').trim();
    const r = q('[data-gr="gxmo"]'), m = r ? r.dataset.stops.split(',').map(Number)[+r.value] : null, box = q('.gx-mo');
    const R0 = App.goalState.run(App.goalState.get()), kn = q('.gl-kn'), KN = t('.gl-kn'); /* phần đầu kết quả là khối lời khuyên (A.goalAdvise): câu nào nêu số tuần thì phải đúng số tuần của lộ trình */
    return { big: kn || q('.gx-cls') ? String(((KN.match(/(?:cần|sau) khoảng (\d+) tuần/i) || [])[1]) || (R0.cls ? R0.weeks : R0.ownW || R0.weeks)) : '', bigs: KN, hpdOn: t('.gx-hpd [aria-checked="true"]'), tong: R0.weeks, legs: App.goalSplit(R0).map((x) => x.weeks) /* màn ghi theo tháng, so bằng số tuần của phép tính */,
      m, gm: box ? +box.dataset.gm : 0, fit: t('.gx-fit'), cau: m ? App.moFit(m, App.moNeedOf(R0)) : '' /* khối lời khuyên đã nói thì màn không ghi lại câu này */, buy: t('[data-gxbuy]'), mop: (q('.gx-mop') || {}).innerHTML || '', info: t('#gx-mo-info'), back: !!q('[data-gxmo-to]'), cls: !!q('.gx-cls'), nh: (q('[data-gf="pace"][aria-checked="true"] .gl-pf') || {}).textContent || '', dot: ((kn || {}).className || '').match(/gl-kn (\w+)/) ? kn.className.match(/gl-kn (\w+)/)[1] : '', st: kn ? kn.dataset.kn : '' }; });
  const show = async (c, stale) => {
    await p.evaluate(([c, stale]) => { localStorage.setItem('itts-goal', JSON.stringify({ exam: c.ex, goal: c.g, nowMode: 'self', now: c.now, whenMode: c.wm, when: c.w, hpd: c.h, pace: 'mid', focus: 'app', tk: {}, gf: { goal: 1, when: 1, now: 1, hpd: 1 } }));
      sessionStorage.clear(); if (stale) sessionStorage.setItem('itts-g-mo-' + c.ex, JSON.stringify({ m: 11, gm: 0 })); const S = App.goalState.get(); App.goalState.paceSet(S, 'mid'); /* đã trả lời câu tốc độ */ location.hash = '#/hoc-thu'; }, [c, stale]);
    await p.waitForTimeout(120); await p.evaluate(() => { location.hash = '#/tu-van'; }); await p.waitForTimeout(350); return read(); };
  for (const [i, c] of combos.entries()) {
    const k = `${c.ex} ${c.now}→${c.g} ${c.wm === 'none' ? 'không ngày thi' : c.w + ' tuần'} ${c.h} giờ`;
    const s = await show(c, i % 2 === 0); if (!s.big || s.m == null) { check(false, k + ': chưa ra màn kết quả ' + JSON.stringify(s).slice(0, 200)); continue; }
    const W = +s.big.match(/\d+/)[0];
    if (s.gm && s.gm < 12 && !s.cls) { const [d, can] = await p.evaluate((m) => [App.moDays(m), App.goalState.run(App.goalState.get()).needMin], s.gm); check(s.st === 'late' || d >= W * 7 || (d >= can && W * 7 - d <= 13 && /xong sớm|bớt \d ngày nghỉ|sau ngày thi|vừa đủ/.test(s.cau)) /* sát mốc tháng: sat-thang-test.js */, `${k}: gợi ý ${s.gm} tháng (${d} ngày) không đủ ${W} tuần (${W * 7} ngày)`); }
    if (i % 3 === 0 && !s.cls && s.gm) { /* màn đầu của khách (thẻ Lộ trình của bạn) cùng đầu vào phải ra cùng số tuần, số tháng học phí với Tư vấn (điều phối bắt 22/12/2026) */
      await p.evaluate(() => { location.hash = '#/'; }); await p.waitForTimeout(350);
      const o = await p.evaluate(() => ({ wk: ((document.querySelector('.gx-owk b') || {}).innerText || ''), fee: ((document.querySelector('.gx-ofee') || {}).innerText || '') }));
      const om = +((o.fee.match(/(\d+) tháng/) || [])[1] || 0);
      check(o.wk.replace(/\s+/g, ' ').trim() === (await p.evaluate((w) => App.lauTx(w), W)).replace(/\s+/g, ' ') && om === s.gm && !/ôn lại|dự phòng/.test(o.fee), `${k}: màn đầu "${o.wk}", "${o.fee}" khác Tư vấn ${W} tuần, ${s.gm} tháng`);
      await p.evaluate(() => { location.hash = '#/tu-van'; }); await p.waitForTimeout(350); }
    check(!/^Học .* mỗi ngày thì/m.test(s.bigs) || s.bigs.includes(s.hpdOn.replace(/\s+/g, ' ').trim()) || s.bigs.includes(s.hpdOn), `${k}: giờ trên nút (${s.hpdOn}) khác dòng dưới số tuần (${s.bigs})`);
    if (s.legs.length) check(Math.abs(s.legs.reduce((a, x) => a + x, 0) - s.tong) <= 1, `${k}: tổng tuần các chặng ${s.legs.join('+')} khác ${s.tong} tuần`);
    if (s.gm) check(s.m === s.gm, `${k}: vừa ra kết quả, thanh ở ${s.m} tháng, số gợi ý ${s.gm}`);
    check(s.buy.includes(s.m + ' tháng'), `${k}: nút mua "${s.buy}" khác thanh ${s.m}`);
    check(!s.fit || /^Chưa biết/.test(s.fit) || s.fit.startsWith(s.m + ' tháng') || s.fit.includes('gói ' + s.m + ' tháng') || /^Hạn bạn/.test(s.fit), `${k}: câu dưới thanh "${s.fit}" khác thanh ${s.m}`);
    const fw = s.fit.match(/lộ trình (\d+) tuần/); if (fw) check(+fw[1] === W, `${k}: câu nói lộ trình ${fw[1]} tuần, màn ghi ${W} tuần`);
    /* Câu kịp / vừa kịp / chưa kịp so với ngày thi ở đúng số tuần đang hiện, không so với hạn gói gợi ý (gói gợi ý vừa khít nên lúc nào cũng "vừa kịp") */
    if (c.wm === 'range' && !s.cls && !/^Tùy lịch mở bài/.test(s.st) && !/Tùy lịch mở bài/.test(s.nh) /* kỳ thi chưa mở đủ bài thì không nói kịp */) { const du = c.w - W; check(W > c.w ? s.st === 'late' : du <= 1 ? /tight|early|ok/.test(s.st) : s.st !== 'late', `${k}: ${W} tuần, ngày thi sau ${c.w} tuần mà lời khuyên là ${s.st} (${s.dot})`); }
    check(!/dự phòng/.test(s.bigs + s.fit), `${k}: còn "dự phòng" (hai số tuần)`);
    if (s.gm > 1) { /* số gợi ý là số nhỏ nhất đủ: bớt 1 tháng thì phải "chưa đủ" (hoặc còn hạn), không được cũng "vừa" */
      await p.evaluate((m) => { const r = document.querySelector('[data-gr="gxmo"]'); r.value = r.dataset.stops.split(',').map(Number).indexOf(m); r.dispatchEvent(new Event('input', { bubbles: true })); }, s.gm - 1); await p.waitForTimeout(120);
      const d = await read(), re = await p.evaluate(([ex, g, m]) => App.goalMonthPrice(App.GOAL, m - 1, ex, g).price > App.goalMonthPrice(App.GOAL, m, ex, g).price, [c.ex, c.g, s.gm]); /* 5 tháng đủ dùng nhưng 6 tháng rẻ hơn: gợi ý 6 là đúng */ check(re || !/ vừa /.test(d.cau), `${k}: ${s.gm - 1} tháng cũng "vừa" mà app gợi ý ${s.gm}: ${d.fit}`);
      await p.click('[data-gxmo-to]'); await p.waitForTimeout(250); }
    check(!/tiết kiệm/i.test(s.info) && !/<s>/.test(s.mop), `${k}: còn tiết kiệm / giá gạch`);
    if (i % 5 === 0 && s.gm && s.gm < 11) { /* kéo thanh: câu, nút mua đổi theo; có nút Về N tháng, bấm thì về số gợi ý */
      const m2 = s.gm + 2; await p.evaluate((m2) => { const r = document.querySelector('[data-gr="gxmo"]'); r.value = r.dataset.stops.split(',').map(Number).indexOf(m2); r.dispatchEvent(new Event('input', { bubbles: true })); }, m2); await p.waitForTimeout(150);
      const d = await read(); check(d.cau.startsWith(m2 + ' tháng') && /Học tới|tháng/.test(d.info) && d.buy.includes(m2 + ' tháng') && d.back, `${k}: kéo ${m2} tháng mà câu "${d.fit}", nút "${d.buy}", nút Về ${d.back}`);
      await p.click('[data-gxmo-to]'); await p.waitForTimeout(300); const e = await read(); check(e.m === s.gm && e.buy.includes(s.gm + ' tháng') && !e.back, `${k}: bấm Về ${s.gm} tháng mà thanh ${e.m}`);
      /* kéo 12 rồi đổi giờ học hai lần: thanh phải theo số gợi ý của lộ trình mới, không sống lại số cũ (Fable bắt 22/12/2026) */
      await p.evaluate(() => { const r = document.querySelector('[data-gr="gxmo"]'); r.value = r.dataset.stops.split(',').map(Number).indexOf(12); r.dispatchEvent(new Event('input', { bubbles: true })); }); await p.waitForTimeout(120);
      for (const h of [1, 3].filter((x) => x !== c.h)) { const bt = await p.$(`.gx-hpd [data-gv="${h}"]`); if (!bt) continue; await bt.click(); await p.waitForTimeout(350); const g = await read(); check(!g.gm || g.m === g.gm, `${k}: kéo 12 rồi chọn ${h} giờ, thanh ${g.m} tháng, số gợi ý ${g.gm}`); }
    }
  }
  check(!errs.length, 'không lỗi JS ' + errs.slice(0, 3).join(' | '));
  await b.close(); console.log(`${combos.length} tổ hợp, ${n} lần kiểm`); console.log(fail ? `${fail} failed` : 'all passed'); process.exit(fail ? 1 : 0);
})();
