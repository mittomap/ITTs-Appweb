/* Trợ lý bé: mọi nút dưới câu trả lời phải mở đúng kỳ thi, đúng đầu ra, và mở xong bé phải báo (anh 22/12/2026: "bấm xem học phí toeic mà nhảy vstep").
   Mỗi câu mẫu × VSTEP, APTIS, TOEIC × từng nút; câu hỏi nối tiếp; đang đứng sẵn ở trang; chưa rõ kỳ thi thì hỏi lại; mở không được thì nói thật. Khách và học viên, máy tính và iPhone.
   python3 scripts/may-chu.py & node scripts/assist-nut-test.js   (~1 phút; --loi: chỉ in lỗi; SHOT=/tmp/x để lưu ảnh). Đọc trang bằng mắt người học (tiêu đề, tab đang sáng), không dùng bước kiểm của chính assist-open.js. */
const { chromium, devices } = require('./chu-thuong.js').hienThu(), fs = require('fs');
const BASE = (process.env.BASE || 'http://localhost:8765/').replace(/\/?$/, '/'), SHOT = process.env.SHOT, X3 = ['VSTEP', 'APTIS', 'TOEIC'];
let bad = 0, n = 0; const check = (ok, t, x) => { n++; if (!ok) bad++; if (!ok || !process.argv.includes('--loi')) console.log((ok ? '  ok   ' : '  LỖI  ') + t + (ok || x === undefined ? '' : ' ' + JSON.stringify(x))); };
const Q = ['học phí {K} bao nhiêu', 'lộ trình {K} gồm những chặng nào', 'học thử {K} được không', 'có đề luyện {K} không', 'thi thử {K} ở đâu', 'cấu trúc đề {K}', '{K} 3 tháng bao nhiêu tiền', 'khóa {K} có gì'];
const CH = { VSTEP: ['chặng b1 b2 vstep', 'B2'], APTIS: ['chặng b1 b2 aptis', 'B2'], TOEIC: ['250 lên 450 học những gì', '450'] };

