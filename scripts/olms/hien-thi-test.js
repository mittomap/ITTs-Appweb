/* Bài đọc, bài nghe, bảng, thẻ từ lấy từ OLMS hiện đúng quy tắc docs/10 mục 52. Cần máy chủ thử ở cổng 8765.
   node scripts/olms/hien-thi-test.js */
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/';
let fail = 0; const ok = (c, n, x) => { if (!c) fail++; console.log((c ? 'ok   ' : 'FAIL ') + n + (c || x === undefined ? '' : '  ·  ' + JSON.stringify(x))); };
const TXT = 'Words before. '.repeat(30);
const PG = {
  chu: { kind: 'passage', title: 'T', text: ['[A] ① Trains were slow. ' + TXT, '[B] ⑩ Today the picture is different. ' + TXT], qs: [
    { kind: 'mc', p: 'Chọn tiêu đề cho đoạn B.', opts: ['x', 'y'], a: 0, ex: '“Today the picture is different” là dẫn chứng.' }, { kind: 'mc', p: 'The word “slow” in paragraph 1 is closest to…', opts: ['x', 'y'], a: 1, ex: '', ev: 'Trains were slow' }] },
  giang: { kind: 'passage', plain: 1, title: 'Bài giảng có bài đọc', text: ['**ONE TITLE**', '[1] The first idea is here.', '[2] The second idea is there.', '**Cách làm**'], qs: [{ kind: 'mc', p: 'Paragraph 2 nói gì?', opts: ['x', 'y'], a: 0 }, { kind: 'mc', p: 'Ý chính?', opts: ['x', 'y'], a: 0 }] },
  nghe: { kind: 'passage', audio: 'https://example.com/a.mp3', script: TXT + 'The answer is roots in water. ' + TXT + TXT, qs: [0, 1, 2].map((i) => ({ kind: 'mc', p: 'Câu ' + i, opts: ['x', 'y'], a: 0, ex: '', ev: i === 1 ? 'The answer is roots in water' : '' })) },
  bang: { kind: 'passage', plain: 1, title: 'B', text: ['| Số | Chữ | Số | Chữ |\n| 1 | one | 2 | two |', '{-sai-} {+đúng+}'], qs: [] }
};
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }), errs = [], N = w + 'px ', dt = w < 700; p.on('pageerror', (e) => errs.push(e.message));
    await p.route(/example\.com/, (r) => r.abort()); await p.addInitScript(() => { try { sessionStorage.setItem('itts-tour-off', '1'); } catch (e) { /* bỏ qua */ } });
    await p.goto(BASE + 'index.html'); await p.waitForFunction(() => window.App && App.qt && App.rl, null, { timeout: 20000 });
    const ve = (k, ca, mo) => p.evaluate(([q, k, ca, mo]) => { const s = App.qt.fresh(q); s.script = mo; const K = 'thu:' + k + (ca ? 1 : 0); let d = document.getElementById('thu-ht'); if (!d) { d = document.createElement('div'); d.id = 'thu-ht'; d.style.cssText = 'position:relative;z-index:9999;background:#fff'; document.body.prepend(d); } d.innerHTML = '<div class="card quiz">' + App.qt.body(q, s, { checked: ca, key: K, main: true }) + '</div>'; scrollTo(0, 0); }, [PG[k], k, ca, mo]);
    await ve('chu', false); let r = await p.evaluate(() => { const d = document.getElementById('thu-ht'); return { dau: [...d.querySelectorAll('[data-para]>b')].map((x) => x.textContent), t: d.querySelector('[data-para="0"]').textContent.slice(0, 12), chip: [...d.querySelectorAll('.rl-chip')].map((x) => x.textContent.trim()), mark: d.querySelectorAll('mark').length, hoi: [...d.querySelectorAll('.rl-ask')].map((x) => x.textContent), so: [...d.querySelectorAll('.rl-so')].map((x) => x.textContent), tab: d.querySelector('[data-rlwrap]').dataset.rlt }; });
    ok(r.dau.join() === 'A,B' && !/\[A\]/.test(r.t) && r.chip[0] === 'Đoạn B', N + 'đoạn gọi theo chữ A, B của đề', r);
    ok(!r.mark && r.hoi.join() === 'slow', N + 'chưa chấm: chỉ gạch chân từ được hỏi, không tô câu chứa đáp án', r);
    ok(r.so.join() === '1,10', N + 'số câu khoanh tròn cùng một kiểu', r.so); ok(r.tab === 'p', N + 'mở vào thẻ Bài đọc', r.tab);
    await ve('chu', true); ok(await p.evaluate(() => document.querySelectorAll('#thu-ht mark[data-evn]').length) === 2, N + 'chấm xong: tô câu chứa đáp án của từng câu');
    await ve('giang', false); r = await p.evaluate(() => { const d = document.getElementById('thu-ht'); return { p: d.querySelectorAll('[data-para]').length, h: (d.querySelector('.passage h4') || {}).textContent, chip: [...d.querySelectorAll('.rl-chip')].map((x) => x.textContent.trim()), dan: (d.querySelector('.qt-dan') || {}).textContent }; });
    ok(r.p === 2 && r.h === 'ONE TITLE' && r.chip[0] === 'Đoạn 2' && /Cách làm/.test(r.dan || ''), N + 'bài giảng có in bài đọc: thành bài đọc thật', r);
    await ve('nghe', true, true); await p.evaluate(() => document.querySelector('#thu-ht [data-rlnav="1"]').click()); await p.waitForTimeout(900);
    r = await p.evaluate(() => { const d = document.getElementById('thu-ht'), t = d.querySelector('.transcript'), m = t.querySelector('mark.on'), a = m && m.getBoundingClientRect(), k = t.getBoundingClientRect(), q = d.querySelector('.rl-col-q').getBoundingClientRect(); return { on: !!m, trong: !!m && a.top >= k.top - 2 && a.bottom <= k.bottom + 2, cot: q.left > k.right - 4, cuon: t.scrollHeight > t.clientHeight }; });
    ok(r.on && r.trong, N + 'bấm số câu: lời thoại cuộn tới câu chứa đáp án', r); ok(r.cot === !dt, N + (dt ? 'lời thoại ở trên câu hỏi' : 'lời thoại dài: cột trái, câu hỏi cột phải'), r);
    await ve('bang', false); r = await p.evaluate(() => { const d = document.getElementById('thu-ht'); return { b: d.querySelectorAll('.rich-lap table').length, s: d.querySelector('.r-sai').textContent, dg: d.querySelector('.r-dung').textContent, n: document.documentElement.scrollWidth - innerWidth }; });
    ok(r.b === 2 && r.s === 'sai' && r.dg === 'đúng', N + 'bảng lặp cặp cột tách nhỏ, chữ sai đỏ, chữ đúng xanh', r);
    r = await p.evaluate(() => { const [h, g] = App.deBai('Nghe lại và điền vào chỗ trống. Dùng từ trong khung: name · spell · number. Ví dụ mẫu: Hi, I’m Bao. Gợi ý: sau “phone…” là danh từ.'); return { h, tu: (g.match(/class="tag/g) || []).length, d: (g.match(/<p>/g) || []).length, thuong: App.deBai('Chọn đáp án đúng.')[1] }; });
    ok(r.h === 'Nghe lại và điền vào chỗ trống.' && r.tu === 3 && r.d === 3 && r.thuong === '', N + 'đề dài: tiêu đề chỉ giữ câu lệnh, khung từ thành nhãn, ví dụ và gợi ý xuống dòng', r);
    r = await p.evaluate(() => { const x = [...document.querySelectorAll('#thu-ht .rich-gop,#thu-ht .rich-lap')].map((e) => getComputedStyle(e).display !== 'none'); return x; });
    ok(r[0] === dt && r[1] === !dt, N + (dt ? 'bảng lặp cặp cột gộp thành một bảng' : 'bảng lặp cặp cột đứng cạnh nhau'), r);
    ok(!errs.length, N + 'không lỗi JS', errs); await p.close();
  }
  await b.close(); console.log(fail ? fail + ' FAILED' : 'all passed'); process.exit(fail ? 1 : 0);
})();
