/* Tiện ích dùng chung: escape, icon, linh vật, đọc to (Text-to-Speech) */
window.App = window.App || {};
(function (A) {
  /* Lối vào trang quản trị trên giao diện học viên (bánh răng Quản trị, Sửa trực tiếp): chỉ khi tab này đăng nhập admin (src/js/auth.js, 18/12/2026).
     window.ITTS_HIDE_ADMIN=true (content-data.js) thì tắt hẳn. */
  A.SHOW_ADMIN_LINK = !window.ITTS_HIDE_ADMIN && !!(A.auth && A.auth.isAdmin);
  /* Đoạn chữ đổi theo lựa chọn (vd. giới thiệu VSTEP / APTIS): luôn giữ chiều cao của bản dài nhất để hàng nút bên dưới không xê dịch khi đổi.
     texts là chữ có sẵn trong code (đã an toàn), i là bản đang hiện; các bản kia ẩn, chỉ để giữ chỗ */
  A.keepH = (i, texts) => `<p class="keep-h grid [&>span]:[grid-area:1/1]">${texts.map((t, k) => (k === i ? `<span>${t}</span>` : `<span aria-hidden="true">${t}</span>`)).join('')}</p>`;
  /* Khối đầu trang dùng chung cho mọi trang học viên (docs/10 mục 7): 1 tiêu đề, tối đa 1 dòng mô tả (nội dung thật sự cần thì thêm 1 dòng ghi chú .ph-note), bé nhỏ bên trái, nút phụ (nếu có) bên phải.
     Không nhắc lại tên trang ở nhãn nhỏ phía trên; hướng dẫn phụ đặt ở chỗ dùng (nhãn nút, mẹo lần đầu, tour), không dồn vào đây.
     o: { title, sub (html đã an toàn), eyebrow, mood, lead (html thay cho bé, vd. vòng %), aside (html nút), tour, cls } */
  A.pageHead = (o) => `<section class="card ph${o.cls ? ' ' + o.cls : ''}"${o.tour ? ` data-tour-at="${o.tour}"` : ''}>${o.lead != null ? o.lead : ''}<div class="ph-tx">${o.eyebrow ? `<div class="eyebrow">${o.eyebrow}</div>` : ''}<h2 class="ph-t">${o.title}</h2>${o.sub ? (o.sub.startsWith('<p class="keep-h grid [&>span]:[grid-area:1/1]">') ? o.sub.replace('<p class="keep-h grid [&>span]:[grid-area:1/1]">', '<p class="ph-sub keep-h grid [&>span]:[grid-area:1/1]">') : `<p class="ph-sub">${o.sub}</p>`) : ''}</div>${o.aside ? `<div class="ph-aside">${o.aside}</div>` : ''}</section>`;
  /* Khối mở đầu lớn cho các trang chính của học viên (22/12/2026, docs/10 mục "Ấn tượng"): một câu hoặc một con số thật to, MỘT nút đặc màu, bé to đứng ở mép khối.
     Mỗi trang chỉ một khối. o: { k (dòng nhỏ), t (câu to), s (một dòng phụ), mid (chặng đường, vòng %), cta (html nút chính), more (html lối phụ), mood, say (lời bé), tour, art (html thay bé), cls } . Chữ là html đã an toàn */
  /* Điểm một chữ số lẻ, dấu phẩy: 7, 3,5 */
  A.num1 = (n) => String(Math.round((+n || 0) * 10) / 10).replace('.', ',');
  A.hz = (o) => `<section class="hz${o.cls ? ' ' + o.cls : ''}"${o.tour ? ` data-tour-at="${o.tour}"` : ''}><div class="hz-tx pr-0 pl-9 py-8 flex flex-col justify-center items-start gap-3 min-w-0 max-640:px-4.5 max-640:py-5 max-640:gap-2.5">${o.k ? `<div class="hz-k flex flex-wrap items-center gap-y-2 gap-x-2.5 font-bold text-15 text-acI max-640:pr-22 max-640:text-14">${o.k}</div>` : ''}<h2 class="hz-t [&_small]:[font-size:.62em] [&_small]:font-bold [&_small]:text-ink2">${o.t}</h2>${o.s ? `<p class="hz-s m-0 text-16 text-ink2 max-w-[100ch]">${o.s}</p>` : ''}${o.mid || ''}${o.cta || o.more ? `<div class="hz-a flex flex-wrap items-center gap-3 mt-1.5 max-640:w-full max-640:gap-2">${o.cta || ''}${o.more || ''}</div>` : ''}</div><div class="hz-be"${o.beTour ? ` data-tour-at="${o.beTour}"` : ''}>${o.say ? `<p class="hz-say relative self-center max-w-52.5 -mr-2.5 ml-0 mt-0 mb-15 px-4 py-3 rounded-18 [border-bottom-right-radius:4px] bg-card text-15 leading-[1.45] max-1100:hidden">${o.say}</p>` : ''}${o.art || A.cam(o.mood || 'happy', 180)}</div>${o.wide || ''}</section>`;
  /* Danh sách dài dùng chung (docs/10 mục 20). Hai kiểu:
     - App học viên: nút "Xem thêm" ở cuối, bấm thì các mục tiếp theo nối vào bên dưới (anh 30/12/2026). o.don: khóa UI_TEXT của đơn vị đếm (pgkBai, pgkCau, pgkTu...).
     - Trang quản trị, Cổng Mentor (o.admin): thanh Trước, Sau, vì bảng cần số trang để tra.
     A.pager(id, list, { per, key, admin }) → { rows, html, page, pages }. id: tên danh sách, duy nhất trên trang; key: bộ lọc / ô tìm đang dùng,
     đổi bộ lọc thì về trang 1; admin: nút kiểu trang quản trị; per: số mục mỗi trang (mặc định DISPLAY.perPage / perPageAdmin, sửa ở admin › Cỡ hiển thị).
     Ít hơn hoặc bằng 1 trang thì không hiện thanh chia trang. Nút mang data-pgr="id|trang" (không dùng data-pg: tên đó là của nút chạy tour). Quản trị: A.pagerGo(nút), vẽ lại, rồi A.pagerTop(id). App học viên: A.pagerThem(nút, hàm vẽ lại).
     Vỏ danh sách đặt data-pgl="id" để bấm trang thì cuộn về đầu danh sách nếu đầu danh sách đã trôi khỏi màn hình. Chữ: UI_TEXT.pgPrev, pgNext, pgPage, pgRange; pgMore, pgMoreN, pgMoreAll. */
  const PG = {}, PGK = {}; /* PGK: trang đặt trước khi danh sách vẽ lần đầu, giữ nguyên bộ lọc */
  A.pagerPer = (admin) => { const D = A.DISPLAY || {}, n = Math.round(+(admin ? D.perPageAdmin : D.perPage)); return n >= 3 && n <= 200 ? n : admin ? 15 : 10; };
  A.pagerLuoi = () => { const n = Math.round(+(A.DISPLAY || {}).perGrid); return n >= 4 && n <= 200 ? n : 20; };
  A.pager = (id, list, o = {}) => {
    list = list || []; const per = Math.max(1, +o.per || A.pagerPer(o.admin)), n = list.length, pages = Math.max(1, Math.ceil(n / per));
    const s = PG[id] || (PG[id] = { p: 0, k: o.key }); if (s.k === PGK) s.k = o.key; else if (s.k !== o.key) { s.p = 0; s.k = o.key; }
    s.p = Math.min(Math.max(0, s.p | 0), pages - 1);
    const a = o.admin ? s.p * per : 0, rows = list.slice(a, (s.p + 1) * per);
    if (pages < 2) return { rows, html: '', page: s.p, pages, used: !!s.t };
    const T = A.UI_TEXT || {}, f = (t, v) => A.esc(t).replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m)), I = A.icon;
    if (!o.admin) {
      const het = rows.length >= n, dem = f(het ? T.pgMoreAll || 'Đã hiện hết {n} {k}' : T.pgMoreN || 'Đang hiện {a} trên {n} {k}', { a: rows.length, n, k: A.esc(T[o.don || 'pgkMuc'] || 'mục') });
      return { rows, page: s.p, pages, used: !!s.t, html: `<div class="pgr-them flex flex-col items-center gap-2 pt-4" data-pgt="${A.esc(id)}">${het ? '' : `<button type="button" class="btn b-o pgr-btn min-w-44 justify-center" data-pgr="${A.esc(id)}|${s.p + 1}">${A.esc(T.pgMore || 'Xem thêm')}</button>`}<span class="pgr-p text-14 text-mute [outline:0]" tabindex="-1">${dem}</span></div>` };
    }
    const bc = o.admin ? 'qtr-btn ghost sm' : 'btn b-o btn-sm';
    const btn = (to, dis, inner, lab) => /* lab: nhãn đọc cho trình đọc màn hình */ `<button type="button" class="${bc} pgr-btn" data-pgr="${A.esc(id)}|${to}" data-pgd="${to > s.p ? 1 : -1}" aria-label="${A.esc(lab)}"${dis ? ' disabled' : ''}>${inner}</button>`;
    const prev = o.prev || T.pgPrev || 'Trước', next = o.next || T.pgNext || 'Sau';
    const html = `<nav class="pgr${o.admin ? ' pgr-qtr px-4 py-2.5 [border-top:1px_solid_var(--line)]' : ''}${o.out ? ' pgr-out' : ''}" aria-label="${A.esc(T.pgAria || 'Chia trang')}"><span class="pgr-r">${f(o.rangeT || T.pgRange || '{a}–{b} trong {n}', { a: a + 1, b: a + rows.length, n })}</span><span class="pgr-b">${btn(s.p - 1, !s.p, I.prev(15) + `<span>${A.esc(prev)}</span>`, T.pgPrevAria || 'Trang trước')}<span class="pgr-p">${f(o.pageT || T.pgPage || 'Trang {p}/{n}', { p: s.p + 1, n: pages })}</span>${btn(s.p + 1, s.p >= pages - 1, `<span>${A.esc(next)}</span>` + I.next(15), T.pgNextAria || 'Trang sau')}</span></nav>`;
    return { rows, html, page: s.p, pages, used: !!s.t }; /* used: người dùng đã bấm chuyển trang (vd. giữ khối <details> đang mở) */
  };
  A.pagerGo = (b) => { const v = String((b && b.dataset.pgr) || ''), i = v.lastIndexOf('|'), id = v.slice(0, i); if (PG[id]) { PG[id].p = +v.slice(i + 1) || 0; PG[id].t = 1; } return id; };
  /* App học viên sang trang khác: cất số mục đã mở của trang đang rời; quay lại (lui) thì trả đúng như cũ, vào mới thì danh sách mở từ đầu */
  const PGM = {};
  A.pagerDoi = (tu, den, lui) => {
    if (tu != null) PGM[tu] = Object.fromEntries(Object.entries(PG).map(([k, s]) => [k, { ...s }]));
    Object.keys(PG).forEach((k) => delete PG[k]);
    if (lui && PGM[den]) Object.assign(PG, PGM[den]);
  };
  A.pagerMo = (h) => Object.values(PGM[h] || {}).some((s) => s.p > 0); /* trang h có danh sách đã bấm Xem thêm */
  /* Bấm Xem thêm: nối tiếp bên dưới, màn đứng yên. Con trỏ bàn phím sang mục đầu tiên vừa hiện (nút cũ có thể đã mất), trình đọc màn hình nghe số mục mới */
  A.pagerThem = (b, ve) => {
    const id = A.pagerGo(b), vo = () => [...document.querySelectorAll('[data-pgl]')].find((x) => x.dataset.pgl === id), con = () => { const v = vo(), t = v && v.querySelector(':scope > table > tbody'); return v ? [...(t || v).children] : []; };
    const n = con().length, y = scrollY; ve();
    const giu = () => { if (Math.abs(scrollY - y) > 1) scrollTo(0, y); }; giu(); requestAnimationFrame(giu); /* trình duyệt có thể tự neo theo nút, đẩy màn chạy theo */
    const moi = con()[n], F = 'a[href], button:not([disabled]), input, summary', d = moi && (moi.matches(F) ? moi : moi.querySelector(F)), nut = [...document.querySelectorAll('[data-pgr]')].find((x) => x.dataset.pgr.startsWith(id + '|'));
    const pt = document.querySelector(`[data-pgt="${id}"]`), chu = pt && pt.querySelector('.pgr-p'), toi = d || nut || chu;
    if (toi) toi.focus({ preventScroll: true });
    if (chu) loaDoc(chu.textContent);
  };
  const loaDoc = (t) => { let lr = document.getElementById('pgr-live'); if (!lr) { lr = document.createElement('div'); lr.id = 'pgr-live'; lr.className = 'vh'; lr.setAttribute('aria-live', 'polite'); document.body.appendChild(lr); } lr.textContent = t; };
  A.pagerSet = (id, p) => { (PG[id] = PG[id] || { p: 0, k: PGK }).p = p; };
  /* Sau khi vẽ trang mới: đầu danh sách đã trôi lên khỏi màn hình (thanh chia trang ở cuối) thì cuộn về đầu danh sách, nằm ngay dưới thanh trên cùng */
  A.pagerTop = (id, dir) => {
    /* Giữ tiêu điểm bàn phím trên nút cùng chiều (hết trang thì nút còn lại) và báo trang mới cho trình đọc màn hình */
    const B = [...document.querySelectorAll('[data-pgr]')].filter((x) => x.dataset.pgr.slice(0, x.dataset.pgr.lastIndexOf('|')) === id), fb = B.find((x) => x.dataset.pgd === String(dir) && !x.disabled) || B.find((x) => !x.disabled);
    if (fb) { fb.focus({ preventScroll: true }); const pp = fb.parentElement.querySelector('.pgr-p'); if (pp) loaDoc(pp.textContent); }
    let el = [...document.querySelectorAll('[data-pgl]')].find((x) => x.dataset.pgl === id); if (!el) return;
    const pv = el.previousElementSibling; if (pv && pv.matches('h2, .qtr-h2, .sec-h, .qtr-chips, .filters, .ws-f')) el = pv; /* kèm tiêu đề / hàng lọc ngay trên danh sách */
    const bar = document.querySelector('.topbar, .qtr-top'), off = (bar && getComputedStyle(bar).position !== 'static' ? bar.getBoundingClientRect().bottom : 0) + 12;
    const t = el.getBoundingClientRect().top; if (t < off) scrollTo({ top: Math.max(0, scrollY + t - off), behavior: 'auto' });
  };
  /* Dãy số hoạt động gọn MỘT dòng (docs/10 mục 26). Khung [data-sqfit="khóa"] chứa các nút [data-sqi] (nút đang làm có aria-current="step")
     và hai nút "…" [data-sqmv="-1"|"1"]. Đo bề ngang khung cha, chỉ hiện số vừa một dòng; gần tới mép thì trượt từng số (hiện số kế, ẩn số đã qua).
     Bấm "…" lật sang nhóm số trước/sau. Dải màu .sq-strip bên dưới (nếu có) hiện khi có số bị ẩn để vẫn thấy đúng/sai cả phần. */
  /* Kết quả đang ghi nhận của một phần buổi học. Đang "Làm lại cả phần" thì kết quả cũ cất ở ps.top và vẫn là kết quả ghi nhận
     cho mở khóa phần sau, tiến độ buổi/khóa, trang Tiến độ; làm xong lượt mới học viên chọn dùng kết quả nào (docs/10 mục 27). */
  /* Phần đã làm ít nhất một câu, kể cả bài nhiều câu mới làm dở (chưa có ps.res) */
  A.phanCoBai = (ps) => !!ps && (Object.keys(A.bestRes(ps)).length > 0 || Object.keys(ps.qn || {}).length > 0);
  A.bestRes = (ps) => (!ps ? {} : (A.rsMig(ps), ps.top || ps.res || {}));
  /* Chấm từng phần (docs/02): hoạt động chưa đúng hết cất số ý đúng ở ps.pt[gi] = [đúng, tổng ý] (lần cũ khi đang làm lại: ps.topPt); ps.res vẫn chỉ đúng / sai.
     bestPt = phần điểm từng phần của kết quả đang ghi nhận. ptOf = điểm một hoạt động 0..1. resPts = tổng điểm một phần. ptTxt = in ra: bỏ số lẻ thừa, làm tròn xuống, dấu phẩy.
     Tắt công tắc (RULES.partial) thì điểm lẻ đã cất không được cộng, bật lại thì có lại. */
  A.bestPt = (ps) => (!ps ? {} : (A.rsMig(ps), (ps.top ? ps.topPt : ps.pt) || {}));
  A.ptOf = (r, p) => (r === true ? 1 : r === false && p && p[1] > 0 && A.rule('partial') !== false ? Math.min(1, p[0] / p[1]) : 0);
  A.ptSum = (res, pt) => Object.keys(res || {}).reduce((t, k) => t + A.ptOf(res[k], (pt || {})[k]), 0);
  A.resPts = (ps) => A.ptSum(A.bestRes(ps), A.bestPt(ps));
  A.ptTxt = (x) => String(Math.floor(x * 10 + 1e-6) / 10).replace('.', ',');
  /* Câu tự chấm (thẻ từ, nói, viết, bài giảng không câu hỏi): làm xong là qua, nhưng không tính vào số câu đúng, % đúng, danh hiệu */
  A.selfMark = (q) => !!q && (['cards', 'speak', 'write', 'mw', 'pic', 'rd'].includes(q.kind) || (q.kind === 'passage' && !A.qCount(q)));
  /* Câu không chấm điểm của một phần, để số câu ở đầu phần, dãy ô khớp với "đúng a/b câu" (docs/10 mục 60): { n: mấy câu, k: mấy câu chấm điểm, ds: [[tên loại, số câu], ...] }.
     n + k luôn bằng số ô trên dãy số. Câu nói đọc máy không nghe được (ps.sf) cũng là câu không chấm. Bài video không tính: một video là một ô nhưng có nhiều câu hỏi */
  A.khongCham = (p, ps, now) => {
    const sf = (ps && (!now && ps.top ? ps.topSf : ps.sf)) || {}, T = {}, o = { n: 0, k: 0, ds: [] }; if (p.pages.some((q) => q.kind === 'tvideo')) return o;
    p.pages.forEach((q, gi) => {
      if (!A.selfMark(q) && !sf[gi]) { o.k += A.soMan(q); return; }
      if (A.gopGiang(p, gi)) return; /* bài giảng nằm chung màn với câu sau nó */
      const k = q.kind === 'cards' ? 'kcThe' : q.kind === 'write' || q.kind === 'mw' ? 'kcViet' : q.kind === 'passage' ? 'kcGiang' : 'kcNoi'; o.n++; T[k] = (T[k] || 0) + 1;
    });
    if (o.k) ['kcThe', 'kcNoi', 'kcViet', 'kcGiang'].forEach((k) => { if (T[k]) o.ds.push([A.uiTx(k), T[k]]); }); else o.n = 0; /* cả phần không có câu chấm điểm: không ghi "đúng a/b" nên không cần giải thích */
    return o;
  };
  /* Màn học luôn 1 câu mỗi màn (docs/10 mục 57): hoạt động nhiều câu (bài đọc, bài nghe và các câu của nó) đi thành từng màn. soMan = số màn, manXong = số màn đã làm của một phần */
  A.nhieuCau = (q) => !!q && q.kind === 'passage' && A.qCount(q) > 1;
  /* Các câu nghe chung một đoạn (audio đặt ở bài mẹ): màn học để chung một màn, một nút Kiểm tra (docs/10 mục 57) */
  A.gomNghe = (q) => A.nhieuCau(q) && !!q.audio;
  /* Lý thuyết nằm cạnh ô viết, ô nói (docs/10 mục 64): câu viết, nói, tự luận hiện kèm bài giảng gần nhất đứng trước nó trong phần (kemGiang: thứ tự hoạt động của bài giảng, -1 là không có).
     Bài giảng đứng ngay trước câu đó thì gộp hẳn vào màn của câu (gopGiang), không chiếm một số riêng; có file nghe thì vẫn giữ màn riêng để nghe */
  const KEM = ['write', 'mw', 'open', 'speak'], giang = (q) => q.kind === 'passage' && !A.qCount(q), coKem = (p) => A.rule('kemGiang') !== false && !(A.lessonIsTest && A.lessonIsTest(p));
  /* Câu tự luận có đoạn nghe thì không kèm (nhìn bài giảng là ra đáp án). Giữa bài giảng và câu này có một bài đọc, bài nghe khác thì bài giảng đó không còn đúng chuyện: không kèm */
  const canKem = (q) => !!q && KEM.includes(q.kind) && !(q.kind === 'open' && q.audio), baiKhac = (q) => q.kind === 'passage' && A.qCount(q) > 0 && (!!q.audio || (q.text || []).some((t) => String(t || '').trim()));
  A.kemGiang = (p, gi) => { const P = p.pages; if (!canKem(P[gi]) || !coKem(p)) return -1; let i = gi - 1; while (i >= 0 && !giang(P[i])) { if (baiKhac(P[i])) return -1; i--; } return i; };
  A.gopGiang = (p, gi) => { const q = p.pages[gi], k = p.pages[gi + 1]; return !!q && canKem(k) && giang(q) && !q.audio && coKem(p); };
  A.soMan = (q, p) => (A.nhieuCau(q) ? A.qCount(q) : p && A.gopGiang(p, p.pages.indexOf(q)) ? 0 : 1);
  A.manXong = (p, ps) => p.pages.reduce((t, q, gi) => { const top = ps && ps.top, r = A.bestRes(ps)[gi], n = A.soMan(q, p), z = ps && (top ? ps.topQn : ps.qn), b = ps && (top ? ps.topQb : ps.qb); return t + (!n || (r == null && !(n > 1 && z && z[gi])) ? 0 : n > 1 ? n - ((b || {})[gi] || []).length : 1); }, 0);
  /* Số thứ tự màn (câu) trong phần, đếm từ 1: số học viên thấy trên dãy ô */
  A.sttMan = (p, gi, i) => p.pages.slice(0, gi).reduce((t, q) => t + A.soMan(q, p), 0) + (i || 0) + 1;
  /* Số câu trong một hoạt động; nq: nội dung chưa tải về (scripts/chia-goi.js) */
  A.qCount = (q) => (q.kind === 'tvideo' ? A.tvCount(q) : q.kind !== 'passage' ? 1 : (q.qs && q.qs.length) || q.nq || 0); /* chưa tải: qs rỗng, nq vẫn có */
  /* Bài giảng video: số lần dừng hỏi trên mạch chính (trả lời đúng hết). Cùng đường đi với main() của views/tvideo.js, để ở đây vì Trang chủ, Lộ trình đếm câu khi chưa tải trình phát */
  A.tvCount = (q) => {
    const S = Array.isArray(q.segs) ? q.segs : null, seen = new Set(); if (!S) return q.nq || 1;
    let i = S.length ? 0 : -1, n = 0;
    while (i >= 0 && !seen.has(i)) { const g = S[i], k = g.ask, o = !k ? null : k.kind === 'mc' || k.kind === 'tn' ? k.a : k.kind === 'tf' ? (k.a ? 0 : 1) : null, t = (k && ((o != null && (g.goBy || [])[o]) || g.goOk)) || g.next || ''; seen.add(i); if (k) n++; const x = t ? S.findIndex((y) => y.id === t) : -1; i = t === '@het' || t === '@lai' ? -1 : x >= 0 ? x : i + 1 < S.length ? i + 1 : -1; }
    return n || 1;
  };
  /* [câu đúng, tổng câu] đã ghi của một hoạt động. Bài video cho bấm nhanh: câu bị nhảy qua vẫn nằm trong tổng, không thì xem 10 câu mà trả lời 1 lại ghi "đúng 1/1" */
  A.qnOf = (q, z) => (z && q && q.kind === 'tvideo' && q.fast ? [z[0], Math.max(z[1], A.qCount(q))] : z);
  /* Ảnh thẻ từ không tải được (mất mạng, máy chủ ảnh nghẽn): bỏ khung ảnh, chữ vẫn học được. Nhớ địa chỉ hỏng để lần vẽ lại không nháy */
  const HONG = new Set();
  document.addEventListener('error', (e) => { const m = e.target; if (!m || m.tagName !== 'IMG') return; const bi = m.closest('.pic-img'); if (bi && !bi.querySelector('.pic-loi')) { /* tranh của câu hỏi không tải được: nói ra và cho tải lại, không để trống */ m.hidden = true; bi.insertAdjacentHTML('beforeend', `<p class="pic-loi muted">${A.esc(A.uiTx('picLoi'))} <button type="button" class="b-link" data-pictai>${A.esc(A.uiTx('picTai'))}</button></p>`); return; } if (!m.closest('.fc-pic')) return; HONG.add(m.getAttribute('src')); const c = m.closest('.fc'); if (c) c.classList.add('no-pic'); }, true);
  A.picBad = (u) => HONG.has(u);
  /* Kết quả một phần đếm theo CÂU, một cách tính cho mọi màn: { ok, n: câu đúng / câu có chấm đã làm, pt: điểm lẻ của câu đúng một phần, some: số câu đúng một phần, todo: hoạt động chưa làm, done, total: hoạt động }.
     ps.qn[gi] = [câu đúng, tổng câu] ghi lúc kiểm tra (next/man/bai-hoc/may.ts); bài làm trước 22/12/2026 không có thì suy từ ps.res, ps.pt. now: tính lượt đang làm thay cho kết quả đang ghi nhận */
  A.partTally = (p, ps, now) => {
    const top = ps && !now && ps.top, res = !ps ? {} : now ? ps.res || {} : A.bestRes(ps), pt = !ps ? {} : now ? ps.pt || {} : A.bestPt(ps), qn = (ps && (top ? ps.topQn : ps.qn)) || {}, sf = (ps && (top ? ps.topSf : ps.sf)) || {};
    const qb = (ps && (top ? ps.topQb : ps.qb)) || {}, t = { ok: 0, n: 0, skip: 0, pt: 0, some: 0, todo: 0, done: 0, total: p.pages.length };
    p.pages.forEach((q, gi) => {
      const r = res[gi]; if (r == null) { t.todo++; if (qn[gi] && !A.selfMark(q)) { t.ok += qn[gi][0]; t.n += qn[gi][1] - (qb[gi] || []).length; } /* đang làm dở bài nhiều câu: tính các câu đã làm */ return; } t.done++; if (A.selfMark(q) || sf[gi]) return;
      const z = A.qnOf(q, qn[gi]), n = z ? z[1] : A.qCount(q), f = A.ptOf(r, pt[gi]), ok = z ? z[0] : r === true ? n : n > 1 ? Math.floor(f * n + 1e-6) : 0;
      t.n += n; t.ok += ok; t.skip += (qb[gi] || []).length + (z ? n - qn[gi][1] : 0); if (n === 1 && !ok && f > 0) { t.some++; t.pt += f; }
    });
    return t;
  };
  /* Hoạt động còn phải làm: chưa làm, hoặc đã chấm mà hơn nửa số câu để trống. Trang chủ, việc hôm nay, Lộ trình và nút Học tiếp cùng dùng cách tính này */
  A.pgLeft = (ps, gi) => { if (A.bestRes(ps)[gi] == null) return true; const top = ps.top, z = ((top ? ps.topQn : ps.qn) || {})[gi], b = ((top ? ps.topQb : ps.qb) || {})[gi]; return !!(z && b && b.length * 2 > z[1]); };
  A.partFull = (p, ps) => p.pages.every((q, gi) => !A.pgLeft(ps, gi));
  /* Phần luyện thêm (them: 1 trong dữ liệu phần, luôn nằm cuối bài): học thêm khi có thời gian, không tính vào mốc mở bài sau. Trả về số phần chính */
  A.soChinh = (s) => { const i = s.parts.findIndex((p) => p.them); return i > 0 ? i : s.parts.length; };
  /* Phần học tiếp của một buổi: phần đang mở nếu còn việc, không thì phần kế còn việc, rồi mới quay lại phần trước đó. -1 = đã làm hết các phần */
  A.sesAt = (s) => { const L = A.store.get().lessons[s.id] || {}, P = L.parts || {}, N = s.parts.length, at = L.redoN && L.back ? L.back[0] : +L.part || 0, st = at >= N ? 0 : at; for (let k = 0; k < N; k++) { const i = (st + k) % N; if (s.parts[i].pages.length && !A.partFull(s.parts[i], P[i])) return i; } return -1; };
  /* Tên loại phần hiện cạnh số phần. Phần đặt tên chung "Luyện tập" thì gọi theo việc chiếm nhiều nhất trong phần; không rõ thì bỏ trống */
  A.partType = (p) => {
    if (!p || !/^luyện tập$/i.test(String(p.name || '').trim())) return (p && p.name) || '';
    if (A.lessonIsEntry(p)) return 'Kiểm tra';
    const c = {}; (p.pages || []).forEach((q) => { const k = q.kind === 'cards' ? 'Từ vựng' : ['speak', 'pic', 'ar', 'rd'].includes(q.kind) ? 'Nói' : ['write', 'mw'].includes(q.kind) ? 'Viết' : q.audio || q.kind === 'dialogue' ? 'Nghe' : q.kind === 'theory' || q.plain ? 'Bài giảng' : q.kind === 'passage' && (q.text || []).some((t) => String(t || '').trim()) ? 'Đọc' : ''; if (k) c[k] = (c[k] || 0) + Math.max(1, A.selfMark(q) ? 1 : A.qCount(q)); });
    const top = Object.keys(c).sort((a, b) => c[b] - c[a])[0]; return top && c[top] * 2 >= (p.pages || []).reduce((t, q) => t + Math.max(1, A.selfMark(q) ? 1 : A.qCount(q)), 0) ? top : '';
  };
  /* Khung quanh nút chỉ hiện khi đi bằng bàn phím (app.css: html.by-ptr) */
  { const H = document.documentElement; addEventListener('pointerdown', () => H.classList.add('by-ptr'), true); addEventListener('keydown', (e) => { if (/^(Tab|Arrow\w+|Enter|Escape|Home|End| )$/.test(e.key)) H.classList.remove('by-ptr'); }, true); }
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-pictai]'); if (!b) return; const h = b.closest('.pic-img'), m = h.querySelector('img'), u = m.getAttribute('src'); b.closest('.pic-loi').remove(); m.hidden = false; m.removeAttribute('src'); m.loading = 'eager'; m.src = u; });
  /* Hộp hỏi khi còn câu trống, dùng chung cho buổi học và đề luyện: trả true nếu vẫn chấm, nộp */
  A.hoiTrong = (ds, ok) => A.dialog({ title: A.esc(A.uiTx('lsTrongT', { n: ds.length })), html: `<p class="muted">${A.esc(A.uiTx('lsTrongX', { ds: ds.length > 12 ? ds.slice(0, 12).join(', ') + '…' : ds.join(', ') }).replace('….', '…'))}</p>`, ok: A.esc(A.uiTx('lsTrongNo')), cancel: A.esc(ok), cancelV: 'cham', cls: 'dlg-dam' }).then((v) => v === 'cham');
  /* Hộp hỏi trước khi nộp phần Viết, Nói của đề thi thử: thieu = các dòng còn thiếu; trả true nếu vẫn nộp */
  A.hoiNop = (ten, thieu) => A.dialog({ title: A.esc(A.uiTx('nopT', { ten })), html: `<p class="muted">${thieu.concat(A.uiTx('nopX')).map(A.esc).join('<br>')}</p>`, ok: A.esc(A.uiTx('nopNo')), cancel: A.esc(A.uiTx('lsTrongNop')), cancelV: 'nop', cls: 'dlg-dam' }).then((v) => v === 'nop');
  A.lessonIsEntry = (p) => !!p && /kiểm tra đầu (vào|khóa|khoá)/i.test((p.name || '') + ' ' + (p.title || '')); /* khóa / khoá: hai kiểu bỏ dấu cùng có trong dữ liệu */
  /* Khóa chặng ngay dưới, cùng kỳ thi (gợi ý khi bài kiểm tra đầu khóa đúng chưa tới nửa) */
  A.lowerCourse = (cid) => { const LV = ['A1', 'A2', 'B1', 'B2', 'C1'], c = A.findCourse(cid), lv = (x) => LV.indexOf(String(x.target || '').slice(0, 2)); return (c && (A.COURSES || []).filter((x) => x.exam === c.exam && !x.altOf && lv(x) >= 0 && lv(x) < lv(c) && !/ct$|ft$/.test(x.id)).sort((a, b) => lv(b) - lv(a))[0]) || null; };
  /* % đúng theo câu, làm tròn xuống để không ghi 100% khi còn câu sai */
  A.tallyPct = (t) => (t.n ? Math.floor((t.ok + t.pt) / t.n * 100 + 1e-6) : null);
  /* Dữ liệu từ bản trước 17/12/2026 (ps.top không có cờ rsV, khi đó tự giữ điểm cao nhất): đã làm xong lượt mới thì giữ lần tốt hơn và bỏ ps.top;
     đang làm lại dở thì coi là lượt làm lại theo cách mới (kết quả cũ vẫn ghi nhận, làm xong chọn). Chạy một lần, lưu cùng lần ghi kế tiếp. */
  A.rsMig = (ps) => {
    if (!ps || !ps.top || ps.rsV) return;
    const c = (x) => Object.values(x || {}).filter((v) => v === true).length;
    if (!ps.done) { ps.rsV = 2; return; }
    if (c(ps.top) > c(ps.res)) { ps.res = ps.top; ps.done = !!ps.topDone || ps.done; }
    delete ps.top; delete ps.topDone; delete ps.topQi; delete ps.topQn; delete ps.topQw; delete ps.topQb; delete ps.topSf;
  };
  const SQW = {};
  let sqRO = null, sqObs = null;
  A.sqFit = (root, mv) => {
    if (!sqRO && window.ResizeObserver) sqRO = new ResizeObserver((es) => es.forEach((e) => { if (e.target.isConnected) A.sqFit(e.target); }));
    (root || document).querySelectorAll('[data-sqfit]').forEach((box) => {
      const wrap = box.parentNode;
      if (sqRO && sqObs !== wrap) { if (sqObs) sqRO.unobserve(sqObs); sqObs = wrap; sqRO.observe(wrap); } /* chỉ theo dõi khung đang hiện, khung cũ bị vẽ đè thì thôi */
      const had = document.activeElement, key = box.dataset.sqfit, its = [...box.querySelectorAll('[data-sqi]')], T = its.length;
      const lm = box.querySelector('[data-sqmv="-1"]'), rm = box.querySelector('[data-sqmv="1"]'), strip = wrap.querySelector('.sq-strip');
      if (!T || !lm || !rm) return;
      /* Đo bằng ô số đầu (tạm hiện nếu đang ẩn); hai nút … chỉ gán hidden một lần ở cuối để không mất ô chọn bàn phím */
      const f0 = its[0].hidden; its[0].hidden = false;
      const gap = parseFloat(getComputedStyle(box).columnGap) || 0, bw = its[0].offsetWidth || 32;
      its[0].hidden = f0;
      const K = Math.max(3, Math.floor((wrap.clientWidth + gap) / (bw + gap)));
      const ci = its.findIndex((b) => b.getAttribute('aria-current') === 'step'), cur = ci < 0 ? T - 1 : ci; /* màn cuối phần: coi như đang ở số cuối */
      let a = 0, z = T;
      const st = SQW[key] || (SQW[key] = { s: 0, cur: -1 });
      if (T > K) {
        const n = Math.max(1, K - 2), m = n >= 7 ? 2 : n >= 3 ? 1 : 0; /* dãy chỉ đủ chỗ 1, 2 số: không chừa mép, kẻo ẩn luôn số đang làm */
        let s = st.s;
        if (mv) s += mv * Math.max(1, n - 1);
        else if (cur !== st.cur || cur < s || cur >= s + n) { if (cur > s + n - 1 - m) s = cur - (n - 1 - m); if (cur < s + m) s = cur - m; } /* chỉ kéo về số đang làm khi số đó đổi: tự lật bằng … thì giữ nguyên */
        s = Math.max(0, Math.min(T - n, s));
        a = s; z = s + n;
        if (a <= 1) { a = 0; z = K - 1; } else if (z >= T - 1) { z = T; a = T - (K - 1); } /* nút … chỉ che đúng một số thì hiện thẳng số đó */
        st.s = s;
      }
      st.cur = cur;
      its.forEach((b, i) => { const h = i < a || i >= z; if (b.hidden !== h) b.hidden = h; });
      const U = A.UI_TEXT || {}, more = (el, h, cnt) => { el.hidden = h; if (!h) el.title = (cnt > 0 ? (U.sqPrevAria || 'Hiện các hoạt động trước') : (U.sqNextAria || 'Hiện các hoạt động sau')) + ' (' + Math.abs(cnt) + ')'; };
      more(lm, a === 0, a); more(rm, z >= T, -(T - z));
      if (strip) strip.hidden = a === 0 && z >= T;
      const sum = wrap.querySelector('.sq-sum');
      if (sum) sum.textContent = a === 0 && z >= T ? '' : (U.sqShown || 'Đang hiện hoạt động {a}–{b} trong {n}').replace('{a}', a + 1).replace('{b}', z).replace('{n}', T);
      if (mv && had && box.contains(had) && had.hidden) (mv > 0 ? its[a] : its[z - 1]).focus(); /* nút … vừa bấm đã ẩn (tới đầu/cuối dãy): đưa ô chọn sang số gần nhất */
    });
  };
  A.esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* File nghe, ảnh của đề lấy từ OLMS ghi gọn là "~/tên file". Địa chỉ kho nằm ở MỘT chỗ: UI_TEXT.deGoc (admin › Chữ trên app); chuyển kho sang nơi khác thì chỉ đổi ô đó */
  A.TEP0 = 'https://olms.ieltsthetutors.edu.vn/api/media/file/';
  A.tep = (p) => { if (typeof p !== 'string' || !/^~\//.test(p)) return p; const u = String((A.UI_TEXT || {}).deGoc || '').trim(); return (/^https:\/\//.test(u) ? u.replace(/\/*$/, '/') : A.TEP0) + encodeURIComponent(p.slice(2)); };
  /* Giữ nguyên một khối các dải số như “4.0–5.5”, “A1–A2” để không bị ngắt dòng giữa chừng */
  A.escNw = (t) => A.esc(t).replace(/(\S+[–-]\S+)/g, '<span class="nw">$1</span>');
  /* Link gõ tay hay bị cắt (…%E1%BA) không làm app dừng */
  A.decURI = (s) => { try { return decodeURIComponent(s); } catch (e) { return s; } };
  A.norm = (x) => (A.qt ? A.qt.norm(x) : String(x).trim().toLowerCase().replace(/[’']/g, "'").replace(/[.?!,]/g, '').replace(/\s+/g, ' ')); /* một cách so chữ cho mọi chỗ */
  A.fmt = (n) => Math.floor(n / 60) + ':' + String(Math.max(0, n) % 60).padStart(2, '0');
  A.words = (t) => (String(t).trim().match(/[A-Za-zÀ-ỹ0-9’'-]+/g) || []).length;
  /* Ngày theo giờ máy của học viên (không dùng giờ UTC, kẻo ở Việt Nam 0h–7h sáng vẫn bị tính là hôm trước) */
  A.dayKey = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  A.today = () => A.dayKey(new Date());

  /* Màu biểu tượng một mục menu theo tên icon (DISPLAY.navMau, sửa ở admin › Cỡ hiển thị). Mục chỉ có ở menu khách, bảng Thêm thì mượn màu của mục không đứng cùng chỗ. Không có màu: trả '' và icon theo màu chữ */
  const MUON = { pen: 'home', check: 'home', help: 'guide', sparkle: 'home', play: 'timer', wallet: 'chart', cap: 'reg', chat: 'reg', phone: 'flag' };
  A.mauMuc = (ic) => { const m = ((A.DISPLAY || {}).navMau || {})[MUON[ic] || ic]; return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(m || '') ? m : ''; };
  /* Ba màu ô đang chọn ở form tư vấn (DISPLAY.tvMau); thiếu hay sai mã màu thì dùng màu trong app.css */
  A.applyTvMau = () => { const M = (A.DISPLAY || {}).tvMau || {}, st = document.documentElement.style; [['--tvM', M.mucTieu], ['--tvD', M.trinhDo], ['--tvG', M.thoiGian], ['--tvL', M.loTrinh]].forEach(([k, v]) => { if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v || '')) st.setProperty(k, v); else st.removeProperty(k); }); };
  /* Ngày trong tuần đang chọn: mỗi ngày một màu sáng (DISPLAY.ngayMau, sửa ở admin › Cỡ hiển thị). d: 0 là Chủ nhật. Chữ tối hay trắng tùy màu nào đọc rõ hơn. Thiếu hay sai mã màu: undefined, ô theo màu đỏ chung */
  A.mauNgay = (d) => { const m = ((A.DISPLAY || {}).ngayMau || {})[d ? 't' + (d + 1) : 'cn']; if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(m || '')) return undefined;
    const h = m.length === 4 ? m.replace(/[0-9a-f]/gi, '$&$&') : m, [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return { backgroundColor: m, color: 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.19 ? '#16181D' : '#fff' }; };
  /* Menu trang quản trị, Cổng Mentor (DISPLAY.navMauQt) */
  A.mauMucQt = (ic) => { const m = ((A.DISPLAY || {}).navMauQt || {})[ic]; return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(m || '') ? m : ''; };
  /* Hình của từng kỳ thi ở menu trái; màu: DISPLAY.navMau.vstep, aptis, toeic. Kỳ thi thêm sau dùng hình chung */
  A.kyHinh = (e) => ({ VSTEP: 'award', APTIS: 'cap', TOEIC: 'bank' }[e] || 'layers');
  /* Cỡ hiển thị trên máy tính (admin: Cài đặt › Cỡ hiển thị, A.DISPLAY.uiZoom, mặc định 90%): thu cả giao diện như khi thu nhỏ trình duyệt,
     bằng CSS zoom trên thẻ html. Chỉ áp khi màn rộng từ 1024px; điện thoại, máy tính bảng dọc giữ 100%.
     Dưới zoom, trình duyệt đo theo 2 hệ: getBoundingClientRect, scrollY, innerWidth/innerHeight, clientX là điểm ảnh màn hình;
     còn giá trị ghi vào style (left, top, width…), offsetWidth/Height, scrollTop của khung cuộn bên trong là điểm ảnh của trang (đã nhân zoom).
     Đổi qua lại bằng A.zf(): px trang = px màn hình / A.zf(). Đơn vị vh/vw trong CSS cũng bị nhân zoom, nên CSS dùng calc(100vh * var(--vf, 1)).
     A.zf() đo thật (không suy từ cài đặt) để trình duyệt cũ không nhân zoom vào getBoundingClientRect vẫn đúng (khi đó trả 1). */
  const DESK = typeof matchMedia === 'function' ? matchMedia('(min-width: 1024px)') : null;
  let zf = 1;
  A.zf = () => zf;
  /* Trình duyệt đã tự thu nhỏ (Ctrl/Cmd -) thì app bớt phần thu của mình để chữ không bị nhỏ chồng hai lần.
     Trình duyệt không báo thẳng mức zoom: khi thu nhỏ, bề ngang trang (innerWidth, px CSS) lớn hơn bề ngang cửa sổ (outerWidth),
     nên outerWidth / innerWidth ≈ mức zoom (0,9 khi thu 90%). Ở 100% hoặc phóng to thì tỉ số ≥ 1, không đổi gì.
     Firefox báo cả hai theo px CSS nên tỉ số luôn ≈ 1: ở đó app giữ cỡ như cài đặt. */
  A.browserZoom = () => { const o = window.outerWidth, i = window.innerWidth; if (!o || !i) return 1; const r = o / i; return r < 0.97 && r > 0.2 ? r : 1; };
  /* Màn hình rộng (anh duyệt 28/12/2026, docs/10 mục 63): cả giao diện phóng theo cửa sổ, màn nào cũng đầy như trên laptop, không chừa hai bên trống.
     Lấy cửa sổ 1680 × 860 px trang làm chuẩn, chiều nào chật hơn thì theo chiều đó; nhỏ hơn chuẩn thì giữ cỡ đặt trong admin (từ 90 tới 100 thì màn rộng phóng như nhau). Tắt ở admin › Cỡ hiển thị (DISPLAY.uiFill).
     Trình duyệt thu nhỏ thì app vẫn đầy như cũ; người dùng phóng to (Ctrl/Cmd +) thì chữ vẫn to lên thật. Trang quản trị, Cổng Mentor phóng cùng.
     Khung bên của trình duyệt cũng làm trang hẹp hơn cửa sổ nhưng không làm trang thấp đi: không tính là phóng to. Đổi công thức thì đổi cả màn chờ của khách (scripts/trang-goi.js). */
  A.rongZoom = (ui) => {
    if ((A.DISPLAY || {}).uiFill === false) return 0;
    /* Phóng to thật thì phần cửa sổ ngoài trang (thanh địa chỉ, tab) tính ra khoảng 60px trở lên, toàn màn hình thì đúng 0. Firefox không báo tỉ số này: ở đó phải phóng quá mức app đang phóng thì chữ mới to thêm */
    const r = innerWidth ? outerWidth / innerWidth : 1, thanh = outerHeight - innerHeight * r, to = r > 1.03 && (thanh >= 60 || Math.abs(thanh) <= 4) ? r : 1;
    return Math.min(2, Math.round(Math.min((innerWidth * to) / 1680, (innerHeight * to) / 860) * (ui < 0.9 ? ui / 0.9 : Math.max(1, ui)) * 100) / 100);
  };
  let goc = '';
  A.applyUiZoom = () => {
    const de = document.documentElement; if (!de) return;
    const ui = Math.max(70, Math.min(110, Number((A.DISPLAY || {}).uiZoom) || 100)) / 100, bz = A.browserZoom();
    /* Mục tiêu: cỡ thật trên màn = cỡ đặt trong admin (100%). Trình duyệt đã thu sẵn bao nhiêu thì app thu bớt bấy nhiêu, không bao giờ phóng to hơn 100% */
    const nen = DESK && DESK.matches ? (ui < 1 ? Math.round(Math.min(1, ui / bz) * 100) / 100 : ui) : 1, k = A.coK ? A.coK() : 1 /* cỡ chữ người dùng tự chọn: co-chu.js */, want = Math.round((DESK && DESK.matches ? Math.max(nen, A.rongZoom(ui)) : 1) * k * 100) / 100;
    goc = String(nen);
    /* Các màn phải trọn một khung hình (trang khách, Tư vấn: docs/10 mục 71, 75) và menu trái: cỡ sẵn từ 90 lên 100 (31/12/2026) làm laptop hụt 10% chiều cao.
       --vk thu riêng nội dung các màn đó về mức vừa khung, --vs thu nhẹ menu khi chỉ thiếu một chút là đủ chỗ cho thẻ Tiếp tục học. Người dùng kéo cỡ chữ lớn thì cả hai vẫn lớn theo */
    const to = DESK && DESK.matches, vk0 = to && ui > 0.9 && ui <= 1 ? Math.min(1, Math.max(0.9, Math.min(1, 0.9 / bz), A.rongZoom(1)) / Math.max(nen, A.rongZoom(ui))) : 1, vk = vk0 - (1 - vk0) * 0.15 /* thanh trên cũng cao thêm vài px */, cao0 = innerHeight / want, vs = !to ? 1 : cao0 < 785 && cao0 / vk0 >= 785 ? cao0 / 785 : A.coK() > 1 && cao0 < 610 ? Math.max(0.8, cao0 / 610) /* chữ lớn trên laptop thấp: menu lớn ít hơn một chút để không mục nào rơi khỏi màn */ : 1;
    /* Menu trái theo chiều cao thật của trang: dưới 1000px (vua) các mục sát lại, dưới 960 (thap) thẻ Tiếp tục học gọn lại, dưới 840 (lun) gọn thêm một nấc, dưới 785 (het) mới ẩn thẻ vì menu phải cuộn. Nấc sau gồm cả nấc trước: CSS dùng [data-cao~=thap] */
    const cao = Math.round(cao0 / vs), muc = cao > 1000 ? '' : 'vua' + (cao < 960 ? ' thap' : '') + (cao < 840 ? ' lun' : '') + (cao < 785 ? ' het' : ''); if (muc) de.dataset.cao = muc; else delete de.dataset.cao;
    if (String(want) !== (de.style.zoom || '1')) de.style.zoom = want === 1 ? '' : String(want);
    if (A.coMedia) A.coMedia();
    /* Đo lại: hộp 1000px trang hiện ra bao nhiêu px màn hình; 100vh hiện ra bao nhiêu so với cao màn hình */
    const p = document.createElement('div'); p.style.cssText = 'position:fixed;left:0;top:0;width:1000px;height:100vh;visibility:hidden;pointer-events:none';
    (document.body || de).appendChild(p); const r = p.getBoundingClientRect(); p.remove();
    zf = r.width ? Math.round(r.width) / 1000 : 1;
    const vf = r.height && innerHeight ? innerHeight / r.height : 1;
    de.style.setProperty('--vf', Math.abs(vf - 1) < 0.002 ? '1' : vf.toFixed(4));
    [['--vk', vk], ['--vfk', vf / vk], ['--vs', vs], ['--vfs', vf / vs]].forEach(([t, x]) => de.style.setProperty(t, x.toFixed(4)));
  };
  /* Đổi mức zoom trình duyệt thì cửa sổ báo resize: tính lại */
  let rzT = 0; let gocCu = null; window.addEventListener('resize', () => { if (gocCu === null) gocCu = goc; A.applyUiZoom(); /* áp ngay: các chỗ khác nghe resize sau đó đo đúng cỡ mới */ clearTimeout(rzT); rzT = setTimeout(() => { const before = gocCu; gocCu = null; if (goc !== before /* kéo cửa sổ rộng hẹp chỉ đổi cỡ, không vẽ lại trang */ && A.reroute && !window.ITTS_ADMIN) A.reroute(); }, 150); });
  if (DESK) { const re = () => A.applyUiZoom(); if (DESK.addEventListener) DESK.addEventListener('change', re); else if (DESK.addListener) DESK.addListener(re); }

  const svg = (d, s = 20, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  /* Vẽ lại không nháy (16/12/2026): so HTML mới với trang đang hiện, chỉ sửa chỗ khác. Phần tử có data-keep (khung Zoom đang chạy)
     được giữ nguyên tại chỗ, không bị gỡ ra gắn lại (gỡ ra gắn lại làm video nháy đen). Ô đang gõ giữ nguyên chữ; <details> giữ trạng thái mở */
  /* Hiệu ứng vào trang (18/12/2026, anh: "chuyển trang hơi kém"): vùng nội dung hiện dần và nhích lên 8px (0,24 giây). Chỉ hiện dần, không nhích (flat):
     quay lại trang trước, màn toàn màn hình (#full), hay trang có thanh position:fixed bên trong (transform làm lệch thanh đó).
     Dùng Web Animations (không dùng class) để A.morph vẽ lại giữa chừng không cắt hiệu ứng. Dùng chung cho app (app.js), trang quản trị và Cổng Mentor (admin.js) */
  A.pageIn = (el, flat) => {
    if (!el || !el.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (flat || el.id === 'full' || el.querySelector('.mq-callbar')) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
    else el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.2,.7,.2,1)' });
  };
  A.morph = (el, html) => {
    const tpl = document.createElement('template'); tpl.innerHTML = html;
    const act = document.activeElement;
    const attrs = (f, t) => {
      for (const a of [...f.attributes]) if (!t.hasAttribute(a.name) && !(a.name === 'open' && f.tagName === 'DETAILS')) f.removeAttribute(a.name);
      for (const a of [...t.attributes]) if (f.getAttribute(a.name) !== a.value) f.setAttribute(a.name, a.value);
      if (f._busy) { if (A.btnSig(f) === f._busy) A.busyMark(f, true); else f._busy = null; } /* nút đang xử lý (A.busyBtn): vẽ lại vẫn giữ vòng xoay; chỗ đó đã thành nút khác thì thôi */
      if (f === act) return;
      if (f.tagName === 'INPUT') { if (f.type === 'checkbox' || f.type === 'radio') f.checked = t.hasAttribute('checked'); else if (f.type !== 'file' && f.value !== (t.getAttribute('value') || '')) f.value = t.getAttribute('value') || ''; }
      else if (f.tagName === 'TEXTAREA' && f.value !== t.value) f.value = t.value;
    };
    const kids = (f, t) => {
      const F = [...f.childNodes].filter((n) => !(n.nodeType === 1 && n.hasAttribute('data-keep'))), T = [...t.childNodes];
      T.forEach((tn, i) => {
        const fn = F[i];
        if (!fn) { f.appendChild(tn); return; }
        if (fn.nodeType !== tn.nodeType || (fn.nodeType === 1 && fn.tagName !== tn.tagName)) { f.replaceChild(tn, fn); return; }
        if (fn.nodeType === 1) { attrs(fn, tn); kids(fn, tn); if (fn.tagName === 'SELECT' && fn !== act) fn.value = tn.value; }
        else if (A.ngat ? A.ngat.bo(fn.nodeValue) !== A.ngat.bo(tn.nodeValue) : fn.nodeValue !== tn.nodeValue) fn.nodeValue = tn.nodeValue; /* bỏ qua dấu cách dính (ngat-dong.js) */
      });
      for (let i = T.length; i < F.length; i++) F[i].remove();
    };
    kids(el, tpl.content);
  };
  A.icon = {
    coChu: (s) => svg('<path d="M21 15.5h-5"/><path d="M15.5 18v-4a3 3 0 0 1 6 0v4"/><path d="M4 14h7"/><path d="M2.5 18l5-12 5 12"/>', s),
    home: (s) => svg('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>', s),
    book: (s) => svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>', s),
    test: (s) => svg('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>', s),
    chart: (s) => svg('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', s),
    user: (s) => svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', s),
    mark: (s = 16) => svg('<path d="M6 3h12v18l-6-4.5L6 21z"/>', s),
    back: (s = 16) => svg('<path d="M19 12H5M12 19l-7-7 7-7"/>', s),
    next: (s = 18) => svg('<path d="M9 18l6-6-6-6"/>', s),
    toi: (s = 18) => svg('<path d="M5 12h14M13 6l6 6-6 6"/>', s),
    prev: (s = 18) => svg('<path d="M15 18l-6-6 6-6"/>', s),
    more: (s) => svg('<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>', s),
    phone: (s) => svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>', s),
    grid: (s = 20) => svg('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M17.5 14v7M14 17.5h7"/>', s),
    cart: (s = 18) => svg('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L22 8H6.2"/>', s),
    move: (s = 18) => svg('<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>', s),
    resize: (s = 18) => svg('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>', s),
    timer: (s = 18) => svg('<circle cx="12" cy="14" r="8"/><path d="M12 10v4l2.5 2M9 2h6M12 2v4M19 7l1.5-1.5"/>', s),
    clock: (s = 18) => svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', s),
    ear: (s = 18) => A.icon.headphones(s), // tên cũ (nháp admin, web còn lưu): cùng vẽ tai nghe, không dùng hình lỗ tai
    read: (s) => svg('<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>', s),
    cards: (s) => svg('<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>', s),
    layers: (s = 18) => svg('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 17l9 5 9-5"/>', s),
    smile: (s = 18) => svg('<circle cx="12" cy="12" r="9"/><path d="M8 14.5a5 5 0 0 0 8 0M9 9.5h.01M15 9.5h.01"/>', s),
    wrench: (s = 18) => svg('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-8 8l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 8-8z"/>', s),
    pen: (s) => svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', s),
    mic: (s = 18) => svg('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>', s),
    /* Logo Zalo thật (anh, 30/12/2026): nền tròn trắng, chữ và nét xanh #0068FF nên hiện rõ trên nút xanh lẫn nền trắng. Vẽ lớn hơn cỡ gọi 1/3 để đọc được chữ. Nút có logo này tự đổi sang màu xanh: app.css .btn:has(.ic-zl). Web dùng cùng hình ở render.js */
    fb: (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path d="M16.7 15.5l.5-3.5h-3.3V9.8c0-1 .5-1.9 2-1.9h1.5v-3s-1.4-.2-2.7-.2c-2.7 0-4.5 1.6-4.5 4.6V12H7.1v3.5h3.1v8.4a12 12 0 0 0 3.7 0v-8.4z" fill="#fff"/></svg>`,
    zalo: (s = 24) => { const n = Math.round(s * 1.34); return `<svg class="ic-zl" width="${n}" height="${n}" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#fff"/><g fill="#0068FF"><path d="M13 5C4 12 3 32 10 38c7 6 21 5 30 0-8 8-26 9-33 2C-1 32 2 11 13 5z"/><path stroke="#0068FF" stroke-width=".55" transform="translate(9.6 6.2) scale(1.36)" d="M12.49 10.2722v-.4496h1.3467v6.3218h-.7704a.576.576 0 01-.5763-.5729l-.0006.0005a3.273 3.273 0 01-1.9372.6321c-1.8138 0-3.2844-1.4697-3.2844-3.2823 0-1.8125 1.4706-3.2822 3.2844-3.2822a3.273 3.273 0 011.9372.6321l.0006.0005zM6.9188 7.7896v.205c0 .3823-.051.6944-.2995 1.0605l-.03.0343c-.0542.0615-.1815.206-.2421.2843L2.024 14.8h4.8948v.7682a.5764.5764 0 01-.5767.5761H0v-.3622c0-.4436.1102-.6414.2495-.8476L4.8582 9.23H.1922V7.7896h6.7266zm8.5513 8.3548a.4805.4805 0 01-.4803-.4798v-7.875h1.4416v8.3548H15.47zM20.6934 9.6C22.52 9.6 24 11.0807 24 12.9044c0 1.8252-1.4801 3.306-3.3066 3.306-1.8264 0-3.3066-1.4808-3.3066-3.306 0-1.8237 1.4802-3.3044 3.3066-3.3044zm-10.1412 5.253c1.0675 0 1.9324-.8645 1.9324-1.9312 0-1.065-.865-1.9295-1.9324-1.9295s-1.9324.8644-1.9324 1.9295c0 1.0667.865 1.9312 1.9324 1.9312zm10.1412-.0033c1.0737 0 1.945-.8707 1.945-1.9453 0-1.073-.8713-1.9436-1.945-1.9436-1.0753 0-1.945.8706-1.945 1.9436 0 1.0746.8697 1.9453 1.945 1.9453z"/></g></svg>`; },
    chat: (s = 24) => svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', s),
    bulb: (s = 18) => svg('<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>', s),
    check: (s = 18) => svg('<path d="M5 12l5 5L20 7"/>', s),
    redo: (s = 18) => svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', s),
    circle: (s = 18) => svg('<circle cx="12" cy="12" r="8"/>', s),
    x: (s = 18) => svg('<path d="M18 6L6 18M6 6l12 12"/>', s),
    map: (s = 18) => svg('<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20zM9 4v13.5M15 6.5V20"/>', s),
    info: (s = 18) => svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', s),
    alert: (s = 18) => svg('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>', s),
    xCircle: (s = 18) => svg('<circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/>', s),
    plus: (s = 18) => svg('<path d="M12 5v14M5 12h14"/>', s),
    video: (s = 18) => svg('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/>', s),
    videoOff: (s = 18) => svg('<path d="M10 6h4a2 2 0 0 1 2 2v4l6-3v10l-6-3"/><path d="M16 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2"/><path d="M2 2l20 20"/>', s),
    micOff: (s = 18) => svg('<path d="M9 5a3 3 0 0 1 6 0v5"/><path d="M15 14a3 3 0 0 1-6-1v-1"/><path d="M5 11a7 7 0 0 0 11.5 5.4M19 11a7 7 0 0 1-.4 2.3"/><path d="M12 18v3M2 2l20 20"/>', s),
    clip: (s = 18) => svg('<path d="M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"/>', s),
    users: (s = 18) => svg('<circle cx="9" cy="8" r="3.5"/><path d="M2 20c.8-3.5 3.6-5.5 7-5.5s6.2 2 7 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.8c1.8.8 3 2.6 3.5 5.2"/>', s),
    bell: (s = 18) => svg('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>', s),
    phoneOff: (s = 18) => svg('<path d="M4.5 13.5C2.6 11.6 2 10 2 10c3-3 6.5-4.5 10-4.5S19 7 22 10c0 0-.6 1.6-2.5 3.5l-3-1.5v-3A10 10 0 0 0 12 8a10 10 0 0 0-4.5 1v3z"/>', s),
    mentor: (s = 18) => svg('<circle cx="8" cy="7" r="3"/><path d="M2 20c.8-3.5 3.2-5.5 6-5.5s5.2 2 6 5.5"/><path d="M13 4h8v8h-5"/>', s),
    shield: (s = 18) => svg('<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>', s),
    sparkle: (s = 18) => svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>', s),
    keyboard: (s = 18) => svg('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>', s),
    volume: (s = 18) => svg('<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>', s),
    headphones: (s = 18) => svg('<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>', s),
    image: (s = 18) => svg('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>', s),
    reg: (s = 20) => svg('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h3"/><path d="M13.5 16.5l1.8 1.8 3.2-3.3"/>', s),
    cap: (s = 18) => svg('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>', s),
    flameO: (s = 18) => svg('<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5.5 1-8.5z"/>', s),
    boltO: (s = 18) => svg('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', s),
    quote: (s = 18) => svg('<path d="M4 7h6v6H6a2 2 0 0 1-2-2zM14 7h6v6h-4a2 2 0 0 1-2-2z"/><path d="M10 13c0 3-1.5 4.5-4 5M20 13c0 3-1.5 4.5-4 5"/>', s),
    play: (s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>`,
    pause: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`,
    stop: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
    gear: (s = 18) => svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>', s),
    bank: (s = 18) => svg('<path d="M3 10l9-6 9 6"/><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/>', s),
    down: (s = 18) => svg('<path d="M6 9l6 6 6-6"/>', s),
    wallet: (s = 18) => svg('<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M21 9h-6a3 3 0 0 0 0 6h6z"/>', s),
    card: (s = 18) => svg('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>', s),
    sachMo: (s = 20) => svg('<path d="M12 6.5C10.4 5 8 4.5 3 4.5v13.5c5 0 7.4.5 9 2 1.6-1.5 4-2 9-2V4.5c-5 0-7.4.5-9 2z"/><path d="M12 6.5V20"/>', s),
    flag: (s = 18) => svg('<path d="M5 22V4"/><path d="M5 4h13l-2.5 4.5L18 13H5"/>', s),
    award: (s = 18) => svg('<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>', s),
    share: (s = 18) => svg('<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>', s),
    copy: (s = 16) => svg('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>', s),
    guide: (s = 20) => svg('<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>', s),
    help: (s = 18) => svg('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17.3h.01"/>', s),
    lock: (s = 16) => svg('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', s),
    flame: (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z"/></svg>`,
    bolt: (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>`
  };

  A.skillMeta = {
    listening: { name: 'Nghe', en: 'Listening', icon: 'headphones', tag: 't-blu', color: '#1D4ED8', tint: 'var(--bluT)' },
    reading: { name: 'Đọc', en: 'Reading', icon: 'read', tag: 't-pur', color: '#5B2DB3', tint: 'var(--purT)' },
    writing: { name: 'Viết', en: 'Writing', icon: 'pen', tag: 't-amb', color: '#975A00', tint: 'var(--ambT)' },
    speaking: { name: 'Nói', en: 'Speaking', icon: 'mic', tag: 't-red', color: '#E11D2A', tint: 'var(--redT)' }
  };
  /* Core (Ngữ pháp & Từ vựng) chỉ có ở APTIS: để riêng, không lẫn vào 4 kỹ năng VSTEP; A.skMeta lấy được cả hai */
  A.coreMeta = { name: 'Core', en: 'Grammar & Vocabulary', icon: 'cards', tag: 't-grn', color: '#137A42', tint: 'var(--grnT)' };
  /* Tổng hợp: đề luyện trộn nhiều dạng bài của nhiều kỹ năng (next/man/luyen-tap/TongHop.tsx); chỉ có ở Luyện tập, không phải một kỹ năng thi nên cũng để riêng */
  A.mixMeta = { name: 'Tổng hợp', en: 'Mixed practice', icon: 'layers', tag: 't-blu', color: 'var(--blu)', tint: 'var(--bluT)' }; /* đề Tổng hợp TOEIC: xanh dương (anh 01/01/2027) */
  A.skMeta = (k) => A.skillMeta[k] || (k === 'core' ? A.coreMeta : k === 'mixed' ? A.mixMeta : A.skillMeta.reading);

  /* Linh vật quả cam (giữ từ thiết kế gốc) */
  A.cam = (mood, sz = 56) => `<svg class="mascot" width="${sz}" height="${sz}" viewBox="0 0 56 56" aria-hidden="true" style="flex:none"><ellipse cx="28" cy="31" rx="24" ry="22" fill="#FF8A3D"/><path d="M20 10c2-6 8-7 9-2" fill="none" stroke="#2F9E44" stroke-width="3" stroke-linecap="round"/>` +
    (mood === 'happy'
      ? `<path d="M15 27c2-3 6-3 8 0M33 27c2-3 6-3 8 0" fill="none" stroke="#1F2430" stroke-width="2.6" stroke-linecap="round"/><path d="M18 35c4 8 16 8 20 0z" fill="#1F2430"/><path d="M23 39c3 2 7 2 10 0" fill="none" stroke="#FF5C5C" stroke-width="3" stroke-linecap="round"/><circle cx="13" cy="34" r="3" fill="#FFB38A"/><circle cx="43" cy="34" r="3" fill="#FFB38A"/>`
      : `<circle cx="19" cy="28" r="3.2" fill="#1F2430"/><circle cx="37" cy="28" r="3.2" fill="#1F2430"/><path d="M14 22l8 2M42 22l-8 2" stroke="#1F2430" stroke-width="2.4" stroke-linecap="round"/><path d="M19 42c3-3 5 1 9-2s6 1 9-1" fill="none" stroke="#1F2430" stroke-width="2.6" stroke-linecap="round"/><path d="M44 14c-3 5-3 8 0 9 3-1 3-4 0-9z" fill="#4DABF7"/>`) + `</svg>`;

  /* Đọc to đoạn nghe bằng giọng tiếng Anh của trình duyệt (bản demo chưa có file audio).
     Tốc độ đọc học viên chọn (0.5x đến 1.25x) được nhớ trong máy và áp dụng cho mọi chỗ có audio;
     riêng Thi thử truyền rate = A.tts.EXAM để luôn đọc tốc độ chuẩn 1x như thi thật. */
  const BASE = 0.92, SPD_KEY = 'itts-tts-speed';
  /* File nghe thật: thanh chạy ở đáy ô nghe đang phát (kéo để tua) và giờ đang nghe. Trang vẽ lại thì lần cập nhật kế tiếp gắn lại. */
  const auT = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const auBox = (el) => { const b = document.querySelector('.audio .play.on'); return b && b.closest('.audio'); };
  const auInp = (key) => `<input type="range" class="au-seek" min="0" max="1000" value="0" aria-label="Tua đoạn nghe" data-au="${A.esc(key)}"><span class="au-t"></span>`;
  function auPaint(box, t, d) {
    const r = box.querySelector('.au-seek'); if (!r || !(d > 0)) return;
    const v = Math.round(t / d * 1000), s = auT(t) + ' / ' + auT(d); r.value = v; r.style.setProperty('--v', v / 10 + '%'); r.title = s; r.setAttribute('aria-valuetext', s); r.nextElementSibling.textContent = s;
  }
  /* Kéo thanh tua: đang phát thì nhảy tới, đang dừng thì lần nghe tiếp bắt đầu từ đó */
  document.addEventListener('input', (e) => {
    const r = e.target.closest && e.target.closest('.au-seek'); if (!r) return; e.stopPropagation();
    const T = A.tts, d = T._dur[r.dataset.au], t = r.value / 1000 * (d || 0), a = T._a; if (!d) return;
    T._pos[r.dataset.au] = t; if (a && a._key === r.dataset.au) a.currentTime = t; auPaint(r.closest('.audio'), t, d);
  }, true);
  function auBar(el) {
    const box = auBox(); if (!box || !(el.duration > 0)) return;
    if (!box.querySelector('.au-seek')) box.insertAdjacentHTML('beforeend', auInp(el._key));
    auPaint(box, el.currentTime, el.duration);
  }
  A.tts = {
    _dur: {}, /* độ dài file đã nghe, để vẽ thanh tua cả khi đang dừng */
    /* Thanh tua khi đang dừng giữa chừng (trang vẽ lại): đặt trong ô .audio. Chưa nghe lần nào hoặc đã nghe hết thì không có */
    seekHTML(text) { const k = A.tep(String(text || '').trim()), t = this._pos[k], d = this._dur[k]; if (!t || !d) return ''; const s = auT(t) + ' / ' + auT(d), v = Math.round(t / d * 1000); return auInp(k).replace('value="0"', `value="${v}" style="--v:${v / 10}%" aria-valuetext="${s}"`).replace('></span>', `>${s}</span>`); },
    _pos: {}, /* bấm dừng rồi nghe tiếp: file chạy tiếp chỗ đang dở (đi thi thì luôn từ đầu) */
    ok: 'speechSynthesis' in window,
    speaking: false,
    EXAM: 'exam',
    SPEEDS: [0.5, 0.75, 1, 1.25],
    speed() { let v = 1; try { v = +localStorage.getItem(SPD_KEY); } catch (e) { /* bỏ qua */ } return this.SPEEDS.includes(v) ? v : 1; },
    setSpeed(v) { try { localStorage.setItem(SPD_KEY, String(v)); } catch (e) { /* bỏ qua */ } },
    label(v) { return v + 'x'; },
    /* Nút chọn tốc độ gọn, đặt cạnh nút nghe. Bấm để đổi vòng 0.5x → 0.75x → 1x → 1.25x. */
    speedBtn(cls) { const v = this.speed(); return `<button type="button" class="tts-spd${cls ? ' ' + cls : ''}${v !== 1 ? ' alt' : ''}" data-ttsspd aria-label="Tốc độ đọc ${this.label(v)}, bấm để đổi" title="Tốc độ đọc">${this.label(v)}</button>`; },
    play(text, onEnd, rate) {
      text = A.tep(text);
      /* Question template có file âm thanh thật (audio_url theo đặc tả): trường audio là đường dẫn http(s) thì phát file */
      if (/^(https?:\/\/|assets\/)\S+$/i.test(String(text || '').trim())) {
        this._cat(onEnd); this.failed = false; /* true khi file không mở được: đề thi trả lại lượt nghe */
        const exam = rate === this.EXAM, el = new Audio(String(text).trim()); el.playbackRate = exam ? 1 : this.speed();
        const key = String(text).trim(), from = exam ? 0 : this._pos[key] || 0;
        el._key = key; if (from) el.currentTime = from;
        if (!exam) el.ontimeupdate = () => { if (el._dead) return; this._pos[key] = el.currentTime; if (el.duration > 0) this._dur[key] = el.duration; auBar(el); };
        const bad = () => { if (el._dead) return; el._dead = true; this.failed = true; this.speaking = false; this._a = null; A.toast && A.toast((A.UI_TEXT || {}).audioFail || 'Chưa mở được file nghe. Bạn kiểm tra mạng rồi bấm nghe lại nhé.', 'err'); onEnd && onEnd(); };
        el.onerror = bad;
        el.onended = () => { if (el._dead) return; delete this._pos[key]; this.speaking = false; this._a = null; onEnd && onEnd(); };
        this._a = el; this._cur = { text, onEnd, rate, exam }; this.speaking = true;
        /* Mạng treo: file không báo lỗi mà cũng không chạy tiếp. Đứng yên 12 giây thì coi như hỏng, để màn thi trả lại lượt nghe, không kẹt ở đoạn đó */
        if (el instanceof HTMLMediaElement) { let t0 = Date.now(), at = -1; const id = setInterval(() => { if (el._dead || el.ended) return clearInterval(id); if (el.currentTime !== at) { at = el.currentTime; t0 = Date.now(); } else if (Date.now() - t0 > 12000) { clearInterval(id); try { el.pause(); } catch (e) { /* bỏ qua */ } bad(); } }, 1000); }
        el.play().catch((e) => { if (e && e.name === 'AbortError') return; bad(); });
        return true;
      }
      if (!this.ok) { onEnd && onEnd(); return false; }
      this._cat(onEnd); this.failed = false; /* tắt cả file đang phát: không bao giờ có hai tiếng chồng nhau */
      const exam = rate === this.EXAM; this._cur = { text, onEnd, rate, exam };
      this._doc = { text, onEnd, toc: exam ? BASE : Math.min(10, (rate || BASE) * this.speed()) };
      this.speaking = true; this._noi();
      return true;
    },
    /* Tiếng mới cắt tiếng đang phát: báo cho màn đã gọi tiếng cũ để nút nghe ở đó trở về "chưa nghe" (đổi tốc độ là cùng một tiếng, Thi thử tự giữ lượt: không báo) */
    _cat(moi) { const c = this.speaking && this._cur; this.stop(); if (c && !c.exam && c.onEnd && c.onEnd !== moi) c.onEnd(); },
    /* Đưa câu đang cần đọc (_doc) cho giọng trình duyệt */
    _noi() {
      const d = this._doc, u = new SpeechSynthesisUtterance(d.text); u.lang = 'en-GB'; u.rate = d.toc;
      const vs = speechSynthesis.getVoices(), v = vs.find((x) => /^en[-_]GB/i.test(x.lang)) || vs.find((x) => /^en[-_]US/i.test(x.lang)); /* giọng Anh-Anh trước: phiên âm trong bài là kiểu Anh */
      if (v) u.voice = v;
      u.onend = u.onerror = (e) => { if (u._dead) return; this.failed = !!e && e.type === 'error'; /* giọng hỏng: Thi thử trả lại lượt nghe */ this.speaking = false; this._u = this._doc = null; d.onEnd && d.onEnd(); };
      /* Giọng tải qua mạng: lệnh dừng gọi lúc giọng chưa kịp kêu có thể bị bỏ qua, câu cũ kêu lên ở câu sau. Câu đã dừng mà vẫn cất tiếng thì dừng lần nữa,
         rồi đọc lại câu đang cần (dừng là xóa cả hàng chờ) */
      u.onstart = () => { if (!u._dead) return; if (this._u) this._u._dead = true; this._u = null; speechSynthesis.cancel(); if (this._doc) this._noi(); };
      this._u = u; speechSynthesis.speak(u);
    },
    /* Tiếng phát ngoài A.tts (nghe lại giọng mình): đưa vào đây để stop() tắt được. Trả lại chính nó */
    giu(el) { this.stop(); this._g = el; return el; },
    /* Chỗ dừng chung: rời câu, rời bài, đổi trang đều gọi vào đây */
    stop() {
      [this._a, this._g].forEach((el) => { if (el) { el._dead = true; try { el.pause(); } catch (e) { /* bỏ qua */ } } }); this._a = this._g = null;
      if (this._u) this._u._dead = true; this._u = this._doc = null; if (this.ok) speechSynthesis.cancel(); this.speaking = false;
    }
  };
  /* Bấm nút tốc độ ở bất kỳ màn nào: đổi tốc độ, cập nhật mọi nút đang hiện; nếu đang đọc thì đọc lại với tốc độ mới. */
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-ttsspd]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const T = A.tts, S = T.SPEEDS, v = S[(S.indexOf(T.speed()) + 1) % S.length];
    T.setSpeed(v);
    document.querySelectorAll('[data-ttsspd]').forEach((x) => { x.textContent = T.label(v); x.classList.toggle('alt', v !== 1); x.setAttribute('aria-label', 'Tốc độ đọc ' + T.label(v) + ', bấm để đổi'); });
    if (T.speaking && T._cur && !T._cur.exam) { const c = T._cur; T.play(c.text, c.onEnd, c.rate); }
    else A.toast('Tốc độ đọc: ' + T.label(v));
  }, true);

  /* Thông báo nổi dùng chung (app, admin, Cổng Mentor; docs/10 mục "Thông báo nổi").
     A.toast(chữ, loại | { type, ms, sticky, long, fixed, key, action: { label, fn } })
     Gọi ngay sau khi người dùng bấm (trong 3 giây) và không long / sticky / fixed / action: hiện bong bóng cạnh con trỏ (tstNear). Còn lại: thẻ cố định góc trên.
     type: 'ok' thành công · 'info' thông tin · 'warn' cần chú ý · 'err' lỗi. Không ghi type: chữ bắt đầu "Đã/Xong/Hoàn thành/Cảm ơn" là ok, còn lại info.
     Thời gian: A.DISPLAY.toastSecs (tối thiểu, câu dài tự lâu hơn ~60ms/ký tự, tối đa 12 giây); long: true (quan trọng) dùng A.DISPLAY.toastLongSecs; bong bóng cạnh con trỏ: A.DISPLAY.toastNearSecs (tối thiểu, ~80ms/ký tự, tối đa 12 giây);
     sticky: true ở tới khi bấm đóng. Rê chuột / chạm / chọn vào thông báo thì dừng đếm; Esc đóng cái mới nhất. key: thông báo cùng key thay chỗ nhau (không chồng 2 cái giống nhau).
     Vị trí: góc trên phải (máy tính), trên cùng (điện thoại), luôn ngay dưới thanh trên cùng đang dính: không che thanh tab, nút chính cuối trang, bé nổi, video nổi góc dưới. Tối đa 3 cái (điện thoại 2), cái mới ở trên. */
  const TST_IC = { ok: 'check', info: 'info', warn: 'alert', err: 'xCircle' };
  const TST_RANK = { err: 3, warn: 2, info: 1, ok: 0 };
  /* Đặt chồng thông báo ngay dưới thanh trên cùng đang dính (thanh đầu trang app / admin, thanh làm bài): không che nút quay lại, giỏ, đồng hồ làm bài */
  const tstPlace = (h) => {
    let y = 0;
    document.querySelectorAll('.topbar,.qtr-top,.exam-bar').forEach((e) => { const r = e.getBoundingClientRect(); if (r.height && r.top <= 1 && r.bottom > y && r.bottom < innerHeight / 3) y = r.bottom; });
    h.style.top = Math.round((y + 8) / tstZ()) + 'px';
  };
  /* Cỡ hiển thị (A.applyUiZoom đặt zoom trên html): tọa độ con trỏ, khung nút là px màn hình, còn left/top của phần tử nổi tính theo px trước zoom */
  const tstZ = () => (A.zf ? A.zf() : 1);
  const tstHost = () => {
    let h = document.querySelector('.toasts');
    if (!h) {
      h = document.createElement('div'); h.className = 'toasts'; document.body.appendChild(h);
      /* Vùng đọc cố định cho trình đọc màn hình (vùng live phải có sẵn trước khi chữ đổi mới được đọc) */
      ['polite', 'assertive'].forEach((k) => { const l = document.createElement('div'); l.id = 'toast-live-' + k; l.className = 'vh'; l.setAttribute('aria-live', k); l.setAttribute('role', k === 'polite' ? 'status' : 'alert'); document.body.appendChild(l); });
      document.addEventListener('keydown', (e) => { if (e.key !== 'Escape' || document.querySelector('.dlg-back')) return; const t = h.firstElementChild; if (t && t._close) t._close(); });
      addEventListener('scroll', () => tstPlace(h), { passive: true }); addEventListener('resize', () => tstPlace(h));
    }
    return h;
  };
  /* Phản hồi của chính thao tác vừa bấm (anh chọn 17/12/2026): bong bóng nhỏ ngay cạnh con trỏ (máy tính) hoặc ngay trên nút vừa chạm
     (điện thoại, bàn phím), tự mờ đi; không chặn bấm (pointer-events: none). Chỉ khi A.toast được gọi trong TST_NEAR ms sau lần bấm.
     Từ 17/12/2026 tin tự đến (học viên vào phòng, còn 1 phút, lỗi máy chủ trả về muộn) cũng là bong bóng (A.toast bên dưới); thẻ cố định góc trên chỉ còn cho tin có nút bấm (action) hoặc sticky. */
  const TST_NEAR = 3000;
  let tstLast = null, tstPop = null, tstPtr = null;
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') tstPtr = { x: e.clientX, y: e.clientY }; }, { passive: true, capture: true });
  /* Chuột rời cửa sổ (sang app Zoom, màn hình khác): bỏ vị trí cũ, tin tự đến hiện giữa, dưới thanh trên cùng thay vì ở chỗ con trỏ cũ (người duyệt 17/12/2026) */
  addEventListener('mouseout', (e) => { if (!e.relatedTarget) tstPtr = null; }, { passive: true, capture: true }); addEventListener('blur', () => { tstPtr = null; }); /* chỗ con trỏ hiện tại: kết quả về muộn vẫn hiện đúng cạnh con trỏ */
  const tstMark = (e, kb) => {
    const el = kb ? document.activeElement : e.target, hit = el && el.closest ? el.closest('button,a,[role="button"],label,select,summary,input[type=checkbox],input[type=radio],input[type=submit],input[type=button]') : null;
    if (!hit) return; /* chạm để cuộn, bôi chữ, bấm chỗ trống, gõ trong ô chữ: không phải bấm */
    const r = hit && hit.getBoundingClientRect ? hit.getBoundingClientRect() : null;
    tstLast = { btn: hit && hit.matches && hit.matches('button,[role="button"],a.btn,a.qtr-btn') ? hit : null, t: Date.now(), x: kb ? null : e.clientX, y: kb ? null : e.clientY, mouse: !kb && e.pointerType === 'mouse', r: r && r.width ? { l: r.left, t: r.top, w: r.width, h: r.height, b: r.bottom } : null };
  };
  document.addEventListener('pointerdown', (e) => tstMark(e, false), true);
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !(e.target.closest && e.target.closest('input:not([type=checkbox]):not([type=radio]),textarea,[contenteditable=""],[contenteditable=true]'))) tstMark(e, true); }, true);
  /* Nút đang xử lý (anh 17/12/2026: "người ta không biết bấm đã ăn hay chưa"): vòng xoay nhỏ trong nút vừa bấm, khóa nút tránh bấm 2 lần,
     tới khi việc xong. A.busyBtn(promise, nút?) — không truyền nút thì lấy nút vừa bấm (trong 800ms). Xong việc thì thông báo kết quả
     vẫn hiện cạnh chỗ bấm dù máy chủ trả lời chậm hơn 3 giây. mentorq.js gọi cho mọi thao tác gửi máy chủ của Hỏi Mentor / Cổng Mentor. */
  A.btnSig = (el) => [...el.attributes].filter((a) => a.name.startsWith('data-')).map((a) => a.name + '=' + a.value).join('&') + '|' + el.tagName + '|' + (el.textContent || '').trim().slice(0, 40);
  /* Bật / tắt dáng đang xử lý. Không dùng disabled (mất chỗ đứng của bàn phím): aria-disabled + chặn bấm bên dưới. Vòng xoay hiện sau 200ms để việc nhanh không nháy */
  A.busyMark = (el, on) => {
    if (on) { el.setAttribute('aria-busy', 'true'); el.setAttribute('aria-disabled', 'true'); el.classList.add('is-busy'); if (el._busySpin) el.classList.add('is-spin'); }
    else { el.removeAttribute('aria-busy'); el.removeAttribute('aria-disabled'); el.classList.remove('is-busy', 'is-spin'); el._busy = null; }
  };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('.is-busy'); if (b && b._busy) { /* chỉ nút app đang khóa (A.busyBtn), không đụng aria-busy của vùng tải hay của Zoom */ e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  /* Bấm đúp, bấm nhanh hai lần cùng một chỗ (anh gửi video 23/12/2026): lần đầu đổi màn, lần hai rơi trúng nút khác vừa hiện dưới con trỏ
     (Kiểm tra → Tiếp tục nên không kịp thấy đáp án, mũi tên → Phản ánh). Lần hai chỉ bị bỏ qua khi: cùng chỗ, nút đã khác, và chưa quá 0,4 giây từ lúc màn mới VẼ XONG
     (tính từ lúc vẽ xong nên máy chậm cũng đúng). Bấm liên tục cùng một nút (mũi tên, cộng trừ) vẫn ăn đủ; nút đổi màn có data-mot thì bấm lại cũng bỏ qua (data-mot="750": chờ lâu hơn, vd vừa chấm xong thì phải kịp thấy đáp án). Bàn phím không đụng */
  let bamT = null, bamCham = false; addEventListener('pointerdown', (e) => { bamCham = e.pointerType === 'touch'; }, true); /* Safari không ghi pointerType ở click */
  const bamSig = (b) => (b.dataset && Object.keys(b.dataset).length ? b.tagName + JSON.stringify(b.dataset) : b.tagName + (b.textContent || '').trim()).replace(/\d+/g, '#');
  addEventListener('click', (e) => {
    if (!e.detail || !e.target.closest) return;
    const b = e.target.closest('button,a,summary,[role="button"]') || (e.target.matches('.dlg-back') ? e.target : null), T = bamT; if (!b) return;
    if (T && b !== T.b && e.timeStamp < T.ve + (T.cho || 400) && Math.hypot(e.clientX - T.x, e.clientY - T.y) <= (bamCham ? 20 : 8) && !b.matches('[data-add],[data-rm],[data-qa]') && (b.dataset.mot != null || bamSig(b) !== T.sig)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    const me = bamT = { b, x: e.clientX, y: e.clientY, sig: bamSig(b), ve: Infinity, cho: +b.dataset.mot }, xong = () => { if (me.ve === Infinity) me.ve = performance.now(); };
    requestAnimationFrame(() => setTimeout(xong, 0)); setTimeout(xong, 1500); /* tab ẩn thì không có khung vẽ */
  }, true);
  document.addEventListener('touchstart', () => {}, { passive: true }); /* iOS Safari chỉ bật :active khi trang có trình nghe touchstart */
  /* html.kbd: đang đi bằng phím Tab / mũi tên (bấm chuột, chạm thì bỏ). Dòng chọn trong danh sách chỉ hiện vòng focus khi đang dùng phím */
  document.addEventListener('keydown', (e) => { if (/^(Tab|Arrow)/.test(e.key)) document.documentElement.classList.add('kbd'); }, true);
  document.addEventListener('pointerdown', () => document.documentElement.classList.remove('kbd'), true);
  A.busyBtn = (pr, el) => {
    const L = tstLast;
    /* Chỉ nút của app (có data-a, data-mqa…, hoặc kiểu nút chung), không bao giờ là nút trong khung Zoom hay vùng giữ nguyên (data-keep):
       lần gửi máy chủ tự động trùng lúc người dùng chạm nút mic, camera của Zoom không được khóa nhầm nút đó (chuyên gia QA 17/12/2026) */
    if (!el && L && L.btn && Date.now() - L.t < 800 && L.btn.matches('[data-a],[data-mqa],[data-mqal],[data-v],.btn,.qtr-btn') && !L.btn.closest('[data-keep],.mq-zhost')) el = L.btn;
    if (!el || !pr || !pr.then || el._busy || !el.isConnected) return pr;
    const t0 = Date.now();
    el._busy = A.btnSig(el); el._busySpin = false; A.busyMark(el, true);
    const sp = setTimeout(() => { el._busySpin = true; if (el._busy) el.classList.add('is-spin'); }, 200);
    /* Máy chủ không trả lời quá 20 giây (mạng treo): mở khóa để bấm lại được, không xoay mãi */
    const cap = setTimeout(() => end(), 20000);
    let ended = false;
    const end = () => { if (ended) return; ended = true; clearTimeout(cap); setTimeout(() => {
      clearTimeout(sp); el._busySpin = false;
      if (el._busy) A.busyMark(el, false);
      if (L && tstLast === L) L.t = Date.now(); /* kết quả về muộn vẫn hiện cạnh chỗ bấm */
    }, el.classList.contains('is-spin') ? Math.max(0, 400 - (Date.now() - t0)) : 0); };
    pr.then(end, end);
    return pr;
  };
  const tstNear = (msg, type, ms, L0) => { /* chuột: bám theo con trỏ; chạm, bàn phím: neo trên nút vừa bấm; L0: chỗ neo cho thông báo tự đến */
    const L = L0 || tstLast, vw = innerWidth, vh = innerHeight;
    /* Chừa thanh trên cùng đang dính và thanh tab dưới (điện thoại): bong bóng không đè nút ở đó */
    let topY = 0, botY = vh;
    document.querySelectorAll('.topbar,.qtr-top,.exam-bar').forEach((e) => { const r = e.getBoundingClientRect(); if (r.height && r.top <= 1 && r.bottom < vh / 3) topY = Math.max(topY, r.bottom); });
    const tb = document.querySelector('.tabbar'); if (tb) { const r = tb.getBoundingClientRect(); if (r.height && r.top > vh / 2) botY = r.top; }
    if (tstPop) { tstPop._close(true); tstPop = null; } /* bấm liên tiếp: bỏ ngay cái cũ, không để 2 bong bóng chồng nhau */
    const p = document.createElement('div');
    p.className = 'tpop t-' + type; p.setAttribute('aria-hidden', 'true');
    p.innerHTML = '<span class="tpop-ic flex-none w-5.5 h-5.5 rounded-[50%] grid place-items-center bg-[rgba(255,255,255,.12)]">' + A.icon[TST_IC[type]](14) + '</span><span class="tpop-tx"></span>';
    p.querySelector('.tpop-tx').textContent = msg;
    document.body.appendChild(p);
    const Z = tstZ(), bb = p.getBoundingClientRect(), w = bb.width, h = bb.height, M = 8; /* đo theo px màn hình, cùng hệ với clientX, innerWidth */
    let x, y, below = false;
    /* Chuột: bong bóng bám theo con trỏ tới khi tắt (anh 17/12/2026), lệch xuống phải để không che con trỏ, gần mép thì lật sang trái / lên trên */
    /* Lật có độ trễ (32px) để rê quanh ngưỡng không giật qua lại; ưu tiên không che con trỏ hơn không che thanh (bong bóng không chặn bấm) */
    let fl = false, fu = false;
    const atPtr = (px, py) => {
      if (!fl && px + 14 + w > vw - M) fl = true; else if (fl && px + 14 + w < vw - M - 32) fl = false;
      if (!fu && py + 18 + h > botY - M) fu = true; else if (fu && py + 18 + h < botY - M - 32) fu = false;
      let a = fl ? px - w - 10 : px + 14, b2 = fu ? py - h - 12 : py + 18;
      if (fu && b2 < topY + M) { fu = false; b2 = py + 18; }
      return [Math.max(M, Math.min(vw - w - M, a)), Math.max(fu ? topY + M : 0, Math.min(fu ? botY - h - M : vh - h - M, b2)), !fu];
    };
    const follow = L.mouse && L.x != null;
    if (follow) { const P = tstPtr || L; [x, y, below] = atPtr(P.x, P.y); }
    else if (L.day) { x = (vw - w) / 2; y = botY - h - 16; } /* o.day: vừa bấm xong thì sang màn khác, nằm giữa phía dưới để không che đầu màn mới */
    else if (L.r) { x = L.r.l + L.r.w / 2 - w / 2; y = L.r.t - h - 10; if (y < topY + M) { y = L.r.b + 10; below = true; } }
    else { x = (vw - w) / 2; y = topY + 12; } /* tự đến, không biết con trỏ (điện thoại): giữa, ngay dưới thanh trên cùng */
    if (!follow) { x = Math.max(M, Math.min(vw - w - M, x)); y = Math.max(topY + M, Math.min(botY - h - M, y)); }
    p.style.left = Math.round(x / Z) + 'px'; p.style.top = Math.round(y / Z) + 'px'; p.classList.add(below ? 'dn' : 'up', 'in'); if (follow && fl) p.classList.add('fr'); /* lật sang trái con trỏ: nền mở từ phải sang (phía con trỏ) */
    let done = false, tm = 0;
    let raf = 0;
    const mv = (e) => { if (e.pointerType && e.pointerType !== 'mouse') return; cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const [a, b2, dn] = atPtr(e.clientX, e.clientY); p.style.left = Math.round(a / Z) + 'px'; p.style.top = Math.round(b2 / Z) + 'px'; p.classList.toggle('dn', dn); p.classList.toggle('up', !dn); p.classList.toggle('fr', fl); }); /* fr: lật sang trái con trỏ, lúc tắt nền thu về phía con trỏ */ };
    if (follow && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) addEventListener('pointermove', mv, { passive: true }); /* giảm chuyển động: hiện cạnh con trỏ rồi đứng yên */
    const off = () => { removeEventListener('pointermove', mv); cancelAnimationFrame(raf); p.remove(); };
    p._close = (now) => { if (done) return; done = true; clearTimeout(tm); if (now) off(); else { p.classList.add('out'); setTimeout(off, 270); } }; /* vẫn bám con trỏ trong lúc mờ dần */
    tm = setTimeout(() => p._close(), ms);
    tstPop = p; p._t = Date.now(); p._w = type === 'warn' || type === 'err'; /* cảnh báo, lỗi: giữ ít nhất 3 giây trước khi tin khác (kể cả bấm) thay */
    const live = document.getElementById('toast-live-' + (type === 'err' || type === 'warn' ? 'assertive' : 'polite'));
    if (live) { live.textContent = ''; setTimeout(() => { live.textContent = msg; }, 60); }
    return { el: p, close: () => p._close() };
  };
  let tstQAt = 0, tstHid = [], tstHidOn = false;
  const tstHold = () => (tstPop && tstPop._t ? tstPop._t + (tstPop._w ? 3000 : 1500) : 0); /* lúc bong bóng đang hiện được phép bị thay */
  const tstEnq = (go, w) => { const now = Date.now(), at = Math.max(now, tstHold(), tstQAt); tstQAt = at + (w ? 3000 : 1500); if (at <= now) return go(); setTimeout(go, at - now); return null; };
  A.toast = (msg, o) => {
    if (typeof o === 'string') o = { type: o };
    o = o || {}; msg = String(msg == null ? '' : msg); if (!msg || !document.body) return null;
    const D = A.DISPLAY || {}, UT = A.UI_TEXT || {};
    const type = TST_IC[o.type] ? o.type : o.long ? 'warn' : /^(Đã|Xong|Hoàn thành|Cảm ơn)/.test(msg) ? 'ok' : 'info';
    /* Mức giữ chỗ khi phải bỏ bớt: lỗi > cảnh báo > tin quan trọng > thường */
    const rank = TST_RANK[type] + (o.sticky || o.long ? 0.5 : 0) + (type === 'err' || type === 'warn' ? 1 : 0);
    const ms = o.sticky ? 0 : +o.ms || (o.long ? Math.min(60, Math.max(2, +D.toastLongSecs || 10)) * 1000 : Math.max(Math.min(30, Math.max(2, +D.toastSecs || 4)) * 1000, Math.min(12000, msg.length * 60)) * (type === 'err' ? 1.5 : 1));
    /* Vừa bấm xong, thông báo thường: bong bóng cạnh con trỏ / nút. Ngắn hơn thẻ (đọc ngay tại chỗ mắt đang nhìn), câu dài vẫn đủ thời gian đọc */
    /* Lỗi luôn ra thẻ cố định (có nút đóng, ở lâu hơn): mắt người dùng có thể đã rời chỗ bấm */
    /* Mọi thông báo là bong bóng đen (anh 17/12/2026), kể cả lỗi và tin tự đến (học viên vào phòng, có người mới...): chuột thì bám con trỏ, chạm thì neo trên nút vừa chạm,
       tự đến mà không biết con trỏ thì giữa, dưới thanh trên cùng. Chỉ thẻ cố định khi cần bấm (action) hoặc phải ở tới khi xử lý (sticky).
       Tab đang ẩn: chờ quay lại mới hiện (Cổng Mentor còn có thông báo của máy). Thời gian: toastNearSecs (tối thiểu), long dùng toastLongSecs, lỗi gấp 1,5 */
    if (!o.sticky && !o.action && !document.body.classList.contains('tour-on')) {
      const nearMs = Math.round(Math.max(o.long ? Math.min(60, Math.max(2, +D.toastLongSecs || 10)) * 1000 : Math.max(Math.min(30, Math.max(2, +D.toastNearSecs || 5)) * 1000, Math.min(12000, msg.length * 80)), +o.ms || 0) * (type === 'err' ? 1.5 : 1));
      const click = tstLast && Date.now() - tstLast.t < TST_NEAR;
      const go = () => { tstHost(); const L0 = o.day ? { day: 1, t: Date.now() } : click ? null : tstPtr ? { mouse: true, x: tstPtr.x, y: tstPtr.y, t: Date.now() } : { t: Date.now() }; return tstNear(msg, type, nearMs, L0); };
      if (click) { const hw = tstPop && tstPop._w ? tstHold() - Date.now() : 0; if (hw > 0) { setTimeout(go, hw); return null; } return go(); } /* bấm ngay lúc đang có cảnh báo tự đến: không xóa cảnh báo trước 3 giây */
      /* Tin tự đến xếp hàng (QA 17/12/2026): mỗi bong bóng hiện ít nhất 1,5 giây rồi cái sau mới thay, không nuốt mất cái nào. Tab đang ẩn: gom lại,
         quay lại tab thì hiện lần lượt (tối đa 3 tin mới nhất, cùng chữ chỉ một lần) */
      const w = type === 'warn' || type === 'err';
      if (document.hidden) { tstHid = tstHid.filter((x) => x.msg !== msg && Date.now() - x.at < 60000).concat({ msg, go, w, at: Date.now() }).slice(-3); if (!tstHidOn) { tstHidOn = true; const v = () => { if (document.hidden) return; document.removeEventListener('visibilitychange', v); tstHidOn = false; const L = tstHid.filter((x) => Date.now() - x.at < 60000); tstHid = []; L.forEach((x) => tstEnq(x.go, x.w)); }; /* tin quá 60 giây khi quay lại thì bỏ (đã cũ) */ document.addEventListener('visibilitychange', v); } return null; }
      return tstEnq(go, w);
    }
    const h = tstHost(), key = o.key || msg;
    tstPlace(h);
    [...h.children].forEach((x) => { if (x._key === key) x._close(true); });
    const t = document.createElement('div');
    t.className = 'toast t-' + type;
    const xl = UT.toastClose || 'Đóng thông báo';
    t.innerHTML = '<span class="toast-ic flex-none w-7 h-7 rounded-[50%] grid place-items-center bg-card" aria-hidden="true">' + A.icon[TST_IC[type]](16) + '</span><div class="toast-tx flex-1 min-w-0 pt-0.75 wrap-anywhere"></div>' + (o.action ? '<button type="button" class="toast-act flex-none self-center [border:0] bg-card text-ink text-13 font-bold px-3 py-1.5 rounded-full cursor-pointer"></button>' : '') + '<button type="button" class="toast-x" aria-label="' + A.esc(xl) + '" title="' + A.esc(xl) + '">' + A.icon.x(16) + '</button>';
    t.querySelector('.toast-tx').textContent = msg;
    if (o.action) { const b = t.querySelector('.toast-act'); b.textContent = o.action.label; b.onclick = () => { close(); try { o.action.fn(); } catch (e) { /* bỏ qua */ } }; }
    let tm = 0, left = ms, at = 0, done = false;
    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const close = (now) => { if (done) return; done = true; clearTimeout(tm); if (now || calm) t.remove(); else { t.classList.add('out'); setTimeout(() => t.remove(), 180); } };
    /* Đang chạy tour / chế độ chỉ vào (thông báo bị ẩn): chưa đếm, để người học thấy sau */
    const run = () => { if (!ms || done) return; clearTimeout(tm); if (document.body.classList.contains('tour-on') || document.body.classList.contains('tpk-on')) { at = 0; tm = setTimeout(run, 1000); return; } at = Date.now(); tm = setTimeout(close, left); };
    const hold = () => { if (!ms || !at) return; clearTimeout(tm); left = Math.max(1500, left - (Date.now() - at)); at = 0; };
    t._key = key; t._rank = rank; t._close = close;
    t.addEventListener('mouseenter', hold); t.addEventListener('mouseleave', run);
    t.addEventListener('focusin', hold); t.addEventListener('focusout', run);
    t.addEventListener('touchstart', hold, { passive: true }); t.addEventListener('touchend', () => setTimeout(run, 1200), { passive: true });
    t.querySelector('.toast-x').onclick = () => close();
    h.insertBefore(t, h.firstChild);
    /* Tối đa 3 cái (điện thoại 2): bỏ cái hạng thấp nhất, cùng hạng thì cái cũ nhất */
    const cap = A.khopMan('(max-width:759px)') ? 2 : 3;
    const all = [...h.children].filter((x) => !x.classList.contains('out'));
    while (all.length > cap) { let k = all.length - 1; all.forEach((x, i) => { if (x._rank < all[k]._rank) k = i; }); all.splice(k, 1)[0]._close(true); }
    const live = document.getElementById('toast-live-' + (type === 'err' || type === 'warn' ? 'assertive' : 'polite'));
    if (live) { live.textContent = ''; setTimeout(() => { live.textContent = msg; }, 60); }
    run();
    return { el: t, close };
  };
  /* Đóng thông báo theo key (vd. hết lượt thì đóng cảnh báo "sắp hết lượt") */
  A.toastClose = (key) => { const h = document.querySelector('.toasts'); if (h) [...h.children].forEach((x) => { if (x._key === key && x._close) x._close(); }); };
})(window.App);
