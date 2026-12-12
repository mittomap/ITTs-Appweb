/* Bộ sưu tập từ vựng theo Topic: danh sách topic dạng lưới thẻ và trang chi tiết dạng bảng */
(function (A) {
  const { esc, icon, store } = A;
  const NB = () => (store.get().notebook = store.get().notebook || {});
  const inNB = (w) => !!NB()[w];
  const done = (t) => t.words.filter((w) => inNB(w[0])).length;
  const plus = (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
  const speaker = (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

  A.vcrumb = (items) => `<nav class="vcrumb" aria-label="Đường dẫn">${items.map((x, i) => x[1] && i < items.length - 1 ? `<a href="${x[1]}">${esc(x[0])}</a>` : `<span${i === items.length - 1 ? ' aria-current="page"' : ''}>${esc(x[0])}</span>`).join(`<i aria-hidden="true">›</i>`)}</nav>`;

  /* Ảnh bìa tự vẽ: nền chuyển màu, vài hình khối và 3 hình minh họa */
  const cover = (t) => `<svg class="vt-cover" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ảnh bìa topic ${esc(t.name)}">
    <defs><linearGradient id="g-${t.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.c1}"/><stop offset="1" stop-color="${t.c2}"/></linearGradient></defs>
    <rect width="400" height="190" fill="url(#g-${t.id})"/>
    <circle cx="340" cy="30" r="70" fill="#fff" opacity=".45"/><circle cx="40" cy="180" r="60" fill="#fff" opacity=".4"/><rect x="150" y="120" width="120" height="120" rx="30" fill="#fff" opacity=".35" transform="rotate(18 210 180)"/>
    <text x="95" y="128" font-size="74" text-anchor="middle">${t.art[0]}</text><text x="210" y="112" font-size="88" text-anchor="middle">${t.art[1]}</text><text x="315" y="138" font-size="62" text-anchor="middle">${t.art[2]}</text></svg>`;

  let vDiff = 'all';
  A.views.vocab = (tid) => {
    let T = tid ? A.vtopic(tid) : null;
    if (tid && !T) return A.views.notFound();
    const lk = (t) => A.modLocked('vocab', A.VTOPICS.indexOf(t));
    if (T && lk(T)) { setTimeout(() => A.showModule('vocab'), 50); T = null; }
    const MC = ['Module khác', '#/module'];
    function list() {
      const nb = Object.keys(NB()).length;
      return `${A.vcrumb([MC, ['Bộ sưu tập từ vựng', '#/module/tu-vung'], ['Topic']])}
        <div class="row vt-head"><h2>Danh sách Topic</h2><a class="btn b-o btn-sm" href="#/module/tu-vung/so-tay">${icon.cards(16)} Sổ tay của tôi${nb ? ` (${nb})` : ''}</a></div>
        ${A.modBanner('vocab', `<div class="mod-trial">${icon.lock(16)}<span>Bạn đang dùng thử <b>${A.MODULES.vocab.trial} topic đầu</b> miễn phí. Mở khóa cả ${A.VTOPICS.length} topic với giá ${A.money(A.MODULES.vocab.price)}. Sổ tay của tôi luôn dùng miễn phí.</span><button class="btn btn-sm b-o combo-btn" data-buymod="vocab">${icon.cart(16)} Mua module</button></div>`)}
        ${A.diffChips(A.VTOPICS, (t) => t.level, vDiff)}
        <div class="vt-grid">${A.VTOPICS.map((t) => { if (!A.diffOk(vDiff, t.level)) return ''; const n = done(t), N = t.words.length, L = lk(t); return `<a class="vt-card${L ? ' locked' : ''}" href="#/module/tu-vung/${t.id}"${L ? ' data-buymod="vocab"' : ''}>
          <div class="vt-img">${cover(t)}${L ? `<span class="vt-lock">${icon.lock(14)} Mua để mở</span>` : ''}</div>
          <div class="vt-body"><h3>${esc(t.name)}</h3><small>${esc(t.vi)}</small>
          <div class="vt-prog"><span class="vt-bar"><i style="width:${Math.round(n / N * 100)}%"></i></span><span>${n}/${N}</span></div></div></a>`; }).join('')}</div>`;
    }
    function detail() {
      const all = T.words.every((w) => inNB(w[0]));
      const rows = T.words.map((w) => { const on = inNB(w[0]); return `<tr class="${on ? 'on' : ''}">
        <td class="c-add"><button class="vt-plus${on ? ' on' : ''}" data-nb="${esc(w[0])}" aria-pressed="${on}" aria-label="${on ? 'Bỏ khỏi' : 'Thêm vào'} sổ tay: ${esc(w[0])}">${on ? icon.check(18) : plus()}</button></td>
        <td class="c-word"><div class="vt-w"><div><b>${esc(w[0])} <em>(${esc(w[1])})</em></b><span class="ipa">${esc(w[2])}</span></div><button class="vt-say" data-say="${esc(w[0])}" aria-label="Nghe ${esc(w[0])}">${speaker()}</button></div></td>
        <td class="c-img"><span class="vt-pic" role="img" aria-label="Hình minh họa ${esc(w[0])}">${w[3]}</span></td>
        <td data-h="Nghĩa (Anh)" class="c-en">${esc(w[4])}</td>
        <td data-h="Nghĩa (Việt)" class="c-vi">${esc(w[5])}</td>
        <td data-h="Cấp độ" class="c-lvl"><b>${esc(w[6])}</b></td>
        <td data-h="Trái nghĩa">${esc(w[7]) || '<span class="muted">–</span>'}</td>
        <td data-h="Đồng nghĩa">${esc(w[8]).split(', ').join('<br>') || '<span class="muted">–</span>'}</td>
        <td data-h="Ví dụ" class="c-ex">${esc(w[9])}</td></tr>`; }).join('');
      const n = done(T);
      return `${A.vcrumb([MC, ['Bộ sưu tập từ vựng', '#/module/tu-vung'], [T.name]])}
        <div class="row vt-head"><div><h2>Topic ${esc(T.name)}</h2><p class="muted">${esc(T.vi)} · ${T.words.length} từ · Đã lưu ${n}/${T.words.length} vào sổ tay</p></div><div class="row" style="gap:8px">${A.tts.ok ? A.tts.speedBtn() : ''}<a class="btn b-o btn-sm" href="#/module/tu-vung/so-tay">${icon.cards(16)} Sổ tay của tôi</a></div></div>
        <div class="vt-table-wrap" tabindex="0" aria-label="Bảng từ vựng"><table class="vt-table">
          <thead><tr><th class="c-add"><button class="vt-plus head${all ? ' on' : ''}" data-nball aria-label="${all ? 'Bỏ tất cả khỏi sổ tay' : 'Thêm tất cả vào sổ tay'}" title="${all ? 'Bỏ tất cả khỏi sổ tay' : 'Thêm tất cả vào sổ tay'}">${all ? icon.check(18) : plus()}</button></th><th>New word</th><th>Image</th><th>Meaning in English</th><th>Meaning in Vietnamese</th><th>Level</th><th>Antonyms</th><th>Synonyms</th><th>Example</th></tr></thead>
          <tbody>${rows}</tbody></table></div>`;
    }
    return {
      title: T ? 'Topic ' + T.name : 'Bộ sưu tập từ vựng', edit: () => '#/bo-tu-vung',
      html: () => `<div class="stack vt">${T ? detail() : list()}</div>`,
      onClick(b) {
        const d = b.dataset;
        if (d.diff) { vDiff = d.diff; return true; }
        if (d.say) { A.tts.play(d.say); return; }
        if (d.nb) { const K = NB(); if (K[d.nb]) delete K[d.nb]; else { K[d.nb] = T.id; A.toast('Đã thêm "' + d.nb + '" vào sổ tay'); } store.save(); return true; }
        if (b.hasAttribute('data-nball')) { const K = NB(), all = T.words.every((w) => K[w[0]]); T.words.forEach((w) => { if (all) delete K[w[0]]; else K[w[0]] = T.id; }); store.save(); A.toast(all ? 'Đã bỏ cả topic khỏi sổ tay' : 'Đã thêm ' + T.words.length + ' từ vào sổ tay'); return true; }
      }
    };
  };
})(window.App);
