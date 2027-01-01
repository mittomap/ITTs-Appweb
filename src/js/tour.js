/* Tour hướng dẫn dùng app và mẹo lần đầu.
   - Tour chính (Trang chủ, 4 bước): tự chạy một lần cho mỗi tài khoản. Tour ngắn của từng trang (Khóa học, buổi học, Luyện tập, Thi thử):
     chỉ mở khi học viên bấm. Nút Hướng dẫn trên thanh trên cùng (A.tourBtn) › Xem hướng dẫn trang này mở lại tour của trang đang xem (trang không có tour riêng: tour chính).
   - Mẹo lần đầu (A.hintSay, A.hintBtn): lần đầu gặp một dạng câu hỏi hoặc loại phần học, bé nói cách làm ngay trên câu đó.
   - Nội dung từng bước ở A.TOUR (src/js/data/settings.js), sửa được trong trang quản trị: Hướng dẫn học viên › Tour học viên.
   - Mỗi bước chỉ vào một chỗ (A.TOUR_AT). Chỗ không hiện trên màn hình đang dùng thì bỏ qua bước đó.
   - Màn hình hẹp: thẻ lời nằm sát mép dưới (hoặc mép trên nếu chỗ được chỉ ở nửa dưới). Màn hình rộng: thẻ đặt cạnh chỗ được chỉ, có mũi nhọn.
   - Trang quản trị (admin.html) dùng chính bộ máy này với dữ liệu riêng: A.ADMIN_TOUR, A.ADMIN_TOUR_AT, A.ADMIN_TOUR_PAGES (src/js/data/admin-tour.js).
   - Tôn trọng prefers-reduced-motion: không cuộn mượt, không hiệu ứng chuyển (CSS chung đã tắt animation/transition). */
