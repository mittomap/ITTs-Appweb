/* Đã bỏ tim và điểm kinh nghiệm XP (anh, 24/12/2026): nháp cũ mở ra không còn chữ, ô số nào về tim, XP; bản lưu cũ của học viên vẫn mở được, câu khác giữ nguyên. Cần máy chủ cổng 8765 */
const fs = require('fs'), path = require('path'), { chromium } = require('./chu-thuong.js');
const CU = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'admin-draft-15-12.json'), 'utf8'));
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await p.goto((process.env.BASE || 'http://localhost:8765/') + 'dev.html'); await p.waitForFunction(() => window.App && App.contentFill && App.CONTENT_KEYS); await p.waitForTimeout(1500);
  const kq = await p.evaluate((CU) => {
    const A = window.App, c = (x) => JSON.parse(JSON.stringify(x)), TIM = /(?<!trái )(?<![\wÀ-ỹ])tim(?![\wÀ-ỹ])|(?<![\wÀ-ỹ])XP(?![\wÀ-ỹ])|kinh nghiệm \(XP\)|điểm kinh nghiệm/i, sai = [], ok = (x, t) => { if (!x) sai.push(t); };
    const soi = (k, v, o) => { if (typeof v === 'string') { if (TIM.test(v)) sai.push(o + ' ' + k + ': ' + v.slice(0, 120)); } else if (v && typeof v === 'object') Object.keys(v).forEach((r) => { if (['hearts', 'lowHeart', 'cry', 'ptLost', 'lsHeart', 'lsHeartT', 'lsHeartFull', 'xp', 'dailyGoal', 'goalOptions'].includes(r)) sai.push(o + ' ' + k + ' còn ô ' + r); soi(k + '.' + r, v[r], o); }); };
    const K = ['RULES', 'UI_TEXT', 'BUDDIES', 'BUBBLES', 'TOUR', 'HINTS', 'ADMIN_TOUR', 'ADMIN_GUIDES', 'GUIDEBOOK', 'ASSIST'].filter((k) => A[k]);
    K.forEach((k) => { soi(k, A[k], 'gốc'); if (CU[k]) soi(k, A.contentFill(k, c(CU[k]), undefined, 0), 'nháp 15/12'); });
    /* Nháp ngay trước hôm bỏ tim */
    const D = {}; K.forEach((k) => { D[k] = c(A[k]); });
    D.RULES.hearts = 7; D.RULES.xp = { right: 10, combo: 5 }; D.RULES.dailyGoal = 50; D.RULES.goalOptions = [30, 50]; D.UI_TEXT.rsBody = 'Kết quả hiện tại ({ok}/{n}) và XP vẫn được giữ.'; D.BUBBLES.dau.profile[0] = 'Mục tiêu XP đặt rồi thì làm cho đủ nha.'; D.TOUR.find((x) => x.at === 'stats').title = 'Chuỗi ngày và XP';
    D.UI_TEXT.ptLost = 'Mất 1 tim.'; D.BUDDIES.cam.lines.cry = ['Hết sạch tim rồi!']; D.BUBBLES.cam.lowHeart = ['Còn 1 tim thôi!']; D.BUDDIES.cam.lines.ok.push('Câu anh tự viết, ôi trái tim');
    D.TOUR.find((x) => x.at === 'lesson-prog').text += ' Mỗi lần sai mất 1 tim.'; D.HINTS.push({ id: 'kind:rieng', name: 'Riêng', text: 'Câu anh tự viết. Sai thì mất 1 tim.', on: true });
    if (D.ADMIN_TOUR) D.ADMIN_TOUR.push({ page: 'rules', at: 'custom', sel: '.qtr-f:has([data-p=\'RULES:["hearts"]\'])', title: 'Số tim', text: 'Số lần được sai trong một phần trước khi phải làm lại.', on: true });
    const so = (G) => G && G.find((x) => x.id === 'hoc-mot-buoi'), qt = D.GUIDEBOOK && D.GUIDEBOOK.find((x) => x.id === 'quy-tac-hoc');
    if (D.GUIDEBOOK) { so(D.GUIDEBOOK).items.find((x) => x[2] === 'css:.qtop')[0] = 'Tim và combo'; qt.items.splice(1, 0, ['Số tim', 'Số lần được sai trong một phần.', 'css:.qtr-f:has([data-p=\'RULES:["hearts"]\'])']); }
    if (D.ASSIST) { D.ASSIST.faq.push({ id: 'het-tim', q: 'Hết tim thì sao?', a: '{tim} tim' }); D.ASSIST.pages.buoi = 'het-tim, mo-buoi'; }
    const R = {}; K.forEach((k) => { R[k] = A.contentFill(k, D[k], undefined, 1); soi(k, R[k], 'nháp mới'); });
    ok(R.BUDDIES.cam.lines.ok.includes('Câu anh tự viết, ôi trái tim'), 'mất câu tự viết của bé'); ok(R.HINTS.find((x) => x.id === 'kind:rieng').text === 'Câu anh tự viết.', 'mất phần câu tự viết ở lời nhắc');
    if (R.GUIDEBOOK) ok(so(R.GUIDEBOOK).items.some((x) => x[0] === 'Combo') && R.GUIDEBOOK.every((x) => x.items.every((y) => y.length === 3)) && R.GUIDEBOOK.find((x) => x.id === 'quy-tac-hoc').items.length === qt.items.length - 1, 'dòng Sổ tay về tim');
    if (R.ASSIST) ok(R.ASSIST.pages.buoi === 'hd-so-cau-sai, mo-buoi', 'gợi ý trợ lý còn trỏ câu đã bỏ');
    K.forEach((k) => { const g = c(A[k]), f = A.contentFill(k, c(A[k]), undefined, 1); ok(JSON.stringify(f) === JSON.stringify(A.contentFill(k, f, undefined, 1)) && (!Array.isArray(g) || f.length >= g.length), k + ': mở lại bản gốc bị đổi'); });
    ok(R.UI_TEXT.rsBody === A.UI_TEXT.rsBody && R.TOUR.find((x) => x.at === 'stats').title === A.TOUR.find((x) => x.at === 'stats').title && R.BUBBLES.dau.profile.length === A.BUBBLES.dau.profile.length, 'câu có XP chưa đổi về câu mới');
    return { K, sai };
  }, CU);
  /* Bản lưu của học viên từ trước: có xp, mục tiêu XP, điểm từng phần, một ngày ghi 0 */
  const lech = await p.evaluate(() => { const A = window.App, sai = [], k = (n) => A.dayKey(new Date(Date.now() - n * 864e5)), act = {}; for (let i = 1; i <= 7; i++) act[k(i)] = i === 3 ? 0 : 45;
    const cu = { xp: 4240, profile: { name: 'Lan', dailyGoal: 100 }, activity: act, streakShield: 0, lessons: { v1: { part: 1, parts: { 0: { qi: 2, res: { 0: true, 1: false }, streak: 0, best: 1, xp: 15, xpOld: 5, done: true } } } } };
    const key = A.auth ? A.auth.key('itts-app-v1') : 'itts-app-v1'; localStorage.setItem('itts-app-v1', JSON.stringify(cu)); A.store.reload(); const S = A.store.get();
    if (S.profile.name !== 'Lan') sai.push('không đọc được bản lưu ' + key); if (S.xp !== undefined) sai.push('còn S.xp'); if (A.store.streak() !== 7) sai.push('chuỗi ' + A.store.streak() + ', phải là 7');
    A.showStreak(); if (S.streakShield !== 1) sai.push('học 7 ngày liền phải có thêm 1 lượt giữ chuỗi: ' + S.streakShield); if (/XP/.test(document.body.innerText)) sai.push('lịch chuỗi còn chữ XP');
    const dl = document.querySelector('.dlg-streak'), st = dl && getComputedStyle(dl.querySelector('.stk-stats')); if (!dl || /Chia sẻ/.test(dl.innerText)) sai.push('lịch chuỗi còn nút Chia sẻ'); if (!st || st.color !== 'rgb(255, 255, 255)' || !/^rgb\(/.test(st.backgroundColor)) sai.push('khung số chuỗi phải nền màu đặc, chữ trắng'); /* anh 30/12/2026 */
    A.store.markDay(); if (A.store.streak() !== 8) sai.push('làm bài hôm nay: chuỗi phải lên 8'); return sai; });
  kq.sai.push(...lech);
  await b.close(); console.log('Đã soi: ' + kq.K.join(', ')); kq.sai.forEach((x) => console.log('FAIL', x)); if (kq.sai.length) process.exit(1); console.log('ok bỏ tim');
})();
