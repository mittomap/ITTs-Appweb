/* Danh hiệu sưu tầm: học viên mở khóa khi xong buổi, xong khóa, đạt điểm thi thử (điều kiện và lời ở A.COURSE_TITLES, src/js/data/settings.js;
   sửa ở trang quản trị › Trải nghiệm học viên › Danh hiệu › thẻ Sưu tầm, hoặc Sửa trực tiếp ngay trên trang Danh hiệu).
   - Trạng thái đạt tính lại từ tiến độ mỗi lần xem (không cần máy chủ). Ngày nhận và danh hiệu đang đeo lưu trong store: S.titles = { got: { id: ngày }, wear: id }.
   - Màn nhận danh hiệu (pháo giấy, bé chúc mừng, đeo, chia sẻ ảnh): hiện ngay sau khi xong buổi học, sau khi nộp đề thi thử, hoặc lần tới mở một trang
     không phải bài đang làm. Không bao giờ hiện giữa lúc làm bài hay khi tour đang chạy.
   - Lần đầu chạy (tiến độ cũ, dữ liệu mẫu) thì ghi nhận lặng lẽ những danh hiệu đã đủ điều kiện, không bật chúc mừng hàng loạt.
   - Hiện ở: trang Hồ sơ › Danh hiệu (#/ho-so/danh-hieu), cạnh tên ở Hồ sơ và khung chào Trang chủ, gợi ý "còn n buổi" trên thẻ khóa. */
