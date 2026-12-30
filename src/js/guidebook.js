/* Sổ tay hướng dẫn bằng ảnh: hiển thị trong app (#/so-tay, chỉ cuốn học viên) và trong trang quản trị (#/so-tay, cả hai cuốn).
   - Chữ: A.GUIDEBOOK (src/js/data/guidebook.js), sửa trong admin › Hướng dẫn nhân sự › Sổ tay bằng ảnh › thẻ Sửa nội dung.
   - Ảnh và vị trí số: A.GUIDEBOOK_SHOTS (src/js/data/guidebook-shots.js, do scripts/guidebook/build.js tạo), ảnh ở huong-dan/img/.
     Số trên ảnh khớp với dòng giải thích theo ô "chỗ chỉ" của dòng đó, nên đổi thứ tự hay sửa lời không làm lệch số.
   - A.gbHtml(opt) dựng trang; opt: { books: mã các cuốn được xem, book, page, href(book, page), open(page) }. */
(function (A) {
  /* Chỗ đánh số lưu trước 16/12/2026 còn tiền tố ad- (nay qtr-, docs/10 mục 15) */
  const mk = (at) => (typeof at === 'string' ? at.replace(/\bad-(?=[a-zA-Z0-9])/g, 'qtr-') : at);
  const esc = A.esc, ic = A.icon;
  const GB = () => ({ books: Array.isArray(A.GUIDEBOOK_BOOKS) ? A.GUIDEBOOK_BOOKS : [], pages: (Array.isArray(A.GUIDEBOOK) ? A.GUIDEBOOK : []).filter((p) => !(p && p.id === 'dang-ky-thi' && !window.ITTS_ADMIN && A.examRegFor && !A.examRegFor()) && !(p && p.mua != null && !window.ITTS_ADMIN && !!p.mua !== A.muaOn()) /* mua: 1 = trang chỉ có khi cho mua trên app, 0 = chỉ có khi đang tắt */ && !(p && p.id === 'video-toeic' && A.examOff && A.examOff('TOEIC'))) });
  const fill = (s) => String(s == null ? '' : s).replace(/\{pct\}/g, (A.RULES || {}).unlockPct || 90).replace(/\{be\}/g, A.bName ? A.bName() : 'Bé Cam');
  A.gbBook = (id) => (GB().books || []).find((b) => b.id === id);
  A.gbPages = (book) => (GB().pages || []).filter((p) => p && p.on !== false && p.book === book && p.id);
  /* Chương theo thứ tự xuất hiện; số trang 1.1, 1.2... */
  A.gbChapters = (book) => {
    const out = [];
    A.gbPages(book).forEach((p) => { let c = out.find((x) => x.title === (p.chapter || 'Khác')); if (!c) out.push(c = { title: p.chapter || 'Khác', pages: [] }); c.pages.push(p); });
    out.forEach((c, ci) => c.pages.forEach((p, pi) => { p._no = `${ci + 1}.${pi + 1}`; p._ch = ci + 1; }));
    return out;
  };
  const shots = (p) => (A.GUIDEBOOK_SHOTS || {})[p.id] || [];
  const items = (p) => (p.items || []).filter((it) => A.muaOn() || (Array.isArray(it) ? it[2] : it.at) !== 'cart' /* tạm tắt mua: không có giỏ hàng */).map((it, i) => ({ n: i + 1, title: fill(Array.isArray(it) ? it[0] : it.title), text: fill(Array.isArray(it) ? it[1] : it.text), at: (Array.isArray(it) ? it[2] : it.at) || '' }));
  const IMG = () => window.ITTS_GB_IMG || '';

  const fig = (f, p, its) => {
    const marks = its.map((it) => it.at && f.marks && f.marks[mk(it.at)] ? { n: it.n, r: f.marks[mk(it.at)] } : null).filter(Boolean);
    return `<figure class="gb-fig m-0 [&_figcaption]:text-13 [&_figcaption]:text-faint [&_figcaption]:mt-1.5 [&_figcaption]:text-center ${f.vp === 'm' ? 'm' : 'd'}" style="--ar:${(f.w / f.h).toFixed(3)}${f.vp !== 'm' && f.w < 900 ? `;max-width:${f.w}px` : ''}"><div class="gb-shot relative rounded-12 overflow-hidden border border-line bg-white [box-shadow:var(--shadow)] [cursor:zoom-in]" title="Bấm để phóng to">
      <img src="${esc(IMG() + f.img)}" alt="Ảnh màn hình: ${esc(fill(p.title))}" loading="lazy" width="${f.w}" height="${f.h}">
      ${marks.map((m) => `<span class="gb-mk${m.r[2] * m.r[3] > 1800 ? ' big' : ''}" data-gbn="${m.n}" style="left:${m.r[0]}%;top:${m.r[1]}%;width:${m.r[2]}%;height:${m.r[3]}%"></span>`).join('')}
      ${marks.map((m) => `<button type="button" class="gb-bd" data-gbn="${m.n}" style="left:${Math.min(m.r[0] + 1, 97)}%;top:${Math.min(m.r[1] + 1.4, 97)}%" aria-label="Chú thích số ${m.n}">${m.n}</button>`).join('')}
    </div><figcaption>${f.vp === 'm' ? 'Trên điện thoại' : f.w < 900 ? 'Trên máy tính (một phần màn hình)' : 'Trên máy tính'} · bấm ảnh để phóng to</figcaption></figure>`;
  };
  const li = (it, has) => `<li data-gbn="${it.n}"><span class="gb-n${has ? '' : ' off'}">${has ? it.n : ''}</span><div>${it.title ? `<b>${esc(it.title)}</b>` : ''}<span>${esc(it.text)}</span></div></li>`;

  /* Một trang: nhóm ảnh (ảnh điện thoại đi cùng ảnh máy tính ngay trước nó), mỗi dòng giải thích nằm dưới nhóm ảnh đầu tiên có số của nó */
  const body = (p) => {
    const its = items(p), S = shots(p), groups = [];
    S.forEach((f) => { if (f.vp === 'm' && groups.length) groups[groups.length - 1].push(f); else groups.push([f]); });
    const inG = (g, it) => it.at && g.some((f) => f.marks && f.marks[mk(it.at)]);
    const home = (it) => { const k = groups.findIndex((g) => inG(g, it)); return k < 0 ? groups.length - 1 : k; };
    const has = (it) => S.some((f) => it.at && f.marks && f.marks[mk(it.at)]);
    if (!groups.length) return `<p class="flex gap-2 items-center text-faint m-0">${ic.image(18)}<span>Trang này chưa có ảnh chụp.</span></p><ol class="gb-items [list-style:none] mx-0 mt-3.5 mb-0 p-0 grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-y-2 gap-x-4 [&_b]:block [&_b]:text-[15.5px] [&_b]:leading-[1.35] [&_b]:mb-0.5 [&_span]:text-15 [&_span]:text-mute [&_span]:leading-[1.5]">${its.map((it) => li(it, false)).join('')}</ol>`;
    return groups.map((g, gi) => { const mine = its.filter((it) => home(it) === gi);
      return `<div class="gb-grp"><div class="gb-figs${g.length > 1 ? ' two' : ''}">${g.map((f) => fig(f, p, its)).join('')}</div>${mine.length ? `<ol class="gb-items [list-style:none] mx-0 mt-3.5 mb-0 p-0 grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-y-2 gap-x-4 [&_b]:block [&_b]:text-[15.5px] [&_b]:leading-[1.35] [&_b]:mb-0.5 [&_span]:text-15 [&_span]:text-mute [&_span]:leading-[1.5]">${mine.map((it) => li(it, has(it))).join('')}</ol>` : ''}</div>`; }).join('');
  };

  const hay = (p) => [p.title, p.lead, p.tip, p.chapter].concat(items(p).map((i) => i.title + ' ' + i.text)).join(' ').toLowerCase();
  const fold = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  /* Kết quả tìm: khớp cả khi gõ không dấu */
  A.gbSearch = (book, q, href) => {
    const w = fold(q.trim()).split(/\s+/).filter(Boolean); if (!w.length) return '';
    const L = []; A.gbChapters(book).forEach((c) => c.pages.forEach((p) => { const h = fold(hay(p)); if (w.every((x) => h.includes(x))) L.push(p); }));
    return L.length ? `<ul class="gb-res [list-style:none] m-0 p-0 flex flex-col gap-1.5 [&_a:hover]:border-ac [&_small]:text-mute [&_small]:text-[13.5px] [&_small]:leading-[1.4]">${L.map((p) => `<li><a href="${esc(href(book, p.id))}"><span class="flex-none [font-variant-numeric:tabular-nums] font-bold text-acI min-w-[2.2em]">${p._no}</span><span><b>${esc(fill(p.title))}</b><small>${esc(fill(p.lead))}</small></span>${ic.next(16)}</a></li>`).join('')}</ul>`
      : `<p class="m-0 text-mute">Không thấy trang nào có “${esc(q)}”. Bạn thử từ khác nhé, ví dụ gia hạn, câu sai, xuất bản.</p>`;
  };

  A.gbHtml = (o) => {
    const books = (o.books || []).filter((id) => A.gbBook(id) && A.gbPages(id).length);
    const book = books.includes(o.book) ? o.book : books[0];
    if (!book) return '<div class="empty card"><p class="muted">Sổ tay chưa có trang nào. Người quản trị thêm trang ở mục Nội dung sổ tay bằng ảnh.</p></div>';
    const B = A.gbBook(book), CH = A.gbChapters(book), flat = CH.reduce((a, c) => a.concat(c.pages), []);
    const p = o.page && flat.find((x) => x.id === o.page);
    const tabs = books.length > 1 ? `<div class="filters" role="group" aria-label="Chọn cuốn sổ tay">${books.map((id) => `<a href="${esc(o.href(id))}" role="button" aria-pressed="${id === book}" class="gb-tab">${esc(A.gbBook(id).name)} <small>${A.gbPages(id).length}</small></a>`).join('')}</div>` : '';
    const toc = (cur) => `<nav class="gb-toc p-3.5 sticky top-19 max-h-[calc(calc(100vh_*_var(--vf,1))_-_92px)] overflow-auto max-1499:hidden card" aria-label="Mục lục"><b class="block text-15 mx-2 mt-0.5 mb-1.5">${esc(B.name)}</b>${CH.map((c, ci) => `<div class="text-[13.5px] font-bold text-mute mx-2 mt-3 mb-1">${ci + 1}. ${esc(c.title)}</div><ol>${c.pages.map((x) => `<li><a href="${esc(o.href(book, x.id))}"${cur && cur.id === x.id ? ' aria-current="page"' : ''}><span class="flex-none [font-variant-numeric:tabular-nums] font-bold text-acI min-w-[2.2em]">${x._no}</span><span>${esc(fill(x.title))}</span></a></li>`).join('')}</ol>`).join('')}</nav>`;
    const print = o.print ? `<a class="btn btn-sm b-o" href="${esc(o.print(book))}" target="_blank" rel="noopener">${ic.share(16)} Bản in, PDF</a>` : '';
    if (!p) {
      return `<div class="gb flex flex-col gap-4 relative [--gbpad:clamp(16px,calc(3vw_*_var(--vf,1)),32px)]">${grip()}${tabs}<section class="card gb-intro flex flex-col px-5 py-4 gap-2.5 max-640:px-3.5 max-640:py-3 bg-[color-mix(in_srgb,var(--ac)_11%,var(--card))] border-transparent [box-shadow:none] [&_p]:m-0 [&_p]:max-w-[140ch]"><div><h2>${esc(B.name)}</h2><p class="muted">${esc(fill(B.intro))}</p></div>
        <div class="gb-find flex flex-wrap gap-2.5 items-center"><input class="v-search" type="search" data-gbq data-gbbook="${esc(book)}" placeholder="Tìm trong sổ tay, ví dụ: gia hạn, câu sai…" aria-label="Tìm trong sổ tay" value="${esc(o.q || '')}">${print}</div>
        <div data-gbres>${o.q ? A.gbSearch(book, o.q, o.href) : ''}</div></section>
        <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-4">${CH.map((c, ci) => { const t = c.pages.map((x) => shots(x)[0]).find(Boolean);
          return `<section class="card gb-chc overflow-hidden flex flex-col [&>div:last-child]:px-4 [&>div:last-child]:pt-3.5 [&>div:last-child]:pb-4 [&_h3]:text-17 [&_h3]:mx-0 [&_h3]:mt-0 [&_h3]:mb-2">${t ? `<div class="gb-thb [--thB:#EFEAE5] grid [grid-template-rows:minmax(0,1fr)] overflow-hidden bg-[color:var(--thB)] aspect-[8/7] rounded-16 px-[8%] pt-4 pb-0"><img src="${esc(IMG() + t.img)}" alt="" loading="lazy" width="${t.w}" height="${t.h}"></div>` : ''}<div><h3>${ci + 1}. ${esc(c.title)}</h3><ol>${c.pages.map((x) => `<li><a href="${esc(o.href(book, x.id))}"><span class="flex-none [font-variant-numeric:tabular-nums] font-bold text-acI min-w-[2.2em]">${x._no}</span><span>${esc(fill(x.title))}</span></a></li>`).join('')}</ol></div></section>`; }).join('')}</div></div>`;
    }
    const k = flat.indexOf(p), prev = flat[k - 1], next = flat[k + 1], open = o.open && o.open(p);
    return `<div class="gb flex flex-col gap-4 relative [--gbpad:clamp(16px,calc(3vw_*_var(--vf,1)),32px)]">${grip()}${tabs}<div class="gb-two grid grid-cols-[270px_minmax(0,1fr)] gap-5 [align-items:start] max-1499:grid-cols-[minmax(0,1fr)]">${toc(p)}<article class="card gb-page" data-gbpage="${esc(p.id)}">
      <div class="gb-ph flex flex-wrap gap-y-3 gap-x-4 items-start justify-between [&>div]:flex-[1_1_380px] [&>div]:min-w-0"><div><a class="text-[13.5px] font-semibold text-acI no-underline" href="${esc(o.href(book))}">${esc(B.name)} › ${p._ch}. ${esc(p.chapter || '')}</a><h2><span class="flex-none [font-variant-numeric:tabular-nums] font-bold text-acI min-w-[2.2em]">${p._no}</span> ${esc(fill(p.title))}</h2>${p.lead ? `<p class="muted m-0 text-16 leading-[1.55] max-w-[72ch]">${esc(fill(p.lead))}</p>` : ''}</div>
        ${open ? `<a class="btn btn-sm b-o" href="${esc(open)}"${/^https?:|\.html/.test(open) ? ' target="_blank" rel="noopener"' : ''}>${ic.next(16)} Mở màn hình này</a>` : ''}</div>
      ${body(p)}
      ${p.tip ? `<div class="bd-say m-0 [&_p]:flex-1 [&_p]:min-w-0">${A.buddyArt ? A.buddyArt('think', 40) : ''}<p><b>Mẹo:</b> ${esc(fill(p.tip))}</p></div>` : ''}
      <nav class="gb-pn flex flex-wrap gap-2.5 justify-between items-center [border-top:1px_solid_var(--line)] pt-4 max-640:grid max-640:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" aria-label="Trang trước, trang sau">${prev ? `<a class="btn btn-sm b-o" href="${esc(o.href(book, prev.id))}">${ic.back(16)} <span>${esc(fill(prev.title))}</span></a>` : '<span></span>'}
        <a class="btn btn-sm b-o gb-up" href="${esc(o.href(book))}">Mục lục</a>
        ${next ? `<a class="btn btn-sm b-r" href="${esc(o.href(book, next.id))}"><span>${esc(fill(next.title))}</span> ${ic.next(16)}</a>` : '<span></span>'}</nav>
    </article></div></div>`;
  };

  /* Tai ẩn/hiện menu bên trái để đọc rộng (máy tính), cùng kiểu tai ở mép sidebar "Nội dung khóa học" (.l-grip). Nhớ lựa chọn khi F5. */
  const WK = 'itts-gbwide', wide = () => document.documentElement.classList.contains('gb-wide');
  const gripTxt = () => (wide() ? 'Hiện lại menu bên trái' : 'Ẩn menu bên trái để đọc rộng hơn');
  function grip() { return `<button type="button" class="gb-grip" data-gbwide aria-pressed="${wide()}" aria-label="${gripTxt()}" title="${gripTxt()}"><i></i></button>`; }
  try { if (localStorage.getItem(WK) === '1') document.documentElement.classList.add('gb-wide'); } catch (e) {}
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-gbwide]'); if (!b) return;
    const on = !wide(); document.documentElement.classList.toggle('gb-wide', on);
    try { localStorage.setItem(WK, on ? '1' : '0'); } catch (x) {}
    document.querySelectorAll('[data-gbwide]').forEach((g) => { g.setAttribute('aria-pressed', on); g.setAttribute('aria-label', gripTxt()); g.title = gripTxt(); });
  });

  /* Mục lục bên trái luôn đưa trang đang xem (aria-current) vào giữa khung mục lục: khi mở bằng link, bấm trước/sau, bấm trong mục lục */
  const syncToc = () => document.querySelectorAll('.gb-toc').forEach((t) => {
    const a = t.querySelector('[aria-current=page]'); if (!a || t.dataset.gbsync === a.getAttribute('href')) return;
    t.dataset.gbsync = a.getAttribute('href');
    if (t.scrollHeight <= t.clientHeight + 2) return;
    const top = (a.getBoundingClientRect().top - t.getBoundingClientRect().top) / (A.zf ? A.zf() : 1) + t.scrollTop;
    t.scrollTop = Math.max(0, top - (t.clientHeight - a.offsetHeight) / 2);
  });
  let gbSyncT = 0;
  new MutationObserver(() => { cancelAnimationFrame(gbSyncT); gbSyncT = requestAnimationFrame(syncToc); }).observe(document.documentElement, { childList: true, subtree: true });

  /* Rê chuột, chạm, focus vào số: sáng cả ô trên ảnh lẫn dòng giải thích cùng số */
  const lit = (root, n) => { document.querySelectorAll('.gb .on[data-gbn]').forEach((e) => e.classList.remove('on')); if (root && n) root.querySelectorAll(`[data-gbn="${n}"]`).forEach((e) => e.classList.add('on')); };
  const pick = (e) => { const t = e.target.closest && e.target.closest('.gb-page [data-gbn]'); return t ? [t.closest('.gb-page'), t.dataset.gbn, t] : null; };
  document.addEventListener('mouseover', (e) => { const r = pick(e); if (r) lit(r[0], r[1]); else if (e.target.closest && e.target.closest('.gb-page')) lit(); });
  document.addEventListener('focusin', (e) => { const r = pick(e); if (r) lit(r[0], r[1]); });
  /* Bấm ảnh: phóng to cả màn hình (số vẫn đúng chỗ), bấm lần nữa hoặc Esc để thu lại */
  const unzoom = () => document.querySelectorAll('.gb-fig.zoom').forEach((f) => f.classList.remove('zoom'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') unzoom(); });
  document.addEventListener('click', (e) => { const z = e.target.closest && e.target.closest('.gb-fig'); if (z && !e.target.closest('.gb-bd')) { const on = z.classList.contains('zoom'); unzoom(); if (!on) z.classList.add('zoom'); return; } });
  document.addEventListener('click', (e) => { const r = pick(e); if (!r) return; lit(r[0], r[1]);
    if (r[2].classList.contains('gb-bd')) { const l = r[0].querySelector(`li[data-gbn="${r[1]}"]`); if (l) l.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } });
  document.addEventListener('input', (e) => { const t = e.target; if (!t.matches || !t.matches('[data-gbq]')) return; A.gbQ = t.value;
    const box = t.closest('.gb').querySelector('[data-gbres]'); if (box) box.innerHTML = A.gbSearch(t.dataset.gbbook, t.value, A.gbHref || ((b, p) => '#/so-tay' + (p ? '/' + p : ''))); });

  /* Cho màn Sổ tay trong app (next/man/so-tay/SoTay.tsx): tên một trang, phần đuôi địa chỉ mở đúng trang đó trong admin */
  A.gbTitle = (book, id) => { const p = A.gbPages(book).find((x) => x.id === id); return p ? fill(p.title) : ''; };
  A.gbEdit = (id) => { const i = (GB().pages || []).findIndex((x) => x && x.id === id); return i >= 0 ? '/' + i : ''; };
})(window.App);
