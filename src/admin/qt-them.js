/* =========================================================
   Trình soạn cho các dạng câu hỏi thêm theo OLMS (src/js/qt-them.js): mẫu trống, form, tự tính trường phụ.
   studio.js gọi A.qxStudio(X) một lần, X là bộ ô nhập của trình soạn. Nạp trước studio.js trong admin.html.
   ========================================================= */
(function (A) {
  A.qxStudio = function (X) {
    const { esc, gv, sv, PA, I, J, text, num, sel, list, grid, addon, audioF, ttsBar, exF } = X;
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
    const picF = (p, label) => {
      const v = gv(p) || '';
      return `<div class="st-f wide"><label>${esc(label)}</label><div class="st-pics">${Object.keys(A.art || {}).map((k) => `<button type="button" class="st-pic${v === k ? ' on' : ''}" data-sa="setv" data-sp="${PA(p)}" data-val='${esc(J(k))}' title="${esc(k)}">${A.art[k]()}</button>`).join('')}</div></div>${text(p, 'Hoặc dán đường dẫn ảnh', { wide: true, ph: 'https://…', hint: 'Bấm một tranh ở trên thì ô này tự ghi tên tranh đó.' })}`;
    };
    const checksF = (p) => list(p.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' });
    function table(p, pg) {
      const w = Math.max(1, (pg.head || []).length, ...(pg.rows || []).map((r) => r.length));
      if (pg.look !== 'table') return grid(p.concat('rows'), pg.look === 'flow' ? 'Các bước, mỗi dòng một bước' : 'Các ý, mỗi dòng một ý', Array.from({ length: Math.max(1, ...(pg.rows || []).map((r) => r.length)) }, () => ({ label: 'Nội dung, chỗ trống ghi {{1}}', ph: 'The bus leaves at {{1}}.' })), { add: 'Thêm dòng' });
      const cols = Array.from({ length: w }, (_, j) => j);
      return `<div class="st-f wide"><label>Bảng <small>· chỗ trống ghi {{1}}, {{2}}… thêm chỗ trống thì ghi số mới, app tự đánh số lại. Hàng tên cột để trống thì không hiện</small></label><div class="st-tbl" style="--cols:${cols.map(() => '1fr').join(' ')}">
        <div class="st-tr st-th"><span></span>${cols.map((j) => `<span class="st-thc"><input class="st-in" data-sp="${PA(p.concat('head', j))}" value="${esc((pg.head || [])[j] || '')}" placeholder="Tên cột" aria-label="Tên cột ${j + 1}"><button type="button" class="st-ib" data-sa="delcol" data-sp="${PA(p)}" data-i="${j}" ${w > 1 ? '' : 'disabled'} aria-label="Xóa cột ${j + 1}">${I.x}</button></span>`).join('')}<button type="button" class="st-ib" data-sa="addcol" data-sp="${PA(p)}" title="Thêm cột" aria-label="Thêm cột">${I.plus}</button></div>
        <div data-dnd="${PA(p.concat('rows'))}">${(pg.rows || []).map((r, i) => `<div class="st-tr" data-di="${i}"><span class="st-grip" draggable="true">${I.grip}</span>${cols.map((j) => `<input class="st-in" data-sp="${PA(p.concat('rows', i, j))}" value="${esc(r[j] == null ? '' : r[j])}" aria-label="Dòng ${i + 1}, cột ${j + 1}">`).join('')}<button type="button" class="st-ib" data-sa="rm" data-sp="${PA(p.concat('rows'))}" data-i="${i}" aria-label="Xóa dòng ${i + 1}">${I.x}</button></div>`).join('')}</div>
        <button type="button" class="st-btn ghost sm" data-sa="addrow" data-sp="${PA(p.concat('rows'))}" data-blank='${esc(J(cols.map(() => '')))}'>${I.plus} Thêm dòng</button></div></div>`;
    }
    function form(p, pg, k, sub) {
      const has = (f) => gv(p.concat(f)) !== undefined;
      const ask = text(p.concat('p'), sub ? 'Câu hỏi' : 'Đề bài ', { wide: true });
      const media = sub ? '' : (has('audio') ? audioF(p, 'Đoạn nghe (link mp3 hoặc lời để máy đọc)') : `<div class="st-addons wide">${addon(p, 'audio', 'Đoạn nghe', '')}</div>`);
      const secs = num(p.concat('prep'), 'Chuẩn bị', { suf: 'giây', hint: '0 = nói ngay' }) + num(p.concat('lim'), k === 'rd' ? 'Thời gian đọc' : 'Thời gian nói', { suf: 'giây' });
      if (k === 'tn') return ask + (has('ctx') ? text(p.concat('ctx'), 'Đoạn ngắn cho sẵn', { wide: true, area: true, rows: 3, drop: true }) : sub ? '' : `<div class="st-addons wide">${addon(p, 'ctx', 'Đoạn ngắn cho sẵn', '')}</div>`) + text(p.concat('s'), 'Mệnh đề cần xét', { wide: true, area: true, rows: 2 })
        + sel(p.concat('set'), 'Bộ lựa chọn', [['tf', 'True / False / Not Given'], ['yn', 'Yes / No / Not Given']], { hint: 'Yes / No dùng khi hỏi ý kiến của tác giả.' }) + sel(p.concat('a'), 'Đáp án đúng', pg.set === 'yn' ? [[-1, 'Chọn…'], [0, 'Yes (Có)'], [1, 'No (Không)'], [2, 'Not Given (Không có thông tin)']] : [[-1, 'Chọn…'], [0, 'True (Đúng)'], [1, 'False (Sai)'], [2, 'Not Given (Không có thông tin)']], { ty: 'n' }) + exF(p);
      if (k === 'lm') {
        const L = pg.list || [];
        return ask + list(p.concat('list'), 'Danh sách dùng chung', { letters: true, add: 'Thêm mục', help: '· có thể để thừa mục làm phương án gây nhiễu' })
          + `<div class="st-f wide"><label>Các câu cần ghép <small>· chọn mục đúng cho từng câu</small></label><div class="st-grid" style="--cols:1.6fr 1fr" data-dnd="${PA(p.concat('items'))}"><div class="st-gh"><span></span><span>Câu</span><span>Mục đúng</span><span></span></div>${(pg.items || []).map((x, i) => `<div class="st-gr" data-di="${i}"><span class="st-grip" draggable="true" title="Kéo để đổi thứ tự">${I.grip}</span><input class="st-in" data-sp="${PA(p.concat('items', i, 0))}" value="${esc(x[0])}" placeholder="Đoạn 1, Người nói 1, hoặc nửa đầu của câu"><select class="st-in" data-sp="${PA(p.concat('items', i, 1))}" data-ty="n" aria-label="Mục đúng của câu ${i + 1}"><option value="-1">Chọn…</option>${L.map((l, j) => `<option value="${j}"${+x[1] === j ? ' selected' : ''}>${'ABCDEFGHIJKL'[j]}. ${esc(l)}</option>`).join('')}</select><button type="button" class="st-ib" data-sa="rm" data-sp="${PA(p.concat('items'))}" data-i="${i}" aria-label="Xóa câu ${i + 1}">${I.x}</button></div>`).join('')}<div class="st-row-add"><button type="button" class="st-btn ghost sm" data-sa="addrow" data-sp="${PA(p.concat('items'))}" data-blank='["",-1]'>${I.plus} Thêm câu</button></div></div></div>`
          + `<div class="st-f wide"><label>Một mục dùng được nhiều lần</label><div class="st-seg">${[[1, 'Có'], [0, 'Không']].map(([v, t]) => `<label><input type="radio" name="reuse${p.join('')}" data-sbool="${PA(p.concat('reuse'))}" value="${v}"${!!pg.reuse === !!v ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></div>` + media + exF(p);
      }
      if (k === 'tb') return ask + sel(p.concat('look'), 'Cách trình bày', [['table', 'Bảng'], ['flow', 'Sơ đồ các bước (flow chart)'], ['note', 'Ghi chú, tóm tắt']]) + text(p.concat('title'), 'Tiêu đề', { wide: true, opt: true }) + table(p, pg)
        + ((pg.blanks || []).length ? `<div class="st-f wide st-nogrid-add">${grid(p.concat('blanks'), 'Đáp án từng chỗ trống (tính từ trái sang phải, trên xuống dưới)', [{ label: 'Đáp án chuẩn' }, { label: 'Cách viết khác vẫn đúng', bar: true, ph: '8.30 | half past eight' }, { label: 'Từ gây nhiễu (có thì học viên bấm chọn ô chữ)', bar: true, ph: 'train | taxi' }])}</div>` : '<p class="st-hint wide">Ghi {{1}} vào ô nội dung để tạo chỗ trống.</p>') + media + exF(p);
      if (k === 'lb') return ask + picF(p.concat('pic'), 'Hình')
        + (pg.pic ? `<div class="st-f wide"><label>Đánh số trên hình <small>· bấm vào hình để thêm số, kéo số để dời chỗ</small></label><div class="qx-map st-qxmap" data-qxmap="${PA(p)}">${A.qt.picHTML(pg.pic)}${(pg.pins || []).map((x, i) => `<span class="qx-pin" style="left:${+x[0] || 0}%;top:${+x[1] || 0}%">${i + 1}</span>`).join('')}</div></div>` : '')
        + grid(p.concat('pins'), 'Tên đúng của từng số', [{ label: 'Ngang %', w: '80px' }, { label: 'Dọc %', w: '80px' }, { label: 'Đáp án' }, { label: 'Cách viết khác', bar: true }], { add: 'Thêm điểm' })
        + list(p.concat('dist'), 'Tên gây nhiễu', { help: '· có thì học viên chọn trong danh sách, để trống thì học viên tự gõ', add: 'Thêm tên' }) + media + exF(p);
      if (k === 'seq') return ask + text(p.concat('first'), 'Câu đầu cho sẵn', { wide: true, opt: true }) + list(p.concat('items'), 'Các câu theo đúng thứ tự', { help: '· app tự xáo khi hiện cho học viên', add: 'Thêm câu' }) + media + exF(p);
      if (k === 'mw') return ask + text(p.concat('sit'), 'Tình huống chung', { wide: true, area: true, rows: 4, opt: true }) + grid(p.concat('boxes'), 'Các ô viết', [{ label: 'Tên người hỏi, tên ô', w: '110px', ph: 'Anna' }, { label: 'Câu hỏi', area: true }, { label: 'Từ ít nhất', w: '64px' }, { label: 'Nhiều nhất', w: '64px' }, { label: 'Bài mẫu', area: true }], { add: 'Thêm ô viết' }) + '<p class="st-hint wide">Từ nhiều nhất ghi 0 nếu không giới hạn. Ô từ 8 từ trở xuống hiện thành một dòng.</p>' + checksF(p);
      if (k === 'pic') return ask + ((pg.pics || []).length ? pg.pics : ['']).map((x, i) => picF(p.concat('pics', i), (pg.pics.length > 1 ? 'Tranh ' + (i + 1) : 'Tranh'))).join('') + `<div class="st-addons wide">${(pg.pics || []).length < 2 ? `<button type="button" class="st-chip" data-sa="addrow" data-sp="${PA(p.concat('pics'))}" data-blank='""'>${I.plus} Tranh thứ hai (so sánh)</button>` : `<button type="button" class="st-chip" data-sa="rm" data-sp="${PA(p.concat('pics'))}" data-i="1">${I.x} Bỏ tranh thứ hai</button>`}</div>` + text(p.concat('q'), 'Yêu cầu', { wide: true, area: true, rows: 2 }) + secs + checksF(p) + text(p.concat('sample'), 'Bài mẫu', { wide: true, area: true, rows: 5 });
      if (k === 'rd') return ask + text(p.concat('s'), 'Đoạn văn', { wide: true, area: true, rows: 5 }) + secs + (has('audio') ? audioF(p, 'Audio đọc mẫu (để trống = giọng máy đọc đoạn văn)', p.concat('s')) : ttsBar(p.concat('s')) + `<div class="st-addons wide">${addon(p, 'audio', 'Audio đọc mẫu riêng', '')}</div>`) + checksF(p) + text(p.concat('ex'), 'Ghi chú sau khi đọc', { wide: true, area: true, rows: 2, opt: true });
      return '';
    }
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
    return { tpl, form, fix, redraw, moved, typing: (v) => { typing = v; } };
  };
})(window.App);
