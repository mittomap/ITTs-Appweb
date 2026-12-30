/* Thư viện kiến thức của Trợ lý bé, dựng ngay trên máy từ dữ liệu ĐANG CHẠY của app (giá, chặng, cấu trúc đề, giờ Mentor, liên hệ, Sổ tay) + câu soạn ở A.ASSIST.faq.
   Đổi giá, chặng, giờ... trong admin là câu trả lời tự đổi theo. Thêm loại kiến thức mới: thêm một mục trong facts(). Câu riêng của từng học viên: A.assistMine. */
(function (A) {
  const M = (n) => A.money(Math.round(n)), S = () => A.ASSIST || {};
  /* Nút dẫn: mã → [chữ, đường dẫn]; đường dẫn bắt đầu bằng "!" là việc đặc biệt (assist.js xử lý) */
  A.assistGo = () => ({
    'lo-trinh-mt': ['Chọn lộ trình', '#/chon-lo-trinh', A.auth && A.auth.guest ? '#/' : ''], gia: ['Xem học phí', A.auth && A.auth.guest ? '#/khoa-hoc' : '#/chon-lo-trinh'], 'hoc-thu': ['Vào học thử', A.auth && A.auth.guest ? '#/hoc-thu' : '#/khoa-hoc'],
    'khoa-hoc': ['Mở Khóa học', '#/khoa-hoc'], home: ['Về Trang chủ', '#/'], 'lo-trinh': ['Xem lộ trình đến ngày thi', '#/lo-trinh', 'login'], 'luyen-tap': ['Mở Luyện tập', '#/luyen-tap'], 'thi-thu': ['Mở Thi thử', '#/thi-thu'],
    module: ['Mở Module', '#/module'], 'tien-do': ['Xem tiến độ', '#/tien-do', 'login'], 'ho-so': ['Mở Hồ sơ', '#/ho-so', 'login'], 'dang-ky-thi': ['Mở Đăng ký thi', '#/dang-ky-thi', 'login'],
    'so-tay': ['Mở Sổ tay hướng dẫn', '#/so-tay'], mentor: ['Hỏi Mentor', '!mentor', 'login'], 'mua-mentor': ['Xem gói Mentor', '!shop-mentor', 'login'], zalo: ['Nhắn Zalo tư vấn', '!zalo']
  });
  const monthly = (ex) => Array.from({ length: A.goalMonthMax(A.GOAL) }, (_, i) => Object.assign({ n: i + 1 }, A.goalMonthPrice(A.GOAL, i + 1, ex)));
  const slots = () => A.mentorHours() || 'đang tạm nghỉ';
  /* Mentor: mua thêm theo ngày, theo tháng (A.MENTOR_UNITS); App kèm Mentor (GOAL.mCombo). Số lấy từ bảng giá, không viết tay */
  const mentorTx = () => { const X = goi(A.examList()), n1 = (k, n) => { const p = A.mentorPk(A.mentorIdOf(k, n)); return p ? M(p.price) : ''; }, L = A.mentorModes().map((m) => { const mx = A.unitMax(A.MENTOR_UNITS[m[0]]); return `• Mua thêm theo ${m[2]}: ${[1, 3, mx].filter((n, i, a) => n <= mx && a.indexOf(n) === i).map((n) => `${n} ${m[2]} ${n1(m[0], n)}`).join(', ')}`; });
    X.forEach((e) => { const mk = A.comboMarks(A.GOAL, e); if (mk.length) L.push(`• App ${A.packName(e)} kèm Mentor: ${mk.map((m) => `${m} tháng ${M(A.comboPrice(A.GOAL, e, m))}`).join(', ')}`); });
    return L.join('\n'); };
  const mtGia = (k) => { const p = A.mentorPk(A.mentorIdOf(k, 1)); return M(p ? p.price : 0); };
  /* Học 1 kèm 1 (A.TUTOR, A.k1* ở goal-calc.js): các gói đang bán, giá từ mức thấp nhất */
  const hoc11 = (X) => { const T = A.TUTOR || {}, Y = X.filter((e) => A.k1On(T, e)); if (!Y.length) return 'App hiện chưa mở lớp 1 kèm 1. Bạn nhắn tư vấn viên để được báo khi có lớp nha.';
    const L = []; Y.forEach((e) => A.k1Goi(T, e, 'B1').forEach((g) => { if (!L.some((z) => z.id === g.id)) L.push({ id: g.id, t: `• ${g.name}: từ ${M(A.k1Chon(T, { ex: e, lv: 'B1', goi: g.id }).gia)}` }); }));
    return `Có. Bạn học riêng với Mentor hoặc Giáo viên, không cần có gói app. Mỗi buổi ${T.mins} phút.\n${L.map((z) => z.t).join('\n')}\nGiá trên tính cho mục tiêu B1. Mục tiêu B2 học với Giáo viên, giá cao hơn. Bạn xem đủ các gói ở phần Học 1 kèm 1, hoặc nhắn tư vấn viên.`; };
  /* Mỗi gói một kỳ thi đại diện (GOAL.mPacks: VSTEP và APTIS chung một học phí); câu gói gồm gì */
  const goi = (X) => X.filter((e, i) => X.findIndex((y) => A.packSame(y, e)) === i);
  const goiGom = (X) => goi(X).map((e) => 'Gói ' + A.packName(e) + ' học được mọi đầu ra' + (A.packOf(e).length > 1 ? ' của cả ' + A.packOf(e).length + ' kỳ thi' : '') + '.').join(' ');
  /* Chiến dịch ưu đãi đang chạy (A.CAMPS): các mốc tháng và học phí từng kỳ thi */
  const campTx = (X) => { const c = A.monthsOn() && A.campLive()[0]; if (!c) return ''; const mk = A.campMarks(c).filter((m) => m <= A.goalMonthMax(A.GOAL)); const L = goi(X).map((e) => [A.packName(e), mk.map((m) => [m, A.goalMonthPrice(A.GOAL, m, e)]).filter((q) => q[1].camp)]).filter((r) => r[1].length); return L.length ? `${c.name}, ${A.campTo(c)}:\n${L.map((r) => `• ${r[0]}: ${r[1].map((q) => `${q[0]} tháng ${M(q[1].price)}`).join(', ')}`).join('\n')}\nCác số tháng khác giữ giá thường.${c.promo ? '' : ' Giá ưu đãi không dùng chung với mã giới thiệu.'}` : ''; };
  const stage = (c) => { const s = A.assistStage(c.id); return s[0].toUpperCase() + s.slice(1); };
  const rng = (c) => { const I = (A.COURSE_INFO || {})[c.id] || {}; return I.from ? I.from + ' lên ' + I.to : c.targetName; };
  const vars = () => {
    const X = A.examList(), mo = A.monthsOn(), p1 = (e) => M(A.goalMonthPrice(A.GOAL, 1, e).price), E = A.early && A.early();
    const pay = !!(A.payLive && A.payLive()), sw = String((A.UI_TEXT || {}).swapNote || ''), nr = String((A.UI_TEXT || {}).noRefund || '');
    const tP = X.includes('TOEIC') ? (A.pathOf('TOEIC') || []).map(A.findCourse).filter(Boolean) : [], tN = tP.map((c) => A.sessionsOf(c.id).length), tFull = tP.length && !(A.selling && A.selling()) /* chưa mở bán: coi như đủ bài, đủ hết mới bán (anh 28/12/2026) */ || tP.length && tP.every((c, i) => tN[i] >= c.sessions), tM = (A.MOCKS || []).filter((m) => m.exam === 'TOEIC').length;
    const moToeic = !tP.length ? (A.examOff('TOEIC') ? '' : 'App hiện chưa mở TOEIC.') : tFull ? `App có TOEIC ${tP.length} chặng, từ ${rng(tP[0]).split(" lên ")[0]} tới ${rng(tP[tP.length - 1]).split(" lên ")[1]}.` : 'Bài TOEIC đang mở dần. ' + (tP.filter((c, i) => tN[i]).map((c) => `Chặng ${rng(c)} ${A.sesTx(c)}.`).join(' ') || 'Các chặng đang soạn bài.') + (tN.some(Boolean) && tN.some((n) => !n) ? ' Các chặng còn lại đang soạn bài.' : '') + (/TOEIC/.test(A.rule('termOpenEx') || '') ? ' Thời hạn gói TOEIC chỉ tính từ ngày mở đủ bài.' : '');
    const nh = (k) => { const t = String(((A.GOAL || {}).paceWhy || {})[k] || ''); return t.charAt(0).toLowerCase() + t.slice(1); };
    return { nhipThuong: nh('mid'), nhipNhanh: nh('fast'), nhipGap: nh('rush'), moToeic, deToeic: tM ? `App có ${tM} đề thi thử TOEIC.` : 'Đề thi thử TOEIC cũng chưa có.', doiTra: sw, khongHoan: nr, mocDiem: (A.VSTEP_LEVELS || []).filter((r) => /^[ABC]\d/.test(r.level)).map((r) => `${r.band} là ${r.level}`).join('; '), be: A.bName ? A.bName() : 'Bé Cam', giaThang: p1(X[0]), giaThangToeic: X.includes('TOEIC') ? p1('TOEIC') : '', goiGom: goiGom(X), bangGia1: goi(X).map((e) => A.packName(e) + ' ' + p1(e)).join(', '), bangGiaMoc: goi(X).map((e) => '• ' + A.packName(e) + ': ' + (mo ? A.moMarks(Array.from({ length: A.goalMonthMax(A.GOAL) }, (_, i) => i + 1)).map((m) => m[0] + ' tháng ' + M(A.goalMonthPrice(A.GOAL, m[0], e).price)).join(', ') : p1(e))).join('\n'), thangMax: mo ? A.goalMonthMax(A.GOAL) : 12,
      thuBuoi: A.rule('trialSes'), thuDe: A.rule('guestPractice'), thuThi: A.rule('guestMocks'), hoiThu: (A.MENTOR_ROOM || {}).freeAsks == null ? 1 : A.MENTOR_ROOM.freeAsks, gioMentor: slots(), giaBuoi: mtGia('day'), giaMentorThang: mtGia('month'), bangMentor: mentorTx(), dangUuDai: campTx(X) ? '\n' + campTx(X) : '', hoc11: hoc11(X),
      giaModule: M(A.MODULE_PRICE), dsModule: A.modBan().map((m) => m.name).join(', '), hanMentor: A.MENTOR_VALID, mo: A.passPct ? A.passPct() : 90, pct: A.passPct ? A.passPct() : 90, zalo: A.CONTACT.zalo, hotline: A.CONTACT.hotline, coSo: (A.CONTACT.branches || []).join('; '), dsKyThi: X.join(', '),
      cachTra: pay ? 'Bạn chọn kỳ thi, kéo chọn số tháng rồi bấm mua. App hiện mã QR chuyển khoản có sẵn số tiền và nội dung. Trung tâm nhận được tiền thì tài khoản của bạn được mở.' : 'Bạn chọn kỳ thi và số tháng ở trang học phí rồi nhắn tư vấn viên qua Zalo để đăng ký. Trung tâm nhận được tiền thì tài khoản của bạn được mở.',
      uuDai: E ? E.label + ': ' + E.title + '. ' + E.text : campTx(X) || 'Hiện app không có đợt ưu đãi nào đang chạy. ' + (pay ? 'Có mã giới thiệu thì bạn nhập ở trang thanh toán.' : 'Có mã giới thiệu thì bạn gửi tư vấn viên khi đăng ký.') };
  };
  const fill = (s, V) => String(s || '').replace(/\{(\w+)\}/g, (m, k) => (V[k] != null ? V[k] : m));
  A.assistVars = vars;
  A.assistFill = (s) => fill(s, vars());
  const SK = { core: 'Core', listening: 'Nghe', reading: 'Đọc', writing: 'Viết', speaking: 'Nói' };
  const goList = (s) => (Array.isArray(s) ? s : String(s || '').split(',')).map((x) => x.trim()).filter(Boolean).map((x) => (/^#\//.test(x) ? (x = x.replace(/\/+$/, '') || '#/') && A.assistGo()[x.slice(2)] ? x.slice(2) : '@' + x : x)); /* gõ cả đường dẫn (#/ho-so): hiểu là nút mở trang, không phải mã Sổ tay */

  const facts = (V) => {
    const L = [], X = A.examList();
    const add = (id, t, k, x, go, ex, o) => L.push(Object.assign({ id, t, k, x: String(x).replace(/[ \t]+/g, ' ').trim(), go: goList(go), ex: ex || '' }, o || {}));
    X.forEach((e) => {
      const low = e.toLowerCase(), P = (A.pathOf(e) || []).map(A.findCourse).filter(Boolean), I = (c) => (A.COURSE_INFO || {})[c.id] || {};
      if (A.monthsOn()) { const T = monthly(e);
        add('gia-' + low, `Học phí ${e} bao nhiêu?`, `giá ${e}|học phí ${e}|${e} bao nhiêu tiền|gói ${e}|giá gói tháng ${e}|học ${e} hết bao nhiêu|giá khóa ${e}|bảng giá ${e}|học phí khóa ${e} b1|học phí ${e} b2|giá ${e} b1|học ${e} 1 tháng bao nhiêu tiền`,
          `Học phí ${A.packName(e)}:\n` + T.filter((q) => [1, 3, 6, T.length].includes(q.n)).map((q) => `• ${q.n} tháng: ${M(q.price)}` + (q.n > 1 ? ` (khoảng ${M(Math.round(q.price / q.n / 1000) * 1000)} mỗi tháng)` : '')).join('\n') + '\n' + A.packNote(e) + ' Bạn trả một lần và gói không tự gia hạn. Muốn xem số tháng khác, bạn mở trang học phí.', 'gia, hoc-thu', e, { same: 'gia' }); }
      add('lo-trinh-' + low, `Lộ trình ${e} gồm những chặng nào?`, `khóa ${e} có gì|các chặng ${e}|${e} học những gì|${e} bao nhiêu buổi|khóa học ${e}|có khóa ${e} không|lộ trình học ${e}|muốn học ${e}|tư vấn ${e}|khóa ${e}|${e} đi từ đâu lên đâu qua những chặng nào|lộ trình ${e} chia mấy mốc|${e} có mấy chặng`,
        `Lộ trình ${e} có ${P.length} chặng:\n` + P.map((c) => `• ${rng(c)}${A.speedTx(c) ? ', ' + A.speedTx(c) : ''}: ${A.sesTx(c)}`).join('\n') + '\nBạn bắt đầu từ chặng hợp trình độ. Với gói tháng, bạn học được mọi chặng.', 'lo-trinh-mt, gia', e);
      A.COURSES.filter((c) => c.exam === e && !c.draft && !(A.examOff && A.examOff(c.exam))).forEach((c) => { const f = I(c); if (!f.name && !c.short) return;
        if (!P.includes(c)) return; /* chỉ chặng đang bán */
        const f1 = f.from || '', t1 = f.to || '', who = String(f.who || c.fit || '').replace(/\s*\([^)]*\)/g, ''), w1 = (who.match(/^.{0,170}?[.;](?=\s|$)/) || [who.length <= 170 ? who : ''])[0].replace(/[.;\s]+$/, ''), ft = A.speedTx(c);
        add('chang-' + c.id, `${stage(c)} học gì?`, ft ? `${e} ${t1} tốc độ nhanh|${e} ${t1} nhịp nhanh|tốc độ nhanh ${e} ${t1} khác bình thường thế nào|khóa nhanh ${e} ${t1}|${e} ${t1} cấp tốc|học ${e} ${t1} nhanh|${e} ${f1} lên ${t1} nhanh` : `${e} ${f1} lên ${t1}|${e} ${t1}|chặng ${f1} ${t1} ${e}|học ${e} ${t1}|khóa ${e} ${t1}|${e} ${f1} ${t1} mấy buổi|${e} ${f1} ${t1} dành cho ai|${e} ${t1}+ có khóa không|muốn đạt ${e} ${t1}|${f1} lên ${t1} ${e} học chặng nào|có ${f1} rồi cần ${t1} ${e}|đang ${f1} ${e} cần ${t1} vô chặng nào` + (f1 === 'A1' ? `|mới a1 học ${e} chặng nào|${e} cho người mới a1` : ''),
          `${stage(c)} ${/^\d/.test(A.sesTx(c)) ? 'gồm ' : ''}${A.sesTx(c)}. ${w1 ? 'Hợp với: ' + w1[0].toLowerCase() + w1.slice(1) + '.' : ''}${(f.can || []).length ? '\nHọc xong bạn làm được:\n' + f.can.slice(0, 3).map((x) => '• ' + x).join('\n') : ''}${A.sessionsOf(c.id).length < c.sessions ? '\nBạn hỏi tư vấn viên lịch mở trước khi mua nha.' : ''}`, 'khoa-hoc, lo-trinh-mt', e, { cid: c.id, goal: c.target }); });
      const TC = A.tryCount ? A.tryCount(e) : { p: 0, m: 0 }, nT = A.rule('trialSes'), op = P.filter((c) => A.sessionsOf(c.id).length), more = [TC.p ? TC.p + ' đề luyện' : '', TC.m ? TC.m + ' đề thi thử' : ''].filter(Boolean).join(' và ');
      add('hoc-thu-' + low, `Học thử ${e} được những gì?`, `học thử ${e}|${e} có học thử không|dùng thử ${e}|học thử ${e} miễn phí không|xem thử bài ${e}|vào học thử ${e}`, TC.p > A.rule('guestPractice') ? `Bạn có gói ${e} rồi nên không cần học thử nữa. Các bài học và đề ${e} đã mở, bạn vào học luôn nha.` : (op.length ? `Bạn học thử miễn phí ${nT} bài đầu của ${op.length === P.length ? 'mỗi chặng ' + e : op.length > 1 ? op.length + ' chặng ' + e + ' đã có bài' : `chặng ${e} ${rng(op[0])}`}` : `Các chặng ${e} đang soạn bài`) + (more ? `, ${op.length ? 'thêm' : 'bạn làm thử được'} ${more}` : '') + '.' + (A.auth && A.auth.guest ? ' Bạn chưa cần tạo tài khoản.' : ''), 'hoc-thu, gia', e, { same: 'thu' });
      const F = { VSTEP: A.VSTEP_FORMAT, APTIS: A.APTIS_FORMAT, TOEIC: A.TOEIC_FORMAT }[e];
      if (F) add('de-' + low, `Cấu trúc đề thi ${e} thế nào?`, `đề ${e} gồm mấy phần|đề ${e} có mấy phần|thời gian thi ${e}|cấu trúc ${e}|dạng đề ${e}|${e} thi những gì|thi ${e} bao lâu|${e} thi mấy câu|${e} có mấy kỹ năng|thang điểm ${e}|${e} thi trong bao nhiêu phút|${e} phần nói có mấy part|${e} phần viết mấy bài|${e} mỗi part bao nhiêu câu|${e} nghe bao nhiêu câu|${e} đọc mấy bài`,
        `Bài thi ${e} gồm:\n` + F.map((s) => `• ${SK[s.skill] || s.skill}: ${s.time}, ${s.parts}`).join('\n') + (e === 'VSTEP' ? '\nĐiểm: ' + (A.VSTEP_LEVELS || []).map((r) => `${r.band} là ${r.level}`).join('; ') + '.' : ''), 'thi-thu', e);
      const pr = (A.PRACTICE || []).filter((t) => (t.exam || 'VSTEP') === e).length, mk = (A.MOCKS || []).filter((m) => (m.exam || 'VSTEP') === e).length;
      add('kho-de-' + low, `App có bao nhiêu đề ${e}`, `đề luyện ${e}|đề thi thử ${e}|số lượng đề ${e}|kho đề ${e}|${e} có nhiều đề không|có đề ${e} không|làm đề ${e} ở đâu|thi thử ${e}|đề ${e} trong app có mấy bộ|đề full ${e} trong app|hiện có bao nhiêu đề ${e}`, (A.deTam && A.deTam(e)) ? `Đề luyện, đề thi thử ${e} đang tạm khóa để cập nhật, khi mở lại app sẽ hiện ở Luyện tập và Thi thử.` : pr || mk ? `App có ${pr} đề luyện${mk ? ` và ${mk} đề thi thử` : ''} ${e}${mk ? '' : ' (chưa có đề thi thử)'}, đội ngũ IELTS The Tutors biên soạn theo dạng đề thi.` : `Hiện app chưa có đề luyện, đề thi thử ${e} riêng; câu hỏi nằm trong bài học.`, pr || mk ? 'luyen-tap, thi-thu' : 'hoc-thu', e);
    });
    add('hien-co', 'App có những gì', 'tính năng của app|app này là gì|giới thiệu app|the tutors là gì|app học những gì|app dạy gì|app có khóa nào|có những khóa nào|trung tâm dạy gì', `App luyện thi ${X.join(', ')} của ${A.CONTACT.brand}: học theo bài học, luyện tập theo kỹ năng và dạng câu, thi thử có bấm giờ, sổ câu sai, lộ trình đến ngày thi, module từ vựng và chính tả, Mentor là người thật giải đáp bài. Chạy trên trình duyệt, không cần cài.`, 'hoc-thu, lo-trinh-mt');
    Object.values(A.MODULES || {}).filter((m) => m.tam).forEach((m) => add('mod-tam-' + m.id, `Module ${m.name} dùng được chưa?`, `${m.name}|module ${m.name}|sao ${m.name} bị khóa|${m.name} mở chưa`, `Module ${m.name} đang tạm khóa để cập nhật nội dung nên chưa vào học và chưa mua được. Hiện bạn dùng được ${A.modBan().map((x) => x.name).join(', ')}.`, 'module'));
    /* Cách dùng từng trang: lấy từ Sổ tay học viên */
    (A.GUIDEBOOK || []).filter((p) => p && p.on !== false && p.book === 'hoc-vien').forEach((p) => { const k = (S().guide || {})[p.id]; if (p.id === 'hoi-tutor' || p.id === 'thanh-toan' || p.id === 'lien-he-tu-van' || (p.id === 'video-toeic' && A.examOff('TOEIC'))) return; /* đã có câu soạn riêng */
      add('hd-' + p.id, p.title.replace(/^([^:]+):.*$/, '$1'), k || '', fill(p.lead, V), [/^#\//.test(p.open || '') ? '@' + p.open : '', '#' + p.id].join(',')); });
    return L;
  };
  /* Câu soạn sẵn chỉ nói về một kỳ thi ("TOEIC đã học được chưa?"): nhận kỳ thi từ câu hỏi, để nút bên dưới mở đúng kỳ thi */
  const exOf = (q) => { const L = A.examList().filter((e) => new RegExp('\\b' + e + '\\b', 'i').test(q)); return L.length === 1 ? L[0] : ''; };
  /* Kỳ thi đang ẩn với người này (A.examOff): bỏ mọi câu soạn sẵn nói về kỳ thi đó */
  const an = (f) => Object.keys(A.EXAMS || {}).some((e) => A.examOff(e) && new RegExp('\\b' + e + '\\b', 'i').test(f.q + ' ' + f.a));
  A.assistFaq = () => { const V = vars(); return (S().faq || []).filter((f) => f && f.on !== false && f.id && f.q && !an(f)).map((f) => ({ id: f.id, t: fill(f.q, V), k: fill(f.k, V), x: fill(f.a, V), go: goList(f.go), my: f.my || '', human: +f.human || 0, same: ({ 'hoc-phi': 'gia', 'hoc-thu': 'thu' })[f.id] || '', ex: exOf(fill(f.q, V)), g: f.g || '', faq: 1 })); };
  A.assistKB = () => { const M = S().more || {}; return A.assistFaq().concat(facts(vars()).map((e) => (M[e.id] ? Object.assign(e, { k: e.k + '|' + M[e.id] }) : e))); };

  /* Câu trả lời giá gói tháng, tra thẳng bảng giá đang chạy (có Early bird thì theo giá Early bird như trang mua) */
  A.assistPrice = (exam, n) => {
    const X = goi(exam ? [exam] : A.examList()), eb = A.earlyBundle, one = (e) => { const P = A.monthPlan(n, e), q = eb ? eb(P) : null, v = q != null ? q : P.price; return `Gói ${A.packName(e)} ${n} tháng có giá ${M(v)}` + (q != null && q < P.price ? ` (giá Early bird, giá thường ${M(P.price)})` : n > 1 ? `, tính ra khoảng ${M(Math.round(v / n / 1000) * 1000)} mỗi tháng` : ''); };
    return X.map(one).join('. ') + '. Bạn trả một lần và học được mọi đầu ra trong gói.';
  };
  /* Câu riêng của học viên đang mở, tính ngay trên máy, không gửi đi */
  A.assistMine = (kind) => {
    if (A.auth && A.auth.guest) return { text: 'Bạn chưa đăng nhập nên mình chưa xem được phần của bạn. Đăng nhập rồi hỏi lại mình nha.', go: ['!login'] };
    if (kind === 'han') { const U = A.units(); return U.length ? { text: 'Các gói bạn đang có:\n' + U.map((u) => `• ${u.title} ${u.wait ? 'hạn ' + A.endTx(u) : u.left > 0 ? 'còn ' + u.left + ' ngày (đến ' + A.fmtDate(u.end) + ')' : 'đã hết hạn'}`).join('\n') } : { text: 'Bạn chưa có gói nào. Bạn chọn mục tiêu, app gợi ý lộ trình và số tháng vừa đủ.', go: ['lo-trinh-mt'] }; }
    if (kind === 'mentor') { const m = A.mentor(), p = []; if (m.unl && m.uLeft > 0) p.push(A.mentorGoi(m.unl) + ' còn ' + m.uLeft + ' ngày'); if (m.left > 0) p.push('còn ' + m.left + ' ngày Mentor'); if (m.pend) p.push(m.pend + ' tháng Mentor chưa bắt đầu'); return p.length ? { text: 'Bạn đang có: ' + p.join(', ') + '.' } : { text: 'Bạn chưa có gói Mentor còn hạn.', go: ['mua-mentor'] }; }
    const H = A.heroCta ? A.heroCta() : null; return H ? { text: (H.note ? String(H.note).replace(/<[^>]+>/g, '').replace(/[.\s]*$/, '. ') : '') + 'Bấm nút dưới đây là vào đúng chỗ.', link: [H.btn, H.href], go: ['lo-trinh'] } : { text: 'Bạn mở Trang chủ là thấy bài học nên học tiếp.', go: ['home'] };
  };
})(window.App);
