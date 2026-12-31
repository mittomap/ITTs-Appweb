/* Học viên mẫu của trang Học thử (anh 31/12/2026: "thiết kế dữ liệu học thử lại cho chuẩn").
   Bốn người, mỗi người một chuyện học khớp từ đầu tới cuối; người xem chọn kỳ thi ở #/hoc-thu, auth.js giữ lựa chọn (A.auth.tryAi):
     vstep   ôn VSTEP B1, học 15 ngày, xong 4 bài, đang dở bài 5, chuỗi 12 ngày, đã thi thử một lần
     aptis   ôn APTIS B1, mới học 9 ngày, xong 2 bài, đang dở bài 3, chuỗi 5 ngày, đã thi thử một lần
     ca-hai  ôn VSTEP trước, vừa mở thêm APTIS, chuỗi 6 ngày
     moi     vừa tạo tài khoản, chưa mua gì, chưa học gì
   Mọi con số suy ra từ MỘT nhật ký học (HV.ngay: các ngày có học, tính lùi từ hôm nay):
   - Mỗi ngày trong nhật ký có việc thật (phần bài, đề luyện, bài viết), tổng số phút theo thời lượng ghi trên bài. Biểu đồ phút, chuỗi ngày, lịch học đọc từ đây.
   - Ngày học cuối là HÔM QUA: hôm nay chưa làm gì nên Việc hôm nay còn nguyên. Không mốc nào ở tương lai, gói mua trước ngày học đầu tiên.
   - Điểm đề luyện, thi thử đúng bằng số câu sai nằm trong Sổ câu sai của đề đó; tuần sau nhỉnh hơn tuần trước.
   - Bài đã xong thì phần nào cũng đạt mốc mở khóa; câu còn sai chỉ nằm ở phần ôn đủ dài hoặc ở đề luyện.
   - Không có TOEIC.
   Sửa câu chuyện: sửa HV bên dưới rồi chạy scripts/hoc-thu-test.js (đối chiếu các con số giữa các màn). Máy dựng: demo.js gọi A.hocThuMau. */
