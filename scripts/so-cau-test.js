/* Số câu ở đầu phần, dãy ô, màn xong phần và cột bài phải cộng lại khớp nhau (docs/10 mục 60; anh, 24/12/2026: "đúng 69/69 mà thanh tiến trình tới 77???").
   Giả làm đúng hết từng phần của mọi bài, mọi khóa rồi đọc chữ trên màn: câu chấm điểm + câu không chấm điểm = số ô trên dãy số. Kèm trang soạn bài trong admin.
   Chạy: python3 scripts/may-chu.py & node scripts/so-cau-test.js [mã khóa] (~1 phút) */
const { chromium } = require('./chu-thuong.js');
const G = process.env.BASE || 'http://localhost:8765/', chi = process.argv[2];
let bad = 0; const ok = (c, t, x) => { if (!c) { bad++; console.log('✗', t, x == null ? '' : JSON.stringify(x).slice(0, 600)); } else console.log('✓', t); };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 850 } }); p.setDefaultTimeout(15000); const loi = []; p.on('pageerror', (e) => loi.push(e.message));
  await p.goto(G + 'dev.html#/'); await p.waitForFunction(() => window.App && App.store && App.VSTEP_SESSIONS); await p.waitForTimeout(600);
  const khoa = await p.evaluate(() => [App.MAIN_COURSE].concat(Object.keys(App.COURSE_SESSIONS)).filter((c) => App.findCourse(c) && !App.findCourse(c).draft));
  for (const c of khoa) {
    if (chi && !chi.split(',').includes(c)) continue;
    const r = await p.evaluate(async (c) => {
      App.courseAccess = () => 'on'; /* lớp Cấp tốc (vstep-b1ct, b2ct) không nằm trong gói demo: mở để đếm đủ mọi bài */
      const A = App, out = { phan: 0, lech: 0, loi: [] }, d = document.createElement('div'); d.style.cssText = 'position:absolute;left:0;top:0;width:1280px'; document.body.appendChild(d);
      const so = (s, re) => { const m = String(s || '').match(re); return m ? m.slice(1).map(Number) : null; };
      for (const s of A.sessionsOf(c)) {
        for (let pi = 0; pi < s.parts.length; pi++) {
          const P = s.parts[pi]; if (!P.pages.length || P.pages.some((q) => q.kind === 'tvideo')) continue; /* video: một ô, nhiều câu hỏi, đếm riêng */
          const st = A.store.get(), ps = { qi: P.pages.length, res: {}, qn: {}, sf: {}, pt: {}, qw: {}, qb: {}, done: true };
          P.pages.forEach((q, gi) => { ps.res[gi] = true; if (A.selfMark(q)) ps.sf[gi] = 1; else ps.qn[gi] = [A.qCount(q), A.qCount(q)]; });
          st.unlockAll = true; st.lessons = { [s.id]: { part: pi, parts: { [pi]: ps } } };
          const v = A.views.lesson(s.id, pi); v.mount(d); out.phan++;
          const dau = d.querySelector('.prog-k .muted').textContent, o = d.querySelectorAll('[data-sqi]').length, xong = d.querySelector('.end h3').textContent, dong = (d.querySelector('.end-kc') || {}).textContent, cot = (d.querySelector('.l-item[aria-current=page] .m') || {}).textContent;
          const n = so(dau, /^(\d+) câu/), k = so(dau, /(\d+) câu chấm điểm/), e = so(xong, /(\d+)\/(\d+)/), z = so(cot, /(\d+)\/(\d+)/), con = so(dong, /(\d+) câu không chấm điểm/), ke = String(dong || '').split(':').slice(1).join('').match(/\d+/g), w = [];
          if (!n || (o && n[0] !== o)) w.push('đầu phần khác dãy ô');
          if (e) {
            if (!z || z.join() !== e.join()) w.push('cột bài khác màn xong');
            if (e[1] !== n[0]) { out.lech++; if (!k || k[0] !== e[1] || !con || con[0] + e[1] !== n[0] || !ke || ke.reduce((a, x) => a + +x, 0) !== con[0] || !/chấm điểm/.test(xong) || !/chấm điểm/.test(cot)) w.push('lệch mà không nói rõ'); } else if (k || dong) w.push('không lệch mà vẫn giải thích');
          } else if (!P.pages.every(A.selfMark) || k || dong) w.push('phần không chấm điểm');
          if (w.length) out.loi.push([s.id + ' phần ' + (pi + 1), w, dau, o, xong, dong, cot]);
          v.unmount(); st.lessons = {};
        }
        await new Promise((r) => setTimeout(r));
      }
      d.remove(); return out;
    }, c);
    ok(!r.loi.length, `${c}: ${r.phan} phần, ${r.lech} phần có câu không chấm điểm, số nào cũng khớp`, r.loi.slice(0, 3).concat(r.loi.length));
  }
  /* Làm dở: đã nói còn mấy câu chưa làm thì không liệt kê thêm câu không chấm điểm (cộng lại sẽ không ra tổng) */
  if (!chi || chi === 'aptis-a2') {
    const r = await p.evaluate(() => { const A = App, s = A.findSession('aa2-3'), P = s.parts[1], N = P.pages.length, st = A.store.get(), ps = { qi: N, res: {}, qn: {}, sf: {} }, d = document.createElement('div'); document.body.appendChild(d);
      P.pages.forEach((q, g) => { if (g > N / 2) return; ps.res[g] = true; if (A.selfMark(q)) ps.sf[g] = 1; else ps.qn[g] = [A.qCount(q), A.qCount(q)]; });
      st.lessons = { [s.id]: { part: 1, parts: { 1: ps } } }; const v = A.views.lesson(s.id, 1); v.mount(d); const bam = (s) => d.querySelector(s).click(), J = [...d.querySelectorAll('[data-jump]')].pop().dataset.jump; bam(`[data-jump="${J}"]`); bam('.foot [data-act=next]'); /* mở lại thì app đưa về câu đang dở: nhảy tới câu cuối rồi Bỏ qua */ const x = [d.querySelector('.end').textContent, d.querySelector('.l-item[aria-current=page] .m').textContent]; v.unmount(); d.remove(); st.lessons = {}; return x; });
    ok(/còn \d+ câu chưa làm/.test(r[0]) && !/chấm điểm/.test(r.join()), 'làm dở: chỉ nói còn mấy câu chưa làm', r);
  }
  ok(!loi.length, 'không lỗi JS', loi); await b.close(); console.log(bad ? `HỎNG ${bad}` : 'ĐẠT'); process.exit(bad ? 1 : 0);
})();
