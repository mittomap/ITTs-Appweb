/* Chế độ xem trước trong trình soạn nội dung (admin): app chạy trong khung với ?pv=1.
   - Tiến độ, bài làm dở... chỉ giữ trong bộ nhớ, không đụng tiến độ thật của học viên trên máy này.
   - Nhận nội dung đang soạn và vị trí cần mở (buổi/phần/hoạt động, đề/câu) qua postMessage từ trang quản trị cùng nguồn. */
(function () {
  if (!/[?&]pv=1\b/.test(location.search)) return;
  window.ITTS_PV = true;
  var mem = {}, P = Storage.prototype, g = P.getItem, s = P.setItem, r = P.removeItem;
  var pass = function (k) { return /^itts-admin/.test(k); };
  P.getItem = function (k) { return pass(k) ? g.call(this, k) : (Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null); };
  P.setItem = function (k, v) { if (pass(k)) return s.call(this, k, v); mem[k] = String(v); };
  P.removeItem = function (k) { if (pass(k)) return r.call(this, k); delete mem[k]; };
  document.documentElement.classList.add('itts-pv');
  window.addEventListener('message', function (e) {
    if (e.origin !== location.origin) return;
    var m = e.data, A = window.App;
    if (!m || m.type !== 'itts-pv' || !A || !A.reroute) return;
    if (m.keys) A.applyContent(m.keys);
    var go = m.go || {}, st = A.store.get();
    st.unlockAll = true;
    A.PV = go;
    if (go.lesson) {
      var L = A.store.lesson(go.lesson.sid), ps = {}; ps[go.lesson.pi] = { qi: go.lesson.gi || 0, res: {}, hearts: 5, streak: 0, best: 0, xp: 0, done: false };
      L.part = go.lesson.pi; L.parts = ps; L.redoN = 0;
    }
    if (go.mock) delete mem['itts-mock-' + go.mock.id];
    if (go.exam) { delete mem['itts-exam-' + go.exam]; delete mem['itts-exam-' + go.exam + '-l']; }
    if (go.hash && location.hash !== go.hash) history.replaceState(null, '', go.hash);
    A.reroute();
    if (go.scroll) setTimeout(function () { var el = document.querySelectorAll(go.scroll.sel)[go.scroll.i || 0]; if (el) el.scrollIntoView({ block: 'center' }); }, 60);
    else window.scrollTo(0, 0);
  });
})();
