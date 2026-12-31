/* =========================================================
   Trang học một buổi (bố cục theo bản phác thảo trên canvas):
   - Trái: 5 phần của buổi + Tự đánh giá
   - Trên: ô tiến trình của mọi trang trong buổi
   - Giữa: thẻ bài tập kiểu Duolingo (thanh tiến độ, combo, Bé Cam)
   - Trên câu hỏi: Mẹo làm bài (thu gọn được, nhớ lựa chọn). Dưới: Đáp án có giải thích
   Mỗi trang chỉ có MỘT tương tác, bấm Tiếp tục đến hết buổi.
   ========================================================= */
(function (A) {
  const { esc, norm, icon, cam, store } = A;
  const VN = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữự]/i; /* đề nói có chỉ dẫn tiếng Việt: hiện như đề bài, không phải lời giám khảo */
  const partKey = (p) => String(p.key || '').replace(/\d+$/, ''); /* listening2 → listening: phần cùng loại dùng chung màu, mẹo */
  const KIND = {
    mc: ['Trắc nghiệm', 't-pur'], order: ['Sắp xếp câu', 't-blu'], match: ['Nối cặp', 't-amb'], type: ['Gõ đáp án', 't-grn'],
    cards: ['Flashcard', 't-red'], theory: ['Lý thuyết', 't-red'], dialogue: ['Lời thoại', 't-blu'], speak: ['Luyện nói', 't-red'], write: ['Luyện viết', 't-amb'],
    /* Question template theo tài liệu đặc tả (qt.js) */
    ms: ['Chọn nhiều đáp án', 't-pur'], tf: ['Đúng / Sai', 't-blu'], fill: ['Điền vào chỗ trống', 't-grn'], open: ['Tự luận ngắn', 't-grn'], passage: ['Bài đọc / nghe', 't-blu'],
    dd: ['Chọn từ thả xuống', 't-amb'], hot: ['Chạm chọn từ', 't-red'], cat: ['Phân loại', 't-amb'], ar: ['Đọc to', 't-red'], tvideo: ['Video tương tác', 't-red']
  };
  /* Dạng thêm (qt-them.js): tên, màu nhãn khai cùng dạng */
  Object.values((A.qt && A.qt.EXT) || {}).forEach((t) => { KIND[t.k] = [t.name, t.tone || 't-blu']; });
  const DE = ['mc', 'theory', 'dialogue', 'passage', 'cards', 'type', 'fill', 'open', 'tf', 'dd', 'write', 'speak']; /* cách bấm đã rõ: điện thoại không chen lời dẫn lần đầu trên câu hỏi, nút ? cạnh nhãn dạng câu vẫn mở được */
  const QT = (k) => A.qt && A.qt.owns(k);
  const XT = (q) => (A.qt && A.qt.EXT[q.kind]) || {};
  const TROPHY = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v5M8 21h8"/></svg>';
  const X = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
  const PREV = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  const DOWN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  /* Mini-test, bài kiểm tra: không nhắc sai liền nhau, không hiện mẹo */
  const laTest = A.lessonIsTest = (p) => partKey(p) === 'minitest' || /mini-?\s?test|^kiểm tra/i.test(p.name || '');
  /* Mẹo đứng trên câu hỏi: đúng kỹ năng của hoạt động, và trước khi làm thì không để lộ đáp án (mẹo chứa nguyên văn đáp án của một câu trong hoạt động). Kiểm: scripts/meo-test.js */
  const SK = { speak: /ghi âm|phát âm|đọc to|nói to|khi nói|bài nói|phút nói|giây (mỗi|cho mỗi) câu|speaking|shadowing|\bNói P?\d/i, listen: /\bnghe\b|audio|listening/i, write: /\bviết (bài|thư|email|đoạn|xong|đủ|ít nhất|theo|từng câu)|bài viết|email|writing/i, read: /đọc (lướt|cả bài|cả thư|cả truyện|bài|đoạn|câu hỏi)|reading/i };
  const skillOf = (q) => (['speak', 'pic', 'ar', 'rd'].includes(q.kind) ? 'speak' : ['write', 'mw'].includes(q.kind) ? 'write' : q.audio || q.kind === 'dialogue' ? 'listen' : q.kind === 'passage' && (q.qs || []).length && (q.text || []).length && !q.plain ? 'read' : '');
  let GIO = null; /* đồng hồ học viên tự bấm: { key, end, t } */
  const hopKyNang = (h, q) => { const S = Object.keys(SK).filter((k) => SK[k].test((h && h.text) || '')), sk = skillOf(q); return !sk || !S.length || S.includes(sk); }; /* mẹo lần đầu của phần Phát âm không chen vào bài nghe */
  const nk = (t) => ' ' + String(t || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}']+/gu, ' ').trim() + ' ';
  const CHUNG = /^ (to|do|an|so|me|no|can|am|he|may|hai|ba|la|on|in|ta|nay|không|có|đúng|sai|\d{1,2}|.) $/u; /* chữ trùng với tiếng Việt hoặc quá ngắn: không coi là lộ đáp án */
  const keysOf = (q) => {
    const o = q.opts || [], B = q.blanks || [];
    if (q.kind === 'passage') return (q.qs || []).flatMap(keysOf);
    if (['mc', 'theory', 'dialogue'].includes(q.kind)) return [o[q.a]];
    if (q.kind === 'ms') return [].concat(q.a || []).map((i) => o[i]);
    if (B.length) return B.map((b) => (Array.isArray(b) ? b[0] : b));
    if (['open', 'type', 'order'].includes(q.kind)) return [q.a].concat(q.acc || []);
    if (q.kind === 'hot') return (String(q.s || '').match(/\[\[(.+?)\]\]/g) || []).map((x) => x.slice(2, -2));
    return [];
  };
  A.tipLeaks = (tip, q) => { const t = nk(tip); if (q.kind === 'match' && (q.pairs || []).some((x) => !CHUNG.test(nk(x[0])) && t.includes(nk(x[0])) && t.includes(nk(x[1])))) return true; return keysOf(q).some((k) => { const x = nk(k); return x.trim() && !CHUNG.test(x) && t.includes(x); }); };
  A.lessonTips = (p, q, done) => {
    if (laTest(p)) return [];
    const sk = skillOf(q), has = new Set(p.pages.map(skillOf));
    return (p.tips || []).filter((t) => { const S = Object.keys(SK).filter((k) => SK[k].test(t)); if (S.length && !S.includes(sk) && q.kind !== 'cards' && (sk || S.some((k) => has.has(k)))) return false; return done || !A.tipLeaks(t, q); });
  };

  A.views = A.views || {};
  A.views.lesson = function (sid, part0) {
    const S = A.findSession(sid);
    if (!S || !A.findCourse(A.courseOfSession(sid) || A.MAIN_COURSE)) return A.views.notFound(); /* kỳ thi đang tắt trong admin: findCourse không trả khóa */
    { const cid0 = A.courseOfSession(sid) || A.MAIN_COURSE; if (A.sessionOpen && !A.sessionOpen(cid0, sid)) return A.lessonLockView(cid0, S); }
    const L = store.lesson(sid);
    if (!L.parts || Array.isArray(L.parts)) L.parts = {};
    if (L.part == null) L.part = 0;
    L.self = L.self || {};
    const NP = S.parts.length;
    const CID = A.courseOfSession(sid) || A.MAIN_COURSE, fixedC = !!+((A.findCourse(CID) || {}).mins), SS = A.sessionsOf(CID), UP = A.upcomingOf(CID), CNAME = A.courseName(A.findCourse(CID)) || 'khóa học';
    if (part0 != null && part0 >= 0) L.part = Math.min(NP, part0); /* mở thẳng một phần từ URL; phần đang khóa sẽ lùi về phần mở gần nhất khi vẽ */
    /* Buổi chưa có phần, hoặc phần chưa có hoạt động (đang soạn): hiện trang chờ thay vì lỗi */
    if (!NP || (L.part < NP && !((S.parts[L.part] || {}).pages || []).length)) {
      const empty = !NP;
      return { title: 'Bài ' + S.no + ' · ' + S.title, crumb: ['#/khoa-hoc/' + CID, CNAME], edit: () => '#/soan/khoa-hoc/' + CID + '/' + A.studioSi(CID, S) + (empty ? '' : '/' + L.part),
        html: () => `<section class="card pad stack" style="max-width:640px"><div class="eyebrow">Bài ${esc(String(S.no))}${empty ? '' : ' · Phần ' + (L.part + 1)}</div><h2 style="margin:0">${esc(S.title || '')}</h2><p class="muted">${empty ? 'Bài này chưa có phần nào, nội dung đang được soạn.' : 'Phần này chưa có hoạt động nào, nội dung đang được soạn.'}</p><div class="row" style="justify-content:flex-start;gap:8px">${!empty ? S.parts.map((P, i) => (P.pages || []).length && i !== L.part ? `<a class="btn btn-sm b-o" href="${A.url.lesson(S.id, i)}">Phần ${i + 1}: ${esc(P.name || '')}</a>` : '').join('') : ''}<a class="btn btn-sm b-r" href="#/khoa-hoc/${CID}">Về khóa học</a></div></section>` };
    }
    const PS = (pi) => (L.parts[pi] = L.parts[pi] || { qi: 0, res: {}, streak: 0, best: 0, done: false });
    let G, ansKey = null, timer = null, rec = null;
    /* Đang làm dở một hoạt động (đã chọn vài câu, chưa bấm Kiểm tra) mà thoát hay tải lại trang: lựa chọn giữ ở L.dr['phần:câu'], vào lại thấy nguyên.
       Kiểm tra xong thì bỏ. Video (L.tv) và bài viết (L.writing) có chỗ giữ riêng */
    const DRK = ['picked', 'sel', 'typed', 'mp', 'flipped'];
    const drClear = (pre) => { const D = L.dr || {}; Object.keys(D).forEach((k) => { if (thuoc(k, pre)) delete D[k]; }); };
    function drSave() {
      if (L.part >= NP || !page() || ttOn()) return; const k = tvKey(), q = page(); if (G.checked) return drClear(k);
      if (q.kind === 'tvideo' || q.kind === 'write' || q.kind === 'mw' || q.kind === 'speak') return;
      const d = {}, z = fresh(); DRK.forEach((x) => { if (JSON.stringify(G[x]) !== JSON.stringify(z[x])) d[x] = G[x]; }); if (G.x) d.x = Object.assign({}, G.x, { rec: false, err: '' });
      if (Object.keys(d).length) { (L.dr = L.dr || {})[k] = JSON.parse(JSON.stringify(d)); } else drClear(k);
      clearTimeout(A._lsDraftT); A._lsDraftT = setTimeout(() => { A._lsDraftT = 0; store.save(); }, 300);
    }
    /* Hoạt động đã chấm: giữ câu trả lời và lời giải, mở lại là xem lại được; muốn làm thêm thì bấm Làm lại. Nội dung câu đổi (mã ở n khác) thì bỏ */
    const kqMa = (q) => JSON.stringify(q, (k, v) => (k === '_stt' ? undefined : v)).length, kqBo = (q) => ['tvideo', 'write', 'mw', 'speak', 'pic', 'rd', 'cards', 'ar'].includes(q.kind) || readOnly(q);
    function kqSave(q, g) {
      if (kqBo(q) || ttOn()) return; const G = g, d = { n: kqMa(q), res: G.res, pt: G.pt || null }; ['picked', 'sel', 'typed', 'mp'].forEach((x) => { const v = G[x]; if (v != null && v !== '' && v !== 0 && !(Array.isArray(v) && !v.length)) d[x] = v; });
      if (G.x) d.x = Object.assign({}, G.x, { rec: false, playing: false, nghe: null, err: '' }); (L.kq = L.kq || {})[tvKey()] = JSON.parse(JSON.stringify(d));
    }
    const thuoc = (k, pre) => k === pre || k.indexOf(pre + '.') === 0 || (pre.slice(-1) === ':' && k.indexOf(pre) === 0); /* 'phần:' = cả phần, 'phần:hoạt động' = mọi câu của hoạt động đó */
    const kqClear = (pre) => { const D = L.kq || {}; Object.keys(D).forEach((k) => { if (thuoc(k, pre)) delete D[k]; }); };
    function kqLoad(g, q) {
      const ps = PS(L.part), d = q && (L.kq || {})[tvKey()]; if (!d || !ttCau(L.part, ps.qi, siNow()) || L.redoN || (ps.redo && ps.redo.includes(ps.qi))) return g;
      if (d.n !== kqMa(q)) { kqClear(tvKey()); return g; }
      return Object.assign(g, JSON.parse(JSON.stringify(d)), { n: undefined, checked: true, cu: true, gain: 0, lost: false });
    }
    const drFlush = () => { if (!A._lsDraftT) return; clearTimeout(A._lsDraftT); A._lsDraftT = 0; store.save(); }; /* đóng tab, tải lại trang khi vừa chọn xong: ghi ngay; không có gì chờ ghi thì thôi, kẻo đè tab khác */
    function drLoad() {
      const g = fresh(), q = L.part < NP && page(), d = q && (L.dr || {})[tvKey()]; if (!d) return kqLoad(g, q);
      try { const c = JSON.parse(JSON.stringify(d)); /* nội dung câu đã sửa trong admin (đổi số câu con) thì bỏ phần dở cũ */ if (c.x && c.x.sub && c.x.sub.length !== (q.qs || []).length) { drClear(tvKey()); return kqLoad(g, q); } return Object.assign(g, c); } catch (e) { return g; }
    }
    const fresh = () => ({ picked: null, sel: [], typed: '', l: null, r: null, mp: {}, flipped: [], checked: false, gain: 0, pop: false, playing: false, showScript: false, spoke: false, time: null, running: false, audioURL: null, checks: {}, text: '' });
    G = fresh();
    const part = () => S.parts[L.part];
    /* MỖI MÀN ĐÚNG MỘT CÂU (nguyên tắc cứng, docs/10 mục 57). Dữ liệu giữ bài đọc, bài nghe chung một chỗ với các câu của nó (một hoạt động, ps.qi);
       màn học đi từng câu trong đó (ps.si = số thứ tự câu trong hoạt động), bài đọc và nút nghe vẫn ở cạnh từng câu. Kiểm: scripts/mot-cau-test.js */
    const pageAt = (gi) => part().pages[gi], nhieu = A.nhieuCau;
    const full = () => pageAt(PS(L.part).qi);
    /* Các câu phải đi qua ở một hoạt động: bình thường là tất cả, đang làm lại câu sai thì chỉ các câu ở ps.rq */
    const dsCau = (gi) => { const q = pageAt(gi), f = (PS(L.part).rq || {})[gi]; return !nhieu(q) ? [0] : f && f.length && f.every((i) => q.qs[i]) ? f : q.qs.map((_, i) => i); };
    const siNow = () => { const ps = PS(L.part), D = dsCau(ps.qi); if (!D.includes(ps.si)) { const i = D.find((x) => !ttCau(L.part, ps.qi, x)); ps.si = i == null ? D[0] : i; } return ps.si; };
    /* Một câu của hoạt động nhiều câu, vẽ như một trang riêng. Câu có đoạn nghe riêng thì đoạn nghe lên thanh nghe đầu trang */
    const khongDe = (q) => !(q.text || []).length && !q.title && !q.instr && !String(q.p || '').replace(/thời gian gợi ý:?\s*\d+ phút\.?/i, '').trim();
    const mot = (q, i) => { const { audio, script, ...c } = q.qs[i], rieng = audio && !q.audio; return Object.assign({}, q, rieng ? { audio, script } : {}, { qs: [rieng ? c : q.qs[i]], _o: [i], _n: q.qs.length, _stt: A.sttMan(part(), part().pages.indexOf(q), i), _len: khongDe(q) && !!q.qs[i].p && !/^\s*\(/.test(q.qs[i].p) }); /* _len: hoạt động không có đề chung thì câu hỏi lên làm tiêu đề */ };
    /* Bài làm lưu trước 23/12/2026 giữ cả hoạt động trong một ô "phần:hoạt động": tách ra từng câu "phần:hoạt động.câu" */
    ['kq', 'dr'].forEach((ten) => { const D = L[ten] || {}; Object.keys(D).forEach((k) => {
      const m = /^(\d+):(\d+)$/.exec(k), P = m && S.parts[m[1]], q = P && P.pages[m[2]], sub = ((D[k] || {}).x || {}).sub; if (!nhieu(q)) return;
      if (sub && sub.length === q.qs.length && (ten === 'dr' || D[k].n === kqMa(q))) sub.forEach((x, i) => { const v = mot(q, i), y = v.qs[0], lam = A.qt.done(y, x) || A.qt.filled(y, x) > 0; if (!lam) return; const g = { x: Object.assign(A.qt.fresh(v), { sub: [x] }) }; D[k + '.' + i] = ten === 'dr' ? g : Object.assign({ n: kqMa(v), res: A.qt.grade(y, x), pt: null }, g); });
      delete D[k];
    }); });
    let motC = null;
    /* Câu tương tự (q.tt = [câu, câu...], chỉ câu lẻ): làm sai thì xem giải thích, rồi làm câu khác cùng kiểu tới khi đúng. Không tính điểm, không vào sổ câu sai.
       TT = { key, n }: đang làm câu tương tự thứ n; L.ttx[key] = 1: đã làm đúng một câu tương tự */
    let TT = null;
    const ttDs = () => { const q = L.part < NP && full(); return q && !nhieu(q) && Array.isArray(q.tt) ? q.tt : []; };
    const ttOn = () => !!(TT && TT.key === tvKey() && ttDs().length);
    const ttHet = () => ttOn() && TT.n + 1 >= ttDs().length;
    const ttCan = () => !ttOn() && !!ttDs().length && G.checked && G.res !== true && !(L.ttx || {})[tvKey()];
    const page = () => {
      if (ttOn()) return ttDs()[TT.n % ttDs().length];
      const q = full(); if (!nhieu(q)) return q;
      const k = L.part + ':' + PS(L.part).qi + ':' + siNow(); if (!motC || motC.k !== k || motC.q !== q) motC = { k, q, v: mot(q, siNow()) };
      return motC.v;
    };
    /* Kết quả từng câu: 'ok' | 'some' (đúng một phần) | 'no' | '' (chưa làm). ps.qw = câu sai, ps.qb = câu chưa làm, ps.qn = [đúng, tổng]; hoạt động làm dở thì ps.res còn trống */
    const ttCau = (pi, gi, si) => {
      const ps = PS(pi), q = S.parts[pi].pages[gi], v = ps.res[gi], pt = (ps.pt || {})[gi]; if (!nhieu(q)) return v === true ? 'ok' : A.ptOf(v, pt) > 0 ? 'some' : v === false ? 'no' : '';
      const W = (ps.qw || {})[gi], B = (ps.qb || {})[gi]; if (B && B.includes(si)) return ''; if (W && W.includes(si)) return ((L.kq || {})[pi + ':' + gi + '.' + si] || {}).pt ? 'some' : 'no';
      return (ps.qn || {})[gi] || v === true ? 'ok' : v === false ? 'no' : '';
    };
    /* Mọi màn của phần đang học, theo thứ tự: [[hoạt động, câu], ...] */
    const cacMan = () => part().pages.flatMap((q, gi) => (nhieu(q) ? q.qs.map((_, i) => [gi, i]) : [[gi, 0]]));
    const conMan = () => cacMan().filter(([gi, i]) => !ttCau(L.part, gi, i) && (nhieu(pageAt(gi)) || PS(L.part).res[gi] == null)).length;
    const xongHD = () => { const ps = PS(L.part); return !nhieu(full()) || !((ps.qb || {})[ps.qi] || (ps.res[ps.qi] == null ? [0] : [])).length; }; /* mọi câu của hoạt động đang mở đã làm */
    const stopAll = () => { if (timer) { clearInterval(timer); timer = null; } A.tts.stop(); A.sn.flush(); if (A.qt) A.qt.stop(); if (rec && rec.state === 'recording') rec.stop(); };
    /* Trạng thái làm bài của các Question template dùng qt.js */
    /* Video tương tác: chỗ đang xem dở, câu đã trả lời giữ trong tiến độ buổi (L.tv), rời trang quay lại xem tiếp */
    const tvKey = () => { const gi = PS(L.part).qi; return L.part + ':' + gi + (L.part < NP && nhieu(pageAt(gi)) ? '.' + siNow() : ''); };
    const QX = () => G.x || (G.x = page().kind === 'tvideo' ? ((L.tv = L.tv || {})[tvKey()] = L.tv[tvKey()] || A.qt.fresh(page())) : mwLoad(A.qt.fresh(page())));
    /* Viết nhiều ô: bài đang viết giữ trong tiến độ buổi như Luyện viết */
    const mwLoad = (x) => { const w = page().kind === 'mw' && (L.writing || {})[tvKey()]; if (Array.isArray(w)) x.vals = w.slice(); return x; };

    /* Soạn bài trước khi nói (soan-noi.js): Luyện nói, Tả tranh */
    const SN = (q) => (q && !q.thi && (q.kind === 'speak' || q.kind === 'pic') ? { key: A.sn.key(sid, q.q, q.pics), lim: q.lim || (q.kind === 'pic' ? 45 : 30), hints: q.hints, gate: true, run: q.kind === 'pic' ? ['go', 'ask'].includes(QX().ph) : G.running, done: G.checked } : null);
    const spoke = (q) => (q.kind === 'pic' ? A.qt.done(q, QX()) : G.spoke);
    const wroteOnly = (q) => !!SN(q) && !spoke(q) && A.sn.enough(SN(q));

    /* ---------- tiến độ chung ---------- */
    const pctAll = () => A.sessionStats(S).prog; /* cùng một số với thẻ buổi ở trang Khóa học, Trang chủ */

    const loaiP = (p) => { const t = A.partType(p); return t ? `<em class="ptype pt-${partKey(p)}">${esc(t)}</em>` : ''; };
    /* Phần gồm mấy màn: cùng số với dãy ô và số n ở đầu thẻ câu hỏi */
    const soCauP = (p) => p.pages.reduce((t, q) => t + A.soMan(q), 0) + (p.pages.every((q) => q.kind === 'tvideo') ? ' video' : ' câu');
    /* Phần có câu không chấm điểm (thẻ từ, nói, viết, bài giảng): "đúng a/b câu chấm điểm", kèm dòng nói mấy câu còn lại là gì (docs/10 mục 60) */
    const cauCham = (kc) => ' câu' + (kc.n ? ' ' + esc(A.uiTx('kcDuoi')) : '');
    const kcDong = (kc) => (kc.n ? `<p class="muted end-kc">${esc(A.uiTx('kcDong', { n: kc.n, ds: kc.ds.map(([t, n]) => n + ' ' + t).join(', ') }))}</p>` : '');
    function topbar() {
      const p = pctAll();
      return `<header class="l-top">
        <div class="l"><a class="ib" href="#/khoa-hoc/${CID}" aria-label="Quay lại khóa ${esc(CNAME)}">${icon.back()}</a><h1>Bài ${S.no} - ${esc(S.title)}</h1><button type="button" class="l-ttl" data-act="navtoggle" data-tour-at="lesson-nav" aria-expanded="${navOpen}"><span><small>${L.part === NP ? 'Bài ' + S.no : `Phần ${L.part + 1}${A.partType(part()) ? ' · ' + esc(A.partType(part())) : ''}`}</small><b>${esc(L.part === NP ? endName() : part().title || part().name)}</b></span>${DOWN}</button></div>
        <div class="row" style="gap:12px">${A.tourBtn ? A.tourBtn() : ''}<div class="row" style="gap:12px" data-tour-at="lesson-notes">${(() => { const h = A.notesHas(S); return (h.vocab || h.grammar) && !(PH() && A.mistakes && A.mistakes.count(S)) /* điện thoại: có câu sai thì gộp vào một nút, sổ mở ra có đủ các thẻ */ ? `<button class="btn btn-sm b-o l-notes" data-notes="${S.id}:${h.vocab ? 'vocab' : 'grammar'}" aria-haspopup="dialog" aria-label="Mở ${h.vocab && h.grammar ? 'sổ tay' : h.vocab ? 'sổ từ vựng' : 'sổ ngữ pháp'}">${h.vocab ? icon.cards(16) : icon.book(16)}<span>${h.vocab && h.grammar ? 'Sổ tay' : h.vocab ? 'Sổ từ vựng' : 'Sổ ngữ pháp'}</span></button>` : ''; })()}${(() => { const w = A.mistakes ? A.mistakes.count(S) : 0; return w ? `<button class="btn btn-sm b-o l-notes l-wrong" data-notes="${S.id}:wrong" aria-haspopup="dialog" aria-label="Mở sổ tay của bài học, còn ${w} câu sai">${PH() ? `<b class="l-sai">${w} sai</b>` : `${icon.redo(16)}<span>Câu sai</span><i>${w}</i>`}</button>` : ''; })()}</div><div class="ring" style="--p:${p}"><span>${p}%</span></div><span style="font-size:15px;font-weight:500;color:var(--mute)">${esc(UT('lsPhanN', 'Xong {a}/{b} phần').replace('{a}', A.sessionStats(S).pXong).replace('{b}', NP))}</span></div>
      </header>`;
    }
    /* Mở khóa: phần sau chỉ mở khi phần trước đạt ≥ mốc mở khóa (admin › Quy tắc học) số trang đúng */
    const PASS = A.pass();
    const scoreOf = (pi) => { const ps = PS(pi), T = S.parts[pi].pages.length; return A.resPts(ps) / T; };
    const EPS = 1e-9; /* cộng phân số của câu đúng một phần có thể lệch vài phần tỷ */
    /* Phần đã làm rồi thì không bao giờ hiện khóa, dù phần trước chưa đạt mốc */
    const touched = (pi) => pi < NP && A.phanCoBai(L.parts[pi]);
    const unlocked = (pi) => A.sesFree(sid) || pi === 0 || scoreOf(pi - 1) >= PASS - EPS || touched(pi) || (pi === NP && !!L.done);
    /* Sidebar dạng cây: các buổi › từng phần › thanh tiến trình chia theo trang */
    const openSes = new Set([sid]), openStg = new Set(), xemTd = {} /* { chặng gốc: mã khóa của tốc độ đang xem bài } */; let moNay = true; /* chặng đang học: mở sẵn */
    let navOpen = false, sqOpen = false, toTop = false;
    const PH = () => innerWidth <= 640; /* cùng mốc với CSS: điện thoại gộp còn hai hàng trên câu hỏi */
    const lessonOf = (s) => (s.id === sid ? L : store.get().lessons[s.id] || {});
    const resOf = (s, pi) => A.bestRes((lessonOf(s).parts || {})[pi]); /* lần tốt nhất của phần (giữ khi làm lại cả phần) */
    const scoreS = (s, pi) => A.resPts((lessonOf(s).parts || {})[pi]) / s.parts[pi].pages.length;
    const partOpen = (s, si, pi) => (s.id === sid ? unlocked(pi) : Object.keys(resOf(s, pi)).length > 0 || A.sessionUnlocked(si, SS) && (A.sesFree(s.id) || pi === 0 || scoreS(s, pi - 1) >= PASS - EPS)); /* đang ở trong buổi này rồi thì phần 1 luôn mở */
    function segs(s, pi, open) {
      const res = resOf(s, pi), pt = A.bestPt((lessonOf(s).parts || {})[pi]);
      return `<span class="segs" aria-hidden="true">${s.parts[pi].pages.map((_, gi) => `<i class="${!open ? '' : res[gi] === true ? 'ok' : A.ptOf(res[gi], pt[gi]) > 0 ? 'some' : res[gi] === false ? 'no' : ''}"></i>`).join('')}</span>`;
    }
    function partRow(s, si, pi) {
      const p = s.parts[pi], open = partOpen(s, si, pi), n = p.pages.reduce((t, q) => t + A.soMan(q), 0);
      const d = A.manXong(p, (lessonOf(s).parts || {})[pi]), tl = A.partTally(p, (lessonOf(s).parts || {})[pi]), dung = tl.n ? ` · đúng ${tl.ok}/${tl.n}${d < n ? ' câu' : cauCham(A.khongCham(p, (lessonOf(s).parts || {})[pi]))}${tl.skip ? `, ${esc(UT('lsSkipN', '{n} câu chưa làm').replace('{n}', tl.skip))}` : ''}` : '', passed = scoreS(s, pi) >= PASS - EPS; /* res = lần tốt nhất (A.bestRes), kể cả trước khi làm lại cả phần */
      const cur = s.id === sid && pi === L.part;
      const state = !open ? 'locked' : passed ? 'passed' : d ? 'doing' : 'new';
      const dot = passed ? icon.check(16) : pi + 1;
      const meta = !open ? `${icon.bulb(12)} ${esc(A.skipText('skipBadge', { prev: 'phần ' + pi }))}` : ((lessonOf(s).parts || {})[pi] || {}).top ? esc(((A.UI_TEXT || {}).rsSide || 'Đang làm lại · kết quả cũ {ok}/{n}').replace(/\{ok\}/g, tl.n ? tl.ok : d).replace(/\{n\}/g, tl.n || n)) : passed ? (d < n ? `Đã làm ${d}/${n}${dung}` : tl.skip || A.khongCham(p, (lessonOf(s).parts || {})[pi]).n ? dung.replace(' · đúng', 'Đúng') : 'Đã xong' + dung) : d ? `Đã làm ${d}/${n}${dung}` : `${soCauP(p)} · ${p.mins} phút`;
      const attr = s.id === sid ? `data-part="${pi}"` : `data-goto="${s.id}:${pi}"`;
      return `<button class="l-item st-${state}" ${attr} aria-current="${cur ? 'page' : 'false'}" aria-label="Bài ${s.no}, phần ${pi + 1}: ${esc(p.name)}. ${open ? (d + ' trên ' + n + ' câu đã làm') : 'Chưa tới lượt, bấm để mở trước'}">
        <span class="dot">${dot}</span>
        <span class="l-tx"><span class="part-k">Phần ${pi + 1} ${loaiP(p)}</span><span class="t"><b>${esc(p.title)}</b></span>${segs(s, pi, open)}<span class="m">${meta}</span></span></button>`;
    }
    /* Mở trước buổi/phần chưa tới lượt: hỏi nhẹ (A.askSkip), đồng ý thì mở cả buổi đó (hoặc toàn bộ khóa) rồi đi tới */
    const skip = (id, what, prev, go) => A.askSkip({ s: what, prev }).then((r) => { if (!r) return; A.openSession(id, r === 'all'); A.toast(r === 'all' ? 'Đã mở toàn bộ bài học và phần' : 'Đã mở ' + what); go(); });
    /* Mục cuối buổi: tên theo thứ buổi đó có (A.hw.name), không thì Tự đánh giá. Còn bài chưa nộp thì chưa có dấu tích, dù đã bấm Hoàn thành buổi học */
    const endName = () => (A.hw && A.hw.name(S)) || UT('lsSelf', 'Tự đánh giá'), endGo = () => { const n = endName(); return n.charAt(0).toLowerCase() + n.slice(1); };
    function endItem() {
      const H = A.hw ? A.hw.nav(S) : null, open = unlocked(NP), left = !!(H && H.left), st = !open ? 'locked' : left ? 'left' : L.done ? 'passed' : 'new';
      const m = !open ? `${icon.bulb(12)} ${esc(A.skipText('skipBadge', { prev: 'phần ' + NP }))}` : H ? `<span class="tag er-t-${H.c}">${esc(H.t)}</span>${!left && !L.done && (S.self || []).length ? esc(UT('lsEndSelf', 'Còn phần tự đánh giá')) : ''}` : esc(L.done ? UT('lsEndDone', 'Đã hoàn thành') : UT('lsEndNew', 'Sẵn sàng'));
      return `<button class="l-item l-end st-${st}" data-part="${NP}" aria-current="${L.part === NP ? 'page' : 'false'}" ${open ? '' : 'aria-disabled="true"'}><span class="dot">${st === 'passed' ? icon.check(16) : H ? icon.clip(15) : icon.pen(14)}</span><span class="l-tx"><span class="part-k">${esc(UT('lsEndK', 'Cuối bài học'))}</span><span class="t"><b>${esc(endName())}</b></span><span class="m">${m}</span></span></button>`;
    }
    /* Đã xong buổi mà còn bài: nhắc một dòng cạnh nút sang buổi sau */
    const endLeft = () => { const H = A.hw ? A.hw.nav(S) : null; return H && H.left ? `<p class="l-left">${esc(A.hw.tx('left', { x: H.t }))} <button type="button" class="link-btn" data-act="hwgo">${esc(A.hw.tx('leftGo'))}</button></p>` : ''; };
    if (A.hw) A.hw.onNav = () => { if (!root || !root.isConnected) return; const n = root.querySelector('.l-end'), d = root.querySelector('[data-hwleft]'); if (n) n.outerHTML = endItem(); if (d) d.innerHTML = endLeft(); };
    /* Các chặng khác của khóa: thu gọn, bấm là xổ danh sách bài; bấm bài thì sang bài đó. Khách chỉ học thử nên chỉ thấy chặng đang mở */
    const GOC = A.gocChang(A.findCourse(CID)) || {};
    const chang = () => !A.examStages ? [] : A.auth && A.auth.guest ? [GOC].filter((c) => c.id) : A.examStages((A.findCourse(CID) || {}).exam, CID).filter((c) => !c.altOf && (c.id === GOC.id || (A.courseHasLessons(c) && A.courseAccess(c.id) === 'on')));
    const tenC = (c) => { const r = A.stageRange(c), x = A.speedTx(c); return r ? A.uiTx('ownStage', { chang: r }) + (x ? ' ' + x : '') : A.courseName(c); };
    /* Ba cấp: khóa (tiêu đề), chặng (ô trình độ + tên), bài (thụt vào trong khung của chặng). Chặng đang học cũng thu gọn được như chặng khác */
    function stgRow(c, trong) {
      /* c: khóa gốc của chặng. Dưới tên chặng là 3 ô tốc độ như ở trang khóa (anh 24/12/2026), bấm ô nào hiện bài của ô đó; khách chỉ học thử nên không hiện */
      const nay = c.id === GOC.id, mo = nay ? moNay : openStg.has(c.id), khach = A.auth && A.auth.guest, O = A.tocDoCua(c, CID), hocDuoc = (x) => !!x && (x.id === CID || (A.courseHasLessons(x) && A.courseAccess(x.id) === 'on'));
      const DH = !khach && A.examCur ? A.examCur(c.exam) : null, theoId = (DH || {}).id, co = O.map((o) => o.c).filter(hocDuoc), theo = nay ? A.findCourse(CID) : co.slice().sort((a, b) => A.courseDoneN(b) - A.courseDoneN(a))[0] || c, xem = co.find((x) => x.id === xemTd[c.id]) || theo, day = xem.id === CID;
      const phu = [mo || !theo.altOf ? '' : A.tenTocDo(A.speedOf(theo)), nay && !mo ? A.uiTx('ckAt', { n: S.no }) : A.courseDoneTx(theo)].filter(Boolean).join(' · ');
      const L2 = mo && !day ? A.sessionsOf(xem.id) : [];
      const o3 = !mo || khach ? '' : `<div class="sp-g stg-sp" role="group" aria-label="${esc(A.uiTx('spGroup', { chang: A.stageRange(c) || c.target }))}">${O.map((o) => A.oTocDo(o, { hep: 1, chon: 1, nay: !!o.c && o.c.id === theoId, mo: !!o.c && o.c.id === xem.id, tat: !!o.c && !hocDuoc(o.c), at: o.c ? `data-stgsp="${esc(c.id)}:${esc(o.c.id)}"` : '' })).join('')}</div>`;
      /* Xem bài của tốc độ, chặng khác chỗ đang theo: có nút đổi hẳn sang đó, để Trang chủ, Lộ trình theo cùng. Làm thử một bài thì chỗ đang theo không đổi */
      const nutHoc = mo && DH && xem.id !== theoId && A.startValid(xem.exam, xem.id) && A.courseAccess(xem.id) === 'on' && A.courseDoneN(xem) < A.courseTotalN(xem) ? `<div class="stg-ch"><button type="button" class="btn btn-sm b-o" data-stghoc="${esc(xem.id)}">${esc(A.uiTx(A.gocChang(DH) === c ? 'spPick' : 'stPick'))}</button></div>` : '';
      return `<section class="stg${mo ? ' mo' : ''}${nay ? ' on' : ''}"><button type="button" class="stg-h" data-stg="${esc(c.id)}" aria-expanded="${mo}"${mo ? ` aria-controls="stg-${esc(c.id)}"` : ''}>${A.oChang(theo, nay)}<span class="stg-t"><b>${esc(tenC(c))}${A.nguonChang ? ' ' + A.nguonChang(theo) : ''}</b><small>${esc(phu)}</small></span><span class="chev"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></span></button>
        ${o3}${nutHoc}${!mo ? '' : day ? `<div class="stg-b" id="stg-${esc(c.id)}">${trong}</div>` : `<div class="stg-l" id="stg-${esc(c.id)}">${L2.map((s, i) => { const xong = A.sessionStats(s).done, m = A.sessionUnlocked(i, L2); return m ? `<a class="${xong ? 'xong' : ''}" href="${A.url.lesson(s.id)}"><i>${xong ? icon.check(15) : s.no}</i><span>${esc(s.title)}${A.nguonBai ? ' ' + A.nguonBai(xem.id, s) : ''}</span></a>` : `<button type="button" class="cho" data-stgs="${esc(xem.id)}:${i}"><i>${s.no}</i><span>${esc(s.title)}</span>${icon.lock(13)}</button>`; }).join('')}<a class="het" href="${A.url.course(xem.id)}">${esc(A.uiTx('ckNavAll'))} ${icon.next(14)}</a></div>`}</section>`;
    }
    function nav() {
      const sesHtml = SS.map((s, si) => {
        const open = A.sessionUnlocked(si, SS) || s.id === sid, st = A.sessionStats(s), pct = st.prog, exp = openSes.has(s.id) && open;
        const state = !open ? 'locked' : st.pct >= PASS - EPS ? 'passed' : st.started ? 'doing' : 'new';
        const hwS = A.hw && open && (st.done || st.doneN >= st.total) && s.id !== sid ? A.hw.nav(s) : null; /* buổi khác đã học xong mà còn bài chưa nộp */
        return `<div class="ses${exp ? ' open' : ''}${s.id === sid ? ' here' : ''}">
          <button class="ses-h st-${state}" data-ses="${s.id}" aria-expanded="${exp}" ${open ? '' : 'aria-disabled="true"'}>
            <span class="pring ${state}" style="--p:${open ? pct : 0}"><span>${state === 'passed' ? icon.check(16) : pct + '%'}</span></span>
            <span class="l-tx"><span class="k">Bài ${s.no}${s.id === sid ? ' <em class="now-pill">Đang học</em>' : ''}${A.nguonBai ? ' ' + A.nguonBai(CID, s) : ''}</span><span class="t">${esc(s.title)}</span><span class="m">${s.parts.length} phần${fixedC ? '' : ` · ${s.mins} phút`}</span>${hwS && hwS.left ? `<span class="m"><span class="tag er-t-${hwS.c}">${esc(hwS.t)}</span></span>` : ''}</span>
            <span class="chev">${open ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>' : ''}</span></button>
          ${exp ? `<div class="parts">${s.parts.map((_, pi) => partRow(s, si, pi)).join('')}
            ${s.id === sid ? endItem() : ''}</div>` : ''}
        </div>`;
      }).join('');
      const up = UP.slice(0, 3).map((u) => `<div class="ses"><div class="ses-h st-locked" aria-disabled="true"><span class="pring locked"><span>${icon.lock(14)}</span></span><span class="l-tx"><span class="k">Bài ${u.no} · Sắp mở</span><span class="t">${esc(u.title)}</span><span class="m">${esc(u.focus)}</span></span></div></div>`).join('') + (UP.length > 3 ? `<a class="l-more" href="#/khoa-hoc/${CID}">+ ${UP.length - 3} bài nữa sắp mở · xem lộ trình</a>` : '');
      const curName = L.part === NP ? endName() : `Phần ${L.part + 1}: ${part().name}`;
      const CH = chang(), ci = CH.findIndex((c) => c.id === GOC.id), nhieu = CH.length > 1;
      return `<nav class="l-nav${navOpen ? ' show' : ''}" data-tour-at="lesson-nav" aria-label="Nội dung khóa học">
        <div class="l-grip" role="separator" aria-orientation="vertical" aria-valuenow="320" aria-valuemin="0" aria-valuemax="560" tabindex="0" aria-label="Bấm để thu gọn hoặc mở mục lục, kéo để đổi độ rộng" title="Bấm để thu gọn/mở · kéo để đổi độ rộng"><i></i></div>
        <button class="l-toggle" data-act="navtoggle" aria-expanded="${navOpen}"><span><span class="k">Bài ${S.no} › ${esc(curName)}</span><b>Nội dung khóa học</b></span><span class="chev"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></span></button>
        <div class="l-panel">
          <div class="h"><div class="l-hd"><b>${esc(ci >= 0 ? A.uiTx('ckTitle', { kythi: CH[ci].exam }) : 'Khóa ' + CNAME)}</b></div><small>${A.auth && A.auth.guest ? esc(A.uiTx ? A.uiTx('guestLessonSub') || 'Học thử Bài 1, chưa cần tài khoản' : '') : nhieu ? esc(A.uiTx('ckSum', { n: CH.length, bai: CH.reduce((n, c) => n + A.courseTotalN(c), 0) })) : `${SS.length + UP.length} bài${UP.length ? ` · ${SS.length} bài đang mở` : ''}`}</small></div>
          ${ci >= 0 ? CH.map((c) => stgRow(c, sesHtml + up)).join('') : sesHtml + up}
          <div class="l-foot">${A.tiengSw()}${A.auth && A.auth.guest ? '' : `<button class="switch" role="switch" data-act="unlockall" aria-checked="${!!store.get().unlockAll}" title="Mở khóa toàn bộ các bài và phần"><span class="sw-l">Mở khóa toàn bộ</span><span class="sw" aria-hidden="true"><i></i></span></button>`}<div class="legend"><span><i style="background:var(--red)"></i>Đang làm</span><span><i style="background:var(--grn)"></i>Đúng</span>${A.rule('partial') !== false ? '<span><i style="background:#F5C26B"></i>Đúng một phần</span>' : ''}<span><i style="background:#F4A6AC"></i>Sai</span><span><i style="background:var(--soft);border:1px solid var(--line2)"></i>Chưa làm</span></div></div>
          <p class="l-rule">${icon.bulb(13)} ${store.get().unlockAll ? 'Các bài và phần đang mở hết. Bạn tắt nút gạt nếu muốn học theo thứ tự (cần đạt ' + A.passPct() + '%).' : 'Bạn nên học lần lượt và làm đúng từ ' + A.passPct() + '% rồi sang phần sau. Nếu muốn học trước phần nào, bạn bấm vào phần đó để mở.'}</p>
        </div>
      </nav>`;
    }
    function squares() {
      if (L.part === NP) return '';
      const p = part(), ps = PS(L.part), M = cacMan(), T = M.length, cur = ps.qi < p.pages.length ? siNow() : 0, U = A.UI_TEXT || {}, la = ([gi, i]) => gi === ps.qi && i === cur;
      const TEN = { ok: 'đã làm đúng', some: 'đúng một phần', no: 'sai', '': 'chưa làm' }, K = M.map(([gi, i]) => ttCau(L.part, gi, i)), tuLam = (gi) => A.selfMark(p.pages[gi]) || !!(PS(L.part).sf || {})[gi];
      const sq = (m, k) => `<button class="sq ${la(m) ? 'cur' : K[k]}" data-sqi="${k}" data-jump="${L.part}:${m.join(':')}" aria-label="Câu ${k + 1}, ${K[k] === 'ok' && tuLam(m[0]) ? 'đã làm' : TEN[K[k]]}" aria-current="${la(m) ? 'step' : 'false'}">${k + 1}</button>`;
      /* Nhiều câu: chỉ hiện các số vừa MỘT dòng, trượt theo câu đang làm (A.sqFit, docs/10 mục 26) */
      const out = `<button type="button" class="sq sq-more" data-sqmv="-1" aria-label="${esc(U.sqPrevAria || 'Hiện các câu trước')}" hidden>…</button>` + M.map(sq).join('') + `<button type="button" class="sq sq-more" data-sqmv="1" aria-label="${esc(U.sqNextAria || 'Hiện các câu sau')}" hidden>…</button>`;
      const dem = (x) => K.filter((k) => k === x).length;
      const strip = T > 6 ? `<div class="sq-strip" aria-hidden="true" hidden>${K.map((k) => `<i class="${k}"></i>`).join('')}</div><span class="vh" aria-live="polite"><span class="sq-sum"></span>. ${esc((U.sqTally || 'Đúng {ok}, sai {no}, chưa làm {todo}').replace('{ok}', dem('ok')).replace('{no}', dem('no')).replace('{todo}', dem('')))}</span>` : '';
      return `<section class="card prog-card${T < 2 ? ' p1' : ''}${sqOpen ? ' on' : ''}" ${PH() && T > 1 && !sqOpen ? '' : 'data-tour-at="lesson-prog"'} aria-label="Tiến trình phần đang học">
        <div class="prog-h"><span class="prog-k"><span class="tag up">Bài ${S.no} · Phần ${L.part + 1}</span>${loaiP(p)}<span class="muted">${soCauP(p)}${((kc) => (kc.n ? ' · ' + esc(A.uiTx('kcDau', { n: kc.k })) : ''))(A.khongCham(p, PS(L.part), true))}</span></span><b>${esc(p.title)}</b></div>
        <div class="sq-wrap">${T > 1 ? `<span class="sq-ten">${esc(UT('lsSqT', 'Câu'))}</span>` : ''}<div class="squares" data-sqfit="${esc(sid)}:${L.part}">${out}</div>${strip}</div>
      </section>`;
    }

    /* ---------- nội dung từng loại trang ---------- */
    const wMin = (q) => Math.min(40, q.min || 40); /* số từ tối thiểu để nộp */
    const UT = (k, d) => (A.UI_TEXT || {})[k] || d;
    const readOnly = (q) => q.kind === 'passage' && !(q.qs || []).length; /* trang bài giảng, không có câu hỏi */
    function canCheck(q) {
      if (QT(q.kind)) return A.qt.done(q, QX()) || wroteOnly(q);
      switch (q.kind) {
        case 'mc': case 'theory': case 'dialogue': return G.picked != null;
        case 'order': return G.sel.length > 0;
        case 'match': return Object.keys(G.mp).length === q.pairs.length;
        case 'type': return G.typed.trim().length > 0;
        case 'cards': return G.flipped.length === q.items.length;
        case 'speak': return G.spoke || wroteOnly(q);
        case 'write': return A.words(G.text) >= wMin(q);
        default: return false;
      }
    }
    /* Vì sao chưa bấm được, hay còn thiếu gì: một dòng cạnh nút, nút chính luôn giữ một tên */
    function conThieu(q) {
      if (readOnly(q)) return '';
      if (q.kind === 'match') return UT('lsMatchBtn', 'Còn {n} cặp chưa nối').replace('{n}', q.pairs.length - Object.keys(G.mp).length);
      if (q.kind === 'seq' || (q.kind === 'order' && q.bank && !(q.dist || []).length)) { const n = q.kind === 'seq' ? q.items.length - (QX().sel || []).length : q.bank.length - G.sel.length; return n ? UT('lsCanXep', 'Còn {n} mảnh chưa xếp').replace('{n}', n) : ''; }
      if (canCheck(q)) return '';
      const c = q.kind === 'passage' ? q.qs[0] : q, x = QT(c.kind) ? (q.kind === 'passage' ? QX().sub[0] : QX()) : {};
      if (['fill', 'dd'].includes(c.kind)) { const n = (c.blanks || []).filter((b, i) => String((x.vals || [])[i] == null ? '' : x.vals[i]).trim() === '').length; if (n) return UT('lsCanDien', 'Còn {n} ô chưa điền').replace('{n}', n); }
      if (q.kind === 'cards') return UT('lsCanLat', 'Còn {n} thẻ chưa lật').replace('{n}', q.items.length - G.flipped.length);
      if (q.kind === 'write') return UT('lsCanViet', 'Viết từ {n} từ là nộp được').replace('{n}', wMin(q));
      if (q.kind === 'speak' || q.kind === 'pic') return UT('lsCanNoi', 'Bấm ghi âm và nói để xem bài mẫu');
      return UT('lsCanLam', 'Làm xong rồi bấm nút này');
    }
    const coThe = (q) => q.kind === 'passage' && A.qt.haiThe(q); /* điện thoại đang ở thẻ bài đọc, bài giảng: nút chính dẫn sang câu hỏi */
    function checkLabel(q) {
      if (q.kind === 'cards') return 'Đã xem hết';
      if (SN(q) && wroteOnly(q)) return A.uiTx(q.sample ? 'snDone' : 'snDone0');
      if (q.kind === 'speak') return !G.spoke ? UT(q.sample ? 'lsRecFirst' : 'lsRecFirst0', q.sample ? 'Nói xong mới xem mẫu' : 'Bạn nói thử trước nhé') : q.sample ? 'Xong, xem bài mẫu' : 'Xong';
      if (q.kind === 'write') return 'Nộp bài';
      if (readOnly(q)) return UT('lsRead', 'Đã đọc xong');
      if (XT(q).doneLabel) return XT(q).doneLabel;
      return 'Kiểm tra';
    }
    function opts(q) {
      const c = G.checked;
      return `<div class="opts${A.qt.ngan(q.opts)}">${q.opts.map((t, i) => {
        let k = ''; if (c && i === q.a) k = 'good'; else if (c && i === G.picked) k = 'bad'; else if (!c && i === G.picked) k = 'sel';
        return `<button class="opt ${k}" data-pick="${i}" ${c ? 'disabled' : ''}><span class="key">${'ABCD'[i]}</span><span>${esc(t)}</span></button>`;
      }).join('')}</div>`;
    }
    /* dlg: lời thoại nhiều lượt đã có thẻ trình bày theo người nói, nên nút chỉ ẩn/hiện thẻ đó, không in thêm khối chữ trơn trùng nội dung */
    function audioBox(text, label, dlg) {
      const url = !dlg && A.qt.isUrl(text), sc = url ? page().script || '' : text;
      const khoa = !dlg && !G.checked && page().kind !== 'speak' && A.tts.ok && !G.showScript; /* bài nghe có câu hỏi: kiểm tra xong mới xem được lời thoại */
      const shown = dlg ? !G.hideDlg : G.showScript;
      return `<div class="audio"><button class="play${G.playing ? ' on' : ''}" data-act="play" aria-label="${G.playing ? 'Dừng' : 'Nghe'}">${G.playing ? icon.stop() : icon.play()}</button>${A.tts.ok ? A.tts.speedBtn() : ''}
        <div class="meta"><b>${esc(label)}</b>${A.tts.ok ? esc(UT('lsNghe', 'Bấm để nghe, nghe lại được nhiều lần.')) + (partKey(part()) === 'exam' ? ' ' + ((A.findCourse(CID) || {}).exam === 'APTIS' ? 'Khi thi được nghe hai lần.' : 'Khi thi chỉ được nghe một lần.') : '') : 'Trình duyệt này chưa hỗ trợ đọc to, bạn bấm Xem lời thoại nhé.'}</div>
        ${khoa && sc ? A.qt.khoaBtn(A) : dlg || sc ? `<button class="btn btn-sm b-o" data-act="script">${shown ? 'Ẩn lời thoại' : 'Xem lời thoại'}</button>` : ''}${url ? A.tts.seekHTML(text) : ''}</div>
        ${dlg ? (shown ? dlg : '') : G.showScript && sc ? `<div class="transcript">${esc(sc)}</div>` : ''}`;
    }
    function body(q) {
      const c = G.checked;
      if (q.kind === 'tvideo') return A.qt.body(q, QX(), { checked: c });
      if (q.kind === 'passage') return A.qt.body(q, QX(), { checked: c, khoaSc: !xongHD(), gon: true, noTitle: true, key: rlKey() });
      if (QT(q.kind)) return `<div class="q-body">${q.audio && q.kind !== 'ar' && !XT(q).ownsAudio ? audioBox(q.audio, 'Đoạn ghi âm') : ''}${A.qt.body(q, QX(), { checked: c, main: true, sn: SN(q) ? A.sn.html(SN(q)) : '', again: G.wrote })}</div>`;
      if (q.kind === 'mc') {
        let pre = '';
        /* Bài đọc: bấm vào câu hỏi thì đoạn liên quan sáng lên; làm xong thì tự sáng đoạn chứa đáp án */
        const K = 'ls:' + sid + ':' + L.part + ':' + PS(L.part).qi, hl = q.passage ? A.rl.paras(q.passage.text, { para: q.para, q: q.p, ex: q.ex, ev: q.ev }) : null;
        if (q.passage && c && hl) A.rl.set(K, 0, hl);
        if (q.passage) pre += A.rl.passage({ key: K, title: q.passage.title, paras: q.passage.text, num: q.passage.text.length > 1 });
        if (q.audio) pre += audioBox(q.audio, 'Đoạn ghi âm');
        return `<div class="q-body${q.passage ? ' has-side' : ''}"${q.passage ? ' ' + A.rl.wrap(K) : ''}>${q.passage ? `<div>${pre}</div><div class="stack${A.rl.cur(K, 0)}" ${A.rl.q(K, 0, hl)}>${hl && q.passage.text.length > 1 ? `<div>${A.rl.chip(hl, q.passage.text)}</div>` : ''}${opts(q)}</div>` : pre + opts(q)}</div>`;
      }
      if (q.kind === 'theory') {
        return `<div class="q-body has-side"><div class="theory-box"><h4>${esc(q.title)}</h4><div class="table-wrap"><table class="format"><thead><tr>${q.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${q.rows.map((r) => `<tr>${r.map((x, i) => `<td${i && q.head.length > 2 ? ` data-l="${esc(q.head[i] || '')}"` : ''}>${q.head[0] === 'Sai' && i === 0 ? `<s style="color:var(--bad)">${esc(x)}</s>` : i === 0 ? `<b>${esc(x)}</b>` : esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${q.note ? `<div class="note">${esc(q.note)}</div>` : ''}</div>
          <div class="stack"><div class="check-h">Kiểm tra nhanh: ${esc(q.p)}</div>${opts(q)}</div></div>`;
      }
      if (q.kind === 'dialogue') {
        const all = q.lines.map((l) => l[0] + ': ' + l[1]).join(' ');
        return `<div class="q-body has-side"><div class="stack">${audioBox(all, 'Lời thoại ' + q.lines.length + ' lượt', `<div class="dlg">${q.lines.map((l) => `<p><b>${esc(l[0])}:</b> ${esc(l[1])}</p>`).join('')}</div>`)}</div>
          <div class="stack"><div class="check-h">${esc(q.p)}</div>${opts(q)}</div></div>`;
      }
      if (q.kind === 'cards') {
        /* tô đậm từ đang học ngay trong câu ví dụ (cùng cách với Sổ tay từ vựng) */
        const hl = (ex, w) => { const i = ex.toLowerCase().indexOf(w.toLowerCase()); if (i < 0) return esc(ex); const n = i + w.length + ex.slice(i + w.length).match(/^[a-z]*/i)[0].length; return `${esc(ex.slice(0, i))}<b>${esc(ex.slice(i, n))}</b>${esc(ex.slice(n))}`; };
        /* Hình trên thẻ chỉ hiện khi MỌI thẻ của bộ đều có hình (hình OLMS hoặc emoji của app); thiếu dù một thẻ thì cả bộ để chữ, để thẻ cao bằng nhau và không có hình đại diện chung chung */
        const duHinh = q.items.every((w) => (w[3] && !A.picBad(w[3])) || A.wordArt(w[0]).own);
        return `<div class="q-body">${q.note ? `<div class="note"><b>${esc(UT('lsNote', 'Lưu ý'))}</b><p class="pl">${esc(q.note)}</p></div>` : ''}${q.audio ? audioBox(q.audio, UT('lsTheNghe', 'Nghe và đọc theo')) : ''}<div class="flash">${q.items.map((w, i) => {
          const on = G.flipped.includes(i) && !(G.up || []).includes(i), pic = w[3] && !A.picBad(w[3]) ? w[3] : '', art = A.wordArt(w[0], 'Bài ' + S.no);
          return `<button class="fc fc-art${duHinh && pic ? ' fc-img' : duHinh ? '' : ' fc-topic fc-chu'}${on ? ' on' : ''}" ${A.cardBg(art)} data-flip="${i}" aria-pressed="${on}"><em class="fc-pic" aria-hidden="true">${duHinh && pic ? `<img src="${esc(pic)}" alt="" loading="lazy">` : art.pic}</em><b>${esc(w[0])}</b>${w[4] ? `<small class="fc-ipa">${esc(w[4]).split(' ').map((x) => `<bdi class="r-ipa">${x}</bdi>`).join(' ')}</small>` : ''}${w[2] ? `<i>${hl(w[2], w[0])}</i>` : ''}<span>${on ? esc(w[1]) : 'Xem nghĩa'}</span></button>`;
        }).join('')}</div></div>`;
      }
      if (q.kind === 'order') {
        const ok = c && G.res === true;
        return `<div class="q-body">${q.audio ? audioBox(q.audio, 'Đoạn ghi âm') : ''}<div class="line" aria-label="Câu bạn ghép">${G.sel.map((bi, p) => `<button class="tile ${c ? (ok ? 'good' : 'bad') : ''}" data-rm="${p}" ${c ? 'disabled' : ''}>${esc(q.bank[bi])}</button>`).join('') || '<span class="muted" style="font-size:14px">Bấm các ô chữ bên dưới…</span>'}</div>
          <div class="bank">${q.bank.map((t, bi) => { const u = G.sel.includes(bi); return `<button class="tile ${u ? 'ghost' : ''}" data-add="${bi}" ${u || c ? 'disabled' : ''}>${esc(t)}</button>`; }).join('')}</div></div>`;
      }
      if (q.kind === 'match') {
        const nghe = q.audio ? `<div class="q-body">${audioBox(q.audio, 'Đoạn ghi âm')}</div>` : '';
        /* Nối xong từng cặp thì hai ô mang cùng một số; bấm lại ô đã nối là gỡ ra. Bấm Kiểm tra mới chấm (vòng chấm 2: nối là chấm luôn thì không kịp soát, sai không biết cặp nào) */
        if (c) return `${nghe}<div class="q-body"><ul class="mt-kq">${q.pairs.map((p, i) => { const y = q.pairs[G.mp[i]], ok = mtOk(q, i); return `<li class="${ok ? 'ok' : 'no'}"><b>${esc(p[0])}</b><span>${ok ? icon.check(16) : icon.x(16)} ${esc(y ? y[1] : '')}</span>${ok ? '' : `<span class="mt-dung">${esc(UT('lsMatchFix', 'Cặp đúng'))}: <b>${esc(p[1])}</b></span>`}</li>`; }).join('')}</ul></div>`;
        const so = {}; Object.keys(G.mp).forEach((l, k) => { so['L' + l] = so['R' + G.mp[l]] = k + 1; });
        const cell = (i, side, t) => { const n = so[side + i]; return `<button class="tile wide ${n ? 'mt-on' : (side === 'L' ? G.l : G.r) === i ? 'sel' : ''}" data-m="${side}${i}"${n ? ` aria-label="${esc(t)}, cặp số ${n}, bấm để gỡ"` : ''}>${n ? `<i class="mt-so">${n}</i>` : ''}<span>${esc(t)}</span></button>`; };
        const dai = q.pairs.some((p) => p[0].length > 40 || p[1].length > 40); /* câu dài: điện thoại xếp một cột, ô đang chọn đứng yên trên đầu để chọn ô ghép */
        return `${nghe}<div class="q-body match${dai ? ' dai' : ''}"><div>${dai ? `<small class="mt-n">${esc(UT('lsMatchA', '1. Chọn một câu ở nhóm này'))}</small>` : ''}${q.pairs.map((p, i) => cell(i, 'L', p[0])).join('')}</div><div>${dai ? `<small class="mt-n">${esc(UT('lsMatchB', '2. Chọn câu đi cùng ở nhóm này'))}</small>` : ''}${q.ro.map((i) => cell(i, 'R', q.pairs[i][1])).join('')}</div></div>`;
      }
      if (q.kind === 'type') {
        const ok = c && G.res === true;
        return `<div class="q-body"><input id="ans" aria-label="Câu trả lời của bạn" class="inp ${c ? (ok ? 'good' : 'bad') : ''}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Nhập đáp án…" value="${esc(G.typed)}" ${c ? 'disabled' : ''}></div>`;
      }
      if (q.kind === 'speak') {
        const lim = q.lim || 30, time = G.time == null ? lim : G.time;
        return `<div class="q-body">${VN.test(q.q) ? `<div class="prompt-box">${esc(q.q)}</div>` : `<div class="ask"><span class="bub">${icon.chat()}</span><span class="who">${esc(q.who || 'Giám khảo hỏi')}</span><div class="say${/^1\. .+ 2\. /.test(q.q) ? ' say-ds' : ''}">${/^1\. .+ 2\. /.test(q.q) ? esc(q.q).split(/ (?=[2-6]\. \S)/).map((x) => `<p>${x}</p>`).join('') : `“${esc(q.q)}”`}</div></div>`}${q.audio ? audioBox(q.audio, 'Nghe câu hỏi') : ''}${(q.hints || []).length ? `<div class="note"><b>${esc(UT('lsHints', 'Gợi ý triển khai'))}</b><ul>${q.hints.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
          ${c || !SN(q) ? '' : A.sn.html(SN(q))}
          <div><span class="pill">Nói trong ${A.fmt(lim)}</span></div>
          <div class="rec"><button class="btn btn-sm ${G.running ? 'b-dark' : 'b-r'}" data-act="rec" ${c && !G.wrote ? 'disabled' : ''}>${icon.mic()} ${G.running ? 'Dừng' : time <= 0 ? 'Nói lại' : time < lim ? (c ? 'Nói lại' : esc(UT('lsRecGo', 'Nói tiếp'))) : 'Bắt đầu nói'}</button>
            <span class="hint">${G.running ? 'Đang tính giờ, nói to câu trả lời của bạn…' : time <= 0 ? 'Hết giờ rồi! Bạn tự chấm bên dưới rồi bấm Xong nhé.' : 'Bấm để bắt đầu tính giờ và nói to câu trả lời.'}</span>
            <span class="clock ${G.running && time <= 5 ? 'low' : ''}" id="clock" role="timer">${A.fmt(time)}</span>
            ${G.audioURL ? `<audio controls src="${G.audioURL}"></audio>` : ''}</div>
          ${c && SN(q) ? A.sn.html(Object.assign(SN(q), { open: G.running })) : ''}
          <div class="checks"><span>Tự chấm:</span>${(q.checks || []).map((l, i) => `<button class="ck" data-ck="${i}" aria-pressed="${!!G.checks[i]}">${G.checks[i] ? icon.check(16) : icon.circle(16)} ${esc(l)}</button>`).join('')}</div></div>`;
      }
      if (q.kind === 'write') {
        const n = A.words(G.text);
        return `<div class="q-body"><div class="prompt-box">${esc(q.prompt)}</div>
          <label for="essay" class="vh">Bài viết của bạn</label>
          <textarea id="essay" class="write" placeholder="${esc(UT('lsWritePh', 'Viết bài của bạn ở đây…'))}" ${c ? 'disabled' : ''}>${esc(G.text)}</textarea>
          <div class="row"><span class="wc ${n >= q.min ? 'ok' : ''}" id="wc">${n} từ</span><span class="muted" style="font-size:14px">${q.max ? `Đề yêu cầu ${q.min}–${q.max} từ` : `Đề yêu cầu khoảng ${q.min} từ`}${wMin(q) < q.min ? `, từ ${wMin(q)} từ là nộp được` : ''}.</span></div>
          <div class="checks"><span>Tự chấm:</span>${(q.checks || []).map((l, i) => `<button class="ck" data-ck="${i}" aria-pressed="${!!G.checks[i]}">${G.checks[i] ? icon.check(16) : icon.circle(16)} ${esc(l)}</button>`).join('')}</div></div>`;
      }
      return '';
    }
    const mtOk = (q, i) => G.mp[i] != null && norm(q.pairs[G.mp[i]][1]) === norm(q.pairs[i][1]);
    function answerText(q) {
      if (QT(q.kind)) return A.qt.answerText(q);
      if (q.kind === 'mc' || q.kind === 'theory' || q.kind === 'dialogue') return q.opts[q.a];
      if (q.kind === 'match') return q.pairs.map((x) => x[0] + ' – ' + x[1]).join(' · ');
      return q.a || '';
    }
    /* Đơn vị đếm: bài nhiều câu đếm theo câu; một câu có nhiều ô, nhiều cặp thì đếm đúng thứ học viên nhìn thấy, không ghi "0/1 câu" */
    const dv = (q) => (q.kind === 'passage' ? dv((q.qs || [])[0] || {}) : q.kind === 'match' ? 'cặp' : (q.blanks || []).length || ['dd', 'fill', 'tb', 'lb'].includes(q.kind) ? 'ô' : 'ý');
    function footer(q, ps) {
      const c = G.checked;
      if (!c) {
        const can = canCheck(q);
        if (q.kind === 'tvideo') return `<div class="foot row"><button class="btn b-o" data-act="next">${esc((A.UI_TEXT || {}).tvBoQua || 'Bỏ qua phần này')}</button><span class="muted tv-foot">${esc((A.UI_TEXT || {}).tvFoot || 'Xem hết video để ghi nhận kết quả')}</span></div>`;
        const thieu = conThieu(q);
        return `<div class="foot row${coThe(q) ? ' f-the' : ''}">${ttOn() && TT.n < ttDs().length ? '<span></span>' : '<button class="btn b-o" data-act="next" data-mot>Bỏ qua</button>'}<span class="f-thieu" role="status">${esc(thieu)}</span>${coThe(q) ? `<button class="btn b-g f-sang" data-act="sangcau">${esc(UT('lsSangCau', 'Sang câu hỏi'))}</button>` : ''}<button class="btn f-cham ${can ? 'b-g' : 'b-x'}" data-act="check" data-mot="750" ${can ? '' : 'disabled'}>${checkLabel(q)}</button></div>`;
      }
      /* Câu trong bài đọc, bài nghe: thanh kết quả nói về chính câu đó, cùng kiểu với câu lẻ */
      const con1 = q.kind === 'passage' && !readOnly(q), ex1 = con1 ? A.qt.exCau(q) : A.qt.exText(q), x1 = QT(q.kind) ? (con1 ? QX().sub[0] : QX()) : null; if (con1) q = Object.assign({}, q.qs[0], { ex: ex1 });
      const soft = ['cards', 'speak', 'write'].includes(q.kind) || (QT(q.kind) && A.qt.soft(q, x1)) || readOnly(q);
      const pp = QT(q.kind) ? A.qt.partial(q, x1) : null; /* ex1: lời giải không nhắc lại đáp án đã ghi */
      const lai = ttOn() ? '' : G.cu || (!soft && G.res !== true) || (pp && pp.right < pp.total) ? ttCan() ? '' : `<button class="btn b-o" data-act="lamlai">${icon.redo(16)} ${esc(UT('lsLamLai', 'Làm lại'))}</button>` : '';
      /* Sau câu sai: có câu tương tự thì phải làm câu đó; làm hết các câu tương tự mà vẫn sai mới có nút Đi tiếp, kẻo kẹt mãi */
      const sau = ttOn() || ttCan() ? `${ttHet() ? `<button class="btn b-o" data-act="next" data-mot>${esc(UT('lsTtBo', 'Đi tiếp'))}</button>` : ''}<button class="btn b-r" data-act="ttu" data-mot>${esc(ttOn() ? UT('lsTtNext', 'Làm câu tương tự khác') : UT('lsTtGo', 'Làm câu tương tự'))}</button>` : `<button class="btn b-r" data-act="next" data-mot>Tiếp tục</button>`;
      /* q.loi = { ok: [lời khen, khen đúng điều vừa làm], no: [...] }: khóa có lời giáo viên riêng thì dùng thay câu đùa của bé (docs/luong/hoc-toeic.md) */
      const GV = q.loi || null, gvP = (x) => (x && x[1] ? esc(x[1]) + ' ' : ''), LB = S.loi || {}, xau = GV && GV.no ? { h: esc(GV.no[0]), x: gvP(GV.no), c: 'think', t: '' } : { h: A.line('no', ps.qi), x: '', c: 'sad', t: `<p class="bd-tease">${A.line('tease', ps.qi + 1)}</p>` };
      if (G.rv) return `<div class="fb-bar ok"><div class="m">${cam('ok')}<div><strong>${esc((A.UI_TEXT || {}).tvRv || 'Ôn xong video!')}</strong><p>${pp.total ? `Lần này đúng ${pp.right}/${pp.total} câu. ` : ''}${esc((A.UI_TEXT || {}).tvRvX || 'Kết quả ghi nhận vẫn là lần làm đầu.')}</p></div></div>${lai}<button class="btn b-g" data-act="next" data-mot>Tiếp tục</button></div>`;
      /* Đang làm lại câu sai: thêm một dòng, còn bao nhiêu câu sai trong bài */
      const conSai = !soft && !ttOn() && (L.redoN || (ps.redo && ps.redo.length)) && A.mistakes ? ((n) => `<p>${esc(n ? A.uiTx('rdoLeft', { n }) : A.uiTx('rdoAll'))}</p>`)(A.mistakes.count(S)) : '';
      if (G.res === true) {
        const combo = ps.streak >= 3 && !soft && !ttOn();
        const msg = G.wrote && !spoke(q) ? esc(A.uiTx('snWrote')) : GV && GV.ok && (soft || !pp || pp.right === pp.total) ? esc(GV.ok[0]) : soft ? ({ cards: 'Xem hết thẻ rồi!', speak: UT('lsSpeakDone', 'Xong! Bạn so với bài mẫu rồi tự chấm nhé.'), write: 'Đã nộp bài!', ar: 'Đọc xong rồi, giỏi lắm!', passage: A.qt.laDe(q) ? UT('lsReadDe', 'Đọc xong đề rồi, giờ làm nhé!') : A.qt.tenGiang(q) === 'Bài đọc' ? 'Đọc xong rồi!' : UT('lsReadDone', 'Đọc xong bài giảng rồi!') }[q.kind] || XT(q).doneMsg) : pp && pp.right < pp.total ? esc(UT('lsSo', 'Bạn đúng {dung}/{tong} câu').replace('{dung}', pp.right).replace('{tong}', pp.total)) : A.line('ok', ps.qi);
        const khen = GV && GV.ok && GV.ok[1] && !(G.wrote && !spoke(q)) && (soft || !pp || pp.right === pp.total) ? esc(GV.ok[1]) : '', extra = readOnly(q) ? '' : pp ? `<p>${!pp.total ? 'Bạn đã xem hết video.' : pp.right === pp.total && pp.total > 1 ? `Đúng cả ${pp.total}/${pp.total} câu.` : ''}${pp.skip ? ' ' + esc(((A.UI_TEXT || {}).tvSkipN || 'Còn {n} câu chưa làm.').replace('{n}', pp.skip)) : ''}${q.ex ? ' ' + esc(q.ex) : ''}</p>` : q.kind === 'ar' && soft ? '<p>Bạn nghe lại giọng đọc mẫu để so cách phát âm nhé.</p>' : q.kind === 'speak' || q.kind === 'pic' ? (G.wrote && !spoke(q) ? `<p>${esc(A.uiTx('snWroteX'))}</p>` : '') + (q.sample ? `<p><b>Bài mẫu:</b> <span class="pl">${esc(q.sample)}</span></p>` : `<p>${esc(UT('lsNoSample', 'Bạn nghe lại phần ghi âm rồi so với tiêu chí tự chấm nhé.'))}</p>`) + noteP(q) : q.kind === 'mw' ? `<p>${esc((A.UI_TEXT || {}).qxMwDone || 'Bài mẫu hiện dưới từng ô để bạn so.')}</p>` : q.kind === 'rd' ? `<p>${esc(q.ex || (A.UI_TEXT || {}).qxRdDone || 'Bạn nghe giọng mẫu rồi nghe lại bài của mình để so sánh nhé.')}</p>` : q.kind === 'write' ? `<p>Bạn viết ${A.words(G.text)} từ. ${q.sample ? 'Bạn so với bài mẫu ở ngay trên nhé.' : 'Bạn so lại bài với các tiêu chí tự chấm nhé.'}</p>` : q.kind === 'cards' ? '<p>Giờ làm bài tập để nhớ lâu hơn nhé.</p>' : ex1 ? `<p>${esc(ex1)}</p>` : '';
        return `<div class="fb-bar ok"><div class="m">${cam(combo ? 'combo' : 'ok')}<div><strong>${msg}</strong>${combo ? `<p style="color:var(--orgI);font-weight:700">${GV && LB.combo ? esc(LB.combo.replace('{n}', ps.streak)) : A.line('combo', ps.streak, ps.streak)}</p>` : ''}${!khen ? extra : /^<p>/.test(extra) ? extra.replace('<p>', () => '<p>' + khen + ' ') : `<p>${khen}</p>` + extra}${conSai}</div></div>${lai}<button class="btn b-g" data-act="next" data-mot>Tiếp tục</button></div>`;
      }
      if (G.pt) {
        /* Đúng một phần: nền vàng nhạt, không gọi là sai. */
        const [r, n] = G.pt, W = (k, d) => esc(UT(k, d).replace(/ ý(?=[ .,]|$)/g, ' ' + dv(q)).replace(/\{dung\}/g, r).replace(/\{tong\}/g, n).replace(/\{con\}/g, Math.max(0, n - r)));
        const fix = pp ? (XT(q).k ? UT('qxFix', 'Đáp án đúng nằm ngay cạnh chỗ sai.') : UT('ptEach', 'Lời giải nằm ở trên.')) : '';
        return `<div class="fb-bar some"><div class="m">${cam('think')}<div><strong>${GV && LB.gan && r * 2 >= n ? esc(LB.gan) + ' ' : ''}${W('ptTitle', 'Đúng {dung}/{tong} ý')}</strong><p>${W('ptKeep', 'Bạn xem lại {con} ý còn lại nhé.')} ${pp ? esc(fix) : q.kind === 'match' ? '' : `Đáp án đúng: <b>${esc(String(answerText(q)).replace(/\.\s*$/, ''))}</b>.`}${ex1 ? ' ' + esc(ex1) : ''}</p>${conSai}</div></div>${lai}${sau}</div>`;
      }
      if (pp) return `<div class="fb-bar no"><div class="m">${cam(xau.c)}<div><strong>${xau.h}</strong><p>${xau.x}Bạn đúng <b>${pp.right}/${pp.total}</b> ${dv(q)}. ${XT(q).k ? esc((A.UI_TEXT || {}).qxFix || 'Đáp án đúng nằm ngay cạnh chỗ sai.') : esc(UT('ptEach', 'Lời giải nằm ở trên.'))}${q.ex ? ' ' + esc(q.ex) : ''}</p>${conSai}${xau.t}</div></div>${lai}${sau}</div>`;
      const ans = esc(ex1); if (q.kind === 'match') return `<div class="fb-bar no"><div class="m">${cam(xau.c)}<div><strong>${xau.h}</strong><p>${xau.x}${esc(UT('lsMatchNo', 'Chưa cặp nào đúng. Cặp đúng ghi ngay dưới từng câu.'))} ${ans}</p></div></div>${lai}${sau}</div>`;
      return `<div class="fb-bar no"><div class="m">${cam(xau.c)}<div><strong>${xau.h}</strong><p>${xau.x}${['fill', 'dd'].includes(q.kind) ? '' : `Đáp án đúng: <b>${esc(String(answerText(q)).replace(/\.\s*$/, ''))}</b>.`} ${ans}</p>${conSai}${xau.t}</div></div>${lai}${sau}</div>`;
    }
    /* Thanh phản hồi: thêm dòng gọn cho điện thoại (đang cuộn xem lại câu) và nút tới câu sai đầu tiên */
    let bubCu = {}; /* lời bé của hoạt động đang mở, giữ lại sau khi chấm */
    /* Lời dặn có số phút ("Làm trong 8 phút", "Thời gian gợi ý: 10 phút"): có nút bấm giờ tại chỗ. Đồng hồ chỉ nhắc, hết giờ không khóa bài */
    const gioKey = () => sid + ':' + L.part + ':' + PS(L.part).qi, gioSo = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'), gioCon = () => Math.max(0, Math.ceil((GIO.end - Date.now()) / 1000));
    function gioHTML(t) {
      const m = /(?:làm trong|thời gian gợi ý:?|như thi thật:)\s*(\d+) phút/i.exec(t); if (!m) return '';
      const on = GIO && GIO.key === gioKey(), con = on ? gioCon() : 0; if (!on && nhieu(full()) && siNow() !== dsCau(PS(L.part).qi)[0]) return ''; /* giờ của cả bài: chỉ mời bấm ở câu đầu, kẻo tưởng là giờ của một câu */
      return `<div class="ls-gio">${on ? `<span class="tag t-gray" role="timer" data-gio>${icon.clock(16)} <b>${esc(con ? UT('lsClockLeft', 'Còn {x}').replace('{x}', gioSo(con)) : UT('lsClockEnd', 'Hết giờ'))}</b></span><button type="button" class="btn btn-sm b-o" data-act="gio0" aria-label="${esc(UT('lsClockStop', 'Dừng bấm giờ'))}">${icon.x(16)}</button>` : `<button type="button" class="btn btn-sm b-o" data-act="gio" data-n="${m[1]}">${icon.clock(16)} ${esc(UT('lsClock', 'Bấm giờ {n} phút').replace('{n}', m[1]))}</button>`}</div>`;
    }
    function gioChay() {
      clearInterval(GIO.t); const me = GIO;
      me.t = setInterval(() => {
        if (GIO !== me) return clearInterval(me.t);
        const con = gioCon(), b = document.querySelector('[data-gio] b');
        if (b && me.key === gioKey()) b.textContent = con ? UT('lsClockLeft', 'Còn {x}').replace('{x}', gioSo(con)) : UT('lsClockEnd', 'Hết giờ');
        if (!con) { clearInterval(me.t); if (b && me.key === gioKey()) A.toast(UT('lsClockSay', 'Hết giờ rồi. Bạn làm nốt các câu còn lại rồi xem mình đúng bao nhiêu nhé.')); }
      }, 500);
    }
    function fbBar(q, ps) {
      const h = footer(q, ps); if (!G.checked) return h;
      const pp = QT(q.kind) ? A.qt.partial(q, QX()) : null;
      const one = G.pt && (!pp || pp.total < 2) ? UT('ptTitle', 'Đúng {dung}/{tong} ý').replace(/ ý(?=[ .,]|$)/, ' ' + dv(q)).replace('{dung}', G.pt[0]).replace('{tong}', G.pt[1]) : pp && pp.total > 1 ? UT('lsFbQ', 'Đúng {dung}/{tong}').replace('{dung}', pp.right).replace('{tong}', pp.total) : A.selfMark(q) ? UT('lsFbDone', 'Đã làm xong') : G.res === true ? UT('lsFbOk', 'Đúng rồi') : UT('lsFbNo', 'Chưa đúng');
      return h.replace('<div class="m">', () => `<button type="button" class="fb-1" data-act="fbopen" aria-label="${esc(one)}. ${esc(UT('lsFbMore', 'Mở lại nhận xét'))}">${esc(one)}</button><div class="m">`);
    }
    /* Chỗ của câu đang mở, để người soạn và Mentor tìm thấy: cùng số với dãy ô học viên thấy */
    const choCau = () => `Câu ${A.sttMan(part(), PS(L.part).qi, siNow())}`;
    function quiz() {
      const p = part(), ps = PS(L.part), T = p.pages.length;
      const head = '';
      if (ps.qi >= T) {
        const con = conMan(); /* số câu còn chưa làm */
        const score = A.ptSum(ps.res, ps.pt), r = score / T, last = L.part === NP - 1, pass = r >= PASS - EPS, passB = scoreOf(L.part) >= PASS - EPS; /* passB: kết quả đang ghi nhận đã đạt mốc */
        const kc = A.khongCham(p, ps, true), soDung = (a, b) => esc(A.uiTx(kc.n && !con ? 'kcSo' : 'lsSo', { dung: a, tong: b }));
        const t = A.partTally(p, ps, true), rate = t.n ? (t.ok + t.pt) / t.n : 1, bad = t.n - t.ok, dung = (x) => (x.skip ? esc(A.uiTx('lsSoBo', { dung: x.ok, lam: x.n - x.skip, con: x.skip })) : soDung(x.ok, x.n)); /* câu để trống nói riêng, không nằm trong mẫu số */
        const chips = ps.best > 1 ? `<span style="color:#B03A0A;background:#FFE8DC">Đúng ${ps.best} lần liền</span>` : '';
        if (ps.top) {
          /* Đang có lượt làm lại (docs/10 mục 27): chưa có danh hiệu, lời khen/chê; làm hết mọi hoạt động thì hỏi ghi nhận lần nào, còn sót thì mời làm tiếp hoặc bỏ lượt */
          const U = A.UI_TEXT || {}, ob = A.resPts(ps), t0 = A.partTally(p, ps), left = con, N = Math.max(t.n, t0.n), byQ = N > 0, o1 = byQ ? t0.ok : t0.done, n1 = byQ ? t.ok : t.done, nn = byQ ? (left ? t0.n : N) : T, newer = byQ ? t.ok + t.pt > t0.ok + t0.pt + EPS : score > ob + EPS, need = Math.ceil(PASS * nn);
          const f = (x) => esc(x).replace(/\{old\}/g, o1).replace(/\{new\}/g, n1).replace(/\{n\}/g, nn).replace(/\{left\}/g, left).replace(/\{need\}/g, need);
          const cmp = `<div class="rs-cmp"><span><small>${esc(U.rsPrev || 'Lần trước')}</small><b>${o1}/${nn}</b></span><span><small>${esc(U.rsNow || 'Lần này')}</small><b>${n1}/${nn}</b></span></div>${byQ && !left ? kcDong(kc) : ''}`;
          const box = left > 0
            ? `<div class="rs-pick"><b>${esc(U.rsLeftTitle || 'Lượt làm lại chưa xong')}</b>${cmp}<p class="muted">${f(U.rsLeft || 'Bạn còn {left} câu chưa làm. Kết quả cũ ({old}/{n}) vẫn được giữ.')}</p><div class="rs-btns"><button class="btn b-o" data-act="rsold">${esc(U.rsQuit || 'Bỏ lượt làm lại, giữ kết quả cũ')}</button><button class="btn b-r" data-act="rsgo">${esc(U.rsGo || 'Làm tiếp')}</button></div></div>`
            : `<div class="rs-pick"><b>${esc(U.rsPick || 'Bạn muốn dùng kết quả của lần nào?')}</b>${cmp}<p class="muted">${f(U.rsPickHint || 'App tính tiến độ theo kết quả bạn chọn.')}${ob / T >= PASS - EPS && !pass ? ' ' + f(U.rsPickLock || 'Lần này bạn chưa đạt mốc gợi ý {need}/{n}. Nếu dùng kết quả mới, phần sau sẽ hiện là chưa đạt mốc.') : ''}</p><div class="rs-btns"><button class="btn ${newer ? 'b-o' : 'b-r'}" data-act="rsold">${f(U.rsKeepOld || 'Giữ kết quả cũ ({old}/{n})')}</button><button class="btn ${newer ? 'b-r' : 'b-o'}" data-act="rsnew">${f(U.rsUseNew || 'Dùng kết quả mới ({new}/{n})')}</button></div></div>`;
          return head + `<div class="card quiz"><div class="end">${cam('think', 96)}<h3>${esc(left > 0 ? (U.rsLeftHead || 'Bạn đang làm lại phần này') : (U.rsDoneTitle || 'Bạn đã làm lại xong'))}</h3>
          ${chips ? `<div class="chips">${chips}</div>` : ''}
          ${box}<div class="chips done-acts"><button class="btn b-o" data-act="prev">‹ Xem lại câu cuối</button></div></div></div>`;
        }
        /* Bài giảng video mới bỏ qua, chưa xem hết: chưa có danh hiệu, mời quay lại */
        const tvi = tvLeft(ps);
        if (tvi >= 0) return head + `<div class="card quiz"><div class="end">${cam('think', 96)}<h3>${esc(UT('tvLeftT', 'Bạn chưa xem hết bài giảng'))}</h3><p class="muted">${esc(UT('tvLeftX', 'App đã nhớ chỗ bạn đang xem. Xem hết rồi phần này mới được tính.'))}</p><div class="chips done-acts"><button class="btn b-r" data-act="tvback" data-i="${tvi}">${esc(UT('tvLeftGo', 'Xem tiếp bài giảng'))}</button><button class="btn b-o" data-act="nextpart">${esc(A.skipText('skipBtn', { s: last ? endGo() : 'phần tiếp' }))}</button></div></div></div>`;
        /* Danh hiệu: chỉ khi đạt mốc và chưa từng nhận danh hiệu này (lưu ở store.lsRank kèm phần đã nhận, để vẽ lại màn vẫn còn) */
        const rk = A.lessonRank(rate), key = sid + ':' + L.part, had = (store.get().lsRank = store.get().lsRank || {}), isNew = pass && !con && t.n > 0 && (!had[rk.title] || had[rk.title] === key);
        if (isNew && !had[rk.title]) { had[rk.title] = key; store.save(); }
        /* Bài kiểm tra đầu khóa đo sức học lúc vào: giữ điểm lần đầu, không khuyên 90%, không trao danh hiệu; dưới một nửa thì gợi ý chặng dưới */
        const dau = A.lessonIsEntry(p), chuaLam = t.skip || 0;
        if (dau && !ps.first && t.n > chuaLam && !con) { const z = Object.values(ps.f1 || {}).reduce((x, y) => [x[0] + y[0], x[1] + y[1]], [0, 0]); ps.first = z[1] ? z : [t.ok, t.n - chuaLam]; store.save(); }
        const F1 = dau && ps.first, yeu = F1 && F1[0] / F1[1] < .5, duoi = yeu ? A.lowerCourse(CID) : null, sai = Math.max(0, bad - chuaLam);
        const nua = !con && t.n > 0 && chuaLam * 2 >= t.n; /* mới làm chưa tới nửa số câu: mời làm nốt trước, chưa kết luận mức */
        const say = con || nua ? UT('lsTodoX', 'Bạn làm nốt để biết mình nắm phần này tới đâu nhé.') : dau && p.doan ? (bad ? p.doan : '') : dau ? (yeu ? (duoi ? UT('lsDauYeu', 'Đây là mức bạn đang có. Bạn xem qua khóa {khoa} trước thì học khóa này đỡ hụt hơn.').replace('{khoa}', A.courseName(duoi)) : UT('lsDauYeu0', 'Đây là mức bạn đang có. Bạn học chậm các bài đầu và xem kỹ lời giải nhé.')) : UT('lsDau', 'Đây là mức bạn đang có. Học hết khóa, bạn so lại để thấy mình tiến tới đâu.')) : !t.n ? UT('lsSelfDone', 'Phần này bạn tự chấm nên app không tính câu đúng, sai.') : !bad ? '' : !sai ? UT('lsBoDung', 'Các câu đã làm đều đúng. Còn {n} câu chưa làm.').replace('{n}', chuaLam) : pass || passB ? UT('lsSome', 'Bạn đạt mốc rồi. Vẫn còn {n} câu sai, làm lại cho chắc nhé.').replace('{n}', sai) : UT('lsNeed', 'Bạn nên làm đúng từ {pct}% rồi hãy sang phần sau. Muốn học tiếp ngay cũng được.').replace('{be}', A.bName ? A.bName() : 'Bé').replace('{pct}', A.passPct());
        const title = con ? esc(UT('lsTodo', 'Bạn còn {n} câu chưa làm').replace('{n}', con)) : t.n ? dung(t) : esc(UT('lsPartDone', 'Bạn đã làm xong phần này'));
        const nextB = (cls) => `<button class="btn ${cls}" data-act="nextpart">${last ? 'Sang ' + esc(endGo()) : 'Sang phần ' + (L.part + 2)}</button>`;
        const redoB = (cls) => (bad ? `<button class="btn ${cls}" data-act="redo">${!sai && chuaLam ? '' : icon.redo(16)} ${esc(!chuaLam ? UT('lsRedoN', 'Làm lại {n} câu sai').replace('{n}', sai) : !sai ? UT('lsRedoBo', 'Làm nốt {n} câu').replace('{n}', chuaLam) : UT('lsRedoCa', 'Làm {n} câu sai và chưa làm').replace('{n}', bad))}</button>` : '');
        const main = con ? 'todo' : nua ? 'redo' : pass || !bad || dau ? 'next' : 'redo', phuT = main === 'next' ? redoB('b-o') : nextB('b-o'); /* một nút chính, một nút phụ, còn lại là chữ nhẹ */
        const het = p.het && !con && !nua ? [esc(p.het[0]) + ' ', p.het[1] ? ' ' + esc(p.het[1]) : ''] : ['', '']; /* chốt điều vừa học, nói phần sau học gì */
        return head + `<div class="card quiz"><div class="end">${cam(con || (dau && yeu) ? 'think' : pass ? (bad ? 'happy' : 'win') : rate >= 0.5 ? 'think' : 'sad', 96)}<h3>${title}</h3>${con && t.n ? `<p>${soDung(t.ok, t.n - t.skip)} đã làm.</p>` : ''}${t.n && !con ? kcDong(kc) : ''}
          ${F1 && (F1[0] !== t.ok || F1[1] !== t.n - chuaLam) ? `<p class="muted">${esc(UT('lsDau1', 'Lần đầu bạn đúng {a}/{b} câu.').replace('{a}', F1[0]).replace('{b}', F1[1]))}</p>` : ''}
          ${isNew && !dau ? `<p class="end-rank">${icon.award ? icon.award(16) : ''} ${esc(UT('lsRank', 'Xếp loại phần này'))}: <b>${esc(rk.title)}</b></p>` : ''}
          <div class="bd-say end-say"><p>${A.buddyName()}: ${het[0]}${say ? (S.loi && t.ok && !con && !nua && !pass ? esc(S.loi.nua) + ' ' : '') + esc(say) : het[0] ? '' : S.loi && t.n && (pass || !bad) ? esc(S.loi.win) : A.line('win', t.ok)}${main === 'next' ? het[1] : ''}</p></div>
          ${t.n ? `<div class="bar" style="width:min(100%,480px);height:12px"><i style="width:${Math.floor(rate * 100)}%"></i></div>` : ''}${chips ? `<div class="chips">${chips}</div>` : ''}
          ${t.some ? `<p class="muted">${esc(UT('ptEnd', 'Có {n} câu bạn đúng một phần.').replace('{n}', t.some).replace('{pct}', A.tallyPct(t)))}</p>` : ''}
          <div class="chips done-acts">${main === 'todo' ? `<button class="btn b-r" data-act="rsgo">${esc(UT('lsLamNot', 'Làm nốt {n} câu').replace('{n}', con))}</button>` : main === 'next' ? nextB('b-r') : redoB('b-r')}${phuT}</div>
          <div class="done-nhe">${duoi ? `<a class="link-btn" href="#/khoa-hoc/${duoi.id}">${esc(UT('lsDauXem', 'Xem khóa {khoa}').replace('{khoa}', A.courseName(duoi)))}</a>` : ''}<button type="button" class="link-btn" data-act="restart">Làm lại cả phần</button><button type="button" class="link-btn" data-act="prev">Xem lại câu cuối</button></div></div></div>`;
      }
      const q = page(), F = full(), M = cacMan(), TM = M.length, nM = M.findIndex(([gi, i]) => gi === ps.qi && i === siNow()) + 1, pct = Math.round((TM - conMan()) / TM * 100), rong = nhieu(F); /* rong: hoạt động có nhiều câu chung một bài */
      const label = q.type || (q.kind === 'passage' ? (q.plain ? A.qt.tenGiang(q) : UT('lsRich', 'Bài đọc')) : (KIND[q.kind] || [q.kind])[0]);
      const con = q.kind === 'passage' ? (q.qs || [])[0] : null; /* câu đang làm: nhãn ghi dạng của chính câu đó */
      const nhan = q.kind === 'mw' ? UT('lsWriteTag', 'Bài viết') : con ? A.qt.name(con.kind) : label;
      const hk = con ? con.kind : ['pic', 'speak'].includes(q.kind) && q.type ? '' : q.kind; /* nhãn riêng (Trả lời câu hỏi) thì không hiện mẹo Tả tranh. */ /* mẹo theo dạng câu: bài giảng, bộ câu hỏi lấy mẹo của câu con */
      const len = q.kind === 'passage' && q._len;
      const boGio = (s) => String(s || '').replace(/\s*thời gian gợi ý:?\s*\d+ phút\.?\s*/i, ' ').trim(); /* giờ gợi ý đã nằm trên nút Bấm giờ, không làm tiêu đề */
      const prompt = q.kind === 'cards' ? q.instr : q.kind === 'theory' ? q.instr : q.kind === 'dialogue' ? q.instr : q.kind === 'speak' || q.kind === 'write' ? q.instr : q.plain && q.title ? q.title : boGio(q.p) || q.instr || (len ? q.qs[0].p : '') || (q.kind === 'passage' && (q.text || []).length ? UT('lsReadAsk', 'Bạn đọc bài rồi trả lời các câu hỏi.') : '') || q.title || (q.kind === 'passage' ? UT('lsSetAsk', 'Làm câu sau.') : '');
      const [de, ghi] = A.deBai(A.qt.boHinhT ? A.qt.boHinhT(prompt) : prompt), phu = (t) => { const [x, y] = A.deBai(t); return `<p class="q-sub">${esc(x)}</p>${y}`; }; /* câu lệnh / khung từ, ví dụ, gợi ý */
      const psub = q.kind === 'passage' && q.plain && boGio(q.p) && boGio(q.p) !== prompt ? phu(boGio(q.p)) : '';
      const sub = psub || (q.kind === 'tvideo' && A.tv ? `<p class="q-sub">${esc(A.tv.desc(q))}</p>` : (['mc', 'type', 'order', 'match'].includes(q.kind) || QT(q.kind)) && q.instr && q.instr !== prompt ? phu(q.instr) : '');
      const showS = q.s && !(A.qt && A.qt.ownsS(q.kind));
      /* Điện thoại: nhãn dạng câu, Hỏi Mentor, Phản ánh xuống dưới câu hỏi; trên câu hỏi chỉ còn thanh đầu trang và một hàng số */
      const ph = PH(), kindTag = `<span class="tag up ${(KIND[(con || q).kind] || ['', 't-gray'])[1]}">${esc(nhan)}</span>${A.hintBtn && hk ? A.hintBtn('kind:' + hk) : ''}`;
      const redoTag = ttOn() ? `<span class="tag t-amb q-redo">${esc(UT('lsTt', 'Câu tương tự'))}</span>` : L.redoN ? `<span class="tag t-amb q-redo">Làm lại câu sai${L.redoT > 1 ? ` ${L.redoI}/${L.redoT}` : ''}</span>` : ps.redo && ps.redo.includes(ps.qi) ? (() => { const D = ps.redo.flatMap((gi) => dsCau(gi).map((i) => gi + '.' + i)); return `<span class="tag t-amb q-redo">Làm lại câu sai${D.length > 1 ? ` ${D.indexOf(ps.qi + '.' + siNow()) + 1}/${D.length}` : ''}</span>`; })() : '';
      const actB = `<div class="qb-acts">${A.askBtn('data-act="askmentor"')}${A.reportBtn({ where: `Bài ${S.no} · Phần ${L.part + 1} (${part().name}) · ${choCau()}`, key: CID === A.MAIN_COURSE ? 'VSTEP_SESSIONS' : 'COURSE_SESSIONS', path: (CID === A.MAIN_COURSE ? [] : [CID]).concat([SS.indexOf(S), 'parts', L.part, 'pages', ps.qi]), q: nhieu(F) ? siNow() + 1 : '' /* câu thứ mấy của bài: trình soạn tô đúng câu đó */ })}</div>`;
      const acts = ph ? `<div class="q-more">${q.kind === 'tvideo' ? '' /* tên bài đã nói là video */ : kindTag}${actB}</div>` : '';
      const meo = A.lessonTips(p, F, G.checked && xongHD()).length > 0, kBub = L.part + ':' + ps.qi + '.' + siNow(), bub = G.checked ? (bubCu.k === kBub ? bubCu.h : '') /* chấm xong giữ nguyên lời bé: bỏ đi thì cả câu hỏi nhảy lên */ : q.noi && !ttOn() && !ps.again && !ps.redo && !L.redoN ? `<div class="bd-say">${A.buddyArt('hi', 40)}<p>${A.buddyName()}: ${esc(q.noi)}</p></div>` /* chốt mảng vừa học, dẫn vào mảng mới */ : meo || ps.again || ps.redo || L.redoN ? '' : (A.hintSay ? A.hintSay((nM === 1 && (laTest(p) || (!/[,&]/.test(p.name || '') /* phần gộp nhiều kỹ năng: nói theo dạng bài đang mở */ && hopKyNang((A.HINTS || []).find((h) => h && h.id === 'part:' + partKey(p)), q))) ? ['part:' + partKey(p)] : []).concat(hk && !laTest(p) && !(ph && q.kind === 'passage' && A.qt.haiThe(q)) ? 'kind:' + hk : []), sid + ':' + L.part + ':' + ps.qi + (siNow() ? '.' + siNow() : ''), p.name) : '') || (ph || q.kind === 'tvideo' || readOnly(q) /* trang chỉ đọc: câu "chọn kỹ nha" lạc chỗ */ ? '' : S.loi && S.loi.moi ? `<div class="bd-say">${A.buddyArt('think', 40)}<p>${A.buddyName()}: ${esc(S.loi.moi[nM % S.loi.moi.length])}</p></div>` : A.buddySay('think', nM + L.part));
      if (!G.checked) bubCu = { k: kBub, h: bub };
      return head + `<div class="card quiz">
        <div class="qtop"><a class="nav q-exit" href="#/khoa-hoc/${CID}" aria-label="${esc((A.UI_TEXT || {}).lsExit || 'Thoát về trang khóa học, kết quả vẫn được giữ')}" title="${esc((A.UI_TEXT || {}).lsExit || 'Thoát về trang khóa học, kết quả vẫn được giữ')}">${X}<span aria-hidden="true">${esc((A.UI_TEXT || {}).lsExitShort || 'Thoát')}</span></a>
          <div class="bar big" role="progressbar" aria-label="Tiến trình phần" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
          ${ph && TM > 1 ? `<button type="button" class="q-n" ${sqOpen ? '' : 'data-tour-at="lesson-prog"'} data-act="sqs" aria-expanded="${sqOpen}" aria-label="${esc(UT('lsProgAria', 'Câu {i} trên {n}, bấm để chọn câu khác').replace('{i}', nM).replace('{n}', TM))}">${nM}/${TM}${DOWN}</button>` : TM > 1 ? `<span class="stat">${nM}/${TM}</span>` : ''}
          ${ps.streak > 1 ? `<span class="stat q-fire ${G.pop ? 'pop' : ''}" style="color:var(--org)">${icon.flame()}<span class="vh">Chuỗi đúng</span>${ps.streak}</span>` : ''}
          <button class="nav" data-act="prev" aria-label="${esc(UT('lsPrevAria', 'Câu trước'))}" ${nM === 1 ? 'disabled' : ''}>${PREV}</button>
          <button class="nav" data-act="next" aria-label="${esc(UT('lsNextAria', 'Câu tiếp theo'))}">${icon.next()}</button></div>
        ${tipBar(false)}<div class="qb">${ph ? redoTag : `<div class="row" style="align-items:flex-start">${kindTag}${redoTag}${actB}</div>`}
          <div class="q-de"><h3${q.kind === 'tvideo' ? ' class="vh"' /* tên bài đã nằm trên góc video */ : de.length > 90 ? ' class="long"' : ''}>${esc(de)}</h3>${gioHTML([prompt, q.p, q.instr, q.plain && (q.qs || []).length ? (q.text || [])[0] : '', ps.qi === 0 ? (p.tips || []).join(' ') : ''].join(' ')).replace('class="ls-gio"', G.checked ? 'class="ls-gio" style="visibility:hidden"' : 'class="ls-gio"')}</div>${ghi}${bub}${sub}${q.ctx ? `<div class="sent${showS ? ' ctx' : ''}">${esc(q.ctx)}</div>` : ''}${showS ? `<div class="sent">${esc(q.s)}</div>` : ''}${q.img ? `<div class="pic pic-img"><img src="${esc(q.img)}" alt="" loading="lazy"></div>` : ''}
          ${q.pic && q.kind !== 'lb' && A.art[q.pic] ? `<div class="pic"><div>${A.art[q.pic]()}</div></div>` : ''}
          ${q.kind === 'mc' && (q.passage || q.audio) ? '' : ''}</div>
        ${goiY(q)}${body(q)}
        ${mauNghe(q)}
        ${q.kind === 'write' && G.checked && (q.sample || q.note) ? `<div class="note ls-mau"><b>${esc(UT('lsSampleT', 'Bài mẫu'))}</b><p class="pl">${esc(withNote(q))}</p></div>` : ''}${tipBar(true)}${acts}${fbBar(q, ps)}
      </div>`;
    }
    /* Mẹo làm bài đứng TRƯỚC câu hỏi (cách của OLMS), thu còn một dòng để thấy câu hỏi ngay; học viên bấm mở thì nhớ, lần sau mở sẵn (máy tính) */
    /* Nằm trong thẻ câu hỏi, dưới hàng nút chuyển trang: hoạt động có mẹo hay không thì nút vẫn đứng yên một chỗ. Mẹo chỉ mở sau khi chấm (vì lộ đáp án) nằm dưới câu trả lời (duoi), không đẩy câu hỏi xuống */
    function tipBar(duoi) {
      const p = part(), q = p && p.pages[PS(L.part).qi], t0 = q ? A.lessonTips(p, q, false) : [], t = q && G.checked && xongHD() ? A.lessonTips(p, q, true) : t0; if (!t.length || duoi !== !t0.length) return '';
      let k = ''; try { k = localStorage.getItem('itts-tip') || ''; } catch (e) { /* bỏ qua */ }
      return `<details class="ls-tip"${k === '1' && innerWidth > 759 ? ' open' : ''}><summary><span class="ls-tip-h">${icon.bulb(18)} ${esc(UT('lsTip', 'Mẹo làm bài'))}</span><span class="ls-tip-1">${esc(t[0])}</span><span class="ls-tip-c">${icon.down ? icon.down(16) : icon.next(16)}</span></summary><ul>${t.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>`;
    }
    const noteP = (q) => (q.note ? `<p><b>${esc(UT('lsNote', 'Lưu ý'))}:</b> <span class="pl">${esc(q.note)}</span></p>` : ''); /* lời dặn kèm bài mẫu: chỉ hiện cùng lúc với bài mẫu */
    const withNote = (q) => [q.sample, q.note && UT('lsNote', 'Lưu ý') + ': ' + q.note].filter(Boolean).join('\n\n');
    /* Gợi ý theo tầng (goiY: ['tầng 1', 'tầng 2'...]): ẩn sẵn, bấm mới mở, mỗi lần một tầng; trả lời xong thì cất đi. Câu không có goiY thì không hiện nút */
    const gyMo = {};
    function goiY(q) {
      const L1 = Array.isArray(q.goiY) ? q.goiY.filter(Boolean) : []; if (!L1.length || G.checked) return '';
      const k = L.part + ':' + PS(L.part).qi, n = Math.min(gyMo[k] || 0, L1.length);
      return `<div class="ls-goiy">${n ? `<ol>${L1.slice(0, n).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}${n < L1.length ? `<button type="button" class="btn btn-sm b-o" data-act="goiy">${icon.bulb(16)} ${esc(n ? UT('lsGoiYThem', 'Gợi ý thêm') : UT('lsGoiY', 'Gợi ý'))}${L1.length > 1 ? ` ${n + 1}/${L1.length}` : ''}</button>` : ''}</div>`;
    }
    /* File nghe bài mẫu (mau): chỉ hiện sau khi học viên làm xong */
    const mauNghe = (q) => (q.mau && G.checked ? `<div class="note ls-mau"><b>${esc(UT('lsMauNghe', 'Nghe bài mẫu'))}</b><audio controls preload="none" src="${esc(q.mau)}" style="width:100%;margin-top:8px"></audio></div>` : '');
    function helpers() {
      const p = part(), qi = PS(L.part).qi, showAns = ansKey === L.part + ':' + qi;
      const items = [p.pages[qi]].filter(Boolean).map((q) => { const i = qi;
        let head = 'Hoạt động ' + (i + 1) + ': ', bodyT = q.ex || '';
        if (q.kind === 'cards') { head += 'Flashcard'; bodyT = q.items.map((w) => w[0] + ' = ' + w[1]).join(' · '); }
        else if (q.kind === 'speak') { head += 'Câu trả lời mẫu'; bodyT = withNote(q); }
        else if (q.kind === 'write') { head += 'Bài mẫu'; bodyT = withNote(q); }
        else if (q.kind === 'match') { head += 'Nối cặp'; bodyT = q.pairs.map((x) => x[0] + ' – ' + x[1]).join(' · '); }
        else if (QT(q.kind)) { head += q.kind === 'passage' ? UT('lsAnsAll', 'đáp án từng câu') : A.qt.name(q.kind); bodyT = A.qt.answerText(q) + (q.ex ? '\n' + q.ex : ''); }
        else if (q.kind === 'order' || q.kind === 'type') head += q.a;
        else head += 'ABCD'[q.a] + '. ' + q.opts[q.a];
        return `<div class="ans"><b>${esc(head)}</b><p style="white-space:pre-line">${esc(bodyT)}</p></div>`;
      }).join('');
      return `<section class="helpers" aria-label="Đáp án">
        ${p.pages[qi] && !readOnly(p.pages[qi]) && p.pages[qi].kind !== 'cards' && p.pages[qi].kind === 'tvideo' /* có phản hồi rồi thì không lặp lại; bài viết: bài mẫu nằm ngay dưới ô viết (.ls-mau) */ ? `<div class="card"><div class="row"><div class="row" style="justify-content:flex-start"><span class="ico" style="background:var(--grnT);color:var(--grnI);width:32px;height:32px;border-radius:10px">${icon.check()}</span><h3>Đáp án · Hoạt động ${qi + 1}</h3></div>
          ${p.pages[qi].kind === 'tvideo' && !G.checked ? '' : `<button class="btn btn-sm b-o" data-act="toggleans" aria-expanded="${showAns}">${showAns ? 'Ẩn đáp án' : 'Hiện đáp án'}</button>`}</div>
          ${showAns ? `<div class="stack" style="gap:10px">${items}</div>` : `<p class="muted" style="font-size:14px">${p.pages[qi].kind === 'tvideo' ? esc((A.UI_TEXT || {}).tvAnsLock || 'Đáp án mở khi bạn xem xong video.') : ''}</p>`}</div>` : '' /* màn hết phần: không có hoạt động nào để xem đáp án */}
      </section>`;
    }
    function selfPage() {
      const st = A.sessionStats(S), si = SS.indexOf(S), nx = SS[si + 1], nxOn = nx && (!A.sessionOpen || A.sessionOpen(CID, nx.id));
      const wn = A.mistakes ? A.mistakes.count(S) : 0;
      return `<div class="exh"><span class="tag up" style="background:var(--pur);color:#fff">${esc(UT('lsEndK', 'Cuối bài học'))}</span><b>${esc(endName())}</b></div>
        ${A.hw ? A.hw.card(S) : ''}
        ${wn ? `<div class="card ws-nudge"><span class="ico">${icon.redo(20)}</span><div><b>Bạn còn ${wn} câu sai trong bài này</b><p class="muted">Bạn xem lại đáp án và giải thích, rồi làm lại cho chắc trước khi sang bài mới.</p></div><button class="btn b-o" data-notes="${S.id}:wrong" aria-haspopup="dialog">Làm lại câu sai</button></div>` : ''}
        <div class="card pad stack">
          <div class="chips" style="justify-content:flex-start"><span>${esc(UT('lsPhanN', 'Xong {a}/{b} phần').replace('{a}', st.pXong).replace('{b}', NP))}</span>${st.qN ? `<span>Đúng ${st.qOk}/${st.qN}${cauCham({ n: S.parts.some((p, i) => p.pages.some(A.selfMark) || Object.keys((((L.parts || {})[i]) || {}).sf || {}).length) ? 1 : 0 })}</span>` : ''}${S.parts.map((p, i) => `<span class="${PS(i).done || PS(i).topDone ? 't-grn' : ''}" style="${PS(i).done || PS(i).topDone ? 'background:var(--grnT);color:var(--grnI)' : ''}">${i + 1}. ${esc(A.partType(p) || p.title || p.name)}</span>`).join('')}</div>
          ${A.hw && A.hw.name(S) && S.self.length ? `<h3 class="pg-h3">${esc(UT('lsSelf', 'Tự đánh giá'))}</h3>` : ''}
          <div class="self-list" role="list">${S.self.map((r, i) => `<div class="self-row${L.self[i] === 0 ? ' unsure' : ''}" role="listitem"><p class="self-q">${esc(r[0])}</p><div class="sh-seg self-seg" role="radiogroup" aria-label="Tự đánh giá: ${esc(r[0])}">${[[1, A.rule('selfYes')], [0, A.rule('selfNo')]].map((o) => `<button type="button" role="radio" data-self="${i}:${o[0]}" aria-checked="${L.self[i] === o[0]}">${L.self[i] === o[0] ? icon.check(14) : ''}${esc(o[1])}</button>`).join('')}</div>${r[1] ? `<p class="self-tip">${icon.bulb(14)}<span><b>${esc(A.rule('selfTip'))}</b> ${esc(r[1])}</span></p>` : ''}</div>`).join('')}</div>
        </div>
        <div class="card pad stack ask-teacher"><b>${esc(A.mq.tx('selfTitle'))}</b><p class="muted" style="font-size:14px">${esc(A.mq.tx('selfText', { btn: A.mq.cfg().qBtn || '' }))}</p>
          <div class="row"><button class="btn b-o ask-btn" data-act="askmentor" data-tour-at="ask-mentor-self">${icon.chat(16)} ${esc(A.mq.tx('selfBtn'))}</button>${L.done ? '' : '<button class="btn b-r" data-act="finish">Hoàn thành bài học</button>'}</div></div>
        ${L.done ? `<div class="card pad ses-next"><div><b>${icon.check(18)} ${esc(UT('lsSesDone', 'Bạn đã hoàn thành Bài {n}').replace('{n}', S.no))}</b><div data-hwleft>${endLeft()}</div></div><div class="row"><a class="btn b-o" href="#/">${esc(UT('lsHome', 'Về Trang chủ'))}</a>${nxOn ? `<a class="btn b-r" href="${A.url.lesson(nx.id)}">Sang Bài ${nx.no}</a>` : `<a class="btn b-r" href="#/khoa-hoc/${CID}">${esc(UT('lsToCourse', 'Xem các bài của khóa'))}</a>`}</div></div>` : ''}`;
    }

    /* ---------- hành động ---------- */
    /* pts = { r, n } số ý đúng (A.qt.points): chưa đúng hết mà có ý đúng thì tính điểm theo phần */
    function finish(right, some, pts) {
      if (ttOn()) { G.checked = true; G.res = right; G.pt = null; G.pop = right; if (right) { (L.ttx = L.ttx || {})[tvKey()] = 1; } A.tieng(right ? 'ok' : 'no'); store.save(); return; }
      const ps = PS(L.part), q = page(), F = full(), gi = ps.qi, si = siNow(), ds = nhieu(F), k = L.part + ':' + gi, cu = ttCau(L.part, gi, si), first = !cu && !ps.again;
      const soft = ['cards', 'speak', 'write'].includes(q.kind) || (QT(q.kind) && A.qt.soft(q, QX())) || readOnly(q);
      const phan = (r, p) => (!r && !soft && p && p.n > 1 && p.r > 0 && A.rule('partial') !== false ? [p.r, p.n] : null), pt = phan(right, pts);
      ['pt', 'qn', 'qw', 'qb', 'sf'].forEach((x) => { ps[x] = ps[x] || {}; });
      G.checked = true; G.res = right; G.pt = pt; drClear(tvKey());
      if (ds) {
        /* Một câu trong hoạt động nhiều câu: ghi ngay câu này; làm đủ các câu thì cả hoạt động mới có kết quả (đạt mốc setPass là qua) */
        const N = F.qs.length, all = F.qs.map((_, i) => i), tt = all.map((i) => (i === si ? (right ? 'ok' : 'no') : ttCau(L.part, gi, i))), W = all.filter((i) => tt[i] === 'no' || tt[i] === 'some'), B = all.filter((i) => !tt[i]), W0 = (L.wrong = L.wrong || {})[k];
        kqSave(q, G);
        const sub = all.map((i) => { const x = (L.kq || {})[k + '.' + i], y = x && x.x && x.x.sub, z = W0 && Array.isArray(W0.x) && W0.x.length === N && W0.x[i]; return y ? y[0] : z || A.qt.fresh(F.qs[i]); });
        ps.qn[gi] = [N - W.length - B.length, N]; if (W.length) ps.qw[gi] = W; else delete ps.qw[gi]; if (B.length) ps.qb[gi] = B; else delete ps.qb[gi];
        if (!B.length) {
          const d = all.reduce((t, i) => { const r = A.qt.raw(F.qs[i], sub[i]); return { r: t.r + (tt[i] === 'ok' ? r.n : r.r), n: t.n + r.n }; }, { r: 0, n: 0 }), by = A.qt.partOn() ? d : { r: N - W.length, n: N }, qua = !W.length || by.r / by.n * 100 >= (A.rule('setPass') || 90);
          ps.res[gi] = qua; const p = phan(qua, by); if (p) ps.pt[gi] = p; else delete ps.pt[gi];
        }
        /* Sổ câu sai: câu sai vào sổ ngay; làm đúng lại thì sổ bớt câu đó, hết câu sai thì sang Đã xong. "Sai n lần" chỉ tăng khi chính câu này sai lại */
        if (A.mistakes && !soft && (!right || (W0 && W0.st === 'open'))) { const n0 = (W0 && W0.n) || 0; A.mistakes.record(sid, L.part, gi, F, !W.length, Object.assign({}, G, { x: { sub } }), W.length > 0, ps.pt[gi]); if (W.length) L.wrong[k].n = Math.max(1, !right && (cu === 'no' || cu === 'some') ? n0 + 1 : n0); }
      } else {
        const pq = !soft && A.qt.owns(q.kind) && q.kind !== 'passage' ? A.qt.partial(q, QX()) : null;
        ps.res[gi] = right; ['pt', 'qn', 'qw', 'qb', 'sf'].forEach((x) => { delete ps[x][gi]; }); /* theo lần làm mới nhất */
        if (pt) ps.pt[gi] = pt;
        if (soft) ps.sf[gi] = 1; else ps.qn[gi] = q.kind === 'tvideo' && pq && pq.total + (pq.skip || 0) ? [pq.right, pq.total] : [right ? 1 : 0, 1];
        if (A.mistakes && !soft) A.mistakes.record(sid, L.part, gi, F, right, G, some, pt);
        kqSave(q, G);
      }
      if (!soft) { ps.streak = right ? ps.streak + 1 : 0; ps.best = Math.max(ps.best, ps.streak); }
      const kem = !right && !laTest(part()) && !(pt && pt[0] / pt[1] * 100 >= A.rule('partialKeep') - 1e-6); /* sai hẳn, hoặc đúng dưới mốc (partialKeep) */
      store.markDay(); L.did = Date.now(); /* lúc làm bài thật, khác L.last (mở xem): Trang chủ chỉ đổi kỳ thi theo mốc này (A.lastWork) */
      /* Bài kiểm tra đầu khóa: chốt điểm lần chấm đầu của từng câu, làm lại câu sai không đẩy mốc "mức bạn đang có" lên (vòng chấm 6) */
      if (!soft && first && A.lessonIsEntry(part())) { ps.f1 = ps.f1 || {}; const z = ds ? ps.f1[gi] || [0, 0] : null; if (ds) ps.f1[gi] = [z[0] + (right ? 1 : 0), z[1] + 1]; else if (!ps.f1[gi]) ps.f1[gi] = ps.qn[gi].slice(); }
      G.pop = right && !soft; store.save(); if (!soft && q.kind !== 'tvideo') A.tieng(right ? 'ok' : pt || some ? 'some' : 'no'); /* video đã kêu ở từng câu (tvideo.js) */
      /* Cho bé ở góc phải phản ứng với tình huống đặc biệt */
      if (!soft && A.buddyEvent) {
        ps.wrongRun = right ? 0 : (ps.wrongRun || 0) + (kem ? 1 : 0);
        if (kem && ps.wrongRun >= 2) A.buddyEvent('wrongStreak');
        else if (right && ps.streak >= 5 && ps.streak % 5 === 0) A.buddyEvent('combo', { n: ps.streak });
      }
      /* Nhịp học: ghi thời gian thao tác tới lúc trả lời (trang không chấm như Flashcard, Speaking, Writing: ok = null) */
      if (A.pace) { const s = A.pace.answer(paceKey(), soft ? null : right); A.pace.after(s); }
    }
    const paceKey = () => 'l:' + sid + ':' + tvKey();
    /* Bắt đầu đo khi trang đang hiện và chưa trả lời; đã trả lời thì đồng hồ chạy tiếp để đo thời gian đọc giải thích */
    function track() {
      if (!A.pace) return; if (ttOn()) return A.pace.leave();
      if (L.part === NP || !page()) return A.pace.leave();
      const ps = PS(L.part);
      if (!G.checked) A.pace.start(paceKey(), { kd: 'l.' + page().kind, sk: part().key, e: A.pace.est.lesson(page()._o && siNow() !== dsCau(ps.qi)[0] ? Object.assign({}, page(), { text: [], audio: '' }) : page()), /* từ câu thứ hai của một bài: không tính lại giờ đọc, nghe cả bài */ rd: !!ttCau(L.part, ps.qi, siNow()) || !!(ps.redo && ps.redo.length) || !!L.redoN || !!ps.again, busy: () => G.running || (A.tv && A.tv.busy()) });
    }
    function check() {
      const q = page(); if (!q || G.checked || !canCheck(q)) return;
      G.wrote = wroteOnly(q);
      stopAll(); G.running = false; G.playing = false;
      if (QT(q.kind) && A.qt.soft(q, QX())) finish(true);
      else if (QT(q.kind)) {
        if (q.kind === 'tvideo' && L.tv) delete L.tv[tvKey()];
        const pp = q.kind === 'passage' ? null : A.qt.partial(q, QX()), all = A.qt.grade(q, QX()); finish(all, !all || !!(pp && pp.right < pp.total), A.qt.raw(q, QX()));
      }
      else if (q.kind === 'mc' || q.kind === 'theory' || q.kind === 'dialogue') finish(G.picked === q.a);
      else if (q.kind === 'order') finish(norm(G.sel.map((i) => q.bank[i]).join(' ')) === norm(q.a));
      else if (q.kind === 'match') { const n = q.pairs.length, k = q.pairs.filter((_, i) => mtOk(q, i)).length; finish(k === n, false, { r: k, n }); }
      else if (q.kind === 'type') finish(q.acc.some((a) => norm(a) === norm(G.typed)));
      else if (q.kind === 'cards') finish(true);
      else if (q.kind === 'speak') finish(true);
      else if (q.kind === 'write') { L.writing = L.writing || {}; L.writing[L.part + ':' + PS(L.part).qi] = G.text; finish(true); }
    }
    const endRedo = () => { Object.values(L.parts || {}).forEach((x) => { if (x && !(x.redo && x.redo.length)) x.rq = null; }); /* mọi phần vừa ôn, không chỉ phần cuối: còn sót thì phần đó chỉ hiện câu đã ôn */ L.redoQ = null; L.redoN = L.redoAt = L.redoT = L.redoI = 0; store.save(); };
    /* Hoạt động còn câu sai (kể cả bài nhiều câu đã đạt mốc). Hoạt động chưa làm không tính là sai */
    const wrongOf = (ps, T) => Array.from({ length: T }, (x, i) => i).filter((i) => ps.res[i] === false || (ps.qw && ps.qw[i]) || (ps.qn && ps.qn[i] && ps.res[i] != null && ((z) => z[0] < z[1])(A.qnOf(part().pages[i], ps.qn[i]))));
    /* Sang hoạt động khác: đầu thẻ câu hỏi nằm ngay dưới thanh trên cùng. Đang ở đầu trang (y) mà thẻ nằm trong nửa trên màn thì đứng yên, để mũi tên không chạy khỏi con trỏ */
    function goTop(y) {
      const c = root.querySelector('.card.quiz'), z = A.zf ? A.zf() : 1, h = root.querySelector('.l-top'), off = (h ? h.getBoundingClientRect().height : 0) + 8; if (!c) return window.scrollTo(0, 0);
      const at = scrollY + c.getBoundingClientRect().top;
      window.scrollTo(0, at < innerHeight * (y < 2 ? 0.45 : 0.3) * z ? 0 : Math.max(0, Math.round(at - off)));
    }
    const tvLeft = (ps) => part().pages.findIndex((x, i) => x.kind === 'tvideo' && ps.res[i] === undefined && A.tv && A.tv.has(x)); /* video chưa xem hết trong phần, -1 = không còn */
    /* Câu liền sau (d = 1), liền trước (d = -1) trong hoạt động đang mở; hết thì null */
    const keCau = (d) => { const ps = PS(L.part), D = ps.qi < part().pages.length ? dsCau(ps.qi) : [], k = D.indexOf(siNow()) + d; return D[k] == null ? null : D[k]; };
    /* i = hoạt động, si = câu trong hoạt động (bỏ trống: câu chưa làm đầu tiên) */
    function go(i, si) {
      stopAll(); if (A.pace) A.pace.leave(); TT = null;
      const ps = PS(L.part), T = part().pages.length;
      const cu = ps.qi; ps.qi = Math.max(0, Math.min(T, i)); ps.si = si; if (ps.qi < T) ps.si = siNow(); toTop = true; if (ps.qi === cu) { A.rl.set(rlKey(), null); A.rl.tab(rlKey(), 'q'); } else A.rl.reset(rlKey()); /* điện thoại: sang bài khác thì đọc bài trước, câu khác của cùng bài thì ở luôn thẻ câu hỏi */ sqOpen = false; if (ps.qi >= T) ps.rq = null; G = drLoad();
      if (ps.qi >= T && tvLeft(ps) < 0) ps.done = true; /* bài giảng mới bỏ qua, chưa xem hết: chưa tính là xong phần */
      const q = page();
      if (q && q.kind === 'write') { const w = (L.writing || {})[L.part + ':' + ps.qi]; G.text = typeof w === 'string' ? w : ''; }
      store.save();
    }
    /* Vào buổi từ "Học tiếp": tới đúng hoạt động đang dở. Câu vừa chấm xong thì sang câu chưa làm kế tiếp; phần đã xong thì sang phần chưa xong sau nó
       (part0 = mở thẳng một phần từ link: chỉ đi trong phần đó, phần đã xong thì vẫn xem được tổng kết) */
    function toResume() {
      if (L.part >= NP || L.redoN) return; const undone = (pi, from) => { const T = S.parts[pi].pages.length, x = PS(pi); for (let k = 0; k < T; k++) { const i = (from + k) % T; if (x.top || part0 != null ? x.res[i] == null : A.pgLeft(x, i)) return i; } return -1; };
      let ps = PS(L.part); if (ps.top || (ps.redo && ps.redo.length)) return;
      const T = part().pages.length; if (ps.qi < T) { const D = dsCau(ps.qi), con = D.filter((i) => !ttCau(L.part, ps.qi, i)); if (con.length && (ps.res[ps.qi] == null || con.length * 2 > D.length)) { if (!con.includes(siNow())) ps.si = con.find((i) => i > siNow()) != null ? con.find((i) => i > siNow()) : con[0]; return; } }
      let i = undone(L.part, Math.min(ps.qi, T) % T);
      if (i < 0 && part0 == null) { /* phần trước đã làm hết, còn câu sai thì vẫn vào phần chưa học; câu sai nằm ở nút Câu sai trên đầu. Cùng thứ tự với A.sesAt */
        for (let k = 1, pi; k < NP && (pi = (L.part + k) % NP, 1); k++) if (!PS(pi).top && (i = undone(pi, Math.min(PS(pi).qi, S.parts[pi].pages.length - 1))) >= 0) { if (!unlocked(pi)) A.openSession(sid, false); L.part = pi; ps = PS(pi); break; }
      }
      if (i >= 0) { ps.qi = i; ps.si = undefined; ps.si = siNow(); const q = page(); if (q && q.kind === 'write') { const w = (L.writing || {})[tvKey()]; G.text = typeof w === 'string' ? w : ''; } } else if (part0 == null) ps.qi = part().pages.length;
    }
    const rlKey = () => 'ls:' + sid + ':' + L.part + ':' + PS(L.part).qi; /* bài đọc: thẻ đang mở trên điện thoại giữ qua các câu cùng bài */
    function goPart(pi) {
      if (A._demoSid === sid && pi !== A._demoPi) { A.loc.hash = A.url.lesson(sid, Math.min(NP, pi)); return; } /* link câu mẫu chỉ mở phần đó (soan-noi.js) */
      stopAll(); if (A.pace) A.pace.leave(); L.part = Math.max(0, Math.min(NP, pi)); G = fresh(); ansKey = null;
      if (L.part < NP) { const ps = PS(L.part); if (ps.qi >= part().pages.length && !ps.done) { ps.qi = 0; ps.si = undefined; } G = drLoad(); }
      L.last = Date.now(); store.get().lastLesson = sid; store.save();
      toTop = true; sqOpen = false;
    }
    function toggleRec() {
      const q = page(), lim = q.lim || 30;
      if (G.running) { clearInterval(timer); timer = null; G.running = false; if (rec && rec.state === 'recording') rec.stop(); return; }
      if (G.time == null || G.time <= 0) G.time = lim;
      G.running = true; G.spoke = true;
      // Thử ghi âm (nếu trình duyệt cho phép micro); không được thì chỉ tính giờ
      if (navigator.mediaDevices && window.MediaRecorder && !rec) {
        navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
          if (!G.running) { stream.getTracks().forEach((t) => t.stop()); return; }
          const chunks = []; rec = new MediaRecorder(stream);
          rec.ondataavailable = (e) => chunks.push(e.data);
          rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); G.audioURL = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })); rec = null; draw(); };
          rec.start();
        }).catch(() => { /* không có quyền micro: vẫn tính giờ */ });
      }
      timer = setInterval(() => {
        G.time -= 1;
        const el = document.getElementById('clock');
        if (G.time <= 0) { clearInterval(timer); timer = null; G.running = false; G.time = 0; if (rec && rec.state === 'recording') rec.stop(); draw(); return; }
        if (el) { el.textContent = A.fmt(G.time); el.classList.toggle('low', G.time <= 5); }
      }, 1000);
    }

    let root, lastY = 0, fbUp = false;
    /* Điện thoại: người học cuộn lên xem lại câu thì thanh phản hồi thu còn một dòng; cuộn xuống tới cuối thẻ hoặc chạm vào thì mở lại */
    function fbFit(keep) {
      const f = root && root.querySelector('.card.quiz>.fb-bar'); if (!f) { fbUp = false; return; }
      if (!keep) { const d = scrollY - lastY; lastY = scrollY; if (d < -6) fbUp = true; }
      const c = f.parentNode.getBoundingClientRect(); if (c.bottom <= innerHeight + 4) fbUp = false;
      f.classList.toggle('mini', fbUp && PH());
    }
    const onScroll = () => fbFit(false);
    let wasPH = PH(); const onSize = () => { if (PH() !== wasPH && root && !(A.tv && A.tv.busy && A.tv.busy())) { wasPH = PH(); draw(); } };
    function draw() {
      if (!root) return;
      const y = window.scrollY;
      root.innerHTML = view();
      A.sqFit(root);
      if (A.tv) { const v = root.querySelector('[data-tv]'); if (v) A.tv.mount(v, page(), QX(), { title: { k: ((A.UI_TEXT || {}).tvTitle || 'Bài {buoi} · Phần {phan}').replace('{buoi}', S.no).replace('{phan}', L.part + 1), t: part().title || part().name }, save: () => store.save(), end: () => { if (QX().rv) { G.checked = true; G.rv = true; delete L.tv[tvKey()]; } else check(); ansKey = tvKey(); draw(); } }); else A.tv.stop(); }
      if (toTop) { toTop = false; goTop(y); lastY = scrollY; } else window.scrollTo(0, y);
      fbFit(true); A.sn.after(root);
      track();
      /* Nút Hỏi Mentor câu này vừa hiện (vd. từ màn tổng kết phần sang câu hỏi): cho tour chạy bước mới chưa xem */
      if (A.tourCheck && root.querySelector('[data-tour-at="ask-mentor"]')) A.tourCheck();
      const a = document.getElementById('ans');
      if (a && !G.checked) { a.focus({ preventScroll: true }); a.setSelectionRange(a.value.length, a.value.length); }
    }
    function view() {
      const main = L.part === NP ? selfPage() : quiz() + (part() ? helpers() : '');
      return `<div class="lesson">${topbar()}<div class="l-body">${nav()}<main class="l-main" id="main"><div class="in">${squares()}${main}</div></main></div></div>`;
    }

    return {
      title: `Bài ${S.no} - ${S.title}`,
      /* Quyền admin: mở đúng buổi/phần/hoạt động đang xem trong trình soạn */
      /* Màn cuối phần (danh hiệu cuối phần: admin › Trải nghiệm học viên › Danh hiệu › thẻ Cuối phần; mốc mở khóa: Cài đặt app); còn lại mở đúng câu trong trình soạn */
      edit: () => (L.part < NP && PS(L.part).qi >= S.parts[L.part].pages.length ? '#/danh-hieu' : '#/soan/khoa-hoc/' + CID + '/' + A.studioSi(CID, S) + (L.part < NP ? '/' + L.part + '/' + PS(L.part).qi : '')),
      full: true,
      path: () => A.url.lesson(sid, L.part),
      mount(el) { root = el; el.addEventListener('click', (e) => { const q = e.target.closest && e.target.closest('.ls-tip>summary'); if (q) try { localStorage.setItem('itts-tip', q.parentNode.open ? '0' : '1'); } catch (x) { /* bỏ qua */ } }); addEventListener('pagehide', drFlush); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onSize); while (L.part > 0 && !unlocked(L.part)) L.part--; toResume(); store.get().lastLesson = sid; if (!G.checked) G = drLoad(); store.save(); draw(); },
      unmount() { removeEventListener('pagehide', drFlush); removeEventListener('scroll', onScroll); removeEventListener('resize', onSize); drSave(); drFlush(); stopAll(); if (A.pace) A.pace.pause(); },
      onClick(b) {
        const d = b.dataset;
        if (d.sqmv) return A.sqFit(root, +d.sqmv);
        if (d.act === 'navtoggle') { navOpen = !navOpen; draw(); if (navOpen && PH()) window.scrollTo(0, 0); return; }
        if (d.act === 'sqs') { sqOpen = !sqOpen; draw(); if (sqOpen) window.scrollTo(0, 0); return; }
        if (d.act === 'fbopen') { fbUp = false; return fbFit(true); }
        if (d.act === 'gio') { if (GIO) clearInterval(GIO.t); GIO = { key: gioKey(), end: Date.now() + d.n * 60000 }; gioChay(); draw(); return; }
        if (d.act === 'gio0') { if (GIO) clearInterval(GIO.t); GIO = null; draw(); return; }
        if (d.act === 'unlockall') { const st = store.get(); st.unlockAll = !st.unlockAll; store.save(); A.toast(st.unlockAll ? 'Đã mở khóa toàn bộ bài học và phần' : 'Đã bật lại học lần lượt (gợi ý đúng từ ' + A.passPct() + '%)'); if (!st.unlockAll) { while (L.part > 0 && !unlocked(L.part)) L.part--; G = fresh(); } return draw(); }
        if (d.stghoc) { A.startGo((A.findCourse(d.stghoc) || {}).exam, d.stghoc); draw(); return; }
        if (d.stgsp) { const [g, c] = d.stgsp.split(':'); xemTd[g] = c; draw(); const x = root.querySelector(`[data-stgsp="${CSS.escape(d.stgsp)}"]`); if (x) x.focus({ preventScroll: true }); return; }
        if (d.stg) { if (d.stg === GOC.id) moNay = !moNay; else if (openStg.has(d.stg)) openStg.delete(d.stg); else openStg.add(d.stg); draw(); const x = root.querySelector(`[data-stg="${CSS.escape(d.stg)}"]`); if (x) x.focus({ preventScroll: true }); return; }
        if (d.stgs) { const [c, i] = d.stgs.split(':'), s2 = A.sessionsOf(c)[+i]; if (s2) skip(s2.id, 'Bài ' + s2.no + ' của ' + tenC(A.findCourse(c)).replace(/^Chặng/, 'chặng'), 'Bài ' + i + ' chặng đó', () => { A.loc.hash = A.url.lesson(s2.id); }); return; }
        if (d.ses) { const si = SS.findIndex((x) => x.id === d.ses); if (!A.sessionUnlocked(si, SS)) return skip(SS[si].id, 'Bài ' + SS[si].no, 'Bài ' + si, () => { openSes.add(SS[si].id); draw(); }); if (openSes.has(d.ses)) openSes.delete(d.ses); else openSes.add(d.ses); return draw(); }
        if (d.goto) { const [gs, gp] = d.goto.split(':'); const os = A.findSession(gs), si = SS.indexOf(os); if (!partOpen(os, si, +gp)) return skip(gs, 'Bài ' + os.no, A.sessionUnlocked(si, SS) ? 'phần ' + gp : 'Bài ' + si, () => { store.lesson(gs).part = +gp; store.save(); A.loc.hash = A.url.lesson(gs, +gp); }); store.lesson(gs).part = +gp; store.save(); A.loc.hash = A.url.lesson(gs, +gp); return; }
        /* Phần trong buổi đang học: mở luôn, không hỏi lại (vòng chấm 2, 22/12/2026); lời gợi ý mốc % đã ở mục lục và màn hết phần. Buổi khác thì vẫn hỏi (skip) */
        const lockedMsg = (pi) => { A.openSession(sid, false); if (d.jump) { const [p, g, i] = d.jump.split(':').map(Number); PS(p).redo = PS(p).rq = null; goPart(p); go(g, i); } else { goPart(pi); navOpen = false; } draw(); };
        if ((d.part != null || d.jump || d.act === 'redo' || d.act === 'prev') && L.redoN) endRedo();
        if (d.part != null) { if (!unlocked(+d.part)) return lockedMsg(+d.part); goPart(+d.part); navOpen = false; return draw(); }
        if (d.jump) { const [pi, gi, i] = d.jump.split(':').map(Number); if (!unlocked(pi)) return lockedMsg(pi); PS(pi).redo = PS(pi).rq = null; goPart(pi); go(gi, i); return draw(); }
        if (d.self) { const [i, v] = d.self.split(':').map(Number); L.self[i] = L.self[i] === v ? null : v; store.save(); return draw(); }
        if (L.part === NP) {
          if (d.act === 'askmentor') { A.mentorAsk({ where: `Bài ${S.no} · ${S.title || ''} · Cuối bài học`.replace(' ·  ·', ' ·'), title: A.mq.tx('selfBtn') }); return; }
          if (d.act === 'hwgo') { const x = document.getElementById('hw-box'), h = x && (x.querySelector('.hw-task') || x); if (h) h.scrollIntoView({ block: 'center' }); return; }
          if (d.act === 'finish') {
            if (!L.done) { L.done = true; store.markDay(); if (A.buddyEvent) A.buddyEvent('sessionDone'); A.toast('Hoàn thành Bài ' + S.no + '!'); } else A.toast('Đã lưu tự đánh giá');
            store.save(); draw(); { const x = root.querySelector('.ses-next'); if (x) x.scrollIntoView({ block: 'center' }); }
            /* Vừa đủ điều kiện danh hiệu (vd. xong buổi cuối khóa): màn nhận danh hiệu */
            if (A.titles && A.titles.pending()) A.titles.check(450);
            return;
          }
          return;
        }
        const q = page(), ps = PS(L.part);
        if (d.sn && SN(q)) { A.sn.click(d, SN(q)); return draw(); }
        if (d.qa && QT(q.kind)) { if (G.checked && !['pplay', 'pscript', 'arplay', 'ck'].includes(d.qa) && !(G.wrote && d.qa === 'rrec')) return; if (!A.qt.click(q, QX(), d, draw)) return; if (d.qa === 'pplay' || d.qa === 'arplay') G.playing = false; }
        else if (d.pick != null && !G.checked) G.picked = +d.pick;
        else if (d.add != null && !G.checked && !G.sel.includes(+d.add)) G.sel.push(+d.add);
        else if (d.rm != null && !G.checked) G.sel.splice(+d.rm, 1);
        else if (d.flip != null) { const i = +d.flip, up = G.up = G.up || []; if (!G.flipped.includes(i)) G.flipped.push(i); else if (up.includes(i)) up.splice(up.indexOf(i), 1); else up.push(i); /* bấm lại thì úp xuống để tự nhớ lại; vẫn tính là đã lật */ }
        else if (d.ck != null) { G.checks[+d.ck] = !G.checks[+d.ck]; }
        else if (d.m && !G.checked) {
          const side = d.m[0], i = +d.m.slice(1), cu = side === 'L' ? (G.mp[i] != null ? i : null) : Object.keys(G.mp).find((k) => G.mp[k] === i);
          if (cu != null) { delete G.mp[cu]; G.l = G.r = null; }
          else { if (side === 'L') G.l = G.l === i ? null : i; else G.r = G.r === i ? null : i; if (G.l != null && G.r != null) { G.mp[G.l] = G.r; G.l = G.r = null; } }
        }
        else if (d.act === 'sangcau') { const t = root.querySelector('[data-rltab=q]'); if (t) t.click(); return; }
        else if (d.act === 'ttu') { if (!ttOn() && !ttCan()) return; stopAll(); TT = { key: tvKey(), n: ttOn() ? TT.n + 1 : 0 }; ansKey = null; G = fresh(); toTop = true; }
        else if (d.act === 'lamlai') { if (L.ttx) delete L.ttx[tvKey()]; kqClear(tvKey()); drClear(tvKey()); ansKey = null; G = fresh(); store.save(); }
        else if (d.act === 'check') { check(); ansKey = L.part + ':' + PS(L.part).qi; if (G.checked && (q.kind === 'cards' || readOnly(q))) { ansKey = null; return this.onClick({ dataset: { act: 'next' } }); } } /* thẻ từ, bài giảng: không có gì để chấm nên một nút là sang câu kế */
        else if (d.act === 'next' && L.redoN) {
          /* Đang ôn câu sai từ Sổ câu sai: chạy lần lượt các câu, có thể qua nhiều phần */
          const c = keCau(1), nx = c == null && L.redoQ && L.redoQ.shift(); L.redoI = (L.redoI || 1) + 1;
          if (c != null) go(ps.qi, c);
          else if (nx) { L.redoAt++; goPart(nx[0]); go(nx[1]); }
          else { const n = L.redoT || L.redoN, bk = L.back; endRedo(); PS(L.part).rq = null; A.toast(n > 1 ? 'Bạn đã làm lại xong ' + n + ' câu' : 'Bạn đã làm lại xong'); /* về đúng phần đang học dở trước khi ôn, hết việc mới tới Tự đánh giá */ if (bk && bk[0] < NP) L.part = bk[0]; delete L.back; const at = A.sesAt(S); if (at < 0) goPart(NP); else { if (!unlocked(at)) A.openSession(sid, false); const p1 = PS(at), T1 = S.parts[at].pages.length, tiep = at === (bk || [])[0] && p1.qi < T1 && !A.pgLeft(p1, p1.qi); /* tiep: hoạt động vừa làm lại đã chấm rồi thì sang việc kế hay màn tổng kết, không bắt bấm Tiếp tục hai lần (vòng chấm 6) */ if (at !== (bk || [])[0]) p1.qi = 0; let qi = Math.min(p1.qi, T1 - 1); if (tiep) { qi = p1.qi + 1; while (qi < T1 && !A.pgLeft(p1, qi)) qi++; } goPart(at); go(qi); toResume(); } }
        }
        else if (d.act === 'next' && page() && page().kind === 'tvideo' && !G.checked && ps.res[ps.qi] === undefined && A.tv.has(page())) {
          /* Bỏ qua giữa bài giảng: hỏi lại, vì chưa xem hết thì chưa có kết quả */
          const tiep = A.tv.hold(); A.dialog({ title: esc(UT('tvSkipT', 'Bỏ qua bài giảng?')), art: cam('think', 72), cls: 'dlg-sm dlg-skip', html: `<p class="muted">${esc(UT('tvSkipX', 'Bạn chưa xem hết nên phần này chưa được tính. App nhớ chỗ đang xem để bạn quay lại sau.'))}</p><button type="button" class="btn b-link skip-all" data-dlg="skip">${esc(UT('tvSkipGo', 'Vẫn bỏ qua'))}</button>`, ok: esc(UT('tvSkipBack', 'Xem tiếp')) }).then((r) => { if (r === 'skip' && root && root.isConnected) { go(ps.qi + 1); draw(); } else tiep(); }); return; /* không vẽ lại, bài giảng giữ nguyên chỗ đang dừng */
        }
        else if (d.act === 'next' && !G.checked && !d.bo && !ttCau(L.part, ps.qi, siNow()) && page() && QT(page().kind) && !readOnly(page()) && !A.qt.soft(page(), QX()) && page().kind !== 'tvideo' && canCheck(page())) {
          /* Đã chọn đáp án mà bấm Bỏ qua: hỏi chấm luôn hay bỏ, câu đã chọn không mất lặng lẽ */
          A.dialog({ title: esc(A.uiTx('boQuaT')), html: `<p class="muted">${esc(A.uiTx('boQuaX'))}</p>`, ok: esc(A.uiTx('boQuaCham')), cancel: esc(A.uiTx('boQuaBo')), cancelV: 'bo', cls: 'dlg-dam' }).then((v) => { if (!v || !root || !root.isConnected) return; if (v === 'bo') this.onClick({ dataset: { act: 'next', bo: 1 } }); else { check(); ansKey = L.part + ':' + PS(L.part).qi; draw(); } }); return;
        }
        else if (d.act === 'next' && G.checked && !G.cu && !(ps.redo && ps.redo.length) && ps.qi < part().pages.length && (() => { const M = cacMan(), k = M[M.findIndex(([g, s]) => g === ps.qi && s === siNow()) + 1]; return k && ttCau(L.part, k[0], k[1]); })()) {
          /* Vừa làm bù một câu mà câu kế đã làm rồi: sang thẳng câu chưa làm tiếp theo, hết thì về màn cuối phần */
          const M = cacMan(), i = M.findIndex(([g, s]) => g === ps.qi && s === siNow()), k = M.slice(i + 1).find(([g, s]) => !ttCau(L.part, g, s)); if (k) go(k[0], k[1]); else go(part().pages.length);
        }
        else if (d.act === 'next' && ps.qi < part().pages.length && keCau(1) != null) go(ps.qi, keCau(1));
        else if (d.act === 'next') { if (ps.redo && ps.redo.length) { const n = ps.redo.find((x) => x > ps.qi); if (n == null) { ps.redo = null; go(part().pages.length); } else go(n); } else go(ps.qi + 1); }
        else if (d.act === 'redo') { const w = wrongOf(ps, part().pages.length); if (!w.length) return; ps.redo = w; ps.rq = {}; w.forEach((i) => { if (ps.qw && ps.qw[i]) ps.rq[i] = ps.qw[i].concat((ps.qb || {})[i] || []).sort((a, b) => a - b); else if (ps.qb && ps.qb[i]) ps.rq[i] = ps.qb[i].slice(); }); w.forEach((i) => drClear(L.part + ':' + i)); Object.assign(ps, { streak: 0 }); go(w[0], dsCau(w[0])[0]); }
        else if (d.act === 'prev') { const c = keCau(-1); if (c != null) go(ps.qi, c); else { const gi = Math.max(0, ps.qi - 1); go(gi, dsCau(gi).slice(-1)[0]); } }
        else if (d.act === 'restart') {
          /* Làm lại cả phần = luyện thêm (docs/10 mục 27): kết quả đang ghi nhận cất vào ps.top và vẫn dùng cho tiến độ, mở khóa (A.bestRes).
             Làm xong lượt mới, màn cuối phần hỏi dùng kết quả mới hay giữ kết quả cũ. Đang làm lại dở mà bấm lại thì ps.top giữ nguyên. */
          const U = A.UI_TEXT || {}, T = part().pages.length, n = Object.keys(ps.res).length + Object.keys(ps.qn || {}).filter((i) => ps.res[i] == null).length, hadTop = !!ps.top;
          const run = (asked) => {
            if (L.redoN) endRedo(); stopAll(); if (A.pace) A.pace.leave();
            /* Câu sai chưa có trong Sổ câu sai (dữ liệu cũ) thì ghi vào sổ trước khi bắt đầu lượt mới */
            const W = (L.wrong = L.wrong || {}); Object.keys(ps.res).forEach((gi) => { const k = L.part + ':' + gi, q = part().pages[gi]; if (ps.res[gi] === false && !W[k] && q && !['cards', 'speak', 'write'].includes(q.kind)) W[k] = { u: '', st: 'open', t: Date.now(), n: 1 }; });
            if (!hadTop && n) { ps.top = Object.assign({}, ps.res); ps.topPt = Object.assign({}, ps.pt); ps.topDone = !!ps.done; ps.topQi = ps.qi; ps.topBest = ps.best || 0; ps.topQn = Object.assign({}, ps.qn); ps.topQw = Object.assign({}, ps.qw); ps.topQb = Object.assign({}, ps.qb); ps.topSf = Object.assign({}, ps.sf); ps.rsV = 2; }
            Object.assign(ps, { qi: 0, si: undefined, res: {}, pt: {}, streak: 0, best: 0, done: false, redo: null, rq: null, qn: {}, qw: {}, qb: {}, sf: {}, again: 1 }); drClear(L.part + ':'); kqClear(L.part + ':'); G = fresh(); store.save();
            if (ps.top && !asked) A.toast(U.rsToast || 'Kết quả cũ vẫn được giữ. Làm xong, bạn chọn dùng kết quả mới hay giữ kết quả cũ.');
          };
          if (n || hadTop) {
            const t0 = A.partTally(part(), ps), f = (t) => esc(t).replace(/\{ok\}/g, t0.n ? t0.ok : t0.done).replace(/\{n\}/g, t0.n || T);
            const body = hadTop ? (U.rsBodyAgain || 'Nếu bắt đầu lại, bạn làm từ hoạt động 1. Kết quả hiện tại ({ok}/{n}) vẫn được giữ.') : (U.rsBody || 'Kết quả hiện tại ({ok}/{n}) vẫn được giữ. Làm xong, bạn chọn kết quả mới hoặc cũ.');
            A.dialog({ title: esc(U.rsTitle || 'Làm lại phần này từ đầu?'), html: `<p class="muted">${f(body)}</p>`, art: A.cam ? A.cam('think', 72) : '', ok: esc(U.rsOk || 'Làm lại từ đầu'), cancel: esc(U.rsCancel || 'Thôi, giữ nguyên') })
              .then((ok) => { if (ok) { run(true); draw(); } });
            return;
          }
          run();
        }
        else if (d.act === 'rsgo') { const m = cacMan().find(([gi, i]) => !ttCau(L.part, gi, i)); if (m) go(m[0], m[1]); }
        else if (d.act === 'rsnew' || d.act === 'rsold') {
          /* Màn cuối lượt làm lại: chọn kết quả ghi nhận */
          const U = A.UI_TEXT || {};
          if (!ps.top) return;
          if (d.act === 'rsold') {
            /* Giữ kết quả cũ: trả lại cả combo của lần cũ */
            const T = part().pages.length;
            ps.best = ps.topBest || 0;
            ps.res = ps.top; ps.pt = ps.topPt || {}; ps.qn = ps.topQn || {}; ps.qw = ps.topQw || {}; ps.qb = ps.topQb || {}; ps.sf = ps.topSf || {}; ps.rq = null; ps.done = !!ps.topDone; ps.qi = ps.done ? T : Math.min(T, ps.topQi != null ? ps.topQi : Object.keys(ps.res).length); ps.redo = null;
          }
          ['top', 'topPt', 'topQn', 'topQw', 'topQb', 'topSf', 'topDone', 'topQi', 'topBest', 'rsV', 'again'].forEach((k) => delete ps[k]); store.save();
          A.toast(d.act === 'rsold' ? (U.rsKeptOld || 'Đã giữ kết quả cũ') : (U.rsKeptNew || 'Đã dùng kết quả mới'));
        }
        else if (d.act === 'tvback') go(+d.i);
        else if (d.act === 'tvagain') { L.tv = L.tv || {}; go(ps.qi); L.tv[tvKey()] = Object.assign(A.qt.fresh(page()), { rv: true }); draw(); } /* xem lại để ôn: không ghi điểm */
        else if (d.act === 'nextpart') { if (!unlocked(L.part + 1)) return lockedMsg(L.part + 1); goPart(L.part + 1); }
        else if (d.act === 'goiy') { const k = L.part + ':' + PS(L.part).qi; gyMo[k] = (gyMo[k] || 0) + 1; }
        else if (d.act === 'toggleans') { const k = L.part + ':' + PS(L.part).qi; ansKey = ansKey === k ? null : k; }
        else if (d.act === 'script') { if (q.kind === 'dialogue') G.hideDlg = !G.hideDlg; else G.showScript = !G.showScript; }
        else if (d.act === 'play') {
          const text = q.kind === 'dialogue' ? q.lines.map((l) => l[1]).join(' ') : q.audio;
          if (G.playing) { A.tts.stop(); G.playing = false; }
          else if (A.tts.play(text, () => { G.playing = false; draw(); })) G.playing = true;
          else { G.showScript = true; G.hideDlg = false; A.toast('Trình duyệt này chưa hỗ trợ đọc to nên app đã mở lời thoại cho bạn.'); }
        }
        else if (d.act === 'rec') toggleRec();
        else if (d.act === 'askmentor') {
          /* Hỏi Mentor câu này: kèm sẵn chỗ học, đề câu, đáp án học viên đã chọn (và đáp án đúng nếu đã kiểm tra) */
          const opt = (i) => (q.opts && i != null && q.opts[i] != null ? 'ABCD'[i] + '. ' + q.opts[i] : '');
          const mine = A.qt && A.qt.owns(q.kind) ? (G.checked ? A.qt.userText(q, G.x) : '') : q.opts ? opt(G.picked) : q.kind === 'type' ? G.typed : q.kind === 'order' && q.bank ? G.sel.map((i) => q.bank[i]).join(' ') : '';
          A.mentorAsk({ where: `Bài ${S.no} · Phần ${L.part + 1} (${part().name}) · ${choCau()}`, part: q.audio ? 'listen' : part().name, q: [q.p || q.instr || '', q.s || q.ctx || ''].filter(Boolean).join(' · '), mine: String(mine || '').trim(), right: G.checked && q.opts && q.a != null ? opt(q.a) : '', opts: q.opts, key: q.opts && typeof q.a === 'number' ? opt(q.a) : A.qt && A.qt.owns(q.kind) ? A.qt.answerText(q) : '' });
          return;
        }
        else return;
        drSave(); draw(); if (d.qa && page() === q) A.qt.refocus(root, d);
      },
      onInput(e) {
        const t = e.target;
        if (t.id === 'sn-t' && SN(page())) { A.sn.input(t, SN(page())); return updateCheck(); }
        if (t.dataset && t.dataset.qin != null) { if (!G.checked && page() && QT(page().kind)) { A.qt.input(page(), QX(), t); if (page().kind === 'mw') { L.writing = L.writing || {}; L.writing[tvKey()] = QX().vals.slice(); clearTimeout(A._wDraftT); A._wDraftT = setTimeout(() => store.save(), 400); } drSave(); updateCheck(); } return; }
        if (t.id === 'ans') { G.typed = t.value; drSave(); updateCheck(); }
        if (t.id === 'essay') {
          G.text = t.value; const n = A.words(G.text), q = page(), wc = document.getElementById('wc');
          /* Tự lưu nháp bài viết: rời trang hay tải lại vẫn còn */
          L.writing = L.writing || {}; L.writing[L.part + ':' + PS(L.part).qi] = G.text; clearTimeout(A._wDraftT); A._wDraftT = setTimeout(() => store.save(), 400);
          if (wc) { wc.textContent = n + ' từ'; wc.classList.toggle('ok', n >= q.min); }
          updateCheck();
        }
      },
      onKey(e) { if (e.target.id === 'ans' && e.key === 'Enter') { check(); draw(); } }
    };
    function updateCheck() {
          const k = root && root.querySelector('[data-act=check]'); if (!k) return;
      const can = canCheck(page()); k.disabled = !can; k.className = 'btn f-cham ' + (can ? 'b-g' : 'b-x'); const t = root.querySelector('.f-thieu'); if (t) t.textContent = conThieu(page()); k.textContent = checkLabel(page());
    }
  };
})(window.App);
