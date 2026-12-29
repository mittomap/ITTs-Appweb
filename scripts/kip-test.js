/* Kịp hay chưa kịp ngày thi, khả năng đạt: Tư vấn, trang Lộ trình, Trang chủ phải nói cùng một điều về cùng một học viên (audit 23/12/2026 bắt được ba màn nói ba kiểu).
   Quét kỳ thi × số bài đã học × ngày thi × số giờ mỗi ngày × nhịp học thật, rồi đọc chữ trên màn thật ở vài ca, có ca sát biên.
   Chạy: python3 scripts/may-chu.py & node scripts/kip-test.js   (~40 giây; smoke-test.js tự gọi). Không gọi máy chủ thật. */
const { chromium } = require('./chu-thuong.js');
const B = process.env.BASE || 'http://localhost:8765/index.html', DAY = 864e5;
let fail = 0; const say = (ok, t) => { if (!ok) fail++; if (!ok || !/^·/.test(t)) console.log((ok ? 'OK  ' : 'LỖI ') + t); };
const buy = (cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - 5 * DAY, months: 12, price: 1, paid: 1 });
const WHO = { 'VSTEP B1': ['VSTEP', 'B1', 'A2', ['vstep-b1ft'], 'fast'], 'VSTEP B2 hai chặng': ['VSTEP', 'B2', 'A2', ['vstep-b1ft', 'vstep-b2ft'], 'fast'], 'APTIS B1': ['APTIS', 'B1', 'A2', ['aptis-b1ft'], 'fast'] /* Bình thường chưa mở bài: kiểm tốc độ Nhanh */ };

