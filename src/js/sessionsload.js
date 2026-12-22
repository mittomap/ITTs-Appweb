/* Tải sau nội dung buổi học của các khóa ngoài khóa chính (bản đóng gói index.html).
   Lý do: nội dung buổi của 7 khóa chiếm khoảng 2/3 gói JS. Trang mở ra chỉ cần khung buổi (tên buổi, số trang, loại trang)
   để vẽ danh sách buổi, phần trăm, sổ câu sai; nội dung từng trang chỉ cần khi vào học.
   - scripts/build.sh tạo khung buổi (A.COURSE_SESSIONS[mã] có cờ __stub) nằm trong gói chính, và gói nội dung đầy đủ dist/bai-<V>.js.
   - index.html đặt window.ITTS_LAZY = đường dẫn gói nội dung. dev.html và admin.html nạp đủ nội dung ngay nên không có khung.
   - Gói nội dung tới thì thay khung bằng nội dung thật (khóa nào admin đã xuất bản nội dung riêng thì giữ bản của admin),
     rồi vẽ lại trang đang mở nếu là trang khóa học.
   - Trang cần nội dung (học một buổi, sổ câu sai của khóa) gọi A.sessionsWait(): chưa có thì hiện màn chờ và tự vẽ lại khi tới. */
(function (A) {
  const stubbed = () => Object.keys(A.COURSE_SESSIONS || {}).filter((k) => A.COURSE_SESSIONS[k] && A.COURSE_SESSIONS[k].__stub);
  A.sessionsFull = (cid) => (cid ? !((A.COURSE_SESSIONS || {})[cid] || {}).__stub : !stubbed().length);
  let state = A.sessionsFull() ? 'ok' : 'idle', waits = [];
  const done = () => { const w = waits; waits = []; w.forEach((f) => { try { f(); } catch (e) { /* bỏ qua */ } }); };
  /* Gọi từ cuối gói nội dung */
  A.sessionsArrive = (full) => {
    const C = A.COURSE_SESSIONS || (A.COURSE_SESSIONS = {});
    Object.keys(full || {}).forEach((k) => { if (C[k] && C[k].__stub) { const goi = C[k].__goi; if (A.qt) A.qt.migrateAll({ COURSE_SESSIONS: { [k]: full[k] } }); A.draftBase(k, full[k]); C[k] = goi ? A.draftJoin(goi, full[k]) : full[k]; /* bản nháp chỉ giữ buổi đã sửa: ghép với nội dung thật (content.js) */ } });
    state = 'ok'; done();
    const h = (location.hash || '').split('?')[0], m = h.match(/^#\/khoa-hoc\/([\w-]+)/);
    if (m && m[1] !== A.MAIN_COURSE && A.rerenderView && !document.querySelector('.ss-wait')) A.rerenderView();
  };
  A.sessionsLoad = () => {
    if (state !== 'idle' || !window.ITTS_LAZY) return;
    state = 'loading';
    const s = document.createElement('script');
    s.src = window.ITTS_LAZY; s.async = true;
    s.onerror = () => { state = 'idle'; s.remove(); const w = waits; waits = []; A._ssFail = w.length > 0; /* lượt tải ngầm lỗi khi không ai chờ thì không đặt cờ, kẻo nút Thử lại phải bấm hai lần */ w.filter((f) => f.reroute).forEach((f) => f()); if (w.some((f) => !f.reroute) && A.toast) A.toast((A.UI_TEXT || {}).lessonLoadFail || 'Chưa tải được bài học. Kiểm tra mạng rồi thử lại.'); };
    document.head.appendChild(s);
  };
  /* Chạy f khi đã có đủ nội dung (tải ngay nếu chưa tải) */
  A.sessionsThen = (f) => { if (A.sessionsFull()) f(); else { waits.push(f); A.sessionsLoad(); } };
  /* null = đã có nội dung của khóa; còn lại trả về HTML màn chờ và vẽ lại trang khi nội dung tới */
  A.sessionsWait = (cid) => {
    if (A.sessionsFull(cid)) return null;
    const T = A.UI_TEXT || {}, fail = A._ssFail;
    A._ssFail = false;
    if (!fail) { const f = () => A.reroute && A.reroute(); f.reroute = 1; waits.push(f); A.sessionsLoad(); }
    const esc = A.esc || ((x) => x);
    return `<section class="card empty ss-wait" aria-busy="${!fail}">${A.cam ? A.cam(fail ? 'sad' : 'think', 72) : ''}<p class="muted">${esc(fail ? (T.lessonLoadFail || 'Chưa tải được bài học. Kiểm tra mạng rồi thử lại.') : (T.lessonLoading || 'Đang mở bài học…'))}</p>${fail ? `<button type="button" class="btn b-r" onclick="App.reroute()">${esc(T.lessonLoadRetry || 'Thử lại')}</button>` : ''}</section>`;
  };
  /* Tải ngầm sau khi trang đầu đã vẽ xong, để vào học không phải chờ */
  if (state === 'idle') {
    const go = () => setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(A.sessionsLoad, { timeout: 3000 }) : A.sessionsLoad()), 300);
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
  }
})(window.App);