(function (A) {
  const HV = {
    vstep: {
      ngay: [-17, -16, -14, -12, -11, -10, -9, -8, -7, -6, -5, -4, -3, -2, -1],
      hoc: [{ khoa: 'vstep-b1ft', xong: 4, phan: 2, trang: 1 }],
      muc: { VSTEP: 'B1' }, thi: 72, phut: 90, thang: 3, mentor: -8,
      de: [['p', 'vstep-bai-doc-01-1', -14, 0.5], ['p', 'vstep-thong-bao-ngan-01', -11, 0.63], ['v', 'vstep-viet-thu-01', -9], ['p', 'vstep-bai-doc-01-2', -7, 0.7], ['p', 'vstep-thong-bao-ngan-02', -6, 0.75], ['m', 'VSTEP', -4, 0.7], ['n', 'vstep-giao-tiep-xa-hoi-01', -2]]
    },
    aptis: {
      ngay: [-11, -10, -8, -7, -5, -4, -3, -2, -1],
      hoc: [{ khoa: 'aptis-b1ft', xong: 2, phan: 1, trang: 1 }],
      muc: { APTIS: 'B1' }, thi: 66, phut: 90, thang: 3, mentor: -5,
      de: [['p', 'aptis-ngu-phap-01', -10, 0.6], ['p', 'aptis-thong-tin-ngan-01-1', -7, 0.57], ['v', 'aptis-tra-loi-ngan-01', -5], ['p', 'aptis-bon-nguoi-01', -4, 0.72], ['m', 'APTIS', -2, 0.55]]
    },
    'ca-hai': {
      ngay: [-13, -12, -11, -9, -8, -6, -5, -4, -3, -2, -1],
      hoc: [{ khoa: 'vstep-b1ft', xong: 2, phan: 3, trang: 1 }, { khoa: 'aptis-b1ft', xong: 0, phan: 3, trang: 0, ngay: [-4, -3] }],
      muc: { VSTEP: 'B1', APTIS: 'B1' }, thi: 95, phut: 60, thang: 4, mentor: -6,
      de: [['p', 'vstep-bai-doc-01-1', -11, 0.5], ['p', 'vstep-thong-bao-ngan-01', -8, 0.63], ['p', 'aptis-ngu-phap-01', -4, 0.64], ['p', 'vstep-bai-doc-01-2', -2, 0.7]]
    }
  };
  A.HOC_THU = HV;
  /* Tên: người thứ mấy trong danh sách admin › Cài đặt › Bản học thử (RULES.demoNames). Cố định theo người, máy nào mở cũng cùng một tên */
  const THU_TU = ['vstep', 'aptis', 'ca-hai', 'moi'];
  A.hocThuTen = (ai) => { const L = String(A.rule('demoNames') || '').split(/[,\n]/).map((x) => x.trim().replace(/\s+/g, ' ')).filter(Boolean); return L.length ? L[Math.max(0, THU_TU.indexOf(ai)) % L.length] : 'Nguyễn Minh Anh'; };

  /* t: đồ nghề của demo.js { S0, at, key, hash, playPart, wrongPick } */
  A.hocThuMau = (ai, t) => {
    const H = HV[ai], { S0, at, key, hash } = t; if (!H) return;
    const P = S0.profile, store = A.store, phutPhan = (s, i) => (A.partMins ? (A.partMins(s) || [])[i] : 0) || +s.parts[i].mins || 10;
    const now0 = Date.now, luc = (ms, f) => { Date.now = () => ms; try { return f(); } finally { Date.now = now0; } }; /* Sổ câu sai tự ghi giờ hiện tại: ghi đúng giờ của ngày làm bài */
    P.goals = {}; Object.keys(H.muc).forEach((ex) => { P.goals[ex] = { v: H.muc[ex], by: 'self' }; });
    P.starts = {}; H.hoc.forEach((x) => { const c = A.findCourse(x.khoa); if (c) P.starts[c.exam] = x.khoa; });
    P.target = Object.values(H.muc)[0]; P.examDate = key(H.thi); delete P.examOf; P.examDates = {}; Object.keys(H.muc).slice(1).forEach((ex, i) => { P.examDates[ex] = key(H.thi + 28 * (i + 1)); }); /* mỗi kỳ thi một ngày */
    S0.course = H.hoc[0].khoa; S0.plan = { mins: H.phut }; S0.pace = { s: [], nudge: {} };

    /* 1) Đề luyện, thi thử: biết ngày nào đã dùng bao nhiêu phút */
    const D = {}; H.ngay.forEach((n) => { D[n] = { de: 0, bai: 0, dem: 0, viec: [] }; });
    const deCua = (x) => (x[0] === 'm' ? (A.MOCKS || []).find((T) => A.examOf(T) === x[1] && (x[1] === 'VSTEP' ? !T.secs : !!T.secs)) : (A.PRACTICE || []).find((T) => T.id === x[1]));
    const de = H.de.map((x) => ({ k: x[0], T: deCua(x), n: x[2], dat: x[3] })).filter((x) => x.T && D[x.n]);
    de.forEach((x) => { x.m = x.k === 'm' ? 100 : Math.max(5, Math.min(30, +x.T.mins || 12)); D[x.n].de += x.m; });

    /* 2) Phần bài: rải theo thứ tự lên các ngày, ngày nhiều ngày ít khác nhau */
    H.hoc.forEach((x) => {
      const SS = A.sessionsOf(x.khoa).filter((s) => s.parts && s.parts.length), L = [];
      SS.slice(0, x.xong).forEach((s) => s.parts.forEach((p, i) => { if ((p.pages || []).length) L.push({ s, i, m: phutPhan(s, i) }); }));
      const cur = SS[x.xong]; if (cur) { for (let i = 0; i < x.phan; i++) L.push({ s: cur, i, m: phutPhan(cur, i) }); if (x.trang && cur.parts[x.phan]) L.push({ s: cur, i: x.phan, m: 3, trang: x.trang }); }
      const N = x.ngay || H.ngay, tong = L.reduce((a, y) => a + y.m, 0), w = N.map((n) => 0.75 + hash('ngay' + ai + n) * 0.5), deN = N.map((n) => (x.ngay ? 0 : D[n].de)), W = w.reduce((a, y) => a + y, 0), du = tong + deN.reduce((a, y) => a + y, 0);
      const cho = N.map((n, j) => Math.max(8, (du * w[j]) / W - deN[j])), C = cho.reduce((a, y) => a + y, 0); let j = 0, het = (cho[0] * tong) / C, da = 0;
      L.forEach((y, k) => { while (j < N.length - 1 && (da + y.m / 2 > het || L.length - k < N.length - j)) { j++; het += (cho[j] * tong) / C; } da += y.m; D[N[j]].viec.push(y); });
      /* chỗ đang học dở luôn là việc cuối cùng của ngày học gần nhất */
      x.L = L; x.cur = cur; x.SS = SS;
    });

    /* 3) Làm từng việc theo đúng thứ tự thời gian */
    const cham = (p) => p.pages.filter((q) => !['cards', 'speak', 'write', 'ar'].includes(q.kind) && t.wrongPick(q) != null).length;
    const SOT = H.hoc[0].xong ? [H.hoc[0].xong - 1, H.hoc[0].xong - 2].filter((i) => i >= 0) : []; /* hai bài gần nhất: mỗi bài còn một câu sai chưa làm lại, nằm ở phần ôn từ 10 câu trở lên nên vẫn đạt mốc */
    const sotO = {}; SOT.forEach((i) => { const s = H.hoc[0].SS[i], pi = s ? s.parts.map((p, j) => [cham(p), j]).filter((y) => y[0] >= 10).map((y) => y[1]).pop() : null; if (pi != null) sotO[s.id + ':' + pi] = 1; });
    H.ngay.forEach((n, stt) => {
      let g = at(n, 19, 10 + Math.round(hash('gio' + ai + n) * 25)); const o = D[n], dau = 1 - stt / H.ngay.length; /* dau: 1 ở ngày đầu, gần 0 ở hôm qua */
      o.viec.forEach((y) => {
        const id = y.s.id + ':' + y.i, sot = sotO[id];
        t.playPart(y.s, y.s.id, y.i, y.trang || null, { miss: sot ? 1 : y.trang ? 0 : hash('sai' + id) < 0.25 + 0.4 * dau ? 1 : 0, fixed: !sot, t: g });
        const l = store.lesson(y.s.id); l.last = l.did = g; g += y.m * 60e3; o.bai += y.m; o.dem += y.trang || y.s.parts[y.i].pages.length;
      });
      de.filter((x) => x.n === n).forEach((x) => { lamDe(x, g); g += x.m * 60e3; });
      S0.activity[key(n)] = Math.max(1, o.dem); if (o.de) (S0.hocThuPhut = S0.hocThuPhut || {})[key(n)] = o.de; /* phút làm đề: biểu đồ cộng thêm vào phút học bài */
    });
    H.hoc.forEach((x) => {
      x.SS.slice(0, x.xong).forEach((s) => { const l = store.lesson(s.id); l.part = s.parts.length; l.done = true; l.self = {}; (s.self || []).forEach((r, k) => { l.self[k] = hash('s' + s.id + k) < 0.75 ? 1 : 0; }); l.notes = []; });
      if (x.cur) { const l = store.lesson(x.cur.id); l.part = x.phan; l.self = {}; l.notes = []; }
    });
    if (H.hoc[0].cur) S0.lastLesson = H.hoc[0].cur.id;
    S0.pace.s = S0.pace.s.sort((a, b) => a.at - b.at).slice(-460); /* pace.js giữ tối đa 500 mẫu: chừa chỗ cho phần người xem tự làm */

    function lamDe({ k, T, dat }, ms) {
      const date = new Date(ms).toISOString(), chon = (L, ma) => new Set(L.slice().sort((a, b) => hash(ma + a) - hash(ma + b)).slice(0, Math.round(L.length * (1 - dat)))), d10 = (r, n) => Math.round((r / Math.max(1, n)) * 20) / 2;
      if (k === 'v' || k === 'n') { S0.tests.push({ id: T.id, title: T.title, skill: T.skill, words: k === 'v' ? (T.min || 45) + 8 : 0, date }); return; }
      luc(ms, () => {
        if (k === 'p') {
          const mc = T.qs.map((q, i) => i).filter((i) => !A.qIsT(T.qs[i]) && T.qs[i].opts && typeof T.qs[i].a === 'number'), sai = chon(mc, T.id), picks = {};
          T.qs.forEach((q, i) => { const pk = mc.includes(i) ? (sai.has(i) ? (q.a + 1) % q.opts.length : q.a) : null; if (pk != null) picks[i] = pk; A.recordQ(T, i, !sai.has(i), pk); });
          const r = T.qs.length - sai.size; S0.tests.push({ id: T.id, title: T.title + ' (có bấm giờ)', skill: T.skill, score10: d10(r, T.qs.length), r, n: T.qs.length, date });
          if (mc.length === T.qs.length && A.saveLast) A.saveLast(T, { pm: 0, left: 0, picks, text: '', checks: {} });
          return;
        }
        const goc = { src: T.id, src_t: T.title, src_o: A.MOCKS.indexOf(T) }, sau = (q) => (q.a + 1) % q.opts.length;
        if (!T.secs) {
          const LI = A.mockItems.L(T), RI = A.mockItems.R(T), sL = chon(LI.map((q, i) => i), T.id + 'L'), sR = chon(RI.map((q, i) => i), T.id + 'R');
          LI.forEach((q, i) => A.wbook.note('m', T.id + ':L' + i, !sL.has(i), () => Object.assign({ q: q.q, opts: q.opts, a: q.a, u: q.opts[sau(q)], ex: q.ex, au: q.audio || null, sk: 'Nghe', qn: i + 1, ty: 'Part ' + q.part, o: i }, goc)));
          RI.forEach((q, i) => A.wbook.note('m', T.id + ':R' + i, !sR.has(i), () => Object.assign({ q: q.q, opts: q.opts, a: q.a, u: q.opts[sau(q)], ex: q.ex, ctx: { k: 'mr', id: T.id, pass: q.pass }, sk: 'Đọc', qn: i + 1, ty: 'Passage ' + (q.pass + 1), o: 100 + i }, goc)));
          const nua = (r, n) => d10(r, n); S0.tests.push({ id: T.id, title: 'Thi thử · ' + T.title + ' (Nghe + Đọc)', skill: 'mock', score10: Math.round(((nua(LI.length - sL.size, LI.length) + nua(RI.length - sR.size, RI.length)) / 2) * 2) / 2, date });
          return;
        }
        const TEN = { core: 'Core', reading: 'Đọc', listening: 'Nghe' }; let tong = 0, sai = 0; const kn = [];
        A.mockBuild(T).forEach((S, si) => { if (!TEN[S.k]) return; const mc = []; kn.push(TEN[S.k]);
          S.parts.forEach((p, pi) => (p.items || []).forEach((q) => { tong += q.w || 1; if (q.kind !== 'qt' && q.kind !== 'fl' && q.kind !== 'mt' && q.opts && typeof q.a === 'number') mc.push([q, pi, p]); }));
          const s = chon(mc.map((x, i) => i), T.id + S.k);
          mc.forEach(([q, pi, p], i) => { if (!s.has(i)) return; sai++; A.wbook.note('m', `${T.id}:${S.k[0].toUpperCase()}${q.n}`, false, () => Object.assign({ q: q.q || q.wq || `Chỗ trống (${q.n}) trong đoạn văn`, pic: q.pic, opts: q.opts, a: q.a, u: q.opts[sau(q)], sk: TEN[S.k], qn: String(q.n), ty: p.title, o: si * 100 + +q.n, ex: q.ex, ctx: { k: 'a2', id: T.id, si, pi, set: q.set }, au: S.k === 'listening' ? q.audio || p.audio || null : null }, goc)); }); });
        S0.tests.push({ id: T.id, title: `Thi thử ${A.examOf(T)} · ${T.title} (${kn.join(' + ')})`, skill: 'mock', score10: d10(tong - sai, tong), date });
      });
    }
    /* 4) Vài câu sai của đề cũ nhất đã được làm lại: sổ có cả hai trạng thái */
    { const L = Object.keys(S0.pwrong || {}).filter((k) => de[0] && k.indexOf(de[0].T.id + ':') === 0).slice(0, 3); luc(at(-1, 20, 45), () => L.forEach((k) => A.wbook.note('p', k, true))); }
    S0.tests.sort((a, b) => (a.date < b.date ? 1 : -1));

    /* 5) Gói đã mua: một ngày trước ngày học đầu tiên. Mentor mua sau khi học được một thời gian */
    A.account(); A.mentor(); const mua = at(H.ngay[0] - 1);
    S0.account.items.forEach((x) => { delete x.b0; Object.assign(x, { at: mua, months: H.thang, bundle: (A.findCourse(x.cid) || {}).exam || x.bundle }); });
    if (S0.mentor.unl) S0.mentor.unl.at = at(H.mentor);
    (S0.mentor.buys || []).forEach((x) => { x.at = at(H.mentor); });
    const VT = (A.VTOPICS || [])[0]; if (VT) { S0.notebook = {}; VT.words.slice(0, 6).forEach((w) => { S0.notebook[w[0]] = 1; }); }
    S0.streakShield = A.rule('streakShields'); S0.shieldAt = key(-1);
  };

  /* Hai khối biểu đồ trang Tiến độ trong bản học thử: tính từ chính dữ liệu đang có, làm thêm bài là đổi theo (hình dạng: data/tien-do-mau.js) */
  A.hocThuBieuDo = (cid) => {
    const S0 = A.store.get(), SS = A.sessionsOf(cid), ex = (A.findCourse(cid) || {}).exam, TEN = ['CN', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'], giua = (L) => (L.length ? Math.round(L.reduce((a, b) => a + b, 0) / L.length) : null);
    let xong = 0, dang = 0; SS.forEach((s) => { const x = A.sessionStats(s); if (x.done) xong++; else if (x.started) dang++; });
    const tests = (S0.tests || []).filter((x) => x.score10 != null && !x.phan), de = (x) => (A.PRACTICE || []).concat(A.MOCKS || []).find((T) => T.id === x.id), cung = tests.filter((x) => { const T = de(x); return T && A.examOf(T) === ex; });
    const phut = {}; ((S0.pace || {}).s || []).forEach((x) => { const k = A.dayKey(new Date(x.at)); phut[k] = (phut[k] || 0) + (x.d || x.t || 0) / 60; }); Object.keys(S0.hocThuPhut || {}).forEach((k) => { phut[k] = (phut[k] || 0) + S0.hocThuPhut[k]; });
    const ds = [-6, -5, -4, -3, -2, -1, 0].map((n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return [TEN[d.getDay()], Math.round(phut[A.dayKey(d)] || 0)]; });
    const T0 = cung.length ? Math.min(...cung.map((x) => +new Date(x.date))) : 0, tuan = {}; cung.forEach((x) => { const w = Math.floor((+new Date(x.date) - T0) / 6048e5); (tuan[w] = tuan[w] || []).push(x.score10 * 10); });
    const KN = { core: ['core', 'grammar', 'vocab'], listening: ['listening'], reading: ['reading'], writing: ['writing'], speaking: ['speaking'] };
    return { mau: false, baiHoc: { xong, dang, chua: SS.length - xong - dang }, phutNgay: { mucTieu: A.planMins ? A.planMins() : 90, ds },
      diemTuan: Object.keys(tuan).sort((a, b) => a - b).map((w) => ['Tuần ' + (+w + 1), giua(tuan[w])]),
      kyNang: Object.keys(KN).map((k) => [k, giua(cung.filter((x) => KN[k].includes(x.skill)).map((x) => x.score10 * 10))]) };
  };
})(window.App);
