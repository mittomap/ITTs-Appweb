/* Đường buổi học, dùng chung mọi trang (23/12/2026):
   A.hzRoad  : đường to trên thẻ khóa (trang Khóa học). Ban đầu một hàng quanh buổi đang học, bấm ô "+N" thì trượt mở đủ mọi buổi, bấm Thu gọn thì về một hàng.
   A.hzSteps : đường nhỏ ở Trang chủ, trang chặng, Tiến độ.
   Ô buổi có data-rds="<mã buổi>" thì rê chuột, tới bằng phím Tab hay chạm lần đầu đều hiện khung thông tin buổi (nội dung: A.sesTip ở views/pages.js). */
(function (A) {
  const esc = (s) => A.esc(s), T = (k, v) => A.uiTx(k, v);
  A.rdNow = (s) => { const t = A.sessionStats(s); return T(t.started ? 'rdDoing' : 'rdNext', { lam: t.pXong, tong: t.pTong }); };
  const rdStt = (s, cu) => (A.sessionStats(s).done ? T('rdDone') : cu ? A.rdNow(s) : T('rdNew'));
  /* Vị trí ô thứ i khi mỗi hàng w ô, hàng chẵn đi ngược lại nên đường luôn liền; d: hướng đường nối sang ô sau */
  const at = (i, w, n) => { const r = Math.floor(i / w), k = i % w; return { r: r + 1, c: r % 2 ? w - k : k + 1, d: i === n - 1 ? '' : k === w - 1 ? 'd' : r % 2 ? 'l' : 'r' }; };
  const li = (cls, a, b, inner) => `<li class="${cls}" style="--r:${a.r};--c:${a.c};--r2:${b.r};--c2:${b.c}" data-d="${a.d}" data-m="${b.d}">${inner}</li>`;
  const label = (s, i, stt) => (s ? T('hzLesson', { n: s.no }) + ' · ' + s.title + ' · ' + stt : T('hzLesson', { n: i + 1 }) + ' · ' + T('hzSoon'));

  /* S: các buổi đã có bài, total: tổng số buổi, cur: buổi đang học,
     o: { goal, sub (dưới cờ), link (buổi) => url, win: số buổi hiện lúc thu gọn, key: mã nhớ đang mở hay gọn, open: chữ nút khi link không vào thẳng bài } */
  const MO = new Set(); /* đường đang mở đủ, nhớ khi trang vẽ lại */
  A.hzRoad = (S, total, cur, o) => {
    const N = Math.max(total || 0, S.length), M = 5;
    const cell = (i) => { const s = S[i], cu = !!(s && cur && s.id === cur.id), dn = !!(s && A.sessionStats(s).done), tt = esc(label(s, i, s ? rdStt(s, cu) : '')), inn = cu ? `${A.cam('hi', 60)}<b>${s.no}</b>` : dn ? A.icon.check(20) : s ? s.no : i + 1;
      return [`rd-n${dn ? ' on' : ''}${cu ? ' cur' : ''}${s ? '' : ' soon'}`, s ? `<a href="${o.link(s)}" aria-label="${tt}" data-rds="${esc(s.id)}"${cu ? ' aria-current="step"' : ''}>${inn}</a>` : `<span data-rdt="${tt}">${inn}</span>`]; };
    const end = ['rd-n end', `<span><b>${A.icon.flag(20)} ${esc(o.goal)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</span>`];
    const ol = (L, W, cls) => `<ol class="rd${cls || ''}" style="--w:${W}" aria-label="${esc(o.label || '')}">${L.map((x, i) => li(x[0], at(i, W, L.length), at(i, M, L.length), x[1])).join('')}</ol>`;
    const all = [...Array(N)].map((_, i) => cell(i)).concat([end]), n = N + 1;
    const W = [8, 9, 10, 11].sort((a, b) => (a - n % a) % a - (b - n % b) % b)[0]; /* số ô một hàng: chọn sao cho hàng cuối ít trống nhất */
    const s0 = cur || S[S.length - 1], info = s0 ? A.rdInfo(s0.no, rdStt(s0, cur && s0.id === cur.id), s0.title, o.link(s0), o.open) : '';
    if (!o.win || N <= o.win + 1) return ol(all, W) + info;
    /* Một hàng: 2 buổi trước buổi đang học (hoặc từ buổi 1), ô "…" và "+N" cho phần còn lại */
    const ci = cur ? Math.max(0, S.findIndex((s) => s.id === cur.id)) : S.length, lead = ci > 3, i0 = lead ? Math.min(ci - 2, N - o.win + 1) : 0;
    let w = Math.min(N - i0, o.win - (lead ? 1 : 0)); if (N - i0 - w === 1) w++; const rest = N - i0 - w;
    const more = (txt, cls) => [`rd-n gap${cls}`, `<button type="button" data-rdmo aria-expanded="false" aria-label="${esc(T('rdMoreT', { n: N }))}" data-rdt="${esc(T('rdMoreT', { n: N }))}">${esc(txt)}</button>`];
    const few = [].concat(lead ? [more('…', ' on')] : [], [...Array(w)].map((_, k) => cell(i0 + k)), rest > 0 ? [more(T('rdMore', { n: rest }), '')] : [], [end]);
    const mo = MO.has(o.key);
    return `<div class="rd-box${mo ? ' mo' : ''}" data-rdk="${esc(o.key || '')}"><div class="rd-sl rd-it"${mo ? ' inert' : ''}><div>${ol(few, few.length)}</div></div>
      <div class="rd-sl rd-du"${mo ? '' : ' inert'}><div>${ol(all, W)}<button type="button" class="rd-gon" data-rdgon aria-expanded="true">${esc(T('rdFold'))} ${A.icon.next(14)}</button></div></div></div>${info}`;
  };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-rdmo],[data-rdgon]'); if (!b) return;
    const box = b.closest('.rd-box'), mo = b.hasAttribute('data-rdmo'); hide(); if (mo) MO.add(box.dataset.rdk); else MO.delete(box.dataset.rdk);
    yen = Date.now() + 600; box.classList.toggle('mo', mo); box.querySelector('.rd-it').inert = mo; box.querySelector('.rd-du').inert = !mo;
    if (!e.detail) { const f = box.querySelector(mo ? '.rd-du [aria-current], .rd-du a' : '.rd-it [data-rdmo]'); if (f) f.focus({ preventScroll: true }); } /* bấm bằng phím: giữ chỗ đứng */
    if (!mo && box.getBoundingClientRect().top < 70) box.closest('.hz').scrollIntoView({ block: 'nearest', behavior: 'instant' }); });

  /* Đường nhỏ: mọi buổi trên một hàng (máy tính tối đa 28 ô, điện thoại 14 ô, dài hơn thì xuống hàng). Hơn 40 buổi thì dùng thanh ngang.
     hide: không ghi dòng chữ bên dưới; ngoai: buổi không bấm vào được (khóa chưa mua), chỉ xem thông tin */
  const cot = (n, max) => Math.ceil(n / Math.ceil(n / max));
  A.hzSteps = (S, total, cur, lab, hide_, ngoai) => { const N = Math.max(total || 0, S.length), d = S.filter((x) => A.sessionStats(x).done).length, n = N + 1, W = cot(n, 28), W2 = cot(n, 14), ci = cur ? S.findIndex((x) => x.id === cur.id) : -1, foc = Math.max(0, ci);
    const luoi = (w) => { const k = ci < 0 ? 0 : at(ci, w, n).c, m = (x) => (x > 0 ? `repeat(${x},minmax(0,1fr)) ` : ''); return k ? m(k - 1) + '42px ' + m(w - k) : m(w); }; /* cột của buổi đang học rộng hơn để bé không che buổi bên cạnh */
    const small = hide_ ? '' : `<small>${esc(lab)}</small>`;
    if (N > 40) return `<div class="hz-st" role="img" aria-label="${esc(lab)}"><div class="bar"><i style="width:${Math.round(d / N * 100)}%"></i></div>${small}</div>`;
    return `<div class="hz-st"><ol class="rs" style="--w:${luoi(W)};--w2:${luoi(W2)}" aria-label="${esc(lab)}">${[...Array(n)].map((_, i) => { const s = S[i], cu = i === ci, dn = s && A.sessionStats(s).done, tt = i === N ? '' : esc(label(s, i, s ? rdStt(s, cu) : ''));
      const inn = i === N ? A.icon.flag(12) : cu ? `${A.cam('hi', 28)}<b>${s.no}</b>` : '', c = `rs-n${dn ? ' on' : ''}${cu ? ' cur' : ''}${i === N ? ' dich' : ''}`;
      return li(c, at(i, W, n), at(i, W2, n), i === N ? `<span aria-hidden="true">${inn}</span>` : s && !ngoai ? `<a href="${A.url.lesson(s.id)}" tabindex="${i === foc ? 0 : -1}" aria-label="${tt}" data-rds="${esc(s.id)}"${cu ? ' aria-current="step"' : ''}>${inn}</a>` : `<span ${s ? `data-rds="${esc(s.id)}"` : `data-rdt="${tt}"`}>${inn}</span>`); }).join('')}</ol>${small}</div>`; };
  /* Đường nhỏ chỉ chiếm một lần bấm Tab; mũi tên đi qua từng buổi */
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { hide(); return; } const a = e.target.closest && e.target.closest('.rs a'), k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!a || !k) return;
    const L = [...a.closest('.rs').querySelectorAll('a')], i = L.indexOf(a), R = (x) => x.getBoundingClientRect(), nguoc = /Left|Right/.test(e.key) && [L[i + 1], L[i - 1]].some((x, j) => x && x.parentNode.offsetTop === a.parentNode.offsetTop && (R(x).left < R(a).left) === !j); /* hàng chẵn đi ngược: phím phải vẫn sang phải */ const b = L[i + (nguoc ? -k : k)]; e.preventDefault(); if (b) { a.tabIndex = -1; b.tabIndex = 0; b.focus(); } });

  /* Dòng dưới con đường to: tên và trạng thái của buổi đang trỏ tới */
  A.rdInfo = (no, st, title, href, open) => `<div class="rd-i"><span><small>${esc(T('hzLesson', { n: no }))} · ${esc(st)}</small><b>${esc(title)}</b></span><a class="btn btn-sm b-o" href="${href}">${esc(open || T('rdOpen'))}</a></div>`; /* open: chữ nút khi link không vào thẳng bài (khóa hết hạn: mở trang chặng) */
  const isCur = (a) => a.getAttribute('aria-current') === 'step';
  const rdShow = (a, s) => { const hz = a.closest('.hz'), box = hz && a.closest('.rd') && hz.querySelector('.rd-i'); if (!box || !s) return; if (!box._goc) box._goc = box.innerHTML; const x = document.createElement('div'); x.innerHTML = A.rdInfo(s.no, rdStt(s, isCur(a)), s.title, a.getAttribute('href'), (box.querySelector('.btn') || {}).textContent); box.innerHTML = x.firstChild.innerHTML; hz.querySelectorAll('.rd .sel').forEach((e) => e.classList.remove('sel')); a.parentNode.classList.add('sel'); };

  /* Khung thông tin buổi. Nằm trên ô, chật thì nằm dưới, không ra khỏi màn hình, không che ô hai bên. Chạm (điện thoại): khung có thêm nút mở */
  let tip = null, on = null, yen = 0; /* yen: vừa mở hay thu đường thì chưa hiện khung cho ô trượt tới dưới con trỏ */
  function hide() { if (tip) tip.remove(); if (on) { on.removeAttribute('aria-describedby'); const hz = on.closest('.hz'), box = hz && hz.querySelector('.rd-i'); if (box && box._goc) { box.innerHTML = box._goc; hz.querySelectorAll('.rd .sel').forEach((e) => e.classList.remove('sel')); } } /* rời ra: dòng dưới đường về lại buổi đang học */ tip = on = null; }
  const show = (a, cham) => { if (on === a) return; hide(); const s = a.dataset.rds && A.findSession(a.dataset.rds); rdShow(a, s);
    const h = s ? A.sesTip(s, rdStt(s, isCur(a)), A.sessionStats(s).done) : `<b>${esc(a.dataset.rdt || '')}</b>`; if (!h) return;
    tip = document.createElement('div'); tip.className = 'rd-tip' + (cham ? ' cham' : ''); tip.id = 'rd-tip'; tip.setAttribute('role', cham ? 'status' : 'tooltip'); tip.innerHTML = h + (cham && a.href ? `<a class="btn btn-sm b-r" href="${a.getAttribute('href')}">${esc((a.closest('.hz') && a.closest('.rd') && (a.closest('.hz').querySelector('.rd-i .btn') || {}).textContent) || T('rdOpen'))}</a>` : '') + '<i></i>';
    document.body.appendChild(tip); on = a; if (s && !cham) a.setAttribute('aria-describedby', 'rd-tip');
    const z = A.zf ? A.zf() : 1; /* app thu 90% trên máy tính (A.applyUiZoom): số đo là px màn hình, chia lại khi gán */ const r = a.getBoundingClientRect(), t = tip.getBoundingClientRect(), vw = document.documentElement.clientWidth, x = Math.max(8, Math.min(vw - t.width - 8, r.left + r.width / 2 - t.width / 2)), duoi = r.top - t.height - 12 < 8;
    tip.classList.toggle('duoi', duoi); tip.style.left = x / z + 'px'; tip.style.top = (duoi ? r.bottom + 12 : r.top - t.height - 12) / z + 'px'; tip.style.setProperty('--x', Math.max(14, Math.min(t.width - 14, r.left + r.width / 2 - x)) / z + 'px'); tip.classList.add('ra'); };
  const o_ = (e) => e.target.closest && e.target.closest('[data-rds],[data-rdt]'), camUng = () => matchMedia('(hover:none)').matches;
  document.addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse' || Date.now() < yen) return; const a = o_(e); if (a) show(a); else if (on) hide(); });
  document.addEventListener('focusin', (e) => { const a = o_(e); if (a && a.matches(':focus-visible')) show(a); });
  document.addEventListener('focusout', (e) => { if (on && e.target === on) hide(); });
  document.addEventListener('scroll', () => hide(), true); window.addEventListener('resize', hide); window.addEventListener('popstate', hide);
  document.addEventListener('click', (e) => { const a = o_(e); if (a && !a.dataset.rdmo && !a.hasAttribute('data-rdmo') && e.detail && camUng() && on !== a) { e.preventDefault(); e.stopPropagation(); show(a, true); return; } if (on) setTimeout(hide, 0); }, true);
})(window.App = window.App || {});
