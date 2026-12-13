/* Lộ trình đến ngày thi: từ ngày thi, mục tiêu, số phút mỗi ngày và các ngày học trong tuần,
   chia toàn bộ việc còn lại (buổi học, đề luyện theo kỹ năng yếu, thi thử) ra từng ngày.
   Việc hôm nay được chốt lúc mở app trong ngày; việc chưa xong tự dồn sang các ngày sau. */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.views = A.views || {};
  const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const P = () => { const s = store.get(), d = { mins: 60, wd: [0, 1, 2, 3, 4, 5, 6], day: '', sig: '', tasks: [], miss: 0, tick: {} }; s.plan = s.plan || {}; Object.keys(d).forEach((k) => { if (s.plan[k] == null) s.plan[k] = d[k]; }); return s.plan; };
  const prof = () => store.get().profile;
  const parse = (k) => { const [y, m, d] = String(k).split('-').map(Number); return new Date(y, m - 1, d); };
  const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const short = (d) => `${DOW[d.getDay()]} ${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
  const full = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  const hm = (m) => m >= 60 ? Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + (m % 60) + ' phút' : '') : m + ' phút';
  A.examDays = () => prof().examDate ? Math.round((parse(prof().examDate) - parse(A.today())) / 864e5) : null;

  const tested = (id, day) => store.get().tests.some((t) => t.id === id && (!day || A.dayKey(new Date(t.date)) === day));
  const mockState = (id) => { try { return JSON.parse(localStorage.getItem('itts-mock-' + id) || 'null'); } catch (e) { return null; } };

  /* Một việc trong lộ trình, theo khóa: s:buổi, p:đề luyện, pr:làm lại đề, m1/m2:nửa đầu/nửa sau đề thi thử, q:luyện nhanh, d:luyện dạng, r:ôn nhẹ */
  function task(key) {
    const [k, id] = key.split(':');
    if (k === 's') { const s = A.findSession(id); return s && { key, kind: 'learn', ic: 'book', title: `Học Buổi ${s.no}: ${s.title}`, mins: A.pace ? A.pace.mins(s.mins || 45) : s.mins || 45, href: A.url.lesson(id), done: () => A.sessionStats(s).done }; }
    if (k === 'p' || k === 'pr') {
      const T = A.PRACTICE.find((x) => x.id === id); if (!T) return null; const m = A.skMeta(T.skill);
      return { key, kind: T.skill, ic: m.icon, title: `${k === 'pr' ? 'Làm lại đề' : 'Luyện đề'} ${m.name}: ${T.title}`, mins: T.mins + 5, href: A.url.exam(id), note: T.skill === 'speaking' ? 'Ghi âm và tự chấm' : 'Có bộ đếm, xem nhận xét thời gian sau khi nộp', done: () => tested(id, k === 'pr' ? P().day : null) };
    }
    if (k === 'm1' || k === 'm2') {
      const T = A.MOCKS.find((x) => x.id === id); if (!T) return null;
      return { key, kind: 'mock', ic: 'timer', title: `Thi thử ${T.title}: ${k === 'm1' ? 'Nghe + Đọc' : 'Viết + Nói'}`, mins: k === 'm1' ? 100 : 75, href: A.url.mock(id), note: k === 'm1' ? 'Làm liền 2 phần, bài được giữ nếu thoát giữa chừng' : 'Làm tiếp phần Viết và Nói của đề này',
        done: () => { const D = mockState(id); return k === 'm1' ? !!(D && D.sec >= 2) || tested(id) : tested(id); } };
    }
    if (k === 'q') return { key, kind: 'quick', ic: 'bolt', title: 'Luyện nhanh 5 phút', mins: 5, href: '#/luyen-tap/luyen-nhanh', note: 'Giữ chuỗi ngày học', done: () => !!(store.get().daily || {})[A.today()] };
    if (k === 'd') { const t = A.QTYPES[id]; return t && { key, kind: 'drill', ic: 'test', title: `Luyện riêng dạng ${t.name} (${t.skill === 'reading' ? 'Đọc' : 'Nghe'})`, mins: 15, href: A.url.drill(id), manual: true }; }
    if (k === 'r') return { key, kind: 'rest', ic: 'book', title: 'Ôn nhẹ trước ngày thi: xem lại Sổ tay, câu mẫu Viết, mẹo từng dạng câu', mins: 30, href: '#/tien-do', note: 'Không làm đề mới, ngủ sớm', manual: true };
    return null;
  }
  const isDone = (t) => t.manual ? !!P().tick[t.key] : t.done();

  /* Thứ tự đề luyện: kỹ năng yếu trước (xoay vòng các kỹ năng), trong mỗi kỹ năng ưu tiên độ khó gần mục tiêu */
  function practiceOrder() {
    const tn = { B1: 1, B2: 2, C1: 3 }[prof().target] || 2, tests = store.get().tests;
    const pool = A.PRACTICE.filter((T) => (A.isV35(T) || (A.examOf(T) === 'VSTEP' && A.courseOfT(T) !== 'vstep-a2')) && !tested(T.id) && !(tn === 1 && A.diff(T.level).n === 3));
    const sc = (k) => { const L = tests.filter((t) => t.skill === k && t.score10 != null); return L.length ? L.reduce((s, t) => s + t.score10, 0) / L.length : 5.5; };
    const skills = Object.keys(A.skillMeta).sort((a, b) => sc(a) - sc(b));
    const by = skills.map((k) => pool.filter((T) => T.skill === k).sort((x, y) => Math.abs(A.diff(x.level).n - tn) - Math.abs(A.diff(y.level).n - tn) || A.diff(x.level).n - A.diff(y.level).n));
    const out = []; for (let i = 0; by.some((L) => L[i]); i++) by.forEach((L) => { if (L[i]) out.push(L[i]); });
    return out;
  }

  /* Chia việc từ ngày start đến trước ngày thi. skip: các việc coi như đã xong (việc hôm nay khi xem các ngày sau). */
  function project(start, skip) {
    const pl = P(), exam = parse(prof().examDate), days = [];
    for (let d = new Date(start); d < exam; d = addD(d, 1)) if (pl.wd.includes(d.getDay())) days.push(new Date(d));
    const q = [];
    const ses = A.VSTEP_SESSIONS.filter((s) => !A.sessionStats(s).done);
    ses.forEach((s, i) => q.push({ key: 's:' + s.id, f: ses.length > 1 ? Math.min(i / (ses.length - 1) * 0.55, i * 2 / Math.max(1, days.length)) : 0 }));
    const pr = practiceOrder();
    pr.forEach((T, i) => q.push({ key: 'p:' + T.id, f: 0.1 + (pr.length > 1 ? i / (pr.length - 1) : 0) * 0.72 }));
    const mk = A.MOCKS.filter((T) => !T.secs && !tested(T.id));
    mk.forEach((T, i) => { const f = mk.length > 1 ? 0.5 + i / (mk.length - 1) * 0.45 : 0.9; q.push({ key: 'm1:' + T.id, f }); q.push({ key: 'm2:' + T.id, f: f + 1e-6 }); });
    const queue = q.filter((x) => !(skip && skip.includes(x.key))).map((x) => Object.assign(x, { t: task(x.key) })).filter((x) => x.t && !x.t.done()).sort((a, b) => a.f - b.f);
    const last = days[days.length - 1], rest = days.length >= 4 && last && A.dayKey(addD(last, 1)) === prof().examDate ? days.pop() : null;
    const out = days.map((d) => ({ d, keys: ['q'], used: 5 })), N = out.length, cap = Math.max(20, pl.mins);
    let di = 0; const over = [];
    queue.forEach((x) => {
      di = Math.max(di, Math.min(N - 1, Math.floor(x.f * N)));
      while (di < N && out[di].used > 5 && out[di].used + x.t.mins > cap) di++;
      if (di >= N) { over.push(x.key); return; }
      out[di].keys.push(x.key); out[di].used += x.t.mins;
    });
    /* Ngày còn trống: ôn dạng câu yếu, làm lại đề điểm thấp */
    const W = A.weakTypes ? A.weakTypes().map((x) => x.t) : [];
    const low = store.get().tests.filter((t) => t.score10 != null && t.score10 < 6.5 && A.PRACTICE.some((T) => T.id === t.id)).map((t) => t.id).filter((v, i, a) => a.indexOf(v) === i);
    let fi = 0;
    out.forEach((o) => { if (o.used > cap * 0.5) return; const tryAdd = (k) => { const t = task(k); if (t && o.used + t.mins <= cap) { o.keys.push(k); o.used += t.mins; } };
      if (W.length) tryAdd('d:' + W[fi % Math.min(3, W.length)]); if (low.length) tryAdd('pr:' + low[fi % low.length]); fi++; });
    if (rest) out.push({ d: rest, keys: ['q', 'r'], used: 35, rest: true });
    const total = queue.reduce((s, x) => s + x.t.mins, 0) + N * 5;
    return { days: out, over, total, N, need: N ? Math.ceil(total / N / 15) * 15 : 0 };
  }

  const sig = () => [prof().examDate, prof().target, P().mins, P().wd.join('')].join('|');
  /* Chốt việc hôm nay (một lần mỗi ngày, hoặc khi đổi cài đặt) */
  function todayTasks() {
    const pl = P(), td = A.today();
    if (pl.day !== td || pl.sig !== sig()) {
      if (pl.day && pl.day < td) pl.miss = pl.tasks.map(task).filter((t) => t && t.kind !== 'quick' && !(t.manual ? pl.tick[t.key] : t.done())).length;
      if (pl.day !== td) pl.tick = {};
      const pj = project(parse(td));
      const first = pj.days[0];
      pl.tasks = first && A.dayKey(first.d) === td ? first.keys.slice() : ['q'];
      pl.day = td; pl.sig = sig(); store.save();
    }
    return pl.tasks.map(task).filter(Boolean);
  }

  function taskRow(t, today) {
    const ok = isDone(t);
    return `<li class="pl-t${ok ? ' ok' : ''}"><span class="pl-ic">${ok ? icon.check(16) : (icon[t.ic] || icon.book)(16)}</span><span class="pl-tt"><b>${esc(t.title)}</b><small>${hm(t.mins)}${t.note ? ' · ' + esc(t.note) : ''}</small></span>
      ${today && t.manual ? `<button class="btn btn-sm b-o pl-tick" data-ptick="${esc(t.key)}" aria-pressed="${ok}">${ok ? 'Đã xong' : 'Đánh dấu xong'}</button>` : ''}${today && !ok ? `<a class="btn btn-sm b-r" href="${t.href}">Làm</a>` : ''}</li>`;
  }

  /* Thẻ ở Trang chủ */
  A.planCard = () => {
    const days = A.examDays();
    if (days == null || days < 0) return `<section class="card pad pl-cta" data-tour-at="today">${cam('hi', 64)}<div><div class="eyebrow">Lộ trình đến ngày thi</div><h3>${days == null ? 'Đặt ngày thi để có lộ trình học riêng' : 'Ngày thi đã qua, cập nhật ngày thi mới nhé'}</h3><p class="muted">App chia sẵn việc từng ngày đến hôm thi: buổi học, đề luyện theo kỹ năng còn yếu, thi thử. Bỏ lỡ hôm nào thì tự dồn sang hôm sau.</p></div><a class="btn b-r" href="#/lo-trinh">${days == null ? 'Lập lộ trình' : 'Cập nhật'} ${icon.next(16)}</a></section>`;
    if (days === 0) return `<section class="card pad pl-cta" data-tour-at="today">${cam('happy', 64)}<div><div class="eyebrow">Hôm nay thi</div><h3>Chúc bạn thi thật tốt!</h3><p class="muted">Ăn sáng đầy đủ, mang giấy tờ tùy thân, đến sớm 30 phút. Bạn đã chuẩn bị rồi, tự tin lên.</p></div></section>`;
    const T = todayTasks(), n = T.filter(isDone).length, all = n === T.length;
    return `<section class="card pad pl-home" data-tour-at="today"><a class="pl-count" href="#/lo-trinh" aria-label="Còn ${days} ngày đến ngày thi, xem lộ trình"><b>${days}</b><small>ngày đến <br>ngày thi</small></a>
      <div class="pl-today"><div class="row"><div><div class="eyebrow">Việc hôm nay · ${n}/${T.length} xong</div><h3>${all ? 'Xong hết việc hôm nay rồi!' : 'Lộ trình hôm nay'}</h3></div><a class="btn b-link" href="#/lo-trinh">Xem cả lộ trình ›</a></div>
      <ul class="pl-list">${T.map((t) => taskRow(t, true)).join('')}</ul>${P().miss ? `<p class="pl-miss">${icon.bulb(14)} Hôm trước còn ${P().miss} việc chưa xong, đã dồn sang các ngày tới.</p>` : ''}</div></section>`;
  };

  /* Bấm Đánh dấu xong cho việc không tự nhận biết được */
  A.planClick = (b) => { const k = b.dataset.ptick; if (!k) return false; const pl = P(); if (pl.tick[k]) delete pl.tick[k]; else pl.tick[k] = 1; store.save(); return true; };

  function phases(pj) {
    const D = pj.days; if (!D.length) return '';
    const idx = (re) => D.findIndex((o) => o.keys.some((k) => re.test(k)));
    const lastS = D.map((o) => o.keys.some((k) => /^s:/.test(k))).lastIndexOf(true), firstM = idx(/^m1:/);
    const ph = [];
    if (lastS >= 0) ph.push(['Học nền tảng', 0, lastS, 'Học hết các buổi còn lại của khóa']);
    const p2s = lastS + 1, p2e = firstM > 0 ? firstM - 1 : D.length - 1;
    if (p2e >= p2s) ph.push(['Luyện đề theo kỹ năng', p2s, p2e, 'Ưu tiên kỹ năng đang yếu']);
    if (firstM >= 0) ph.push(['Thi thử, nước rút', Math.max(firstM, p2s > firstM ? p2s : firstM), D.length - 1, 'Thi thử đủ 4 kỹ năng, xem nhận xét thời gian']);
    if (!ph.length) return '';
    return `<div class="pl-ph">${ph.map((p, i) => `<div style="flex:${Math.max(1, p[2] - p[1] + 1)}" class="ph${i}"><i></i><b>${p[0]}</b><small>${short(D[p[1]].d)} – ${short(D[p[2]].d)}</small><small>${p[3]}</small></div>`).join('')}</div>`;
  }

  function settings(first) {
    const p = prof(), pl = P();
    return `<section class="card pad stack" id="pl-set"><h2 style="font-size:18px">${first ? 'Lập lộ trình của bạn' : 'Cài đặt lộ trình'}</h2>
      <div class="form">
        <div class="field"><label for="pl-date">Ngày thi</label><input id="pl-date" type="date" data-pf="examDate" min="${A.today()}" value="${esc(p.examDate)}"></div>
        <div class="field"><label for="pl-target">Mục tiêu</label><select id="pl-target" data-pf="target">${['B1', 'B2', 'C1'].map((x) => `<option ${x === p.target ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
      </div>
      <div class="field"><span class="pl-lb">Thời gian học mỗi ngày</span><div class="seg" role="group" aria-label="Thời gian học mỗi ngày">${(A.rule('planMins') || [60]).map((m) => `<button data-pmins="${m}" aria-pressed="${pl.mins === m}">${hm(m)}</button>`).join('')}</div></div>
      <div class="field"><span class="pl-lb">Ngày học trong tuần</span><div class="seg pl-wd" role="group" aria-label="Ngày học trong tuần">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<button data-pwd="${d}" aria-pressed="${pl.wd.includes(d)}">${DOW[d]}</button>`).join('')}</div></div></section>`;
  }

  A.views.plan = () => ({
    edit: () => '#/quy-tac-hoc',
    title: 'Lộ trình đến ngày thi',
    crumb: ['#/', 'Trang chủ'],
    html() {
      const days = A.examDays();
      if (days == null || days <= 0) {
        return `<section class="course-hero"><div><span class="tag t-red">${icon.clock(14)} Lộ trình</span><h2>Lộ trình đến ngày thi</h2><p>${days === 0 ? 'Hôm nay là ngày thi. Chúc bạn thi thật tốt! Sau kỳ thi, đặt ngày thi mới nếu bạn thi tiếp.' : days != null ? 'Ngày thi đã qua. Chọn ngày thi mới để lập lại lộ trình.' : 'Chọn ngày thi, mục tiêu và thời gian bạn học được mỗi ngày. App chia sẵn việc từng ngày đến hôm thi: học hết các buổi, luyện đề theo kỹ năng còn yếu, thi thử ở giai đoạn cuối. Bỏ lỡ hôm nào thì việc tự dồn sang các hôm sau.'}</p></div>${cam('hi', 96)}</section>${settings(true)}`;
      }
      const T = todayTasks(), pl = P(), td = parse(A.today());
      const pj = project(td), fut = project(addD(td, 1), pl.tasks);
      const n = T.filter(isDone).length, exam = parse(prof().examDate);
      const sesLeft = A.VSTEP_SESSIONS.filter((s) => !A.sessionStats(s).done).length, mkLeft = A.MOCKS.filter((x) => !x.secs && !tested(x.id)).length;
      const status = pj.over.length
        ? `<p class="pl-warn">${icon.bulb(15)} Lộ trình đang quá dày: còn <b>${pj.over.length} việc</b> không xếp kịp trước ngày thi. Tăng lên khoảng <b>${hm(Math.min(240, pj.need))}</b> mỗi ngày hoặc thêm ngày học trong tuần.</p>`
        : `<p class="pl-ok">${icon.check(15)} Kịp lộ trình với ${hm(pl.mins)} mỗi ngày, ${pl.wd.length} ngày một tuần.</p>`;
      /* Thời lượng buổi học đã chỉnh theo nhịp học thật (xem pace.js) */
      const pf = A.pace ? A.pace.factor() : 1;
      const paceNote = pf !== 1 ? `<p class="pl-miss">${icon.bulb(14)} Thời lượng mỗi buổi học đã tính theo nhịp học thật của bạn: khoảng ${hm(A.pace.mins(45))} cho một buổi chuẩn 45 phút.</p>` : '';
      const week = fut.days.slice(0, 7);
      const dayCard = (o) => `<li class="pl-day${o.rest ? ' rest' : ''}"><div class="pl-dh"><b>${short(o.d)}</b><small>${hm(o.keys.map(task).filter(Boolean).reduce((s, t) => s + t.mins, 0))}</small></div><ul>${o.keys.map(task).filter(Boolean).filter((t) => t.kind !== 'quick').map((t) => `<li><span class="pl-dot k-${t.kind}"></span>${esc(t.title)}</li>`).join('') || '<li class="muted">Luyện nhanh 5 phút</li>'}</ul></li>`;
      return `<section class="pl-hero card pad"><div class="pl-count big"><b>${days}</b><small>ngày đến ngày thi</small></div>
          <div class="pl-sum"><div class="eyebrow">Thi ngày ${full(exam)} · Mục tiêu ${esc(prof().target)}</div><h2>Còn ${sesLeft} buổi học, ${mkLeft} đề thi thử</h2>${status}${paceNote}</div>${cam(pj.over.length ? 'think' : 'happy', 84)}</section>
        ${phases(pj)}
        <section class="card pad stack"><div class="row"><div><div class="eyebrow">Hôm nay · ${short(td)}</div><h2 style="font-size:20px">${n === T.length ? 'Xong hết việc hôm nay rồi!' : `Việc hôm nay (${n}/${T.length})`}</h2></div>${n === T.length ? cam('happy', 48) : ''}</div>
          ${pl.wd.includes(td.getDay()) ? '' : '<p class="muted">Hôm nay là ngày nghỉ theo lịch của bạn. Làm Luyện nhanh 5 phút để giữ chuỗi ngày học nhé.</p>'}
          <ul class="pl-list">${T.map((t) => taskRow(t, true)).join('')}</ul>
          ${pl.miss ? `<p class="pl-miss">${icon.bulb(14)} Hôm trước còn ${pl.miss} việc chưa xong, app đã dồn sang các ngày tới.</p>` : ''}
          ${n === T.length && fut.days[0] ? `<p class="muted" style="font-size:14px">Còn sức? Làm trước việc của ${short(fut.days[0].d)}: <a href="${(task(fut.days[0].keys.find((k) => k !== 'q') || 'q') || {}).href}">${esc((task(fut.days[0].keys.find((k) => k !== 'q') || 'q') || {}).title || '')}</a></p>` : ''}</section>
        <section class="stack"><div class="sec-h"><h2>7 ngày học tới</h2></div>${week.length ? `<ul class="pl-week">${week.map(dayCard).join('')}</ul>` : '<p class="muted">Không còn ngày học nào trước ngày thi.</p>'}</section>
        ${fut.days.length > 7 ? `<details class="card pad pl-all"><summary><b>Xem toàn bộ lộ trình (${fut.days.length} ngày học)</b></summary><ul class="pl-week">${fut.days.slice(7).map(dayCard).join('')}</ul></details>` : ''}
        ${settings(false)}`;
    },
    onClick(b) {
      if (A.planClick(b)) return true;
      const pl = P();
      if (b.dataset.pmins) { pl.mins = +b.dataset.pmins; store.save(); return true; }
      if (b.dataset.pwd) { const d = +b.dataset.pwd; if (pl.wd.includes(d)) { if (pl.wd.length > 1) pl.wd = pl.wd.filter((x) => x !== d); else A.toast('Cần ít nhất 1 ngày học'); } else pl.wd = pl.wd.concat(d).sort(); store.save(); return true; }
    },
    onChange(e) {
      const f = e.target.dataset && e.target.dataset.pf; if (!f) return;
      prof()[f] = e.target.value; store.save(); A.toast('Đã cập nhật lộ trình'); return true;
    }
  });
})(window.App);