const mk = async (b, opt, who) => {
  const c = await b.newContext(opt), p = await c.newPage(); p.setDefaultTimeout(8000); await p.route(/script\.google/, (r) => r.fulfill({ json: { ok: true, list: [] }, headers: { 'access-control-allow-origin': '*' } }));
  if (who === 'khách') await c.addInitScript(() => sessionStorage.setItem('itts-login', '')); p.on('pageerror', (e) => check(false, who + ' lỗi trang ' + e.message));
  await p.goto(BASE + 'dev.html#/', { timeout: 40000 }); await p.waitForSelector('.tutor-cam:visible, .gx-stbe:visible'); if (who === 'chưa mua') await p.evaluate(() => { App.COURSES.forEach((c) => { c.owned = false; }); });
  const U = { p, c, ph: !!opt.isMobile, T: `${who}${opt.isMobile ? ' (iPhone)' : ''}: ` };
  U.open = async () => { if (!await p.locator('.as-box').count()) await p.evaluate(() => App.assistOpen()); await p.waitForSelector('.as-box'); };
  /* Về trạng thái mới tinh: không nhớ kỳ thi nào, đứng ở from */
  U.fresh = async (from, keep) => { await p.evaluate(([from, keep]) => { if (document.querySelector('.as-box')) App.assistClose(); Object.keys(sessionStorage).filter((k) => /^itts-(as-chat|ex|gf)/.test(k)).forEach((k) => sessionStorage.removeItem(k)); if (!keep) { localStorage.removeItem('itts-goal'); const s = App.store.get(); delete s.gExam; delete s.gExPick; App.store.save(); } App._skipGuard = true; if (App.loc.hash === from) App.rerenderView(); else location.hash = from; }, [from || '#/', keep || 0]); await p.waitForTimeout(60); await U.open(); };
  U.ask = async (q) => { await U.open(); const k = await p.locator('.as-log > .as-m').count(); await p.fill('.as-form textarea', q); await p.press('.as-form textarea', 'Enter'); await p.waitForFunction((k) => document.querySelectorAll('.as-log > .as-m:not(.as-wait)').length >= k + 2, k); return U.lastMsg(); };
  U.lastMsg = () => p.evaluate(() => { const m = [...document.querySelectorAll('.as-log > .as-m')].pop(); return { t: m.querySelector('p').textContent, b: [...m.querySelectorAll('.as-go button')].map((x) => [x.dataset.g || x.dataset.as, x.textContent]), chips: [...m.querySelectorAll('.as-chip')].map((x) => x.textContent) }; });
  /* Bấm nút thứ i của câu cuối, chờ bé báo; trả { say, hash, page } */
  U.press = async (sel) => { const k = await p.evaluate((ph) => { const o = JSON.parse(sessionStorage.getItem(Object.keys(sessionStorage).find((x) => /^itts-as-chat/.test(x)) || '') || '[]'); return o.length; }); await p.locator('.as-log > .as-m').last().locator(sel).click();
    await p.waitForFunction((k) => { const L = JSON.parse(sessionStorage.getItem(Object.keys(sessionStorage).find((x) => /^itts-as-chat/.test(x)) || '') || '[]'); return L.length > k && L[L.length - 1].end; }, k); return U.see(); };
  U.see = () => p.evaluate(() => { const L = JSON.parse(sessionStorage.getItem(Object.keys(sessionStorage).find((x) => /^itts-as-chat/.test(x))) || '[]'), on = [...document.querySelectorAll('[data-gtex],[data-gexam],.pr-kho [data-ex],[data-gq=exam]')].filter((x) => x.getAttribute('aria-current') === 'page' || x.getAttribute('aria-checked') === 'true' || x.getAttribute('aria-pressed') === 'true').map((x) => x.dataset.gtex || x.dataset.gexam || x.dataset.ex || x.dataset.gv);
    const goal = document.querySelector('[data-gq=goal][aria-checked=true]'), main = document.querySelector('#view, main, .main'), h1 = [...document.querySelectorAll('h1')].map((x) => x.textContent).join(' | '), bub = document.querySelector('.tutor-fab:not(.quiet) .tb-txt'), step = [...document.querySelectorAll('.gx-pick')].map((x) => x.textContent.trim());
    return { say: (L[L.length - 1] || {}).t, hash: App.loc.hash, on, h1, goal: goal ? goal.dataset.gv : '', step, bub: bub ? bub.textContent : '', box: !!document.querySelector('.as-box'), body: (main || document.body).innerText.slice(0, 1500) }; });
  /* Trang đang mở nói về kỳ thi nào, đọc như người học: tab đang sáng, không có tab thì tiêu đề */
  U.exam = (s) => s.on.length ? s.on[0] : X3.find((e) => s.step.includes(e)) || X3.find((e) => s.h1.includes(e)) || X3.find((e) => new RegExp('(Luyện tập|Thi thử) ' + e).test(s.body)) || X3.filter((e) => s.body.includes(e)).sort((a, b) => s.body.indexOf(a) - s.body.indexOf(b))[0] || '';
  U.shot = async (f) => { if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await p.waitForTimeout(500); await p.screenshot({ path: `${SHOT}/${f}.png` }); } };
  return U;
};
const land = (U, s, K, t) => { check(U.exam(s) === K, U.T + t + ' → ' + K, { hash: s.hash, on: s.on, h1: s.h1, step: s.step }); check(new RegExp(K).test(s.say) && !/chưa mở được/.test(s.say), U.T + t + ': bé báo đã mở', s.say); if (U.ph) check(!s.box && s.bub === s.say, U.T + t + ': khung chat thu lại, bong bóng nói', { box: s.box, bub: s.bub }); };

