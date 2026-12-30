/* SỐ GIỜ MỘT NGUỒN (vòng 3, 23/12/2026): so số giờ, số tuần giữa tư vấn, trang chặng, Lộ trình, Khóa học.
   Chạy: python3 scripts/may-chu.py & node scripts/so-gio-test.js   (đổi máy chủ: BASE=http://localhost:8772/) */
const { chromium } = require('./chu-thuong.js');
const B = (process.env.BASE || 'http://localhost:8765/').replace(/index\.html$/, '');
let bad = 0; const check = (ok, t, x) => { if (!ok) { bad++; console.log('LỖI  ' + t + (x !== undefined ? ' · ' + (typeof x === 'string' ? x : JSON.stringify(x)) : '')); } else console.log('ok   ' + t); };
(async () => {
  const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: 1280, height: 900 } });
  await pg.route(/^https?:\/\/(?!localhost)/, (r) => r.abort()); const er = []; pg.on('pageerror', (e) => er.push(e.message));
  await pg.goto(B + 'index.html', { waitUntil: 'load' }); await pg.waitForFunction(() => window.App && App.COURSES && App.goalLegWeeks);
  await pg.evaluate(async () => { for (const c of App.COURSES) { const h = App.sessionsWait && App.sessionsWait(c.id); if (h) await new Promise((r) => { const t = setInterval(() => { if (!App.sessionsWait(c.id)) { clearInterval(t); r(); } }, 60); setTimeout(r, 8000); }); } });
  /* 1) Cộng mọi phần của chặng = số buổi đang mở × số giờ một buổi của tư vấn */
  const R = await pg.evaluate(() => App.COURSES.filter((c) => App.courseHasLessons(c)).map((c) => { const S = App.sessionsOf(c.id), hb = (+c.hours ? c.hours / c.sessions : App.GOAL.hoursPerSession) * 60, t = S.reduce((n, s) => n + (App.partMins(s) || [hb]).reduce((a, b) => a + b, 0), 0); return { id: c.id, n: S.length, t: Math.round(t), want: S.length * hb, ses: App.sesMins(c), hb }; }));
  check(R.length >= 6, 'đọc được các chặng có bài', R.length);
  R.forEach((r) => check(Math.abs(r.t - r.want) <= 1 && r.ses === r.hb, `${r.id}: tổng phút các phần bằng ${r.n} buổi × ${r.hb} phút`, r));
  /* 2) Lộ trình: mỗi ngày không vượt giờ đã chọn; số ngày học gần bằng số giờ của tư vấn */
  for (const [cid, mins] of [['vstep-b1ft', 60], ['vstep-b1ft', 90], ['vstep-b2ft', 120], ['aptis-b2ft', 90]]) {
    const x = await pg.evaluate(async ([cid, mins]) => {
      const A = App, st = A.store.get(), c = A.findCourse(cid), d = new Date(); d.setDate(d.getDate() + 330);
      st.ownedCourses = [cid]; A.account(); st.account.items = [{ name: 'Khóa', cid, kind: 'Khóa học', at: Date.now(), months: 12, price: 1, paid: 1 }]; st.course = cid; A.COURSES.forEach((k) => { k.owned = k.id === cid; });
      st.profile.examDate = A.dayKey(d); st.plan = { mins }; A.store.save(); let h; const xem = () => (h = document.querySelector('#view')).querySelector('.pl-day');
      if (A.loc.hash === '#/lo-trinh') A.rerenderView(); else A.loc.hash = '#/lo-trinh';
      for (let k = 0; k < 100 && !xem(); k++) await new Promise((r) => setTimeout(r, 50));
      await new Promise((r) => setTimeout(r, 100)); xem();
      const G = A.GOAL, wd = st.plan.wd.length, btn = [...h.querySelectorAll('.nd-o:not(.dich) > [data-rdh]')].map((e) => e.dataset.rdh).filter((x) => !/Thi thử/.test(x)) /* một phần thi thử dài 75 đến 100 phút, không cắt nhỏ */.map((x) => (x.match(/<p>.*<\/svg>(.*)<\/p>/) || [])[1] || ''), toM = (t) => (+(t.match(/(\d+) giờ/) || [])[1] || 0) * 60 + (+(t.match(/(\d+) phút/) || [])[1] || 0);
      const ph = [...h.querySelectorAll('.pl-ph .ph0 small')].map((e) => e.textContent)[0] || '', m = ph.match(/(\d\d)\/(\d\d) – \S+ (\d\d)\/(\d\d)/); let wk = 0;
      if (m) { const y = new Date().getFullYear(), a = new Date(y, m[2] - 1, m[1]); let b = new Date(y, m[4] - 1, m[3]); if (b < a) b = new Date(y + 1, m[4] - 1, m[3]); wk = (b - a) / 6048e5; }
      return { wd, dw: G.daysPerWeek, max: Math.max(0, ...btn.map(toM)), days: btn.length, wk: Math.round(wk * 10) / 10, tv: A.goalLegWeeks(cid, mins / 60), ph };
    }, [cid, mins]);
    check(x.wd === x.dw, `${cid} ${mins} phút: số ngày học mỗi tuần như tư vấn`, x);
    check(x.days > 3 && x.max <= mins + 5, `${cid} ${mins} phút: không ngày nào vượt giờ đã chọn`, x);
    check(x.wk > 0 && Math.abs(x.wk - x.tv) <= Math.max(1.5, x.tv * 0.2), `${cid} ${mins} phút: tuần học buổi khớp tư vấn (${x.tv} tuần)`, x);
  }
  /* 3) Chữ trên trang chặng: số tuần là số của tư vấn, số phần là số thật */
  for (const cid of ['vstep-b1ft', 'aptis-b1ft']) {
    const x = await pg.evaluate(async (cid) => { const A = App, c = A.findCourse(cid); c.owned = false; A.loc.hash = '#/khoa-hoc/' + cid; const b = () => document.querySelector(`#view [data-ckid="${(A.gocChang(c) || c).id}"] .cd-facts b`); for (let k = 0; k < 100 && !b(); k++) { const i = document.querySelector(`#view [data-ckinfo="${cid}"][aria-expanded=false]`); if (i) i.click(); await new Promise((r) => setTimeout(r, 50)); } return { t: b().textContent, w: A.lauTx(A.goalLegWeeks(cid, A.myHpd())), p: A.partsTx(c), n: A.sessionsOf(cid).map((s) => s.parts.length) }; }, cid);
    check(x.t.includes(x.w), cid + ': trang chặng ghi đúng số tuần của tư vấn', x.t); check(x.p.includes(String(Math.min(...x.n))) && x.p.includes(String(Math.max(...x.n))), cid + ': số phần mỗi buổi là số thật', x.p);
  }
  check(!er.length, 'không lỗi JS', er); await br.close(); console.log(bad ? `\n${bad} lỗi` : '\nSố giờ khớp giữa các màn.'); process.exit(bad ? 1 : 0);
})();
