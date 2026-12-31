#!/usr/bin/env node
/* Chuyển bài học OLMS (đã tải bằng tai-ve.sh) sang dữ liệu buổi học của app.
   node scripts/olms/chuyen.js <thư mục đã tải> [--xuat <file .json>]     không có --xuat: chỉ thống kê. Đưa vào app: cap-nhat.js
   - Mỗi bài online của OLMS = một phần của buổi; mỗi khối bài tập = một hoạt động (khối nhiều câu = "Bài đọc / nghe" có câu con).
   - Tên buổi, mục tiêu, bảng Tự đánh giá giữ theo app (cùng lộ trình), chỉ thay nội dung.
   - Xếp buổi theo danh mục khóa của OLMS (KHOA); khóa nào OLMS chưa nhập thì không đụng tới.
   Quy tắc xếp bài vào buổi: docs/06, mục "Nội dung lấy từ OLMS". */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { la } = require('./khung.js'), root = path.join(__dirname, '../..'), DIR = process.argv[2];
const HOST = process.env.OLMS_URL || 'https://olms.ieltsthetutors.edu.vn';
const read = (d) => fs.readdirSync(path.join(DIR, d)).flatMap((f) => JSON.parse(fs.readFileSync(path.join(DIR, d, f), 'utf8')).docs);
const MEDIA = {}; read('media').forEach((m) => { MEDIA[m.id] = HOST + encodeURI(decodeURI(m.url)); });
const media = (v) => (!v ? '' : typeof v === 'object' ? HOST + encodeURI(decodeURI(v.url || '')) : MEDIA[v] || '');
const warn = {}; const W = (k, x) => { (warn[k] = warn[k] || []).push(x); };
const T = (s) => String(s == null ? '' : s).replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').trim();
const norm = (s) => T(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.?!,;:"“”]/g, '');
const words = (s) => T(s).split(/\s+/).filter(Boolean).length;

/* ---------- Bài giảng: Lexical → đoạn chữ có đánh dấu nhẹ (## tiêu đề, - gạch đầu dòng, | bảng |, **đậm**) ---------- */
/* Chữ tô màu trên OLMS (đỏ = chỗ sai, xanh = chỗ đúng) ghi riêng thành mau = [[chữ đứng trước, chữ có màu, chữ đứng sau, dấu]]; sua.js gắn dấu {-sai-} {+đúng+} sau khi mọi luật sửa chữ đã chạy xong */
const MAU = { 'd0021b': '-', '7ed321': '+', '1e8e3e': '+', '000000': '' };
const mauCua = (n) => { const m = /color:\s*#([0-9a-f]{6})/i.exec(n.style || ''); if (!m) return ''; if (!(m[1].toLowerCase() in MAU)) W('màu chữ lạ, chưa có trong MAU (chuyen.js)', '#' + m[1] + ' · ' + T(n.text).slice(0, 60)); return MAU[m[1].toLowerCase()] || ''; };
function lex(content) {
  let e = content && (content.editor || (content.root && content));
  if (typeof e === 'string') { try { e = JSON.parse(e); } catch (x) { e = null; } }
  const out = [];
  const inl = (n) => (n.type === 'text' ? (n.format & 1 && T(n.text) ? n.text.replace(/^(\s*)([\s\S]*?)(\s*)$/, '$1**$2**$3') : n.text) : n.type === 'linebreak' ? '\n' : (n.children || []).map(inl).join(''));
  const mau = [], doMau = (n) => { const K = []; const di = (x) => { if (x.type === 'text') K.push([x.text || '', mauCua(x)]); else if (x.type === 'linebreak') K.push(['\n', '']); else (x.children || []).forEach(di); }; di(n); for (let i = 0; i < K.length; i++) { const d = K[i][1]; if (!d) continue; let j = i, t = ''; while (j < K.length && (K[j][1] === d || (!T(K[j][0]) && K[j][0] !== '\n' && K[j + 1] && K[j + 1][1] === d))) t += K[j++][0]; if (T(t)) mau.push([K.slice(0, i).map((x) => x[0]).join('').split('\n').pop(), t, K.slice(j).map((x) => x[0]).join('').split('\n')[0], d]); i = j - 1; } };
  const cell = (n) => (n.children || []).map((c) => T(inl(c))).filter(Boolean).join(' · ').replace(/\*\*/g, '').replace(/\n/g, ' ').replace(/\|/g, '/');
  const block = (n) => {
    if (n.type === 'table') { const rows = (n.children || []).map((r) => (r.children || []).map(cell)); if (rows.length) out.push(rows.map((r) => '| ' + r.join(' | ') + ' |').join('\n')); return; }
    if (n.type === 'list') { const L = (n.children || []).map((c, i) => (n.listType === 'number' ? i + 1 + '. ' : '- ') + T(inl(c))); if (L.length) out.push(L.join('\n')); return; }
    const t = inl(n).split('\n').map(T).filter(Boolean).join('\n').replace(/\*\*\s*\*\*/g, ' ');
    if (!T(t)) return;
    out.push(n.type === 'heading' ? '## ' + t.replace(/\*\*/g, '') : t);
  };
  const R = e && (e.root || e);
  const quet = (n) => (['table', 'tablerow', 'tablecell', 'list', 'root'].includes(n.type) ? (n.children || []).forEach(quet) : doMau(n)); if (R && R.children) quet(R.type ? R : { type: 'root', children: R.children });
  if (R && R.children) R.children.forEach(block); else T(content && content.text) && String(content.text).split(/\n\s*\n/).map(T).filter(Boolean).forEach((x) => out.push(x));
  /* bảng gõ bằng chữ: các dòng liền nhau cùng số dấu | */
  const res = [];
  for (let i = 0; i < out.length; i++) {
    const L = out[i], n = (L.match(/ \| /g) || []).length;
    if (n && !L.startsWith('|') && !L.includes('\n')) {
      const g = [L]; while (i + 1 < out.length && !out[i + 1].startsWith('|') && (out[i + 1].match(/ \| /g) || []).length === n && !out[i + 1].includes('\n')) g.push(out[++i]);
      if (g.length > 1) { res.push(g.map((x) => '| ' + x.replace(/\*\*/g, '') + ' |').join('\n')); continue; }
    }
    res.push(L);
  }
  if (mau.length) res.mau = mau;
  return res;
}

/* ---------- Câu hỏi ---------- */
const TFW = [/^(true|đúng|t)$/i, /^(false|sai|f)$/i];
/* lựa chọn ghi "A a pizza", "B some fish", "C rice": chữ cái đứng đầu theo thứ tự ở mọi lựa chọn thì bỏ */
const boChu = (o) => (o.length > 2 && o.every((x, i) => new RegExp('^' + 'ABCDEFGH'[i] + ' [\\p{L}“]', 'u').test(x)) ? o.map((x) => x.slice(2)) : o);
const cut = (t) => T(t).replace(/^[A-H][.)]\s+/, '');
function choice(p, opts, a, ex) {
  const q = {}; p = T(p);
  if (opts.length === 2 && TFW[0].test(norm(opts[0])) && TFW[1].test(norm(opts[1]))) return { kind: 'tf', s: p, a: a === 0, ex };
  if (opts.length === 2 && TFW[1].test(norm(opts[0])) && TFW[0].test(norm(opts[1]))) return { kind: 'tf', s: p, a: a === 1, ex };
  if (opts.length > 4) return { kind: 'dd', p: '', s: p + '\n{{1}}', blanks: [[opts[a], opts.filter((x, i) => i !== a)]], ex };
  Object.assign(q, { kind: 'mc', p, opts, a, ex });
  return q;
}
function mc(q, w) {
  const A = (q.answer || []).filter((x) => T(x.answer)), ex = T(q.explanation);
  let opts = A.map((x) => T(x.answer)); if (opts.length <= 4 && opts.every((o, i) => o.startsWith('ABCD'[i] + '.') || o.startsWith('ABCD'[i] + ')'))) opts = opts.map(cut);
  if (/^[A-H] \S/.test(opts[0] || '') && !/(?:^|[^A-Za-z])[A-H](?: \(|$| là bẫy)/.test(ex)) opts = boChu(opts);
  const good = A.map((x, i) => (x.correctAnswer ? i : -1)).filter((i) => i >= 0);
  if (opts.length < 2 || !good.length) { W('câu trắc nghiệm thiếu phương án hoặc đáp án', w + ' · ' + T(q.question)); return null; }
  const c = good.length > 1 ? { kind: 'ms', p: T(q.question), opts, a: good, ex } : choice(q.question, opts, good[0], ex);
  if (new Set(opts.map(norm)).size !== opts.length && c.kind === 'mc') { /* chỉ khác hoa thường, dấu câu: giữ, chấm theo vị trí */ c.near = 1; }
  return c;
}
const gapped = (s) => String(s || '').replace(/ · (?=\d+\s*[.)] )/g, '\n');
function fill(q, w) {
  const blanks = []; const s = gapped(q.sentence).replace(/\{\{([\s\S]*?)\}\}/g, (m, x) => { const v = x.split('|').map(T).filter(Boolean); blanks.push([v[0] || '', v.slice(1), []]); return '{{' + blanks.length + '}}'; });
  if (!blanks.length || blanks.some((b) => !b[0])) { W('câu điền thiếu đáp án', w + ' · ' + T(q.sentence || q.question)); return null; }
  return { kind: 'fill', p: T(q.question), s, blanks, ex: T(q.explanation) };
}
function dd(q, w) {
  const B = q.blanks || [], n = (String(q.sentence).match(/\[\d+\]/g) || []).length;
  if (n !== B.length) { if (n < B.length) { W('câu thả xuống dư ô, đã bỏ ô dư', w); } else { W('câu thả xuống thiếu đáp án', w + ' · ' + T(q.sentence).slice(0, 80)); return null; } }
  let i = 0; const s = gapped(q.sentence).replace(/\[\d+\]/g, () => '{{' + ++i + '}}');
  const blanks = B.slice(0, n).map((b) => { const o = (/^\s*\[.*\]\s*$/.test(b.options || '') ? (() => { try { return JSON.parse(b.options); } catch (e) { return []; } })() : String(b.options || '').split('|')).map(T).filter(Boolean), a = T(b.correctAnswer); return [a, [...new Set(o.filter((x) => norm(x) !== norm(a)))]]; });
  if (blanks.some((b) => !b[0] || !b[1].length)) { W('câu thả xuống thiếu lựa chọn', w); return null; }
  return { kind: 'dd', p: T(q.question), s, blanks, ex: T(q.explanation) };
}
function open(p, a, acc, ex, w) {
  /* đáp án viết "x / y" hoặc "x (y)" */
  const all = [a].concat(acc || []).flatMap((x) => T(x).split(/\s+\/\s+/)).map(T).filter(Boolean);
  if (!all.length) { W('câu trả lời ngắn thiếu đáp án', w + ' · ' + T(p)); return null; }
  /* phần trong ngoặc là ý thêm: viết hay bỏ đều đúng */
  const more = all.flatMap((x) => (/\(.+\)/.test(x) ? [T(x.replace(/\s*\([^)]*\)/g, '')), T(x.replace(/[()]/g, ''))] : [])).filter(Boolean);
  const loose = /\?\s*$/.test(T(p)) && words(all[0]) >= 3;
  return { kind: 'open', p: T(p), a: all[0], acc: [...new Set(all.slice(1).concat(more))], ...(loose ? { loose: 1 } : {}), ex: T(ex) };
}
/* Lời dặn sau bài (explanation của bài nói, viết, thẻ từ): giữ phần giúp người học, bỏ câu dặn nộp bài, ghi nguồn ảnh, số bài của OLMS */
const note = (x) => { const t = T(x).split(/\n+/).map((l) => T(l).split(/(?<=[.!?])\s+(?=[\p{Lu}“])/u).filter((c) => !/nộp|giáo viên|^Ảnh:|chụp lại|không chấm|Bài mẫu A2|Mức đạt|Content|checklist|Audio \d|\b\d+[a-e]\b|câu \d|bài \d|buổi \d|ô thì|dò \d|bảng mã lỗi|theo thang|ghi âm|nghe lại|mở bài mẫu|(?:câu|bài|thư|đoạn) mẫu (?:chỉ|do|dài|khoảng)|mẫu tham khảo|bài tự viết|^thang|không trừ|chỉ xem|mở mẫu|đồng hồ|ô tự chấm|điểm mỗi|tham khảo cách/i.test(c)).join(' ')).filter(Boolean).join('\n'); return words(t) > 2 ? { note: t } : {}; };
const crit = (q) => (q.selfCheckCriteria || []).map((x) => T(x.text)).filter(Boolean);
const mins = (s) => { const m = T(s).match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*(?:từ|words)/i); return m ? +m[1] : 0; };
/* Đề đếm được số thứ phải viết: "2 từ vào mỗi cột (food / technology / places)" là 6, "Viết 10 số" là 10. OLMS hay ghi minWords thấp hơn */
const itNhat = (s) => {
  const t = T(s), c = t.match(/(\d+)\s*từ[^.?!(]*mỗi (?:cột|nhóm)[^.?!(]*\(([^)]*)\)/i), so = t.match(/viết (\d+) số(?!\p{L})/iu);
  if (c) { const n = c[2].match(/^(\d+)\s*(?:cột|nhóm)/i), o = c[2].split(/\s+\/\s+/); return c[1] * (n ? +n[1] : o.length); } /* chỉ tách ở dấu / có cách hai bên: /ɪ/, and/or không phải nhiều cột */
  return so ? +so[1] : 0;
};
function write(q, w) {
  const checks = crit(q); if (!T(q.prompt)) { W('đề viết trống', w); return null; }
  return { kind: 'write', instr: 'Viết câu trả lời, tự chấm theo tiêu chí rồi xem bài mẫu.', prompt: T(q.prompt), min: Math.max(q.minWords || mins(q.prompt) || 10, itNhat(q.prompt)), ...(q.maxWords ? { max: q.maxWords } : {}), checks: checks.length ? checks : ['Trả lời đủ ý của đề', 'Đã đọc lại, sửa lỗi ngữ pháp và chính tả'], sample: T(q.sampleAnswer) || T(q.explanation), ...(T(q.sampleAnswer) ? note(q.explanation) : {}) };
}
function speak(q, w) {
  const checks = crit(q), p = T(q.question || q.instruction); if (!p) { W('đề nói trống', w); return null; }
  const hints = (q.outlineSuggestions || []).map((x) => T(x.text)).filter(Boolean), au = media(q.audio), img = media(q.image);
  return { kind: 'speak', instr: 'Nói to câu trả lời, tự chấm rồi xem bài mẫu.', q: p, lim: q.speakSeconds || 30, ...(au ? { audio: au } : {}), ...(img ? { img } : {}), ...(hints.length ? { hints } : {}), checks: checks.length ? checks : ['Trả lời đúng câu hỏi', 'Nói rõ, đủ câu'], sample: T(q.sampleAnswer) || T(q.explanation), ...(T(q.sampleAnswer) ? note(q.explanation) : {}) };
}
const set = (o) => { const n = { kind: 'passage' }; Object.keys(o).forEach((k) => { if (o[k] != null && o[k] !== '' && !(Array.isArray(o[k]) && !o[k].length && k !== 'qs')) n[k] = o[k]; }); return n; };
/* Câu lệnh chung của cả khối (lặp ở mọi câu) lên đầu hoạt động */
function common(Q, f) { const v = Q.map((q) => T(q[f])).filter(Boolean); return v.length && v.every((x) => x === v[0]) ? v[0] : ''; }
/* Tách "Câu 1: ..." khỏi phần chỉ dẫn dài của câu đầu */
function lead(Q, f) {
  const c = common(Q, f); if (c && Q.length > 1) return { instr: c, of: () => '' };
  const dau = T(Q[0] && Q[0][f]);
  /* "Gợi ý: Câu 2, 5: ... Câu 4: ... Câu 1: đề thật": các "Câu N:" trong gợi ý không phải đề. Đề của câu đầu là mốc CUỐI, mang đúng số của câu đầu và không đứng ngay sau "Gợi ý:" */
  const gy = dau.search(/Gợi ý\s*:/); let m = null;
  if (gy >= 0 && Q.length > 1 && /(?:Câu|Số)\s*\d+(?:\s*(?:,|và|–)\s*\d+)*\s*:/.test(dau.slice(gy))) {
    const moc = [...dau.matchAll(/(?:Câu|Số|Question)\s*(\d+)(?:\s*(?:,|và|–)\s*\d+)*\s*(?:[:.]|$)/g)], z = moc[moc.length - 1], sau = T(Q[1][f]).match(/^(?:Câu|Số|Question)\s*(\d+)/);
    if (!z || +z[1] !== (sau ? +sau[1] - 1 : 1) || z.index < gy || /Gợi ý\s*:\s*$/.test(dau.slice(0, z.index))) return { instr: dau, of: (q, i) => (i ? T(q[f]) : '') };
    m = [dau, dau.slice(0, z.index).trim(), dau.slice(z.index)];
  } else m = dau.match(/^([\s\S]{12,}?)\s*((?:Câu|Số|Question)\s*\d+\s*[:.]\s*[\s\S]*)$/);
  if (m && Q.length > 1) return { instr: m[1], of: (q, i) => (i ? T(q[f]) : m[2]) };
  if (Q.length > 1 && /^(Câu|Tìm)/.test(T(Q[1][f])) && words(Q[0][f]) > 12) return { instr: T(Q[0][f]), of: (q, i) => (i ? T(q[f]) : '') };
  return { instr: '', of: (q) => T(q[f]) };
}
/* Gợi ý (hint) ở OLMS: của câu đầu là câu lệnh chung, của các câu sau là gợi ý riêng */
const hints = (L, Q) => ({ instr: [L.instr, Q.length ? T(Q[0].hint) : ''].filter((x, i, a) => x && a.indexOf(x) === i).join('\n'), of: (q, i) => [strip(L.of(q, i)), i && T(q.hint) && T(q.hint) !== T(Q[0].hint) ? '(' + T(q.hint) + ')' : ''].filter(Boolean).join(' ') });
const strip = (t) => T(t).replace(/^(?:Câu|Số)\s*\d+\s*[:.]?\s*/, '');

const TITLES = {};
function block(b, w) {
  const t = b.blockType; let Q = Array.isArray(b.questions) ? b.questions : []; const P = [];
  if (t === 'theory') {
    const subs = (b.exercises || []).flatMap((x) => block(x, w)), bai = lex(b.content), text = bai.concat((b.tips || []).map((x) => T(x.text)).filter(Boolean).map((x) => '- ' + x)), img = media(b.image), au = media(b.audio);
    /* câu kiểm tra dưới bài giảng: gộp vào cùng hoạt động; phần không gộp được thành hoạt động riêng */
    const mine = [], rest = [];
    subs.forEach((s) => (s.kind === 'passage' && !s.text && !s.audio ? mine.push(...s.qs.map((c) => (s.p && !/^Kiểm tra nhanh$/i.test(s.p) && s.qs.length === 1 && !c.p ? { ...c, p: s.p } : c))) : rest.push(s)));
    if (!text.length && !img) { W('bài giảng trống', w); return subs; }
    P.push(set({ plain: 1, title: T(b.title), text, img, audio: au, qs: mine, _mau: bai.mau }));
    return P.concat(rest);
  }
  if (t === 'multipleChoice' || t === 'sharedAudioMultipleChoice') {
    const tt = common(Q, 'questionTitle') || (Q.length ? T(Q[0].questionTitle) : ''), au0 = media(b.audio), aus = [...new Set(Q.map((q) => media(q.audio)).filter(Boolean))];
    const each = aus.length > 1;
    if (each) { Q.forEach((q) => { const c = mc(q, w); if (c) P.push({ ...c, ...(media(q.audio) ? { audio: media(q.audio) } : {}), instr: tt || 'Nghe rồi chọn đáp án đúng.' }); }); return P; }
    const qs = Q.map((q) => { const c = mc(q, w); if (!c) return null; const x = T(q.questionTitle); if (x && x !== tt) c.p ? (c.p = x + '\n' + c.p) : (c.p = x); return c; }).filter(Boolean);
    if (qs.length) P.push(set({ p: t === 'sharedAudioMultipleChoice' ? T(b.title) : tt, audio: au0 || aus[0], script: T(b.transcript), qs }));
    return P;
  }
  if (t === 'trueFalseNotGiven') {
    const laDA = Q.filter((q) => !/^(?:true|false|not\s*given|ng)$/i.test(T(q.correctAnswer))); if (laDA.length) { W('câu Đúng / Sai / Không có thông tin có đáp án lạ hoặc trống', w); return []; } const tt = common(Q, 'questionTitle'), ba = Q.some((q) => !/^(?:true|false)$/i.test(T(q.correctAnswer))), BA = ['True', 'False', 'Not Given'], qs = Q.map((q) => { const a = T(q.correctAnswer).toLowerCase(); /* có câu Not Given thì cả bộ hiện đủ ba lựa chọn như OLMS, không lộ câu nào chỉ có hai */ return ba ? choice(q.question, BA, a === 'true' ? 0 : a === 'false' ? 1 : 2, T(q.explanation)) : a === 'true' || a === 'false' ? { kind: 'tf', s: T(q.question), a: a === 'true', ex: T(q.explanation) } : choice(q.question, ['True', 'False', 'Not Given'], 2, T(q.explanation)); });
    return [set({ p: tt, qs })];
  }
  if (t === 'fillInBlank' || t === 'dropdown') {
    const L = hints(lead(Q, 'question'), Q), qs = Q.map((q, i) => { const c = (t === 'dropdown' ? dd : fill)(q, w); if (c) c.p = L.of(q, i); return c; }).filter(Boolean);
    return qs.length ? [set({ p: L.instr, qs })] : [];
  }
  if (t === 'listenAndFillInTheBlanks') {
    const g = []; Q.forEach((q) => { const a = media(q.audio) || (g.length ? g[g.length - 1].a : ''); if (!g.length || g[g.length - 1].a !== a) g.push({ a, Q: [] }); g[g.length - 1].Q.push(q); });
    g.forEach((x) => { const L = lead(x.Q, 'question'), qs = x.Q.map((q, i) => { const c = open(strip(L.of(q, i)) || 'Câu ' + (i + 1), q.correctAnswer, [], q.explanation, w); return c; }).filter(Boolean); if (qs.length) P.push(set({ p: L.instr || (qs.length > 1 ? 'Nghe và trả lời.' : ''), audio: x.a, script: [...new Set(x.Q.map((q) => T(q.transcript)).filter(Boolean))].join('\n'), qs })); });
    return P;
  }
  if (t === 'openEnded') {
    const L = hints(lead(Q, 'question'), Q), qs = [];
    Q.forEach((q, i) => {
      if (!T(q.bestAnswer) && !(q.acceptedAnswers || []).length) { W('câu trả lời ngắn thiếu đáp án', w + ' · ' + T(q.question)); return; }
      if (words(q.bestAnswer) > 14) { P.push({ kind: 'write', instr: 'Viết câu trả lời rồi so với bài mẫu.', prompt: [L.instr, L.of(q, i)].filter(Boolean).join('\n'), min: 8, checks: ['Đủ ý, đúng ngữ pháp', 'Đã đọc lại chính tả'], sample: T(q.bestAnswer) + (T(q.explanation) ? '\n' + T(q.explanation) : '') }); return; }
      const c = open(L.of(q, i), q.bestAnswer, (q.acceptedAnswers || []).map((x) => x.text), q.explanation, w); if (c) qs.push(c);
    });
    if (qs.length) P.unshift(set({ p: L.instr, qs }));
    return P;
  }
  if (t === 'flashcard') return Q.map((q) => ({ kind: 'cards', instr: T(q.question) || 'Xem từ, đoán nghĩa rồi bấm vào thẻ để kiểm tra.', items: (q.cards || []).filter((c) => T(c.word) && T(c.meaning)).map((c) => { const im = media(c.image), am = T(c.phonetic), r = [T(c.word), T(c.meaning) + (T(c.exampleTranslation) ? ' · ' + T(c.exampleTranslation) : ''), T(c.example)]; if (im || am) r.push(im); if (am) r.push(am); return r; }), ...note(q.explanation) })).filter((p) => p.items.length);
  if (t === 'speakingVstepAptis' || t === 'describePicture') return Q.map((q) => speak(q, w)).filter(Boolean);
  if (t === 'aptisWritingPart2') return Q.map((q) => write(q, w)).filter(Boolean);
  /* Aptis Writing Part 1 (5 câu, 1–5 từ), Part 3 (nhóm chat 3 người, 30–40 từ): một tình huống nhiều ô viết */
  if (t === 'aptisWritingPart1' || t === 'aptisWritingPart3') {
    const boxes = Q.map((q) => [T(q.senderName), T(q.question), +b.minWords || 1, +b.maxWords || 0, T(q.sampleAnswer)]).filter((x) => x[1] && x[4]), ck = crit(b);
    if (boxes.length < Q.length || !Q.length) W('ô viết thiếu câu hỏi hoặc bài mẫu', w); if (!boxes.length) return [];
    return [{ kind: 'mw', instr: `Viết câu trả lời vào từng ô${b.timeLimitMinutes ? ` trong ${b.timeLimitMinutes} phút` : ''}, rồi so với bài mẫu.`, p: '', sit: T(b.prompt), boxes, checks: ck.length ? ck : ['Trả lời đúng câu hỏi', 'Đủ số từ yêu cầu'], ...(T(b.explanation) ? { ex: T(b.explanation) } : Q.some((q) => T(q.explanation)) ? { ex: Q.map((q, i) => (T(q.explanation) ? `${i + 1}. ${T(q.explanation)}` : '')).filter(Boolean).join('\n') } : {}) }];
  }
  if (t === 'toeicSpeakingPart1') return Q.map((q) => ({ kind: 'ar', p: T(q.instruction) || 'Nghe và nhắc lại.', s: T(q.passage).replace(/\[(\d+)\]\s*\.?/g, '$1. '), ...(media(q.audio) ? { audio: media(q.audio) } : {}), ...(crit(q).length ? { checks: crit(q) } : {}), ...note(q.explanation) })).filter((q) => q.s);
  if (t === 'vstepReading') {
    const text = T(b.passageContent) ? String(b.passageContent).split(/\n\s*\n|\s+(?=\[\d+\]\s)/).map(T).filter(Boolean).map((x) => x.replace(/^\[\d+\]\s*/, '')) : [];
    const qs = Q.map((q) => { const o = ['A', 'B', 'C', 'D'].map((k) => T(q['option' + k])).filter((x) => x && !/^[—–-]$/.test(x)).map(cut), a = 'ABCD'.indexOf(T(q.correctOption)); if (a < 0 || a >= o.length) { W('câu đọc sai đáp án', w + ' · ' + T(q.question)); return null; } const c = choice(T(q.question).replace(/^\d+\.\s*/, ''), o, a, T(q.explanation)), ev = T(q.highlightText).replace(/^\[\d+\]\s*/, ''); /* câu chứa đáp án trong bài: app tô sáng sau khi chấm */ if (ev && text.some((x) => norm(x).includes(norm(ev)))) c.ev = ev; else if (ev) W('câu trích không có trong bài đọc (bỏ phần tô sáng)', w + ' · ' + ev.slice(0, 60)); return c; }).filter(Boolean), phut = +b.timeLimitMinutes || 0, dan = T(b.subtitleNote);
    return [set({ title: T(b.passageTitle), p: [dan, phut && !/phút/.test(dan) ? `${dan ? '' : 'Đọc bài rồi trả lời các câu hỏi. '}Thời gian gợi ý: ${phut} phút.` : ''].filter(Boolean).join(' '), text, qs })];
  }
  if (t === 'matching') return Q.map((q, k) => { const p = (q.pairs || []).map((x) => [T(x.leftText), T(x.rightText)]).filter((x) => x[0] && x[1]); const all = [...new Set(p.map((x) => x[1]))]; if (all.length < p.length) return set({ p: T(q.question), qs: p.map((x) => ({ kind: 'dd', p: '', s: x[0] + ' → {{1}}', blanks: [[x[1], all.filter((y) => y !== x[1])]], ex: '' })) }); const ro = p.map((_, i) => i); for (let i = ro.length - 1; i > 0; i--) { const j = (i * 7 + 3 + k) % (i + 1); [ro[i], ro[j]] = [ro[j], ro[i]]; } if (ro.every((x, i) => x === i)) ro.push(ro.shift()); return { kind: 'match', p: T(q.question) || 'Nối các cặp tương ứng.', pairs: p, ro, ex: T(q.explanation) }; }).filter((x) => (x.pairs || x.qs).length > 1);
  if (t === 'reorder') return Q.map((q) => ({ kind: 'order', p: T(q.question), items: [...(q.items || [])].sort((x, y) => x.order - y.order).map((x) => T(x.text)), ex: [T(q.explanation), T(q.hint)].filter(Boolean).join(' ') })).filter((q) => q.items.length > 1);
  /* Aptis Writing Part 4: một tình huống, hai email mỗi cái một số từ */
  if (t === 'aptisWritingPart4') return Q.map((q) => { const ck = crit(q), boxes = [1, 2].map((k) => ['Email ' + k, T(q[`email${k}Title`]).replace(/^Email \d\s*[•·:-]?\s*/i, ''), +q[`email${k}MinWords`] || 1, +q[`email${k}MaxWords`] || 0, T(q['sampleEmail' + k])]); if (boxes.some((x) => !x[4])) { W('ô viết thiếu câu hỏi hoặc bài mẫu', w); return null; } return { kind: 'mw', instr: 'Viết hai email, rồi so với bài mẫu.', p: '', sit: T(q.situation), boxes, checks: ck.length ? ck : ['Đúng giọng với từng người nhận', 'Đủ số từ yêu cầu'], ...(T(q.explanation) ? { ex: T(q.explanation) } : {}) }; }).filter(Boolean);
  /* Đoạn chữ hoặc bảng soạn tự do, chỗ trống nằm xen trong chữ. Có bảng: bảng hiện nguyên với ô đánh số, câu điền theo số; không có bảng: mỗi dòng có chỗ trống là một câu điền */
  if (t === 'sentenceCompletion' || t === 'tableCompletion') {
    const D0 = b.questions || {}, O = []; let e; try { e = JSON.parse(D0.editor); } catch (x) { e = null; } if (!e || !e.root) { W('bảng điền không đọc được', w); return []; }
    const go = (n) => { if (n.uuid && 'answer' in n) { O.push({ a: T(n.answer), ex: T(n.explanation) }); return { type: 'text', format: 0, text: `⟦${O.length}⟧` }; } return n.children ? { ...n, children: n.children.map(go) } : n; }, L = lex({ root: go(e.root) });
    if (!O.length || O.some((x) => !x.a)) { W('bảng điền có ô chưa nhập đáp án', w); return []; }
    const bang = L.some((x) => /^\|/m.test(x)), o1 = (k) => { const v = O[k - 1].a.split(/\s+\/\s+|\s*\|\s*/).map(T).filter(Boolean); return [v[0], v.slice(1), []]; };
    if (bang) return [set({ plain: 1, title: T(b.blockName), text: L.map((x) => x.replace(/⟦(\d+)⟧/g, '($1) ____')), qs: O.map((x, i) => ({ kind: 'fill', p: '', s: `(${i + 1}) {{1}}`, blanks: [o1(i + 1)], ex: x.ex })) })];
    const D1 = L.flatMap((x) => x.split('\n')).map(T).filter(Boolean), co = D1.filter((x) => /⟦\d+⟧/.test(x)), dan = D1.filter((x) => !/⟦\d+⟧/.test(x)).join('\n').replace(/\*\*/g, '');
    return [set({ p: dan || 'Điền vào chỗ trống.', qs: co.map((x) => { const N = [...x.matchAll(/⟦(\d+)⟧/g)].map((m) => +m[1]); let i = 0; return { kind: 'fill', p: '', s: x.replace(/\*\*/g, '').replace(/^\d+\s*[.)]\s+/, '').replace(/\s*⟦\d+⟧\s*/g, () => ` {{${++i}}} `).replace(/ (?=[?.!,;:])/g, '').trim(), blanks: N.map(o1), ex: N.map((k) => O[k - 1].ex).filter(Boolean).join(' ') }; }) })];
  }
  if (t === 'sentenceOrdering') { W('OLMS chưa lưu thứ tự đúng của bài sắp xếp câu', w); return []; }
  W('dạng chưa hỗ trợ: ' + t, w); return [];
}

