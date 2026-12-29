/* Đề OLMS → đề Thi thử của app (đề Luyện tập được trích từ đây lúc app chạy: src/js/de-luyen.js).
   node scripts/olms/de.js <thư mục tai-de.sh đã tải về, chứa de/>        kiểm rồi ghi src/js/data/mock-olms-vstep.js, mock-olms-aptis.js
   thêm --xem: chỉ kiểm, không ghi.
   Mỗi đề thi thử OLMS (vstep_periodic_tests, aptis_periodic_tests) là 4 đề kỹ năng (vstep_tests, aptis_tests).
   File nghe, ảnh chỉ ghi tên ngắn "~/<tên file>"; địa chỉ gốc là chữ deGoc trong settings.js (A.tep ở util.js), chuyển kho file chỉ đổi một chỗ đó.
   Giữ nguyên thứ tự đáp án A, B, C, D của OLMS (T.fixed) vì lời giải nhắc tới chữ cái.
   APTIS Đọc Part 4 (ghép tiêu đề): OLMS chưa có đoạn văn, cũng chưa có Core: cả hai lấy từ đề Word của trung tâm (bo-sung.js, aptis-bo-sung.json). OLMS bổ sung (part có passageContent, passage hoặc content có vstepReading kèm) thì dùng bản OLMS. Đề nào hai nơi đều không có thì bỏ phần đó, giờ làm giảm theo. */
const fs = require('fs'), path = require('path');
const goc = process.argv[2], XEM = process.argv.includes('--xem'), RA = path.join(__dirname, '../../src/js/data');
if (!goc || !fs.existsSync(path.join(goc, 'de'))) { console.error('Dùng: node scripts/olms/de.js <thư mục chứa de/> [--xem]'); process.exit(2); }
const doc = (k) => fs.readdirSync(path.join(goc, 'de', k)).filter((f) => /\.json$/.test(f)).flatMap((f) => JSON.parse(fs.readFileSync(path.join(goc, 'de', k, f), 'utf8')).docs);

const loi = [], nhac = {}; /* loi: sai hẳn, không ghi file; nhac: đếm chỗ thiếu mà đề vẫn dùng được */
const L = (o, x) => loi.push(o + ': ' + x), N = (k, o) => { (nhac[k] = nhac[k] || []).push(o); };
/* Chữ đậm viết bằng ký hiệu toán (𝗣𝗲𝗿𝘀𝗼𝗻 𝗔) đổi về chữ thường để máy đọc màn hình và tìm kiếm hiểu được */
const T = (s) => String(s == null ? '' : s).replace(/[\u{1D400}-\u{1D7FF}]+/gu, (m) => m.normalize('NFKC')).replace(/\u00a0/g, ' ').replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
const cut = (t) => T(t).replace(/^[A-H][.)]\s*/, ''), bo = (t) => T(t).replace(/^\d+[.)]\s*/, '');
const tep = (v, o) => { if (!v || !v.filename) { L(o, 'thiếu file nghe hoặc ảnh'); return ''; } return '~/' + v.filename; };
const crit = (q) => (q.selfCheckCriteria || []).map((x) => T(x.text)).filter(Boolean);
/* Câu trích trong lời giải: đoạn chữ sẽ được tô trong lời thoại, bài đọc */
const trich = (s, van) => { const m = /“([^”]+)”/.exec(T(s)) || [0, T(s)], w = String(van || '').toLowerCase(); return (m[1] || '').split(/\s*(?:…|\.\.\.)\s*/).map((x) => x.replace(/[.,;]$/, '').trim()).filter((x) => x.length > 3 && w.includes(x.toLowerCase())).sort((a, b) => b.length - a.length)[0] || ''; };
const nCau = (o, x, n) => { if (x !== n) L(o, `có ${x} câu, đúng phải là ${n}`); };
function chon(q, o, n) {
  const A = q.answer || [], opts = A.map((x) => cut(x.answer)), dung = A.map((x, i) => (x.correctAnswer ? i : -1)).filter((i) => i >= 0);
  if (opts.length !== n) L(o, `có ${opts.length} phương án, đúng phải là ${n}`);
  if (dung.length !== 1) L(o, `có ${dung.length} đáp án đúng`);
  if (new Set(opts).size !== opts.length || opts.some((x) => !x)) L(o, 'phương án trống hoặc trùng');
  return khop(opts, dung[0], T(q.explanation), o);
}
function chonDoc(q, o, n) {
  const opts = ['A', 'B', 'C', 'D'].map((k) => T(q['option' + k])).filter((x) => x && !/^[—–-]$/.test(x)).map(cut), a = 'ABCD'.indexOf(T(q.correctOption));
  if (opts.length !== n) L(o, `có ${opts.length} phương án, đúng phải là ${n}`);
  if (a < 0 || a >= opts.length) L(o, 'đáp án đúng nằm ngoài các phương án');
  if (new Set(opts).size !== opts.length) L(o, 'phương án trùng');
  return khop(opts, a, T(q.explanation), o);
}
/* Lời giải mở đầu "B: ..." hoặc có đúng một "→ B" mà khác đáp án: một trong hai bị nhập nhầm */
function khop(opts, a, ex, o) {
  if (!ex) N('câu chưa có lời giải', o);
  const m = /^([A-D])\s*[:.]/.exec(ex), c = m ? m[1] : null;
  if (c && 'ABCD'.indexOf(c) !== a) L(o, `lời giải nói ${c}, đáp án là ${'ABCD'[a]}`);
  return { opts, a, ex };
}
const doan = (s) => T(s).split(/\n\s*\n|\n(?=\[\d+\]\s)/).map((x) => x.replace(/^\[\d+\]\s*/, '').trim()).filter(Boolean);
const phan = (t, k, i, o) => { const p = (t[k] || [])[i]; if (!p) { L(o, 'thiếu phần ' + (i + 1)); return { content: [] }; } return p; };

