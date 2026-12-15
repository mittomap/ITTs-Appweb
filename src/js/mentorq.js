/* Hàng chờ Mentor qua Zoom: phần dữ liệu và luật chạy, dùng chung cho app học viên (trang #/hoi-mentor, src/js/views/mentor.js)
   và trang quản trị (mục Hàng chờ Mentor, src/admin/admin.js).
   Cài đặt (khung giờ, phòng, mentor, thời lượng mỗi lượt, số lần gọi) ở A.MENTOR_ROOM (src/js/data/settings.js), sửa trong admin.

   Luật:
   - Trong khung giờ trực, học viên có gói Mentor (không giới hạn còn hạn, hoặc còn buổi) ghi câu hỏi rồi xếp hàng. Ai xếp trước vào trước.
   - Phòng trống thì mentor bấm Mời người kế tiếp (hoặc bật autoNext để tự mời). Người được mời có callSecs giây để bấm Vào phòng;
     không vào thì gọi lại, quá maxCalls lần thì bỏ qua người đó và mời người kế tiếp.
   - Mỗi lượt tối đa turnMins phút, có đồng hồ đếm. Hết giờ thì lượt tự kết thúc, phòng trống.
   - Dùng Mentor theo buổi thì mỗi lượt vào phòng trừ 1 buổi; Mentor không giới hạn thì không trừ.
   - Hết khung giờ mà còn người chờ: câu hỏi của họ chuyển thành câu hỏi bằng chữ, mentor trả lời trong ca kế tiếp.
   - Ngoài giờ trực: gửi câu hỏi bằng chữ.

   BẢN DEMO CHƯA CÓ MÁY CHỦ: hàng chờ nằm trong localStorage 'itts-mentor-q' của trình duyệt này; app và trang quản trị mở cùng trình duyệt
   thấy chung một hàng. Tài khoản mẫu có sẵn vài học viên mẫu đang chờ, mentor mẫu tự mời người kế tiếp để thử được trọn vòng.
   Khi có máy chủ (docs/07-dac-ta-mentor-zoom.md): thay load()/save() bằng bảng Supabase + Realtime, tick() chạy ở máy chủ (cron hoặc Edge Function),
   join() lấy chữ ký Zoom Meeting SDK từ API của máy chủ rồi nhúng phòng Zoom vào app. */
