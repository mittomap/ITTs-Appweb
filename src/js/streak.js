/* Lịch chuỗi ngày học: bấm ô 🔥 ở thanh trên để mở. Dữ liệu lấy từ hoạt động học lưu trên máy. */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const { esc, store, icon } = A;
  const key = (d) => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const isoKey = (d) => A.dayKey(d);
  const act = () => { const a = store.get().activity || {}, o = {}; Object.keys(a).forEach((k) => { o[k] = a[k] || 0.1; }); return o; }; /* bản lưu cũ có ngày học ghi 0 */
  /* Lượt bảo vệ chuỗi: lỡ đúng 1 ngày mà còn lượt thì tự dùng, chuỗi nối tiếp. Học 7 ngày liền thì được thêm 1 lượt (giữ nhiều nhất SH_MAX) */
  const SH_MAX = 3, back = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return isoKey(d); };
  const shields = () => {
    const st = store.get(), a = act(); let ch = false;
    if (st.streakShield == null) { st.streakShield = +A.rule('streakShields') || 0; ch = true; }
    const sd = st.shieldDays = st.shieldDays || {};
    if (st.streakShield > 0 && !a[back(1)] && !sd[back(1)] && a[back(2)]) { sd[back(1)] = 1; st.streakShield--; ch = true; }
    const from = a[back(0)] ? 0 : 1, last = st.shieldAt || '';
    if (st.streakShield < SH_MAX && [0, 1, 2, 3, 4, 5, 6].every((i) => a[back(from + i)] && back(from + i) > last)) { st.streakShield++; st.shieldAt = back(from); ch = true; }
    if (ch) { store.save(); const c = document.querySelector('.chip-streak'); if (c && c.lastChild) c.lastChild.textContent = store.streak(); } /* thanh trên vẽ trước bước này */ return st.streakShield;
  };
  setTimeout(shields, 0);
  const flame = (s, on) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 3.5 5 5.6 5 10.5A5 5 0 0 1 7 12.5c0-2 1-3.4 2-4.3.2 1.5 1 2.6 2.2 3C11 8.5 11.3 5 12 2z" fill="${on ? '#F97316' : 'var(--line2)'}"/><path d="M12 13c.8 1.3 2.2 2 2.2 3.6a2.2 2.2 0 0 1-4.4 0c0-1 .6-1.8 1.2-2.3.1.6.5 1 1 1.1-.2-.8-.2-1.6 0-2.4z" fill="${on ? '#FDBA74' : 'var(--card)'}"/></svg>`;

  function longest() {
    const days = Object.keys(act()).filter((k) => act()[k]).sort(); let best = 0, run = 0, prev = null;
    days.forEach((k) => { const d = new Date(k + 'T00:00:00Z'), gap = prev ? (d - prev) / 864e5 : 0; run = gap === 1 || (gap === 2 && (store.get().shieldDays || {})[new Date(d - 864e5).toISOString().slice(0, 10)]) ? run + 1 : 1; best = Math.max(best, run); prev = d; });
    return best;
  }

  /* Trang Tiến độ › Thói quen học: 7 ngày gần nhất, cùng kiểu ô với lịch chuỗi */
  A.streakWeek = () => {
    const a = act(), sd = store.get().shieldDays || {}, D = [6, 5, 4, 3, 2, 1, 0].map((n) => { const d = new Date(); d.setDate(d.getDate() - n); return { d, on: !!a[isoKey(d)], sv: !a[isoKey(d)] && !!sd[isoKey(d)], nay: !n }; }), n = D.filter((x) => x.on).length;
    return `<section class="card pad stack pg-wk"><div class="row"><h3 class="pg-h3">${esc(A.uiTx(n ? 'wkT' : 'wkT0', { n }))}</h3><button type="button" class="b-link text-13 p-0 [border:0] [background:none] cursor-pointer text-acI font-semibold max-640:min-h-11" data-streak>${esc(A.uiTx('wkBtn'))} ›</button></div>
      <div class="stk-grid" role="img" aria-label="${esc(A.uiTx('wkT', { n }))}">${D.map((x) => `<em>${x.nay ? 'Nay' : ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][x.d.getDay()]}</em>`).join('')}${D.map((x) => `<span class="stk-d${x.on ? ' on' : ''}${x.nay ? ' today' : ''}">${x.on ? flame(20, true) : x.sv ? `<span class="stk-sv" aria-hidden="true">${icon.shield(18)}</span>` : ''}<i>${x.d.getDate()}</i></span>`).join('')}</div>
      <p class="muted text-13 m-0">${esc(A.uiTx(store.streak() ? (a[isoKey(new Date())] ? 'wkOn' : 'wkCho') : 'wk0', { n: store.streak() }))}</p></section>`;
  };

  A.showStreak = () => {
    const now = new Date(); let y = now.getFullYear(), m = now.getMonth();
    const sh = shields(), n = store.streak(), today = !!act()[isoKey(now)];
    const head = `<div class="stk-head flex items-center gap-3 [&_svg]:flex-none [&_p]:m-0 [&_p]:text-ink2 [&_p]:text-[13.5px] [&_p]:leading-[1.4]">${A.cam(today ? 'win' : 'hi', 52)}<div><h3>${today ? 'Đã giữ chuỗi hôm nay!' : n ? 'Chuỗi đang chờ bạn' : 'Bắt đầu chuỗi mới'}</h3><p>${today ? `Mai bạn quay lại để lên ${n + 1} ngày nhé.` : n ? `Bạn làm 1 hoạt động hôm nay để giữ chuỗi ${n} ngày.` : 'Bạn làm 1 hoạt động hôm nay để có ngày đầu tiên.'}</p></div></div>
      <div class="stk-stats grid grid-cols-[repeat(3,1fr)] rounded-14 bg-[#FFF7F0] border border-[#FDE3CC] overflow-hidden"><div>${flame(18, n > 0)}<b>${n}</b><small>hiện tại</small></div><div><b>${longest()}</b><small>dài nhất</small></div><div><b id="stk-mcount">0</b><small>tháng này</small></div></div>`;
    const cal = () => {
      const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7, A_ = act();
      let cells = '', count = 0;
      for (let i = 0; i < lead; i++) cells += '<span></span>';
      for (let d = 1; d <= days; d++) {
        const dt = new Date(y, m, d), k = isoKey(dt), on = !!A_[k], sv = !on && !!(store.get().shieldDays || {})[k], isT = key(dt) === key(now), fut = dt > now;
        if (on) count++;
        cells += `<span class="stk-d${on ? ' on' : ''}${isT ? ' today' : ''}${fut ? ' fut' : ''}" title="${d}/${m + 1}${on ? ' · đã học' : sv ? ' · đã dùng lượt giữ chuỗi' : ''}">${on ? flame(14, true) : sv ? `<span class="stk-sv" aria-hidden="true">${icon.shield(14)}</span>` : ''}<i>${d}</i></span>`;
      }
      const canNext = y < now.getFullYear() || (y === now.getFullYear() && m < now.getMonth());
      return `<div class="stk-cal"><div class="stk-nav flex items-center justify-between mb-1 [&_button:disabled]:opacity-35 [&_button:disabled]:cursor-default"><b>Tháng ${m + 1}/${y}</b><span><button type="button" data-stkm="-1" aria-label="Tháng trước">‹</button><button type="button" data-stkm="1" aria-label="Tháng sau" ${canNext ? '' : 'disabled'}>›</button></span></div>
        <div class="stk-grid">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((w) => `<em>${w}</em>`).join('')}${cells}</div></div><span hidden data-count="${count}"></span>`;
    };
    const paint = () => { const el = document.getElementById('stk-cal'); if (!el) return; el.innerHTML = cal(); const c = el.querySelector('[data-count]'); const mc = document.getElementById('stk-mcount'); if (c && mc) mc.textContent = c.dataset.count; };
    const onClick = (e) => {
      const b = e.target.closest && e.target.closest('[data-stkm]');
      if (b) { e.stopPropagation(); m += +b.dataset.stkm; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } return paint(); }
      if (e.target.closest && e.target.closest('[data-stkshare]')) {
        e.stopPropagation();
        const text = n ? `Mình đã học tiếng Anh ${n} ngày liên tiếp cùng The Tutors! 🔥` : 'Mình bắt đầu chuỗi học tiếng Anh cùng The Tutors! 🔥';
        if (navigator.share) navigator.share({ text }).catch(() => {});
        else if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => A.toast('Đã sao chép, bạn dán vào nơi muốn chia sẻ nhé'), () => A.toast(text));
        else A.toast(text);
      }
    };
    document.addEventListener('click', onClick, true);
    const html = `${head}<div id="stk-cal"></div>
      <div class="flex gap-2 items-stretch"><div class="stk-shield flex-1 flex gap-2 items-center px-2.5 py-1.5 rounded-12 bg-[#EEF6FF] border border-[#D6E8FB] min-w-0 [&_span]:text-18 [&_span]:leading-none [&_b]:block [&_b]:text-13 [&_b]:text-ink [&_b]:leading-[1.3]" ><span aria-hidden="true">${icon.shield(18)}</span><div><b>${esc(A.uiTx('stkSh', { n: sh }))}</b><small>${esc(A.uiTx(sh >= SH_MAX ? 'stkShMax' : 'stkShS', { max: SH_MAX }))}</small></div></div>
      <button type="button" class="btn b-o flex-none h-auto min-h-11 px-4 py-0" data-stkshare>Chia sẻ</button></div>`;
    const p = A.dialog({ cls: 'dlg-streak', title: 'Chuỗi ngày học', html });
    setTimeout(paint, 0);
    return p.then(() => document.removeEventListener('click', onClick, true));
  };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-streak]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showStreak(); } }, true);
})(window.App);
