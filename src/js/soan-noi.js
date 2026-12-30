/* =========================================================
   Soạn bài trước khi nói (A.sn, 22/12/2026): chỗ viết nằm ngay trên thanh ghi âm của mọi câu Nói tự luyện.
   Dùng ở: Luyện nói, Tả tranh trong buổi học (next/man/bai-hoc/), phần Nói ở Luyện tập không bấm giờ và đề Tổng hợp (next/man/luyen-tap/MotDe.tsx).
   Không dùng ở: Thi thử, Luyện tập có Bộ đếm (giữ như đi thi), Đọc đoạn văn / Đọc to / Shadowing (đã có sẵn chữ để đọc).
   Đặc tả cho dev OLMS: docs/13-soan-bai-truoc-khi-noi.md.

   Trạng thái: thu gọn (một dòng) · đang soạn · đang nói (chỉ đọc, ẩn / hiện được) · đã xong (thu gọn, để so với bài mẫu).
   Lưu: store.spk[mã] = chữ; mã = nơi làm + băm của câu hỏi, nên buổi học thêm bớt câu thì bài soạn vẫn đi đúng câu.
   ========================================================= */
(function (A) {
  const T = (k, v) => A.uiTx(k, v), esc = A.esc, MAX = 4000;
  const VN = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
  const hash = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return h.toString(36); };
  const bag = () => { const S = A.store.get(); return (S.spk = S.spk && typeof S.spk === 'object' ? S.spk : {}); };
  const lines = (h) => (h || []).map((x) => String(x || '').trim()).filter(Boolean);
  /* Ý gợi ý tiếng Việt là lời nhắc, không phải câu để đọc: chèn thành "Ý: " và không tính vào số từ */
  const cue = (h) => (VN.test(h) ? h.replace(/\s*[:.…]+$/, '') + ':' : h.replace(/[\s,]*(…|\.{3})$/, ''));
  const strip = (t, hints, all) => { const C = lines(hints).filter((h) => all || VN.test(h)).map(cue); return String(t || '').split('\n').map((l) => { const c = C.find((x) => l.trimStart().startsWith(x)); return c ? l.trimStart().slice(c.length) : l; }).join('\n'); };
  const wpm = () => Math.max(40, +A.rule('spkWpm') || 110);
  let hide = false, timer = null, was = '', shut = {}; /* shut: câu học viên vừa bấm Thu gọn */
  const flush = () => { if (timer) { clearTimeout(timer); timer = null; A.store.save(); } };
  window.addEventListener('pagehide', flush);

  const sn = A.sn = {
    on: () => A.rule('spkDraft') !== false,
    key: (where, q, pics) => where + ':' + hash(String(q || '') + (pics || []).join('|')),
    text: (key) => bag()[key] || '',
    flush,
    /* Số từ cần viết để coi là đã làm bằng cách viết: khoảng 40% số từ nói hết giờ, từ 8 tới 60 từ */
    need: (lim) => Math.max(8, Math.min(60, Math.round((lim || 30) / 60 * wpm() * 0.4))),
    enough: (o) => sn.on() && A.words(strip(sn.text(o.key), o.hints, true)) >= sn.need(o.lim),
    count(o) {
      const n = A.words(strip(sn.text(o.key), o.hints)), s = Math.round(n / wpm() * 60);
      if (!n || !A.words(strip(sn.text(o.key), o.hints, true))) return T('snFree');
      const more = o.gate ? sn.need(o.lim) - A.words(strip(sn.text(o.key), o.hints, true)) : 0; /* gate: phải viết đủ mới bấm Xong được */
      return T(s > o.lim * 1.15 ? 'snLong' : 'snCount', { n, phut: A.fmt(s), gioihan: A.fmt(o.lim) }) + (more > 0 ? '. ' + T('snMore', { n: more }) : '');
    },
    /* o = { key, lim, hints, run: đang ghi âm, done: đã xong } */
    html(o) {
      if (!sn.on()) return '';
      const t = sn.text(o.key), has = !!t.trim();
      if (!o.done) { const r = o.run ? o.key : ''; if (r && r !== was) { hide = false; if (has) sn._run = 1; } was = r; } /* vừa bấm nói: luôn hiện bài soạn và đưa vào giữa màn */
      const read = (x) => `<div class="sn-read max-h-[40vh] overflow-auto text-19 leading-[1.65] wrap-anywhere [&_p]:mx-0 [&_p]:mt-0 [&_p]:mb-1.5 [&_small]:text-14 [&_small]:text-ink2 [&_small]:mr-1" lang="en" tabindex="0">${x.split('\n').map((l) => { const c = lines(o.hints).map(cue).find((h) => VN.test(h) && l.trimStart().startsWith(h)); return `<p>${c ? `<small>${esc(c)}</small>${esc(l.trimStart().slice(c.length))}` : esc(l) || '&nbsp;'}</p>`; }).join('')}</div>`;
      if (o.done) return has ? `<details class="sn sn-done"${o.open ? ' open' : ''}><summary>${A.icon.pen(18)}<b>${esc(T('snMine'))}</b>${A.icon.next(18)}</summary>${read(t)}</details>` : '';
      if (o.run) return has ? `<section class="sn sn-run scroll-mt-19 max-900:scroll-mt-35"><div class="sn-h flex items-center gap-2 flex-wrap mb-2.5"><b>${esc(T('snMine'))}</b><button type="button" class="btn btn-sm b-o" data-sn="hide" aria-expanded="${!hide}">${esc(T(hide ? 'snShow' : 'snHide'))}</button></div>${hide ? '' : read(t)}</section>` : '';
      if (!has && !sn.opened(o.key) || shut[o.key]) return `<button type="button" class="sn sn-row flex items-center gap-3 min-h-14 cursor-pointer text-ink can-hover:hover:bg-soft [&>span]:flex-1 [&>span]:min-w-0 [&>span]:grid [&>span]:gap-0.5 [&_b]:text-16 [&_svg]:flex-none [&_svg]:text-ink2" data-sn="open" aria-expanded="false">${A.icon.pen(18)}<span><b>${esc(T(has ? 'snMine' : 'snOpen'))}</b><small>${esc(has ? t.trim().split('\n')[0] : T('snOpenX'))}</small></span>${A.icon.next(18)}</button>`;
      const left = lines(o.hints).filter((h) => !t.includes(cue(h)));
      return `<section class="sn"><div class="sn-h flex items-center gap-2 flex-wrap mb-2.5"><label for="sn-t"><b>${esc(T('snTitle'))}</b></label>${left.length && left.length === lines(o.hints).length ? `<button type="button" class="btn btn-sm b-o" data-sn="hints">${A.icon.plus(16)} ${esc(T('snHints'))}</button>` : ''}<button type="button" class="btn btn-sm b-o" data-sn="shut" aria-expanded="true">${esc(T('snShut'))}</button></div>
        <textarea id="sn-t" class="write sn-t" maxlength="${MAX}" placeholder="${esc(T('snPh'))}" autocapitalize="sentences">${esc(t)}</textarea>
        <p class="sn-n" id="sn-n" aria-live="off">${esc(sn.count(o))}</p></section>`;
    },
    opened: (key) => !!sn._open && sn._open === key,
    set(key, v) { const B = bag(); if (v.trim()) B[key] = v.slice(0, MAX); else delete B[key]; clearTimeout(timer); timer = setTimeout(flush, 400); },
    /* Nút trong khối: trả true nếu đã xử lý (nơi gọi vẽ lại rồi gọi sn.after) */
    click(d, o) {
      if (!d.sn) return false;
      if (d.sn === 'open') { sn._open = o.key; delete shut[o.key]; sn._focus = 1; }
      else if (d.sn === 'shut') { sn._open = null; if (sn.text(o.key).trim()) shut[o.key] = 1; sn._focus = 2; }
      else if (d.sn === 'hide') { hide = !hide; sn._focus = 3; }
      else if (d.sn === 'hints') { const t = sn.text(o.key).trimEnd(); sn._open = o.key; sn.set(o.key, (t ? t + '\n' : '') + lines(o.hints).map((h) => cue(h) + ' ').join('\n')); sn._focus = 1; }
      flush(); return true;
    },
    /* Gõ chữ: lưu, đếm từ, ô tự cao theo chữ */
    input(t, o) { if (t.id !== 'sn-t') return false; sn._open = o.key; sn.set(o.key, t.value); const n = document.getElementById('sn-n'); if (n) n.textContent = sn.count(o); sn.fit(t); return true; },
    fit(t) { if (!t) return; t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight + 4, Math.round(innerHeight * 0.5)) + 'px'; },
    after(root) {
      const t = root.querySelector('#sn-t'); sn.fit(t);
      if (sn._run) { sn._run = 0; const e = root.querySelector('.sn-run'), r = root.querySelector('.rec,.kd-noi'); if (e && r && (e.getBoundingClientRect().top < parseFloat(getComputedStyle(e).scrollMarginTop) || r.getBoundingClientRect().bottom > innerHeight - 8)) e.scrollIntoView({ block: 'start' }); }
      const f = sn._focus; sn._focus = 0; if (!f) return;
      const e = f === 1 ? t : root.querySelector(f === 2 ? '[data-sn=open]' : '[data-sn=hide]'); if (!e) return;
      e.focus({ preventScroll: true }); if (f === 1) { const end = (t.value.split('\n')[0] || '').length; t.setSelectionRange(end, end); t.scrollIntoView({ block: 'nearest' }); }
    }
  };

  /* Link mở thẳng một câu để gửi người khác xem, không cần đăng nhập, không cần mua: #/cau-mau. Câu nào: admin › Cài đặt học (RULES.demoQ = "mã buổi:phần:câu").
     Tiến độ của câu mẫu chỉ nằm trong lượt mở này, không ghi vào tiến độ thật của người xem. */
  A.demoQ = () => { const m = String(A.rule('demoQ') || '').trim().match(/^([\w-]+):(\d+):(\d+)$/); return m ? { sid: m[1], pi: m[2] - 1, qi: m[3] - 1 } : null; };
  A.views = A.views || {};
  A.views.demoQ = () => {
    const D = A.demoQ(); if (!D) return null;
    const S = A.findSession(D.sid), P = S && S.parts[D.pi]; if (!P || !P.pages[D.qi]) return null;
    const st = A.store, real = st.lesson, back = st.get().lastLesson, L = { part: D.pi, parts: {}, self: {} };
    L.parts[D.pi] = { qi: D.qi, res: {}, streak: 0, best: 0, done: false };
    const own = (id) => (id === D.sid ? L : real(id));
    const md = st.markDay, pace = A.pace;
    /* Chỉ mở đúng phần có câu mẫu: sang phần khác thì màn học (toiPhan) chuyển về địa chỉ thật, có màn khóa như thường */
    const on = () => { A._demoSid = D.sid; A._demoPi = D.pi; st.lesson = own; st.markDay = () => {}; A.pace = null; }, off = () => { A._demoSid = null; st.lesson = real; st.markDay = md; A.pace = pace; };
    let v; on(); try { v = A.views.lesson(D.sid, D.pi); } finally { off(); }
    const mount = v.mount, un = v.unmount;
    v.path = () => '#/cau-mau';
    v.mount = (el) => { on(); mount(el); st.get().lastLesson = back; st.save(); };
    v.unmount = () => { un(); off(); };
    return v;
  };
})(window.App);
