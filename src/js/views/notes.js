/* Sổ tay của buổi học: Sổ từ vựng + Sổ ngữ pháp, mở dạng ngăn bên phải để không rời trang đang học */
(function (A) {
  const { esc, icon, store } = A;
  const known = () => (store.get().vocab = store.get().vocab || {});
  const words = (S) => { const out = []; S.parts.forEach((p) => p.pages.forEach((q) => { if (q.kind === 'cards') (q.items || []).forEach((it) => out.push(it)); })); return out; };
  const isTh = (q) => q.kind === 'theory' || (q.kind === 'passage' && !!q.plain); /* bảng lý thuyết, hoặc bài giảng dạng chữ có bảng (nội dung từ OLMS) */
  const grammar = (S) => S.parts.filter((p) => /^grammar\d*$/.test(p.key));
  const richTh = (q) => `<section class="nt-th">${q.title ? `<b>${esc(q.title)}</b>` : ''}<div class="rich">${A.rich(q.text)}</div></section>`;
  const speaker = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  const hl = (ex, w) => { const e = esc(ex || ''), k = esc(w); const i = e.toLowerCase().indexOf(k.toLowerCase()); return i < 0 ? e : e.slice(0, i) + '<b>' + e.slice(i, i + k.length) + '</b>' + e.slice(i + k.length); };

  function vocabHTML(S) {
    const W = words(S), K = known(), n = W.filter((w) => K[w[0]]).length;
    if (!W.length) return '<p class="muted">Bài này chưa có thẻ từ vựng.</p>';
    return `<p class="nt-sum">${W.length} từ · đã thuộc <b>${n}</b></p><ul class="nt-words">${W.map((w) => `<li class="${K[w[0]] ? 'on' : ''}"><div class="nt-w"><b>${esc(w[0])}</b><span>${esc(w[1])}</span>${w[2] ? `<small>${hl(w[2], w[0])}</small>` : ''}</div>
      <div class="nt-act"><button class="nt-ib" data-ntsay="${esc(w[0])}" aria-label="Nghe ${esc(w[0])}">${speaker}</button><button class="nt-k" data-ntk="${esc(w[0])}" aria-pressed="${!!K[w[0]]}">${K[w[0]] ? icon.check(14) + ' Đã thuộc' : 'Đã thuộc?'}</button></div></li>`).join('')}</ul>
      <a class="btn b-o btn-sm" href="#/module/tu-vung/so-tay">${icon.cards(16)} Mở toàn bộ Sổ tay của tôi</a>`;
  }
  function grammarHTML(S) {
    const G = grammar(S);
    if (!G.length) return '<p class="muted">Bài này chưa có phần ngữ pháp.</p>';
    return G.map((g) => `<div class="nt-g"><h4>${esc(g.title)}</h4>${g.tips ? `<ul class="nt-tips">${g.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${g.pages.filter(isTh).map((q) => q.kind === 'passage' ? richTh(q) : `<section class="nt-th"><b>${esc(q.title)}</b><div class="table-wrap"><table class="format"><thead><tr>${q.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${q.rows.map((r) => `<tr>${r.map((x, i) => `<td>${q.head[0] === 'Sai' && i === 0 ? `<s style="color:var(--bad)">${esc(x)}</s>` : i === 0 ? `<b>${esc(x)}</b>` : esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${q.note ? `<p class="note">${esc(q.note)}</p>` : ''}</section>`).join('')}</div>`).join('');
  }

  /* Buổi có gì thì hiện sổ đó: có thẻ từ vựng → Sổ từ vựng, có lý thuyết ngữ pháp → Sổ ngữ pháp */
  A.notesHas = (S) => ({ vocab: S.parts.some((p) => p.pages.some((q) => q.kind === 'cards' && (!q.items /* khung buổi chưa tải nội dung */ || q.items.length))), grammar: grammar(S).some((g) => g.th || g.pages.some(isTh)) });
  A.notesBtns = (S, cls) => { const h = A.notesHas(S), w = A.mistakes ? A.mistakes.count(S) : 0; return (h.vocab ? `<button class="${cls}" data-notes="${S.id}:vocab">${icon.cards(15)} Sổ từ vựng</button>` : '') + (h.grammar ? `<button class="${cls}" data-notes="${S.id}:grammar">${icon.book(15)} Sổ ngữ pháp</button>` : '') + (w ? `<button class="${cls} sn-wrong text-redI" data-notes="${S.id}:wrong">${icon.redo(15)} Sổ câu sai <i>${w}</i></button>` : ''); };
  let open = null;
  A.showNotes = (sid, tab) => {
    const S = A.findSession(sid); if (!S) return;
    /* Khóa phụ chưa tải xong nội dung buổi (src/js/sessionsload.js): chờ rồi mở */
    if (A.sessionsThen && !A.sessionsFull(A.courseOfSession(sid))) { A.sessionsThen(() => A.showNotes(sid, tab), A.courseOfSession(sid)); return; }
    const H = Object.assign({}, A.notesHas(S), { wrong: !!A.mistakes && A.mistakes.items(S).length > 0 });
    if (tab === 'wrong') H.wrong = true; /* mở thẳng Sổ câu sai: luôn hiện tab, kể cả khi chưa sai câu nào */
    if (!H.vocab && !H.grammar && !H.wrong) return;
    if (!H[tab]) tab = H.vocab ? 'vocab' : H.grammar ? 'grammar' : 'wrong';
    const TABS = [['vocab', 'Sổ từ vựng'], ['grammar', 'Sổ ngữ pháp'], ['wrong', 'Sổ câu sai']].filter((t) => H[t[0]]);
    const mf = { sk: 'all', st: 'open' };
    const wrongHTML = () => { const list = A.mistakes.items(S), n = A.mistakes.sum(list.filter((x) => x.st === 'open'));
      return `${n ? `<div class="flex items-center justify-between gap-2.5 flex-wrap"><p class="nt-sum">Còn <b>${n}</b> câu sai trong bài này</p><button class="btn btn-sm b-r" data-mk="all:${S.id}">${icon.redo(15)} Làm lại câu sai <i class="ws-badge">${n}</i></button></div>` : ''}${A.mistakes.listHTML(list, mf, 'ses')}
        <a class="btn b-o btn-sm" href="${A.url.mistakes(A.courseOfSession(S.id))}">${icon.redo(16)} Mở Sổ câu sai của cả khóa</a>`; };
    if (open) open.close();
    const prev = document.activeElement;
    const el = document.createElement('div'); el.className = 'nt-back';
    const paint = () => {
      el.innerHTML = `<aside class="nt" role="dialog" aria-modal="true" aria-labelledby="nt-t">
        <header class="nt-h"><div><small>Bài ${S.no} · ${esc(S.title)}</small><h2 id="nt-t">${TABS.length > 1 ? 'Sổ tay bài học' : TABS[0][1]}</h2></div><button class="dlg-x" data-ntclose aria-label="Đóng">×</button></header>
        ${TABS.length > 1 ? `<div class="nt-tabs" role="tablist">${TABS.map((t) => `<button role="tab" data-nttab="${t[0]}" aria-selected="${tab === t[0]}">${t[1]}</button>`).join('')}</div>` : ''}
        <div class="nt-body">${tab === 'grammar' ? grammarHTML(S) : tab === 'wrong' ? wrongHTML() : vocabHTML(S)}</div></aside>`;
    };
    let nha = null; const close = () => { if (nha) { nha(); nha = null; } if (!el.isConnected) return; el.remove(); window.removeEventListener('hashchange', close); document.removeEventListener('keydown', key, true); A.tts.stop(); open = null; if (prev && prev.focus) prev.focus({ preventScroll: true }); };
    const key = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.closest('[data-ntclose]')) return close();
      const t = e.target.closest('[data-nttab]'); if (t) { tab = t.dataset.nttab; paint(); el.querySelector(`[data-nttab="${tab}"]`).focus(); return; }
      const f = e.target.closest('[data-mkf]'); if (f) { const v = f.dataset.mkf, i = v.indexOf(':'); mf[v.slice(0, i)] = v.slice(i + 1); if (v.slice(0, i) === 'st') mf.sk = 'all'; const y = el.querySelector('.nt-body').scrollTop; paint(); el.querySelector('.nt-body').scrollTop = y; return; }
      if (e.target.closest('[data-mk]')) { if (!el.isConnected) return; const y = el.querySelector('.nt-body').scrollTop; paint(); el.querySelector('.nt-body').scrollTop = y; return; }
      const s = e.target.closest('[data-ntsay]'); if (s) { A.tts.play(s.dataset.ntsay); return; }
      const k = e.target.closest('[data-ntk]'); if (k) { const K = known(), w = k.dataset.ntk; if (K[w]) delete K[w]; else K[w] = 1; store.save(); const y = el.querySelector('.nt-body').scrollTop; paint(); el.querySelector('.nt-body').scrollTop = y; }
    });
    paint(); document.body.appendChild(el); nha = A.backLayer ? A.backLayer(() => close()) : null;
    document.addEventListener('keydown', key, true); setTimeout(() => window.addEventListener('hashchange', close), 0);
    open = { close }; (el.querySelector('[data-nttab][aria-selected="true"]') || el.querySelector('[data-ntclose]')).focus();
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-notes]'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); const [sid, tab] = b.dataset.notes.split(':'); A.showNotes(sid, tab || 'vocab');
  }, true);
})(window.App);