/* ---------- Bài online → phần của buổi ---------- */
const CAT = '(?:Practical English|Exam practice|Exam overview|Core Grammar|Core Vocabulary|Mini-test|Mini Test|Pre-task|Self-practice|Bridge to B1|Listening|Reading|Speaking|Writing|Grammar|Vocabulary|Pronunciation|Practice|Strategy|Exam|Production|Task|Model|Review|Analysis|Discovery|Decision)';
const RE = new RegExp('^(' + CAT + '(?:\\s*(?:&|,|and)\\s*' + CAT + ')*)\\s*(?:review)?\\s*[:·]?\\s*(.*)$');
const KEY = [[/mini-?\s?test/i, 'minitest'], [/exam|strategy/i, 'exam'], [/^grammar|^core grammar/i, 'grammar'], [/^vocab|^core voc/i, 'vocab'], [/pronun/i, 'pron'], [/^listen/i, 'listening'], [/^read/i, 'reading'], [/^speak/i, 'speaking'], [/^writ/i, 'writing'], [/production|task|bridge/i, 'practice']];
/* Bài đặt tên tiếng Việt ("Đọc: ...", "Ngữ pháp: ...") vẫn dùng nhãn phần chung của app */
const VIE = [[/^Nghe và phát âm\s*:\s*/i, 'Listening & Pronunciation'], [/^Nghe và nói\s*:\s*/i, 'Listening & Speaking'], [/^Từ vựng và nghe\s*:\s*/i, 'Vocabulary & Listening'], [/^Đọc\s*:\s*/i, 'Reading'], [/^Nghe\s*:\s*/i, 'Listening'], [/^Nói\s*:\s*/i, 'Speaking'], [/^Viết\s*:\s*/i, 'Writing'], [/^Ngữ pháp\s*:\s*/i, 'Grammar'], [/^Từ vựng\s*:\s*/i, 'Vocabulary'], [/^Phát âm\s*:\s*/i, 'Pronunciation'],
  [/^Viết hoàn chỉnh\s*:\s*/i, 'Production'], [/^Luyện viết\s*:\s*/i, 'Practice'], [/^Chiến thuật\s*:?\s*/i, 'Strategy'], [/^Thi thử\s*:?\s*/i, 'Exam practice'], [/^Luyện tập\s*:?\s*/i, 'Practice'], [/^Ôn tập\s*:?\s*/i, 'Review'], [/^(?=Bài thi (?:VSTEP|APTIS))/i, 'Exam overview'],
  /* tên không có dấu hai chấm: giữ nguyên tên, chỉ gắn nhãn kỹ năng */
  [/^Luyện thi\s*:?\s*/i, 'Exam practice'], [/^(?=Mock \d+ · (?:Nghe|Đọc|Viết|Nói))/i, 'Exam practice'], [/^(?=(?:Nghe|Đọc|Viết|Nói) (?:Phần|Task|bài) \d+(?: \(Questions| ·|: thư|$))/i, 'Exam practice'], [/^Luyện (?:nghe|đọc)\s*:\s*/i, 'Practice'], [/^Chiến lược\s*:?\s*/i, 'Strategy'],
  [/^Từ vựng và phát âm\s*:\s*/i, 'Vocabulary & Pronunciation'], [/^Đọc và từ vựng\s*:\s*/i, 'Reading & Vocabulary'], [/^(?=Trước khi thi)/i, 'Hướng dẫn'], [/^(?=Chấm điểm|Quy đổi điểm|Tự chấm|Chữa )/i, 'Review'], [/^(?=Viết )/i, 'Writing'], [/^(?=Bài nói mẫu|Ôn cấu trúc bài thi Nói)/i, 'Speaking'], [/^Language focus\s*:\s*/i, 'Vocabulary'], [/^Language\s*:\s*/i, 'Grammar']];
/* APTIS B1 đặt tên bằng tiếng Việt, không có dấu hai chấm ("Từ vựng Đi mua sắm", "Nói Aptis Speaking Part 1 lần 1"): sau tên kỹ năng là chữ hoa thì tách nhãn */
const TEN = [[/^Core (?:ôn tập|đầu vào)\s*:\s*/, 'Mini-test'], [/^(?=Khởi động Mini-test)/, 'Mini-test'], [/^Nhiệm vụ\s*:\s*/, 'Task'], [/^(?=Về đích|Đề mới|Bấm giờ|Core bấm giờ|Mock |Luyện lại )/, 'Exam practice'], [/^Lý thuyết\s*:\s*/, 'Strategy'],
  [/^Luyện ngữ pháp\s*:\s*/, 'Grammar'], [/^(?=Luyện mạo từ)/, 'Grammar'], [/^Nghe và kể\s*:\s*/, 'Listening & Speaking'], [/^Nghe và ngữ pháp\s*:\s*/, 'Listening & Grammar'], [/^(?:Nghe và khám phá|Nghe kịch)\s*:\s*/, 'Listening'], [/^Đọc và viết\s*:\s*/, 'Reading & Writing'], [/^(?=Đọc truyện|Đọc và Nghe Part)/, 'Reading'], [/^(?=Nói lại)/, 'Speaking'], [/^(?=Bậc Writing|Core: Ôn điểm|Nhớ lại|Kế hoạch|Chuẩn bị )/, 'Review'],
  [/^Kiểm tra đầu vào\s+(?=\p{Lu})/u, 'Mini-test'], [/^(?:Nghe|Đọc|Nói|Viết)\s+(?=Aptis (?:Listening|Reading|Speaking|Writing))/, 'Exam practice'], [/^Đọc và nghe:?\s+/, 'Reading & Listening'], [/^Đọc và Ngữ pháp\s+/, 'Reading & Grammar'], [/^Nói và Viết\s+/, 'Speaking & Writing'], [/^Từ vựng và nói\s+/, 'Vocabulary & Speaking'], [/^Từ vựng\s+/, 'Vocabulary'], [/^Ngữ pháp\s+/, 'Grammar'], [/^Phát âm\s+/, 'Pronunciation'], [/^Đọc\s+(?=\p{Lu})/u, 'Reading'], [/^Nghe\s+(?=\p{Lu})/u, 'Listening'], [/^Nói\s+(?=\p{Lu})/u, 'Speaking'], [/^Nhiệm vụ\s+(?=\p{Lu})/u, 'Task'],
  [/^Kiểm tra:\s*/, 'Exam practice'], [/^(?=Luyện Nói )/, 'Speaking'], [/^(?=Bài mẫu: bức thư)/, 'Writing'], [/^(?=Đọc và Core |Làm lại |Đề mới[ ,]|Core test |Aptis Core )/, 'Exam practice'], [/^(?=Core )/, 'Grammar'], [/^(?=Luyện)/, 'Practice'], [/^(?=Tổng quan bài thi)/, 'Exam overview'], [/^(?=Clinic |Đọc kết quả|Sổ lỗi|Phân tích lỗi|Tự xếp lỗi|Kế hoạch ôn|Bản đồ ngữ pháp|Tổng kết|Thang chấm)/, 'Review']];
function part(d, used, w) {
  let t = T(d.title).replace(/^\d+\.\s*/, ''), name = 'Luyện tập', title = t; const m = t.match(RE), vi = m ? null : VIE.find((x) => x[0].test(t));
  if (m) { name = m[1].replace(/\s+/g, ' '); title = m[2] || t; } else if (vi) { name = vi[1]; title = t.replace(vi[0], '') || t; } else if (/^Lỗi người Việt/.test(t)) { name = 'Lỗi hay mắc'; } else if (/^Hướng dẫn/.test(t)) name = 'Hướng dẫn';
  else { const x = TEN.find((k) => k[0].test(t)); if (x) { name = x[1]; title = t.replace(x[0], '') || t; } }
  title = title.charAt(0).toUpperCase() + title.slice(1);
  let key = (KEY.find((k) => k[0].test(name)) || [0, name === 'Lỗi hay mắc' ? 'notice' : 'practice'])[1];
  if (used[key]) key += ++used[key]; else used[key] = 1;
  /* Các khối cùng số bài ở OLMS ("2b · câu 1", "2b · câu 2") là một bộ câu hỏi: gộp vào một trang. Bộ chỉ còn một câu thì thành hoạt động riêng */
  const pages = []; let base = null; const bare = (g) => g.kind === 'passage' && !g.text && !g.audio && !g.img;
  (d.content || []).forEach((b) => {
    const n = T(b.blockName).replace(/\s*·\s*câu\s*\d.*$/i, ''), L = block(b, w + ' · ' + t), last = pages[pages.length - 1];
    if (n && n === base && last && bare(last) && L.length === 1 && bare(L[0]) && (!L[0].p || L[0].p === last.p || L[0].qs.length === 1) && last.qs.length + L[0].qs.length <= 12) { if (L[0].p && L[0].p !== last.p) L[0].qs[0].p += (L[0].qs[0].p ? ' ' : '') + '(' + L[0].p + ')'; last.qs.push(...L[0].qs); return; }
    pages.push(...L); base = n;
  });
  /* Câu lệnh lặp ở đầu mọi câu ("Đọc lại và trả lời ngắn. 1. ...") lên đề chung; bỏ số thứ tự trùng với số câu của app */
  pages.forEach((g) => {
    if (g.kind !== 'passage' || g.qs.length < 2) return;
    const f = (c) => (c.kind === 'tf' ? 's' : 'p'), S = g.qs.map((c) => c[f(c)] || ''); let k = 0; while (S.every((x) => x[k] && x[k] === S[0][k])) k++;
    const head = (S[0].slice(0, k).match(/^[\s\S]*[.:!?”)](?=\s|$)/) || [''])[0];
    if (head.length > 9 && S.every((x) => x.length > head.length)) { g.qs.forEach((c) => { c[f(c)] = T(c[f(c)].slice(head.length)); }); g.p = [g.p, head.replace(/:$/, '.')].filter(Boolean).join('\n'); }
    if (g.qs.every((c, i) => new RegExp('^' + (i + 1) + '\\s*[.)]\\s').test(c[f(c)] || ''))) g.qs.forEach((c) => { c[f(c)] = c[f(c)].replace(/^\d+\s*[.)]\s+/, ''); });
  });
  pages.forEach((g, i) => {
    if (g.kind !== 'passage' || g.text || g.img || g.qs.length !== 1) return;
    const { qs, kind, ...o } = g, q = qs[0]; const x = { ...q, ...(o.audio ? { audio: o.audio } : {}), ...(o.script ? { script: o.script } : {}) };
    if (o.p) { if (q.p) x.instr = o.p; else x.p = o.p; } pages[i] = x;
  });
  const mm = String(d.duration || '').match(/^(\d+):(\d+)/);
  const laL = la(d); if (laL.length) W('dạng, trường, kiểu chữ chưa biết (khung.js)', w + ' · ' + t + ': ' + laL.join('; '));
  return { _id: d.id, _raw: rawOf(d), ...(laL.length ? { _hong: laL.join('; ') } : {}), _n: +(T(d.title).match(/^(\d+)\./) || [])[1] || 0, key, name, title, mins: Math.max(1, mm ? +mm[1] : 5), tips: String(d.tip || '').split(/\n+/).map(T).filter(Boolean), pages };
}
const sha = (x) => crypto.createHash('sha1').update(JSON.stringify(x)).digest('hex').slice(0, 12), rawOf = (d) => sha([d.title, d.duration, d.tip, d.content]);
/* Danh mục OLMS (online_lectures): khóa › mục "Buổi N: …" › danh sách bài. Tên khóa trên OLMS → mã khóa của app */
const KHOA = { 'pre vstep': 'vstep-a2ft', 'b1 vstep': 'vstep-b1ft', 'b2 vstep': 'vstep-b2ft', 'b1 vstep cấp tốc': 'vstep-b1ct', 'b2 vstep cấp tốc': 'vstep-b2ct', 'pre aptis': 'aptis-a2ft', 'b1 aptis': 'aptis-b1ft', 'b1 aptis cấp tốc': 'aptis-b1ct', 'b2 aptis': 'aptis-b2ft' };
const byId = {}; read('ol').forEach((d) => { byId[d.id] = d; });
const chua = [], idOf = (x) => (x && typeof x === 'object' ? x.id || (x.value && (x.value.id || x.value)) || (x.lesson && (x.lesson.id || x.lesson)) : x);
/* Bài không lấy về nữa: chặng B1 → B2 tốc độ Nhanh dừng ở Bài 30 (người dùng yêu cầu 29/12/2026, theo Khung 9 chặng VSTEP), OLMS có nhập Buổi 31–36 cũng bỏ qua */
const TOI = { 'vstep-b2ft': 30 };
/* G[khóa] = [{ no, ds: [bài], on: [bài ôn tập theo sau buổi] }] */
const G = {};
JSON.parse(fs.readFileSync(path.join(DIR, 'lectures.json'), 'utf8')).docs.forEach((k) => {
  const S = (k.sections || []).filter((s) => (s.lessons || []).length), c = KHOA[T(k.title).toLowerCase()];
  if (!S.length) return;
  if (!c) { chua.push(`Khóa “${T(k.title)}” trên OLMS chưa có khóa tương ứng trong app (${S.length} buổi)`); return; }
  G[c] = [];
  S.forEach((s) => {
    if (TOI[c] && +(T(s.title).match(/^Buổi\s*(\d+)/i) || [])[1] > TOI[c]) return;
    const m = T(s.title).match(/^Buổi\s*(\d+)/i), ds = s.lessons.map(idOf).map((id) => byId[id]).filter(Boolean), last = G[c][G[c].length - 1];
    if (m) { if (G[c].some((x) => x.no === +m[1])) chua.push(`${c} · ${T(s.title)}: trùng số buổi, chỉ lấy mục đầu`); else G[c].push({ no: +m[1], ds, on: null, an: s.lessons.length - ds.length, ten: T(s.title).replace(/^Buổi\s*\d+\s*[:.]?\s*/i, '') }); } else if (last && /^(?:Revise|Ôn)/i.test(T(s.title)) && !last.on) { last.on = ds; last.onTen = T(s.title); } else chua.push(`${c} · mục “${T(s.title)}” không ghi số buổi, chưa biết xếp vào đâu`);
  });
});
/* bài chưa nhập nội dung */
const trong = (d) => !(d.content || []).length;
module.exports = { sha, G, trong, part, block, lex, choice, T, media, W, warn, read, HOST, words };
if (require.main !== module) return;

