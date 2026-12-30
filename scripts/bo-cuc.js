/* Soi bố cục theo mắt người lướt (docs/14 mục 4). Hai việc:
   1. MÁY ĐO: ở mỗi trang, bấm thử từng bộ lựa chọn rồi xem phần nào của trang đổi theo. Lựa chọn điều khiển cái gì thì phải đứng TRƯỚC cái đó:
      · "kết quả trên": phần đổi theo nằm phía trên bộ lựa chọn (người đọc thấy kết quả của điều họ chưa chọn)
      · "ở góc": bộ lựa chọn nằm lệch hẳn về mép phải của phần nó điều khiển (màn rộng, mắt đi từ trái, không thấy)
      · "đổi ngoài màn": bấm xong không thấy gì đổi trong màn
   2. CHỤP (ANH=/thư/mục): ảnh màn đầu và ảnh cả trang, ba cỡ màn, để người duyệt mù soi (lời giao ở docs/14).
   Trang tự tìm bằng cách đi theo link của từng loại người dùng, thêm trang mới không phải sửa bài này.
   Chạy: python3 scripts/may-chu.py & node scripts/bo-cuc.js [loại người dùng] [cỡ]    (WEB=thư mục web giới thiệu thì soi cả web). Không gọi máy chủ thật. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs'), path = require('path');
const B = (process.env.BASE || 'http://localhost:8765/index.html').replace(/[^/]*$/, ''), ANH = process.env.ANH, WEB = process.env.WEB, DAY = 864e5;
const [ONLY, COO] = process.argv.slice(2);
const CO = { rong: [1920, 950], laptop: [1366, 700], dt: [390, 844] };
const buy = (cid, ago, months) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: months || 6, price: 1, paid: 1 });
const AI = { khach: { L: null }, vstep: { L: [buy('vstep-b1', 20)], xong: 3 }, haikythi: { L: [buy('vstep-b1', 20), buy('aptis-b1', 20)], xong: 2 }, toeic: { L: [buy('toeic-450', 5)] }, hethan: { L: [buy('vstep-b1', 400)], xong: 3 }, chuamua: { L: [] }, admin: { tr: 'admin.html' }, mentor: { tr: 'mentor.html' }, ...(WEB ? { web: { web: 1 } } : {}) };
const pat = (h) => h.replace(/\?.*/, '').replace(/(buoi|phan|de)-\d+/g, '$1-N').replace(/(don-hang|so-tay|huong-dan|dang-cau|tong-hop|danh-hieu)\/.*/, '$1/x').replace(/tu-vung\/(?!so-tay).+/, 'tu-vung/x');
/* Chỗ đã cân nhắc và để nguyên: ghi lý do */
const BO_QUA = [
  { ten: '.sh-seg.bd-seg' } /* chọn bé: đổi màu cả app, cố ý để nhỏ, không phải việc chính của màn */,
  { ten: 'thanh kéo gl-r-k1n' } /* thanh Số buổi nằm trong thẻ giá bên phải của khối Mentor và Giáo viên 1-1: giá đổi ngay dưới thanh, cùng thẻ (anh duyệt 30/12/2026); cột trái là mối quan tâm, không đổi theo */,
  { ten: '.gl-opts.gl-cards', chu: /^1 tháng/, l: /^ở góc/ } /* câu 4 của form Tư vấn: lúc chưa chọn đủ thì năm câu hỏi trải hai cột (30/12/2026), câu này đứng đầu cột phải, có số thứ tự; chỉ bỏ qua lỗi "ở góc", lỗi khác vẫn báo */
];

