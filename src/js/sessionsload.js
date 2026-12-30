/* Tải sau mã và nội dung chưa cần ở trang mở đầu (bản đóng gói index.html, mentor.html; gói chia ở scripts/chia-goi.js).
   Lý do: điện thoại yếu, mạng 3G phải tải hết bài học, đề thi mới thấy trang đầu. Gói mở đầu chỉ có khung app, khung buổi (tên buổi, số trang,
   loại trang), khung đề (thông tin trên thẻ đề); phần còn lại tải ngay sau khi trang đầu hiện, hoặc khi có người vào trang cần nó.
   - Tên gói: 'hoc' (mã học một buổi), 'sau' (mã các trang mở sau khác), 'react' (React, các màn mở ngay sau khi đăng nhập, next/man/index.ts), 'man' (các màn React khác, next/man/sau.ts, cần 'react' trước), 'khotu' (topic từ vựng), 'khochep' (bài nghe chép), 'de' (câu hỏi đề luyện, thi thử), 'main' (nội dung buổi khóa chính), mã khóa khác (nội dung buổi khóa đó).
   - window.ITTS_GOI = { tên gói: đường dẫn } do build.sh ghi. dev.html, admin.html nạp đủ ngay nên không có biến này: mọi gói coi như đã có.
   - Trang nào cần gói nào: A.goiCan(hash). app.js gọi trước khi vẽ: thiếu gói thì hiện màn chờ, gói tới tự vẽ lại; mất mạng thì có nút Thử lại.
   - Nội dung tới thì thay khung; bản admin đã xuất bản, bản nháp vẫn đè lên như cũ (content.js: A.contentLate, A.draftJoin). */
