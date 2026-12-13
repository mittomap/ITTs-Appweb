/* Tour hướng dẫn dùng app: bé đồng hành dẫn học viên đi qua các khu chính của app.
   - Tự chạy một lần khi học viên mở Trang chủ lần đầu; xem lại bằng nút dấu hỏi trên thanh trên cùng (A.tourBtn).
   - Nội dung từng bước ở A.TOUR (src/js/data/settings.js), sửa được trong trang quản trị: Bạn đồng hành > Tour hướng dẫn.
   - Mỗi bước chỉ vào một chỗ (A.TOUR_AT). Chỗ không hiện trên màn hình đang dùng thì bỏ qua bước đó.
   - Màn hình hẹp: thẻ lời nằm sát mép dưới (hoặc mép trên nếu chỗ được chỉ ở nửa dưới). Màn hình rộng: thẻ đặt cạnh chỗ được chỉ, có mũi nhọn.
   - Tôn trọng prefers-reduced-motion: không cuộn mượt, không hiệu ứng chuyển (CSS chung đã tắt animation/transition). */
(function (A) {
  /* Các chỗ tour có thể chỉ vào. Phần tử trên giao diện gắn thuộc tính ổn định data-tour-at="<mã>" (không dựa vào class hay
     vị trí, nên đổi giao diện không làm tour lạc chỗ). Nhiều phần tử cùng mã (vd. menu bên trái và thanh dưới) thì lấy cái đang hiện;
     all: gộp mọi phần tử đang hiện thành một vùng. side: phía ưu tiên đặt thẻ trên màn hình rộng.
     Trang quản trị đọc danh sách này để làm ô chọn "Chỉ vào". Thêm chỗ mới: gắn data-tour-at vào phần tử + thêm một dòng ở đây. */
  A.TOUR_AT = {
    center: { name: 'Giữa màn hình (không chỉ vào đâu)' },
    resume: { name: 'Trang chủ: nút Học tiếp' },
    buddy: { name: 'Trang chủ: chọn bé đồng hành' },
    today: { name: 'Trang chủ: Việc hôm nay' },
    odds: { name: 'Trang chủ: Nhà tiên tri (tỷ lệ đậu)' },
    courses: { name: 'Menu: Khóa học', side: 'right' },
    practice: { name: 'Menu: Luyện tập', side: 'right' },
    mock: { name: 'Menu: Thi thử', side: 'right' },
    modules: { name: 'Menu: Module khác', side: 'right' },
    examreg: { name: 'Menu: Đăng ký thi', side: 'right' },
    progress: { name: 'Menu: Tiến độ (chỉ có trên máy tính, máy tính bảng)', side: 'right' },
    stats: { name: 'Thanh trên: chuỗi ngày và XP', all: true },
    cart: { name: 'Thanh trên: giỏ hàng' },
    profile: { name: 'Thanh trên: Hồ sơ' },
    tutor: { name: 'Góc dưới: bé nhắn Tutor', side: 'left' },
    help: { name: 'Thanh trên: nút xem lại hướng dẫn' }
  };
  A.TOUR_MOODS = { hi: 'Chào', ok: 'Vui', think: 'Suy nghĩ', combo: 'Hào hứng', win: 'Chiến thắng', sad: 'Lo lắng' };
  if (window.ITTS_ADMIN || window.ITTS_PV) return;

  const SEEN = 'itts-tour-seen';
  const HELP = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17.3h.01"/></svg>';
  A.tourBtn = () => `<button type="button" class="chip-stat chip-btn chip-help" data-tour-open data-tour-at="help" title="Hướng dẫn dùng app" aria-label="Xem hướng dẫn dùng app" aria-haspopup="dialog">${A.icon && A.icon.help ? A.icon.help(18) : HELP}</button>`;

  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = () => innerWidth < 640;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
  const isHome = () => /^#\/?$/.test(location.hash || '#/');

  const shown = (el) => {
    if (!el || !el.getClientRects().length) return false;
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && +cs.opacity !== 0;
  };
  const targets = (at) => {
    const T = A.TOUR_AT[at]; if (!T || at === 'center') return [];
    const els = [...document.querySelectorAll(`[data-tour-at="${at}"]`)].filter(shown);
    return T.all ? els : els.slice(0, 1);
  };
  const unionRect = (els) => {
    const R = els.map((e) => e.getBoundingClientRect());
    const l = Math.min(...R.map((r) => r.left)), t = Math.min(...R.map((r) => r.top));
    return { left: l, top: t, width: Math.max(...R.map((r) => r.right)) - l, height: Math.max(...R.map((r) => r.bottom)) - t };
  };
  /* Phần tử nằm trong khung cố định (thanh trên, menu, thanh dưới, bé góc phải) thì không cần cuộn */
  const pinned = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') return true; } return false; };
  const fill = (s) => String(s || '').replace(/\{be\}/g, A.bName ? A.bName() : 'Bé Cam').replace(/\{pct\}/g, (A.rule ? A.rule('unlockPct') : (A.RULES || {}).unlockPct) || 90);
  const steps = () => (Array.isArray(A.TOUR) ? A.TOUR : []).filter((s) => s && s.on !== false && (s.title || s.text));

  let root = null, hole = null, card = null, list = [], idx = 0, busy = false, raf = 0, ownNav = false, prevFocus = null;

  function build() {
    root = document.createElement('div');
    root.className = 'tour tour-noanim';
    root.innerHTML = `<div class="tour-catch"></div><div class="tour-hole" aria-hidden="true"></div>
      <section class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-t" aria-describedby="tour-p"></section>`;
    hole = root.querySelector('.tour-hole'); card = root.querySelector('.tour-card');
    document.body.appendChild(root); document.body.classList.add('tour-on');
    root.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey, true);
    addEventListener('resize', schedule); addEventListener('scroll', schedule, true);
    addEventListener('hashchange', onHash);
    requestAnimationFrame(() => root && root.classList.add('in'));
  }

  function content(s, i) {
    const n = list.length, last = i === n - 1;
    const dots = list.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'done' : ''}"></i>`).join('');
    const conf = last ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 14 }, (_, k) => `<i style="--x:${(k * 37) % 100}%;--d:${(k % 5) * 0.12}s;--r:${(k * 53) % 360}deg"></i>`).join('')}</div>` : '';
    return `${conf}<button type="button" class="dlg-x" data-tour="close" aria-label="Đóng hướng dẫn">×</button>
      <div class="tour-h">${A.cam ? A.cam(s.mood || 'hi', 48) : ''}<div><small>${A.buddyName ? A.buddyName() : ''} · Bước ${i + 1}/${n}</small><h2 id="tour-t">${A.esc(fill(s.title))}</h2></div></div>
      <p id="tour-p">${A.esc(fill(s.text))}</p>
      <div class="tour-f"><div class="tour-dots" aria-hidden="true">${dots}</div>
        <div class="tour-acts">${i ? '<button type="button" class="btn btn-sm b-o" data-tour="prev">Trước</button>' : '<button type="button" class="btn btn-sm b-o" data-tour="close">Bỏ qua</button>'}
        <button type="button" class="btn btn-sm b-r" data-tour="next">${last ? 'Xong' : i ? 'Tiếp' : 'Bắt đầu'}</button></div></div>`;
  }

  /* Cuộn để chỗ được chỉ nằm gọn trong vùng nhìn thấy, chừa chỗ cho thẻ lời */
  async function bring(els) {
    if (!els.length || els.some(pinned)) return;
    const r = unionRect(els), top = (document.querySelector('.topbar') || {}).offsetHeight || 0;
    const sheet = narrow() ? card.offsetHeight + 24 : 0;
    const room = innerHeight - top - sheet - 24;
    let dy = 0;
    if (r.height <= room) { if (r.top < top + 12 || r.top + r.height > innerHeight - sheet - 12) dy = r.top - top - 12 - Math.max(0, (room - r.height) / (narrow() ? 4 : 2)); }
    else dy = r.top - top - 12;
    if (Math.abs(dy) < 2) return;
    scrollBy({ top: dy, behavior: reduce() ? 'auto' : 'smooth' });
    /* Chờ cuộn xong: vị trí đứng yên 3 khung hình liên tiếp, tối đa ~800ms */
    let last = -1, still = 0;
    for (let k = 0; k < 50 && still < 3; k++) { await frame(); const y = scrollY; still = y === last ? still + 1 : 0; last = y; }
  }

  function place() {
    raf = 0;
    if (!root) return;
    const s = list[idx], els = s.at === 'center' ? [] : targets(s.at), vw = innerWidth, vh = innerHeight, M = 12, G = 16;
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
      side = cy > vh * 0.55 || bot > vh - ch - 2 * M ? 'top-edge' : 'bottom-edge';
      x = M; y = side === 'top-edge' ? M + (top < ch + 2 * M ? 0 : 0) : vh - ch - M;
      if (side === 'top-edge' && top < ch + 2 * M && bot + ch + 2 * M < vh) { side = 'bottom-edge'; y = vh - ch - M; }
    } else {
      const fits = { bottom: vh - bot - G >= ch + M, top: top - G >= ch + M, right: vw - (r.left + r.width + P) - G >= cw + M, left: r.left - P - G >= cw + M };
      const pref = A.TOUR_AT[s.at].side;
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
  const schedule = () => { if (root && !raf && !busy) raf = requestAnimationFrame(place); };

  async function go(i) {
    if (!root || busy || i < 0) return;
    if (i >= list.length) return finish(true);
    busy = true;
    const first = !card.innerHTML;
    if (!first && !reduce()) { card.classList.add('swap'); await wait(140); }
    if (!root) return;
    idx = i; const s = list[i];
    card.innerHTML = content(s, i);
    card.dataset.mood = s.mood || 'hi';
    const els = s.at === 'center' ? [] : targets(s.at);
    await bring(els);
    if (!root) return;
    busy = false; place();
    if (first) { await frame(); root.classList.remove('tour-noanim'); }
    card.classList.remove('swap');
    const nb = card.querySelector('[data-tour="next"]'); if (nb) nb.focus({ preventScroll: true });
  }

  function finish(done) {
    if (!root) return;
    localStorage.setItem(SEEN, '1');
    const r = root; root = null; busy = false;
    document.removeEventListener('keydown', onKey, true);
    removeEventListener('resize', schedule); removeEventListener('scroll', schedule, true); removeEventListener('hashchange', onHash);
    document.body.classList.remove('tour-on');
    r.classList.remove('in'); r.classList.add('out');
    setTimeout(() => r.remove(), reduce() ? 0 : 260);
    if (prevFocus && prevFocus.isConnected) try { prevFocus.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ }
    if (done) A.toast('Xong rồi! Bấm nút dấu hỏi trên cùng để xem lại hướng dẫn');
  }

  function onClick(e) {
    const b = e.target.closest('[data-tour]'); if (!b) return;
    const t = b.dataset.tour;
    if (t === 'next') go(idx + 1); else if (t === 'prev') go(idx - 1); else if (t === 'close') finish(false);
  }
  function onKey(e) {
    if (!root) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); return; }
    if (e.key === 'ArrowRight' && !e.target.closest('input,textarea')) { e.preventDefault(); go(idx + 1); return; }
    if (e.key === 'ArrowLeft' && !e.target.closest('input,textarea')) { e.preventDefault(); go(idx - 1); return; }
    if (e.key === 'Tab') { /* giữ focus trong thẻ */
      const f = [...card.querySelectorAll('button')]; if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (!card.contains(document.activeElement)) { e.preventDefault(); a.focus(); }
      else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  }
  const onHash = () => { if (ownNav) return; finish(false); };

  /* Mở tour. Đang ở trang khác thì về Trang chủ trước (trang đang làm bài sẽ hỏi trước khi thoát như mọi lối ra khác). */
  A.tour = async () => {
    if (root) return;
    list = steps(); if (!list.length) return;
    prevFocus = document.activeElement;
    if (!isHome()) {
      ownNav = true; location.hash = '#/';
      await wait(60); ownNav = false;
      if (!isHome()) return; /* học viên chọn ở lại bài đang làm */
    }
    /* Bỏ bước không có chỗ để chỉ trên màn hình này (vd. menu Tiến độ trên điện thoại) */
    list = list.filter((s) => s.at === 'center' || !A.TOUR_AT[s.at] || targets(s.at).length);
    if (!list.length) return;
    document.querySelectorAll('.dlg-back').forEach((d) => d.remove());
    build(); go(0);
  };

  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-tour-open]'); if (b) { e.preventDefault(); A.tour(); } });

  /* Tự chạy lần đầu: chỉ ở Trang chủ, khi chưa xem lần nào. Trình duyệt tự động (bộ test) thì không tự chạy, trừ khi link có ?tour */
  const auto = () => {
    if (root || localStorage.getItem(SEEN) || !isHome() || !document.querySelector('.topbar')) return;
    if (navigator.webdriver && !/[?&]tour\b/.test(location.search)) return;
    setTimeout(() => { if (!root && isHome() && !localStorage.getItem(SEEN) && !document.querySelector('.dlg-back')) { localStorage.setItem(SEEN, '1'); A.tour(); } }, 900);
  };
  addEventListener('hashchange', auto);
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', auto); else setTimeout(auto, 0);
})(window.App);
