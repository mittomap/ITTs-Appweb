/* Thử ngay trên Trang chủ khách (anh 18/12/2026: "Trang chủ khách quan trọng, khối Module chưa đẹp, cơ chế trải nghiệm chưa đủ tốt").
   Mỗi module có một khung thử nhỏ chạy bằng dữ liệu thật của app (bài dùng thử đầu tiên): khách thao tác ngay trong thẻ, không cần tài khoản.
   A.gTryMini(id): khung thử của một module.
   Thao tác bắt bằng một bộ nghe chung (data-gt), không vẽ lại trang. Chữ: admin › Chữ trên app (gt*). */
(function (A) {
  const { esc, icon } = A;
  const T = (k, d, v) => String((A.UI_TEXT || {})[k] || d).replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m));
  const norm = (s) => String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const shuffle = (L) => { const o = [1, 3, 0, 2, 4, 5, 6, 7].filter((i) => i < L.length); return o.length === L.length ? o.map((i) => L[i]) : L.slice().reverse(); }; /* thứ tự xáo cố định, không trùng thứ tự đúng */
  /* Đánh dấu đã thử (dùng cho danh sách việc thử của khách, lưu trên máy, chuyển sang tài khoản khi đăng ký cùng dữ liệu khách) */
  const KEY = 'itts-gtry';
  A.gTried = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
  const mark = (id) => { const o = A.gTried(); if (o[id]) return; o[id] = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* bỏ qua */ } document.dispatchEvent(new CustomEvent('gtry', { detail: id })); };

  /* Dữ liệu bài thử đầu của từng module */
  const D = {
    vocab: () => { const t = (A.VTOPICS || [])[0]; return t ? t.words.slice(0, 5).map((w) => ({ w: w[0], ty: w[1], ph: w[2], em: w[3], vi: w[5], ex: w[9] })) : []; },
    type: () => { const L = (A.copyTexts ? A.copyTexts() : []).filter((x) => x.lv === 'short'); return (L.find((x) => x.text.length < 70) || L[0] || { text: 'Keep your cover letter to one page.' }).text; },
    dict: () => { const c = (((A.CHEP || [])[0] || {}).s || [])[0]; return c || ['I prepared answers to common questions before my interview.', '']; },
    pic: (k) => ((A.PIC_SETS || [])[k || 0] || (A.PIC_SETS || [])[0] || { words: [['🍎', 'apple', 'quả táo']] }).words.slice(0, 4),
    shadow: () => ((A.SHADOW || [])[0] || { s: ['My name is Lan.'] }).s[0],
    phrase: () => { const p = ((A.PHRASES || [])[0] || { p: [['I am writing to enquire about the course.', '']] }).p[0]; return { en: p[0], vi: p[1] }; }
  };

  const ART = { vocab: 'cards', type: 'keyboard', dict: 'headphones', pic: 'image', shadow: 'mic', phrase: 'quote' };
  /* Hình của một từ: địa chỉ ảnh (từ OLMS) hoặc emoji */
  const hinh = (x) => (/^(https?:|assets\/)/.test(x) ? `<img src="${esc(A.anhNho(x, 256))}" alt="" onerror="this.remove()">` : x);
  const box = (id, inner) => `<div class="gt-box" data-gtm="${id}">${inner}</div>`;
  const play = (txt, file) => (!A.tts || (!A.tts.ok && !file) ? '' : `<button type="button" class="gt-play" data-gt="say" data-say="${esc(txt)}" aria-label="${esc(T('gtListen', 'Nghe'))}">${icon.volume(18)}</button>`);

  A.gTryMini = (id, o) => {
    o = o || {};
    if (id === 'vocab') {
      const L = D.vocab(); if (!L.length) return '';
      const w = L[0];
      return box(id, `<div class="gt-flip" data-i="0" data-n="${L.length}"><div class="gt-fw flex items-center gap-3 bg-card rounded-10 px-3 py-2.5 [&>div]:flex-1"><span class="gt-em" aria-hidden="true">${hinh(w.em)}</span><div><b class="text-18">${esc(w.w)}</b> <small class="muted">${esc(w.ty)} · ${esc(w.ph)}</small><p class="gt-vi mx-0 mt-1 mb-0 text-[13.5px]" hidden>${esc(w.vi)} · <i>${esc(w.ex)}</i></p></div>${play(w.w)}</div>
        <div class="gt-row"><button type="button" class="btn btn-sm b-o" data-gt="flip">${esc(T('gtFlip', 'Xem nghĩa'))}</button><button type="button" class="btn btn-sm b-o" data-gt="vnext">${esc(T('gtNextW', 'Từ tiếp'))} ${icon.next(14)}</button><small class="muted gt-cnt">1/${L.length}</small></div><p class="gt-res muted" aria-live="polite"></p></div>`);
    }
    if (id === 'type') {
      const s = D.type();
      return box(id, `<p class="gt-src m-0 text-15 leading-[1.5] bg-card rounded-10 px-2.5 py-2" data-src="${esc(s)}">${esc(s)}</p><input class="gt-in w-full text-16 px-2.75 py-2.25 rounded-10 border border-line2 bg-card text-ink" data-gt-in="type" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(T('gtTypeL', 'Gõ lại câu trên'))}" placeholder="${esc(T('gtTypeP', 'Bạn gõ lại câu trên để đo tốc độ'))}"><p class="gt-res muted" aria-live="polite"></p>`);
    }
    if (id === 'dict') {
      const s = D.dict();
      if (!s[1] && !(A.tts && A.tts.ok)) return box(id, `<p class="gt-res">${esc(T('gtNoTts', 'Trình duyệt này chưa đọc được câu mẫu. Bạn vẫn thử được module trong app trên Chrome, Safari hoặc Edge.'))}</p>`);
      return box(id, `<div class="gt-row">${play(s[1] || s[0], 1)}<span class="muted">${esc(T('gtDictH', 'Bạn bấm nghe rồi gõ lại câu nghe được'))}</span></div><input class="gt-in w-full text-16 px-2.75 py-2.25 rounded-10 border border-line2 bg-card text-ink" data-gt-in="dict" data-ans="${esc(s[0])}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(T('gtDictL', 'Gõ câu vừa nghe'))}"><div class="gt-row"><button type="button" class="btn btn-sm b-o" data-gt="dcheck">${esc(T('gtCheck', 'Kiểm tra'))}</button><p class="gt-res muted" aria-live="polite"></p></div>`);
    }
    if (id === 'pic') {
      const L = D.pic(o.set), w = L[0];
      return box(id, `<div class="gt-pic" data-i="0" data-words="${esc(JSON.stringify(L))}"><span class="gt-em text-56" aria-hidden="true">${w[0]}</span><div class="flex-1 flex flex-col gap-1.5 min-w-0"><p class="gt-mask m-0 [font:600_18px/1_ui-monospace,monospace] tracking-[1px]" aria-hidden="true">${w[1].replace(/\S/g, '_').split('').join(' ')}</p><input class="gt-in w-full text-16 px-2.75 py-2.25 rounded-10 border border-line2 bg-card text-ink" data-gt-in="pic" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(T('gtPicL', 'Gõ từ tiếng Anh của hình'))}" placeholder="${esc(T('gtPicP', 'Từ tiếng Anh là…'))}"><div class="gt-row"><button type="button" class="btn btn-sm b-o" data-gt="hint">${esc(T('gtHint', 'Gợi ý 1 chữ'))}</button><p class="gt-res muted" aria-live="polite"></p></div></div></div>`);
    }
    if (id === 'shadow') {
      const s = D.shadow(), canRec = !!(navigator.mediaDevices && window.MediaRecorder);
      if (!canRec) return box(id, `<p class="gt-src m-0 text-15 leading-[1.5] bg-card rounded-10 px-2.5 py-2">“${esc(s)}”</p><div class="gt-row">${play(s)}</div><p class="gt-res muted">${esc(T('gtNoMic2', 'Bạn nghe câu mẫu rồi đọc to theo. Trình duyệt này chưa ghi âm được nên bạn chưa nghe lại được giọng mình.'))}</p>`);
      return box(id, `<p class="gt-src m-0 text-15 leading-[1.5] bg-card rounded-10 px-2.5 py-2">“${esc(s)}”</p><div class="gt-row">${play(s)}<button type="button" class="btn btn-sm b-o" data-gt="rec">${icon.mic(15)} <span>${esc(T('gtRec', 'Nói theo (5 giây)'))}</span></button><button type="button" class="btn btn-sm b-o" data-gt="mine" hidden>${icon.play(15)} ${esc(T('gtMine', 'Nghe lại giọng bạn'))}</button></div><p class="gt-res muted" aria-live="polite">${esc(T('gtShH', 'Bạn nghe câu mẫu, bấm Nói theo rồi đọc to. Bản ghi âm chỉ lưu trên máy này.'))}</p>`);
    }
    if (id === 'phrase') {
      const p = D.phrase(), toks = p.en.split(/\s+/), parts = [];
      for (let i = 0; i < toks.length; i += Math.ceil(toks.length / 4)) parts.push(toks.slice(i, i + Math.ceil(toks.length / 4)).join(' '));
      return box(id, `<p class="muted m-0 text-[13.5px]">${esc(p.vi)}</p><p class="gt-built m-0 min-h-11 bg-card rounded-10 px-2.5 py-2 text-[14.5px]" data-ans="${esc(parts.join(' '))}" aria-live="polite"></p><div class="flex flex-wrap gap-1.5">${shuffle(parts).map((x) => `<button type="button" class="gt-chip text-[13.5px] min-h-10 px-3 py-1.5 rounded-full [border:0] bg-card text-ink cursor-pointer [box-shadow:var(--shadow)]" data-gt="chip">${esc(x)}</button>`).join('')}</div><div class="gt-row"><button type="button" class="btn btn-sm b-o" data-gt="pclear">${esc(T('gtRedo', 'Ghép lại'))}</button><p class="gt-res muted"></p></div>`);
    }
    return '';
  };

  /* Thẻ module có khung thử: tên, một câu nói module làm gì, nhãn số bài thử, khung thử, chân thẻ (mở bài đầy đủ, giá) */
  A.gModCard = (M, opt) => {
    const o = opt || {}, tr = T('gModTrial', 'Dùng thử {n} {don} miễn phí', { n: M.trial, don: (M.unit || 'bài') + ' đầu' + (M.id === 'type' ? ' mỗi mức' : '') });
    const done = A.gTried()[M.id];
    return `<article class="card gm-card" style="--mc:${M.color};--mt:${M.tint}" data-gmc="${M.id}"><div class="flex gap-2.5 items-center [&_h3]:text-16 [&_h3]:m-0"><span class="w-9.5 h-9.5 rounded-11 grid place-items-center bg-[color-mix(in_srgb,var(--mc)_14%,var(--card))] text-[color:var(--mc)] flex-none">${icon[ART[M.id] || 'cards'](20)}</span><div><h3>${esc(M.name)}</h3><small class="gm-tr" data-gtl="${esc(tr)}">${done ? `${icon.check(13)} ${esc(T('gtDone', 'Bạn đã thử'))}` : esc(tr)}</small></div></div>
      ${o.noDesc ? '' : `<p class="text-[13.5px] m-0 muted">${esc(String(M.desc || '').replace(/^([\s\S]*?\.)\s[\s\S]*$/, '$1'))}</p>`}
      ${A.gTryMini(M.id, o)}
      <div class="mt-auto flex items-center justify-between gap-2"><a class="btn btn-sm b-o" href="${M.href}">${esc(T('gtOpen', 'Vào module'))} ${icon.next(14)}</a><button type="button" class="b-link gm-buy [font-family:inherit] [line-height:inherit] [font-style:inherit] text-[13.5px] font-semibold text-mute [border:0] [background:none] px-0 py-1.5 cursor-pointer" data-buymod="${M.id}">${esc(A.modCanBuy && A.modCanBuy() ? T('gtBuy', 'Mua {gia}', { gia: A.money(M.price) }) : T('gtBuyWith', 'Mua kèm khóa · {gia}', { gia: A.money(M.price) }))}</button></div></article>`;
  };

  /* Khối "Thử ngay 6 module": tiêu đề, lời mời tạo tài khoản khi khách đã thử từ 2 module (lấy ý phương án C, anh chọn 18/12/2026), lưới thẻ.
     L: danh sách module (mặc định mọi module); khách thì có lời mời, đã đăng nhập thì không. */
  A.gTryN = () => Object.keys(A.gTried()).filter((k) => A.MODULES && A.MODULES[k]).length;
  const nudge = () => { const n = A.gTryN(); return A.auth && A.auth.guest && n >= 2 ? `<p class="flex items-center gap-2.5 flex-wrap m-0 px-3.5 py-2.5 rounded-12 bg-[color-mix(in_srgb,var(--grn)_9%,var(--card))] text-14 [&>svg]:text-grn [&>svg]:flex-none [&_span]:flex-1 [&_span]:min-w-50">${icon.check(15)}<span>${esc(T('gtNudge', 'Bạn đã thử {n} module. Bạn tạo tài khoản miễn phí để lưu lại phần đã làm nhé.', { n }))}</span><button type="button" class="btn btn-sm b-o" data-login="" data-login-tab="signup">${esc(T('gtT2btn', 'Tạo tài khoản miễn phí'))}</button></p>` : ''; };
  A.gModsSection = (L, title, sub) => {
    L = L || A.modBan(); if (!L.length) return '';
    return `<section class="stack" id="g-mods" aria-labelledby="g-mods-h"><div class="sec-h"><h2 id="g-mods-h">${esc(title)}</h2><span class="muted" style="font-size:14px">${esc(sub)}</span></div><div class="gm-grid grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3.5 items-stretch max-700:flex max-700:items-start max-700:overflow-x-auto max-700:[scroll-snap-type:x_mandatory] max-700:gap-3 max-700:pb-1.5 max-700:-mx-4 max-700:px-4">${L.map((M) => A.gModCard(M)).join('')}</div><div data-gt-nudge>${nudge()}</div></section>`;
  };
  /* Hàng module gọn ở Trang chủ của người chưa mua, đã hết hạn: tên và phần dùng thử, không giá, không ô làm thử (anh 23/12/2026: "nó hiển thị rất nhiều thứ"); giá xem ở trang Module */
  A.gModsRow = (L, title) => `<section class="card pad f-open gm-row"><div class="sec-h"><h2>${esc(title)}</h2><a class="muted" style="font-size:14px" href="${A.url.more()}">${esc(T('gmRowAll', 'Xem tất cả'))}</a></div><div class="f-open-g grid [grid-auto-flow:column] [grid-auto-columns:1fr] gap-2.5 max-860:[grid-auto-flow:row] max-860:grid-cols-[1fr_1fr]">${L.map((M) => `<a class="gt-s" href="${M.href}"><span class="gt-s-ic" style="background:${M.tint};color:${M.color}">${icon[ART[M.id] || 'cards'](20)}</span><span><b>${esc(M.name)}</b><small>${esc(T('gmRowTry', 'Thử {n} {don}', { n: A.modTryN ? A.modTryN(M) : M.trial, don: M.unit || 'bài' }))}</small></span>${icon.next(16)}</a>`).join('')}</div></section>`;
  /* Đã thử thì cập nhật ngay nhãn trên thẻ và lời mời, không vẽ lại trang (không mất phần đang làm) */
  document.addEventListener('gtry', () => {
    const tr = A.gTried();
    document.querySelectorAll('.gm-card[data-gmc]').forEach((c) => { const l = c.querySelector('.gm-tr'); if (l && tr[c.dataset.gmc] && !l.dataset.done) { l.dataset.done = 1; l.innerHTML = `${icon.check(13)} ${esc(T('gtDone', 'Bạn đã thử'))}`; } });
    const n = document.querySelector('[data-gt-nudge]'); if (n && !n.innerHTML.trim()) n.innerHTML = nudge();
  });
  /* Bàn phím ảo trên điện thoại: bấm vào ô gõ thì đưa ô lên giữa màn hình */
  document.addEventListener('focusin', (e) => { const i = e.target.closest && e.target.closest('.gt-in'); if (i && matchMedia('(max-width:700px)').matches) setTimeout(() => i.scrollIntoView({ block: 'center', behavior: 'smooth' }), 300); });

  /* ---------- Bộ nghe chung ---------- */
  let rec = null, mine = null;
  const res = (b, html, ok) => { const r = b.closest('.gt-box').querySelector('.gt-res'); if (r) { r.innerHTML = html; r.classList.toggle('ok', !!ok); } };
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-gt]'); if (!b) return;
    const k = b.dataset.gt, bx = b.closest('.gt-box'), id = bx && bx.dataset.gtm;
    if (k === 'say') { if (A.tts) A.tts.play(b.dataset.say); if (id === 'dict' || id === 'shadow') mark(id + '-l'); return; }
    if (k === 'flip' || k === 'vnext') {
      const f = bx.querySelector('.gt-flip'), L = D.vocab();
      if (k === 'flip') { const v = f.querySelector('.gt-vi'); v.hidden = !v.hidden; b.textContent = v.hidden ? T('gtFlip', 'Xem nghĩa') : T('gtHide', 'Ẩn nghĩa'); mark('vocab'); return; }
      const i = (+f.dataset.i + 1) % L.length, w = L[i]; f.dataset.i = i; mark('vocab');
      if (!i) { const r = bx.querySelector('.gt-res'); if (r) r.textContent = T('gtVocEnd', 'Bạn đã xem hết {n} từ học thử. Bạn vào module để học tiếp các topic dùng thử nhé.', { n: L.length }); }
      f.querySelector('.gt-fw').innerHTML = `<span class="gt-em" aria-hidden="true">${hinh(w.em)}</span><div><b class="text-18">${esc(w.w)}</b> <small class="muted">${esc(w.ty)} · ${esc(w.ph)}</small><p class="gt-vi mx-0 mt-1 mb-0 text-[13.5px]" hidden>${esc(w.vi)} · <i>${esc(w.ex)}</i></p></div>${play(w.w)}`;
      f.querySelector('[data-gt="flip"]').textContent = T('gtFlip', 'Xem nghĩa'); f.querySelector('.gt-cnt').textContent = (i + 1) + '/' + L.length; return;
    }
    if (k === 'dcheck') {
      const inp = bx.querySelector('.gt-in'), a = norm(inp.dataset.ans).split(' '), u = norm(inp.value).split(' ').filter(Boolean);
      const ok = a.filter((w, i) => u[i] === w).length;
      res(b, ok === a.length ? `${icon.check(14)} ${esc(T('gtAllOk', 'Đúng hết cả câu!'))}` : esc(T('gtDictR', 'Đúng {a}/{b} từ. Đáp án: {s}', { a: ok, b: a.length, s: inp.dataset.ans })), ok === a.length); A.tieng(ok === a.length ? 'ok' : ok ? 'some' : 'no'); mark('dict'); return;
    }
    if (k === 'hint') {
      const p = bx.querySelector('.gt-pic'), W = JSON.parse(p.dataset.words), w = W[+p.dataset.i][1], inp = bx.querySelector('.gt-in');
      let n = 0; while (n < w.length && inp.value[n] && inp.value[n].toLowerCase() === w[n]) n++;
      inp.value = w.slice(0, n + 1); inp.dispatchEvent(new Event('input', { bubbles: true })); inp.focus(); return;
    }
    if (k === 'chip') {
      const out = bx.querySelector('.gt-built'); out.textContent = (out.textContent + ' ' + b.textContent).trim(); b.hidden = true;
      if (![...bx.querySelectorAll('.gt-chip')].some((x) => !x.hidden)) { const ok = norm(out.textContent) === norm(out.dataset.ans); res(b, ok ? `${icon.check(14)} ${esc(T('gtPhOk', 'Ghép đúng câu mở thư trang trọng!'))}` : esc(T('gtPhNo', 'Chưa đúng thứ tự. Bạn bấm Ghép lại để thử lần nữa nhé.')), ok); A.tieng(ok ? 'ok' : 'no'); mark('phrase'); }
      return;
    }
    if (k === 'pclear') { bx.querySelector('.gt-built').textContent = ''; bx.querySelectorAll('.gt-chip').forEach((x) => { x.hidden = false; }); res(b, ''); return; }
    if (k === 'rec') {
      if (rec) return; rec = 'wait';
      if (!navigator.mediaDevices || !window.MediaRecorder) { res(b, esc(T('gtNoMic2', 'Bạn nghe câu mẫu rồi đọc to theo. Trình duyệt này chưa ghi âm được nên bạn chưa nghe lại được giọng mình.'))); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then((s) => {
        const ch = []; try { rec = new MediaRecorder(s); } catch (er) { rec = null; s.getTracks().forEach((t) => t.stop()); res(b, esc(T('gtNoMic2', 'Bạn nghe câu mẫu rồi đọc to theo. Trình duyệt này chưa ghi âm được nên bạn chưa nghe lại được giọng mình.'))); return; } rec.ondataavailable = (ev) => ch.push(ev.data);
        rec.onstop = () => { s.getTracks().forEach((t) => t.stop()); if (mine) URL.revokeObjectURL(mine); mine = URL.createObjectURL(new Blob(ch)); rec = null; const m = bx.querySelector('[data-gt="mine"]'); if (m) m.hidden = false; b.querySelector('span').textContent = T('gtRec', 'Nói theo (5 giây)'); res(b, esc(T('gtShDone', 'Xong rồi. Bạn nghe lại giọng mình và so với câu mẫu nhé.')), true); mark('shadow'); };
        rec.start(); b.querySelector('span').textContent = T('gtRecing', 'Đang ghi…'); setTimeout(() => rec && rec.state === 'recording' && rec.stop(), 5000);
      }).catch(() => { rec = null; res(b, esc(T('gtMicNo', 'App chưa được dùng micro. Bạn cho phép micro trên trình duyệt rồi bấm lại nhé.'))); });
      return;
    }
    if (k === 'mine' && mine) { new Audio(mine).play().catch(() => {}); }
  });
  document.addEventListener('keydown', (e) => { const inp = e.key === 'Enter' && e.target.closest && e.target.closest('[data-gt-in="dict"]'); if (inp) { const b = inp.closest('.gt-box').querySelector('[data-gt="dcheck"]'); if (b) b.click(); } });
  document.addEventListener('input', (e) => {
    const inp = e.target.closest && e.target.closest('[data-gt-in]'); if (!inp) return;
    const bx = inp.closest('.gt-box'), k = inp.dataset.gtIn;
    if (k === 'type') {
      const src = bx.querySelector('.gt-src'), s = src.dataset.src, v = inp.value.replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
      if (!inp._t0) inp._t0 = Date.now();
      let i = 0; while (i < v.length && v[i] === s[i]) i++;
      src.innerHTML = `<span class="text-grn">${esc(s.slice(0, i))}</span>${i < v.length ? `<span class="bg-[color-mix(in_srgb,var(--bad)_16%,transparent)] text-bad">${esc(s.slice(i, Math.min(s.length, v.length)))}</span>` : ''}${esc(s.slice(Math.max(i, v.length)))}`;
      if (v === s) { const ms = Date.now() - inp._t0, wpm = Math.round(s.split(/\s+/).length / (ms / 60000)); res(inp, `${icon.check(14)} ${esc(ms > 1500 && wpm < 200 ? T('gtWpm', 'Bạn gõ {n} từ mỗi phút. Module có lưu kỷ lục để bạn tự vượt mình.', { n: wpm }) : T('gtTypeOk', 'Bạn chép đúng cả câu rồi. Module sẽ đo tốc độ và lưu kỷ lục của bạn.'))}`, true); mark('type'); inp._t0 = 0; }
    }
    if (k === 'pic') {
      const p = bx.querySelector('.gt-pic'), W = JSON.parse(p.dataset.words), i = +p.dataset.i, w = W[i][1], v = inp.value.toLowerCase().trim();
      bx.querySelector('.gt-mask').textContent = w.split('').map((c, j) => (v[j] === c ? c : '_')).join(' ');
      if (v === w) {
        res(inp, `${icon.check(14)} ${esc(w)} = ${esc(W[i][2])}`, true); mark('pic');
        setTimeout(() => { const j = (i + 1) % W.length; res(inp, j ? '' : esc(T('gtPicEnd', 'Bạn đã làm xong {n} hình dùng thử. Bạn vào module để luyện tiếp nhé.', { n: W.length }))); p.dataset.i = j; p.querySelector('.gt-em').textContent = W[j][0]; bx.querySelector('.gt-mask').textContent = W[j][1].replace(/\S/g, '_').split('').join(' '); inp.value = ''; }, 900);
      }
    }
  });
})(window.App);