/* Chạy trong trang: đánh số các bộ lựa chọn đang thấy */
const timBo = () => {
  const hien = (e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 8 && r.height > 8 && c.visibility !== 'hidden' && +c.opacity > 0.2; };
  const chon = (e) => /(^| )(on|sel|active|cur)( |$)/.test(typeof e.className === 'string' ? e.className : '') || ['aria-selected', 'aria-pressed', 'aria-checked', 'aria-current'].some((a) => e.getAttribute(a) && e.getAttribute(a) !== 'false') || !!e.querySelector(':scope > input:checked');
  document.querySelectorAll('[data-bc],[data-bcx]').forEach((e) => { e.removeAttribute('data-bc'); e.removeAttribute('data-bcx'); }); const out = []; /* màn React giữ nguyên nút giữa hai lần vẽ: bỏ hết dấu của lượt trước */ document.querySelectorAll('[data-bc],[data-bcx]').forEach((e) => { e.removeAttribute('data-bc'); e.removeAttribute('data-bcx'); }); /* màn React giữ nguyên nút giữa hai lần vẽ: bỏ dấu của lượt trước */
  const ngoai = 'nav,header,footer,aside,.tabbar,.side,.topbar,.dlg-back,#buddy,.bd-chip,[data-hub],.rd,.squares,.tv-top' /* .tv-top: nút điều khiển video; .rd, .squares: bấm là sang bài khác, không phải lựa chọn */;
  for (const k of document.querySelectorAll('body *')) {
    const c = [...k.children].flatMap((x) => (x.matches('button,a,label,[role=tab],[role=radio]') ? [x] : x.children.length === 1 && x.firstElementChild.matches('button,a,label') ? [x.firstElementChild] : [])).filter(hien);
    if (c.length < 2 || c.length > 14 || k.closest(ngoai)) continue; const on = c.filter(chon); if (on.length !== 1) continue;
    const kia = c.find((x) => x !== on[0] && !x.disabled && !(x.tagName === 'A' && x.target === '_blank')); if (!kia) continue;
    const n = out.length; k.setAttribute('data-bc', n); kia.setAttribute('data-bcx', n); out.push({ n, ten: '.' + String(k.className).trim().split(/\s+/).slice(0, 2).join('.'), chu: c.map((x) => x.innerText.replace(/\s+/g, ' ').trim()).join(' | ').slice(0, 90) });
  }
  document.querySelectorAll('input[type=range]').forEach((e) => { if (!hien(e) || e.closest(ngoai)) return; const n = out.length; e.setAttribute('data-bc', n); out.push({ n, ten: 'thanh kéo ' + (e.id || e.getAttribute('aria-label') || ''), keo: 1, chu: '' }); });
  return out;
};
/* Hai nút đứng cạnh nhau trên một hàng mà cao khác nhau hoặc lệch hàng (anh 23/12/2026: "Vào học" cao hơn "Nhắn Zalo tư vấn"). Nút dạng chữ (b-link) không tính */
const nutLech = () => { const O = [], hop = new Set(), S = '.btn:not(.b-link):not(.btn-link),.qtr-btn,.st-btn'; document.querySelectorAll(S).forEach((b) => { const k = b.parentElement; if (!k || hop.has(k)) return; hop.add(k);
  const L = [...k.children].filter((x) => x.matches(S) && !x.matches('[class*=icon],.ib')).map((x) => [x, x.getBoundingClientRect()]).filter(([x, r]) => r.width > 20 && r.height > 12 && getComputedStyle(x).visibility !== 'hidden');
  for (let i = 1; i < L.length; i++) { const [x, a] = L[i - 1], [y, c] = L[i]; if (Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) < 8) continue; const dh = Math.abs(a.height - c.height), dt = Math.abs((a.top + a.bottom) - (c.top + c.bottom)) / 2;
    if (dh > 2 || dt > 2) { O.push({ ten: '.' + String(k.className).trim().split(/\s+/).slice(0, 2).join('.'), chu: x.innerText.trim().slice(0, 30) + ' (' + Math.round(a.height) + ') | ' + y.innerText.trim().slice(0, 30) + ' (' + Math.round(c.height) + ')', l: x.innerText.trim().slice(0, 24) + ' / ' + y.innerText.trim().slice(0, 24) }); break; } } });
  return O; };