(async () => {
  const b = await chromium.launch();
  for (const who of Object.keys(WHO)) {
    const [exam, goal, now, own, nhip = 'mid'] = WHO[who], c = await b.newContext({ viewport: { width: 1280, height: 800 } }), p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(([own, L, exam, goal]) => { localStorage.clear(); sessionStorage.setItem('itts-login', 'k1'); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'k1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~uk1', JSON.stringify({ ownedCourses: own, course: own[0], profile: { name: 'Lan', fullName: 'Nguyễn Lan', phone: '0900000001', target: goal, targets: { [exam]: goal }, starts: { [exam]: own[0] } }, purchases: L, orders: L })); }, [own, own.map(buy), exam, goal]);
    await p.goto('about:blank'); await p.goto(B); await p.waitForFunction(() => window.App && App.goalState && App.passOdds && App.curView && App.curView()); await p.waitForTimeout(500);
    const kq = await p.evaluate(([exam, goal, now, nhip]) => {
      const A = App, S = A.store.get(), out = { n: 0, bad: [], st: {} }, day = (n) => { const d = new Date(A.today() + 'T00:00:00'); d.setDate(d.getDate() + n); return A.dayKey(d); }, F0 = A.pace.factor, DK = [0, 3, 10];
      const ses = A.sessionsOf(A.myCourse());
      DK.forEach((done) => { ses.slice(0, done).forEach((s) => { A.store.lesson(s.id).done = true; });
        [1, 1.1, 1.6].forEach((rate) => { A.pace.factor = () => rate;
          for (const n of [1, 2, 3, 5, 8, 11, 16, 22, 29, 37, 45, 46, 52, 60, 61, 75, 90, 120, 150]) for (const h of [0.5, 1, 1.5, 2, 3]) {
            S.profile.examDate = day(n); A.goalState.set({ exam, goal, now, nowMode: 'self', whenMode: 'date', date: day(n), hpd: h, tk: { goal: 1, now: 1, when: 1, hpd: 1 } }); A.goalState.paceSet(A.goalState.get(), nhip); (S.plan || {}).mins = h * 60;
            const R = A.goalState.run(A.goalState.get()), t = (R.speeds.find((x) => x.id === nhip) || {}).fit, l = A.planState(), k = `học ${done} bài, nhịp ${rate}, còn ${n} ngày, ${h} giờ`; out.n++; out.st[l] = (out.st[l] || 0) + 1;
            if (!R.same) { out.bad.push(k + ': Tư vấn không dùng số liệu thật của học viên'); continue; }
            if (t !== (l === 'short' ? 'late' : l)) out.bad.push(`${k}: Tư vấn ${t}, Lộ trình ${l} (${Math.round(R.total * 10) / 10} giờ, ${R.studyN} ngày học)`);
            if ((t === 'late') !== (R.ownW > R.W)) out.bad.push(`${k}: ghi ${t} mà nêu ${R.ownW} tuần, còn ${R.W} tuần`);
            const m = nhip === 'mid' ? R.adv.midH : R.minH; if (t === 'late' && m && !['tight', 'ok'].includes(A.planState(m * 60))) out.bad.push(`${k}: Tư vấn nói ${m} giờ là kịp, Lộ trình không`);
          } }); });
      A.pace.factor = F0; return out; }, [exam, goal, now, nhip]);
    say(!kq.bad.length, `${who}: ${kq.n} tổ hợp, Tư vấn và Lộ trình nói giống nhau ${JSON.stringify(kq.st)}`); kq.bad.slice(0, 6).forEach((x) => console.log('     ' + x));
    if (exam === 'VSTEP' && own.length === 1) {
      /* Khả năng đạt: chữ trên màn thật, chọn giờ khác nhau */
      await p.evaluate(() => { const A = App, S = A.store.get(); A.PRACTICE.filter((T) => A.examOf(T) === 'VSTEP' && A.courseOfT(T) !== 'vstep-a2').slice(0, 5).forEach((T, i) => S.tests.push({ id: T.id, skill: T.skill, date: new Date(Date.now() - i * 864e5).toISOString(), score10: 6 })); A.store.save(); });
      for (const [n, h] of [[60, 1], [60, 1.5], [60, 2], [120, 1]]) {
        await p.evaluate(([n, h]) => { const A = App, S = A.store.get(), d = new Date(A.today() + 'T00:00:00'); d.setDate(d.getDate() + n); S.profile.examDate = A.dayKey(d); S.plan.mins = h * 60; A.goalState.set({ date: S.profile.examDate, hpd: h }); A.store.save(); location.hash = '#/chon-lo-trinh'; }, [n, h]); await p.waitForTimeout(350);
        const tv = await p.evaluate(() => (document.querySelector('.gl-odds .gl-or b') || {}).textContent), late = await p.evaluate(() => App.passOdds().late); await p.evaluate(() => { location.hash = '#/'; }); await p.waitForTimeout(350);
        const tc = await p.evaluate(() => (document.querySelector('.pl-pct b') || {}).textContent || '');
        say(late ? !tc && !tv : !!tc && tc === tv, `${who}, còn ${n} ngày, ${h} giờ: khả năng đạt Trang chủ ${tc || 'chưa đoán (chưa kịp bài)'}, Tư vấn ${tv || 'chưa đoán'}`);
      }
      /* Đổi giờ học, ngày thi ở Lộ trình rồi mở Tư vấn: phải theo số mới. Nút ở Lộ trình hứa kịp thì bấm xong phải kịp */
      const xem = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(350); return p.evaluate(() => document.querySelector('#view').innerText.replace(/\s+/g, ' ')); };
      const dat = (n, h, wd) => p.evaluate(([n, h, wd]) => { const A = App, S = A.store.get(), d = new Date(A.today() + 'T00:00:00'); d.setDate(d.getDate() + n); S.profile.examDate = A.dayKey(d); S.plan.mins = h * 60; S.plan.wd = wd; A.store.save(); location.hash = '#/'; }, [n, h, wd]);
      await dat(45, 0.5, [1, 2, 3, 4, 5, 6]); await xem('#/lo-trinh'); const nut = p.locator('[data-pmins]').first(), m = +await nut.getAttribute('data-pmins'); await nut.click(); await p.waitForTimeout(300);
      let R = await p.evaluate(() => { const r = App.goalState.run(App.goalState.get()); return { h: r.hpd, W: r.W, fit: r.speeds.find((x) => x.id === r.pace).fit }; }), st = await p.evaluate(() => App.planState());
      say(R.h * 60 === m && ['tight', 'ok'].includes(st) && R.fit === st, `${who}: bấm Học ${m} phút ở Lộ trình thì kịp thật (${st}), Tư vấn mở ra đúng ${R.h * 60} phút (${R.fit})`);
      await p.evaluate(() => { const d = new Date(App.today() + 'T00:00:00'); d.setDate(d.getDate() + 120); App.setProfile('examDate', App.dayKey(d)); }); R = await p.evaluate(() => App.goalState.run(App.goalState.get()));
      say(R.W === 17, `${who}: dời ngày thi ở Lộ trình thì Tư vấn tính theo ngày mới (còn ${R.W} tuần)`);
      let hua = 0; for (const wd of [[2, 5], [6, 0], [1, 3, 5]]) for (const n of [30, 45, 60, 90]) for (const h of [1, 2]) { await dat(n, h, wd); const t = await xem('#/lo-trinh'), g = await p.evaluate(() => { const b = document.querySelector('[data-pmins]'); return b ? App.planState(+b.dataset.pmins) : ''; }); if (/ngày là kịp/.test(t) && !['tight', 'ok'].includes(g)) hua++; }
      say(!hua, `${who}: Lộ trình không hứa kịp khi bấm xong vẫn chưa kịp (24 lịch học thưa, sai ${hua})`);
      /* Số đề thi thử ở hai màn là một */
      await dat(120, 1, [1, 2, 3, 4, 5, 6]); const lt = ((await xem('#/lo-trinh')).match(/(\d+) đề thi thử/) || [])[1], tv = await p.evaluate(() => { const r = App.goalState.run(App.goalState.get()); return [r.mocks, r.mockH / r.hd]; });
      say(+lt === tv[1] && tv[0] === tv[1], `${who}: Lộ trình còn ${lt} đề thi thử, Tư vấn ${tv[0]} đề, tính giờ ${tv[1]} đề`);
    }
    say(!errs.length, `· ${who} lỗi JS ${errs[0]}`); await c.close();
  }
  await b.close(); console.log(fail ? `\n${fail} lỗi` : '\nKịp, chưa kịp: đạt hết'); process.exit(fail ? 1 : 0);
})();
