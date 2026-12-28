/* Màn Module khác viết bằng React (next/man/module): đi như học viên qua cả 7 màn, máy tính và điện thoại. Kiểm: làm được tới cuối, điểm được lưu, mở lại còn, đổi bé, đổi trang danh sách, hỏi trước khi rời bài dở,
   rời màn thì gỡ sạch, dữ liệu dùng chung đổi thì màn đổi theo. Chạy: python3 scripts/may-chu.py & node scripts/module-test.js  (~30 giây; smoke-test.js tự gọi) */
const { chromium } = require('./chu-thuong.js');
const B = process.env.BASE || 'http://localhost:8765/index.html'; let fail = 0;
const ok = (c, t, x) => { if (!c) fail++; console.log((c ? 'OK  ' : 'FAIL ') + t + (c || x == null ? '' : ' → ' + JSON.stringify(x).slice(0, 300))); };
(async () => {
  const b = await chromium.launch();
  const di = async (w) => {
    const c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 850 }, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' }), p = await c.newPage(), errs = []; p.on('pageerror', (e) => errs.push(e.message)); const T = (t) => `${w}px: ${t}`;
    await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort());
    await p.addInitScript(() => { localStorage.setItem('itts-tour-off', '1'); sessionStorage.setItem('itts-login', 'admin'); });
    await p.goto(B); await p.waitForFunction(() => window.App && App.curView);
    await p.evaluate(() => { const s = App.store.get(); s.modules = { vocab: 1, type: 1, dict: 1, pic: 1, shadow: 1, phrase: 1 }; ['picBest', 'phraseBest', 'shadowBest', 'copyBest', 'copyHist', 'notebook', 'vocab'].forEach((k) => delete s[k]); App.store.save(); });
    const go = async (h) => { await p.evaluate((h) => { App._skipGuard = true; App.loc.hash = h; }, h); await p.waitForFunction((h) => App.loc.hash === h && App.curView() && App.curView().re && document.querySelector('#view[data-re] *'), h, { timeout: 20000 }); await p.waitForTimeout(80); };
    const chu = (s) => p.locator('#view ' + s).first().innerText(), bam = (s) => p.locator('#view ' + s).first().click(), luu = (k) => p.evaluate((k) => App.store.get()[k], k), co = (s) => p.locator('#view ' + s).count();
    await go('#/module'); ok(await co('.mod-card') === 6 && /Đã sở hữu/.test(await chu('.mod-grid')), T('Module khác: đủ 6 module, ghi đã sở hữu'));

    /* Module tạm khóa (công tắc tam): còn thẻ kèm ổ khóa, không vào học, không bán, link cũ về trang Module; admin mở thử được */
    const TAM = await p.evaluate(() => Object.values(App.MODULES).filter((m) => m.tam).map((m) => [m.id, m.href])); ok(TAM.length === 4 && await co('.mod-tam') === 4 && await co('.mod-tam a, .mod-tam button') === 0, T('Module tạm khóa: 4 thẻ có ổ khóa, không nút'), TAM);
    await p.evaluate(() => { App.adminMode0 = App.adminMode; App.adminMode = () => false; }); for (const [, h] of TAM) { await p.evaluate((h) => { App.loc.hash = h; }, h); await p.waitForTimeout(150); ok(await p.evaluate(() => App.loc.hash) === '#/module', T('link ' + h + ' về trang Module')); }
    ok(await p.evaluate(() => App.modBan().length === 2 && App.modLocked('type', 0) && !App.modLocked('dict', 0)), T('tạm khóa: chỉ còn 2 module bán')); await p.evaluate(() => { App.adminMode = App.adminMode0; Object.values(App.MODULES).forEach((m) => { m.tam = false; }); });

    /* Nhìn tranh: câu 1 dùng gợi ý, câu 2 sai, còn lại đúng */
    await go('#/module/nhin-tranh/food'); await bam('[data-act=hint]'); ok(await p.inputValue('#pic-in') === 'a', T('Nhìn tranh: gợi ý mở chữ đầu'));
    const Q = await p.evaluate(() => App.PIC_SETS[0].words.map((x) => x[1]));
    for (let i = 0; i < 8; i++) { await p.fill('#pic-in', i === 1 ? 'sai' : Q[i]); await p.press('#pic-in', 'Enter'); if (i === 1) ok(await co('.fb.no') === 1 && (await chu('.fbs-res')).includes(Q[1]), T('Nhìn tranh: gõ sai thì hiện đáp án')); if (i === 2) { await p.evaluate(() => { App.loc.hash = '#/module'; }); await p.waitForSelector('.dlg-back'); ok(/đang làm dở/.test(await p.innerText('.dlg-back')), T('Nhìn tranh: rời bài dở thì hỏi trước')); await p.click('.dlg-back [data-dlg="0"], .dlg-back .b-o'); await p.waitForTimeout(150); } await bam('[data-act=next]'); }
    ok(/Đúng 6\/8/.test(await chu('h2')) && (await luu('picBest')).food === 6, T('Nhìn tranh: đúng 6/8, điểm được lưu'), await luu('picBest'));

    /* Ghép câu: ghép đúng cả 4 */
    await go('#/module/cau-mau/open-mail'); await bam('[data-act=ex]');
    for (let i = 0; i < 4; i++) { const vi = await chu('.ph-vi'), en = await p.evaluate((v) => App.PHRASES[0].p.find((x) => x[1] === v)[0], vi); let con = en; while (con) { const L = await p.$$eval('#view [data-pick]', (a) => a.map((x) => x.textContent.replace(/\u00a0/g, ' '))), k = L.findIndex((x) => con.startsWith(x)); await p.locator('#view [data-pick]').nth(k).click(); con = con.slice(L[k].length).trim(); } await bam('[data-act=check]'); await bam('[data-act=exnext]'); }
    ok(/Ghép đúng 4\/4/.test(await chu('h2')) && (await luu('phraseBest'))['open-mail'] === 4, T('Câu mẫu: ghép đúng 4/4, điểm được lưu'));

    /* Mảnh dùng chung có hai bản (React ở next/man/nen/chung.tsx, chuỗi ở src/js) tới khi chuyển hết: thẻ và class phải giống nhau */
    await go('#/module/shadowing'); const lech = await p.evaluate(() => { const xuong = (e) => e.tagName + '.' + e.className + '(' + [...e.children].map(xuong).join() + ')', dung = (h) => { const t = document.createElement('template'); t.innerHTML = h; return t.content.firstElementChild; }, $ = (s) => document.querySelector('#view ' + s), P = $('.ph'), M = $('.mod-lock');
      return [xuong(P) === xuong(dung(App.pageHead({ eyebrow: 'x', title: 'x', sub: 'x' }))) ? '' : 'đầu trang', M ? 'module đã mua mà còn nhãn khóa' : ''].filter(Boolean); }); ok(!lech.length, T('đầu trang React giống A.pageHead'), lech);
    await go('#/module/cau-mau/request'); await bam('[data-act=ex]'); while (await co('[data-pick]')) await bam('[data-pick]'); await bam('[data-act=check]'); ok(await p.evaluate(() => { const xuong = (e) => e.tagName + '.' + e.className.replace(/ (ok|no)\b/, '') + '(' + [...e.children].filter((x) => x.tagName !== 'svg').map(xuong).join() + ')', t = document.createElement('template'); t.innerHTML = App.fbSay(true, '<b>x</b>', 'ok', 0); return xuong(document.querySelector('#view .fbs')) === xuong(t.content.firstElementChild); }), T('kết quả câu React giống A.fbSay'));
    /* Ghi âm: bấm nhanh hai lần chỉ mở một micro, rời màn thì tắt */
    await go('#/module/shadowing/me'); await p.evaluate(() => { window.MIC = []; navigator.mediaDevices.getUserMedia = () => new Promise((r) => setTimeout(() => { const s = new AudioContext().createMediaStreamDestination().stream; window.MIC.push(s); r(s); }, 150)); const b = document.querySelector('#view [data-act=rec]'); b.click(); b.click(); }); await p.waitForTimeout(500);
    ok(await p.evaluate(() => window.MIC.length) === 1 && await co('.shd-step.rec') === 1, T('Shadowing: bấm ghi âm hai lần chỉ mở một micro')); await bam('[data-act=rec]'); await p.waitForSelector('#view .shd-rate'); await bam('[data-rate="2"]'); ok(await co('[data-act=compare]:not([disabled])') === 1, T('Shadowing: ghi xong thì so sánh, tự chấm được'));
    await bam('[data-act=rec]'); await p.waitForTimeout(400); await go('#/module'); await p.waitForTimeout(100); ok(await p.evaluate(() => window.MIC.length === 2 && window.MIC.every((s) => s.getTracks().every((t) => t.readyState === 'ended'))), T('Shadowing: rời màn thì tắt micro'));

    /* Shadowing */
    await go('#/module/shadowing/me'); await bam('[data-act=hide]'); ok(await co('.shd-line.blur') === 1, T('Shadowing: ẩn câu')); for (let i = 0; i < 5; i++) await bam('[data-act=next]'); ok(/0\/5/.test(await chu('h2')), T('Shadowing: đi hết 5 câu')); await bam('[data-act=again]'); ok(/1\/5/.test(await chu('.row .muted')), T('Shadowing: luyện lại từ câu 1'));

    /* Luyện gõ */
    await go('#/module/luyen-go'); await bam('[data-lv=para]'); const n1 = await co('.cp-item'); await bam('[data-lv=short]'); await bam('[data-lv=para]'); ok(n1 > 10 && await co('.cp-item') === n1, T('Luyện gõ: đổi mức qua lại, số bài không đổi'), [n1, await co('.cp-item')]);
    ok(await p.evaluate(() => { const L = App.copyTexts().map((x) => x.id); return new Set(L).size === L.length; }), T('Luyện gõ: mã bài không trùng'));
    const id = await p.evaluate(() => App.copyTexts()[0].id), mau = await p.evaluate(() => App.copyTexts()[0].text);
    await go('#/module/luyen-go/' + id); await p.fill('#cp-in', mau.slice(0, 3) + '#'); ok(await co('.c-ok') === 3 && await co('.c-no') === 1, T('Luyện gõ: tô đúng, sai từng chữ')); await bam('[data-hint]'); ok(/lệch từ ký tự thứ 4/.test(await chu('#cp-hint')), T('Luyện gõ: gợi ý chỉ đúng chỗ lệch')); await p.fill('#cp-in', mau);
    ok(/Độ chính xác 100%/.test(await chu('.cp-res')) && (await luu('copyBest'))['copy:' + id].acc === 100, T('Luyện gõ: gõ xong có kết quả, được lưu')); await bam('[data-again]'); ok(await p.inputValue('#cp-in') === '' && !(await co('.cp-res')), T('Luyện gõ: làm lại từ đầu'));
    const be = await p.evaluate(() => [App.buddy(), document.querySelectorAll('#view svg.mascot').length]); await p.locator('#view .bd-chip[aria-checked=false]').first().click(); ok(await p.evaluate((x) => App.buddy() !== x[0] && document.querySelectorAll('#view svg.mascot').length === x[1], be), T('đổi bé giữa bài'));
    await p.fill('#cp-in', 'abc'); ok(await p.inputValue('#cp-in') === 'abc', T('đổi bé xong vẫn gõ tiếp được'));
    /* Nghe chép: nghe từng câu, mỗi màn một câu */
    await p.evaluate(() => { App.tts.play = (t, xong) => { window.NGHE = t; setTimeout(() => xong && xong(), 30); return true; }; });
    await go('#/module/nghe-chep'); ok(await co('.vt-card') === 12 && /249|\d{3}/.test(await chu('.ph-t')), T('Nghe chép: danh sách chia trang')); await bam('[data-loai=talk]'); ok(/Giao tiếp/.test(await chu('.vt-card small')), T('Nghe chép: lọc Giao tiếp')); await p.fill('#view .v-search', 'zzzz'); ok(/Không có bài nào/.test(await chu('.empty')), T('Nghe chép: tìm không thấy thì nói rõ')); await p.fill('#view .v-search', ''); await bam('[data-loai=all]');
    const C = await p.evaluate(() => ({ id: App.CHEP[0].id, s: App.CHEP[0].s.map((x) => x[0]), f: App.CHEP[0].s[0][1] }));
    await go('#/module/nghe-chep/' + C.id); await bam('[data-act=play]'); ok(await p.evaluate(() => window.NGHE) === C.f && /^(https:|assets\/)/.test(C.f), T('Nghe chép: phát đúng file của câu'));
    await p.fill('#nc-in', C.s[0].toUpperCase().replace(/[.,!?]/g, '')); await p.press('#nc-in', 'Enter'); ok(await co('.nc-res.ok') === 1 && await co('.nc-x') === 0, T('Nghe chép: đúng chữ, khác hoa thường và dấu câu vẫn tính đúng'));
    await bam('[data-next]'); ok(await p.evaluate(() => window.NGHE) !== C.f && await co('.nc-res') === 0, T('Nghe chép: sang câu 2, tự phát câu mới')); const w2 = C.s[1].split(' '); await p.fill('#nc-in', [w2[0], 'zzz', ...w2.slice(2)].join(' ')); await bam('[data-check]'); ok(await co('.nc-cau .nc-x') === 1 && await co('.nc-gx') === 1 && !/thừa/.test(await chu('.nc-res strong')), T('Nghe chép: sai một từ thì chỉ đúng từ đó'));
    await bam('[data-next]'); await bam('[data-hint]'); await bam('[data-mo="0"]'); ok(await chu('.nc-w.on') === C.s[2].split(' ')[0].replace(/[.,!?]$/, '') || (await chu('.nc-w.on')).length > 0, T('Nghe chép: gợi ý mở từng từ')); await p.fill('#nc-in', 'dang do'); await go('#/module/nghe-chep'); ok(/2\//.test(await chu('.vt-card .t-amb')), T('Nghe chép: bài dở có nhãn')); await go('#/module/nghe-chep/' + C.id); ok(/Câu 3\//.test(await chu('.audio b')), T('Nghe chép: quay lại đúng câu đang dở'));
    for (let i = 2; i < C.s.length; i++) { await p.fill('#nc-in', C.s[i]); await p.press('#nc-in', 'Enter'); await bam('[data-next]'); }
    ok(/Bạn nghe đúng \d\d%/.test(await chu('.cp-res strong')) && (await luu('copyBest'))['dict:' + C.id].acc < 100 && !(await luu('chepDo'))[C.id] && await co('.nc-on li') === 2, T('Nghe chép: chép hết bài có kết quả, hai câu nên nghe lại'), await luu('copyBest')); await bam('[data-nextt]'); await p.waitForTimeout(150); ok(await p.evaluate((x) => /nghe-chep\/.+/.test(App.loc.hash) && !App.loc.hash.endsWith(x), C.id), T('Nghe chép: Bài tiếp mở bài khác'));

    /* Cách chấm: gõ thừa từ, dạng rút gọn, số, từ có gạch nối; làm lại sau khi xem đáp án không đổi điểm; chữ đang gõ không mất */
    const D2 = await p.evaluate(() => { const X = App.CHEP[1]; X.s[0] = ["Hi, I'm David and she's seventy-five at 7:30 with Wi-Fi. Don't go.", X.s[0][1], 'thử', 'nervous: lo lắng; hồi hộp; sick: ốm']; delete (App.store.get().chepDo || {})[X.id]; App.store.save(); return X.id; });
    const cham = async (chu1) => { await p.fill('#nc-in', chu1); await p.press('#nc-in', 'Enter'); const r = [await co('.nc-res.ok'), await chu('.nc-res strong')]; await bam('[data-again]'); return r; };
    await go('#/module/nghe-chep/' + D2); await p.fill('#nc-in', 'hi really'); await go('#/module/nghe-chep'); ok(/Đang làm/.test(await chu(`[data-chep="${D2}"] .t-amb`)), T('Nghe chép: gõ dở rồi ra ngoài, thẻ báo Đang làm')); await go('#/module/nghe-chep/' + D2); ok(await p.inputValue('#nc-in') === 'hi really', T('Nghe chép: vào lại còn chữ đang gõ'));
    let k1 = await cham("hi really i'm david and she's seventy five at seven thirty with wifi don't go"); ok(!k1[0] && /thừa 1 từ/.test(k1[1]), T('Nghe chép: gõ thừa từ thì không tính đúng cả câu'), k1);
    k1 = await cham('Hi I am David and she is 75 at 7:30 with wi-fi do not go'); ok(k1[0] === 1, T('Nghe chép: I am, she is, 75, wi-fi, do not đều tính đúng'), k1);
    k1 = await cham('Hi I David and she is 57 at 7:30 with wifi do go'); ok(!k1[0] && /^Đúng \d+\/\d+ từ/.test(k1[1]), T('Nghe chép: thiếu am, sai số thì chỉ ra'), k1);
    ok(await p.evaluate((x) => { const v = App.store.get().chepDo[x].a[0]; return v[3] && v[3][0] < v[3][1]; }, D2), T('Nghe chép: điểm giữ theo lần kiểm tra đầu'));
    await p.fill('#nc-in', 'hi'); await p.press('#nc-in', 'Enter'); ok(await co('.nc-tu li') === 2 && /lo lắng; hồi hộp/.test(await chu('.nc-tu li')), T('Nghe chép: nghĩa có dấu chấm phẩy không bị cắt'));

    /* Từ vựng, sổ tay */
    await go('#/module/tu-vung'); const v0 = await co('.vt-card'); ok(v0 === 12 && await co('.vt-lvl') === 12, T('Từ vựng: chia trang, có nhãn trình độ')); await bam('[data-lvl=C2]'); ok(await chu('.vt-lvl') === 'C2', T('Từ vựng: lọc trình độ')); await bam('[data-lvl=all]'); await p.fill('#view .v-search', 'mother'); ok(await co('.vt-card') > 0 && /family/i.test(await p.locator('#view .vt-grid').innerText()), T('Từ vựng: tìm theo một từ')); await p.fill('#view .v-search', '');
    await go('#/module/tu-vung/' + await p.evaluate(() => App.VTOPICS[0].id)); await bam('[data-nball]'); const nb = await p.evaluate(() => Object.keys(App.store.get().notebook).length); ok(nb >= 8 && await co('tr.on') === nb, T('Từ vựng: lưu cả chủ đề vào sổ tay'), nb); await bam('tbody [data-nb]'); ok(await co('tr.on') === nb - 1, T('Từ vựng: bỏ một từ'));
    await go('#/module/tu-vung/so-tay'); const d0 = await chu('.v-row b'); await bam('[data-pgr$="|1"]'); ok(await chu('.v-row b') !== d0, T('Sổ tay: sang trang 2')); await bam('[data-known]'); ok(Object.keys(await luu('vocab')).length === 1 && /^1\//.test(await chu('.ph-t')), T('Sổ tay: đánh dấu đã thuộc, số đầu trang đổi theo'));
    await p.fill('[data-q]', 'zzzz'); ok(/Không có từ nào khớp/.test(await chu('#v-body')), T('Sổ tay: tìm không thấy thì nói rõ')); await p.fill('[data-q]', ''); await bam('[data-mode=cards]'); await bam('[data-flip]'); ok(await co('.vflash.on') === 1, T('Sổ tay: lật thẻ')); await bam('[data-nav="1"]'); ok(/^2\//.test(await chu('.vflash-ctl .muted')) && !(await co('.vflash.on')), T('Sổ tay: thẻ kế tiếp úp lại'));
    await go('#/module'); await p.goBack(); await p.waitForSelector('.vflash'); ok(/^2\//.test(await chu('.vflash-ctl .muted')), T('Sổ tay: quay lại đúng thẻ đang xem'));

    /* Dữ liệu dùng chung đổi (mua, đồng bộ) khi đang làm dở: màn đổi theo, bài dở còn nguyên */
    await go('#/module/nhin-tranh/animals'); await p.fill('#pic-in', 'do'); await p.evaluate(() => App.rerenderView()); ok(await p.inputValue('#pic-in') === 'do', T('app vẽ lại giữa chừng: chữ đang gõ còn nguyên')); await p.fill('#pic-in', '');
    await go('#/module/nhin-tranh'); await p.evaluate(() => { App.store.get().modules = {}; App.store.save(); App.rerenderView(); }); ok(await co('.pic-set.locked') === 6, T('hết quyền module: bài khóa ngay'), await co('.pic-set.locked')); await bam('.pic-set.locked'); await p.waitForSelector('.dlg-back, .co, [data-cocid]', { timeout: 5000 }).catch(() => {}); ok(await p.evaluate(() => !!document.querySelector('.dlg-back') || /thanh-toan/.test(App.loc.hash)), T('bấm bài khóa thì mở chỗ mua'));
    await p.evaluate(() => { document.querySelectorAll('.dlg-back .dlg-x').forEach((x) => x.click()); }); await p.waitForTimeout(200); await p.evaluate(() => { App.loc.hash = '#/module/shadowing/khong-co'; }); await p.waitForTimeout(300); ok(/Không tìm thấy/.test(await p.title()) && await p.locator('#view .empty h2').count() === 1, T('địa chỉ lạ: báo không có trang'));
    /* Màn vẽ hỏng: có thẻ báo và nút Thử lại, không trắng trang */
    await go('#/module/tu-vung/so-tay'); const e0 = errs.length; await p.evaluate(() => { window.__p = App.pageHead; const f = App.vocabList; App.vocabList = () => { throw new Error('thử hỏng'); }; window.__sua = () => { App.vocabList = f; }; App.rerenderView(); }); ok(/vừa gặp lỗi/.test(await chu('.empty')), T('màn vẽ hỏng: có thẻ báo lỗi')); await p.evaluate(() => window.__sua()); await bam('.empty .btn'); await p.waitForSelector('#view .v-tools'); ok(true, T('bấm Thử lại thì mở lại được')); errs.splice(e0);
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), T('không tràn ngang')); ok(!errs.length, T('không lỗi JS'), errs); await c.close();
  };
  await Promise.all([di(1280), di(390)]); await b.close(); console.log(fail ? fail + ' LỖI' : 'all passed'); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message.slice(0, 600)); process.exit(1); });