(function (A) {
  const G = window.ITTS_GOI || {}, st = {}, T = (k, d) => (A.UI_TEXT || {})[k] || d;
  let waits = [], failed = false;
  const MAIN = () => A.MAIN_COURSE || 'vstep-b1ft', ten = (cid) => (cid === MAIN() ? 'main' : cid); /* mã khóa → tên gói */
  const khung = (k) => { const L = k === 'main' ? A.VSTEP_SESSIONS : (A.COURSE_SESSIONS || {})[k]; return !!(L && L.__stub); };
  /* Gói đã có (hoặc không cần tải: admin đã xuất bản nội dung riêng cho khóa đó) */
  const co = (k) => (k === 'sau' || k === 'hoc' || k === 'khotu' || k === 'khochep' || k === 'de' || k === 'react' || k === 'man' ? !G[k] || st[k] === 'ok' : !khung(k));
  A.goiCo = (ks) => [].concat(ks).every(co);
  const BAI = () => ['main'].concat(Object.keys(A.COURSE_SESSIONS || {})).filter((k) => !co(k));

  /* Gói vừa tới: chạy các việc đang chờ mà nay đã đủ gói */
  A.goiXong = (k) => { st[k] = 'ok'; const w = waits.filter((x) => A.goiCo(x.ks)); waits = waits.filter((x) => !w.includes(x)); w.forEach((x) => { try { x.f(); } catch (e) { console.error(e); } }); if (k === 'sau') dispatchEvent(new Event('itts:sau')); };
  /* Gọi từ cuối gói nội dung buổi: c = { mã khóa: [buổi] }, v = nội dung khóa chính */
  A.sessionsArrive = (c, v) => {
    const C = A.COURSE_SESSIONS || (A.COURSE_SESSIONS = {}), ks = [];
    /* bản nháp chỉ giữ buổi đã sửa (__goi): ghép với nội dung thật (content.js) */
    const thay = (cu, moi, k, main) => { const goi = cu.__goi; A.draftBase(k, moi, main); return goi ? A.draftJoin(goi, moi) : moi; };
    if (v) { ks.push('main'); if (khung('main')) { if (A.qt) A.qt.migrateAll({ VSTEP_SESSIONS: v }); A.VSTEP_SESSIONS = thay(A.VSTEP_SESSIONS, v, '', true); } }
    Object.keys(c || {}).forEach((k) => { ks.push(k); if (khung(k)) { if (A.qt) A.qt.migrateAll({ COURSE_SESSIONS: { [k]: c[k] } }); C[k] = thay(C[k], c[k], k); } });
    ks.forEach(A.goiXong);
    /* đang ở trang khóa vừa tới (không phải màn chờ, không phải đang học): vẽ lại cho đủ nút sổ từ, ngữ pháp */
    const m = (A.loc.hash || '').split('?')[0].match(/^#\/khoa-hoc\/([\w-]+)$/);
    if (m && ks.includes(ten(m[1])) && A.rerenderView && !document.querySelector('.ss-wait')) A.rerenderView();
  };

  /* Tải lỗi: file không còn trên máy chủ vì vừa có bản mới thì tải lại trang lấy bản mới; mất mạng thì báo, cho Thử lại.
     Mỗi phiên bản chỉ tự tải lại một lần (nhớ theo tab, không theo ?r= trên địa chỉ: tab mở lâu qua nhiều lần đăng vẫn cứu được). Đang làm bài dở thì không tải lại */
  const hong = (k) => {
    st[k] = 'idle';
    const w = waits.filter((x) => x.ks.includes(k)); waits = waits.filter((x) => !w.includes(x));
    const bao = () => { failed = w.some((x) => x.ve); w.filter((x) => x.ve).forEach((x) => x.f()); failed = false; if (w.some((x) => !x.ve) && A.toast) A.toast(T('lessonLoadFail', 'Chưa tải được bài học. Kiểm tra mạng rồi thử lại.')); };
    const run = ((document.querySelector('meta[name="app-version"]') || {}).content || '').replace(/^\?v=/, '');
    if (!w.length || !window.fetch || (!w.some((x) => x.ve) && A.guardMsg && A.guardMsg())) return bao();
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json()).then((j) => { const k = 'itts-goi-' + (j && j.v); if (j && j.v && String(j.v) !== run && !sessionStorage.getItem(k)) { sessionStorage.setItem(k, '1'); location.replace(location.pathname + '?r=' + Date.now() + A.loc.hash); } else bao(); }).catch(bao);
  };
  A.goiHong = hong; /* bản Next: React dự phòng cũng không tải được (next/thanh-phan/goi.tsx) */
  A.goiTai = (ks) => [].concat(ks).forEach((k) => {
    if (co(k) || st[k] === 'loading' || !G[k]) return;
    st[k] = 'loading';
    const s = document.createElement('script'); s.src = G[k]; s.async = true;
    s.onload = () => { if (st[k] === 'loading' && !(k === 'man' && !co('react')) && !(k === 'react' && window.ITTS_CHO_REACT)) hong(k); /* man chờ react; bản Next: react chờ React của Next (next/thanh-phan/NoiReact.tsx) */ }; /* tải xong mà không chạy tới cuối (file bị cắt giữa chừng) */
    s.onerror = () => { s.remove(); hong(k); };
    document.head.appendChild(s);
  });
  /* Chạy f khi đủ các gói (tải ngay nếu thiếu) */
  A.goiKhi = (ks, f) => { ks = [].concat(ks); if (A.goiCo(ks)) return f(); waits.push({ ks, f }); A.goiTai(ks); };
  /* null = đã đủ gói; còn lại trả về HTML màn chờ và vẽ lại trang khi gói tới */
  A.goiCho = (ks) => {
    ks = [].concat(ks); if (A.goiCo(ks)) return null;
    const fail = failed, trang = ks.every((k) => k === 'react'); failed = false; /* trang: không chờ nội dung bài học nào */
    if (!fail) { waits = waits.filter((x) => !x.ve); waits.push({ ks, ve: 1, f: () => { if (document.querySelector('.ss-wait, #app[data-cho]') && A.reroute) A.reroute(); } }); A.goiTai(ks); }
    const esc = A.esc || ((x) => x);
    return `<section class="card empty ss-wait" aria-busy="${!fail}">${A.cam ? A.cam(fail ? 'sad' : 'think', 72) : ''}<p class="muted">${esc(trang ? T(fail ? 'pageLoadFail' : 'pageLoading', fail ? 'Chưa mở được trang. Kiểm tra mạng rồi thử lại.' : 'Đang mở trang…') : fail ? T('lessonLoadFail', 'Chưa tải được bài học. Kiểm tra mạng rồi thử lại.') : T('lessonLoading', 'Đang mở bài học…'))}</p>${fail ? `<button type="button" class="btn b-r" onclick="App.reroute()">${esc(T('lessonLoadRetry', 'Thử lại'))}</button>` : ''}</section>`;
  };
  /* Gói cần cho một đường dẫn. Trang của khách, Tư vấn, Trang chủ, Khóa học, trang khóa, giỏ hàng: chỉ cần 'react' (màn React khác: 'react' và 'man'); buổi học cần thêm 'hoc' và nội dung khóa đó; mọi trang khác cần cả 'hoc', 'sau' */
  const NHE = /^#\/?$|^#\/(tu-van|hoc-thu|hoc-cung-mentor|giao-vien-1-1|khoa-hoc|khoa-hoc\/[\w-]+|(chon-lo-trinh|kiem-tra-dau-vao)(\/[\w-]+)?|gio-hang|thanh-toan(\/.*)?)\/?$/;
  const BIET = /^(khoa-hoc|luyen-tap|thi-thu|module|tien-do|ho-so|lo-trinh|bai-giao|hoi-mentor|dang-ky-thi|cau-mau)$/;
  A.goiCan = (h) => {
    if (A.adminMode && A.adminMode()) return Object.keys(G); /* Sửa trực tiếp: dò chữ trong mọi nội dung nên cần đủ */
    h = String(h || '#/').split('?')[0]; if (NHE.test(h) || (/^#\/module\/?$/.test(h) && A.auth && A.auth.guest)) return ['react']; /* khách mở #/module: trang Học thử */
    /* Đường dẫn lạ, không phải trang nhận voucher (tên đổi được trong admin): chỉ cần thẻ Không tìm thấy, có trong gói react */
    const dau = (h.match(/^#\/([^/]*)/) || [])[1]; if (dau && !BIET.test(dau) && A.afi && !A.afi.la(dau)) return ['react'];
    const m = h.match(/^#\/khoa-hoc\/([\w-]+)\/(buoi-)?/), r = m && m[2] ? ['hoc', 'react', 'man'] : ['hoc', 'sau'];
    if (m) r.push(ten(m[1]));
    if (/^#\/(luyen-tap|thi-thu|tien-do)/.test(h)) r.push('de');
    if (!r.includes('react')) r.push(...(/^#\/(lo-trinh)/.test(h) ? ['react'] : ['react', 'man'])); /* màn viết bằng React */
    if (/^#\/module\/tu-vung/.test(h)) r.push('khotu'); if (/^#\/module\/nghe-chep/.test(h)) r.push('khochep');
    if (/^#\/module/.test(h)) r.push('main'); /* từ, bài mẫu của module lấy từ các buổi khóa chính */
    return r;
  };

  /* Bấm Hỏi Mentor lúc gói 'sau' chưa tới (views/mentor.js, trợ lý bé): chờ rồi mở. Gói tới thì hàm thật thay chỗ này */
  if (!co('sau') && !window.ITTS_ADMIN) A.mentorAsk = (x) => A.goiKhi('sau', () => A.mentorAsk(x));

  /* Tên gọi cũ, dùng cho nội dung buổi: cid bỏ trống = mọi khóa */
  A.sessionsFull = (cid) => (cid ? co(ten(cid)) : !BAI().length);
  A.sessionsLoad = () => A.goiTai(BAI());
  A.sessionsThen = (f, cid) => A.goiKhi(cid ? ten(cid) : BAI(), f);
  A.sessionsWait = (cid) => A.goiCho(ten(cid));

  /* Tải ngầm sau khi trang đầu đã vẽ xong, lần lượt từng gói để không tranh mạng: mã, rồi nội dung khóa đang học (khách: khóa học thử), rồi đề.
     Mạng tốt thì lấy nốt các khóa còn lại; mạng chậm, bật tiết kiệm dữ liệu thì khóa nào mở mới tải khóa đó */
  if (!window.ITTS_GOI || window.ITTS_ADMIN) return;
  const hang = () => {
    const own = (A.COURSES || []).filter((c) => c && c.owned).map((c) => c.id), my = A.myCourse && A.myCourse(), thu = !own.length && A.trialCourse && A.startExam && A.trialCourse(A.startExam());
    const N = navigator.connection || {}, tot = !N.saveData && (N.effectiveType || '') === '4g';
    return ['hoc', 'sau'].concat([own.includes(my) ? my : '', ...own, thu ? thu.id : ''].filter(Boolean).map(ten), 'react', 'man', 'de', tot ? BAI() : []).filter((k, i, a) => a.indexOf(k) === i && !co(k) && G[k]);
  };
  let loi = 0;
  const tiep = () => {
    let k = ''; try { k = hang()[0]; } catch (e) { k = ['hoc', 'sau'].find((x) => !co(x)) || ''; }
    if (!k) return;
    A.goiTai(k); const t0 = setInterval(() => { if (st[k] === 'loading') return; clearInterval(t0); if (co(k)) { loi = 0; tiep(); } else if (++loi < 6) setTimeout(tiep, 4000 * loi); }, 120);
  };
  addEventListener('online', () => { loi = 0; const b = document.querySelector('.ss-wait .btn'); if (b) b.click(); else tiep(); });
  const go = () => setTimeout(tiep, 50);
  if (document.readyState === 'complete') go(); else { addEventListener('load', go, { once: true }); setTimeout(() => { if (!co('sau') && st.sau !== 'loading') A.goiTai('sau'); }, 2500); /* ảnh tải lâu thì không chờ nữa */ }
})(window.App);