const Y_CHINH = /mainly (about|discuss)|main (idea|point|topic|purpose|aim)|best title|passage as a whole|whole passage|purpose of the passage|summar/i;

/* ---------- VSTEP ---------- */
function vstep(no, B) {
  const so = String(no).padStart(2, '0'), o = 'VSTEP ' + so, T0 = { id: 'mock-olms-v' + so, course: 'vstep-b1', exam: 'VSTEP', src: 'olms', fixed: 1, no, title: 'Đề thi thử VSTEP ' + so, theme: '' };
  const nghe = (b, n, od) => { const s = T(b.transcript); if (!s) N('đoạn nghe chưa có lời thoại', od); const qs = (b.questions || []).map((q, i) => { const oq = od + ' câu ' + (i + 1), x = chon(q, oq, 4); return [bo(q.question), x.opts, x.a, x.ex, trich(q.answerLocation, s)]; }); nCau(od, qs.length, n); return { title: '', audio: tep(b.audio, od), script: s, qs }; };
  const P1 = phan(B.listening, 'listening', 0, o + ' Nghe').content.flatMap((b) => b.questions || []); nCau(o + ' Nghe P1', P1.length, 8);
  const P = [1, 2].map((i) => phan(B.listening, 'listening', i, o + ' Nghe').content.map((b, j) => Object.assign(nghe(b, i + 3, `${o} Nghe P${i + 1}.${j + 1}`), { title: (i === 1 ? 'Conversation ' : 'Talk ') + (j + 1) })));
  P.forEach((x, i) => { if (x.length !== 3) L(o + ' Nghe P' + (i + 2), `có ${x.length} đoạn, đúng phải là 3`); });
  T0.L = { p1: P1.map((q, i) => { const od = `${o} Nghe P1 câu ${i + 1}`, x = chon(q, od, 4), s = T(q.transcript) || (/“([^”]+)”/.exec(T(q.answerLocation)) || [])[0] || ''; return [tep(q.audio, od), bo(q.question), x.opts, x.a, x.ex, T(q.transcript) || '', T(q.transcript) ? '' : s]; }), p2: P[0], p3: P[1] };
  T0.R = [0, 1, 2, 3].map((i) => { const od = `${o} Đọc bài ${i + 1}`, b = phan(B.reading, 'reading', i, od).content[0] || {}, text = doan(b.passageContent), van = text.join('\n'); if (text.length < 3) L(od, `chỉ có ${text.length} đoạn`);
    const qs = (b.questions || []).map((q, j) => { const x = chonDoc(q, `${od} câu ${j + 1}`, 4), h = T(q.highlightText), d = +q.highlightParagraph || 0; if (d > text.length) L(`${od} câu ${j + 1}`, `chỉ tới đoạn ${d} nhưng bài có ${text.length} đoạn`); return [bo(q.question), x.opts, x.a, x.ex, Y_CHINH.test(q.question) ? 0 /* hỏi cả bài: không chỉ vào một đoạn */ : d || '', h.length > 3 && van.includes(h) ? h : '']; }); nCau(od, qs.length, 10); return { title: T(b.passageTitle), text, qs }; });
  /* Đáp án sai trong kho đề OLMS (chuyên gia VSTEP soát 22/12/2026): bài nói rõ "it would be wrong to exaggerate". OLMS sửa rồi thì điều kiện này tự hết khớp */
  { const q = no === 8 && T0.R[1].qs[9]; if (q && q[2] === 1 && /Balanced/.test(q[1][0])) { q[2] = 0; q[3] = q[3].replace(/\bB\b(?=[^B]*$)/, 'A'); } }
  T0.W = [0, 1].map((i) => { const od = `${o} Viết ${i + 1}`, q = (phan(B.writing, 'writing', i, od).content[0] || { questions: [] }).questions[0] || {}, min = i ? 250 : 120, s = T(q.sampleAnswer); if (!T(q.prompt)) L(od, 'đề trống'); if (s.split(/\s+/).length < min * 0.9) N('bài mẫu Viết ngắn hơn đề yêu cầu', od);
    return { task: 'Task ' + (i + 1), min, mins: i ? 40 : 20, prompt: T(q.prompt), checks: crit(q), sample: s }; });
  const S = [0, 1, 2].map((i) => (phan(B.speaking, 'speaking', i, o + ' Nói ' + (i + 1)).content[0] || { questions: [] }).questions); [6, 1, 4].forEach((n, i) => nCau(o + ' Nói ' + (i + 1), S[i].length, n));
  const y = (q) => (q.outlineSuggestions || []).map((x) => T(x.text)).filter(Boolean), noi = (q) => T(q).replace(/^(Situation|Topic|Follow-up \d+)\s*[:.]\s*/i, '');
  const cd = (q) => { const m = /^Topic \d+ · ([^\n]+)\n(?:[^\n]+\n)?\s*(?:\d+\.\s*)?([\s\S]+)$/.exec(T(q)); return m ? [m[1], m[2]] : ['', T(q)]; };
  T0.S = S[0].map((q) => { const [c, h] = cd(q.question); return { part: 'Part 1 · Giao tiếp xã hội' + (c ? ' · ' + c : ''), q: h, prep: 0, lim: q.speakSeconds || 30, sample: T(q.sampleAnswer) }; })
    .concat(S[1].map((q) => ({ part: 'Part 2 · Thảo luận giải pháp', q: noi(q.question), prep: 60, lim: q.speakSeconds || 180, options: y(q), sample: T(q.sampleAnswer) })))
    .concat(S[2].slice(0, 1).map((q) => ({ part: 'Part 3 · Phát triển chủ đề', q: noi(q.question), prep: 60, lim: q.speakSeconds || 180, mind: y(q), sample: T(q.sampleAnswer) })))
    .concat(S[2].slice(1).map((q) => ({ part: 'Part 3 · Câu hỏi mở rộng', q: noi(q.question), prep: 0, lim: q.speakSeconds || 30, sample: T(q.sampleAnswer) })));
  T0.S.forEach((s, i) => { if (!s.q || (s.options && s.options.length !== 3)) L(`${o} Nói câu ${i + 1}`, 'thiếu câu hỏi hoặc không đủ 3 giải pháp'); if (!s.sample) N('câu Nói chưa có bài mẫu', `${o} câu ${i + 1}`); });
  T0.theme = [...new Set(T0.R.map((x) => x.title))].slice(0, 2).join(', ');
  return T0;
}

