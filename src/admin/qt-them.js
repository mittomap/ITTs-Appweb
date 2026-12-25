/* =========================================================
   Trình soạn cho các dạng câu hỏi thêm theo OLMS (src/js/qt-them.js): mẫu trống, form, tự tính trường phụ.
   studio.js gọi A.qxStudio(X) một lần, X là bộ ô nhập của trình soạn. Nạp trước studio.js trong admin.html.
   ========================================================= */
(function (A) {
  A.qxStudio = function (X) {
    const { gv, sv, J } = X;
    const tpl = {
      tn: () => ({ kind: 'tn', instr: 'Đọc bài rồi chọn True, False hoặc Not Given.', p: 'Mệnh đề này đúng, sai hay không có thông tin?', s: '', set: 'tf', a: -1, ex: '' }),
      lm: () => ({ kind: 'lm', instr: 'Chọn mục A, B, C phù hợp với từng câu.', p: '', list: ['', '', ''], items: [['', -1], ['', -1]], ex: '' }),
      tb: () => ({ kind: 'tb', instr: 'Điền vào chỗ trống trong bảng.', p: 'Hoàn thành bảng', look: 'table', title: '', head: ['', ''], rows: [['', '']], blanks: [], ex: '' }),
      lb: () => ({ kind: 'lb', instr: 'Nhìn hình rồi điền tên cho từng số.', p: 'Điền nhãn trên hình', pic: '', pins: [], dist: [], ex: '' }),
      seq: () => ({ kind: 'seq', instr: 'Bấm các câu theo đúng trình tự để thành đoạn văn.', p: 'Sắp xếp các câu thành đoạn văn hợp lý', first: '', items: ['', '', ''], ex: '' }),
      mw: () => ({ kind: 'mw', instr: 'Viết câu trả lời vào từng ô.', p: '', sit: '', boxes: [['', '', 30, 40, '']], checks: ['Trả lời đúng câu hỏi', 'Đủ số từ yêu cầu'] }),
      pic: () => ({ kind: 'pic', instr: 'Nhìn tranh, chuẩn bị rồi nói.', p: 'Tả bức tranh', pics: [''], q: 'Describe this picture.', prep: 0, lim: 45, checks: ['Có câu tổng quan mở đầu', 'Nói đủ thời gian'], sample: '' }),
      rd: () => ({ kind: 'rd', instr: 'Đọc thầm trước, rồi đọc to cả đoạn.', p: 'Đọc to đoạn văn', s: '', prep: 45, lim: 45, checks: ['Đọc rõ âm cuối', 'Ngắt nghỉ đúng dấu câu'], ex: '' })
    };
    /* Chọn tranh có sẵn trong app hoặc dán đường dẫn ảnh */
    /* Bảng: đáp án đi theo số trong {{n}} (xóa, kéo dòng, chèn chỗ trống không làm lệch), xong đánh số lại 1, 2, 3...
       Đang gõ dở thì chưa đụng tới, rời ô mới xếp lại */
    let typing = false;
    function blanksFollow(pg) {
      const old = Array.isArray(pg.blanks) ? pg.blanks : [], used = new Set(), out = [];
      pg.rows = (pg.rows || []).map((r) => r.map((c) => String(c == null ? '' : c).replace(/\{\{([^}]*)\}\}/g, (m, k) => { const n = +(String(k).match(/\d+/) || [0])[0] - 1; out.push(n >= 0 && old[n] && !used.has(n) ? old[n] : ['', [], []]); used.add(n); return '{{' + out.length + '}}'; })));
      pg.blanks = out;
    }
    /* Một mục đổi chỗ (to < 0: vừa xóa) trong danh sách dùng chung: câu đang trỏ tới mục đó đi theo */
    function moved(p, from, to) {
      if (p[p.length - 1] !== 'list') return; const pg = gv(p.slice(0, -1)); if (!pg || pg.kind !== 'lm') return;
      (pg.items || []).forEach((x) => { const c = +x[1]; if (c === from) x[1] = to < 0 ? -1 : to; else if (to < 0) { if (c > from) x[1] = c - 1; } else if (from < c && to >= c) x[1] = c - 1; else if (from > c && to <= c) x[1] = c + 1; });
    }
    /* Số ô đáp án bằng số chỗ trống, ô số là số */
    function fix(pg) {
      if (pg.kind === 'tb') { if (!Array.isArray(pg.head)) pg.head = []; if (!typing) blanksFollow(pg); }
      if (pg.kind === 'lb') (pg.pins || []).forEach((x) => { x[0] = +x[0] || 0; x[1] = +x[1] || 0; if (!Array.isArray(x[3])) x[3] = []; });
      if (pg.kind === 'mw') (pg.boxes || []).forEach((b) => { b[2] = +b[2] || 0; b[3] = +b[3] || 0; });
      if (pg.kind === 'lm') (pg.items || []).forEach((x) => { x[1] = Number.isFinite(+x[1]) ? +x[1] : -1; if (x[1] >= (pg.list || []).length) x[1] = -1; });
    }
    /* Ô vừa rời có làm đổi phần khác của form không (bảng đáp án, tên mục, vị trí số) */
    const redraw = (pth) => { const i = pth.findIndex((x) => ['rows', 'list', 'pins', 'pic', 'look', 'set'].includes(x)); if (i < 1) return false; const o = gv(pth.slice(0, i)); return !!(o && A.qt.EXT[o.kind]); };
    document.addEventListener('click', (e) => {
      const m = e.target.closest && e.target.closest('[data-qxmap]'); if (!m || Date.now() - dragged < 300) return;
      const r = m.getBoundingClientRect(), pt = JSON.parse(m.dataset.qxmap), pg = gv(pt), on = e.target.closest('.qx-pin'); if (!pg) return;
      /* bấm trúng số đã có: đưa con trỏ tới ô đáp án của số đó */
      if (on) { const f = document.querySelector(`[data-sp='${J(pt.concat('pins', +on.textContent - 1, 2))}']`); if (f) f.focus(); return; }
      X.snap(); pg.pins = pg.pins || []; pg.pins.push([Math.round((e.clientX - r.left) / r.width * 100), Math.round((e.clientY - r.top) / r.height * 100), '', []]); sv(pt, pg); X.changed(true);
    });
    /* Kéo một số để dời chỗ trên hình */
    let dragged = 0;
    document.addEventListener('pointerdown', (e) => {
      const pin = e.target.closest && e.target.closest('[data-qxmap] .qx-pin'); if (!pin) return;
      e.preventDefault(); const m = pin.closest('[data-qxmap]'), pt = JSON.parse(m.dataset.qxmap), i = +pin.textContent - 1, x0 = e.clientX, y0 = e.clientY; let at = null;
      const pc = (v, a, b) => Math.max(0, Math.min(100, Math.round((v - a) / b * 100)));
      const mv = (ev) => { if (!at && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 4) return; const r = m.getBoundingClientRect(); at = [pc(ev.clientX, r.left, r.width), pc(ev.clientY, r.top, r.height)]; pin.style.left = at[0] + '%'; pin.style.top = at[1] + '%'; };
      const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); const pg = gv(pt); if (!at || !pg || !pg.pins[i]) return; dragged = Date.now(); X.snap(); pg.pins[i][0] = at[0]; pg.pins[i][1] = at[1]; X.changed(true); };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
    return { tpl, fix, redraw, moved, typing: (v) => { typing = v; } };
  };
})(window.App);
