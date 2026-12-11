/* Bộ định tuyến theo hash (#/...) và khung ứng dụng. Không cần máy chủ hay bước build. */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const { icon, store } = A;
  const NAV = [
    ['#/', 'Trang chủ', 'home', /^#\/?(plan)?$/],
    ['#/courses', 'Khóa học', 'book', /^#\/(course|learn)/],
    ['#/practice', 'Luyện tập', 'test', /^#\/(practice|exam\/|drill)/],
    ['#/mock', 'Thi thử', 'timer', /^#\/mock/],
    ['#/more', 'Module khác', 'grid', /^#\/(more|write|pic|vocab|shadow|phrases)/, 'Module'],
    ['#/exam-reg', 'Đăng ký thi', 'reg', /^#\/exam-reg/, 'Đăng ký'],
    ['#/progress', 'Tiến độ', 'chart', /^#\/progress/],
    ['#/profile', 'Hồ sơ', 'user', /^#\/profile/]
  ];
  const routes = [
    [/^#\/?$/, () => A.views.home()],
    [/^#\/plan$/, () => A.views.plan()],
    [/^#\/courses$/, () => A.views.courses()],
    [/^#\/course\/([\w-]+)$/, (m) => A.views.course(m[1])],
    [/^#\/learn\/(\w+)$/, (m) => A.views.lesson(m[1])],
    [/^#\/practice$/, () => A.views.practice()],
    [/^#\/mock$/, () => A.views.mocks()],
    [/^#\/mock\/([\w-]+)$/, (m) => A.views.mock(m[1])],
    [/^#\/exam\/([\w-]+)$/, (m) => A.views.exam(m[1])],
    [/^#\/exam\/([\w-]+)\/luyen$/, (m) => A.views.exam(m[1], 'luyen')],
    [/^#\/drill\/(\w+)$/, (m) => A.views.drill(m[1])],
    [/^#\/shadow$/, () => A.views.shadow()],
    [/^#\/shadow\/([\w-]+)$/, (m) => A.views.shadow(m[1])],
    [/^#\/phrases$/, () => A.views.phrases()],
    [/^#\/phrases\/([\w-]+)$/, (m) => A.views.phrases(m[1])],
    [/^#\/progress$/, () => A.views.progress()],
    [/^#\/vocab$/, () => A.views.vocab()],
    [/^#\/vocab\/mine$/, () => A.views.vocabMine()],
    [/^#\/vocab\/t\/([\w-]+)$/, (m) => A.views.vocab(m[1])],
    [/^#\/write(?:\/(copy|dict))?(?:\/([\w-]+))?$/, (m) => A.views.write(m[1], m[2])],
    [/^#\/more$/, () => A.views.more()],
    [/^#\/pic(?:\/([\w-]+))?$/, (m) => A.views.pic(m[1])],
    [/^#\/profile(?:\/buddy)?$/, () => A.views.profile()],
    [/^#\/exam-reg$/, () => A.views.examReg()],
    [/^#\/exam-reg\/new$/, () => A.views.examRegNew()],
    [/^#\/exam-reg\/edit\/([\w-]+)$/, (m) => A.views.examRegNew(m[1])],
    [/^#\/exam-reg\/r\/([\w-]+)$/, (m) => A.views.examRegDetail(m[1])]
  ];
  const app = document.getElementById('app');
  let cur = null;

  function sideResume() {
    const last = store.get().lastLesson && A.findSession(store.get().lastLesson);
    const s = last || A.VSTEP_SESSIONS[0], st = A.sessionStats(s), pct = Math.round(st.pct * 100);
    return `<a class="side-course" href="#/learn/${s.id}"><small>Tiếp tục học</small><b>VSTEP B1 · Buổi ${s.no}</b><span class="sc-t">${A.esc(s.title)}</span>
      <span class="bar"><i style="width:${pct}%"></i></span><span class="sc-go">${st.started ? 'Học tiếp' : 'Bắt đầu'} ${icon.next(16)}</span></a>`;
  }
  function shell(v, hash) {
    const navLinks = (cls) => NAV.filter((n) => cls === 'nav-a' || !/progress|profile/.test(n[0])).map((n) => `<a class="${cls}" href="${n[0]}" aria-label="${n[1]}" aria-current="${n[3].test(hash) ? 'page' : 'false'}">${icon[n[2]](cls === 'nav-a' ? 20 : 22)}<span>${cls === 'nav-a' ? n[1] : n[4] || n[1]}</span></a>`).join('');
    const brand = `<a class="brand" href="#/" aria-label="The Tutors – You deserve better, về trang chủ"><span class="brand-logo"><img class="lg-light" src="assets/logo.png?v=1796957932" alt="The Tutors – You deserve better" width="160" height="82"><img class="lg-dark" src="assets/logo-white.png?v=1796957932" alt="" aria-hidden="true" width="160" height="82"></span></a>`;
    return `<div class="shell">
      <aside class="side" aria-label="Điều hướng chính">${brand}<nav class="stack" style="gap:4px">${navLinks('nav-a')}</nav>
        ${sideResume()}${A.SHOW_ADMIN_LINK ? `<div class="side-dev"><a class="nav-a side-adm" href="admin.html" aria-label="Trang quản trị" title="Trang quản trị">${icon.gear(20)}<span>Trang quản trị</span></a></div>` : ''}</aside>
      <div class="page"><header class="topbar">${brand}${v.crumb ? `<div class="crumb"><a class="ib" href="${v.crumb[0]}" aria-label="Quay lại ${v.crumb[1]}">${icon.back()}</a><nav aria-label="Đường dẫn"><a href="${v.crumb[0]}">${v.crumb[1]}</a><span aria-hidden="true">›</span><h1>${v.title}</h1></nav></div>` : `<h1>${v.title}</h1>`}
        <div class="stats"><button type="button" class="chip-stat chip-btn" data-streak style="color:var(--org)" title="Xem lịch chuỗi ngày học" aria-haspopup="dialog">${icon.flame()}<span class="vh">Chuỗi ngày học, xem lịch</span>${store.streak()}</button><button type="button" class="chip-stat chip-btn chip-xp" data-xp style="color:#B26A00" title="Xem điểm kinh nghiệm" aria-haspopup="dialog">${icon.bolt()}<span class="vh">Tổng XP, xem chi tiết</span>${store.get().xp}</button><a class="chip-stat" href="#/profile" style="text-decoration:none;color:var(--ink)">${icon.user(18)}<span class="vh">Hồ sơ</span></a></div></header>
        <main class="content" id="view">${v.html()}</main></div>
      <nav class="tabbar" aria-label="Điều hướng chính">${navLinks('tab')}</nav></div>`;
  }

  /* Chặn rời bài đang làm: mọi đường thoát (nút back trong app, back trình duyệt, menu) đều hỏi trước */
  let shown = location.hash || '#/';
  const trail = [shown], scrollMem = {};
  const guardMsg = () => { if (!cur) return null; if (cur.guard) return cur.guard(); const a = document.querySelector('a[data-guard]'); return a && a.dataset.guard ? a.dataset.guard : null; };
  A.guardMsg = guardMsg;
  function render() {
    const hash = location.hash || '#/';
    const msg = !A._skipGuard && hash !== shown ? guardMsg() : null;
    A._skipGuard = false;
    if (msg) {
      history.pushState(null, '', shown);
      A.dialog({ title: 'Thoát khỏi bài đang làm?', html: `<p class="muted">${A.esc(msg)}</p>`, art: A.cam ? A.cam('think', 72) : '', ok: 'Thoát', cancel: 'Ở lại làm tiếp', cls: 'dlg-sm' })
        .then((ok) => { if (ok) { A._skipGuard = true; location.hash = hash; } });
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
    let v = null;
    for (const [re, fn] of routes) { const m = hash.match(re); if (m) { v = fn(m); break; } }
    v = v || A.views.notFound();
    cur = v;
    document.title = v.title + ' · The Tutors';
    if (v.full) { app.innerHTML = '<div id="full"></div>'; v.mount(document.getElementById('full')); }
    else { app.innerHTML = shell(v, hash); if (v.mount) v.mount(); }
    window.scrollTo(0, isBack && scrollMem[hash] ? scrollMem[hash] : 0);
    if (/\/buddy$/.test(hash)) { const el = document.getElementById('buddy'); if (el) el.scrollIntoView(); }
  }
  A.rerenderView = () => rerender();
  function rerender() { if (!cur || cur.full) return; const y = scrollY; app.innerHTML = shell(cur, location.hash || '#/'); scrollTo(0, y); }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled || !cur || !cur.onClick) return;
    if (b.getAttribute('aria-disabled') === 'true' && !b.dataset.part && !b.dataset.jump && !b.dataset.locked && !b.dataset.ses && !b.dataset.goto) return;
    const r = cur.onClick(b, e); if (r === true) rerender();
  });
  document.addEventListener('input', (e) => { if (cur && cur.onInput) cur.onInput(e); });
  document.addEventListener('change', (e) => { if (cur && cur.onChange && cur.onChange(e) === true) rerender(); });
  document.addEventListener('keydown', (e) => { if (cur && cur.onKey) cur.onKey(e); });
  window.addEventListener('hashchange', render);
  window.addEventListener('pagehide', () => { if (A.tts) A.tts.stop(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', A.applyTheme);
  A.applyTheme();
  render();
})(window.App);
