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
    ['#/ho-so', 'Hồ sơ', 'user', /^#\/ho-so/]
  ];
  /* Khách (chưa đăng nhập, anh 22/12/2026 "thiết kế lại toàn bộ phần chưa đăng nhập"): năm mục Tư vấn lộ trình,
     Học thử (#/hoc-thu), Học phí (#/khoa-hoc bản khách), Học cùng Mentor, Giáo viên 1-1 (anh 30/12/2026; ẩn khi tắt bán). Mục thứ năm trong hàng là tên ngắn ở thanh dưới điện thoại. Tên sửa ở admin › Chữ trên app (gNav*) */
  const GNAV = () => { const U = (k, d) => String((A.UI_TEXT || {})[k] || d); return [
    ['#/tu-van', U('gNavFind', 'Tư vấn lộ trình'), 'sparkle', /^#\/(tu-van|chon-lo-trinh|kiem-tra-dau-vao)/, U('gNavFindS', 'Tư vấn')], /* trang chủ khách (#/) là màn mở đầu, về bằng logo; tư vấn có đường dẫn riêng (22/12/2026, anh: "luôn bị kẹt ở đó, ko thể nào ra lại trang chủ") */
    ['#/hoc-thu', U('gNavTry', 'Học thử'), 'play', /^#\/(hoc-thu|luyen-tap|thi-thu|module)/],
    ['#/khoa-hoc', U('gNavFee', 'Học phí'), 'wallet', /^#\/khoa-hoc/],
    ['#/hoc-cung-mentor', U('gNavMen', 'Học cùng Mentor'), 'mentor', /^#\/hoc-cung-mentor/, U('gNavMenS', 'Mentor')],
    ['#/giao-vien-1-1', U('gNavGv', 'Giáo viên 1-1'), 'cap', /^#\/giao-vien-1-1/, U('gNavGvS', 'Giáo viên')]
  ].filter((n) => !A.NGUOI[n[0]] || A.nguoiKy(A.NGUOI[n[0]]).length); };
  /* Sơ đồ URL: xem src/js/routes.js (tạo link bằng A.url.*). Link cũ (#/learn/v1, #/exam-reg...) tự chuyển sang link mới. */
  const ID = A.routeIds, D = A.decURI;
  /* Câu mẫu: chưa biết câu thuộc khóa nào tới khi có mã, nên chờ nội dung khóa ở đây. Các trang khác chờ gói ở cho() bên dưới */
  const waitV = (cid) => { const h = A.sessionsWait && A.sessionsWait(cid); return h ? { cho: 1, title: (A.UI_TEXT || {}).lessonLoading || 'Đang mở bài học…', html: () => h } : null; };
  /* Mở link Học thử: vào ngay phiên học viên mẫu, trả màn chờ trong lúc app nạp lại. Trình duyệt máy điều khiển (bài kiểm, quay clip) chỉ tự vào khi có ?thu=1, để các bài kiểm trang cũ còn chạy */
  const vaoThu = (to) => { if (!A.auth || A.auth.trial || !(A.tryCan && A.tryCan()) || (navigator.webdriver && !/[?&]thu=1/.test(location.search))) return null;
    history.replaceState(history.state, '', location.pathname + location.search + '#/'); setTimeout(() => A.auth.tryStart(A.tryHv(), to), 0);
    const chu = A.uiTx('tryDangVao'); return { cho: 1, title: chu, html: () => `<p class="muted" role="status">${A.esc(chu)}</p>` }; };
  const routes = [
    [/^#\/?$/, () => (A.auth && A.auth.guest ? A.homeGuest() : A.views.home())],
    [/^#\/lo-trinh$/, () => A.views.plan()],
    [/^#\/khoa-hoc$/, () => (A.auth && A.auth.guest ? null : A.views.courses())] /* khách: trang Học phí, ở render() */,
    [/^#\/hoc-thu$/, () => vaoThu('#/') || (A.views.tryHub ? A.views.tryHub() : null)] /* link Học thử vào thẳng app của học viên mẫu (anh 31/12/2026); trang Học thử cũ chỉ còn khi admin tắt bản học thử */,
    [/^#\/chon-lo-trinh(?:\/([\w-]+))?$/, (m) => A.views.goal(m[1])],
    [/^#\/kiem-tra-dau-vao(?:\/([\w-]+))?$/, (m) => A.views.placement(m[1])],
    [/^#\/khoa-hoc\/([\w-]+)\/so-cau-sai$/, (m) => { const c = A.sessionsOf(m[1]).length ? m[1] : A.startThay(m[1]); return c ? A.views.mistakes(c) : null; }] /* link cũ ghi mã chặng mà bài đã chuyển sang tốc độ Nhanh (APTIS 28/12, VSTEP 29/12/2026) */,
    [/^#\/khoa-hoc\/([\w-]+)$/, (m) => (A.auth && A.auth.guest ? A.views.guestChang(m[1]) : A.views.course(m[1]))] /* khách: trang chặng theo khuôn khách, không lẫn thân trang khóa của học viên (anh 31/12/2026) */,
    [/^#\/khoa-hoc\/([\w-]+)\/buoi-(\d+)(?:\/(?:phan-(\d+)|(tu-danh-gia)))?$/, (m) => {
      const sid = ID.session(m[2], m[1]); if (!sid) return (A.findCourse(m[1]) && A.upcomingOf(m[1]).some((u) => String(u.no) === m[2]) ? A.views.lessonSoon(m[1], m[2]) : null);
      return A.views.lesson(sid, m[4] ? A.findSession(sid).parts.length : m[3] ? +m[3] - 1 : null);
    }],
    [/^#\/cau-mau$/, () => { const D = A.demoQ(); return D ? waitV(A.courseOfSession(D.sid) || 'vstep-b2ft') || A.views.demoQ() : null; }],
    [/^#\/luyen-tap(?:\/kho-de-([\w-]+))?$/, (m) => A.views.practice(m[1])], /* một mẫu cho mọi kho đề: đổi kho không chạy hiệu ứng chuyển trang */
    [/^#\/luyen-tap\/so-cau-sai$/, () => A.views.wbook('p')],
    [/^#\/thi-thu\/so-cau-sai$/, () => A.views.wbook('m')],
    [/^#\/luyen-tap\/luyen-nhanh$/, () => A.views.drill('daily')],
    [/^#\/luyen-tap\/dang-cau\/([\w-]+)$/, (m) => A.views.drill(ID.drill(m[1]))],
    [/^#\/luyen-tap\/bai-mentor\/([^/]+)$/, (m) => A.views.drill('', D(m[1]))],
    [/^#\/luyen-tap\/(core|doc|nghe|viet|noi|tong-hop)\/([^/]+)(\/khong-bam-gio|\/bam-gio|\/ket-qua)?$/, (m) => A.views.exam(ID.exam(m[1], m[2]), { '/ket-qua': 'xem', '/bam-gio': 'gio', '/khong-bam-gio': 'luyen' }[m[3]])],
    [/^#\/thi-thu(?:\/kho-de-([\w-]+))?$/, (m) => A.views.mocks(m[1])],
    [/^#\/thi-thu\/([^/]+)$/, (m) => A.views.mock(ID.mock(m[1]))],
    [/^#\/module$/, () => (A.views.more ? A.views.more() : null)], /* khách không tải gói này: rẽ sang trang Học thử ở dưới */
    [/^#\/module\/tu-vung$/, () => A.views.vocab()],
    [/^#\/module\/tu-vung\/so-tay$/, () => A.views.vocabMine()],
    [/^#\/module\/tu-vung\/([^/]+)$/, (m) => A.views.vocab(D(m[1]))],
    [/^#\/module\/luyen-go(?:\/([^/]+))?$/, (m) => A.views.write(m[1] && D(m[1]))],
    [/^#\/module\/nghe-chep(?:\/([^/]+))?$/, (m) => A.views.chep(m[1] && D(m[1]))],
    [/^#\/module\/nhin-tranh(?:\/([^/]+))?$/, (m) => A.views.pic(m[1] && D(m[1]))],
    [/^#\/module\/shadowing(?:\/([^/]+))?$/, (m) => A.views.shadow(m[1] && D(m[1]))],
    [/^#\/module\/cau-mau(?:\/([^/]+))?$/, (m) => A.views.phrases(m[1] && D(m[1]))],
    [/^#\/tien-do$/, () => A.views.progress()],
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
  /* Tiêu đề thẻ trình duyệt. Khách vào thẳng từ Google (bản Next): giữ tiêu đề máy chủ đã ghi (RULES.seo), vì Google lấy tiêu đề sau khi app vẽ xong */
  const cat = (p) => p.replace(/\/+$/, '');
  A.datTieuDe = (t) => { const S = window.ITTS_TT; document.title = G0 && S && cat(location.pathname) === cat(S.p) ? S.t : t + ' · The Tutors'; };
  const app = document.getElementById('app');
  let cur = null;
  /* Admin tắt Trang chọn lộ trình (A.GOAL.on): khách không có mục, không có lời mời Tư vấn; Trang chủ là trang Học thử */
  const tuVanMo = () => !!(A.goalState && A.goalState.on());

  /* Mục trên menu: khung React (next/man/nen/Khung.tsx) và khung chờ bên dưới cùng đọc ở đây.
     trai: menu trái máy tính; duoi: thanh dưới điện thoại (bốn mục học, thêm Mentor nếu có gói, các mục còn lại ở nút Thêm, views/hub.js); them: trang đang mở nằm trong nút Thêm */
  const TOUR = { '#/khoa-hoc': 'courses', '#/luyen-tap': 'practice', '#/thi-thu': 'mock', '#/module': 'modules', '#/dang-ky-thi': 'examreg', '#/hoi-mentor': 'mentor', '#/tien-do': 'progress' }; /* mã chỗ chỉ của tour hướng dẫn (tour.js) */
  A.LOGO = 'assets/logo.png?v=1798709041';
  /* Nhánh menu trái mở hay gập: nhớ lần bấm gần nhất. Chưa bấm lần nào thì Luyện tập mở sẵn, Module khác mở khi đang ở trang module (mở cả hai thì menu dài quá màn hình laptop) */
  const NHANH = { practice: 'itts-nav-kho', modules: 'itts-nav-mod' };
  const nhanhTu = (k, hash) => { let v = null; try { v = localStorage.getItem(NHANH[k]); } catch (e) { /* máy chặn lưu: theo mặc định */ } return v == null ? k === 'practice' || /^#\/module/.test(hash) : v !== '0'; };
  /* Màn quá thấp (data-cao có het, util.js): không đủ chỗ cho cả hai nhánh, chỉ mở một; ở trang module thì mở Module khác, chỗ khác mở Luyện tập. Bấm trên màn thấp chỉ nhớ trong lượt mở này (nhanhThap: tên nhánh đang mở, '' là gập hết), không ghi đè lựa chọn ở màn thường (docs/10 mục 88) */
  let nhanhThap = null; const manThap = () => / het/.test(document.documentElement.dataset.cao || '');
  const nhanhMo = (k, hash) => !manThap() ? nhanhTu(k, hash) : nhanhThap !== null ? nhanhThap === k : nhanhTu(k, hash) && ((k === 'modules') === /^#\/module/.test(hash) || !nhanhTu(k === 'modules' ? 'practice' : 'modules', hash));
  document.addEventListener('click', (e) => { const n = e.target.closest && e.target.closest('[data-navkho]'); if (!n) return; const k = n.dataset.navkho, mo = nhanhMo(k, A.loc.hash);
    /* Module khác: mở nhánh từ trang khác thì vào luôn trang Module (mọi module); nhánh tự mở ở đó. Đang ở trang module thì chỉ mở, gập */
    if (k === 'modules' && !/^#\/module/.test(A.loc.hash) && !mo) { nhanhThap = null; try { localStorage.removeItem(NHANH[k]); } catch (er) { /* máy chặn lưu: giữ nguyên */ } A.loc.hash = '#/module'; return; }
    if (manThap()) nhanhThap = mo ? '' : k; else try { localStorage.setItem(NHANH[k], mo ? '0' : '1'); } catch (er) { /* máy chặn lưu: giữ nguyên */ } A.veKhung(); });
  A.menuCua = (hash) => {
    const mOn = !G0 && !!A.mentor && !(A.MENTOR_ROOM && A.MENTOR_ROOM.on === false) && (() => { const M = A.mentor(); return (M.unl && M.uLeft > 0) || M.left > 0 || !!M.pend; })(); /* M.pend: Mentor tháng đã mua, chưa bấm Bắt đầu */
    const so = A.mhwList ? A.mhwList().filter((h) => !h.res).length : 0; /* bài Mentor giao chưa làm: số đỏ trên mục Luyện tập */
    const hien = (n) => (n[0] !== '#/dang-ky-thi' || !A.examRegFor || A.examRegFor()) && (!A.hien || ((n[0] !== '#/lo-trinh' || A.hien('lotrinh')) && (n[0] !== '#/tien-do' || A.hien('tiendo')))); /* ai thấy mục nào: loai-hv.js */
    const L = (!G0 ? NAV.filter(hien) : tuVanMo() ? GNAV() : GNAV().slice(1).map((n) => (n[0] === '#/hoc-thu' ? ['#/', n[1], n[2], /^#\/?$|^#\/(hoc-thu|luyen-tap|thi-thu|module|tu-van)/] : n))).map((n) => ({ href: hash.indexOf(n[0] + '/kho-de-') === 0 ? hash : n[0] /* đang ở một tab của Luyện tập, Thi thử: bấm lại không thêm lịch sử */, ten: n[1], ngan: n[4] || n[1], icon: n[2], on: n[3].test(hash), tour: TOUR[n[0]], so: n[0] === '#/luyen-tap' ? so : 0 }));
    /* Menu trái máy tính: mục Luyện tập là một nhánh mở, gập được, bên trong là từng kỳ thi (anh 28/12/2026), cùng danh sách và thứ tự với hàng tab trong trang (A.testExams).
       Mặc định mở, nhớ lần bấm gần nhất. Chỉ một kỳ thi thì vẫn là mục Luyện tập. Menu thu còn biểu tượng (dưới 1024px) và thanh dưới điện thoại không đủ chỗ: giữ một mục Luyện tập, đổi kho ở hàng tab (nav-gon, nav-cay: app.css) */
    const tachKho = (x) => { const KY = A.testExams(A.PRACTICE || []); if (KY.length < 2) return null; const muon = (/^#\/luyen-tap\/kho-de-([\w-]+)$/.exec(hash) || [0, A.pickExam()])[1].toUpperCase(), dang = KY.includes(muon) ? muon : KY[0];
      return KY.map((e) => ({ href: A.url.kho(e), ten: e, ngan: A.uiTx('prKho', { kythi: e }), icon: A.kyHinh(e), mau: A.mauMuc(e.toLowerCase()), on: x.on && e === dang, so: 0 })); };
    /* Module khác cũng là một nhánh (anh 29/12/2026): từng module bật ô Hiện ở menu trái (A.MODULES[].menu). Đang ở trang Module hay module không có mục riêng thì sáng hàng Module khác */
    const tachMod = (x) => { const la = (M) => hash === M.href || hash.startsWith(M.href + '/'), ds = (A.modDs ? A.modDs() : []).filter((M) => M.menu); if (!ds.length) return null;
      return ds.map((M) => ({ href: M.href, ten: M.name, ngan: M.name, icon: A.modHinh(M.id), mau: M.color, on: la(M), so: 0 })); };
    const tach = () => L.flatMap((x) => { const k = x.tour, con = k === 'practice' ? tachKho(x) : k === 'modules' ? tachMod(x) : null; if (!con) return [x]; const mo = nhanhMo(k, hash);
      return [Object.assign({}, x, { lop: 'nav-gon' }), { href: '', ma: k, ten: k === 'practice' ? A.uiTx('navKho') : x.ten, ngan: x.ngan, icon: x.icon, on: x.on && (!mo || !con.some((c) => c.on)), trong: x.on, tour: k, so: x.so, mo, con }]; });
    return { trai: G0 ? L : tach(), duoi: G0 ? L : L.filter((x) => !/^#\/(lo-trinh|tien-do|ho-so|module|dang-ky-thi)$/.test(x.href) && (x.href !== '#/hoi-mentor' || mOn)), them: /^#\/(tien-do|ho-so|module|dang-ky-thi|bai-giao|lo-trinh|danh-hieu)/.test(hash) || (!mOn && /^#\/hoi-mentor/.test(hash)) };
  };
  /* Khung chờ lúc gói React chưa tới: cùng lớp với khung thật nên không xê dịch, menu bấm được ngay; cụm nút bên phải để một ô trống giữ chiều cao, có thật khi khung React tới */
  function khungCho(v, hash) {
    const M = A.menuCua(hash), brand = `<a class="brand" href="#/" aria-label="The Tutors – You deserve better, về trang chủ"><span class="brand-logo flex items-center justify-center w-full rounded-14 bg-transparent [box-shadow:none] px-1.5 py-1 [&_img]:block [&_img]:w-full [&_img]:max-w-45 [&_img]:h-auto"><img class="lg-light" src="${A.LOGO}" alt="The Tutors – You deserve better" width="160" height="82"></span></a>`;
    const mau = (x) => { const m = A.mauMuc(x.icon); return m ? ` style="--mi:${m}"` : ''; };
    const nhanh = (x) => `<div class="nav-cay" data-nhanh="${x.ma}"><button type="button" class="nav-a nav-cha${x.trong ? ' trong' : ''}" data-navkho="${x.ma}" aria-expanded="${x.mo}" aria-current="${x.on ? 'true' : 'false'}"${mau(x)}>${icon[x.icon](20)}<span>${A.esc(x.ten)}</span><i class="chev">${icon.down(16)}</i></button>${x.mo ? `<div class="nav-con">${x.con.map((c) => `<a class="nav-a nav-kho" href="${c.href}" aria-label="${A.esc(c.ngan)}" aria-current="${c.on ? 'page' : 'false'}"${c.mau ? ` style="--mi:${A.esc(c.mau)}"` : ''}>${c.icon ? icon[c.icon](17) : ''}<span>${A.esc(c.ten)}</span></a>`).join('')}</div>` : ''}</div>`;
    const muc = (L, cls) => L.map((x) => x.con ? nhanh(x) : `<a class="${cls}${x.lop ? ' ' + x.lop : ''}" href="${x.href}" aria-label="${A.esc(x.ten)}" aria-current="${x.on ? 'page' : 'false'}"${mau(x)}>${icon[x.icon](cls === 'nav-a' ? 20 : 22)}${cls === 'g-tn' && x.ngan !== x.ten ? `<span class="g-dai">${A.esc(x.ten)}</span><span class="g-ngan">${A.esc(x.ngan)}</span>` /* thanh trên của khách: máy tính ghi đủ tên, máy tính bảng ghi tên ngắn */ : `<span>${A.esc(cls === 'nav-a' ? x.ten : x.ngan)}</span>`}</a>`).join('');
    return `<div class="shell"><aside class="side" aria-label="Điều hướng chính">${brand}<nav class="stack">${muc(M.trai, 'nav-a')}</nav></aside><div class="page"><header class="topbar [&_h1]:text-20 max-759:[&_h1]:hidden${v.bare ? ' b-top' : G0 ? ' g-top' : ''}">${brand}${G0 && !v.bare ? `<nav class="g-tnav flex gap-1 mr-auto ml-[clamp(8px,2vw,28px)] max-759:hidden" aria-label="Điều hướng khách">${muc(M.duoi, 'g-tn')}</nav>` : ''}<h1>${A.esc(v.title)}</h1><div class="stats">${G0 && !v.bare ? `<button type="button" class="chip-stat chip-btn chip-login cursor-pointer [&_span]:whitespace-nowrap" data-login="">${icon.user(18)}<span>${A.esc((A.UI_TEXT || {}).loginTitle || 'Đăng nhập')}</span></button>` : `<span class="chip-stat" style="visibility:hidden" aria-hidden="true">${icon.user(18)}</span>`}</div></header>
      <main class="content" id="view">${v.html()}</main></div><nav class="tabbar hidden max-759:flex max-759:fixed max-759:left-0 max-759:right-0 max-759:bottom-0 max-759:z-10 max-759:bg-card max-759:[border-top:1px_solid_var(--line)] max-759:px-1.5 max-759:pt-1.5 max-759:pb-[calc(6px_+_env(safe-area-inset-bottom))] [&_a]:relative max-759:[&_a]:min-w-0 max-759:[&_a]:leading-[1.2] max-759:[&_a]:text-center max-759:[&_a]:text-[10.5px]" aria-label="Điều hướng chính">${muc(M.duoi, 'tab')}${G0 ? '' : `<button type="button" class="tab" data-hub="more" aria-haspopup="dialog" aria-current="${M.them ? 'page' : 'false'}">${icon.more(22)}<span>${A.esc(A.uiTx('hbMore'))}</span></button>`}</nav></div>`;
  }
  /* moi: sang màn khác, vùng nội dung dựng mới (mount() của màn gắn vào phần tử mới). Không thì chỉ cập nhật khung, màn đang làm giữ nguyên */
  const veKhung = (v, hash, moi) => { if (A.khung) A.khung(app, v, hash, !!moi); else if (moi) app.innerHTML = khungCho(v, hash); };

  /* Chặn rời bài đang làm: mọi đường thoát (nút back trong app, back trình duyệt, menu) đều hỏi trước */
  /* Link cũ đổi ngay sang link mới (thay mục lịch sử, không thêm), để nút quay lại của trình duyệt không vấp vào link cũ */
  /* Đường dẫn h mở ra trang nào (hàm thuần; trợ lý bé dùng để biết đã tới đúng trang chưa) */
  A.canonOf = (h) => { const n = A.legacyHash(h) || h;
    if (!G0 && (/^#\/tu-van\/?$/.test(h) || A.NGUOI[h.replace(/\/$/, '')])) return '#/khoa-hoc';
    if (!G0 && !(A.tryCan && A.tryCan()) && !(A.auth && A.auth.trial) && /^#\/hoc-thu\/?$/.test(h)) return '#/'; /* trang Học thử viết cho khách ("chưa cần tài khoản"): đã đăng nhập thì Trang chủ có khối học thử riêng */
    if (A.auth && A.auth.trial && /^#\/hoc-thu\/?$/.test(h)) return '#/'; /* đang học thử mà mở lại link Học thử: ở nguyên trong app mẫu */
    return n; };
  const canon = () => { const h = A.loc.hash || '#/', n = A.canonOf(h);
    /* Link Tư vấn lộ trình gửi cho khách mà người mở đã đăng nhập: sang tab Tư vấn đạt mục tiêu của trang Khóa học */
    if (!G0 && /^#\/tu-van\/?$/.test(h)) { try { sessionStorage.setItem('itts-courses-tab', 'goal|' + (A.COURSES.some((c) => c.owned) ? 1 : 0)); } catch (e) { /* bỏ qua */ } }
    /* Link Học cùng Mentor, Giáo viên 1-1 mà người mở đã đăng nhập: mở bảng Mua thêm đúng tab */
    const ng = !G0 && A.NGUOI[h.replace(/\/$/, '')]; if (ng) setTimeout(() => A.showShop(ng), 300);
    if (n !== h) { history.replaceState(null, '', n); return n; } return h; };
  /* Màn hình tự đổi trạng thái bên trong (vd. chuyển phần trong buổi học) thì cập nhật URL theo, không thêm mục lịch sử */
  const syncPath = () => {
    const cu = shown, p = cur && cur.path && cur.path(); if (!p || p === A.loc.hash || A.loc.hash !== shown) return; /* đang chuyển trang thì thôi */
    history.replaceState(history.state, '', p); if (trail[trail.length - 1] === shown) trail[trail.length - 1] = p; shown = p;
    if (/\/kho-de-/.test(cu + p)) A.veKhung(); /* mục Luyện tập, Thi thử trên menu trỏ theo tab đang mở */
  };
  A.syncPath = syncPath;
  let shown = canon();
  const trail = [shown], scrollMem = {};
  /* Lối thoát khỏi bài học. Khách mở bài từ Học thử thì về Học thử, còn lại (link thẳng, tải lại trang) về trang chặng của bài; học viên: trang khóa */
  A.loiRaBai = (cid, ten) => { if (!(A.auth && A.auth.guest)) return { href: '#/khoa-hoc/' + cid, ten: 'Quay lại khóa ' + (ten || 'khóa học') };
    const tu = [...trail].reverse().find((h) => !/\/buoi-\d/.test(h)) || '', ve = /^#\/hoc-thu\/?$/.test(tu) ? '#/hoc-thu' : '#/khoa-hoc/' + cid; return { href: ve, ten: ve === '#/hoc-thu' ? A.uiTx('lsVeThu') : A.uiTx('lsVeChang') }; };
  const guardMsg = () => { if (!cur) return null; if (cur.guard) return cur.guard(); const a = document.querySelector('a[data-guard]'); return a && a.dataset.guard ? a.dataset.guard : null; };
  A.guardMsg = guardMsg;
  let lastRi = null, daKeo = false; /* daKeo: lần vẽ này đã cuộn tới một khối, A.reroute không trả về chỗ cũ */
  /* Bản đóng gói: trang cần gói chưa tải (sessionsload.js) thì hiện màn chờ, gói tới tự vẽ lại. Đường dẫn lạ (trang voucher [afi] đổi tên được) thì màn chờ không có menu, để khỏi nháy menu rồi mất.
     Tài khoản mẫu cần dựng dữ liệu từ nội dung thật (demo.js): chờ đủ gói rồi mới dựng */
  const cho = (hash, can) => {
    const ks = (can || (A.goiCan ? A.goiCan(hash) : [])).concat((A.demo && A.demo.can) || []), h = ks.length ? A.goiCho(ks) : null;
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
    if (msg) {
      history.pushState(null, '', shown);
      A.dialog({ title: 'Thoát khỏi bài đang làm?', html: `<p class="muted">${A.esc(msg)}</p>`, art: A.cam ? A.cam('think', 72) : '', ok: 'Thoát', cancel: 'Ở lại làm tiếp', cls: 'dlg-sm' })
        .then((ok) => { if (ok) { A._skipGuard = true; A.loc.hash = hash; } });
      return;
    }
    /* Nhớ vị trí cuộn của trang đang rời; nếu là quay lại trang trước thì trả về đúng chỗ cũ */
    scrollMem[shown] = scrollY;
    /* Mở một mục, sang vài mục kế rồi trở ra danh sách đã bấm Xem thêm: cũng là quay lại, không bắt bấm lại từ đầu */
    const cu = hash !== shown && A.pagerMo(hash) ? trail.lastIndexOf(hash) : -1;
    if (cu >= 0 && cu < trail.length - 1 && trail.slice(cu + 1).every((h) => h.startsWith(hash.replace(/\/$/, '') + '/'))) trail.splice(cu + 2);
    const isBack = trail.length > 1 && trail[trail.length - 2] === hash;
    if (hash !== shown) A.pagerDoi(shown, hash, isBack);
    if (isBack) trail.pop(); else if (trail[trail.length - 1] !== hash) trail.push(hash);
    if (trail.length > 50) trail.splice(0, trail.length - 50);
    shown = hash;
    if (A.auth && A.auth.trial && /^#\/(gio-hang|thanh-toan)/.test(hash) && A.tryLeaveBuy) { A.tryLeaveBuy().then((ok) => { if (!ok) A.loc.hash = '#/'; }); return; } /* dùng thử: không thanh toán giả; màn đang mở còn nguyên sau hộp hỏi */
    if (cur && cur.unmount) cur.unmount();
    if (A.tts) A.tts.stop(); /* rời màn hình nào thì tắt tiếng đang đọc */
    if (!G0 && A.examDateDoi) A.examDateDoi(); /* học sang kỳ thi khác: ngày thi theo đúng kỳ đó */
    let v = null, ri = -1;
    const wall = G0 && GUEST_WALL.find((x) => x[0].test(hash)); /* khách mở trang cần tài khoản: chỉ có thẻ mời đăng nhập, khỏi tải gói của trang đó */
    const w8 = cho(hash, wall ? ['react'] : null); if (w8) v = w8;
    /* Khách mở trang đầu: màn có sẵn trong index.html đang hiện thì giữ nguyên, gói React tới mới vẽ đè (không nháy màn chờ). Tải lỗi thì hiện nút Thử lại như trang khác */
    if (w8 && window.__bamNghe && !cur && w8.dang && /^#\/?(\?|$)/.test(hash)) { app.dataset.cho = '1'; return; }
    delete app.dataset.cho;
    /* Khách mở thẳng kho đề Luyện tập, Thi thử: vào app của học viên mẫu như link Học thử, không để kho đề nằm dưới thanh giới thiệu (docs/10 mục "Một màn một khung") */
    const kd = G0 && hash.match(/^#\/(?:luyen-tap|thi-thu)(?:\/kho-de-([\w-]+))?\/?$/);
    if (kd && !v) { v = vaoThu(hash); if (v && kd[1] && A.examList().includes(kd[1].toUpperCase())) A.setGuestExam(kd[1].toUpperCase()); }
    for (let i = 0; !v && !wall && i < routes.length; i++) { const m = hash.match(routes[i][0]); if (m) { v = routes[i][1](m); ri = i; break; } }
    if (!v && !wall && A.afiRoute) v = A.afiRoute(hash); /* luồng [afi]: đường dẫn đổi được trong admin (A.AFI.slug) */
    /* Khách mở trang cần tài khoản (link cũ, gõ tay): thẻ mời đăng nhập thay cho trang */
    if (wall && !v) v = A.views.loginWall(wall[1], wall[2]);
    /* Khách mở trang không có trong menu khách (Khóa học, Module, Hỏi Mentor): về Trang chủ, cuộn tới bảng so sánh khóa / Module */
    let gGo = '';
    /* Khách mở link bài kiểm tra đầu vào cũ: làm ngay trong khung Tìm lộ trình ở Trang chủ (anh 22/12/2026: không mở trang mới) */
    const G1 = G0 && !w8; /* đang chờ gói thì để màn chờ, gói tới mới rẽ */
    const kt = G1 && tuVanMo() && hash.match(/^#\/kiem-tra-dau-vao(?:\/([\w-]+))?$/);
    if (kt) { A.gfStartTest(kt[1] ? kt[1].toUpperCase() : ''); v = A.views.guestFind('ask'); history.replaceState(history.state, '', location.pathname + location.search + '#/tu-van'); }
    else if (G1 && /^#\/tu-van\/?$/.test(hash)) v = tuVanMo() ? A.views.guestFind('ask') : A.views.tryHub();
    else if (G1 && /^#\/khoa-hoc\/?$/.test(hash)) v = A.views.guestFee();
    else if (G1 && A.NGUOI[hash.replace(/\/$/, '')]) { const ai = A.NGUOI[hash.replace(/\/$/, '')]; if (A.nguoiKy(ai).length) v = A.views.guestNguoi(ai); else { history.replaceState(history.state, '', location.pathname + location.search + '#/khoa-hoc'); v = A.views.guestFee(); } }
    else if (G1 && /^#\/module\/?$/.test(hash)) { v = vaoThu('#/module'); if (!v) { v = A.views.tryHub(); gGo = 'g-mods'; history.replaceState(history.state, '', location.pathname + location.search + '#/hoc-thu'); } }
    v = v || A.views.notFound();
    cur = v;
    A.datTieuDe(v.title);
    /* Hiệu ứng chuyển trang (18/12/2026, anh: "chuyển trang hơi kém"): chỉ khi sang màn khác (khác mẫu đường dẫn), không khi lần đầu mở app,
       vẽ lại sau khi sửa nội dung (A.reroute) hay bấm chương / mục con trong cùng một màn (Từ vựng...) */
    const anim = !A._noPageIn && lastRi !== null && ri !== lastRi;
    A._noPageIn = false; lastRi = ri;
    veKhung(v, hash, true);
    if (v.mount) v.mount();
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
  A.veKhung = () => { if (cur) veKhung(cur, A.loc.hash || '#/'); }; /* số trên khung (chuỗi ngày, giỏ hàng) đổi mà ruột không phải vẽ lại */
  /* Vẽ lại màn hình hiện tại từ đầu (sau khi nội dung vừa được sửa): không hỏi "thoát bài", giữ nguyên URL */
  A.reroute = () => { const y = scrollY; A._skipGuard = true; A._noPageIn = true; daKeo = false; shown = canon(); render(); if (!daKeo) scrollTo(0, y); };
  A.curView = () => cur;
  A.shownHash = () => shown; /* đường dẫn của màn đã vẽ; A.loc.hash có thể đi trước (đang hỏi thoát bài, chưa kịp vẽ) */
  /* Vẽ lại màn hình hiện tại (bấm lọc, đổi tab, chọn kỳ thi...) mà không làm trang nhảy:
     neo vào chính nút vừa bấm, vẽ xong thì cuộn sao cho nút đó đứng đúng chỗ cũ trên màn hình (phần phía trên có cao thấp đi cũng không xê dịch).
     Nội dung ngắn đi (lọc còn ít thẻ) thì giữ tạm khoảng trống cuối trang để trình duyệt không tự kéo trang lên; khoảng trống tự thu lại khi cuộn lên.
     Giữ cả vị trí cuộn của menu bên trái và chỗ đang chọn bằng bàn phím. */
  function rerender(anchor) {
    if (!cur || cur.full || !cur.re) return;
    A.giuCho(anchor && anchor.isConnected && !anchor.closest('.side, .tabbar, .topbar') ? anchor : null, () => { A.veKhung(); cur.re(); });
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
  /* Vẽ lại bằng ve() mà nút vừa bấm đứng yên trên màn hình */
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
    const f = el.closest('.filters, .ck-tabs, .seg, .ws-f'); if (!f || !app.querySelector('#view').contains(f)) return null;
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
    if (b.dataset.pgr != null) A.pagerThem(b, () => rerender(null)); /* nút Xem thêm dùng chung (A.pager, util.js) */
  });
  window.addEventListener('hashchange', render);
  window.addEventListener('pagehide', () => { if (A.tts) A.tts.stop(); });
  render();
})(window.App);
