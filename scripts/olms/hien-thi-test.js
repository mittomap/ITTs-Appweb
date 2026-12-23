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
  bang: { kind: 'passage', plain: 1, title: 'B', text: ['| Số | Chữ | Số | Chữ |\n| 1 | one | 5 | five |\n| 2 | two | 6 | six |\n| 3 | three | 7 | seven |', '{-sai-} {+đúng+}', 'He is {-wearing-} a hat.', '| Phần | Nội dung | Cụm từ |\n| Lời chào | Dear và tên rồi dấu phẩy, xuống dòng | Dear Ann, hoặc Hi Tom, viết hoa chữ đầu |'], qs: [] }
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
    await ve('bang', false); r = await p.evaluate(() => { const d = document.getElementById('thu-ht'); return { b: d.querySelectorAll('.rich-lap table').length, s: d.querySelector('.r-sai').textContent, dg: d.querySelector('.r-dung').textContent, n: document.documentElement.scrollWidth - innerWidth, thu: [...d.querySelectorAll(innerWidth < 700 ? '.rich-gop tbody tr' : '.rich-lap tbody tr')].map((x) => x.cells[0].textContent).join(''), nhan: (d.querySelector('.r-nhan') || {}).textContent, xep: getComputedStyle(d.querySelector('.rich-t.wide tbody td')).display, sai: d.querySelectorAll('.r-sai').length }; });
    ok(r.thu === '152637', N + 'bảng lặp cặp cột: đọc đúng thứ tự hàng của bảng gốc', r); ok(r.nhan === 'wearing' && r.sai === 1, N + 'chỗ nhấn không dùng màu đỏ', r); ok(r.n <= 0 && (r.xep === 'block') === dt, N + 'bảng rộng: điện thoại xếp thành khối, không kéo ngang', r);
    ok(r.b === 2 && r.s === 'sai' && r.dg === 'đúng', N + 'bảng lặp cặp cột tách nhỏ, chữ sai đỏ, chữ đúng xanh', r);
    r = await p.evaluate(() => { const [h, g] = App.deBai('Nghe lại và điền vào chỗ trống. Dùng từ trong khung: name · spell · number. Ví dụ mẫu: Hi, I’m Bao. Gợi ý: sau “phone…” là danh từ.'); return { h, tu: (g.match(/class="tag/g) || []).length, d: (g.match(/<p>/g) || []).length, thuong: App.deBai('Chọn đáp án đúng.')[1] }; });
    ok(r.h === 'Nghe lại và điền vào chỗ trống.' && r.tu === 3 && r.d === 3 && r.thuong === '', N + 'đề dài: tiêu đề chỉ giữ câu lệnh, khung từ thành nhãn, ví dụ và gợi ý xuống dòng', r);
    r = await p.evaluate(() => { const x = [...document.querySelectorAll('#thu-ht .rich-gop,#thu-ht .rich-lap')].map((e) => getComputedStyle(e).display !== 'none'); return x; });
    ok(r[0] === dt && r[1] === !dt, N + (dt ? 'bảng lặp cặp cột gộp thành một bảng' : 'bảng lặp cặp cột đứng cạnh nhau'), r);
    /* Bộ câu mỗi câu một đoạn nghe riêng: mỗi lúc phát một đoạn, bấm nghe không đẩy lựa chọn, lời thoại chỉ mở khi đã chấm */
    r = await p.evaluate(() => {
      const d = document.getElementById('thu-ht'), q = { kind: 'passage', p: 'x', qs: [0, 1, 2].map((i) => ({ kind: 'mc', p: 'Từ ' + i, opts: ['x', 'y'], a: 0, ex: '', audio: 'https://example.com/' + i + '.mp3', script: 'thoai ' + i })) }, s = App.qt.fresh(q), z = {}, play = App.tts.play; let xong = null; const phat = [];
      App.tts.play = (u, f) => { phat.push(u.slice(-5, -4)); xong = f; return true; };
      const ve = (c) => { d.innerHTML = App.qt.body(q, s, { checked: c, key: 'thu:rieng' }); }, bam = (a, i) => App.qt.click(q, s, { qa: a, qi: String(i) }, () => ve(false)), on = () => [...d.querySelectorAll('.eq .play')].map((x) => (x.classList.contains('on') ? 1 : 0)).join(''), y = () => d.querySelectorAll('.eq .opts')[1].getBoundingClientRect().top;
      ve(false); z.n = d.querySelectorAll('.eq .play').length; z.khoa = d.querySelectorAll('[data-qa="pscript"]').length; const y0 = y(); bam('pplay', 0); ve(false); z.a = on(); const cu = xong; bam('pplay', 1); ve(false); z.b = on(); App.tts._pos['https://example.com/1.mp3'] = 2; App.tts._dur['https://example.com/1.mp3'] = 9; ve(false); z.tua = d.querySelectorAll('.au-seek').length; z.nhay = Math.abs(y() - y0);
      cu(); z.c = on(); xong(); z.d = on(); z.phat = phat.join(''); ve(true); z.mo = d.querySelectorAll('[data-qa="pscript"]').length; bam('pscript', 2); ve(true); z.t = [...d.querySelectorAll('.transcript')].map((x) => x.textContent).join(); App.tts.play = play; delete App.tts._pos['https://example.com/1.mp3']; return z;
    });
    ok(r.n === 3 && r.khoa === 0 && r.a === '100' && r.b === '010' && r.phat === '01', N + 'câu có đoạn nghe riêng: mỗi lúc chỉ phát một đoạn', r); ok(r.c === '010' && r.d === '000', N + 'đoạn cũ dừng không tắt nhầm đoạn đang phát', r); ok(r.tua === 1 && r.nhay < 1, N + 'thanh tua hiện ra không đẩy lựa chọn', r); ok(r.mo === 3 && r.t === 'thoai 2', N + 'chấm xong mở lời thoại đúng câu', r);
    ok(!errs.length, N + 'không lỗi JS', errs); await p.close();
  }
  /* Bài nhiều câu trong buổi học: còn câu trống thì hỏi, chấm rồi mở lại vẫn thấy bài làm, bấm Làm lại mới trắng */
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }), N = w + 'px ', errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.addInitScript(() => { try { sessionStorage.setItem('itts-tour-off', '1'); } catch (e) { /* bỏ qua */ } });
    const mo = async () => { await p.goto('about:blank'); await p.goto(BASE + '#/khoa-hoc/vstep-b1/buoi-1/phan-1'); await p.waitForSelector('.card.quiz .eq', { timeout: 20000 }); await p.waitForTimeout(400); };
    await p.goto(BASE); await p.waitForFunction(() => window.App && App.store); await p.evaluate(() => { localStorage.setItem('itts-demo-off', '1'); localStorage.removeItem('itts-app-v1'); }); await mo();
    const n = await p.locator('.card.quiz .eq').count(), bam = (i) => p.evaluate((i) => document.querySelectorAll('.card.quiz .eq')[i].querySelector('.opt').click(), i), st = () => p.evaluate(() => ({ dung: document.querySelectorAll('.card.quiz .opt.good').length, chon: document.querySelectorAll('.card.quiz .opt.sel').length, chan: (document.querySelector('.card.quiz .fb-bar,.card.quiz .foot') || {}).innerText }));
    for (let i = 0; i < n - 1; i++) await bam(i);
    await p.click('[data-act=check]'); await p.waitForTimeout(300); const hop = p.getByRole('button', { name: 'Chấm luôn' }); ok(await hop.count() === 1, N + 'còn câu trống mà bấm nút: hỏi làm nốt hay chấm luôn');
    await p.getByRole('button', { name: 'Làm nốt' }).click(); await p.waitForTimeout(700); ok(await p.evaluate((i) => { const y = document.querySelectorAll('.card.quiz .eq')[i].getBoundingClientRect(); return y.top >= 0 && y.top < innerHeight; }, n - 1), N + 'Làm nốt: đưa tới câu còn trống');
    await p.click('[data-act=check]'); await p.waitForTimeout(300); await hop.click(); await p.waitForTimeout(400); let r = await st(); ok(r.dung === n - 1 && /câu/.test(r.chan) && !/ ý/.test(r.chan), N + 'chấm luôn: câu đã làm có lời giải, câu bỏ trống chưa lộ đáp án, kết quả đếm theo câu', r);
    await mo(); await p.evaluate(() => { const v = document.querySelector('.card.quiz [data-act=prev]'); if (!document.querySelector('.card.quiz .eq') && v) v.click(); }); r = await st(); ok(r.dung === n && /Làm lại/.test(r.chan), N + 'mở lại bài đã chấm: còn bài làm và lời giải', r);
    await p.click('[data-act=lamlai]'); await p.waitForTimeout(300); r = await st(); ok(!r.dung && !r.chon, N + 'Làm lại: bài trắng', r);
    ok(!errs.length, N + 'buổi học không lỗi JS', errs); await p.evaluate(() => localStorage.clear()); await p.close();
  }
  await b.close(); console.log(fail ? fail + ' FAILED' : 'all passed'); process.exit(fail ? 1 : 0);
})();
