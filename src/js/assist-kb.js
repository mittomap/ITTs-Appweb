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
  const slots = () => { const R = A.MENTOR_ROOM || {}, L = (R.slots || []).filter((s) => s.on !== false).map((s) => s.from + ' đến ' + s.to), D = R.days || []; return R.on === false || !L.length ? 'đang tạm nghỉ' : L.join(' và ') + (D.length >= 7 ? ' mỗi ngày' : ', ' + D.map((d) => (d ? 'Thứ ' + (d + 1) : 'Chủ nhật')).join(', ')); };
  const mentorTx = () => [...(A.MENTOR || []).map((p) => `• ${p.name}: ${M(p.price || A.MENTOR_PRICE)}`), ...(A.MENTOR_MONTHLY || []).map((p) => `• ${p.name}: ${M(p.price)}`)].join('\n');
  const vars = () => {
    const X = A.examList(), mo = A.monthsOn(), p1 = (e) => M(A.goalMonthPrice(A.GOAL, 1, e).price), E = A.early && A.early();
    const pay = !!(A.payLive && A.payLive()), sw = String((A.UI_TEXT || {}).swapNote || '').replace(/^[^?.]*\?\s*/, ''), nr = String((A.UI_TEXT || {}).noRefund == null ? 'Học phí không hoàn lại.' : (A.UI_TEXT || {}).noRefund);
    return { doiTra: nr ? sw.replace(nr, '').trim() : sw, khongHoan: nr, mocDiem: (A.VSTEP_LEVELS || []).filter((r) => /^[ABC]\d/.test(r.level)).map((r) => `${r.band} là ${r.level}`).join('; '), be: A.bName ? A.bName() : 'Bé Cam', giaThang: p1(X[0]), giaThangToeic: X.includes('TOEIC') ? p1('TOEIC') : '', bangGia1: X.map((e) => e + ' ' + p1(e)).join(', '), giamThang: +(A.GOAL || {}).mStep || 0, thangMax: mo ? A.goalMonthMax(A.GOAL) : 12,
      thuBuoi: A.rule('trialSes'), thuDe: A.rule('guestPractice'), thuThi: A.rule('guestMocks'), hoiThu: (A.MENTOR_ROOM || {}).freeAsks == null ? 1 : A.MENTOR_ROOM.freeAsks, gioMentor: slots(), giaBuoi: M(A.MENTOR_PRICE), giaMentorThang: M(((A.MENTOR_MONTHLY || [])[0] || {}).price || 0), bangMentor: mentorTx(),
      giaModule: M(A.MODULE_PRICE), dsModule: Object.values(A.MODULES || {}).map((m) => m.name).join(', '), hanMentor: A.MENTOR_VALID, mo: A.passPct ? A.passPct() : 90, pct: A.passPct ? A.passPct() : 90, tim: A.rule('hearts'), giuTim: A.rule('partial') ? `Với câu có nhiều ý, bạn làm đúng từ ${A.rule('partialKeep')}% thì vẫn giữ được tim. ` : '', zalo: A.CONTACT.zalo, hotline: A.CONTACT.hotline, coSo: (A.CONTACT.branches || []).join('; '), dsKyThi: X.join(', '),
      cachTra: pay ? 'Bạn chọn kỳ thi, kéo chọn số tháng rồi bấm mua. App hiện mã QR chuyển khoản có sẵn số tiền và nội dung. Trung tâm nhận được tiền thì tài khoản của bạn được mở.' : 'Bạn chọn kỳ thi và số tháng ở trang học phí rồi nhắn tư vấn viên qua Zalo để đăng ký. Trung tâm nhận được tiền thì tài khoản của bạn được mở. Thanh toán ngay trên app hiện còn là bản mô phỏng, bạn đừng chuyển tiền theo màn đó.',
      uuDai: E ? E.label + ': ' + E.title + '. ' + E.text : 'Hiện app không có đợt ưu đãi nào đang chạy. Bạn mua càng nhiều tháng thì càng rẻ, mỗi tháng thêm được giảm thêm ' + (+(A.GOAL || {}).mStep || 0) + '%. ' + (pay ? 'Có mã giới thiệu thì bạn nhập ở trang thanh toán.' : 'Có mã giới thiệu thì bạn gửi tư vấn viên khi đăng ký.') };
  };
  const fill = (s, V) => String(s || '').replace(/\{(\w+)\}/g, (m, k) => (V[k] != null ? V[k] : m));
  A.assistVars = vars;
  A.assistFill = (s) => fill(s, vars());
  const SK = { core: 'Core', listening: 'Nghe', reading: 'Đọc', writing: 'Viết', speaking: 'Nói' };
  const goList = (s) => (Array.isArray(s) ? s : String(s || '').split(',')).map((x) => x.trim()).filter(Boolean);

  const facts = (V) => {
    const L = [], X = A.examList();
    const add = (id, t, k, x, go, ex, o) => L.push(Object.assign({ id, t, k, x: String(x).replace(/[ \t]+/g, ' ').trim(), go: goList(go), ex: ex || '' }, o || {}));
    X.forEach((e) => {
      const low = e.toLowerCase(), P = (A.pathOf(e) || []).map(A.findCourse).filter(Boolean), I = (c) => (A.COURSE_INFO || {})[c.id] || {};
      if (A.monthsOn()) { const T = monthly(e);
        add('gia-' + low, `Học phí ${e} bao nhiêu?`, `giá ${e}|học phí ${e}|${e} bao nhiêu tiền|gói ${e}|giá gói tháng ${e}|học ${e} hết bao nhiêu|giá khóa ${e}|bảng giá ${e}|học phí khóa ${e} b1|học phí ${e} b2|giá ${e} b1|học ${e} 1 tháng bao nhiêu tiền`,
          `Học phí ${e}:\n` + T.filter((q) => [1, 3, 6, T.length].includes(q.n)).map((q) => `• ${q.n} tháng: ${M(q.price)}` + (q.n > 1 ? ` (khoảng ${M(Math.round(q.price / q.n / 1000) * 1000)} mỗi tháng)` : '')).join('\n') + '\nBạn trả một lần, học được mọi chặng và gói không tự gia hạn. Muốn xem số tháng khác, bạn mở trang học phí.', 'gia, hoc-thu', e, { same: 'gia' }); }
      const range = (c) => (I(c).from ? I(c).from + ' lên ' + I(c).to : c.targetName);
      add('lo-trinh-' + low, `Lộ trình ${e} gồm những chặng nào?`, `khóa ${e} có gì|các chặng ${e}|${e} học những gì|${e} bao nhiêu buổi|khóa học ${e}|có khóa ${e} không|lộ trình học ${e}|muốn học ${e}|tư vấn ${e}|khóa ${e}|${e} đi từ đâu lên đâu qua những chặng nào|lộ trình ${e} chia mấy mốc|${e} có mấy chặng`,
        `Lộ trình ${e} có ${P.length} chặng:\n` + P.map((c) => `• ${range(c)}${/nhịp nhanh/i.test(A.courseName(c)) ? ', nhịp nhanh' : ''}: ${c.sessions} buổi${A.courseHasLessons && !A.courseHasLessons(c) ? ' (đang mở dần)' : ''}`).join('\n') + '\nBạn vào học từ chặng hợp trình độ. Gói tháng mở cả lộ trình.', 'lo-trinh-mt, gia', e);
      A.COURSES.filter((c) => c.exam === e && !(A.examOff && A.examOff(c.exam))).forEach((c) => { const f = I(c); if (!f.name && !c.short) return;
        if (!P.includes(c)) return; /* chỉ chặng đang bán */
        const f1 = f.from || '', t1 = f.to || '', who = String(f.who || c.fit || '').replace(/\s*\([^)]*\)/g, ''), w1 = (who.match(/^.{0,170}?[.;](?=\s|$)/) || [who.length <= 170 ? who : ''])[0].replace(/[.;\s]+$/, ''), ft = /nhịp nhanh/i.test(A.courseName(c));
        add('chang-' + c.id, `Chặng ${A.courseName(c)} học gì?`, ft ? `${e} ${t1} nhịp nhanh|nhịp nhanh ${e} ${t1} khác nhịp thường thế nào|khóa nhanh ${e} ${t1}|${e} ${t1} cấp tốc|học ${e} ${t1} nhanh|${e} ${f1} lên ${t1} nhanh` : `${e} ${f1} lên ${t1}|${e} ${t1}|chặng ${f1} ${t1} ${e}|học ${e} ${t1}|khóa ${e} ${t1}|${e} ${f1} ${t1} mấy buổi|${e} ${f1} ${t1} dành cho ai|${e} ${t1}+ có khóa không|muốn đạt ${e} ${t1}|${f1} lên ${t1} ${e} học chặng nào|có ${f1} rồi cần ${t1} ${e}|đang ${f1} ${e} cần ${t1} vô chặng nào` + (f1 === 'A1' ? `|mới a1 học ${e} chặng nào|${e} cho người mới a1` : ''),
          `Chặng ${A.courseName(c)} gồm ${c.sessions} buổi. ${w1 ? 'Hợp với: ' + w1[0].toLowerCase() + w1.slice(1) + '.' : ''}${(f.can || []).length ? '\nHọc xong bạn làm được:\n' + f.can.slice(0, 3).map((x) => '• ' + x).join('\n') : ''}${A.courseHasLessons && !A.courseHasLessons(c) ? '\nChặng này đang mở dần bài, bạn hỏi tư vấn viên lịch mở trước khi mua nha.' : ''}`, 'khoa-hoc, lo-trinh-mt', e); });
      const F = { VSTEP: A.VSTEP_FORMAT, APTIS: A.APTIS_FORMAT, TOEIC: A.TOEIC_FORMAT }[e];
      if (F) add('de-' + low, `Cấu trúc đề thi ${e} thế nào?`, `đề ${e} gồm mấy phần|thời gian thi ${e}|cấu trúc ${e}|dạng đề ${e}|${e} thi những gì|thi ${e} bao lâu|${e} thi mấy câu|${e} có mấy kỹ năng|thang điểm ${e}|${e} thi trong bao nhiêu phút|${e} phần nói có mấy part|${e} phần viết mấy bài|${e} mỗi part bao nhiêu câu|${e} nghe bao nhiêu câu|${e} đọc mấy bài`,
        `Bài thi ${e} gồm:\n` + F.map((s) => `• ${SK[s.skill] || s.skill}: ${s.time}, ${s.parts}`).join('\n') + (e === 'VSTEP' ? '\nĐiểm: ' + (A.VSTEP_LEVELS || []).map((r) => `${r.band} là ${r.level}`).join('; ') + '.' : ''), 'thi-thu', e);
      const pr = (A.PRACTICE || []).filter((t) => (t.exam || 'VSTEP') === e).length, mk = (A.MOCKS || []).filter((m) => (m.exam || 'VSTEP') === e).length;
      add('kho-de-' + low, `App có bao nhiêu đề ${e}`, `đề luyện ${e}|đề thi thử ${e}|số lượng đề ${e}|kho đề ${e}|${e} có nhiều đề không|có đề ${e} không|làm đề ${e} ở đâu|thi thử ${e}|đề ${e} trong app có mấy bộ|đề full ${e} trong app|hiện có bao nhiêu đề ${e}`, pr || mk ? `App có ${pr} đề luyện${mk ? ` và ${mk} đề thi thử` : ''} ${e}${mk ? '' : ' (chưa có đề thi thử)'}, trung tâm tự soạn theo dạng đề thi.` : `Hiện app chưa có đề luyện, đề thi thử ${e} riêng; câu hỏi nằm trong bài học.`, pr || mk ? 'luyen-tap, thi-thu' : 'khoa-hoc', e);
    });
    add('hien-co', 'App có những gì', 'tính năng của app|app này là gì|giới thiệu app|the tutors là gì|app học những gì|app dạy gì|app có khóa nào|có những khóa nào|trung tâm dạy gì', `App luyện thi ${X.join(', ')} của ${A.CONTACT.brand}: học theo buổi, luyện tập theo kỹ năng và dạng câu, thi thử có bấm giờ, sổ câu sai, lộ trình đến ngày thi, module từ vựng và chính tả, Mentor là người thật giải đáp bài. Chạy trên trình duyệt, không cần cài.`, 'hoc-thu, lo-trinh-mt');
    /* Cách dùng từng trang: lấy từ Sổ tay học viên */
    (A.GUIDEBOOK || []).filter((p) => p && p.on !== false && p.book === 'hoc-vien').forEach((p) => { const k = (S().guide || {})[p.id]; if (p.id === 'hoi-tutor' || p.id === 'thanh-toan') return; /* đã có câu soạn riêng */
      add('hd-' + p.id, p.title.replace(/^([^:]+):.*$/, '$1'), k || '', fill(p.lead, V), [/^#\//.test(p.open || '') ? '@' + p.open : '', '#' + p.id].join(',')); });
    return L;
  };
  A.assistFaq = () => { const V = vars(); return (S().faq || []).filter((f) => f && f.on !== false && f.id && f.q).map((f) => ({ id: f.id, t: fill(f.q, V), k: fill(f.k, V), x: fill(f.a, V), go: goList(f.go), my: f.my || '', human: +f.human || 0, same: ({ 'hoc-phi': 'gia' })[f.id] || '', g: f.g || '', faq: 1 })); };
  A.assistKB = () => { const M = S().more || {}; return A.assistFaq().concat(facts(vars()).map((e) => (M[e.id] ? Object.assign(e, { k: e.k + '|' + M[e.id] }) : e))); };

  /* Câu trả lời giá gói tháng, tra thẳng bảng giá đang chạy (có Early bird thì theo giá Early bird như trang mua) */
  A.assistPrice = (exam, n) => {
    const X = exam ? [exam] : A.examList(), eb = A.earlyBundle, one = (e) => { const P = A.monthPlan(n, e), q = eb ? eb(P) : null, v = q != null ? q : P.price; return `Gói ${e} ${n} tháng có giá ${M(v)}` + (q != null && q < P.price ? ` (giá Early bird, giá thường ${M(P.price)})` : n > 1 ? `, tính ra khoảng ${M(Math.round(v / n / 1000) * 1000)} mỗi tháng` : ''); };
    return X.map(one).join('. ') + '. Bạn trả một lần và học được mọi chặng của kỳ thi đó.';
  };
  /* Câu riêng của học viên đang mở, tính ngay trên máy, không gửi đi */
  A.assistMine = (kind) => {
    if (A.auth && A.auth.guest) return { text: 'Bạn chưa đăng nhập nên mình chưa xem được phần của bạn. Đăng nhập rồi hỏi lại mình nha.', go: ['!login'] };
    if (kind === 'han') { const U = A.units(); return U.length ? { text: 'Các gói bạn đang có:\n' + U.map((u) => `• ${u.title} ${u.wait ? 'hạn ' + A.endTx(u) : u.left > 0 ? 'còn ' + u.left + ' ngày (đến ' + A.fmtDate(u.end) + ')' : 'đã hết hạn'}`).join('\n') } : { text: 'Bạn chưa có gói nào. Bạn chọn mục tiêu, app gợi ý lộ trình và số tháng vừa đủ.', go: ['lo-trinh-mt'] }; }
    if (kind === 'mentor') { const m = A.mentor(), p = []; if (m.unl && m.uLeft > 0) p.push('Mentor không giới hạn còn ' + m.uLeft + ' ngày'); if (m.left > 0) p.push('còn ' + m.left + ' buổi Mentor'); if (m.pend) p.push(m.pend + ' tháng Mentor chưa bắt đầu'); return p.length ? { text: 'Bạn đang có: ' + p.join(', ') + '.' } : { text: 'Bạn chưa có gói Mentor còn hạn.', go: ['mua-mentor'] }; }
    const H = A.heroCta ? A.heroCta() : null; return H ? { text: (H.note ? String(H.note).replace(/<[^>]+>/g, '').replace(/[.\s]*$/, '. ') : '') + 'Bấm nút dưới đây là vào đúng chỗ.', link: [H.btn, H.href], go: ['lo-trinh'] } : { text: 'Bạn mở Trang chủ là thấy buổi nên học tiếp.', go: ['home'] };
  };
})(window.App);