(function (A) {
  /* Các chỗ tour có thể chỉ vào. Phần tử trên giao diện gắn thuộc tính ổn định data-tour-at="<mã>" (không dựa vào class hay
     vị trí, nên đổi giao diện không làm tour lạc chỗ). Nhiều phần tử cùng mã (vd. menu bên trái và thanh dưới) thì lấy cái đang hiện;
     all: gộp mọi phần tử đang hiện thành một vùng. side: phía ưu tiên đặt thẻ trên màn hình rộng.
     Trang quản trị đọc danh sách này để làm ô chọn "Chỉ vào". Thêm chỗ mới: gắn data-tour-at vào phần tử + thêm một dòng ở đây. */
  A.TOUR_AT = {
    center: { name: 'Giữa màn hình (không chỉ vào đâu)' },
    ket: { name: 'Giữa màn hình: bước cuối của bản học thử (nút Tư vấn lộ trình, Tạo tài khoản)' },
    cau: { name: 'Học thử: câu hỏi trong bài đang học dở (có nút làm thử)', q: '.card.quiz' },
    bieudo: { name: 'Học thử: biểu đồ trang Tiến độ', q: '[data-bdtd="tong"]' },
    pick: { name: 'Màn chọn bé (3 bé tự giới thiệu, giữa màn hình)' },
    custom: { name: 'Chỗ chọn trên app (Sửa trực tiếp › Thêm bước tour)' },
    nav: { name: 'Menu chính (cả menu)', all: true, side: 'right' },
    resume: { name: 'Trang chủ: nút Học tiếp' },
    buddy: { name: 'Trang chủ: hình bé (người chưa có chặng học)' },
    today: { name: 'Trang chủ: Việc hôm nay' },
    odds: { name: 'Trang chủ: Nhà tiên tri (khả năng đạt)' },
    courses: { name: 'Menu: Khóa học', side: 'right' },
    practice: { name: 'Menu: Luyện tập', side: 'right' },
    mock: { name: 'Menu: Thi thử', side: 'right' },
    modules: { name: 'Menu: Module khác', side: 'right' },
    examreg: { name: 'Menu: Đăng ký thi (điện thoại: chỉ khi chưa có gói Mentor dùng được; có gói thì tab Mentor thay chỗ, Đăng ký thi mở ở Hồ sơ)', side: 'right' },
    mentor: { name: 'Menu: Hỏi Mentor (máy tính luôn có; điện thoại: tab Mentor khi có gói Mentor dùng được, thay chỗ tab Đăng ký)', side: 'right' },
    'home-mentor': { name: 'Trang chủ: dòng Mentor (có phòng đang mở hay không, câu hỏi thử; tài khoản đã đăng nhập)' },
    progress: { name: 'Menu: Tiến độ (chỉ có trên máy tính, máy tính bảng)', side: 'right' },
    stats: { name: 'Thanh trên: chuỗi ngày học', all: true },
    cart: { name: 'Thanh trên: giỏ hàng' },
    profile: { name: 'Thanh trên: Hồ sơ' },
    admin: { name: 'Thanh trên: bánh răng Quản trị (Vào trang quản trị / Sửa trực tiếp)' },
    tutor: { name: 'Góc dưới: bé (đã đăng nhập thì bé ẩn, bước tự bỏ qua; dùng chỗ Hướng dẫn, Liên hệ ở thanh trên)', side: 'left' },
    help: { name: 'Thanh trên: nút Hướng dẫn và nút Liên hệ', all: true },
    'kh-list': { name: 'Khóa học: hàng Khóa học của bạn (bấm vào trang khóa)' },
    ctabs: { name: 'Khóa học: khối Tư vấn đạt mục tiêu mới (trên cùng, khi đã có khóa)' },
    goalplan: { name: 'Khóa học: nút Bắt đầu tư vấn / bộ Tư vấn đạt mục tiêu (chọn lộ trình từ đầu ra, ngày thi)' },
    cindex: { name: 'Khóa học: biểu đồ Xem thông tin từng chặng' },
    owned: { name: 'Khóa học: các khóa đã sở hữu' },
    early: { name: 'Trang chủ, Khóa học: dải Early bird (chỉ khi đang có ưu đãi)' },
    upsell: { name: 'Khóa học: thẻ nâng lên Trọn bộ' },
    'goal-more': { name: 'Khóa học: nút gia hạn thêm tháng, chọn mục tiêu cao hơn' },
    reco: { name: 'Thẻ khóa: nhãn khóa gợi ý' },
    stages: { name: 'Trang khóa: hàng chọn chặng, chọn tốc độ' },
    sessions: { name: 'Trang khóa: danh sách bài học' },
    'course-tabs': { name: 'Trang khóa: thẻ Bài học, Cấu trúc đề, Thang điểm' },
    wrongbook: { name: 'Nút Sổ câu sai (trang khóa, Luyện tập, Thi thử)' },
    'lesson-prog': { name: 'Bài học: thẻ tiến trình phần' },
    'lesson-nav': { name: 'Bài học: danh sách bài học và phần', side: 'right' },
    'lesson-notes': { name: 'Bài học: nút Sổ tay, Câu sai' },
    'ask-mentor': { name: 'Bài học, Luyện tập, Sổ câu sai, xem lại Thi thử: nút Hỏi Mentor câu này' },
    homework: { name: 'Cuối bài học: thẻ Bài tập và tài liệu' },
    'ask-mentor-self': { name: 'Cuối bài học: nút Hỏi Mentor về bài này' },
    'ws-head': { name: 'Sổ câu sai: đầu trang' },
    'ws-redo': { name: 'Sổ câu sai: nút Làm lại câu này' },
    weak: { name: 'Tiến độ: điểm mạnh, yếu theo dạng câu (chuyển từ Luyện tập sang 16/12/2026)' },
    timer: { name: 'Luyện tập: nút Làm bài trên thẻ đầu tiên (bấm thì chọn có bấm giờ hay không)' },
    kho: { name: 'Luyện tập, Thi thử: hàng tab theo kỳ thi (chỉ có khi mở được từ hai kỳ thi)' },
    mix: { name: 'Luyện tập: nút lọc Tổng hợp' },
    'mod-mua': { name: 'Module khác: thẻ module đầu tiên chưa mua' },
    'mock-card': { name: 'Thi thử: thẻ đề đầu tiên' },
    'titles-wear': { name: 'Danh hiệu: danh hiệu đang đeo' },
    'titles-grid': { name: 'Danh hiệu: danh sách danh hiệu (chưa đạt, hoặc đã đạt nếu đủ hết)' },
    'mq-status': { name: 'Hỏi Mentor: gói Mentor của bạn' },
    'mq-rooms': { name: 'Hỏi Mentor: phòng Mentor lúc này' },
    'mq-main': { name: 'Hỏi Mentor: ô ghi câu hỏi, vị trí trong hàng chờ' },
    'mq-dev': { name: 'Hỏi Mentor: kiểm tra mic, camera, bật thông báo' },
    'mq-asks': { name: 'Hỏi Mentor: tin nhắn hỏi Mentor và các lượt đã gặp' }
  };
  /* Trang có tour riêng. re: đường dẫn của trang. Tour Trang chủ là tour chính. */
  A.TOUR_PAGES = {
    home: { name: 'Trang chủ (tour chính)', re: /^#\/?$/, go: () => '#/' },
    courses: { name: 'Danh sách khóa học', re: /^#\/khoa-hoc$/, go: () => A.url.courses() },
    course: { name: 'Trang một khóa học', re: /^#\/khoa-hoc\/[\w-]+$/, go: () => A.url.course(A.MAIN_COURSE || 'vstep-b1ft') },
    mistakes: { name: 'Sổ câu sai của khóa', re: /^#\/khoa-hoc\/[\w-]+\/so-cau-sai/, go: () => A.url.mistakes(A.MAIN_COURSE || 'vstep-b1ft') },
    lesson: { name: 'Trong bài học', re: /^#\/khoa-hoc\/[\w-]+\/buoi-\d+/, go: () => A.url.buoi(A.MAIN_COURSE || 'vstep-b1ft', 1) },
    practice: { name: 'Luyện tập', re: /^#\/luyen-tap(\/kho-de-[\w-]+)?$/, go: () => A.url.practice() },
    mock: { name: 'Thi thử', re: /^#\/thi-thu(\/kho-de-[\w-]+)?$/, go: () => A.url.mocks() },
    titles: { name: 'Danh hiệu (Hồ sơ)', re: /^#\/ho-so\/danh-hieu$/, go: () => A.url.titles() },
    mentor: { name: 'Hỏi Mentor', re: /^#\/hoi-mentor$/, go: () => A.url.mentor() },
    progress: { name: 'Tiến độ', re: /^#\/tien-do$/, go: () => A.url.progress() },
    /* Bản học thử: tour tự đi qua nhiều màn (mỗi bước mở đúng màn của nó, bảng THU_O), tự chạy khi vừa vào. re không khớp trang nào vì không gắn với một trang */
    thu: { name: 'Bản học thử: học viên đang học', re: /^$/, go: () => '#/hoc-thu' },
    thumoi: { name: 'Bản học thử: người vừa tạo tài khoản', re: /^$/, go: () => '#/hoc-thu' }
  };
  /* Cách làm từng dạng câu trong đề thi thử (mã de:…, lời ở A.HINTS). A.examHowIds(T): các mã theo thứ tự trong đề;
     A.examHow(T): khối "Cách làm từng dạng câu" trên màn trước giờ thi. Dạng phần mới trong đề thi thử: thêm vào howOf + thêm mẹo. */
  const howOf = (k, P) => {
    if (!P) return { listening: 'de:nghe', reading: 'de:doc', writing: 'de:viet', speaking: 'de:noi' }[k] || '';
    const t = P.type;
    if (t === 'write') return 'de:viet'; if (t === 'speak') return 'de:noi'; if (t === 'build') return 'de:build';
    if (t === 'match') return 'de:match'; if (t === 'cloze') return 'de:cloze'; if (t === 'fill') return 'de:fill';
    if (t === 'mcq' || t === 'mcq1') return P.audio || (P.items || []).some((x) => x && x.audio) ? 'de:nghe' : P.text ? 'de:doc' : 'de:chon';
    if (t === 'sets') return k === 'listening' ? 'de:nghe1' : (P.sets || []).some((x) => x && x.docs) ? 'de:doc' : 'de:chon'; /* TOEIC */
    if (t === 'qt') return P.qs && P.qs[0] ? 'kind:' + P.qs[0].kind : ''; /* các dạng của qt.js: dùng mẹo của dạng câu */
    return 'de:' + t;
  };
  A.examHowOf = howOf;
  A.examHowIds = (T) => { const ids = []; const add = (id) => { if (id && ids.indexOf(id) < 0) ids.push(id); };
    if (T && T.secs) T.secs.forEach((S) => (S.parts || []).forEach((P) => (P.type === 'qt' ? (P.qs || []).forEach((q) => add('kind:' + q.kind)) : add(howOf(S.k, P)))));
    else if (T) ['listening', 'reading', 'writing', 'speaking'].forEach((k) => add(howOf(k)));
    return ids; };
  const hintGet = (id) => (Array.isArray(A.HINTS) ? A.HINTS : []).find((h) => h && h.id === id && h.on !== false && h.text);
  A.examHow = (T) => { const hs = A.examHowIds(T).map(hintGet).filter(Boolean); if (!hs.length) return '';
    const e = A.esc, be = (x) => String(x).replace(/\{be\}/g, A.bName ? A.bName() : 'Bé Dâu');
    return `<div class="mk-how flex flex-col gap-2 w-full [&>summary]:cursor-pointer [&>summary]:font-semibold [&>summary]:min-h-7"><div class="eyebrow">Cách làm từng dạng câu</div><ul class="mk-ul">${hs.map((h) => `<li><b>${e(h.name)}:</b> ${e(be(h.text))}</li>`).join('')}</ul></div>`; };
  A.TOUR_MOODS = { hi: 'Chào', ok: 'Vui', think: 'Suy nghĩ', combo: 'Hào hứng', win: 'Chiến thắng', sad: 'Lo lắng' };
  if (window.ITTS_PV) return;
  /* Cùng bộ máy cho trang quản trị (admin.html): chỗ chỉ, trang, nội dung và trạng thái riêng, khai báo ở src/js/data/admin-tour.js.
     Ngăn "Sửa trang này" (admin.html?embed=1 trong app) thì không chạy hướng dẫn. */
  const ADM = !!window.ITTS_ADMIN;
  if (ADM && /[?&]embed=1\b/.test(location.search)) return;
  const MP = ADM && window.ITTS_PORTAL === 'mentor'; /* Cổng Mentor: tour riêng (A.MENTOR_TOUR) */
  const AT = () => (MP ? A.MENTOR_TOUR_AT : ADM ? A.ADMIN_TOUR_AT : A.TOUR_AT) || {};
  const PAGES = () => (MP ? A.MENTOR_TOUR_PAGES : ADM ? A.ADMIN_TOUR_PAGES : A.TOUR_PAGES) || {};
  const DATA = () => (MP ? A.MENTOR_TOUR : ADM ? A.ADMIN_TOUR : A.TOUR);
  const TAT = () => MP && !(A.DISPLAY || {}).mentorTour; /* Cổng Mentor: hướng dẫn tạm tắt (A.DISPLAY.mentorTour), nội dung vẫn giữ */
  const HOME = ADM ? 'main' : 'home', BAR = ADM ? '.qtr-top,.st-top' : '.topbar,.l-top,.exam-bar'; /* thanh dính trên cùng (buổi học, phòng thi có thanh riêng) */

  const SEEN = 'itts-tour-seen';
  const HELP = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17.3h.01"/></svg>';
  /* Nút dấu hỏi trên thanh trên cùng của trang quản trị: st = thanh của trình soạn */
  const unseen = () => { try { const pg = pageNow(), P = pg && stGet().pages[pg]; return !!pg && steps(pg).length > 0 && !(P && P.done); } catch (e) { return false; } };
  A.admTourBtn = (st) => TAT() ? '' : `<button type="button" class="${st ? 'st-btn ghost' : 'qtr-btn ghost'}" data-tour-open data-tour-at="help" title="Xem lại hướng dẫn của trang này" aria-label="Xem lại hướng dẫn" aria-haspopup="dialog">${HELP}${st ? '<span class="max-700:hidden"> Hướng dẫn</span>' : ' Hướng dẫn'}${unseen() ? '<i class="qtr-dot" title="Trang này có hướng dẫn bạn chưa xem"></i>' : ''}</button>`;
  /* Hai nút Hướng dẫn, Liên hệ (Team academic 31/12/2026). Anh rút "Liên hệ trung tâm" còn "Liên hệ" cùng ngày, mọi cỡ màn một chữ; màn hẹp thì chữ nhỏ dưới biểu tượng như nút Sổ tay (.chip-help, .chip-guide ở app.css) */
  A.tourBtn = () => { const x = (k) => A.esc(A.uiTx(k)), t = x('hbHelpT'), nut = (hub, lop, ic, h, chu) => `<button type="button" class="chip-stat chip-btn ${lop} text-ink flex-none" data-hub="${hub}" data-tour-at="help" title="${h}" aria-label="${h}" aria-haspopup="dialog">${ic}${chu}</button>`;
    return nut('guide', 'chip-guide', A.icon.guide(18), x('hbGuideT') + ': ' + x('hbGuideS'), `<span class="whitespace-nowrap">${x('hbGuideT')}</span>`)
      + nut('help', 'chip-help', A.icon.chat(18), t + ': ' + x('hbHelpS'), `<span class="whitespace-nowrap">${t}</span>`); };

  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = () => A.rongMan() < 640;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
  const isHome = () => PAGES()[HOME].re.test(A.loc.hash || '#/');
  const pageNow = () => { const h = A.loc.hash || '#/', P = PAGES(); return Object.keys(P).find((k) => P[k].re.test(h)) || null; };
  A.tourHere = () => !!pageNow(); /* trang đang mở có tour riêng không (hộp Hướng dẫn ghi tên nút theo đó) */
  /* Trạng thái tour trên máy này (localStorage 'itts-tour-state'):
     pages[pg] = { done: đã xem xong hoặc đã đóng, ids: mã các bước đã gặp, tries: đã hiện (tự chạy, hoặc mở bằng nút) lúc nào chưa }, quiet: đã bỏ qua tour chính.
     Mã bước = trang + chỗ chỉ (không gồm lời), nên sửa lời không làm ai xem lại. Tự hiện đúng một lần (anh, 31/12/2026): vừa hiện là ghi, dù sau đó bỏ qua, tải lại hay rời trang. */
  const STATE = MP ? 'itts-mptour-state' : ADM ? 'itts-admtour-state' : 'itts-tour-state';
  const stGet = () => { let o = {}; try { o = JSON.parse(localStorage.getItem(STATE) || '{}') || {}; } catch (e) { o = {}; } o.pages = o.pages || {};
    if (!ADM && localStorage.getItem(SEEN) === '1' && !o.pages.home) o.pages.home = { done: 1, ids: steps('home').map(sid) }; /* bản đầu chỉ lưu cờ đã xem */
    Object.values(o.pages).forEach((v) => { if (v && Array.isArray(v.ids)) v.ids = v.ids.map(fixSel); }); /* trạng thái đã xem lưu theo bộ chọn cũ */
    return o; };
  /* Bộ nhớ trình duyệt đầy (nháp trang quản trị lớn) thì không ghi được: để lại dấu ở cookie, không thì lần nào vào cũng hiện */
  const DAU = STATE + '=1', coDau = () => { try { return ADM && document.cookie.split('; ').includes(DAU); } catch (e) { return false; /* khung bị chặn cookie */ } };
  const stSet = (o) => { try { localStorage.setItem(STATE, JSON.stringify(o)); } catch (e) { if (ADM) try { document.cookie = DAU + '; path=/; max-age=31536000; samesite=lax'; } catch (x) { /* chặn cả hai: đành thôi */ } } };
  const daHien = (pg) => { const o = stGet(), P = o.pages[pg] = o.pages[pg] || {}; P.tries = (P.tries || 0) + 1; stSet(o); };
  A.tourLai = () => { try { localStorage.removeItem(STATE); document.cookie = STATE + '=; path=/; max-age=0'; } catch (e) { /* bị chặn */ } }; /* nút Hiện lại hướng dẫn lần đầu */
  /* Bộ chọn lưu từ trước 16/12/2026 còn tiền tố cũ ad- (đã đổi sang qtr- vì tiện ích chặn quảng cáo ẩn ad-, docs/10 mục 15): tự đổi khi dùng */
  const fixSel = A.fixSel = (q) => (typeof q === 'string' ? q.replace(/\bad-(?=[a-zA-Z0-9])/g, 'qtr-') : q);
  const sid = (s) => (s.page || HOME) + ':' + (fixSel(s.sel) || s.at);

  const shown = (el) => {
    if (!el || !el.getClientRects().length) return false;
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && +cs.opacity !== 0;
  };
  /* Bước chọn trên app bằng chế độ "chỉ vào để thêm bước" (at: 'custom') lưu bộ chọn CSS trong sel */
  const tgt = (s) => { if (s.sel) { let els = []; try { els = [...document.querySelectorAll(fixSel(s.sel))].filter(shown); } catch (e) { /* bộ chọn hỏng */ } return els.slice(0, 1); } return targets(s.at); };
  const targets = (at) => {
    if (at === 'mentor-go') at = 'home-mentor'; /* nút Hỏi Mentor trên ô Mentor đã bỏ 22/12/2026: tour cũ chỉ vào dòng Mentor ở Trang chủ */
    const T = AT()[at]; if (!T || at === 'center') return [];
    if (ADM && A.admReveal) A.admReveal(at); /* mục menu nằm trong nhóm đang đóng: mở nhóm */
    if (!ADM && A.tourReveal) A.tourReveal(at); /* chỗ chỉ nằm ở tab khác (trang Khóa học): chuyển tab */
    const els = [...document.querySelectorAll(T.q || `[data-tour-at="${at}"]`)].filter(shown);
    return T.all ? els : els.slice(0, 1);
  };
  /* Đo theo px trang (chia A.zf() khi app thu cỡ hiển thị bằng zoom), để ghi thẳng vào style left/top */
  const Z = () => (A.zf ? A.zf() : 1);
  const unionRect = (els) => {
    const R = els.map((e) => e.getBoundingClientRect()), z = Z();
    const l = Math.min(...R.map((r) => r.left)), t = Math.min(...R.map((r) => r.top));
    return { left: l / z, top: t / z, width: (Math.max(...R.map((r) => r.right)) - l) / z, height: (Math.max(...R.map((r) => r.bottom)) - t) / z };
  };
  /* Phần tử nằm trong khung cố định (thanh trên, menu, thanh dưới, bé góc phải) thì không cần cuộn */
  const pinned = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') return true; } return false; };
  const fill = (s) => String(s || '').replace(/\{be\}/g, A.bName ? A.bName() : 'Bé Dâu').replace(/\{pct\}/g, (A.rule ? A.rule('unlockPct') : (A.RULES || {}).unlockPct) || 90);
  const steps = (pg) => (Array.isArray(DATA()) ? DATA() : []).filter((s) => s && s.on !== false && (s.title || s.text) && (s.page || HOME) === pg);
  const free = (at) => at === 'center' || at === 'pick' || at === 'ket'; /* bước giữa màn hình, không chỉ vào đâu */
  const usable = (L) => L.filter((s) => free(s.at) || tgt(s).length);

  /* Khóa trang khi đang chạy tour: không cuộn được bằng chuột, chạm, phím hay kéo thanh cuộn (lệch là kéo về chỗ cũ), không bấm được
     gì ngoài thẻ lời (lớp .tour-catch phủ kín). Chỉ tour tự cuộn tới chỗ cần chỉ. Thẻ lời quá cao so với màn hình thì cuộn được bên trong thẻ. */
  let lockY = 0, lockX = 0, rsT = 0;
  const inCard = (e) => card && e.target && e.target.nodeType === 1 && card.contains(e.target) && card.scrollHeight > card.clientHeight + 1;
  const stopScroll = (e) => { if (root && !inCard(e) && e.cancelable) e.preventDefault(); };
  const holdScroll = () => { if (!root || busy) return; if (Math.abs(scrollY - lockY) > 1 || Math.abs(scrollX - lockX) > 1) scrollTo(lockX, lockY); };
  const pin = () => { lockY = scrollY; lockX = scrollX; };
  /* Đổi cỡ cửa sổ, xoay máy: khung tô bám ngay (không trượt theo hiệu ứng), xong thì cuộn lại cho chỗ được chỉ nằm gọn trong màn hình */
  const onResize = () => {
    schedule();
    clearTimeout(rsT);
    rsT = setTimeout(async () => { if (!root || busy) return; const s = list[idx]; busy = true; await bring(free(s.at) ? [] : tgt(s)); busy = false; if (!root) return; pin(); snap(); }, 250);
  };
  /* ---------- Tour bản học thử ---------- */
  const THU = !ADM && !!(A.auth && A.auth.trial), THU_PG = THU && A.auth.tryAi === 'moi' ? 'thumoi' : 'thu', THU_K = 'itts-thu-tour';
  const laThu = (pg) => pg === 'thu' || pg === 'thumoi';
  /* Chỗ chỉ nào nằm ở màn nào. Chỗ không có ở đây thì chỉ ở màn đang mở */
  const THU_O = { resume: 'nha', buddy: 'nha', today: 'nha', stats: 'nha', nav: 'nha', 'home-mentor': 'nha', cau: 'bai', 'lesson-prog': 'bai', 'ask-mentor': 'bai', 'ws-head': 'sai', 'ws-redo': 'sai', bieudo: 'tiendo', weak: 'tiendo', 'mq-status': 'mentor', 'mq-main': 'mentor', 'mq-rooms': 'mentor', 'mq-asks': 'mentor', goalplan: 'khoa', ctabs: 'khoa', 'kh-list': 'khoa', cindex: 'khoa', kho: 'luyen', mix: 'luyen', timer: 'luyen', 'mock-card': 'thi', modules: 'nha', 'mod-mua': 'module', ket: 'nha' };
  const baiThu = () => { const S = A.store.get(), c = A.findCourse(S.course || '') || (A.COURSES || []).find((x) => x && A.pathOf('VSTEP').includes(x.id)), L = c ? A.sessionsOf(c.id) : [], s = L.find((x) => x.id === S.lastLesson) || L[0]; return s ? A.url.lesson(s.id) : A.url.courses(); };
  const THU_DI = { nha: () => '#/', bai: baiThu, sai: () => A.url.practiceWrong(), tiendo: () => A.url.progress(), mentor: () => A.url.mentor(), khoa: () => A.url.courses(), luyen: () => A.url.practice(), thi: () => A.url.mocks(), module: () => A.url.more() };
  const thuGet = () => { try { return JSON.parse(sessionStorage.getItem(THU_K)) || null; } catch (e) { return null; } };
  const thuSet = (st, i) => { try { sessionStorage.setItem(THU_K, JSON.stringify({ st, i })); } catch (e) { /* bộ nhớ chặn: lần tải lại sau chạy từ đầu */ } dispatchEvent(new Event('thu-tour')); };
  let nha = null, root = null, hole = null, card = null, list = [], idx = 0, busy = false, raf = 0, ownNav = false, prevFocus = null, curPage = HOME, onlyNew = false, picking = false;

  function build() {
    root = document.createElement('div');
    root.className = 'tour tour-noanim';
    root.innerHTML = `<div class="tour-catch absolute inset-0"></div><div class="tour-hole" aria-hidden="true"></div>
      <section class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-t" aria-describedby="tour-p"></section>`;
    hole = root.querySelector('.tour-hole'); card = root.querySelector('.tour-card');
    document.body.appendChild(root); document.body.classList.add('tour-on'); nha = A.backLayer ? A.backLayer(() => finish('closed')) : null; /* nút Quay lại: đóng tour, không rời trang */
    root.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey, true);
    addEventListener('resize', onResize); addEventListener('scroll', schedule, true); addEventListener('scroll', holdScroll);
    addEventListener('wheel', stopScroll, { passive: false, capture: true }); addEventListener('touchmove', stopScroll, { passive: false, capture: true });
    addEventListener('hashchange', onHash);
    document.documentElement.classList.add('tour-lock'); pin();
    requestAnimationFrame(() => root && root.classList.add('in'));
  }

  /* Màn chọn bé: 3 bé tự giới thiệu (câu pitch trong A.BUDDIES, sửa ở admin › Trải nghiệm học viên › Bạn đồng hành).
     Bấm bé nào là áp ngay tên, màu nhấn toàn trang, câu thoại của bé đó để học viên xem thử. */
  const pickHtml = () => `<div class="tour-pick flex flex-col gap-2 max-h-[min(calc(52vh_*_var(--vf,1)),420px)] overflow-auto overscroll-contain -mx-1 my-0 px-1 py-0.5" role="radiogroup" aria-label="Chọn bạn đồng hành">${Object.keys(A.BUDDIES || {}).map((id) => {
    const B = A.BUDDIES[id], on = A.buddy && A.buddy() === id;
    return `<button type="button" class="tp-bd${on ? ' on' : ''}" role="radio" aria-checked="${on}" data-tour-pick="${id}" style="--bc:${B.color}">${A.buddyArt ? A.buddyArt(on ? 'ok' : 'hi', 52, id) : ''}<span class="flex items-baseline gap-2 [&_b]:text-[color:var(--bc)] [&_b]:text-16 [&_small]:text-mute [&_small]:text-13"><b>${A.esc(A.bName ? A.bName(id) : B.name)}</b><small>${A.esc(B.style || '')}</small></span><span class="text-14 leading-[1.45] text-ink2 max-420:text-[13.5px]">${A.esc(B.pitch || B.desc || '')}</span></button>`;
  }).join('')}</div>`;
  /* Nút của tour học thử: bước có câu hỏi thì mời làm thử (cất tour, người xem bấm được vào câu), bước cuối thì ba lối đi tiếp */
  const nutThu = (s, last) => { const X = A.esc, T = (k) => X(A.uiTx(k)), n = (t, chu, c) => `<button type="button" class="btn btn-sm ${c}" data-tour="${t}">${chu}</button>`;
    if (s.at === 'ket') return n('close', T('tryKetX'), 'b-link') + `<button type="button" class="btn btn-sm b-o" data-tour="tk">${T('trySignup')}</button>` + (A.goalState && A.goalState.on() ? n('tv', T('tryKetTv'), 'b-r') : '');
    if (s.at === 'cau') return n('prev', 'Trước', 'b-o') + n('next', 'Tiếp', 'b-o') + n('lam', T('tryLam'), 'b-r');
    return ''; };
  function content(s, i) {
    const n = list.length, last = i === n - 1;
    const dots = list.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'done' : ''}"></i>`).join('');
    const conf = last && curPage === HOME && !onlyNew ? `<div class="confetti absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">${Array.from({ length: 14 }, (_, k) => `<i style="--x:${(k * 37) % 100}%;--d:${(k % 5) * 0.12}s;--r:${(k * 53) % 360}deg"></i>`).join('')}</div>` : '';
    return `${conf}<button type="button" class="dlg-x" data-tour="close" aria-label="Đóng hướng dẫn">×</button>
      <div class="tour-h flex items-center gap-3 pr-7">${A.cam ? A.cam(s.mood || 'hi', 48) : ''}<div><small>${A.buddyName ? A.buddyName() : ''} · ${onlyNew ? 'Mới cập nhật · ' : ''}Bước ${i + 1}/${n}</small><h2 id="tour-t">${A.esc(onlyNew ? fill(s.title) : fill(s.title).replace(/^Mới:\s*/, ''))}</h2></div></div>
      <p id="tour-p">${A.esc(fill(s.text))}</p>
      ${s.at === 'pick' ? pickHtml() : ''}
      <div class="flex items-center justify-between gap-2.5 mt-1 flex-wrap"><div class="tour-dots flex gap-1 flex-wrap max-w-45 max-359:hidden" aria-hidden="true">${dots}</div>
        <div class="tour-acts flex gap-2 ml-auto">${laThu(curPage) && nutThu(s, last) ? nutThu(s, last) + '</div></div>' : `${s.at === 'pick' ? '<button type="button" class="btn btn-sm b-o" data-tour="close">Để sau</button>' : i ? '<button type="button" class="btn btn-sm b-o" data-tour="prev">Trước</button>' : '<button type="button" class="btn btn-sm b-o" data-tour="close">Bỏ qua</button>'}
        <button type="button" class="btn btn-sm b-r" data-tour="next">${s.at === 'pick' ? 'Chọn ' + A.esc(A.bName ? A.bName() : '') : last ? 'Xong' : i ? 'Tiếp' : 'Bắt đầu'}</button></div></div>`}`;
  }

  /* Cuộn để chỗ được chỉ nằm gọn trong vùng nhìn thấy, chừa chỗ cho thẻ lời */
  async function bring(els) {
    if (!els.length) return;
    /* Chỗ nằm trong khung cuộn riêng (vd. danh sách buổi bên trái buổi học): cuộn khung đó trước */
    for (let e = els[0].parentElement; e && e !== document.body; e = e.parentElement) {
      const o = getComputedStyle(e).overflowY;
      if ((o === 'auto' || o === 'scroll') && e.scrollHeight > e.clientHeight + 2) { const er = e.getBoundingClientRect(), r0 = els[0].getBoundingClientRect(); if (r0.top < er.top || r0.bottom > er.bottom) e.scrollTop += (r0.top - er.top - (er.height - r0.height) / 2) / Z(); break; }
    }
    if (els.some(pinned)) return;
    const r = unionRect(els), top = Math.max(0, ...[...document.querySelectorAll(BAR)].map((e) => e.offsetHeight || 0));
    const sheet = narrow() ? card.offsetHeight + 24 : 0, ih = innerHeight / Z();
    const room = ih - top - sheet - 24;
    let dy = 0;
    if (r.height <= room) { if (r.top < top + 12 || r.top + r.height > ih - sheet - 12) dy = r.top - top - 12 - Math.max(0, (room - r.height) / (narrow() ? 4 : 2)); }
    else dy = r.top - top - 12;
    if (Math.abs(dy) < 2) return;
    scrollBy({ top: dy * Z(), behavior: reduce() ? 'auto' : 'smooth' });
    /* Chờ cuộn xong: vị trí đứng yên 3 khung hình liên tiếp, tối đa ~800ms */
    let last = -1, still = 0;
    for (let k = 0; k < 50 && still < 3; k++) { await frame(); const y = scrollY; still = y === last ? still + 1 : 0; last = y; }
  }

  function place() {
    raf = 0;
    if (!root) return;
    const s = list[idx], els = free(s.at) ? [] : tgt(s), vw = innerWidth / Z(), vh = innerHeight / Z(), M = 12, G = 16;
    const cw = card.offsetWidth, ch = card.offsetHeight;
    root.classList.toggle('sheet', narrow());
    if (!els.length) { /* giữa màn hình: lỗ tối thu về tâm, thẻ ở giữa */
      Object.assign(hole.style, { left: vw / 2 + 'px', top: vh / 2 + 'px', width: '0px', height: '0px', borderRadius: '50%' });
      root.classList.add('mid'); card.dataset.side = 'mid';
      if (narrow()) Object.assign(card.style, { left: M + 'px', top: Math.max(M, (vh - ch) / 2) + 'px' });
      else Object.assign(card.style, { left: (vw - cw) / 2 + 'px', top: Math.max(M, (vh - ch) / 2) + 'px' });
      return;
    }
    root.classList.remove('mid');
    const r = unionRect(els), P = els.length > 1 ? 8 : 6;
    const br = els.length > 1 ? 16 : Math.min(parseFloat(getComputedStyle(els[0]).borderTopLeftRadius) || 12, r.height / 2 + P);
    Object.assign(hole.style, { left: r.left - P + 'px', top: r.top - P + 'px', width: r.width + P * 2 + 'px', height: r.height + P * 2 + 'px', borderRadius: br + P + 'px' });
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2, bot = r.top + r.height + P, top = r.top - P;
    let side, x, y;
    if (narrow()) { /* thẻ sát mép dưới; chỗ được chỉ ở nửa dưới thì lên mép trên */
      /* chỗ chỉ cao hơn phần màn còn lại: thẻ nằm dưới, để người xem thấy phần đầu của nó (bring đã cuộn phần đầu lên sát thanh trên) */
      side = r.height > vh - ch - 90 ? 'bottom-edge' : cy > vh * 0.55 || bot > vh - ch - 2 * M ? 'top-edge' : 'bottom-edge';
      x = M; y = side === 'top-edge' ? M + (top < ch + 2 * M ? 0 : 0) : vh - ch - M;
      if (side === 'top-edge' && top < ch + 2 * M && bot + ch + 2 * M < vh) { side = 'bottom-edge'; y = vh - ch - M; }
    } else {
      const fits = { bottom: vh - bot - G >= ch + M, top: top - G >= ch + M, right: vw - (r.left + r.width + P) - G >= cw + M, left: r.left - P - G >= cw + M };
      const pref = (AT()[s.at] || {}).side;
      side = [pref, 'bottom', 'top', 'right', 'left'].find((k) => k && fits[k]) || 'over';
      const clampX = (v) => Math.max(M, Math.min(vw - cw - M, v)), clampY = (v) => Math.max(M, Math.min(vh - ch - M, v));
      if (side === 'bottom') { x = clampX(cx - cw / 2); y = bot + G; }
      else if (side === 'top') { x = clampX(cx - cw / 2); y = top - G - ch; }
      else if (side === 'right') { x = r.left + r.width + P + G; y = clampY(cy - ch / 2); }
      else if (side === 'left') { x = r.left - P - G - cw; y = clampY(cy - ch / 2); }
      else { x = clampX(cx - cw / 2); y = vh - ch - M; }
      const ax = side === 'bottom' || side === 'top' ? Math.max(22, Math.min(cw - 22, cx - x)) : 0, ay = side === 'left' || side === 'right' ? Math.max(22, Math.min(ch - 22, cy - y)) : 0;
      card.style.setProperty('--ax', ax + 'px'); card.style.setProperty('--ay', ay + 'px');
    }
    card.dataset.side = side;
    Object.assign(card.style, { left: x + 'px', top: y + 'px' });
  }
  const schedule = () => { if (root && !busy) snap(); };
  /* Đặt lại ngay, không hiệu ứng trượt (dùng khi cửa sổ đổi cỡ hoặc khung bên trong cuộn) */
  function snap() { if (!root || raf) return; root.classList.add('tour-noanim'); raf = requestAnimationFrame(() => { place(); requestAnimationFrame(() => { if (root && card.innerHTML) root.classList.remove('tour-noanim'); }); }); }

  /* Sang màn của bước (tour học thử). true: chỗ chỉ đã hiện */
  async function sangMan(s) {
    const m = THU_O[s.at], h = m && THU_DI[m]();
    if (h && A.loc.hash !== h && !(m === 'nha' && isHome()) && !(m === 'bai' && A.loc.hash.indexOf(h) === 0)) {
      root.classList.add('mid'); Object.assign(hole.style, { width: '0px', height: '0px' });
      ownNav = true; A.loc.hash = h; scrollTo(0, 0); await wait(120); ownNav = false;
    }
    if (free(s.at)) return true;
    for (let k = 0; k < 40 && root; k++) { if (tgt(s).length) { await wait(120); /* màn vẽ xong hẳn */ return true; } await wait(100); }
    return false;
  }
  let doi = null, theDau = false; /* theDau: thẻ đầu tiên vừa hiện, màn còn đang cuộn tới chỗ chỉ mà đã bấm Tiếp: nhớ lại rồi đi tiếp, không để bấm mà không ăn (máy chậm, 01/01/2027) */
  async function go(i) {
    if (root && busy && theDau && i > idx) { doi = i; return; }
    if (!root || busy || i < 0) return;
    doi = null; theDau = false;
    if (i >= list.length) return finish('done');
    busy = true;
    if (laThu(curPage)) { /* chỗ chỉ không hiện trên màn này thì bỏ qua bước, đi tiếp đúng chiều đang bấm */
      const chieu = i < idx ? -1 : 1; if (card.innerHTML) card.classList.add('swap');
      let j = i; while (j >= 0 && j < list.length && !(await sangMan(list[j]))) { if (!root) return; j += chieu; }
      if (!root) return; if (j < 0) j = 0; if (j >= list.length) { busy = false; return finish('done'); }
      i = j; thuSet('do', i);
    }
    const first = !card.innerHTML;
    if (!first && !reduce()) { card.classList.add('swap'); await wait(140); }
    if (!root) return;
    idx = i; const s = list[i];
    card.innerHTML = content(s, i); theDau = first;
    card.dataset.mood = s.mood || 'hi'; card.dataset.at = s.at;
    const els = free(s.at) ? [] : tgt(s);
    await bring(els);
    if (!root) return;
    pin(); busy = false; place();
    if (first) { await frame(); if (!root) return; /* đóng ngay lúc vừa mở */ root.classList.remove('tour-noanim'); }
    card.classList.remove('swap');
    theDau = false; if (doi != null && doi > idx) return go(doi);
    const nb = card.querySelector('.b-r[data-tour="next"]'); if (nb) nb.focus({ preventScroll: true });
  }

  /* how: 'done' xem hết, 'closed' học viên đóng (Bỏ qua, ×, Esc), 'cut' bị cắt ngang (chuyển trang bằng nút quay lại...).
     Xem hết hoặc đóng: ghi đã xem cùng mọi bước của trang (kể cả bước bị bỏ qua vì không hiện trên màn hình này).
     Đóng tour chính khi chưa qua nửa: coi như không muốn xem tour, các trang khác không tự chạy tour nữa (vẫn mở được ở nút Hướng dẫn).
     Bị cắt ngang: nút Hướng dẫn còn chấm chưa xem, nhưng không tự chạy lại. */
  function finish(how) {
    if (!root) return;
    const done = how === 'done';
    if (laThu(curPage)) thuSet(done || (how === 'closed' && list[idx] && list[idx].at === 'ket') ? 'xong' : 'cat', how === 'lam' ? idx + 1 : idx);
    else if (how !== 'cut') {
      const o = stGet(), P = o.pages[curPage] = o.pages[curPage] || {};
      P.done = 1; P.ids = [...new Set((P.ids || []).concat(usable(steps(curPage)).map(sid)))]; P.all = [...new Set((P.all || []).concat(steps(curPage).map(sid)))]; /* chỉ ghi bước đã có chỗ chỉ: bước chưa thấy (vd. nút trên câu hỏi khi đang ở màn tổng kết phần) chạy lần sau khi hiện */
      if (how === 'closed' && curPage === HOME && !onlyNew && idx < list.length / 2) o.quiet = 1;
      stSet(o);
    }
    const r = root; root = null; busy = false; if (nha) { nha(); nha = null; }
    document.removeEventListener('keydown', onKey, true);
    removeEventListener('resize', onResize); removeEventListener('scroll', schedule, true); removeEventListener('scroll', holdScroll); clearTimeout(rsT);
    removeEventListener('wheel', stopScroll, { capture: true }); removeEventListener('touchmove', stopScroll, { capture: true });
    removeEventListener('hashchange', onHash); document.documentElement.classList.remove('tour-lock');
    document.body.classList.remove('tour-on');
    if (how !== 'cut' && curPage === HOME) scrollTo(0, 0); /* xong tour Trang chủ: về đầu trang, nơi có thẻ đơn đang chờ và nút học tiếp */
    r.classList.remove('in'); r.classList.add('out');
    setTimeout(() => r.remove(), reduce() ? 0 : 260);
    if (prevFocus && prevFocus.isConnected) try { prevFocus.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ }
    if (done && curPage === HOME) A.toast(A.uiTx('hbTourDone'));
  }

  function onClick(e) {
    const b = e.target.closest('[data-tour],[data-tour-pick]'); if (!b) return;
    const pk = e.target.closest('[data-tour-pick]');
    if (pk) { if (A.setBuddy) A.setBuddy(pk.dataset.tourPick); card.innerHTML = content(list[idx], idx); place(); const f = card.querySelector(`[data-tour-pick="${pk.dataset.tourPick}"]`); if (f) f.focus({ preventScroll: true }); return; }
    const t = b.dataset.tour;
    if (t === 'lam') { finish('lam'); A.toast(A.uiTx('tryLamS'), { key: 'thu-lam', type: 'info', ms: 6000 }); return doiLam(); }
    if (t === 'tk') { finish('done'); return setTimeout(() => A.loginDlg && A.loginDlg('save', 'signup'), 60); }
    if (t === 'tv') { finish('done'); return setTimeout(() => A.auth.tryEnd('#/tu-van'), 60); }
    if (t === 'next') go(idx + 1); else if (t === 'prev') go(idx - 1); else if (t === 'close') finish('closed');
  }
  function onKey(e) {
    if (!root) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish('closed'); return; }
    if (e.key === 'ArrowRight' && !e.target.closest('input,textarea')) { e.preventDefault(); go(idx + 1); return; }
    if (e.key === 'ArrowLeft' && !e.target.closest('input,textarea')) { e.preventDefault(); go(idx - 1); return; }
    if (['PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'].includes(e.key) || (e.key === ' ' && !e.target.closest('button,input,textarea'))) { e.preventDefault(); return; } /* phím cuộn trang */
    if (e.key === 'Tab') { /* giữ focus trong thẻ */
      const f = [...card.querySelectorAll('button')]; if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (!card.contains(document.activeElement)) { e.preventDefault(); a.focus(); }
      else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  }
  const onHash = () => { if (ownNav) return; finish('cut'); };
  /* Người xem làm thử xong một câu (app hiện lời giải) thì mời xem tiếp; rời bài thì thôi, nút Xem tiếp vẫn ở thanh học thử */
  function doiLam() { const h = A.loc.hash; let n = 0; const t = setInterval(() => { if (root || A.loc.hash !== h || n++ > 1200) return clearInterval(t); if (!document.querySelector('.fb-bar')) return; clearInterval(t); setTimeout(() => { if (!root) A.toast(A.uiTx('tryLamX'), { key: 'thu-lam', type: 'info', ms: 20000, action: { label: A.uiTx('tryTourTiep'), fn: () => A.tour(THU_PG) } }); }, 1500); }, 500); }
  /* Thanh học thử đọc: '' chưa có tour, 'do' đang xem dở, 'xong' đã xem hết */
  if (THU) { A.thuTour = { tt: () => { if (!steps(THU_PG).length) return ''; const o = thuGet(); return o && o.st !== 'xong' ? 'do' : 'xong'; } };
    document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-thutour]'); if (b) { e.preventDefault(); A.tour(THU_PG); } }); }

  /* Mở tour của trang pg (mặc định: trang đang xem nếu có tour riêng, không thì tour chính).
     Tour chính mở từ trang khác thì về Trang chủ trước (trang đang làm bài sẽ hỏi trước khi thoát như mọi lối ra khác). */
  A.tour = async (pg, only) => {
    if (root || picking || TAT()) return;
    /* Chỉ ghi "Mới cập nhật" khi có bước admin thêm sau lần xem trước (P.all). Bước đã có sẵn mà lần trước chưa hiện chỗ chỉ
       (vd. nút trên câu hỏi khi đang ở màn tổng kết phần) chạy tiếp như bình thường, không gọi là mới */
    if (pg && laThu(pg)) { if (!THU) return; pg = THU_PG; list = steps(pg); if (!list.length) return; const o = thuGet(); prevFocus = document.activeElement; curPage = pg; onlyNew = false; document.querySelectorAll('.dlg-back').forEach((d) => d.remove()); idx = 0; build(); return go(o && o.st !== 'xong' ? Math.min(+o.i || 0, list.length - 1) : 0); }
    { const P0 = (stGet().pages[pg || pageNow()] || {}); onlyNew = !!only && (!P0.all || only.some((x) => !P0.all.includes(x))); }
    pg = pg || (pageNow() && usable(steps(pageNow())).length ? pageNow() : HOME);
    if (!steps(pg).length) return;
    prevFocus = document.activeElement;
    if (pg === HOME && !isHome()) {
      ownNav = true; A.loc.hash = PAGES()[HOME].go();
      await wait(60); ownNav = false;
      if (!isHome()) return; /* học viên chọn ở lại bài đang làm */
    }
    /* Bỏ bước không có chỗ để chỉ trên màn hình này (vd. danh sách buổi học bị ẩn trên điện thoại) */
    list = usable(only ? steps(pg).filter((s) => only.includes(sid(s))) : steps(pg));
    if (!list.length) return;
    curPage = pg;
    document.querySelectorAll('.dlg-back').forEach((d) => d.remove());
    if (ADM) daHien(pg); /* mở bằng nút cũng tính là đã hiện */
    build(); go(0);
  };

  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-tour-open]'); if (b) { e.preventDefault(); A.tour(); } });

  /* Tự chạy lần đầu vào mỗi trang có tour. Tour trang khác không chen trước tour chính khi học viên vào thẳng Trang chủ.
     Trình duyệt tự động (bộ test) thì không tự chạy, trừ khi link có ?tour */
  /* Link có ?tour=<trang> (nút Xem thử trong admin) hoặc ?tour=1: chạy tour của trang đó ngay, kể cả đã xem; ?hints=lai: xem lại mẹo lần đầu như học viên mới */
  const Q = new URLSearchParams(location.search), forced = { v: Q.get('tour') };
  if (Q.get('hints')) localStorage.removeItem('itts-hints-seen');
  /* Thứ tự ưu tiên khi tự chạy (mỗi lần chỉ một tour; không chạy khi đang có hộp thoại, ngăn soạn admin, đang chọn chỗ thêm bước):
     - Chỉ trang chính tự chạy, đúng một lần cho mỗi tài khoản trên máy. Thêm bước mới, bị cắt ngang, đăng nhập lại, app lên bản mới đều không làm hiện lại (anh, 31/12/2026).
     - Mẹo lần đầu nằm ngay trong câu hỏi, không che màn hình, nên đi cùng tour được. */
  const plan = (pg) => {
    if (TAT()) return null;
    const o = stGet(), P = o.pages[pg] || {};
    /* App học viên (22/12/2026: "quá nhiều tour"): chỉ tour Trang chủ tự chạy, một lần cho mỗi tài khoản (itts-tour-state đồng bộ, dong-bo.js); đóng hay xem xong thì thôi. Trang khác mở ở nút Hướng dẫn */
    /* Trang quản trị, Cổng Mentor (23/12/2026: một buổi làm việc bật 9 tour, chặn đúng nút đang bấm): cũng chỉ Tổng quan tự chạy; trang khác có chấm ở nút Hướng dẫn (admTourBtn) */
    return pg !== HOME || P.done || P.tries || coDau() || !usable(steps(pg)).length ? null : 'all';
  };
  A.tourPlan = plan;
  A.tourWait = () => { if (A.ordSaid && A.ordSaid()) return true; if (A.ordOffs && A.ordOffs().length) return true; const S = A.store.get(), o = (S.orders || [])[0]; return !!(o && Date.now() - (+o.at || 0) < 2 * 864e5 && !Object.values(S.lessons || {}).some((L) => Object.values((L && L.parts) || {}).some(A.phanCoBai))); };
  const daHoc = () => Object.values(A.store.get().lessons || {}).some((L) => Object.values((L && L.parts) || {}).some(A.phanCoBai));
  const CHUA = '.mp-login, .mp-boot';
  let tapAt = 0; if (ADM) ['pointerdown', 'keydown'].forEach((k) => addEventListener(k, () => { tapAt = Date.now(); }, true));
  /* Bản học thử: vừa vào thì tour chạy, tải lại trang giữa chừng thì xem tiếp đúng bước; đóng rồi thì chỉ mở bằng nút trên thanh học thử */
  let thuDa = false;
  const thuAuto = () => { if (thuDa) return; thuDa = true; const o = thuGet(), ep = laThu(forced.v); if (!ep && (navigator.webdriver && !Q.has('tour') || (o && o.st !== 'do'))) return;
    let n = 0; const t = setInterval(() => { if (n++ > 60 || root) return clearInterval(t); if (document.querySelector('.dlg-back') || !document.querySelector('#view > *, #full > *')) return; clearInterval(t); A.tour(THU_PG); }, 250); };
  const auto = () => {
    if (THU) return thuAuto();
    if (laThu(forced.v)) { const v = forced.v; forced.v = null; if (A.tryCan && A.tryCan()) A.auth.tryStart(v === 'thumoi' ? 'moi' : 'vstep', '#/'); return; } /* nút Xem thử trong admin */
    const pg = pageNow(), force = forced.v && (forced.v === '1' || forced.v === pg);
    if (root || !pg) return;
    if ((MP || ADM) && document.querySelector(CHUA)) return; /* Cổng Mentor, trang quản trị: chưa đăng nhập thì chưa chạy tour */
    if (!ADM && !MP && !force && A.auth && A.auth.guest) return; /* khách (chưa đăng nhập): màn khách gọn, không tự chạy tour; đăng nhập rồi mới chạy */
    /* Đơn đang chờ xác nhận hoặc vừa mua (2 ngày) mà chưa học bài nào: để học viên lo xong đơn, vào học rồi tour mới chạy */
    if (!ADM && !MP && !force && A.tourWait && A.tourWait()) return;
    /* Chưa học bài nào thì không phủ Trang chủ (vòng chấm 5): học viên vừa đăng nhập hay quay lại hôm sau phải thấy ngay nút học. Làm xong vài câu rồi tour mới tự chạy một lần; muốn xem sớm thì mở ở nút Liên hệ */
    if (!ADM && !MP && !force && !daHoc()) return;
    if (navigator.webdriver && !Q.has('tour')) return;
    const t0 = Date.now();
    setTimeout(() => {
      if (ADM && !force && (/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '') || document.querySelector('.mp-login'))) return; /* đang gõ, hoặc còn ở màn đăng nhập: để người dùng làm xong đã */
      if (MP && !force && A.mq && A.mq.hoursNow && A.mq.hoursNow()) return; /* đang giờ trực: không che nút Vào trực, hướng dẫn để ngoài giờ hoặc bấm nút Hướng dẫn */
      if (ADM && !force && tapAt > (MP ? t0 - 1500 : t0)) return; /* Cổng Mentor: cú bấm vừa mở trang này (Vào trực, đổi mục) cũng tính, không phủ lên việc đang làm */ /* người dùng đã bắt tay làm: không chen ngang, lần mở sau mới chạy */
      if (root || pageNow() !== pg || ((MP || ADM) && document.querySelector(CHUA)) || document.querySelector('.dlg-back') || document.body.classList.contains('adm-drawer-on') || document.querySelector('.st-modal') || picking) return;
      const how = force ? 'all' : plan(pg); if (!how) return;
      if (force) forced.v = null;
      if (!ADM && !force) daHien(pg);
      /* Học viên: mời xem, không tự phủ màn (vòng chấm 7: tour bật ở ngày thứ hai, chắn đúng nút Học tiếp) */
      if (!ADM && !MP && !force) { if (pg !== 'home') return; addEventListener('hashchange', () => document.querySelectorAll('.toast').forEach((x) => { if (x._key === 'tour-moi') x._close(true); }), { once: true }); /* rời Trang chủ thì cất lời mời */ A.toast(A.uiTx('tourMoi'), { key: 'tour-moi', type: 'info', ms: 15000, action: { label: A.uiTx('tourMoiB'), fn: () => A.tour(pg) } }); return; }
      A.tour(pg);
    }, 900);
  };
  addEventListener('hashchange', auto);
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', auto); else setTimeout(auto, 0);
  A.tourPageNow = pageNow;
  A.tourCheck = auto; /* màn hình vẽ lại mà không đổi link (vd. buổi học sang câu hỏi): xem có bước mới để chạy không */
  if (ADM) return; /* phần dưới (thêm bước bằng cách chỉ vào app, mẹo lần đầu) chỉ có trên app học viên */


  /* ---------- Chỉ vào để thêm bước tour (chỉ khi bật Sửa trực tiếp tại giao diện) ----------
     Bấm "Thêm bước tour" ở nút nổi của admin, rê chuột (hoặc chạm trên điện thoại) thấy khung sáng, bấm vào chỗ muốn giới thiệu,
     gõ tiêu đề và lời, chọn đứng sau bước nào. Bước lưu vào bản nháp của admin (khóa TOUR), giống mọi chỗ sửa trực tiếp khác;
     học viên chỉ thấy sau khi xuất bản trong trang quản trị.
     Chỗ được chọn: phần tử (hoặc phần tử cha gần nhất) đã có data-tour-at thì dùng mã đó; không có thì tự tạo bộ chọn CSS (sel). */
  const BAD_CLS = /^(on|off|show|open|active|sel|cur|done|pop|quiet|ev|in|out|swap|good|bad|ok|no|locked|st-.*|has-.*|is-.*)$/;
  const selOf = (el) => {
    if (el.dataset && el.dataset.tourAt) return { at: el.dataset.tourAt };
    const parts = [];
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      if (e !== el && e.dataset && e.dataset.tourAt) return { sel: `[data-tour-at="${e.dataset.tourAt}"] > ` + parts.join(' > ') };
      if (e.id) return { sel: '#' + CSS.escape(e.id) + (parts.length ? ' > ' + parts.join(' > ') : '') };
      let p = e.tagName.toLowerCase(); const cls = [...e.classList].filter((c) => !BAD_CLS.test(c)).slice(0, 2);
      if (cls.length) p += '.' + cls.map((c) => CSS.escape(c)).join('.');
      const sib = e.parentElement ? [...e.parentElement.children].filter((x) => x.tagName === e.tagName) : [];
      if (sib.length > 1) p += `:nth-of-type(${sib.indexOf(e) + 1})`;
      parts.unshift(p);
    }
    return { sel: parts.join(' > ') };
  };
  const draftGet = () => { try { return JSON.parse(localStorage.getItem('itts-admin-draft') || '{}') || {}; } catch (e) { return {}; } };
  A.tourPick = () => {
    const pg = pageNow(); if (picking || root || !pg) return;
    picking = true;
    const box = document.createElement('div'); box.className = 'tpk-box';
    const bar = document.createElement('div'); bar.className = 'tpk-bar'; bar.setAttribute('role', 'status');
    bar.innerHTML = `<span>Chạm vào chỗ muốn thêm vào tour</span><button type="button" class="btn btn-sm b-o" data-tpk="x">Hủy</button>`;
    document.body.append(box, bar); document.body.classList.add('tpk-on');
    let cur = null;
    const pickable = (el) => el && !el.closest('.tpk-bar,#adm-fab,#adm-drawer,.dlg-back,.tour') && el !== document.body && el !== document.documentElement && !/^(app|full)$/.test(el.id);
    const show = (el) => { cur = el; if (!el) { box.style.display = 'none'; return; } const b = el.getBoundingClientRect(), z = A.zf ? A.zf() : 1, r = { left: b.left / z, top: b.top / z, width: b.width / z, height: b.height / z }; Object.assign(box.style, { display: 'block', left: r.left - 4 + 'px', top: r.top - 4 + 'px', width: r.width + 8 + 'px', height: r.height + 8 + 'px' }); };
    const move = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); show(pickable(el) ? el : null); };
    const end = () => { picking = false; box.remove(); bar.remove(); document.body.classList.remove('tpk-on'); removeEventListener('pointermove', move, true); removeEventListener('click', click, true); removeEventListener('keydown', key, true); removeEventListener('scroll', rs, true); };
    const rs = () => cur && show(cur);
    const key = (e) => { if (e.key === 'Escape') { e.preventDefault(); end(); } };
    const click = (e) => {
      if (e.target.closest('[data-tpk="x"]')) { e.preventDefault(); e.stopPropagation(); end(); return; }
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (!pickable(el)) return;
      e.preventDefault(); e.stopPropagation(); show(el);
      const where = selOf(el); end(); form(pg, where, el);
    };
    addEventListener('pointermove', move, true); addEventListener('click', click, true); addEventListener('keydown', key, true); addEventListener('scroll', rs, true);
  };
  function form(pg, where, el) {
    const all = Array.isArray(A.TOUR) ? A.TOUR : [], mine = all.map((s, i) => [s, i]).filter(([s]) => s && (s.page || 'home') === pg);
    const name = where.at ? (A.TOUR_AT[where.at] || {}).name || where.at : 'Chỗ vừa chọn trên trang';
    const dup = mine.find(([s]) => sid(s) === sid({ page: pg, at: where.at || 'custom', sel: where.sel }));
    el.classList.add('tpk-picked');
    const back = document.createElement('div'); back.className = 'dlg-back';
    back.innerHTML = `<section class="dlg tpk-form text-left items-stretch" role="dialog" aria-modal="true" aria-labelledby="tpk-t">
      <button class="dlg-x" data-f="x" aria-label="Đóng">×</button><h2 id="tpk-t">Thêm bước tour</h2>
      <p class="muted tpk-where">Chỉ vào: <b>${A.esc(name)}</b>${dup ? ' · chỗ này đã có trong tour' : ''} <button type="button" class="btn b-link" data-f="up">Chọn khung lớn hơn</button></p>
      <label>Tiêu đề<input class="tpk-in" id="tpk-title" maxlength="60" placeholder="Ví dụ: Sổ câu sai"></label>
      <label>Lời hướng dẫn (1–2 câu)<textarea class="tpk-in" id="tpk-text" rows="3" maxlength="220" placeholder="Nói ngắn: chỗ này để làm gì, bấm vào thì sao."></textarea></label>
      <label>Vị trí trong tour<select class="tpk-in" id="tpk-pos">${mine.map(([s], k) => `<option value="${k}">Sau bước ${k + 1}: ${A.esc(fill(s.title))}</option>`).join('')}<option value="-1"${mine.length ? '' : ' selected'}>Đầu tour</option></select></label>
      <div class="dlg-acts"><button class="btn b-o" data-f="x">Hủy</button><button class="btn b-r" data-f="ok">Lưu và xem thử</button></div></section>`;
    document.body.appendChild(back);
    const pos = back.querySelector('#tpk-pos'); if (mine.length) pos.value = String(mine.length - 1);
    back.querySelector('#tpk-title').focus();
    const close = () => { back.remove(); el.classList.remove('tpk-picked'); };
    back.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
    back.addEventListener('click', (e) => {
      const b = e.target.closest('[data-f]'); if (!b && e.target !== back) return;
      if (!b || b.dataset.f === 'x') return close();
      if (b.dataset.f === 'up') { /* chỗ vừa bấm quá nhỏ: lấy khung bao ngoài */
        const up = el.parentElement; if (!up || up === document.body || /^(app|full)$/.test(up.id)) return;
        el.classList.remove('tpk-picked'); el = up; el.classList.add('tpk-picked'); where = selOf(el);
        back.querySelector('.tpk-where b').textContent = where.at ? (A.TOUR_AT[where.at] || {}).name || where.at : 'Khung lớn hơn chỗ vừa chọn';
        return;
      }
      const title = back.querySelector('#tpk-title').value.trim(), text = back.querySelector('#tpk-text').value.trim();
      if (!title) { back.querySelector('#tpk-title').focus(); return; }
      const step = { page: pg, at: where.at || 'custom', sel: where.sel || '', title, text, mood: 'hi', on: true };
      const k = +pos.value, at = k < 0 ? (mine.length ? mine[0][1] : all.length) : mine[k][1] + 1;
      const next = all.map((s) => Object.assign({}, s)); next.splice(at, 0, step);
      const d = draftGet(); d.TOUR = next; d._mv = Object.assign({}, d._mv, { TOUR: A.contentStamp('TOUR') });
      try { localStorage.setItem('itts-admin-draft', JSON.stringify(d)); } catch (err) { return A.toast('Chưa lưu được vì bộ nhớ trình duyệt đã đầy.', 'err'); }
      if (A.applyContent) A.applyContent({ TOUR: next });
      close(); A.toast('Đã thêm bước vào bản nháp. Xuất bản trong trang quản trị để học viên thấy.');
      setTimeout(() => A.tour(pg, [sid(step)]), 300);
    });
  }
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-tourpick]'); if (b) { e.preventDefault(); e.stopPropagation(); A.tourPick(); } }, true);

  /* ---------- Mẹo lần đầu theo dạng câu hỏi / loại phần học ----------
     ids: mã mẹo theo thứ tự ưu tiên (vd. ['part:vocab', 'kind:match']). key: mã câu đang xem.
     Mẹo chưa xem thì hiện ở câu này (vẽ lại câu vẫn còn), sang câu khác thì thôi. */
  const HS = 'itts-hints-seen';
  const seenH = () => { try { return JSON.parse(localStorage.getItem(HS) || '{}') || {}; } catch (e) { return {}; } };
  const pinH = {};
  const hintOf = (id) => (Array.isArray(A.HINTS) ? A.HINTS : []).find((h) => h && h.id === id && h.on !== false && h.text);
  A.hintSay = (ids, key, phan) => { /* phan: tên phần đang mở, để lời của bé gọi đúng tên ghi trên màn */
    const S = Object.assign(seenH(), (A.store && A.store.get().hs) || {}); /* đã xem thì đi theo tài khoản, đổi máy không hiện lại */
    for (const id of ids) {
      const h = hintOf(id); if (!h) continue;
      if (S[id] && pinH[id] !== key) continue;
      if (!S[id]) { S[id] = 1; localStorage.setItem(HS, JSON.stringify(S)); if (A.store) { const st = A.store.get(); (st.hs = st.hs || {})[id] = 1; A.store.save(); } pinH[id] = key; }
      return `<div class="bd-say hint-say" data-hint-box="${A.esc(id)}">${A.cam ? A.cam('hi', 40) : ''}<p>${A.buddyName ? A.buddyName() + ': ' : ''}<b>Lần đầu gặp ${A.esc(phan && /^part:/.test(id) ? 'phần ' + phan : h.name)}.</b> ${A.esc(fill(h.text))}</p><button type="button" class="btn btn-sm b-o" data-hint-ok="${A.esc(id)}">Đã hiểu</button></div>`;
    }
    return '';
  };
  /* Nút dấu hỏi cạnh nhãn dạng câu: xem lại cách làm bất cứ lúc nào */
  A.hintBtn = (id) => (hintOf(id) ? `<button type="button" class="hint-q" data-hint-show="${A.esc(id)}" aria-label="Cách làm dạng ${A.esc(hintOf(id).name)}" title="Cách làm dạng này">${A.icon && A.icon.help ? A.icon.help(16) : HELP}</button>` : '');
  document.addEventListener('click', (e) => {
    const ok = e.target.closest && e.target.closest('[data-hint-ok]');
    if (ok) { e.preventDefault(); e.stopPropagation(); delete pinH[ok.dataset.hintOk]; const box = ok.closest('.hint-say'); if (box) box.remove(); return; }
    const sh = e.target.closest && e.target.closest('[data-hint-show]');
    if (sh) {
      e.preventDefault(); e.stopPropagation(); const h = hintOf(sh.dataset.hintShow); if (!h || !A.dialog) return;
      A.dialog({ title: 'Cách làm: ' + A.esc(h.name), html: `<p class="muted">${A.esc(fill(h.text))}</p>`, art: A.cam ? A.cam('hi', 64) : '', ok: 'Đã hiểu', cls: 'dlg-sm' });
    }
  }, true);
})(window.App);
