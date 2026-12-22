/* Đề luyện Tổng hợp (#/luyen-tap/tong-hop/<đề>): một đề trộn nhiều dạng bài, làm từng phần, không bấm giờ, xem đáp án ngay.
   Mỗi phần chạy bằng A.examRun (views/practice.js) qua một "đề con" (A.mixPart); file này lo danh sách phần, chuyển phần, giữ bài và kết quả cả đề.
   Bài làm giữ ở hồ sơ học viên: S.mix[<mã đề>] = { p: { <phần>: bài làm }, fin: đã ghi kết quả cả đề }. Dữ liệu mẫu: data/practice-mix.js. */
(function (A) {
  const { esc, icon, cam, store } = A;
  const tx = (k, v) => A.uiTx(k, v), low = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  const bag = () => { const s = store.get(); return (s.mix = s.mix || {}); };
  /* Phần bi của đề P dưới dạng một đề một kỹ năng; mã "đề~phần" */
  A.mixPart = (P, bi) => { const B = P.blocks[bi]; return Object.assign({}, B, { id: P.id + '~' + bi, mixOf: P, bi, course: P.course, exam: P.exam, level: P.level, mins: P.mins, part: B.title || '', title: P.title + ' · ' + (B.title || A.skMeta(B.skill).name) }); };
  A.practiceOf = (id) => { const L = A.PRACTICE || [], m = /^(.*)~(\d+)$/.exec(String(id || '')), T = L.find((x) => x.id === (m ? m[1] : id)); return m ? (T && T.blocks && T.blocks[+m[2]] ? A.mixPart(T, +m[2]) : null) : T || null; };
  /* Tình trạng một đề: n phần đã xong, on = đang làm dở */
  A.mixState = (P) => { const D = bag()[P.id], tot = (P.blocks || []).length, n = D ? Object.keys(D.p).filter((k) => D.p[k].done && +k < tot).length : 0; return { n, tot, on: !!(D && Object.keys(D.p).length && n < tot) }; };
  const began = (d) => !!(d && (d.done || Object.keys(d.picks || {}).length || (d.text || '').trim() || d.stage > 0));

  A.views.mix = (P) => {
    const N = P.blocks.length, get = () => bag()[P.id] || { p: {} }, EX = A.examOf(P);
    let root, here = location.hash, at = A.PV && A.PV.mix != null && P.blocks[A.PV.mix] ? A.PV.mix : -1, run = null, saveT = null;
    const st = (i) => get().p[i], isDone = (i) => !!(st(i) || {}).done;
    const flush = () => { clearTimeout(saveT); saveT = null; store.save(); };
    const nm = (i) => A.skMeta(P.blocks[i].skill).name;
    const label = (i) => `${low(tx('mixPartNo', { n: i + 1, tong: N })).split('/')[0]}: ${(P.blocks[i].title || nm(i)).replace(/\s*\([^)]*\)$/, '')}`; /* bỏ "(Part 3)" cho nút gọn */
    /* Phần Viết để trống, phần Nói chưa bấm nói câu nào: xong nhưng ghi Bỏ qua */
    const skipped = (i) => { const B = P.blocks[i], d = st(i) || {}; return !B.qs && !(B.stages ? d.said : (d.text || '').trim()); };
    /* Đúng / tổng câu máy chấm được của một phần (null: phần tự chấm) */
    const score = (i) => { const B = P.blocks[i], d = st(i) || {}; return B.qs ? { r: B.qs.filter((q, k) => A.qRight(q, (d.picks || {})[k])).length, n: B.qs.length } : null; };
    const next = () => { for (let k = 1; k <= N; k++) { const i = (Math.max(at, -1) + k + N) % N; if (!isDone(i)) return i; } return -1; };
    const finish = () => {
      const D = get(); if (D.fin || !P.blocks.every((b, i) => isDone(i))) return;
      D.fin = 1; let r = 0, n = 0; P.blocks.forEach((b, i) => { const s = score(i); if (s) { r += s.r; n += s.n; } });
      store.addTest(Object.assign({ id: P.id, title: P.title, skill: 'mixed' }, n ? { score10: Math.round(r / n * 20) / 2 } : {}));
    };
    const host = (i) => ({
      load: () => st(i),
      save(d) { if (!began(d) && !st(i)) return; const B = bag(); const D = B[P.id] = B[P.id] || { p: {} }; D.p[i] = d; if (!d.done) D.fin = 0; /* làm lại một phần: xong thì ghi thêm một kết quả cả đề, kết quả cũ giữ trong lịch sử (docs/10 mục 27) */ clearTimeout(saveT); saveT = setTimeout(flush, 400); },
      done() { flush(); finish(); },
      drawn: () => slide(),
      askAgain(ok) { A.dialog({ title: esc(tx('mixRedoPartAsk')), html: `<p class="muted">${esc(tx('mixRedoPartText'))}</p>`, ok: esc(tx('mixRedoPart')), cancel: 'Hủy', cls: 'dlg-sm' }).then((y) => { if (y && root && at === i) ok(); }); },
      bar,
      result: ({ right, total, say }) => `<section class="card pad score rl-score"><div><div class="eyebrow">${esc(nm(i))}</div><div class="big">${right}<small style="font-size:20px;color:var(--mute)">/${total}</small></div>${say}</div></section>`,
      foot() { const k = next(); return `<div class="mk-foot mx-foot"><button class="btn b-o" data-act="again">${esc(tx('mixRedoPart'))}</button>${k < 0 ? `<button class="btn b-r" data-mix="-1">${esc(tx('mixEnd'))}</button>` : `<button class="btn b-r" data-mix="${k}">${esc(tx('mixNext', { phan: label(k) }))} ›</button>`}</div>`; }
    });
    function bar() {
      const some = Object.keys(get().p).length;
      return `<header class="exam-bar mx-bar"><div class="row" style="gap:12px">${at < 0 ? `<a class="ib" href="#/luyen-tap" aria-label="Thoát bài luyện">${icon.back()}</a>` : `<button class="ib" data-mix="-1" aria-label="${esc(tx('mixBack'))}" title="${esc(tx('mixBack'))}">${icon.back()}</button>`}<div><div class="eyebrow">${A.mixMeta.name} · ${esc(EX)}</div><b>${esc(P.title)}</b></div></div>
        ${at < 0 && !some ? '' : `<nav class="mk-steps" aria-label="Các phần của đề">${P.blocks.map((b, i) => `<button class="mk-step${i === at ? ' on' : isDone(i) && !skipped(i) ? ' done' : ''}" data-mix="${i}"${i === at ? ' aria-current="step"' : ''} aria-label="${esc(label(i))}">${isDone(i) && !skipped(i) ? icon.check(13) + ' ' : ''}${i + 1} ${esc(nm(i))}</button>`).join('')}</nav>`}${A.reportBtn({ where: P.title + (at < 0 ? '' : ' · ' + label(at)), key: 'PRACTICE', path: [A.PRACTICE.indexOf(P)].concat(at < 0 ? [] : ['blocks', at]) }, 'bar')}</header>`;
    }
    function home() {
      const fin = P.blocks.every((b, i) => isDone(i)), S = A.mixState(P), k = next();
      let r = 0, n = 0; P.blocks.forEach((b, i) => { const s = score(i); if (s) { r += s.r; n += s.n; } });
      /* Phần đúng thấp nhất (dưới 70%): gợi ý xem lại */
      const weak = P.blocks.reduce((w, b, i) => { const s = score(i), v = s && s.n ? s.r / s.n : 1; return v < 0.7 && (w < 0 || v < score(w).r / score(w).n) ? i : w; }, -1);
      const buy = !A.examOn(EX); /* khách, chưa có khóa còn hạn: xong đề thử thì có lối xem khóa */
      const own = P.blocks.some((b) => !b.qs); /* có phần Viết, Nói tự so bài mẫu (TOEIC Nghe Đọc thì không) */
      const nSkip = P.blocks.filter((b, i) => isDone(i) && skipped(i)).length;
      const last = fin ? null : store.get().tests.find((x) => x.id === P.id && x.score10 != null); /* đang làm lại: nhắc kết quả đã ghi */
      const row = (b, i) => { const m = A.skMeta(b.skill), d = st(i), s = score(i), tag = isDone(i) ? `<span class="tag ${!s ? 't-gray' : s.r / s.n < 0.7 ? 't-amb' : 't-grn'}">${esc(s ? tx('mixOkOf', { dung: s.r, tong: s.n }) : tx(skipped(i) ? 'mixSkip' : 'mixSelf'))}</span>` : began(d) ? `<span class="tag t-amb">${esc(tx('mixDoing'))}</span>` : `<span class="tag t-gray">${esc(tx('mixTodo'))}</span>`;
        const cnt = b.qs ? b.qs.length + ' câu' : b.stages ? b.stages.length + ' câu nói' : 'Từ ' + b.min + ' từ';
        return `<button class="mx-row" data-mix="${i}"><span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](18)}</span><span class="mx-t"><b>${esc(b.title || m.name)}</b><small>${esc(m.name)} · ${cnt}</small></span>${tag}</button>`; };
      return `<div class="exam" style="grid-template-columns:minmax(0,760px);justify-content:center"><div class="stack">
        ${fin ? `<section class="card pad score rl-score mx-res"><div>${cam(!n || r / n >= 0.7 ? 'happy' : r / n >= 0.5 ? 'think' : 'sad', 72)}</div><div><div class="eyebrow">${esc(tx('mixAll'))}</div>${n ? `<div class="big">${r}<small style="font-size:20px;color:var(--mute)">/${n}</small></div>${own ? `<p class="muted">${esc(tx('mixResult', { dung: r, tong: n }))}</p>` : ''}${nSkip ? `<p class="mx-weak">${esc(tx('mixSkipped', { n: nSkip }))}</p>` : ''}${weak >= 0 ? `<p class="mx-weak"><b>${esc(tx('mixWeak', { phan: label(weak) }))}</b></p>` : ''}` : ''}</div></section>` : ''}
        <section class="card pad stack mx-home">${fin ? '' : `<div class="row" style="gap:8px"><span class="tag t-gray">${icon.clock(13)} ${esc(tx('mixAbout', { phut: P.mins }))}</span>${A.diffTag(P.level)}</div><h2>${esc(P.title)}</h2><p class="muted">${esc(P.desc)}</p>${last ? `<p class="mx-weak"><b>${esc(tx('mixLast', { diem: last.score10.toFixed(1) }))}</b></p>` : ''}`}
        <div class="mx-list">${P.blocks.map(row).join('')}</div>
        ${fin ? '' : `<p class="muted mx-note">${icon.info(15)}<span>${esc(tx('mixNote') + (own ? ' ' + tx('mixNoteOwn') : ''))}</span></p>`}
        <div class="row mx-acts">${fin ? `${A.wbook && !(A.auth && A.auth.guest) ? A.wbook.link('p', P.id) : ''}<button class="btn b-o" data-mixall>${esc(tx('mixRedoAll'))}</button><a class="btn ${buy || (A.wbook && A.wbook.count('p', P.id)) ? 'b-o' : 'b-r'}" href="#/luyen-tap">${esc(tx('mixOther'))}</a>${buy ? `<button class="btn b-r" data-testbuy="${esc(EX)}">${esc((tx('testLockB') || 'Xem khóa {ky}').replace('{ky}', EX))}</button>` : ''}` : `<button class="btn b-r" data-mix="${k}">${esc(tx(S.on ? 'mixGoPart' : 'mixStart', { phan: label(k) }))} ›</button>`}</div></section></div></div>`;
    }
    /* Điện thoại: dãy phần trượt tới phần đang làm (gọi lại sau mỗi lần vẽ) */
    const slide = () => { const on = root && root.querySelector('.mx-bar .mk-step.on'), box = on && on.parentElement; if (box) box.scrollLeft = on.offsetLeft - box.offsetLeft - 40; };
    const open = (i, keep) => {
      if (run) { run.unmount(); run = null; flush(); }
      at = i; if (!root) return;
      if (i < 0) root.innerHTML = `<div class="lesson">${bar()}${home()}</div>`;
      else {
        const B = P.blocks[i];
        root.innerHTML = '<div class="mx-run"></div>';
        run = A.examRun(A.mixPart(P, i), true, Object.assign(host(i), { head: () => `<div class="mx-h${B.passage || B.skill === 'writing' ? '' : ' mx-one'}"><h2>${esc(tx('mixPartNo', { n: i + 1, tong: N }))} · ${esc(B.title || nm(i))}</h2>${B.note ? `<p class="muted">${esc(B.note)}</p>` : ''}</div>` }));
        run.mount(root.firstChild);
      }
      if (!keep) scrollTo({ top: 0 });
    };
    const inPart = () => { const h = history.state; return !!(h && h.mx === P.id); };
    const pop = () => { if (!root || location.hash !== here) return; const h = history.state; open(h && h.mx === P.id && P.blocks[h.i] ? h.i : -1); };
    const go = (i) => {
      if (A.PV) return open(i);
      if (i < 0) { if (inPart()) history.back(); else open(-1); return; }
      history[inPart() ? 'replaceState' : 'pushState']({ mx: P.id, i }, ''); open(i);
    };
    return {
      title: P.title, full: true,
      edit: () => '#/soan/luyen-tap/mixed/' + A.PRACTICE.indexOf(P) + (at < 0 ? '' : '/' + at),
      /* Mỗi phần là một mục lịch sử cùng địa chỉ: nút Quay lại của trình duyệt, điện thoại về danh sách phần; F5 ở lại đúng phần */
      mount(el) { root = el; const h = history.state; if (!A.PV && h && h.mx === P.id && P.blocks[h.i]) at = h.i; addEventListener('popstate', pop); addEventListener('pagehide', flush); open(at, true); },
      unmount() { removeEventListener('popstate', pop); removeEventListener('pagehide', flush); if (run) run.unmount(); run = null; flush(); root = null; },
      onClick(b) {
        if (b.dataset.mix != null) { go(+b.dataset.mix); return; }
        if (b.dataset.mixall != null) { A.dialog({ title: esc(tx('mixRedoAsk')), html: `<p class="muted">${esc(tx('mixRedoText'))}</p>`, ok: esc(tx('mixRedoAll')), cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; delete bag()[P.id]; flush(); open(-1); }); return; }
        if (run) run.onClick(b);
      },
      onInput(e) { if (run) run.onInput(e); }
    };
  };
})(window.App);
