/* Video tương tác (kind 'tvideo', tuyến TOEIC, docs/luong/hoc-toeic.md).
   Một trang trong buổi học: { kind:'tvideo', p, instr, src, segs:[đoạn...], ex }
     src   link YouTube (mọi dạng link, hoặc mã 11 ký tự) hoặc file .mp4 / .webm
     đoạn  { id, name, note, src (để trống = video chung), from, to (giây; to = 0 là tới hết video), ask, goBy, goOk, goNo, next }
     ask   câu hỏi khi video dừng ở cuối đoạn: một câu theo dạng trong A.qt.ASK (trắc nghiệm, đúng/sai, điền từ...), không có = chạy tiếp luôn
     goBy  [mã đoạn theo từng phương án] (trắc nghiệm; đúng/sai: 0 = True, 1 = False); goOk / goNo: khi trả lời đúng / sai; next: khi không rẽ
     whyBy [lời giải thích theo từng phương án], hiện ngay sau khi trả lời; ô trống thì dùng ask.ex
     Đoạn giải thích riêng: đoạn KHÔNG có câu hỏi, có next, được goBy / goOk / goNo trỏ tới. Trả lời xong bài giảng tự chuyển sang đoạn đó (RULES.tvBrSecs), hết đoạn thì đi theo next.
     mã đoạn đặc biệt: '' = đoạn kế tiếp trong danh sách, '@lai' = xem lại chính đoạn này, '@het' = kết thúc video
   Thứ tự chọn đường: goBy của phương án đã chọn, rồi goOk / goNo, rồi next, rồi đoạn kế tiếp.
   Điều khoản YouTube: không phủ gì lên trình phát khi video đang mở, nên câu hỏi trượt lên ở vùng DƯỚI video (video thu nhỏ lại), không đè lên video.
   Điểm: tính lần trả lời ĐẦU của mỗi câu; đạt khi đúng từ RULES.tvPass %. Chữ sửa ở admin › Chữ trên app (khóa tv*). */
