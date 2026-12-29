/* =========================================================
   Dạng câu hỏi thêm theo hệ thống OLMS (22/12/2026), nối vào A.qt (qt.js) qua A.qt.ext().
   Mỗi dạng khai đủ ở MỘT chỗ: tên, chấm, vẽ, thao tác, kiểm lỗi, chuyển đổi đặc tả. Trình soạn: src/admin/qt-them.js.

   Mã dạng               kind  Tên                         Trường riêng
   TRUE_FALSE_NOT_GIVEN  tn    Đúng / Sai / Không có       s mệnh đề, ctx, set 'tf' | 'yn', a 0 | 1 | 2
   LIST_MATCHING         lm    Ghép với danh sách          list [mục A, B, C...], items [[câu, số thứ tự mục đúng], ...], reuse
   TABLE_COMPLETION      tb    Điền bảng, sơ đồ, ghi chú   look 'table' | 'flow' | 'note', title, head, rows [[ô có {{1}}...]], blanks như Điền vào chỗ trống
   IMAGE_LABEL           lb    Điền nhãn trên hình         pic (tên tranh trong A.art hoặc đường dẫn), pins [[x%, y%, đáp án, [cách viết khác]]], dist
   SENTENCE_ORDERING     seq   Sắp xếp đoạn văn            first câu cho sẵn, items các câu đúng thứ tự
   MULTI_WRITING         mw    Viết nhiều ô                sit tình huống, boxes [[ai / tên ô, câu hỏi, từ tối thiểu, từ tối đa, bài mẫu]], checks
   DESCRIBE_PICTURE      pic   Tả tranh                    pics [1-2 tranh], q yêu cầu, prep, lim, checks, sample
   READ_ALOUD            rd    Đọc đoạn văn                s đoạn văn, prep, lim, audio, checks
   mw, pic, rd không chấm đúng/sai (soft): học viên tự chấm theo tiêu chí, so với bài mẫu.
   ========================================================= */
