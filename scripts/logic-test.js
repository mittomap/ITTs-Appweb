/* Logic đúng trước, đẹp sau (docs/10, Nguyên tắc số một). Đi hết link của từng loại người dùng và hỏi 4 câu:
   vào được không, có lối ra không (Back về đúng trang cũ), nút có tới đúng chỗ nút nói không, các con số có khớp nhau giữa các màn không.
   Chạy: python3 -m http.server 8765 & node scripts/logic-test.js [loại]   (smoke-test.js tự gọi, ~1 phút). Không gọi máy chủ thật.
   Dòng LỖI ghi rõ: đang ở đâu, bấm gì, tới đâu. Thêm trang mới thì không phải sửa bài này: link nào thấy được là đi. */
const { chromium } = require('playwright');
const B = process.env.BASE || 'http://localhost:8765/index.html', DAY = 864e5, ONLY = process.argv[2];
const buy = (cid, ago, months) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: months || 6, price: 1, paid: 1 });
/* loại: [các khóa đã mua, đã học xong mấy buổi, bề rộng màn] */
const WHO = {
  khach: [null, 0, 390], 'chưa mua': [[], 0, 1366], vstep: [[buy('vstep-b1', 20)], 3, 390], aptis: [[buy('aptis-b1', 20)], 1, 1366], toeic: [[buy('toeic-450', 5)], 0, 390],
  'hai kỳ thi': [[buy('vstep-b1', 20), buy('aptis-b1', 20)], 2, 1366], 'sắp hết hạn': [[buy('vstep-b1', 175)], 1, 390], 'hết hạn': [[buy('vstep-b1', 240)], 1, 390]
};
let fail = 0; const check = (ok, t) => { if (!ok) fail++; if (!ok || !/^·/.test(t)) console.log((ok ? 'OK  ' : 'LỖI ') + t); };
/* Mỗi khuôn đường dẫn chỉ đi một lần (buoi-1 và buoi-2 là một) */
const pat = (h) => h.replace(/\?.*/, '').replace(/(buoi|phan|de)-\d+/g, '$1-N').replace(/(don-hang|so-tay|huong-dan|dang-cau|tong-hop|danh-hieu)\/.*/, '$1/*').replace(/tu-vung\/(?!so-tay).+/, 'tu-vung/*');

