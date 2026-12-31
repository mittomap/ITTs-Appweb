/* Nút "Phản ánh": học viên báo lỗi gắn với đúng bài, câu hoặc hoạt động.
   Gửi lên máy chủ (hoi.gs, action mentor_hoi_rpadd) kèm tên, số điện thoại của tài khoản; quản trị đọc chung mọi máy ở Phản ánh của học viên.
   Máy này giữ một bản (localStorage 'itts-reports'; srv = máy chủ đã nhận). Chưa gửi được thì mời gửi qua Zalo như trước. */
(function (A) {
  const KEY = 'itts-reports';
  const FLAG = (s = 15) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>`;
  A.REPORT_REASONS = ['Đáp án chưa đúng', 'Lỗi chính tả, ngữ pháp', 'Giải thích chưa rõ', 'Âm thanh, lời đọc có lỗi', 'Hiển thị bị lỗi', 'Khác'];
  A.reports = () => A.userBag.all(KEY); /* admin: gộp mọi tài khoản (auth.js) */
  const save = (list) => { try { A.userBag.save(KEY, list, 300); } catch (e) { /* bộ nhớ đầy */ } };
  A.saveReports = save;

  /* where: nhãn cho người đọc; key + path: vị trí nội dung để trang quản trị mở đúng chỗ; ask: cho nhập số câu */
  /* Khách (chưa đăng nhập): không hiện Phản ánh, Hỏi Mentor câu này trên bài (anh 18/12/2026: thứ không cần thì ẩn) */
  A.reportBtn = (o, cls) => A.auth && (A.auth.guest || A.auth.trial) ? '' : `<button type="button" class="rp-btn${cls ? ' ' + cls : ''}" data-report='${A.esc(JSON.stringify(o))}' aria-label="Phản ánh lỗi: ${A.esc(o.where)}" title="Phản ánh lỗi nội dung">${FLAG()}<span>Phản ánh</span></button>`;

  /* Nút "Hỏi Mentor câu này" (thay nút Hỏi giáo viên cũ): nút phụ kiểu chữ trầm (b-q, không nền, không viền), line icon bong bóng chat. Từ 16/12/2026 không dùng màu nhấn vì nút lặp ở mọi câu và tranh chỗ với việc chính (docs/10 mục 8); đứng cạnh Phản ánh trên câu hỏi.
     Chữ trên nút sửa trong admin (Khung giờ & phòng Mentor › Chữ trên nút hỏi trong bài học). attrs: thuộc tính data-* để màn hình tự xử lý bấm */
  A.askBtn = (attrs, cls) => { if (A.auth && A.auth.guest) return ''; const t = ((A.mq && A.mq.cfg()) || A.MENTOR_ROOM || {}).qBtn || 'Hỏi Mentor câu này'; return `<button type="button" class="btn btn-sm b-q ask-btn${cls ? ' ' + cls : ''}" ${attrs} data-tour-at="ask-mentor" aria-label="${A.esc(t)}">${A.icon.chat(15)}<span class="ask-l">${A.esc(t)}</span><span class="ask-s" aria-hidden="true">${A.esc(A.mq ? A.mq.tx('qBtnS') : 'Hỏi Mentor')}</span></button>`; };

  /* Nút Hỏi Mentor câu này mang sẵn ngữ cảnh (JSON trong data-mqask): Luyện tập, Luyện nhanh, màn xem lại Thi thử.
     Bấm thì mở hộp A.mentorAsk (src/js/views/mentor.js). L: chữ cái đáp án theo số thứ tự. */
  A.askCtx = (o, cls) => A.askBtn(`data-mqask='${A.esc(JSON.stringify(o))}'`, cls);
  A.optTxt = (opts, i) => (opts && i != null && i !== '' && opts[i] != null ? 'ABCD'[i] + '. ' + opts[i] : '');
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-mqask]'); if (!b || !A.mentorAsk) return; e.preventDefault(); e.stopPropagation(); let o = {}; try { o = JSON.parse(b.dataset.mqask); } catch (x) { /* bỏ qua */ } A.mentorAsk(o); }, true);

  /* Nháp phản ánh theo vị trí: lỡ đóng hộp thoại hay tải lại trang, mở lại đúng chỗ đó vẫn còn chữ đã gõ */
  const DK = 'itts-report-draft';
  const drafts = () => { try { return JSON.parse(localStorage.getItem(DK) || '{}') || {}; } catch (e) { return {}; } };
  const setDraft = (k, v) => { const d = drafts(); if (v && (v.text || v.q || v.reason)) d[k] = v; else delete d[k]; try { localStorage.setItem(DK, JSON.stringify(d)); } catch (e) { /* đầy */ } };
  let curKey = '';
  function open(o) {
    curKey = o.where + '|' + (o.link || A.loc.hash);
    const dr = drafts()[curKey] || {};
    last = { reason: dr.reason || 0, q: dr.q || '', text: dr.text || '' };
    const reasons = A.REPORT_REASONS.map((r, i) => `<label class="rp-r inline-flex cursor-pointer [&_input]:absolute [&_input]:opacity-0 [&_input]:w-0.25 [&_input]:h-0.25"><input type="radio" name="rp-r" value="${i}" ${i === (last.reason || 0) ? 'checked' : ''}><span>${A.esc(r)}</span></label>`).join('');
    A.dialog({
      cls: 'dlg-sm dlg-rp', title: 'Phản ánh lỗi nội dung',
      html: `<p class="muted rp-where">${FLAG(14)} ${A.esc(o.where)}</p>
        <fieldset class="rp-rs [border:0] mx-0 mt-0 mb-3 p-0 flex flex-wrap gap-2 [&_legend]:font-semibold [&_legend]:text-14 [&_legend]:mb-2 [&_legend]:p-0"><legend>Bạn muốn phản hồi nội dung gì?</legend>${reasons}</fieldset>
        ${o.ask ? `<label class="rp-f flex flex-col items-stretch self-stretch w-full gap-1.5 mb-2.5 text-14 font-semibold text-left [&_input]:max-w-35"><span>Câu số (nếu có)</span><input id="rp-q" inputmode="numeric" maxlength="6" autocomplete="off" value="${A.esc(last.q || '')}"></label>` : ''}
        <label class="rp-f flex flex-col items-stretch self-stretch w-full gap-1.5 mb-2.5 text-14 font-semibold text-left [&_input]:max-w-35"><span>Mô tả thêm (không bắt buộc)</span><textarea id="rp-t" rows="3" maxlength="600" placeholder="Ví dụ: đáp án đúng phải là C vì…">${A.esc(last.text || '')}</textarea></label>
        <p class="rp-note text-[12.5px] text-faint text-left">${A.esc(A.uiTx(A.zaloNum() ? 'rpNote' : 'rpNoteLocal'))}</p>`,
      ok: A.zaloNum() ? A.icon.zalo(18) + ' ' + A.esc(A.uiTx('rpSend')) : 'Lưu phản ánh', cancel: 'Hủy'
    }).then((ok) => {
      if (!ok) return;
      /* hộp thoại đã đóng: dùng giá trị đã ghi lại trong lúc mở */
      const v = last;
      /* Vị trí trong trình soạn (#/soan/...) của trang đang xem, để admin bấm "Sửa câu này" là mở đúng hoạt động / kỹ năng */
      let edAt = null; try { const cv = A.curView && A.curView(); edAt = cv && cv.edit ? cv.edit() : null; } catch (e) { edAt = null; }
      const list = A.reports(), me = (A.auth && A.auth.user && A.auth.user()) || {}, rec = { id: 'r' + Date.now().toString(36), at: Date.now(), where: o.where, key: o.key || null, path: o.path || null, link: o.link || A.loc.hash, reason: A.REPORT_REASONS[v.reason] || A.REPORT_REASONS[0], q: v.q || o.q || '', text: v.text || '', status: 'new', ed: edAt, name: me.name || '', phone: me.phone || '' };
      list.push(rec); save(list); setDraft(curKey, null);
      const viaZalo = () => { if (A.zaloNum()) A.zaloGo(A.uiTx('rpTopic'), [A.uiTx('rpZaloAt', { cho: String(o.where).replace(/\s*·\s*/g, ', ') + (v.q ? ', câu ' + v.q : '') }), v.reason === A.REPORT_REASONS.length - 1 && v.text ? '' : '+' + A.lowF(A.REPORT_REASONS[v.reason] || A.REPORT_REASONS[0]), v.text || ''], '', { title: A.uiTx('rpTitle'), ask: A.uiTx('rpIntro'), end: A.uiTx('rpZaloEnd'), closed: () => A.toast(A.uiTx('rpSaved')) }); else A.toast(A.uiTx('rpSaved')); };
      const u = !(A.auth && A.auth.sample) && A.hw && A.hw.api ? A.hw.api() : ''; if (!u) return viaZalo(); /* tài khoản mẫu: không gửi lên máy chủ */
      fetch(u, { method: 'POST', body: new URLSearchParams({ action: 'mentor_hoi_rpadd', o: JSON.stringify(rec) }), signal: window.AbortSignal && AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined }).then((r) => r.json()).then((r) => { if (!r || !r.ok) return viaZalo(); const L = A.reports(), x = L.find((y) => y.id === rec.id); if (x) { x.srv = 1; save(L); } A.toast(A.uiTx('rpSent'), 'ok'); }).catch(viaZalo);
    });
  }
  /* Ghi lại lựa chọn trong lúc hộp thoại còn mở */
  let last = {};
  document.addEventListener('input', (e) => { if (!e.target.closest || !e.target.closest('.dlg-rp')) return; grab(); }, true);
  document.addEventListener('change', (e) => { if (!e.target.closest || !e.target.closest('.dlg-rp')) return; grab(); }, true);
  function grab() { const r = document.querySelector('.dlg-rp input[name=rp-r]:checked'), q = document.getElementById('rp-q'), t = document.getElementById('rp-t'); last = { reason: r ? +r.value : 0, q: q ? q.value.trim() : '', text: t ? t.value.trim() : '' }; setDraft(curKey, last); }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-report]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    let o = {}; try { o = JSON.parse(b.dataset.report); } catch (x) { return; }
    open(o);
  }, true);
})(window.App);