global.window = { App: {}, addEventListener() {}, location: { hash: '', search: '' } }; global.localStorage = { getItem: () => null, setItem() {} };
global.document = { addEventListener() {}, querySelector: () => null, documentElement: { dataset: {} } };
const A = window.App; A.esc = String; A.views = {}; A.icon = new Proxy({}, { get: () => () => '' });
JSON.parse(fs.readFileSync(path.join(root, 'src/thu-tu-ma.json'), 'utf8')).app.filter((f) => f.startsWith('src/js/data/')).forEach((f) => require(path.join(root, f)));
const { build, practice } = require('./ghi.js')({ A, G, part, T, W, root });
const R = build();
Object.keys(R).forEach((c) => console.log(c, R[c].length + ' buổi,', R[c].reduce((n, s) => n + s.parts.length, 0) + ' phần,', R[c].reduce((n, s) => n + s.parts.reduce((k, p) => k + p.pages.length, 0), 0) + ' hoạt động,', R[c].reduce((n, s) => n + s.parts.reduce((k, p) => k + p.pages.reduce((j, g) => j + (g.qs ? g.qs.length : 1), 0), 0), 0) + ' câu'));
Object.keys(warn).forEach((k) => { console.log('! ' + k + ': ' + warn[k].length); warn[k].slice(0, 40).forEach((x) => console.log('    ' + x.slice(0, 170))); });
/* Mã băm của danh mục + ngày sửa từng bài: lần sau không đổi thì khỏi tải lại (scripts/olms/kiem-moi.sh) */
const XU = process.argv.indexOf('--xuat'); if (XU > 0) fs.writeFileSync(process.argv[XU + 1], JSON.stringify({ R, P: (() => { try { return practice(); } catch (e) { W('kho đề VSTEP nhập kiểu mới, chưa đọc được', e.message); return []; } })(), deRieng: 1, warn, chua, ten: Object.fromEntries(Object.entries(KHOA).map(([t, c]) => [c, t.toUpperCase()])) }));