(async () => {
  const b = await chromium.launch();
  const open = async (who) => {
    const [items, done, w] = WHO[who], c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 768 }, isMobile: w < 700, hasTouch: w < 700 }), p = await c.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message));
    await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(([id, L]) => { localStorage.clear(); sessionStorage.setItem('itts-login', L ? id : ''); localStorage.setItem('itts-tour-off', '1');
      if (L) { localStorage.setItem('itts-accounts', JSON.stringify([{ id, name: 'Lan', phone: '0900000001', pw: 'x' }])); localStorage.setItem('itts-app-v1~u' + id, JSON.stringify({ ownedCourses: L.map((i) => i.cid), course: (L[0] || {}).cid || 'vstep-b1', profile: { name: 'Lan', fullName: 'Nguyễn Lan', phone: '0900000001' }, account: { v2: 1, v3: 1, items: L } })); } }, ['u' + Object.keys(WHO).indexOf(who), items]);
    await p.goto('about:blank'); await p.goto(B); await p.waitForTimeout(400);
    /* Học xong n buổi đầu nhưng điểm thấp: trường hợp dễ lộ lỗi nhất */
    if (done) { await p.evaluate((n) => { const A = App, S = A.store.get(); A.sessionsOf(S.course).slice(0, n).forEach((s) => { A.store.lesson(s.id).done = true; }); A.store.save(); }, done); await p.reload(); await p.waitForTimeout(400); }
    p.shut = async () => { for (let i = 0; i < 3 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(90); } };
    p.at = () => p.evaluate(() => location.hash || '#/');
    p.hop = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(130); await p.shut(); };
    await p.shut(); return p;
  };
  const look = (p) => p.evaluate(() => { const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(e).visibility !== 'hidden'; }, v = document.querySelector('#view') || document.querySelector('#full') || document.body, all = [...document.querySelectorAll('a[href^="#/"]')].filter(vis);
    return { nf: /Không tìm thấy trang/.test(v.innerText), len: v.innerText.trim().length, head: [...document.querySelectorAll('h1,h2')].filter(vis).slice(0, 3).map((x) => x.innerText).join(' '), out: all.length || document.querySelectorAll('[aria-label*="Thoát"],[aria-label*="Quay lại"]').length,
      L: all.map((a) => ({ to: a.getAttribute('href'), t: (a.getAttribute('aria-label') || a.innerText).replace(/\s+/g, ' ').trim().slice(0, 60) })) }; });

  const walk = async (who) => {
    const p = await open(who), EX = ['VSTEP', 'APTIS', 'TOEIC'], Q = [['#/', '', '']], seen = new Set(['#/']), f0 = fail; let n = 0;
    while (Q.length && n < 60) {
      const [h, from, tx] = Q.shift(), w = `${who}: ở ${from} bấm "${tx}" (${h})`; n++;
      if (from) await p.hop(from); const a0 = await p.at(); if (h !== '#/') await p.hop(h); const i = await look(p), a1 = await p.at();
      check(!i.nf, `· ${w} tới trang không tồn tại`); check(i.len > 40, `· ${w} ra trang trống`); check(i.out > 0, `· ${w} vào rồi không có lối ra`);
      const want = EX.filter((x) => tx.includes(x)); if (want.length === 1 && EX.some((x) => i.head.includes(x))) check(i.head.includes(want[0]), `· ${w} mở nhầm kỳ thi: ${i.head.slice(0, 60)}`);
      check(!p.errs.length, `· ${w} lỗi JS ${p.errs.splice(0)[0]}`);
      /* Back: phải ra khỏi trang vừa vào trong 2 lần bấm (bài học dở có thể hỏi trước một lần) */
      if (from && a0 !== a1) { let ok = false; for (let k = 0; k < 2 && !ok; k++) { await p.evaluate(() => history.back()); await p.waitForTimeout(140); const d = await p.$('.dlg-back [data-dlg="1"]'); if (d) { await d.click(); await p.waitForTimeout(160); } ok = (await p.at()) !== a1 && pat(await p.at()) !== pat(a1); } check(ok, `· ${w} bấm Back không ra được, vẫn ở ${await p.at()}`); }
      for (const l of i.L) { const k = pat(l.to); if (!seen.has(k)) { seen.add(k); Q.push([l.to, a1, l.t]); } }
    }
    check(fail === f0, `${who}: ${n} trang đều vào được, ra được, Back đúng, đúng kỳ thi, không lỗi JS`);

    /* Các con số: % và "Đã học n/tổng buổi" của một khóa, ngày hết hạn, buổi học tiếp phải như nhau ở mọi màn */
    const own = WHO[who][0]; if (own && own.length) {
      const cid = own[0].cid, txt = async (h) => { await p.hop(h); return p.evaluate(() => document.querySelector('#view').innerText.replace(/\u00a0/g, ' ')); };
      const D = WHO[who][1], T = await p.evaluate((c) => App.courseTotalN(App.findCourse(c)), cid), pc = Math.round(D / T * 100) + '%';
      const home = await txt('#/'), prof = await txt('#/ho-so'), shop = await txt('#/khoa-hoc'), page = await txt('#/khoa-hoc/' + cid), prog = await txt('#/tien-do');
      check(home.includes(`Đã học ${D}/${T} buổi`) && home.includes(pc) && shop.includes(`${D}/${T} buổi`) && page.includes(pc) && prog.includes(`${D}/${T} buổi`), `${who}: tiến độ khóa ${D}/${T} buổi = ${pc} như nhau ở Trang chủ, Khóa học, trang khóa, Tiến độ`);
      const left = (s) => (s.match(/Còn (\d+) ngày/) || [])[1], end = (s) => (s.match(/ết hạn[: ]+(\d\d\/\d\d\/\d{4})/) || [])[1];
      check(left(home) === left(prof) && end(home) === end(prof), `${who}: số ngày còn lại, ngày hết hạn ở Trang chủ (${left(home)}, ${end(home)}) khớp Hồ sơ (${left(prof)}, ${end(prof)})`);
      if (D && who !== 'hết hạn') { check(new RegExp('Buổi ' + (D + 1) + '\\b').test(home) && !page.includes(`học xong Buổi ${D} trước`), `${who}: xong ${D} buổi (điểm thấp) thì Trang chủ mời Buổi ${D + 1}, trang khóa không nhắc học lại buổi đã xong`); }
      if (who === 'toeic') { const bad = []; for (const h of ['#/', '#/luyen-tap', '#/thi-thu', '#/tien-do', '#/ho-so', '#/module/tu-vung/so-tay']) { await p.hop(h); bad.push(...await p.$$eval('a[href]', (a, x) => a.filter((e) => /vstep|dang-ky-thi/.test(e.getAttribute('href'))).map((e) => x + ' → ' + e.getAttribute('href')), h)); } check(!bad.length, `toeic: không có lối vào sổ, khóa, đăng ký thi của VSTEP ${[...new Set(bad)].slice(0, 3).join(', ')}`); }
      /* Số trên bộ lọc = số đề thật trong danh sách */
      await p.hop('#/luyen-tap'); const bad = await p.evaluate(async () => { const out = [], F = () => [...document.querySelectorAll('#view .sh-seg button, #view .filters button')].filter((x) => x.offsetWidth && /\d+$/.test(x.innerText.trim())); const L = F().length; for (let i = 0; i < L; i++) { const e = F()[i]; if (!e) continue; const t = e.innerText.replace(/\s+/g, ' ').trim(); e.click(); await new Promise((r) => setTimeout(r, 60)); const n = +t.match(/(\d+)$/)[1], e2 = F()[i], n2 = e2 ? +e2.innerText.trim().match(/(\d+)$/)[1] : n; if (n !== n2) out.push(`${t} thành ${n2}`); if (n > 0 && !document.querySelector('#view a[href*="/luyen-tap/"]')) out.push(t + ': danh sách trống'); } return out; });
      check(!bad.length, `${who}: số trên bộ lọc Luyện tập đứng yên khi bấm, có đề thật ${bad.join('; ')}`);
      /* Tải lại trang: vẫn ở đúng chỗ */
      await p.hop('#/khoa-hoc/' + cid); await p.reload(); await p.waitForTimeout(300); check(await p.at() === '#/khoa-hoc/' + cid, `${who}: tải lại trang vẫn ở trang khóa`);
    }
    await p.context().close();
  };
  const L = Object.keys(WHO).filter((w) => !ONLY || w === ONLY); await Promise.all([0, 1, 2, 3].map(async () => { while (L.length) await walk(L.shift()); }));
  await b.close(); console.log(fail ? `\n${fail} lỗi logic` : '\nLogic: đạt hết'); process.exit(fail ? 1 : 0);
})();
