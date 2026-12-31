/* Logic đúng trước, đẹp sau (docs/10, Nguyên tắc số một). Đi hết link của từng loại người dùng và hỏi 4 câu:
   vào được không, có lối ra không (Back về đúng trang cũ), nút có tới đúng chỗ nút nói không, các con số có khớp nhau giữa các màn không.
   Chạy: python3 scripts/may-chu.py & node scripts/logic-test.js [loại]   (smoke-test.js tự gọi, ~1 phút). Không gọi máy chủ thật.
   Dòng LỖI ghi rõ: đang ở đâu, bấm gì, tới đâu. Thêm trang mới thì không phải sửa bài này: link nào thấy được là đi. */
const { chromium } = require('./chu-thuong.js').hienThu();
const B = process.env.BASE || 'http://localhost:8765/index.html', DAY = 864e5, ONLY = process.argv[2];
const buy = (cid, ago, months) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: months || 6, price: 1, paid: 1 });
/* loại: [các khóa đã mua, đã học xong mấy buổi, bề rộng màn] */
const WHO = {
  khach: [null, 0, 390], 'chưa mua': [[], 0, 1366], vstep: [[buy('vstep-b1', 20)], 3, 390], aptis: [[buy('aptis-b1ft', 20)], 1, 1366], toeic: [[buy('toeic-450', 5)], 0, 390],
  'hai kỳ thi': [[buy('vstep-b1', 20), buy('aptis-b1ft', 20)], 2, 1366], 'sắp hết hạn': [[buy('vstep-b1', 175)], 1, 390], 'hết hạn': [[buy('vstep-b1', 240)], 1, 390]
};
let fail = 0; const say = (ok, t) => { if (!ok) fail++; if (!ok || !/^·/.test(t)) console.log((ok ? 'OK  ' : 'LỖI ') + t); return ok; };
/* Mỗi khuôn đường dẫn chỉ đi một lần (buoi-1 và buoi-2 là một) */
const pat = (h) => h.replace(/\?.*/, '').replace(/(buoi|phan|de)-\d+/g, '$1-N').replace(/(don-hang|dang-cau|tong-hop|danh-hieu)\/.*/, '$1/*').replace(/tu-vung\/(?!so-tay).+/, 'tu-vung/*');

