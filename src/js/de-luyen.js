/* Đề Luyện tập trích từ đề Thi thử lấy ở OLMS (anh 28/12/2026: Luyện tập = theo dạng hoặc đề mini, "dữ liệu được tách bài bản và có logic từ Thi thử").
   Không cất thêm bản nào của câu hỏi: mỗi lần nội dung đổi (gói đề tới, admin sửa đề), A.deLuyenDung() dựng lại các đề này từ A.MOCKS rồi nối vào A.PRACTICE. Sửa câu ở đề Thi thử là đề Luyện tập đổi theo.
   Chia theo số đề, để ba nơi không trùng câu nhau (số sửa ở admin, Quy tắc học):
   - RULES.deGiu: để dành cho Thi thử, không câu nào có ở Luyện tập;
   - RULES.deMini: làm đề mini (một kỹ năng, trộn các phần như đề thật nhưng ngắn);
   - các đề còn lại: tách theo từng dạng bài.
   Tên, mô tả từng dạng: UI_TEXT dl<Mã>, dl<Mã>T. Trang quản trị không nối các đề này vào PRACTICE (chỉ sửa ở đề gốc). */
(function (A) {
  const so = (k) => new Set(String(A.rule(k) || '').split(/[^\d]+/).filter(Boolean).map(Number)), z = (n) => String(n).padStart(2, '0');
  const X = (T) => (T.exam === 'APTIS' ? 'APTIS' : 'VSTEP'), ten = (k) => A.uiTx('dl' + k), ta = (k) => A.uiTx('dl' + k + 'T');
  A.deGiu = (T) => T.src === 'olms' && so('deGiu').has(+T.no);
  /* Câu của đề thi → câu của đề luyện. g: đường dẫn trong đề gốc, để Phản ánh và Sửa mở đúng câu */
  const nghe1 = (q, g, t) => [{ p: q[1], opts: q[2], a: q[3], ex: q[4], audio: q[0], script: q[5] || '', ev: q[6] || '', t }, g];
  const ngheBo = (d, g, t) => (d.qs || []).map((q, i) => [{ p: q[0], opts: q[1], a: q[2], ex: q[3], ev: q[4] || '', audio: d.audio, script: d.script || '', t }, g.concat('qs', i)]);
  const docBo = (qs, g) => (qs || []).map((q, i) => [{ p: q[0], opts: q[1], a: q[2], ex: q[3], para: q[4], ev: q[5] || '' }, g.concat('qs', i)]);
  const bo = (L) => ({ qs: L.map((x) => x[0]), _q: L.map((x) => x[1]) });
  const noiV = (T, re) => { const L = (T.S || []).filter((s) => re.test(s.part)); return { stages: L }; };
  const viet = (T, i) => { const w = (T.W || [])[i] || {}; return { prompt: w.prompt, min: w.min, checks: w.checks || [], sample: w.sample, _g: ['W', i] }; };
  /* Phần của đề APTIS theo kỹ năng, số thứ tự */
  const P = (T, k, i) => { const si = (T.secs || []).findIndex((s) => s.k === k), p = si < 0 ? null : (T.secs[si].parts || [])[i]; return [p || {}, ['secs', si, 'parts', i]]; };
  const qtBo = ([p, g]) => (p.qs || []).map((q, i) => [Object.assign({}, q, { ctx: q.ctx || p.note || '' } /* lời dặn của phần: tình huống, thời gian */, p.audio ? { audio: p.audio, script: p.script || '' } : {}), g.concat('qs', i)]);
  const nghe13 = (T, du) => { const [p, g] = P(T, 'listening', 0); return (p.items || []).map((q, i) => [Object.assign({ p: q.q }, q), g.concat('items', i)]).filter((x, i) => i % 2 === du); };
  const nghe34 = (T, i) => { const [p, g] = P(T, 'listening', i); return ngheBo(p, g); };
  const noiA = (T, i) => { const [p] = P(T, 'speaking', i), L = p.items || p.qs || []; return { stages: L.map((s) => ({ part: p.title, q: s.q, prep: s.prep || 0, lim: s.lim, sample: s.sample, img: s.img || (s.pics || [])[0] })) }; };
  const doc1 = (T) => { const [p, g] = P(T, 'reading', 0); return Object.assign(bo((p.qs || []).map((q, i) => [{ p: A.uiTx('dlTrong', { n: i + 1 }), opts: q[0], a: q[1], ex: q[2] }, g.concat('qs', i)])), { passage: { title: '', text: String(p.text || '').split(/\n\s*\n/) } }); };
  const doc3 = (T) => { const [p, g] = P(T, 'reading', 2); return Object.assign(bo(docBo(p.qs, g)), { passage: { title: p.head || '', text: p.text || [] } }); };
  const doc4 = (T) => { const [p] = P(T, 'reading', 3); return Object.assign(bo(qtBo(P(T, 'reading', 3))), { passage: { title: p.head || '', text: p.text || [] } }); };
  /* Core: phần 0 là 25 câu ngữ pháp, phần 1 đến 5 là 5 nhóm từ vựng */
  const nguPhap = (T) => { const [p, g] = P(T, 'core', 0); return docBo(p.qs, g); }, tuVung = (T, L) => L.flatMap((i) => qtBo(P(T, 'core', i)));
  const docV = (T, i) => { const p = (T.R || [])[i] || {}; return Object.assign(bo(docBo(p.qs, ['R', i])), { passage: { title: p.title, text: p.text || [] } }); };
  const p1V = (T, a, b) => ((T.L || {}).p1 || []).map((q, i) => nghe1(q, ['L', 'p1', i], 'ann')).slice(a, b), p23 = (T, k, i) => ngheBo(((T.L || {})[k] || [])[i] || {}, ['L', k, i], k === 'p2' ? 'conv' : 'talk');
  /* Dạng bài: [mã, kỹ năng, chữ trên địa chỉ, phút, số bộ mỗi đề, dựng(đề, bộ thứ mấy)] */
  const DANG = {
    VSTEP: [
      ['VTb', 'listening', 'thong-bao-ngan', 6, 1, (T) => bo(p1V(T, 0, 8))],
      ['VHt', 'listening', 'hoi-thoai', 4, 3, (T, i) => bo(p23(T, 'p2', i))],
      ['VBn', 'listening', 'bai-noi-dai', 6, 3, (T, i) => bo(p23(T, 'p3', i))],
      ['VDoc', 'reading', 'bai-doc', 15, 4, docV],
      ['VThu', 'writing', 'viet-thu', 20, 1, (T) => viet(T, 0)],
      ['VLuan', 'writing', 'viet-luan', 40, 1, (T) => viet(T, 1)],
      ['VN1', 'speaking', 'giao-tiep-xa-hoi', 3, 1, (T) => noiV(T, /^Part 1/)],
      ['VN2', 'speaking', 'thao-luan-giai-phap', 4, 1, (T) => noiV(T, /^Part 2/)],
      ['VN3', 'speaking', 'phat-trien-chu-de', 5, 1, (T) => noiV(T, /^Part 3/)]
    ],
    APTIS: [
      ['AC1', 'core', 'ngu-phap', 12, 1, (T) => bo(nguPhap(T))],
      ['AC2', 'core', 'tu-vung', 13, 1, (T) => bo(tuVung(T, [1, 2, 3, 4, 5]))],
      ['AD1', 'reading', 'dien-tu', 3, 1, doc1],
      ['AD2', 'reading', 'sap-xep-cau', 4, 1, (T) => bo(qtBo(P(T, 'reading', 1)))],
      ['AD3', 'reading', 'bon-nguoi', 10, 1, doc3],
      ['AD4', 'reading', 'ghep-tieu-de', 12, 1, doc4],
      ['AN1', 'listening', 'thong-tin-ngan', 6, 2, (T, i) => bo(nghe13(T, i))],
      ['AN2', 'listening', 'ghep-nguoi-noi', 4, 1, (T) => bo(qtBo(P(T, 'listening', 1)))],
      ['AN3', 'listening', 'nam-nu-hay-ca-hai', 4, 1, (T) => bo(nghe34(T, 2))],
      ['AN4', 'listening', 'doc-thoai', 5, 1, (T) => bo(nghe34(T, 3).concat(nghe34(T, 4)))],
      ['AV1', 'writing', 'tra-loi-ngan', 3, 1, (T) => bo(qtBo(P(T, 'writing', 0)))],
      ['AV2', 'writing', 'dien-mau-don', 7, 1, (T) => bo(qtBo(P(T, 'writing', 1)))],
      ['AV3', 'writing', 'nhom-chat', 10, 1, (T) => bo(qtBo(P(T, 'writing', 2)))],
      ['AV4', 'writing', 'hai-email', 30, 1, (T) => bo(qtBo(P(T, 'writing', 3)))],
      ['AN5', 'speaking', 've-ban-than', 2, 1, (T) => noiA(T, 0)],
      ['AN6', 'speaking', 'ta-anh', 3, 1, (T) => noiA(T, 1)],
      ['AN7', 'speaking', 'so-sanh-hai-anh', 3, 1, (T) => noiA(T, 2)],
      ['AN8', 'speaking', 'chu-de-truu-tuong', 3, 1, (T) => noiA(T, 3)]
    ]
  };
  /* Đề mini: các phần (tên lấy của dạng tương ứng) của một kỹ năng */
  const b = (k, skill, o) => Object.assign({ skill, title: ten(k) }, o);
  const MINI = {
    VSTEP: [
      ['MVN', 'listening', 'mini-nghe', 14, 2, (T, i) => [b('VTb', 'listening', bo(p1V(T, i * 4, i * 4 + 4))), b('VHt', 'listening', bo(p23(T, 'p2', i))), b('VBn', 'listening', bo(p23(T, 'p3', i)))]],
      ['MVD', 'reading', 'mini-doc', 30, 2, (T, i) => [0, 1].map((j) => ({ ...b('VDoc', 'reading', docV(T, i + j * 2)), title: ten('VDoc') + ' ' + (j + 1) }))],
      ['MVS', 'speaking', 'mini-noi', 12, 1, (T) => [b('VN1', 'speaking', noiV(T, /^Part 1/)), b('VN2', 'speaking', noiV(T, /^Part 2/)), b('VN3', 'speaking', noiV(T, /^Part 3/))]]
    ],
    APTIS: [
      ['MAC', 'core', 'mini-core', 13, 2, (T, i) => [b('AC1', 'core', bo(nguPhap(T).filter((x, j) => j % 2 === i))), b('AC2', 'core', bo(tuVung(T, i ? [2, 4] : [1, 3, 5])))]],
      ['MAD', 'reading', 'mini-doc', 17, 1, (T) => [b('AD1', 'reading', doc1(T)), b('AD2', 'reading', bo(qtBo(P(T, 'reading', 1)))), b('AD3', 'reading', doc3(T))]],
      ['MAN', 'listening', 'mini-nghe', 14, 2, (T, i) => [b('AN1', 'listening', bo(nghe13(T, i))), i ? b('AN3', 'listening', bo(nghe34(T, 2))) : b('AN2', 'listening', bo(qtBo(P(T, 'listening', 1)))), b('AN4', 'listening', bo(nghe34(T, 3 + i)))]],
      ['MAV', 'writing', 'mini-viet', 20, 1, (T) => [b('AV1', 'writing', bo(qtBo(P(T, 'writing', 0)))), b('AV2', 'writing', bo(qtBo(P(T, 'writing', 1)))), b('AV3', 'writing', bo(qtBo(P(T, 'writing', 2))))]],
      ['MAS', 'speaking', 'mini-noi', 11, 1, (T) => [b('AN5', 'speaking', noiA(T, 0)), b('AN6', 'speaking', noiA(T, 1)), b('AN7', 'speaking', noiA(T, 2)), b('AN8', 'speaking', noiA(T, 3))]]
    ]
  };
  /* Danh sách dạng của một kỳ thi: [{ k, kn: kỹ năng, mini, ten, ta, phut, ds: [đề] }]; dạng chưa có đề thì bỏ */
  A.dangLuyen = (ex, mini) => {
    const by = {}; A.PRACTICE.forEach((x) => { if (x._ol && x.exam === ex) (by[x._ol] = by[x._ol] || []).push(x); });
    return ((mini ? MINI : DANG)[ex] || []).map(([k, kn, , phut]) => ({ k, kn, mini: !!mini, ten: ten(k), ta: ta(k), phut, ds: by[k] || [] })).filter((d) => d.ds.length);
  };
  A.deLuyenDung = () => {
    if (window.ITTS_ADMIN || !Array.isArray(A.PRACTICE) || !Array.isArray(A.MOCKS)) return;
    const goc = A.PRACTICE.filter((x) => !x._ol), giu = so('deGiu'), mini = so('deMini'), dem = {}, dau = {}, ra = [];
    A.MOCKS.filter((T) => T && T.src === 'olms').sort((x, y) => x.no - y.no).forEach((T) => {
      const no = +T.no, ex = X(T), M = mini.has(no); if (giu.has(no)) return;
      (M ? MINI : DANG)[ex].forEach(([k, kn, chu, phut, n, f]) => {
        for (let i = 0; i < n; i++) {
          const stt = (dem[k] = (dem[k] || 0) + 1), sk = M ? 'mixed' : kn, ma = `${ex.toLowerCase()}-${chu}-${z(no)}${n > 1 ? '-' + (i + 1) : ''}`;
          const o = { id: ma, skill: sk, exam: ex, course: T.course, level: 'B1–B2', src: 'olms', _ol: k, _t: T.id, so: stt, title: `${ten(k)} ${z(stt)}`, desc: ta(k), mins: phut };
          /* Đề chưa có phần này (vd chưa có Core): không ra đề trống. Lúc mới có thẻ đề, nội dung chưa tải (scripts/chia-goi.js) thì vẫn đếm đủ */
          const d = f(T, i), S0 = (T.secs || []).filter((x) => (x.parts || []).length); if (S0.length && (M ? d.some((B) => !(B.qs || B.stages || []).length) : d.qs && !d.qs.length)) { dem[k]--; continue; }
          if (M) { o.kn = kn; o.blocks = d; if (!dau[ex] && kn !== 'core') { /* đề mini đầu cho khách làm thử: một kỹ năng của bài thi, không phải Core */ dau[ex] = 1; o.free = '1'; } } else Object.assign(o, d);
          ra.push(o);
        }
      });
    });
    A.PRACTICE = goc.concat(ra);
  };
  /* Đường dẫn dữ liệu của một đề luyện (i: câu, bi: phần) cho nút Phản ánh, Sửa: đề trích thì chỉ về đề Thi thử gốc */
  A.duongDe = (T, i) => {
    const P0 = T.mixOf || T, q = i != null && (T._q || [])[i];
    if (P0._ol) return { key: 'MOCKS', path: [A.MOCKS.findIndex((x) => x.id === P0._t)].concat(q || T._g || []) };
    return { key: 'PRACTICE', path: [A.PRACTICE.indexOf(P0)].concat(T.mixOf ? ['blocks', T.bi] : [], i != null ? ['qs', i] : []) };
  };
  /* Đã luyện mấy phần trăm câu của một đề Thi thử ở Luyện tập (đề đã nộp / đề trích từ nó) */
  A.daLuyen = (T) => { const L = A.PRACTICE.filter((x) => x._t === T.id), D = new Set((A.store.get().tests || []).map((x) => x.id)); return L.length ? Math.round((L.filter((x) => D.has(x.id)).length / L.length) * 100) : 0; };
  /* Tên đề Thi thử mà đề luyện này trích ra; đã nộp đề Thi thử đó chưa */
  A.deGoc = (x) => (x && x._t && A.MOCKS.find((T) => T.id === x._t)) || null;
  A.daGap = (x) => !!(x && x._t && A.testDone('m', x._t));
  /* Kỳ thi đang tạm khóa đề (RULES.deTam, mặc định TOEIC): thẻ hiện Tạm khóa, không mời mua; đề đã nộp vẫn xem lại được */
  A.deTam = (ex) => !A.PV && !(A.adminMode && A.adminMode()) && String(A.rule('deTam') || '').toUpperCase().split(/[\s,;]+/).includes(ex);
})(window.App);
