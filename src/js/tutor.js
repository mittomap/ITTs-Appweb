/* Bạn đồng hành nổi góc dưới bên phải: "Cần Tutor? nhắn mình nha!" */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const { esc, store } = A;
  const KEY = 'itts-tutor-bubble', DRAFT = 'itts-tutor-draft'; /* nháp câu hỏi: đóng khung hay tải lại trang vẫn còn */
  const el = document.createElement('div');
  el.className = 'tutor-fab';
  document.body.appendChild(el);
  let open = false, bub = null, lastShow = 0, tq = null;
  const newLine = () => { bub = A.bubbleLine ? A.bubbleLine() : { text: A.lineText('tutor', 0) }; lastShow = Date.now(); };
  const bubbleHidden = () => sessionStorage.getItem(KEY) === '0';
  function draw() {
    const msgs = (store.get().tutorMsgs || []).slice(-3);
    el.innerHTML = `
      ${open ? `<section class="tutor-pop" role="dialog" aria-label="Nhắn cho Tutor">
        <div class="tp-h"><b>Nhắn cho Tutor</b><button class="tp-x" data-t="close" aria-label="Đóng">×</button></div>
        <p class="muted">Bạn đang vướng ở đâu? Ghi câu hỏi, Tutor sẽ xem và trả lời trong buổi học kèm.</p>
        ${msgs.length ? `<ul class="tp-list">${msgs.map((m) => `<li>${esc(m.text)}<small>${esc(m.when)}</small></li>`).join('')}</ul>` : ''}
        <textarea id="tp-msg" rows="3" placeholder="Ví dụ: Em chưa hiểu khi nào dùng hiện tại tiếp diễn...">${esc(localStorage.getItem(DRAFT) || '')}</textarea>
        <button class="btn b-r btn-sm" data-t="send">Gửi câu hỏi</button>
      </section>` : (bubbleHidden() ? '' : `<div class="tutor-bubble"><button class="tb-txt" data-t="open">${esc((bub || {}).text || A.lineText('tutor', 0))}</button><button class="tp-x" data-t="hide" aria-label="Ẩn lời nhắn">×</button></div>`)}
      <button class="tutor-cam" data-t="toggle" data-tour-at="tutor" aria-label="Cần Tutor? Nhắn cho Tutor" aria-expanded="${open}">${A.cam('hi', 64)}</button>`;
    if (open) setTimeout(() => { const t = document.getElementById('tp-msg'); if (t) t.focus(); }, 0);
  }
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    const t = b.dataset.t;
    if (t === 'toggle') open = !open;
    else if (t === 'open') open = true;
    else if (t === 'close') open = false;
    else if (t === 'hide') sessionStorage.setItem(KEY, '0');
    else if (t === 'send') {
      const box = document.getElementById('tp-msg'), text = (box.value || '').trim();
      if (!text) { box.focus(); return; }
      const s = store.get(); s.tutorMsgs = s.tutorMsgs || [];
      s.tutorMsgs.push({ text, when: new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }), route: location.hash });
      store.save(); localStorage.removeItem(DRAFT); A.toast('Đã lưu câu hỏi cho Tutor');
    }
    draw();
  });
  el.addEventListener('input', (e) => { if (e.target.id === 'tp-msg') { const v = e.target.value; if (v.trim()) localStorage.setItem(DRAFT, v); else localStorage.removeItem(DRAFT); } });
  window.addEventListener('tutor:open', (e) => { open = true; draw(); const t = document.getElementById('tp-msg'); if (t && e.detail) { t.value = e.detail; localStorage.setItem(DRAFT, e.detail); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { open = false; draw(); } });
  const sync = () => el.classList.toggle('in-lesson', ['lesson', 'exam', 'mockTest'].includes(A.routeArea(location.hash)));
  window.addEventListener('hashchange', sync);
  /* Hiện bong bóng vài giây rồi thu lại để không che nội dung; rê chuột vào bé để xem lại.
     Đổi câu khi có sự kiện, hoặc khi đã hơn 90 giây kể từ câu trước. */
  const show = (ms, ev) => { el.classList.remove('quiet'); el.classList.toggle('ev', !!ev); clearTimeout(tq); tq = setTimeout(() => (el.classList.add("quiet"), el.classList.remove("ev")), ms); };
  window.addEventListener('hashchange', () => {
    const pending = !!sessionStorage.getItem('itts-bub-ev');
    if (open || (!pending && Date.now() - lastShow < 90000)) return;
    newLine(); draw(); show(7000, bub && bub.ev);
  });
  window.addEventListener('buddy:event', () => { if (open || bubbleHidden()) return; newLine(); draw(); show(5000, true); });
  window.addEventListener('buddy:change', () => { if (open) return; newLine(); draw(); });
  sync(); newLine(); draw(); show(9000);
})(window.App);
