/* Tai thu gọn ở mép sidebar (máy tính, hình vẽ: app.css .l-grip): bấm để thu gọn / mở, kéo để đổi độ rộng. Nhớ độ rộng khi F5.
   Dùng chung cho 2 chỗ (cùng kiểu .l-grip):
   - nav: sidebar "Nội dung khóa học" bên trái trang buổi học (app học viên)
   - mq: sidebar bên phải trang Điều hành buổi (admin, Cổng Mentor), tai ở mép trái sidebar */
(function () {
  const G = {
    nav: { key: 'itts-navw', v: '--navw', min: 'nav-min', box: '.l-nav', right: false, MIN: 240, MAX: 560, DEF: 340, SNAP: 170 },
    mq: { key: 'itts-mqsw', v: '--mqsw', min: 'mqs-min', box: '.mqs-side', right: true, MIN: 300, MAX: 680, get DEF() { return innerWidth <= 1420 ? 330 : 400; } /* laptop: cột phải hẹp lại để ba nút điều khiển đứng một hàng */, SNAP: 200 }
  };
  const root = document.documentElement, last = {};
  const kind = (g) => (g && g.dataset && G[g.dataset.grip] ? g.dataset.grip : 'nav');
  function read(k) { const v = parseInt(localStorage.getItem(G[k].key), 10); return isNaN(v) ? G[k].DEF : v; }
  function apply(k, w, save) {
    const c = G[k], min = w === 0;
    if (!min) { w = Math.max(c.MIN, Math.min(c.MAX, w)); last[k] = w; root.style.setProperty(c.v, w + 'px'); }
    root.classList.toggle(c.min, min);
    document.querySelectorAll('.l-grip').forEach((g) => { if (kind(g) !== k) return; g.setAttribute('aria-valuenow', min ? 0 : w); g.setAttribute('aria-valuemin', 0); g.setAttribute('aria-valuemax', c.MAX); });
    if (save) try { localStorage.setItem(c.key, String(min ? 0 : w)); localStorage.setItem(c.key + '-last', String(last[k])); } catch (e) { /* bộ nhớ đầy */ }
  }
  Object.keys(G).forEach((k) => { last[k] = parseInt(localStorage.getItem(G[k].key + '-last'), 10) || G[k].DEF; apply(k, read(k), false); });
  const collapsed = (k) => root.classList.contains(G[k].min);
  const toggle = (k) => apply(k, collapsed(k) ? last[k] : 0, true);

  let drag = null;
  document.addEventListener('pointerdown', (e) => {
    const g = e.target.closest && e.target.closest('.l-grip');
    if (!g || e.button !== 0) return;
    const k = kind(g), box = g.closest(G[k].box); if (!box) return;
    const R = box.getBoundingClientRect();
    drag = { k, x: e.clientX, edge: G[k].right ? R.right : R.left, moved: false, start: last[k], g, id: e.pointerId };
    g.setPointerCapture(e.pointerId);
    root.classList.add('nav-drag');
    e.preventDefault();
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (Math.abs(e.clientX - drag.x) > 3) drag.moved = true;
    if (!drag.moved) return;
    const c = G[drag.k], w = (c.right ? drag.edge - e.clientX : e.clientX - drag.edge) / (window.App && App.zf ? App.zf() : 1); /* px màn hình → px trang khi app thu cỡ hiển thị */
    apply(drag.k, w < c.SNAP ? 0 : w, false);
  });
  function end() {
    if (!drag) return;
    const d = drag; drag = null;
    root.classList.remove('nav-drag');
    try { d.g.releasePointerCapture(d.id); } catch (x) { /* đã nhả */ }
    if (!d.moved) { toggle(d.k); return; }
    if (collapsed(d.k)) last[d.k] = d.start;
    apply(d.k, collapsed(d.k) ? 0 : last[d.k], true);
  }
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);
  document.addEventListener('keydown', (e) => {
    if (!(e.target.classList && e.target.classList.contains('l-grip'))) return;
    const k = kind(e.target), c = G[k], grow = c.right ? 'ArrowLeft' : 'ArrowRight';
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (collapsed(k)) { if (e.key === grow) toggle(k); return; }
      const w = last[k] + (e.key === grow ? 20 : -20);
      if (w < c.MIN) apply(k, 0, true); else apply(k, w, true);
    } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(k); }
  });
})();
