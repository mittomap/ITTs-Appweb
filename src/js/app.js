/* Bộ định tuyến theo khóa '#/...' (thanh địa chỉ không có #: duong-dan.js) và khung ứng dụng. Không cần máy chủ hay bước build. */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const { icon, store } = A;
  const NAV = [
    ['#/', 'Trang chủ', 'home', /^#\/?$/],
    ['#/khoa-hoc', 'Khóa học', 'book', /^#\/(khoa-hoc|chon-lo-trinh|kiem-tra-dau-vao)/],
    ['#/lo-trinh', 'Lộ trình', 'flag', /^#\/lo-trinh/],
    ['#/luyen-tap', 'Luyện tập', 'test', /^#\/luyen-tap/],
    ['#/thi-thu', 'Thi thử', 'timer', /^#\/thi-thu/],
    ['#/module', 'Module khác', 'grid', /^#\/module/, 'Module'],
    ['#/dang-ky-thi', 'Đăng ký thi', 'reg', /^#\/dang-ky-thi/, 'Đăng ký'],
    ['#/hoi-mentor', 'Hỏi Mentor', 'mentor', /^#\/hoi-mentor/, 'Mentor'],
    ['#/tien-do', 'Tiến độ', 'chart', /^#\/tien-do/],
    ['#/ho-so', 'Hồ sơ', 'user', /^#\/ho-so/],
    ['#/so-tay', 'Sổ tay hướng dẫn', 'guide', /^#\/so-tay/]
  ];
  /* Khách (chưa đăng nhập, anh 22/12/2026 "thiết kế lại toàn bộ phần chưa đăng nhập"): ba mục Tìm lộ trình (Trang chủ, views/guest.js),
     Học thử (#/hoc-thu), Học phí (#/khoa-hoc bản khách). Tên sửa ở admin › Chữ trên app (gNav*) */
  const GNAV = () => { const U = (k, d) => String((A.UI_TEXT || {})[k] || d); return [
    ['#/tu-van', U('gNavFind', 'Tư vấn lộ trình'), 'sparkle', /^#\/(tu-van|chon-lo-trinh|kiem-tra-dau-vao)/], /* trang chủ khách (#/) là màn mở đầu, về bằng logo; tư vấn có đường dẫn riêng (22/12/2026, anh: "luôn bị kẹt ở đó, ko thể nào ra lại trang chủ") */
    ['#/hoc-thu', U('gNavTry', 'Học thử'), 'play', /^#\/(hoc-thu|luyen-tap|thi-thu|module)/],
    ['#/khoa-hoc', U('gNavFee', 'Học phí'), 'wallet', /^#\/khoa-hoc/]
  ]; };
  /* Sơ đồ URL: xem src/js/routes.js (tạo link bằng A.url.*). Link cũ (#/learn/v1, #/exam-reg...) tự chuyển sang link mới. */
  const ID = A.routeIds, D = A.decURI;
  /* Câu mẫu: chưa biết câu thuộc khóa nào tới khi có mã, nên chờ nội dung khóa ở đây. Các trang khác chờ gói ở cho() bên dưới */
  const waitV = (cid) => { const h = A.sessionsWait && A.sessionsWait(cid); return h ? { title: (A.UI_TEXT || {}).lessonLoading || 'Đang mở bài học…', html: () => h } : null; };
  const routes = [
    [/^#\/?$/, () => (A.auth && A.auth.guest ? A.homeGuest() : A.views.home())],
    [/^#\/lo-trinh$/, () => A.views.plan()],
    [/^#\/khoa-hoc$/, () => (A.auth && A.auth.guest ? null : A.views.courses())] /* khách: trang Học phí, ở render() */,
    [/^#\/hoc-thu$/, () => (A.views.tryHub ? A.views.tryHub() : null)],
    [/^#\/chon-lo-trinh(?:\/([\w-]+))?$/, (m) => A.views.goal(m[1])],
    [/^#\/kiem-tra-dau-vao(?:\/([\w-]+))?$/, (m) => A.views.placement(m[1])],
    [/^#\/khoa-hoc\/([\w-]+)\/so-cau-sai$/, (m) => (A.sessionsOf(m[1]).length ? A.views.mistakes(m[1]) : null)],
    [/^#\/khoa-hoc\/([\w-]+)$/, (m) => A.views.course(m[1])],
    [/^#\/khoa-hoc\/([\w-]+)\/buoi-(\d+)(?:\/(?:phan-(\d+)|(tu-danh-gia)))?$/, (m) => {
      const sid = ID.session(m[2], m[1]); if (!sid) return (A.findCourse(m[1]) && A.upcomingOf(m[1]).some((u) => String(u.no) === m[2]) ? A.views.lessonSoon(m[1], m[2]) : null);
      return A.views.lesson(sid, m[4] ? A.findSession(sid).parts.length : m[3] ? +m[3] - 1 : null);
    }],
    [/^#\/cau-mau$/, () => { const D = A.demoQ(); return D ? waitV(A.courseOfSession(D.sid) || 'vstep-b2') || A.views.demoQ() : null; }],
    [/^#\/luyen-tap$/, () => A.views.practice()],
    [/^#\/luyen-tap\/so-cau-sai$/, () => A.views.wbook('p')],
    [/^#\/thi-thu\/so-cau-sai$/, () => A.views.wbook('m')],
    [/^#\/luyen-tap\/luyen-nhanh$/, () => A.views.drill('daily')],
    [/^#\/luyen-tap\/dang-cau\/([\w-]+)$/, (m) => A.views.drill(ID.drill(m[1]))],
    [/^#\/luyen-tap\/bai-mentor\/([^/]+)$/, (m) => A.views.drill('', D(m[1]))],
    [/^#\/luyen-tap\/(core|doc|nghe|viet|noi|tong-hop)\/([^/]+)(\/khong-bam-gio|\/ket-qua)?$/, (m) => A.views.exam(ID.exam(m[1], m[2]), m[3] === '/ket-qua' ? 'xem' : m[3] ? 'luyen' : undefined)],
    [/^#\/thi-thu$/, () => A.views.mocks()],
    [/^#\/thi-thu\/([^/]+)$/, (m) => A.views.mock(ID.mock(m[1]))],
    [/^#\/module$/, () => (A.views.more ? A.views.more() : null)], /* khách không tải gói này: rẽ sang trang Học thử ở dưới */
    [/^#\/module\/tu-vung$/, () => A.views.vocab()],
    [/^#\/module\/tu-vung\/so-tay$/, () => A.views.vocabMine()],
    [/^#\/module\/tu-vung\/([^/]+)$/, (m) => A.views.vocab(D(m[1]))],
    [/^#\/module\/(luyen-go|nghe-chep)(?:\/([^/]+))?$/, (m) => A.views.write(ID.write(m[1]), m[2] && D(m[2]))],
    [/^#\/module\/nhin-tranh(?:\/([^/]+))?$/, (m) => A.views.pic(m[1] && D(m[1]))],
    [/^#\/module\/shadowing(?:\/([^/]+))?$/, (m) => A.views.shadow(m[1] && D(m[1]))],
    [/^#\/module\/cau-mau(?:\/([^/]+))?$/, (m) => A.views.phrases(m[1] && D(m[1]))],
    [/^#\/tien-do$/, () => A.views.progress()],
    [/^#\/so-tay(?:\/([\w-]+))?$/, (m) => A.views.guidebook(m[1] && D(m[1]))],
    [/^#\/ho-so(?:\/(?:ban-dong-hanh|thong-tin))?$/, () => A.views.profile()],
    [/^#\/ho-so\/danh-hieu$/, () => A.views.titles()],
    [/^#\/gio-hang$/, () => A.views.cart()],
    [/^#\/thanh-toan\/don-hang\/([\w-]+)$/, (m) => A.views.order(m[1])],
    [/^#\/thanh-toan(?:\/([\w-]+))?$/, (m) => A.views.checkout(m[1])],
    [/^#\/bai-giao$/, () => A.views.homework()],
    [/^#\/hoi-mentor$/, () => A.views.mentor()],
    [/^#\/dang-ky-thi$/, () => A.views.examReg()],
    [/^#\/dang-ky-thi\/moi$/, () => A.views.examRegNew()],
    [/^#\/dang-ky-thi\/([\w-]+)\/sua$/, (m) => A.views.examRegNew(m[1])],
    [/^#\/dang-ky-thi\/([\w-]+)$/, (m) => A.views.examRegDetail(m[1])]
  ];
  /* Trang cần tài khoản: khách chỉ thấy thẻ mời đăng nhập (anh 18/12/2026: khách chỉ thấy các gói và học thử) */
  const G0 = A.auth && A.auth.guest;
  const GUEST_WALL = [[/^#\/tien-do/, 'Tiến độ', 'page'], [/^#\/ho-so/, 'Hồ sơ', 'page'], [/^#\/dang-ky-thi/, 'Đăng ký thi', 'page'], [/^#\/lo-trinh$/, 'Lộ trình', 'page'], [/^#\/(luyen-tap|thi-thu|khoa-hoc\/[\w-]+)\/so-cau-sai$/, 'Sổ câu sai', 'page'], [/^#\/bai-giao/, 'Bài thầy giao', 'page'], [/^#\/hoi-mentor/, 'Hỏi Mentor', 'mentor']];
  const app = document.getElementById('app');
  let cur = null;

  function sideResume() {
    if (!(A.auth && A.auth.guest) && /^#\/?(khoa-hoc|tien-do)?\/?$/.test(A.loc.hash)) return ''; /* khối đầu trang đã có nút vào đúng buổi này */
    /* Theo khóa của chính học viên (A.heroCta ở pages.js): học tiếp, khóa đang soạn bài, hay học thử khi chưa mua */
    const H = A.heroCta ? A.heroCta() : null, U = (k, d) => A.esc((A.UI_TEXT || {})[k] || d);
    /* Chưa mua và đã học thử xong: thẻ mời chọn khóa thay vì biến mất (rà 18/12/2026) */
    if (H && H.pick) return '';
    if (H && !H.c && H.none && !(A.auth && A.auth.guest && /^(#\/?)?$/.test(A.loc.hash))) return `<a class="side-course" href="${H.href}"><small>${U('sideDoneS', 'Đã học thử xong')}</small><b>${U('sideDoneB', 'Chọn khóa để học tiếp')}</b><span class="sc-go">${A.esc(H.btn || '')} ${icon.next(16)}</span></a>`;
    if (!H || !H.c) return '';
    if (A.auth && A.auth.guest && ((A.guestExam && !A.examList().includes(A.guestExam())) || /^(#\/?)?$/.test(A.loc.hash))) return ''; /* khách: chưa chọn kỳ thi, hay đang ở Trang chủ (khối đầu trang đã có nút học thử) */ /* khách chưa chọn kỳ thi (hoặc Chưa rõ): chưa gợi ý khóa học thử */
    if (!H.s) return `<a class="side-course" href="${H.href}"><small>${A.esc(H.small)}</small><b>${A.esc(A.courseName(H.c))}</b><span class="sc-t">${A.esc(H.side || '')}</span><span class="sc-go">${A.esc(H.btn)} ${icon.next(16)}</span></a>`;
    const s = H.s;
    return `<a class="side-course" href="${H.href}"><small>${A.esc(H.small)}</small><b>${A.esc(A.courseName(H.c))} · Bài ${s.no}</b><span class="sc-t">${U('sideTopic', 'Chủ đề')}: ${A.esc(s.title)}</span>
      <span class="bar"><i style="width:${H.pct}%"></i></span><span class="sc-go">${H.started ? 'Học tiếp' : 'Bắt đầu'} ${icon.next(16)}</span></a>`;
  }
  function shell(v, hash) {
    const TA = { '#/so-tay': 'guidebook', '#/khoa-hoc': 'courses', '#/luyen-tap': 'practice', '#/thi-thu': 'mock', '#/module': 'modules', '#/dang-ky-thi': 'examreg', '#/hoi-mentor': 'mentor', '#/tien-do': 'progress' }; /* mã chỗ chỉ của tour hướng dẫn (tour.js) */
    const hwN = A.mhwList ? A.mhwList().filter((h) => !h.res).length : 0; /* bài Mentor giao chưa làm: số đỏ trên menu Luyện tập */
    const G = A.auth && A.auth.guest; /* khách (chưa đăng nhập, auth.js): bỏ các mục cần tài khoản */
    const mOn = !G && !!A.mentor && !(A.MENTOR_ROOM && A.MENTOR_ROOM.on === false) && (() => { const M = A.mentor(); return (M.unl && M.uLeft > 0) || M.left > 0 || !!M.pend; })(); /* M.pend: Mentor tháng đã mua, chưa bấm Bắt đầu */
    const navLinks = (cls) => (G && A.views.guestFind && A.goalState && A.goalState.on() ? GNAV() : NAV.filter((n) => !G || /^#\/(luyen-tap|thi-thu)?$/.test(n[0]))) /* khách: Tìm lộ trình, Học thử, Học phí (22/12/2026); tắt trang chọn lộ trình thì về Trang chủ, Luyện tập, Thi thử */.filter((n) => n[0] !== '#/dang-ky-thi' || !A.examRegFor || A.examRegFor()).filter((n) => G || !A.hien || ((n[0] !== '#/lo-trinh' || A.hien('lotrinh')) && (n[0] !== '#/tien-do' || A.hien('tiendo')))) /* ai thấy mục nào: loai-hv.js */.filter((n) => cls === 'nav-a' || !/^#\/(lo-trinh|tien-do|ho-so|so-tay|module|dang-ky-thi)$/.test(n[0])).filter((n) => cls === 'nav-a' || (n[0] === '#/hoi-mentor' ? mOn : true)) /* thanh dưới điện thoại: bốn mục học, thêm Mentor nếu có gói, các mục còn lại ở nút Thêm (A.moreSheet, views/hub.js; 22/12/2026) */.map((n) => `<a class="${cls}" href="${n[0]}"${TA[n[0]] ? ` data-tour-at="${TA[n[0]]}"` : ''} aria-label="${n[1]}" aria-current="${n[3].test(hash) ? 'page' : 'false'}">${icon[n[2]](cls === 'nav-a' ? 20 : 22)}<span>${cls === 'nav-a' ? n[1] : n[4] || n[1]}</span>${n[0] === '#/luyen-tap' && hwN ? `<i class="nav-n" title="${A.uiTx ? A.uiTx('hwBadge', { n: hwN }) : hwN}">${hwN}</i>` : ''}</a>`).join('');
    const bare = !!v.bare; /* màn một việc (nhập mã, voucher, trang trưởng nhóm): thanh trên chỉ có logo, không menu bán hàng, không thanh dưới (anh 22/12/2026) */
    const gTop = !bare && G && A.views.guestFind && A.goalState && A.goalState.on(); /* khách: khung riêng, thanh trên có 3 mục, không menu trái (thiết kế lại 22/12/2026) */
    const brand = `<a class="brand" href="#/" aria-label="The Tutors – You deserve better, về trang chủ"><span class="brand-logo"><img class="lg-light" src="assets/logo.png?v=1798156391" alt="The Tutors – You deserve better" width="160" height="82"></span></a>`;
    return `<div class="shell">
      <aside class="side" aria-label="Điều hướng chính">${brand}<nav class="stack" style="gap:4px" data-tour-at="nav">${navLinks('nav-a')}</nav>
        ${sideResume()}</aside>
      <div class="page">${A.tryBar ? A.tryBar(hash) : ''}<header class="topbar${v.crumb ? ' has-crumb' : ''}${gTop ? ' g-top' : ''}${bare ? ' b-top' : ''}">${brand}${gTop ? `<nav class="g-tnav" aria-label="Điều hướng khách">${navLinks('g-tn')}</nav>` : ''}${v.crumb ? `<div class="crumb"><a class="ib" href="${v.crumb[0]}" aria-label="Quay lại ${v.crumb[1]}">${icon.back()}</a><nav aria-label="Đường dẫn"><a href="${v.crumb[0]}">${v.crumb[1]}</a><span aria-hidden="true">›</span><h1>${v.title}</h1></nav></div>` : `<h1>${v.title}</h1>`}
        ${A.adminToggle ? A.adminToggle() : A.SHOW_ADMIN_LINK ? `<a class="chip-stat chip-adm" href="admin.html" data-tour-at="admin" aria-label="Trang quản trị" title="Trang quản trị">${icon.gear(18)}<span class="chip-adm-l">Quản trị</span></a>` : ''}<div class="stats">${bare ? '' : G ? `${A.cartChip ? A.cartChip() : ''}${A.tourBtn ? A.tourBtn() : ''}<button type="button" class="chip-stat chip-btn chip-login" data-login="">${icon.user(18)}<span>${A.esc((A.UI_TEXT || {}).loginTitle || 'Đăng nhập')}</span></button>` : `<button type="button" class="chip-stat chip-btn chip-streak" data-streak data-tour-at="stats" title="Xem lịch chuỗi ngày học" aria-haspopup="dialog">${icon.flame()}<span class="vh">Chuỗi ngày học, xem lịch</span>${store.streak()}</button>${A.cartChip ? A.cartChip() : ''}${A.tourBtn ? A.tourBtn() : ''}<a class="chip-stat" href="#/ho-so" data-tour-at="profile" style="text-decoration:none;color:var(--ink)">${icon.user(18)}<span class="vh">Hồ sơ</span></a>`}</div></header>
        <main class="content" id="view"${v.re ? ' data-re' : ''}>${v.html()}</main></div>
      <nav class="tabbar" data-tour-at="nav" aria-label="Điều hướng chính">${navLinks('tab')}${G ? '' : `<button type="button" class="tab" data-hub="more" data-tour-at="more" aria-haspopup="dialog" aria-current="${/^#\/(tien-do|ho-so|so-tay|module|dang-ky-thi|bai-giao|lo-trinh|danh-hieu)/.test(hash) || (!mOn && /^#\/hoi-mentor/.test(hash)) ? 'page' : 'false'}">${icon.more(22)}<span>${A.esc(A.uiTx('hbMore'))}</span></button>`}</nav></div>`;
  }

  /* Chặn rời bài đang làm: mọi đường thoát (nút back trong app, back trình duyệt, menu) đều hỏi trước */
  /* Link cũ đổi ngay sang link mới (thay mục lịch sử, không thêm), để nút quay lại của trình duyệt không vấp vào link cũ */
  const canon = () => { let h = A.loc.hash || '#/', n = A.legacyHash(h);
    /* Link Tư vấn lộ trình gửi cho khách mà người mở đã đăng nhập: sang tab Tư vấn đạt mục tiêu của trang Khóa học */
    if (!G0 && /^#\/tu-van\/?$/.test(h)) { n = '#/khoa-hoc'; try { sessionStorage.setItem('itts-courses-tab', 'goal|' + (A.COURSES.some((c) => c.owned) ? 1 : 0)); } catch (e) { /* bỏ qua */ } }
    if (!G0 && !(A.auth && A.auth.trial) && /^#\/hoc-thu\/?$/.test(h)) n = '#/'; /* trang Học thử viết cho khách ("chưa cần tài khoản"): đã đăng nhập thì Trang chủ có khối học thử riêng */
    if (n && n !== h) { history.replaceState(null, '', n); return n; } return h; };
  /* Màn hình tự đổi trạng thái bên trong (vd. chuyển phần trong buổi học) thì cập nhật URL theo, không thêm mục lịch sử */
  const syncPath = () => {
    const p = cur && cur.path && cur.path(); if (!p || p === A.loc.hash || A.loc.hash !== shown) return; /* đang chuyển trang thì thôi */
    history.replaceState(history.state, '', p); if (trail[trail.length - 1] === shown) trail[trail.length - 1] = p; shown = p;
  };
  A.syncPath = syncPath;
  let shown = canon();
  const trail = [shown], scrollMem = {};
  const guardMsg = () => { if (!cur) return null; if (cur.guard) return cur.guard(); const a = document.querySelector('a[data-guard]'); return a && a.dataset.guard ? a.dataset.guard : null; };
  A.guardMsg = guardMsg;
  /* Sang trang khác mà vẫn trong khung (menu trái, thanh trên, thanh tab): chỉ thay vùng nội dung, khung giữ nguyên tại chỗ (sửa chỗ đổi bằng A.morph)
     để menu không nháy, logo không tải lại, menu trái giữ chỗ đang cuộn. Vùng nội dung luôn dựng mới (mount() của màn gắn sự kiện vào phần tử mới).
     Vì khung được giữ lại: màn không được gắn sự kiện thẳng vào phần tử của khung (dùng bắt sự kiện chung trên document) và không chèn thêm phần tử vào khung (morph sẽ gỡ) */
  function swapShell(v, hash, giu) { /* giu: chỉ cập nhật khung, để nguyên vùng nội dung (màn React) */
    if (giu && (!A.morph || app.children.length !== 1 || !app.querySelector('.shell > .side') || !app.querySelector('.topbar') || !app.querySelector('.tabbar'))) return; /* khung không như mong đợi: thà để số cũ còn hơn xóa màn đang làm */
    const html = shell(v, hash), old = app.firstElementChild;
    if (!A.morph || !old || !old.classList.contains('shell') || app.children.length !== 1) { app.innerHTML = html; return; }
    const tpl = document.createElement('template'); tpl.innerHTML = html;
    const nw = tpl.content.firstElementChild, parts = ['.side', '.topbar', '.tabbar', '#view'].map((s) => [old.querySelector(s), nw.querySelector(s)]);
    if (parts.some(([o, n]) => !o || !n)) { app.innerHTML = html; return; }
    parts.forEach(([o, n], i) => { if (i === 3) { if (!giu) o.replaceWith(n); return; } for (const a of [...o.attributes]) if (!n.hasAttribute(a.name)) o.removeAttribute(a.name); for (const a of [...n.attributes]) if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); A.morph(o, n.innerHTML); });
  }
  let lastRi = null, daKeo = false; /* daKeo: lần vẽ này đã cuộn tới một khối, A.reroute không trả về chỗ cũ */
  /* Bản đóng gói: trang cần gói chưa tải (sessionsload.js) thì hiện màn chờ, gói tới tự vẽ lại. Đường dẫn lạ (trang voucher [afi] đổi tên được) thì màn chờ không có menu, để khỏi nháy menu rồi mất.
     Tài khoản mẫu cần dựng dữ liệu từ nội dung thật (demo.js): chờ đủ gói rồi mới dựng */
  const cho = (hash) => {
    const ks = (A.goiCan ? A.goiCan(hash) : []).concat((A.demo && A.demo.can) || []), h = ks.length ? A.goiCho(ks) : null;
    if (h == null) { if (A.demo && A.demo.can) A.demo.dung(); return null; }
    return { cho: 1, dang: /aria-busy="true"/.test(h), title: /aria-busy="false"/.test(h) ? 'Chưa mở được trang' : ks.every((k) => k === 'react') ? A.uiTx('pageLoading') : (A.UI_TEXT || {}).lessonLoading || 'Đang mở bài học…', bare: !NAV.some((n) => n[3].test(hash)) && !routes.some((r) => r[0].test(hash)), html: () => h };
  };
  /* Khách bấm nút trên màn mở đầu có sẵn trong index.html lúc app chưa tới (scripts/trang-goi.js): app vẽ xong thì bấm giúp đúng nút đó */
  function bamGiup(boQua) {
    document.removeEventListener('click', window.__bamNghe, true); window.__bamNghe = null;
    const b = !boQua && window.__bamSom >= 0 && /^#\/?(\?|$)/.test(shown || '#/') && app.querySelectorAll('button')[window.__bamSom];
    if (b && JSON.stringify(b.dataset) === window.__bamLa) setTimeout(() => b.click(), 0); /* chỉ khi còn ở Trang chủ và đúng là nút đó: đã sang trang khác thì nút cùng số thứ tự là nút khác */
  }
  function render() {
    if (A.applyBuddyTheme) A.applyBuddyTheme(); /* màu nhấn theo bé, sau khi nội dung từ admin đã nạp */
    if (A.applyUiZoom) A.applyUiZoom(); /* cỡ hiển thị trên máy tính (admin: Cài đặt › Cỡ hiển thị) */
    const hash = canon();
    const msg = !A._skipGuard && hash !== shown ? guardMsg() : null;
    A._skipGuard = false;
    if (!msg && hash !== shown && A.pagerReset) A.pagerReset(); /* sang trang khác: danh sách chia trang mở lại từ trang 1 */
    if (msg) {
      history.pushState(null, '', shown);
      A.dialog({ title: 'Thoát khỏi bài đang làm?', html: `<p class="muted">${A.esc(msg)}</p>`, art: A.cam ? A.cam('think', 72) : '', ok: 'Thoát', cancel: 'Ở lại làm tiếp', cls: 'dlg-sm' })
        .then((ok) => { if (ok) { A._skipGuard = true; A.loc.hash = hash; } });
      return;
    }
    /* Nhớ vị trí cuộn của trang đang rời; nếu là quay lại trang trước thì trả về đúng chỗ cũ */
    scrollMem[shown] = scrollY;
    const isBack = trail.length > 1 && trail[trail.length - 2] === hash;
    if (isBack) trail.pop(); else if (trail[trail.length - 1] !== hash) trail.push(hash);
    if (trail.length > 50) trail.splice(0, trail.length - 50);
    shown = hash;
    if (cur && cur.unmount) cur.unmount();
    if (A.tts) A.tts.stop(); /* rời màn hình nào thì tắt tiếng đang đọc */
    let v = null, ri = -1;
    const wall = G0 && A.loginWall && GUEST_WALL.some((x) => x[0].test(hash)); /* thẻ mời đăng nhập có sẵn ở gói mở đầu, khỏi chờ */
    const w8 = wall ? null : cho(hash); if (w8) v = w8;
    /* Khách mở trang đầu: màn có sẵn trong index.html đang hiện thì giữ nguyên, gói React tới mới vẽ đè (không nháy màn chờ). Tải lỗi thì hiện nút Thử lại như trang khác */
    if (w8 && window.__bamNghe && !cur && w8.dang && /^#\/?(\?|$)/.test(hash)) { app.dataset.cho = '1'; return; }
    delete app.dataset.cho;
    for (let i = 0; !v && !wall && i < routes.length; i++) { const m = hash.match(routes[i][0]); if (m) { v = routes[i][1](m); ri = i; break; } }
    if (!v && !wall && A.afiRoute) v = A.afiRoute(hash); /* luồng [afi]: đường dẫn đổi được trong admin (A.AFI.slug) */
    /* Khách mở trang cần tài khoản (link cũ, gõ tay): thẻ mời đăng nhập thay cho trang */
    if (A.auth && A.auth.trial && /^#\/(gio-hang|thanh-toan)/.test(hash) && A.tryLeaveBuy) { A.tryLeaveBuy().then((ok) => { if (!ok) A.loc.hash = '#/'; }); return; } /* dùng thử: không thanh toán giả */
    if (G0 && A.loginWall) { const w = GUEST_WALL.find((x) => x[0].test(hash)); if (w) v = A.loginWall(w[1], w[2]); }
    /* Khách mở trang không có trong menu khách (Khóa học, Module, Hỏi Mentor): về Trang chủ, cuộn tới bảng so sánh khóa / Module */
    let gGo = '';
    /* Khách mở link bài kiểm tra đầu vào cũ: làm ngay trong khung Tìm lộ trình ở Trang chủ (anh 22/12/2026: không mở trang mới) */
    const G1 = G0 && !w8; /* đang chờ gói thì để màn chờ, gói tới mới rẽ */
    const kt = G1 && A.views.guestFind && A.gfStartTest && A.goalState && A.goalState.on() && hash.match(/^#\/kiem-tra-dau-vao(?:\/([\w-]+))?$/);
    if (kt) { A.gfStartTest(kt[1] ? kt[1].toUpperCase() : ''); v = A.views.guestFind('ask'); history.replaceState(history.state, '', location.pathname + location.search + '#/tu-van'); }
    else if (G1 && A.views.guestFind && A.goalState && A.goalState.on() && /^#\/tu-van\/?$/.test(hash)) v = A.views.guestFind('ask');
    else if (G1 && A.views.tryHub && A.goalState && A.goalState.on() && /^#\/(khoa-hoc|module)\/?$/.test(hash)) { if (/khoa-hoc/.test(hash)) v = A.views.guestFee ? A.views.guestFee() : A.views.guestHome(true); else { v = A.views.tryHub(); gGo = 'g-mods'; history.replaceState(history.state, '', location.pathname + location.search + '#/hoc-thu'); } }
    else if (G1) { const g = [[/^#\/khoa-hoc\/?$/, 'g-cmp'], [/^#\/module\/?$/, 'g-mods']].find((x) => x[0].test(hash)); if (g) { if (g[1] === 'g-cmp' && A.guestExam && !A.examList().includes(A.guestExam())) { A.store.get().gExam = 'VSTEP'; A.store.save(); } v = A.homeGuest(); gGo = g[1]; history.replaceState(history.state, '', location.pathname + location.search + '#/'); } }
    v = v || A.views.notFound();
    cur = v;
    document.title = v.title + ' · The Tutors';
    /* Hiệu ứng chuyển trang (18/12/2026, anh: "chuyển trang hơi kém"): chỉ khi sang màn khác (khác mẫu đường dẫn), không khi lần đầu mở app,
       vẽ lại sau khi sửa nội dung (A.reroute) hay bấm chương / mục con trong cùng một màn (Sổ tay, Từ vựng...) */
    const anim = !A._noPageIn && lastRi !== null && ri !== lastRi;
    A._noPageIn = false; lastRi = ri;
    if (v.full) { app.innerHTML = `<div id="full"${v.re ? ' data-re' : ''}></div>`; v.mount(document.getElementById('full')); }
    else { swapShell(v, hash); if (v.mount) v.mount(); }
    syncPath();
    window.scrollTo(0, isBack && scrollMem[hash] ? scrollMem[hash] : 0);
    if (anim && A.pageIn) A.pageIn(document.getElementById(v.full ? 'full' : 'view'), isBack);
    if (/\/ban-dong-hanh$/.test(hash)) { const el = document.getElementById('buddy'); if (el) { el.scrollIntoView(); daKeo = true; } }
    if (gGo) { const el = document.getElementById(gGo); if (el) { el.scrollIntoView({ block: 'start' }); daKeo = true; } }
    if (A.onRendered) A.onRendered();
    if (window.__bamNghe) bamGiup(v.cho);
    if (A.titles && !v.full && !v.cho) A.titles.check(600); /* danh hiệu mới đủ điều kiện mà chưa chúc mừng (không bật giữa bài đang làm) */
  }
  A.rerenderView = () => rerender();
  A.veKhung = () => { if (cur && cur.re) swapShell(cur, A.loc.hash || '#/', true); }; /* màn React: số trên khung (chuỗi ngày, giỏ hàng) đổi mà ruột không phải vẽ lại */
  /* Vẽ lại màn hình hiện tại từ đầu (sau khi nội dung vừa được sửa): không hỏi "thoát bài", giữ nguyên URL */
  A.reroute = () => { const y = scrollY; A._skipGuard = true; A._noPageIn = true; daKeo = false; shown = canon(); render(); if (!daKeo) scrollTo(0, y); };
  A.curView = () => cur;
  /* Vẽ lại màn hình hiện tại (bấm lọc, đổi tab, chọn kỳ thi...) mà không làm trang nhảy:
     neo vào chính nút vừa bấm, vẽ xong thì cuộn sao cho nút đó đứng đúng chỗ cũ trên màn hình (phần phía trên có cao thấp đi cũng không xê dịch).
     Nội dung ngắn đi (lọc còn ít thẻ) thì giữ tạm khoảng trống cuối trang để trình duyệt không tự kéo trang lên; khoảng trống tự thu lại khi cuộn lên.
     Giữ cả vị trí cuộn của menu bên trái và chỗ đang chọn bằng bàn phím. */
  const anchorKey = (el) => { const d = Object.keys(el.dataset || {}); return el.tagName.toLowerCase() + d.map((k) => `[data-${k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())}="${CSS.escape(el.dataset[k])}"]`).join('') + (el.name ? `[name="${CSS.escape(el.name)}"]` : '') + (!d.length && !el.name && el.id ? '#' + CSS.escape(el.id) : ''); };
  function rerender(anchor) {
    if (!cur || cur.full) return;
    /* Màn React (next/man): khung cập nhật như thường, ruột do React sửa đúng chỗ đổi nên trạng thái đang làm còn nguyên */
    if (cur.re) { A.giuCho(anchor && anchor.isConnected && !anchor.closest('.side, .tabbar, .topbar') ? anchor : null, () => { swapShell(cur, A.loc.hash || '#/', true); cur.re(); }); return; }
    const y = scrollY, side = app.querySelector('.side'), sideY = side ? side.scrollTop : 0;
    let key = null, idx = 0, top = 0, focused = false;
    if (anchor && anchor.isConnected && app.contains(anchor) && !anchor.closest('.side, .tabbar, .topbar')) {
      key = anchorKey(anchor);
      if (/\[|#/.test(key)) { idx = [...app.querySelectorAll(key)].indexOf(anchor); top = anchor.getBoundingClientRect().top; focused = document.activeElement === anchor; } else key = null;
    }
    /* Hàng nút cuộn ngang (điện thoại): nhớ đã kéo sang đâu để vẽ lại không bật về đầu hàng */
    const sx = []; if (key) for (let e = anchor.parentElement, d = 1; e && e !== app; e = e.parentElement, d++) if (e.scrollLeft || e.scrollTop) sx.push([d, e.scrollLeft, e.scrollTop]);
    if (cur.soft && A.morph && app.firstChild) A.morph(app, shell(cur, A.loc.hash || '#/')); else app.innerHTML = shell(cur, A.loc.hash || '#/');
    { const vw = document.getElementById('view'); if (cur.mount && vw && !vw.textContent.trim()) cur.mount(); } /* màn tự vẽ trong mount() (Luyện nhanh, Shadowing, Câu mẫu, Nhìn tranh): vẽ lại khung thì phải vẽ lại ruột, không thì trắng trang */
    const side2 = app.querySelector('.side'); if (side2) side2.scrollTop = sideY;
    let ty = y;
    const el = key && idx >= 0 ? app.querySelectorAll(key)[idx] : null;
    if (el) sx.forEach(([d, l, t]) => { let e = el; for (let k = 0; k < d && e; k++) e = e.parentElement; if (e) { e.scrollLeft = l; e.scrollTop = t; } });
    if (el && el.getClientRects().length) { ty = Math.max(0, scrollY + el.getBoundingClientRect().top - top); if (focused) el.focus({ preventScroll: true }); }
    cuonVe(ty, el);
  }
  /* Cuộn tới ty. Nội dung ngắn đi thì giữ tạm khoảng trống cuối trang. el là nút lọc thì trượt nhẹ để cả cụm nút lọc nằm sát dưới thanh trên cùng, người học thấy ngay danh sách bên dưới đã đổi */
  function cuonVe(ty, el) {
    const view = document.getElementById('view');
    /* scrollY, innerHeight, getBoundingClientRect, scrollHeight của trang: px màn hình; offsetHeight, style: px trang (khác nhau khi thu cỡ hiển thị, xem A.zf) */
    const zf = A.zf ? A.zf() : 1;
    const room = (y2) => { const lack = y2 + innerHeight - document.documentElement.scrollHeight; if (view && lack > 0) view.style.minHeight = view.offsetHeight + lack / zf + 'px'; };
    room(ty); scrollTo(0, ty);
    const grp = el && !el.closest('[data-nosnap], .field') && filterTop(el); /* .field: câu hỏi trong biểu mẫu, không phải hàng lọc; data-nosnap: trang muốn đứng yên khi bấm lọc (Luyện tập, anh dặn 16/12/2026) */
    if (grp) {
      const bar = app.querySelector('.topbar'), off = (bar ? bar.getBoundingClientRect().bottom : 0) + 12;
      const y2 = Math.max(0, Math.round(scrollY + grp.getBoundingClientRect().top - off));
      if (Math.abs(y2 - scrollY) > 4) { room(y2); padHold = Date.now() + 1200; scrollTo({ top: y2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    }
  }
  /* Màn React: vẽ lại bằng ve() mà nút vừa bấm đứng yên trên màn hình, như rerender() ở trên */
  A.giuCho = (el, ve) => {
    const y = scrollY, top = el ? el.getBoundingClientRect().top : 0, nhom = el && document.activeElement === el ? el.parentElement : null; ve();
    /* Nút vừa bấm không còn (chọn 3 giờ mà mức cao nhất của lộ trình mới là 2 giờ): chuyển chỗ đang chọn sang nút được chọn trong cùng nhóm, người dùng bàn phím không bị đưa về đầu trang */
    if (nhom && !el.isConnected) { const at = [...el.attributes].find((x) => /^data-/.test(x.name)), chon = '[aria-checked="true"]', n = at && (app.querySelector(`[${at.name}="${CSS.escape(at.value)}"]${chon}`) || nhom.querySelector(`[${at.name}]${chon}`)); if (n) n.focus({ preventScroll: true }); }
    const con = el && el.isConnected && el.getClientRects().length > 0;
    cuonVe(con ? Math.max(0, scrollY + el.getBoundingClientRect().top - top) : y, con ? el : null);
  };
  /* Cụm nút lọc chứa nút vừa bấm: lấy hàng trên cùng của các hàng lọc liền nhau (vd. VSTEP/APTIS + kỹ năng ở Luyện tập) */
  const FROW = '.filters, .seg, .ws-f, .c-tabs';
  function filterTop(el) {
    const f = el.closest('.filters, .seg, .ws-f'); if (!f || !app.querySelector('#view').contains(f)) return null;
    let t = f.closest('.c-tabs, .sec-h') || f;
    while (t.previousElementSibling && t.previousElementSibling.matches(FROW)) t = t.previousElementSibling;
    return t;
  }
  let padHold = 0;
  /* Thu khoảng trống tạm ở trên khi người học cuộn lên (không bao giờ làm trang tự dịch; chờ trượt xong mới thu) */
  addEventListener('scroll', () => {
    const view = document.getElementById('view'); if (!view || !view.style.minHeight || Date.now() < padHold) return;
    const zf = A.zf ? A.zf() : 1, extra = document.documentElement.scrollHeight - (scrollY + innerHeight); if (extra <= 0) return;
    const h = view.offsetHeight - extra / zf; view.style.minHeight = h > 0 ? h + 'px' : '';
  }, { passive: true });

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled || !cur) return;
    if (b.dataset.pgr != null) { const id = A.pagerGo(b), dir = b.dataset.pgd; rerender(cur.re ? null : b); /* màn React giữ nguyên nút trong trang, neo theo nút thì lệch với pagerTop */ A.pagerTop(id, dir); return; } /* thanh chia trang dùng chung (A.pager, util.js) */
    if (!cur.onClick) return;
    if (b.getAttribute('aria-disabled') === 'true' && !b.dataset.part && !b.dataset.jump && !b.dataset.locked && !b.dataset.ses && !b.dataset.goto) return;
    const r = cur.onClick(b, e); if (r === true) rerender(b); syncPath();
  });
  document.addEventListener('input', (e) => { if (cur && cur.onInput) cur.onInput(e); });
  document.addEventListener('change', (e) => { if (cur && cur.onChange && cur.onChange(e) === true) rerender(e.target); });
  document.addEventListener('keydown', (e) => { if (cur && cur.onKey) { cur.onKey(e); syncPath(); } });
  window.addEventListener('hashchange', render);
  window.addEventListener('pagehide', () => { if (A.tts) A.tts.stop(); });
  render();
})(window.App);