/* ---------- APTIS ---------- */
const thieuP4 = [], { ghep, KHO: BO_SUNG } = require('./bo-sung.js');
function aptis(no, B) {
  const so = String(no).padStart(2, '0'), o = 'APTIS ' + so, D = 'Reading|Listening|Writing|Speaking'.split('|');
  const p = (k, i) => phan(B[k], k, i, `${o} ${k}`), note = (x) => T(x.description).replace(/ The first one \(0\).*$/, ''), ds = (Q) => Q.map((q, i) => `${i + 1}. ${q}`).join('\n');
  /* Đọc */
  const r1 = p('reading', 0), b1 = r1.content[0] || {}, r2 = p('reading', 1), b2 = r2.content[0] || {}, r3 = p('reading', 2), b3 = r3.content[0] || {}, r4 = p('reading', 3), b4 = r4.content.find((x) => x.blockType === 'matchingHeading') || {};
  const q1 = (b1.questions || []).map((q, i) => { const x = chonDoc(q, `${o} Đọc P1 câu ${i + 1}`, 3); return [x.opts, x.a, x.ex]; }); nCau(o + ' Đọc P1', q1.length, 5);
  const t1 = T(b1.passageContent).replace(/\((\d+)\)\s*_+/g, '($1) ___').replace(/\(0\) /, ''); if ((t1.match(/\(\d+\) ___/g) || []).length !== 5) L(o + ' Đọc P1', 'số chỗ trống trong bài khác 5');
  const q2 = (b2.questions || []).map((q, i) => { const od = `${o} Đọc P2.${i + 1}`, m = /^Questions [\d–-]+\.\s*([\s\S]+?)\.?\s+Put the sentences in the right order\.\s*First sentence \(example\):\s*([\s\S]+)$/.exec(T(q.question)); if (!m) L(od, 'không tách được tên đoạn và câu đầu'); const items = (q.sentences || []).map((x) => T(x.text)); nCau(od, items.length, 5); if (new Set(items).size !== items.length) L(od, 'có hai câu giống nhau');
    return { kind: 'seq', p: m ? m[1] : '', first: m ? m[2] : '', items, ex: T(q.explanation) }; }); if (q2.length !== 2) L(o + ' Đọc P2', `có ${q2.length} đoạn, đúng phải là 2`);
  const text3 = T(b3.passageContent).split(/\n\s*\n/).map((x) => x.replace(/^Person ([A-D])\n/, 'Person $1: ').replace(/\n/g, ' ').trim()).filter(Boolean); if (text3.length !== 4 || !text3.every((x, i) => x.startsWith('Person ' + 'ABCD'[i]))) L(o + ' Đọc P3', 'không đủ bốn người A, B, C, D');
  const van3 = text3.join('\n'), q3 = (b3.questions || []).map((q, i) => { const x = chonDoc(q, `${o} Đọc P3 câu ${i + 1}`, 4), h = T(q.highlightText).replace(/\n/g, ' '); return [bo(q.question), x.opts, x.a, x.ex, x.a + 1, van3.includes(h) ? h : '']; }); nCau(o + ' Đọc P3', q3.length, 7);
  const R = [{ type: 'cloze', title: 'Part 1', note: note(r1), text: t1, qs: q1 }, { type: 'qt', title: 'Part 2', note: note(r2), qs: q2 }, { type: 'mcq', title: 'Part 3', note: note(r3), head: T(b3.passageTitle), text: text3, qs: q3 }];
  const bai4 = doan(r4.passageContent || (r4.passage && r4.passage.passageContent) || b4.passageContent || (r4.content.find((x) => x.passageContent) || {}).passageContent || '');
  const H = (b4.options || []).map((x) => T(x.label)), I = (b4.questions || []).map((q, i) => { const a = (b4.options || []).findIndex((x) => x.value === q.correctAnswer); if (a < 0) L(`${o} Đọc P4 câu ${i + 1}`, 'đáp án không có trong danh sách tiêu đề'); return [T(q.question), a]; }); nCau(o + ' Đọc P4', I.length, 7); if (H.length !== 8 || new Set(I.map((x) => x[1])).size !== I.length) L(o + ' Đọc P4', 'danh sách tiêu đề khác 8 hoặc hai đoạn trùng đáp án');
  if (bai4.length >= 7) R.push({ type: 'qt', title: 'Part 4', note: note(r4), text: bai4, qs: [{ kind: 'lm', p: 'Choose a heading for each paragraph.', list: H, items: I, ex: ds((b4.questions || []).map((q) => T(q.explanation))) }] }); else if (!BO_SUNG[so]) thieuP4.push(`APTIS - READING - ${so}`);
  /* Nghe */
  const l1 = p('listening', 0), l2 = p('listening', 1), l3 = p('listening', 2), l4 = p('listening', 3);
  const i1 = l1.content.flatMap((b) => b.questions || []).map((q, i) => { const od = `${o} Nghe P1 câu ${i + 1}`, x = chon(q, od, 3), [ex, s] = x.ex.split(/\n+Lời nghe:\s*\n?/); if (!s) N('đoạn nghe chưa có lời thoại', od); return { audio: tep(q.audio, od), script: s || '', q: bo(q.question).replace(/_{3,}/g, '____'), opts: x.opts, a: x.a, ex }; }); nCau(o + ' Nghe P1', i1.length, 13);
  const m2 = l2.content[0] || {}, h2 = (m2.options || []).map((x) => T(x.label)), it2 = (m2.questions || []).map((q, i) => { const a = (m2.options || []).findIndex((x) => x.value === q.correctAnswer); if (a < 0) L(`${o} Nghe P2 câu ${i + 1}`, 'đáp án không có trong danh sách'); return [bo(q.question), a]; }); nCau(o + ' Nghe P2', it2.length, 4); if (h2.length !== 6) L(o + ' Nghe P2', `danh sách có ${h2.length} ý, đúng phải là 6`);
  const chung = (b, n, od, ten, nt) => { const s = T(b.transcript), qs = (b.questions || []).map((q, i) => { const x = chon(q, `${od} câu ${i + 1}`, 3); return [bo(q.question), x.opts, x.a, x.ex]; }); nCau(od, qs.length, n); if (!s) N('đoạn nghe chưa có lời thoại', od); return { type: 'mcq1', title: ten, note: nt, audio: tep(b.audio, od), script: s, qs }; };
  const LS = [{ type: 'mcq', title: 'Part 1', note: note(l1).replace(/^Questions [\d–-]+\.\s*/, ''), items: i1 }, { type: 'qt', title: 'Part 2', note: note(l2), audio: tep(l2.audio, o + ' Nghe P2'), script: T(l2.transcript), qs: [{ kind: 'lm', p: '', list: h2, items: it2, ex: ds((m2.questions || []).map((q) => T(q.explanation))) }] }, chung(l3.content[0] || {}, 4, o + ' Nghe P3', 'Part 3', note(l3))]
    .concat(l4.content.map((b, i) => chung(b, 2, `${o} Nghe P4.${i + 1}`, 'Part 4 · ' + (i + 1), T(b.title)))); if (l4.content.length !== 2) L(o + ' Nghe P4', `có ${l4.content.length} đoạn, đúng phải là 2`);
  /* Viết: mỗi phần một câu "Viết nhiều ô", dùng y nguyên ở Luyện tập */
  const w = [0, 1, 2, 3].map((i) => p('writing', i)), wb = w.map((x) => x.content[0] || {}), w2 = (wb[1].questions || [])[0] || {}, w4 = (wb[3].questions || [])[0] || {};
  const mw = (x, sit, boxes, checks) => { if (!boxes.length || boxes.some((b) => !b[1] || !b[4])) L(`${o} Viết ${x}`, 'ô viết thiếu câu hỏi hoặc bài mẫu'); return { type: 'qt', title: 'Part ' + x, note: note(w[x - 1]), qs: [{ kind: 'mw', p: '', ...(sit ? { sit } : {}), boxes, checks }] }; };
  const [thu, ...de4] = T(w4.situation).split(/\n+(?=Email [12]:)/), deE = (n) => T((de4[n] || '').replace(/^Email [12]:\s*/, ''));
  if (de4.length !== 2) L(o + ' Viết 4', 'không tách được đề của hai email');
  const W = [mw(1, '', (wb[0].questions || []).map((q) => ['', T(q.question), 1, +wb[0].maxWords || 5, T(q.sampleAnswer)]), crit(wb[0])), mw(2, '', [['', T(w2.prompt), +w2.minWords || 20, +w2.maxWords || 30, T(w2.sampleAnswer)]], crit(w2)), mw(3, T(wb[2].prompt), (wb[2].questions || []).map((q) => [T(q.senderName).replace(/:?$/, ':'), T(q.question), +wb[2].minWords || 30, +wb[2].maxWords || 40, T(q.sampleAnswer)]), crit(wb[2])),
    mw(4, thu, [['Email 1.', deE(0), +w4.email1MinWords || 40, +w4.email1MaxWords || 50, T(w4.sampleEmail1)], ['Email 2.', deE(1), +w4.email2MinWords || 120, +w4.email2MaxWords || 150, T(w4.sampleEmail2)]], crit(w4))]; nCau(o + ' Viết 1', W[0].qs[0].boxes.length, 5); nCau(o + ' Viết 3', W[2].qs[0].boxes.length, 3);
  /* Nói */
  const s = [0, 1, 2, 3].map((i) => p('speaking', i).content.flatMap((b) => b.questions || [])); [3, 3, 3, 1].forEach((n, i) => nCau(`${o} Nói ${i + 1}`, s[i].length, n));
  const anh = (i) => tep((s[i].find((q) => q.image) || {}).image, `${o} Nói ${i + 1}`), sn = (i) => note(p('speaking', i));
  const pic = (i) => ({ type: 'qt', title: 'Part ' + (i + 1), note: sn(i), qs: s[i].map((q, j) => ({ kind: 'pic', p: 'Question ' + (j + 1), q: T(q.instruction || q.question), pics: [anh(i)], prep: 0, lim: q.speakSeconds || 45, sample: T(q.sampleAnswer), checks: crit(q) })) });
  const q4 = s[3][0] || {}, S = [{ type: 'speak', title: 'Part 1', note: sn(0), items: s[0].map((q) => ({ q: T(q.question), prep: 0, lim: q.speakSeconds || 30, sample: T(q.sampleAnswer) })) }, pic(1), pic(2), { type: 'speak', title: 'Part 4', note: sn(3), items: [{ q: T(q4.instruction || q4.question).replace(/\s+(?=[23]\. )/g, '\n'), img: anh(3), prep: q4.prepSeconds || 60, lim: q4.speakSeconds || 120, sample: T(q4.sampleAnswer) }] }];
  return ghep({ id: 'mock-olms-a' + so, exam: 'APTIS', course: 'aptis-b1', src: 'olms', fixed: 1, no, title: 'Đề thi thử APTIS ' + so, theme: '', secs: [{ k: 'reading', mins: R.length > 3 ? 35 : 25, parts: R, ...(R.length > 3 ? {} : { thieu: 'Part 4' }) }, { k: 'listening', mins: 40, plays: 2, parts: LS }, { k: 'writing', mins: 50, parts: W }, { k: 'speaking', mins: 12, parts: S }] });
}

