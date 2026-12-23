/* Trang Chọn lộ trình theo mục tiêu (bán khóa theo đầu ra) + bài Kiểm tra đầu vào. Anh 21–22/12/2026.
   Link: #/chon-lo-trinh[/<kỳ thi>] (khách cũng mở được), tab "Tư vấn đạt mục tiêu" ở trang Khóa học (cùng A.goalUI), #/kiem-tra-dau-vao[/<kỳ thi>].
   Phần tính ở src/js/goal-calc.js (A.goalRun), tham số ở A.GOAL (src/js/data/goal.js, admin › Bán hàng › Trang chọn lộ trình).
   Câu trả lời lưu trên máy (localStorage 'itts-goal') để quay lại vẫn còn. */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const { esc, icon } = A;
  const KEY = 'itts-goal', TKEY = 'itts-goal-test';
  const G = () => A.GOAL || {};
  /* Khối Khả năng đạt ở cột phải (anh 23/12/2026), dùng chung với màn khách: chỉ học app được bao nhiêu, chọn thêm gói thì lên bao nhiêu. Số, chữ: A.goalOdds (goal-calc.js), GOAL.odds */
  const oddsOf = (R) => (A.goalOdds ? A.goalOdds(R, G(), !!(A.selling && A.selling())) : null);
  const oddsBox = (R) => { const O = oddsOf(R); if (!O) return ''; const T = O.tx, row = (t, n, on) => `<div class="gl-or${on ? ' on' : ''}"><span>${esc(t)}</span><b>${n}%</b><i class="gl-meter"><b style="width:${n}%"></b></i></div>`;
    return `<div class="gl-odds" aria-live="polite"><h3>${esc(T.t)}${O.mode === 'pct' && O.tam ? ` <i class="tag t-amb">${esc(T.tam)}</i>` : ''}</h3>${T.late ? `<p class="gl-hint">${esc(T.late)}</p>` : ''}${O.mode === 'help' ? !O.helps.length ? '' : `<ul>${O.helps.map((h) => `<li>${icon.check(16)}<span>${esc(h)}</span></li>`).join('')}</ul>` : `${row(T.app, O.app)}${O.names.length ? (O.plus > 0 ? row(T.add, O.all, true) : O.helps.map((h) => `<p class="gl-hint">${esc(h)}</p>`).join('')) : T.hint ? `<p class="gl-hint">${esc(T.hint)}</p>` : ''}<p class="gl-hint">${esc(T.note)}</p>`}</div>`; };
  const qtyA = (S) => S.mq || {}; /* số ngày, tuần, tháng Mentor đang kéo, theo mã mục thêm */
  const nf = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
  const fill = (t, V) => String(t || '').replace(/\{(\w+)\}/g, (m, k) => (k in V ? V[k] : m));
  /* Bán theo mục tiêu không nêu tên khóa con (anh 22/12/2026: tên khóa bên trong do học thuật đặt): nói theo chặng đầu vào → đầu ra */
  /* Chặng đầu tiên bắt đầu từ mức đầu vào học viên chọn (anh 22/12/2026: TOEIC "chặng 250 → 450"): cột thứ 3 của GOAL.ladders, trống thì theo "from" của khóa */
  const stg = (id, from) => { const c = A.findCourse(id), I = (A.COURSE_INFO || {})[id]; return !c ? id : I && I.to ? (from || I.from || '') + (from || I.from ? ' → ' : '') + I.to : c.exam + ' ' + c.target; };
  const stgs = (L, from) => [...new Set(L.map((c, i) => stg(c.id || c, i ? '' : from)))].join(', ');
  const lvl = (id) => { const c = A.findCourse(id); return c ? c.exam + ' ' + c.target : id; };
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const ymd = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } };
  const save = (S) => { if (S && S.whenMode === 'range') { const L = load(); if (!S.whenAt || +L.when !== +S.when || L.whenMode !== 'range') S.whenAt = A.today(); } /* ngày trả lời "bao lâu nữa thi": Lộ trình tính ngày thi từ ngày này, không trôi theo ngày mở app */ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* bỏ qua */ } };
  /* Lần đầu: lấy mục tiêu, ngày thi đã có ở Hồ sơ (A.targetField, examDate); chọn lại ở đây thì ghi ngược về Hồ sơ, không giữ bộ thứ hai */
  /* Đầu ra gần nhất đang bán: học viên đặt C1 ở Hồ sơ mà kỳ thi chỉ bán tới B2 thì chọn sẵn B2 */
  const fit = (ex, v) => { const L = A.goalGoals(G(), A.goalData(), ex).map((x) => String(x[0])); return L.includes(String(v)) ? String(v) : String(v) === 'A2' ? L[0] : L[L.length - 1] || String(v); };
  const mineOf = (ex) => { const t = A.targetField(ex); return t.mine ? fit(ex, t.mine) : ''; }; /* đích đã đặt của kỳ thi, '' thì để app tự chọn */
  /* Tốc độ học viên chọn chỉ đúng cho đúng kỳ thi, mức cần đạt, trình độ lúc chọn: đổi một trong ba thì về Bình thường và hỏi lại, vì khóa Nhanh, Cấp tốc của mỗi chặng đòi đầu vào khác nhau */
  const paceSig = (S) => [S.exam, S.gOut && S.goal === S.gOut ? S.gw : S.goal, S.nowMode === 'test' && S.tested ? S.tested : S.now].join('|');
  const paceOf = (S) => (S.paceFor === paceSig(S) ? S.pace : 'mid');
  const paceTx = (R, id) => { const g = G(), o = (g.paceOptions || []).find((x) => x[0] === id) || [id, id, ''], p = (R.speeds || []).find((x) => x.id === id) || {}, need = (g.paceNeed || {})[p.cid] || '', V = { ten: String(o[1]).toLowerCase(), buoi: p.sessions, tuan: p.weeks, tong: p.total, hocphi: p.fee ? A.money(p.fee) : 'được tư vấn', dauvao: need }, sub2 = [p.why, id === 'rush' && !p.cls ? '{buoi} bài học' : ''].filter(Boolean); /* Cấp tốc tự học trên app: không nói có lớp, có giáo viên */
    return { id, name: o[1], need, V, sub: fill((sub2.length > 1 || (id === 'rush' && !p.cls) ? sub2 : sub2.concat(o[2] || [])).join('. '), V), why: p.why || '', needLine: need ? fill((g.text || {}).paceNeedLine || 'Cần {dauvao}', V) : '' }; };
  const paceList = (R) => (R && R.ok && (R.speeds || []).length > 1 ? R.speeds.map((p) => paceTx(R, p.id)) : []);
  /* 3 thẻ tốc độ ở phần kết quả (anh chọn 23/12/2026), dùng chung với màn khách (guest.js). Tốc độ chặng này chưa có chương trình thì thẻ mờ, không bấm được; chặng chỉ có một tốc độ thì không hiện thẻ nào */
  const paceBox = (S, R, q) => { const L = R.paceLegs ? [paceTx(R, 'mid')] : paceList(R); if (!L.length) return ''; const g = G(), X = g.text || {}, HE = A.goalHead(R, g, A.goalSoon(R)), SAY = A.goalSay(R, g), ask = paceAsk(S, R), on = ask ? String(S.pAsk).split('@')[0] : R.pace;
    return `<div class="gl-paces"><h3 id="gl-pt">${esc(X.paceT || 'Chọn tốc độ học')}</h3><div role="radiogroup" aria-labelledby="gl-pt">${(g.paceOptions || []).map((o) => { const p = L.find((x) => x.id === o[0]), t = HE.pace(o[0]);
      return `<button type="button" role="radio" ${q}="pace" data-gv="${esc(o[0])}" aria-checked="${on === o[0]}"${p ? '' : ' disabled'}>${SAY.rec === o[0] ? `<em class="gl-prec">${esc(X.advTag || 'App gợi ý')}</em>` : ''}<span class="gl-ph"><b>${esc(o[1])}</b>${t[0] ? `<i class="tag t-${t[1]} gl-pf">${esc(t[0])}</i>` : ''}</span><small>${esc(p ? p.sub : (g.paceWhy || {})[o[0]] || '')}</small>${((t) => (t ? `<small class="gl-per">${esc(t)}</small>` : ''))(HE.per(o[0]))}${p && p.needLine ? `<small class="gl-need">${esc(p.needLine)}</small>` : ''}</button>`; }).join('')}</div>${ask}${((t) => (t && t !== HE.line ? `<p class="gl-hint gl-recw">${esc(t)}</p>` : ''))(SAY.recWhy ? SAY.recBelow : SAY.note)}${A.curCmp(R.speeds[0].cid)}</div>`; };
  /* Hỏi lại "đã có điểm chưa" ngay dưới các thẻ: bài kiểm tra ngắn của app không đo được Nghe, Nói, Viết nên học viên tự trả lời */
  const paceAsk = (S, R, cls) => { const id = String(S.pAsk || '').split('@'); if (!id[0] || id[1] !== paceSig(S)) return ''; const L = paceList(R), p = L.find((x) => x.id === id[0]), X = G().text || {}; if (!p || !p.need) return '';
    const V = Object.assign({ thuong: String((L.find((x) => x.id === 'mid') || {}).name || 'Bình thường') }, p.V);
    return `<div class="${cls || 'gl-alt'} gl-pask" role="group" aria-label="${esc(X.paceAskT || '')}"><p><b>${esc(X.paceAskT || 'Bạn đã có điểm đủ mức này chưa?')}</b> ${esc(fill(X.paceAsk || '', V))}</p><div class="gl-paskb"><button type="button" class="btn btn-sm b-r" data-gpok="${esc(p.id)}">${esc(X.paceYes || 'Mình đủ điểm')}</button><button type="button" class="btn btn-sm b-o" data-gpok="mid">${esc(fill(X.paceNo || 'Chưa có điểm, học {thuong}', V))}</button></div></div>`; };
  const paceSet = (S, id) => { S.pace = id; S.paceFor = paceSig(S); S.pAsk = ''; S.tk = Object.assign({}, S.tk, { pace: 1 }); S.picks = null; S.mmode = ''; S.plan = null; };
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
  /* Đã có khóa: bấm thử các câu chỉ là xem, mục tiêu thật chỉ đổi khi bấm Nhận lộ trình này hoặc mua, gia hạn (anh 23/12/2026) */
  const toProfile = (S, q) => { const st = A.store.get(), pf = st.profile || (st.profile = {}), all = q === 'buy'; if (!all && A.COURSES.some((c) => c && c.owned)) return;
    const had = (pf.goals || {})[S.exam], keep = all && had && had.by === 'self' && fit(S.exam, had.v) !== String(had.v); /* đích tự đặt cao hơn mức đang bán: mua chặng đầu không hạ đích */
    if ((q === 'goal' || all) && S.exam && S.goal && !keep) (pf.goals = pf.goals || {})[S.exam] = { v: String(S.goal), by: 'ask' };
    if ((q === 'exam' || q === 'goal' || all) && S.exam && !A.COURSES.some((c) => c && c.owned)) { st.gExam = S.exam; st.gExPick = 1; } /* chưa mua gì: Trang chủ, Luyện tập, Tiến độ mở theo kỳ thi vừa chọn */
    if ((q === 'hpd' || all) && +S.hpd > 0) st.plan = Object.assign(st.plan || {}, { mins: Math.round(+S.hpd * 60) });
    if ((q === 'date' || all) && S.whenMode === 'date' && S.date) pf.examDate = S.date;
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
  const exams = () => A.goalExams(G(), A.goalData());

  /* Nút chọn: role=radio, giống bố cục lựa chọn trong app (nền nhạt khi chọn, không viền màu) */
  /* Chọn một giá trị (kỳ thi, đầu ra, trình độ, nhịp, cách học): thẻ trong lưới đều, cùng hàng cao bằng nhau (anh 22/12/2026: "UI UX khoa học và thống nhất").
     Số cột = số lựa chọn (tối đa 3); điện thoại: thẻ có dòng phụ xếp một cột. Lựa chọn chưa dùng được ghi lý do ngay trong thẻ (why), không để dòng chữ lơ lửng bên dưới.
     Cách trả lời một câu (Tự chọn / Làm bài kiểm tra, Chọn khoảng / Có ngày thi) dùng .sh-seg (seg) */
  const opts = (q, list, cur, dis, why, n) => { const sub = list.some((x) => x[2]) || !!why; return `<div class="gl-opts gl-cards${sub ? ' sub' : n ? ' gl-moc' : ''}" role="radiogroup" style="--n:${n || (sub ? (list.length === 4 ? 2 : Math.min(3, list.length)) : Math.min(5, list.length))}">${list.map(([v, t, s2, tag]) => { const off = dis && dis(v), w = off && why ? why(v) : ''; return `<button type="button" role="radio" data-gq="${q}" data-gv="${esc(String(v))}" aria-checked="${String(cur) === String(v)}"${off ? ' disabled' : ''}>${esc(t)}${tag ? ` <i class="sh-best">${esc(tag)}</i>` : ''}${w || s2 ? `<small>${esc(w || s2)}</small>` : ''}</button>`; }).join('')}</div>`; };
  const seg = (q, list, cur) => `<div class="sh-seg" role="radiogroup">${list.map(([v, t]) => `<button type="button" role="radio" data-gq="${q}" data-gv="${esc(v)}" aria-checked="${cur === v}">${esc(t)}</button>`).join('')}</div>`;
  /* Thanh trượt theo mốc (anh 22/12/2026: kéo đỡ chán hơn bấm chọn). Thanh chạy theo chỉ số mốc (0..n-1), không theo giá trị, để các mốc cách đều.
     Kéo thì chữ đổi ngay (sự kiện input, bên dưới), thả tay thì tính lại (change). marks: [giá trị, nhãn ngắn] hiện dưới thanh; rec: mốc app khuyến nghị */
  const near = (stops, v) => stops.reduce((b, x, i) => (Math.abs(x - v) < Math.abs(stops[b] - v) ? i : b), 0);
  const posOf = (stops, v) => { const n = stops.length - 1; if (!n) return 0; if (v <= stops[0]) return 0; if (v >= stops[n]) return 100;
    const i = stops.findIndex((x) => x >= v); return ((i - 1) + (v - stops[i - 1]) / (stops[i] - stops[i - 1])) / n * 100; };
  const slider = (q, stops, cur, fmt, label, marks, rec) => { const n = stops.length - 1, i = near(stops, cur), pc = n ? i / n * 100 : 0, over = rec != null && rec > stops[n];
    return `<div class="gl-sl"><div class="gl-slh"><output class="gl-slv" for="gl-r-${q}" id="gl-o-${q}">${esc(fmt(stops[i]))}</output>${rec != null ? `<small class="gl-recl">${over ? `Cần hơn ${esc(fmt(stops[n]))}` : `<i></i>App gợi ý ${esc(fmt(Math.round(rec * 4) / 4))}`}</small>` : ''}</div>
      <div class="gl-track"><input type="range" class="gl-range" id="gl-r-${q}" min="0" max="${n}" step="1" value="${i}" data-gr="${q}" data-stops="${stops.join(',')}" aria-label="${esc(label)}" aria-valuetext="${esc(fmt(stops[i]))}" style="--p:${pc}%">
      ${rec != null && !over ? `<i class="gl-recm" style="left:calc(13px + (100% - 26px) * ${posOf(stops, rec) / 100})"></i>` : ''}</div>
      <div class="gl-ticks" aria-hidden="true">${marks.map(([v, t]) => { const x = posOf(stops, v); return `<span class="${x <= 0 ? 'l' : x >= 100 ? 'r' : ''}" style="left:${x}%">${esc(t)}</span>`; }).join('')}</div></div>`; };
  const hm = (h) => { const m = Math.round(h * 60); return m < 60 ? m + ' phút' : Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + (m % 60) + ' phút' : ''); }; /* 2.25 → 2 giờ 15 phút */
  let mEx = '', mGoal = ''; /* kỳ thi, đầu ra đang tính: để chữ của thanh số tháng hiện giá ngay khi kéo */
  const moPr = (m) => { const Q = A.goalMonthPrice(G(), m, mEx, mGoal), eb = A.earlyBundle ? A.earlyBundle({ mo: m, price: Q.price, camp: Q.camp }) : null; return eb != null ? eb : Q.price; };
  const fmtM = (m) => { return m + ' tháng · ' + A.money(moPr(m)); };
  const fmtOf = { months: fmtM };
  A.glSlider = slider; A.glFmt = fmtOf; /* thanh trượt dùng chung: popup Mua thêm (account.js) chọn số tháng */
  /* Kéo: đổi chữ và phần tô của thanh ngay, chưa vẽ lại trang */
  document.addEventListener('input', (e) => { const t = e.target; if (!t || !t.dataset || !t.dataset.gr) return;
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
  /* Câu sai của bài kiểm tra trình độ: xem lại câu đã chọn và đáp án đúng; dùng chung với Tư vấn của khách (guest.js) */
  A.gtWrong = (QS, ans) => { const W = QS.map((q, i) => ({ q, i, a: ans[i] })).filter((x) => x.a != null && +x.a !== +x.q.a); return W.length ? `<details class="gt-wrong"><summary>${esc(A.uiTx('gtWrong', { n: W.length }))}</summary><ol>${W.map((x) => `<li value="${x.i + 1}"><p>${esc(x.q.q)}</p><p class="muted">${esc(A.uiTx('gtPicked'))} <s>${esc(x.q.o[x.a])}</s></p><p>${esc(A.uiTx('gtRight'))} <b>${esc(x.q.o[x.q.a])}</b></p></li>`).join('')}</ol></details>` : ''; };
  const ptHtml = (v, page) => {
    const T = G().test || {}, QS = ptQs(v), n = Object.keys(v.ans).length, SS = ptSets(v.ex), nS = SS.length, own = String(ptSet(v).exam || '').toUpperCase() === String(v.ex).toUpperCase();
    if (v.done) { const L = ptLevel(v); return `<div class="gl-tres"><span class="tag t-grn">${icon.check(13)} Đúng ${ptScore(v)}/${QS.length} câu</span><h3>${esc(fill(T.resTitle || 'Bạn nên bắt đầu từ mức {muc}', { muc: L[1] }))}</h3><p class="muted">${esc(T.resNote || 'App ước tính từ bài ngắn về ngữ pháp, từ vựng và đọc, chưa có phần nghe, nói, viết. Nếu muốn chắc hơn, bạn làm một đề Thi thử đủ 4 kỹ năng nhé.')}</p>${A.gtWrong(QS, v.ans)}<div class="gl-acts"><button type="button" class="btn b-r" data-gtuse="${esc(L[0])}">${esc(T.useBtn || 'Dùng kết quả này')}</button>${nS > 1 ? `<button type="button" class="btn b-o" data-gtredo>${esc(T.redoBtn || 'Làm đề khác')}</button>` : `<button type="button" class="btn b-o" data-gtredo>${esc(T.redoOne || 'Làm lại')}</button>`}</div></div>`; }
    return `<p class="${page ? 'gl-intro' : 'muted gl-tintro'}">${esc(fill(T.intro, { n: QS.length, phut: T.minutes || 5 }))}${nS > 1 && own ? ` <span class="tag t-gray">${esc(fill(T.setTag || 'Đề {so}/{tong}', { so: SS.findIndex((x) => x.id === v.set) + 1, tong: nS }))}</span>` : ''}</p>
      <ol class="gl-tq${page ? '' : ' in'}">${QS.map((q, i) => `<li class="${page ? 'card pad' : 'gl-tqi'}"><p><b>${i + 1}.</b> ${esc(q.q)}</p><div class="gl-opts" role="radiogroup" aria-label="Câu ${i + 1}">${q.o.map((o, j) => `<button type="button" role="radio" data-gt="${i}" data-gtv="${j}" aria-checked="${v.ans[i] === j}">${esc(o)}</button>`).join('')}</div></li>`).join('')}</ol>
      <div class="gl-tbar${page ? ' card pad' : ''}"><span>Đã làm ${n}/${QS.length} câu</span>${page ? '' : `<span class="vh" aria-live="polite">Đã làm ${n}/${QS.length} câu</span>`}<button type="button" class="btn ${n < QS.length ? 'b-o' : 'b-r'}" data-gtdone${n < QS.length ? ' disabled' : ''}>${esc(T.doneBtn || 'Xem kết quả')}</button></div>`;
  };
  /* Bấm trong bài: trả true khi đã xử lý (vẽ lại) */
  const ptClick = (b, v) => {
    if (b.dataset.gt != null) { v.ans[b.dataset.gt] = +b.dataset.gtv; ptSave(v); return true; }
    /* Bài ngắn lại (kết quả) hoặc đổi đề: kéo phần bài đang hiện (khung phải hay dưới câu 3) vào tầm mắt, không để màn hình trống */
    const see = () => setTimeout(() => { const x = [...document.querySelectorAll('.gl-tres, .gl-tq')].find((e) => e.offsetParent); if (x && x.getBoundingClientRect().top < 70) x.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 30);
    if (b.hasAttribute('data-gtdone')) { v.done = true; ptSave(v); see(); return true; }
    if (b.hasAttribute('data-gtredo')) { Object.assign(v, ptNew(v.ex, v.set)); see(); return true; }
    return false;
  };

  /* Chỉ hiện kết quả khi học viên đã nói mức cần đạt và trình độ hiện tại (anh 22/12/2026: "vừa vô lại thấy 7 tuần"; docs/10 mục 50). Khóa đã mua thì biết sẵn mức cần đạt */
  const knowGoal = (S, R) => !!(S.tk.goal || A.COURSES.some((c) => c && c.owned && c.exam === R.exam) || A.goalGoals(G(), A.goalData(), R.exam).length < 2);
  const knowNow = (S, R) => !!(S.tk.now || (S.nowMode === 'test' && S.tested) || (A.startOf && A.startOf(R.exam)));


  /* Bài kiểm tra trình độ: thẻ thấy rõ ngay dưới các mức, như màn khách (anh nhắc 23/12/2026: form mới không được mất bài kiểm tra nhanh). Bấm là làm tại chỗ, xong tự điền trình độ */
  const testCard = (t, d) => `<button type="button" class="gx-test gl-testc" data-gq="nowMode" data-gv="test"><span class="gx-test-ic">${icon.test(20)}</span><span><b>${esc(t)}</b><small>${esc(d)}</small></span>${icon.next(18)}</button>`;

  function questions(S, R, more) {
    const g = G(), Q = g.q || {}, H = g.hint || {}, D = A.goalData(), ex = R.exam;
    const LD = A.goalLadder(g, D, ex), GL = A.goalGoals(g, D, ex), rk = (x) => LD.findIndex((l) => l[0] === x);
    const T = g.test || {};
    const nowBlock = S.nowMode === 'test'
      ? (S.tOpen || !S.tested ? `<span class="muted gl-tside">${esc(T.sideNote || 'Bạn làm bài ở khung bên phải, làm xong là có gợi ý ngay.')}</span>${S.tested ? `<button type="button" class="btn btn-sm b-o gl-tkeep" data-gtkeep>${esc(T.keepBtn || 'Giữ kết quả cũ')}</button>` : ''}<div class="gl-tin">${ptHtml(ptCur(ex))}</div>`
        : `<div class="gl-test"><span class="tag t-grn">${icon.check(13)} Kết quả: ${esc((LD.find((l) => l[0] === S.tested) || [, S.tested])[1])}</span><button type="button" class="btn btn-sm b-o" data-gtagain>${esc(T.againBtn || 'Làm lại bài kiểm tra')}</button></div>`)
      : opts('now', LD.filter((l) => !knowGoal(S, R) || rk(R.goal) < 0 || rk(l[0]) < rk(R.goal) || (knowNow(S, R) && l[0] === R.now)).map((l) => [l[0], l[1]]) /* mức bằng hay cao hơn đầu ra thì không chào, như web */, knowNow(S, R) ? R.now : '') + (ptOk(ex) ? testCard(S.tested ? T.redoBtn || 'Làm đề khác' : T.cardT || 'Chưa chắc trình độ?', fill(T.cardS || '', { n: ptQs(ptCur(ex)).length, phut: T.minutes || 5 })) : '') + (ptOk(ex) && H.now ? `<small class="gl-hint">${esc(H.now)}</small>` : '');
    /* Nút mốc (anh chọn 23/12/2026). Giá trị cũ, hoặc mốc chọn từ trước nay còn ít tuần hơn, không trùng mốc nào thì hiện thêm một nút cho đúng số đang tính */
    const plus = (L, v) => (v > 0 && !L.includes(v) ? L.concat(v) : L).sort((a, b) => a - b), WW = plus((g.whenWeeks || [4, 8, 13, 26]).map(Number).filter((x) => x > 0), S.whenMode === 'range' ? +S.when : 0), HH = plus((g.hpdOptions || [0.5, 1, 1.5, 2, 3]).map(Number).filter((x) => x > 0 && x <= (+g.mHpdCap > 0 ? +g.mHpdCap : 3)), +S.hpd); /* không cho chọn quá trần giờ/ngày (mHpdCap) */
    const whenBlock = opts('whenPick', WW.map((w) => [w, A.goalWhenTx(w)]).concat([['date', g.whenDate || 'Chọn ngày'], ['none', g.whenNone || 'Chưa có lịch']]), S.whenMode === 'range' ? +S.when : S.whenMode, null, null, 3)
      + (S.whenMode === 'date' ? `<input type="date" class="gl-date" id="gl-date" value="${esc(S.date || '')}" min="${ymd(today0())}" aria-label="Ngày thi"><small class="gl-hint">${S.date ? (weeksOf(S) < 0 ? 'Ngày này đã qua, bạn chọn lại ngày thi sắp tới nhé.' : `Còn khoảng ${weeksOf(S)} tuần tới ngày thi.`) : 'Chọn ngày thi bạn đã đăng ký.'}</small>`
        : S.whenMode === 'none' ? `<small class="gl-hint">App tính theo số giờ bạn chọn và để dành sẵn thời gian ôn. Khi có ngày thi, bạn quay lại chọn để app tính sát hơn.</small>` : H.when ? `<small class="gl-hint">${esc(H.when)}</small>` : '');
    const rows = [
      [Q.exam, (exams().length > 1 ? opts('exam', exams().map((e) => [e, e]), ex) : `<b>${esc(ex)}</b>`) + (A.afiNote ? A.afiNote(ex) : '')],
      [Q.goal, opts('goal', GL.map((x) => [x[0], x[0], x[1]]), knowGoal(S, R) ? R.goal : '', (v) => rk(v) >= 0 && rk(v) <= rk(R.now))],
      [Q.now, `<div class="gl-pick">${ptOk(ex) && S.nowMode === 'test' ? seg('nowMode', [['self', 'Tự chọn'], ['test', 'Làm bài kiểm tra']], S.nowMode) : ''}${nowBlock}</div>`],
      [Q.when, `<div class="gl-pick">${whenBlock}</div>`],
      [Q.hpd, opts('hpd', HH.map((h) => [h, A.goalHpdTx(h)]), +S.hpd, null, null, 5) + (H.hpd ? `<small class="gl-hint">${esc(fill(H.hpd, { ngay: R.days }))}</small>` : '')],
      ...(R.cls ? [] /* lớp đã có giáo viên, không hỏi cách học */ : [[Q.focus, opts('focus', (g.focusOptions || []).filter((o) => o[0] !== 'class'), R.focus)]])
    ].concat(more || []);
    return rows.map(([t, b, tip], i) => `<div class="gl-q"><h3><span>${i + 1}</span>${esc(t || '')}${tip || ''}</h3>${b}</div>`).join('');
  }

  function road(R) {
    const RW = R.cls ? R.weeks : R.ownW || R.weeks; /* cùng số tuần với câu "xong sau khoảng" */
    const span = Math.max(RW, R.W || 0) || 1, segs = [];
    const selfAll = R.courses.reduce((s, c) => s + (c.cls ? 0 : c.sessions - (c.doneN || 0)), 0) || 1, appW = RW * (R.appH / Math.max(1, R.appH + R.mockH));
    R.courses.forEach((c) => segs.push({ w: c.cls ? Math.ceil(c.sessions / R.perWeek) : appW * (c.sessions - (c.doneN || 0)) / selfAll, cls: c.cls ? 'gv' : 'app', t: stg(c.id, c.id === (R.courses[0] || {}).id ? R.nowFrom : ''), d: (c.doneN ? 'còn ' + (c.sessions - c.doneN) : c.sessions) + (c.cls ? ' buổi' : ' bài') + (c.cls ? '' : c.owned ? ' · đã có' : c.content ? '' : ' · sắp mở') }));
    if (R.mocks > 0) segs.push({ w: Math.max(0.3, RW - segs.reduce((s, x) => s + x.w, 0)), cls: 'de', t: 'Luyện đề', d: R.mocks + ' đề' }); /* kỳ thi chưa có đề thi thử (GOAL.noMock, vd TOEIC) thì không hứa luyện đề */
    if (R.W > RW) segs.push({ w: R.W - RW, cls: 'free', t: 'Ôn', d: 'dự phòng' });
    const pct = (w) => (w / span * 100).toFixed(2) + '%';
    const examAt = R.W ? (R.W / span > 0.8 ? 'right:0' : `left:${pct(R.W)};transform:translateX(-50%)`) : 'right:0';
    return `<div class="gl-road">${segs.map((x) => `<div class="gl-s-${x.cls}" style="flex:0 0 calc(${pct(x.w)} - 3px)" title="${esc(x.t + ': ' + x.d)}">${x.w / span > 0.18 ? `<b>${esc(x.t)}</b><small>${esc(x.d)}</small>` : ''}</div>`).join('')}${R.W ? `<i class="gl-pin" style="left:calc(${pct(R.W)} - 1px)"></i>` : ''}</div>
      <div class="gl-axis"><span>Hôm nay</span><span class="gl-end${R.W ? ' gl-ex' : ''}" style="${examAt}">${R.W ? 'Thi · tuần ' + R.W : 'Xong · tuần ' + RW}</span></div>`;
  }

  function result(S, R) {
    const g = G(), X = g.text || {}, SAY = A.goalSay(R, g), HE = A.goalHead(R, g, A.goalSoon(R));
    /* Bạn muốn thêm gì không (anh 23/12/2026): cùng thành phần, tên, dòng lợi ích và giá với popup Gia hạn, tab Mentor (A.showShop). Tích vào mới tính tiền, bỏ tích được; các gói Mentor chỉ chọn một.
       Đổi thanh Theo ngày / Theo tuần / Theo tháng chỉ là xem, không tự đổi gói: gói đang chọn ở thẻ bên kia thì ghi ngay trên thanh. Thứ tự cố định theo admin (GOAL.addons) */
    const ORD = (G().addons || []).map((x) => x.id), AD = R.addons.filter((a) => !a.soon).sort((x, y) => ORD.indexOf(x.id) - ORD.indexOf(y.id));
    const MT = AD.filter((a) => a.mode), mOn = MT.find((a) => a.on), MD = A.mentorModes().filter((m) => MT.some((a) => a.mode === m[0])), md = MD.some((m) => m[0] === S.mmode) ? S.mmode : mOn ? mOn.mode : (MD[0] || [''])[0];
    const prA = (a) => (a.up ? `${A.money(a.price)}<small>lên ${esc(A.planName((A.APP_PLANS || []).find((p) => p.id === a.up), R.exam))}</small>` : a.consult ? 'Được tư vấn' : A.money(a.price));
    const adRow = (a) => { const m = a.mid && A.mentorPk(a.mid), sub = esc(m ? m.sub : a.desc);
      return `<label class="sh-opt gl-add${a.on ? ' on' : ''}"><input type="checkbox" data-gadd="${esc(a.id)}"${a.on ? ' checked' : ''}><span class="sh-tx"><b>${esc(m ? m.name : a.name)}${A.tamMark(m)}</b><small>${sub}</small></span>
        <span class="sh-price">${prA(a)}${a.gain > 0 && (oddsOf(R) || {}).mode === 'pct' ? `<small class="gl-gain">+${a.gain}%</small>` : ''}</span></label>${m ? A.mentorSlider(a.mode, a.qty, 'gmq') : ''}`; };
    const segA = MD.length > 1 ? A.mentorSeg(md, 'data-gmode', 'gl-add-seg', mOn ? mOn.mode : '', X.addOn) : '', mdA = AD.find((a) => a.mode === md);
    const addons = !AD.length ? '' : `
      ${segA}<div class="sh-list gl-adds" data-ga="${esc((mdA || {}).id || '')}">${AD.filter((a) => !a.mode || a.mode === md).map(adRow).join('')}</div>`;
    /* Nút "Theo gợi ý tối ưu" (anh 22/12/2026): một lần bấm chọn phần thêm theo cách học (GOAL.auto, autoTo) và số tháng nên mua (needMonths); có Hoàn tác. Chỉnh tay thì nút hiện lại */
    const P = R.plan || {}; mEx = R.exam; mGoal = R.goal;
    const optRow = R.own ? `<button type="button" class="btn btn-sm b-o" data-gbest>${icon.sparkle ? icon.sparkle(14) + ' ' : ''}${esc(X.optBtn || 'Theo gợi ý tối ưu')}</button>`
      : `<span class="gl-opton">${icon.check(14)} ${esc(X.optOn || 'Đang theo gợi ý tối ưu')}</span>${S.undo ? ` <button type="button" class="b-link" data-gundo>${esc(X.optUndo || 'Hoàn tác')}</button>` : ''}`;
    const st1 = (c) => stg(c.id, c.id === (R.courses[0] || {}).id ? R.nowFrom : ''), soonCourses = R.courses.filter((c) => !c.content).map(st1), ownC = R.courses.filter((c) => c.owned).map(st1);
    const MX = R.plans.length, MS = Array.from({ length: MX }, (_, i) => i + 1);
    const planBox = R.byMonth && !R.cls
      ? `${ownC.length ? `<p class="gl-note" style="margin:0 0 8px">Bạn đã có phần lộ trình ${esc(ownC.join(', '))}. Khi mua gói tháng, bạn học được mọi đầu ra và số tháng mới được cộng vào thời hạn đang có.</p>` : ''}
        ${slider('months', MS, P.months || R.needMonths, fmtM, 'Số tháng học', MS.filter((m) => m === 1 || m === MX || String(G().mMarks || '1, 3, 6, 12').split(',').map((x) => +x).includes(m)).map((m) => [m, m === MX ? m + ' tháng' : String(m)]), R.sugMonths)}
        <p class="gl-note">${esc(A.moFit(P.months || R.needMonths, A.moNeedOf(R)) || A.moTier())}${P.early && A.early() ? ` <b>${esc(A.early().label)}: giảm thêm ${A.early().moPct}% (${esc(A.money(P.pre))} còn ${esc(A.money(P.price))}).</b>` : ''}</p>${A.campLine(P.months || R.needMonths, R.exam, moPr, 'months', R.goal, false, R.needMonths)}`
      : R.cls
      ? `<div class="sh-list"><div class="sh-opt on"><span class="sh-tx"><b>${esc((A.UI_TEXT || {}).gfClsT || 'Lớp cấp tốc')} ${esc(lvl(R.cls.cid))}</b><small>${R.courses[0].sessions} buổi trực tuyến có giáo viên, ${R.perWeek} buổi mỗi tuần, tự học thêm ${R.cls.selfMin} phút mỗi ngày</small></span><span class="sh-price">${R.cls.fee ? A.money(R.cls.fee) : 'Được tư vấn'}</span></div></div>`
      : R.done ? `<p class="gl-note">${esc(X.doneT || 'Bạn đã học hết các bài của chặng này')}, không cần mua thêm.</p>`
      : !R.plans.length ? `<p class="gl-note">Bạn đã có đủ phần lộ trình ${esc(ownC.join(', '))} nên không cần mua thêm. Nếu muốn học xong sớm hơn, bạn chọn thêm cách ở phía trên.</p>`
      : `${ownC.length ? `<p class="gl-note" style="margin:0 0 8px">Đã có phần lộ trình ${esc(ownC.join(', '))} nên app không tính tiền phần này.</p>` : ''}<div class="sh-list">${R.plans.map((p) => `<label class="sh-opt${P.id === p.id ? ' on' : ''}"><input type="radio" name="gl-plan" data-gplan="${esc(p.id)}"${P.id === p.id ? ' checked' : ''}><span class="sh-tx"><b>${esc(p.bundle ? A.planName((A.APP_PLANS || []).find((x) => x.id === p.id), R.exam) : (p.n > 1 ? p.n + ' khóa lẻ ' : 'Khóa lẻ ') + p.months + ' tháng')}${p.id === R.suggestedPlan ? ' <i class="sh-best">App gợi ý</i>' : ''}</b><small>${p.bundle ? `Cả lộ trình ${esc(R.exam)}, hạn chung ${p.months} tháng` : `${p.n > 1 ? 'Mỗi khóa hạn riêng ' : 'Hạn '}${p.months} tháng`}</small></span><span class="sh-price">${A.money(p.price)}</span></label>`).join('')}</div>`;
    const more = [[R.cls ? X.classFee || 'Học phí lớp' : X.planTitle || 'Bạn học mấy tháng?', `${planBox}<div class="gl-optrow">${optRow}</div>`]].concat(addons ? [[X.addTitle || 'Bạn muốn thêm gì không?', addons, A.addonTipBtn ? A.addonTipBtn(R.exam) : '']] : []); /* hai câu chọn cuối nằm ở cột câu hỏi, cột kết quả chỉ để xem */
    const alt = R.speeds.length < 2 && !R.paceLegs && SAY.note && SAY.note !== HE.line ? `<div class="gl-alt"><p>${esc(SAY.note)}</p></div>` : ''; /* có thẻ tốc độ: câu này đã nằm dưới thẻ */
    const buyTxt = R.cls ? 'Đăng ký lớp' : R.own ? 'Mua theo lựa chọn của tôi' : 'Mua theo gợi ý';
    const canBuy = R.cls || R.cart.items.length || R.cart.mentor || R.cart.grade;
    /* Người đã mua: thời gian còn lại so với lộ trình này (goal-left.js). Đủ hạn thì nút chính là nhận lộ trình, thiếu thì gia hạn, vẫn cho học luôn */
    const GL = A.goalLeft ? A.goalLeft(R) : null, LT = A.goalLeftTx, mine = GL && GL.st !== 'khac';
    const acc = (cls, k) => `<button type="button" class="btn ${cls}" data-gaccept>${esc(LT(k))}</button>`;
    const glBuy = !GL ? '' : GL.st === 'khac' ? esc(LT('buy', { kythi: R.exam })) : GL.st === 'du' ? esc(LT('extra')) : esc(LT('renew', { thang: P.months || GL.thang }));
    const glBox = !GL ? '' : `<div class="gl-left ${{ du: 'ok', thieu: 'low', het: 'low', khac: '' }[GL.tre && GL.st !== 'het' ? 'khac' : GL.st]}" role="status">${icon.clock(18)}<div><p>${esc(GL.cau)}</p>${GL.nhanh ? `<p class="gl-lf">${esc(GL.nhanh)} <button type="button" class="btn b-link" data-gq="hpd" data-gv="${GL.gio}">${esc(LT('nhanhBtn', { gio: A.goalHm(GL.gio) }))}</button></p>` : ''}</div></div>`;
    if (R.done) return { more, html: `<div class="gl-verdict"><h2>${esc(X.doneT || 'Bạn đã học hết các bài của chặng này')}</h2></div><p class="gl-why">${esc(X.doneS || 'Bạn có thể làm lại các câu sai, hoặc chọn mức cao hơn ở câu 2.')}</p><div class="gl-sec gl-buy">${R.totalPrice ? `<div class="gl-total"><div><b>${A.money(R.totalPrice)}</b><span>tổng tiền</span></div></div>` : ''}<div class="gl-acts">${canBuy ? `<button type="button" class="btn b-r" data-gbuy>${esc(buyTxt)}</button>` : ''}<a class="btn ${canBuy ? 'b-o' : 'b-r'}" href="#/luyen-tap">${esc(X.doneBtn2 || 'Vào Luyện tập')}</a></div></div>` };
    return { more, html: `<div class="gl-verdict"><h2>${esc(HE.big)}</h2>${R.speeds.length < 2 && !R.paceLegs && HE.tag ? `<span class="tag t-${HE.tone}">${esc(HE.tag)}</span>` : ''}</div>
      <p class="gl-sub">${esc(HE.sub)}</p><p class="gl-why">${esc([HE.say, HE.line].filter(Boolean).join(' '))}</p>${SAY.minH ? `<button type="button" class="btn btn-sm b-o gl-minb" data-gq="hpd" data-gv="${SAY.minH}">${esc(SAY.minBtn)}</button>` : (HE.fit === 'late' || SAY.note) && R.W ? `<button type="button" class="btn btn-sm b-o gl-minb" data-gq="whenPick" data-gv="date">${esc(X.whenBtn || 'Chọn lại ngày thi')}</button>` : ''}${HE.open ? `<p class="gl-hint gl-open">${esc(HE.open)}</p>` : ''}
      ${glBox}<p class="gl-fix">${icon.book(18)}<span>${esc(SAY.hours)}</span></p>${alt}
      ${paceBox(S, R, 'data-gq')}
      ${oddsBox(R)}
      <div class="gl-sec gl-buy">
        ${mine && !canBuy ? '' : `<div class="gl-total"><div><b>${R.totalPrice ? A.money(R.totalPrice) : R.cls ? 'Được tư vấn' : '0đ'}</b><span>${R.soonOn.length ? 'chưa gồm phần sắp có' : !R.totalPrice && ownC.length ? 'đã có khóa' : 'tổng tiền'}</span></div>${!R.cls && P.months ? `<div><b>${P.months} tháng</b><span>${esc(X.buyMo || 'thời hạn học')}</span></div>` : ''}</div>`}
        <div class="gl-acts">${mine ? (GL.st === 'du' ? acc('b-r', 'accept') : '') + (canBuy ? `<button type="button" class="btn ${GL.st === 'du' || (GL.tre && GL.st === 'thieu') ? 'b-o' : 'b-r'}" data-gbuy>${glBuy}</button>` : '') + (GL.st === 'thieu' ? acc('b-o', 'acceptLow') : '') : canBuy ? `<button type="button" class="btn b-r" data-gbuy>${GL ? glBuy : esc(buyTxt)}</button>` : `<a class="btn b-r" href="#/khoa-hoc/${esc(R.courses[0].id)}">Vào học</a>`}${A.consultOn() ? `<button type="button" class="btn b-o" data-gconsult>${A.consultZalo() ? icon.zalo(16) + ' ' + esc(A.consultCfg().zaloBtn || 'Nhắn Zalo tư vấn') : esc(A.consultCfg().title || 'Hỏi tư vấn trước')}</button>` : ''}</div>
        ${R.renew && !R.byMonth ? `<p class="gl-note">${esc(fill(X.renewNote || 'Chặng {chang} của bạn còn {ngay} ngày, chưa đủ để học hết, nên app tính thêm thời gian cho chặng này.', { chang: stgs(R.renew), ngay: R.renew.map((c) => c.left).join(', ') }))}</p>` : ''}
        ${R.planShort && !R.byMonth ? `<p class="gl-note">Lộ trình của bạn dài hơn gói này khoảng ${R.planShort} tháng, nên khi gần hết hạn, bạn sẽ cần gia hạn thêm.</p>` : ''} <!-- gói tháng: câu A.moFit dưới thanh trượt đã nói thiếu / dư, không lặp -->
        ${soonCourses.length && !R.cls ? `<p class="gl-note">Phần ${esc([...new Set(soonCourses)].join(', '))} đang được mở dần theo lịch. Bạn vẫn mua trước và học được những bài đã mở.</p>` : ''}</div>
      <div class="gl-sec"><h4>Lộ trình của bạn</h4>${road(R)}<div class="cur-bs">${R.courses.map((c) => (R.courses.length > 1 && A.curBtn(c.id) ? `<span>${esc(stg(c.id, c.id === R.courses[0].id ? R.nowFrom : ''))} ` : '<span>') + A.curBtn(c.id) + '</span>').join('')}</div></div>
      <p class="gl-note">${esc(fill((R.cls && X.noteCls) || X.note, { hb: nf(R.hb), hd: nf(R.hd) }))}</p>` };
  }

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
        T.when ? (T.now || T.hpd ? '+' : 'mình ') + (S.whenMode === 'date' && S.date ? X('zmDay', { ngay: S.date.split('-').reverse().join('/') }) : S.whenMode === 'none' ? X('zsWhenNo') : X('zmWeeks', { tuan: R.W || S.when })) : '',
        T.focus && FOC[R.focus] ? X('zmFocus', { cach: FOC[R.focus] }) : '',
        T.pace && S.paceFor === paceSig(S) && !R.cls && PACE[R.pace] ? X('zmPace', { nhip: PACE[R.pace] }) : '',
        X('zsLegs', { chang: stgs(R.courses, R.nowFrom) }), '+' + X('zsWeeks', { tuan: R.weeks }),
        R.cls ? (o ? (R.cls.fee ? X('zmFee', { gia: A.money(R.cls.fee) }) : '') : X('zmCls', { lop: lvl(R.cls.cid) }) + (R.cls.fee ? ', ' + price(R.cls.fee) : '')) : P.months && (S.plan || (R.focus !== 'class' && !A.COURSES.some((c) => c && c.owned && c.exam === R.exam))) ? (S.plan ? X('zsMo', { thang: P.months, gia: A.money(P.price) }) : '+' + X('zmPlan', { thang: P.months }) + ', ' + price(P.price)) : '',
        on ? '+' + X('zmAdd', { them: on }) : '', on && R.totalPrice ? '+' + X('zmTotal', { gia: A.money(R.totalPrice) }) : ''];
      A.zaloGo(topic, L, 'lo-trinh', o);
      return;
    }
    const pf = (A.store.get().profile || {}), who = { name: pf.fullName || pf.name || '', phone: pf.phone || '' };
    const sum = `${R.exam} ${R.goal}: ${stgs(R.courses, R.nowFrom)} · ${R.weeks} tuần · ${R.pct}% · ${R.totalPrice ? A.money(R.totalPrice) : 'tư vấn'}`;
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

  /* Dùng chung cho trang riêng và tab ở trang Khóa học */
  A.goalUI = (examPick) => {
    let S = S0();
    if (examPick) { const e = exams().find((x) => x.toLowerCase() === String(examPick).toLowerCase()); if (e && e !== S.exam) { S.exam = e; S.goal = mineOf(e); S.now = ''; S.picks = null; S.mmode = ''; S.plan = null; } }
    /* gw = đầu ra học viên muốn, gOut = đầu ra công thức vừa trả. Trình độ cao thì công thức đẩy đầu ra lên; trình độ về thấp thì phải về đúng mức học viên muốn (Fable bắt được ở form web 22/12/2026) */
    const ans = () => ({ exam: S.exam, goal: S.gOut && S.goal === S.gOut ? S.gw : S.goal, now: S.nowMode === 'test' && S.tested ? S.tested : S.now, weeks: Math.max(0, weeksOf(S)), examDays: daysOf(S), hpd: +S.hpd, pace: paceOf(S), focus: S.focus, qty: qtyA(S), picks: S.picks, plan: S.plan });
    const calc = () => { const a = ans(), R = A.goalRun(a); if (R.ok) { S.exam = R.exam; S.gw = a.goal; S.goal = S.gOut = R.goal; if (S.nowMode !== 'test') S.now = R.now; } return R; };
    const ui = {
      keep() { save(S); }, addonsOf(R) { const m = (result(S, R).more || [])[1]; return m || null; }, /* màn khách (guest.js) dùng chung khối Bạn muốn thêm gì không */
      html() {
        const R = calc(); if (!R.ok) return '<div class="card pad">Chưa có khóa nào để gợi ý.</div>';
        if (S.nowMode === 'test' && !ptOk(R.exam)) { S.nowMode = 'self'; return ui.html(); }
        const waitTest = S.nowMode === 'test' && (!S.tested || S.tOpen), past = weeksOf(S) < 0, X = G().text || {}, kg = knowGoal(S, R), kn = knowNow(S, R), res = !waitTest && !past && kg && kn ? result(S, R) : null, TT = G().test || {};
        const right = waitTest ? `<div class="gl-tright"><div class="gl-verdict"><h2>${esc(TT.title || 'Kiểm tra trình độ')}</h2></div>${ptHtml(ptCur(R.exam))}</div><p class="gl-why gl-tnote">${esc(TT.phoneNote || 'Bạn làm bài kiểm tra ở câu 3 phía trên, làm xong thì gợi ý lộ trình sẽ hiện ở đây. Nếu đã biết trình độ của mình, bạn bấm "Tự chọn" nhé.')}</p>`
          : past ? '<div class="gl-verdict"><h2>Ngày thi đã qua</h2><span class="tag t-amb">Chọn lại</span></div><p class="gl-why">Bạn chọn ngày thi sắp tới, hoặc chọn số tháng nếu chưa biết ngày.</p>' : res ? res.html : `<div class="gl-wait">${A.cam ? A.cam('happy', 150) : ''}<h2>${esc(X.waitT || 'Lộ trình của bạn hiện ở đây')}</h2><p>${esc(kg ? X.waitNow || 'Bạn chọn trình độ hiện tại ở câu 3 nhé.' : kn ? X.waitGoal || 'Bạn chọn mức cần đạt ở câu 2 nhé.' : X.waitBoth || 'Bạn chọn mức cần đạt và trình độ hiện tại nhé.')}</p></div>`;
        const ML = res && A.goalLeft ? A.goalLeft(R) : null, mTx = !ML || ML.st === 'khac' || ML.tre ? '' : ML.st === 'du' ? A.goalLeftTx('miniDu') : ML.st === 'thieu' ? A.goalLeftTx('mini', { thieu: ML.thieuNgay }) : ''; /* người đã mua: dải nổi trên điện thoại nói đủ hay thiếu ngày, không chỉ ghi giá */
        const mini = !res ? '' : `<button type="button" class="gl-mini" data-gmini><span><b>${esc(A.goalHead(R, G()).big)}</b> · ${mTx ? esc(mTx) : R.totalPrice ? A.money(R.totalPrice) : 'tư vấn'}</span><span>Xem gợi ý ${icon.next(14)}</span></button>`;
        save(S);
        return `<div class="gl-wrap"><section class="card gl-qs" aria-label="Câu hỏi">${questions(S, R, res ? res.more : null)}${mini}</section><section class="card gl-res${waitTest ? ' testing' : ''}${res || waitTest || past ? '' : ' wait'}" id="gl-res"${waitTest ? '' : ' aria-live="polite"'}>${right}</section></div>${res && !R.cls && !R.done ? A.tutorCard(R.exam, R.goal) : ''}`;
      },
      click(b) {
        if (b.hasAttribute('data-gmini')) { const x = document.getElementById('gl-res'); if (x) x.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return false; }
        if (b.dataset.gq) {
          let q = b.dataset.gq, v = b.dataset.gv; if (q === 'whenPick') { if (/^\d/.test(v)) { S.whenMode = 'range'; q = 'when'; } else q = 'whenMode'; } if (q === 'pace') { pacePick(S, calc(), v); return true; } S.pAsk = ''; S[q] = /^(hpd|when)$/.test(q) ? +v : v; if (q === 'when') S.whenAt = A.today(); S.undo = null; if (q === 'exam' || q === 'goal') S.gOut = ''; /* đổi câu hỏi: hoàn tác cũ không còn nghĩa */
          S.tk = Object.assign({}, S.tk, { [q === 'whenMode' ? 'when' : q === 'nowMode' ? 'nowMode' : q]: 1 }); if (q === 'exam') { delete S.tk.goal; delete S.tk.now; }
          if (/^(exam|goal|now|nowMode|focus)$/.test(q)) { S.picks = null; S.mmode = ''; S.plan = null; }
          if (q === 'exam' && A.COURSES.some((c) => c && c.owned)) { const pf = A.store.get().profile || {}, d = A.focusExam && A.focusExam() === v ? pf.examDate : (pf.examDates || {})[v]; S.whenMode = d > A.today() ? 'date' : 'none'; S.date = d > A.today() ? d : ''; S.tk = Object.assign({}, S.tk); if (S.date) S.tk.when = 1; else delete S.tk.when; } /* ngày thi của kỳ thi nào theo kỳ thi đó */
          if (q === 'exam') { S.goal = mineOf(v); S.now = ''; S.tested = ''; S.tOpen = false; }
          if (q === 'exam' || q === 'goal' || q === 'hpd') toProfile(S, q);
          setTimeout(() => { const x = document.querySelector(`[data-gq="${q === 'nowMode' ? 'now' : q}"][aria-checked="true"]`); if (x && (!document.activeElement || document.activeElement === document.body)) x.focus({ preventScroll: true }); }, 0); /* màn vẽ lại thì giữ chỗ đang bấm cho người dùng bàn phím */
          if (q === 'now' && A.startNeed && A.startNeed(S.exam)) { save(S); A.startAdopt(S.exam); } else if (q === 'now' && A.startOffer) { save(S); setTimeout(() => A.startOffer(S.exam), 50); }
          return true;
        }
        if (b.dataset.gmode) { S.mmode = b.dataset.gmode; return true; }
        if (b.hasAttribute('data-greset') || b.hasAttribute('data-gbest')) { S.undo = { picks: S.picks, plan: S.plan }; S.picks = null; S.mmode = ''; S.plan = null; return true; }
        if (b.hasAttribute('data-gundo')) { if (S.undo) { S.picks = S.undo.picks; S.plan = S.undo.plan; } S.undo = null; return true; }
        if (b.hasAttribute('data-gtkeep')) { S.tOpen = false; return true; }
        if (b.hasAttribute('data-gtagain')) { ptCur(S.exam); S.tOpen = true; return true; }
        if (b.dataset.gtuse) { S.tested = b.dataset.gtuse; S.now = b.dataset.gtuse; S.tk = Object.assign({}, S.tk, { now: 1 }); S.tOpen = false; S.picks = null; S.mmode = ''; S.plan = null; ptUsed(S.exam);
          setTimeout(() => { const x = document.getElementById('gl-res'); if (x && innerWidth < 1024) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50); return true; }
        if (S.nowMode === 'test' && (b.dataset.gt != null || b.hasAttribute('data-gtdone') || b.hasAttribute('data-gtredo'))) { const v = ptCur(S.exam); return ptClick(b, v) || undefined; }
        if (b.dataset.gpok) { paceSet(S, b.dataset.gpok); return true; }
        if (b.hasAttribute('data-gaccept')) { const R = calc(), pf = A.store.get().profile, cu = A.focusExam ? A.focusExam() : ''; S.nhap = 0; save(S); if (cu && cu !== R.exam) { pf.examDates = Object.assign({}, pf.examDates, { [cu]: pf.examDate || '' }); pf.examDate = S.whenMode === 'date' ? S.date : ''; } /* cất ngày thi của kỳ thi cũ, đổi lại thì lấy ra */ toProfile(S, 'buy'); if (A.setFocus) A.setFocus(R.exam); if (A.startAdopt) A.startAdopt(R.exam); /* vừa trả lời trình độ ở câu 3 thì không hỏi lại bắt đầu từ chặng nào */ A.toast(A.goalLeftTx('done', { kythi: R.exam, muc: R.goal }), { day: 1 }); A.loc.hash = '#/khoa-hoc'; return false; }
        if (b.hasAttribute('data-gbuy')) { const R = calc(); if (R.cls) consult(R, 'Đăng ký lớp cấp tốc ' + lvl(R.cls.cid), { ask: A.uiTx('zmClsAsk', { lop: lvl(R.cls.cid) }) }); else { toProfile(S, 'buy'); A.checkout(R.cart); } return false; }
        if (b.hasAttribute('data-gconsult')) { { const R = calc(); consult(R, A.consultZalo() ? `lộ trình ${R.exam} ${R.goal}` : A.consultCfg().title || 'Hỏi tư vấn trước'); } return false; }
        return undefined;
      },
      change(e) {
        const t = e.target;
        if (t.dataset.gadd) { const R = calc(); let cur = R.picks.slice(); const k = t.dataset.gadd, a = (G().addons || []).find((x) => x.id === k) || {};
          if (t.checked) { cur = cur.filter((x) => !a.grp || ((G().addons || []).find((y) => y.id === x) || {}).grp !== a.grp); cur.push(k); } else cur = cur.filter((x) => x !== k);
          S.picks = R.addons.map((x) => x.id).filter((x) => cur.includes(x)); S.undo = null; return true; }
        if (t.dataset.gplan) { S.plan = t.dataset.gplan; S.undo = null; return true; }
        if (t.dataset.gr === 'gmq') { const R = calc(), k = t.closest('.gl-adds'), a = R.addons.find((x) => x.id === (k && k.dataset.ga)); if (!a) return undefined; S.mq = Object.assign({}, S.mq, { [a.id]: +t.value + 1 }); S.mmode = a.mode; S.undo = null; S.picks = R.picks.filter((id) => (R.addons.find((x) => x.id === id) || {}).grp !== a.grp).concat(a.id); setTimeout(() => { const x = document.getElementById('gl-r-gmq'); if (x && document.activeElement === document.body) x.focus({ preventScroll: true }); }, 0); return true; } /* kéo số ngày, tuần, tháng là chọn luôn gói đó */
        if (t.dataset.gr) { const st = t.dataset.stops.split(',').map(Number), q = t.dataset.gr; if (q === 'months') S.plan = 'mo:' + st[+t.value]; S.undo = null; setTimeout(() => { const x = document.getElementById('gl-r-' + q); if (x && document.activeElement === document.body) x.focus({ preventScroll: true }); }, 0); return true; }
        if (t.id === 'gl-date') { S.date = t.value; S.tk = Object.assign({}, S.tk, { when: 1 }); if (weeksOf(S) > 0) toProfile(S, 'date'); return true; }
        return undefined;
      }
    };
    /* Đang chọn dở: đánh dấu để lần sau mở lại từ đúng câu hỏi đó thì còn nguyên (pages.js data-gaex); nhận lộ trình xong thì thôi */
    ['click', 'change'].forEach((k) => { const f = ui[k]; ui[k] = (x) => { const r = f(x); if (r === true) S.nhap = 1; return r; }; });
    return ui;
  };

  /* Trang chủ khách (pages.js guestHome) hỏi 2 câu đầu (kỳ thi, đầu ra) rồi hiện gợi ý rút gọn: dùng chung câu trả lời đã lưu với trang này,
     bấm "Xem lộ trình đầy đủ" là sang đây với 2 câu đã chọn (chuyên gia trải nghiệm 22/12/2026) */
  A.goalState = {
    get: S0, saved: load, fit, oddsBox, paceList, paceAsk, paceBox, paceTx, paceSig, pacePick: (S, R, id) => { const ok = pacePick(S, R, id); save(S); return ok; }, paceSet: (S, id) => { paceSet(S, id); save(S); },
    set: (p, quiet) => { /* quiet: chỉ mở sẵn trang chọn lộ trình, không ghi thành mục tiêu của học viên */ const S = Object.assign(S0(), p); if (p.exam && S.gf && S.gf.trong) S.gf = Object.assign({}, S.gf, { trong: 0 }); if (p.pace) S.paceFor = paceSig(S); S.tk = Object.assign({}, S.tk, p.goal ? { goal: 1 } : {}, p.now ? { now: 1 } : {}); if ('exam' in p && !p.now && 'now' in p) delete S.tk.now; if ('exam' in p && !p.goal && 'goal' in p) delete S.tk.goal; if ('exam' in p || 'goal' in p) { S.picks = null; S.mmode = ''; S.plan = null; } save(S); if (p.goal && !quiet) toProfile(S, 'goal'); return S; },
    run: (S) => A.goalRun({ exam: S.exam, goal: S.goal, now: S.nowMode === 'test' && S.tested ? S.tested : S.now, weeks: Math.max(0, weeksOf(S)), examDays: daysOf(S), hpd: +S.hpd, pace: paceOf(S), focus: S.focus, qty: qtyA(S), picks: S.picks, plan: S.plan }),
    ladder: (ex) => A.goalLadder(G(), A.goalData(), ex), goals: (ex) => A.goalGoals(G(), A.goalData(), ex), on: () => G().on !== false, testOn: () => (G().test || {}).on !== false
  };

  A.url.goal = (exam) => (A.auth && A.auth.guest && A.views.guestFind && A.goalState.on() ? '#/tu-van' : '#/chon-lo-trinh' + (exam ? '/' + String(exam).toLowerCase() : '')); /* khách: một chỗ tư vấn duy nhất là Tư vấn lộ trình (vòng chấm 2: một việc bốn tên) */
  A.url.placement = (exam) => '#/kiem-tra-dau-vao' + (exam ? '/' + String(exam).toLowerCase() : '');

  A.views.goal = (exam) => {
    const ui = A.goalUI(exam);
    return {
      title: (G().title || 'Tư vấn đạt mục tiêu'), crumb: ['#/khoa-hoc', 'Khóa học'], edit: () => '#/chon-lo-trinh',
      html: () => `${G().intro ? `<p class="gl-intro">${esc(G().intro)}</p>` : ''}${ui.html()}`,
      onClick: (b) => ui.click(b), onChange: (e) => ui.change(e)
    };
  };

  /* Bài kiểm tra vẽ được ở chỗ khác (Trang chủ khách, thread trang chủ 22/12/2026): A.placementUI(exam, onDone) trả { html(), click(b) }.
     Bấm "Dùng kết quả này" ghi trình độ vào A.goalState (kỳ thi, cách xác định = test, trình độ) rồi gọi onDone(level, S); click trả true khi cần vẽ lại */
  A.placementUI = (examPick, onDone, opt) => {
    const ex = exams().find((x) => x.toLowerCase() === String(examPick || '').toLowerCase()) || S0().exam || exams()[0], page = !!(opt && opt.page);
    return {
      exam: ex, sets: () => ptSets(ex).length,
      html: () => ptHtml(ptCur(ex), page),
      click(b) {
        const v = ptCur(ex);
        if (b.dataset.gtuse) { const S = A.goalState.set({ exam: ex, nowMode: 'test', tested: b.dataset.gtuse, now: b.dataset.gtuse, tOpen: false }); ptUsed(S.exam); if (onDone) onDone(b.dataset.gtuse, S); return true; }
        const r = ptClick(b, v); if (r && page && !b.hasAttribute('data-gt')) scrollTo(0, 0); return r || undefined;
      }
    };
  };

  /* Trang riêng #/kiem-tra-dau-vao: giữ cho đường dẫn cũ, link ngoài. Trong app, bài làm ngay ở trang chọn lộ trình */
  A.views.placement = (examPick) => {
    const T = G().test || {}, P = A.placementUI(examPick, (l, S) => { A.loc.hash = A.url.goal(S.exam); }, { page: true });
    return {
      title: T.title || 'Kiểm tra trình độ', crumb: [A.url.goal(P.exam), G().title || 'Chọn lộ trình'], edit: () => '#/chon-lo-trinh',
      html: () => P.html(), onClick: (b) => P.click(b)
    };
  };
})(window.App);
