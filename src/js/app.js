/* Bộ định tuyến theo hash (#/...) và khung ứng dụng. Không cần máy chủ hay bước build. */
(function (A) {
  const { icon, store } = A;
  const NAV = [
    ['#/', 'Trang chủ', 'home', /^#\/?$/],
    ['#/courses', 'Khóa học', 'book', /^#\/(course|learn)/],
    ['#/practice', 'Luyện đề', 'test', /^#\/(practice|exam)/],
    ['#/progress', 'Tiến độ', 'chart', /^#\/progress/],
    ['#/profile', 'Hồ sơ', 'user', /^#\/profile/]
  ];
  const routes = [
    [/^#\/?$/, () => A.views.home()],
    [/^#\/courses$/, () => A.views.courses()],
    [/^#\/course\/([\w-]+)$/, (m) => A.views.course(m[1])],
    [/^#\/learn\/(\w+)$/, (m) => A.views.lesson(m[1])],
    [/^#\/practice$/, () => A.views.practice()],
    [/^#\/exam\/([\w-]+)$/, (m) => A.views.exam(m[1])],
    [/^#\/progress$/, () => A.views.progress()],
    [/^#\/profile$/, () => A.views.profile()]
  ];
  const app = document.getElementById('app');
  let cur = null;

  function shell(v, hash) {
    const navLinks = (cls) => NAV.map((n) => `<a class="${cls}" href="${n[0]}" aria-current="${n[3].test(hash) ? 'page' : 'false'}">${icon[n[2]](cls === 'nav-a' ? 20 : 22)}<span>${n[1]}</span></a>`).join('');
    const brand = `<a class="brand" href="#/" aria-label="The Tutors – You deserve better, về trang chủ"><span class="brand-logo"><img class="lg-light" src="assets/logo.png?v=1796888975" alt="The Tutors – You deserve better" width="160" height="82"><img class="lg-dark" src="assets/logo-white.png?v=1796888975" alt="" aria-hidden="true" width="160" height="82"></span></a>`;
    return `<div class="shell">
      <aside class="side" aria-label="Điều hướng chính">${brand}<nav class="stack" style="gap:4px">${navLinks('nav-a')}</nav>
        <div class="side-course"><small>Khóa đang học</small><b>VSTEP B1</b><a class="btn btn-sm b-r" href="#/course/vstep-b1">Vào học</a></div></aside>
      <div class="page"><header class="topbar">${brand}<h1>${v.title}</h1>
        <div class="stats"><span class="chip-stat" style="color:var(--org)" title="Chuỗi ngày học">${icon.flame()}<span class="vh">Chuỗi ngày học</span>${store.streak()}</span><span class="chip-stat" style="color:#B26A00" title="Tổng XP">${icon.bolt()}<span class="vh">Tổng XP</span>${store.get().xp}</span><a class="chip-stat hide-sm" href="#/profile" style="text-decoration:none;color:var(--ink)">${icon.user(18)}<span class="vh">Hồ sơ</span></a></div></header>
        <main class="content" id="view">${v.html()}</main></div>
      <nav class="tabbar" aria-label="Điều hướng chính">${navLinks('tab')}</nav></div>`;
  }

  function render() {
    const hash = location.hash || '#/';
    if (cur && cur.unmount) cur.unmount();
    let v = null;
    for (const [re, fn] of routes) { const m = hash.match(re); if (m) { v = fn(m); break; } }
    v = v || A.views.notFound();
    cur = v;
    document.title = v.title + ' · The Tutors';
    if (v.full) { app.innerHTML = '<div id="full"></div>'; v.mount(document.getElementById('full')); }
    else app.innerHTML = shell(v, hash);
    window.scrollTo(0, 0);
  }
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
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', A.applyTheme);
  A.applyTheme();
  render();
})(window.App);
