/* Thử ngay trên Trang chủ khách (anh 18/12/2026: "Trang chủ khách quan trọng, khối Module chưa đẹp, cơ chế trải nghiệm chưa đủ tốt").
   Mỗi module có một khung thử nhỏ chạy bằng dữ liệu thật của app (bài dùng thử đầu tiên): khách thao tác ngay trong thẻ, không cần tài khoản.
   A.gTryMini(id): khung thử của một module. A.gTryStrip(exam): 4 lối thử (Khóa, Luyện tập, Thi thử, Module). A.gTiers(): ba mức Khách / Tài khoản miễn phí / Đã mua.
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
    dict: () => { const t = (A.VTOPICS || [])[0]; return (t && t.words[2] && t.words[2][9]) || 'I prepared answers to common questions before my interview.'; },
    pic: (k) => ((A.PIC_SETS || [])[k || 0] || (A.PIC_SETS || [])[0] || { words: [['🍎', 'apple', 'quả táo']] }).words.slice(0, 4),
    shadow: () => ((A.SHADOW || [])[0] || { s: ['My name is Lan.'] }).s[0],
    phrase: () => { const p = ((A.PHRASES || [])[0] || { p: [['I am writing to enquire about the course.', '']] }).p[0]; return { en: p[0], vi: p[1] }; }
  };

  const ART = { vocab: 'cards', type: 'keyboard', dict: 'headphones', pic: 'image', shadow: 'mic', phrase: 'quote' };
  const box = (id, inner) => `<div class="gt-box" data-gtm="${id}">${inner}</div>`;
  const play = (txt) => (!A.tts || !A.tts.ok ? '' : `<button type="button" class="gt-play" data-gt="say" data-say="${esc(txt)}" aria-label="${esc(T('gtListen', 'Nghe'))}">${icon.volume(18)}</button>`);

  A.gTryMini = (id, o) => {
    o = o || {};
    if (id === 'vocab') {
      const L = D.vocab(); if (!L.length) return '';
      const w = L[0];
      return box(id, `<div class="gt-flip" data-i="0" data-n="${L.length}"><div class="gt-fw"><span class="gt-em" aria-hidden="true">${w.em}</span><div><b class="gt-w">${esc(w.w)}</b> <small class="muted">${esc(w.ty)} · ${esc(w.ph)}</small><p class="gt-vi" hidden>${esc(w.vi)} · <i>${esc(w.ex)}</i></p></div>${play(w.w)}</div>
        <div class="gt-row"><button type="button" class="btn btn-sm b-o" data-gt="flip">${esc(T('gtFlip', 'Xem nghĩa'))}</button><button type="button" class="btn btn-sm b-o" data-gt="vnext">${esc(T('gtNextW', 'Từ tiếp'))} ${icon.next(14)}</button><small class="muted gt-cnt">1/${L.length}</small></div><p class="gt-res muted" aria-live="polite"></p></div>`);
    }
    if (id === 'type') {
      const s = D.type();
      return box(id, `<p class="gt-src" data-src="${esc(s)}">${esc(s)}</p><input class="gt-in" data-gt-in="type" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(T('gtTypeL', 'Gõ lại câu trên'))}" placeholder="${esc(T('gtTypeP', 'Bạn gõ lại câu trên để đo tốc độ'))}"><p class="gt-res muted" aria-live="polite"></p>`);
    }
    if (id === 'dict') {
      const s = D.dict();
      if (!A.tts || !A.tts.ok) return box(id, `<p class="gt-res">${esc(T('gtNoTts', 'Trình duyệt này chưa đọc được câu mẫu. Bạn vẫn thử được module trong app trên Chrome, Safari hoặc Edge.'))}</p>`);
      return box(id, `<div class="gt-row">${play(s)}<span class="muted">${esc(T('gtDictH', 'Bạn bấm nghe rồi gõ lại câu nghe được'))}</span></div><input class="gt-in" data-gt-in="dict" data-ans="${esc(s)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(T('gtDictL', 'Gõ câu vừa nghe'))}"><div class="gt-row"><button type="button" class="btn btn-sm b-o" data-gt="dcheck">${esc(T('gtCheck', 'Kiểm tra'))}</button><p class="gt-res muted" aria-live="polite"></p></div>`);
    }
    if (id === 'pic') {
      const L = D.pic(o.set), w = L[0];
      return box(id, `<div class="gt-pic" data-i="0" data-words="${esc(JSON.stringify(L))}"><span class="gt-em gt-em-l" aria-hidden="true">${w[0]}</span><div class="gt-pw"><p class="gt-mask" aria-hidden="true">${w[1].replace(/\S/g, '_').split('').join(' ')}</p><input class="gt-in" data-gt-in="pic" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(T('gtPicL', 'Gõ từ tiếng Anh của hình'))}" placeholder="${esc(T('gtPicP', 'Từ tiếng Anh là…'))}"><div class="gt-row"><button type="button" class="btn btn-sm b-o" data-gt="hint">${esc(T('gtHint', 'Gợi ý 1 chữ'))}</button><p class="gt-res muted" aria-live="polite"></p></div></div></div>`);
    }
    if (id === 'shadow') {
      const s = D.shadow(), canRec = !!(navigator.mediaDevices && window.MediaRecorder);
      if (!canRec) return box(id, `<p class="gt-src">“${esc(s)}”</p><div class="gt-row">${play(s)}</div><p class="gt-res muted">${esc(T('gtNoMic2', 'Bạn nghe câu mẫu rồi đọc to theo. Trình duyệt này chưa ghi âm được nên bạn chưa nghe lại được giọng mình.'))}</p>`);
      return box(id, `<p class="gt-src">“${esc(s)}”</p><div class="gt-row">${play(s)}<button type="button" class="btn btn-sm b-o" data-gt="rec">${icon.mic(15)} <span>${esc(T('gtRec', 'Nói theo (5 giây)'))}</span></button><button type="button" class="btn btn-sm b-o" data-gt="mine" hidden>${icon.play(15)} ${esc(T('gtMine', 'Nghe lại giọng bạn'))}</button></div><p class="gt-res muted" aria-live="polite">${esc(T('gtShH', 'Bạn nghe câu mẫu, bấm Nói theo rồi đọc to. Bản ghi âm chỉ lưu trên máy này.'))}</p>`);
    }
    if (id === 'phrase') {
      const p = D.phrase(), toks = p.en.split(/\s+/), parts = [];
      for (let i = 0; i < toks.length; i += Math.ceil(toks.length / 4)) parts.push(toks.slice(i, i + Math.ceil(toks.length / 4)).join(' '));
      return box(id, `<p class="muted gt-vi2">${esc(p.vi)}</p><p class="gt-built" data-ans="${esc(parts.join(' '))}" aria-live="polite"></p><div class="gt-chips">${shuffle(parts).map((x) => `<button type="button" class="gt-chip" data-gt="chip">${esc(x)}</button>`).join('')}</div><div class="gt-row"><button type="button" class="btn btn-sm b-o" data-gt="pclear">${esc(T('gtRedo', 'Ghép lại'))}</button><p class="gt-res muted"></p></div>`);
    }
    return '';
  };

  /* Thẻ module có khung thử: tên, một câu nói module làm gì, nhãn số bài thử, khung thử, chân thẻ (mở bài đầy đủ, giá) */
  A.gModCard = (M, opt) => {
    const o = opt || {}, tr = T('gModTrial', 'Dùng thử {n} {don} miễn phí', { n: M.trial, don: (M.unit || 'bài') + ' đầu' + (/^(type|dict)$/.test(M.id) ? ' mỗi mức' : '') });
    const done = A.gTried()[M.id];
    return `<article class="card gm-card" style="--mc:${M.color};--mt:${M.tint}" data-gmc="${M.id}"><div class="gm-h"><span class="gm-ic">${icon[ART[M.id] || 'cards'](20)}</span><div><h3>${esc(M.name)}</h3><small class="gm-tr" data-gtl="${esc(tr)}">${done ? `${icon.check(13)} ${esc(T('gtDone', 'Bạn đã thử'))}` : esc(tr)}</small></div></div>
      ${o.noDesc ? '' : `<p class="gm-d muted">${esc(String(M.desc || '').replace(/^([\s\S]*?\.)\s[\s\S]*$/, '$1'))}</p>`}
      ${A.gTryMini(M.id, o)}
      <div class="gm-f"><a class="btn btn-sm b-o" href="${M.href}">${esc(T('gtOpen', 'Vào module'))} ${icon.next(14)}</a><button type="button" class="b-link gm-buy" data-buymod="${M.id}">${esc(A.modCanBuy && A.modCanBuy() ? T('gtBuy', 'Mua {gia}', { gia: A.money(M.price) }) : T('gtBuyWith', 'Mua kèm khóa · {gia}', { gia: A.money(M.price) }))}</button></div></article>`;
  };

  /* 4 lối thử: mỗi ô là một việc làm được ngay, có số lượng, dẫn thẳng tới chỗ thử */
  A.gTryStrip = (exam, c, t1, done) => {
    const TC = A.tryCount ? A.tryCount(exam || A.examList()[0]) : { p: Math.max(0, A.rule('guestPractice')), m: Math.max(0, A.rule('guestMocks')) }, nP = TC.p, nM = TC.m; /* số đề thử của đúng kỳ thi (TOEIC khác VSTEP, APTIS) */
    const it = [
      done && exam ? ['book', T('gtS1', 'Khóa học'), T('gtS1d', 'Đã học thử, xem các khóa'), '#g-cmp', 'ses'] : ['book', T('gtS1', 'Khóa học'), T('gtS1v', 'Học thử Buổi 1'), t1 ? A.url.lesson(t1.id) : '#/', 'ses'],
      ['test', T('gtS2', 'Luyện tập'), T('gtS2v', '{n} đề luyện', { n: nP }), '#/luyen-tap', 'prac'],
      ['timer', T('gtS3', 'Thi thử'), T('gtS3v', '{n} đề đủ 4 kỹ năng', { n: nM }), '#/thi-thu', 'mock'],
      ['grid', T('gtS4', 'Module'), T('gtS4v', 'Bài đầu của {n} module', { n: Object.keys(A.MODULES || {}).length }), '#g-mods', 'mod']
    ];
    return `<section class="gt-strip" aria-label="${esc(T('gtStripL', 'Bạn được thử miễn phí'))}"><div class="gt-strip-h"><b>${esc(T('gtStripT', 'Bạn được thử miễn phí'))}</b><span class="tag t-grn">${icon.check(12)} ${esc(T('gtNoAcc', 'Không cần tài khoản'))}</span></div>
      <div class="gt-strip-g">${it.map((x) => `<a class="gt-s" href="${x[3]}"${x[3][0] === '#' && x[3][1] === 'g' ? ` data-gtscroll="${x[3].slice(1)}"` : ''}><span class="gt-s-ic">${icon[x[0]](20)}</span><span><b>${esc(x[1])}</b><small>${esc(x[2])}</small></span>${icon.next(16)}</a>`).join('')}</div></section>`;
  };

  /* Ba mức: khách thử gì, tài khoản miễn phí thêm gì, mua thì mở gì (khách hiểu vì sao nên tạo tài khoản, vì sao nên mua) */
  A.gTiers = (exam) => {
    const MO = A.monthsOn && A.monthsOn(); /* bán theo tháng: giá 1 tháng của cả lộ trình */
    const TC = A.tryCount ? A.tryCount(exam || A.examList()[0]) : { p: Math.max(0, A.rule('guestPractice')), m: Math.max(0, A.rule('guestMocks')) }, nP = TC.p, nM = TC.m; /* số đề thử của đúng kỳ thi (TOEIC khác VSTEP, APTIS) */
    const col = (h, sub, L, cta, on) => `<div class="gt-tier${on ? ' on' : ''}"><b>${esc(h)}</b><small class="muted">${esc(sub)}</small><ul>${L.map((x) => `<li>${icon.check(14)}<span>${esc(x)}</span></li>`).join('')}</ul>${cta}</div>`;
    return `<section class="card pad gt-tiers" aria-labelledby="gt-tiers-h"><h2 id="gt-tiers-h">${esc(T('gtTiersT', 'Bạn dùng được gì khi chưa có tài khoản, có tài khoản và đã mua khóa'))}</h2><div class="gt-tier-g">
      ${col(T('gtT1', 'Bây giờ'), T('gtT1s', 'Không cần tài khoản'), [T('gtT1a', 'Buổi 1 của các khóa đã có bài'), nM ? T('gtT1b', '{p} đề luyện, {m} đề thi thử', { p: nP, m: nM }) : T('gtT1bP', '{p} đề luyện', { p: nP }), T('gtT1c', 'Bài đầu của {n} module', { n: Object.keys(A.MODULES || {}).length })], '', true)}
      ${col(T('gtT2', 'Tài khoản miễn phí'), T('gtT2s', 'Tạo mất khoảng 1 phút và phần đã thử vẫn được giữ'), [T('gtT2a', 'Kết quả đề thử được lưu trên tài khoản'), T('gtT2b', 'Có Tiến độ, Sổ câu sai và Lộ trình'), T('gtT2c', 'Hỏi Mentor 1 câu miễn phí')], `<button type="button" class="btn btn-sm b-o" data-login="" data-login-tab="signup">${esc(T('gtT2btn', 'Tạo tài khoản miễn phí'))}</button>`)}
      ${col(MO ? T('gtT3mo', 'Khi mua gói tháng') : T('gtT3', 'Khi mua khóa'), MO ? T('gtT3m', '{gia} cho 1 tháng', { gia: A.money((A.monthPlan(1, exam || A.examList()[0]) || {}).price || 0) }) : T('gtT3s', 'Từ {gia}', { gia: A.money(Math.min(...A.coursePlans(exam).map((p) => +p.price))) }), [T('gtT3a', 'Mọi buổi học, đề luyện và thi thử của kỳ thi đã mua'), T('gtT3b', 'Mua thêm module và dùng khi khóa còn hạn'), T('gtT3c', 'Gói có Mentor để hỏi bài và chữa bài')], MO && exam && A.url.goal ? `<a class="btn btn-sm b-o" href="${A.url.goal(exam)}">${esc(T('cdMonthBtn', 'Chọn lộ trình'))}</a>` : `<button type="button" class="btn btn-sm b-o" ${exam === '' ? 'data-gexam="VSTEP"' : 'data-gtscroll="g-cmp"'}>${esc(T('gtT3btn', 'Xem các khóa'))}</button>`)}
    </div></section>`;
  };

  /* Khối "Thử ngay 6 module": tiêu đề, lời mời tạo tài khoản khi khách đã thử từ 2 module (lấy ý phương án C, anh chọn 18/12/2026), lưới thẻ.
     L: danh sách module (mặc định mọi module); khách thì có lời mời, đã đăng nhập thì không. */
  A.gTryN = () => Object.keys(A.gTried()).filter((k) => A.MODULES && A.MODULES[k]).length;
  const nudge = () => { const n = A.gTryN(); return A.auth && A.auth.guest && n >= 2 ? `<p class="gt-nudge">${icon.check(15)}<span>${esc(T('gtNudge', 'Bạn đã thử {n} module. Bạn tạo tài khoản miễn phí để lưu lại phần đã làm nhé.', { n }))}</span><button type="button" class="btn btn-sm b-o" data-login="" data-login-tab="signup">${esc(T('gtT2btn', 'Tạo tài khoản miễn phí'))}</button></p>` : ''; };
  A.gModsSection = (L, title, sub) => {
    L = L || Object.values(A.MODULES || {}); if (!L.length) return '';
    return `<section class="stack" id="g-mods" aria-labelledby="g-mods-h"><div class="sec-h"><h2 id="g-mods-h">${esc(title)}</h2><span class="muted" style="font-size:14px">${esc(sub)}</span></div><div class="gm-grid">${L.map((M) => A.gModCard(M)).join('')}</div><div data-gt-nudge>${nudge()}</div></section>`;
  };
  /* Hàng module gọn ở Trang chủ của người chưa mua, đã hết hạn: tên và phần dùng thử, không giá, không ô làm thử (anh 23/12/2026: "nó hiển thị rất nhiều thứ"); giá xem ở trang Module */
  A.gModsRow = (L, title) => `<section class="card pad f-open gm-row"><div class="sec-h"><h2>${esc(title)}</h2><a class="muted" style="font-size:14px" href="${A.url.more()}">${esc(T('gmRowAll', 'Xem tất cả'))}</a></div><div class="f-open-g">${L.map((M) => `<a class="gt-s" href="${M.href}"><span class="gt-s-ic" style="background:${M.tint};color:${M.color}">${icon[ART[M.id] || 'cards'](20)}</span><span><b>${esc(M.name)}</b><small>${esc(T('gmRowTry', 'Thử {n} {don}', { n: A.modTryN ? A.modTryN(M) : M.trial, don: M.unit || 'bài' }))}</small></span>${icon.next(16)}</a>`).join('')}</div></section>`;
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
    const b = e.target.closest && e.target.closest('[data-gt],[data-gtscroll]'); if (!b) return;
    if (b.dataset.gtscroll) { const el = document.getElementById(b.dataset.gtscroll); if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
    const k = b.dataset.gt, bx = b.closest('.gt-box'), id = bx && bx.dataset.gtm;
    if (k === 'say') { if (A.tts) A.tts.play(b.dataset.say); if (id === 'dict' || id === 'shadow') mark(id + '-l'); return; }
    if (k === 'flip' || k === 'vnext') {
      const f = bx.querySelector('.gt-flip'), L = D.vocab();
      if (k === 'flip') { const v = f.querySelector('.gt-vi'); v.hidden = !v.hidden; b.textContent = v.hidden ? T('gtFlip', 'Xem nghĩa') : T('gtHide', 'Ẩn nghĩa'); mark('vocab'); return; }
      const i = (+f.dataset.i + 1) % L.length, w = L[i]; f.dataset.i = i; mark('vocab');
      if (!i) { const r = bx.querySelector('.gt-res'); if (r) r.textContent = T('gtVocEnd', 'Bạn đã xem hết {n} từ học thử. Bạn vào module để học tiếp các topic dùng thử nhé.', { n: L.length }); }
      f.querySelector('.gt-fw').innerHTML = `<span class="gt-em" aria-hidden="true">${w.em}</span><div><b class="gt-w">${esc(w.w)}</b> <small class="muted">${esc(w.ty)} · ${esc(w.ph)}</small><p class="gt-vi" hidden>${esc(w.vi)} · <i>${esc(w.ex)}</i></p></div>${play(w.w)}`;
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
      src.innerHTML = `<span class="gt-ok">${esc(s.slice(0, i))}</span>${i < v.length ? `<span class="gt-bad">${esc(s.slice(i, Math.min(s.length, v.length)))}</span>` : ''}${esc(s.slice(Math.max(i, v.length)))}`;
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
