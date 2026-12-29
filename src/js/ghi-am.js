/* Ghi âm phần Nói của Luyện tập, Thi thử (22/12/2026: trước đây chỉ chạy đồng hồ, làm xong không có gì để nghe lại mà vẫn bảo tự chấm).
   Bản ghi chỉ nằm trong bộ nhớ của trang đang mở: không lưu máy, không gửi đi. Không có micro hay bị chặn quyền thì đồng hồ vẫn chạy, có dòng nói rõ.
   A.ghi.start(khóa) lúc bắt đầu nói, A.ghi.stop(vẽ lại) lúc dừng hay hết giờ, A.ghi.html(khóa) là ô nghe lại. */
(function (A) {
  const Q = {}; let now = null, off = '';
  const U = (k) => A.esc(A.uiTx(k));
  const end = (st) => { try { st.getTracks().forEach((t) => t.stop()); } catch (e) { /* bỏ qua */ } };
  A.ghi = {
    start(key) {
      A.ghi.stop(); const md = navigator.mediaDevices; if (!md || !md.getUserMedia || !window.MediaRecorder) { off = 'ghiNone'; return; }
      const r = now = { key, live: true };
      md.getUserMedia({ audio: true }).then((st) => {
        if (!r.live) { end(st); return; } off = ''; r.ch = []; r.m = new MediaRecorder(st);
        r.m.ondataavailable = (e) => { if (e.data && e.data.size) r.ch.push(e.data); };
        r.m.onstop = () => { end(st); if (r.ch.length) { if (Q[key]) URL.revokeObjectURL(Q[key]); Q[key] = URL.createObjectURL(new Blob(r.ch, { type: r.m.mimeType || 'audio/webm' })); } if (r.cb) r.cb(); };
        r.m.start();
      }).catch(() => { off = 'ghiDeny'; if (now === r) now = null; });
    },
    stop(cb) { const r = now; now = null; if (!r) return; r.live = false; r.cb = cb; if (r.m && r.m.state !== 'inactive') r.m.stop(); },
    has: (key) => !!Q[key],
    html: (key) => (Q[key] ? `<div class="ghi"><span>${U('ghiPlay')}</span><audio controls src="${Q[key]}"></audio></div>` : off ? `<p class="muted text-14 mt-2">${U(off)}</p>` : ''),
    /* Xem lại cả phần: L = [{ t: câu hỏi, k: khóa, s: bài mẫu }] */
    list: (L) => `<p class="muted">${U(L.some((x) => Q[x.k]) ? 'ghiKeep' : 'ghiEmpty')}</p><div class="grid gap-2 w-full text-left">${L.map((x, i) => `<div class="card pad stack"><b>${i + 1}. ${A.esc(x.t)}</b>${Q[x.k] ? A.ghi.html(x.k) : ''}${x.s ? `<details class="mk-tr"><summary>${U('ghiSample')}</summary><div class="transcript">${A.esc(x.s)}</div></details>` : ''}</div>`).join('')}</div>`
  };
})(window.App);