(function (root) {
  const A = root.App || {}, arr = (v) => (Array.isArray(v) ? v : []);
  const rule = (k, d) => { const v = A.rule ? A.rule(k) : null; return v == null || v === '' || isNaN(+v) ? d : +v; };
  const T = (k, d, v) => String((A.UI_TEXT || {})[k] || d).replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m));

  /* ---------- Link video ---------- */
  const ytId = (u) => { const s = String(u || '').trim(); if (/^[\w-]{11}$/.test(s)) return s; const m = s.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})(?![\w-])/i); return m ? m[1] : ''; };
  const isFile = (u) => /^(https?:\/\/|assets\/|\.?\/)?\S+\.(mp4|webm|m4v)(\?\S*)?$/i.test(String(u || '').trim());
  const srcOf = (q, g) => { const u = String((g && g.src) || (q && q.src) || '').trim(), id = ytId(u); return id ? { yt: id, key: 'yt:' + id } : isFile(u) ? { file: u, key: u } : null; };

  /* ---------- Đường đi giữa các đoạn ---------- */
  const segs = (q) => arr(q && q.segs).filter((g) => g && typeof g === 'object');
  const optOf = (ask, st) => (!ask || !st ? null : ask.kind === 'mc' ? st.pick : ask.kind === 'tf' ? (st.pick == null ? null : st.pick ? 0 : 1) : null);
  /* a = { ok, opt }; trả về vị trí đoạn tiếp theo, -1 = hết video */
  const target = (q, i, a) => {
    const S = segs(q), g = S[i] || {}, by = g.ask && a && a.opt != null ? arr(g.goBy)[a.opt] : '';
    const t = by || (g.ask && a ? (a.ok ? g.goOk : g.goNo) : '') || g.next || '';
    if (t === '@het') return -1; if (t === '@lai') return i;
    const k = t ? S.findIndex((x) => x.id === t) : -1;
    return k >= 0 ? k : i + 1 < S.length ? i + 1 : -1;
  };
  /* Câu trả lời này có đoạn giải thích riêng không */
  const hasOwn = (q, i, a) => { const S = segs(q), g = S[i] || {}, t = (a.opt != null ? arr(g.goBy)[a.opt] : '') || (a.ok ? g.goOk : g.goNo) || '', x = t && t[0] !== '@' ? S.find((y) => y.id === t) : null; return !!(x && !x.ask && x.next); };
  const whyOf = (g, opt) => (opt != null ? String(arr(g.whyBy)[opt] || '') : '');
  /* Lời giải thích bằng chữ cho câu trả lời: viết riêng theo phương án, rồi ghi chú của đoạn giải thích riêng, rồi giải thích chung */
  const exOf = (q, g, a) => { const i = segs(q).indexOf(g), o = whyOf(g, a.opt); if (o) return o; if (hasOwn(q, i, a)) { const x = segs(q)[target(q, i, a)]; if (x && x.note) return x.note; } return (g.ask && g.ask.ex) || ''; };
  /* Mọi cách trả lời của một đoạn: [{ ok, opt }] */
  const outs = (g) => { const k = g.ask; if (!k) return [null]; if (k.kind === 'mc') return arr(k.opts).map((x, j) => ({ ok: j === k.a, opt: j })); if (k.kind === 'tf') return [0, 1].map((j) => ({ ok: (j === 0) === !!k.a, opt: j })); return [{ ok: true, opt: null }, { ok: false, opt: null }]; };
  /* Các đoạn tới được từ đoạn đầu; các đoạn từ đó đi được tới hết video */
  const reach = (q) => { const S = segs(q), seen = new Set(), st = S.length ? [0] : []; while (st.length) { const i = st.pop(); if (seen.has(i)) continue; seen.add(i); outs(S[i]).forEach((a) => { const k = target(q, i, a); if (k >= 0) st.push(k); }); } return seen; };
  const canEnd = (q) => { const S = segs(q), ok = new Set(); let more = true; while (more) { more = false; S.forEach((g, i) => { if (!ok.has(i) && outs(g).some((a) => { const k = target(q, i, a); return k < 0 || ok.has(k); })) { ok.add(i); more = true; } }); } return ok; };
  const nm = (g, i) => (g && g.name ? '“' + g.name + '”' : 'đoạn ' + (i + 1));
  function err(q, o) {
    const e = [], S = segs(q), qt = A.qt || root.ITTS_QT; o = o || {};
    if (!S.length) return ['chưa có đoạn video nào'];
    const ids = S.map((g) => g.id);
    if (!srcOf(q, null) && S.some((g) => !srcOf(q, g))) e.push(String(q.src || '').trim() ? 'link video không đúng (cần link YouTube)' : 'chưa có link YouTube');
    S.forEach((g, i) => {
      const n = nm(g, i);
      if (!g.id || ids.indexOf(g.id) !== i) e.push(n + ': mã đoạn trống hoặc trùng');
      if (String(g.src || '').trim() && !srcOf({}, g)) e.push(n + ': link video riêng không đúng');
      if (+g.to > 0 && +g.to <= (+g.from || 0)) e.push(n + ': mốc dừng phải sau mốc bắt đầu');
      if (!(+g.to > 0) && i < S.length - 1 && S.some((x, j) => j > i && !String(x.src || '').trim() && !String(g.src || '').trim())) e.push(n + ': chưa đặt mốc dừng');
      if (g.ask && qt) { const x = qt.err(g.ask, { strict: !!o.strict }); if (x.length) e.push(n + ', câu hỏi: ' + x.join(', ')); }
      [].concat(arr(g.goBy), g.goOk, g.goNo, g.next).forEach((t) => { if (t && t[0] !== '@' && !ids.includes(t)) e.push(n + ': rẽ tới một đoạn đã bị xóa'); });
    });
    const r = reach(q), c = canEnd(q);
    S.forEach((g, i) => { if (!r.has(i)) e.push(nm(g, i) + ': không có câu trả lời nào dẫn tới đoạn này'); else if (!c.has(i)) e.push(nm(g, i) + ': đi vòng mãi, không có đường tới hết video'); });
    return [...new Set(e)];
  }

  /* ---------- Trạng thái, chấm điểm ---------- */
  const fresh = () => ({ seg: 0, sid: '', t: null, ph: '', ans: {}, order: [], qs: {}, wrong: {}, steps: 0, done: false });
  const okOpt = (k) => (!k ? null : k.kind === 'mc' ? k.a : k.kind === 'tf' ? (k.a ? 0 : 1) : null);
  const okTarget = (q, i) => target(q, i, { ok: true, opt: okOpt((segs(q)[i] || {}).ask) });
  /* Mạch chính: các đoạn đi qua khi trả lời đúng hết. Câu trong đoạn giảng lại (chỉ người sai mới gặp) là để luyện thêm, không tính điểm */
  const main = (q) => { const S = segs(q), out = new Set(); let i = S.length ? 0 : -1; while (i >= 0 && !out.has(S[i].id)) { out.add(S[i].id); i = okTarget(q, i); } return out; };
  const partial = (q, s) => { const M = main(q), all = segs(q).filter((g) => g.ask && s && s.ans && s.ans[g.id]), onM = all.filter((g) => M.has(g.id)), L = onM.length ? onM : all; return { right: L.filter((g) => s.ans[g.id].ok).length, total: L.length }; };
  const grade = (q, s) => { const p = partial(q, s); return !p.total || p.right / p.total * 100 >= rule('tvPass', 60); };
  const ansOf = (g) => A.qt.answerText(g.ask);
  const answerText = (q) => segs(q).filter((g) => g.ask).map((g, i) => (i + 1) + '. ' + String(g.ask.p || g.ask.s || '').replace(/\{\{[^}]*\}\}/g, '___') + ' → ' + ansOf(g)).join(' · ');
  const userText = (q, s) => { const p = partial(q, s); return p.total ? 'Đúng ' + p.right + '/' + p.total + ' câu trong video' : ''; };
  const est = (q) => { const S = segs(q); let i = 0, n = 0, t = 0; while (i >= 0 && n++ < 60) { const g = S[i]; if (!g) break; t += Math.max(5, (+g.to || (+g.from || 0) + 60) - (+g.from || 0)) + (g.ask ? 15 : 0); i = okTarget(q, i); } return t || 60; };

  const tv = { ytId, isFile, srcOf, segs, target, okTarget, main, outs, hasOwn, reach, canEnd, err, fresh, partial, grade, answerText, userText, est };
  if (typeof module !== 'undefined' && module.exports) module.exports = tv;
  if (!root.App) return;
  A.tv = tv;
  /* Câu mô tả dưới tên bài: ô Hướng dẫn trống thì dùng câu chung (UI_TEXT.tvDesc); {n} là số điểm tương tác học viên gặp, tự đếm như số chấm trên thanh hành trình */
  tv.desc = (q) => { const M = main(q), n = segs(q).filter((g) => M.has(g.id) && g.ask).length; return String(q.instr || (n ? (A.UI_TEXT || {}).tvDesc || 'Bài học có {n} điểm tương tác đang chờ bạn. Muốn xem lại đoạn nào, bấm vào chấm của đoạn đó trên hành trình ngay bên dưới video.' : '')).replace(/\{n\}/g, n); };
  if (typeof document === 'undefined') return;

  /* ---------- Trình phát: YouTube (IFrame API, tải khi bấm phát) và file mp4, cùng một bộ lệnh ---------- */
  let ytP = null;
  const ytApi = () => ytP || (ytP = new Promise((ok, no) => {
    if (window.YT && window.YT.Player) return ok(window.YT);
    const old = window.onYouTubeIframeAPIReady, fail = () => { if (!(window.YT && window.YT.Player)) { ytP = null; no(new Error('net')); } };
    window.onYouTubeIframeAPIReady = () => { if (old) old(); ok(window.YT); };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = fail; document.head.appendChild(s); setTimeout(fail, 12000);
  }));
  /* on: { play, pause, end, err(mã) } */
  const ytPlayer = (box, on, o) => {
    let p = null, ready = false, dead = false;
    return {
      open(src, at) {
        if (p && ready) { p.loadVideoById({ videoId: src.yt, startSeconds: at || 0 }); return Promise.resolve(); }
        return ytApi().then((YT) => new Promise((ok, no) => {
          if (dead) return ok();
          setTimeout(() => { if (!ready && !dead) no(new Error('net')); }, 12000); /* khung phát không lên (mạng chặn một phần): báo để học viên thử lại, không kẹt ở khung đen */
          const d = document.createElement('div'); box.innerHTML = ''; box.appendChild(d);
          p = new YT.Player(d, { host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%', videoId: src.yt,
            playerVars: { autoplay: 1, controls: o && o.controls ? 1 : 0, rel: 0, playsinline: 1, disablekb: o && o.controls ? 0 : 1, fs: 0, iv_load_policy: 3, start: Math.floor(at || 0), origin: location.origin },
            events: { onReady: () => { ready = true; if (dead) return; if (at) p.seekTo(at, true); p.playVideo(); ok(); }, onError: (e) => { if (!dead) on.err(e.data); ok(); },
              onStateChange: (e) => { if (dead) return; if (e.data === 1) on.play(); else if (e.data === 2) on.pause(); else if (e.data === 0) on.end(); else if (on.wait) on.wait(); } } });
        }));
      },
      play() { if (ready) p.playVideo(); }, pause() { if (ready) p.pauseVideo(); }, seek(t) { if (ready) p.seekTo(t, true); },
      time() { try { return ready ? +p.getCurrentTime() || 0 : 0; } catch (e) { return 0; } }, dur() { try { return ready ? +p.getDuration() || 0 : 0; } catch (e) { return 0; } },
      rate(x) { try { if (ready) p.setPlaybackRate(x); } catch (e) { /* video không cho đổi tốc độ */ } },
      vol(x) { try { if (ready) { if (x == null) return p.getVolume() / 100; p.setVolume(Math.round(x * 100)); } } catch (e) { /* máy không cho đổi âm lượng */ } return 1; },
      kill() { dead = true; try { if (p && p.destroy) p.destroy(); } catch (e) { /* bỏ qua */ } p = null; ready = false; box.innerHTML = ''; }
    };
  };
  const filePlayer = (box, on) => {
    const v = document.createElement('video'); v.playsInline = true; v.preload = 'auto'; v.disablePictureInPicture = true; let dead = false, url = '';
    box.innerHTML = ''; box.appendChild(v);
    v.addEventListener('playing', () => !dead && on.play()); v.addEventListener('waiting', () => !dead && on.wait && on.wait()); v.addEventListener('pause', () => !dead && !v.ended && on.pause()); v.addEventListener('ended', () => !dead && on.end()); v.addEventListener('error', () => !dead && url && on.err('file'));
    const go = () => { const r = v.play(); if (r && r.catch) r.catch((e) => { if (!dead && e && e.name === 'NotAllowedError') on.pause(); }); };
    return {
      open(src, at) { if (url !== src.file) { url = src.file; v.src = url; } if (at) { if (v.readyState) v.currentTime = at; else v.addEventListener('loadedmetadata', () => { v.currentTime = at; }, { once: true }); } else if (v.readyState) v.currentTime = 0; go(); return Promise.resolve(); },
      play: go, pause() { v.pause(); }, seek(t) { v.currentTime = t; }, time: () => v.currentTime || 0, dur: () => (isFinite(v.duration) ? v.duration : 0), rate(x) { v.playbackRate = x; }, vol(x) { if (x == null) return v.volume; v.volume = Math.max(0, Math.min(1, x)); return x; },
      kill() { dead = true; url = ''; v.pause(); v.removeAttribute('src'); v.load(); box.innerHTML = ''; }
    };
  };

  /* Trình phát dùng chung cho màn học và khung lấy mốc trong admin (src/admin/toeic.js) */
  tv.player = (box, on, src, o) => (src && src.yt ? ytPlayer(box, on, o) : filePlayer(box, on));

  const mmss = (t) => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  tv.mmss = mmss;
  const RATES = [1, 0.75, 1.25];
  let cur = null, rateI = 0;

  /* ---------- Màn xem video trong bài học ----------
     mount(el, q, s, cb): el = [data-tv] do tv.body vẽ, s = trạng thái (lesson.js giữ trong tiến độ buổi), cb = { save, end } */
  tv.body = (q, s, o) => (o && o.checked ? review(q, s) : `<div class="q-body tv-wrap"><div class="tv" data-tv="1"></div></div>`);
  tv.busy = () => !!(cur && cur.playing);
  tv.stop = () => { if (!cur) return; const c = cur; cur = null; c.kill(); };
  tv.mount = (el, q, s, cb) => {
    const was = cur && cur.s === s && (cur.playing || cur.want); tv.stop();
    const { esc, icon } = A, S = segs(q), n = S.length, thumb = (srcOf(q, null) || srcOf(q, S[0]) || {}).yt;
    s.wrong = s.wrong || {};
    /* Bài vừa được sửa trong admin: tìm lại đúng đoạn đang xem theo mã, không theo số thứ tự */
    if (s.sid && (S[s.seg] || {}).id !== s.sid) { s.seg = S.findIndex((g) => g.id === s.sid); }
    if (!(s.seg >= 0 && s.seg < n)) { s.seg = 0; s.t = null; s.ph = ''; }
    let pl = null, plKey = '', poll = 0, hold = 0, wait = false, cd = 0, tapT = 0, upT = 0, beatT = 0, vol = null, vol0 = null, volT = 0, fadeAt = 0, saveAt = 0;
    const me = { s, playing: false, want: false, kill() { clearInterval(poll); clearInterval(cd); clearTimeout(tapT); clearTimeout(upT); clearTimeout(beatT); volBack(); if (pl) pl.kill(); pl = null; me.playing = false; cb.save(); } };
    cur = me;
    const seg = () => S[s.seg], from = (g) => +g.from || 0, to = (g) => (+g.to > 0 ? +g.to : 0), live = () => cur === me;
    const asks = S.filter((g) => g.ask).length;
    if (!n || !S.some((g) => srcOf(q, g))) { el.innerHTML = `<div class="tv-none">${icon.video ? icon.video(28) : icon.play(28)}<b>${esc(T('tvNoneT', 'Bài giảng đang được cập nhật'))}</b><p class="muted">${esc(T('tvNoneX', 'Bạn bấm Bỏ qua để làm hoạt động khác trước, bài giảng xong sẽ hiện ở đây.'))}</p></div>`; return; }
    el.innerHTML = `<div class="tv-stage" data-ph="idle"><div class="tv-vid"><div class="tv-pl"></div><button type="button" class="tv-cover" data-tv-a="start"${thumb ? ` style="background-image:url('https://i.ytimg.com/vi/${esc(thumb)}/hqdefault.jpg')"` : ''}></button></div>
        <div class="tv-line"><div class="tv-prog" aria-hidden="true"><i></i></div><div class="tv-marks"></div></div>
        <div class="tv-bar"><button type="button" class="ib" data-tv-a="toggle" aria-label="${esc(T('tvPlay', 'Phát'))}">${icon.play(18)}</button><button type="button" class="ib" data-tv-a="back" aria-label="${esc(T('tvBack', 'Lùi 10 giây'))}" title="${esc(T('tvBack', 'Lùi 10 giây'))}">${icon.redo(18)}</button>
        <span class="tv-time">0:00</span><span class="tv-cnt"></span><button type="button" class="btn btn-sm b-o" data-tv-a="rate" aria-label="${esc(T('tvRate', 'Tốc độ phát'))}">${RATES[rateI]}x</button></div>
        <div class="tv-dock"><div class="tv-now"></div></div><section class="tv-ask" role="group" aria-label="${esc(T('tvAskL', 'Câu hỏi trong bài giảng'))}" hidden></section></div>`;
    const $ = (c) => el.querySelector(c), stage = $('.tv-stage'), box = $('.tv-pl'), cover = $('.tv-cover'), line = $('.tv-line'), askEl = $('.tv-ask'), now = $('.tv-now');
    const phase = (p) => { s.ph = p === 'play' || p === 'ask' ? p : ''; stage.dataset.ph = p; $('.tv-bar').classList.toggle('off', p !== 'play'); el.querySelectorAll('.tv-bar button').forEach((b) => { b.disabled = p !== 'play'; }); };
    /* Chuyển cảnh khi dừng / chạy tiếp: đổi khung một lần rồi chỉ chạy transform (video và bảng câu hỏi đi cùng nhịp), nên khung YouTube không phải vẽ lại từng khung hình.
       up: video thu nhỏ, bảng câu hỏi trượt từ đáy lên; down: bảng trượt xuống, video lớn lại. Máy tắt chuyển động thì đổi ngay. */
    const calm = () => !stage.animate || matchMedia('(prefers-reduced-motion:reduce)').matches;
    let anims = [];
    const settle = () => { anims.forEach((a) => a.cancel()); anims = []; stage.classList.remove('out', 'mv'); askEl.inert = false; };
    const glide = (up, change, done) => {
      /* Đang trượt dở mà bấm tiếp: bắt đầu từ đúng chỗ đang thấy, không nhảy */
      const vid = $('.tv-vid'), top = stage.getBoundingClientRect().top, z = vid.offsetHeight ? vid.getBoundingClientRect().height / vid.offsetHeight : 1;
      const h0 = box.getBoundingClientRect().height / z, a0 = askEl.hidden ? 0 : (askEl.getBoundingClientRect().top - top) / z;
      settle(); change(); if (!up) { stage.style.setProperty('--vh', vid.offsetHeight + line.offsetHeight + 'px'); stage.classList.add('out'); }
      const h1 = vid.offsetHeight, y1 = h1 + line.offsetHeight, H1 = stage.offsetHeight, end = () => { if (!up) askEl.hidden = true; settle(); if (done) done(); };
      if (calm() || !h0) return end();
      const o = { duration: up ? 780 : 520, easing: up ? 'cubic-bezier(.32,.72,0,1)' : 'cubic-bezier(.4,0,.2,1)', fill: 'both' };
      stage.classList.add('mv'); if (!up) askEl.inert = true;
      if (Math.abs(h0 - h1) > 2) anims.push(box.animate([{ transform: `scale(${h0 / h1})` }, { transform: 'none' }], o), line.animate([{ transform: `translateY(${h0 - h1}px)` }, { transform: 'none' }], o));
      const a = askEl.animate(up ? [{ transform: `translateY(${Math.max(60, H1 - y1)}px)` }, { transform: 'none' }] : [{ transform: `translateY(${a0 - y1}px)` }, { transform: `translateY(${H1 - y1 + 8}px)` }], o);
      anims.push(a); a.onfinish = () => { if (live()) end(); };
    };
    const coverTx = (t, sub) => { cover.hidden = false; cover.innerHTML = `<span class="tv-big">${icon.play(26)}</span><b>${esc(t)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}`; };
    const setPlay = (on) => { me.playing = on; const b = $('[data-tv-a=toggle]'); b.innerHTML = on ? icon.pause ? icon.pause(18) : icon.stop(18) : icon.play(18); b.setAttribute('aria-label', on ? T('tvPause', 'Tạm dừng') : T('tvPlay', 'Phát')); };
    /* Dòng cho biết đang xem đoạn nào, ghi chú của đoạn, đã trả lời mấy câu */
    const drawNow = (msg) => { const g = seg(); now.innerHTML = `<p class="tv-nm">${msg ? esc(msg) : `<b>${esc(g.name || T('tvSeg', 'Đoạn {n}', { n: s.seg + 1 }))}</b>`}${!msg && s.br && s.br.id === g.id ? ` <span class="tag ${s.br.ok ? 't-grn' : 't-amb'}">${esc(T('tvBrTag', 'Giải thích cho câu trả lời của bạn'))}</span>` : ''}${away() ? `<button type="button" class="btn btn-sm b-o" data-tv-a="home">${esc(T('tvHome', 'Về chỗ đang học'))}</button>` : ''}</p>${g.note ? `<p class="tv-note">${esc(g.note)}</p>` : ''}`; };
/* Thanh hành trình: cả bài trên một đường (mạch chính), mỗi câu hỏi một chấm. Đang ở đoạn giảng lại thì thanh đứng ở câu vừa trả lời */
    const M = [...main(q)].map((id) => S.find((g) => g.id === id)), marks = M.filter((g) => g.ask);
    /* Độ dài thật chỉ biết khi video đã tải: nhớ lại cho lần sau; chưa biết thì không ghi tổng giờ */
    const durOf = (g) => { const k = (srcOf(q, g) || {}).key, d = pl && plKey === k && pl.dur(); if (d && !inAd()) (s.len = s.len || {})[k] = Math.max(d, (s.len || {})[k] || 0); return (s.len || {})[k] || 0; };
    /* YouTube chen quảng cáo: có máy báo giờ, độ dài của đoạn quảng cáo thay cho video (độ dài ngắn hơn mốc đã soạn hoặc ngắn hẳn so với lần trước), có máy đứng giờ. Lúc đó không xét mốc dừng, không ghi chỗ đang xem */
    const maxTo = (k) => Math.max(0, ...S.filter((g) => (srcOf(q, g) || {}).key === k).map((g) => Math.max(to(g), from(g))));
    function inAd() { const d = pl && plKey.slice(0, 3) === 'yt:' ? pl.dur() : 0; return d > 0 && d !== noAd && (d < maxTo(plKey) - 2 || d < ((s.len || {})[plKey] || 0) - 2); }
    const lenOf = (g) => Math.max(1, (to(g) || durOf(g) || Math.max(from(g) + 60, ...S.map((x) => to(x)))) - from(g));
    const sum = (k) => M.slice(0, k).reduce((a, g) => a + lenOf(g), 0);
    let marksAt = '', cue = '', ad = false, noAd = 0, lastT = -1, lastAt = 0;
    const drawLine = (soon) => {
      const all = sum(M.length), on = stage.dataset.ph === 'ask' || stage.dataset.ph === 'fb' ? seg().id : '', near = soon || cue ? seg().id : '', key = [all, on, near, s.order.length, s.done].join(); if (key === marksAt) return; marksAt = key;
      /* Hai điểm chạm sát nhau thì đẩy chấm ra vừa đủ để không chồng; quá nhiều chấm thì dùng chấm nhỏ, không số */
      const W = $('.tv-marks').offsetWidth || 300, many = marks.length * 22 > W, gap = (many ? 12 : 22) / W * 100, pos = marks.map((g) => sum(M.indexOf(g) + 1) / all * 100);
      pos.forEach((x, k) => { if (k) pos[k] = Math.max(x, pos[k - 1] + gap); }); for (let k = pos.length - 1, r = 100; k >= 0; k--, r -= gap) if (pos[k] > r) pos[k] = r; else r = pos[k];
      $('.tv-marks').classList.toggle('many', many);
      const fo = document.activeElement && document.activeElement.dataset.tvA === 'mark' && el.contains(document.activeElement) ? document.activeElement.dataset.id : '';
      $('.tv-marks').innerHTML = marks.map((g, k) => { const a = s.ans[g.id], x = sum(M.indexOf(g) + 1), st = a ? (a.ok ? 'ok' : 'no') : '', tx = T('tvMark', 'Câu {n}, phút {t}', { n: k + 1, t: mmss(x) }) + (a ? (a.ok ? ': ' + T('tvOk', 'Đúng rồi') : ': ' + T('tvNo', 'Chưa đúng')) + '. ' + T('tvMarkGo', 'Bấm để xem lại đoạn này') : '');
        return `<button type="button" class="tv-mark ${st}${on === g.id ? ' on' : near === g.id ? ' soon' : ''}" style="left:${pos[k].toFixed(2)}%" data-tv-a="mark" data-id="${esc(g.id)}" aria-label="${esc(tx)}" title="${esc(tx)}"${a && !on ? '' : ' disabled'}><i>${a ? (a.ok ? icon.check(11) : icon.x(11)) : k + 1}</i></button>`; }).join('');
      if (fo) { const b = el.querySelector(`.tv-mark[data-id="${CSS.escape(fo)}"]:not(:disabled)`); if (b) b.focus({ preventScroll: true }); }
    };
    const prog = () => {
      const g = seg(), t = s.t == null ? from(g) : s.t, all = sum(M.length), k = M.indexOf(g), last = k < 0 ? Math.max(-1, ...M.map((x, n) => (s.ans[x.id] ? n : -1))) : k;
      const x = k < 0 ? sum(last + 1) : sum(k) + Math.max(0, Math.min(lenOf(g), t - from(g))), n = marks.filter((y) => s.ans[y.id]).length;
      $('.tv-prog i').style.width = Math.min(100, x / all * 100) + '%'; $('.tv-time').textContent = k < 0 && !g.ask && lenOf(g) ? T('tvBrTime', 'Giải thích {a} / {b}', { a: mmss(Math.max(0, Math.min(lenOf(g), t - from(g)))), b: mmss(lenOf(g)) }) : mmss(x) + (M.every((y) => to(y) || durOf(y)) ? ' / ' + mmss(all) : '');
      $('.tv-cnt').textContent = marks.length && !(k < 0 && !g.ask && lenOf(g)) ? T('tvCnt', '{n}/{t} câu', { n, t: marks.length }) : ''; drawLine();
    };
    const on = {
      play() { if (!live()) return; wait = false; if (cover.dataset.tvA === 'toggle') { cover.hidden = true; cover.dataset.tvA = 'start'; } if (stage.dataset.ph !== 'play') { if (pl) pl.pause(); return; } /* đang hỏi: bấm vào video không chạy qua mốc */ clearTimeout(tapT); me.want = false; setPlay(true); if (!cue) drawNow(); },
      pause() { if (live()) setPlay(false); }, wait() { wait = true; },
      end() { if (live() && inAd()) { const d = pl.dur(); setTimeout(() => { if (live() && pl && !me.playing && pl.dur() === d) { noAd = d; on.end(); } }, 3000); return; } if (live()) { setPlay(false); if (stage.dataset.ph === 'play') arrive(); } },
      err(c) { if (live()) fail(c); }
    };
    function run(i, at) {
      const g = S[i], src = srcOf(q, g), same = pl && src && plKey === src.key,
        /* Chạy tiếp ngay chỗ vừa dừng: lùi lại một chút cho bắt nhịp câu đang nghe dở */
        prev = to(seg()), back = !askEl.hidden && !s.nv && !!src, start = at != null ? at : back && same && prev && Math.abs(from(g) - prev) < 0.6 ? Math.max(0, from(g) - Math.max(0, rule('tvBackSecs', 0))) : from(g), near = same && Math.abs(pl.time() - start) < 0.7;
      const kb = askEl.contains(document.activeElement); s.seg = i; s.sid = g.id; s.t = start; s.steps = (s.steps || 0) + 1;
      stage.classList.remove('up'); if (back) glide(false, () => phase('play')); else { settle(); askEl.hidden = true; phase('play'); }
      clearTimeout(beatT); volBack(); noCue(); cover.hidden = true; drawNow(); prog(); cb.save(); see();
      if (s.nv || !src) return noVid();
      if (kb) $('[data-tv-a=toggle]').focus({ preventScroll: true });
      hold = near ? 0 : Date.now() + 12000; wait = false; me.want = true; clearInterval(poll); poll = setInterval(tick, 100);
      clearTimeout(tapT); tapT = setTimeout(() => { if (live() && !me.playing && stage.dataset.ph === 'play') { if (src.yt) drawNow(T('tvTap', 'Chạm vào khung hình để phát. Nếu đang có quảng cáo thì bài học chạy ngay sau đó.')); else { coverTx(T('tvTapF', 'Bấm để xem tiếp')); cover.disabled = false; cover.classList.remove('dim'); cover.dataset.tvA = 'toggle'; } } }, src.yt ? 3500 : 1500);
      fadeAt = back ? Date.now() : 0; if (same) { if (!near) pl.seek(start); pl.play(); }
      else { if (pl) { if (!!src.yt !== (plKey.slice(0, 3) === 'yt:')) { pl.kill(); pl = null; } } if (!pl) pl = tv.player(box, on, src); plKey = src.key; pl.open(src, start).then(() => { if (live() && pl) pl.rate(RATES[rateI]); }, () => live() && fail('net')); }
      if (same && rateI) pl.rate(RATES[rateI]);
    }
    /* Vào và ra điểm chạm êm: báo trước dưới video, tiếng nhỏ dần rồi dừng một nhịp; chạy tiếp thì tiếng lớn dần */
    const FADE = 1.2;
    /* Lệnh âm lượng của YouTube tới trễ: vừa trả xong mà đọc lại ngay thì ra số cũ, nên dùng số đã nhớ */
    const setVol = (x) => { if (!pl || !pl.vol) return; if (vol == null) vol = vol0 != null && Date.now() - volT < 2000 ? vol0 : pl.vol(); pl.vol(vol * x); };
    function volBack() { if (vol != null) { if (pl && pl.vol) pl.vol(vol); vol0 = vol; volT = Date.now(); } vol = null; fadeAt = 0; }
    const drawCue = (stop) => { const k = (stop ? 'stop' : 'soon') + seg().id; if (cue === k) return; cue = k; stage.classList.add('cue'); drawLine(true); now.innerHTML = `<p class="tv-nm tv-cue" role="status"><i></i><b>${esc(qNo() ? T(stop ? 'tvCueStop' : 'tvCue', stop ? 'Dừng một chút, tới câu {n}' : 'Sắp tới câu {n}', { n: qNo() }) : T('tvCueX', 'Sắp có câu hỏi'))}</b></p>`; };
    function tick() {
      if (!live()) return clearInterval(poll);
      if (stage.dataset.ph !== 'play' || !pl || !me.playing || wait) return;
      if (inAd() && pl.time() > 65) noAd = pl.dur(); /* chạy quá 65 giây: không phải quảng cáo mà video ngắn hơn mốc đã soạn, học tiếp bình thường */
      if (inAd()) { ad = true; if (vol != null) volBack(); hold = Date.now() + 12000; return; }
      const g = seg(), t = pl.time(), end = to(g);
      if (ad) { ad = false; if (Math.abs(t - s.t) > 1.5) { hold = Date.now() + 1500; return; } } /* hết quảng cáo: đợi video về lại chỗ đang xem */
      if (Math.abs(t - lastT) > 0.01) { lastT = t; lastAt = Date.now(); } else if (!hold && Date.now() - lastAt > 1000) { if (vol != null) volBack(); return; } /* giờ đứng yên (đang chèn quảng cáo, mạng chậm): không để tiếng kẹt nhỏ */
      /* Vừa tua: đợi trình phát tới đúng chỗ rồi mới xét mốc dừng; lâu quá thì tua lại */
      if (hold) { if (Math.abs(t - s.t) > 1.5) { if (Date.now() > hold) { hold = Date.now() + 12000; pl.seek(s.t); } return; } hold = 0; }
      s.t = t; prog();
      if (Date.now() - saveAt > 5000) { saveAt = Date.now(); cb.save(); }
      if (fadeAt) { const f = (Date.now() - fadeAt) / 900; if (f >= 1) volBack(); else setVol(Math.max(0.15, f)); }
      const stop = end || pl.dur() || 0;
      if (stop && g.ask && !away()) { const rem = (stop - t) / RATES[rateI], c = Math.max(0, rule('tvCueSecs', 4)); if (c && rem <= c && stop - from(g) > c) drawCue(); if (rem < FADE && !fadeAt) setVol(Math.max(0.12, rem / FADE)); }
      if (end && t >= end - 0.05 - 0.13 * RATES[rateI]) arrive(end);
    }
    /* Tới mốc dừng của đoạn: có câu hỏi thì dừng video, câu hỏi trượt lên; không thì đi tiếp */
    function arrive(end) { const g = seg(); if (away()) return home(); if (g.ask) { me.want = false; if (pl) { pl.pause(); if (end && pl.time() > end - 0.05) pl.seek(end - 0.2); /* lỡ trễ thì lùi lại, không để lộ hình của đoạn sau */ } setPlay(false); fadeAt = 0; clearInterval(poll); const ms = pl ? Math.max(0, Math.min(5, rule('tvBeat', 0.8))) * 1000 : 0; if (!ms) return ask(); phase('beat'); drawCue(true); clearTimeout(beatT); beatT = setTimeout(() => { if (live() && stage.dataset.ph === 'beat') ask(); }, ms); } else go(target(q, s.seg, null)); }
    /* Bấm chấm đã trả lời để xem lại: hết đoạn đó thì về đúng chỗ đang học, không hỏi lại */
    const away = () => !!(s.ret && s.ret.id !== s.sid && S.some((g) => g.id === s.ret.id));
    function home() { const x = s.ret, k = S.findIndex((g) => g.id === x.id); s.ret = null; run(k, x.t); }
    function go(k) {
      if (k < 0 || s.steps > 200) { clearInterval(poll); if (pl) pl.pause(); s.done = true; s.ph = ''; cb.end(); return; }
      run(k);
    }
    const stOf = (g) => s.qs[g.id] || (s.qs[g.id] = A.qt.fresh(g.ask));
    /* Số câu trùng số trên thanh hành trình; câu trong đoạn giảng lại không có số */
    const qNo = () => marks.indexOf(seg()) + 1;
    /* Cuộn để thấy trọn khung video và câu hỏi */
    function see() { const z = A.zf ? A.zf() : 1, bar = document.querySelector('.l-top'), hd = bar && getComputedStyle(bar).position === 'sticky' ? bar.getBoundingClientRect().height : 0, r = stage.getBoundingClientRect(); if (r.top >= hd && r.bottom <= innerHeight) return; const d = r.height <= innerHeight - hd - 16 ? r.top - hd - (innerHeight - hd - r.height) / 2 : stage.dataset.ph === 'play' ? r.top - hd - 8 : r.bottom - innerHeight + 8; /* màn thấp: đang xem thì ưu tiên video, đang hỏi thì ưu tiên câu hỏi và nút */ window.scrollBy({ top: d / z, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
    const noCue = () => { cue = ''; stage.classList.remove('cue'); };
    function ask() {
      clearInterval(poll); volBack(); noCue(); s.fb = null; const g = seg(); if (s.ans[g.id]) s.qs[g.id] = A.qt.fresh(g.ask); /* xem lại đoạn rồi trả lời lại: ô trống, điểm vẫn tính lần đầu */
      settle(); stage.classList.remove('up'); void stage.offsetWidth; stage.classList.add('up'); /* các dòng câu hỏi hiện lần lượt, chỉ lần đầu */
      glide(true, () => { phase('ask'); askEl.hidden = false; drawAsk(); prog(); }, see); cb.save(); clearTimeout(upT); upT = setTimeout(() => stage.classList.remove('up'), 1500);
      const h = askEl.querySelector('.tv-qh'); if (h) h.focus({ preventScroll: true });
    }
    function drawAsk(fb) {
      const g = seg(), k = g.ask, x = stOf(g), can = A.qt.done(k, x), sent = k.s && !A.qt.ownsS(k.kind);
      const nx = fb ? fb.k : 0, nxTx = !fb ? '' : nx < 0 ? T('tvToEnd', 'Xem kết quả') : nx === s.seg ? T('tvAgain', 'Xem lại đoạn này') : fb.own ? T('tvBrGo', 'Xem giải thích') : T('tvNext', 'Xem tiếp');
      askEl.innerHTML = `<div class="tv-qb"><p class="tv-k">${esc(qNo() ? T('tvQ', 'Câu {n}', { n: qNo() }) : T('tvQx', 'Câu luyện thêm'))}</p><h4 class="tv-qh" tabindex="-1">${esc(k.p || '')}</h4>${sent ? `<div class="sent">${esc(k.s)}</div>` : ''}${A.qt.body(k, x, { checked: !!fb && !fb.hide, main: false })}
          ${fb ? `<div class="tv-fb ${fb.ok ? 'ok' : 'no'}" role="status"><b>${fb.ok ? icon.check(16) : icon.x(16)} ${esc(fb.ok ? T('tvOk', 'Đúng rồi') : T('tvNo', 'Chưa đúng'))}</b>${fb.hide ? `<p>${esc(T('tvHint', 'Xem lại đoạn này rồi thử lần nữa. Kết quả tính theo lần trả lời đầu, nên bạn cứ thử thoải mái.'))}</p>` : ''}${fb.own ? `<p>${esc(fb.ok ? T('tvBrOk', 'Bài giảng chuyển sang phần nói rõ vì sao đúng') : fb.u ? T('tvBr', 'Bài giảng chuyển sang phần giải thích cho: {a}', { a: fb.u }) : T('tvBrX', 'Bài giảng chuyển sang phần giải thích chỗ chưa đúng'))}</p>` : ''}${fb.ok || fb.hide || fb.own ? '' : `<span>${esc(T('tvAns', 'Đáp án: {a}', { a: ansOf(g) }))}</span>`}${(fb.why || k.ex) && !fb.hide && !fb.own ? `<p>${esc(fb.why || k.ex)}</p>` : ''}${!fb.own && nx >= 0 && nx !== s.seg && S[nx].name ? `<p class="tv-nx">${esc(T('tvNextIs', 'Tiếp theo: {ten}', { ten: S[nx].name }))}</p>` : ''}</div>` : ''}</div>
        <div class="tv-qf">${fb ? fb.hide ? `<button type="button" class="btn btn-sm b-o" data-tv-a="skip">${esc(T('tvSkip', 'Đi tiếp'))}</button><button type="button" class="btn b-r" data-tv-a="next">${esc(nxTx)}</button>` : `<button type="button" class="btn btn-sm b-o" data-tv-a="hold"${fb.left ? '' : ' hidden'}>${esc(T('tvHold', 'Dừng để đọc'))}</button><button type="button" class="btn b-r" data-tv-a="next">${esc(nxTx)}<span class="tv-cd">${fb.left ? ' (' + fb.left + ')' : ''}</span></button>`
          : `<button type="button" class="btn btn-sm b-o" data-tv-a="replay">${icon.redo(15)} ${esc(T('tvReplay', 'Xem lại đoạn này'))}</button><button type="button" class="btn ${can ? 'b-g' : 'b-x'}" data-tv-a="send" ${can ? '' : 'disabled'}>${esc(T('tvSend', 'Trả lời'))}</button>`}</div>`;
    }
    let fbNow = null, fbAt = 0;
    /* Phản hồi của câu vừa trả lời, dựng từ s.fb nên rời bài rồi quay lại vẫn thấy */
    function mkFb() {
      const g = seg(), f = s.fb, a = { ok: f.ok, opt: f.opt }, k = f.k < n ? f.k : -1, own = !f.last && k !== s.seg && hasOwn(q, s.seg, a);
      fbNow = { ok: f.ok, k, own, why: whyOf(g, f.opt), u: g.ask.kind === 'mc' ? String(A.qt.userText(g.ask, stOf(g)) || '') : '', hide: !f.ok && !f.last && k === s.seg, left: Math.max(0, Math.round(own ? rule('tvBrSecs', 3) : rule(f.ok ? 'tvOkSecs' : 'tvNoSecs', f.ok ? 6 : 0))) };
    }
    function answer() {
      const g = seg(), x = stOf(g); if (fbNow || !A.qt.done(g.ask, x)) return;
      const ok = A.qt.grade(g.ask, x), a = { ok, opt: optOf(g.ask, x) };
      if (!s.ans[g.id]) { s.ans[g.id] = { ok, u: A.qt.userText(g.ask, x), opt: a.opt }; s.order.push(g.id); }
      let k = target(q, s.seg, a), last = false;
      /* Trả lời sai nhiều lần cùng một câu: đi tiếp như khi đúng, không giữ học viên lại mãi (kể cả nhánh vòng qua đoạn giảng lại) */
      if (!ok) { s.wrong[g.id] = (s.wrong[g.id] || 0) + 1; if (s.wrong[g.id] >= rule('tvLoop', 3)) { last = true; k = okTarget(q, s.seg); } }
      /* Sai và phải xem lại chính đoạn này: chưa hiện đáp án để còn thử lại; có nút Đi tiếp cho ai không muốn xem lại */
      s.fb = { id: g.id, ok, opt: a.opt, last, k }; mkFb();
      fbAt = Date.now(); stage.dataset.ph = 'fb'; drawAsk(fbNow); prog(); cb.save();
      see();
      const b = askEl.querySelector('[data-tv-a=next]'); if (b) b.focus({ preventScroll: true });
      if (fbNow.left) { clearInterval(cd); cd = setInterval(() => { if (!live() || !fbNow) return clearInterval(cd); if (document.hidden) return; /* sang tab khác: ngừng đếm */ fbNow.left--; if (fbNow.left <= 0) return cont(); const c = askEl.querySelector('.tv-cd'); if (c) c.textContent = ' (' + fbNow.left + ')'; }, 1000); }
    }
    function cont() { clearInterval(cd); const f = fbNow, x = s.fb; fbNow = null; s.fb = null; if (!f) return; s.br = f.own ? { id: S[f.k].id, ok: f.ok, ex: x ? exOf(q, seg(), x) : '' } : null; go(f.k); }
    const holdOn = () => { if (!fbNow || !fbNow.left) return; clearInterval(cd); fbNow.left = 0; const c = askEl.querySelector('.tv-cd'), h = askEl.querySelector('[data-tv-a=hold]'); if (c) c.textContent = ''; if (h) h.hidden = true; };
    /* Không mở được YouTube (mạng chặn, video bị gỡ, chủ video không cho nhúng): nói rõ, cho thử lại, hoặc làm câu hỏi không cần video */
    function fail(c) {
      clearInterval(poll); clearTimeout(tapT); me.want = false; setPlay(false); if (pl) { pl.kill(); pl = null; plKey = ''; } s.ph = '';
      const src = srcOf(q, seg()) || {}, gone = [100, 101, 150, 153, 2, 'file'].includes(c);
      settle(); phase('err'); cover.hidden = true; askEl.hidden = false; stage.classList.add('up');
      askEl.innerHTML = `<div class="tv-qb"><h4 class="tv-qh" tabindex="-1">${esc(gone ? T('tvErrGone', 'Bài giảng này đang không mở được') : T('tvErrNet', 'Chưa tải được bài giảng'))}</h4><p class="muted">${esc(gone ? T('tvErrGoneX', 'Video có thể đã bị gỡ hoặc không cho phát trong app. Bạn vẫn làm được các câu hỏi của bài.') : T('tvErrNetX', 'Bạn kiểm tra mạng rồi thử lại. Nếu mạng ở nơi bạn chặn YouTube, bạn vẫn làm được các câu hỏi của bài.'))}</p></div>
        <div class="tv-qf">${src.yt ? `<a class="btn btn-sm b-o" href="https://www.youtube.com/watch?v=${esc(src.yt)}" target="_blank" rel="noopener">${esc(T('tvOpenYt', 'Mở trên YouTube'))}</a>` : ''}${asks ? `<button type="button" class="btn btn-sm b-o" data-tv-a="novid">${esc(T('tvNoVid', 'Làm câu hỏi, không xem bài giảng'))}</button>` : ''}<button type="button" class="btn b-r" data-tv-a="retry">${esc(T('tvRetry', 'Thử lại'))}</button></div>`;
    }
    function noVid() {
      const g = seg(); clearInterval(poll); if (!g.note && away()) return home(); if (g.ask && !g.note) return ask();
      settle(); phase('note'); askEl.hidden = false; stage.classList.add('up');
      askEl.innerHTML = `<div class="tv-qb"><h4 class="tv-qh" tabindex="-1">${esc(g.name || T('tvSeg', 'Đoạn {n}', { n: s.seg + 1 }))}</h4><p>${esc(g.note || (s.br && s.br.id === g.id && s.br.ex) || T('tvNoNote', 'Đoạn này chỉ có trong bài giảng.'))}</p></div><div class="tv-qf"><span></span><button type="button" class="btn b-r" data-tv-a="note">${esc(T('tvNext', 'Xem tiếp'))}</button></div>`;
    }
    const start = () => run(s.seg, s.t);
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-tv-a],[data-qa]'); if (!b || !el.contains(b)) { if (fbNow && e.target.closest('.tv-qb')) holdOn(); return; }
      if (b.tagName !== 'A') { e.preventDefault(); e.stopPropagation(); } if (b.disabled) return;
      const a = b.dataset.tvA; if ((a === 'next' || a === 'skip') && fbNow && Date.now() - fbAt < 400) return; /* bấm đúp Trả lời: không bỏ qua phần giải thích */
      stage.classList.remove('up'); /* đã bấm: không chạy lại hiệu ứng hiện dòng */
      if (b.dataset.qa) { if (!fbNow && A.qt.click(seg().ask, stOf(seg()), b.dataset, () => live() && drawAsk())) { drawAsk(); const f = askEl.querySelector(`[data-qa="${b.dataset.qa}"][data-qv="${CSS.escape(b.dataset.qv || '')}"]`); if (f) f.focus({ preventScroll: true }); } return; }
      if (a === 'start') { start(); see(); }
      else if (a === 'toggle') { if (!pl) start(); else if (me.playing) pl.pause(); else { me.want = true; pl.play(); } }
      else if (a === 'back') { if (pl) { const t = Math.max(from(seg()), pl.time() - 10); volBack(); noCue(); drawNow(); s.t = t; hold = Date.now() + 12000; pl.seek(t); pl.play(); prog(); } }
      else if (a === 'rate') { rateI = (rateI + 1) % RATES.length; b.textContent = RATES[rateI] + 'x'; if (pl) pl.rate(RATES[rateI]); }
      else if (a === 'mark') { const k = S.findIndex((g) => g.id === b.dataset.id); if (k >= 0 && s.ans[b.dataset.id]) { clearInterval(cd); fbNow = null; s.fb = null; const r = away() ? s.ret : { id: s.sid, t: s.t }; s.ret = r.id === S[k].id || s.t == null ? null : r; run(k, from(S[k])); } }
      else if (a === 'send') answer();
      else if (a === 'next') cont();
      else if (a === 'skip') { const k = okTarget(q, s.seg); if (fbNow) fbNow.k = k === s.seg ? (s.seg + 1 < n ? s.seg + 1 : -1) : k; cont(); }
      else if (a === 'hold') holdOn();
      else if (a === 'replay') run(s.seg, from(seg()));
      else if (a === 'retry') { s.nv = false; start(); }
      else if (a === 'novid') { s.nv = true; run(s.seg, s.t); }
      else if (a === 'home') { if (away()) home(); }
      else if (a === 'note') { if (away()) home(); else if (seg().ask) ask(); else go(target(q, s.seg, null)); }
    });
    /* Video của app: chạm khung hình để dừng, phát (khung YouTube tự lo) */
    box.addEventListener('click', () => { if (!pl || plKey.slice(0, 3) === 'yt:' || stage.dataset.ph !== 'play') return; if (me.playing) pl.pause(); else { me.want = true; pl.play(); } });
    el.addEventListener('input', (e) => { const t = e.target; if (t.dataset.qin == null || fbNow) return; e.stopPropagation(); A.qt.input(seg().ask, stOf(seg()), t); const b = askEl.querySelector('[data-tv-a=send]'), can = A.qt.done(seg().ask, stOf(seg())); if (b) { b.disabled = !can; b.className = 'btn ' + (can ? 'b-g' : 'b-x'); } });
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.repeat) return e.preventDefault(); if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); e.stopPropagation(); answer(); } });
    prog();
    if (s.ph === 'ask' && seg().ask) { drawNow(); coverTx(T('tvPaused', 'Bài giảng đang dừng')); cover.disabled = true; cover.classList.add('dim'); phase('ask'); askEl.hidden = false; if (s.fb && s.fb.id === seg().id) { mkFb(); fbNow.left = 0; stage.dataset.ph = 'fb'; } drawAsk(fbNow); prog(); return; }
    if (was) return start(); /* trang vẽ lại khi đang xem (vd. đổi bé, mở mục lục): phát tiếp ngay chỗ cũ */
    const going = s.t != null && (s.seg > 0 || s.t > from(S[0]) + 1), len = Math.round(est(q) / 60);
    phase('idle'); drawNow(going ? '' : T('tvIntro', 'Bạn trả lời thế nào, bài giảng đi tiếp theo hướng đó.'));
    coverTx(going ? T('tvResume', 'Xem tiếp') : T('tvStart', 'Bắt đầu xem'), going ? seg().name || '' : T('tvLen', 'Khoảng {phut} phút · có câu hỏi xen giữa', { phut: Math.max(1, len) }));
  };

  /* Xem xong: danh sách câu đã trả lời, đáp án, giải thích */
  function review(q, s) {
    const { esc, icon } = A, L = arr(s && s.order).map((id) => segs(q).find((g) => g.id === id)).filter((g) => g && g.ask);
    return `<div class="q-body tv-wrap"><div class="tv-rv">${L.length ? L.map((g, i) => { const a = s.ans[g.id]; return `<div class="tv-rq ${a.ok ? 'ok' : 'no'}"><span class="tv-ic">${a.ok ? icon.check(15) : icon.x(15)}</span><div><b>${i + 1}. ${esc(g.ask.p || '')}</b>${g.ask.s ? `<p class="tv-rs">${esc(String(g.ask.s).replace(/\{\{[^}]*\}\}/g, '____').replace(/\[\[|\]\]/g, ''))}</p>` : ''}<p>${a.ok ? '' : `<span class="tv-u">${esc(T('tvYou', 'Bạn chọn: {a}', { a: a.u || '–' }))}</span> · `}${esc(T('tvAns', 'Đáp án: {a}', { a: ansOf(g) }))}</p>${exOf(q, g, a) ? `<p class="muted">${esc(exOf(q, g, a))}</p>` : ''}</div></div>`; }).join('') : `<p class="muted">${esc(T('tvNoAsk', 'Bạn đã xem hết bài giảng.'))}</p>`}</div>
      <div><button class="btn btn-sm b-o" data-act="tvagain">${icon.play(15)} ${esc(T('tvWatchAgain', 'Xem lại bài giảng từ đầu'))}</button></div></div>`;
  }
})(typeof window !== 'undefined' ? window : globalThis);
