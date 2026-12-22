/* Đồng hồ làm bài chống gian lận cơ bản (chưa có máy chủ nên không chặn tuyệt đối):
   - Lưu HẠN CHÓT (giờ máy) chứ không lưu "thời gian còn lại": tải lại trang, thoát ra rồi vào lại không làm reset hay kéo dài giờ.
   - Khi trang đang mở, thời gian trôi được đo bằng đồng hồ đơn điệu performance.now (không đổi theo giờ máy),
     đối chiếu với Date.now: nếu giờ máy bị lùi thì vẫn trừ đúng thời gian thật và ghi nhận.
   - Khi mở lại trang: giờ máy sớm hơn lần cuối app thấy → giờ máy đã bị lùi, giữ nguyên thời gian còn lại lúc đó, ghi nhận.
   - Dữ liệu đồng hồ có chữ ký; sửa tay trong bộ nhớ trình duyệt → ghi nhận.
   - Đếm số lần và tổng thời gian rời khỏi trang (chuyển tab, thu nhỏ) để giáo viên tham khảo, không phạt.
   Bản ghi c = { dl: hạn chót ms, left: giây còn lại, seen: lần cuối thấy (ms), back, edit, awayN, away, h } */
(function (A) {
  const SKEW = 4000; // lệch quá 4 giây mới tính là chỉnh giờ
  const sig = (c) => { const s = 'itts·clk·' + [c.dl, Math.round(c.left * 10), c.seen, c.back || 0, c.edit || 0].join('|'); let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  const sign = (c) => { c.h = sig(c); return c; };
  const warned = {};

  A.clk = {
    make(secs) { const now = Date.now(); return sign({ dl: now + secs * 1000, left: secs, seen: now, back: 0, edit: 0, awayN: 0, away: 0 }); },
    /* Gọi khi vào lại trang có bài đang làm. Trả về loại bất thường mới phát hiện (hoặc null). */
    resume(c) {
      const now = Date.now(); let fl = null;
      if (c.h !== sig(c)) { c.edit = (c.edit || 0) + 1; fl = 'edit'; c.left = Math.min(+c.left || 0, Math.max(0, (+c.dl - now) / 1000) || 0); }
      else if (now < c.seen - SKEW) { c.back = (c.back || 0) + 1; fl = 'back'; }
      else c.left = Math.max(0, Math.min(c.left, (c.dl - now) / 1000));
      if (!(c.left >= 0)) c.left = 0;
      c.seen = now; c.dl = now + c.left * 1000; sign(c);
      return fl;
    },
    /* Chạy đồng hồ: o.tick(giây còn lại), o.end(), o.save(), o.flag(loại). Trả về hàm dừng. */
    run(c, o) {
      let lm = performance.now(), lw = Date.now(), hid = document.hidden ? lm : 0, n = 0, over = false;
      const step = () => {
        if (over) return;
        const m = performance.now(), w = Date.now(), dm = m - lm, dw = w - lw; lm = m; lw = w;
        let el = Math.max(dm, dw);
        if (dw < dm - SKEW) { el = dm; c.back = (c.back || 0) + 1; o.flag && o.flag('back'); }
        c.left = Math.max(0, c.left - el / 1000); c.seen = w; c.dl = w + c.left * 1000; sign(c);
        if (c.left <= 0) { over = true; stop(); o.save && o.save(); o.end(); return; }
        if (++n % 5 === 0) o.save && o.save();
        o.tick && o.tick(Math.ceil(c.left));
      };
      const vis = () => {
        if (document.hidden) { hid = performance.now(); o.save && o.save(); }
        else if (hid) { const s = (performance.now() - hid) / 1000; hid = 0; if (s >= 2) { c.awayN = (c.awayN || 0) + 1; c.away = Math.round((c.away || 0) + s); sign(c); } step(); }
      };
      const t = setInterval(step, 500);
      document.addEventListener('visibilitychange', vis);
      window.addEventListener('pagehide', vis);
      function stop() { clearInterval(t); document.removeEventListener('visibilitychange', vis); window.removeEventListener('pagehide', vis); }
      /* Dừng: tính nốt giây lẻ nhưng không gọi o.end (người gọi đang tự nộp hay chuyển phần; gọi thêm thì nộp hai lần, nhảy qua một phần thi) */
      return () => { if (over) return stop(); const m = performance.now(), w = Date.now(), dm = m - lm, dw = w - lw; c.left = Math.max(0, c.left - (dw < dm - SKEW ? dm : Math.max(dm, dw)) / 1000); c.seen = w; c.dl = w + c.left * 1000; sign(c); over = true; stop(); };
    },
    secs: (c) => Math.ceil(c.left),
    /* Tổng hợp dấu hiệu bất thường của nhiều phần thi (để lưu vào kết quả); null nếu không có gì */
    sum(list) {
      const r = { back: 0, edit: 0, awayN: 0, away: 0 };
      (list || []).filter(Boolean).forEach((c) => { r.back += c.back || 0; r.edit += c.edit || 0; r.awayN += c.awayN || 0; r.away += c.away || 0; });
      return r.back || r.edit || r.awayN >= 3 || r.away >= 60 ? r : null;
    },
    /* Mô tả ngắn cho trang kết quả / lịch sử */
    text(r) {
      if (!r) return '';
      const p = [];
      if (r.back) p.push('chỉnh lùi giờ máy ' + r.back + ' lần');
      if (r.edit) p.push('sửa dữ liệu bài làm');
      if (r.awayN) p.push('rời trang ' + r.awayN + ' lần, tổng ' + A.fmt(r.away));
      return p.join(' · ');
    },
    cheated: (r) => !!(r && (r.back || r.edit)),
    /* Thông báo cho học viên khi phát hiện can thiệp (mỗi bài một lần trong phiên) */
    warn(key) {
      if (warned[key]) return; warned[key] = 1;
      const show = () => A.dialog ? A.dialog({ title: 'Bạn đã can thiệp vào trình tự làm bài', cls: 'dlg-sm', ok: 'Tôi hiểu',
        html: '<p class="muted">Bạn giữ đúng quy định làm bài để kết quả phản ánh đúng năng lực của mình nhé. Thời gian làm bài vẫn được tính theo đồng hồ của app, và lần can thiệp này được ghi lại trong kết quả.</p>' }) : alert('Bạn đã can thiệp vào trình tự làm bài. Bạn giữ đúng quy định làm bài để kết quả phản ánh đúng năng lực của mình nhé.');
      setTimeout(show, 50);
    },
    /* Màn chờ trước khi chạy bộ đếm: đồng hồ chỉ chạy khi bấm Bắt đầu, Hủy thì quay lại không tính gì */
    RULE: '<li>Bạn không chỉnh giờ máy hay can thiệp vào bài làm nhé, vì kết quả sẽ ghi lại những thay đổi đó.</li>',
    intro(o) {
      return `<div class="exam" style="grid-template-columns:minmax(0,760px);justify-content:center"><div class="card pad stack mk-intro clk-intro">${A.cam ? A.cam('happy', 88) : ''}${o.tag || ''}<h2>${A.esc(o.title)}</h2>${o.sub ? `<p class="muted">${o.sub}</p>` : ''}
        ${o.rows ? `<div class="mk-rows">${o.rows}</div>` : ''}
        <ul class="mk-ul">${(o.rules || []).map((r) => `<li>${r}</li>`).join('')}${A.clk.RULE}</ul>
        <div class="row clk-acts"><a class="btn b-o" href="${o.cancel}" data-noguard>Hủy</a><button class="btn b-r" data-act="${o.act || 'begin'}">${o.ok || 'Bắt đầu'}</button></div></div></div>`;
    },
    /* Dòng cảnh báo trong trang kết quả */
    note(r) {
      if (!r) return '';
      return `<p class="clk-note${A.clk.cheated(r) ? ' bad' : ''}" role="note"><b>${A.clk.cheated(r) ? 'Ghi nhận can thiệp khi làm bài' : 'Ghi nhận khi làm bài'}:</b> ${A.clk.text(r)}.${A.clk.cheated(r) ? ' Kết quả này có thể không phản ánh đúng năng lực của bạn.' : ''}</p>`;
    }
  };
})(window.App);
