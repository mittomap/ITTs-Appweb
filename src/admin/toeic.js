/* =========================================================
   Soạn video tương tác (dạng 'tvideo', tuyến TOEIC) trong trình soạn, studio.js gọi qua A.tvStudio(ctx)
   - Dán một link YouTube cho cả bài (đoạn nào cần video khác thì dán riêng ở đoạn đó).
   - Khung "Lấy mốc" nổi ở góc: vừa xem vừa bấm để ghi giờ bắt đầu, giờ dừng của từng đoạn.
   - Mỗi đoạn: tên, ghi chú, giờ, câu hỏi (dùng lại ô soạn câu hỏi của studio.js), rẽ đi đâu khi đúng, sai hoặc theo từng phương án.
   Cấu trúc dữ liệu và luật rẽ: đầu file src/js/views/tvideo.js. Lỗi hiện ở thanh lỗi chung lấy từ A.tv.err.
   ========================================================= */
(function (A) {
  if (!A || !A.tv) return;
  const tv = A.tv;
  A.tvStudio = function (X) {
    const { gv, sv, J } = X;
    const clock = (t) => { t = Math.max(0, Math.round((+t || 0) * 10) / 10); const d = Math.round((t % 1) * 10); return tv.mmss(t) + (d ? '.' + d : ''); };
    /* "1:24", "1:24.5", "84", "1:02:03" → giây; sai thì null. "1.24", "1,24" là 1 phút 24 giây (gõ nhầm dấu); sheet = dán từ bảng tính: 1:24:00 cũng là 1 phút 24 giây */
    const secs = (s, sheet) => { s = String(s || '').trim().replace(',', '.'); if (!s) return 0; if (/^\d+\.[0-5]\d$/.test(s)) s = s.replace('.', ':'); if (sheet && /^\d+:\d\d:00$/.test(s)) s = s.slice(0, -3); if (!/^(\d+:){0,2}\d+(\.\d+)?$/.test(s)) return null; return Math.round(s.split(':').reduce((a, b) => a * 60 + +b, 0) * 10) / 10; };
    /* Mã đoạn không dùng lại mã đã xóa: tiến độ học viên gắn với mã này */
    const newId = (S) => { let n = Date.now(); while (S.some((g) => g.id === 'd' + n.toString(36))) n++; return 'd' + n.toString(36); };
    const blankAsk = (k) => !k || !(String(k.p || '').trim() || String(k.s || '').trim() || (k.opts || []).some((x) => String(x).trim()));
    /* Số đáp án có thể tách nhánh riêng (goBy, whyBy): trắc nghiệm, đúng/sai, đúng/sai/không có */
    const nOpt = (k) => (!k ? 0 : k.kind === 'tf' ? 2 : k.kind === 'tn' ? 3 : k.kind === 'mc' ? (k.opts || []).length : 0), tnL = (k) => (k.set === 'yn' ? ['Yes (Có)', 'No (Không)', 'Not Given (Không có)'] : ['True (Đúng)', 'False (Sai)', 'Not Given (Không có)']);
    let open = null, openKey = '', scrollTo = null, curP = null;

    /* ---------- Vẽ form ---------- */
    const segName = (S, i) => (i + 1) + '. ' + (S[i].name || 'Đoạn ' + (i + 1));
    /* Danh sách nơi rẽ tới; blank = chữ của lựa chọn để trống */
    const toTx = (q, S, i, a) => { const k = tv.target(q, i, a); return k < 0 ? 'hết video' : k === i ? 'xem lại đoạn này' : 'đoạn ' + (k + 1); };
    /* Tóm tắt đường đi của một đoạn, hiện ngay ở dòng tiêu đề để nhìn cả bài một lượt */
    const flow = (q, S, i) => {
      const g = S[i]; if (!g.ask) return 'Không hỏi, tới ' + toTx(q, S, i, null);
      const O = tv.outs(g), pick = (ok) => [...new Set(O.filter((x) => x.ok === ok).map((x) => toTx(q, S, i, x)))].join(', ');
      return 'Đúng: ' + (pick(true) || '?') + ' · Sai: ' + (pick(false) || '?');
    };
    const rangeOf = (g) => clock(g.from) + ' đến ' + (+g.to > 0 ? clock(g.to) : 'hết');


    function form(p, q) {
      curP = p; const S = q.segs = Array.isArray(q.segs) ? q.segs : [], key = J(p) + (q.id || '');
      if (openKey !== key) { openKey = key; open = S.length && S.length < 4 ? S[0].id : null; }
      setTimeout(() => { paintNow(); if (scrollTo) { const el = document.querySelector(`.st-tvs[data-tvid="${CSS.escape(scrollTo)}"]`); scrollTo = null; if (el) el.scrollIntoView({ block: 'start' }); } }, 0);
      return A.qtrMan.soanVideo(p, q);
    }

    /* ---------- Khung xem video để lấy mốc (nằm ngoài form nên không mất khi form vẽ lại) ---------- */
    let P = null;
    const nowT = () => (P && P.pl ? P.pl.time() : null);
    function paintNow() {
      const t = nowT(), on = P && P.pl && P.ready;
      document.querySelectorAll('[data-tvnow]').forEach((e) => { e.textContent = on ? clock(t) : ''; });
      if (P) { const c = P.el.querySelector('.st-tvc'); if (c) c.textContent = on ? clock(t) : '…'; }
    }
    function closeP() { if (!P) return; clearInterval(P.tm); if (P.pl) P.pl.kill(); A.qtrGan(P.el, null); P.el.remove(); P = null; paintNow(); }
    function openP(src, at, stop) {
      if (!src) { X.toast('Dán link YouTube trước đã.'); return null; }
      if (P && P.key === src.key && !P.bad) { P.stop = stop || 0; if (at != null) { P.pl.seek(at); if (stop) P.pl.play(); } return P; }
      closeP();
      const el = document.createElement('section'); el.className = 'st-tvp'; el.setAttribute('aria-label', 'Khung lấy mốc video');
      A.qtrGan(el, A.qtrMan.soanLayMoc());
      document.body.appendChild(el);
      const me = P = { el, key: src.key, stop: stop || 0, playing: false, ready: false, pl: null, tm: 0, bad: false };
      const msg = (t) => { const m = el.querySelector('.st-tvm'); m.textContent = t; m.hidden = !t; };
      me.pl = tv.player(el.querySelector('.st-tvv'), { play() { me.playing = true; me.ready = true; msg(''); }, pause() { me.playing = false; me.ready = true; }, end() { me.playing = false; },
        err(c) { me.bad = true; me.ready = false; me.playing = false; msg([101, 150].includes(c) ? 'Chủ video đang tắt nhúng. Vào YouTube Studio, mở video, bật “Cho phép nhúng” rồi thử lại.' : [2, 100].includes(c) ? 'Video không tồn tại, đã gỡ hoặc đang để Riêng tư. Đổi sang Không công khai hoặc Công khai.' : 'Không mở được video (mã ' + c + ').'); } }, src, { controls: 1 });
      me.pl.open(src, at || 0).then(() => { if (!me.bad) me.ready = true; }, () => { me.bad = true; msg('Không tải được YouTube. Kiểm tra mạng rồi mở lại khung này. Vẫn gõ tay được giờ, ví dụ 1:24.'); });
      me.tm = setInterval(() => { if (P !== me) return clearInterval(me.tm); if (!document.querySelector('.st-tvl')) return closeP(); if (me.stop && me.playing && nowT() >= me.stop - 0.1) { me.stop = 0; me.pl.pause(); } paintNow(); }, 200);
      el.addEventListener('click', (e) => { const b = e.target.closest('[data-tvp]'); if (!b) return; const a = b.dataset.tvp; if (a === 'close') return closeP(); if (a === 'min') return el.classList.toggle('min'); me.stop = 0; if (a === 'cut') return cut(); if (a === 'toggle') { if (me.playing) me.pl.pause(); else me.pl.play(); } else { me.pl.seek(Math.max(0, me.pl.time() + +a)); setTimeout(paintNow, 120); } });
      return me;
    }

    /* Thêm điểm chạm ở giờ đang xem: chia đoạn chứa giờ đó làm hai, đoạn trước dừng ở đây và có câu hỏi, đoạn sau chạy tiếp từ chính chỗ này */
    function cut() {
      const q = curP && gv(curP), S = q && q.segs; if (!S || !P || !P.ready) return X.toast('Đợi video mở xong rồi bấm lại.');
      const t = Math.round(nowT() * 10) / 10, same = S.filter((g) => (tv.srcOf(q, g) || {}).key === P.key);
      if (same.some((g) => g.ask && Math.abs((+g.to || -9) - t) < 1)) return X.toast('Đã có điểm chạm ở ' + clock(t) + '.');
      P.pl.pause(); X.snap(); const ng = { id: newId(S), name: '', note: '', from: 0, to: t, ask: X.SUBTPL('mc') };
      /* đoạn giải thích riêng (không có câu hỏi, có đoạn khác trỏ tới) thì không cắt */ const refs = new Set([].concat(...S.map((x) => [x.goOk, x.goNo].concat(Array.isArray(x.goBy) ? x.goBy : [])))), g = same.filter((x) => x.ask || !x.next || !refs.has(x.id)).find((x) => t > (+x.from || 0) + 0.5 && (!(+x.to > 0) || t < +x.to - 0.5));
      if (g) { ng.from = +g.from || 0; ng.name = g.name; ng.note = g.note; g.name = ''; g.note = ''; g.from = t; if (g.src) ng.src = g.src; S.forEach((x) => { ['goOk', 'goNo', 'next'].forEach((f) => { if (x[f] === g.id) x[f] = ng.id; }); if (Array.isArray(x.goBy)) x.goBy = x.goBy.map((y) => (y === g.id ? ng.id : y)); }); S.splice(S.indexOf(g), 0, ng); }
      else { const l = same[same.length - 1]; ng.from = l ? Math.min(+l.to || 0, t) : 0; S.push(ng); }
      open = ng.id; scrollTo = ng.id; X.changed(true); X.toast('Đã thêm điểm chạm ở ' + clock(t) + '. Soạn câu hỏi ở bên trái, rồi phát tiếp tới chỗ sau.');
    }

    /* ---------- Ghi giờ ---------- */
    /* Đổi giờ dừng của một đoạn: đoạn kế tiếp đang nối liền (bắt đầu đúng chỗ dừng cũ, hoặc chưa đặt) thì bắt đầu theo luôn */
    function setTime(path, v, soft) {
      const i = path[path.length - 2], S = gv(path.slice(0, -2)), g = S[i], was = +g.to || 0; X.snap(); sv(path, v);
      const n = S[i + 1]; if (path[path.length - 1] === 'to' && v > 0 && n && !n.src && !g.src && (!(+n.from > 0) || +n.from === was)) n.from = v;
      const d = P && P.ready ? P.pl.dur() : 0; if (d && v > d + 1) X.toast('Mốc này dài hơn video (' + clock(d) + '). Kiểm tra lại giờ.');
      if (!soft) return X.changed(true);
      /* Gõ tay: chỉ cập nhật chữ tại chỗ, không vẽ lại form, để bấm Tab hay bấm nút kế tiếp không bị mất */
      X.changed(false); dispatchEvent(new Event('st:doan'));
    }
    /* Bỏ một đoạn: chỗ nào đang rẽ tới đoạn đó thì trở về mặc định */
    const unlink = (S, id) => S.filter((g) => {
      const was = J([g.goOk, g.goNo, g.next, g.goBy]); ['goOk', 'goNo', 'next'].forEach((f) => { if (g[f] === id) delete g[f]; }); if (Array.isArray(g.goBy)) g.goBy = g.goBy.map((x) => (x === id ? '' : x));
      return was !== J([g.goOk, g.goNo, g.next, g.goBy]);
    });
    const segSrc = (q, g) => tv.srcOf(q, g);
    const inForm = (t) => t && t.closest && t.closest('#st');

    document.addEventListener('click', (e) => {
      const b = inForm(e.target) && e.target.closest('[data-tva]'); if (!b) return;
      const a = b.dataset.tva, p = b.dataset.sp ? JSON.parse(b.dataset.sp) : null;
      if (a === 'open') { open = open === b.dataset.id ? null : b.dataset.id; X.paint(); const f = document.querySelector(`[data-tva=open][data-id="${CSS.escape(b.dataset.id)}"]`); if (f) f.focus({ preventScroll: true }); return; }
      if (a === 'panel') { const q = gv(p); openP(segSrc(q, (q.segs || [])[0]) || segSrc(q, null), P ? null : 0); return; }
      if (a === 'play') { const q = gv(p.slice(0, -2)), g = gv(p); openP(segSrc(q, g), +g.from || 0, +g.to || 0); return; }
      if (a === 'stamp') {
        const q = gv(p.slice(0, -3)), g = gv(p.slice(0, -1)), src = segSrc(q, g);
        if (!P || !P.ready || !src || P.key !== src.key) { openP(src, +g[p[p.length - 1]] || +g.from || 0); if (src) X.toast('Xem tới đúng chỗ rồi bấm Lấy mốc lần nữa.'); return; }
        return setTime(p, Math.round(nowT() * 10) / 10);
      }
      if (a === 'add') { const q = gv(p), S = q.segs, l = S[S.length - 1]; X.snap(); const g = { id: newId(S), name: '', note: '', from: l ? +l.to || 0 : 0, to: 0 }; S.push(g); open = g.id; scrollTo = g.id; return X.changed(true); }
      if (a === 'rm') { const S = gv(p).segs, i = +b.dataset.i; X.snap(); const [g] = S.splice(i, 1); const ch = unlink(S, g.id).map((x) => S.indexOf(x) + 1); X.toast(ch.length ? 'Đã xóa. Đoạn ' + ch.join(', ') + ' đang rẽ tới đó nên đã về mặc định, bạn kiểm tra lại đường đi.' : 'Đã xóa đoạn. Bấm Hoàn tác nếu xóa nhầm.'); return X.changed(true); }
      if (a === 'noask') { const g = gv(p); X.snap(); ['ask', 'goBy', 'goOk', 'goNo', 'whyBy'].forEach((f) => delete g[f]); return X.changed(true); }
      if (a === 'by') { const g = gv(p); X.snap(); const n = nOpt(g.ask); g.goBy = Array(n).fill(''); return X.changed(true); }
      if (a === 'why') { const g = gv(p); X.snap(); g.whyBy = Array(nOpt(g.ask)).fill(''); return X.changed(true); }
      /* Mỗi câu trả lời chưa có đoạn giải thích riêng: thêm một đoạn ngay sau đoạn hỏi, nối sẵn đường đi rồi về chỗ bài giảng đang tới */
      if (a === 'exps') {
        const q = gv(p.slice(0, -2)), S = q.segs, i = p[p.length - 1], g = S[i], k = g.ask, to = (x) => { const t = tv.target(q, i, x); return t < 0 ? '@het' : t === i ? (S[i + 1] ? S[i + 1].id : '@het') : S[t].id; };
        const whyTx = (y, x) => (x.opt != null && (y.whyBy || [])[x.opt]) || k.ex || ''; const need = tv.outs(g).filter((x) => !tv.hasOwn(q, i, x)).map((x) => ({ x, next: to(x) })); X.snap();
        const made = []; need.forEach(({ x, next }) => {
          const o = x.opt == null ? '' : k.kind === 'tf' ? ['Đúng', 'Sai'][x.opt] : k.kind === 'tn' ? tnL(k)[x.opt] : k.opts[x.opt] || 'phương án ' + 'ABCDEFGH'[x.opt], n = { id: newId(S.concat(made)), note: whyTx(g, x), name: x.ok ? (o ? o + ': vì sao đúng' : 'Vì sao đúng') : o ? o + ': vì sao chưa đúng' : 'Chỗ hay nhầm', from: 0, to: 0, next };
          if (x.opt == null) g[x.ok ? 'goOk' : 'goNo'] = n.id; else { const len = nOpt(k); g.goBy = Array.from({ length: len }, (_, j) => (g.goBy || [])[j] || ''); g.goBy[x.opt] = n.id; } made.push(n);
        });
        S.splice(i + 1, 0, ...made); X.toast('Đã thêm ' + made.length + ' đoạn giải thích. Đặt giờ bắt đầu, giờ dừng cho từng đoạn.'); return X.changed(true);
      }
      if (a === 'paste') {
        X.modal('Dán danh sách đoạn', A.qtrMan.soanDanDoan(), 'Thêm đoạn').then((r) => {
          if (!r) return; const L = r.el.querySelector('#st-tvx').value.split('\n').filter((x) => x.trim()).map((l) => l.split(l.includes('\t') ? '\t' : '|').map((x) => x.trim())); r.close();
          const ok = L.filter((c) => c.length > 1 && secs(c[0], 1) != null && secs(c[1], 1) != null); if (!ok.length) return X.toast('Chưa đọc được dòng nào. Mẫu: 0:00 | 1:24 | Tên đoạn');
          X.snap(); const S = gv(p).segs; if (S.every((g) => !g.name && blankAsk(g.ask) && !(+g.to > 0))) S.length = 0; ok.forEach((c) => S.push({ id: newId(S), name: c[2] || '', note: c[3] || '', from: secs(c[0], 1), to: secs(c[1], 1) }));
          X.changed(true); X.toast('Đã thêm ' + ok.length + ' đoạn' + (ok.length < L.length ? ', bỏ qua ' + (L.length - ok.length) + ' dòng sai mẫu' : ''));
        });
      }
    });
    document.addEventListener('change', (e) => {
      const t = e.target; if (!inForm(t)) return;
      if (t.dataset.tvgo) { const p = JSON.parse(t.dataset.tvgo), f = p[p.length - 1]; X.snap(); if (typeof f === 'number') { const g = gv(p.slice(0, -2)), n = nOpt(g.ask); g.goBy = Array.from({ length: n }, (_, j) => (g.goBy || [])[j] || ''); } if (t.value || typeof f === 'number') sv(p, t.value); else delete gv(p.slice(0, -1))[f]; return X.changed(true); }
      if (t.dataset.tvt) { const p = JSON.parse(t.dataset.tvt), v = secs(t.value); if (v == null) { X.toast('Giờ viết dạng 1:24 hoặc số giây.'); const o = +gv(p) || 0; t.value = p[p.length - 1] === 'to' && !o ? '' : clock(o); return; } const at = p[p.length - 1]; t.value = at === 'to' && !v ? '' : clock(v); if (v !== (+gv(p) || 0)) setTime(p, v, true); }
    });
    addEventListener('hashchange', () => setTimeout(() => { if (P && !document.querySelector('.st-tvl')) closeP(); }, 300));

    A.soanVideo = { clock, flow, nOpt, rangeOf, segName, tnL, get open() { return open; } };
    return {
      form,
      tpl: () => ({ kind: 'tvideo', instr: '', p: '', src: '', segs: [{ id: 'd1', name: '', note: '', from: 0, to: 0 }], ex: '' }),
      /* Giữ dữ liệu khớp sau mỗi lần sửa */
      fix(q) { (q.segs || []).forEach((g) => { if (!g) return; if (g.ask) { X.fixPage(g.ask); const n = nOpt(g.ask); ['goBy', 'whyBy'].forEach((f) => { if (Array.isArray(g[f])) { if (!n) delete g[f]; else g[f].length > n && (g[f].length = n); } }); } }); },
      /* Phương án bị xóa / đổi chỗ thì đường rẽ của phương án đó đi theo */
      opts(p, from, to) { if (p[p.length - 2] !== 'ask' || p[p.length - 1] !== 'opts') return; const g = gv(p.slice(0, -2)); ['goBy', 'whyBy'].forEach((f) => { if (!Array.isArray(g[f])) return; const n = (gv(p) || []).length + (to == null ? 1 : 0), B = Array.from({ length: n }, (_, j) => g[f][j] || ''), [x] = B.splice(from, 1); if (to != null) B.splice(to, 0, x); g[f] = B; }); }
    };
  };
})(window.App);