(async () => {
  const b = await chromium.launch();
  const open = async (who) => {
    const [items, done, w] = WHO[who], c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 768 }, isMobile: w < 700, hasTouch: w < 700 }), p = await c.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message));
    await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(([id, L]) => { localStorage.clear(); sessionStorage.setItem('itts-login', L ? id : ''); localStorage.setItem('itts-tour-off', '1');
      if (L) { localStorage.setItem('itts-accounts', JSON.stringify([{ id, name: 'Lan', phone: '0900000001', pw: 'x' }])); localStorage.setItem('itts-app-v1~u' + id, JSON.stringify({ ownedCourses: L.map((i) => i.cid), course: (L[0] || {}).cid || 'vstep-b1', profile: { name: 'Lan', fullName: 'Nguyễn Lan', phone: '0900000001' }, account: { v2: 1, v3: 1, items: L } })); } }, ['u' + Object.keys(WHO).indexOf(who), items]);
    await p.goto('about:blank'); await p.goto(B); await p.waitForTimeout(400);
    /* Học xong n buổi đầu nhưng điểm thấp: trường hợp dễ lộ lỗi nhất */
    if (done) { await p.evaluate((n) => { const A = App, S = A.store.get(); A.sessionsOf(A.startThay(S.course) || S.course).slice(0, n).forEach((s) => { A.store.lesson(s.id).done = true; }); A.store.save(); }, done); await p.reload(); await p.waitForTimeout(400); }
    p.shut = async () => { for (let i = 0; i < 3 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(90); } };
    p.at = async () => { await p.waitForFunction(() => window.App && App.loc && App.curView && App.curView()); return p.evaluate(() => App.loc.hash || '#/'); };
    p.hop = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(130); await p.waitForFunction(() => !document.querySelector('.ss-wait'), null, { timeout: 15000 }).catch(() => {}) /* máy đang bận thì gói bài tải chậm: chờ tải xong mới đọc chữ */; await p.shut(); };
    await p.shut(); return p;
  };
  const look = (p) => p.evaluate(() => { const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(e).visibility !== 'hidden'; }, v = document.querySelector('#view') || document.querySelector('#full') || document.body, all = [...document.querySelectorAll('a[href^="#/"]')].filter(vis);
    return { hole: (document.body.innerText.match(/\{[a-z]{1,8}\}|\bundefined\b|\bNaN\b/) || [''])[0], nf: /Không tìm thấy trang/.test(v.innerText), len: v.innerText.trim().length, head: [...document.querySelectorAll('h1,h2')].filter(vis).slice(0, 3).map((x) => x.innerText).join(' '), out: all.length || document.querySelectorAll('[aria-label*="Thoát"],[aria-label*="Quay lại"]').length,
      L: all.map((a) => ({ to: a.getAttribute('href'), t: (a.getAttribute('aria-label') || a.innerText).replace(/\s+/g, ' ').trim().slice(0, 60) })) }; });

  const walk = async (who) => {
    let mine = 0; const check = (ok, t) => { if (!say(ok, t)) mine++; }; const p = await open(who), EX = ['VSTEP', 'APTIS', 'TOEIC'], Q = [['#/', '', '']], seen = new Set(['#/']); let n = 0;
    while (Q.length && n < 60) {
      const [h, from, tx] = Q.shift(), w = `${who}: ở ${from} bấm "${tx}" (${h})`; n++;
      if (from) await p.hop(from); const a0 = await p.at(); if (h !== '#/') await p.hop(h);
      /* Trang có gói tải sau (kho từ, bài nghe chép): chờ gói về, quá 5 giây mà vẫn trống mới là lỗi */
      await p.waitForFunction(() => (document.querySelector('#view') || document.querySelector('#full') || document.body).innerText.trim().length > 40, null, { timeout: 5000 }).catch(() => {}); const i = await look(p), a1 = await p.at();
      check(!i.hole, `· ${w} có chữ chưa điền: ${i.hole}`);
      check(!i.nf, `· ${w} tới trang không tồn tại`); check(i.len > 40, `· ${w} ra trang trống`); check(i.out > 0, `· ${w} vào rồi không có lối ra`);
      const want = EX.filter((x) => tx.includes(x)); if (want.length === 1 && EX.some((x) => i.head.includes(x))) check(i.head.includes(want[0]), `· ${w} mở nhầm kỳ thi: ${i.head.slice(0, 60)}`);
      check(!p.errs.length, `· ${w} lỗi JS ${p.errs.splice(0)[0]}`);
      /* Back: phải ra khỏi trang vừa vào trong 2 lần bấm (bài học dở có thể hỏi trước một lần) */
      if (from && a0 !== a1) { let ok = false; for (let k = 0; k < 2 && !ok; k++) { await p.evaluate(() => history.back()); await p.waitForTimeout(140); const d = await p.$('.dlg-back [data-dlg="1"]'); if (d) { await d.click(); await p.waitForTimeout(160); } ok = (await p.at()) !== a1 && pat(await p.at()) !== pat(a1); } check(ok, `· ${w} bấm Back không ra được, vẫn ở ${await p.at()}`); }
      for (const l of i.L) { const k = pat(l.to); if (!seen.has(k)) { seen.add(k); Q.push([l.to, a1, l.t]); } }
    }
    check(!mine, `${who}: ${n} trang đều vào được, ra được, Back đúng, đúng kỳ thi, không lỗi JS`);

    /* Các con số: % và "Đã học n/tổng buổi" của một khóa, ngày hết hạn, buổi học tiếp phải như nhau ở mọi màn */
    if (who === 'chưa mua') { await p.hop('#/'); check(await p.locator('#view a[href*="/chon-lo-trinh"]:visible').count() > 0 && !await p.locator('#view [data-renew]:visible').count(), 'chưa mua: Trang chủ có nút Chọn lộ trình, không có nút "Mua thêm"'); }
    const own = WHO[who][0]; if (own && own.length) {
      const cid = await p.evaluate((c) => App.startThay(c) || c, own[0].cid) /* chặng gốc chưa có bài: học ở tốc độ Nhanh */, txt = async (h) => { await p.hop(h); return p.evaluate(() => document.querySelector('#view').innerText.replace(/\u00a0/g, ' ')); };
      const D = WHO[who][1], T = await p.evaluate((c) => App.courseTotalN(App.findCourse(c)), cid), pc = Math.round(D / T * 100) + '%';
      await p.evaluate(() => ['itts-ex', 'itts-prog-c'].forEach((k) => sessionStorage.removeItem(k)) || (App.store.get().lastLesson = '')); /* lúc đi link đã vào học APTIS nên khóa đang học đổi theo: đặt lại để xem khóa đầu */
      const home = await txt('#/'), prof = await txt('#/ho-so'), shop = await txt('#/khoa-hoc'), page = await txt('#/khoa-hoc/' + cid), prog = await txt('#/tien-do');
      check(home.includes(`Đã học ${D}/${T} bài`) && shop.includes(`${D}/${T} bài`) && (who === 'hết hạn' || page.includes(`${D}/${T} bài`)), `${who}: tiến độ khóa ${D}/${T} buổi (${pc}) như nhau ở Trang chủ, Khóa học, trang khóa`);
      const left = (s) => (s.match(/(?:Còn|Có) (\d+) ngày/) || [])[1], end = (s) => (s.match(/(?:ết hạn(?: từ)?|ọc tới ngày)[: ]+(\d\d\/\d\d\/\d{4})/) || [])[1];
      check((who === 'hết hạn' || (left(home) && (end(home) || /Hạn bắt đầu tính/.test(home)))) && left(home) === left(prof) && end(home) === end(prof), `${who}: số ngày còn lại, ngày hết hạn ở Trang chủ (${left(home)}, ${end(home)}) khớp Hồ sơ (${left(prof)}, ${end(prof)})`);
      if (D && who !== 'hết hạn') { check(new RegExp('Bài ' + (D + 1) + '\\b').test(home) && !page.includes(`học xong Bài ${D} trước`), `${who}: xong ${D} buổi (điểm thấp) thì Trang chủ mời Buổi ${D + 1}, trang khóa không nhắc học lại buổi đã xong`); }
      if (who === 'toeic') { const bad = []; for (const h of ['#/', '#/luyen-tap', '#/thi-thu', '#/tien-do', '#/ho-so', '#/module/tu-vung/so-tay']) { await p.hop(h); bad.push(...await p.$$eval('a[href]', (a, x) => a.filter((e) => /vstep|dang-ky-thi/.test(e.getAttribute('href'))).map((e) => x + ' → ' + e.getAttribute('href')), h)); } check(!bad.length, `toeic: không có lối vào sổ, khóa, đăng ký thi của VSTEP ${[...new Set(bad)].slice(0, 3).join(', ')}`); }
      /* Số trên bộ lọc = số đề thật trong danh sách */
      await p.hop('#/luyen-tap'); const bad = await p.evaluate(async () => { const out = [], F = () => [...document.querySelectorAll('#view .sh-seg button, #view .filters button')].filter((x) => x.offsetWidth && /\d+$/.test(x.innerText.trim())); const L = F().length; for (let i = 0; i < L; i++) { const e = F()[i]; if (!e) continue; const t = e.innerText.replace(/\s+/g, ' ').trim(); e.click(); await new Promise((r) => setTimeout(r, 60)); const n = +t.match(/(\d+)$/)[1], e2 = F()[i], n2 = e2 ? +e2.innerText.trim().match(/(\d+)$/)[1] : n; if (n !== n2) out.push(`${t} thành ${n2}`); if (n > 0 && !document.querySelector('#view a[href*="/luyen-tap/"]')) out.push(t + ': danh sách trống'); } return out; });
      check(!bad.length, `${who}: số trên bộ lọc Luyện tập đứng yên khi bấm, có đề thật ${bad.join('; ')}`);
      /* Tải lại trang: vẫn ở đúng chỗ */
      await p.hop('#/khoa-hoc/' + cid); await p.reload(); await p.waitForTimeout(300); check(await p.at() === '#/khoa-hoc/' + cid, `${who}: tải lại trang vẫn ở trang khóa`);
    }
    await p.context().close();
  };
  /* Trang quản trị, Cổng Mentor: mọi mục menu mở đúng trang của mục đó (không rơi về Tổng quan), không lỗi, Back ra được; số buổi có nội dung khớp giữa Khóa học và trang từng khóa */
  const staff = async (pg, w) => {
    let mine = 0; const check = (ok, t) => { if (!say(ok, t)) mine++; }, O = B.replace(/index\.html.*$/, ''), c = await b.newContext({ viewport: { width: w, height: 844 } }), p = await c.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message));
    await p.route(/script\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true}' }));
    await p.goto(O + pg); await p.evaluate(() => { localStorage.setItem('itts-mp-key', 'mentor-12345'); ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); }); await p.goto('about:blank'); await p.goto(O + pg); await p.waitForTimeout(900);
    const at = () => p.evaluate(() => App.loc.hash), h1 = () => p.evaluate(() => [...document.querySelectorAll('main h1, main h2, #admin h1')].map((x) => x.innerText).join(' | '));
    const M = await p.$$eval('nav a[href^="#/"]', (a) => [...new Map(a.map((x) => [x.getAttribute('href'), x.textContent.replace(/\s+/g, ' ').trim()]))]); let n = 0;
    for (const [h, t] of M) { const a0 = await at(); if (a0 === h) continue; n++; await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(140); const H = await h1();
      check(H.length > 2 && !(/Đang chờ xử lý/.test(H) && !/Tổng quan/.test(t)), `· ${pg}: mục "${t}" (${h}) mở nhầm trang hoặc trống: ${H.slice(0, 80)}`); check(!await p.locator('.qtr-crash').count() && !p.errs.length, `· ${pg}: mục "${t}" lỗi ${p.errs.splice(0)[0] || ''}`);
      const a1 = await at(); if (a1 !== a0) { await p.evaluate(() => history.back()); await p.waitForTimeout(90); check(await at() !== a1, `· ${pg}: mục "${t}" bấm Back không ra được`); await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(60); } }
    if (pg === 'admin.html') { await p.goto('about:blank'); await p.goto(O + 'admin.html#/khoa-hoc/vstep-a2'); await p.waitForTimeout(700); const one = await p.$$eval('.qtr-stat b', (a) => a.map((x) => x.innerText)); await p.evaluate(() => { location.hash = '#/khoa-hoc'; }); await p.waitForTimeout(200); const all = await p.evaluate(() => document.querySelector('a[href="#/khoa-hoc/vstep-a2"]').innerText.match(/(\d+)\/(\d+) (?:buổi|bài)/)); check(all && one[0] === all[2] && one[1] === all[1], `admin: số buổi có nội dung của VSTEP A2 ở trang khóa (${one[1]}/${one[0]}) khớp danh sách (${all && all[1]}/${all && all[2]})`); }
    check(!mine && n > 3, `${pg} ${w}px: ${n} mục menu mở đúng trang, Back ra được, không lỗi`); await c.close();
  };
  /* Mua nhiều chặng, nhiều kỳ thi: số buổi còn lại ở Lộ trình = tổng trừ đã học ở trang Khóa học, cùng một đích; học xong thì không mời học tiếp buổi cuối; Tiến độ mở đúng khóa đang học */
  const deals = async () => {
    const B1 = buy('vstep-b1', 20), B2 = buy('vstep-b2', 20), AP = buy('aptis-b1ft', 20), T = buy('toeic-450', 5), X = buy('vstep-b1', 240);
    const CASES = [['B1 + B2, đích B1', [B1, B2], { 'vstep-b1ft': 3 }, 'B1'], ['B1 + B2, đích B1 đã xong', [B1, B2], { 'vstep-b1ft': 99 }, 'B1'], ['B1 + B2, đích B2', [B1, B2], { 'vstep-b1ft': 25 }, 'B2'], ['B1 hết hạn + B2', [X, B2], { 'vstep-b1ft': 5 }, 'B2'], ['TOEIC xong các buổi đang mở', [T], { 'toeic-450': 99 }], ['VSTEP B1 xong hết', [B1], { 'vstep-b1ft': 99 }, 'B1'], ['hai kỳ, đang học APTIS', [B1, AP], { 'vstep-b1ft': 2, 'aptis-b1ft': 4 }, 'B1', 'aptis-b1ft']];
    WHO.deal = [null, 0, 1366];
    for (const [name, items, done, goal, last] of CASES) {
      WHO.deal = [items, 0, 1366]; const p = await open('deal');
      await p.evaluate(([d, g, last]) => { const A = App, S = A.store.get(); Object.entries(d).forEach(([c, n]) => A.sessionsOf(c).slice(0, n).forEach((x) => { A.store.lesson(x.id).done = true; })); if (g) { S.profile.goals = Object.assign(S.profile.goals || {}, { VSTEP: { v: g, by: 'self' } }); } S.profile.examDate = new Date(Date.now() + 60 * 864e5).toISOString().slice(0, 10); if (last) S.lastLesson = A.sessionsOf(last)[d[last]].id; A.store.save(); }, [done, goal, last]);
      await p.reload(); await p.waitForTimeout(350); await p.shut(); const txt = async (h) => { await p.hop(h); return p.evaluate(() => document.querySelector('#view').innerText.replace(/\u00a0/g, ' ')); };
      const home = await txt('#/'), plan = await txt('#/lo-trinh'), shop = await txt('#/khoa-hoc'), prog = await txt('#/tien-do'), chon = await p.evaluate(() => { const e = document.querySelector('.pg-csel select'); return e && e.selectedOptions[0].text.replace(/\u00a0/g, ' '); }) /* một chặng thì không có ô chọn */, my = await p.evaluate(() => { const c = App.findCourse(App.myCourse()); return { ex: c.exam, n: App.courseName(c), done: App.sessionsOf(c.id).every((s) => App.sessionStats(s).done) }; });
      const left = +(plan.match(/Còn (\d+) (?:buổi học|buổi|bài học|bài)/) || [])[1] + +((plan.match(/thêm (\d+) (?:buổi học|buổi|bài học|bài) sắp mở/) || [])[1] || 0), at = Math.max(shop.indexOf('Mục tiêu ' + my.ex), shop.search(new RegExp(my.ex + '\\s*Mục tiêu '))) /* từ 2 kỳ thi: nhãn tên kỳ thi rồi mới tới Mục tiêu (docs/10 mục 54) */, m = shop.slice(at).match(/Cả lộ trình\s*(\d+)\/(\d+) (?:buổi học|buổi|bài học|bài)/) || shop.slice(at).match(/(\d+)\/(\d+) (?:buổi học|buổi|bài học|bài)/) || [], g1 = (plan.match(/mục tiêu (?:\w+ )?([ABC]\d|\d+)/i) || [])[1], g2 = (shop.slice(at).match(/^(?:Mục tiêu \w+|\w+\s*Mục tiêu) ([ABC]\d|\d+)/) || [])[1];
      say(left === m[2] - m[1] && g1 === g2, `${name}: Lộ trình còn ${left} buổi, đích ${g1}; Khóa học ${m[1]}/${m[2]} buổi, đích ${g2}`);
      say(!my.done || !/(Học tiếp|Bắt đầu) (?:Buổi|Bài học|Bài)/.test(home), `${name}: ${my.done ? 'học xong rồi thì Trang chủ không mời học tiếp buổi cuối' : 'Trang chủ mời buổi kế tiếp'}`);
      say((chon == null ? prog.length > 40 : chon === my.n) && !(my.ex !== 'VSTEP' && /đề thi thử VSTEP/i.test(plan)), `${name}: Tiến độ mở ${my.n}, lộ trình không trộn đề của kỳ thi khác`); say(!p.errs.length, `${name}: không lỗi JS ${p.errs[0] || ''}`); await p.context().close();
    }
    delete WHO.deal;
  };
  if (!ONLY || ONLY === 'nhiều khóa') await deals();
  if (!ONLY) await Promise.all([staff('admin.html', 1280), staff('mentor.html', 390)]);
  const L = Object.keys(WHO).filter((w) => !ONLY || w === ONLY); await Promise.all([0, 1, 2, 3].map(async () => { while (L.length) await walk(L.shift()); }));
  await b.close(); console.log(fail ? `\n${fail} lỗi logic` : '\nLogic: đạt hết'); process.exit(fail ? 1 : 0);
})();
