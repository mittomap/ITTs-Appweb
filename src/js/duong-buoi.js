/* Khung thông tin của một bài trên đường bài học, dùng chung mọi trang (23/12/2026). Con đường: next/man/nen/duong.tsx.
   Ngày của lộ trình (next/man/lo-trinh/DuongNgay.tsx) đưa sẵn nội dung khung ở data-rdh (đã qua A.esc), chữ nút ở data-rdb.
   Ô buổi có data-rds="<mã buổi>" thì rê chuột, tới bằng phím Tab hay chạm lần đầu đều hiện khung thông tin buổi (nội dung: A.sesTip ở views/pages.js). */
(function (A) {
  const esc = (s) => A.esc(s), T = (k, v) => A.uiTx(k, v);
  A.rdNow = (s) => { const t = A.sessionStats(s); return T(t.started ? 'rdDoing' : 'rdNext', { lam: t.pXong, tong: t.pTong }); };
  const rdStt = (s, cu) => (A.sessionStats(s).done ? T('rdDone') : cu ? A.rdNow(s) : T('rdNew'));
  A.rdStt = rdStt;
  /* Tên một ô cho máy đọc màn hình: bài đã có, hoặc bài sắp mở */
  A.rdTen = (s, i, cu) => (s ? T('hzLesson', { n: s.no }) + ' · ' + s.title + ' · ' + rdStt(s, cu) : T('hzLesson', { n: i + 1 }) + ' · ' + T('hzSoon'));

  /* Đường nhỏ chỉ chiếm một lần bấm Tab; mũi tên đi qua từng buổi */
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { hide(); return; } const a = e.target.closest && e.target.closest('.rs a,.nd a,.nd button'), k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!a || !k) return;
    const L = [...a.closest('.rs,.nd').querySelectorAll('a,button')], i = L.indexOf(a), R = (x) => x.getBoundingClientRect(), nguoc = /Left|Right/.test(e.key) && [L[i + 1], L[i - 1]].some((x, j) => x && x.parentNode.offsetTop === a.parentNode.offsetTop && (R(x).left < R(a).left) === !j); /* hàng chẵn đi ngược: phím phải vẫn sang phải */ const b = L[i + (nguoc ? -k : k)]; e.preventDefault(); if (b) { a.tabIndex = -1; b.tabIndex = 0; b.focus(); } });

  const isCur = (a) => a.getAttribute('aria-current') === 'step';

  /* Khung thông tin buổi. Nằm trên ô, chật hoặc che ô bài khác thì nằm dưới, không ra khỏi màn hình. Chạm (điện thoại): khung có thêm nút mở */
  let tip = null, on = null, yen = 0; /* yen: vừa mở hay thu đường thì chưa hiện khung cho ô trượt tới dưới con trỏ */
  /* rd:tro, rd:thoi: báo cho con đường (next/man/nen/duong.tsx) biết đang trỏ vào bài nào, để đổi dòng tên bài dưới đường */
  function hide() { if (tip) tip.remove(); if (on) { on.removeAttribute('aria-describedby'); on.dispatchEvent(new CustomEvent('rd:thoi', { bubbles: true })); } tip = on = null; }
  A.rdNghi = () => { hide(); yen = Date.now() + 600; };
  const show = (a, cham) => { if (on === a) return; hide(); const s = a.dataset.rds && A.findSession(a.dataset.rds); if (s) a.dispatchEvent(new CustomEvent('rd:tro', { bubbles: true }));
    const h = a.dataset.rdh || (s ? A.sesTip(s, rdStt(s, isCur(a)), A.sessionStats(s).done) : `<b>${esc(a.dataset.rdt || '')}</b>`); if (!h) return;
    tip = document.createElement('div'); tip.className = 'rd-tip' + (cham ? ' cham' : ''); tip.id = 'rd-tip'; tip.setAttribute('role', cham ? 'status' : 'tooltip'); tip.innerHTML = h + (cham && a.href ? `<a class="btn btn-sm b-r" href="${a.getAttribute('href')}">${esc(a.dataset.rdb || (a.closest('.hz') && a.closest('.rd') && (a.closest('.hz').querySelector('.rd-i .btn') || {}).textContent) || T('rdOpen'))}</a>` : '') + '<i></i>';
    document.body.appendChild(tip); on = a; if ((s || a.dataset.rdh) && !cham) a.setAttribute('aria-describedby', 'rd-tip');
    const z = A.zf ? A.zf() : 1; /* app thu 90% trên máy tính (A.applyUiZoom): số đo là px màn hình, chia lại khi gán */ const r = a.getBoundingClientRect(), t = tip.getBoundingClientRect(), vw = document.documentElement.clientWidth, x = Math.max(8, Math.min(vw - t.width - 8, r.left + r.width / 2 - t.width / 2)),
      /* đường uốn (Trang chủ): bên nào che ít ô bài hơn thì đặt bên đó, bằng nhau thì đặt trên */
      O = [...(a.closest('ol') || a).querySelectorAll('[data-rds],[data-rdt]')].filter((y) => y !== a).map((y) => y.getBoundingClientRect()), che = (y) => O.filter((q) => q.right > x && q.left < x + t.width && q.bottom > y && q.top < y + t.height).length,
      tren = r.top - t.height - 12, day = r.bottom + 12, vua = day + t.height + 8 < innerHeight, duoi = tren < 8 || (vua && che(day) < che(tren));
    tip.classList.toggle('duoi', duoi); tip.style.left = x / z + 'px'; tip.style.top = (duoi ? r.bottom + 12 : r.top - t.height - 12) / z + 'px'; tip.style.setProperty('--x', Math.max(14, Math.min(t.width - 14, r.left + r.width / 2 - x)) / z + 'px'); tip.classList.add('ra'); };
  const o_ = (e) => e.target.closest && e.target.closest('[data-rds],[data-rdt],[data-rdh]'), camUng = () => matchMedia('(hover:none)').matches;
  document.addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse' || Date.now() < yen) return; const a = o_(e); if (a) show(a); else if (on) hide(); });
  document.addEventListener('focusin', (e) => { const a = o_(e); if (a && a.matches(':focus-visible')) show(a); });
  document.addEventListener('focusout', (e) => { if (on && e.target === on && !(tip && tip.classList.contains('cham'))) hide(); }); /* khung của lần chạm phải còn đó: bấm nút trong khung làm ô mất con trỏ trước khi nút nhận được lần bấm */
  document.addEventListener('scroll', () => hide(), true); window.addEventListener('resize', hide); window.addEventListener('popstate', hide);
  document.addEventListener('click', (e) => { const a = o_(e); if (a && !a.dataset.rdmo && !a.hasAttribute('data-rdmo') && e.detail && camUng() && on !== a) { e.preventDefault(); e.stopPropagation(); show(a, true); return; } if (a && a.dataset.rdh && !a.href && !camUng()) { show(a); return; } /* bấm vào một ngày của lộ trình: khung vẫn mở */ if (on) setTimeout(hide, 0); }, true);
})(window.App = window.App || {});
