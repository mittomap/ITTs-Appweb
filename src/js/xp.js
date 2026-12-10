/* Bảng điểm kinh nghiệm (XP): bấm ô tia sét ở thanh trên. Dùng chung khung popup với lịch chuỗi, nội dung riêng:
   vòng mục tiêu hôm nay, cột 7 ngày, cách kiếm điểm theo đúng cách tính trong app. */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const { esc, store } = A;
  const isoKey = (d) => new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString().slice(0, 10);
  const WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const EARN = [
    ['📘', 'Bài học', 'mỗi hoạt động đúng', '+10'],
    ['🔥', 'Combo', 'từ 3 hoạt động đúng liên tiếp, mỗi câu', '+5'],
    ['🎓', 'Xong buổi học', 'gửi tự đánh giá', '+20'],
    ['📝', 'Luyện Đọc, Nghe', 'mỗi câu đúng', '+5'],
    ['✍️', 'Luyện Viết, Nói', 'nộp xong bài', '+20'],
    ['⚡', 'Luyện nhanh 5 phút', 'xong lượt, thưởng thêm', '+10'],
    ['⏱️', 'Thi thử', '+3 mỗi câu đúng, nộp đủ thêm', '+40'],
    ['🧩', 'Module', 'theo độ chính xác', '+1–10']
  ];
  const bolt = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="#F59E0B"/></svg>`;

  A.showXP = () => {
    const st = store.get(), act = st.activity || {}, goal = +st.profile.dailyGoal || 50, now = new Date();
    const days = [...Array(7)].map((_, i) => { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + i); return { d, v: act[isoKey(d)] || 0 }; });
    const today = days[6].v, week = days.reduce((s, x) => s + x.v, 0), hit = days.filter((x) => x.v >= goal).length;
    const pct = Math.min(100, Math.round(today / goal * 100)), max = Math.max(goal, ...days.map((x) => x.v)), gy = Math.round(goal / max * 100);
    const head = `<div class="xp-head"><div class="xp-ring" style="--p:${pct}" role="img" aria-label="Hôm nay ${today} trên ${goal} XP"><div><b>${today}</b><small>/${goal} XP</small></div></div>
      <div><h3>${today >= goal ? 'Đạt mục tiêu hôm nay!' : today ? `Còn ${goal - today} XP nữa là đạt` : 'Chưa có XP hôm nay'}</h3><p>${today >= goal ? 'Học thêm vẫn được cộng điểm, mai nhớ quay lại nhé.' : 'Làm đúng vài hoạt động trong bài học là đạt mục tiêu.'}</p></div></div>
      <div class="stk-stats"><div>${bolt(16)}<b>${st.xp}</b><small>tổng</small></div><div><b>${week}</b><small>7 ngày</small></div><div><b>${hit}/7</b><small>ngày đạt</small></div></div>`;
    const chart = `<div class="xp-chart" role="img" aria-label="XP 7 ngày gần nhất: ${days.map((x) => WD[x.d.getDay()] + ' ' + x.v).join(', ')}">
      <div class="xp-goal" style="bottom:${20 + Math.round(gy * 0.84)}px"></div><span class="xp-gl">Mục tiêu ${goal} XP</span>
      ${days.map((x, i) => `<div class="xp-col${i === 6 ? ' today' : ''}${x.v >= goal ? ' hit' : ''}"><em>${x.v || ''}</em><i style="height:${Math.max(x.v ? 4 : 0, Math.round(x.v / max * 100))}%"></i><span>${i === 6 ? 'Nay' : WD[x.d.getDay()]}</span></div>`).join('')}</div>`;
    const earn = `<div class="xp-earn"><b>Cách kiếm XP</b><ul>${EARN.map((e) => `<li><span aria-hidden="true">${e[0]}</span><div><b>${esc(e[1])}</b> <small>${esc(e[2])}</small></div><em>${esc(e[3])}</em></li>`).join('')}</ul></div>
      <p class="xp-foot">Mục tiêu ${goal} XP mỗi ngày. Đổi trong <a href="#/profile">Hồ sơ</a>.</p>`;
    return A.dialog({ cls: 'dlg-streak dlg-xp', title: 'Điểm kinh nghiệm (XP)', html: head + chart + earn });
  };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-xp]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showXP(); } }, true);
})(window.App);