/* Mọi mẩu chữ đang có và chỗ của nó (tính theo trang) */
const doc = (n) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), O = []; let t; const K0 = document.querySelector(`[data-bc="${n}"]`), K = K0 && (K0.closest('.gl-sl') || K0); /* con số ngay trên thanh kéo là của chính thanh đó */
  while ((t = w.nextNode())) { const s = t.nodeValue.trim(), p = t.parentElement; if (!s || !p || (K && K.contains(p)) || p.closest('script,style,noscript,nav,header,footer,aside,.vh,.toast,.bubble,.dlg-back,[data-hub],#buddy,.tabbar,.side,.topbar')) continue; const r = document.createRange(); r.selectNodeContents(t); const a = r.getBoundingClientRect(); if (a.width < 2 || a.height < 2) continue; O.push([s, Math.round(a.left), Math.round(a.top + scrollY), Math.round(a.right), Math.round(a.bottom + scrollY), parseFloat(getComputedStyle(p).fontSize)]); }
  const r = K && K.getBoundingClientRect(); return { O, k: r && [r.left, r.top + scrollY, r.right, r.bottom + scrollY], y: scrollY, H: innerHeight, W: innerWidth, u: location.href.replace(/^.*?(#|$)/, '#') }; };
const soSanh = (a, b) => { /* chữ mới có ở bản sau (chỗ + chữ) mà bản trước không có */
  const dem = {}; a.O.forEach((x) => { dem[x[0]] = (dem[x[0]] || 0) + 1; }); const moi = b.O.filter((x) => { if (dem[x[0]]) { dem[x[0]]--; return false; } return true; }); if (!moi.length || !a.k) return null;
  const [kl, kt, kr, kb] = a.k, L = Math.min(...moi.map((x) => x[1])), R = Math.max(...moi.map((x) => x[3])), T = Math.min(...moi.map((x) => x[2])); const loi = [];
  const tren = moi.filter((x) => x[4] <= kt + 2 && x[5] >= 13 && x[1] < kr && x[3] > kl) /* cột bên cạnh không tính là ở trên */ , conlai = moi.length - tren.length;
  if (tren.length && (tren.length > conlai || tren.some((x) => x[5] >= 22 && /\d/.test(x[0])))) loi.push('kết quả trên: ' + tren.slice(0, 4).map((x) => x[0].slice(0, 30)).join(' / '));
  const TL = Math.min(L, ...b.O.filter((x) => x[2] > kt - 80).map((x) => x[1])), rong = R - TL; if (a.W > 900 && rong > 600 && kl > TL + rong * 0.5) loi.push(`ở góc: bắt đầu ở ${Math.round((kl - TL) / rong * 100)}% bề ngang phần nó đổi`);
  const trongman = moi.some((x) => x[4] > b.y && x[2] < b.y + b.H) || (T >= kb && T - kb <= 40) /* dòng gợi ý nằm sát ngay dưới bộ nút: mép màn cắt ngang là do bài kiểm cuộn vừa đủ thấy nút, không phải kết quả ở xa */; if (!trongman) loi.push('đổi ngoài màn: ' + moi[0][0].slice(0, 40));
  return loi; };

(async () => {
  const b = await chromium.launch(), KQ = [], TRANG = new Map(); let soBo = 0;
  const mo = async (ai, co) => {
    const A = AI[ai], [w, h] = CO[co], c = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 700, hasTouch: w < 700, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', reducedMotion: 'reduce' }), p = await c.newPage();
    const goc = A.web ? WEB : B; await c.route((u) => !u.href.startsWith(goc) && !/fonts\.g(oogleapis|static)\.com/.test(u.host) && /^http/.test(u.protocol), (r) => (/script\.google/.test(r.request().url()) ? r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true}' }) : r.abort()));
    if (A.web) return { p, c, goc: WEB, den: async (x) => { await p.goto('about:blank'); await p.goto(WEB + x); await p.waitForTimeout(350); } };
    const tr = A.tr || (process.env.DEV ? 'dev.html' : 'index.html'); await p.goto(B + tr);
    await p.evaluate(([id, A2]) => { localStorage.clear(); sessionStorage.setItem('itts-login', A2.tr ? 'admin' : A2.L ? id : ''); ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-hints-seen', '["x"]'); localStorage.setItem('itts-mp-key', 'mentor-12345'); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 }));
      if (A2.L) { localStorage.setItem('itts-accounts', JSON.stringify([{ id, name: 'Lan', phone: '0900000001', pw: 'x' }])); localStorage.setItem('itts-app-v1~u' + id, JSON.stringify({ ownedCourses: A2.L.map((i) => i.cid), course: (A2.L[0] || {}).cid, startAsked: 1, profile: { name: 'Lan', fullName: 'Nguyễn Lan', phone: '0900000001', examDate: new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10) }, goalAsked: true, account: { v2: 1, v3: 1, items: A2.L } })); } }, [ai, A]);
    if (A.xong) { await p.goto('about:blank'); await p.goto(B + tr); await p.waitForTimeout(300); await p.evaluate((n) => { const Z = App, S = Z.store.get(); Z.sessionsOf(S.course).slice(0, n).forEach((s) => { const L = Z.store.lesson(s.id); L.done = true; L.parts = {}; s.parts.forEach((q, i) => { const r = {}; q.pages.forEach((_, k) => { r[k] = k % 5 !== 3; }); L.parts[i] = { qi: 0, res: r, streak: 0, best: 0, done: true }; }); }); if (Z.titles) Z.titles.sync(); Z.store.save(); }, A.xong); }
    const giu = await p.evaluate(() => JSON.stringify(Object.assign({}, localStorage)));
    const dong = async () => { for (let i = 0; i < 3 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(120); } };
    return { p, c, dong, den: async (x) => { await p.goto('about:blank'); await p.goto(B + 'version.json'); await p.evaluate((g) => { const s = sessionStorage.getItem('itts-login'); localStorage.clear(); sessionStorage.clear(); sessionStorage.setItem('itts-login', s || ''); Object.entries(JSON.parse(g)).forEach(([k, v]) => localStorage.setItem(k, v)); }, giu); await p.goto(B + tr + x); await p.waitForTimeout(500); await dong(); } };
  };
  const link = (p, web) => p.evaluate((W) => [...document.querySelectorAll(W ? 'a[href]' : 'a[href^="#/"]')].map((a) => (W ? (a.href.startsWith(W) ? a.href.slice(W.length).replace(/[#?].*/, '') : null) : a.getAttribute('href'))).filter((x) => x != null), web ? WEB : '');
  const di = async (ai) => { /* tìm trang ở cỡ laptop */
    const m = await mo(ai, 'laptop'), dau = AI[ai].web ? '' : '#/', Q = [dau, ...(AI[ai].web ? fs.readdirSync(path.join(process.env.WEBDIR || '.', 'landing')).filter((x) => !/\./.test(x)).map((x) => `landing/${x}/`) : [])], thay = new Set(Q.map(pat)), T = [];
    while (Q.length && T.length < 90) { const h = Q.shift(); await m.den(h); T.push(h); for (const l of await link(m.p, AI[ai].web)) { const k = pat(l); if (!thay.has(k) && !/\.(pdf|xml|jpg|png)$/.test(l)) { thay.add(k); Q.push(l); } } }
    await m.c.close(); return T; };
  const soi = async (ai, co, T) => {
    const m = await mo(ai, co), p = m.p;
    for (const h of T) {
      await m.den(h).catch(() => {}); const ten = (h.replace(/[#/?=]+/g, '_').replace(/^_|_$/g, '') || 'dau').slice(0, 70);
      if (ANH) { const d = path.join(ANH, ai, co); fs.mkdirSync(d, { recursive: true }); await p.screenshot({ path: path.join(d, ten + '.jpg'), type: 'jpeg', quality: 70 }).catch(() => {}); if (process.env.CA) await p.screenshot({ path: path.join(d, ten + '.ca.jpg'), type: 'jpeg', quality: 60, fullPage: true }).catch(() => {}); }
      if (process.env.CHICHUP) continue;
      for (const n of await p.evaluate(nutLech).catch(() => [])) KQ.push({ ai, co, h, ten: n.ten, chu: n.chu, l: 'nút lệch: ' + n.l });
      if (process.env.NUT) continue; /* NUT=1: chỉ soi cặp nút, không bấm thử */
      const L = await p.evaluate(timBo); 
      for (const x of L.slice(0, 12)) {
        if (x.n) { await m.den(h); await p.evaluate(timBo); } /* trang khóa canh chỗ cuộn trong 4 giây đầu, người thật cuộn hay chạm thì thôi: báo là đang có người cuộn */ await p.evaluate(() => dispatchEvent(new WheelEvent('wheel'))); const el = p.locator(`[data-bc="${x.n}"]`).first(); if (!await el.count()) continue; await el.scrollIntoViewIfNeeded().catch(() => {}); await p.waitForTimeout(80);
        const a = await p.evaluate(doc, x.n);
        if (x.keo) await el.evaluate((e) => { const v = +e.value, M = +e.max || 100, m0 = +e.min || 0; e.value = v < (M + m0) / 2 ? M : m0; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, null, { timeout: 1500 }).catch(() => {});
        else await p.locator(`[data-bcx="${x.n}"]`).first().click({ timeout: 1500 }).catch(() => {});
        await p.waitForTimeout(350); if (await p.$('.dlg-back')) continue; const b2 = await p.evaluate(doc, x.n).catch(() => null); soBo++; if (!b2) continue; for (const l of soSanh(a, b2) || []) KQ.push({ ai, co, h, ten: x.ten, chu: x.chu, l });
      }
    }
    await m.c.close(); };
  const viec = []; for (const ai of Object.keys(AI)) if (!ONLY || ONLY.split(',').includes(ai)) viec.push(ai);
  const cho = async (L, n, f) => { const Q = L.slice(); await Promise.all(Array.from({ length: n }, async () => { while (Q.length) await f(Q.shift()); })); };
  await cho(viec, 4, async (ai) => { TRANG.set(ai, process.env.TRANG ? process.env.TRANG.split(',') : await di(ai)); });
  const V = []; for (const ai of viec) for (const co of Object.keys(CO)) if (!COO || COO.split(',').includes(co)) { const T = TRANG.get(ai), k = 14; for (let i = 0; i < T.length; i += k) V.push([ai, co, T.slice(i, i + k)]); }
  await cho(V, 5, ([a, c, t]) => soi(a, c, t));
  await b.close();
  const gop = new Map(); KQ.forEach((k) => { if (BO_QUA.some((q) => q.ten === k.ten && (!q.h || q.h.test(k.h)) && (!q.chu || q.chu.test(k.chu)) && (!q.l || q.l.test(k.l)))) return; const id = k.ten + '|' + (/^nút lệch/.test(k.l) ? k.chu.replace(/\d+/g, '') : k.l.split(':')[0]); const g = gop.get(id) || gop.set(id, { k, o: new Set() }).get(id); g.o.add(`${k.ai}/${k.co} ${k.h || '/'}`); });
  for (const { k, o } of gop.values()) console.log(`LỖI ${k.l}\n    bộ ${k.ten} [${k.chu}]\n    ở ${[...o].slice(0, 5).join(' · ')}${o.size > 5 ? ` và ${o.size - 5} chỗ nữa` : ''}`);
  console.log([...TRANG].map(([a, t]) => `${a} ${t.length} trang`).join(', ') + ` · bấm thử ${soBo} bộ lựa chọn · ${gop.size} loại lỗi`); process.exit(gop.size ? 1 : 0);
})();
