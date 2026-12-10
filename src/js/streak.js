/* Lịch chuỗi ngày học: bấm ô 🔥 ở thanh trên để mở. Dữ liệu lấy từ hoạt động học lưu trên máy. */
(function (A) {
  const { esc, store } = A;
  const key = (d) => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const isoKey = (d) => new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString().slice(0, 10);
  const act = () => store.get().activity || {};
  const shields = () => { const st = store.get(); if (st.streakShield == null) { st.streakShield = 1; store.save(); } return st.streakShield; };
  const flame = (s, on) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 3.5 5 5.6 5 10.5A5 5 0 0 1 7 12.5c0-2 1-3.4 2-4.3.2 1.5 1 2.6 2.2 3C11 8.5 11.3 5 12 2z" fill="${on ? '#F97316' : 'var(--line2)'}"/><path d="M12 13c.8 1.3 2.2 2 2.2 3.6a2.2 2.2 0 0 1-4.4 0c0-1 .6-1.8 1.2-2.3.1.6.5 1 1 1.1-.2-.8-.2-1.6 0-2.4z" fill="${on ? '#FDBA74' : 'var(--card)'}"/></svg>`;

  function longest() {
    const days = Object.keys(act()).filter((k) => act()[k]).sort(); let best = 0, run = 0, prev = null;
    days.forEach((k) => { const d = new Date(k + 'T00:00:00Z'); run = prev && (d - prev) === 864e5 ? run + 1 : 1; best = Math.max(best, run); prev = d; });
    return best;
  }

  A.showStreak = () => {
    const now = new Date(); let y = now.getFullYear(), m = now.getMonth();
    const n = store.streak(), today = !!act()[isoKey(now)], sh = shields();
    const head = `<div class="stk-head">${flame(72, today)}<div><h3>${today ? 'Đã giữ chuỗi hôm nay!' : n ? 'Chuỗi đang chờ bạn' : 'Bắt đầu chuỗi mới'}</h3><p>${today ? `Chuỗi ${n} ngày. Mai quay lại để lên ${n + 1} nhé.` : n ? `Học 1 trang hôm nay để giữ chuỗi ${n} ngày.` : 'Học 1 trang hôm nay để có ngày đầu tiên.'}</p></div></div>
      <div class="stk-say">${A.cam(today ? 'win' : 'hi', 40)}<p>${A.buddyName()}: ${A.line(today ? 'win' : 'hi', n)}</p></div>
      <div class="stk-stats"><div><b>${n}</b><small>Chuỗi hiện tại</small></div><div><b>${longest()}</b><small>Dài nhất</small></div><div><b id="stk-mcount">0</b><small>Ngày học tháng này</small></div></div>`;
    const cal = () => {
      const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7, A_ = act();
      let cells = '', count = 0;
      for (let i = 0; i < lead; i++) cells += '<span></span>';
      for (let d = 1; d <= days; d++) {
        const dt = new Date(y, m, d), k = isoKey(dt), on = !!A_[k], isT = key(dt) === key(now), fut = dt > now;
        if (on) count++;
        cells += `<span class="stk-d${on ? ' on' : ''}${isT ? ' today' : ''}${fut ? ' fut' : ''}" title="${d}/${m + 1}${on ? ' · đã học' : ''}">${on ? flame(16, true) : ''}<i>${d}</i></span>`;
      }
      const canNext = y < now.getFullYear() || (y === now.getFullYear() && m < now.getMonth());
      return `<div class="stk-cal"><div class="stk-nav"><b>Tháng ${m + 1}/${y}</b><span><button type="button" data-stkm="-1" aria-label="Tháng trước">‹</button><button type="button" data-stkm="1" aria-label="Tháng sau" ${canNext ? '' : 'disabled'}>›</button></span></div>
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
        else if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => A.toast('Đã sao chép, dán để chia sẻ nhé'), () => A.toast(text));
        else A.toast(text);
      }
    };
    document.addEventListener('click', onClick, true);
    const html = `${head}<div id="stk-cal"></div>
      <div class="stk-shield"><span aria-hidden="true">🛡️</span><div><b>Bảo vệ chuỗi: còn ${sh} lượt</b><small>Lỡ 1 ngày, lượt bảo vệ tự giữ chuỗi cho bạn. Đạt mục tiêu XP 7 ngày liền để nhận thêm.</small></div></div>
      <button type="button" class="btn b-o stk-share" data-stkshare>${n ? 'Chia sẻ chuỗi ' + n + ' ngày' : 'Chia sẻ với bạn bè'}</button>`;
    const p = A.dialog({ cls: 'dlg-streak', title: 'Chuỗi ngày học', html });
    setTimeout(paint, 0);
    return p.then(() => document.removeEventListener('click', onClick, true));
  };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-streak]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showStreak(); } }, true);
})(window.App);
