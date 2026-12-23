/* Sổ câu sai riêng của Luyện tập và của Thi thử (sai ở đâu có sổ ở đó, không gom chung với sổ của buổi học).
   Cùng giao diện và cùng nút với Sổ câu sai buổi học: Làm lại câu sai, Làm lại câu này, Đã hiểu, Hỏi Mentor câu này.
   Mỗi câu sai lưu một bản chụp gọn (đề bài, phương án, đáp án, giải thích, chỗ lấy ngữ cảnh) để sổ không phụ thuộc màn làm bài.
   Làm lại ngay trong sổ: chọn lại đáp án (hoặc gõ lại với câu điền), đúng thì câu sang mục Đã xong.
   Dạng câu khác Trắc nghiệm giữ nguyên câu hỏi ở r.qx (A.wbSnap) để làm lại đúng dạng; r.pr = [số ý đúng, tổng ý] khi đúng một phần. */
(function (A) {
  const { esc, icon, store } = A;
  const BOOK = {
    p: { key: 'pwrong', name: 'Luyện tập', url: () => A.url.practiceWrong(), back: '#/luyen-tap' },
    m: { key: 'mwrong', name: 'Thi thử', url: () => A.url.mockWrong(), back: '#/thi-thu' }
  };
  const W = (b) => { const s = store.get(); return (s[BOOK[b].key] = s[BOOK[b].key] || {}); };
  /* Kỳ thi của một câu trong sổ: theo đề nguồn (src); câu Luyện nhanh, luyện theo dạng thuộc ngân hàng VSTEP */
  const exOf = (r) => { const T = A.practiceOf(r.src) || (A.MOCKS || []).find((x) => x.id === r.src); return T ? A.examOf(T) : 'VSTEP'; };
  const norm = (s) => String(s || '').toLowerCase().replace(/[’‘`´ʼ′']/g, '').replace(/[^a-z0-9.:, ]/g, ' ').replace(/\s+/g, ' ').trim();

  /* Ghi kết quả một câu: sai thì vào sổ (hoặc tăng số lần sai), đúng thì câu đang mở chuyển sang Đã xong */
  A.wbook = {
    note(b, key, ok, make) {
      const B = W(b), e = B[key];
      if (ok) { if (e && e.st === 'open') { e.st = 'fixed'; e.t = Date.now(); } return; }
      B[key] = Object.assign(make(), { st: 'open', n: ((e && e.n) || 0) + 1, t: Date.now() });
    },
    save: () => store.save(),
    count: (b, src, ex) => Object.values(W(b)).filter((x) => x.st === 'open' && (!src || x.src === src) && (!ex || exOf(x) === ex)).length,
    /* Trang Luyện tập, Thi thử gọi khi đổi kỳ thi: sổ mở ra lọc sẵn theo kỳ thi đang xem */
    exam(b, ex) { const SK = 'itts-wb-' + b; const f = JSON.parse(sessionStorage.getItem(SK) || '{}'); if (f.ex !== ex) { f.ex = ex; sessionStorage.setItem(SK, JSON.stringify(f)); } },
    /* Nút dẫn vào sổ, đã lọc sẵn theo một đề (dùng ở màn kết quả) */
    link(b, src, label) {
      const n = A.wbook.count(b, src); if (!n) return '';
      return `<button class="btn b-r" data-wbgo="${b}:${esc(src || '')}">${icon.redo(16)} ${label || 'Làm lại câu sai'} <i class="ws-badge">${n}</i></button>`;
    }
  };

  /* Ngữ cảnh của câu: đoạn văn đọc, bài nghe (đọc to bằng máy), thông báo, tài liệu */
  /* redo: đang làm lại câu này thì đoạn văn (câu Đọc) mở sẵn như Luyện tập (RULES.passageOpen) */
  function ctxHTML(r, redo) {
    const c = r.ctx || {}; let out = '';
    if (c.k === 'pp') { const T = A.practiceOf(c.id); if (T && T.passage) out = `<b>${esc(T.passage.title)}</b>${T.passage.text.map((p, i) => `<p><b>${i + 1}</b> ${esc(p)}</p>`).join('')}`; }
    if (c.k === 'mr') { const T = (A.MOCKS || []).find((x) => x.id === c.id), P = T && T.R && T.R[c.pass]; if (P) out = `<b>${esc(P.title)}</b>${(Array.isArray(P.text) ? P.text : [P.text]).map((p) => `<p>${esc(p)}</p>`).join('')}`; }
    if (c.k === 'a2') {
      const T = (A.MOCKS || []).find((x) => x.id === c.id), P = T && T.secs && T.secs[c.si] && T.secs[c.si].parts[c.pi];
      if (P && P.type === 'sets') { const s = (P.sets || [])[c.set]; if (s) return A.mockSets.context(s) + (r.au ? `<button class="btn btn-sm b-o" data-wbplay="${esc(r.k)}">${icon.headphones(15)} Nghe lại</button>` : ''); }
      if (P && P.audio == null) {
        if (P.text) out += (Array.isArray(P.text) ? P.text : [P.text]).map((p) => `<p>${esc(p)}</p>`).join('');
        if (P.notices) out += P.notices.map((x) => `<p><b>${esc(x[0])}</b> ${esc(x[1])}</p>`).join('');
        if (P.docs) out += P.docs.map((d) => `<p><b>${esc(d.h)}</b><br>${esc(d.body)}</p>`).join('');
      }
    }
    const au = r.au ? `<button class="btn btn-sm b-o" data-wbplay="${esc(r.k)}">${icon.headphones(15)} Nghe lại</button>` : '';
    return (out ? `<details class="ws-ctx"${redo && !r.au && A.rule('passageOpen') !== false ? ' open' : ''}><summary>${icon.book ? icon.book(14) : ''} Xem đoạn văn</summary><div class="ws-ctx-b">${out}</div></details>` : '') + au;
  }

  /* Câu hỏi gốc của dạng khác Trắc nghiệm: bản chụp r.qx, câu ghi từ trước khi có bản chụp thì tìm theo khóa "<đề>:<số>" */
  const qxOf = (r) => { if (r.qx) return r.qx; const m = /^(.*):(\d+)$/.exec(r.k || ''), T = m && A.practiceOf(m[1]), q = T && T.qs && T.qs[+m[2]]; return A.qIsT(q) ? q : null; };
  const seen = {}; /* câu đã bấm Xem đáp án */
  const tries = {}; /* câu đang làm lại trong sổ: { key: { v, res, s: trạng thái làm bài của qt.js, pt } } */
  let fixAll = false;
  function card(b, r, open) {
    const qx = qxOf(r), id = r.k, tr = tries[id], redo = fixAll && r.st === 'open' || !!tr, L = 'ABCDEFGHIJ';
    const meta = `${esc(r.src_t || '')}${r.pt ? ' · ' + esc(r.pt) : ''}${r.sk ? ' · ' + esc(r.sk) : ''}${r.qn ? ' · Câu ' + r.qn : ''}${r.ty ? ' · ' + esc(r.ty) : ''}`;
    const badge = r.st === 'open' ? (r.pr ? `<span class="ws-pt">${esc(A.uiTx('ptBook', { dung: r.pr[0], tong: r.pr[1] }))}</span>` : '') + (r.n > 1 ? `<span class="ws-n">Sai ${r.n} lần</span>` : '') : `<span class="ws-done">${icon.check(13)} ${r.st === 'got' ? 'Đã hiểu' : 'Đã làm lại đúng'}</span>`;
    const right = r.opts ? (r.opts.length > 4 || r.letters ? r.opts[r.a] : L[r.a] + '. ' + r.opts[r.a]) : (r.ans || [])[0];
    let ans;
    if (redo && (!tr || tr.res == null)) {
      const s = qx && ((tr && tr.s) || A.qt.fresh(qx)), can = qx && A.qt.done(qx, s);
      ans = qx
        ? `<div class="ws-qx" data-wbq="${b}|${esc(id)}">${A.qt.body(qx, s, { checked: false, qi: '' })}<button class="btn btn-sm ${can ? 'b-g' : 'b-x'}" data-wbtry="${b}|${esc(id)}|" ${can ? '' : 'disabled'}>Kiểm tra</button></div>`
        : r.opts
        ? `<div class="ws-opts">${r.opts.map((o, i) => `<button class="opt${tr && tr.v === i ? ' sel' : ''}" data-wbtry="${b}|${esc(id)}|${i}">${r.letters ? '' : `<span class="key">${L[i]}</span>`}<span>${esc(o)}</span></button>`).join('')}</div>`
        : `<div class="ws-fill"><input class="inp" data-wbin="${esc(id)}" placeholder="Gõ lại đáp án…" autocomplete="off" spellcheck="false"><button class="btn btn-sm b-g" data-wbtry="${b}|${esc(id)}|">Kiểm tra</button></div>`;
    } else if (r.st === 'open' && !tr && !seen[id]) {
      ans = r.u ? `<div class="ws-ans"><span class="ws-u">${icon.x(14)} Bạn chọn: <s>${esc(r.u)}</s></span></div>` : '';
      return shell(`<div class="ws-acts"><button class="btn btn-sm b-o" data-wb="redo|${b}|${esc(id)}">${icon.redo(15)} Làm lại</button><button class="btn btn-sm b-q" data-wb="see|${b}|${esc(id)}">${esc(A.uiTx('wbSee'))}</button></div>`);
    } else {
      const fb = tr && tr.res != null ? `<p class="ws-fb ${tr.res ? 'ok' : tr.pt ? 'some' : 'no'}">${tr.res ? icon.check(15) + ' Đúng rồi! Câu đã chuyển sang mục Đã xong.' : (tr.pt ? icon.info(15) : icon.x(15)) + ' ' + (tr.pt ? esc(A.uiTx('ptNo', { dung: tr.pt[0], tong: tr.pt[1] })) + ' Bạn xem lại chỗ chưa đúng nhé.' : 'Chưa đúng, bạn xem giải thích bên dưới nhé.')}</p>` : '';
      if (qx && tr && tr.s) ans = `${fb}<div class="ws-qx">${A.qt.body(qx, tr.s, { checked: true, qi: '' })}</div>${r.ex ? `<p class="ws-ex">${esc(r.ex)}</p>` : ''}`;
      else ans = `${fb}<div class="ws-ans">${tr && tr.res ? '' : tr && tr.v != null && r.opts ? `<span class="ws-u">${icon.x(14)} Bạn chọn: <s>${esc(r.opts[tr.v])}</s></span>` : r.u != null ? `<span class="ws-u">${icon.x(14)} ${r.u === '' ? 'Bạn chưa làm' : `Bạn chọn: <s>${esc(r.u)}</s>`}</span>` : ''}${tr && tr.res != null ? `<span class="ws-a">${icon.check(14)} Đáp án: <b>${esc(right)}</b></span></div>${r.ex ? `<p class="ws-ex">${esc(r.ex)}</p>` : ''}` : `</div><details class="ws-key"><summary>${esc(A.uiTx('wsKey'))}</summary><span class="ws-a">${icon.check(14)} <b>${esc(right)}</b></span>${r.ex ? `<p class="ws-ex">${esc(r.ex)}</p>` : ''}</details>`}`;
    }
    const acts = `<div class="ws-acts">${redo && (!tr || tr.res == null) ? '' : `<button class="btn btn-sm b-o" data-wb="redo|${b}|${esc(id)}">${icon.redo(15)} Làm lại câu này</button>`}${r.st === 'open' ? `<button class="btn btn-sm b-o" data-wb="got|${b}|${esc(id)}">${icon.check(15)} Đã hiểu</button>` : `<button class="btn btn-sm b-o" data-wb="reopen|${b}|${esc(id)}">Đưa lại vào danh sách</button>`}${A.askBtn(`data-wb="ask|${b}|${esc(id)}"`)}</div>`;
    return shell(acts);
    function shell(acts) { return `<details class="ws-card${r.st === 'open' ? '' : ' done'}"${open || redo ? ' open' : ''}><summary><span class="ws-meta">${meta}</span>${badge}<span class="ws-sq">${esc(r.q)}</span></summary>
      <div class="ws-q">${esc(r.q)}</div><div class="ws-ctxrow">${ctxHTML(r, redo)}</div>${ans}${acts}</details>`; }
  }

  /* Trang sổ: lọc theo đề, kỹ năng, trạng thái */
  A.views.wbook = (b) => {
    const B = BOOK[b], SK = 'itts-wb-' + b;
    const f = Object.assign({ src: 'all', sk: 'all', st: 'open', ex: 'all' }, JSON.parse(sessionStorage.getItem(SK) || '{}'));
    const keep = () => sessionStorage.setItem(SK, JSON.stringify(f));
    fixAll = false; [tries, seen].forEach((o) => Object.keys(o).forEach((k) => delete o[k]));
    return {
      title: 'Sổ câu sai', crumb: [B.back, B.name], edit: () => (b === 'm' ? '#/soan/thi-thu' : '#/soan/luyen-tap'),
      path: () => B.url(),
      html() {
        const all0 = Object.keys(W(b)).map((k) => Object.assign({ k }, W(b)[k])), exs = [...new Set(all0.map(exOf))].sort();
        if (f.ex !== 'all' && (exs.length < 2 || !exs.includes(f.ex))) f.ex = 'all';
        const all = all0.filter((r) => f.ex === 'all' || exOf(r) === f.ex).sort((x, y) => (x.src_o || 0) - (y.src_o || 0) || (x.o || 0) - (y.o || 0));
        const srcs = []; all.forEach((r) => { if (!srcs.some((s) => s[0] === r.src)) srcs.push([r.src, r.src_t]); });
        if (f.src !== 'all' && !srcs.some((s) => s[0] === f.src)) f.src = 'all';
        const inSrc = all.filter((r) => f.src === 'all' || r.src === f.src), open = inSrc.filter((r) => r.st === 'open');
        const pool = f.st === 'done' ? inSrc.filter((r) => r.st !== 'open') : open;
        const sks = []; pool.forEach((r) => { if (r.sk && !sks.includes(r.sk)) sks.push(r.sk); });
        if (f.sk !== 'all' && !sks.includes(f.sk)) f.sk = 'all';
        const shown = pool.filter((r) => f.sk === 'all' || r.sk === f.sk), PW = A.pager('wb-' + b, shown, { key: [f.ex, f.src, f.st, f.sk].join('|') });
        const chip = (k, v, label, n) => `<button class="ws-chip" data-wbf="${k}|${esc(v)}" aria-pressed="${f[k] === v}">${label}${n != null ? ` <i>${n}</i>` : ''}</button>`;
        const head = A.pageHead({ mood: 'think', eyebrow: B.name, title: 'Sổ câu sai', sub: `Câu sai khi ${b === 'p' ? 'luyện đề và luyện nhanh' : 'thi thử (Nghe, Đọc)'}, kèm đáp án và giải thích. Làm lại đúng thì câu đó chuyển sang Đã xong.`,
          aside: open.length ? `<button class="btn b-r" data-wb="fix|${b}|">${icon.redo(16)} ${fixAll ? 'Thôi làm lại' : 'Làm lại câu sai'} <i class="ws-badge">${open.length}</i></button>` : '' });
        if (!all0.length) return `<div class="stack ws-page">${head}${A.wrongTabs(b)}<div class="card pad"><div class="ws-empty">${A.cam ? A.cam('happy', 64) : ''}<p>Chưa có câu sai nào. ${b === 'p' ? 'Làm đề Đọc, Nghe hoặc Luyện nhanh' : 'Làm xong một đề thi thử'}, câu sai sẽ tự được lưu vào đây.</p><a class="btn b-o" href="${B.back}">Về ${B.name}</a></div></div></div>`;
        return `<div class="stack ws-page">${head}${A.wrongTabs(b)}
          ${exs.length > 1 ? `<div class="ws-f">${chip('ex', 'all', 'Mọi kỳ thi', all0.filter((r) => r.st === 'open').length)}${exs.map((e) => chip('ex', e, e, all0.filter((r) => r.st === 'open' && exOf(r) === e).length)).join('')}</div>` : ''}
          ${srcs.length > 1 ? `<div class="ws-f">${chip('src', 'all', b === 'p' ? 'Mọi bài' : 'Mọi đề')}${srcs.map((s) => chip('src', s[0], esc(s[1]))).join('')}</div>` : ''}
          <div class="card pad"><div class="ws-f">${chip('st', 'open', 'Còn sai', open.length)}${chip('st', 'done', 'Đã xong', inSrc.length - open.length)}</div>
          ${sks.length > 1 ? `<div class="ws-f">${chip('sk', 'all', 'Tất cả', pool.length)}${sks.map((s) => chip('sk', s, esc(s), pool.filter((r) => r.sk === s).length)).join('')}</div>` : ''}
          ${shown.length ? `<div class="ws-list" data-pgl="wb-${b}">${PW.rows.map((r, i) => card(b, r, i === 0)).join('')}</div>${PW.html}` : `<p class="ws-none">${f.st === 'open' ? 'Không còn câu sai nào ở mục này. Giỏi lắm!' : 'Chưa có câu nào ở mục này.'}</p>`}
          ${f.st === 'open' && shown.length ? '<p class="ws-foot">Khi bạn bấm “Đã hiểu” hoặc làm lại đúng, câu đó sẽ chuyển sang mục Đã xong.</p>' : ''}</div></div>`;
      },
      onClick(btn) {
        const d = btn.dataset;
        if (d.qa != null && d.qi != null) {
          /* Làm lại dạng khác Trắc nghiệm: chỉ vẽ lại ô của câu đó, các thẻ khác giữ nguyên đang mở hay đóng */
          const box = btn.closest('[data-wbq]'); if (!box) return;
          const r = W(b)[box.dataset.wbq.split('|')[1]], id = box.dataset.wbq.split('|')[1], qx = r && qxOf(Object.assign({ k: id }, r)); if (!qx) return;
          const t = tries[id] = tries[id] || { v: null, res: null }, dd = Object.assign({}, d); t.s = t.s || A.qt.fresh(qx);
          const paint = () => { const x = document.querySelector(`[data-wbq="${CSS.escape(box.dataset.wbq)}"]`); if (!x || t.res != null) return; const can = A.qt.done(qx, t.s); x.innerHTML = `${A.qt.body(qx, t.s, { checked: false, qi: '' })}<button class="btn btn-sm ${can ? 'b-g' : 'b-x'}" data-wbtry="${b}|${esc(id)}|" ${can ? '' : 'disabled'}>Kiểm tra</button>`; };
          A.qt.click(qx, t.s, d, paint); paint(); A.qt.refocus(document.querySelector(`[data-wbq="${CSS.escape(box.dataset.wbq)}"]`), dd); return;
        }
        if (d.wbf) { const [k, v] = d.wbf.split('|'); f[k] = v; if (k !== 'sk') f.sk = 'all'; keep(); return true; }
        if (d.wbplay) { const r = W(b)[d.wbplay]; if (r && r.au) { if (!A.tts.play(r.au)) A.toast('Trình duyệt này chưa hỗ trợ đọc to.'); } return; }
        if (d.wbtry) {
          const [, id, v] = d.wbtry.split('|'), r = W(b)[id]; if (!r) return;
          let ok;
          const qx = qxOf(Object.assign({ k: id }, r));
          if (qx) {
            const t = tries[id] || {}, s = t.s; if (!s || !A.qt.done(qx, s)) return;
            const p = A.qPts(qx, s); ok = A.qt.grade(qx, s); A.qt.stop();
            tries[id] = { s, res: ok, pt: !ok && p.r > 0 && p.n > 1 ? [p.r, p.n] : null }; A.tieng(ok ? 'ok' : tries[id].pt ? 'some' : 'no');
            if (ok) { r.st = 'fixed'; r.t = Date.now(); delete r.pr; } else { r.n = (r.n || 1) + 1; r.u = A.qt.userText(qx, s); if (tries[id].pt) r.pr = tries[id].pt; else delete r.pr; }
            store.save(); return true;
          }
          if (r.opts) ok = +v === r.a;
          else { const inp = document.querySelector(`[data-wbin="${CSS.escape(id)}"]`), val = inp ? inp.value : ''; if (!val.trim()) return A.toast('Gõ đáp án trước nhé.'); ok = (r.ans || []).some((x) => norm(x) === norm(val)); }
<<<<<<< HEAD
          tries[id] = { v: r.opts ? +v : null, res: ok }; A.tieng(ok ? 'ok' : 'no');
          if (ok) { r.st = 'fixed'; r.t = Date.now(); A.toast(A.uiTx('wbOk'), 'ok'); } else r.n = (r.n || 1) + 1;
=======
          tries[id] = { v: r.opts ? +v : null, res: ok };
          if (ok) { r.st = 'fixed'; r.t = Date.now(); A.toast(A.uiTx('wbOk'), 'ok'); } else { if (r.opts) r.u = r.opts[+v]; r.n = (r.n || 1) + 1; }
>>>>>>> origin/main
          store.save(); return true;
        }
        if (d.wb) {
          const [act, , id] = d.wb.split('|'), r = W(b)[id];
          if (act === 'fix') { fixAll = !fixAll; Object.keys(tries).forEach((k) => delete tries[k]); f.st = 'open'; keep(); return true; }
          if (!r) return;
          if (act === 'see') { seen[id] = 1; return true; }
          if (act === 'redo') { tries[id] = { v: null, res: null }; return true; }
          if (act === 'got') { r.st = 'got'; r.t = Date.now(); delete tries[id]; store.save(); A.toast('Đã chuyển sang mục Đã xong'); return true; }
          if (act === 'reopen') { r.st = 'open'; r.t = Date.now(); delete tries[id]; store.save(); return true; }
          if (act === 'ask') { const ans = r.opts ? r.opts[r.a] : (r.ans || [])[0]; A.mentorAsk({ where: `${r.src_t || 'Sổ câu sai'}${r.qn ? ' · Câu ' + r.qn : ''}`, part: r.src_t, q: r.q, mine: r.u || '', right: ans || '' }); return; }
        }
      },
      onInput(e) {
        const t = e.target, box = t.dataset && t.dataset.qin != null && t.closest('[data-wbq]'); if (!box) return;
        const id = box.dataset.wbq.split('|')[1], r = W(b)[id], qx = r && qxOf(Object.assign({ k: id }, r)); if (!qx) return;
        const y = tries[id] = tries[id] || { v: null, res: null }; y.s = y.s || A.qt.fresh(qx); A.qt.input(qx, y.s, t);
        const k = box.querySelector('[data-wbtry]'), can = A.qt.done(qx, y.s); if (k) { k.disabled = !can; k.className = 'btn btn-sm ' + (can ? 'b-g' : 'b-x'); }
      },
      unmount() { if (A.qt) A.qt.stop(); },
      onKey(e) { const t = e.target; if (t.dataset && t.dataset.wbin != null && e.key === 'Enter') { const bt = t.parentElement.querySelector('[data-wbtry]'); if (bt) bt.click(); } }
    };
  };

  /* Nút "Làm lại câu sai" ở màn kết quả: mở sổ, lọc sẵn theo đề vừa làm */
  document.addEventListener('click', (e) => {
    const g = e.target.closest && e.target.closest('[data-wbgo]'); if (!g) return;
    e.preventDefault(); e.stopPropagation();
    const [b, src] = g.dataset.wbgo.split(':'); if (!BOOK[b]) return;
    sessionStorage.setItem('itts-wb-' + b, JSON.stringify({ src: src || 'all', sk: 'all', st: 'open' }));
    A.loc.hash = BOOK[b].url();
  }, true);
})(window.App);