(function (A) {
  /* Tên điều kiện, dùng cả ở trang quản trị (ô chọn "Điều kiện") */
  A.TITLE_RULES = {
    ses: 'Hoàn thành số buổi học (Mốc = số buổi)',
    pct: 'Học xong % số buổi của một chặng (Mốc = %)',
    done: 'Hoàn thành trọn một chặng',
    ace: 'Hoàn thành chặng với trung bình % câu đúng (Mốc = %)',
    count: 'Hoàn thành số chặng (Mốc = số chặng)',
    mock: 'Điểm một đề thi thử, thang 10 (Mốc = điểm)'
  };
  if (window.ITTS_ADMIN) return;
  const { esc, icon, store } = A;
  const num = (v, d) => (isFinite(+v) && v !== '' && v != null ? +v : d);
  const list = () => (A.COURSE_TITLES || []).filter((t) => t && t.id && t.title && t.on !== false);
  /* Danh hiệu hiện cho học viên: đã đạt, hoặc còn đạt được với kỳ thi của họ (không hiện Chiến Thần VSTEP cho người chỉ học TOEIC; kỳ thi chưa có đề thi thử thì ẩn mốc điểm thi thử) */
  const shown = () => {
    const S = store.get(), got = (S.titles && S.titles.got) || {}, L = list(); if (A.adminMode && A.adminMode()) return L;
    const ex = A.myExams(A.examList()), mock = (A.MOCKS || []).some((m) => ex.includes(A.examOf(m)));
    return L.filter((t) => got[t.id] || ((!t.exam || ex.includes(t.exam)) && (t.rule !== 'mock' || mock)));
  };
  const st = () => { const S = store.get(); return S.titles; };

  /* Số liệu một khóa: tổng buổi (đã mở trên app + sắp mở), số buổi xong, trung bình % đúng của các buổi đã xong */
  const cStat = (c) => {
    const S = A.sessionsOf(c.id) || [], tot = S.length + ((A.upcomingOf && A.upcomingOf(c.id)) || []).length;
    let done = 0, sum = 0, k = 0;
    S.forEach((s) => { const x = A.sessionStats(s); if (x.done) { done++; if (x.acc != null) { k++; sum += x.acc; } } }); /* câu nói, viết tự chấm không tính vào % đúng */
    return { c, tot, done, left: Math.max(0, tot - done), full: tot > 0 && done >= tot, avg: k ? Math.round(sum / k) : 0 };
  };
  const pool = (t) => (A.shownCourses ? A.shownCourses() : A.COURSES || []).filter((c) => A.courseHasLessons(c) && (!t.course || c.id === t.course) && (!t.exam || c.exam === t.exam)).map(cStat);
  const scope = (t) => { const c = t.course && A.findCourse(t.course); return c ? A.courseName(c) : t.exam ? 'một chặng ' + t.exam : 'một chặng bất kỳ'; };

  /* Cách mở: lời admin điền (how), không có thì tự viết theo điều kiện */
  const how = (t) => {
    if (t.how && String(t.how).trim()) return String(t.how).trim();
    const n = num(t.n, 0), c = t.course && A.findCourse(t.course), of = c ? ' của khóa ' + A.courseName(c) : t.exam ? ' các khóa ' + t.exam : '';
    return ({
      ses: `Hoàn thành ${n} buổi học${of}`,
      pct: `Học xong ${n}% số buổi của ${scope(t)}`,
      done: `Hoàn thành trọn ${scope(t)}`,
      ace: `Hoàn thành ${scope(t)} với trung bình từ ${n}% câu đúng`,
      count: `Hoàn thành ${n} chặng${t.exam ? ' ' + t.exam : ''}`,
      mock: `Đạt từ ${n}/10 ở một đề thi thử`
    })[t.rule] || 'Đang cập nhật điều kiện';
  };

  /* Tiến độ tới một danh hiệu: ok (đã đủ điều kiện), p (0..1), left (lời "còn ..." ngắn), c (khóa gần nhất, nếu điều kiện theo khóa) */
  function prog(t) {
    const n = num(t.n, 0), P = pool(t);
    if (t.rule === 'ses') { const d = P.reduce((x, y) => x + y.done, 0); return { ok: d >= n, p: n ? Math.min(1, d / n) : 1, left: `Còn ${Math.max(0, n - d)} buổi` }; }
    if (t.rule === 'count') { const d = P.filter((x) => x.full).length; return { ok: d >= n, p: n ? Math.min(1, d / n) : 1, left: `Còn ${Math.max(0, n - d)} chặng` }; }
    if (t.rule === 'mock') {
      const b = (store.get().tests || []).filter((x) => x.skill === 'mock' && x.score10 != null).reduce((m, x) => Math.max(m, x.score10), 0);
      return { ok: n > 0 && b >= n, p: n ? Math.min(1, b / n) : 0, left: b ? `Điểm cao nhất ${b}/10` : 'Chưa làm đề thi thử' };
    }
    /* pct, done, ace: theo khóa đi xa nhất */
    const need = (x) => (t.rule === 'pct' ? Math.ceil(x.tot * Math.min(100, n) / 100) : x.tot);
    const okOf = (x) => x.tot > 0 && x.done >= need(x) && (t.rule !== 'ace' || x.avg >= n);
    const hit = P.find(okOf);
    if (hit) return { ok: true, p: 1, left: '', c: hit.c };
    const best = P.filter((x) => x.tot && x.c.owned).sort((a, b) => b.done / need(b) - a.done / need(a))[0];
    if (!best) { const c = t.course && A.findCourse(t.course); return { ok: false, p: 0, left: c ? 'Mở khi bạn học ' + A.courseName(c) : t.exam ? 'Mở khi bạn học một chặng ' + t.exam : 'Mở khi bạn bắt đầu một chặng' }; }
    const l = need(best) - best.done;
    return { ok: false, p: Math.min(1, best.done / need(best)), c: best.c, l,
      left: l > 0 ? `Còn ${l} buổi · ${A.courseName(best.c)}` : `Trung bình hiện tại ${best.avg}% · ${A.courseName(best.c)}` };
  }

  /* Ghi nhận danh hiệu vừa đủ điều kiện. Trả về các danh hiệu mới. silent: lần đầu, chỉ ghi nhận */
  function sync() {
    const S = store.get(), first = !S.titles;
    if (first) S.titles = { got: {}, wear: '' };
    const T = S.titles, now = new Date().toISOString(), fresh = [];
    list().forEach((t) => { if (!T.got[t.id] && prog(t).ok) { T.got[t.id] = now; fresh.push(t); } });
    if (fresh.length && !T.wear) T.wear = fresh[fresh.length - 1].id;
    if (fresh.length || first) store.save();
    return first ? [] : fresh;
  }
  /* Lần đầu (chưa có S.titles): ghi nhận lặng lẽ. Các trang chỉ đọc, việc ghi nhận danh hiệu mới để check() làm kèm màn chúc mừng */
  const init = () => { if (!store.get().titles) sync(); return st(); };
  const busy = () => !!document.querySelector('.tour, .dlg-back') || !!(A.guardMsg && A.guardMsg());
  const find = (id) => list().find((t) => t.id === id);
  const worn = () => { const T = init(); return T && T.wear && T.got[T.wear] ? find(T.wear) : null; };

  /* Huy hiệu tròn: emoji trên nền màu của danh hiệu */
  const medal = (t, sz, locked) => `<span class="tt-medal${locked ? ' off' : ''}" style="--tc:${esc(/^#[0-9a-f]{3,8}$/i.test(t.color || '') ? t.color : '#FFE08A')};--ts:${sz}px" aria-hidden="true"><span>${esc(t.pic || '🏅')}</span>${locked ? `<i>${icon.lock(sz > 60 ? 16 : 12)}</i>` : ''}</span>`;
  const conf = () => `<div class="confetti" aria-hidden="true">${Array.from({ length: 18 }, (_, k) => `<i style="--x:${(k * 37) % 100}%;--d:${(k % 6) * 0.1}s;--r:${(k * 53) % 360}deg"></i>`).join('')}</div>`;

  /* Màn nhận danh hiệu (cũng dùng để xem lại từ trang Danh hiệu) */
  function show(t, more) {
    const T = st() || { got: {} }, got = T.got[t.id], wearing = T.wear === t.id;
    const html = `<p class="tt-desc">${esc(t.desc || '')}</p>
      <div class="bd-say end-say">${A.cam ? A.cam('win', 44) : ''}<p>${A.buddyName ? A.buddyName() : ''}: ${A.line ? A.line('win', t.id.length) : 'Giỏi quá!'}</p></div>
      <small class="muted">${icon.check(13)} ${esc(how(t))}${got ? ' · ' + A.fmtDate(got) : ''}</small>
      ${more ? `<small class="muted">Bạn còn nhận thêm ${more} danh hiệu khác, xem ở trang Danh hiệu.</small>` : ''}
      <div class="tt-dlg-links"><button type="button" class="btn btn-sm b-o" data-ttshare="${esc(t.id)}">${icon.share(16)} Chia sẻ ảnh</button><a class="btn btn-sm b-link" href="${A.url.titles()}">Xem bộ sưu tập ›</a></div>`;
    return A.dialog({ cls: 'dlg-title', art: `${conf()}<div class="cb-badge">${icon.award(14)} ${got ? 'Danh hiệu mới' : 'Xem trước danh hiệu'}</div>${medal(t, 108)}`, title: esc(t.title), html,
      ok: !got ? '' : wearing ? 'Tuyệt vời!' : 'Đeo danh hiệu này', cancel: got && !wearing ? 'Để sau' : '' })
      .then((ok) => { if (ok && got && !wearing) { T.wear = t.id; store.save(); A.toast('Đã đeo danh hiệu ' + t.title); if (A.reroute) A.reroute(); } });
  }
  /* Kiểm tra và chúc mừng danh hiệu mới (gọi sau khi xong buổi, nộp đề, và khi mở trang). wait: chờ cho màn kết quả vẽ xong */
  function check(wait) {
    setTimeout(() => {
      if (busy()) return; /* để lần sau, chưa ghi nhận */
      /* Nhận nhiều cái cùng lúc (vd. xong buổi cuối khóa): chúc mừng cái lớn nhất trước, các cái còn lại xem ở trang Danh hiệu */
      const rank = (t) => ({ count: 4, ace: 3, done: t.course || t.exam ? 2.5 : 2, pct: 1 })[t.rule] || 0;
      const f = sync().sort((a, b) => rank(b) - rank(a)); if (f.length) { if (A.rerenderView) A.rerenderView(); show(f[0], f.length - 1); }
    }, wait || 0);
  }

  /* Ảnh chia sẻ 1080×1080: vẽ bằng canvas, chia sẻ qua bảng chia sẻ của máy (điện thoại), không được thì tải ảnh về */
  async function shareImg(t) {
    const W = 1080, cv = document.createElement('canvas'); cv.width = cv.height = W;
    const g = cv.getContext('2d'), F = (w, s) => `${w} ${s}px Lexend, system-ui, sans-serif`;
    const grd = g.createLinearGradient(0, 0, 0, W); grd.addColorStop(0, t.color || '#FFE08A'); grd.addColorStop(1, '#FFFFFF');
    g.fillStyle = grd; g.fillRect(0, 0, W, W);
    for (let k = 0; k < 40; k++) { g.fillStyle = ['#E11D2A', '#1E9E57', '#F5B301', '#1D4ED8'][k % 4]; g.save(); g.translate((k * 137) % W, (k * 89) % 380 + 20); g.rotate(k); g.fillRect(-7, -11, 14, 22); g.restore(); }
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(W / 2, 390, 190, 0, 7); g.fill();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = F(400, 200); g.fillText(t.pic || '🏅', W / 2, 400);
    g.fillStyle = '#B4141F'; g.font = F(700, 34); g.fillText('DANH HIỆU MỚI', W / 2, 650);
    g.fillStyle = '#12151C'; g.font = F(700, 68); g.fillText(t.title, W / 2, 730, W - 120);
    g.fillStyle = '#454C5A'; g.font = F(400, 34);
    const words = String(t.desc || '').split(' '), lines = []; let ln = '';
    words.forEach((w) => { const x = ln ? ln + ' ' + w : w; if (g.measureText(x).width > W - 200) { lines.push(ln); ln = w; } else ln = x; }); if (ln) lines.push(ln);
    lines.slice(0, 3).forEach((l, i) => g.fillText(l, W / 2, 815 + i * 48));
    g.fillStyle = '#E11D2A'; g.font = F(700, 30); g.fillText('The Tutors · You deserve better', W / 2, 1010);
    const blob = await new Promise((r) => cv.toBlob(r, 'image/png'));
    const name = 'danh-hieu-' + t.id + '.png', file = new File([blob], name, { type: 'image/png' });
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: t.title, text: `Mình vừa nhận danh hiệu “${t.title}” trên app The Tutors!` }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000); A.toast('Đã tải ảnh danh hiệu về máy');
  }
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-ttshare]'); if (!b) return; const t = find(b.dataset.ttshare); if (t) shareImg(t); });

  /* Chip danh hiệu đang đeo (Hồ sơ, Trang chủ) */
  const chip = () => { const t = worn(); return t ? `<a class="tt-chip" href="${A.url.titles()}" title="Danh hiệu đang đeo, bấm để xem bộ sưu tập"><span aria-hidden="true">${esc(t.pic || '🏅')}</span>${esc(t.title)}</a>` : ''; };
  /* Thẻ Danh hiệu ở Hồ sơ */
  const profileCard = () => {
    const L = shown(); if (!L.length) return '';
    const T = init(), got = L.filter((t) => T.got[t.id]);
    return `<section class="card pad stack tt-pcard"><div class="row" style="gap:12px"><div><h2 style="font-size:18px">Danh hiệu</h2><p class="muted" style="font-size:14px">${got.length ? `Đã sưu tầm ${got.length}/${L.length} danh hiệu. Bạn chọn một danh hiệu trong bộ sưu tập để đeo cạnh tên nhé.` : 'Bạn chưa có danh hiệu nào. Khi học xong một buổi, xong chặng hay đạt điểm thi thử, bạn sẽ nhận được danh hiệu.'}</p></div><a class="btn b-o btn-sm" href="${A.url.titles()}">${icon.award(16)} Xem bộ sưu tập</a></div>
      <div class="tt-row">${L.slice().sort((a, b) => (T.got[b.id] ? 1 : 0) - (T.got[a.id] ? 1 : 0)).slice(0, 6).map((t) => medal(t, 48, !T.got[t.id])).join('')}</div></section>`;
  };
  const count = () => { const L = shown(), T = init(); return { n: L.filter((t) => T.got[t.id]).length, tong: L.length }; };
  /* Gợi ý trên thẻ khóa: khóa đã đi được từ mốc (Quy tắc học › titleHint, mặc định 80%) thì nhắc danh hiệu sắp nhận */
  const hint = (cid) => {
    const c = A.findCourse(cid); if (!c || !A.courseHasLessons(c)) return '';
    const x = cStat(c); if (!x.tot || x.full || x.done / x.tot * 100 < A.rule('titleHint')) return '';
    const T = init();
    const t = list().filter((y) => !T.got[y.id] && ['done', 'pct', 'ace'].includes(y.rule) && (!y.course || y.course === cid) && (!y.exam || y.exam === c.exam))
      .map((y) => ({ y, l: (y.rule === 'pct' ? Math.ceil(x.tot * num(y.n, 0) / 100) : x.tot) - x.done })).filter((z) => z.l > 0).sort((a, b) => a.l - b.l)[0];
    return t ? `<p class="tt-hint">${medal(t.y, 28)}<span>Còn <b>${t.l} buổi</b> nữa là nhận danh hiệu <b>${esc(t.y.title)}</b></span></p>` : '';
  };

  /* Có danh hiệu đủ điều kiện mà chưa nhận (chưa ghi nhận gì) */
  const pending = () => { const T = st(); return !!T && list().some((t) => !T.got[t.id] && prog(t).ok); };
  A.titles = { count, pending, list, prog, how, sync, check, show, chip, profileCard, hint, medal, worn };

  /* Trang Danh hiệu */
  A.views.titles = () => ({
    title: 'Danh hiệu', crumb: [A.url.profile(), 'Hồ sơ'], edit: () => '#/danh-hieu-suu-tam',
    html() {
      const T = init(), L = shown(), w = worn();
      const got = L.filter((t) => T.got[t.id]), not = L.filter((t) => !T.got[t.id]), adm = A.adminMode && A.adminMode();
      const card = (t) => {
        const g = T.got[t.id], p = g ? null : prog(t), on = T.wear === t.id;
        const inner = `${medal(t, 64, !g)}<span class="tt-tx"><b>${esc(t.title)}</b><small>${esc(g ? t.desc || '' : how(t))}</small>
          ${g ? `<span class="tt-meta">${on ? `<span class="tag t-grn">${icon.check(13)} Đang đeo</span>` : ''}<span class="muted">Nhận ngày ${A.fmtDate(g)}</span></span>`
            : `<span class="tt-prog"><span class="bar"><i style="width:${Math.round(p.p * 100)}%"></i></span><span class="muted">${esc(p.left)}</span></span>`}</span>`;
        return g || adm ? `<button type="button" class="tt-card${g ? '' : ' off'}${on ? ' on' : ''}" data-tt="${esc(t.id)}" aria-label="${esc(t.title)}${g ? ', xem lại và đeo' : ', xem trước'}">${inner}</button>` : `<div class="tt-card off">${inner}</div>`;
      };
      const near = not.map((t) => ({ t, p: prog(t) })).sort((a, b) => b.p.p - a.p.p)[0];
      return `<section class="hero tt-hero" data-tour-at="titles-wear">
          <div class="tt-hero-m">${w ? medal(w, 96) : near ? medal(near.t, 96, true) : ''}</div>
          <div class="stack" style="gap:6px"><div class="eyebrow">${w ? 'Danh hiệu đang đeo' : 'Bộ sưu tập danh hiệu'}</div><h2>${w ? esc(w.title) : got.length ? 'Chọn một danh hiệu để đeo' : 'Danh hiệu đầu tiên đang chờ bạn'}</h2>
            <p>${w ? 'Danh hiệu này hiện cạnh tên bạn ở Hồ sơ và Trang chủ. Muốn đổi, bạn bấm vào danh hiệu khác bên dưới.' : near ? `Gần nhất: <b>${esc(near.t.title)}</b>. ${esc(how(near.t))}.` : 'Khi học xong một buổi, xong chặng hay đạt điểm thi thử, bạn sẽ nhận được danh hiệu.'}</p>
            <div class="tt-count"><span class="bar"><i style="width:${L.length ? Math.round(got.length / L.length * 100) : 0}%"></i></span><span><b>${got.length}/${L.length}</b> danh hiệu</span></div></div></section>
        ${L.length ? '' : `<div class="card empty">${A.cam ? A.cam('think', 72) : ''}<p class="muted">Trung tâm chưa mở danh hiệu nào. Khi có, danh hiệu sẽ hiện ở đây.</p></div>`}
        ${got.length ? `<section class="stack" style="gap:10px"${not.length ? '' : ' data-tour-at="titles-grid"'}><h3 class="tt-h">Đã đạt <span class="muted">${got.length}</span></h3><div class="tt-grid">${got.map(card).join('')}</div></section>` : ''}
        ${not.length ? `<section class="stack" style="gap:10px" data-tour-at="titles-grid"><h3 class="tt-h">Chưa đạt <span class="muted">${not.length}</span></h3><div class="tt-grid">${not.map(card).join('')}</div></section>` : ''}`;
    },
    onClick(b) { if (b.dataset.tt) { const t = find(b.dataset.tt); if (t) show(t); } }
  });
})(window.App);