/* ---------- Ghép đề, kiểm, ghi ---------- */
const RA_FILE = [];
[['vstep', vstep], ['aptis', aptis]].forEach(([k, f]) => {
  const kho = Object.fromEntries(doc(k + '_tests').map((t) => [t.id, t])), dung = new Set();
  const ds = doc(k + '_periodic_tests').map((m) => {
    const no = +(/(\d+)\s*$/.exec(m.title) || [])[1], B = {}, o = `${k} ${m.title}`; if (!no) L(o, 'tên đề không có số');
    (m.tests || []).forEach((x) => { const t = kho[x.id || x]; if (!t) return L(o, 'có đề kỹ năng không nằm trong kho'); dung.add(t.id); if (B[t.type]) L(o, 'hai đề cùng kỹ năng ' + t.type); B[t.type] = t; });
    ['listening', 'reading', 'writing', 'speaking'].forEach((s) => { if (!B[s]) { L(o, 'thiếu đề ' + s); B[s] = {}; } });
    return f(no, B);
  }).sort((a, b) => a.no - b.no);
  if (new Set(ds.map((x) => x.id)).size !== ds.length) L(k, 'hai đề thi thử cùng số');
  const thua = Object.values(kho).filter((t) => !dung.has(t.id)); if (thua.length) N('đề kỹ năng chưa nằm trong đề thi thử nào', thua.map((t) => t.name).join(', '));
  /* Chữ cái đáp án rải đều: một chữ chiếm trên 40% (4 phương án) hoặc 50% (3 phương án) là đề nhập lệch */
  const dem = {}; const di = (x) => { if (Array.isArray(x)) { if (x.length >= 3 && Array.isArray(x[1]) && Number.isInteger(x[2]) && typeof x[0] === 'string') { const g = (dem[x[1].length] = dem[x[1].length] || [0, 0, 0, 0]); g[x[2]]++; } x.forEach(di); } else if (x && typeof x === 'object') Object.values(x).forEach(di); };
  di(ds); Object.entries(dem).forEach(([n, g]) => { const t = g.reduce((a, b) => a + b, 0); console.log(`${k}: ${t} câu ${n} phương án, đáp án A/B/C/D: ${g.join(' / ')}`); if (Math.max(...g) / t > (n > 3 ? 0.4 : 0.5)) N('chữ cái đáp án rải lệch', `${k} ${n} phương án`); });
  RA_FILE.push([k, ds]);
});
RA_FILE.filter(([k]) => /APTIS/i.test(k)).forEach(([, ds]) => ds.forEach((d) => { if (!d.secs.some((x) => x.k === 'core')) N('APTIS chưa có Core (thêm vào aptis-bo-sung.json)', d.id); }));
thieuP4.forEach((x) => N('APTIS Đọc Part 4 chưa có đoạn văn (phần này tạm ẩn)', x));
Object.entries(nhac).forEach(([k, v]) => console.log(`Nhắc: ${k}: ${v.length}${v.length > 3 ? ' chỗ, vd ' + v.slice(0, 3).join('; ') : ' · ' + v.join('; ').slice(0, 300)}`));
/* So với file đang dùng: đề nào mới, đề nào đổi. Thấy ít đề hơn lần trước thì coi như tài khoản đọc thiếu, không ghi (OLMS bỏ đề thật thì chạy với BOT_DE=1) */
const doiDe = [], GHI = RA_FILE.map(([k, ds]) => {
  const f = path.join(RA, `mock-olms-${k}.js`), w = { App: {} }; if (fs.existsSync(f)) new Function('window', fs.readFileSync(f, 'utf8'))(w);
  const cu = Object.fromEntries((w.App.MOCKS || []).map((x) => [x.id, JSON.stringify(x)]));
  if (ds.length < Object.keys(cu).length && !process.env.BOT_DE) L(k, `chỉ thấy ${ds.length} đề, app đang có ${Object.keys(cu).length} đề`);
  /* Lời giải trên OLMS nhiều câu chỉ có “C đúng.” kèm câu trích (đã tách sang ev): bỏ, màn chấm đã ghi đáp án rồi */
  const bo1 = (x) => (typeof x === 'string' ? (/^[A-H]( là)? đúng\.?$/.test(x.trim()) ? '' : x) : Array.isArray(x) ? x.map(bo1) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, bo1(v)])) : x);
  ds.forEach((x, i) => { ds[i] = bo1(x); });
  ds.forEach((x) => { if (!cu[x.id]) doiDe.push('thêm ' + x.title); else if (cu[x.id] !== JSON.stringify(x)) doiDe.push('cập nhật ' + x.title); });
  return [f, `/* FILE SINH RA từ OLMS (scripts/olms/de.js), không sửa tay: ${ds.length} đề thi thử ${k.toUpperCase()}. Sửa đề trên OLMS, máy kéo lại mỗi sáng. */\n(function (A) {\n  A.MOCKS = A.MOCKS || [];\n  A.MOCKS.push(\n${ds.map((x) => '    ' + JSON.stringify(x)).join(',\n')}\n  );\n})(window.App);\n`];
});
const iB = process.argv.indexOf('--bao'), gon = (V) => V.slice(0, 12).join('; ') + (V.length > 12 ? `; và ${V.length - 12} chỗ nữa` : '');
if (iB > 0) fs.writeFileSync(process.argv[iB + 1], ['', '**Đề thi thử, Luyện tập:** ' + (loi.length ? `có ${loi.length} chỗ sai trên OLMS, app giữ đề cũ: ${gon(loi)}` : doiDe.length ? gon(doiDe) : 'không có gì mới.'), ...Object.entries(nhac).map(([k, v]) => `- ${k}: ${v.length} chỗ`), ''].join('\n'));
if (loi.length) { console.error(`${loi.length} lỗi, không ghi file:\n  ` + loi.slice(0, 40).join('\n  ')); process.exit(1); }
if (!XEM) GHI.forEach(([f, s]) => fs.writeFileSync(f, s));
console.log('SO_DOI=' + doiDe.length);
