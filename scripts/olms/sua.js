/* Làm sạch bài lấy từ OLMS cho người tự học trên app (gọi từ ghi.js, chạy sau khi xếp buổi):
   - bỏ chữ nội bộ, số bài của tài liệu giấy, lệnh "nộp giáo viên"; gợi ý lộ đáp án chuyển xuống giải thích
   - gắn bài đọc nằm sau câu hỏi vào đúng trang câu hỏi ("đọc bài ở trên")
   - câu trả lời tự do chuyển sang bài viết tự chấm; câu đọc to không có chữ để đọc chuyển sang bài nói
   - BO: trang thiếu tranh hoặc thiếu file nghe ở OLMS, chưa làm được nên chưa đưa lên; bên nhập bổ sung thì xóa dòng tương ứng
   Trang tính từ 0, theo số trang TRƯỚC khi bỏ. */
const BO = {
  'aptis-a2/1/listening': [0], 'aptis-a2/1/vocab2': [0], 'aptis-a2/2/vocab2': [9, 12], 'aptis-a2/3/vocab': [18], 'aptis-a2/3/practice': [0], 'aptis-a2/7/exam2': [0], 'aptis-a2/9/vocab2': [0],
  'vstep-b1/13/listening': [0, 1], 'vstep-b1/13/practice': [0], 'vstep-b1/13/exam2': [0, 1], 'vstep-b1/14/listening': [0]
};
/* bước 5: đích: nguồn, trang tính từ 0 sau bước 1–4 */
const GAN = {
  'vstep-a2/9/exam2': { 1: 0, 2: 0 }, 'vstep-a2/15/practice2': { 1: 0 }, 'vstep-a2/16/writing': { 1: 0 }, 'vstep-a2/17/practice2': { 1: 0 }, 'vstep-a2/24/practice5': { 1: 0 },
  'vstep-b1/3/reading': { 0: 1 }, 'vstep-b1/6/exam3': { 1: 'exam2/1' }, 'vstep-b1/16/writing': { 1: 0 }, 'vstep-b1/19/writing2': { 1: 0, 2: 0, 4: 0 }, 'vstep-b1/24/writing2': { 1: 0, 4: 0 },
  'aptis-a2/2/vocab': { 14: 13 }, 'aptis-a2/3/vocab2': { 14: 13 }, 'aptis-a2/4/vocab': { 4: 3, 5: 3, 12: 11, 13: 11 }, 'aptis-a2/4/vocab2': { 7: 6, 15: 0 }, 'aptis-a2/5/pron': { 1: 0, 3: 0, 4: 0 }, 'aptis-a2/5/vocab': { 5: 4, 7: 6 },
  'aptis-a2/6/vocab': { 10: 9, 11: 9 }, 'aptis-a2/6/vocab2': { 6: 5 }, 'aptis-a2/6/homework': { 8: 7 }, 'aptis-a2/7/vocab2': { 1: 0, 4: 3, 7: 3 }, 'aptis-a2/8/vocab': { 1: 0, 5: 4, 9: 8 }, 'aptis-a2/8/pron': { 1: 0, 4: 0 },
  'aptis-a2/9/vocab': { 10: 9, 11: 9 }, 'aptis-a2/10/pron': { 1: 5, 2: 5 }, 'aptis-a2/13/grammar': { 4: 3 }, 'aptis-a2/16/practice': { 1: 0 }, 'aptis-a2/19/practice': { 1: 0 }
};
/* bước 6: đề nhắc tranh mà OLMS chưa có tranh */
const TR = { 'aptis-a2/1/vocab': /^Nhìn tranh và nghe\. Điền vào bóng nói/, 'aptis-a2/4/practice': /nhìn tranh 1/, 'aptis-a2/14/vocab': /^Nhìn tranh, viết câu với there/ };
const VI = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữự]/gi;
const viet = (t) => { const w = String(t).split(/\s+/).length, n = (String(t).match(VI) || []).length; return n / Math.max(1, w) > 0.45; };
const CUT = [
  [/\s*\((?:lựa chọn )?(?:do )?(?:Academic|trung tâm) soạn(?: thêm)?\)/gi, ''], [/\s*\((?:nhân vật|câu chuyện|nội dung) do trung tâm soạn\)/gi, ''], [/\s*\(Academic soạn thêm\)/gi, ''],
  [/\s*\(cần chèn hình[^)]*\)/gi, ''], [/,?\s*\(?hình trong tài liệu\)?|\s*\(trong tài liệu\)/gi, ''],
  [/(?:^|(?<=[.!?\n·…]))\s*(?:🎙\s*)?(?:Bài nộp giáo viên|Nộp file ghi âm(?: cho giáo viên)?|Nộp giáo viên(?: chữa| chấm)?|Chụp ảnh bài làm (?:để nộp|nộp giáo viên)|Bài tự nói, nộp giáo viên)[^.\n]*\.?/gi, ''],
  [/(?:^|(?<=[.!?\n…]))\s*Bài (?:này|viết lại) nộp (?:cho )?giáo viên[^.\n)]*\.?/gi, ''], [/, rồi chụp ảnh nộp giáo viên/gi, ''],
  [/,\s*nộp giáo viên[^.\n]*/gi, ''], [/\s*\((?:bài )?nộp giáo viên[^)]*\)/gi, ''], [/ rồi nộp giáo viên| để nộp giáo viên| để nộp(?=\.|$)|(?: và| rồi) nộp file ghi âm/gi, ''],
  [/Ghi âm bằng điện thoại\.?\s*/g, ''], [/^\s*(?:Audio|AUDIO)\s+[\dA-Z]+(?:\.\d+)?\s*·\s*/g, ''], [/([Nn]ghe|[Mm]ở|[Tt]rong|[Nn]ghe lại|[Dd]ừng) [Aa]udio (?:[A-Z]?\d+(?:\.\d+)?|[A-Z]\b)/g, '$1 đoạn ghi âm'], [/\s*\([Aa]udio [\dA-Z]+(?:\.\d+)?\)/g, ''], [/\bAudio [\dA-Z]+(?:\.\d+|–\d+\.\d+)?(?:–\d+\.\d+)?/g, 'Đoạn ghi âm'], [/(dừng|tua lại|lời) audio/g, '$1 đoạn nghe'], [/(Dừng) audio/g, '$1 đoạn nghe'],
  /* số phần, số bài của tài liệu giấy (app chia phần khác): "ở phần 7" → "ở phần trước". Giữ "Phần 1" đến "Phần 4" của đề thi */
  [/((?:ở|trong|sau|lại|theo|của|từ|Làm như|bài mẫu|bố cục|cụm từ|đã chấm|và|bảng|\(|, )(?: cả)? ?(?:bảng )?)(?:lý thuyết ở )?(phần|Phần|bài) (?:[5-9]|1\d)(?:[a-z]\b)?(?:(?:–| và (?:bài |phần )?)\d+[a-z]?)?(?!\d|[.:]\d|[%–/]| từ| phút| câu)/g, (m, a, b) => a + b.toLowerCase() + ' trước'], [/Chấm phần 7–8/g, 'Chấm hai phần Nghe, Đọc'], [/phần 7–9/g, 'các phần Đọc, Nghe'],
  [/, nội dung File 1–12/g, ', nội dung cả khóa'], [/, File 1–7B/g, ', nội dung nửa đầu khóa'], [/\(đã học xong File 1 và File 2\)/g, ''], [/\bFile (\d+)([AB]?)/g, 'Bài $1$2'], [/, sách hay handout cũ/g, ' hay sách'], [/ on OLMS\b/g, ' on the app'], [/do the handout\b/g, 'do the exercises'], [/in the handout\b/g, 'in the app'],
  [/(?:rồi )?nộp (?:bài Viết và file ghi âm Nói )?để giáo viên chấm lại/g, 'rồi tự chấm lại sau 1 ngày'], [/, giáo viên chấm lại/g, ''], [/ và gửi giáo viên| và gửi sổ lỗi cho giáo viên/g, ''], [/ và hỏi giáo viên về lớp bổ trợ Core/g, ''], [/theo bài giáo viên đã chữa/g, 'theo bài đã chữa'], [/, dùng nhận xét của giáo viên| \(và nhận xét của giáo viên nếu có\)/g, ''], [/lỗi giáo viên đã nhận xét/g, 'lỗi đã ghi'], [/Viết (40–60 từ) gửi giáo viên:/g, 'Viết $1:'], [/sau đó Nói với giáo viên, hoặc tự ghi âm/g, 'sau đó Nói, tự ghi âm'], [/ để giáo viên tư vấn bạn đăng ký/g, ' để cân nhắc đăng ký'], [/hẹn giáo viên kiểm tra lại/g, 'tự kiểm tra lại'],
  [/hỏi giáo viên(?=\.|$)/g, 'bấm Hỏi Mentor'], [/Khi nào nên hỏi giáo viên\?/g, 'Khi nào nên hỏi Mentor?'], [/\s*Chụp màn hình bảng này để nộp trước Buổi \d+\.?/g, ''], [/,? ?(?:và )?nộp để giáo viên chấm lại ở Buổi \d+/g, ''],
  [/(?:như |xem lại |đọc lại |của )?(?:ở |trong )(?:bài |phần |Phần |Bài )?\d{1,2}[a-h](?![\w’'])/g, (m) => (/^(như|xem lại|đọc lại|của)/.test(m) ? m.split(' ')[0] + ' ' : '') + 'ở phần trước'], [/\b(bài|phần) \d{1,2}[a-h](?![\w’'])/gi, '$1 trước'],
  [/\s*\(theo thứ tự trong handout\)/gi, ''], [/ ở (?:Content|content) (?:ngay sau|cuối bài)/g, ' ở trang sau'], [/Trên lớp: |Làm theo cặp[:.]?\s*/g, ''], [/GĐ1/g, 'giai đoạn 1'], [/GĐ2/g, 'giai đoạn 2'],
  [/(đoạn ghi âm)[.–]\d+(?:\.\d+)?/gi, '$1'], [/\s*·\s*(?=\n|$)/g, ''], [/\*{3,}/g, '**'], [/^(\s*)\*\*\s*[-–]\s*/gm, '$1**'], [/^\+(?=\S)/gm, '- '], [/[ \t]{2,}/g, ' ']
];
const clean = (t) => { let s = String(t); CUT.forEach(([a, b]) => { s = s.replace(a, b); }); s = s.trim(); return s.charAt(0).toUpperCase() === s.charAt(0) || String(t).trim().charAt(0) === s.charAt(0) ? s : s.charAt(0).toUpperCase() + s.slice(1); };
const NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
const isSet = (g) => g.kind === 'passage' && !(g.text || []).length;
const HINT = /\s*(?:\n|(?<=[.!?”)]) )Gợi ý\s*:\s*([\s\S]*)$/;