(function (root) {
  const plug = (qt) => {
    const LET = 'ABCDEFGHIJKL', GAP = /\{\{\s*([^}]*?)\s*\}\}/g;
    const { mix, norm, okText } = qt;
    const blank = (x) => x == null || !String(x).trim();
    const arr = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : [v]);
    const strs = (v) => arr(v).map((x) => String(x == null ? '' : x).trim()).filter(Boolean);
    const words = (t) => (String(t || '').trim().match(/\S+/g) || []).length;
    const T = (k, d, o) => { let s = ((root.App && root.App.UI_TEXT) || {})[k] || d; Object.keys(o || {}).forEach((x) => { s = s.split('{' + x + '}').join(o[x]); }); return s; };
    const at = (qi, a, v) => `data-qa="${a}" data-qi="${qi}"${v != null ? ` data-qv="${v}"` : ''}`;
    const picHTML = (p) => { const A = root.App; return !p ? '' : A.art && A.art[p] ? A.art[p]() : `<img src="${A.esc(A.anhNho(A.tep(p), 1080))}" alt="" loading="lazy">`; };
    const checksHTML = (q, s, qi) => { const A = root.App, L = strs(q.checks); return L.length ? `<div class="checks"><span>Tự chấm:</span>${L.map((l, i) => `<button class="ck" ${at(qi, 'ck', i)} aria-pressed="${!!s.ck[i]}">${s.ck[i] ? A.icon.check(16) : A.icon.circle(16)} ${A.esc(l)}</button>`).join('')}</div>` : ''; };

    /* ---------- Đúng / Sai / Không có thông tin ---------- */
    const TN = { tf: [['True', 'Đúng'], ['False', 'Sai'], ['Not Given', 'Không có thông tin']], yn: [['Yes', 'Có'], ['No', 'Không'], ['Not Given', 'Không có thông tin']] };
    const tnSet = (q) => TN[q.set === 'yn' ? 'yn' : 'tf'], tnName = (q, i) => { const x = tnSet(q)[i]; return x ? `${x[0]} (${x[1]})` : ''; };
    const tnVal = (v0) => { const v = String(v0 == null ? '' : v0).trim(); return /^(0|t|true|y|yes|đúng|dung|đ|có|co|a)$/i.test(v) ? 0 : /^(1|f|false|n|no|sai|s|không|khong|b)$/i.test(v) ? 1 : /^(2|c|ng|not[ _-]?given|k|kc|(không có|khong co)( thông tin| thong tin)?)$/i.test(v) ? 2 : -1; }; /* không hiểu thì -1: báo lỗi, không tự coi là Not Given */

    /* ---------- Ghép với danh sách ---------- */
    const cut = (t, n) => (String(t).length > n ? String(t).slice(0, n - 1).trim() + '…' : String(t));
    const lmText = (q, f) => q.items.map((x, i) => { const k = f(x, i); return `${i + 1}. ${cut(x[0], 70)} → ${q.list[k] == null ? '…' : LET[k] + '. ' + cut(q.list[k], 70)}`; }).join('\n');

    /* ---------- Bảng có chỗ trống ---------- */
    const tbCells = (q) => [].concat(...arr(q.rows).map((r) => arr(r)));
    const tbText = (q) => tbCells(q).join(' ');
    const tbFill = (q, f) => { let i = 0; return arr(q.rows).map((r) => arr(r).map((c) => String(c || '').replace(GAP, () => f(i++))).filter((x) => x.trim()).join(' · ')).join('\n'); };

    /* ---------- Nhãn trên hình ---------- */
    const lbOpts = (q) => { const all = [...new Set(arr(q.pins).map((p) => String(p[2])).concat(strs(q.dist)))]; return mix(all.length, all.join('|')).map((i) => all[i]); };
    const lbOk = (p, v) => okText(v, p[2], p[3]);

    /* ---------- Nói có bấm giờ và ghi âm: Tả tranh, Đọc đoạn văn. Bản ghi chỉ nằm trong máy học viên ---------- */
    let R = null; /* lượt đang chạy: { s, t: đồng hồ, m: MediaRecorder } */
    const offMic = (st) => { if (st) st.getTracks().forEach((t) => t.stop()); };
    function endRun(s, redraw) {
      const r = R; if (!r || r.s !== s) return;
      R = null; clearInterval(r.t); s.spoke = s.ph === 'go' ? (r.lim || 45) - Math.max(0, s.left) : 0; s.ph = 'end'; s.left = 0;
      if (r.m && r.m.state === 'recording') { r.m.onstop = () => { offMic(r.st); if (s.url) URL.revokeObjectURL(s.url); s.url = URL.createObjectURL(new Blob(r.ch, { type: r.m.mimeType || 'audio/webm' })); if (redraw) redraw(); }; r.m.stop(); } else offMic(r.st);
      if (redraw) redraw();
    }
    function speakPhase(q, s, redraw) {
      const r = R; root.App.tts.stop(); s.playing = false; /* giọng mẫu không lẫn vào bản ghi */ s.ph = 'go'; s.left = r.lim = +q.lim || 45;
      if (r.st && root.MediaRecorder) { try { r.ch = []; r.m = new root.MediaRecorder(r.st); r.m.ondataavailable = (e) => r.ch.push(e.data); r.m.start(); } catch (e) { r.m = null; } }
      if (!r.m) s.err = T('qxNoMic', 'Chưa ghi âm được trên máy này. Bạn cứ nói to theo đồng hồ rồi tự chấm.');
    }
    function startRun(q, s, redraw) {
      stopRun(); const A = root.App; A.tts.stop(); s.playing = false; s.err = '';
      const r = R = { s, t: null, st: null, ch: [], m: null };
      s.ph = 'ask';
      let going = false;
      const go = () => {
        if (R !== r) return offMic(r.st);
        if (going) return offMic(r.st); /* cho phép micro quá muộn: đang chạy không ghi âm rồi */
        going = true;
        if (+q.prep > 0) { s.ph = 'prep'; s.left = +q.prep; } else speakPhase(q, s, redraw);
        r.t = setInterval(() => {
          s.left--; if (s.left > 0) { document.querySelectorAll('[data-qxclk]').forEach((e) => { e.textContent = A.fmt(s.left); e.classList.toggle('low', s.left <= 5); }); return; }
          if (s.ph === 'prep') { speakPhase(q, s, redraw); redraw(); } else endRun(s, redraw);
        }, 1000);
        redraw();
      };
      const md = root.navigator && root.navigator.mediaDevices;
      if (md && md.getUserMedia && root.MediaRecorder) md.getUserMedia({ audio: true }).then((st) => { r.st = st; if (going) { offMic(st); r.st = null; } else go(); }, () => { if (!going) go(); });
      else return go();
      setTimeout(() => { if (R === r && !going) go(); }, 8000); /* bỏ lơ hộp hỏi quyền, trình duyệt trong app khác không trả lời: vẫn làm được bài */
    }
    function stopRun() { const r = R; R = null; if (!r) return; clearInterval(r.t); if (r.m && r.m.state === 'recording') { r.m.onstop = null; r.m.stop(); } offMic(r.st); r.s.ph = r.s.ph === 'go' ? 'end' : ''; }
    function recBar(q, s, c, qi, sn) { /* sn: khối bài soạn (soan-noi.js) */
      const A = root.App, { icon, fmt } = A, ph = s.ph || '', lim = +q.lim || 45, prep = +q.prep || 0;
      const lbl = ph === 'ask' ? T('qxAsk', 'Đang mở micro…') : ph === 'prep' ? T('qxSkip', 'Nói luôn') : ph === 'go' ? T('qxStop', 'Dừng') : ph === 'end' ? T('qxAgain', 'Làm lại') : T('qxStart', 'Bắt đầu');
      const hint = ph === 'ask' ? T('qxAskX', 'Khi trình duyệt hỏi quyền dùng micro, bạn bấm Cho phép nhé.') : ph === 'prep' ? T('qxPrepX', 'Bạn đang có thời gian chuẩn bị. Khi hết giờ, app sẽ tự chuyển sang phần nói.') : ph === 'go' ? (s.err ? T('qxGoN', 'Bạn nói to nhé, đồng hồ đang chạy.') : T('qxGoX', 'Đang ghi âm, bạn nói to nhé.')) : ph === 'end' && tooShort(q, s) ? T('qxShort', 'Bạn mới nói rất ngắn. Bạn bấm Làm lại để nói thêm nhé.') : ph === 'end' && s.err ? T('qxEndN', 'Hết giờ. Bạn tự chấm theo các ý dưới đây.') : ph === 'end' ? T('qxEndX', 'Bạn nghe lại bài của mình rồi tự chấm theo các ý dưới đây.') : prep ? T('qxIdleP', 'Bạn có {a} để chuẩn bị, rồi {b} để nói.', { a: fmt(prep), b: fmt(lim) }) : T('qxIdle', 'Bạn có {b} để nói.', { b: fmt(lim) });
      const au = s.url && ph !== 'go' && ph !== 'prep' ? `<audio class="qx-audio" controls src="${s.url}"></audio>` : '';
      if (c) return au + (sn || ''); /* đã nộp: chỉ còn nghe lại */
      return `${sn || ''}<div class="rec"><button class="btn btn-sm ${ph === 'go' ? 'b-dark' : ph === 'end' ? 'b-o' : 'b-r'}" ${at(qi, 'rrec')} ${c || ph === 'ask' ? 'disabled' : ''}>${icon.mic()} ${A.esc(lbl)}</button><span class="hint">${A.esc(hint)}</span><span class="clock${ph === 'go' && s.left <= 5 ? ' low' : ''}" ${ph === 'prep' || ph === 'go' ? 'data-qxclk' : ''} role="timer">${fmt(ph === 'prep' || ph === 'go' ? s.left : ph === 'end' ? 0 : prep || lim)}</span></div>
        ${au}${s.err && ph !== 'end' ? `<p class="muted qx-err">${A.esc(s.err)}</p>` : ''}`;
    }
    const recClick = (q, s, d, redraw) => {
      if (d.qa === 'rrec') { if (s.ph === 'go') endRun(s, redraw); else if (s.ph === 'prep' && R && R.s === s) speakPhase(q, s, redraw); else startRun(q, s, redraw || (() => {})); return true; }
      if (d.qa === 'ck') { s.ck[+d.qv] = !s.ck[+d.qv]; return true; }
      return false;
    };
    /* Dừng ngay khi vừa bắt đầu thì chưa tính là đã nói */
    const tooShort = (q, s) => s.spoke != null && s.spoke < Math.min(5, (+q.lim || 45) / 3);
    const secErr = (q, e) => { if (!(+q.lim > 0)) e.push('chưa có thời gian nói'); };

    qt.ext([
      { code: 'TRUE_FALSE_NOT_GIVEN', k: 'tn', name: 'Đúng / Sai / Không có thông tin', phase: 3, sub: true, tone: 't-blu', desc: 'Mệnh đề có 3 lựa chọn: True, False, Not Given (hoặc Yes, No, Not Given). Dùng với bài đọc.',
        migrate(q) { q.a = tnVal(q.a); if (q.set !== 'yn') q.set = 'tf'; },
        done: (q, s) => s.pick != null, grade: (q, s) => s.pick === q.a, answer: (q) => tnName(q, q.a), user: (q, s) => (s.pick == null ? '' : tnName(q, s.pick)),
        est: () => 10,
        err(q, e) { if (blank(q.s) && blank(q.p)) e.push('chưa có mệnh đề cần xét'); if (![0, 1, 2].includes(q.a)) e.push('chưa chọn đáp án đúng'); },
        body(q, s, o, qi) { const A = root.App, c = !!o.checked; return `<div class="opts qx-tn">${tnSet(q).map((x, i) => { const k = c ? (i === q.a ? 'good' : i === s.pick ? 'bad' : '') : i === s.pick ? 'sel' : ''; return `<button class="opt ${k}" ${at(qi, 'pick', i)} ${c ? 'disabled' : ''}><span class="key">${i === 0 ? A.icon.check(16) : i === 1 ? A.icon.x(16) : '?'}</span><span><b>${x[0]}</b> (${x[1]})</span></button>`; }).join('')}</div>`; },
        toSpec(q, P) { P.statement = q.s || ''; if (q.ctx) P.context = q.ctx; P.answer_set = q.set === 'yn' ? 'yes_no' : 'true_false'; P.correct_answer = ['true', 'false', 'not_given'][q.a] || ''; },
        fromSpec(P, out) { out.s = P.statement || ''; if (P.context) out.ctx = P.context; out.set = /yes/.test(P.answer_set || '') ? 'yn' : 'tf'; out.a = tnVal(P.correct_answer); } },

      { code: 'LIST_MATCHING', k: 'lm', name: 'Ghép với danh sách', phase: 3, sub: true, tone: 't-amb', desc: 'Một danh sách A, B, C... dùng chung cho nhiều câu: ghép tiêu đề với đoạn, người nói với ý kiến, nửa câu đầu với nửa câu cuối. Có thể có mục thừa.',
        migrate(q) { q.list = arr(q.list).map(String); q.items = arr(q.items).map((x) => (Array.isArray(x) ? [String(x[0] == null ? '' : x[0]), Number.isFinite(+x[1]) ? +x[1] : -1] : [String(x), -1])); },
        done: (q, s) => q.items.every((x, i) => s.vals[i] != null && s.vals[i] !== ''), grade: (q, s) => q.items.every((x, i) => s.vals[i] != null && s.vals[i] !== '' && +s.vals[i] === x[1]),
        partial: (q, s) => ({ right: q.items.filter((x, i) => s.vals[i] != null && s.vals[i] !== '' && +s.vals[i] === x[1]).length, total: q.items.length }),
        answer: (q) => lmText(q, (x) => x[1]), user: (q, s) => lmText(q, (x, i) => (s.vals[i] == null || s.vals[i] === '' ? -1 : +s.vals[i])),
        est: (q) => q.items.length * 14 + words(q.list.join(' ')) / 2.5,
        err(q, e) { const L = q.list || [], I = q.items || []; if (L.filter((x) => !blank(x)).length < 2) e.push('danh sách cần ít nhất 2 mục'); if (L.some(blank)) e.push('danh sách có mục để trống'); if (L.length > LET.length) e.push('danh sách tối đa ' + LET.length + ' mục'); if (!I.length) e.push('chưa có câu cần ghép'); I.forEach((x, i) => { if (blank(x[0])) e.push('câu ' + (i + 1) + ' còn trống'); if (!(x[1] >= 0 && x[1] < L.length)) e.push('câu ' + (i + 1) + ' chưa chọn mục đúng'); }); const on = I.map((x) => x[1]).filter((x) => x >= 0); if (!q.reuse && new Set(on).size !== on.length) e.push('hai câu cùng một mục đúng, hãy bật “Một mục dùng được nhiều lần”'); },
        body(q, s, o, qi) {
          const { esc } = root.App, c = !!o.checked, used = new Set(q.items.map((x, i) => s.vals[i]).filter((v) => v != null && v !== '').map(Number));
          return `<div class="qx-lm"><ol class="qx-list${q.list.length > 5 && q.list.every((x) => String(x).length <= 14) ? ' sh' : ''}" aria-label="Danh sách">${q.list.map((x, i) => `<li${!q.reuse && !c && used.has(i) ? ' class="used"' : ''}><b>${LET[i]}</b><span>${esc(x)}</span></li>`).join('')}</ol>
            <div class="qx-rows">${q.reuse && !c ? `<p class="flex items-center gap-1.5 font-semibold text-15 text-ink2">${esc(T('qxReuse', 'Một mục có thể dùng nhiều lần.'))}</p>` : ''}${q.items.map((x, i) => { const v = s.vals[i] == null ? '' : s.vals[i], ok = c && v !== '' && +v === x[1]; return `<div class="qx-row"><span class="qx-n">${(o.n0 || 0) + i + 1}</span><span class="qx-t">${esc(x[0])}</span><span class="qt-ddw inline-flex items-center gap-1 max-w-full flex-wrap"><select class="qt-dd${c ? (ok ? ' good' : ' bad') : v !== '' ? ' on' : ''}" data-qin="lm" data-qi="${qi}" data-qb="${i}" aria-label="Câu ${i + 1}, chọn mục trong danh sách" ${c ? 'disabled' : ''}><option value="">Chọn…</option>${q.list.map((l, j) => `<option value="${j}"${v !== '' && +v === j ? ' selected' : ''}>${LET[j]}. ${esc(String(l).length > 48 ? String(l).slice(0, 46) + '…' : l)}</option>`).join('')}</select>${c && !ok ? `<em class="qt-fix">${LET[x[1]] || '?'}</em>` : ''}</span></div>`; }).join('')}</div></div>`;
        },
        input(q, s, t) { if (t.dataset.qin !== 'lm') return false; const i = +t.dataset.qb; s.vals[i] = t.value; /* mỗi mục một lần: chọn lại mục đã dùng thì bỏ ở câu cũ */ if (!q.reuse && t.value !== '') q.items.forEach((x, j) => { if (j !== i && s.vals[j] === t.value) s.vals[j] = ''; }); sync(t, q, s); return true; },
        toSpec(q, P) { P.options = q.list.map((x, i) => ({ id: LET[i], text: x })); P.items = q.items.map((x) => ({ text: x[0], correct_id: LET[x[1]] })); P.reusable = !!q.reuse; },
        fromSpec(P, out) { out.list = arr(P.options).map((x) => String((x && x.text) || x)); const id = arr(P.options).map((x, i) => String((x && x.id) || LET[i])); out.items = arr(P.items).map((x) => [String(x.text || ''), id.indexOf(String(x.correct_id))]); if (P.reusable) out.reuse = true; } },

      { code: 'TABLE_COMPLETION', k: 'tb', name: 'Điền bảng, sơ đồ, ghi chú', phase: 3, sub: true, tone: 't-grn', desc: 'Bảng, sơ đồ các bước hoặc bản ghi chú có chỗ trống {{1}}. Học viên gõ, hoặc bấm chọn ô chữ nếu có từ gây nhiễu.',
        migrate(q) { if (!['table', 'flow', 'note'].includes(q.look)) q.look = 'table'; q.rows = arr(q.rows).map((r) => arr(r).map((x) => String(x == null ? '' : x))); q.head = arr(q.head).map(String); q.blanks = arr(q.blanks).map((b) => (Array.isArray(b) ? [String(b[0] == null ? '' : b[0]), strs(b[1]), strs(b[2])] : [String(b.correct_answer || ''), strs(b.accepted_answers), strs(b.distractors)])); },
        done: (q, s) => q.blanks.every((b, i) => !blank(s.vals[i])), grade: (q, s) => q.blanks.every((b, i) => okText(s.vals[i], b[0], b[1])),
        partial: (q, s) => ({ right: q.blanks.filter((b, i) => okText(s.vals[i], b[0], b[1])).length, total: q.blanks.length }),
        answer: (q) => q.blanks.map((b, i) => `${i + 1}. ${b[0]}`).join(' · '), user: (q, s) => q.blanks.map((b, i) => `${i + 1}. ${s.vals[i] || '…'}`).join(' · '),
        est: (q) => q.blanks.length * 10 + words(tbText(q)) / 2.5,
        err(q, e) { const n = (tbText(q).match(GAP) || []).length, b = q.blanks || []; if (!tbCells(q).some((x) => !blank(x))) e.push('chưa có nội dung bảng'); else if (!n) e.push('chưa có chỗ trống {{1}}'); if (n && b.length !== n) e.push('có ' + n + ' chỗ trống nhưng có ' + b.length + ' đáp án'); b.forEach((x, i) => { if (blank(x[0])) e.push('ô ' + (i + 1) + ' chưa có đáp án'); }); },
        body(q, s, o, qi) {
          const A = root.App, { esc } = A, c = !!o.checked, B = q.blanks, chips = B.some((b) => (b[2] || []).length); let n = 0;
          const gap = () => {
            const i = n++, b = B[i] || ['', [], []], v = s.vals[i] || '', ok = c && okText(v, b[0], b[1]), cls = c ? (ok ? ' good' : ' bad') : '', fix = c && !ok ? `<em class="qt-fix">${esc(b[0])}</em>` : '';
            const g = chips ? `<button class="qt-slot${v ? ' on' : ''}${!c && s.at === i ? ' cur' : ''}${cls}" ${at(qi, 'slot', i)} ${c ? 'disabled' : ''} aria-label="Chỗ trống ${i + 1}${v ? ': ' + esc(v) : ''}">${v ? esc(v) : '&nbsp;'}</button>`
              : `<input class="inp qt-gap${cls}"${o.main && i === 0 ? ' id="ans"' : ''} data-qin="fill" data-qi="${qi}" data-qb="${i}" style="--w:${qt.gapW(b[0], v)}ch" value="${esc(v)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Chỗ trống ${i + 1}" ${c ? 'disabled' : ''}>`;
            return `<span class="qx-gap"><sup>${(o.n0 || 0) + i + 1}</sup>${g}${fix}</span>`;
          };
          const cell = (t) => String(t || '').split(/(\{\{[^}]*\}\})/).map((x) => (/^\{\{[^}]*\}\}$/.test(x) ? gap() : esc(x))).join('');
          const ti = q.title ? `<h4 class="qx-ti">${esc(q.title)}</h4>` : '';
          const main = q.look === 'table' ? `${ti}<div class="table-wrap"><table class="format qx-tb">${q.head.some((h) => !blank(h)) ? `<thead><tr>${q.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${q.rows.map((r) => `<tr>${r.map((x, j) => (blank(q.head[j]) ? `<td>${cell(x)}</td>` : `<td data-l="${esc(q.head[j])}"><span>${cell(x)}</span></td>`)).join('')}</tr>`).join('')}</tbody></table></div>`
            : `${ti}<${q.look === 'flow' ? 'ol' : 'ul'} class="qx-${q.look}">${q.rows.map((r) => `<li><div>${r.map(cell).join(' ')}</div></li>`).join('')}</${q.look === 'flow' ? 'ol' : 'ul'}>`;
          const used = {}; B.forEach((b, i) => { const v = s.vals[i]; if (v) used[v] = (used[v] || 0) + 1; });
          const bank = chips ? `<div class="bank">${qt.fillChips(q).map((t) => { const u = used[t] > 0; if (u) used[t]--; return `<button class="tile${u ? ' ghost' : ''}" ${at(qi, 'chip', esc(t))} ${u || c ? 'disabled' : ''}>${esc(t)}</button>`; }).join('')}</div>` : '';
          return `<div class="qx-tbw">${main}</div>${bank}`;
        },
        toSpec(q, P) { let n = 0; P.layout = q.look; if (q.title) P.title = q.title; P.header = q.head; P.rows = q.rows.map((r) => r.map((x) => x.replace(GAP, () => '{{blank_' + ++n + '}}'))); P.blanks = q.blanks.map((b, i) => ({ id: 'blank_' + (i + 1), correct_answer: b[0], accepted_answers: b[1] || [], distractors: b[2] || [] })); },
        fromSpec(P, out) { out.look = P.layout; if (P.title) out.title = P.title; out.head = P.header; out.rows = P.rows; out.blanks = P.blanks; } },

      { code: 'IMAGE_LABEL', k: 'lb', name: 'Điền nhãn trên hình', phase: 3, sub: true, tone: 't-pur', desc: 'Hình, bản đồ hoặc sơ đồ có các số 1, 2, 3... Học viên gõ tên cho từng số, hoặc chọn trong danh sách nếu có từ gây nhiễu.',
        migrate(q) { q.pins = arr(q.pins).map((p) => [Math.max(0, Math.min(100, +p[0] || 0)), Math.max(0, Math.min(100, +p[1] || 0)), String(p[2] == null ? '' : p[2]), strs(p[3])]); q.dist = strs(q.dist); },
        done: (q, s) => q.pins.every((p, i) => !blank(s.vals[i])), grade: (q, s) => q.pins.every((p, i) => lbOk(p, s.vals[i])),
        partial: (q, s) => ({ right: q.pins.filter((p, i) => lbOk(p, s.vals[i])).length, total: q.pins.length }),
        answer: (q) => q.pins.map((p, i) => `${i + 1}. ${p[2]}`).join(' · '), user: (q, s) => q.pins.map((p, i) => `${i + 1}. ${s.vals[i] || '…'}`).join(' · '),
        est: (q) => q.pins.length * 12,
        err(q, e) { if (blank(q.pic)) e.push('chưa có hình'); if (!(q.pins || []).length) e.push('chưa có điểm đánh số trên hình'); (q.pins || []).forEach((p, i) => { if (blank(p[2])) e.push('điểm ' + (i + 1) + ' chưa có đáp án'); }); },
        body(q, s, o, qi) {
          const { esc } = root.App, c = !!o.checked, pick = q.dist.length > 0, O = pick ? lbOpts(q) : [];
          return `<div class="qx-lb"><div class="qx-map">${picHTML(q.pic)}${q.pins.map((p, i) => `<span class="qx-pin${c ? (lbOk(p, s.vals[i]) ? ' good' : ' bad') : ''}" style="left:${p[0]}%;top:${p[1]}%">${i + 1}</span>`).join('')}</div>
            <div class="qx-rows">${q.pins.map((p, i) => { const v = s.vals[i] || '', ok = c && lbOk(p, v), cls = c ? (ok ? ' good' : ' bad') : ''; return `<div class="qx-row"><span class="qx-n">${i + 1}</span>${pick ? `<select class="qt-dd${cls || (v ? ' on' : '')}" data-qin="fill" data-qi="${qi}" data-qb="${i}" aria-label="Tên của số ${i + 1} trên hình" ${c ? 'disabled' : ''}><option value="">Chọn…</option>${O.map((t) => `<option${norm(t) === norm(v) && v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>` : `<input class="inp${cls}"${o.main && i === 0 ? ' id="ans"' : ''} data-qin="fill" data-qi="${qi}" data-qb="${i}" value="${esc(v)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Tên của số ${i + 1} trên hình" ${c ? 'disabled' : ''}>`}${c && !ok ? `<em class="qt-fix">${esc(p[2])}</em>` : ''}</div>`; }).join('')}</div></div>`;
        },
        toSpec(q, P, spec) { P.labels = q.pins.map((p) => ({ x: p[0], y: p[1], correct_answer: p[2], accepted_answers: p[3] })); P.distractors = q.dist; spec.image_url = q.pic || null; },
        fromSpec(P, out, spec) { out.pic = spec.image_url || ''; delete out.img; out.pins = arr(P.labels).map((x) => [x.x, x.y, x.correct_answer, x.accepted_answers]); out.dist = P.distractors; } },

      { code: 'SENTENCE_ORDERING', k: 'seq', name: 'Sắp xếp đoạn văn', phase: 3, sub: true, tone: 't-blu', desc: 'Các câu của một đoạn bị xáo trộn, có thể cho sẵn câu đầu. Học viên xếp lại đúng trình tự (Aptis Reading Part 2).',
        migrate(q) { q.items = strs(q.items); },
        done: (q, s) => s.sel.length === q.items.length, grade: (q, s) => s.sel.length === q.items.length && s.sel.every((x, i) => norm(q.items[x]) === norm(q.items[i])),
        partial: (q, s) => ({ right: s.sel.filter((x, i) => norm(q.items[x]) === norm(q.items[i])).length, total: q.items.length }),
        answer: (q) => q.items.map((x, i) => `${i + 1}. ${x}`).join('\n'), user: (q, s) => s.sel.map((x, i) => `${i + 1}. ${q.items[x]}`).join('\n'),
        est: (q) => q.items.length * 6 + words(q.items.join(' ')) / 2,
        err(q, e) { if ((q.items || []).length < 3) e.push('cần ít nhất 3 câu để sắp xếp'); },
        body(q, s, o, qi) {
          const { esc, icon } = root.App, c = !!o.checked, n = q.items.length, off = blank(q.first) ? 0 : 1;
          const row = (x, i) => { const ok = norm(q.items[x]) === norm(q.items[i]); return `<li class="${c ? (ok ? 'good' : 'bad') : 'on'}"><span class="qx-n">${i + 1 + off}</span><span class="qx-t">${esc(q.items[x])}${c && !ok ? `<em class="qt-fix">Đúng là câu ${x + 1 + off}</em>` : ''}</span>${c ? '' : `<span class="qx-mv"><button ${at(qi, 'sqm', i + ':-1')} ${i ? '' : 'disabled'} aria-label="Đưa câu ${i + 1 + off} lên">${ARW(1)}</button><button ${at(qi, 'sqm', i + ':1')} ${i < s.sel.length - 1 ? '' : 'disabled'} aria-label="Đưa câu ${i + 1 + off} xuống">${ARW(0)}</button><button ${at(qi, 'sqx', i)} aria-label="Bỏ câu ${i + 1 + off} ra">${icon.x(16)}</button></span>`}</li>`; };
          const left = mix(n, q.items.join('|')).filter((x) => !s.sel.includes(x));
          return `<ol class="qx-seq">${off ? `<li class="fix"><span class="qx-n">1</span><span class="qx-t">${esc(q.first)} <small>${esc(T('qxFirst', 'câu cho sẵn'))}</small></span></li>` : ''}${s.sel.map(row).join('')}${!c && left.length ? `<li class="next"><span class="qx-n">${s.sel.length + 1 + off}</span><span class="qx-t">${esc(T('qxNext', 'Bấm câu tiếp theo ở dưới'))}</span></li>` : ''}</ol>${!c && left.length ? `<div class="qx-pool" role="group" aria-label="Các câu chưa xếp">${left.map((x) => `<button class="tile" ${at(qi, 'sqa', x)}>${esc(q.items[x])}</button>`).join('')}</div>` : ''}`;
        },
        click(q, s, d) {
          if (d.qa === 'sqa') { const x = +d.qv; if (!s.sel.includes(x)) s.sel.push(x); return true; }
          if (d.qa === 'sqx') { s.sel.splice(+d.qv, 1); return true; }
          if (d.qa === 'sqm') { const [i, g] = String(d.qv).split(':').map(Number), j = i + g; if (j >= 0 && j < s.sel.length) [s.sel[i], s.sel[j]] = [s.sel[j], s.sel[i]]; return true; }
          return false;
        },
        toSpec(q, P) { if (q.first) P.first_sentence = q.first; P.sentences = q.items.map((x, i) => ({ text: x, order: i + 1 })); },
        fromSpec(P, out) { if (P.first_sentence) out.first = P.first_sentence; out.items = arr(P.sentences).slice().sort((a, b) => (a.order || 0) - (b.order || 0)).map((x) => String(x.text || x)); } },

      { code: 'MULTI_WRITING', k: 'mw', name: 'Viết nhiều ô', phase: 3, soft: true, skill: 'writing', tone: 't-amb', doneLabel: 'Nộp bài', doneMsg: 'Đã nộp bài!', desc: 'Một tình huống, nhiều ô viết, mỗi ô có số từ riêng: điền form, trả lời nhóm chat, viết hai email (Aptis Writing Part 1, 3, 4).',
        migrate(q) { q.boxes = arr(q.boxes).map((b) => [String(b[0] || ''), String(b[1] || ''), +b[2] || 0, +b[3] || 0, String(b[4] || '')]); q.checks = strs(q.checks); },
        /* nộp được khi mỗi ô viết ít nhất nửa số từ tối thiểu */
        done: (q, s) => q.boxes.every((b, i) => words(s.vals[i]) >= Math.max(1, Math.ceil(b[2] / 2))), grade: () => true,
        answer: (q) => q.boxes.map((b, i) => `${b[0] || 'Ô ' + (i + 1)}: ${b[4]}`).join('\n\n'), user: (q, s) => q.boxes.map((b, i) => s.vals[i] || '').filter(Boolean).join('\n\n'),
        est: (q) => q.boxes.reduce((t, b) => t + Math.max(20, b[2] * 3), 0),
        err(q, e) { if (!(q.boxes || []).length) e.push('chưa có ô viết'); (q.boxes || []).forEach((b, i) => { if (blank(b[1])) e.push('ô ' + (i + 1) + ' chưa có câu hỏi'); if (b[3] && b[3] < b[2]) e.push('ô ' + (i + 1) + ': số từ tối đa nhỏ hơn tối thiểu'); if (blank(b[4])) e.push('ô ' + (i + 1) + ' chưa có bài mẫu'); }); },
        body(q, s, o, qi) {
          const { esc } = root.App, c = !!o.checked;
          return `${q.sit ? `<div class="[border-left:0] px-4.5 py-4 rounded-12 bg-ambT text-ink text-16 leading-[1.6] whitespace-pre-line">${esc(q.sit)}</div>` : ''}<div class="qx-mw">${q.boxes.map((b, i) => { const v = s.vals[i] || '', short = b[3] > 0 && b[3] <= 8, id = 'qx' + qi + '-' + i; return `<div class="qx-box"><label for="${id}">${b[0] ? `<b>${esc(b[0])}</b> ` : ''}${esc(b[1])}</label>${short ? `<input id="${id}" class="inp" data-qin="mw" data-qi="${qi}" data-qb="${i}" value="${esc(v)}" autocomplete="off" ${c ? 'disabled' : ''}>` : `<textarea id="${id}" class="write" rows="${Math.min(9, Math.max(3, Math.round((b[3] || b[2]) / 14)))}" data-qin="mw" data-qi="${qi}" data-qb="${i}" ${c ? 'disabled' : ''}>${esc(v)}</textarea>`}<span class="wc${wcCls(b, words(v))}" data-qxwc="${qi}-${i}">${wcText(b, words(v))}</span>${c ? `<div class="qx-sam"><b>${esc(T('qxSample', 'Bài mẫu'))}</b>${esc(b[4])}</div>` : ''}</div>`; }).join('')}</div>${checksHTML(q, s, qi)}`;
        },
        click(q, s, d) { if (d.qa !== 'ck') return false; s.ck[+d.qv] = !s.ck[+d.qv]; return true; },
        input(q, s, t) { if (t.dataset.qin !== 'mw') return false; const i = +t.dataset.qb; s.vals[i] = t.value; const e = document.querySelector(`[data-qxwc="${t.dataset.qi}-${i}"]`), n = words(t.value); if (e) { e.textContent = wcText(q.boxes[i], n); e.className = 'wc' + wcCls(q.boxes[i], n); } return true; },
        toSpec(q, P) { P.situation = q.sit || ''; P.boxes = q.boxes.map((b) => ({ title: b[0], prompt: b[1], min_words: b[2], max_words: b[3], sample_answer: b[4] })); P.criteria = q.checks; },
        fromSpec(P, out) { out.sit = P.situation || ''; out.boxes = arr(P.boxes).map((b) => [b.title, b.prompt, b.min_words, b.max_words, b.sample_answer]); out.checks = P.criteria; } },

      { code: 'DESCRIBE_PICTURE', k: 'pic', name: 'Tả tranh', phase: 3, soft: true, skill: 'speaking', tone: 't-red', doneLabel: 'Xong, xem bài mẫu', doneMsg: 'Xong! Bạn so với bài mẫu rồi tự chấm nhé.', desc: 'Một hoặc hai tranh, có giờ chuẩn bị và giờ nói, ghi âm để nghe lại, tự chấm (Aptis Speaking Part 2, 3; TOEIC Speaking tả tranh).',
        migrate(q) { q.pics = strs(q.pics).slice(0, 2); q.checks = strs(q.checks); },
        done: (q, s) => s.ph === 'end' && !tooShort(q, s), grade: () => true, answer: (q) => q.sample || '', user: () => '', est: (q) => 10 + (+q.prep || 0) + (+q.lim || 45),
        err(q, e) { if (!strs(q.pics).length) e.push('chưa có tranh'); if (blank(q.q)) e.push('chưa có yêu cầu'); secErr(q, e); if (blank(q.sample)) e.push('chưa có bài mẫu'); },
        body(q, s, o, qi) { const { esc } = root.App; return `<div class="qx-pics n${q.pics.length}">${q.pics.map((p, i) => `<figure>${picHTML(p)}${q.pics.length > 1 ? `<figcaption>${esc(T('qxPicN', 'Tranh {n}', { n: i + 1 }))}</figcaption>` : ''}</figure>`).join('')}</div><div class="qx-ask">${esc(q.q)}</div>${recBar(q, s, !!o.checked && !o.again, qi, o.sn)}${checksHTML(q, s, qi)}`; },
        click: recClick,
        toSpec(q, P) { P.images = q.pics; P.instruction = q.q; P.prep_seconds = +q.prep || 0; P.speak_seconds = +q.lim || 0; P.sample_answer = q.sample || ''; P.criteria = q.checks; },
        fromSpec(P, out) { out.pics = P.images; out.q = P.instruction || ''; out.prep = +P.prep_seconds || 0; out.lim = +P.speak_seconds || 45; out.sample = P.sample_answer || ''; out.checks = P.criteria; } },

      { code: 'READ_ALOUD', k: 'rd', name: 'Đọc đoạn văn', phase: 3, soft: true, skill: 'speaking', tone: 't-red', ownsAudio: true, doneLabel: 'Xong', doneMsg: 'Đọc xong rồi, giỏi lắm!', desc: 'Đọc to cả đoạn trong thời gian cho trước, có giờ chuẩn bị, ghi âm để so với giọng mẫu (TOEIC Speaking câu 1, 2).',
        migrate(q) { q.checks = strs(q.checks); },
        done: (q, s) => s.ph === 'end' && !tooShort(q, s), grade: () => true, answer: (q) => q.s || '', user: () => '', est: (q) => 10 + (+q.prep || 0) + (+q.lim || 45),
        err(q, e) { if (blank(q.s)) e.push('chưa có đoạn văn'); secErr(q, e); },
        body(q, s, o, qi) { const A = root.App, { esc, icon } = A, run = s.ph === 'go' || s.ph === 'ask'; return `<div class="qx-read">${esc(q.s)}</div>${o.exam ? '' : `<div class="row qx-mau"><button class="btn btn-sm b-o" ${at(qi, 'arplay')} ${run ? 'disabled' : ''}>${s.playing ? icon.stop(16) : icon.play(16)} ${s.playing ? 'Dừng' : 'Nghe mẫu'}</button>${A.tts.ok ? A.tts.speedBtn() : ''}</div>`}${recBar(q, s, !!o.checked, qi)}${checksHTML(q, s, qi)}`; },
        click: recClick,
        toSpec(q, P) { P.passage = q.s || ''; P.prep_seconds = +q.prep || 0; P.read_seconds = +q.lim || 0; P.criteria = q.checks; },
        fromSpec(P, out) { out.s = P.passage || ''; out.prep = +P.prep_seconds || 0; out.lim = +P.read_seconds || 45; out.checks = P.criteria; } }
    ]);

    function wcText(b, n) { return b[3] && n > b[3] ? T('qxWcDu', '{n} từ, dài hơn đề yêu cầu ({a} đến {b})', { n, a: b[2] || 1, b: b[3] }) : b[3] ? T('qxWc', '{n} từ, đề yêu cầu {a} đến {b}', { n, a: b[2] || 1, b: b[3] }) : T('qxWcMin', '{n} từ, đề yêu cầu từ {a}', { n, a: b[2] || 1 }); }
    function wcCls(b, n) { return n >= (b[2] || 1) && (!b[3] || n <= b[3]) ? ' ok' : b[3] && n > b[3] ? ' du' : ''; }
    const ARW = (up) => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${up ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'}"/></svg>`;
    /* Ghép với danh sách: cập nhật tại chỗ, không vẽ lại cả trang (giữ ô chọn đang mở, con trỏ) */
    function sync(t, q, s) {
      const box = t.closest && t.closest('.qx-lm'); if (!box) return;
      box.querySelectorAll('select[data-qin="lm"]').forEach((x) => { const v = s.vals[+x.dataset.qb]; x.value = v == null ? '' : v; x.classList.toggle('on', x.value !== ''); });
      if (!q.reuse) box.querySelectorAll('.qx-list li').forEach((li, i) => li.classList.toggle('used', s.vals.some((v) => v != null && v !== '' && +v === i)));
    }
    qt.tbText = tbText; qt.picHTML = picHTML; qt.stopRun = stopRun;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = plug;
  if (root.App && root.App.qt) plug(root.App.qt);
})(typeof window !== 'undefined' ? window : globalThis);
