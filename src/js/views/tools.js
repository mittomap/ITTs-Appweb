/* Công cụ tự học: Bộ sưu tập từ vựng và module Luyện gõ nhanh (chép theo mẫu, nghe chép) */
(function (A) {
  const { esc, icon, cam, store } = A;

  /* ---------- Bộ sưu tập từ vựng ---------- */
  A.vocabList = () => {
    const out = [], seen = new Set();
    A.VSTEP_SESSIONS.forEach((s) => s.parts.forEach((p) => p.pages.forEach((q) => {
      if (q.kind !== 'cards') return;
      q.items.forEach((it) => {
        const k = it[0].toLowerCase(); if (seen.has(k)) return; seen.add(k);
        out.push({ w: it[0], m: it[1], ex: it[2] || '', sno: s.no, stitle: s.title, sid: s.id });
      });
    })));
    const NB = (store.get().notebook || {});
    (A.VTOPICS || []).forEach((t) => t.words.forEach((w) => {
      if (!NB[w[0]]) return; const k = w[0].toLowerCase(); if (seen.has(k)) return; seen.add(k);
      out.push({ w: w[0], m: w[5], ex: w[9], topic: t.name });
    }));
    const PV = (store.get().pvocab || {});
    Object.keys(PV).forEach((w) => { const k = w.toLowerCase(); if (seen.has(k)) return; seen.add(k); out.push({ w, m: PV[w][0], ex: '', topic: 'Luyện tập' }); });
    (A.VOCAB_TOPICS || []).forEach((t) => t[1].forEach((it) => {
      const k = it[0].toLowerCase(); if (seen.has(k)) return; seen.add(k);
      out.push({ w: it[0], m: it[1], ex: it[2] || '', topic: t[0] });
    }));
    return out;
  };
  const srcName = (v) => v.topic ? 'Chủ đề ' + v.topic : 'Buổi ' + v.sno;
  const known = () => (store.get().vocab = store.get().vocab || {});

  A.views.vocabMine = () => {
    const VS = JSON.parse(sessionStorage.getItem('itts-vocab') || '{}');
    let filter = VS.filter || 'all', src = VS.src || 'all', q = '', mode = VS.mode || 'list', idx = VS.idx || 0, flipped = false;
    const keep = () => sessionStorage.setItem('itts-vocab', JSON.stringify({ filter, src, mode, idx }));
    const list = () => A.vocabList().filter((v) => (src === 'all' || srcName(v) === src) && (filter === 'all' || (filter === 'known') === !!known()[v.w]) &&
      (!q || (v.w + ' ' + v.m).toLowerCase().includes(q.toLowerCase())));
    const row = (v) => `<div class="v-row${known()[v.w] ? ' known' : ''}">
        <button class="v-say" data-say="${esc(v.w)}" aria-label="Nghe ${esc(v.w)}">${icon.ear(18)}</button>
        <div class="v-tx"><b>${esc(v.w)}</b><span>${esc(v.m)}</span>${v.ex ? `<small>${esc(v.ex)}</small>` : ''}</div>
        <span class="v-src">${esc(srcName(v))}</span>
        <button class="v-k" data-known="${esc(v.w)}" aria-pressed="${!!known()[v.w]}">${known()[v.w] ? icon.check(15) + ' Đã thuộc' : 'Đánh dấu thuộc'}</button></div>`;
    function listHtml() {
      const L = list();
      if (!L.length) return `<div class="card pad empty">${cam('happy', 64)}<p>Không có từ nào khớp. Thử bỏ bớt bộ lọc nhé.</p></div>`;
      if (mode === 'cards') {
        idx = Math.min(idx, L.length - 1); const v = L[idx], art = A.wordArt(v.w, v.topic || 'Buổi ' + v.sno);
        return `<div class="vflash-wrap"><button class="vflash${flipped ? ' on' : ''}${art.own ? '' : ' fc-topic'}" ${A.cardBg(art)} data-flip aria-label="Lật thẻ">
            <span class="f-front"><i class="vf-wm" aria-hidden="true">${art.pic}</i><i class="vf-pic" aria-hidden="true">${art.pic}</i><small>${esc(v.topic ? srcName(v) : srcName(v) + " · " + v.stitle)}</small><b>${esc(v.w)}</b><em>Bấm để xem nghĩa</em></span>
            <span class="f-back"><b>${esc(v.m)}</b>${v.ex ? `<small>${esc(v.ex)}</small>` : ''}</span></button>
          <div class="vflash-ctl"><button class="btn b-o" data-nav="-1" ${idx ? '' : 'disabled'}>${icon.back()} Trước</button><span class="muted">${idx + 1}/${L.length}</span>
            <button class="btn b-o" data-say="${esc(v.w)}">${icon.ear(16)} Nghe</button>${A.tts.ok ? A.tts.speedBtn() : ''}
            <button class="btn ${known()[v.w] ? 'b-g' : 'b-o'}" data-known="${esc(v.w)}">${known()[v.w] ? icon.check(15) + ' Đã thuộc' : 'Đã thuộc'}</button>
            <button class="btn b-r" data-nav="1" ${idx < L.length - 1 ? '' : 'disabled'}>Tiếp ${icon.next(16)}</button></div></div>`;
      }
      return `<div class="card v-list">${L.map(row).join('')}</div>`;
    }
    return {
      title: 'Sổ tay từ vựng', edit: () => '#/tu-theo-chu-de',
      html() {
        const all = A.vocabList(), k = all.filter((v) => known()[v.w]).length, pct = all.length ? Math.round(k / all.length * 100) : 0;
        return `${A.vcrumb([['Module khác', '#/module'], ['Bộ sưu tập từ vựng', '#/module/tu-vung'], ['Sổ tay của tôi']])}<section class="card pad v-head">
            <div class="ring" style="--p:${pct};width:72px;height:72px"><span style="width:58px;height:58px">${pct}%</span></div>
            <div><div class="eyebrow">Từ vựng của bạn</div><h2 style="font-size:24px">${k}/${all.length} từ đã thuộc</h2><p class="muted" style="font-size:14px">Gom từ các buổi học và các chủ đề hay gặp trong đề VSTEP. Bấm loa để nghe, đánh dấu từ đã thuộc để ôn phần còn lại.</p></div></section>
          ${A.mistakes ? (() => { const w = A.mistakes.total(); return `<a class="card ws-nudge ws-nb" href="${A.url.mistakes()}"><span class="ico">${icon.redo(20)}</span><div><b>Sổ câu sai${w ? ` · còn ${w} câu` : ''}</b><p class="muted">Câu làm sai trong các buổi học, kèm đáp án đúng và giải thích. Lọc theo buổi, kỹ năng.</p></div><span class="btn btn-sm b-o">Mở sổ ${icon.next(14)}</span></a>`; })() : ''}
          <div class="row v-tools">
            <div class="filters" role="group" aria-label="Lọc">${[['all', 'Tất cả', all.length], ['learning', 'Đang học', all.length - k], ['known', 'Đã thuộc', k]].map((f) => `<button data-filter="${f[0]}" aria-pressed="${filter === f[0]}">${f[1]} <small>${f[2]}</small></button>`).join('')}</div>
            <div class="row" style="gap:10px"><select class="v-search v-src-sel" data-src aria-label="Nguồn từ">${['all', ...new Set(all.map(srcName))].map((x) => `<option value="${esc(x)}" ${src === x ? 'selected' : ''}>${x === 'all' ? 'Tất cả nguồn' : esc(x)}</option>`).join('')}</select><input class="v-search" data-q placeholder="Tìm từ hoặc nghĩa..." value="${esc(q)}" aria-label="Tìm từ">
              <div class="seg">${[['list', 'Danh sách'], ['cards', 'Flashcard']].map((m) => `<button data-mode="${m[0]}" aria-pressed="${mode === m[0]}">${m[1]}</button>`).join('')}</div>${A.tts.ok ? A.tts.speedBtn() : ''}</div></div>
          <div id="v-body">${listHtml()}</div>`;
      },
      onClick(b) {
        const d = b.dataset; setTimeout(keep, 0);
        if (d.say) { A.tts.play(d.say); return; }
        if (d.known) { const K = known(); if (K[d.known]) delete K[d.known]; else K[d.known] = 1; store.save(); if (mode === 'cards' && K[d.known] && filter === 'learning') flipped = false; return true; }
        if (d.filter) { filter = d.filter; idx = 0; flipped = false; return true; }
        if (d.mode) { mode = d.mode; idx = 0; flipped = false; return true; }
        if (d.nav) { idx += +d.nav; flipped = false; return true; }
        if (b.hasAttribute('data-flip')) { flipped = !flipped; b.classList.toggle('on', flipped); return; }
      },
      onChange(e) { if (e.target.dataset.src === undefined) return; src = e.target.value; setTimeout(keep, 0); idx = 0; flipped = false; return true; },
      onInput(e) { if (e.target.dataset.q === undefined) return; q = e.target.value; idx = 0; document.getElementById('v-body').innerHTML = listHtml(); }
    };
  };

  /* ---------- Tập viết: chép theo mẫu ---------- */
  A.copyTexts = () => {
    const out = [];
    A.vocabList().filter((v) => v.ex).forEach((v, i) => out.push({ id: 'ex' + i, lv: 'short', title: v.w, sub: v.sno ? 'Buổi ' + v.sno : 'Topic ' + (v.topic || ''), text: v.ex }));
    A.VSTEP_SESSIONS.forEach((s) => s.parts.forEach((p) => p.pages.forEach((q, gi) => {
      if (q.kind === 'speak' && q.sample) out.push({ id: s.id + 'sp' + gi, lv: 'para', title: 'Đoạn nói mẫu', sub: 'Buổi ' + s.no + ' · ' + s.title, text: q.sample });
      if (q.kind === 'write' && q.sample) out.push({ id: s.id + 'wr' + gi, lv: 'essay', title: 'Bài viết mẫu', sub: 'Buổi ' + s.no + ' · ' + s.title, text: q.sample });
    })));
    (A.COPY_EXTRA || []).forEach((x, i) => out.push({ id: 'x' + i, lv: x.lv, title: x.title, sub: 'Mẫu câu VSTEP', text: x.text }));
    return out;
  };
  const LV = [['short', 'Câu ngắn'], ['para', 'Đoạn văn'], ['essay', 'Bài viết']];
  const nz = (c) => c.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\r/g, '');
  const mmss = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

  A.views.write = (h0, id0) => {
    const go = (h) => { if (location.hash !== h) location.hash = h; };
    const MID = h0 === 'dict' ? 'dict' : 'type';
    const isLk = (x) => x && A.modLocked(MID, A.copyTexts().filter((y) => y.lv === x.lv).findIndex((y) => y.id === x.id));
    let how = h0 === 'dict' ? 'dict' : 'copy', cur = id0 ? A.copyTexts().find((x) => x.id === id0) || null : null;
    if (isLk(cur)) { setTimeout(() => A.showModule(MID), 50); cur = null; }
    let
      lv = cur ? cur.lv : (sessionStorage.getItem('itts-write-lv') || 'short'), reveal = 0, hints = 0, shown = false, t0 = 0, secs = 0, timer = null, done = null;
    const best = () => (store.get().copyBest = store.get().copyBest || {});
    const hist = () => (store.get().copyHist = store.get().copyHist || {});
    const wpmOf = (text, sec) => Math.round(A.words(text) / Math.max(sec, 1) * 60);
    let lastTyped = 0;
    function stop() { clearInterval(timer); timer = null; }
    /* Bắt đầu tính giờ khi bấm Nghe hoặc khi gõ chữ đầu tiên */
    function startT() { if (t0 || done) return; t0 = Date.now(); timer = setInterval(() => { secs = Math.round((Date.now() - t0) / 1000); const el = document.getElementById('cp-time'); if (el) el.textContent = mmss(secs); }, 500); }
    function paint(typed) {
      const T = nz(cur.text), U = nz(typed);
      const hid = (i) => how === 'dict' && i >= reveal && /[A-Za-z0-9]/.test(T[i]);
      lastTyped = U.length;
      let ok = 0, html = '';
      for (let i = 0; i < T.length; i++) {
        const ch = T[i] === '\n' ? '↵\n' : esc(T[i]);
        if (i < U.length) { const g = U[i] === T[i]; if (g) ok++; html += `<span class="${g ? 'c-ok' : 'c-no'}">${ch}</span>`; }
        else html += `<span class="${i === U.length ? 'c-cur' : ''}${hid(i) ? ' c-hid' : i < reveal && how === 'dict' ? ' c-hint' : ''}">${hid(i) ? '•' : ch}</span>`;
      }
      return { html, ok, n: Math.min(U.length, T.length), total: T.length };
    }
    function cheer() {
      const L = hist()[how + ':' + cur.id] || []; if (!L.length) return '';
      const me = L[L.length - 1], prevs = L.slice(0, -1);
      const fast = Math.min(...L.map((x) => x.secs)), slow = Math.max(...L.map((x) => x.secs)), bestAcc = Math.max(...L.map((x) => x.acc));
      let line;
      if (!prevs.length) line = `${icon.flame(16)} Lần đầu chép bài này. Làm lại để phá kỷ lục ${mmss(me.secs)} của chính mình nhé!`;
      else {
        const last = prevs[prevs.length - 1], d = last.secs - me.secs, pf = Math.min(...prevs.map((x) => x.secs));
        if (me.secs < pf) line = `${icon.flame(16)} <b>Kỷ lục mới!</b> Nhanh hơn kỷ lục cũ ${pf - me.secs} giây.`;
        else if (d > 0) line = `${icon.bolt(16)} Nhanh hơn lần trước <b>${d} giây</b>. Tiến bộ rõ luôn!`;
        else if (d === 0) line = `${icon.bolt(16)} Bằng đúng lần trước. Giữ phong độ tốt lắm!`;
        else line = `${icon.bulb(16)} Chậm hơn lần trước ${-d} giây, nhưng ${me.acc >= last.acc ? 'chính xác không kém' : 'không sao'}. Chậm mà chắc vẫn hơn!`;
        if (me.acc > Math.max(...prevs.map((x) => x.acc))) line += ` Độ chính xác cao nhất từ trước đến giờ (${me.acc}%)!`;
      }
      return `<div class="cp-cheer"><p>${line}</p><div class="cp-recs">
        <div><small>Nhanh nhất</small><b>${mmss(fast)}</b><span>${wpmOf(cur.text, fast)} từ/phút</span></div>
        <div><small>Chậm nhất</small><b>${mmss(slow)}</b><span>${wpmOf(cur.text, slow)} từ/phút</span></div>
        <div><small>Chính xác nhất</small><b>${bestAcc}%</b><span>&nbsp;</span></div>
        <div><small>Số lần chép</small><b>${L.length}</b><span>lần</span></div></div></div>`;
    }
    function statsHtml() {
      const H = hist(), all = Object.entries(H).filter(([k]) => k.startsWith(how + ':'));
      if (!all.length) return '';
      const items = A.copyTexts(); let topW = 0, topT = '', tries = 0, accSum = 0;
      all.forEach(([k, L]) => { const it = items.find((x) => how + ':' + x.id === k); if (!it) return; L.forEach((x) => { tries++; accSum += x.acc; const w = wpmOf(it.text, x.secs); if (w > topW) { topW = w; topT = it.title; } }); });
      return `<section class="cp-stats"><div><small>Tốc độ cao nhất</small><b>${topW} từ/phút</b><span>${esc(topT)}</span></div><div><small>Bài đã chép</small><b>${all.length}</b><span>${tries} lượt</span></div><div><small>Chính xác trung bình</small><b>${Math.round(accSum / Math.max(tries, 1))}%</b><span>${how === 'dict' ? 'Nghe chép' : 'Chép theo mẫu'}</span></div></section>`;
    }
    function result() {
      const acc = Math.round(done.ok / done.total * 100), words = A.words(cur.text), wpm = Math.round(words / Math.max(secs, 1) * 60);
      const great = acc >= 95 && hints === 0, good = acc >= 80;
      const msg = great ? (secs < words * 2 ? 'Vừa nhanh vừa chuẩn, quá đỉnh luôn!' : 'Chép chuẩn từng chữ, giỏi lắm!') : acc >= 95 ? 'Chuẩn rồi! Lần sau thử không dùng gợi ý nhé.' : good ? 'Khá lắm rồi! Soát lại mấy chỗ tô vàng là chuẩn.' : 'Không sao đâu, chậm mà chắc. Thử lại lần nữa nhé, mình tin bạn làm được!';
      return `<div class="cp-res ${great ? 'ok' : good ? 'mid' : 'no'}">${cam(great ? 'win' : good ? 'ok' : 'sad', 72)}
        <div><strong>${msg}</strong><p class="bd-tease">${A.buddyName()}: ${A.line(great ? 'write' : good ? 'ok' : 'tease', secs)}</p><div class="chips" style="justify-content:flex-start;margin-top:8px"><span>Độ chính xác ${acc}%</span><span>Thời gian ${mmss(secs)}</span><span>${wpm} từ/phút</span>${hints ? `<span>Dùng ${hints} gợi ý</span>` : ''}</div></div>
        ${cheer()}
        <div class="cp-acts"><button class="btn b-o" data-again>Làm lại</button><button class="btn b-r" data-nextt>Bài tiếp ${icon.next(16)}</button></div></div>`;
    }
    function itemsHtml() {
      return `${A.modBanner(MID, `<div class="mod-trial">${icon.lock(16)}<span>Bạn đang dùng thử <b>${A.MODULES[MID].trial} bài đầu</b> mỗi mức miễn phí. Mở khóa toàn bộ với giá ${A.money(A.MODULES[MID].price)}.</span><button class="btn btn-sm b-o combo-btn" data-buymod="${MID}">${icon.cart(16)} Mua module</button></div>`)}<div class="grid g-other">${A.copyTexts().filter((x) => x.lv === lv).map((x, i) => {
        const b = best()[how + ':' + x.id], n = (hist()[how + ':' + x.id] || []).length;
        if (A.modLocked(MID, i)) return `<button class="card cp-item locked" data-buymod="${MID}"><span class="row"><b>${esc(x.title)}</b>${A.lockTag()}</span><small class="muted">${esc(x.sub)}</small><p>${esc(x.text.slice(0, 60))}…</p></button>`;
        return `<button class="card cp-item" data-pick="${x.id}"><span class="row"><b>${esc(x.title)}</b>${b ? `<span class="tag t-grn">${icon.check(12)} ${b.acc}% · ${mmss(b.secs)}${n > 1 ? ` · ${n} lần` : ''}</span>` : `<span class="tag t-gray">${A.words(x.text)} từ</span>`}</span><small class="muted">${esc(x.sub)}</small><p>${esc(x.text.slice(0, 110))}${x.text.length > 110 ? '…' : ''}</p></button>`;
      }).join('')}</div>`;
    }
    return {
      guard: () => (cur && t0 && !done ? 'Bạn đang chép dở bài này. Thoát ra thì lượt này sẽ không được lưu.' : null),
      title: MID === 'dict' ? 'Nghe chép chính tả' : 'Luyện gõ nhanh', edit: () => '#/bai-chep',
      unmount() { stop(); },
      html() {
        if (!cur) return `<section class="card pad v-head">${cam('happy', 72)}<div><div class="eyebrow">Module · ${MID === 'dict' ? 'Nghe chép chính tả' : 'Luyện gõ nhanh'}</div><h2 style="font-size:24px">${MID === 'dict' ? 'Nghe và gõ lại thật chuẩn' : 'Chép lại câu mẫu thật nhanh, thật chuẩn'}</h2><p class="muted" style="font-size:14px">Gõ đúng tới đâu, chữ tô <b style="color:var(--grnI)">xanh</b> tới đó. Chép sai sẽ tô <b class="tx-amb">vàng</b>. Đồng hồ chạy khi bạn bắt đầu gõ.</p></div></section>
          <div class="row" style="gap:12px;align-items:center"><a class="btn btn-sm b-o" href="#/module">${icon.back()} Module khác</a><span class="muted" style="font-size:13px">${how === 'dict' ? 'Đoạn mẫu bị ẩn. Bấm Nghe, gõ lại những gì bạn nghe được.' : 'Nhìn đoạn mẫu và chép lại.'}</span></div>
          ${statsHtml()}
          <div class="filters">${LV.map((l) => `<button data-lv="${l[0]}" aria-pressed="${lv === l[0]}">${l[1]} <small>${A.copyTexts().filter((x) => x.lv === l[0]).length}</small></button>`).join('')}</div>${itemsHtml()}`;
        const p = paint('');
        return `<section class="card pad cp">
          <div class="row"><div><button class="btn btn-sm b-o" data-backlist>${icon.back()} Danh sách</button></div><div class="cp-time" aria-live="off">${icon.clock(18)} <span id="cp-time">${mmss(secs)}</span></div></div>
          ${A.buddyChips()}
          <div class="row" style="align-items:flex-end"><div><div class="eyebrow">${esc(cur.sub)} · ${how === 'dict' ? 'Nghe chép chính tả' : 'Chép theo mẫu'}</div><h2 style="font-size:20px">${esc(cur.title)}</h2></div><div class="row" style="gap:8px">${how === 'dict' ? `<button class="btn b-o btn-sm" data-listen>${icon.ear(16)} Nghe${A.tts.ok ? '' : ' (trình duyệt chưa hỗ trợ)'}</button>${A.tts.ok ? A.tts.speedBtn('sm') : ''}` : ''}<button class="btn b-o btn-sm" data-hint>${icon.bulb(16)} Gợi ý</button><button class="btn b-o btn-sm" data-showans>${icon.check(16)} Xem đáp án</button></div></div>
          <div id="cp-hint" class="cp-hint" hidden></div>
          <div class="cp-model" id="cp-model" aria-label="Đoạn mẫu">${p.html}</div>
          <div class="cp-bar"><div class="bar"><i id="cp-prog" style="width:0%"></i></div><span id="cp-stat" class="muted">0/${p.total} ký tự</span></div>
          <textarea id="cp-in" class="cp-in" rows="${cur.lv === 'short' ? 2 : cur.lv === 'para' ? 5 : 9}" placeholder="Gõ lại đoạn mẫu ở đây..." spellcheck="false" autocomplete="off" autocapitalize="off"></textarea>
          <div id="cp-out"></div></section>`;
      },
      onClick(b) {
        const d = b.dataset;
        if (d.lv) { lv = d.lv; sessionStorage.setItem('itts-write-lv', lv); return true; }
        if (d.how) { go(A.url.write(d.how)); return; }
        if (b.hasAttribute('data-hint') && cur) {
          const T = nz(cur.text), inp = document.getElementById('cp-in'), U = nz(inp ? inp.value : '');
          let k = 0; while (k < U.length && U[k] === T[k]) k++;
          let e = k; while (e < T.length && T[e] === ' ') e++; while (e < T.length && !/[\s]/.test(T[e])) e++;
          const word = T.slice(k, e).trim();
          hints++; reveal = Math.max(reveal, e);
          const H = document.getElementById('cp-hint'); H.hidden = false;
          H.innerHTML = k < U.length ? `${icon.bulb(16)} Bạn gõ lệch từ ký tự thứ ${k + 1}. Chữ đúng tiếp theo là: <b>${esc(word || T.slice(k, k + 12))}</b>` : `${icon.bulb(16)} Từ tiếp theo: <b>${esc(word)}</b>`;
          document.getElementById('cp-model').innerHTML = paint(inp ? inp.value : '').html; if (inp) inp.focus(); return;
        }
        if (b.hasAttribute('data-showans') && cur) {
          shown = !shown; const H = document.getElementById('cp-hint'); H.hidden = !shown;
          if (shown) { hints++; reveal = nz(cur.text).length; H.innerHTML = `<b>Đáp án:</b><div class="cp-ans">${esc(cur.text)}</div>`; }
          const inp = document.getElementById('cp-in'); document.getElementById('cp-model').innerHTML = paint(inp ? inp.value : '').html; return;
        }
        if (b.hasAttribute('data-listen')) { startT(); A.tts.play(nz(cur.text).replace(/\n+/g, ' '), null); return; }
        if (d.pick) { go(A.url.write(how, d.pick)); return; }
        if (b.hasAttribute('data-backlist')) { stop(); A.tts.stop(); sessionStorage.setItem('itts-write-lv', cur.lv); go(A.url.write(how)); return; }
        if (b.hasAttribute('data-again')) { A.tts.stop(); secs = 0; t0 = 0; done = null; reveal = 0; hints = 0; shown = false; lastTyped = 0; stop(); return true; }
        if (b.hasAttribute('data-nextt')) { const L = A.copyTexts().filter((x) => x.lv === cur.lv), k = L.findIndex((x) => x.id === cur.id); if (isLk(L[(k + 1) % L.length])) { A.showModule(MID); return; } stop(); go(A.url.write(how, L[(k + 1) % L.length].id)); return; }
      },
      onInput(e) {
        if (e.target.id !== 'cp-in' || !cur || done) return;
        const v = e.target.value;
        if (v) startT();
        const p = paint(v);
        document.getElementById('cp-model').innerHTML = p.html;
        document.getElementById('cp-prog').style.width = Math.round(p.n / p.total * 100) + '%';
        document.getElementById('cp-stat').textContent = `${p.n}/${p.total} ký tự · ${p.n - p.ok} chỗ sai`;
        if (nz(v).length >= p.total) {
          stop(); secs = Math.max(1, Math.round((Date.now() - t0) / 1000)); done = p;
          const acc = Math.round(p.ok / p.total * 100), B = best(), key = how + ':' + cur.id, prev = B[key];
          if (!prev || acc > prev.acc || (acc === prev.acc && secs < prev.secs)) B[key] = { acc, secs };
          const H = hist(); H[key] = H[key] || []; H[key].push({ acc, secs, hints, at: Date.now() }); if (H[key].length > 30) H[key].shift();
          store.addXP(acc >= 95 ? 10 : acc >= 80 ? 5 : 2); store.save();
          e.target.readOnly = true;
          document.getElementById('cp-time').textContent = mmss(secs);
          document.getElementById('cp-out').innerHTML = result();
        }
      },
      onKey(e) { if (e.target && e.target.id === 'cp-in' && (e.ctrlKey || e.metaKey) && e.key === 'v') e.preventDefault(); }
    };
  };
})(window.App);