module.exports = (R, log) => {
  const each = (f) => Object.keys(R).forEach((c) => R[c].forEach((s) => { if (s.src === 'olms') s.parts.forEach((p) => f(p, c + '/' + s.no + '/' + p.key, s, c)); }));
  /* 1. bài đọc nằm sau câu hỏi */
  each((p) => {
    for (let i = 0; i < p.pages.length; i++) {
      const g = p.pages[i], ask = (g.p || '') + (g.instr || '');
      if (!/ở trên|Đọc bài và (?:điền|chọn) tiêu đề/i.test(ask) || (g.kind === 'passage' && g.text) || !['passage', 'dd', 'fill'].includes(g.kind)) continue;
      const j = p.pages.findIndex((x, k) => k > i && x.kind === 'passage' && x.plain && !x.qs.length && !viet(x.text.join(' ').replace(/\|/g, ' ')) && x.text.join(' ').split(/\s+/).length > 50);
      if (j < 0) { log('đề nhắc bài đọc ở trên nhưng không thấy bài', ask.slice(0, 90)); continue; }
      const T = p.pages[j], rich = T.text.some((x) => /^(##|- |\|)/m.test(x)), src = { ...(rich ? { plain: 1 } : {}), title: T.title, text: rich ? T.text : T.text.map((x) => x.replace(/\*\*/g, '')) };
      if (g.kind === 'passage') p.pages[i] = { ...g, ...src }; else { const { instr, audio, ...q } = g; p.pages[i] = { kind: 'passage', p: instr || q.p, ...src, ...(audio ? { audio } : {}), qs: [{ ...q, p: instr ? q.p : '' }] }; }
      p.pages[i].p = p.pages[i].p.replace(/ ở trên/g, ''); p.pages.splice(j, 1);
    }
  });
  /* 2. bỏ trang thiếu tranh, thiếu file nghe */
  each((p, key) => { if (BO[key]) { p.pages = p.pages.filter((g, i) => !BO[key].includes(i)); log('bỏ trang thiếu tranh hoặc file nghe', key + ' trang ' + BO[key].join(', ')); } });
  /* 3. chữ */
  const TX = ['p', 's', 'ex', 'instr', 'title', 'prompt', 'q', 'sample'];
  const tidy = (o) => { TX.forEach((k) => { if (typeof o[k] === 'string' && o[k]) o[k] = clean(o[k]); }); ['checks', 'hints', 'text'].forEach((k) => { if (Array.isArray(o[k])) o[k] = o[k].map(clean).filter(Boolean); }); };
  each((p) => {
    const mini = /minitest/.test(p.key) || /mini-?test/i.test(p.title);
    p.tips = p.tips.map(clean).filter((x) => x && !/để nộp|nộp (?:cho )?giáo viên/i.test(x)); p.title = clean(p.title);
    p.pages = p.pages.flatMap((g) => {
      tidy(g); (g.qs || []).forEach(tidy);
      const Q = g.qs || [g];
      if (g.sample && /^(?:Bài (?:tự nói|mẫu của)|Nộp|\(?xem đoạn mẫu)/i.test(g.sample)) g.sample = '';
      if (['speak', 'write'].includes(g.kind) && !g.sample && g.instr) g.instr = g.instr.replace(/(?:, tự chấm)? rồi xem bài mẫu/, ', rồi tự chấm theo tiêu chí').replace('tự chấm theo tiêu chí, rồi tự chấm theo tiêu chí', 'rồi tự chấm theo tiêu chí');
      /* gợi ý trong đề → đầu lời giải thích */
      if (g.qs && HINT.test(g.p || '') && mini) g.p = g.p.replace(HINT, '');
      Q.forEach((q) => { if (['speak', 'write'].includes(q.kind)) return; const m = (q.p || '').match(HINT); if (m) { q.p = q.p.replace(HINT, ''); q.ex = [m[1], q.ex].filter(Boolean).join('\n'); } q.p = (q.p || '').replace(/^(?:Câu|Số) \d+\s*[:.]?\s*\n+/, '').replace(/^(?:Câu|Số) \d+$/, (x) => (['dd', 'fill'].includes(q.kind) ? '' : x)); });
      if (g.qs) {
        if (g.qs.length > 1) g.p = (g.p || '').replace(/\s(?:Câu|Từ) \d+\s*[:.]?$/, '');
        if (g.qs.length > 1 && g.qs.every((q, i) => new RegExp('^' + (i + 1) + '\\s*[.)]\\s').test(q.p || q.s || ''))) g.qs.forEach((q) => { const f = q.p ? 'p' : 's'; q[f] = q[f].replace(/^\d+\s*[.)]\s+/, ''); });
        /* cùng một lời giải chép cho cả trang → lời giải chung */
        const by = {}; g.qs.forEach((q) => { if (q.ex) by[q.ex] = (by[q.ex] || 0) + 1; });
        Object.keys(by).forEach((x) => { if (by[x] < 3) return; const codes = /^\d+\s*[a-kA-K]\b(?:\s*·|\s*$)/.test(x); g.qs.forEach((q) => { if (q.ex === x) q.ex = ''; }); if (!codes && x.split(/\s+/).length > 3) g.ex = [g.ex, x].filter(Boolean).join('\n'); });
        /* ô chọn là cả đoạn thoại → "Đoạn 1", "Đoạn 2"...; lời thoại để ở nút Xem lời thoại */
        if (g.audio && g.qs.every((q) => q.kind === 'dd' && q.blanks.length === 1 && [q.blanks[0][0]].concat(q.blanks[0][1]).every((o) => /^\d+\s/.test(o) && o.length > 40))) {
          const all = [g.qs[0].blanks[0][0]].concat(g.qs[0].blanks[0][1]).sort((a, b) => parseInt(a, 10) - parseInt(b, 10)), sh = (o) => 'Đoạn ' + parseInt(o, 10);
          g.script = all.map((o) => o.replace(/^(\d+)\s+/, 'Đoạn $1. ')).join('\n'); g.qs.forEach((q) => { q.blanks = [[sh(q.blanks[0][0]), q.blanks[0][1].map(sh).sort()]]; q.ex = ''; });
        }
      }
      Q.forEach((q) => {
        if (q.kind !== 'open') return;
        const acc = new Set(q.acc || []);
        [q.a].concat(q.acc || []).forEach((x) => {
          if (x.split(/\s+/).length > 4) return;
          const d = x.replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/gi, (w) => NUM[w.toLowerCase()]); if (d !== x) { acc.add(d); if (/^\d+ \w+$/.test(d)) acc.add(d.split(' ')[0]); }
          if (/\b\d{1,2}\.\d\d\b/.test(x)) { const t = x.replace(/\b(\d{1,2})\.(\d\d)\b/g, '$1:$2'); acc.add(t); acc.add(t.replace(/^at /i, '')); acc.add(x.replace(/^at /i, '')); }
        });
        acc.delete(q.a); q.acc = [...acc];
        /* câu hỏi, câu "Tìm...": đáp án từ 3 từ thì chấm theo ý. Viết lại câu, sửa lỗi vẫn chấm đúng câu */
        const last = String(q.p || '').trim().split('\n').pop();
        if (!q.loose && q.a.split(/\s+/).length >= 3 && !/Yes|No\b/.test(q.a.slice(0, 3)) && /\?\s*$|^(?:[a-h]\.|\d+\.)?\s*(?:Tìm|Give|Name|List|Find)/.test(last)) q.loose = 1;
      });
      /* câu tự viết về bản thân: không chấm đúng từng chữ */
      const free = (q) => q.kind === 'open' && (/[✗→]|\bppl\b|\bw\/ /.test(q.a) || /tham khảo|cách viết khác|câu trả lời của bạn|tự trả lời/i.test(q.ex || ''));
      const toW = (q, lead) => ({ kind: 'write', instr: 'Viết câu trả lời rồi so với bài mẫu.', prompt: [lead, q.p].filter(Boolean).join('\n'), min: 4, checks: ['Đủ ý, đúng ngữ pháp', 'Đã đọc lại chính tả'], sample: q.a + (q.ex ? '\n' + q.ex : '') });
      if (g.kind === 'open' && free(g)) return [toW(g, g.instr)];
      if (g.qs && isSet(g) && !g.audio && g.qs.some(free)) { const F = g.qs.filter(free), K = g.qs.filter((q) => !free(q)); return (K.length ? [{ ...g, qs: K }] : []).concat(F.map((q) => toW(q, g.p))); }
      if (g.kind === 'ar' && viet(g.s)) return [{ kind: 'speak', instr: 'Nói to, rồi tự chấm theo tiêu chí.', q: [g.p, g.s].filter(Boolean).join('\n'), lim: 60, ...(g.audio ? { audio: g.audio } : {}), checks: ['Nói rõ, đủ âm cuối', 'Đã nghe lại bản ghi âm'], sample: '' }];
      return [g];
    });
  });
  /* 4. bài đọc: dòng dặn dò tiếng Việt ở đầu bài và đề chung dính vào câu 1 → đề của trang */
  each((p) => p.pages.forEach((g) => {
    if (g.kind !== 'passage' || !g.qs.length) return;
    if (!g.plain && (g.text || []).length > 1 && viet(g.text[0]) && g.text[0].split(/\s+/).length < 60) g.p = [g.p, g.text.shift()].filter(Boolean).join('\n');
    const q = g.qs[0], m = (q.p || '').match(/^([\s\S]+)\n\s*1\s*[.)]\s*([^\n]+)$/);
    if (m && viet(m[1]) && !g.p) { g.p = m[1].trim(); q.p = m[2].trim(); }
  }));
  /* 5. câu hỏi làm theo một bài, một bảng ở trang khác: hiện luôn bài đó cạnh câu hỏi (học viên khỏi lật lại). đích: nguồn; trang tính từ 0 sau bước 1–4 */
  each((p, key, s) => {
    const M = GAN[key]; if (!M) return;
    const P = p.pages.slice(), drop = new Set();
    Object.keys(M).forEach((d) => {
      const f = M[d], src = typeof f === 'number' ? P[f] : s.parts.find((x) => x.key === f.split('/')[0]).pages[+f.split('/')[1]], g = P[d];
      if (!src || !g || (g.text || []).length) { log('không gắn được bài', key + ' trang ' + d); return; }
      const text = src.text ? src.text.slice() : [src.s.replace(/\{\{(\d+)\}\}/g, (x, n) => src.blanks[n - 1][0])], T = { ...(src.plain ? { plain: 1 } : {}), title: src.title || '', text };
      if (g.kind === 'passage') Object.assign(g, T); else { const { audio, ex, ...q } = g; Object.keys(g).forEach((k) => delete g[k]); Object.assign(g, { kind: 'passage', p: q.s ? q.p || '' : '' }, T, audio ? { audio } : {}, { qs: [{ ...q, p: q.s ? '' : q.p, ex }] }); }
      if (typeof f === 'number' && src.plain && !src.qs.length && +d === f + 1) drop.add(src);
      g.p = (g.p || '').replace(/Đọc lại đoạn văn ở phần (?:trước|7)/, 'Đọc lại đoạn văn').replace(/ \(xem mô tả hình ở bài trên\)/, '');
    });
    if (key === 'aptis-a2/8/pron') P[4].text = P[0].text.concat(P[2].text);
    p.pages = P.filter((g) => !drop.has(g));
  });
  /* câu 8–9 dùng chung danh sách câu trả lời a–i với trang trước */
  each((p) => p.pages.forEach((g, i) => { if (/cùng các câu trả lời a–i ở trên/.test(g.p || '') && p.pages[i - 1]) { const m = (p.pages[i - 1].p || '').match(/Câu trả lời:\s*(a [\s\S]*?\bi [^\n]*)/); if (m) g.p = 'Tiếp tục câu 8–9. Câu trả lời: ' + m[1].trim(); } }));
  /* 6. đề nhắc tranh mà OLMS chưa có tranh */
  each((p, key) => { const n = p.pages.length; if (TR[key]) { p.pages = p.pages.filter((g) => !TR[key].test(g.p || '')); log('bỏ trang thiếu tranh hoặc file nghe', key + ' (theo chữ đề) ' + (n - p.pages.length)); } });
  each((p, key, s) => { s.parts = s.parts.filter((x) => x.pages.length); s.mins = s.parts.reduce((n, x) => n + x.mins, 0); });
  return R;
};
module.exports.clean = clean;
/* Các phần có luật theo số trang: bài gốc đổi thì luật có thể lệch, cap-nhat.js giữ bản trong app và báo */
module.exports.fixed = new Set([BO, GAN, TR].flatMap(Object.keys).concat(Object.entries(GAN).flatMap(([k, m]) => Object.values(m).filter((v) => typeof v === 'string').map((v) => k.replace(/[^/]+$/, v.split('/')[0])))));