/* Mỗi câu × một kỳ thi × mọi nút. Bắt đầu ở Học phí VSTEP đang mở sẵn (chỗ anh gặp lỗi) */
const grid = async (b, opt, who, K, Qs) => {
  const U = await mk(b, opt, who), other = K === 'VSTEP' ? 'APTIS' : 'VSTEP'; let k = 0;
  for (const q0 of Qs.concat(CH[K][0])) { const q = q0.replace('{K}', K); let i = 0;
    for (;;) { await U.fresh(who === 'khách' ? '#/khoa-hoc' : '#/'); if (who === 'khách') await U.p.evaluate((e) => { App.setGuestExam(e); App.rerenderView(); }, other); const r = await U.ask(q), B = r.b.filter((x) => !['zalo', 'mentor', 'login'].includes(x[0]));
      if (!i) check(B.length > 0 && B.every((x) => x[1].includes(K)), U.T + `"${q}": nút ghi rõ kỳ thi`, r); if (i >= B.length) break;
      const s = await U.press(`.as-go button[data-g="${B[i][0]}"]`); land(U, s, K, `"${q}" bấm "${B[i][1]}"`);
      if (q0 === CH[K][0] && B[i][0] === 'lo-trinh-mt') check(who === 'khách' ? s.step.some((x) => x === CH[K][1]) : s.goal === CH[K][1], U.T + `"${q}" chọn sẵn đầu ra ${CH[K][1]}`, [s.goal, s.step]);
      if (SHOT && K === 'TOEIC' && !k++) await U.shot((U.ph ? 'dt' : 'mt') + '-' + (who === 'khách' ? 'khach' : 'hv') + '-toeic'); i++; } }
  await U.c.close();
};
const flow = async (b, opt, who) => {
  const U = await mk(b, opt, who), g = who === 'khách'; let r, s;
  /* Câu nối tiếp không nhắc tên kỳ thi */
  await U.fresh(g ? '#/khoa-hoc' : '#/'); await U.ask('Lộ trình TOEIC gồm những chặng nào?'); r = await U.ask('còn học phí thì sao?'); check(/^Học phí TOEIC/.test(r.t) && !/VSTEP và APTIS:/.test(r.t), U.T + 'hỏi tiếp học phí vẫn là TOEIC', r); s = await U.press('.as-go button >> nth=0'); land(U, s, 'TOEIC', 'câu nối tiếp học phí');
  r = await U.ask('3 tháng thì sao'); check(/TOEIC 3 tháng/.test(r.t), U.T + 'hỏi tiếp 3 tháng vẫn là TOEIC', r); r = await U.ask('có học thử không'); check(/TOEIC/.test(r.t), U.T + 'hỏi tiếp học thử vẫn là TOEIC', r); s = await U.press('.as-go button >> nth=0'); land(U, s, 'TOEIC', 'câu nối tiếp học thử');
  r = await U.ask('còn aptis thì sao'); check(/APTIS/.test(r.t) && !/TOEIC/.test(r.t), U.T + 'đổi sang APTIS thì theo APTIS', r);
  /* Đang đứng sẵn đúng trang */
  await U.fresh('#/'); await U.ask('học phí TOEIC'); await U.press('.as-go button >> nth=0'); r = await U.ask('học phí TOEIC bao nhiêu'); s = await U.press('.as-go button >> nth=0'); check(/đang ở/.test(s.say) && U.exam(s) === 'TOEIC', U.T + 'đang ở đúng trang thì nói đang ở đó', s.say);
  /* Chưa rõ kỳ thi: hỏi lại, không tự nhảy VSTEP */
  if (g) { await U.fresh('#/'); r = await U.ask('Học phí bao nhiêu?'); await U.p.locator('.as-go button >> nth=0').click(); r = await U.lastMsg(); check(/kỳ thi nào/.test(r.t) && r.chips.join() === X3.join(), U.T + 'chưa rõ kỳ thi thì hỏi lại', r); await U.shot((U.ph ? 'dt' : 'mt') + '-hoi-lai'); s = await U.press('.as-chip:has-text("APTIS")'); land(U, s, 'APTIS', 'chọn APTIS trong câu hỏi lại');
    await U.fresh('#/khoa-hoc'); await U.p.evaluate(() => { App.setGuestExam('APTIS'); App.rerenderView(); }); r = await U.ask('Học phí bao nhiêu?'); s = await U.press('.as-go button >> nth=0'); land(U, s, 'APTIS', 'khách đang chọn APTIS, câu không nhắc kỳ thi'); }
  /* Tự bấm đổi tab kỳ thi rồi hỏi tiếp: theo tab vừa bấm; bấm lại nút cũ vẫn mở được; câu mơ hồ không đoán bừa (người duyệt 22/12/2026) */
  await U.fresh('#/'); await U.ask('học phí TOEIC'); await U.press('.as-go button >> nth=0'); if (U.ph) await U.p.waitForTimeout(100); await U.p.evaluate(() => document.querySelector('[data-gtex=APTIS],[data-gq=exam][data-gv=APTIS]').click()); await U.open();
  await U.p.locator('.as-go button[data-g=gia]').first().click(); await U.p.waitForTimeout(500); s = await U.see(); land(U, s, 'TOEIC', 'tự đổi tab rồi bấm lại nút của bé'); await U.p.evaluate(() => document.querySelector('[data-gtex=APTIS],[data-gq=exam][data-gv=APTIS]').click());
  r = await U.ask('3 tháng bao nhiêu'); check(/APTIS 3 tháng/.test(r.t), U.T + 'tự đổi tab APTIS rồi hỏi giá: theo APTIS', r); r = await U.ask('cái này bao nhiêu'); check(/^Học phí VSTEP và APTIS/.test(r.t), U.T + 'cái này bao nhiêu = học phí kỳ thi đang nói', r); r = await U.ask('còn cái kia thì sao'); check(!/^Bài thi|^Học phí/.test(r.t), U.T + 'câu mơ hồ thì không đoán', r);
  if (!g) { await U.fresh('#/chon-lo-trinh/vstep'); await U.p.evaluate(() => { const e = document.querySelector('[data-tvcau="0"]'); if (e && e.offsetParent) e.click(); }); await U.p.locator('[data-gq=exam][data-gv=APTIS]').click(); r = await U.ask('1 tháng bao nhiêu'); check(/APTIS 1 tháng/.test(r.t) && r.b.every((x) => /APTIS/.test(x[1])), U.T + 'chat trống, tab APTIS đang sáng: giá và nút theo APTIS', r);
    r = await U.p.evaluate(() => App.assistReply('học thử VSTEP').text); check(!/\d+ đề luyện/.test(r), U.T + 'đã có gói thì không nói số đề học thử', r);
    await U.fresh('#/chon-lo-trinh/vstep'); await U.ask('học phí vstep b2'); s = await U.press('.as-go button >> nth=0'); check(s.goal === 'B2', U.T + 'đang ở trang tư vấn, hỏi B2 thì chọn B2', s); }
  /* Mở không được thì nói thật, để lại nút */
  await U.fresh('#/'); await U.ask('học phí TOEIC'); await U.p.evaluate(() => { window._go = App.assistGoTo; App.assistGoTo = (a, o) => Promise.resolve({ ok: false, g: a, name: 'trang học phí TOEIC', o }); }); s = await U.press('.as-go button >> nth=0'); await U.open(); r = await U.lastMsg(); check(/chưa mở được/.test(r.t) && r.b.length === 1, U.T + 'mở không được thì nói thật, có nút bấm lại', r); await U.p.evaluate(() => { App.assistGoTo = window._go; });
  /* Giọng từng bé; số buổi thật */
  await U.fresh('#/'); const V = await U.p.evaluate(() => ['cam', 'dao', 'dau'].map((x) => { App.store.get().buddy = x; return App.assistSay({ ok: true, name: 'trang học phí TOEIC' }); })); check(new Set(V).size === 3 && V.every((v) => /trang học phí TOEIC/i.test(v)), U.T + 'ba bé ba giọng', V);
  r = await U.p.evaluate(() => { const c = App.findCourse('toeic-450'), t = App.assistReply('Lộ trình TOEIC gồm những chặng nào?').text; return { t, n: App.sessionsOf('toeic-450').length, tot: c.sessions }; }); check(r.t.includes(r.tot + ' bài') && !/mở dần|đang soạn/.test(r.t) /* chưa mở bán: coi như đủ bài (anh 28/12/2026) */, U.T + 'số buổi TOEIC nói đúng phần đang có', r);
  await U.c.close();
};

(async () => {
  const b = await chromium.launch(), pc = { viewport: { width: 1366, height: 768 }, deviceScaleFactor: SHOT ? 2 : 1 }, mb = { ...devices['iPhone 13'] }; delete mb.defaultBrowserType;
  const J = []; X3.forEach((K) => ['khách', 'học viên', 'chưa mua'].forEach((w) => J.push([w + ' ' + K, () => grid(b, pc, w, K, Q)]))); X3.forEach((K) => J.push(['khách iPhone ' + K, () => grid(b, mb, 'khách', K, Q.slice(0, 3))]));
  J.push(['khách', () => flow(b, pc, 'khách')], ['học viên', () => flow(b, pc, 'học viên')], ['khách iPhone', () => flow(b, mb, 'khách')]);
  const run = async () => { while (J.length) { const [t, f] = J.shift(); await f().catch((e) => check(false, t + ' dừng giữa chừng: ' + e.message.split('\n')[0])); } }; await Promise.all([run(), run(), run(), run()]);
  await b.close(); console.log(bad ? `CÒN ${bad} LỖI / ${n}` : `Đạt hết ${n}`); process.exit(bad ? 1 : 0);
})();
