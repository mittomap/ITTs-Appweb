/* Đã bỏ tim trong bài học (anh, 24/12/2026): nháp cũ mở ra không còn chữ, ô số nào về tim, câu khác giữ nguyên. Cần máy chủ cổng 8765 */
const fs = require('fs'), path = require('path'), { chromium } = require('./chu-thuong.js');
const CU = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'admin-draft-15-12.json'), 'utf8'));
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await p.goto((process.env.BASE || 'http://localhost:8765/') + 'dev.html'); await p.waitForFunction(() => window.App && App.contentFill && App.CONTENT_KEYS); await p.waitForTimeout(1500);
  const kq = await p.evaluate((CU) => {
    const A = window.App, c = (x) => JSON.parse(JSON.stringify(x)), TIM = /(?<!trái )(?<![\wÀ-ỹ])tim(?![\wÀ-ỹ])/i, sai = [], ok = (x, t) => { if (!x) sai.push(t); };
    const soi = (k, v, o) => { if (typeof v === 'string') { if (TIM.test(v)) sai.push(o + ' ' + k + ': ' + v.slice(0, 120)); } else if (v && typeof v === 'object') Object.keys(v).forEach((r) => { if (['hearts', 'lowHeart', 'cry', 'ptLost', 'lsHeart', 'lsHeartT', 'lsHeartFull'].includes(r)) sai.push(o + ' ' + k + ' còn ô ' + r); soi(k + '.' + r, v[r], o); }); };
    const K = ['RULES', 'UI_TEXT', 'BUDDIES', 'BUBBLES', 'TOUR', 'HINTS', 'ADMIN_TOUR', 'ADMIN_GUIDES', 'GUIDEBOOK', 'ASSIST'].filter((k) => A[k]);
    K.forEach((k) => { soi(k, A[k], 'gốc'); if (CU[k]) soi(k, A.contentFill(k, c(CU[k]), undefined, 0), 'nháp 15/12'); });
    /* Nháp ngay trước hôm bỏ tim */
    const D = {}; K.forEach((k) => { D[k] = c(A[k]); });
    D.RULES.hearts = 7; D.UI_TEXT.ptLost = 'Mất 1 tim.'; D.BUDDIES.cam.lines.cry = ['Hết sạch tim rồi!']; D.BUBBLES.cam.lowHeart = ['Còn 1 tim thôi!']; D.BUDDIES.cam.lines.ok.push('Câu anh tự viết, ôi trái tim');
    D.TOUR.find((x) => x.at === 'lesson-prog').text += ' Mỗi lần sai mất 1 tim.'; D.HINTS.push({ id: 'kind:rieng', name: 'Riêng', text: 'Câu anh tự viết. Sai thì mất 1 tim.', on: true });
    if (D.ADMIN_TOUR) D.ADMIN_TOUR.push({ page: 'rules', at: 'custom', sel: '.qtr-f:has([data-p=\'RULES:["hearts"]\'])', title: 'Số tim', text: 'Số lần được sai trong một phần trước khi phải làm lại.', on: true });
    const so = (G) => G && G.find((x) => x.id === 'hoc-mot-buoi'), qt = D.GUIDEBOOK && D.GUIDEBOOK.find((x) => x.id === 'quy-tac-hoc');
    if (D.GUIDEBOOK) { so(D.GUIDEBOOK).items.find((x) => x[2] === 'css:.qtop')[0] = 'Tim và combo'; qt.items.splice(1, 0, ['Số tim', 'Số lần được sai trong một phần.', 'css:.qtr-f:has([data-p=\'RULES:["hearts"]\'])']); }
    if (D.ASSIST) { D.ASSIST.faq.push({ id: 'het-tim', q: 'Hết tim thì sao?', a: '{tim} tim' }); D.ASSIST.pages.buoi = 'het-tim, mo-buoi'; }
    const R = {}; K.forEach((k) => { R[k] = A.contentFill(k, D[k], undefined, 1); soi(k, R[k], 'nháp mới'); });
    ok(R.BUDDIES.cam.lines.ok.includes('Câu anh tự viết, ôi trái tim'), 'mất câu tự viết của bé'); ok(R.HINTS.find((x) => x.id === 'kind:rieng').text === 'Câu anh tự viết.', 'mất phần câu tự viết ở lời nhắc');
    if (R.GUIDEBOOK) ok(so(R.GUIDEBOOK).items.some((x) => x[0] === 'XP và combo') && R.GUIDEBOOK.every((x) => x.items.every((y) => y.length === 3)) && R.GUIDEBOOK.find((x) => x.id === 'quy-tac-hoc').items.length === qt.items.length - 1, 'dòng Sổ tay về tim');
    if (R.ASSIST) ok(R.ASSIST.pages.buoi === 'hd-so-cau-sai, mo-buoi', 'gợi ý trợ lý còn trỏ câu đã bỏ');
    K.forEach((k) => { const g = c(A[k]), f = A.contentFill(k, c(A[k]), undefined, 1); ok(JSON.stringify(f) === JSON.stringify(A.contentFill(k, f, undefined, 1)) && (!Array.isArray(g) || f.length >= g.length), k + ': mở lại bản gốc bị đổi'); });
    return { K, sai };
  }, CU);
  await b.close(); console.log('Đã soi: ' + kq.K.join(', ')); kq.sai.forEach((x) => console.log('FAIL', x)); if (kq.sai.length) process.exit(1); console.log('ok bỏ tim');
})();
