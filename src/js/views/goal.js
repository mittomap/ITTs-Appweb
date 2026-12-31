/* Tư vấn đạt mục tiêu (bán khóa theo đầu ra) + bài Kiểm tra trình độ, anh 21–22/12/2026: trạng thái câu trả lời, ngày thi, Hồ sơ, tin gửi tư vấn viên.
   Màn viết bằng React: next/man/tu-van/ (BoTuVan.tsx là form, may.ts là việc của từng nút).
   Link: #/chon-lo-trinh[/<kỳ thi>] (khách cũng mở được), tab "Tư vấn đạt mục tiêu" ở trang Khóa học (cùng form), #/kiem-tra-dau-vao[/<kỳ thi>].
   Phần tính ở src/js/goal-calc.js (A.goalRun), tham số ở A.GOAL (src/js/data/goal.js, admin › Bán hàng › Trang chọn lộ trình).
   Câu trả lời lưu trên máy (localStorage 'itts-goal') để quay lại vẫn còn. */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const { esc, icon } = A;
  const KEY = 'itts-goal', TKEY = 'itts-goal-test';
  const G = () => A.GOAL || {};
  const qtyA = (S) => S.mq || {}; /* số ngày, tuần, tháng Mentor đang kéo, theo mã mục thêm */
  const fill = (t, V) => A.dien(t, V);
  /* Bán theo mục tiêu không nêu tên khóa con (anh 22/12/2026: tên khóa bên trong do học thuật đặt): nói theo chặng đầu vào → đầu ra */
  /* Chặng đầu tiên bắt đầu từ mức đầu vào học viên chọn (anh 22/12/2026: TOEIC "chặng 250 → 450"): cột thứ 3 của GOAL.ladders, trống thì theo "from" của khóa */
  const stg = (id, from) => { const c = A.findCourse(id), I = (A.COURSE_INFO || {})[id]; return !c ? id : I && I.to ? (from || I.from || '') + (from || I.from ? ' → ' : '') + I.to : c.exam + ' ' + c.target; };
  const stgs = (L, from) => [...new Set(L.map((c, i) => stg(c.id || c, i ? '' : from)))].join(', ');
  const lvl = (id) => { const c = A.findCourse(id); return c ? c.exam + ' ' + c.target : id; };
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } };
  const save = (S) => { if (S && S.whenMode === 'range') { const L = load(); if (!S.whenAt || +L.when !== +S.when || L.whenMode !== 'range') S.whenAt = A.today(); } /* ngày trả lời "bao lâu nữa thi": Lộ trình tính ngày thi từ ngày này, không trôi theo ngày mở app */ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* bỏ qua */ } };
  /* Lần đầu: lấy mục tiêu, ngày thi đã có ở Hồ sơ (A.targetField, examDate); chọn lại ở đây thì ghi ngược về Hồ sơ, không giữ bộ thứ hai */
  /* Đầu ra gần nhất đang bán: học viên đặt C1 ở Hồ sơ mà kỳ thi chỉ bán tới B2 thì chọn sẵn B2 */
  const fit = (ex, v) => { const L = A.goalGoals(G(), A.goalData(), ex).map((x) => String(x[0])); return L.includes(String(v)) ? String(v) : String(v) === 'A2' ? L[0] : L[L.length - 1] || String(v); };
  const mineOf = (ex) => { const t = A.targetField(ex); return t.mine ? fit(ex, t.mine) : ''; }; /* đích đã đặt của kỳ thi, '' thì để app tự chọn */
  /* Tốc độ học viên chọn chỉ đúng cho đúng kỳ thi, mức cần đạt, trình độ lúc chọn: chưa tự chọn, hoặc đổi một trong ba, thì theo tốc độ app gợi ý (anh 28/12/2026), vì khóa Nhanh, Cấp tốc của mỗi chặng đòi đầu vào khác nhau */
  const paceSig = (S) => [S.exam, S.gOut && S.goal === S.gOut ? S.gw : S.goal, S.nowMode === 'test' && S.tested ? S.tested : S.now].join('|');
  const paceOf = (S) => (S.paceFor === paceSig(S) ? S.pace : 'auto');
  const paceTx = (R, id) => { const g = G(), o = (g.paceOptions || []).find((x) => x[0] === id) || [id, id, ''], p = (R.speeds || []).find((x) => x.id === id) || {}, need = (g.paceNeed || {})[p.cid] || '', V = { ten: String(o[1]).toLowerCase(), buoi: p.sessions, tuan: A.lauTx(p.weeks), tong: p.total, hocphi: p.fee ? A.money(p.fee) : 'được tư vấn', dauvao: need }, sub2 = [p.why].filter(Boolean);
    if (p.conN) sub2.splice(1, 9, String((g.text || {}).paceLeft || 'Còn {con} bài học, khoảng {gio} giờ').replace('{con}', p.conN).replace('{gio}', p.conH)); /* đang học dở: thẻ ghi phần còn lại */ return { id, name: o[1], need, V, sub: fill((sub2.length > 1 ? sub2 : sub2.concat(o[2] || [])).join('. '), V), why: p.why || '', needLine: need ? fill((g.text || {}).paceNeedLine || 'Cần {dauvao}', V) : '' }; };
  const paceList = (R) => (R && R.ok && (R.speeds || []).length > 1 ? R.speeds.map((p) => paceTx(R, p.id)) : []);
  /* Hỏi lại "đã có điểm chưa" ngay dưới các thẻ: bài kiểm tra ngắn của app không đo được Nghe, Nói, Viết nên học viên tự trả lời */
  const paceAsk = (S, R) => { const id = String(S.pAsk || '').split('@'); if (!id[0] || id[1] !== paceSig(S)) return null; const L = paceList(R), p = L.find((x) => x.id === id[0]); if (!p || !p.need) return null;
    return { id: p.id, V: Object.assign({ thuong: String((L.find((x) => x.id === 'mid') || {}).name || 'Bình thường') }, p.V) }; };
  const paceSet = (S, id) => { S.pace = id; S.paceFor = paceSig(S); S.pAsk = ''; S.tk = Object.assign({}, S.tk, { pace: 1 }); S.picks = []; S.mmode = ''; S.plan = null;
    /* Tốc độ có mức tối thiểu mỗi ngày (GOAL.paceMinH): đang chọn ít giờ hơn thì đưa lên đúng mức đó, ghi lại để màn nói cho học viên biết */
    const R = S.exam ? A.goalRun(ansOf(S)) : null, c = ((R && R.speeds) || []).find((x) => x.id === id); S.hpdUp = 0; if (c && c.chan > +S.hpd + 1e-9) { S.hpd = c.chan; S.hpdUp = c.chan; toProfile(S, 'hpd'); } };
  /* Chọn một thẻ: có đầu vào riêng thì hỏi trước, chưa đổi lộ trình. Trả true khi đã nhận */
  const pacePick = (S, R, id) => { const p = paceList(R).find((x) => x.id === id); if (p && p.need && !(paceOf(S) === id)) { S.pAsk = id + '@' + paceSig(S); return false; } paceSet(S, id); return true; };
  const S0 = () => { const L = load(), pf = (A.store.get().profile || {}), x = Object.assign({ exam: '', goal: '', nowMode: 'self', now: '', tested: '', whenMode: 'range', when: 8, date: '', hpd: 1.5, pace: 'mid', focus: 'app', picks: null, plan: null, tk: {} }, L); if (!x.tk || typeof x.tk !== 'object') x.tk = {}; if (x.focus === 'class') x.focus = 'app'; /* lựa chọn cũ: lớp có giáo viên nay là tốc độ Cấp tốc */ /* tk: câu học viên đã tự chọn (tóm tắt gửi tư vấn chỉ ghi các câu này, không ghi mặc định) */
    if (!L.exam) { const t = A.targetField(); x.goal = t.mine ? fit(t.exam, t.mine) : t.set ? fit(t.exam, t.val) : 'B2'; if (t.mine) { x.exam = t.exam; x.tk.goal = 1; } else if (t.set) x.exam = t.exam;
      if (!t.mine && A.startExam && A.store.get().gExPick && !A.COURSES.some((c) => c && c.owned)) { const e = A.startExam(); if (e && e !== x.exam) { x.exam = e; x.goal = mineOf(e); } } /* chưa mua, lúc là khách đã chọn kỳ thi: mở đúng kỳ thi đó (hội đồng 23/12/2026) */ } /* đã mua mà chưa tự chọn đích: mở đúng kỳ thi, đầu ra chặng đã có (TOEIC/APTIS không còn hiện VSTEP B2), không tính là học viên chọn */
    if (!L.exam && pf.examDate && new Date(pf.examDate) > new Date()) { x.whenMode = 'date'; x.date = pf.examDate; x.tk.when = 1; }
    /* Đang học kỳ thi này: Lộ trình vừa đổi giờ học, ngày thi, mục tiêu (hoặc sang ngày mới) thì Tư vấn mở theo Lộ trình. Bấm thử ở Tư vấn trong ngày thì giữ, chỉ ghi vào Lộ trình khi bấm Nhận */
    const hv = A.planSig && A.planSig(x.exam); if (hv && x.pl !== hv.k) { x.pl = hv.k; if (hv.hpd) x.hpd = hv.hpd; if (hv.date) { x.whenMode = 'date'; x.date = hv.date; x.tk = Object.assign({}, x.tk, { when: 1 }); } const g = mineOf(x.exam); if (L.exam && g && g !== x.goal) { x.goal = g; x.gw = x.gOut = g; } }
    if (x.whenMode === 'range' && !x.tk.when && !(x.gf || {}).when && !(A.auth && A.auth.guest) && A.COURSES.some((c) => c && c.owned)) x.whenMode = 'none'; /* đã có khóa mà chưa trả lời câu ngày thi: không tự đoán 2 tháng, so thẳng lộ trình với hạn còn lại */
    if (x.whenMode === 'range' && !(+x.when > 0)) { x.whenMode = 'none'; x.when = 8; } /* bản lưu cũ: nút Chưa có lịch (when 0) */
    return x; };
  /* q = câu học viên vừa trả lời: chỉ ghi câu đó (giá trị app điền sẵn không tính là học viên chọn); 'buy' = bấm mua theo gợi ý thì ghi cả đầu ra và giờ học đang hiện.
     Đầu ra lưu riêng từng kỳ thi (A.targetField, pages.js), giờ học mỗi ngày sang Lộ trình (views/plan.js) */
  /* Đã có khóa: bấm thử các câu chỉ là xem, mục tiêu thật chỉ đổi khi bấm Học theo lộ trình này hoặc mua, gia hạn (anh 23/12/2026) */
  const toProfile = (S, q) => { const st = A.store.get(), pf = st.profile || (st.profile = {}), all = q === 'buy'; if (!all && A.COURSES.some((c) => c && c.owned)) return;
    const had = (pf.goals || {})[S.exam], keep = all && had && had.by === 'self' && fit(S.exam, had.v) !== String(had.v); /* đích tự đặt cao hơn mức đang bán: mua chặng đầu không hạ đích */
    if ((q === 'goal' || all) && S.exam && S.goal && !keep) (pf.goals = pf.goals || {})[S.exam] = { v: String(S.goal), by: 'ask' };
    if ((q === 'exam' || q === 'goal' || all) && S.exam && !A.COURSES.some((c) => c && c.owned)) { st.gExam = S.exam; st.gExPick = 1; } /* chưa mua gì: Trang chủ, Luyện tập, Tiến độ mở theo kỳ thi vừa chọn */
    if ((q === 'hpd' || all) && +S.hpd > 0) st.plan = Object.assign(st.plan || {}, { mins: Math.round(+S.hpd * 60) });
    if ((q === 'date' || all) && S.whenMode === 'date' && S.date) A.setExamDate(S.exam, S.date);
    A.store.save(); };
  /* Số tháng gợi ý theo lần tư vấn đã lưu của học viên (A.moNeed, account.js): hộp Mua thêm, Thanh toán nói số tháng đang chọn vừa / thiếu / dư so với lộ trình */
  A.goalNeed = (ex) => { const S = load().exam ? S0() : {}; if (!S.exam || S.exam !== ex || !S.goal || !(S.now || S.tested) || !((S.tk || {}).now || S.tested || (A.startOf && A.startOf(ex)))) return null; /* trình độ app tạm điền thì chưa tính là lộ trình của học viên */ try { const R = A.goalRun({ exam: S.exam, goal: S.goal, now: S.nowMode === 'test' && S.tested ? S.tested : S.now, weeks: Math.max(0, weeksOf(S)), examDays: daysOf(S), hpd: +S.hpd || 1.5, pace: paceOf(S), focus: S.focus, qty: qtyA(S), picks: S.picks, plan: S.plan });
    return R && R.ok && !R.cls && (R.byMonth ? R.needMonths : R.haveD) ? A.moNeedOf(R) : null; /* đã có đủ hạn (không cần mua): vẫn trả để Mua thêm nói "chưa cần mua thêm" */ } catch (e) { return null; } };
  const weeksOf = (S) => {
    if (S.whenMode === 'none') return 0;
    if (S.whenMode !== 'date') return +S.when || 0;
    if (!S.date) return 0;
    const [y, m, d] = S.date.split('-').map(Number), dd = (new Date(y, m - 1, d) - today0()) / 864e5;
    return dd < 0 ? -1 : Math.max(1, Math.floor(dd / 7)); /* còn dưới 1 tuần vẫn là 1 tuần, chỉ ngày đã qua mới báo đã qua */
  };
  const daysOf = (S) => { if (S.whenMode !== 'date' || !S.date) return 0; const [y, m, d] = S.date.split('-').map(Number); return Math.max(0, Math.round((new Date(y, m - 1, d) - today0()) / 864e5)); }; /* số ngày tới ngày thi tự đặt: gói gợi ý phải còn hạn tới ngày đó */
  const ansOf = (S) => ({ exam: S.exam, goal: S.goal, now: S.nowMode === 'test' && S.tested ? S.tested : S.now, weeks: Math.max(0, weeksOf(S)), examDays: daysOf(S), hpd: +S.hpd, pace: paceOf(S), focus: S.focus, qty: qtyA(S), picks: S.picks, plan: S.plan }); /* câu trả lời đang lưu ra tham số của A.goalCalc */
  const exams = () => A.goalExams(G(), A.goalData());

  /* Bản chuỗi cho các hộp chưa chuyển sang React (Mua thêm, thanh toán); màn React dùng ThanhKeo ở next/man/tu-van/chung.tsx, đổi một bên thì đổi cả hai.
     Thanh trượt theo mốc (anh 22/12/2026: kéo đỡ chán hơn bấm chọn). Thanh chạy theo chỉ số mốc (0..n-1), không theo giá trị, để các mốc cách đều.
     Kéo thì chữ đổi ngay (sự kiện input, bên dưới), thả tay thì tính lại (change). marks: [giá trị, nhãn ngắn] hiện dưới thanh; rec: mốc app khuyến nghị */
  const near = (stops, v) => stops.reduce((b, x, i) => (Math.abs(x - v) < Math.abs(stops[b] - v) ? i : b), 0);
  const posOf = (stops, v) => { const n = stops.length - 1; if (!n) return 0; if (v <= stops[0]) return 0; if (v >= stops[n]) return 100;
    const i = stops.findIndex((x) => x >= v); return ((i - 1) + (v - stops[i - 1]) / (stops[i] - stops[i - 1])) / n * 100; };
  const slider = (q, stops, cur, fmt, label, marks, rec) => { const n = stops.length - 1, i = near(stops, cur), pc = n ? i / n * 100 : 0, over = rec != null && rec > stops[n];
    return `<div class="gl-sl flex flex-col gap-1.5 max-w-[520px]"><div class="gl-slh flex flex-wrap items-baseline gap-y-1 gap-x-3"><output class="gl-slv text-17 font-semibold text-ink" for="gl-r-${q}" id="gl-o-${q}">${esc(fmt(stops[i]))}</output>${rec != null ? `<small class="inline-flex items-center gap-1.5 text-13 text-grnI [&_i]:w-2.5 [&_i]:h-2.5 [&_i]:rounded-[50%] [&_i]:bg-grn">${over ? `Cần hơn ${esc(fmt(stops[n]))}` : `<i></i>App gợi ý ${esc(fmt(Math.round(rec * 4) / 4))}`}</small>` : ''}</div>
      <div class="relative"><input type="range" class="gl-range" id="gl-r-${q}" min="0" max="${n}" step="1" value="${i}" data-gr="${q}" data-stops="${stops.join(',')}" aria-label="${esc(label)}" aria-valuetext="${esc(fmt(stops[i]))}" style="--p:${pc}%">
      ${rec != null && !over ? `<i class="absolute top-[50%] w-3 h-3 mr-0 -ml-1.5 -mt-1.5 mb-0 rounded-[50%] bg-grn [box-shadow:0_0_0_2px_var(--card)] pointer-events-none" style="left:calc(13px + (100% - 26px) * ${posOf(stops, rec) / 100})"></i>` : ''}</div>
      <div class="gl-ticks relative h-4.5 mx-3.25 my-0 text-12 text-faint [&_span]:absolute [&_span]:[transform:translateX(-50%)] [&_span]:whitespace-nowrap" aria-hidden="true">${marks.map(([v, t]) => { const x = posOf(stops, v); return `<span class="${x <= 0 ? 'l' : x >= 100 ? 'r' : ''}" style="left:${x}%">${esc(t).replace('★', '<i>★</i>')}</span>`; }).join('')}</div>${marks.some((m) => /★/.test(m[1])) ? `<p class="gl-sao m-0 text-12 text-[color:var(--muted)]"><i aria-hidden="true">★</i> ${esc(A.uiTx('moStar'))}<span class="vh">${esc(': ' + marks.filter((m) => /★/.test(m[1])).map((m) => m[0]).join(', '))}</span></p>` : ''}</div>`; };
  const hm = (h) => { const m = Math.round(h * 60); return m < 60 ? m + ' phút' : Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + (m % 60) + ' phút' : ''); }; /* 2.25 → 2 giờ 15 phút */
  const fmtOf = {};
  A.glSlider = slider; A.glFmt = fmtOf; /* thanh trượt dùng chung: popup Mua thêm (account.js) chọn số tháng */
  /* Kéo: đổi chữ và phần tô của thanh ngay, chưa vẽ lại trang */
  document.addEventListener('input', (e) => { const t = e.target; if (!t || !t.dataset || !t.dataset.gr || t._keo) return; /* _keo: thanh của React tự đổi chữ */
    const st = t.dataset.stops.split(',').map(Number), v = st[+t.value], f = fmtOf[t.dataset.gr] || String, o = document.getElementById('gl-o-' + t.dataset.gr);
    t.style.setProperty('--p', (st.length > 1 ? +t.value / (st.length - 1) * 100 : 0) + '%'); t.setAttribute('aria-valuetext', f(v)); if (o) o.textContent = f(v); });

  /* Điện thoại: vuốt dọc để cuộn mà ngón tay chạm trúng thanh thì trình duyệt đổi giá trị (input) rồi mới hủy chạm (pointercancel).
     Nhớ giá trị lúc chạm, hủy chạm thì trả về giá trị cũ và bỏ qua change (người duyệt web 22/12/2026) */
  const isR = (t) => t && t.classList && t.classList.contains('gl-range');
  document.addEventListener('pointerdown', (e) => { if (isR(e.target)) { e.target._v0 = e.target.value; e.target._cx = false; } }, true);
  document.addEventListener('pointercancel', (e) => { const t = e.target; if (!isR(t) || t._v0 == null) return; t._cx = true; if (t.value !== t._v0) { t.value = t._v0; t.dispatchEvent(new Event('input', { bubbles: true })); } }, true);
  ['change', 'touchend'].forEach((ev) => document.addEventListener(ev, (e) => { const t = e.target; if (!isR(t) || !t._cx) return; if (t.value !== t._v0) t.value = t._v0; if (ev === 'change') e.stopImmediatePropagation(); }, true));

  /* Bài kiểm tra đầu vào làm ngay trong trang chọn lộ trình (anh 22/12/2026: "tận dụng khung bên phải làm kiểm tra luôn"): máy tính ở khung kết quả bên phải,
     điện thoại ngay dưới câu 3. Nhiều đề, mỗi lần lấy ngẫu nhiên một đề của kỳ thi đang chọn (GOAL.test.sets; exam trống = mọi kỳ thi). Bài đang làm nhớ trong phiên (TKEY) */
  const ptSets = (ex) => A.goalTestSets(G(), ex);
  /* Lưu theo từng kỳ thi: đổi kỳ thi giữa chừng rồi quay lại vẫn còn bài đang làm */
  const ptAll = () => { let m = null; try { m = JSON.parse(sessionStorage.getItem(TKEY) || 'null'); } catch (e) { m = null; } return m && typeof m === 'object' && !m.ans ? m : {}; };
  const ptSave = (v) => { const m = ptAll(); m[v.ex] = v; try { sessionStorage.setItem(TKEY, JSON.stringify(m)); } catch (e) { /* bỏ qua */ } };
  const ptNew = (ex, avoid) => { const L = ptSets(ex), pool = L.length > 1 ? L.filter((x) => x.id !== avoid) : L, x = pool[Math.floor(Math.random() * pool.length)] || {}; const v = { ex, set: x.id || '', ans: {}, done: false }; ptSave(v); return v; };
  const ptCur = (ex) => { let v = ptAll()[ex] || null; if (!v || !v.ans || v.used || v.ex !== ex || !ptSets(ex).some((x) => x.id === v.set)) v = ptNew(ex, v && v.ex === ex ? v.set : ''); /* đã dùng kết quả: lần sau lấy đề khác đề vừa làm */ return v; };
  const ptUsed = (ex) => { const v = ptAll()[ex]; if (v) { v.used = true; ptSave(v); } setTimeout(() => { if (A.startNeed && A.startNeed(ex)) { A.startAdopt(ex); if (A.startOf(ex) && A.rerenderView) A.rerenderView(); } }, 60); };
  const ptOk = (ex) => (G().test || {}).on !== false && ptSets(ex).some((x) => (x.questions || []).length); /* tắt bài, hoặc chưa có đề nào: không cho chọn Làm bài kiểm tra */
  const ptSet = (v) => ptSets(v.ex).find((x) => x.id === v.set) || {};
  const ptQs = (v) => (ptSet(v).questions || []).filter((q) => q && q.q && Array.isArray(q.o));
  const ptScore = (v) => ptQs(v).filter((q, i) => v.ans[i] === +q.a).length;
  const ptLevel = (v) => A.goalTestLevel(G(), A.goalData(), v.ex, ptSet(v), v.ans).L;
  /* Hộp gửi yêu cầu tư vấn (lớp có giáo viên, hoặc "Hỏi tư vấn trước"): lưu như yêu cầu tư vấn khác, admin xem ở mục Yêu cầu tư vấn */
  function consult(R, topic, o) {
    /* Tư vấn qua Zalo (anh 22/12/2026): mở Zalo trung tâm, chép sẵn tóm tắt những gì học viên đã chọn */
    if (A.consultZalo && A.consultZalo()) {
      const S = S0(), LD = A.goalLadder(G(), A.goalData(), R.exam), nowL = (LD.find((l) => l[0] === R.now) || [, R.now])[1], P = R.plan || {};
      const T = S.tk || {}, X = A.uiTx, on = R.addons.filter((a) => a.on).map((a) => A.lowF(a.name)).join(', '), price = (n) => X('zmPrice', { gia: A.money(n) });
      const PACE = Object.fromEntries((G().paceOptions || []).map((o) => [o[0], String(o[1]).toLowerCase()])), FOC = { app: 'tự học trên app', addon: 'học trên app, có Mentor kèm' };
      /* Chỉ kể điều học viên đã tự trả lời (T); phần app tính ghi là app gợi ý */
      const L = [T.now ? A.zmNow(nowL) + (S.nowMode === 'test' && S.tested ? ' ' + X('zmTested') : '') : '',
        T.hpd ? (T.now ? '+' : 'mình ') + X('zsHpd', { v: hm(+S.hpd) }) : '',
        T.when ? (T.now || T.hpd ? '+' : 'mình ') + (S.whenMode === 'date' && S.date ? X('zmDay', { ngay: S.date.split('-').reverse().join('/') }) : S.whenMode === 'none' ? X('zsWhenNo') : X('zmWeeks', { tuan: A.goalWhenTx(R.W || S.when) })) : '',
        T.focus && FOC[R.focus] ? X('zmFocus', { cach: FOC[R.focus] }) : '',
        T.pace && S.paceFor === paceSig(S) && !R.cls && PACE[R.pace] ? X('zmPace', { nhip: PACE[R.pace] }) : '',
        X('zsLegs', { chang: stgs(R.courses, R.nowFrom) }), '+' + X('zsWeeks', { tuan: A.lauR(R) }), !R.cls && A.goalHead(R, G(), A.goalSoon(R)).fit === 'late' ? X('zsLate') : '',
        R.cls ? (o ? (R.cls.fee ? X('zmFee', { gia: A.money(R.cls.fee) }) : '') : X('zmCls', { lop: lvl(R.cls.cid) }) + (R.cls.fee ? ', ' + price(R.cls.fee) : '')) : P.months && (S.plan || (R.focus !== 'class' && !A.COURSES.some((c) => c && c.owned && c.exam === R.exam))) ? (S.plan ? X('zsMo', { thang: P.months, gia: A.money(P.price) }) : '+' + X('zmPlan', { thang: P.months }) + ', ' + price(P.price)) : '',
        on ? '+' + X('zmAdd', { them: on }) : '', on && R.totalPrice ? '+' + X('zmTotal', { gia: A.money(R.totalPrice) }) : ''];
      A.zaloGo(topic, L, 'lo-trinh', o);
      return;
    }
    const pf = (A.store.get().profile || {}), who = { name: pf.fullName || pf.name || '', phone: pf.phone || '' };
    const sum = `${R.exam} ${R.goal}: ${stgs(R.courses, R.nowFrom)} · ${A.lauR(R)} · ${R.pct}% · ${R.totalPrice ? A.money(R.totalPrice) : 'tư vấn'}`;
    const html = `<p class="muted">${esc(sum)}</p><div class="field"><label for="gl-cn">Họ tên</label><input id="gl-cn" value="${esc(who.name)}" autocomplete="name"></div><div class="field"><label for="gl-cp">Số điện thoại (Zalo)</label><input id="gl-cp" value="${esc(who.phone)}" inputmode="tel" autocomplete="tel"></div>`;
    let nm = who.name, ph = who.phone;
    const grab = (e) => { if (e.target.id === 'gl-cn') nm = e.target.value; if (e.target.id === 'gl-cp') ph = e.target.value; };
    document.addEventListener('input', grab, true);
    A.dialog({ title: topic, html, ok: 'Gửi yêu cầu', cancel: 'Để sau', cls: 'dlg-sm' }).then((ok) => {
      document.removeEventListener('input', grab, true);
      if (!ok) return;
      if (!nm.trim() || !/^[0-9+ .]{9,15}$/.test(ph.trim())) { A.toast('Bạn cho trung tâm xin họ tên và số điện thoại để gọi lại nhé'); return; }
      const L = A.consults(); L.push({ id: 'tv' + Date.now().toString(36), at: Date.now(), name: nm.trim(), phone: ph.trim(), note: sum, topic, tab: 'lo-trinh', status: 'new' }); A.saveConsults(L);
      A.toast('Đã gửi. Trung tâm sẽ gọi lại cho bạn sớm.');
    });
  }

  /* Cho các màn React (next/man/tu-van, next/man/khach): lưu câu trả lời, ngày thi, Hồ sơ, tên chặng, giá, bài kiểm tra trình độ, tin gửi tư vấn viên */
  A.tuVan = {
    luu: save, tuan: weeksOf, dich: mineOf, kyThi: exams, vaoHoSo: toProfile, chonTocDo: pacePick, datTocDo: paceSet, chang: stg, cacChang: (L, from) => stgs(L, from), tenMuc: lvl, hoi: consult,
    giaThang: (m, ex, goal) => { const Q = A.goalMonthPrice(G(), m, ex, goal), eb = A.earlyBundle ? A.earlyBundle({ mo: m, price: Q.price, camp: Q.camp }) : null; return eb != null ? eb : Q.price; },
    de: { co: ptOk, bo: ptSets, nay: ptCur, moi: ptNew, cau: ptQs, dung: ptScore, muc: ptLevel, luu: ptSave, daDung: ptUsed }
  };

  /* Câu trả lời tư vấn: màn khách (next/man/khach/) và trang này dùng chung */
  A.goalState = {
    get: S0, saved: load, fit, paceList, paceAsk, paceTx, paceSig, pacePick: (S, R, id) => { const ok = pacePick(S, R, id); save(S); return ok; }, paceSet: (S, id) => { paceSet(S, id); save(S); },
    set: (p, quiet) => { /* quiet: chỉ mở sẵn trang chọn lộ trình, không ghi thành mục tiêu của học viên */ const S = Object.assign(S0(), p); if (p.exam && S.gf && S.gf.trong) S.gf = Object.assign({}, S.gf, { trong: 0 }); if (p.pace) S.paceFor = paceSig(S); S.tk = Object.assign({}, S.tk, p.goal ? { goal: 1 } : {}, p.now ? { now: 1 } : {}); if ('exam' in p && !p.now && 'now' in p) delete S.tk.now; if ('exam' in p && !p.goal && 'goal' in p) delete S.tk.goal; if ('exam' in p || 'goal' in p) { S.picks = null; S.mmode = ''; S.plan = null; } save(S); if (p.goal && !quiet) toProfile(S, 'goal'); return S; },
    run: (S) => A.nhoQuyen(() => A.goalRun(ansOf(S))), khuyen: (S) => { const K = A.nhoQuyen(() => A.goalAdvise(ansOf(S), A.goalRun, G(), A.goalSoon())), M = K && K.nguoi && /^(buoi|kem)$/.test(K.nguoi.kind) && !(A.auth && A.auth.guest) && A.mentor ? A.mentor() : null; if (M && (M.left > 0 || M.uLeft > 0 || M.pend)) K.nguoi = { kind: 'note', s: (G().text || {})[A.appActive() ? 'knMtCo' : 'knMtHet'] || '' }; /* đang có Mentor thì không mời mua Mentor nữa */ if (K && K.nguoi && K.nguoi.btn && A.ordFor && A.ordFor(S.exam)) K.nguoi = null; /* đơn đang chờ xác nhận: không mời mua thêm */ return K; } /* lời khuyên chọn gói: A.goalAdvise ở goal-calc.js */,
    ladder: (ex) => A.goalLadder(G(), A.goalData(), ex), goals: (ex) => A.goalGoals(G(), A.goalData(), ex), on: () => G().on !== false, testOn: () => (G().test || {}).on !== false
  };

  A.url.goal = (exam) => (A.auth && A.auth.guest && A.views.guestFind && A.goalState.on() ? '#/tu-van' : '#/chon-lo-trinh' + (exam ? '/' + String(exam).toLowerCase() : '')); /* khách: một chỗ tư vấn duy nhất là Tư vấn lộ trình (vòng chấm 2: một việc bốn tên) */
  A.url.placement = (exam) => '#/kiem-tra-dau-vao' + (exam ? '/' + String(exam).toLowerCase() : '');

})(window.App);