(function (A) {
  const KEY = 'itts-mentor-q', FORCE = 'itts-mq-force';
  const MIN = 6e4;
  const cfg = () => (A.mqCfg && A.mqCfg()) || A.MENTOR_ROOM || {}; /* trang quản trị đặt A.mqCfg để dùng bản đang sửa */
  const pad = (n) => String(n).padStart(2, '0');
  const hm = (t) => { const d = new Date(t); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const at = (day, s) => { const [h, m] = String(s || '0:0').split(':').map((x) => +x || 0); const d = new Date(day + 'T00:00:00'); d.setHours(h, m, 0, 0); return +d; };
  const isDemo = () => !A.RULES || A.RULES.demoAccount !== false;

  /* ---------- Lưu trữ ---------- */
  const blank = () => ({ day: A.today(), seq: 0, list: [], asks: [], hist: [] });
  const load = () => {
    let d; try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    if (!d || typeof d !== 'object' || !Array.isArray(d.list)) d = blank();
    d.asks = Array.isArray(d.asks) ? d.asks : []; d.hist = Array.isArray(d.hist) ? d.hist : [];
    if (d.day !== A.today()) { /* qua ngày mới: hàng chờ làm lại từ đầu, lượt của mình giữ vào lịch sử */
      d.list.filter((x) => x.me && ['done', 'skip', 'left'].includes(x.status)).forEach((x) => d.hist.push(x));
      d.list.filter((x) => ['wait', 'call'].includes(x.status)).forEach((x) => toAsk(d, x));
      d.list = []; d.day = A.today(); d.seeded = false; d.hist = d.hist.slice(-50); d.fresh = 1;
    }
    return d;
  };
  const save = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* bộ nhớ đầy */ } };
  const nid = (d, p) => p + (++d.seq).toString(36) + Date.now().toString(36).slice(-3);
  const cur = (a) => (a.more && a.more.length ? a.more[a.more.length - 1] : a);
  const toAsk = (d, x) => { d.asks.push({ id: 'h' + x.id, me: x.me, name: x.name, skill: x.skill, text: x.text, files: x.files || [], ctx: x.ctx || null, at: Date.now(), from: 'queue', status: 'new' }); };

  /* ---------- Khung giờ ---------- */
  const slots = () => (cfg().slots || []).filter((s) => s && s.on !== false && s.from && s.to);
  const rooms = () => (cfg().rooms || []).filter((r) => r && r.on !== false);
  const mentorOf = (r) => (cfg().mentors || []).find((m) => m.id === r.mentor) || { name: r.mentor || 'Mentor' };
  const dayOn = (t) => { const D = cfg().days; return !Array.isArray(D) || !D.length || D.map(Number).includes(new Date(t).getDay()); };
  /* Ca đang mở lúc t, ca kế tiếp (trong 7 ngày tới). Bản demo có nút xem như trong giờ / ngoài giờ (localStorage 'itts-mq-force', app và trang quản trị dùng chung) */
  const forced = () => { if (!isDemo()) return ''; try { return localStorage.getItem(FORCE) || ''; } catch (e) { return ''; } };
  const nowSlot = (t = Date.now()) => {
    if (cfg().on === false) return null;
    const f = forced(); if (f === 'closed') return null;
    const day = A.dayKey(new Date(t));
    const s = dayOn(t) && slots().find((x) => t >= at(day, x.from) && t < at(day, x.to));
    if (s) return { slot: s, start: at(day, s.from), end: at(day, s.to) };
    if (f === 'open') { const s0 = slots()[0] || { name: 'Ca trực', from: '00:00', to: '23:59' }; return { slot: s0, start: t - 30 * MIN, end: Math.max(t + 2 * 60 * MIN, at(day, '23:59')), forced: true }; }
    return null;
  };
  const nextSlot = (t = Date.now()) => {
    for (let i = 0; i < 8; i++) {
      const d = new Date(t); d.setDate(d.getDate() + i); const day = A.dayKey(d);
      if (!dayOn(+d)) continue;
      const s = slots().map((x) => ({ slot: x, start: at(day, x.from), end: at(day, x.to) })).sort((a, b) => a.start - b.start).find((x) => x.start > t);
      if (s) return s;
    }
    return null;
  };
  const todaySlots = () => slots().map((s) => s.from + '–' + s.to);

  /* ---------- Quyền dùng: Mentor không giới hạn còn hạn, hoặc còn buổi Mentor ---------- */
  const right = () => {
    if (!A.mentor) return { ok: false };
    const M = A.mentor(), unl = !!(M.unl && M.uLeft > 0);
    return { ok: unl || M.left > 0, unl, left: M.left, pend: M.pend, M };
  };
  const meName = () => { const p = (A.store && A.store.get().profile) || {}; return p.fullName || p.name || 'Bạn'; };

  /* ---------- Ước tính giờ vào phòng ----------
     Mỗi phòng rảnh lúc nào (người đang trong phòng hết lượt, người đang được gọi vào rồi hết lượt), rồi xếp lần lượt
     những người đứng trước vào phòng rảnh sớm nhất. */
  const turnMs = () => Math.max(1, +cfg().turnMins || 15) * MIN;
  const estimate = (d, id) => {
    const R = rooms(); if (!R.length) return null;
    const now = Date.now(), T = turnMs();
    const free = R.map((r) => { const x = d.list.find((e) => e.room === r.id && ['in', 'call'].includes(e.status)); return !x ? now : x.status === 'in' ? Math.max(now, x.inAt + T) : now + T; });
    const wait = d.list.filter((e) => e.status === 'wait').sort((a, b) => a.at - b.at);
    for (const e of wait) {
      let k = 0; free.forEach((f, i) => { if (f < free[k]) k = i; });
      const start = free[k];
      if (e.id === id) return { start, mins: Math.max(0, Math.ceil((start - now) / MIN)), pos: wait.indexOf(e) + 1, ahead: wait.indexOf(e) };
      free[k] = start + T;
    }
    let k = 0; free.forEach((f, i) => { if (f < free[k]) k = i; });
    return { start: free[k], mins: Math.max(0, Math.ceil((free[k] - now) / MIN)), pos: wait.length + 1, ahead: wait.length };
  };

  /* ---------- Hành động ---------- */
  const callNext = (d, roomId) => {
    const r = rooms().find((x) => x.id === roomId); if (!r) return null;
    if (d.list.some((e) => e.room === roomId && ['in', 'call'].includes(e.status))) return null;
    const e = d.list.filter((x) => x.status === 'wait').sort((a, b) => a.at - b.at)[0]; if (!e) return null;
    e.status = 'call'; e.room = roomId; e.calls = (e.calls || 0) + 1; e.callAt = Date.now();
    return e;
  };
  const finish = (d, e, why) => { e.status = 'done'; e.endAt = Date.now(); e.endWhy = why || ''; };
  /* Chạy luật theo thời gian: hết giờ gọi, hết giờ lượt, hết ca. auto: tự mời người kế tiếp khi phòng trống (mentor mẫu ở bản demo, hoặc cài đặt autoNext). */
  const tick = (d, auto) => {
    const now = Date.now(), C = cfg(), T = turnMs(), callMs = Math.max(10, +C.callSecs || 60) * 1000, maxCalls = Math.max(1, +C.maxCalls || 2);
    let ch = false;
    d.list.forEach((e) => {
      if (e.status === 'call' && now - e.callAt >= callMs) {
        ch = true;
        if (e.calls >= maxCalls) { e.status = 'skip'; e.endAt = now; e.endWhy = 'nocall'; }
        else { e.calls += 1; e.callAt = now; }
      }
      if (e.status === 'call' && e.fake && now - e.callAt > 4000) { e.status = 'in'; e.inAt = now; ch = true; }
      if (e.status === 'in' && now - e.inAt >= T) { finish(d, e, 'time'); ch = true; }
    });
    if (!nowSlot(now)) { /* hết ca: người còn chờ chuyển sang câu hỏi bằng chữ */
      d.list.filter((e) => e.status === 'wait' || e.status === 'call').forEach((e) => { e.status = 'left'; e.endAt = now; e.endWhy = 'closed'; toAsk(d, e); ch = true; });
    } else if (auto || C.autoNext) rooms().forEach((r) => { if (callNext(d, r.id)) ch = true; });
    return ch;
  };
  /* Học viên mẫu của bản demo: mỗi ngày (lúc đang trong ca) có 2 người trong phòng và vài người đang chờ */
  const FAKE = [
    ['Trần Bảo Ngọc', 'Viết', 'Task 1 thư phàn nàn: mở thư thế nào cho đúng giọng trang trọng?'],
    ['Lê Quốc Huy', 'Nghe', 'Part 3 em hay sai câu suy luận ý người nói, có mẹo nghe không ạ?'],
    ['Phạm Thu Hà', 'Nói', 'Part 2 em hết ý sau 1 phút, nhờ thầy cô gợi ý cách kéo dài.'],
    ['Võ Minh Khang', 'Ngữ pháp, từ vựng', 'Câu điều kiện loại 2 và 3 khác nhau thế nào khi viết thư?'],
    ['Đỗ Gia Linh', 'Đọc', 'Bài đọc 4 em làm không kịp giờ, nên đọc câu hỏi trước hay đọc bài trước?']
  ];
  const seed = (d) => {
    if (d.seeded || !isDemo() || !nowSlot()) return false;
    d.seeded = true;
    const now = Date.now(), R = rooms();
    FAKE.forEach((f, i) => {
      const e = { id: nid(d, 'q'), fake: true, name: f[0], skill: f[1], text: f[2], files: i === 0 ? [{ name: 'task1-bai-viet.jpg', size: 182000 }] : [], kind: 'live', status: 'wait', at: now - (40 - i * 6) * MIN, calls: 0 };
      if (i < R.length) { e.status = 'in'; e.room = R[i].id; e.calls = 1; e.callAt = now - (6 + i * 4) * MIN; e.inAt = e.callAt + 20000; }
      d.list.push(e);
    });
    if (!d.asks.some((a) => a.demo)) {
      d.asks.push({ id: nid(d, 'a'), demo: true, name: 'Nguyễn Hoài An', skill: 'Viết', text: 'Viết thư xin lỗi thì nên dùng "I apologise for" hay "I am sorry for" ạ?', files: [], at: now - 20 * 60 * MIN, from: 'text', status: 'new' });
      /* Câu hỏi mẫu của chính học viên, gửi từ nút Hỏi Mentor câu này trong bài, đã có Mentor trả lời */
      const S2 = A.sessionsOf && A.MAIN_COURSE ? (A.sessionsOf(A.MAIN_COURSE) || [])[1] : null;
      if (S2 && S2.parts && S2.parts[1]) d.asks.push({ id: nid(d, 'a'), demo: true, me: true, name: meName(), skill: 'Ngữ pháp, từ vựng', text: 'Vì sao đáp án này đúng mà phương án kia sai ạ?', files: [], ctx: { where: `Buổi ${S2.no} · Phần 2 (${S2.parts[1].name}) · Hoạt động 3` }, at: now - 26 * 60 * MIN, from: 'lesson', status: 'ans', seen: true, answer: 'Câu này hỏi thói quen ở hiện tại nên dùng hiện tại đơn. Phương án kia là hiện tại tiếp diễn, chỉ dùng cho việc đang diễn ra lúc nói. Em để ý các từ chỉ tần suất như usually, often nhé.', ansBy: 'Thầy Huy', ansAt: now - 22 * 60 * MIN });
    }
    return true;
  };
  const mine = (d) => d.list.filter((e) => e.me && ['wait', 'call', 'in'].includes(e.status)).sort((a, b) => b.at - a.at)[0] || null;
  const lastMine = (d) => d.list.filter((e) => e.me).sort((a, b) => b.at - a.at)[0] || null;

  /* Đọc hàng chờ đã chạy luật (mỗi lần vẽ, mỗi giây) */
  const read = (auto) => { const d = load(); const a = seed(d), b = tick(d, auto == null ? isDemo() : auto); if (a || b || d.fresh) { delete d.fresh; save(d); } return d; };
  const mut = (fn) => { const d = read(); const r = fn(d); save(d); return r; };

  A.mq = {
    KEY, FORCE, cfg, slots, rooms, mentorOf, nowSlot, nextSlot, todaySlots, right, estimate, hm, isDemo, forced, read, mut, mine, lastMine, turnMs,
    setForce: (v) => { try { if (v) localStorage.setItem(FORCE, v); else localStorage.removeItem(FORCE); } catch (e) { /* bỏ qua */ } },
    /* Học viên xếp hàng (kind live) hoặc gửi câu hỏi bằng chữ (kind text) */
    join: (q) => mut((d) => {
      if (mine(d)) return { err: 'Bạn đang trong hàng chờ rồi.' };
      const max = +cfg().maxQueue || 0, n = d.list.filter((e) => e.status === 'wait').length;
      if (max && n >= max) return { err: 'Hàng chờ đã đủ ' + max + ' người. Bạn gửi câu hỏi bằng chữ, hoặc thử lại sau ít phút nhé.' };
      const e = { id: nid(d, 'q'), me: true, name: meName(), skill: q.skill, text: q.text, files: q.files || [], ctx: q.ctx || null, kind: 'live', status: 'wait', at: Date.now(), calls: 0 };
      d.list.push(e); return { ok: e };
    }),
    ask: (q) => mut((d) => { const a = { id: nid(d, 'a'), me: true, name: meName(), skill: q.skill, text: q.text, files: q.files || [], ctx: q.ctx || null, trial: !!q.trial, at: Date.now(), from: q.from || 'text', status: 'new' }; d.asks.push(a); return a; }),
    /* Câu hỏi dùng thử miễn phí cho học viên chưa có gói Mentor (cfg().freeAsks, mặc định 1) */
    freeLeft: () => { const st = A.store ? A.store.get() : {}; return Math.max(0, (cfg().freeAsks == null ? 1 : +cfg().freeAsks || 0) - (+st.mentorFree || 0)); },
    useFree: () => { if (!A.store) return; const st = A.store.get(); st.mentorFree = (+st.mentorFree || 0) + 1; A.store.save(); },
    /* Ngữ cảnh câu hỏi gửi từ bài học (chỗ học, câu, đáp án học viên chọn): một dòng dùng chung cho app và admin */
    ctxHTML: (c, cls) => (c && (c.where || c.q) ? `<span class="mq-ctx${cls ? ' ' + cls : ''}"><b>${A.esc(c.where || '')}</b>${c.q ? `<span>“${A.esc(c.q)}”</span>` : ''}${c.mine ? `<span>${cls === 'ad' ? 'Học viên chọn' : 'Bạn chọn'}: <b>${A.esc(c.mine)}</b>${c.right ? ` · đáp án đúng: <b>${A.esc(c.right)}</b>` : ''}</span>` : ''}</span>` : ''),
    edit: (id, q) => mut((d) => { const e = d.list.find((x) => x.id === id); if (e) Object.assign(e, { skill: q.skill, text: q.text, files: q.files || e.files }); return e; }),
    leave: (id) => mut((d) => { const e = d.list.find((x) => x.id === id); if (e && ['wait', 'call'].includes(e.status)) { e.status = 'left'; e.endAt = Date.now(); e.endWhy = 'self'; } return e; }),
    /* Vào phòng: dùng Mentor theo buổi thì trừ 1 buổi. ZOOM: chỗ này gọi join() thật (xem cuối file) */
    enter: (id) => mut((d) => {
      const e = d.list.find((x) => x.id === id); if (!e || e.status !== 'call') return null;
      e.status = 'in'; e.inAt = Date.now();
      const R = right(); if (e.me && !R.unl && A.store) { const st = A.store.get(); if (st.mentor) { st.mentor.used = (st.mentor.used || 0) + 1; e.usedSession = true; A.store.save(); } }
      return e;
    }),
    end: (id, why) => mut((d) => { const e = d.list.find((x) => x.id === id); if (e && e.status === 'in') finish(d, e, why); return e; }),
    /* Mentor (trang quản trị) */
    callNext: (roomId) => mut((d) => callNext(d, roomId)),
    callTo: (id, roomId) => mut((d) => { const e = d.list.find((x) => x.id === id); if (!e || e.status !== 'wait' || d.list.some((x) => x.room === roomId && ['in', 'call'].includes(x.status))) return null; e.status = 'call'; e.room = roomId; e.calls = (e.calls || 0) + 1; e.callAt = Date.now(); return e; }),
    remove: (id) => mut((d) => { const e = d.list.find((x) => x.id === id); if (e && ['wait', 'call'].includes(e.status)) { e.status = 'skip'; e.endAt = Date.now(); e.endWhy = 'mentor'; } return e; }),
    finishRoom: (roomId, next) => mut((d) => { const e = d.list.find((x) => x.room === roomId && (x.status === 'in' || (x.status === 'call' && x.fake))); if (e) finish(d, e, 'mentor'); return next ? callNext(d, roomId) : e; }),
    /* Mentor trả lời: vào phần đang chờ (câu hỏi thêm mới nhất nếu có, không thì câu gốc) */
    answer: (id, text, by) => mut((d) => { const a = d.asks.find((x) => x.id === id); if (a) { Object.assign(cur(a), { answer: text, ansBy: by || '', ansAt: Date.now() }); a.status = 'ans'; a.seen = false; } return a; }),
    /* Học viên sửa, bổ sung, rút lại câu hỏi khi còn Chờ trả lời; đã có trả lời thì Hỏi thêm (nối tiếp chung một chuỗi) */
    editAsk: (id, text) => mut((d) => { const a = d.asks.find((x) => x.id === id && x.me); if (a && a.status === 'new') { const c = cur(a); c.text = text; c.editedAt = Date.now(); } return a; }),
    addTo: (id, text, files) => mut((d) => { const a = d.asks.find((x) => x.id === id && x.me); if (a && a.status === 'new') { const c = cur(a); (c.adds = c.adds || []).push({ text, files: files || [], at: Date.now() }); } return a; }),
    withdraw: (id) => mut((d) => { const a = d.asks.find((x) => x.id === id && x.me); if (a && a.status === 'new') { if (a.more && a.more.length && !a.more[a.more.length - 1].answer) { a.more.pop(); a.status = 'ans'; } else { a.status = 'off'; a.offAt = Date.now(); } } return a; }),
    followUp: (id, text, files) => mut((d) => { const a = d.asks.find((x) => x.id === id && x.me); if (a && a.status === 'ans') { (a.more = a.more || []).push({ text, files: files || [], at: Date.now() }); a.status = 'new'; a.seen = true; } return a; }),
    cur: (a) => cur(a),
    /* Chuỗi của một câu hỏi (dùng chung app và admin): dấu đã sửa, phần bổ sung, trả lời, các câu hỏi thêm.
       ad: trang quản trị (phần đang chờ trả lời không in câu trả lời, vì ô trả lời nằm ở cột bên) */
    threadHTML: (a, ad) => {
      const E = A.esc, t = (v) => hm(v) + (A.dayKey(new Date(v)) === A.today() ? '' : ' ' + new Date(v).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }));
      const fl = (L) => (L && L.length ? `<span class="mq-files">${L.map((f) => `<span class="mq-file">${A.icon.clip(13)} ${E(f.name)}</span>`).join('')}</span>` : '');
      const meta = (c) => (c.editedAt ? `<small class="mq-ed">Đã sửa lúc ${t(c.editedAt)}</small>` : '') + (c.adds || []).map((x) => `<div class="mq-add"><small>Bổ sung lúc ${t(x.at)}</small>${x.text ? `<p>${E(x.text)}</p>` : ''}${fl(x.files)}</div>`).join('');
      const ans = (c, last) => (c.answer && !(ad && last) ? `<div class="mq-ans"><b>${E(c.ansBy || 'Mentor')} trả lời</b><p>${E(c.answer)}</p><small class="muted">${t(c.ansAt)}</small></div>` : '');
      const M = a.more || [];
      return meta(a) + ans(a, !M.length) + M.map((m, i) => `<div class="mq-more"><small>${ad ? 'Học viên hỏi thêm' : 'Bạn hỏi thêm'} lúc ${t(m.at)}</small><p>${E(m.text)}</p>${fl(m.files)}${meta(m)}</div>${ans(m, i === M.length - 1)}`).join('');
    },
    seenAll: () => mut((d) => { d.asks.forEach((a) => { if (a.me && a.status === 'ans') a.seen = true; }); }),
    /* Ô Zoom. Bản demo chỉ mô phỏng khung gọi video.
       Bản thật (Zoom Meeting SDK, Component View nhúng trong trang):
         const { signature, sdkKey, meetingNumber, password } = await fetch('/api/mentor/zoom-signature', { method: 'POST', body: JSON.stringify({ entryId }) }).then((r) => r.json());
         const client = ZoomMtgEmbedded.createClient();
         await client.init({ zoomAppRoot: el, language: 'vi-VN', patchJsMedia: true });
         await client.join({ signature, sdkKey, meetingNumber, password, userName: tên học viên });
       Chữ ký (JWT) ký ở máy chủ bằng SDK secret, chỉ cấp cho người đang được gọi vào đúng phòng. Xem docs/07-dac-ta-mentor-zoom.md. */
    zoom: { demo: true, join: () => Promise.resolve({ demo: true }), leave: () => Promise.resolve() }
  };

  /* ---------- Báo đến lượt khi học viên đang ở trang khác ----------
     Thanh báo dính trên cùng màn hình (mọi trang), đếm ngược thời gian còn lại để vào phòng, kèm tiếng bíp và rung nhẹ (nếu máy cho phép).
     Bản thật: thêm thông báo đẩy (Web Push) để báo cả khi đã đóng app. */
  if (window.ITTS_ADMIN) return;
  /* Bỏ sổ "Hỏi giáo viên" cũ (ghi chú cuối buổi, L.notes): câu đã ghi có nội dung chuyển thành câu hỏi bằng chữ gửi Mentor, không để mất.
     Dòng chỉ có chỗ học mà chưa ghi gì (vd. "Phần 2 (Noticing), hoạt động 3: ") thì bỏ. Chạy một lần mỗi khi còn ghi chú cũ. */
  const migrateNotes = () => {
    if (!A.store) return;
    const st = A.store.get(), Ls = st.lessons || {}, moved = []; let changed = false;
    Object.keys(Ls).forEach((sid) => {
      const L = Ls[sid]; if (!L || !Array.isArray(L.notes) || !L.notes.length) return;
      const S = A.findSession && A.findSession(sid);
      L.notes.forEach((n) => {
        const t = String(n || '').trim(), m = t.match(/^(Phần \d+[^:]*):\s*(.*)$/), body = (m ? m[2] : t).trim();
        if (body.length < 4) return;
        moved.push({ skill: 'Ngữ pháp, từ vựng', text: body, ctx: { where: (S ? 'Buổi ' + S.no : '') + (m ? (S ? ' · ' : '') + m[1] : '') }, from: 'note' });
      });
      L.notes = []; changed = true;
    });
    if (!changed) return;
    moved.forEach((q) => A.mq.ask(q)); A.store.save();
  };
  setTimeout(() => { try { migrateNotes(); } catch (e) { /* bỏ qua */ } }, 0);
  let bar = null, lastCall = '';
  const beep = () => { try { const C = new (window.AudioContext || window.webkitAudioContext)(), o = C.createOscillator(), g = C.createGain(); o.frequency.value = 880; g.gain.value = 0.08; o.connect(g); g.connect(C.destination); o.start(); setTimeout(() => { o.stop(); C.close(); }, 260); } catch (e) { /* không có âm thanh */ } try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { /* bỏ qua */ } };
  const loop = () => {
    let d; try { d = read(); } catch (e) { return; }
    const e = mine(d), onPage = /^#\/hoi-mentor/.test(location.hash);
    if (e && e.status === 'call') {
      const key = e.id + ':' + e.calls; if (key !== lastCall) { lastCall = key; beep(); }
      const left = Math.max(0, Math.ceil(((+cfg().callSecs || 60) * 1000 - (Date.now() - e.callAt)) / 1000)), r = rooms().find((x) => x.id === e.room) || {};
      if (!onPage) {
        if (!bar) { bar = document.createElement('div'); bar.className = 'mq-callbar'; bar.setAttribute('role', 'alert'); document.body.appendChild(bar); }
        bar.innerHTML = `<span class="mq-cb-ic">${A.icon.bell(20)}</span><span class="mq-cb-tx"><b>Đến lượt bạn gặp Mentor</b><small>${A.esc(r.name || '')} · ${A.esc(mentorOf(r).name)} · còn ${left} giây để vào (lần gọi ${e.calls}/${+cfg().maxCalls || 2})</small></span><a class="btn btn-sm b-r" href="#/hoi-mentor">Vào phòng</a>`;
      } else if (bar) { bar.remove(); bar = null; }
    } else if (bar) { bar.remove(); bar = null; }
    if (onPage && A.curView && A.curView() && A.curView().tickMq) A.curView().tickMq(d);
  };
  setInterval(loop, 1000);
  addEventListener('storage', (ev) => { if (ev.key === KEY) loop(); });
})(window.App);
