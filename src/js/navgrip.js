/* Núm kéo đổi độ rộng sidebar "Nội dung khóa học" (máy tính). Nhớ độ rộng khi F5. */
(function () {
  if (window.ITTS_ADMIN) return;
  const KEY = 'itts-navw', MIN = 240, MAX = 560, DEF = 340, SNAP = 170;
  const root = document.documentElement;
  let last = DEF;
  function read() { const v = parseInt(localStorage.getItem(KEY), 10); return isNaN(v) ? DEF : v; }
  function apply(w, save) {
    const min = w === 0;
    if (!min) { w = Math.max(MIN, Math.min(MAX, w)); last = w; root.style.setProperty('--navw', w + 'px'); }
    root.classList.toggle('nav-min', min);
    document.querySelectorAll('.l-grip').forEach((g) => { g.setAttribute('aria-valuenow', min ? 0 : w); g.setAttribute('aria-valuemin', 0); g.setAttribute('aria-valuemax', MAX); });
    if (save) try { localStorage.setItem(KEY, String(min ? 0 : w)); localStorage.setItem(KEY + '-last', String(last)); } catch (e) {}
  }
  last = parseInt(localStorage.getItem(KEY + '-last'), 10) || DEF;
  apply(read(), false);
  const collapsed = () => root.classList.contains('nav-min');
  const toggle = () => apply(collapsed() ? last : 0, true);

  let drag = null;
  document.addEventListener('pointerdown', (e) => {
    const g = e.target.closest && e.target.closest('.l-grip');
    if (!g || e.button !== 0) return;
    const nav = g.closest('.l-nav');
    drag = { x: e.clientX, left: nav.getBoundingClientRect().left, moved: false, start: last, g, id: e.pointerId };
    g.setPointerCapture(e.pointerId);
    root.classList.add('nav-drag');
    e.preventDefault();
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (Math.abs(e.clientX - drag.x) > 3) drag.moved = true;
    if (!drag.moved) return;
    const w = e.clientX - drag.left;
    apply(w < SNAP ? 0 : w, false);
  });
  function end(e) {
    if (!drag) return;
    const d = drag; drag = null;
    root.classList.remove('nav-drag');
    try { d.g.releasePointerCapture(d.id); } catch (x) {}
    if (!d.moved) { if (collapsed()) toggle(); return; }
    if (collapsed()) last = d.start;
    apply(collapsed() ? 0 : last, true);
  }
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);
  document.addEventListener('dblclick', (e) => { if (e.target.closest && e.target.closest('.l-grip')) toggle(); });
  document.addEventListener('keydown', (e) => {
    if (!(e.target.classList && e.target.classList.contains('l-grip'))) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (collapsed()) { if (e.key === 'ArrowRight') toggle(); return; }
      const w = last + (e.key === 'ArrowRight' ? 20 : -20);
      if (w < MIN) { apply(0, true); } else apply(w, true);
    } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });
})();
