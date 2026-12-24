/* Liên kết hai chiều trang app ↔ trình soạn (dùng cho khung xem trước ?pv=1 và ngăn "Sửa trang này" khi bật Sửa trực tiếp):
   - trình soạn gửi chữ của ô đang sửa → tô sáng chỗ hiện chữ đó trên trang và cuộn tới;
   - bấm vào trang → gửi chữ chỗ vừa bấm (itts-pv-click) để trình soạn mở đúng ô;
   - người thử tự chuyển hoạt động / phần / đề → báo vị trí mới (itts-pv-at) để trình soạn đi theo. */
window.ITTS_LINK = function (post) {
  var norm = function (t) { return String(t || '').toLowerCase().replace(/[*_`]+/g, ' ').replace(/\s+/g, ' ').trim(); };
  var key = function (t) { var x = norm(String(t || '').split('\n').filter(function (l) { return l.trim(); })[0] || ''); return x.length > 70 ? x.slice(0, 70) : x; };
  var L = { text: '', on: true }, userAt = 0, lastAt = null;
  if (!document.getElementById('itts-link-css')) { var css = document.createElement('style'); css.id = 'itts-link-css'; css.textContent = '.itts-pv-hl{outline:3px solid #2563EB!important;outline-offset:3px;border-radius:6px;background-color:rgba(37,99,235,.08)!important}'; document.head.appendChild(css); }
  function findEl(t) {
    var n = key(t); if (n.length < 2) return null;
    var best = null, bl = 1e9, all = document.querySelectorAll('#app *');
    for (var i = 0; i < all.length; i++) {
      var el = all[i]; if (el.closest('svg, script, style, #adm-drawer, #adm-fab')) continue;
      var tx = norm(el.textContent); if (tx.length < n.length || tx.indexOf(n) < 0) continue;
      if (!el.getClientRects().length) continue;
      if (tx.length < bl) { best = el; bl = tx.length; }
    }
    return best;
  }
  L.hl = function (scroll) {
    document.querySelectorAll('.itts-pv-hl').forEach(function (x) { x.classList.remove('itts-pv-hl'); });
    var el = L.on && L.text && findEl(L.text); if (!el) return false;
    el.classList.add('itts-pv-hl');
    if (scroll) { var r = el.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 40) window.scrollTo({ top: Math.max(0, scrollY + r.top - innerHeight / 2 + Math.min(r.height, innerHeight * 0.6) / 2), behavior: 'smooth' }); }
    return true;
  };
  L.reset = function () { lastAt = null; };
  ['pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, function () { userAt = Date.now(); }, true); });
  document.addEventListener('click', function (e) {
    var t = e.target; if (!L.on || !t || !t.closest || !t.closest('#app') || t.closest('input, textarea, select, [contenteditable], #adm-fab, #adm-drawer, .adm-menu')) return;
    var texts = [], el = t;
    for (var i = 0; el && el.id !== 'app' && i < 6; i++, el = el.parentElement) { var x = (el.textContent || '').replace(/\u00a0/g, ' ').trim(); if (x && x.length <= 400 && texts.indexOf(x) < 0) texts.push(x); }
    if (texts.length) post({ type: 'itts-pv-click', texts: texts });
  }, true);
  setInterval(function () {
    if (!L.on) return;
    var A = window.App, v = A && A.curView && A.curView(), h = null;
    try { h = v && v.edit ? v.edit() : null; } catch (e) { h = null; }
    if (h && h !== lastAt) { var user = Date.now() - userAt < 1500 && lastAt !== null; lastAt = h; post({ type: 'itts-pv-at', hash: h, user: user }); }
  }, 400);
  return L;
};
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
  var LK = window.ITTS_LINK(function (m) { try { if (parent !== window) parent.postMessage(m, location.origin); } catch (e) { /* bỏ qua */ } });
  window.addEventListener('message', function (e) {
    if (e.origin !== location.origin) return;
    var m = e.data, A = window.App;
    if (m && m.type === 'itts-pv-hl') { LK.text = m.text || ''; LK.hl(true); return; }
    if (!m || m.type !== 'itts-pv' || !A || !A.reroute) return;
    if (m.hl !== undefined) LK.text = m.hl || '';
    if (m.keys) A.applyContent(m.keys);
    var go = m.go || {}, st = A.store.get();
    st.unlockAll = true;
    A.PV = go;
    if (go.lesson) {
      var L = A.store.lesson(go.lesson.sid), ps = {}; ps[go.lesson.pi] = { qi: go.lesson.gi || 0, res: {}, hearts: 5, streak: 0, best: 0, xp: 0, done: false };
      L.part = go.lesson.pi; L.parts = ps; L.redoN = 0; delete L.tv; /* video tương tác: sửa bài xong thử lại từ đầu */
    }
    if (go.mock) delete mem['itts-mock-' + go.mock.id];
    if (go.exam) { delete mem['itts-exam-' + go.exam]; delete mem['itts-exam-' + go.exam + '-l']; if (st.mix) delete st.mix[go.exam]; }
    if (go.hash && A.loc.hash !== go.hash) history.replaceState(null, '', go.hash);
    A.reroute();
    LK.reset();
    setTimeout(function () {
      if (LK.hl(true)) return;
      if (go.scroll) { var el = document.querySelectorAll(go.scroll.sel)[go.scroll.i || 0]; if (el) el.scrollIntoView({ block: 'center' }); }
      else window.scrollTo(0, 0);
    }, 60);
  });
})();
